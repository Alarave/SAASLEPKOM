# Papan Tiket Perbaikan: F4112 Service Portal

- **Sumber PRD:** `docs/PRD/prd-f4112-service-portal.md` (Versi 1.2, draf)
- **Repositori:** `e:\Documents\portallepKom` (commit `4a28928`)
- **PIC Tunggal:** Pengembang Utama F4112
- **Tanggal Pembuatan:** 30 Desember 2026

Legenda Status:
- `DRAFT`: Sedang menyusun spesifikasi
- `READY`: Siap dieksekusi
- `IN PROGRESS`: Sedang dikerjakan
- `BLOCKED`: Menunggu dependensi atau keputusan eksternal
- `DONE`: Telah diuji dan diverifikasi

---

## Ringkasan Papan Tiket (Track Index)

| ID Tiket | Referensi PRD | Judul Tiket | Prioritas | Status | Dependensi | Berkas Utama |
| --- | --- | --- | :---: | :---: | --- | --- |
| `TRK-01` | `TSK-01` (Bag. 7.2, 13) | Rekonsiliasi konflik data 46 PC vs 37 PC | P0 | `DONE` | - | `src/data/labData.ts`, `src/pages/Infrastructure.tsx` |
| `TRK-02` | `TSK-02` (Bag. 10.1) | Tambah `.github/workflows/deploy.yml` atau selaraskan README | P0 | `DONE` | - | `.github/workflows/deploy.yml`, `README.md` |
| `TRK-03` | `TSK-03` (Bag. 9) | Bereskan 3 warning `oxlint` dan hapus berkas template tak terpakai | P1 | `DONE` | - | `src/context/AuthContext.tsx`, `src/pages/ServiceCatalog.tsx`, `src/pages/TrackSubmissionPage.tsx`, `src/App.css`, `src/assets/*` |
| `TRK-04` | `TSK-04` (Bag. 4.4, 6.3, 6.4) | Perbaiki generator ID unik, *Reset Demo* pelacakan, persentase donat dinamis, dan halaman ID invalid | P1 | `DONE` | `TRK-03` | `src/pages/Helpdesk.tsx`, `src/pages/RequestServicePage.tsx`, `src/pages/TrackSubmissionPage.tsx`, `src/pages/Dashboard.tsx`, `src/pages/ServiceDetail.tsx` |
| `TRK-05` | `TSK-07` (Bag. 4.1, 4.2, 4.3) | Ubah katalog & detail layanan menjadi berorientasi layanan dengan blok SLA langsung di bawah tiap layanan | P0 | `DONE` | `TRK-04` | `src/data/labData.ts`, `src/pages/ServiceCatalog.tsx`, `src/pages/ServiceDetail.tsx` |
| `TRK-06` | `TSK-05` (Bag. 9) | Terapkan *code splitting* (`React.lazy` + `Suspense`) agar bundle JS < 500 kB | P1 | `DONE` | `TRK-03` | `src/App.tsx` |
| `TRK-07` | `TSK-06` (Bag. 6.4, 9) | Tambah *empty state*, dukungan `Escape`, dan klik *backdrop* pada modal serta drawer | P2 | `DONE` | `TRK-04` | `src/components/Layout.tsx`, `src/pages/Infrastructure.tsx`, `src/pages/Helpdesk.tsx`, `src/pages/FaqPage.tsx` |
| `TRK-08` | `TSK-08` (Bag. 8.2, 10.2) | Opsi C: tetap statis GitHub Pages + integrasi tautan Google Form / Sheets via `.env` | P2 | `DONE` | - | `src/data/externalLinks.ts`, `.env.example`, `.gitignore`, `src/pages/Helpdesk.tsx`, `src/pages/RequestServicePage.tsx`, `src/pages/TrackSubmissionPage.tsx` |

---

## Urutan Eksekusi (DAG Dependensi)

