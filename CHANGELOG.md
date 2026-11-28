# Changelog

Seluruh perubahan penting pada prototipe aplikasi **SIMPKN** didokumentasikan pada berkas ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

---

## [1.1.0] - 2026-11-28

### Ditambahkan
- **CRUD Pendaftaran Magang / PKN (Mahasiswa)**:
  - Mahasiswa dapat membuat pendaftaran magang baru melalui halaman [FormPendaftaranMahasiswaPage.tsx](src/pages/mahasiswa/FormPendaftaranMahasiswaPage.tsx) (`/mahasiswa/pendaftaran/buat`) dengan validasi input wajib (*Instansi*, *Alamat Instansi*, *Periode Magang*) dan *Dosen Pembimbing (Opsional)*.
  - Mahasiswa dapat melihat daftar pendaftaran, membuka detail pendaftaran ([DetailPendaftaranPage.tsx](src/pages/mahasiswa/DetailPendaftaranPage.tsx)), mengubah data pendaftaran (`/mahasiswa/pendaftaran/:registrationId/edit`), dan menghapus data pendaftaran dengan modal konfirmasi pada [DataPendaftaranPage.tsx](src/pages/mahasiswa/DataPendaftaranPage.tsx).
  - Mendukung lebih dari satu data pendaftaran magang per mahasiswa dan pembaruan ringkasan pada [MahasiswaDashboardPage.tsx](src/pages/mahasiswa/MahasiswaDashboardPage.tsx).
- **Tampilan & Pengelolaan Pendaftaran Magang (Admin)**:
  - Menambahkan menu navigasi **Pendaftaran Magang** (`/admin/pendaftaran`) pada [AppLayout.tsx](src/components/layout/AppLayout.tsx).
  - Menambahkan bagian **Pendaftaran Magang Mahasiswa Terbaru** pada [AdminDashboardPage.tsx](src/pages/admin/AdminDashboardPage.tsx) sehingga pendaftaran yang baru dibuat mahasiswa langsung muncul di dashboard admin.
  - Membuat halaman [DaftarPendaftaranAdminPage.tsx](src/pages/admin/DaftarPendaftaranAdminPage.tsx) (pencarian nama/NIM/instansi, filter status `Semua`/`Menunggu`/`Diterima`/`Ditolak`/`Dibatalkan`, serta aksi tambah, edit, detail, dan hapus).
  - Membuat halaman [DetailPendaftaranAdminPage.tsx](src/pages/admin/DetailPendaftaranAdminPage.tsx) dengan fitur **Setujui Pendaftaran** (`Diterima`) dan **Tolak Pendaftaran** (`Ditolak`) melalui modal konfirmasi.
  - Membuat halaman [FormPendaftaranAdminPage.tsx](src/pages/admin/FormPendaftaranAdminPage.tsx) agar admin dapat menambah atau mengubah pendaftaran mahasiswa beserta statusnya.
- **Data & Pengujian**:
  - Menambahkan status pendaftaran `pending` (`Menunggu`) dan `rejected` (`Ditolak`) pada [src/types/index.ts](src/types/index.ts) serta formatter terkait di [formatters.ts](src/utils/formatters.ts).
  - Menambahkan akun demo mahasiswa tanpa pendaftaran awal (`215150200111006` / `mahasiswa3` – *Citra Kirana*) pada [demoData.ts](src/data/demoData.ts).
  - Menambahkan skenario pengujian integrasi CRUD pendaftaran magang mahasiswa dan visibilitas di admin pada [simpkn.flow.test.tsx](src/test/simpkn.flow.test.tsx).

### Diubah
- Memperluas [SimpknContext.tsx](src/context/SimpknContext.tsx) dengan operasi `createRegistration`, `updateRegistration`, `deleteRegistration`, `reviewRegistration`, dan `getRegistrationsByStudentId` serta pembuatan ID unik agar tidak terjadi bentrok setelah penghapusan data.
- Menyesuaikan [AjukanPembatalanPage.tsx](src/pages/mahasiswa/AjukanPembatalanPage.tsx) agar mendukung pemilihan pendaftaran tertentu melalui parameter `?registrationId=`.

---

## [1.0.0] - 2026-11-28

### Ditambahkan
- **Inisialisasi Prototipe SIMPKN**:
  - Dibangun menggunakan React 19, TypeScript, Vite 6, React Router DOM v7, dan Lucide React berdasarkan dokumen spesifikasi (`PRD SIMPKN.md`, `UX SPECIFICATION.md`, `DESIGN SYSTEM.md`, `INTERACTION SPECIFICATION.md`, `ACCEPTANCE.md`, dan `AGENT INSTRUCTIONS.md`).
- **Design System & Komponen Reusable**:
  - Penerapan token warna, tipografi, spacing, dan radius pada [tokens.css](src/styles/tokens.css) dan [global.css](src/styles/global.css).
  - Komponen UI reusable: `Button`, `StatusBadge`, `Card`, `Input` (dengan toggle tampilkan/sembunyikan password), `TextArea`, `Alert`, `Modal`, dan layout navigasi responsif (`AppLayout`).
- **Autentikasi Demo & Hak Akses**:
  - Halaman [LoginPage.tsx](src/pages/LoginPage.tsx) dengan validasi input, penanganan kredensial salah, panel pengisian cepat akun demo, dan tombol **Reset Data Demo**.
  - Proteksi rute berbasis role (`mahasiswa` dan `admin`) pada [App.tsx](src/App.tsx) serta konfirmasi logout.
- **Fitur Pengajuan Pembatalan Pendaftaran PKN (Mahasiswa)**:
  - Halaman Dashboard Mahasiswa, Data Pendaftaran (dengan informasi prosedur pembatalan dan empty state), Detail Pendaftaran, Formulir Pengajuan Pembatalan (validasi alasan wajib isi, modal konfirmasi sebelum kirim yang mempertahankan input saat klik Kembali, halaman Pengajuan Berhasil), serta Detail Pengajuan Pembatalan.
  - Penerapan aturan bisnis: pengajuan berstatus awal `Menunggu`, status pendaftaran tetap `Diterima` hingga keputusan admin, serta pencegahan pengajuan ganda saat masih terdapat pengajuan `Menunggu`.
- **Fitur Pengelolaan Pengajuan (Admin)**:
  - Halaman Dashboard Admin (ringkasan Total, Menunggu, Disetujui, Ditolak), Daftar Pengajuan ([DaftarPengajuanAdminPage.tsx](src/pages/admin/DaftarPengajuanAdminPage.tsx)) dengan pencarian dan filter status, serta Detail Pengajuan ([DetailPengajuanAdminPage.tsx](src/pages/admin/DetailPengajuanAdminPage.tsx)) dengan catatan admin opsional, modal konfirmasi Setujui/Tolak, pembaruan status pendaftaran otomatis (`Disetujui` → `Dibatalkan`; `Ditolak` → tetap `Diterima`), dan penguncian keputusan.
- **Persistensi & Pengujian**:
  - Penyimpanan data dan sesi pada `localStorage` dengan sinkronisasi lintas tab.
  - Pengujian alur utama mahasiswa dan admin menggunakan Vitest, React Testing Library, dan jsdom.
