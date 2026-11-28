# **UX SPECIFICATION**

## **SIMPKN – Pengajuan Pembatalan Pendaftaran PKN**

**Versi:** 1.0  
**Platform:** Responsive Web Application  
**Dokumen:** UX Specification

---

## **1\. Tujuan UX**

UX-SPEC ini menjelaskan pengalaman pengguna yang harus diterapkan pada prototipe SIMPKN, khususnya fitur pengajuan pembatalan pendaftaran PKN.

Fokus utama desain adalah membantu mahasiswa memahami:

* Status pendaftaran PKN mereka.  
* Tindakan yang dapat dilakukan setelah pendaftaran diterima.  
* Cara mengajukan pembatalan pendaftaran.  
* Proses yang terjadi setelah pengajuan dikirim.  
* Status dan hasil keputusan admin.

Sistem harus memberikan informasi yang jelas pada setiap tahap agar mahasiswa tidak perlu menebak tindakan berikutnya atau mencari prosedur melalui sumber lain.

## **2\. Design Challenge**

How Might We memberikan informasi dan alur pembatalan pendaftaran yang jelas sehingga mahasiswa mengetahui tindakan yang harus dilakukan ketika ingin mengundurkan diri setelah pendaftaran PKN diterima?

## **3\. Target Users**

### **3.1 Mahasiswa**

Mahasiswa yang telah mendaftar PKN melalui SIMPKN dan ingin mengajukan pembatalan atau pengunduran diri.

Karakteristik:

* Sudah memiliki data pendaftaran PKN.  
* Memantau status pendaftaran melalui halaman Data Pendaftaran.  
* Belum tentu memahami prosedur pembatalan.  
* Membutuhkan informasi yang jelas dan mudah ditemukan.

User Goal:  
Mahasiswa dapat mengajukan pembatalan pendaftaran dan mengetahui perkembangan pengajuannya tanpa kebingungan.

### **3.2 Admin PKN**

Admin yang bertugas memeriksa dan memproses pengajuan pembatalan.

User Goal:  
Admin dapat memeriksa alasan pengajuan, memberikan keputusan, dan menyampaikan hasilnya kepada mahasiswa melalui sistem.

## **4\. UX Design Principles**

### **4.1 Clarity First**

Informasi status, prosedur, dan tindakan harus menggunakan bahasa yang sederhana dan mudah dipahami.

### **4.2 Visible Actions**

Tindakan penting seperti Ajukan Pembatalan Pendaftaran harus mudah ditemukan pada halaman yang relevan.

### **4.3 Clear Process**

Mahasiswa harus memahami bahwa pengajuan pembatalan tidak langsung membatalkan pendaftaran. Pengajuan perlu ditinjau oleh admin.

### **4.4 Feedback**

Setiap tindakan pengguna harus menghasilkan feedback yang jelas, seperti pesan berhasil, pesan kesalahan, atau perubahan status.

### **4.5 Consistency**

Label, status, tombol, dan pola navigasi harus konsisten di seluruh halaman.

### **4.6 User Control**

Mahasiswa dapat memeriksa detail pengajuan dan memahami statusnya. Sistem tidak boleh melakukan pembatalan otomatis tanpa keputusan admin.

## **5\. Information Architecture**

Struktur navigasi aplikasi:

### **Mahasiswa**

* Dashboard  
* Data Pendaftaran  
  * Detail Pendaftaran  
  * Ajukan Pembatalan  
  * Status Pengajuan  
  * Detail Pengajuan  
* Keluar

### **Admin**

* Dashboard Admin  
* Pengajuan Pembatalan  
  * Daftar Pengajuan  
  * Detail Pengajuan  
  * Proses Keputusan  
* Keluar

Navigasi harus membedakan area mahasiswa dan admin agar pengguna tidak salah masuk ke halaman yang tidak sesuai dengan perannya.

## **6\. User Flow**

### **6.1 Flow Mahasiswa Mengajukan Pembatalan**

1. Mahasiswa membuka aplikasi.  
2. Mahasiswa masuk menggunakan akun demo mahasiswa.  
3. Sistem menampilkan Dashboard Mahasiswa.  
4. Mahasiswa membuka menu Data Pendaftaran.  
5. Mahasiswa melihat status pendaftaran Diterima.  
6. Sistem menampilkan informasi prosedur pembatalan.  
7. Mahasiswa memilih Ajukan Pembatalan Pendaftaran.  
8. Sistem menampilkan formulir pengajuan.  
9. Mahasiswa mengisi alasan pembatalan.  
10. Mahasiswa memilih Kirim Pengajuan.  
11. Sistem menampilkan konfirmasi sebelum pengajuan dikirim.  
12. Mahasiswa mengonfirmasi pengajuan.  
13. Sistem menampilkan pesan pengajuan berhasil.  
14. Status pengajuan berubah menjadi Menunggu.  
15. Mahasiswa dapat membuka Detail Pengajuan untuk melihat perkembangannya.

