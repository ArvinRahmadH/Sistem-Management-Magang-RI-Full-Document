import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { RegistrationStatus } from '../../types';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import '../Pages.css';

export const FormPendaftaranAdminPage: React.FC = () => {
  const { registrationId } = useParams<{ registrationId: string }>();
  const isEditMode = Boolean(registrationId);
  const navigate = useNavigate();

  const { data, getRegistrationById, createRegistration, updateRegistration } = useSimpkn();
  const existingRegistration = registrationId ? getRegistrationById(registrationId) : undefined;

  const [studentId, setStudentId] = useState(data.students[0]?.student_id || '');
  const [institutionName, setInstitutionName] = useState('');
  const [institutionAddress, setInstitutionAddress] = useState('');
  const [internshipPeriod, setInternshipPeriod] = useState('');
  const [supervisorName, setSupervisorName] = useState('');
  const [registrationStatus, setRegistrationStatus] = useState<RegistrationStatus>('accepted');
  const [errors, setErrors] = useState<{
    institutionName?: string;
    institutionAddress?: string;
    internshipPeriod?: string;
    form?: string;
  }>({});

  useEffect(() => {
    if (isEditMode && existingRegistration) {
      setStudentId(existingRegistration.student_id);
      setInstitutionName(existingRegistration.institution_name);
      setInstitutionAddress(existingRegistration.institution_address);
      setInternshipPeriod(existingRegistration.internship_period);
      setSupervisorName(
        existingRegistration.supervisor_name === 'Belum ditentukan'
          ? ''
          : existingRegistration.supervisor_name
      );
      setRegistrationStatus(existingRegistration.registration_status);
    }
  }, [isEditMode, existingRegistration]);

  if (isEditMode && !existingRegistration) {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!institutionName.trim()) {
      nextErrors.institutionName = 'Nama instansi tempat magang wajib diisi.';
    }
    if (!institutionAddress.trim()) {
      nextErrors.institutionAddress = 'Alamat instansi wajib diisi.';
    }
    if (!internshipPeriod.trim()) {
      nextErrors.internshipPeriod = 'Periode magang wajib diisi.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (isEditMode && existingRegistration) {
      const result = updateRegistration({
        registrationId: existingRegistration.registration_id,
        institutionName,
        institutionAddress,
        internshipPeriod,
        supervisorName,
        registrationStatus,
      });

      if (!result.ok) {
        setErrors({ form: result.error });
        return;
      }

      navigate('/admin/pendaftaran', {
        state: {
          feedbackMessage: `Data pendaftaran ${existingRegistration.registration_id} berhasil diperbarui.`,
        },
      });
    } else {
      const result = createRegistration({
        studentId,
        institutionName,
        institutionAddress,
        internshipPeriod,
        supervisorName,
        initialStatus: registrationStatus,
      });

      if (!result.ok || !result.registration) {
        setErrors({ form: result.error });
        return;
      }

      navigate('/admin/pendaftaran', {
        state: {
          feedbackMessage: `Pendaftaran ${result.registration.registration_id} berhasil ditambahkan.`,
        },
      });
    }
  };

  return (
    <div className="form-narrow stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEditMode ? 'Edit Pendaftaran Magang' : 'Tambah Pendaftaran Magang'}
          </h1>
          <p className="page-subtitle">
            {isEditMode
              ? `Ubah data pendaftaran ${existingRegistration?.registration_id}.`
              : 'Tambahkan data pendaftaran magang untuk mahasiswa.'}
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} noValidate className="stack-md">
          {errors.form && <Alert variant="error">{errors.form}</Alert>}

          <div className="ui-field">
            <label htmlFor="admin-student-select" className="ui-label">
              Mahasiswa
              <span className="ui-required-mark" aria-hidden="true">*</span>
            </label>
            <select
              id="admin-student-select"
              className="ui-input"
              value={studentId}
              disabled={isEditMode}
              onChange={(e) => setStudentId(e.target.value)}
            >
              {data.students.map((s) => (
                <option key={s.student_id} value={s.student_id}>
                  {s.nim} — {s.name} ({s.program_study})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Instansi Tempat Magang / PKN"
            name="institution_name"
            required
            placeholder="Contoh: PT Telkom Indonesia (Persero) Tbk"
            value={institutionName}
            onChange={(e) => {
              setInstitutionName(e.target.value);
              if (errors.institutionName) setErrors((prev) => ({ ...prev, institutionName: undefined }));
            }}
            error={errors.institutionName}
          />

          <Input
            label="Alamat Instansi"
            name="institution_address"
            required
            placeholder="Contoh: Jl. Jenderal Gatot Subroto Kav. 52, Jakarta Selatan"
            value={institutionAddress}
            onChange={(e) => {
              setInstitutionAddress(e.target.value);
              if (errors.institutionAddress)
                setErrors((prev) => ({ ...prev, institutionAddress: undefined }));
            }}
            error={errors.institutionAddress}
          />

          <Input
            label="Periode Magang / PKN"
            name="internship_period"
            required
            placeholder="Contoh: Semester Genap 2025/2026 (Februari – Mei 2026)"
            value={internshipPeriod}
            onChange={(e) => {
              setInternshipPeriod(e.target.value);
              if (errors.internshipPeriod)
                setErrors((prev) => ({ ...prev, internshipPeriod: undefined }));
            }}
            error={errors.internshipPeriod}
          />

          <Input
            label="Dosen Pembimbing (Opsional)"
            name="supervisor_name"
            placeholder="Contoh: Dr. Ahmad Fauzi, S.Kom., M.T."
            value={supervisorName}
            onChange={(e) => setSupervisorName(e.target.value)}
          />

          <div className="ui-field">
            <label htmlFor="admin-status-select" className="ui-label">
              Status Pendaftaran
            </label>
            <select
              id="admin-status-select"
              className="ui-input"
              value={registrationStatus}
              onChange={(e) => setRegistrationStatus(e.target.value as RegistrationStatus)}
            >
              <option value="pending">Menunggu</option>
              <option value="accepted">Diterima</option>
              <option value="rejected">Ditolak</option>
              <option value="cancelled">Dibatalkan</option>
            </select>
          </div>

          <div className="action-row action-row-mobile-full" style={{ marginTop: '8px' }}>
            <Button
              type="button"
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/admin/pendaftaran')}
            >
              Kembali
            </Button>
            <Button type="submit" variant="primary" icon={<Save size={16} />}>
              {isEditMode ? 'Simpan Perubahan' : 'Simpan Pendaftaran'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
