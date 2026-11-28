# **INTERACTION SPECIFICATION**

## **SIMPKN – Pengajuan Pembatalan Pendaftaran PKN**

**Versi:** 1.0  
**Platform:** Responsive Web Application

---

## **1\. Tujuan Dokumen**

Dokumen ini menjelaskan perilaku interaksi pada aplikasi SIMPKN, mulai dari login, navigasi, pengajuan pembatalan oleh mahasiswa, hingga proses pemeriksaan oleh admin.

Setiap tombol, form, modal, navigasi, dan perubahan status harus memiliki perilaku yang jelas dan dapat diuji.

Aplikasi tidak boleh hanya menampilkan tampilan statis. Seluruh interaksi utama harus berfungsi untuk kebutuhan demonstrasi dan usability testing.

## **2\. Interaction Principles**

1. Setiap tindakan pengguna harus menghasilkan respons yang jelas.  
2. Sistem harus memberikan feedback setelah tindakan berhasil atau gagal.  
3. Tindakan penting harus memiliki konfirmasi sebelum diproses.  
4. Sistem harus mencegah pengiriman form yang tidak valid.  
5. Status pengajuan harus diperbarui secara konsisten.  
6. Pengguna tidak boleh kehilangan data form tanpa alasan.  
7. Tombol yang tidak dapat digunakan harus memiliki kondisi disabled yang jelas.  
8. Jangan membuat tombol yang terlihat aktif tetapi tidak memiliki fungsi.

## **3\. Login Interaction**

### **3.1 Input Username atau NIM**

Behavior:

* Pengguna dapat mengisi username atau NIM.  
* Input wajib diisi.  
* Jika kosong, tampilkan pesan validasi.

Error message:

"Username atau NIM wajib diisi."

### **3.2 Input Password**

Behavior:

* Pengguna dapat mengisi password.  
* Input wajib diisi.  
* Password ditampilkan sebagai karakter tersembunyi.  
* Sediakan tombol untuk menampilkan atau menyembunyikan password jika memungkinkan.

Error message:

"Password wajib diisi."

### **3.3 Tombol Masuk**

Behavior:

1. Validasi input username dan password.  
2. Jika input tidak lengkap, tampilkan pesan validasi.  
3. Jika akun demo valid, arahkan pengguna berdasarkan role.  
4. Jika akun tidak valid, tampilkan pesan error.

Mahasiswa diarahkan ke Dashboard Mahasiswa.

Admin diarahkan ke Dashboard Admin.

Error message:

"Username atau password tidak sesuai."

### **3.4 Tombol Keluar**

Behavior:

1. Pengguna menekan tombol Keluar.  
2. Sistem menampilkan konfirmasi jika diperlukan.  
3. Session demo dihapus.  
4. Pengguna diarahkan kembali ke halaman Login.

## **4\. Navigation Interaction**

### **4.1 Menu Dashboard**

Behavior:

* Ketika dipilih, sistem membuka dashboard sesuai role pengguna.  
* Menu aktif memiliki visual active state.

### **4.2 Menu Data Pendaftaran**

Behavior:

* Ketika dipilih, sistem membuka halaman Data Pendaftaran.  
* Data pendaftaran mahasiswa ditampilkan.

### **4.3 Menu Pengajuan Pembatalan Admin**

Behavior:

* Ketika dipilih, sistem membuka daftar pengajuan pembatalan.  
* Admin dapat melihat seluruh pengajuan dummy yang tersedia.

### **4.4 Tombol Kembali**

Behavior:

* Mengarahkan pengguna ke halaman sebelumnya atau halaman induk.  
* Jika form sudah diisi, jangan langsung menghapus data tanpa memberikan kesempatan kepada pengguna untuk kembali ke form.

## **5\. Mahasiswa Interaction**

### **5.1 Tombol Detail Pendaftaran**

Behavior:

1. Mahasiswa menekan tombol Detail.  
2. Sistem membuka detail pendaftaran.  
3. Sistem menampilkan data instansi, periode, dan status pendaftaran.  
4. Mahasiswa dapat kembali ke halaman Data Pendaftaran.

### **5.2 Tombol Ajukan Pembatalan Pendaftaran**

Kondisi tombol:

* Aktif jika status pendaftaran Diterima.  
* Tidak tersedia jika status pendaftaran Dibatalkan.  
* Tidak tersedia jika pengajuan pembatalan masih Menunggu.

