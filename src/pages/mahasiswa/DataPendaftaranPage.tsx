import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, FileWarning, Info, Pencil, Plus, Trash2 } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Registration } from '../../types';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateId } from '../../utils/formatters';
import '../Pages.css';

export const DataPendaftaranPage: React.FC = () => {
  const {
    session,
    getStudentById,
    getRegistrationsByStudentId,
    getRequestsByStudentId,
    deleteRegistration,
  } = useSimpkn();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as { feedbackMessage?: string } | null;

  const [feedback, setFeedback] = useState<{
    variant: 'success' | 'error';
    text: string;
  } | null>(
    routeState?.feedbackMessage
      ? { variant: 'success', text: routeState.feedbackMessage }
      : null
  );
  const [deleteTarget, setDeleteTarget] = useState<Registration | null>(null);

  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const registrations = student ? getRegistrationsByStudentId(student.student_id) : [];
  const requests = student ? getRequestsByStudentId(student.student_id) : [];

  if (!student) {
    return (
      <Card>
        <Alert variant="error">Data mahasiswa tidak ditemukan.</Alert>
      </Card>
    );
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const result = deleteRegistration(deleteTarget.registration_id);
    const targetName = deleteTarget.institution_name;
    setDeleteTarget(null);

    if (!result.ok) {
      setFeedback({
        variant: 'error',
        text: result.error || 'Gagal menghapus data pendaftaran.',
      });
      return;
    }

    setFeedback({
      variant: 'success',
      text: `Data pendaftaran di ${targetName} berhasil dihapus.`,
    });
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Data Pendaftaran PKN</h1>
          <p className="page-subtitle">
            Kelola pendaftaran magang / PKN dan ajukan pembatalan apabila diperlukan.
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

      {feedback && <Alert variant={feedback.variant}>{feedback.text}</Alert>}

      {/* Daftar Pendaftaran Mahasiswa */}
      {registrations.length === 0 ? (
        <Card>
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileWarning size={22} />
            </div>
            <p className="text-body" style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
              Anda belum memiliki data pendaftaran magang / PKN.
            </p>
            <p className="text-small">
              Buat pendaftaran magang baru untuk mendaftarkan tempat PKN dan mengirimkannya ke admin.
            </p>
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran/buat')}
            >
              Buat Pendaftaran Magang
            </Button>
          </div>
        </Card>
      ) : (
        <div className="stack-md">
          {registrations.map((registration) => {
            const regRequests = requests.filter(
              (r) => r.registration_id === registration.registration_id
            );
            const pendingRequest = regRequests.find((r) => r.request_status === 'pending');
            const latestRequest = regRequests[0];
            const canRequestCancellation =
              registration.registration_status === 'accepted' && !pendingRequest;
            const canEdit =
              registration.registration_status !== 'cancelled' && !pendingRequest;

            return (
              <Card key={registration.registration_id}>
                <div className="stack-lg">
                  <div className="page-header">
                    <div>
                      <h2 className="section-title">Informasi Pendaftaran</h2>
                      <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                        Nomor Pendaftaran: {registration.registration_id} • Terdaftar{' '}
                        {formatDateId(registration.registered_at)}
                      </p>
                    </div>
                    <StatusBadge status={registration.registration_status} />
                  </div>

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
                  </div>

                  {registration.registration_status === 'pending' && (
                    <Alert variant="warning" title="Menunggu Persetujuan Pendaftaran">
                      Pendaftaran magang ini telah dikirim dan sedang menunggu persetujuan admin.
                      Anda masih dapat mengubah atau menghapus data sebelum disetujui.
                    </Alert>
                  )}

                  {registration.registration_status === 'rejected' && (
                    <Alert variant="error" title="Pendaftaran Magang Ditolak">
                      Pendaftaran magang ini ditolak oleh admin. Anda dapat mengubah data instansi
                      atau membuat pendaftaran baru.
                    </Alert>
                  )}

                  {pendingRequest && (
                    <Alert variant="warning" title="Pengajuan Pembatalan Sedang Diproses">
                      Pengajuan Anda sedang menunggu pemeriksaan admin. Anda tidak dapat mengirim
                      pengajuan pembatalan baru selama masih ada pengajuan berstatus{' '}
                      <strong>Menunggu</strong>.
                    </Alert>
                  )}

                  {!pendingRequest && registration.registration_status === 'cancelled' && (
                    <Alert variant="info" title="Pendaftaran Telah Dibatalkan">
                      Pendaftaran Anda telah dibatalkan berdasarkan keputusan persetujuan admin.
                    </Alert>
                  )}

                  {!pendingRequest &&
                    registration.registration_status === 'accepted' &&
                    latestRequest?.request_status === 'rejected' && (
                      <Alert variant="error" title="Pengajuan Pembatalan Sebelumnya Ditolak">
                        Pengajuan pembatalan Anda ditolak. Silakan baca catatan admin jika tersedia.
                        Status pendaftaran PKN Anda tetap <strong>Diterima</strong>.
                        {latestRequest.admin_note && (
                          <div style={{ marginTop: '6px' }}>
                            <strong>Catatan Admin:</strong> {latestRequest.admin_note}
                          </div>
                        )}
                      </Alert>
                    )}

                  <div className="action-row action-row-mobile-full">
                    <Button
                      variant="secondary"
                      icon={<Eye size={16} />}
                      onClick={() =>
                        navigate(`/mahasiswa/pendaftaran/${registration.registration_id}`)
                      }
                    >
                      Detail
                    </Button>

                    {canEdit && (
                      <Button
                        variant="secondary"
                        icon={<Pencil size={16} />}
                        onClick={() =>
                          navigate(`/mahasiswa/pendaftaran/${registration.registration_id}/edit`)
                        }
                      >
                        Edit
                      </Button>
                    )}

                    {!pendingRequest && (
                      <Button
                        variant="secondary"
                        icon={<Trash2 size={16} />}
                        onClick={() => setDeleteTarget(registration)}
                      >
                        Hapus
                      </Button>
                    )}

                    {canRequestCancellation && (
                      <Button
                        variant="primary"
                        onClick={() =>
                          navigate(
                            `/mahasiswa/pendaftaran/ajukan?registrationId=${registration.registration_id}`
                          )
                        }
                      >
                        Ajukan Pembatalan Pendaftaran
                      </Button>
                    )}

                    {pendingRequest && (
                      <>
                        <Button
                          variant="primary"
                          disabled
                          title="Tidak tersedia karena masih ada pengajuan Menunggu"
                        >
                          Ajukan Pembatalan Pendaftaran
                        </Button>
                        <Button
                          variant="secondary"
                          onClick={() =>
                            navigate(`/mahasiswa/pengajuan/${pendingRequest.request_id}`)
                          }
                        >
                          Lihat Detail Pengajuan
                        </Button>
                      </>
                    )}

                    {!pendingRequest && latestRequest && (
                      <Button
                        variant="secondary"
                        onClick={() =>
                          navigate(`/mahasiswa/pengajuan/${latestRequest.request_id}`)
                        }
                      >
                        Lihat Detail Pengajuan Terbaru
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Prosedur Pembatalan Card */}
      <Card>
        <div className="stack-md">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Info size={20} color="var(--color-primary)" />
            <h2 className="section-title">Informasi Prosedur Pembatalan Pendaftaran</h2>
          </div>

          <p className="text-body" style={{ color: 'var(--color-text-secondary)' }}>
            Apabila Anda perlu membatalkan atau mengundurkan diri dari pendaftaran PKN yang telah
            diterima, perhatikan ketentuan berikut:
          </p>

          <ol className="procedure-list">
            <li>
              Pengajuan pembatalan tersedia untuk pendaftaran yang sudah berstatus{' '}
              <strong>Diterima</strong> dan harus diajukan melalui sistem SIMPKN dengan menyertakan
              alasan yang jelas.
            </li>
            <li>Pengajuan akan ditinjau dan diputuskan oleh Admin PKN.</li>
            <li>
              Pendaftaran <strong>tidak langsung dibatalkan</strong> setelah pengajuan dikirim. Status
              pendaftaran tetap <strong>Diterima</strong> sampai admin menyetujui pengajuan.
            </li>
            <li>
              Anda dapat memantau perkembangan status dan catatan keputusan admin pada halaman ini.
            </li>
          </ol>
        </div>
      </Card>

      {/* Riwayat Pengajuan Pembatalan */}
      <Card>
        <div className="stack-md">
          <h2 className="section-title">Riwayat Pengajuan Pembatalan</h2>

          {requests.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <FileWarning size={22} />
              </div>
              <p className="text-body" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
                Anda belum memiliki pengajuan pembatalan.
              </p>
              <p className="text-small">
                Jika Anda ingin membatalkan pendaftaran PKN yang telah diterima, gunakan tombol
                Ajukan Pembatalan Pendaftaran pada kartu pendaftaran di atas.
              </p>
            </div>
          ) : (
            <>
              <div className="table-wrapper desktop-table-only">
                <table className="ui-table">
                  <thead>
                    <tr>
                      <th>ID Pengajuan</th>
                      <th>ID Pendaftaran</th>
                      <th>Tanggal Pengajuan</th>
                      <th>Alasan Pembatalan</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((req) => (
                      <tr key={req.request_id}>
                        <td style={{ fontWeight: 600 }}>{req.request_id}</td>
                        <td>{req.registration_id}</td>
                        <td>{formatDateId(req.submitted_at)}</td>
                        <td style={{ maxWidth: '340px' }}>
                          {req.reason.length > 90
                            ? `${req.reason.slice(0, 90)}...`
                            : req.reason}
                        </td>
                        <td>
                          <StatusBadge status={req.request_status} />
                        </td>
                        <td>
                          <Button
                            variant="secondary"
                            className="table-action-btn"
                            onClick={() => navigate(`/mahasiswa/pengajuan/${req.request_id}`)}
                          >
                            Lihat Detail
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mobile-card-list">
                {requests.map((req) => (
                  <div key={req.request_id} className="mobile-list-item">
                    <div className="mobile-list-item-top">
                      <div>
                        <div style={{ fontWeight: 600 }}>{req.request_id}</div>
                        <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                          {req.registration_id} • {formatDateId(req.submitted_at)}
                        </div>
                      </div>
                      <StatusBadge status={req.request_status} />
                    </div>
                    <p className="text-body" style={{ color: 'var(--color-text-secondary)' }}>
                      {req.reason.length > 100 ? `${req.reason.slice(0, 100)}...` : req.reason}
                    </p>
                    <Button
                      variant="secondary"
                      fullWidth
                      onClick={() => navigate(`/mahasiswa/pengajuan/${req.request_id}`)}
                    >
                      Lihat Detail
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Modal Konfirmasi Hapus Pendaftaran */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Konfirmasi Hapus Pendaftaran"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Batal
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Ya, Hapus
            </Button>
          </>
        }
      >
        <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>
          Apakah Anda yakin ingin menghapus data pendaftaran magang ini?
        </p>
        {deleteTarget && (
          <p>
            Pendaftaran <strong>{deleteTarget.registration_id}</strong> di{' '}
            <strong>{deleteTarget.institution_name}</strong> akan dihapus permanen dari sistem.
          </p>
        )}
      </Modal>
    </div>
  );
};
