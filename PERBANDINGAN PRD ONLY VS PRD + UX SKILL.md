**PERBANDINGAN PRD ONLY VS PRD \+ UX SKILL** 

### **1\. Perbedaan Pendekatan**

| Aspek | PRD Only | PRD \+ UX Skill |
| :---- | :---- | :---- |
| Dokumen acuan | Hanya menggunakan PRD.md. | Menggunakan PRD.md serta dokumen pendukung UX. |
| Fokus utama | Menjelaskan kebutuhan dan fitur sistem yang akan dibuat. | Menjelaskan kebutuhan sistem sekaligus rancangan pengalaman pengguna (*user experience*). |
| Alur pengguna | AI menentukan alur berdasarkan kebutuhan yang tertulis di PRD. | Alur pengguna dijelaskan lebih terstruktur melalui UX-SPEC. |
| Desain antarmuka | AI menentukan tampilan berdasarkan deskripsi PRD. | Tampilan mengacu pada DESIGN-SYSTEM. |
| Interaksi pengguna | Perilaku fitur ditentukan berdasarkan instruksi PRD. | Perilaku dan respons interaksi dijelaskan melalui INTERACTION-SPEC. |
| Kriteria pengujian | Berdasarkan kebutuhan dan instruksi implementasi. | Menggunakan ACCEPTANCE-CRITERIA sebagai acuan pengujian. |
| Aturan pengembangan | Mengikuti instruksi utama yang diberikan. | Menggunakan AGENTS.md sebagai panduan tambahan bagi AI saat mengembangkan aplikasi. |
| Detail implementasi UX | Tidak dijelaskan secara khusus dalam dokumen terpisah. | Lebih terarah karena setiap aspek UX memiliki dokumen pendukung khusus. |

### **2\. Perbandingan Hasil Implementasi**

| Aspek | PRD Only | PRD \+ UX Skill |
| :---- | :---- | :---- |
| Struktur halaman | Halaman dibuat berdasarkan kebutuhan fitur dalam PRD. | Struktur halaman mengikuti rancangan dan alur pada UX-SPEC. |
| Navigasi | Navigasi ditentukan berdasarkan interpretasi AI terhadap kebutuhan sistem. | Navigasi lebih terarah berdasarkan alur pengguna. |
| Konsistensi desain | Tampilan dapat terbentuk dengan baik, tetapi konsistensinya bergantung pada interpretasi AI. | Lebih terjaga karena terdapat panduan desain pada DESIGN-SYSTEM. |
| Form pengajuan | Menyediakan formulir pengajuan pembatalan. | Formulir mengacu pada rancangan interaksi dan kebutuhan pengguna. |
| Informasi status | Menampilkan informasi status pengajuan. | Penyajian status mengikuti rancangan alur dan interaksi yang ditentukan. |
| Respons interaksi | Mengikuti implementasi fitur yang diminta. | Lebih terperinci karena perilaku interaksi sudah didokumentasikan. |
| Pengujian fitur | Perlu diperiksa berdasarkan kebutuhan pada PRD. | Memiliki kriteria penerimaan yang lebih jelas melalui ACCEPTANCE-CRITERIA. |
| Konsistensi pengembangan | Bergantung pada kelengkapan PRD dan instruksi tambahan. | Lebih terarah karena memiliki beberapa dokumen sebagai pedoman pengembangan. |

### **3\. Kelebihan dan Kekurangan**

| Pendekatan | Kelebihan | Kekurangan |
| :---- | :---- | :---- |
| PRD Only | Lebih sederhana, jumlah dokumen lebih sedikit, proses persiapan lebih cepat, serta cocok untuk membuat prototipe berdasarkan kebutuhan utama. | Detail desain, navigasi, dan interaksi belum dijelaskan secara khusus sehingga beberapa keputusan diserahkan kepada interpretasi AI. |
| PRD \+ UX Skill | Panduan pengembangan lebih lengkap, alur pengguna lebih terarah, desain lebih konsisten, dan kriteria pengujian lebih jelas. | Membutuhkan waktu persiapan lebih lama karena harus menyusun dan memelihara beberapa dokumen pendukung. |

Berdasarkan perbandingan kedua pendekatan, PRD Only lebih berfokus pada penyampaian kebutuhan dan fitur utama sistem kepada AI. Dengan menggunakan satu dokumen PRD, AI dapat mengembangkan prototipe berdasarkan kebutuhan yang telah dijelaskan. Pendekatan ini lebih sederhana dan proses persiapannya relatif cepat, tetapi beberapa detail seperti alur pengguna, konsistensi desain, dan perilaku interaksi masih bergantung pada interpretasi AI.

Sementara itu, pendekatan PRD \+ UX Skill memberikan panduan yang lebih lengkap dalam proses pengembangan prototipe. Selain PRD sebagai dasar kebutuhan sistem, terdapat dokumen pendukung seperti UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, dan AGENTS.md. Setiap dokumen memiliki fungsi masing-masing, mulai dari menjelaskan alur pengguna, menentukan pedoman desain, mengatur interaksi, hingga memberikan kriteria pengujian dan aturan pengembangan.

Dengan adanya dokumen pendukung tersebut, proses pengembangan menjadi lebih terarah karena AI memiliki acuan yang lebih jelas dalam membangun setiap bagian aplikasi. Namun, pendekatan ini membutuhkan persiapan dokumen yang lebih banyak dibandingkan PRD Only.

Secara keseluruhan, kedua pendekatan dapat digunakan untuk mengembangkan prototipe SIMPKN. PRD Only lebih cocok ketika kebutuhan sistem sudah cukup jelas dan pengembangan ingin dilakukan dengan cara yang sederhana. Sedangkan PRD \+ UX Skill lebih sesuai ketika pengembangan membutuhkan panduan yang lebih terstruktur, khususnya dalam memperhatikan aspek pengalaman pengguna (UX).