Behavior:

1. Mahasiswa menekan tombol Ajukan Pembatalan Pendaftaran.  
2. Sistem membuka halaman atau modal formulir.  
3. Sistem menampilkan data pendaftaran mahasiswa secara otomatis.  
4. Mahasiswa mengisi alasan pembatalan.  
5. Mahasiswa dapat memilih Kembali atau Kirim Pengajuan.

### **5.3 Input Alasan Pembatalan**

Behavior:

* Alasan wajib diisi.  
* Input menggunakan text area.  
* Data yang sudah diketik tetap tersimpan ketika pengguna kembali dari halaman konfirmasi.  
* Jika input kosong, sistem menampilkan pesan validasi.

Error message:

"Silakan isi alasan pembatalan terlebih dahulu."

### **5.4 Tombol Kirim Pengajuan**

Behavior:

1. Sistem memvalidasi alasan pembatalan.  
2. Jika alasan kosong, pengajuan tidak dikirim.  
3. Jika valid, sistem menampilkan modal konfirmasi.  
4. Pengajuan belum disimpan sebelum mahasiswa melakukan konfirmasi.

### **5.5 Modal Konfirmasi Pengajuan**

Content:

Judul:  
"Konfirmasi Pengajuan Pembatalan"

Deskripsi:  
"Pengajuan pembatalan akan dikirim kepada admin untuk ditinjau. Pendaftaran Anda tidak langsung dibatalkan setelah pengajuan dikirim."

Tombol:

* Kembali  
* Konfirmasi Pengajuan

Behavior:

* Tombol Kembali menutup modal dan mempertahankan data form.  
* Tombol Konfirmasi Pengajuan menyimpan pengajuan.  
* Setelah berhasil, modal ditutup dan sistem menampilkan halaman keberhasilan.

### **5.6 Pengajuan Berhasil**

Behavior:

* Sistem menampilkan pesan pengajuan berhasil.  
* Status pengajuan berubah menjadi Menunggu.  
* Tanggal pengajuan ditampilkan.  
* Mahasiswa dapat membuka Detail Pengajuan.

Success message:

"Pengajuan pembatalan berhasil dikirim."

### **5.7 Status Pengajuan**

Behavior:

* Status Menunggu ditampilkan setelah pengajuan berhasil dikirim.  
* Status Disetujui ditampilkan setelah admin menyetujui.  
* Status Ditolak ditampilkan setelah admin menolak.  
* Status diperbarui ketika mahasiswa membuka kembali halaman atau data diperbarui.

Jika status Menunggu:

"Pengajuan Anda sedang menunggu pemeriksaan admin."

Jika status Disetujui:

"Pengajuan pembatalan Anda telah disetujui."

Jika status Ditolak:

"Pengajuan pembatalan Anda ditolak. Silakan baca catatan admin jika tersedia."

### **5.8 Pengajuan Kedua**

Behavior:

* Jika pengajuan sebelumnya masih Menunggu, tombol Ajukan Pembatalan tidak dapat digunakan.  
* Sistem menampilkan status pengajuan yang sedang diproses.  
* Jika pengajuan sudah Disetujui, pendaftaran berstatus Dibatalkan dan pengajuan baru tidak dapat dibuat.  
* Jika pengajuan Ditolak, mahasiswa dapat melihat hasil keputusan. Pengajuan ulang tidak dibuat otomatis; aturan pengajuan ulang mengikuti kebijakan prototipe.

## **6\. Admin Interaction**

### **6.1 Daftar Pengajuan**

Behavior:

* Admin membuka menu Pengajuan Pembatalan.  
* Sistem menampilkan daftar pengajuan.  
* Admin dapat membuka detail setiap pengajuan.  
* Admin dapat mencari berdasarkan nama atau NIM.  
* Admin dapat memfilter berdasarkan status jika filter tersedia.

### **6.2 Tombol Detail Pengajuan**

Behavior:

1. Admin menekan tombol Detail.  
2. Sistem membuka halaman detail pengajuan.  
3. Sistem menampilkan data mahasiswa, data pendaftaran, alasan pembatalan, dan status.  
4. Admin dapat kembali ke daftar pengajuan.

### **6.3 Input Catatan Admin**

Behavior:

* Admin dapat menulis catatan keputusan.  
* Catatan bersifat opsional untuk prototipe.  
* Catatan ditampilkan kepada mahasiswa setelah keputusan disimpan.

