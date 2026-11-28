# **AGENT INSTRUCTIONS**

## **SIMPKN – Pengajuan Pembatalan Pendaftaran PKN**

Dokumen ini berisi instruksi kerja untuk AI Coding Agent yang mengembangkan prototipe SIMPKN.

Instruksi ini harus diikuti selama proses analisis, implementasi, perbaikan, dan pengujian aplikasi.

---

## **1\. Project Context**

Project ini merupakan prototipe responsive web application SIMPKN yang dikembangkan berdasarkan hasil penelitian UX.

Fokus utama aplikasi adalah fitur pengajuan pembatalan pendaftaran PKN setelah status pendaftaran mahasiswa diterima.

Aplikasi memiliki dua role:

* Mahasiswa  
* Admin

Tujuan project adalah menghasilkan prototipe yang dapat digunakan untuk demonstrasi dan usability testing, bukan menggantikan sistem SIMPKN resmi.

---

## **2\. Required Documents**

Sebelum melakukan implementasi, baca dan pahami seluruh dokumen berikut:

1. `PRD_SIMPKN.md`  
2. `UX-SPEC.md`  
3. `DESIGN-SYS.md`  
4. `INTERACTION.md`  
5. `ACCEPTANCE.md`  
6. `AGENTS.md`

Jangan mulai coding sebelum memahami requirement dan hubungan antar dokumen.

Jika terdapat requirement yang belum jelas:

* Periksa dokumen lain yang berkaitan.  
* Gunakan asumsi paling sederhana jika diperlukan.  
* Catat asumsi tersebut.  
* Jangan mengubah aturan bisnis secara sepihak.

---

## **3\. Requirement Priority**

Gunakan urutan prioritas berikut:

1. PRD\_SIMPKN.md — kebutuhan produk dan ruang lingkup fitur.  
2. UX-SPEC.md — user flow, struktur halaman, dan pengalaman pengguna.  
3. INTERACTION.md — perilaku tombol, form, status, dan interaksi.  
4. DESIGN-SYS.md — aturan visual dan komponen.  
5. ACCEPTANCE.md — kriteria untuk memverifikasi hasil implementasi.  
6. AGENTS.md — aturan kerja agent.

Jika terdapat konflik antar dokumen, jangan membuat keputusan besar secara diam-diam.

Identifikasi konflik tersebut, pilih interpretasi yang paling sesuai dengan tujuan utama project, dan dokumentasikan keputusan yang diambil.

---

## **4\. Development Workflow**

Ikuti tahapan berikut secara berurutan.

### **Phase 1: Project Inspection**

* Periksa struktur folder dan file project.  
* Identifikasi teknologi yang sudah digunakan.  
* Periksa apakah project masih kosong atau sudah memiliki implementasi.  
* Jangan menghapus file yang sudah ada tanpa alasan yang jelas.

### **Phase 2: Requirement Analysis**

* Cocokkan requirement PRD dengan dokumen UX dan interaction.  
* Identifikasi halaman, komponen, dan fitur yang dibutuhkan.  
* Identifikasi asumsi yang belum dikonfirmasi.  
* Buat rencana implementasi singkat sebelum coding.

### **Phase 3: Implementation**

* Implementasikan aplikasi sesuai dokumen spesifikasi.  
* Gunakan komponen reusable.  
* Pisahkan komponen, halaman, data, dan logic jika sesuai dengan teknologi project.  
* Gunakan bahasa Indonesia untuk seluruh antarmuka.  
* Pastikan role mahasiswa dan admin memiliki navigasi yang sesuai.  
* Implementasikan alur pengajuan dan keputusan admin secara utuh.

### **Phase 4: Testing**

* Jalankan aplikasi.  
* Periksa error pada terminal dan browser.  
* Uji alur utama mahasiswa.  
* Uji alur utama admin.  
* Uji validasi form.  
* Uji perubahan status.  
* Uji penyimpanan data.  
* Uji tampilan responsive.

### **Phase 5: Final Review**

* Bandingkan hasil implementasi dengan `ACCEPTANCE.md`.  
* Perbaiki requirement yang belum terpenuhi.  
* Pastikan tidak ada tombol utama yang tidak berfungsi.  
* Dokumentasikan fitur yang selesai dan keterbatasan yang masih ada.

---

## **5\. Core Business Rules**

Aturan berikut harus dipertahankan:

1. Mahasiswa dapat mengajukan pembatalan ketika status pendaftaran Diterima.  
2. Pengajuan pembatalan tidak langsung membatalkan pendaftaran.  
3. Pengajuan memiliki status Menunggu setelah berhasil dikirim.  
4. Admin dapat menyetujui atau menolak pengajuan.  
5. Jika disetujui, status pengajuan menjadi Disetujui dan status pendaftaran menjadi Dibatalkan.  
6. Jika ditolak, status pengajuan menjadi Ditolak dan status pendaftaran tetap Diterima.  
7. Mahasiswa tidak dapat mengirim pengajuan kedua ketika pengajuan sebelumnya masih Menunggu.  
8. Pengajuan yang telah diproses tidak dapat diproses kembali.

