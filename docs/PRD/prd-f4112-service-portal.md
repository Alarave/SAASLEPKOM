# PRD: F4112 Service Portal

| Atribut | Keterangan |
|---|---|
| Produk | F4112 Service Portal (`f4112-service-portal`) |
| Institusi | Laboratorium Komputer F4112, Universitas Gunadarma (LEPKOM / LSP) |
| Versi | 1.2 (draf) |
| Sumber | Repositori `portallepKom`, branch `main`, commit `4a28928`; survei 16 Oktober 2026 (Versi 0.1, draf) |
| Product Owner | Pemilik proyek / pengembang utama portal |
| Tanggal | 30 Desember 2026 |

**Keterangan status yang dipakai:**
- **[Terverifikasi]**: diambil langsung dari kode atau data survei.
- **[Simulasi]**: berjalan di prototipe, belum berfungsi di produksi.
- **[Usulan]**: belum disahkan Penanggung Jawab Lab.
- **[Terbuka]**: belum diputuskan.

---

## 1. Ringkasan Produk

F4112 Service Portal adalah aplikasi web statis yang berfungsi sebagai katalog layanan, informasi SLA, pengajuan layanan, dan pencatatan gangguan untuk Laboratorium Komputer F4112. Lab ini melayani praktikum, ujian, dan sertifikasi LSP, Senin sampai Sabtu pukul 07.30 sampai 21.00 WIB, dengan kapasitas 40 praktikan per sesi **[Terverifikasi, survei]**.

Versi saat ini adalah prototipe. Seluruh data disimpan di `localStorage` browser dan login peran tidak memakai kata sandi **[Simulasi]**. Rilis produksi memerlukan backend dengan autentikasi sisi server (lihat bagian 10).

---

## 2. Masalah dan Tujuan

### 2.1 Masalah

Pelaporan gangguan masih lisan dan tidak tercatat. Hasil survei 16 Oktober 2026 mencatat:
- 0% gangguan perangkat tercatat dalam log tiket digital.
- 9 dari 46 PC (19,6%) tidak tersedia akibat kendala power atau motherboard, dan belum ada PC cadangan.
- Belum ada backup otomatis data praktikan, UPS, dan CCTV di ruang lab.
- Windows Firewall nonaktif untuk keperluan VM.
- Belum ada katalog layanan yang mudah diakses dan belum ada pelacakan pengajuan yang terstandar.

**Catatan:** angka 46 PC tidak konsisten dengan daftar aset di kode, yang hanya merinci 37 unit (lihat bagian 12).

### 2.2 Tujuan Produk

1. Setiap gangguan dan permintaan layanan tercatat secara digital dengan nomor unik.
2. Pengguna dapat melihat katalog layanan, ketentuan, dan status SLA sebelum mengajukan.
3. Pengelola memiliki data aset dan riwayat layanan untuk keputusan perbaikan dan pengadaan.

---

## 3. Pengguna dan Hak Akses

### 3.1 Persona

| Persona | Peran sistem | Kebutuhan utama |
|---|---|---|
| Mahasiswa praktikan / peserta LSP | `mahasiswa` | Melaporkan kendala PC atau jaringan saat sesi, dan melacak progresnya |
| Dosen pengampu / pengawas ujian | `dosen` | Memastikan kesiapan 30 sampai 40 PC, proyektor, dan perangkat lunak |
| Asisten laboratorium (Level 1, 3 personel) | `asisten` | Triase awal, memperbarui status, dan mengeskalasi ke staf |
| Staf lab / pengelola (Level 2 sampai 4) | `staf` | Memantau ketersediaan PC, aset, dan seluruh tiket |

### 3.2 Hak Akses Saat Ini [Simulasi]

| Kemampuan | Mahasiswa dan dosen | Asisten dan staf |
|---|---|---|
| Baca katalog, SLA, FAQ, infrastruktur | Ya | Ya |
| Ajukan layanan dan buat tiket | Ya | Ya |
| Lacak pengajuan | Ya | Ya |
| Ubah status pengajuan dan tiket | Tidak | Ya (`canManageStatus = true`) |

