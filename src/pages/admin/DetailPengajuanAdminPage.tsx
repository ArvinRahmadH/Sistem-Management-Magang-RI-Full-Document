import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { TextArea } from '../../components/ui/TextArea';
import { formatDateTimeId } from '../../utils/formatters';
import '../Pages.css';

export const DetailPengajuanAdminPage: React.FC = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const navigate = useNavigate();
  const {
    getRequestById,
    getStudentById,
    getRegistrationById,
    reviewCancellationRequest,
  } = useSimpkn();

  const request = requestId ? getRequestById(requestId) : undefined;
  const student = request ? getStudentById(request.student_id) : undefined;
  const registration = request ? getRegistrationById(request.registration_id) : undefined;

  const [adminNote, setAdminNote] = useState('');
  const [pendingDecision, setPendingDecision] = useState<'approved' | 'rejected' | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    variant: 'success' | 'error';
    text: string;
  } | null>(null);

  if (!request || !student || !registration) {
    return (
      <div className="stack-lg">
        <Card>
          <div className="stack-md">
            <Alert variant="error">Pengajuan tidak ditemukan.</Alert>
            <div className="action-row">
              <Button
                variant="secondary"
                icon={<ArrowLeft size={16} />}
                onClick={() => navigate('/admin/pengajuan')}
              >
                Kembali ke Daftar Pengajuan
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const isPending = request.request_status === 'pending';

  const handleConfirmDecision = () => {
    if (!pendingDecision) return;

    const result = reviewCancellationRequest({
      requestId: request.request_id,
      decision: pendingDecision,
      adminNote,
    });

    const chosenDecision = pendingDecision;
    setPendingDecision(null);

    if (!result.ok) {
      setFeedbackMessage({
        variant: 'error',
        text: result.error || 'Terjadi kendala saat memproses permintaan. Silakan coba kembali.',
      });
      return;
    }

    setFeedbackMessage({
      variant: 'success',
      text:
        chosenDecision === 'approved'
          ? 'Pengajuan pembatalan berhasil disetujui.'
          : 'Pengajuan pembatalan berhasil ditolak.',
    });
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Detail Pengajuan Pembatalan</h1>
          <p className="page-subtitle">Nomor Pengajuan: {request.request_id}</p>
        </div>
        <StatusBadge status={request.request_status} />
      </div>

      {feedbackMessage && (
        <Alert variant={feedbackMessage.variant}>{feedbackMessage.text}</Alert>
      )}

      {/* Data Mahasiswa & Pendaftaran */}
      <Card>
        <div className="stack-lg">
          <h2 className="section-title">Data Mahasiswa & Pendaftaran PKN</h2>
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
              <span className="info-label">Program Studi</span>
              <span className="info-value">{student.program_study}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Nomor Pendaftaran</span>
              <span className="info-value">{registration.registration_id}</span>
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
            <div className="info-item">
              <span className="info-label">Tanggal Pengajuan</span>
              <span className="info-value">{formatDateTimeId(request.submitted_at)}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Alasan Pembatalan */}
      <Card>
        <div className="stack-md">
          <h2 className="section-title">Alasan Pembatalan Mahasiswa</h2>
          <div className="reason-box">{request.reason}</div>
        </div>
      </Card>

      {/* Panel Keputusan Admin */}
      <Card>
        <div className="stack-lg">
          <h2 className="section-title">Keputusan Admin</h2>

          {isPending ? (
            <>
              <TextArea
                label="Catatan Admin (Opsional)"
                name="admin_note"
                placeholder="Tambahkan catatan atau alasan keputusan untuk disampaikan kepada mahasiswa..."
                helperText="Catatan ini akan ditampilkan kepada mahasiswa setelah keputusan disimpan."
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                rows={4}
              />

              <Alert variant="info">
                Jika <strong>Setujui</strong> dipilih, status pendaftaran PKN mahasiswa akan berubah
                menjadi <strong>Dibatalkan</strong>. Jika <strong>Tolak</strong> dipilih, status
                pendaftaran PKN mahasiswa tetap <strong>Diterima</strong>.
              </Alert>

              <div className="action-row action-row-mobile-full">
                <Button
                  variant="secondary"
                  icon={<ArrowLeft size={16} />}
                  onClick={() => navigate('/admin/pengajuan')}
                >
                  Kembali
                </Button>
                <Button
                  variant="danger"
                  icon={<X size={16} />}
                  onClick={() => setPendingDecision('rejected')}
                >
                  Tolak Pengajuan
                </Button>
                <Button
                  variant="primary"
                  icon={<Check size={16} />}
                  onClick={() => setPendingDecision('approved')}
                >
                  Setujui Pengajuan
                </Button>
              </div>
            </>
          ) : (
            <>
              <Alert variant={request.request_status === 'approved' ? 'success' : 'error'}>
                Pengajuan ini sudah selesai diproses dengan status{' '}
                <strong>
                  {request.request_status === 'approved' ? 'Disetujui' : 'Ditolak'}
                </strong>{' '}
                dan keputusannya tidak dapat diubah kembali.
              </Alert>

              <div className="detail-grid">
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
                  <span className="info-value">{request.reviewed_by || '-'}</span>
                </div>
              </div>

              <div className="info-item">
                <span className="info-label">Catatan Admin</span>
                <div className="reason-box">
                  {request.admin_note || 'Tidak ada catatan tambahan.'}
                </div>
              </div>

              <div className="action-row action-row-mobile-full">
                <Button
                  variant="secondary"
                  icon={<ArrowLeft size={16} />}
                  onClick={() => navigate('/admin/pengajuan')}
                >
                  Kembali ke Daftar Pengajuan
                </Button>
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Modal Konfirmasi Keputusan Admin */}
      <Modal
        isOpen={pendingDecision !== null}
        onClose={() => setPendingDecision(null)}
        title={
          pendingDecision === 'approved'
            ? 'Konfirmasi Persetujuan Pengajuan'
            : 'Konfirmasi Penolakan Pengajuan'
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingDecision(null)}>
              Kembali
            </Button>
            <Button
              variant={pendingDecision === 'approved' ? 'primary' : 'danger'}
              onClick={handleConfirmDecision}
            >
              {pendingDecision === 'approved' ? 'Konfirmasi Setujui' : 'Konfirmasi Tolak'}
            </Button>
          </>
        }
      >
        <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>
          {pendingDecision === 'approved'
            ? 'Apakah Anda yakin ingin menyetujui pengajuan pembatalan ini?'
            : 'Apakah Anda yakin ingin menolak pengajuan pembatalan ini?'}
        </p>
        <p>
          {pendingDecision === 'approved'
            ? 'Status pengajuan akan berubah menjadi Disetujui dan status pendaftaran PKN mahasiswa akan berubah menjadi Dibatalkan.'
            : 'Status pengajuan akan berubah menjadi Ditolak dan status pendaftaran PKN mahasiswa akan tetap Diterima.'}
        </p>
        {adminNote.trim() && (
          <div className="stack-sm">
            <span className="info-label">Catatan Admin yang Akan Disimpan:</span>
            <div className="reason-box">{adminNote.trim()}</div>
          </div>
        )}
      </Modal>
    </div>
  );
};
