import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateTimeId } from '../../utils/formatters';
import '../Pages.css';

export const DetailPendaftaranPage: React.FC = () => {
  const { registrationId } = useParams<{ registrationId: string }>();
  const {
    session,
    getStudentById,
    getRegistrationById,
    getRegistrationByStudentId,
    getRequestsByStudentId,
    deleteRegistration,
  } = useSimpkn();
  const navigate = useNavigate();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const registration = registrationId
    ? getRegistrationById(registrationId)
    : student
    ? getRegistrationByStudentId(student.student_id)
    : undefined;

  const requests = student ? getRequestsByStudentId(student.student_id) : [];
  const hasPending = registration
    ? requests.some(
        (r) =>
          r.registration_id === registration.registration_id && r.request_status === 'pending'
      )
    : false;

  if (!student || !registration || registration.student_id !== student.student_id) {
    return (
      <Card>
        <div className="stack-md">
          <Alert variant="error">Detail pendaftaran PKN tidak ditemukan.</Alert>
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
    );
  }

  const handleConfirmDelete = () => {
    const result = deleteRegistration(registration.registration_id);
    setDeleteModalOpen(false);
    if (!result.ok) {
      setDeleteError(result.error || 'Gagal menghapus data pendaftaran.');
      return;
    }
    navigate('/mahasiswa/pendaftaran', {
      state: {
        feedbackMessage: `Data pendaftaran ${registration.registration_id} berhasil dihapus.`,
      },
    });
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Detail Pendaftaran PKN</h1>
          <p className="page-subtitle">
            Informasi lengkap data pendaftaran Praktik Kerja Nyata Anda.
          </p>
        </div>
        <StatusBadge status={registration.registration_status} />
      </div>

      {deleteError && <Alert variant="error">{deleteError}</Alert>}

      <Card>
        <div className="stack-lg">
          <h2 className="section-title">Data Mahasiswa & Instansi</h2>

          <div className="detail-grid">
            <div className="info-item">
              <span className="info-label">Nomor Pendaftaran</span>
              <span className="info-value">{registration.registration_id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status Pendaftaran</span>
              <div>
                <StatusBadge status={registration.registration_status} />
              </div>
            </div>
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
              <span className="info-label">Instansi Tempat PKN</span>
              <span className="info-value">{registration.institution_name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Alamat Instansi</span>
              <span className="info-value">{registration.institution_address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Periode PKN</span>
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
          </div>

          <div className="action-row action-row-mobile-full">
            <Button
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran')}
            >
              Kembali
            </Button>
            {registration.registration_status !== 'cancelled' && !hasPending && (
              <Button
                variant="secondary"
                icon={<Pencil size={16} />}
                onClick={() =>
                  navigate(`/mahasiswa/pendaftaran/${registration.registration_id}/edit`)
                }
              >
                Edit Pendaftaran
              </Button>
            )}
            {!hasPending && (
              <Button
                variant="secondary"
                icon={<Trash2 size={16} />}
                onClick={() => setDeleteModalOpen(true)}
              >
                Hapus
              </Button>
            )}
            {registration.registration_status === 'accepted' && !hasPending && (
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
          </div>
        </div>
      </Card>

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
          Apakah Anda yakin ingin menghapus pendaftaran {registration.registration_id}?
        </p>
        <p>Data pendaftaran di {registration.institution_name} akan dihapus permanen.</p>
      </Modal>
    </div>
  );
};