### **6.2 Flow Admin Memproses Pengajuan**

1. Admin membuka aplikasi.  
2. Admin masuk menggunakan akun demo admin.  
3. Sistem menampilkan Dashboard Admin.  
4. Admin membuka menu Pengajuan Pembatalan.  
5. Admin melihat daftar pengajuan.  
6. Admin memilih salah satu pengajuan.  
7. Sistem menampilkan detail pengajuan mahasiswa.  
8. Admin membaca alasan pembatalan.  
9. Admin memilih Setujui atau Tolak.  
10. Sistem meminta konfirmasi keputusan.  
11. Admin mengonfirmasi keputusan.  
12. Sistem memperbarui status pengajuan.  
13. Mahasiswa dapat melihat hasil keputusan pada akun mahasiswa.

## **7\. Screen Specification**

### **Screen 1: Login**

Tujuan:  
Memberikan akses kepada mahasiswa dan admin untuk masuk ke sistem prototipe.

Komponen:

* Logo atau identitas SIMPKN.  
* Judul halaman Login.  
* Input username atau NIM.  
* Input password.  
* Tombol Masuk.  
* Informasi akun demo jika diperlukan.

UX Behavior:

* Input wajib diisi.  
* Tampilkan pesan apabila data login tidak sesuai.  
* Setelah login, pengguna diarahkan ke dashboard berdasarkan role.  
* Mahasiswa diarahkan ke Dashboard Mahasiswa.  
* Admin diarahkan ke Dashboard Admin.

Untuk prototipe, akun demo dapat digunakan tanpa integrasi autentikasi SIMPKN asli.

### **Screen 2: Dashboard Mahasiswa**

Tujuan:  
Memberikan ringkasan informasi pendaftaran dan akses cepat ke fitur utama.

Komponen:

* Sapaan mahasiswa.  
* Nama dan NIM.  
* Ringkasan status pendaftaran.  
* Informasi instansi dan periode PKN.  
* Tombol Lihat Data Pendaftaran.  
* Ringkasan status pengajuan pembatalan jika sudah pernah mengajukan.

UX Behavior:

* Status pendaftaran harus terlihat jelas.  
* Jika belum ada pengajuan pembatalan, tampilkan informasi singkat mengenai fitur pembatalan.  
* Jika sudah ada pengajuan, tampilkan status pengajuan terbaru.

### **Screen 3: Data Pendaftaran**

Tujuan:  
Membantu mahasiswa memahami data dan status pendaftaran PKN.

Komponen:

* Nama mahasiswa.  
* NIM.  
* Instansi PKN.  
* Periode PKN.  
* Status pendaftaran.  
* Tombol Detail.  
* Informasi prosedur pembatalan.  
* Tombol Ajukan Pembatalan Pendaftaran.

UX Behavior:

* Tombol pembatalan hanya tersedia jika status pendaftaran Diterima dan tidak ada pengajuan yang masih Menunggu.  
* Jika pengajuan masih Menunggu, tombol diganti dengan informasi bahwa pengajuan sedang diproses.  
* Jika pengajuan disetujui, tampilkan status pendaftaran Dibatalkan.  
* Jika pengajuan ditolak, tampilkan status Diterima dan informasi hasil keputusan.

Informasi pembatalan harus mudah ditemukan dan tidak disembunyikan di dalam halaman yang sulit diakses.

### **Screen 4: Form Pengajuan Pembatalan**

Tujuan:  
Memungkinkan mahasiswa menyampaikan permohonan pembatalan dengan jelas.

Komponen:

* Judul Pengajuan Pembatalan Pendaftaran.  
* Ringkasan data pendaftaran.  
* Text area Alasan Pembatalan.  
* Informasi bahwa pengajuan akan ditinjau admin.  
* Tombol Kirim Pengajuan.  
* Tombol Kembali.

UX Behavior:

* Alasan pembatalan wajib diisi.  
* Jika alasan kosong, tampilkan pesan validasi di dekat input.  
* Data pendaftaran ditampilkan otomatis.  
* Mahasiswa dapat kembali tanpa mengirim pengajuan.  
* Sebelum dikirim, tampilkan konfirmasi pengajuan.