**Catatan keamanan:** pemilihan peran dilakukan di sisi klien tanpa verifikasi. Siapa pun dapat memilih peran `staf` atau `asisten` dan memperoleh hak ubah status. Pembatasan ini hanya berlaku pada prototipe, dan produksi wajib menerapkan verifikasi sisi server (lihat bagian 10).

---

## 4. Katalog Layanan (Berorientasi Layanan, Bukan Laporan)

### 4.1 Prinsip Penyajian Layanan

Layanan di portal wajib ditulis dan ditampilkan sebagai **layanan yang dapat digunakan atau diajukan**, bukan sebagai laporan survei atau hasil audit.

| Elemen | Wajib tampil di halaman layanan | Dipindahkan ke bagian sekunder / halaman operasional |
|---|---|---|
| Informasi utama layanan | Apa yang diberikan ke pengguna, siapa yang berhak, jam operasional, cakupan termasuk/tidak termasuk, cara mengajukan, tombol aksi (**Ajukan Layanan Ini** / **Laporkan Gangguan**) | Narasi temuan lapangan (`Kondisi Saat Ini`) |
| SLA layanan | **Tampil langsung di bawah masing-masing layanan** (`LAB-01` s.d. `LAB-06`): prioritas yang berlaku, target respons, dan target penyelesaian | Rincian teknis perangkat dan rekomendasi `CSI-*` (dipindah ke bagian informasi pengelola atau halaman `/infrastructure` dan `/security`) |
| Status | Status ketersediaan layanan untuk pengguna | Angka baseline audit survei 16 Oktober 2026 |

### 4.2 Daftar Layanan dan SLA per Layanan

Portal menampilkan enam layanan aktif, `LAB-01` sampai `LAB-06` **[Terverifikasi, `src/data/labData.ts`]**. Target waktu respons dan penyelesaian dicantumkan per tingkat prioritas.

#### LAB-01: Penyediaan Komputer Praktikum dan Ujian
- **Kategori:** Infrastruktur
- **Deskripsi layanan:** Penyediaan unit PC siap pakai (PC, monitor, keyboard, mouse, meja kerja) untuk kegiatan praktikum, ujian tengah/akhir, dan sertifikasi kompetensi LSP.
- **Pengguna yang berhak:** Mahasiswa, dosen, asisten laboratorium, laboran VMLepkom, peserta LSP.
- **Jam layanan:** Senin sampai Sabtu, 07:30 sampai 21:00 WIB (Sesi 0 sampai 4).
- **Cakupan:** Termasuk penyediaan dan penyiapan unit PC lab untuk sesi terjadwal. Tidak termasuk perangkat pribadi mahasiswa.
- **Cara mengajukan / aksi:** Pilih `LAB-01` di `/ajukan` (untuk persiapan sesi/ujian) atau laporkan PC bermasalah di `/helpdesk`.
- **Dukungan:** L1 Asisten Lab (3 orang), L2 Staf Lab, L3 Teknisi, L4 Penanggung Jawab Lab.

| Prioritas | Kondisi pada LAB-01 | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Banyak PC mati atau gangguan saat ujian | 5 menit | 1 jam atau pindah ke PC cadangan |
| P2 Tinggi | Satu unit PC mati saat praktikum reguler | 10 menit | 1 sesi praktikum |

*(Catatan operasional internal: PC cadangan belum tersedia di lab saat ini, lihat bagian 5.2 dan 13.)*

---

#### LAB-02: Akses Jaringan dan Internet
- **Kategori:** Jaringan
- **Deskripsi layanan:** Penyediaan koneksi jaringan lokal (LAN) kabel terstruktur, akses internet, dan akses ke server kampus serta Virtual Machine (VMLepkom) untuk komputer praktikum.
- **Pengguna yang berhak:** Mahasiswa, dosen, asisten laboratorium.
- **Jam layanan:** Senin sampai Sabtu, 07:30 sampai 21:00 WIB.
- **Cakupan:** Termasuk konektivitas LAN 40 titik aktif, switch gigabit lab, dan akses server/VMLepkom. Tidak termasuk gangguan jaringan pribadi atau Wi-Fi di luar ruang F4112.
- **Cara mengajukan / aksi:** Ajukan kebutuhan akses jaringan sesi di `/ajukan` atau laporkan gangguan koneksi di `/helpdesk`.
- **Dukungan:** Teknisi jaringan laboratorium dan tim infrastruktur kampus.

