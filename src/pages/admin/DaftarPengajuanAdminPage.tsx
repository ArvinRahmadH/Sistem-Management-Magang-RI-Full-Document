import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSearch, RotateCcw } from 'lucide-react';
import { useSimpkn } from '../../context/SimpknContext';
import { RequestStatus } from '../../types';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDateId } from '../../utils/formatters';
import '../Pages.css';

type StatusFilter = 'all' | RequestStatus;

export const DaftarPengajuanAdminPage: React.FC = () => {
  const { data, getStudentById, getRegistrationById } = useSimpkn();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const allRequests = data.cancellationRequests;

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return [...allRequests]
      .filter((req) => {
        if (statusFilter !== 'all' && req.request_status !== statusFilter) {
          return false;
        }
        if (!q) return true;

        const student = getStudentById(req.student_id);
        const registration = getRegistrationById(req.registration_id);
        const nameMatch = student?.name.toLowerCase().includes(q) ?? false;
        const nimMatch = student?.nim.toLowerCase().includes(q) ?? false;
        const instMatch = registration?.institution_name.toLowerCase().includes(q) ?? false;
        const idMatch = req.request_id.toLowerCase().includes(q);
        return nameMatch || nimMatch || instMatch || idMatch;
      })
      .sort((a, b) => {
        if (a.request_status === 'pending' && b.request_status !== 'pending') return -1;
        if (a.request_status !== 'pending' && b.request_status === 'pending') return 1;
        return new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime();
      });
  }, [allRequests, searchQuery, statusFilter, getStudentById, getRegistrationById]);

  const filterOptions: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'pending', label: 'Menunggu' },
    { value: 'approved', label: 'Disetujui' },
    { value: 'rejected', label: 'Ditolak' },
  ];

  const hasActiveFilters = searchQuery.trim() !== '' || statusFilter !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <div className="stack-xl">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pengajuan Pembatalan PKN</h1>
          <p className="page-subtitle">
            Periksa daftar pengajuan pembatalan pendaftaran PKN dari mahasiswa.
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card padding="compact">
        <div className="filter-toolbar">
          <div className="filter-search">
            <Input
              label="Cari Mahasiswa"
              placeholder="Cari nama mahasiswa atau NIM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="ui-field">
            <span className="ui-label">Filter Status</span>
            <div className="filter-status-group" role="group" aria-label="Filter status pengajuan">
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

      {/* Requests Table / Mobile Card List */}
      <Card>
        {allRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileSearch size={22} />
            </div>
            <p className="text-body" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Belum ada pengajuan pembatalan yang masuk.
            </p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileSearch size={22} />
            </div>
            <p className="text-body" style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
              Pengajuan tidak ditemukan.
            </p>
            <p className="text-small">
              Tidak ada pengajuan yang cocok dengan kata kunci atau filter status yang dipilih.
            </p>
            <Button variant="secondary" onClick={handleResetFilters}>
              Tampilkan Semua Pengajuan
            </Button>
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
                  {filteredRequests.map((req) => {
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
              {filteredRequests.map((req) => {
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
      </Card>
    </div>
  );
};
