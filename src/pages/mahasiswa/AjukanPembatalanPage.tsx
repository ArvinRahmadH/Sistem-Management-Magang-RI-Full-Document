import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { CancellationRequest } from '../../types';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { TextArea } from '../../components/ui/TextArea';
import { formatDateTimeId } from '../../utils/formatters';
import '../Pages.css';

export const AjukanPembatalanPage: React.FC = () => {
  const {
    session,
    getStudentById,
    getRegistrationsByStudentId,
    getRegistrationById,
    getRequestsByStudentId,
    submitCancellationRequest,
  } = useSimpkn();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryRegId = searchParams.get('registrationId');

  const [reason, setReason] = useState('');
  const [reasonError, setReasonError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<CancellationRequest | null>(null);

  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const studentRegistrations = student ? getRegistrationsByStudentId(student.student_id) : [];
  const registration =
    (queryRegId ? getRegistrationById(queryRegId) : undefined) ||
    studentRegistrations.find((r) => r.registration_status === 'accepted') ||
    studentRegistrations[0];

  const requests = student ? getRequestsByStudentId(student.student_id) : [];
  const pendingRequest = registration
    ? requests.find(
        (req) =>
          req.registration_id === registration.registration_id && req.request_status === 'pending'
      )
    : undefined;

  if (!student || !registration) {
    return (
      <Card>
        <Alert variant="error">Data mahasiswa atau pendaftaran tidak ditemukan.</Alert>
      </Card>
    );
  }

  // Screen 6: Pengajuan Berhasil
  if (submittedRequest) {
    return (
      <div className="form-narrow stack-lg">
        <Card>
          <div className="success-card-body">
            <div className="success-icon-circle">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="text-h1">Pengajuan Berhasil Dikirim</h1>
            <p className="text-body" style={{ color: 'var(--color-text-secondary)', maxWidth: '480px' }}>
              Pengajuan pembatalan berhasil dikirim. Silakan menunggu proses pemeriksaan oleh admin.
            </p>

            <div className="summary-box" style={{ width: '100%', textAlign: 'left' }}>
              <div className="detail-grid">
                <div className="info-item">
                  <span className="info-label">Nomor Pengajuan</span>
                  <span className="info-value">{submittedRequest.request_id}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status Pengajuan</span>
                  <div>
                    <StatusBadge status={submittedRequest.request_status} />
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-label">Tanggal Pengajuan</span>
                  <span className="info-value">
                    {formatDateTimeId(submittedRequest.submitted_at)}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status Pendaftaran Saat Ini</span>
                  <div>
                    <StatusBadge status={registration.registration_status} />
                  </div>
                </div>
              </div>
            </div>

            <div className="action-row action-row-mobile-full" style={{ marginTop: '8px' }}>
              <Button
                variant="primary"
                onClick={() => navigate(`/mahasiswa/pengajuan/${submittedRequest.request_id}`)}
              >
                Lihat Status Pengajuan
              </Button>
              <Button
                variant="secondary"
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

  // Guard: Already cancelled or has pending request
  if (registration.registration_status !== 'accepted' || pendingRequest) {
    return (
      <div className="form-narrow stack-lg">
        <div className="page-header">
          <h1 className="page-title">Pengajuan Pembatalan Pendaftaran</h1>
        </div>
        <Card>
          <div className="stack-md">
            <Alert variant="warning" title="Pengajuan Tidak Dapat Dibuat">
              {pendingRequest
                ? 'Anda masih memiliki pengajuan pembatalan dengan status Menunggu. Pengajuan baru tidak dapat dikirim sebelum pengajuan tersebut selesai diproses admin.'
                : 'Pengajuan pembatalan hanya tersedia ketika status pendaftaran PKN adalah Diterima.'}
            </Alert>
            <div className="action-row action-row-mobile-full">
              <Button
                variant="secondary"
                icon={<ArrowLeft size={16} />}
                onClick={() => navigate('/mahasiswa/pendaftaran')}
              >
                Kembali ke Data Pendaftaran
              </Button>
              {pendingRequest && (
                <Button
                  variant="primary"
                  onClick={() => navigate(`/mahasiswa/pengajuan/${pendingRequest.request_id}`)}
                >
                  Lihat Detail Pengajuan
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReasonError('');
    setSubmitError('');

    if (!reason.trim()) {
      setReasonError('Silakan isi alasan pembatalan terlebih dahulu.');
      return;
    }

    setConfirmModalOpen(true);
  };

  const handleConfirmSubmission = () => {
    const result = submitCancellationRequest({
      registrationId: registration.registration_id,
      studentId: student.student_id,
      reason,
    });

    setConfirmModalOpen(false);

    if (!result.ok || !result.request) {
      setSubmitError(
        result.error || 'Terjadi kendala saat memproses permintaan. Silakan coba kembali.'
      );
      return;
    }

    setSubmittedRequest(result.request);
  };

  return (
    <div className="form-narrow stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pengajuan Pembatalan Pendaftaran</h1>
          <p className="page-subtitle">
            Lengkapi formulir berikut untuk mengajukan permohonan pembatalan pendaftaran PKN.
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleFormSubmit} noValidate className="stack-lg">
          {/* Ringkasan Data Pendaftaran */}
          <div className="stack-sm">
            <h2 className="section-title">Ringkasan Data Pendaftaran</h2>
            <div className="summary-box">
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
                  <span className="info-label">Status Pendaftaran</span>
                  <div>
                    <StatusBadge status={registration.registration_status} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {submitError && <Alert variant="error">{submitError}</Alert>}

          {/* Input Alasan Pembatalan */}
          <TextArea
            label="Alasan Pembatalan"
            name="reason"
            required
            placeholder="Tuliskan alasan Anda mengajukan pembatalan pendaftaran PKN..."
            helperText="Jelaskan alasan Anda ingin mengajukan pembatalan pendaftaran PKN."
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              if (reasonError) setReasonError('');
            }}
            error={reasonError}
            rows={5}
          />

          {/* Informasi Proses Pengajuan */}
          <Alert variant="info">
            Pengajuan Anda akan diperiksa oleh admin. Pendaftaran tidak langsung dibatalkan
            setelah pengajuan dikirim.
          </Alert>

          <div className="action-row action-row-mobile-full">
            <Button
              type="button"
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran')}
            >
              Kembali
            </Button>
            <Button type="submit" variant="primary">
              Kirim Pengajuan
            </Button>
          </div>
        </form>
      </Card>

      {/* Screen 5: Modal Konfirmasi Pengajuan */}
      <Modal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        title="Konfirmasi Pengajuan Pembatalan"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmModalOpen(false)}>
              Kembali
            </Button>
            <Button variant="primary" onClick={handleConfirmSubmission}>
              Konfirmasi Pengajuan
            </Button>
          </>
        }
      >
        <p>
          Pengajuan pembatalan akan dikirim kepada admin untuk ditinjau. Pendaftaran Anda tidak
          langsung dibatalkan setelah pengajuan dikirim.
        </p>
        <div className="stack-sm">
          <span className="info-label">Ringkasan Alasan Pembatalan:</span>
          <div className="reason-box">{reason.trim()}</div>
        </div>
      </Modal>
    </div>
  );
};