| Prioritas | Kondisi pada LAB-02 | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Jaringan LAN lab terputus total saat ujian | 5 menit | 1 jam |
| P3 Sedang | Koneksi jaringan atau akses VM terasa lambat namun masih bisa dipakai | 30 menit | 3 hari kerja |

---

#### LAB-03: Manajemen Perangkat Lunak dan Akun Pengguna
- **Kategori:** Aplikasi
- **Deskripsi layanan:** Pengelolaan instalasi sistem operasi, paket perangkat lunak praktikum (pemrograman, basis data, jaringan), serta akses akun lokal dan VMLepkom.
- **Pengguna yang berhak:** Mahasiswa, dosen, asisten laboratorium.
- **Jam layanan:** Senin sampai Sabtu, 07:30 sampai 21:00 WIB.
- **Cakupan:** Termasuk aplikasi resmi praktikum (VS Code, XAMPP, Visual Studio 2012, Postman, PostgreSQL, SQL Server 2014, Cisco Packet Tracer, NetBeans, Delphi 32, Chrome, Firefox, WampServer 64, VM) dan akun lab/VMLepkom. Tidak termasuk instalasi aplikasi berbayar pribadi atau akun non-lab.
- **Cara mengajukan / aksi:** Ajukan kebutuhan instalasi software praktikum atau reset akun di `/ajukan`, atau laporkan error aplikasi di `/helpdesk`.
- **Dukungan:** Teknisi laboratorium untuk instalasi dan pembaruan *master image*.

| Prioritas | Kondisi pada LAB-03 | Target respons | Target penyelesaian |
|---|---|---|---|
| P3 Sedang | Aplikasi praktikum gagal jalan atau akun bermasalah saat sesi | 30 menit | 3 hari kerja |
| P4 Rendah | Permintaan instalasi software tambahan atau pembaruan non-mendesak | 1 hari kerja | 5 hari kerja |

---

#### LAB-04: Keamanan, Backup, dan Kelangsungan Layanan
- **Kategori:** Keamanan
- **Deskripsi layanan:** Perlindungan perangkat, konfigurasi akses akun dan antivirus, pencadangan *master image*, serta dukungan pemulihan layanan saat terjadi insiden teknis atau gangguan listrik.
- **Pengguna yang berhak:** Pengelola laboratorium, teknisi, asisten, praktikan.
- **Jam layanan:** 24/7 perlindungan pasif dan pengawasan selama jam operasional.
- **Cakupan:** Termasuk perlindungan perangkat lab, *master image*, dan pemulihan sistem lab. Tidak termasuk backup data pribadi praktikan (pengguna wajib menyimpan hasil kerja secara mandiri).
- **Cara mengajukan / aksi:** Ajukan permintaan pemulihan atau tinjauan akses sistem melalui `/ajukan` atau laporkan insiden keamanan ke asisten/staf lab.
- **Dukungan:** Teknisi dan Penanggung Jawab Lab F4112.

| Prioritas | Kondisi pada LAB-04 | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Insiden keamanan aktif atau sistem lab tidak bisa pulih saat ujian | 5 menit | RTO 1 jam (ujian) |
| P3 Sedang | Permintaan tinjauan akses akun atau konfigurasi perlindungan | 30 menit | 3 hari kerja (RPO 1 hari) |

*(Catatan operasional internal: backup otomatis data praktikan, UPS, dan CCTV belum tersedia.)*

---

