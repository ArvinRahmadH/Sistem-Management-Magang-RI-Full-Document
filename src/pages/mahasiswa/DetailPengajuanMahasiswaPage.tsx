import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateTimeId } from '../../utils/formatters';
import '../Pages.css';

export const DetailPengajuanMahasiswaPage: React.FC = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();
  const { session, getRequestById, getRegistrationById, getStudentById } = useSimpkn();

  const request = requestId ? getRequestById(requestId) : undefined;
  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const registration = request ? getRegistrationById(request.registration_id) : undefined;

  if (!request || !student || !registration || request.student_id !== student.student_id) {
    return (
      <div className="stack-lg">
        <Card>
          <div className="stack-md">
            <Alert variant="error">Pengajuan tidak ditemukan.</Alert>
            <div className="action-row">
              <Button
                variant="secondary"
                icon={<ArrowLeft size={16} />}
                onClick={() => navigate('/mahasiswa/pendaftaran')}
              >
                Kembali ke Data Pendaftaran
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Detail Pengajuan Pembatalan</h1>
          <p className="page-subtitle">Nomor Pengajuan: {request.request_id}</p>
        </div>
        <StatusBadge status={request.request_status} />
      </div>

      {/* Status Explanatory Banner */}
      {request.request_status === 'pending' && (
        <Alert variant="warning" title="Status: Menunggu Pemeriksaan">
          Pengajuan Anda sedang menunggu pemeriksaan admin. Status pendaftaran Anda saat ini tetap{' '}
          <strong>Diterima</strong>.
        </Alert>
      )}
      {request.request_status === 'approved' && (
        <Alert variant="success" title="Status: Disetujui">
          Pengajuan pembatalan Anda telah disetujui. Pendaftaran Anda telah dibatalkan.
        </Alert>
      )}
      {request.request_status === 'rejected' && (
        <Alert variant="error" title="Status: Ditolak">
          Pengajuan pembatalan Anda ditolak. Silakan baca catatan admin jika tersedia. Status
          pendaftaran Anda tetap <strong>Diterima</strong>.
        </Alert>
      )}

      {/* Data Pendaftaran */}
      <Card>
        <div className="stack-md">
          <h2 className="section-title">Data Pendaftaran PKN</h2>
          <div className="detail-grid">
            <div className="info-item">
              <span className="info-label">Nama Mahasiswa</span>
              <span className="info-value">{student.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">NIM</span>
              <span className="info-value">{student.nim}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Instansi Tempat PKN</span>
              <span className="info-value">{registration.institution_name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Periode PKN</span>
              <span className="info-value">{registration.internship_period}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status Pendaftaran Saat Ini</span>
              <div>
                <StatusBadge status={registration.registration_status} />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Detail Pengajuan & Keputusan */}
      <Card>
        <div className="stack-lg">
          <h2 className="section-title">Detail Permohonan & Keputusan</h2>

          <div className="detail-grid">
            <div className="info-item">
              <span className="info-label">Tanggal Pengajuan</span>
              <span className="info-value">{formatDateTimeId(request.submitted_at)}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status Pengajuan</span>
              <div>
                <StatusBadge status={request.request_status} />
              </div>
            </div>
            <div className="info-item">
              <span className="info-label">Tanggal Keputusan</span>
              <span className="info-value">{formatDateTimeId(request.reviewed_at)}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Diproses Oleh</span>
              <span className="info-value">{request.reviewed_by || 'Belum diproses'}</span>
            </div>
          </div>

          <div className="info-item">
            <span className="info-label">Alasan Pembatalan</span>
            <div className="reason-box">{request.reason}</div>
          </div>

          <div className="info-item">
            <span className="info-label">Catatan Admin</span>
            <div className="reason-box">
              {request.admin_note
                ? request.admin_note
                : request.request_status === 'pending'
                ? 'Belum ada catatan karena pengajuan masih menunggu pemeriksaan admin.'
                : 'Tidak ada catatan tambahan dari admin.'}
            </div>
          </div>

          <div className="action-row action-row-mobile-full">
            <Button
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran')}
            >
              Kembali ke Data Pendaftaran
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
