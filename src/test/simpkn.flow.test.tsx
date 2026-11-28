import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('SIMPKN Prototype – End-to-End Flows', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, '', '/login');
  });

  it('validates login inputs, rejects invalid credentials, and enforces role-based routes', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    // Empty login validation (AC-03)
    await user.click(screen.getByRole('button', { name: 'Masuk' }));
    expect(screen.getByText('Username atau NIM wajib diisi.')).toBeInTheDocument();
    expect(screen.getByText('Password wajib diisi.')).toBeInTheDocument();

    // Invalid credentials (AC-03)
    await user.type(screen.getByLabelText(/Username atau NIM/i), 'invalid-user');
    await user.type(screen.getByLabelText(/^Password/i), 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));
    expect(screen.getByText('Username atau password tidak sesuai.')).toBeInTheDocument();

    // Valid student login (AC-01)
    await user.clear(screen.getByLabelText(/Username atau NIM/i));
    await user.clear(screen.getByLabelText(/^Password/i));
    await user.type(screen.getByLabelText(/Username atau NIM/i), '215150200111001');
    await user.type(screen.getByLabelText(/^Password/i), 'password123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByText(/Selamat datang, Budi Santoso/i)).toBeInTheDocument();

    // Role guard: student navigating to /admin/dashboard stays on student dashboard (AC-04)
    window.history.pushState({}, '', '/admin/dashboard');
    render(<App />);
    expect(await screen.findAllByText(/Selamat datang, Budi Santoso/i)).not.toHaveLength(0);
  });

  it('completes full student submission, persistence across reload, admin approve/reject, and student result view', async () => {
    const user = userEvent.setup({ delay: null });
    const { unmount } = render(<App />);

    // 1. Login as Student 1 (Budi Santoso)
    await user.type(screen.getByLabelText(/Username atau NIM/i), '215150200111001');
    await user.type(screen.getByLabelText(/^Password/i), 'password123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByText(/Selamat datang, Budi Santoso/i)).toBeInTheDocument();
    expect(screen.getByText('Belum Ada Pengajuan')).toBeInTheDocument();

    // 2. Navigate to Data Pendaftaran (AC-07, AC-08, AC-09, AC-36)
    await user.click(screen.getByRole('button', { name: /Lihat Data Pendaftaran/i }));
    expect(await screen.findByRole('heading', { name: 'Data Pendaftaran PKN' })).toBeInTheDocument();
    expect(screen.getByText('Anda belum memiliki pengajuan pembatalan.')).toBeInTheDocument();

    // Check Detail Pendaftaran page and Kembali
    await user.click(screen.getByRole('button', { name: /^Detail$/i }));
    expect(await screen.findByRole('heading', { name: 'Detail Pendaftaran PKN' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^Kembali$/i }));
    expect(await screen.findByRole('heading', { name: 'Data Pendaftaran PKN' })).toBeInTheDocument();

    // 3. Open Cancellation Form (AC-10, AC-11)
    const ajukanButtons = screen.getAllByRole('button', { name: 'Ajukan Pembatalan Pendaftaran' });
    await user.click(ajukanButtons[0]);
    expect(await screen.findByRole('heading', { name: 'Pengajuan Pembatalan Pendaftaran' })).toBeInTheDocument();

    // Empty reason validation (AC-12, AC-13)
    await user.click(screen.getByRole('button', { name: 'Kirim Pengajuan' }));
    expect(screen.getByText('Silakan isi alasan pembatalan terlebih dahulu.')).toBeInTheDocument();

    // Type reason and test Modal Kembali preserves input (INTERACTION 5.3 & 5.5)
    const reasonText = 'Mendapat kesempatan riset tugas akhir di laboratorium universitas.';
    await user.type(screen.getByLabelText(/Alasan Pembatalan/i), reasonText);
    await user.click(screen.getByRole('button', { name: 'Kirim Pengajuan' }));

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Konfirmasi Pengajuan Pembatalan')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Kembali' }));
    expect(screen.getByLabelText(/Alasan Pembatalan/i)).toHaveValue(reasonText);

    // Submit & confirm (AC-14, AC-15, AC-16, AC-17)
    await user.click(screen.getByRole('button', { name: 'Kirim Pengajuan' }));
    const confirmDialog = await screen.findByRole('dialog');
    await user.click(within(confirmDialog).getByRole('button', { name: 'Konfirmasi Pengajuan' }));

    expect(await screen.findByRole('heading', { name: 'Pengajuan Berhasil Dikirim' })).toBeInTheDocument();
    expect(
      screen.getByText('Pengajuan pembatalan berhasil dikirim. Silakan menunggu proses pemeriksaan oleh admin.')
    ).toBeInTheDocument();
    expect(screen.getByText('Menunggu')).toBeInTheDocument();
    expect(screen.getByText('Diterima')).toBeInTheDocument();

    // View Detail Pengajuan (AC-19)
    await user.click(screen.getByRole('button', { name: 'Lihat Status Pengajuan' }));
    expect(await screen.findByRole('heading', { name: 'Detail Pengajuan Pembatalan' })).toBeInTheDocument();
    expect(screen.getByText(reasonText)).toBeInTheDocument();

    // Verify cannot submit second request while pending (AC-18)
    await user.click(screen.getByRole('button', { name: /Kembali ke Data Pendaftaran/i }));
    const disabledAjukan = await screen.findByRole('button', {
      name: 'Ajukan Pembatalan Pendaftaran',
    });
    expect(disabledAjukan).toBeDisabled();

    // Simulate page reload (AC-38)
    unmount();
    const viewAfterReload = render(<App />);
    expect(await screen.findByRole('heading', { name: 'Data Pendaftaran PKN' })).toBeInTheDocument();
    expect(screen.getAllByText('Menunggu').length).toBeGreaterThan(0);

    // 4. Logout as student (AC-05)
    await user.click(screen.getByRole('button', { name: 'Keluar' }));
    const logoutDialog = await screen.findByRole('dialog');
    await user.click(within(logoutDialog).getByRole('button', { name: 'Ya, Keluar' }));
    expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument();

    // 5. Login as Admin (AC-02)
    await user.type(screen.getByLabelText(/Username atau NIM/i), 'admin.pkn');
    await user.type(screen.getByLabelText(/^Password/i), 'admin123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByRole('heading', { name: 'Dashboard Admin PKN' })).toBeInTheDocument();

    // Navigate to Pengajuan Pembatalan (AC-20, AC-21, AC-23)
    await user.click(screen.getByRole('button', { name: 'Kelola Pengajuan' }));
    expect(await screen.findByRole('heading', { name: 'Pengajuan Pembatalan PKN' })).toBeInTheDocument();

    // Test search not found -> reset
    await user.type(screen.getByLabelText('Cari Mahasiswa'), 'zzzz-nonexistent');
    expect(screen.getByText('Pengajuan tidak ditemukan.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Tampilkan Semua Pengajuan' }));

    // Search Budi Santoso and test status filters (AC-22, AC-23)
    await user.click(screen.getByRole('button', { name: 'Menunggu' }));
    expect(screen.getAllByText('Menunggu').length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: 'Semua' }));

    await user.type(screen.getByLabelText('Cari Mahasiswa'), 'Budi Santoso');
    const detailButtons = screen.getAllByRole('button', { name: 'Detail' });
    await user.click(detailButtons[0]);

    expect(await screen.findByRole('heading', { name: 'Detail Pengajuan Pembatalan' })).toBeInTheDocument();

    // Approve Budi's request with admin note (AC-24, AC-26, AC-27, AC-28, AC-30)
    await user.type(
      screen.getByLabelText(/Catatan Admin/i),
      'Disetujui sesuai surat rekomendasi dosen.'
    );
    await user.click(screen.getByRole('button', { name: 'Setujui Pengajuan' }));
    const approveModal = await screen.findByRole('dialog');
    await user.click(within(approveModal).getByRole('button', { name: 'Konfirmasi Setujui' }));

    expect(await screen.findByText('Pengajuan pembatalan berhasil disetujui.')).toBeInTheDocument();
    expect(screen.getByText('Dibatalkan')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Setujui Pengajuan' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Tolak Pengajuan' })).not.toBeInTheDocument();

    // Go back and Reject Siti Aminah's request (AC-25, AC-29)
    await user.click(screen.getByRole('button', { name: /Kembali ke Daftar Pengajuan/i }));
    await user.clear(screen.getByLabelText('Cari Mahasiswa'));
    await user.type(screen.getByLabelText('Cari Mahasiswa'), 'Siti Aminah');
    await user.click(screen.getAllByRole('button', { name: 'Detail' })[0]);

    await user.type(
      screen.getByLabelText(/Catatan Admin/i),
      'Surat penerimaan instansi sudah aktif.'
    );
    await user.click(screen.getByRole('button', { name: 'Tolak Pengajuan' }));
    const rejectModal = await screen.findByRole('dialog');
    await user.click(within(rejectModal).getByRole('button', { name: 'Konfirmasi Tolak' }));

    expect(await screen.findByText('Pengajuan pembatalan berhasil ditolak.')).toBeInTheDocument();
    expect(screen.getAllByText('Diterima').length).toBeGreaterThan(0);
    expect(screen.queryByRole('button', { name: 'Tolak Pengajuan' })).not.toBeInTheDocument();

    // Simulate reload while logged in as Admin (AC-38)
    viewAfterReload.unmount();
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Detail Pengajuan Pembatalan' })).toBeInTheDocument();
    expect(screen.getByText('Surat penerimaan instansi sudah aktif.')).toBeInTheDocument();

    // Logout Admin & Login as Budi to verify student sees final approved status & note
    await user.click(screen.getByRole('button', { name: 'Keluar' }));
    const adminLogoutModal = await screen.findByRole('dialog');
    await user.click(within(adminLogoutModal).getByRole('button', { name: 'Ya, Keluar' }));

    await user.type(screen.getByLabelText(/Username atau NIM/i), '215150200111001');
    await user.type(screen.getByLabelText(/^Password/i), 'password123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByText(/Pembatalan Disetujui/i)).toBeInTheDocument();
    expect(screen.getAllByText('Dibatalkan').length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: 'Lihat Detail Pengajuan' }));
    expect(await screen.findByText('Disetujui sesuai surat rekomendasi dosen.')).toBeInTheDocument();
  }, 15000);

  it('supports demo account quick-fill and reset demo data on LoginPage', async () => {
    const user = userEvent.setup({ delay: null });
    localStorage.setItem(
      'simpkn_prototype_data_v1',
      JSON.stringify({ students: [], registrations: [], cancellationRequests: [] })
    );
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Reset Data Demo/i }));
    expect(screen.getByText('Data demo berhasil dikembalikan ke kondisi awal.')).toBeInTheDocument();

    const fillButtons = screen.getAllByRole('button', { name: 'Gunakan Akun' });
    await user.click(fillButtons[0]);
    expect(screen.getByLabelText(/Username atau NIM/i)).toHaveValue('215150200111001');
    expect(screen.getByLabelText(/^Password/i)).toHaveValue('password123');

    await user.click(screen.getByRole('button', { name: 'Masuk' }));
    expect(await screen.findByText(/Selamat datang, Budi Santoso/i)).toBeInTheDocument();
  });

  it('supports student internship registration CRUD and shows created data in admin portal', async () => {
    const user = userEvent.setup({ delay: null });
    const { unmount } = render(<App />);

    // 1. Login as Citra Kirana (no registrations initially)
    await user.type(screen.getByLabelText(/Username atau NIM/i), '215150200111006');
    await user.type(screen.getByLabelText(/^Password/i), 'password123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByText(/Selamat datang, Citra Kirana/i)).toBeInTheDocument();
    expect(screen.getByText('Belum Ada Pendaftaran')).toBeInTheDocument();

    // 2. Create new registration with validation check
    await user.click(screen.getByRole('button', { name: /Buat Pendaftaran Magang/i }));
    expect(
      await screen.findByRole('heading', { name: /Buat Pendaftaran Magang/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Simpan Pendaftaran' }));
    expect(screen.getByText('Nama instansi tempat magang wajib diisi.')).toBeInTheDocument();
    expect(screen.getByText('Alamat instansi wajib diisi.')).toBeInTheDocument();
    expect(screen.getByText('Periode magang wajib diisi.')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Instansi Tempat Magang/i), 'PT GoTo Gojek Tokopedia');
    await user.type(screen.getByLabelText(/Alamat Instansi/i), 'Jl. Iskandarsyah II, Jakarta');
    await user.type(
      screen.getByLabelText(/Periode Magang/i),
      'Semester Genap 2025/2026 (Februari – Mei 2026)'
    );
    await user.click(screen.getByRole('button', { name: 'Simpan Pendaftaran' }));

    expect(await screen.findByRole('heading', { name: 'Data Pendaftaran PKN' })).toBeInTheDocument();
    expect(screen.getByText('PT GoTo Gojek Tokopedia')).toBeInTheDocument();
    expect(screen.getByText('Menunggu')).toBeInTheDocument();

    // 3. Edit registration
    await user.click(screen.getByRole('button', { name: 'Edit' }));
    const instInput = await screen.findByLabelText(/Instansi Tempat Magang/i);
    await user.clear(instInput);
    await user.type(instInput, 'PT GoTo Indonesia Tbk');
    await user.click(screen.getByRole('button', { name: 'Simpan Perubahan' }));

    expect(await screen.findByText('PT GoTo Indonesia Tbk')).toBeInTheDocument();

    // 4. Logout & Login as Admin to verify created registration appears in Admin
    await user.click(screen.getByRole('button', { name: 'Keluar' }));
    const logoutModal = await screen.findByRole('dialog');
    await user.click(within(logoutModal).getByRole('button', { name: 'Ya, Keluar' }));

    await user.type(screen.getByLabelText(/Username atau NIM/i), 'admin.pkn');
    await user.type(screen.getByLabelText(/^Password/i), 'admin123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByRole('heading', { name: 'Dashboard Admin PKN' })).toBeInTheDocument();
    expect(screen.getAllByText('PT GoTo Indonesia Tbk').length).toBeGreaterThan(0);

    // Navigate to Pendaftaran Magang page and approve Citra's registration
    await user.click(screen.getByRole('button', { name: 'Kelola Pendaftaran Magang' }));
    expect(await screen.findByRole('heading', { name: 'Pendaftaran Magang / PKN' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('Cari Pendaftaran'), 'Citra Kirana');
    await user.click(screen.getAllByRole('button', { name: 'Detail' })[0]);

    expect(await screen.findByRole('heading', { name: 'Detail Pendaftaran Magang' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Setujui Pendaftaran' }));
    const confirmApprove = await screen.findByRole('dialog');
    await user.click(within(confirmApprove).getByRole('button', { name: 'Ya, Setujui' }));

    expect(await screen.findByText(/Pendaftaran magang berhasil disetujui/i)).toBeInTheDocument();
    expect(screen.getAllByText('Diterima').length).toBeGreaterThan(0);

    // Reload page and confirm persistence
    unmount();
    render(<App />);
    expect(await screen.findByText('PT GoTo Indonesia Tbk')).toBeInTheDocument();
    expect(screen.getAllByText('Diterima').length).toBeGreaterThan(0);

    // Switch back to Citra and test Delete registration
    await user.click(screen.getByRole('button', { name: 'Keluar' }));
    const adminLogout = await screen.findByRole('dialog');
    await user.click(within(adminLogout).getByRole('button', { name: 'Ya, Keluar' }));

    await user.type(screen.getByLabelText(/Username atau NIM/i), '215150200111006');
    await user.type(screen.getByLabelText(/^Password/i), 'password123');
    await user.click(screen.getByRole('button', { name: 'Masuk' }));

    await user.click(await screen.findByRole('button', { name: /Lihat Data Pendaftaran/i }));
    expect(await screen.findByRole('button', { name: 'Ajukan Pembatalan Pendaftaran' })).toBeEnabled();

    await user.click(screen.getByRole('button', { name: 'Hapus' }));
    const deleteDialog = await screen.findByRole('dialog');
    await user.click(within(deleteDialog).getByRole('button', { name: 'Ya, Hapus' }));
    expect(
      await screen.findByText('Anda belum memiliki data pendaftaran magang / PKN.')
    ).toBeInTheDocument();
  }, 15000);
});