Contoh helper text:

"Jelaskan alasan Anda ingin mengajukan pembatalan pendaftaran PKN."

Contoh informasi proses:

"Pengajuan Anda akan diperiksa oleh admin. Pendaftaran tidak langsung dibatalkan setelah pengajuan dikirim."

### **Screen 5: Konfirmasi Pengajuan**

Tujuan:  
Memastikan mahasiswa memahami tindakan yang akan dilakukan sebelum pengajuan dikirim.

Komponen:

* Ringkasan alasan pembatalan.  
* Informasi proses pemeriksaan.  
* Tombol Konfirmasi Pengajuan.  
* Tombol Kembali.

UX Behavior:

* Pengajuan hanya dikirim setelah mahasiswa melakukan konfirmasi.  
* Setelah berhasil, tampilkan halaman atau pesan keberhasilan.  
* Jangan mengirim pengajuan apabila mahasiswa memilih kembali.

### **Screen 6: Pengajuan Berhasil**

Tujuan:  
Memberikan feedback setelah mahasiswa mengirim pengajuan.

Komponen:

* Ikon atau ilustrasi keberhasilan.  
* Pesan Pengajuan Berhasil Dikirim.  
* Status Menunggu.  
* Informasi bahwa pengajuan sedang diperiksa admin.  
* Tombol Lihat Status Pengajuan.

Contoh pesan:

"Pengajuan pembatalan berhasil dikirim. Silakan menunggu proses pemeriksaan oleh admin."

### **Screen 7: Detail Pengajuan Mahasiswa**

Tujuan:  
Membantu mahasiswa memantau perkembangan dan hasil pengajuan.

Komponen:

* Data pendaftaran.  
* Tanggal pengajuan.  
* Alasan pembatalan.  
* Status pengajuan.  
* Catatan admin.  
* Tanggal keputusan jika sudah diproses.

UX Behavior:

* Status Menunggu menampilkan informasi bahwa pengajuan belum diproses.  
* Status Disetujui menampilkan informasi bahwa pembatalan telah disetujui.  
* Status Ditolak menampilkan catatan admin jika tersedia.  
* Status harus ditampilkan dengan label teks, bukan hanya warna.

### **Screen 8: Dashboard Admin**

Tujuan:  
Memberikan ringkasan pengajuan yang perlu diproses admin.

Komponen:

* Total pengajuan.  
* Pengajuan Menunggu.  
* Pengajuan Disetujui.  
* Pengajuan Ditolak.  
* Navigasi ke daftar pengajuan.

UX Behavior:

* Ringkasan harus sesuai dengan data pengajuan.  
* Pengajuan Menunggu harus mudah ditemukan.  
* Admin dapat membuka daftar pengajuan dari dashboard.

### **Screen 9: Daftar Pengajuan Admin**

Tujuan:  
Memudahkan admin mencari dan memeriksa pengajuan mahasiswa.

Komponen:

* Tabel daftar pengajuan.  
* NIM.  
* Nama mahasiswa.  
* Instansi.  
* Tanggal pengajuan.  
* Status.  
* Tombol Detail.  
* Pencarian sederhana.  
* Filter status jika tersedia.

UX Behavior:

* Status pengajuan harus mudah dibedakan.  
* Admin dapat membuka detail pengajuan.  
* Jika tidak ada data, tampilkan empty state yang informatif.

### **Screen 10: Detail Pengajuan Admin**

Tujuan:  
Memungkinkan admin memeriksa permohonan dan memberikan keputusan.

Komponen:

* Data mahasiswa.  
* Data pendaftaran.  
* Alasan pembatalan.  
* Tanggal pengajuan.  
* Status pengajuan.  
* Text area Catatan Admin.  
* Tombol Setujui.  
* Tombol Tolak.

UX Behavior:

* Tombol keputusan hanya aktif jika status pengajuan Menunggu.  
* Admin dapat menambahkan catatan keputusan.  
* Sistem meminta konfirmasi sebelum keputusan disimpan.  
* Setelah keputusan disimpan, status diperbarui.  
* Pengajuan yang sudah diproses tidak dapat diproses ulang.

## **8\. Status dan Feedback**

Gunakan status berikut secara konsisten.

### **Status Pendaftaran**

* Diterima  
* Dibatalkan

### **Status Pengajuan Pembatalan**

* Menunggu  
* Disetujui  
* Ditolak