```text
Jalur A (Langsung bisa dikerjakan sekarang):
  TRK-02 (Workflow/README)  ---------------------------------------------> DONE
  TRK-03 (Lint & Cleanup) --> TRK-04 (Bug ID & UX) --> TRK-05 (Layanan+SLA) --> DONE
                           \                        \-> TRK-07 (A11y/Empty) --> DONE
                            \-> TRK-06 (Code Splitting) --------------------> DONE

Jalur B (Menunggu konfirmasi/keputusan):
  TRK-01 (Data 46 vs 37 PC)  <-- Menunggu konfirmasi PJ Lab
  TRK-08 (Backend & Auth)    <-- Menunggu pilihan Opsi A / B / C (PRD Bag. 10.2)
```

---

## Detail Tiket

### TRK-01: Rekonsiliasi konflik data 46 PC vs 37 PC
- **Prioritas:** P0 | **Status:** `BLOCKED` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-01`, Bagian 2.1, Bagian 7.2, Bagian 13 (No. 1)
- **Masalah:** `SURVEY_METADATA`, `SERVICES['LAB-01']`, `INFRASTRUCTURE_INVENTORY`, dan `Dashboard.tsx` mencatat **46 PC** (37 menyala, 9 mati). Sebaliknya `IT_ASSET_SUMMARY` dan `KEY_IT_ASSETS` hanya merinci **37 unit** (`AST-IT-PC-001` s.d. `004`: 28 aktif + 9 tidak aktif).
- **In-Scope:** Menyelaraskan jumlah unit dan keterangan nilai aset (`Rp 729.900.000`) pada `src/data/labData.ts`.
- **Non-Goals:** Mengubah angka tanpa konfirmasi fisik dari Penanggung Jawab Lab.
- **Blocker:** Menunggu konfirmasi apakah 9 PC selisih merupakan unit cadangan/rusak di luar daftar 37 unit atau kesalahan pencatatan.
- **Acceptance Criteria:**
  1. Total unit PC sama persis di `SURVEY_METADATA`, `SERVICES['LAB-01']`, `INFRASTRUCTURE_INVENTORY`, `IT_ASSET_SUMMARY`, dan `KEY_IT_ASSETS`.
  2. Nilai aset `Rp 729.900.000` terkonfirmasi sesuai jumlah unit aktual.

---

### TRK-02: Tambah `.github/workflows/deploy.yml` atau selaraskan `README.md`
- **Prioritas:** P0 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-02`, Bagian 10.1
- **Masalah:** `README.md` menyatakan repositori dilengkapi `.github/workflows/deploy.yml` untuk GitHub Pages, tetapi folder `.github/workflows` tidak ditemukan.
- **In-Scope:** Tambahkan workflow GitHub Pages (`npm ci`, `npm run build`, deploy `dist/`) atau perbarui teks `README.md` bila deploy dilakukan manual.
- **Non-Goals:** Mengubah konfigurasi `base: './'` di `vite.config.ts` yang sudah valid.
- **Acceptance Criteria:**
  1. `.github/workflows/deploy.yml` tersedia dengan sintaks YAML valid, atau `README.md` diperbarui sesuai kenyataan repositori.

---

