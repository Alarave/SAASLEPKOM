### LAPORAN REKAYASA BALIK: Portal Layanan Lab F41111 (`gowan984/portal-lab`)

- **Target Analisis**: `https://gowan984.github.io/portal-lab/#beranda` (SHA-256 `index.html`: `8980D864B3D444B400B88B9C36295EEDD756AD566E885A4C12F50F282ABF817E`, 15.289 byte)
- **Lingkungan & Mesin**: Inspeksi Statis GitHub REST API (`git/trees/HEAD?recursive=1`) + unduh artefak sumber (`index.html`, `app.js`, `itsm.js`, `room3d.js`). Browser MCP mengalami timeout `context deadline exceeded`, sehingga dipakai jalur Mode A statis sesuai panduan skill.
- **Status Pembuktian**: `VERIFIED`

#### Temuan Inti

- **Observasi Nyata**:
  1. Repositori `gowan984/portal-lab` berisi 6 berkas statis tanpa bundler: `index.html` (15,2 kB), `app.js` (44,7 kB), `itsm.js` (32,4 kB), `room3d.js` (15,5 kB), `lab.jpg` (79,4 kB), `three.min.js` (603,4 kB).
  2. Arsitektur vanilla JS berbasis `HashRouter` manual + `localStorage` (`ripa-lab-v1`), 2 peran (`mhs`, `staff`), dan mode terang/gelap CSS `light-dark()`.
  3. Fitur utama yang **dimiliki `portal-lab`** namun **belum ada di `f4112-service-portal`**:
     - **Pita Pengumuman Gangguan Massal (`#pita`)** di atas seluruh halaman, dengan tombol **"Saya juga terdampak"** bagi pengguna dan aksi **"Nyatakan pulih"** bagi staff (`itsm.js`).
     - **Jadwal Sesi Praktikum *Live* (Sesi 0-4)** yang otomatis menyorot sesi aktif berdasarkan jam sistem (`Senin-Kamis & Sabtu`, `Jumat`, `Minggu tutup`).
     - **Saran FAQ Otomatis** langsung di dalam formulir tiket saat pengguna mengetik ringkasan masalah (`saranFaq`), plus tombol **"Ini membantu"** dan tautan ke layanan terkait di halaman FAQ.
     - **Peringatan otomatis** ketika pencarian layanan memuat kata `laptop` atau `servis`.
     - **Jadwal Perawatan Preventif (`rawat`)** dengan hitung mundur / label **"Terlambat X hari"** dan tombol **"Catat selesai"**.
     - **Manajemen Masalah Berulang (`MSL-*`)** dengan form akar masalah, solusi sementara, dan solusi tetap.
     - **Rating kepuasan 1-5 bintang** dan tombol **"Belum beres, buka lagi"** saat tiket berstatus `Selesai`.
     - **Model ruang lab 3D WebGL** (`room3d.js` + `three.min.js` 603 kB) untuk memilih PC secara visual.
  4. Fitur yang **sudah lebih kuat di `f4112-service-portal`**:
     - 4 peran terpisah (`mahasiswa`, `dosen`, `staf`, `asisten`) + pemisahan `Ajukan Layanan` (`REQ-2026-*`) dan `Helpdesk` (`TKT-2026-*`).
     - TypeScript + React + Vite + *code splitting* (`index` 308 kB) + workflow CI/CD GitHub Pages + konfigurasi integrasi Google Form / Sheets (Opsi C).
     - Inventaris aset IT bernilai moneter (`AST-IT-*`, estimasi Rp 729.900.000) dan halaman audit 7 area keamanan.
- **Inferensi Terukur**:
  - `portal-lab` adalah prototipe tugas MLTI untuk lab F41111 yang menonjolkan alur kerja ITSM harian (*incident/request/problem/change/maintenance/knowledge base*) dan kesederhanaan UI.
  - Penambahan `three.min.js` (603 kB) berisiko menaikkan beban muat mobile jika tidak dibutuhkan mendesak; fitur alur ITSM harian memberikan dampak operasional jauh lebih tinggi dengan ukuran kode minimal.
- **Hal Belum Diketahui**:
  - Apakah tim F4112 membutuhkan denah 3D WebGL (`room3d.js`) karena tata letak meja fisik 9 PC mati di ruang F4112 sendiri belum dipetakan secara spasial.

#### Rekomendasi Rekonstruksi yang Diadopsi ke `f4112-service-portal`

| Fitur dari `portal-lab` | Status Adopsi | Implementasi di F4112 |
| --- | :---: | --- |
| Jadwal Sesi *Live* (Sesi 0-4) | **Diadopsi** | `src/utils/labSchedule.ts` + `Dashboard.tsx` |
| Pita Pengumuman + "Saya juga terdampak" | **Diadopsi** | `src/data/itsmData.ts` + `Layout.tsx` + `OperationsPage.tsx` |
| Jadwal Perawatan Preventif | **Diadopsi** | Tab Perawatan di `OperationsPage.tsx` |
| Masalah Berulang (`MSL-*`) | **Diadopsi** | Tab Masalah di `OperationsPage.tsx` (auto-deteksi duplikat) |
| Saran FAQ Otomatis + "Ini membantu" | **Diadopsi** | `Helpdesk.tsx` + `FaqPage.tsx` |
| Peringatan kata kunci `laptop`/`servis` | **Diadopsi** | `ServiceCatalog.tsx` |
| Rating 1-5 bintang & Buka Lagi tiket | **Diadopsi** | `Helpdesk.tsx` |
| Model 3D WebGL (`three.min.js` 603 kB) | **Ditunda** | Menunggu pemetaan nomor meja fisik F4112 |