#### LAB-05: Dukungan Teknis dan Helpdesk
- **Kategori:** Pengguna Akhir
- **Deskripsi layanan:** Layanan bantuan teknis langsung bagi mahasiswa dan dosen yang mengalami kendala perangkat keras, jaringan, akun, atau aplikasi selama sesi praktikum dan ujian.
- **Pengguna yang berhak:** Mahasiswa, dosen.
- **Jam layanan:** Senin sampai Sabtu, 07:30 sampai 21:00 WIB.
- **Cakupan:** Termasuk penanganan gangguan seluruh perangkat milik Lab F4112. Tidak termasuk servis atau perbaikan laptop maupun perangkat pribadi mahasiswa.
- **Cara mengajukan / aksi:** Buat tiket gangguan di `/helpdesk` (dengan nomor PC/lokasi, kategori, prioritas, dan deskripsi).
- **Dukungan:** Eskalasi 4 tingkat: L1 Asisten Lab, L2 Staf Lab, L3 Teknisi, L4 Penanggung Jawab Lab.

| Prioritas | Kondisi pada LAB-05 | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Kendala kritis saat ujian berlangsung | 5 menit | 1 jam atau pindah ke PC cadangan |
| P2 Tinggi | Kendala 1 unit PC saat praktikum reguler | 10 menit | 1 sesi praktikum |
| P3 Sedang | Kendala aplikasi/jaringan non-penghenti | 30 menit | 3 hari kerja |
| P4 Rendah | Pertanyaan umum atau permintaan non-mendesak | 1 hari kerja | 5 hari kerja |

---

#### LAB-06: Fasilitas Ruang dan Penunjang Pengajaran
- **Kategori:** Infrastruktur
- **Deskripsi layanan:** Penyediaan sarana ruang laboratorium (8 x 10 m, kapasitas 41 kursi), kelistrikan, pendingin ruangan (AC central 6 diffuser), dan perangkat audio-visual (proyektor LCD, layar dinding, kabel HDMI 10 m) untuk menunjang pengajaran.
- **Pengguna yang berhak:** Mahasiswa, dosen.
- **Jam layanan:** Senin sampai Sabtu, 07:30 sampai 21:00 WIB.
- **Cakupan:** Termasuk fasilitas ruang dan perangkat presentasi milik F4112. Tidak termasuk perbaikan fasilitas gedung di luar area F4112.
- **Cara mengajukan / aksi:** Ajukan persiapan fasilitas ruang sebelum sesi di `/ajukan` atau laporkan gangguan proyektor/AC/listrik di `/helpdesk`.
- **Dukungan:** Petugas laboratorium dan bagian sarana prasarana gedung.

| Prioritas | Kondisi pada LAB-06 | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Gangguan listrik total yang menghentikan ujian | 5 menit | 1 jam (koordinasi gedung) |
| P2 Tinggi | Proyektor LCD atau HDMI tidak berfungsi saat sesi kelas | 10 menit | 1 sesi praktikum |
| P4 Rendah | Permintaan pengecekan fasilitas non-mendesak | 1 hari kerja | 5 hari kerja |

### 4.3 Fitur Katalog

- Pencarian berdasarkan kode, nama, atau deskripsi, dengan parameter URL `?q=`.
- Filter berdasarkan kategori (6 kategori).
- Setiap kartu pada `/services` dan halaman `/services/:serviceId` menampilkan: deskripsi layanan, tombol aksi langsung (**Ajukan Layanan Ini** / **Laporkan Gangguan**), dan **ringkasan SLA langsung di bawah layanan tersebut**.
- Bagian audit teknis (`Kondisi Saat Ini`, `Rekomendasi Perbaikan CSI-*`, `Baseline KPI`, `Configuration Items`) diletakkan pada bagian terpisah/dapat dilipat (*Informasi Teknis Pengelola*) agar tidak mendominasi tampilan layanan pengguna.
- Navigasi layanan sebelumnya dan berikutnya pada halaman detail.
- Panduan pengajuan 4 langkah dan daftar cakupan layanan (dalam dan luar cakupan).

### 4.4 Edge Case Katalog

| Skenario | Perilaku saat ini | Kriteria penerimaan |
|---|---|---|
| ID layanan tidak valid (`/services/LAB-99`) | Diam-diam menampilkan LAB-01 | Tampilkan halaman "Layanan tidak ditemukan" dengan tombol kembali ke `/services` |
| Pencarian katalog kosong | Menampilkan pesan kosong | Dipertahankan, tambahkan tombol reset filter |
| Pengguna belum membuka `/sla` | Tidak melihat SLA saat memilih layanan | Ringkasan SLA tampil langsung di bawah setiap kartu dan detail layanan |