### TRK-03: Bereskan 3 warning `oxlint` dan hapus berkas template tak terpakai
- **Prioritas:** P1 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-03`, Bagian 9
- **Masalah:** `npm run lint` memunculkan 3 warning:
  - `src/context/AuthContext.tsx:56` (`react(only-export-components)` pada ekspor `useAuth`)
  - `src/pages/ServiceCatalog.tsx:36` (`react(set-state-in-effect)`)
  - `src/pages/TrackSubmissionPage.tsx:35` (`react(set-state-in-effect)`)
  Selain itu, `src/App.css` tidak diimpor di mana pun dan aset starter (`src/assets/hero.png`, `react.svg`, `vite.svg`) tidak terpakai.
- **In-Scope:**
  - Pisahkan hook `useAuth` / konteks bila diperlukan untuk meredam `only-export-components`.
  - Hilangkan `setState` sinkron di dalam `useEffect` pada `ServiceCatalog.tsx` dan `TrackSubmissionPage.tsx` (turunkan nilai dari `searchParams` atau inisialisasi langsung).
  - Hapus `src/App.css` dan aset starter yang terbukti tidak direferensikan.
- **Non-Goals:** Mengubah perilaku login, pencarian, atau tampilan halaman.
- **Acceptance Criteria:**
  1. `npm run lint` selesai dengan **0 error, 0 warning**.
  2. `npm run build` lulus tanpa error TypeScript maupun Vite.

---

### TRK-04: Perbaiki generator ID unik, *Reset Demo*, donat dinamis, dan halaman ID layanan invalid
- **Prioritas:** P1 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-04`, Bagian 4.4, Bagian 6.3, Bagian 6.4
- **Dependensi:** `TRK-03`
- **Masalah:**
  - `Helpdesk.tsx` dan `RequestServicePage.tsx` membuat ID memakai `length + 1` sehingga jadi 4 digit (`0010`) dan rawan tabrakan setelah perubahan data.
  - `TrackSubmissionPage.tsx` belum memiliki tombol *Reset Demo* seperti `Helpdesk.tsx`.
  - `Dashboard.tsx` menulis teks statis `80,4%` di tengah grafik donat.
  - `ServiceDetail.tsx` melakukan *fallback* diam-diam ke `LAB-01` jika `:serviceId` tidak valid (`/services/LAB-99`).
  - Label tombol tertulis `+ Ajukan Layanan` bersamaan dengan ikon `PlusCircle`.
  - `catch {}` pada `localStorage` mengabaikan galat tanpa memberi peringatan.
- **In-Scope:** Perbaiki seluruh poin di atas dengan helper kecil untuk pembuatan ID unik berbasis nilai maksimum.
- **Non-Goals:** Menambahkan backend atau sinkronisasi database server.
- **Acceptance Criteria:**
  1. ID tiket (`TKT-2026-XXX`) dan pengajuan (`REQ-2026-XXX`) tidak bertabrakan meski >9 item atau setelah modifikasi array.
  2. Tombol *Reset Demo* tersedia di `TrackSubmissionPage.tsx` dengan konfirmasi.
  3. Persentase tengah grafik donat diturunkan langsung dari `SURVEY_METADATA.availabilityRate`.
  4. Rute `/services/LAB-99` menampilkan tampilan "Layanan tidak ditemukan" dengan tombol kembali ke `/services`.
  5. Teks tombol `+ Ajukan Layanan` tidak menduplikasi simbol `+` di samping ikon.

---

