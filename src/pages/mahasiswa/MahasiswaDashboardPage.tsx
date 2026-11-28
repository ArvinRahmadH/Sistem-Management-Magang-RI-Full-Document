import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, ClipboardCheck, FileText, Plus } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateId } from '../../utils/formatters';
import '../Pages.css';

export const MahasiswaDashboardPage: React.FC = () => {
  const { session, getStudentById, getRegistrationsByStudentId, getRequestsByStudentId } =
    useSimpkn();
  const navigate = useNavigate();

  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const registrations = student ? getRegistrationsByStudentId(student.student_id) : [];
  const latestRegistration = registrations[0];
  const requests = student ? getRequestsByStudentId(student.student_id) : [];
  const latestRequest = requests[0];

  if (!student) {
    return (
      <Card>
        <Alert variant="error">Data mahasiswa tidak ditemukan.</Alert>
      </Card>
    );
  }

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Selamat datang, {student.name}</h1>
          <p className="page-subtitle">
            NIM {student.nim} • {student.program_study}
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus size={16} />}
          onClick={() => navigate('/mahasiswa/pendaftaran/buat')}
        >
          Buat Pendaftaran Magang
        </Button>
      </div>

      {/* Ringkasan Informasi Pendaftaran */}
      <div className="stats-grid-3">
        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Status Pendaftaran PKN</span>
            <span className="stat-icon">
              <FileText size={18} />
            </span>
          </div>
          <div>
            {latestRegistration ? (
              <StatusBadge status={latestRegistration.registration_status} />
            ) : (
              <span
                className="text-body"
                style={{ fontWeight: 600, color: 'var(--color-text-secondary)' }}
              >
                Belum Ada Pendaftaran
              </span>
            )}
          </div>
          <span className="stat-meta">
            {latestRegistration
              ? `No. Pendaftaran: ${latestRegistration.registration_id} (Total ${registrations.length})`
              : 'Silakan buat pendaftaran magang baru'}
          </span>
        </Card>

        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Status Pengajuan Pembatalan</span>
            <span className="stat-icon">
              <ClipboardCheck size={18} />
            </span>
          </div>
          <div>
            {latestRequest ? (
              <StatusBadge status={latestRequest.request_status} />
            ) : (
              <span
                className="text-body"
                style={{ fontWeight: 600, color: 'var(--color-text-secondary)' }}
              >
                Belum Ada Pengajuan
              </span>
            )}
          </div>
          <span className="stat-meta">
            {latestRequest
              ? `Diajukan ${formatDateId(latestRequest.submitted_at)}`
              : 'Belum pernah mengajukan pembatalan'}
          </span>
        </Card>

        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Instansi & Periode PKN</span>
            <span className="stat-icon">
              <Building2 size={18} />
            </span>
          </div>
          <div className="text-body-lg" style={{ fontWeight: 600 }}>
            {latestRegistration ? latestRegistration.institution_name : 'Belum ada instansi'}
          </div>
          <span className="stat-meta">
            {latestRegistration
              ? latestRegistration.internship_period
              : 'Daftarkan tempat magang Anda melalui sistem'}
          </span>
        </Card>
      </div>

      {/* Informasi Pengajuan / Aksi Cepat */}
      <Card>
        <div className="stack-md">
          <h2 className="section-title">Informasi Status & Pendaftaran Magang</h2>

          {!latestRegistration && (
            <Alert variant="info" title="Belum Memiliki Pendaftaran Magang">
              Anda belum memiliki data pendaftaran magang / PKN. Klik tombol{' '}
              <strong>Buat Pendaftaran Magang</strong> untuk mengajukan pendaftaran baru agar
              dapat ditinjau oleh admin.
            </Alert>
          )}

          {latestRegistration &&
            !latestRequest &&
            latestRegistration.registration_status === 'pending' && (
              <Alert variant="warning" title="Pendaftaran Menunggu Persetujuan Admin">
                Pendaftaran magang Anda di <strong>{latestRegistration.institution_name}</strong>{' '}
                telah masuk ke sistem dan sedang menunggu persetujuan admin.
              </Alert>
            )}

          {latestRegistration &&
            !latestRequest &&
            latestRegistration.registration_status === 'accepted' && (
              <Alert variant="info" title="Prosedur Pembatalan Pendaftaran PKN">
                Pendaftaran PKN Anda saat ini berstatus <strong>Diterima</strong>. Jika Anda
                mengalami perubahan rencana dan perlu mengundurkan diri, Anda dapat melihat prosedur
                serta mengajukan pembatalan melalui menu <strong>Data Pendaftaran</strong>.
              </Alert>
            )}

          {latestRegistration &&
            !latestRequest &&
            latestRegistration.registration_status === 'rejected' && (
              <Alert variant="error" title="Pendaftaran Magang Ditolak">
                Pendaftaran magang Anda pada instansi{' '}
                <strong>{latestRegistration.institution_name}</strong> ditolak oleh admin. Anda dapat
                mengubah data atau membuat pendaftaran baru melalui halaman Data Pendaftaran.
              </Alert>
            )}

          {latestRequest?.request_status === 'pending' && (
            <Alert variant="warning" title="Pengajuan Sedang Ditinjau">
              Pengajuan Anda sedang menunggu pemeriksaan admin. Selama proses pemeriksaan
              berlangsung, status pendaftaran PKN Anda tetap <strong>Diterima</strong>.
            </Alert>
          )}

          {latestRequest?.request_status === 'approved' && (
            <Alert variant="success" title="Pembatalan Disetujui">
              Pengajuan pembatalan Anda telah disetujui oleh admin. Status pendaftaran PKN Anda
              saat ini adalah <strong>Dibatalkan</strong>.
            </Alert>
          )}

          {latestRequest?.request_status === 'rejected' && (
            <Alert variant="error" title="Pengajuan Pembatalan Ditolak">
              Pengajuan pembatalan Anda ditolak. Silakan baca catatan admin jika tersedia. Status
              pendaftaran PKN Anda tetap <strong>Diterima</strong>.
              {latestRequest.admin_note && (
                <div style={{ marginTop: '8px' }}>
                  <strong>Catatan Admin:</strong> {latestRequest.admin_note}
                </div>
              )}
            </Alert>
          )}

          <div className="action-row action-row-mobile-full">
            <Button
              variant="primary"
              icon={<ArrowRight size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran')}
            >
              Lihat Data Pendaftaran
            </Button>
            {latestRequest && (
              <Button
                variant="secondary"
                onClick={() => navigate(`/mahasiswa/pengajuan/${latestRequest.request_id}`)}
              >
                Lihat Detail Pengajuan
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};
