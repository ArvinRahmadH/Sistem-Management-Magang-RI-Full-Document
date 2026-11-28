# **DESIGN SYSTEM**

## **SIMPKN – Pengajuan Pembatalan Pendaftaran PKN**

**Versi:** 1.0  
**Platform:** Responsive Web Application

---

## **1\. Design Direction**

### **Design Style**

Gunakan gaya visual:

* Modern academic dashboard.  
* Clean and professional.  
* Minimalist.  
* Calm and trustworthy.  
* Easy to scan.  
* User-friendly.

Antarmuka harus terlihat seperti sistem informasi akademik yang profesional, bukan landing page promosi atau aplikasi e-commerce.

### **Design Goals**

1. Membantu pengguna menemukan informasi penting dengan cepat.  
2. Menonjolkan status pendaftaran dan status pengajuan.  
3. Membuat tombol utama mudah ditemukan.  
4. Mengurangi tampilan yang terlalu ramai.  
5. Menjaga konsistensi visual antara halaman mahasiswa dan admin.

### **Visual Hierarchy**

Urutan prioritas visual:

1. Judul halaman.  
2. Status pendaftaran atau status pengajuan.  
3. Informasi utama.  
4. Tindakan utama.  
5. Informasi tambahan.

Gunakan ukuran teks, spacing, dan warna untuk membedakan tingkat kepentingan informasi.

---

## **2\. Color Palette**

Gunakan warna berikut secara konsisten.

### **Primary Colors**

| Token | Hex | Penggunaan |
| ----- | ----- | ----- |
| Primary | \#0F766E | Tombol utama, link aktif, elemen penting |
| Primary Hover | \#115E59 | Hover tombol utama |
| Primary Light | \#CCFBF1 | Background highlight ringan |
| Primary Dark | \#134E4A | Teks atau elemen primary gelap |

### **Neutral Colors**

| Token | Hex | Penggunaan |
| ----- | ----- | ----- |
| Background | \#F8FAFC | Background utama aplikasi |
| Surface | \#FFFFFF | Card, form, panel |
| Border | \#E2E8F0 | Border card dan input |
| Text Primary | \#0F172A | Judul dan teks utama |
| Text Secondary | \#64748B | Deskripsi dan informasi tambahan |
| Text Muted | \#94A3B8 | Placeholder dan teks kurang penting |

### **Status Colors**

| Status | Background | Text |
| ----- | ----- | ----- |
| Menunggu | \#FEF3C7 | \#92400E |
| Disetujui | \#DCFCE7 | \#166534 |
| Ditolak | \#FEE2E2 | \#991B1B |
| Diterima | \#DBEAFE | \#1D4ED8 |
| Dibatalkan | \#F1F5F9 | \#475569 |

Status harus selalu ditampilkan menggunakan label teks. Jangan hanya mengandalkan warna.

### **Color Usage Rules**

* Gunakan Primary untuk tindakan utama.  
* Gunakan warna status hanya untuk status yang sesuai.  
* Jangan menggunakan terlalu banyak warna pada satu halaman.  
* Hindari gradient yang berlebihan.  
* Jangan menggunakan warna merah untuk tombol utama.  
* Tombol Tolak menggunakan warna merah karena merupakan tindakan yang berisiko.  
* Tombol Setujui menggunakan warna hijau atau primary dengan konfirmasi.

---

## **3\. Typography**

Gunakan font sans-serif modern.

Prioritas font:

1. Inter  
2. Plus Jakarta Sans  
3. System UI sans-serif

Jika font eksternal tidak tersedia, gunakan system font.

### **Typography Scale**

| Token | Ukuran | Weight | Penggunaan |
| ----- | ----- | ----- | ----- |
| Display | 32px | 700 | Judul dashboard utama |
| H1 | 28px | 700 | Judul halaman |
| H2 | 22px | 600 | Judul section |
| H3 | 18px | 600 | Judul card |
| Body Large | 16px | 400 | Informasi utama |
| Body | 14px | 400 | Teks normal |
| Small | 12px | 400 | Metadata |
| Label | 13px | 500 | Label form |

### **Typography Rules**

* Gunakan line-height sekitar 1.5 untuk body text.  
* Judul harus mudah dibedakan dari deskripsi.  
* Hindari terlalu banyak font weight dalam satu halaman.  
* Jangan menggunakan teks uppercase untuk seluruh judul.  
* Pastikan teks tetap terbaca pada layar smartphone.

---

## **4\. Spacing System**

Gunakan spacing berdasarkan kelipatan 4px.

| Token | Ukuran |
| ----- | ----- |
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |

### **Spacing Rules**

* Jarak antar elemen form: 16px.  
* Padding card: 24px.  
* Jarak antar section: 32px.  
* Padding halaman desktop: 32px.  
* Padding halaman mobile: 16px.

Hindari elemen yang terlalu rapat atau terlalu jauh.

