import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Eye, FileSearch, Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { Registration, RegistrationStatus } from '../../types';
import { Alert } from '../../components/ui/Alert';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateId } from '../../utils/formatters';
import '../Pages.css';

type RegStatusFilter = 'all' | RegistrationStatus;

export const DaftarPendaftaranAdminPage: React.FC = () => {
  const { data, getStudentById, deleteRegistration } = useSimpkn();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as { feedbackMessage?: string } | null;

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<RegStatusFilter>('all');
  const [deleteTarget, setDeleteTarget] = useState<Registration | null>(null);
  const [feedback, setFeedback] = useState<{
    variant: 'success' | 'error';
    text: string;
  } | null>(
    routeState?.feedbackMessage
      ? { variant: 'success', text: routeState.feedbackMessage }
      : null
  );

  const allRegistrations = data.registrations;

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return [...allRegistrations]
      .filter((reg) => {
        if (statusFilter !== 'all' && reg.registration_status !== statusFilter) {
          return false;
        }
        if (!q) return true;

        const student = getStudentById(reg.student_id);
        const nameMatch = student?.name.toLowerCase().includes(q) ?? false;
        const nimMatch = student?.nim.toLowerCase().includes(q) ?? false;
        const instMatch = reg.institution_name.toLowerCase().includes(q);
        const idMatch = reg.registration_id.toLowerCase().includes(q);
        return nameMatch || nimMatch || instMatch || idMatch;
      })
      .sort((a, b) => {
        if (a.registration_status === 'pending' && b.registration_status !== 'pending') return -1;
        if (a.registration_status !== 'pending' && b.registration_status === 'pending') return 1;
        return new Date(b.registered_at).getTime() - new Date(a.registered_at).getTime();
      });
  }, [allRegistrations, searchQuery, statusFilter, getStudentById]);

  const filterOptions: { value: RegStatusFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'pending', label: 'Menunggu' },
    { value: 'accepted', label: 'Diterima' },
    { value: 'rejected', label: 'Ditolak' },
    { value: 'cancelled', label: 'Dibatalkan' },
  ];

  const hasActiveFilters = searchQuery.trim() !== '' || statusFilter !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const result = deleteRegistration(deleteTarget.registration_id);
    const idLabel = deleteTarget.registration_id;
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
      text: `Data pendaftaran ${idLabel} berhasil dihapus.`,
    });
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pendaftaran Magang / PKN</h1>
          <p className="page-subtitle">
            Kelola seluruh data pendaftaran magang yang dibuat mahasiswa maupun admin.
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus size={16} />}
          onClick={() => navigate('/admin/pendaftaran/buat')}
        >
          Tambah Pendaftaran
        </Button>
      </div>

      {feedback && <Alert variant={feedback.variant}>{feedback.text}</Alert>}

      {/* Search and Filter */}
      <Card padding="compact">
        <div className="filter-toolbar">
          <div className="filter-search">
            <Input
              label="Cari Pendaftaran"
              placeholder="Cari nama mahasiswa, NIM, atau instansi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="ui-field">
            <span className="ui-label">Filter Status</span>
            <div className="filter-status-group" role="group" aria-label="Filter status pendaftaran">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`filter-chip ${
                    statusFilter === opt.value ? 'filter-chip-active' : ''
                  }`}
                  onClick={() => setStatusFilter(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
              {hasActiveFilters && (
                <Button
                  variant="secondary"
                  icon={<RotateCcw size={15} />}
                  onClick={handleResetFilters}
                >
                  Hapus Filter
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Table / Mobile Cards */}
      <Card>
        {allRegistrations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileSearch size={22} />
            </div>
            <p className="text-body" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Belum ada data pendaftaran magang yang masuk.
            </p>
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => navigate('/admin/pendaftaran/buat')}
            >
              Tambah Pendaftaran
            </Button>
          </div>
        ) : filteredRegistrations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileSearch size={22} />
            </div>
            <p className="text-body" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Data pendaftaran tidak ditemukan.
            </p>
            <Button variant="secondary" onClick={handleResetFilters}>
              Tampilkan Semua Pendaftaran
            </Button>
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
                  {filteredRegistrations.map((reg) => {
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
                          <div className="action-row" style={{ gap: '6px', flexWrap: 'nowrap' }}>
                            <Button
                              variant="secondary"
                              className="table-action-btn"
                              icon={<Eye size={14} />}
                              onClick={() => navigate(`/admin/pendaftaran/${reg.registration_id}`)}
                            >
                              Detail
                            </Button>
                            <Button
                              variant="secondary"
                              className="table-action-btn"
                              icon={<Pencil size={14} />}
                              onClick={() =>
                                navigate(`/admin/pendaftaran/${reg.registration_id}/edit`)
                              }
                            >
                              Edit
                            </Button>
                            <Button
                              variant="secondary"
                              className="table-action-btn"
                              icon={<Trash2 size={14} />}
                              onClick={() => setDeleteTarget(reg)}
                              aria-label={`Hapus ${reg.registration_id}`}
                            >
                              Hapus
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mobile-card-list">
              {filteredRegistrations.map((reg) => {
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
                    <div className="action-row action-row-mobile-full">
                      <Button
                        variant="secondary"
                        onClick={() => navigate(`/admin/pendaftaran/${reg.registration_id}`)}
                      >
                        Detail
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() =>
                          navigate(`/admin/pendaftaran/${reg.registration_id}/edit`)
                        }
                      >
                        Edit
                      </Button>
                      <Button variant="secondary" onClick={() => setDeleteTarget(reg)}>
                        Hapus
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>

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
          Apakah Anda yakin ingin menghapus data pendaftaran ini?
        </p>
        {deleteTarget && (
          <p>
            Pendaftaran <strong>{deleteTarget.registration_id}</strong> (
            {deleteTarget.institution_name}) akan dihapus permanen.
          </p>
        )}
      </Modal>
    </div>
  );
};