---

## 5. Ringkasan SLA dan Standar Layanan

Bagian ini adalah matriks referensi global lintas layanan. Sesuai kebutuhan pengguna, SLA yang berlaku **wajib ditampilkan langsung di bawah masing-masing layanan** pada bagian 4.2 serta pada kartu dan halaman detail layanan di aplikasi (`/services` dan `/services/:serviceId`). Halaman `/sla` tetap dipertahankan sebagai ringkasan perbandingan semua tingkat prioritas.

### 5.1 Matriks Prioritas P1 sampai P4

| Prioritas | Contoh kasus | Target respons | Target penyelesaian |
|---|---|---|---|
| P1 Kritis | Gangguan saat ujian atau banyak PC mati | 5 menit | 1 jam |
| P2 Tinggi | Satu PC mati saat praktikum | 10 menit | 1 sesi praktikum |
| P3 Sedang | Aplikasi praktikum bermasalah atau jaringan lambat | 30 menit | 3 hari kerja |
| P4 Rendah | Instalasi aplikasi baru atau pertanyaan umum | 1 hari kerja | 5 hari kerja |

**Catatan:** target penyelesaian P1 sebesar 1 jam mengandalkan PC cadangan, yang belum tersedia **[Terverifikasi]**. Penanggung jawab lab perlu menetapkan target alternatif untuk kasus PC rusak **[Terbuka]**.

### 5.2 Target Pemulihan (RTO dan RPO)

RTO 1 jam saat ujian dan RPO 1 hari tercatat pada LAB-04 dan area keamanan. Backup otomatis belum tersedia.

### 5.3 Eskalasi

Model eskalasi empat level **[Usulan]**:

| Level | Peran | Tugas |
|---|---|---|
| L1 | Asisten laboratorium | Triase awal, pencatatan, dan pembaruan status |
| L2 | Staf kursus / staf lab | Penanganan lanjutan dan koordinasi kelas |
| L3 | Teknisi lab | Perbaikan perangkat dan pemulihan sistem |
| L4 | Penanggung jawab lab (Bagian Pembekalan) | Keputusan kebijakan, pengadaan, dan SLA |

Batas waktu antar level belum ditetapkan **[Terbuka]**.

---

## 6. Pengajuan Layanan dan Pelaporan Gangguan

Portal memiliki dua jalur terpisah. Jalur pertama adalah pengajuan layanan untuk permintaan terjadwal. Jalur kedua adalah pelaporan gangguan untuk kendala saat sesi berjalan. Keduanya menggunakan format nomor berbeda.

### 6.1 Pengajuan Layanan (`/ajukan`) [Simulasi]

- **Format nomor:** `REQ-2026-*`.
- **Isian:** layanan `LAB-01` sampai `LAB-06`, jadwal sesi, prioritas P1 sampai P4, dan catatan.
- **Alur status:** Diajukan, Diverifikasi Asisten, Sedang Diproses, Selesai.
- **Pelacakan:** halaman `/lacak` dapat dicari dengan kode, nama, atau NPM, dan menampilkan linimasa 4 tahap.

### 6.2 Pelaporan Gangguan (`/helpdesk`) [Simulasi]

- **Format nomor:** `TKT-2026-*`.
- **Isian:** formulir gangguan dengan nomor PC atau lokasi.
- **Tampilan:** tabel riwayat dengan filter status, modal detail tiket, dan alur eskalasi.
- **Status:** `Menunggu`, `Diproses`, `Selesai` **[Terverifikasi, `src/pages/Helpdesk.tsx`]**.

### 6.3 Aturan Penomoran

Nomor pengajuan dan tiket harus unik. Prototipe membuat nomor dari panjang array (`TKT-2026-00${length + 1}`), sehingga nomor bisa bertabrakan setelah data berubah atau dihapus. Produksi wajib memakai nomor berurutan dari nilai maksimum yang ada, atau UUID.

### 6.4 Edge Case Pengajuan