Aturan ini merupakan asumsi prototipe berdasarkan dokumen spesifikasi dan dapat disesuaikan jika kebijakan resmi SIMPKN tersedia.

---

## **6\. UI and UX Rules**

* Ikuti `DESIGN-SYS.md` untuk warna, typography, spacing, dan komponen.  
* Ikuti `UX-SPEC.md` untuk struktur halaman dan user flow.  
* Ikuti `INTERACTION.md` untuk perilaku setiap interaksi.  
* Gunakan layout responsive.  
* Gunakan label dan pesan dalam bahasa Indonesia.  
* Pastikan status selalu memiliki label teks.  
* Jangan membuat halaman yang terlalu ramai.  
* Jangan menambahkan fitur yang tidak berkaitan dengan tujuan project tanpa alasan yang jelas.

---

## **7\. Coding Rules**

* Gunakan teknologi yang sudah tersedia pada project jika project tidak kosong.  
* Jika project kosong, pilih teknologi web yang sederhana dan sesuai untuk prototipe.  
* Jangan mengganti framework tanpa alasan yang jelas.  
* Gunakan nama variabel dan fungsi yang mudah dipahami.  
* Hindari duplikasi logic.  
* Gunakan komponen reusable untuk elemen UI yang berulang.  
* Pisahkan data dummy dari komponen tampilan jika memungkinkan.  
* Jangan menulis seluruh aplikasi dalam satu file jika struktur project memungkinkan pemisahan.  
* Jangan menggunakan data pribadi nyata.  
* Gunakan data dummy untuk mahasiswa, admin, dan pengajuan.

---

## **8\. Data and Persistence**

Jika backend belum tersedia:

* Gunakan data dummy.  
* Gunakan localStorage atau mekanisme penyimpanan lokal yang sesuai.  
* Pastikan data pengajuan tetap tersedia setelah refresh.  
* Pastikan perubahan status admin dapat dilihat mahasiswa.  
* Sediakan akun demo mahasiswa dan admin.  
* Dokumentasikan username dan password demo.

Jangan mengklaim bahwa aplikasi telah terhubung dengan database atau backend jika implementasinya hanya menggunakan penyimpanan lokal.

---

## **9\. Security and Role Handling**

Untuk kebutuhan prototipe:

* Sediakan login demo berdasarkan role.  
* Pisahkan akses halaman mahasiswa dan admin.  
* Jangan menampilkan fitur admin pada navigasi mahasiswa.  
* Jangan menyimpan password nyata.  
* Jangan menggunakan data pribadi asli.

Role handling pada prototipe tidak boleh diklaim sebagai sistem autentikasi production-ready.

---

## **10\. Error Handling**

* Tampilkan pesan error yang mudah dipahami.  
* Jangan membiarkan form gagal tanpa feedback.  
* Jangan menghilangkan data form tanpa alasan.  
* Tangani kondisi data kosong.  
* Tangani kondisi pengajuan tidak ditemukan.  
* Hindari error yang menghentikan aplikasi.

---

## **11\. Testing Requirements**

Sebelum menyatakan project selesai, uji minimal alur berikut:

### **Mahasiswa**

1. Login sebagai mahasiswa.  
2. Membuka Dashboard.  
3. Membuka Data Pendaftaran.  
4. Membuka Detail Pendaftaran.  
5. Mengajukan pembatalan.  
6. Mengirim pengajuan.  
7. Melihat status Menunggu.  
8. Melihat hasil keputusan admin.

### **Admin**

1. Login sebagai admin.  
2. Membuka Dashboard Admin.  
3. Membuka daftar pengajuan.  
4. Membuka detail pengajuan.  
5. Menyetujui pengajuan.  
6. Menolak pengajuan pada pengujian lain.  
7. Memeriksa perubahan status.

Uji juga:

* Alasan pembatalan kosong.  
* Pengajuan berulang.  
* Refresh halaman.  
* Tampilan mobile.  
* Search dan filter jika diimplementasikan.

---

## **12\. Do Not**

Jangan:

* Membuat aplikasi hanya berupa mockup statis.  
* Membuat tombol utama tanpa fungsi.  
* Mengabaikan dokumen PRD.  
* Mengubah aturan bisnis tanpa dokumentasi.  
* Menghapus implementasi yang sudah ada tanpa alasan.  
* Mengklaim backend atau autentikasi production-ready jika tidak tersedia.  
* Menambahkan fitur besar yang tidak diminta.  
* Menghentikan implementasi setelah hanya membuat halaman dashboard.

---

## **13\. Final Report**

Setelah implementasi selesai, berikan laporan singkat yang mencakup:

1. Teknologi yang digunakan.  
2. Struktur project.  
3. Fitur yang berhasil dibuat.  
4. Fitur yang belum selesai.  
5. Akun demo mahasiswa dan admin.  
6. Cara menjalankan aplikasi.  
7. Hasil pengujian.  
8. Asumsi yang digunakan.  
9. Error atau keterbatasan yang masih ada.

Jangan menyatakan aplikasi selesai jika fitur utama belum dapat dijalankan.

---

**End of AGENTS**