---

## **5\. Layout System**

### **Desktop Layout**

* Gunakan sidebar navigation untuk dashboard mahasiswa dan admin.  
* Sidebar memiliki lebar sekitar 240px.  
* Main content menggunakan ruang yang tersedia.  
* Gunakan max-width sekitar 1440px.  
* Content area memiliki padding 24–32px.

### **Tablet Layout**

* Sidebar dapat dipadatkan.  
* Main content tetap memiliki spacing yang nyaman.  
* Card dapat berubah menjadi dua kolom atau satu kolom sesuai ruang.

### **Mobile Layout**

* Sidebar berubah menjadi drawer atau navigasi mobile.  
* Main content menggunakan satu kolom.  
* Card memenuhi lebar layar.  
* Form menggunakan full width.  
* Tombol utama dapat menggunakan full width.  
* Tabel admin dapat berubah menjadi card list atau horizontal scroll.

### **Grid**

Gunakan grid yang fleksibel.

* Desktop dashboard: 3–4 kolom untuk summary cards.  
* Tablet: 2 kolom.  
* Mobile: 1 kolom.

Jangan memaksakan jumlah kolom jika konten menjadi terlalu sempit.

---

## **6\. Component Specifications**

### **6.1 Button**

Jenis tombol:

#### **Primary Button**

* Background: Primary.  
* Text: White.  
* Radius: 8px.  
* Height: 44px.  
* Padding horizontal: 16px.  
* Font weight: 600\.

Digunakan untuk:

* Ajukan Pembatalan Pendaftaran.  
* Kirim Pengajuan.  
* Konfirmasi Pengajuan.

#### **Secondary Button**

* Background: White.  
* Text: Primary atau Text Primary.  
* Border: Border.  
* Radius: 8px.  
* Height: 44px.

Digunakan untuk:

* Kembali.  
* Batal.  
* Lihat Detail.

#### **Danger Button**

* Background: \#DC2626.  
* Text: White.  
* Radius: 8px.  
* Height: 44px.

Digunakan untuk:

* Tolak Pengajuan.  
* Tindakan berisiko yang membutuhkan perhatian.

#### **Button States**

Setiap tombol harus memiliki:

* Default.  
* Hover.  
* Focus.  
* Disabled.  
* Loading jika diperlukan.

Tombol disabled harus terlihat berbeda dan tidak dapat ditekan.

### **6.2 Status Badge**

Gunakan badge untuk status:

* Menunggu.  
* Disetujui.  
* Ditolak.  
* Diterima.  
* Dibatalkan.

Spesifikasi:

* Padding horizontal: 10px.  
* Padding vertical: 4px.  
* Border radius: 999px.  
* Font size: 12px.  
* Font weight: 600\.

Badge harus memiliki teks yang jelas dan tidak terlalu besar.

### **6.3 Card**

Spesifikasi:

* Background: Surface.  
* Border: 1px solid Border.  
* Border radius: 12px.  
* Padding: 24px.  
* Shadow: sangat ringan atau tidak menggunakan shadow.

Card digunakan untuk:

* Ringkasan dashboard.  
* Data pendaftaran.  
* Informasi prosedur.  
* Detail pengajuan.  
* Statistik admin.

### **6.4 Input Field**

Spesifikasi:

* Height: 44px.  
* Border: 1px solid Border.  
* Border radius: 8px.  
* Padding horizontal: 12px.  
* Font size: 14px.

States:

* Default.  
* Focus.  
* Error.  
* Disabled.

Input harus memiliki label di atas field.

Jangan hanya menggunakan placeholder sebagai label.

### **6.5 Text Area**

Digunakan untuk alasan pembatalan dan catatan admin.

Spesifikasi:

* Minimum height: 120px.  
* Border radius: 8px.  
* Padding: 12px.  
* Resize vertical jika memungkinkan.

### **6.6 Table**

Gunakan tabel yang sederhana dan mudah dibaca.

Spesifikasi:

* Header menggunakan background neutral ringan.  
* Row memiliki border bawah.  
* Padding cell sekitar 12–16px.  
* Hindari border vertikal berlebihan.  
* Aksi Detail berada pada kolom terakhir.

Pada mobile, gunakan card list atau horizontal scrolling.

### **6.7 Modal / Confirmation Dialog**

Gunakan modal untuk konfirmasi tindakan penting.

Komponen:

* Judul.  
* Deskripsi.  
* Tombol Kembali.  
* Tombol Konfirmasi.

Modal harus:

* Memiliki overlay.  
* Tidak terlalu besar.  
* Mudah ditutup.  
* Tetap nyaman digunakan di mobile.

Gunakan modal untuk:

* Konfirmasi pengajuan pembatalan.  
* Konfirmasi keputusan admin.

### **6.8 Alert / Notification**

Jenis alert:

* Success.  
* Warning.  
* Error.  
* Information.