### TRK-05: Rombak tampilan layanan menjadi berorientasi layanan + blok SLA langsung di bawah tiap layanan
- **Prioritas:** P0 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-07`, Bagian 4.1, Bagian 4.2, Bagian 4.3, Bagian 5
- **Dependensi:** `TRK-04`
- **Masalah:** Kartu dan halaman detail layanan (`LAB-01` s.d. `LAB-06`) saat ini terasa seperti laporan survei/audit (menonjolkan `Kondisi Saat Ini`, `Rekomendasi CSI-*`, dan `Baseline`), sementara SLA terpisah di halaman `/sla`.
- **In-Scope:**
  - Lengkapi struktur data `ServiceItem` di `src/data/labData.ts` dengan field layanan: `eligibleUsers`, `inScope`, `outOfScope`, `requestAction`, dan `slaItems` (prioritas, kondisi, target respons, target penyelesaian).
  - Perbarui `ServiceCatalog.tsx`: setiap kartu menampilkan deskripsi layanan, tombol aksi (**Ajukan Layanan Ini** / **Laporkan Gangguan**), dan **ringkasan SLA langsung di bawah layanan tersebut**.
  - Perbarui `ServiceDetail.tsx`: utamakan informasi layanan pengguna + **tabel SLA langsung di bawah deskripsi layanan**; letakkan data bernuansa audit (`Kondisi Saat Ini`, `Rekomendasi CSI-*`, `Baseline KPI`, `Configuration Items`) di bagian sekunder *Informasi Teknis Pengelola* (dapat dilipat/di bawah).
- **Non-Goals:** Menghapus halaman `/sla` (tetap dipertahankan sebagai matriks perbandingan global lintas layanan).
- **Acceptance Criteria:**
  1. Seluruh 6 layanan (`LAB-01` s.d. `LAB-06`) menampilkan deskripsi layanan, pengguna yang berhak, cakupan, tombol aksi, dan **blok SLA langsung di bawahnya**.
  2. Data audit/survei terpisah dari bagian utama layanan agar tidak terasa seperti laporan.
  3. `npm run lint` dan `npm run build` lulus.

---

### TRK-06: Terapkan *code splitting* (`React.lazy` + `Suspense`) pada rute
- **Prioritas:** P1 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-05`, Bagian 9
- **Dependensi:** `TRK-03`
- **Masalah:** Bundle tunggal `dist/assets/index-C1Fek1XA.js` berukuran **832,85 kB** (gzip 234,71 kB), memicu peringatan Vite karena melebihi 500 kB.
- **In-Scope:** Ubah impor halaman di `src/App.tsx` memakai `React.lazy` dengan `Suspense` *fallback* sederhana.
- **Non-Goals:** Mengganti library grafik (`recharts`) atau mengubah bundler Vite.
- **Acceptance Criteria:**
  1. `npm run build` lulus tanpa peringatan chunk > 500 kB untuk entry bundle utama.
  2. Navigasi antar seluruh 12 rute tetap berjalan normal.

---

### TRK-07: Tambah *empty state*, dukungan `Escape`, dan klik *backdrop* pada modal serta drawer
- **Prioritas:** P2 | **Status:** `READY` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-06`, Bagian 6.4, Bagian 9
- **Dependensi:** `TRK-04`
- **Masalah:** `Infrastructure.tsx` dan `FaqPage.tsx` tidak menampilkan pesan *empty state* eksplisit saat filter kosong; modal (`Infrastructure.tsx`, `Helpdesk.tsx`) dan *mobile drawer* (`Layout.tsx`) belum dapat ditutup dengan tombol `Escape` atau klik *backdrop*.
- **In-Scope:** Tambahkan *empty state* + tombol reset filter, serta handler `Escape` dan klik area luar (*backdrop*) untuk modal/drawer.
- **Non-Goals:** Audit WCAG AAA penuh di luar komponen terdampak.
- **Acceptance Criteria:**
  1. Hasil pencarian kosong pada `/infrastructure` dan `/faq` menampilkan pesan kosong dan tombol reset filter.
  2. Menekan `Escape` atau mengklik *backdrop* menutup modal detail aset, modal detail tiket, modal konfirmasi reset, dan *mobile drawer*.

---

### TRK-08: Migrasi backend API, database, dan autentikasi RBAC sisi server
- **Prioritas:** P2 | **Status:** `BLOCKED` | **PIC:** Pengembang Utama F4112
- **Referensi PRD:** `TSK-08`, Bagian 8.2, Bagian 8.3, Bagian 10.2
- **Blocker:** Menunggu keputusan arsitektur (PRD Bagian 10.2):
  - **Opsi A:** BaaS ringan (Supabase / Firebase) dengan Auth + RLS (2-4 hari).
  - **Opsi B:** Server kampus (FastAPI / Express + PostgreSQL / SQLite) (5-8 hari).
  - **Opsi C:** Tetap statis + arahkan tiket ke Google Form / Sheets (0,5 hari).
- **Non-Goals:** Membangun backend sebelum opsi arsitektur dipilih dan disetujui.
- **Acceptance Criteria:**
  1. Data tiket dan pengajuan tersimpan lintas perangkat.
  2. Hak ubah status hanya diberikan kepada sesi `staf`/`asisten` yang diverifikasi server.
  3. Validasi input dan audit log aktif di sisi server.
