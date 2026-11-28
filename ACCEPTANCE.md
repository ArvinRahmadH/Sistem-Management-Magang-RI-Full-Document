# **ACCEPTANCE.md**

## **Acceptance Criteria – Prototipe SIMPKN**

Dokumen ini berisi kriteria penerimaan untuk memastikan prototipe SIMPKN yang dikembangkan telah sesuai dengan kebutuhan pengguna dan ruang lingkup fitur pengajuan pembatalan pendaftaran PKN.

## **1\. Login dan Hak Akses**

### **AC-01 – Login Mahasiswa**

Mahasiswa dapat login menggunakan akun demo yang telah disediakan.

### **AC-02 – Login Admin**

Admin dapat login menggunakan akun demo admin yang telah disediakan.

### **AC-03 – Validasi Login**

Sistem menampilkan pesan kesalahan apabila pengguna memasukkan data login yang tidak valid.

### **AC-04 – Hak Akses Pengguna**

Mahasiswa hanya dapat mengakses halaman dan fitur mahasiswa, sedangkan admin hanya dapat mengakses halaman dan fitur admin.

### **AC-05 – Logout**

Pengguna dapat logout dan kembali ke halaman login.

## **2\. Informasi Pendaftaran PKN**

### **AC-06 – Dashboard Mahasiswa**

Mahasiswa dapat melihat ringkasan informasi pendaftaran PKN pada dashboard.

### **AC-07 – Data Pendaftaran**

Mahasiswa dapat membuka halaman Data Pendaftaran untuk melihat informasi pendaftaran PKN.

### **AC-08 – Status Pendaftaran**

Sistem menampilkan status pendaftaran PKN mahasiswa, seperti Diterima atau Dibatalkan.

### **AC-09 – Informasi Pembatalan**

Mahasiswa dapat menemukan informasi dan tindakan yang berkaitan dengan pengajuan pembatalan pendaftaran PKN melalui halaman Data Pendaftaran.

## **3\. Pengajuan Pembatalan Pendaftaran**

### **AC-10 – Tombol Pengajuan Pembatalan**

Mahasiswa dengan status pendaftaran Diterima dapat melihat tombol Ajukan Pembatalan Pendaftaran.

### **AC-11 – Formulir Pembatalan**

Mahasiswa dapat membuka formulir pengajuan pembatalan pendaftaran PKN.

### **AC-12 – Alasan Pembatalan**

Mahasiswa wajib mengisi alasan pembatalan sebelum mengirimkan pengajuan.

### **AC-13 – Validasi Formulir**

Sistem menampilkan pesan validasi apabila alasan pembatalan belum diisi.

### **AC-14 – Konfirmasi Pengajuan**

Sebelum pengajuan dikirim, sistem menampilkan konfirmasi agar mahasiswa dapat memastikan tindakannya.

### **AC-15 – Pengajuan Berhasil**

Setelah pengajuan berhasil dikirim, sistem menampilkan pemberitahuan bahwa pengajuan telah diterima.

### **AC-16 – Status Menunggu**

Pengajuan pembatalan yang baru dikirim memiliki status Menunggu.

### **AC-17 – Status Pendaftaran Saat Menunggu**

Selama pengajuan masih Menunggu, status pendaftaran PKN mahasiswa tetap Diterima.

### **AC-18 – Pengajuan Ganda**

Mahasiswa tidak dapat mengirim pengajuan pembatalan baru ketika masih terdapat pengajuan dengan status Menunggu.

### **AC-19 – Riwayat Pengajuan**

Mahasiswa dapat melihat detail pengajuan pembatalan yang telah dikirim, termasuk alasan dan status pengajuan.

## **4\. Pengelolaan Pengajuan oleh Admin**

### **AC-20 – Dashboard Admin**

Admin dapat melihat ringkasan jumlah pengajuan pembatalan berdasarkan statusnya.

### **AC-21 – Daftar Pengajuan**

Admin dapat melihat daftar pengajuan pembatalan yang masuk.

### **AC-22 – Detail Pengajuan**

Admin dapat membuka detail pengajuan untuk melihat informasi mahasiswa dan alasan pembatalan.

### **AC-23 – Pencarian dan Filter**

Admin dapat mencari atau memfilter pengajuan berdasarkan informasi yang tersedia, seperti nama mahasiswa atau status pengajuan.

### **AC-24 – Persetujuan Pengajuan**

Admin dapat menyetujui pengajuan pembatalan yang berstatus Menunggu.

### **AC-25 – Penolakan Pengajuan**

Admin dapat menolak pengajuan pembatalan yang berstatus Menunggu.

### **AC-26 – Catatan Admin**

Admin dapat menambahkan catatan atau keterangan saat memutuskan pengajuan.

### **AC-27 – Konfirmasi Keputusan**

Sistem meminta konfirmasi sebelum admin menyetujui atau menolak pengajuan.

### **AC-28 – Pengajuan Disetujui**

Jika pengajuan disetujui, status pengajuan berubah menjadi Disetujui dan status pendaftaran PKN mahasiswa berubah menjadi Dibatalkan.

### **AC-29 – Pengajuan Ditolak**

Jika pengajuan ditolak, status pengajuan berubah menjadi Ditolak dan status pendaftaran PKN mahasiswa tetap Diterima.

### **AC-30 – Keputusan Tidak Dapat Diulang**

Admin tidak dapat mengubah keputusan pengajuan yang sudah selesai diproses melalui alur prototipe ini.

## **5\. Tampilan dan Pengalaman Pengguna**

### **AC-31 – Bahasa Antarmuka**

Seluruh teks antarmuka menggunakan Bahasa Indonesia yang mudah dipahami.

### **AC-32 – Responsif**

Tampilan aplikasi dapat menyesuaikan ukuran layar desktop, tablet, dan smartphone.

### **AC-33 – Konsistensi Tampilan**

Komponen seperti tombol, formulir, kartu, navigasi, dan status menggunakan desain yang konsisten.

### **AC-34 – Informasi Status**

Setiap status pengajuan ditampilkan dengan label yang jelas dan mudah dibedakan.

### **AC-35 – Pesan Sistem**

Sistem menampilkan pesan yang jelas ketika pengguna berhasil melakukan tindakan atau terjadi kesalahan.

### **AC-36 – Kondisi Kosong**

Apabila belum terdapat pengajuan, sistem menampilkan informasi bahwa data pengajuan belum tersedia.

## **6\. Data dan Implementasi Prototipe**

### **AC-37 – Data Demo**

Aplikasi menyediakan data demo mahasiswa dan admin untuk keperluan pengujian.

### **AC-38 – Penyimpanan Data**

Data pengajuan dan perubahan status tetap tersimpan setelah halaman dimuat ulang, menggunakan penyimpanan lokal atau mekanisme lain yang sesuai dengan implementasi prototipe.

### **AC-39 – Alur Fungsional**

Fitur pengajuan pembatalan dan proses keputusan admin dapat dijalankan secara fungsional, bukan hanya berupa tampilan statis.

## **7\. Definition of Done**

Prototipe dinyatakan selesai apabila:

1. Seluruh kriteria penerimaan yang relevan telah dipenuhi.  
2. Mahasiswa dapat mengajukan pembatalan dan melihat status pengajuannya.  
3. Admin dapat menyetujui atau menolak pengajuan.  
4. Perubahan status pengajuan dan pendaftaran berjalan sesuai aturan.  
5. Aplikasi dapat digunakan pada desktop dan smartphone.  
6. Tidak terdapat kesalahan utama yang menghambat alur pengajuan pembatalan.  
7. Aplikasi telah diuji menggunakan akun demo mahasiswa dan admin.