| Skenario | Perilaku saat ini | Kriteria penerimaan |
|---|---|---|
| Isian wajib kosong | Menampilkan daftar galat di atas formulir | Pertahankan. Tambahkan `aria-invalid` dan fokus ke field pertama yang salah |
| Lebih dari 9 data | Nomor menjadi 4 digit (`0010`) | Nomor tetap unik dan berurutan |
| `localStorage` penuh atau diblokir | Galat diabaikan diam-diam | Tampilkan peringatan bahwa data hanya tersimpan di tab ini |
| Akses `/ajukan` tanpa login | Formulir tetap bisa dikirim | Produksi wajib memakai guard autentikasi server |
| Perubahan data antar tab | Tidak tersinkronisasi | Fase statis: opsional lewat event `storage`. Produksi: sumber kebenaran di server |

---

## 7. Infrastruktur dan Aset

### 7.1 Ringkasan Inventaris

Halaman `/infrastructure` menampilkan 11 kartu inventaris, grafik ketersediaan PC, peta 46 PC interaktif dengan filter (Semua, Tersedia, Tidak Tersedia), dan tabel aset `AST-IT-*` dengan pencarian, filter, dan modal detail **[Terverifikasi]**.

Nilai estimasi aset IT Rp 729.900.000 berasal dari survei dan tidak mencakup furnitur, AC, dan kelistrikan gedung **[Terverifikasi, estimasi]**.

### 7.2 Konflik Data PC

| Sumber | Jumlah PC | Keterangan |
|---|---|---|
| Survei dan `SURVEY_METADATA` | 46 (37 menyala, 9 mati) | Dipakai di dashboard dan peta |
| `KEY_IT_ASSETS` dan `IT_ASSET_SUMMARY` | 46 (unit 1-28 aktif, 29-37 tidak aktif, 38-46 placeholder `AST-IT-PC-005`) | Total diselaraskan 46 unit; nilai 9 unit placeholder menunggu verifikasi fisik |

Jumlah unit sudah diselaraskan menjadi **46 PC** di seluruh sumber (`TRK-01`). Nilai estimasi Rp 729.900.000 diberi catatan bahwa belum mencakup 9 unit placeholder `AST-IT-PC-005` **[Terverifikasi di kode]**.

---

## 8. Keamanan, Privasi, dan Kontinuitas

### 8.1 Mode Demo [Simulasi]

- Tidak ada kredensial nyata yang disimpan di `localStorage`.
- Banner peringatan mode simulasi tampil di halaman login dan helpdesk.

### 8.2 Kebutuhan Produksi

- Autentikasi dan otorisasi peran dilakukan di server. Akses endpoint staf dan asisten harus diverifikasi melalui sesi terverifikasi.
- Validasi input di server, menggunakan skema (misalnya Zod atau yang setara) dan proteksi XSS serta CSRF.
- Kata sandi di-hash menggunakan argon2id atau bcrypt **[Usulan]**.
- Audit log untuk perubahan status, pengajuan, dan konfigurasi **[Usulan]**.
- HTTPS pada seluruh lingkungan **[Usulan]**.

### 8.3 Perlindungan Data Pribadi

Portal memproses NPM, NIP atau NIDN, dan email, yang termasuk data pribadi. Ketentuan berikut diusulkan dengan merujuk pada UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi **[Usulan]**:
- Data hanya dipakai untuk pengelolaan layanan lab.
- Retensi tiket dan pengajuan ditetapkan bersama pengelola dan unit hukum kampus **[Terbuka]**.
- Log server tidak memuat NPM, email, atau isi deskripsi secara lengkap.

Unit hukum kampus perlu meninjau bagian ini sebelum go-live. Dokumen ini bukan nasihat hukum.

### 8.4 Ketersediaan dan Mode Degradasi

Jika server atau portal tidak dapat diakses saat ujian, pelaporan lisan kepada asisten tetap sah. Asisten mencatat gangguan di lembar cadangan, lalu memasukkannya ke sistem setelah layanan pulih **[Usulan]**. Halaman statis berisi nomor kontak dan panduan pelaporan lisan juga disediakan **[Usulan]**.

---

## 9. Kebutuhan Non-Fungsional