Spesifikasi:

* Border radius: 8px.  
* Padding: 12–16px.  
* Icon sederhana jika diperlukan.  
* Teks harus jelas.

Jangan menggunakan alert besar untuk pesan kecil yang tidak penting.

---

## **7\. Iconography**

Gunakan ikon dari satu library yang konsisten, misalnya Lucide.

Aturan:

* Gunakan ikon sederhana.  
* Ikon harus mudah dikenali.  
* Gunakan ukuran 16–24px.  
* Ikon navigasi harus memiliki label atau tooltip.  
* Jangan menggunakan emoji sebagai ikon utama interface.  
* Jangan menggunakan terlalu banyak ikon dekoratif.

---

## **8\. Navigation Design**

### **Sidebar**

Komponen:

* Logo atau nama SIMPKN.  
* Menu Dashboard.  
* Menu Data Pendaftaran atau Pengajuan Pembatalan.  
* Profil pengguna.  
* Tombol Keluar.

### **Active Navigation**

Menu aktif harus:

* Memiliki background Primary Light.  
* Memiliki teks Primary.  
* Mudah dibedakan dari menu lain.

### **Mobile Navigation**

Gunakan drawer atau menu mobile yang sederhana.

Pastikan pengguna tetap dapat menemukan:

* Dashboard.  
* Data Pendaftaran.  
* Pengajuan Pembatalan.  
* Keluar.

---

## **9\. Dashboard Components**

### **Mahasiswa Dashboard**

Gunakan summary cards untuk:

* Status Pendaftaran.  
* Status Pengajuan Pembatalan.  
* Informasi Instansi PKN.

Tampilkan informasi pembatalan dalam card atau alert yang mudah ditemukan.

### **Admin Dashboard**

Gunakan summary cards untuk:

* Total Pengajuan.  
* Menunggu.  
* Disetujui.  
* Ditolak.

Gunakan tabel pengajuan terbaru di bawah summary cards.

Jangan membuat dashboard terlalu ramai dengan grafik yang tidak diperlukan.

---

## **10\. Form Design**

Form pengajuan pembatalan harus memiliki urutan:

1. Judul form.  
2. Informasi singkat proses.  
3. Ringkasan data pendaftaran.  
4. Input alasan pembatalan.  
5. Informasi bahwa pengajuan akan ditinjau admin.  
6. Tombol Kirim Pengajuan.  
7. Tombol Kembali.

Form harus menggunakan satu kolom agar mudah dibaca.

Pesan validasi ditampilkan dekat dengan field terkait.

---

## **11\. Responsive Breakpoints**

Gunakan breakpoint yang umum:

* Mobile: di bawah 640px.  
* Tablet: 640px–1023px.  
* Desktop: 1024px ke atas.

Aturan:

* Mobile menggunakan satu kolom.  
* Tablet menggunakan layout fleksibel.  
* Desktop menggunakan sidebar dan main content.  
* Tidak boleh ada horizontal overflow pada halaman utama.  
* Semua tombol dan input harus tetap dapat digunakan pada layar kecil.

---

## **12\. Design Tokens**

Gunakan CSS variables atau theme tokens agar style konsisten.

Contoh:

```
:root {
  --color-primary: #0F766E;
  --color-primary-hover: #115E59;
  --color-primary-light: #CCFBF1;

  --color-background: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-border: #E2E8F0;

  --color-text-primary: #0F172A;
  --color-text-secondary: #64748B;
  --color-text-muted: #94A3B8;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
}
```

Gunakan token tersebut di seluruh komponen.

Jangan menulis warna, radius, dan spacing berbeda secara acak pada setiap halaman.

---

## **13\. Visual Quality Checklist**

Sebelum aplikasi dianggap selesai, pastikan:

* Warna konsisten.  
* Typography konsisten.  
* Spacing konsisten.  
* Tombol memiliki state yang jelas.  
* Status pengajuan mudah dibedakan.  
* Form mudah dibaca.  
* Card tidak terlalu ramai.  
* Navigasi mudah dipahami.  
* Tampilan mobile tidak berantakan.  
* Tidak ada horizontal overflow.  
* Tidak ada ikon atau elemen dekoratif berlebihan.  
* Seluruh halaman menggunakan design system yang sama.

---

## **14\. Implementation Instructions**

Implementasikan design system ini menggunakan CSS variables, theme configuration, atau mekanisme styling yang sesuai dengan teknologi project.

Buat komponen reusable untuk:

* Button.  
* Status Badge.  
* Card.  
* Input.  
* Text Area.  
* Alert.  
* Modal.  
* Navigation.

Pastikan seluruh halaman mahasiswa dan admin menggunakan komponen yang sama agar konsistensi visual terjaga.

Jangan membuat desain setiap halaman secara terpisah tanpa mengikuti design system ini.

---

**End of DESIGN-SYS**

