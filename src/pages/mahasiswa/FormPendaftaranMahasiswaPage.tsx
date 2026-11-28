import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import '../Pages.css';

export const FormPendaftaranMahasiswaPage: React.FC = () => {
  const { registrationId } = useParams<{ registrationId: string }>();
  const isEditMode = Boolean(registrationId);
  const navigate = useNavigate();

  const {
    session,
    getStudentById,
    getRegistrationById,
    createRegistration,
    updateRegistration,
  } = useSimpkn();

  const student = session?.student_id ? getStudentById(session.student_id) : undefined;
  const existingRegistration = registrationId ? getRegistrationById(registrationId) : undefined;

  const [institutionName, setInstitutionName] = useState('');
  const [institutionAddress, setInstitutionAddress] = useState('');
  const [internshipPeriod, setInternshipPeriod] = useState('');
  const [supervisorName, setSupervisorName] = useState('');
  const [errors, setErrors] = useState<{
    institutionName?: string;
    institutionAddress?: string;
    internshipPeriod?: string;
    form?: string;
  }>({});

  useEffect(() => {
    if (isEditMode && existingRegistration) {
      setInstitutionName(existingRegistration.institution_name);
      setInstitutionAddress(existingRegistration.institution_address);
      setInternshipPeriod(existingRegistration.internship_period);
      setSupervisorName(
        existingRegistration.supervisor_name === 'Belum ditentukan'
          ? ''
          : existingRegistration.supervisor_name
      );
    }
  }, [isEditMode, existingRegistration]);

  if (!student) {
    return (
      <Card>
        <Alert variant="error">Data mahasiswa tidak ditemukan.</Alert>
      </Card>
    );
  }

  if (
    isEditMode &&
    (!existingRegistration || existingRegistration.student_id !== student.student_id)
  ) {
    return (
      <Card>
        <div className="stack-md">
          <Alert variant="error">Data pendaftaran yang ingin diubah tidak ditemukan.</Alert>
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

  if (isEditMode && existingRegistration?.registration_status === 'cancelled') {
    return (
      <Card>
        <div className="stack-md">
          <Alert variant="warning">
            Pendaftaran yang sudah berstatus Dibatalkan tidak dapat diubah.
          </Alert>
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
      });

      if (!result.ok) {
        setErrors({ form: result.error });
        return;
      }

      navigate('/mahasiswa/pendaftaran', {
        state: {
          feedbackMessage: `Data pendaftaran ${existingRegistration.registration_id} berhasil diperbarui.`,
        },
      });
    } else {
      const result = createRegistration({
        studentId: student.student_id,
        institutionName,
        institutionAddress,
        internshipPeriod,
        supervisorName,
      });

      if (!result.ok || !result.registration) {
        setErrors({ form: result.error });
        return;
      }

      navigate('/mahasiswa/pendaftaran', {
        state: {
          feedbackMessage: `Pendaftaran magang (${result.registration.registration_id}) berhasil dibuat dan telah muncul di daftar pendaftaran admin.`,
        },
      });
    }
  };

  return (
    <div className="form-narrow stack-lg">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEditMode ? 'Ubah Data Pendaftaran Magang' : 'Buat Pendaftaran Magang / PKN'}
          </h1>
          <p className="page-subtitle">
            {isEditMode
              ? 'Perbarui informasi instansi atau periode magang pada pendaftaran Anda.'
              : 'Lengkapi formulir berikut untuk mendaftarkan tempat Praktik Kerja Nyata / Magang.'}
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} noValidate className="stack-lg">
          <div className="stack-sm">
            <h2 className="section-title">Identitas Mahasiswa</h2>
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
                  <span className="info-label">Program Studi</span>
                  <span className="info-value">{student.program_study}</span>
                </div>
              </div>
            </div>
          </div>

          {!isEditMode && (
            <Alert variant="info">
              Setelah disimpan, pendaftaran magang baru akan berstatus <strong>Menunggu</strong>{' '}
              dan langsung muncul di halaman Admin untuk ditinjau.
            </Alert>
          )}

          {errors.form && <Alert variant="error">{errors.form}</Alert>}

          <div className="stack-md">
            <Input
              label="Instansi Tempat Magang / PKN"
              name="institution_name"
              required
              placeholder="Contoh: PT Telekomunikasi Indonesia Tbk"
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
              helperText="Kosongkan apabila dosen pembimbing belum ditentukan."
              value={supervisorName}
              onChange={(e) => setSupervisorName(e.target.value)}
            />
          </div>

          <div className="action-row action-row-mobile-full">
            <Button
              type="button"
              variant="secondary"
              icon={<ArrowLeft size={16} />}
              onClick={() => navigate('/mahasiswa/pendaftaran')}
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