Setiap status harus disertai label teks yang jelas.

Contoh feedback:

* "Pengajuan berhasil dikirim."  
* "Alasan pembatalan wajib diisi."  
* "Pengajuan Anda sedang menunggu pemeriksaan admin."  
* "Pengajuan pembatalan disetujui."  
* "Pengajuan pembatalan ditolak."  
* "Pendaftaran Anda telah dibatalkan."

Jangan hanya menggunakan warna untuk membedakan status.

## **9\. Empty State dan Error State**

### **Empty State Mahasiswa**

Jika belum ada pengajuan:

"Anda belum memiliki pengajuan pembatalan."

Sediakan tombol Ajukan Pembatalan Pendaftaran jika status pendaftaran memungkinkan.

### **Empty State Admin**

Jika belum ada pengajuan:

"Belum ada pengajuan pembatalan yang masuk."

### **Error Form**

Jika alasan kosong:

"Silakan isi alasan pembatalan terlebih dahulu."

### **Error Login**

Jika login gagal:

"Username atau password tidak sesuai."

### **Error Sistem**

Jika tindakan gagal:

"Terjadi kendala saat memproses permintaan. Silakan coba kembali."

## **10\. Responsive Behavior**

### **Desktop**

* Gunakan sidebar atau navigasi yang jelas.  
* Dashboard dan tabel admin dapat menggunakan ruang layar secara optimal.  
* Detail pengajuan ditampilkan dalam layout yang mudah dibaca.

### **Tablet**

* Navigasi dapat dipadatkan.  
* Tabel dapat menyesuaikan lebar layar.  
* Form tetap mudah digunakan.

### **Mobile**

* Gunakan navigasi yang sederhana.  
* Form menggunakan lebar layar.  
* Tombol utama mudah dijangkau.  
* Tabel admin dapat diubah menjadi card list atau tampilan yang dapat digulir horizontal.  
* Hindari teks terlalu kecil.  
* Jangan menempatkan informasi penting hanya pada hover.

## **11\. Accessibility and Usability**

* Gunakan ukuran teks yang mudah dibaca.  
* Pastikan kontras teks dan background cukup.  
* Setiap input memiliki label.  
* Pesan validasi harus dekat dengan input terkait.  
* Tombol memiliki label yang menjelaskan tindakan.  
* Gunakan urutan heading yang konsisten.  
* Status harus memiliki teks, bukan warna saja.  
* Pastikan navigasi dapat dipahami tanpa harus menebak fungsi ikon.

## **12\. Usability Testing Tasks**

Gunakan tugas berikut saat melakukan usability testing terhadap prototipe.

### **Task 1**

Sebagai mahasiswa, temukan data pendaftaran PKN dan jelaskan status pendaftaran Anda.

### **Task 2**

Sebagai mahasiswa yang ingin mengundurkan diri setelah pendaftaran diterima, temukan cara mengajukan pembatalan.

### **Task 3**

Ajukan pembatalan dengan mengisi alasan yang sesuai.

### **Task 4**

Periksa status pengajuan setelah berhasil dikirim.

### **Task 5**

Sebagai admin, temukan pengajuan mahasiswa yang masih menunggu.

### **Task 6**

Proses pengajuan dengan menyetujui atau menolak permohonan.

### **Task 7**

Kembali sebagai mahasiswa dan periksa hasil keputusan admin.

Catat:

* Apakah pengguna berhasil menyelesaikan tugas.  
* Bagian yang membuat pengguna bingung.  
* Kesalahan yang dilakukan.  
* Waktu penyelesaian jika diperlukan.  
* Saran pengguna setelah mencoba sistem.

## **13\. UX Assumptions**

Hal-hal berikut merupakan asumsi untuk prototipe dan belum tentu menjadi kebijakan resmi SIMPKN:

1. Mahasiswa dapat mengajukan pembatalan setelah status pendaftaran Diterima.  
2. Pengajuan pembatalan harus ditinjau admin.  
3. Mahasiswa tidak dapat mengirim pengajuan kedua ketika pengajuan sebelumnya masih Menunggu.  
4. Jika disetujui, status pendaftaran berubah menjadi Dibatalkan.  
5. Jika ditolak, status pendaftaran tetap Diterima.  
6. Login menggunakan akun demo untuk kebutuhan demonstrasi.  
7. Data mahasiswa dan pengajuan menggunakan data dummy.

Asumsi tersebut dapat disesuaikan apabila terdapat aturan resmi dari pengelola SIMPKN.

---

**End of UX-SPEC**

