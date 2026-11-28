import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, FileStack, XCircle } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateId } from '../../utils/formatters';
import '../Pages.css';

export const AdminDashboardPage: React.FC = () => {
  const { data, getStudentById, getRegistrationById } = useSimpkn();
  const navigate = useNavigate();

  const requests = data.cancellationRequests;
  const totalCount = requests.length;
  const pendingCount = requests.filter((r) => r.request_status === 'pending').length;
  const approvedCount = requests.filter((r) => r.request_status === 'approved').length;
  const rejectedCount = requests.filter((r) => r.request_status === 'rejected').length;

  const recentRegistrations = [...data.registrations]
    .sort((a, b) => {
      if (a.registration_status === 'pending' && b.registration_status !== 'pending') return -1;
      if (a.registration_status !== 'pending' && b.registration_status === 'pending') return 1;
      return new Date(b.registered_at).getTime() - new Date(a.registered_at).getTime();
    })
    .slice(0, 5);

  const recentRequests = [...requests]
    .sort((a, b) => {
      if (a.request_status === 'pending' && b.request_status !== 'pending') return -1;
      if (a.request_status !== 'pending' && b.request_status === 'pending') return 1;
      return new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime();
    })
    .slice(0, 5);

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Admin PKN</h1>
          <p className="page-subtitle">
            Ringkasan pengajuan pembatalan pendaftaran PKN yang perlu ditinjau dan dikelola.
          </p>
        </div>
        <Button
          variant="primary"
          icon={<ArrowRight size={16} />}
          onClick={() => navigate('/admin/pengajuan')}
        >
          Kelola Pengajuan
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid-4">
        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Total Pengajuan</span>
            <span className="stat-icon">
              <FileStack size={18} />
            </span>
          </div>
          <div className="stat-value">{totalCount}</div>
          <span className="stat-meta">Seluruh permohonan pembatalan</span>
        </Card>

        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Menunggu</span>
            <span
              className="stat-icon"
              style={{
                backgroundColor: 'var(--status-pending-bg)',
                color: 'var(--status-pending-text)',
              }}
            >
              <Clock size={18} />
            </span>
          </div>
          <div className="stat-value">{pendingCount}</div>
          <span className="stat-meta">Perlu pemeriksaan admin</span>
        </Card>

        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Disetujui</span>
            <span
              className="stat-icon"
              style={{
                backgroundColor: 'var(--status-approved-bg)',
                color: 'var(--status-approved-text)',
              }}
            >
              <CheckCircle2 size={18} />
            </span>
          </div>
          <div className="stat-value">{approvedCount}</div>
          <span className="stat-meta">Pendaftaran dibatalkan</span>
        </Card>

        <Card padding="compact" className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Ditolak</span>
            <span
              className="stat-icon"
              style={{
                backgroundColor: 'var(--status-rejected-bg)',
                color: 'var(--status-rejected-text)',
              }}
            >
              <XCircle size={18} />
            </span>
          </div>
          <div className="stat-value">{rejectedCount}</div>
          <span className="stat-meta">Pendaftaran tetap diterima</span>
        </Card>
      </div>

      {/* Pengajuan Terbaru */}
      <Card>
        <div className="stack-md">
          <div className="page-header">
            <div>
              <h2 className="section-title">Pengajuan Pembatalan Terbaru</h2>
              <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                Pengajuan berstatus Menunggu diprioritaskan di bagian atas daftar.
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/admin/pengajuan')}>
              Lihat Semua Pengajuan
            </Button>
          </div>

          {recentRequests.length === 0 ? (
            <div className="empty-state">
              <p className="text-body">Belum ada pengajuan pembatalan yang masuk.</p>
            </div>
          ) : (
            <>
              <div className="table-wrapper desktop-table-only">
                <table className="ui-table">
                  <thead>
                    <tr>
                      <th>NIM</th>
                      <th>Nama Mahasiswa</th>
                      <th>Instansi</th>
                      <th>Tanggal Pengajuan</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRequests.map((req) => {
                      const student = getStudentById(req.student_id);
                      const registration = getRegistrationById(req.registration_id);
                      return (
                        <tr key={req.request_id}>
                          <td style={{ fontWeight: 500 }}>{student?.nim || '-'}</td>
                          <td style={{ fontWeight: 600 }}>{student?.name || '-'}</td>
                          <td>{registration?.institution_name || '-'}</td>
                          <td>{formatDateId(req.submitted_at)}</td>
                          <td>
                            <StatusBadge status={req.request_status} />
                          </td>
                          <td>
                            <Button
                              variant="secondary"
                              className="table-action-btn"
                              onClick={() => navigate(`/admin/pengajuan/${req.request_id}`)}
                            >
                              Detail
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mobile-card-list">
                {recentRequests.map((req) => {
                  const student = getStudentById(req.student_id);
                  const registration = getRegistrationById(req.registration_id);
                  return (
                    <div key={req.request_id} className="mobile-list-item">
                      <div className="mobile-list-item-top">
                        <div>
                          <div style={{ fontWeight: 600 }}>{student?.name || '-'}</div>
                          <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                            NIM: {student?.nim || '-'}
                          </div>
                        </div>
                        <StatusBadge status={req.request_status} />
                      </div>
                      <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                        <div>{registration?.institution_name || '-'}</div>
                        <div>Diajukan: {formatDateId(req.submitted_at)}</div>
                      </div>
                      <Button
                        variant="secondary"
                        fullWidth
                        onClick={() => navigate(`/admin/pengajuan/${req.request_id}`)}
                      >
                        Detail
                      </Button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </Card>

      {/* Pendaftaran Magang Terbaru */}
      <Card>
        <div className="stack-md">
          <div className="page-header">
            <div>
              <h2 className="section-title">Pendaftaran Magang Mahasiswa Terbaru</h2>
              <p className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                Data pendaftaran magang yang dibuat mahasiswa langsung tampil di sini untuk dikelola.
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/admin/pendaftaran')}>
              Kelola Pendaftaran Magang
            </Button>
          </div>

          {recentRegistrations.length === 0 ? (
            <div className="empty-state">
              <p className="text-body">Belum ada data pendaftaran magang.</p>
            </div>
          ) : (
            <>
              <div className="table-wrapper desktop-table-only">
                <table className="ui-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>NIM</th>
                      <th>Nama Mahasiswa</th>
                      <th>Instansi</th>
                      <th>Tanggal Daftar</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentRegistrations.map((reg) => {
                      const student = getStudentById(reg.student_id);
                      return (
                        <tr key={reg.registration_id}>
                          <td style={{ fontWeight: 600 }}>{reg.registration_id}</td>
                          <td>{student?.nim || '-'}</td>
                          <td style={{ fontWeight: 600 }}>{student?.name || '-'}</td>
                          <td>{reg.institution_name}</td>
                          <td>{formatDateId(reg.registered_at)}</td>
                          <td>
                            <StatusBadge status={reg.registration_status} />
                          </td>
                          <td>
                            <Button
                              variant="secondary"
                              className="table-action-btn"
                              onClick={() => navigate(`/admin/pendaftaran/${reg.registration_id}`)}
                            >
                              Detail
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mobile-card-list">
                {recentRegistrations.map((reg) => {
                  const student = getStudentById(reg.student_id);
                  return (
                    <div key={reg.registration_id} className="mobile-list-item">
                      <div className="mobile-list-item-top">
                        <div>
                          <div style={{ fontWeight: 600 }}>{student?.name || '-'}</div>
                          <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                            {reg.registration_id} • NIM: {student?.nim || '-'}
                          </div>
                        </div>
                        <StatusBadge status={reg.registration_status} />
                      </div>
                      <div className="text-small" style={{ color: 'var(--color-text-secondary)' }}>
                        <div>{reg.institution_name}</div>
                        <div>Terdaftar: {formatDateId(reg.registered_at)}</div>
                      </div>
                      <Button
                        variant="secondary"
                        fullWidth
                        onClick={() => navigate(`/admin/pendaftaran/${reg.registration_id}`)}
                      >
                        Detail
                      </Button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
};
