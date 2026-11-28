import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Pencil, Trash2, X } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateTimeId } from '../../utils/formatters';
import '../Pages.css';

export const DetailPendaftaranAdminPage: React.FC = () => {
  const { registrationId } = useParams<{ registrationId: string }>();
  const navigate = useNavigate();
  const {
    getRegistrationById,
    getStudentById,
    reviewRegistration,
    deleteRegistration,
  } = useSimpkn();

  const registration = registrationId ? getRegistrationById(registrationId) : undefined;
  const student = registration ? getStudentById(registration.student_id) : undefined;

  const [pendingDecision, setPendingDecision] = useState<'accepted' | 'rejected' | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    variant: 'success' | 'error';
    text: string;
  } | null>(null);

  if (!registration || !student) {
    return (
      <Card>
        <div className="stack-md">
          <Alert variant="error">Data pendaftaran tidak ditemukan.</Alert>
          <div className="action-row">
            <Button
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/admin/pendaftaran')}
            >
              Kembali ke Daftar Pendaftaran
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  const handleConfirmReview = () => {
    if (!pendingDecision) return;
    const result = reviewRegistration({
      registrationId: registration.registration_id,
      decision: pendingDecision,
    });
    const decision = pendingDecision;
    setPendingDecision(null);

    if (!result.ok) {
      setFeedback({
        variant: 'error',
        text: result.error || 'Gagal memperbarui status pendaftaran.',
      });
      return;
    }

    setFeedback({
      variant: 'success',
      text:
        decision === 'accepted'
          ? 'Pendaftaran magang berhasil disetujui (status: Diterima).'
          : 'Pendaftaran magang ditolak (status: Ditolak).',
    });
  };

  const handleConfirmDelete = () => {
    const result = deleteRegistration(registration.registration_id);
    setDeleteModalOpen(false);
    if (!result.ok) {
      setFeedback({
        variant: 'error',
        text: result.error || 'Gagal menghapus data pendaftaran.',
      });
      return;
    }
    navigate('/admin/pendaftaran', {
      state: {
        feedbackMessage: `Data pendaftaran ${registration.registration_id} berhasil dihapus.`,
      },
    });
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Detail Pendaftaran Magang</h1>
          <p className="page-subtitle">Nomor Pendaftaran: {registration.registration_id}</p>
        </div>
        <StatusBadge status={registration.registration_status} />
      </div>

      {feedback && <Alert variant={feedback.variant}>{feedback.text}</Alert>}

      <Card>
        <div className="stack-lg">
          <h2 className="section-title">Data Mahasiswa & Instansi</h2>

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
              <span className="info-label">Email Akademik</span>
              <span className="info-value">{student.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Instansi Tempat Magang / PKN</span>
              <span className="info-value">{registration.institution_name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Alamat Instansi</span>
              <span className="info-value">{registration.institution_address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Periode Magang / PKN</span>
              <span className="info-value">{registration.internship_period}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Dosen Pembimbing</span>
              <span className="info-value">{registration.supervisor_name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Tanggal Pendaftaran</span>
              <span className="info-value">{formatDateTimeId(registration.registered_at)}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status Pendaftaran</span>
              <div>
                <StatusBadge status={registration.registration_status} />
              </div>
            </div>
          </div>

          {registration.registration_status === 'pending' && (
            <Alert variant="info">
              Pendaftaran ini baru dibuat oleh mahasiswa dan menunggu persetujuan admin.
            </Alert>
          )}

          <div className="action-row action-row-mobile-full">
            <Button
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/admin/pendaftaran')}
            >
              Kembali
            </Button>
            <Button
              variant="secondary"
              icon={<Pencil size={16} />}
              onClick={() => navigate(`/admin/pendaftaran/${registration.registration_id}/edit`)}
            >
              Edit Data
            </Button>
            <Button
              variant="secondary"
              icon={<Trash2 size={16} />}
              onClick={() => setDeleteModalOpen(true)}
            >
              Hapus
            </Button>
            {registration.registration_status === 'pending' && (
              <>
                <Button
                  variant="danger"
                  icon={<X size={16} />}
                  onClick={() => setPendingDecision('rejected')}
                >
                  Tolak Pendaftaran
                </Button>
                <Button
                  variant="primary"
                  icon={<Check size={16} />}
                  onClick={() => setPendingDecision('accepted')}
                >
                  Setujui Pendaftaran
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Modal Konfirmasi Persetujuan / Penolakan */}
      <Modal
        isOpen={pendingDecision !== null}
        onClose={() => setPendingDecision(null)}
        title={
          pendingDecision === 'accepted'
            ? 'Konfirmasi Persetujuan Pendaftaran'
            : 'Konfirmasi Penolakan Pendaftaran'
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingDecision(null)}>
              Kembali
            </Button>
            <Button
              variant={pendingDecision === 'accepted' ? 'primary' : 'danger'}
              onClick={handleConfirmReview}
            >
              {pendingDecision === 'accepted' ? 'Ya, Setujui' : 'Ya, Tolak'}
            </Button>
          </>
        }
      >
        <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>
          {pendingDecision === 'accepted'
            ? `Setujui pendaftaran magang ${student.name} di ${registration.institution_name}?`
            : `Tolak pendaftaran magang ${student.name} di ${registration.institution_name}?`}
        </p>
        <p>
          {pendingDecision === 'accepted'
            ? 'Status pendaftaran akan berubah menjadi Diterima.'
            : 'Status pendaftaran akan berubah menjadi Ditolak.'}
        </p>
      </Modal>

      {/* Modal Konfirmasi Hapus */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Konfirmasi Hapus Pendaftaran"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Batal
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Ya, Hapus
            </Button>
          </>
        }
      >
        <p style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>
          Apakah Anda yakin ingin menghapus data pendaftaran {registration.registration_id}?
        </p>
        <p>Data pendaftaran milik {student.name} akan dihapus permanen.</p>
      </Modal>
    </div>
  );
};