| Aspek | Kondisi saat ini | Target |
|---|---|---|
| Ukuran bundle JavaScript | 832,85 kB (gzip 234,71 kB) | Di bawah 500 kB, dicapai dengan `React.lazy` per rute **[Usulan]** |
| Lint | 0 error, 3 warning | 0 error, 0 warning |
| Build | Lulus, dengan peringatan chunk besar | Lulus tanpa peringatan |
| Transisi antar rute | Belum diukur | Di bawah 100 ms pada perangkat standar **[Usulan]** |
| Aksesibilitas | Modal dan drawer belum bisa ditutup dengan `Escape` | Dukungan keyboard penuh, fokus terkelola, dan ditutup dengan klik backdrop |
| Responsivitas | Responsif dari mobile hingga desktop | Dipertahankan |

Pengujian beban untuk produksi memakai k6 atau Locust dengan target P95 di bawah 200 ms pada 100 pengguna konkuren **[Usulan]**.

---

## 10. Arsitektur dan Keputusan

### 10.1 Stack Saat Ini

| Lapisan | Teknologi |
|---|---|
| Frontend | React 19.3.1, TypeScript 7.1.2, Vite 8.4.5 |
| Styling | Tailwind CSS 4.3.5 |
| Routing | React Router 7.18.8 dengan `HashRouter` |
| Visualisasi | Recharts 3.11.3, Lucide React 1.96.0 |
| Backend | Tidak ada |
| Penyimpanan | `localStorage` (3 kunci) |
| Deployment | Statis (GitHub Pages, disematkan ke Google Sites) |

Catatan: `README.md` menyebut `.github/workflows/deploy.yml`, tetapi berkas ini belum ada di repositori **[Terbuka]**.

### 10.2 Keputusan: Arsitektur Backend

**Konteks:** portal saat ini tidak memiliki backend, sehingga tiket tidak tersimpan lintas perangkat dan peran tidak dapat dibatasi dengan benar.

| Opsi | Deskripsi | Estimasi | Risiko utama |
|---|---|---|---|
| A (direkomendasikan pengembang utama) | BaaS ringan (Supabase atau Firebase) dengan Postgres, autentikasi, dan RLS | 2 sampai 4 hari kerja | Ketergantungan layanan eksternal |
| B | Server kampus (FastAPI atau Express) dengan PostgreSQL atau SQLite | 5 sampai 8 hari kerja | Beban pemeliharaan server dan belum ada UPS |
| C | Tetap statis di GitHub Pages, tiket diarahkan ke Google Form atau Sheets | 0,5 hari | Pengalaman pengguna terpecah dan tidak ada RBAC |

**Keputusan yang ditetapkan:** **Opsi C** dipilih (30 Desember 2026). Portal tetap statis di GitHub Pages dan menyediakan integrasi opsional ke Google Form / Sheets melalui variabel lingkungan `VITE_GOOGLE_FORM_REQUEST_URL`, `VITE_GOOGLE_FORM_TICKET_URL`, dan `VITE_GOOGLE_SHEET_TRACK_URL` (lihat `.env.example`). Mode `localStorage` dipertahankan untuk demo lokal.

**Dampak jika ditunda:** portal hanya layak sebagai katalog dan demo, bukan sistem tiket operasional.

---

## 11. Ruang Lingkup

### 11.1 Dalam Cakupan

- Katalog dan detail enam layanan (`LAB-01` sampai `LAB-06`).
- Pengajuan layanan dan pelaporan gangguan sebagai simulasi.
- Informasi SLA, infrastruktur, keamanan, FAQ, dan tentang lab.

### 11.2 Di Luar Cakupan (Dilarang Pada Rilis Ini)

1. Servis atau perbaikan laptop dan perangkat pribadi mahasiswa (di luar `LAB-05`).
2. Pengelolaan akun pribadi di luar VMLepkom dan akun lokal lab.
3. Pengesahan resmi target SLA, RTO, atau RPO tanpa persetujuan Penanggung Jawab Lab.
4. Instalasi perangkat lunak berbayar pribadi di luar daftar praktikum resmi.
5. Integrasi langsung ke VMLepkom, Active Directory kampus, atau sistem akademik pusat.
6. Aplikasi mobile native dan notifikasi push, WhatsApp, atau email real-time.