### **6.4 Tombol Setujui**

Behavior:

1. Admin menekan tombol Setujui.  
2. Sistem menampilkan modal konfirmasi.  
3. Admin membaca ringkasan keputusan.  
4. Admin menekan Konfirmasi.  
5. Sistem mengubah status pengajuan menjadi Disetujui.  
6. Sistem mengubah status pendaftaran menjadi Dibatalkan.  
7. Sistem menyimpan catatan admin jika tersedia.  
8. Sistem menampilkan feedback keberhasilan.

Confirmation message:

"Apakah Anda yakin ingin menyetujui pengajuan pembatalan ini?"

Success message:

"Pengajuan pembatalan berhasil disetujui."

### **6.5 Tombol Tolak**

Behavior:

1. Admin menekan tombol Tolak.  
2. Sistem menampilkan modal konfirmasi.  
3. Admin dapat mengisi atau memeriksa catatan penolakan.  
4. Admin menekan Konfirmasi.  
5. Sistem mengubah status pengajuan menjadi Ditolak.  
6. Sistem mempertahankan status pendaftaran Diterima.  
7. Sistem menyimpan catatan admin jika tersedia.  
8. Sistem menampilkan feedback keberhasilan.

Confirmation message:

"Apakah Anda yakin ingin menolak pengajuan pembatalan ini?"

Success message:

"Pengajuan pembatalan berhasil ditolak."

### **6.6 Pengajuan yang Sudah Diproses**

Behavior:

* Jika status pengajuan bukan Menunggu, tombol Setujui dan Tolak menjadi disabled atau tidak ditampilkan.  
* Admin hanya dapat melihat detail dan riwayat keputusan.  
* Sistem tidak boleh memproses keputusan yang sama berulang kali.

## **7\. Search and Filter Interaction**

### **7.1 Search Pengajuan**

Behavior:

* Admin dapat mengetik nama mahasiswa atau NIM.  
* Daftar diperbarui sesuai kata kunci.  
* Jika tidak ditemukan data, tampilkan empty state.

Message:

"Pengajuan tidak ditemukan."

### **7.2 Filter Status**

Behavior:

* Admin dapat memilih status Menunggu, Disetujui, atau Ditolak.  
* Daftar menampilkan pengajuan sesuai filter.  
* Admin dapat menghapus filter untuk melihat seluruh pengajuan.

## **8\. Loading, Empty, and Error States**

### **Loading**

Jika data sedang dimuat:

* Tampilkan loading indicator.  
* Hindari tampilan kosong tanpa penjelasan.

### **Empty State**

Jika tidak ada pengajuan:

"Belum ada pengajuan pembatalan."

### **Error State**

Jika terjadi error:

"Terjadi kendala saat memproses permintaan. Silakan coba kembali."

### **Disabled State**

Tombol disabled harus:

* Tidak dapat ditekan.  
* Memiliki tampilan berbeda.  
* Menjelaskan alasan jika diperlukan.

## **9\. Data Persistence**

Untuk prototipe tanpa backend:

* Gunakan localStorage atau mekanisme penyimpanan lokal yang sesuai.  
* Data pengajuan harus tetap tersedia setelah halaman di-refresh.  
* Perubahan status admin harus terlihat ketika mahasiswa membuka kembali halaman.  
* Jangan hanya menyimpan data di state sementara yang hilang saat refresh.

Jika backend tersedia, gunakan mekanisme penyimpanan yang sudah ada.

## **10\. Interaction Acceptance Checklist**

* Login mahasiswa berfungsi.  
* Login admin berfungsi.  
* Navigasi sesuai role.  
* Detail pendaftaran dapat dibuka.  
* Tombol pengajuan hanya tersedia pada kondisi yang sesuai.  
* Alasan pembatalan wajib diisi.  
* Modal konfirmasi berfungsi.  
* Pengajuan berhasil disimpan.  
* Status Menunggu ditampilkan.  
* Admin dapat melihat pengajuan.  
* Admin dapat menyetujui pengajuan.  
* Admin dapat menolak pengajuan.  
* Status pendaftaran diperbarui sesuai keputusan.  
* Mahasiswa dapat melihat hasil keputusan.  
* Data tetap tersedia setelah refresh.  
* Tidak ada tombol utama yang tidak berfungsi.

---

**End of INTERACTION**