---

## 12. Rencana Pengerjaan

| ID | Pekerjaan | PIC | Dependensi | Kriteria selesai |
|---|---|---|---|---|
| TSK-01 | Rekonsiliasi 46 vs 37 PC di `labData.ts` | Pengembang utama | Konfirmasi PJ Lab | Jumlah PC sama di semua sumber |
| TSK-02 | Tambah `deploy.yml` atau sesuaikan README | Pengembang utama | - | Berkas valid dan README akurat |
| TSK-03 | Perbaiki 3 warning lint, hapus `App.css` dan aset starter | Pengembang utama | - | Lint 0 error dan 0 warning, build lulus |
| TSK-04 | Perbaiki generator ID, tambah Reset Demo di pelacakan, ambil persentase donat dari data, tangani ID layanan tidak valid | Pengembang utama | TSK-03 | ID unik walau lebih dari 9 data, halaman not found tampil |
| TSK-05 | Terapkan `React.lazy` dan `Suspense` pada rute | Pengembang utama | TSK-03 | Tidak ada peringatan chunk di atas 500 kB |
| TSK-06 | Tambah empty state, dukungan `Escape`, dan klik backdrop pada modal serta drawer | Pengembang utama | TSK-04 | Modal dan drawer bisa ditutup, empty state tampil |
| TSK-07 | Ubah struktur `labData.ts`, `ServiceCatalog.tsx`, dan `ServiceDetail.tsx` menjadi berorientasi layanan (pengguna yang berhak, cakupan termasuk/tidak termasuk, cara mengajukan, tombol **Ajukan Layanan Ini**) dengan **blok SLA langsung di bawah tiap layanan**; pisahkan data laporan survei (`Kondisi Saat Ini`, `CSI-*`, `Baseline`) ke bagian internal pengelola | Pengembang utama | TSK-04 | Keenam layanan `LAB-01` s.d. `LAB-06` menampilkan SLA langsung di bawahnya dan tombol ajukan layanan aktif |
| TSK-08 | Backend, database, dan autentikasi server (sesuai bagian 10.2) | Pengembang utama | Keputusan bagian 10.2 | Tiket tersimpan lintas perangkat, status hanya bisa diubah sesi terverifikasi |

---

## 13. Pertanyaan Terbuka

1. Apakah 9 unit PC yang tidak tercatat di `KEY_IT_ASSETS` adalah unit cadangan di luar 37 unit, atau kesalahan pencatatan di `SURVEY_METADATA`?
2. Apakah matriks P1 sampai P4 dan target RTO 1 jam serta RPO 1 hari akan disahkan Penanggung Jawab Lab?
3. Bagaimana target P1 jika PC cadangan belum tersedia?
4. Kapan nomor meja untuk 9 unit PC yang mati akan dipetakan agar peta di `/infrastructure` akurat?
5. Apakah portal tetap di-host di GitHub Pages dan disematkan di Google Sites?
6. Opsi arsitektur mana yang dipilih untuk fase 2 (bagian 10.2)?

---

## 14. Riwayat Perubahan

| Tanggal | Versi | Perubahan |
|---|---|---|
| 30 Desember 2026 | 1.0 | Draf awal berdasarkan kode dan survei |
| 30 Desember 2026 | 1.1 | Disusun ulang sebagai PRD: penilaian rubrik dan laporan audit dihapus, katalog dan SLA digabung dengan urutan yang jelas, pengajuan dan gangguan dipisahkan, dan pertanyaan terbuka dikumpulkan di satu bagian |
| 30 Desember 2026 | 1.2 | Bagian 4 diubah dari format laporan survei ke format katalog layanan yang dapat diajukan, seluruh placeholder `[isi dari labData.ts]` diisi dari kode sumber, blok SLA ditempatkan langsung di bawah masing-masing layanan (`LAB-01` s.d. `LAB-06`), status tiket `Helpdesk.tsx` dicocokkan (`Menunggu`, `Diproses`, `Selesai`), dan `TSK-07` ditambahkan untuk pembaruan antarmuka layanan |

---
