export type HealthStatus = 'Normal' | 'Peringatan' | 'Kritis' | 'Baik';

export interface ServiceSlaItem {
  priority: string;
  badgeClass: string;
  condition: string;
  responseTime: string;
  resolutionTime: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'Infrastruktur' | 'Jaringan' | 'Aplikasi' | 'Keamanan' | 'Pengguna Akhir';
  shortDescription: string;
  fullDescription: string;
  overview: string;
  owner: string;
  users: string;
  eligibleUsers: string;
  inScope: string[];
  outOfScope: string[];
  requestChannel: string;
  slaItems: ServiceSlaItem[];
  configurationItems: string[];
  dependencies: string[];
  operatingHours: string;
  supportInfo: string;
  currentCondition: string;
  status: 'Normal' | 'Peringatan' | 'Kritis';
  statusLabel: string;
  kpi: {
    metric: string;
    baseline: string;
    target: string;
  }[];
  recommendations: string[];
  iconName: 'Monitor' | 'Network' | 'AppWindow' | 'ShieldAlert' | 'Headphones' | 'Building2';
}

export const SURVEY_METADATA = {
  labName: 'Laboratorium Komputer F4112',
  institution: 'Universitas Gunadarma',
  surveyDate: '16 Oktober 2026',
  documentVersion: 'Versi 0.1 – Draf',
  operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB (Sesi 0–4)',
  totalComputers: 46,
  availableComputers: 37,
  unavailableComputers: 9,
  availabilityRate: 80.4,
  capacityChairs: 41,
  maxPractitionersPerSession: 40,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'LAB-01',
    name: 'Penyediaan Komputer Praktikum dan Ujian',
    category: 'Infrastruktur',
    shortDescription: 'Ajukan penyiapan PC yang tersedia untuk praktikum, ujian, atau sertifikasi LSP.',
    fullDescription:
      'Menyediakan unit komputer desktop siap pakai untuk mendukung kegiatan praktikum mata kuliah berbasis komputer, ujian tengah/akhir, serta sertifikasi kompetensi LSP di Laboratorium Komputer F4112.',
    overview:
      'Layanan inti penyediaan perangkat keras komputasi (PC, monitor, keyboard, mouse, dan meja kerja) yang siap digunakan oleh mahasiswa, dosen, dan peserta ujian.',
    owner: 'Universitas Gunadarma / Penanggung Jawab Lab F4112',
    users: 'Mahasiswa, Dosen, Asisten Laboratorium, Laboran VMLepkom, Peserta LSP',
    eligibleUsers: 'Mahasiswa, dosen, asisten laboratorium, laboran VMLepkom, dan peserta sertifikasi LSP.',
    inScope: [
      'Penyediaan unit PC, monitor, keyboard, mouse, dan meja kerja lab',
      'Penyiapan ruang PC untuk praktikum, ujian, dan sertifikasi LSP',
    ],
    outOfScope: [
      'Perangkat komputer atau laptop pribadi mahasiswa',
      'Penggunaan PC di luar jadwal sesi tanpa izin pengelola',
    ],
    requestChannel: 'Ajukan persiapan sesi/ujian melalui menu Ajukan Layanan (LAB-01) atau laporkan PC bermasalah di Helpdesk.',
    slaItems: [
      {
        priority: 'P1 – Kritis',
        badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
        condition: 'Banyak PC mati atau gangguan saat ujian',
        responseTime: '5 Menit',
        resolutionTime: '1 Jam atau pindah ke PC cadangan',
      },
      {
        priority: 'P2 – Tinggi',
        badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
        condition: 'Satu unit PC mati saat praktikum reguler',
        responseTime: '10 Menit',
        resolutionTime: '1 Sesi praktikum',
      },
    ],
    configurationItems: [
      '46 Unit PC (7x Intel Core i7-12700F, 1x i7-11700F, 29x i7-10700F; 36x RAM 16GB, 2x RAM 8GB)',
      '40 Unit Monitor',
      '39 Unit Keyboard',
      '40 Unit Mouse',
      '41 Kursi Praktikan',
    ],
    dependencies: [
      'Pasokan listrik gedung kampus',
      'Jaringan LAN & server terpusat',
      'Lisensi OS & aplikasi praktikum',
      'Ketersediaan akun pengguna',
    ],
    operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB (Sesi 0–4)',
    supportInfo: 'L1 Asisten Lab (3 orang) → L2 Staf Lab → L3 Teknisi → L4 Penanggung Jawab Lab',
    currentCondition:
      'Dari total 46 PC terpasang, 37 unit menyala dan siap pakai (80,4%), sedangkan 9 unit mati karena kendala Power/Motherboard. Belum tersedia unit PC cadangan.',
    status: 'Peringatan',
    statusLabel: 'Peringatan (37/46 PC)',
    kpi: [
      { metric: 'Persentase PC Siap Pakai', baseline: '80,4% (37/46 PC)', target: '100% sebelum ujian (Menunggu Konfirmasi)' },
      { metric: 'Ketersediaan PC Cadangan', baseline: '0 Unit', target: 'Minimal 3 Unit siap pasang' },
    ],
    recommendations: [
      'CSI-01: Perbaiki 9 unit PC yang mati (kendala Power/Motherboard).',
      'Sediakan minimal 3 unit PC cadangan siap pasang sebelum sesi ujian berlangsung.',
    ],
    iconName: 'Monitor',
  },
  {
    id: 'LAB-02',
    name: 'Akses Jaringan dan Internet',
    category: 'Jaringan',
    shortDescription: 'Ajukan akses jaringan lab atau laporkan gangguan LAN, internet, dan VMLepkom.',
    fullDescription:
      'Menyediakan konektivitas jaringan lokal (LAN) berkecepatan tinggi, akses internet, dan koneksi ke server kampus serta Virtual Machine (VMLepkom) untuk seluruh komputer praktikum.',
    overview:
      'Infrastruktur jaringan kabel terstruktur menggunakan 2 unit Switch Hub 24-Port Gigabit Ethernet dan 40 kabel LAN aktif.',
    owner: 'Universitas Gunadarma / Penanggung Jawab Lab F4112',
    users: 'Mahasiswa, Dosen, Asisten Laboratorium',
    eligibleUsers: 'Mahasiswa, dosen, dan asisten laboratorium.',
    inScope: [
      'Konektivitas LAN kabel terstruktur (40 titik aktif) dan switch gigabit lab',
      'Akses internet dan koneksi server kampus / VMLepkom',
    ],
    outOfScope: [
      'Gangguan jaringan pribadi atau paket data seluler pengguna',
      'Perangkat Wi-Fi di luar ruang Laboratorium F4112',
    ],
    requestChannel: 'Ajukan kebutuhan akses jaringan sesi di Ajukan Layanan (LAB-02) atau laporkan gangguan koneksi di Helpdesk.',
    slaItems: [
      {
        priority: 'P1 – Kritis',
        badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
        condition: 'Jaringan LAN lab terputus total saat ujian',
        responseTime: '5 Menit',
        resolutionTime: '1 Jam',
      },
      {
        priority: 'P3 – Sedang',
        badgeClass: 'bg-[#DBEAFE] text-[#2563EB] border-[#BFDBFE]',
        condition: 'Koneksi jaringan atau akses VM lambat namun masih dapat dipakai',
        responseTime: '30 Menit',
        resolutionTime: '3 Hari kerja',
      },
    ],
    configurationItems: [
      '40 Kabel LAN Aktif (Cat6 & RJ45)',
      '2 Unit Switch Hub 24-Port Gigabit Ethernet',
      '1 Unit Server Lokal (4 node virtualisasi) terhubung jaringan kampus',
    ],
    dependencies: ['Jaringan backbone Universitas Gunadarma', 'Pasokan listrik gedung'],
    operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB',
    supportInfo: 'Teknisi Jaringan Laboratorium & Tim Infrastruktur Kampus',
    currentCondition:
      'Seluruh 37 PC yang menyala terhubung lancar ke jaringan (0 PC terputus/lambat). Namun Windows Firewall dinonaktifkan demi koneksi Virtual Machine.',
    status: 'Normal',
    statusLabel: 'Normal (40 LAN)',
    kpi: [
      { metric: 'Jumlah PC Terputus / Lambat', baseline: '0 PC', target: '0 PC saat praktikum/ujian' },
      { metric: 'Bandwidth Rata-rata per PC', baseline: '~1,25 Mbps', target: 'Stabil tanpa packet loss (Menunggu Konfirmasi)' },
    ],
    recommendations: [
      'CSI-03: Aktifkan kembali Windows Firewall dengan aturan pengecualian port khusus untuk Virtual Machine (VM).',
    ],
    iconName: 'Network',
  },
  {
    id: 'LAB-03',
    name: 'Manajemen Perangkat Lunak dan Akun Pengguna',
    category: 'Aplikasi',
    shortDescription: 'Ajukan pemasangan aplikasi praktikum atau bantuan akses akun lokal dan VMLepkom.',
    fullDescription:
      'Mengelola instalasi sistem operasi, paket perangkat lunak praktikum pemrograman/basis data/jaringan, serta manajemen akun pengguna lokal dan VMLepkom.',
    overview:
      'Menjamin keseragaman lingkungan perangkat lunak praktikum dan ujian pada seluruh komputer aktif.',
    owner: 'Universitas Gunadarma / Penanggung Jawab Lab F4112',
    users: 'Mahasiswa, Dosen, Asisten Laboratorium',
    eligibleUsers: 'Mahasiswa, dosen, dan asisten laboratorium.',
    inScope: [
      'Instalasi dan pemeliharaan software resmi praktikum (VS Code, XAMPP, Visual Studio 2012, Postman, PostgreSQL, SQL Server 2014, Packet Tracer, NetBeans, Delphi 32, WampServer 64, VM)',
      'Pengelolaan akun lokal lab dan akses VMLepkom',
    ],
    outOfScope: [
      'Instalasi aplikasi berbayar pribadi di luar daftar praktikum',
      'Pengelolaan akun pribadi di luar sistem lab dan VMLepkom',
    ],
    requestChannel: 'Ajukan instalasi software praktikum atau reset akun di Ajukan Layanan (LAB-03) atau laporkan error di Helpdesk.',
    slaItems: [
      {
        priority: 'P3 – Sedang',
        badgeClass: 'bg-[#DBEAFE] text-[#2563EB] border-[#BFDBFE]',
        condition: 'Aplikasi praktikum gagal jalan atau akun bermasalah saat sesi',
        responseTime: '30 Menit',
        resolutionTime: '3 Hari kerja',
      },
      {
        priority: 'P4 – Rendah',
        badgeClass: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
        condition: 'Permintaan instalasi software tambahan atau pembaruan non-mendesak',
        responseTime: '1 Hari kerja',
        resolutionTime: '5 Hari kerja',
      },
    ],
    configurationItems: [
      'Windows 10 Pro 64-bit (32 unit) & Windows 11 Pro 64-bit (5 unit)',
      'VS Code, XAMPP, Visual Studio 2012, Postman, PostgreSQL, SQL Server 2014',
      'Cisco Packet Tracer, NetBeans, Delphi 32, Chrome, Firefox, WampServer 64, Virtual Machine (VM)',
    ],
    dependencies: ['Master image sistem operasi', 'Lisensi resmi Microsoft & Embarcadero', 'Sistem VMLepkom'],
    operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB',
    supportInfo: 'Teknisi Laboratorium untuk instalasi & pembaruan master image',
    currentCondition:
      'Seluruh aplikasi praktikum berjalan baik tanpa kendala lisensi. Namun versi OS belum seragam (32 Win 10 Pro, 5 Win 11 Pro) dan beberapa software menggunakan versi lama.',
    status: 'Peringatan',
    statusLabel: 'Peringatan (Versi Lama)',
    kpi: [
      { metric: 'Keseragaman Versi OS & Aplikasi', baseline: '32 Win 10 Pro, 5 Win 11 Pro', target: '40/40 PC seragam' },
      { metric: 'Kepatuhan Lisensi', baseline: '100% Resmi / Open Source', target: '100%' },
    ],
    recommendations: [
      'CSI-06: Rencanakan upgrade ke Windows 11 dan penyeragaman master image setelah diuji coba pada 1 PC.',
    ],
    iconName: 'AppWindow',
  },
  {
    id: 'LAB-04',
    name: 'Keamanan, Backup, dan Kelangsungan Layanan',
    category: 'Keamanan',
    shortDescription: 'Minta peninjauan perlindungan sistem, backup master image, atau pemulihan layanan.',
    fullDescription:
      'Menjaga keamanan sistem, integritas data, dan kesiapan pemulihan layanan laboratorium apabila terjadi insiden perangkat keras, serangan malware, atau gangguan listrik.',
    overview:
      'Mencakup perlindungan antivirus, konfigurasi firewall, pencadangan master image, serta keamanan fisik ruang laboratorium.',
    owner: 'Universitas Gunadarma / Pengelola Lab F4112',
    users: 'Pengelola Laboratorium, Teknisi, Asisten, Praktikan',
    eligibleUsers: 'Pengelola laboratorium, teknisi, asisten, dan praktikan.',
    inScope: [
      'Perlindungan perangkat lab (antivirus, kebijakan akses akun, firewall)',
      'Pencadangan master image dan pemulihan sistem lab saat insiden',
    ],
    outOfScope: [
      'Backup otomatis data pribadi praktikan (pengguna wajib menyimpan hasil kerja mandiri)',
      'Pemulihan perangkat pribadi milik mahasiswa atau dosen',
    ],
    requestChannel: 'Ajukan permintaan pemulihan atau tinjauan akses sistem melalui Ajukan Layanan (LAB-04) atau laporkan insiden keamanan ke staf lab.',
    slaItems: [
      {
        priority: 'P1 – Kritis',
        badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
        condition: 'Insiden keamanan aktif atau sistem lab gagal pulih saat ujian',
        responseTime: '5 Menit',
        resolutionTime: 'RTO 1 jam (ujian)',
      },
      {
        priority: 'P3 – Sedang',
        badgeClass: 'bg-[#DBEAFE] text-[#2563EB] border-[#BFDBFE]',
        condition: 'Permintaan tinjauan akses akun atau konfigurasi perlindungan',
        responseTime: '30 Menit',
        resolutionTime: '3 Hari kerja (RPO 1 hari)',
      },
    ],
    configurationItems: [
      'Windows Defender (definisi mutakhir, tanpa manajemen terpusat)',
      'Penyimpanan eksternal pengelola untuk master image (manual)',
      '1 Kunci fisik ruangan (tanpa CCTV di dalam ruangan lab)',
    ],
    dependencies: ['Kebijakan akses akun (1 akun bersama lokal + VMLepkom)', 'Penyimpanan terpusat'],
    operatingHours: '24/7 Perlindungan Pasif & Pengawasan selama jam operasional',
    supportInfo: 'Teknisi & Penanggung Jawab Lab F4112',
    currentCondition:
      'Windows Firewall dinonaktifkan, belum tersedia backup data praktikan, master image masih dicadangkan manual, tidak ada CCTV dalam lab, dan belum ada UPS.',
    status: 'Kritis',
    statusLabel: 'Kritis (Tanpa Backup)',
    kpi: [
      { metric: 'Jadwal Backup Otomatis', baseline: 'Tidak tersedia', target: 'Terjadwal & teruji per semester' },
      { metric: 'RTO / RPO Pemulihan', baseline: 'Menunggu Konfirmasi', target: 'RTO 1 Jam (Ujian), RPO 1 Hari' },
    ],
    recommendations: [
      'CSI-02 & CSI-04: Sediakan penyimpanan jaringan terpusat, jadwalkan backup image otomatis, dan terapkan Standard User untuk akun bersama.',
    ],
    iconName: 'ShieldAlert',
  },
  {
    id: 'LAB-05',
    name: 'Dukungan Teknis dan Helpdesk',
    category: 'Pengguna Akhir',
    shortDescription: 'Laporkan gangguan PC, jaringan, akun, atau aplikasi yang menghambat sesi praktikum atau ujian.',
    fullDescription:
      'Memberikan bantuan teknis langsung kepada mahasiswa dan dosen yang mengalami kendala perangkat keras, jaringan, atau aplikasi selama sesi praktikum dan ujian.',
    overview:
      'Layanan dukungan teknis berjenjang 4 level mulai dari Asisten Laboratorium hingga Penanggung Jawab Lab.',
    owner: 'Universitas Gunadarma / Penanggung Jawab Lab F4112',
    users: 'Mahasiswa, Dosen',
    eligibleUsers: 'Mahasiswa dan dosen selama sesi praktikum, ujian, atau sertifikasi LSP.',
    inScope: [
      'Triase dan penanganan gangguan PC, jaringan, akun, dan aplikasi milik Lab F4112',
      'Eskalasi berjenjang L1 Asisten Lab hingga L4 Penanggung Jawab Lab',
    ],
    outOfScope: [
      'Servis atau perbaikan laptop maupun perangkat pribadi mahasiswa',
      'Bantuan teknis di luar jam operasional atau di luar ruang F4112',
    ],
    requestChannel: 'Buat tiket gangguan di halaman Helpdesk dengan menyertakan nomor PC/lokasi, kategori, prioritas, dan deskripsi kendala.',
    slaItems: [
      {
        priority: 'P1 – Kritis',
        badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
        condition: 'Kendala kritis saat ujian berlangsung',
        responseTime: '5 Menit',
        resolutionTime: '1 Jam atau pindah ke PC cadangan',
      },
      {
        priority: 'P2 – Tinggi',
        badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
        condition: 'Kendala satu unit PC saat praktikum reguler',
        responseTime: '10 Menit',
        resolutionTime: '1 Sesi praktikum',
      },
      {
        priority: 'P3 – Sedang',
        badgeClass: 'bg-[#DBEAFE] text-[#2563EB] border-[#BFDBFE]',
        condition: 'Kendala aplikasi atau jaringan non-penghenti',
        responseTime: '30 Menit',
        resolutionTime: '3 Hari kerja',
      },
      {
        priority: 'P4 – Rendah',
        badgeClass: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
        condition: 'Pertanyaan umum atau permintaan non-mendesak',
        responseTime: '1 Hari kerja',
        resolutionTime: '5 Hari kerja',
      },
    ],
    configurationItems: [
      '3 Asisten Laboratorium (Level 1)',
      'Staf Laboratorium (Level 2)',
      'Teknisi Laboratorium (Level 3)',
      'Penanggung Jawab Laboratorium (Level 4)',
    ],
    dependencies: ['Jadwal petugas jaga', 'Sistem pencatatan tiket/log insiden (usulan)'],
    operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB',
    supportInfo: 'Saat ini pelaporan dilakukan secara lisan ke asisten jaga (di luar cakupan: servis laptop pribadi mahasiswa).',
    currentCondition:
      'Belum tersedia sistem pencatatan tiket atau log insiden terverifikasi; pelaporan masih bersifat lisan dan batas waktu eskalasi perlu dikonfirmasi.',
    status: 'Peringatan',
    statusLabel: 'Peringatan (Lapor Lisan)',
    kpi: [
      { metric: 'Persentase Gangguan Tercatat', baseline: '0% (Lisan)', target: '100% tercatat di log tiket' },
      { metric: 'Kepatuhan Waktu Respons SLA', baseline: 'Menunggu Konfirmasi', target: 'Sesuai target P1–P4' },
    ],
    recommendations: [
      'CSI-04: Terapkan portal/formulir tiket digital di setiap sesi dan tetapkan klasifikasi prioritas P1–P4.',
    ],
    iconName: 'Headphones',
  },
  {
    id: 'LAB-06',
    name: 'Fasilitas Ruang dan Penunjang Pengajaran',
    category: 'Infrastruktur',
    shortDescription: 'Minta pengecekan ruang, listrik, AC, proyektor, dan kabel HDMI sebelum sesi.',
    fullDescription:
      'Menyediakan sarana dan prasarana ruang laboratorium yang nyaman, kelistrikan memadai, pendingin ruangan, serta perangkat audio-visual untuk menunjang proses pengajaran.',
    overview:
      'Fasilitas fisik ruang berukuran 8 × 10 m dengan kapasitas 41 kursi, proyektor LCD, dan sistem pendingin sentral.',
    owner: 'Universitas Gunadarma / Penanggung Jawab Lab F4112',
    users: 'Mahasiswa, Dosen',
    eligibleUsers: 'Mahasiswa dan dosen yang menggunakan ruang Laboratorium F4112.',
    inScope: [
      'Penyediaan ruang lab (41 kursi), kelistrikan, AC central, proyektor LCD, layar dinding, dan kabel HDMI 10 m',
      'Pengecekan kesiapan audio-visual sebelum sesi praktikum atau sertifikasi LSP',
    ],
    outOfScope: [
      'Perbaikan fasilitas gedung di luar area ruang F4112',
      'Peminjaman perangkat audio-visual ke luar ruangan laboratorium',
    ],
    requestChannel: 'Ajukan persiapan fasilitas ruang sebelum sesi di Ajukan Layanan (LAB-06) atau laporkan gangguan di Helpdesk.',
    slaItems: [
      {
        priority: 'P1 – Kritis',
        badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
        condition: 'Gangguan listrik total yang menghentikan ujian',
        responseTime: '5 Menit',
        resolutionTime: '1 Jam (koordinasi gedung)',
      },
      {
        priority: 'P2 – Tinggi',
        badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
        condition: 'Proyektor LCD atau kabel HDMI tidak berfungsi saat sesi kelas',
        responseTime: '10 Menit',
        resolutionTime: '1 Sesi praktikum',
      },
      {
        priority: 'P4 – Rendah',
        badgeClass: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
        condition: 'Permintaan pengecekan fasilitas non-mendesak',
        responseTime: '1 Hari kerja',
        resolutionTime: '5 Hari kerja',
      },
    ],
    configurationItems: [
      'Ruang Lab 8 × 10 m (~2 m² per PC)',
      '40 Stop Kontak Listrik',
      '1 AC Central dengan 6 Diffuser Plafon',
      '1 Proyektor LCD + Layar Dinding + 1 Kabel HDMI 10m',
    ],
    dependencies: ['Pasokan listrik gedung kampus', 'Sistem HVAC gedung'],
    operatingHours: 'Senin – Sabtu, 07:30 – 21:00 WIB',
    supportInfo: 'Petugas Laboratorium & Bagian Sarana Prasarana Gedung',
    currentCondition:
      'Listrik, AC central, dan proyektor berfungsi normal. Catatan: jarak antar pengguna hanya 25 cm (layar tetangga mudah terlihat saat ujian) dan belum tersedia UPS.',
    status: 'Normal',
    statusLabel: 'Normal (Tanpa UPS)',
    kpi: [
      { metric: 'Gangguan Listrik / AC per Sesi', baseline: '0 Kejadian tercatat', target: '0 Kejadian mengganggu ujian' },
    ],
    recommendations: [
      'CSI-05: Sediakan UPS minimal untuk switch dan server lokal/PC ujian, serta pertimbangkan sekat meja saat ujian.',
    ],
    iconName: 'Building2',
  },
];

export const INFRASTRUCTURE_INVENTORY = [
  { name: 'PC Desktop', count: 46, detail: '37 Menyala, 9 Mati (Power/Mobo)', status: 'Peringatan' as HealthStatus },
  { name: 'Monitor', count: 40, detail: 'Kondisi Baik', status: 'Baik' as HealthStatus },
  { name: 'Keyboard', count: 39, detail: 'Kondisi Baik', status: 'Baik' as HealthStatus },
  { name: 'Mouse', count: 40, detail: 'Kondisi Baik', status: 'Baik' as HealthStatus },
  { name: 'Kursi Praktikan', count: 41, detail: 'Maks. 40 praktikan/sesi', status: 'Baik' as HealthStatus },
  { name: 'Kabel LAN Aktif', count: 40, detail: 'Cat6 & RJ45 aktif', status: 'Baik' as HealthStatus },
  { name: 'Switch Hub', count: 2, detail: '24-Port Gigabit Ethernet', status: 'Baik' as HealthStatus },
  { name: 'Server Lokal', count: 1, detail: '4 node virtualisasi', status: 'Baik' as HealthStatus },
  { name: 'Proyektor', count: 1, detail: 'LCD + Layar Dinding', status: 'Baik' as HealthStatus },
  { name: 'Kabel HDMI', count: 1, detail: 'Panjang 10 meter', status: 'Baik' as HealthStatus },
  { name: 'AC Central', count: 1, detail: 'Dilengkapi 6 Diffuser Plafon', status: 'Baik' as HealthStatus },
];

export const IT_ASSET_SUMMARY = {
  totalValueFormatted: 'Rp 729.900.000',
  valuationNote:
    'Nilai estimasi belum mencakup 9 unit PC batch AST-IT-PC-005 (placeholder rekonsiliasi 46 unit fisik) yang menunggu verifikasi spesifikasi dan harga.',
  categories: [
    { category: 'Hardware Komputer (PC Praktikan)', types: '5 Batch', units: '46 Unit (37 Aktif, 9 Tidak Aktif)', value: 'Rp 422.500.000*', status: 'Peringatan' as HealthStatus },
    { category: 'Hardware Server (Server Lokal)', types: '2 Jenis', units: '4 Unit Aktif', value: 'Rp 94.000.000', status: 'Baik' as HealthStatus },
    { category: 'Periferal (Monitor, Keyboard, Mouse)', types: '3 Jenis', units: '119 Unit Aktif', value: 'Rp 69.250.000', status: 'Baik' as HealthStatus },
    { category: 'Jaringan Komputer (Switch & Titik LAN)', types: '2 Jenis', units: '42 Titik/Unit Aktif', value: 'Rp 11.000.000', status: 'Baik' as HealthStatus },
    { category: 'Multimedia & Audio Visual', types: '3 Jenis', units: '3 Unit Aktif', value: 'Rp 10.250.000', status: 'Baik' as HealthStatus },
    { category: 'Perangkat Lunak / Lisensi Resmi', types: '5 Produk', units: '40+ Lisensi Aktif', value: 'Rp 122.900.000', status: 'Baik' as HealthStatus },
  ],
};

export interface ItAssetRecord {
  id: string;
  name: string;
  category: string;
  value: string;
  status: 'aktif' | 'tidak aktif';
  lastMaintenance: string;
}

export const KEY_IT_ASSETS: ItAssetRecord[] = [
  { id: 'AST-IT-PC-001-01..07', name: 'PC Praktikan Intel Core i7-12700F, RAM 16GB, SSD 512GB (Unit 1–7)', category: 'Perangkat Keras', value: 'Rp 15.000.000 / unit', status: 'aktif', lastMaintenance: '12/10/2026' },
  { id: 'AST-IT-PC-002-01', name: 'PC Praktikan Intel Core i7-11700F, RAM 16GB, SSD 512GB (Unit 8)', category: 'Perangkat Keras', value: 'Rp 13.000.000', status: 'aktif', lastMaintenance: '12/10/2026' },
  { id: 'AST-IT-PC-003-01..20', name: 'PC Praktikan Intel Core i7-10700F, RAM 16GB, SSD 256GB (Unit 9–28)', category: 'Perangkat Keras', value: 'Rp 10.500.000 / unit', status: 'aktif', lastMaintenance: '12/10/2026' },
  { id: 'AST-IT-PC-004-01..09', name: 'PC Praktikan Intel Core i7-10700F, RAM 16GB/8GB - Bermasalah/Mobo (Unit 29–37)', category: 'Perangkat Keras', value: 'Rp 10.500.000 / unit', status: 'tidak aktif', lastMaintenance: '16/10/2026' },
  { id: 'AST-IT-PC-005-01..09', name: 'PC Praktikan (Unit 38–46, placeholder menunggu verifikasi fisik)', category: 'Perangkat Keras', value: 'Menunggu Verifikasi', status: 'aktif', lastMaintenance: 'Menunggu Verifikasi' },
  { id: 'AST-IT-SRV-001', name: 'PC Server Utama Lab LEPKOM (Master Server LAN)', category: 'Hardware Server', value: 'Rp 28.000.000', status: 'aktif', lastMaintenance: '10/10/2026' },
  { id: 'AST-IT-SRV-002-01..03', name: 'PC Server Node / Sub-Server Virtualisasi (Server 2–4)', category: 'Hardware Server', value: 'Rp 22.000.000 / unit', status: 'aktif', lastMaintenance: '10/10/2026' },
  { id: 'AST-IT-NET-01..02', name: 'Switch Hub 24-Port Gigabit Ethernet (Rack Switch 1–2)', category: 'Jaringan', value: 'Rp 3.500.000 / unit', status: 'aktif', lastMaintenance: '05/10/2026' },
  { id: 'AST-IT-LAN-01..40', name: 'Instalasi Jaringan Kabel LAN Cat6 & RJ45 (Titik 1–40)', category: 'Jaringan', value: 'Rp 100.000 / titik', status: 'aktif', lastMaintenance: '05/10/2026' },
  { id: 'AST-IT-AV-01..03', name: 'Proyektor LCD, Layar Wall-Mount & Kabel HDMI 10m', category: 'Multimedia IT', value: 'Rp 10.250.000 total', status: 'aktif', lastMaintenance: '02/10/2026' },
  { id: 'AST-IT-SW-01..05', name: 'Lisensi Resmi (Win 10 Pro, Win 11 Pro, VS 2012, SQL Server 2014, Delphi 32)', category: 'Perangkat Lunak', value: 'Rp 122.900.000 total', status: 'aktif', lastMaintenance: '01/10/2026' },
];

export const SLA_TIERS = [
  {
    priority: 'P1 – Kritis',
    badgeClass: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
    responseTime: '5 Menit',
    resolutionTime: '1 Jam atau Pindah ke PC Cadangan',
    responseMinutes: 5,
    description: 'Gangguan kritis saat ujian berlangsung atau banyak komputer mati secara bersamaan.',
  },
  {
    priority: 'P2 – Tinggi',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
    responseTime: '10 Menit',
    resolutionTime: '1 Sesi Praktikum',
    responseMinutes: 10,
    description: 'Satu unit PC mati atau tidak dapat digunakan saat sesi praktikum reguler berlangsung.',
  },
  {
    priority: 'P3 – Sedang',
    badgeClass: 'bg-[#DBEAFE] text-[#2563EB] border-[#BFDBFE]',
    responseTime: '30 Menit',
    resolutionTime: '3 Hari Kerja',
    responseMinutes: 30,
    description: 'Aplikasi praktikum atau koneksi jaringan terasa lambat namun masih dapat digunakan.',
  },
  {
    priority: 'P4 – Rendah',
    badgeClass: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
    responseTime: '1 Hari Kerja',
    resolutionTime: '5 Hari Kerja',
    responseMinutes: 480,
    description: 'Permintaan instalasi software tambahan, pembaruan non-mendesak, atau pertanyaan umum.',
  },
];

export const SECURITY_ITEMS = [
  {
    id: 1,
    area: 'Windows Defender',
    status: 'Baik' as HealthStatus,
    currentCondition: 'Windows Security aktif dengan definisi antivirus mutakhir, namun belum ada manajemen terpusat.',
    recommendedImprovement: 'Pastikan real-time protection selalu aktif dan lakukan pemeriksaan berkala di seluruh PC.',
    highlight: false,
  },
  {
    id: 2,
    area: 'Manajemen Akun Pengguna',
    status: 'Peringatan' as HealthStatus,
    currentCondition: 'Menggunakan 1 akun bersama lokal di tiap PC serta akun pribadi melalui VMLepkom.',
    recommendedImprovement: 'Terapkan Standard User untuk akun bersama; batasi hak Administrator hanya untuk teknisi lab.',
    highlight: false,
  },
  {
    id: 3,
    area: 'Konfigurasi Firewall',
    status: 'Kritis' as HealthStatus,
    currentCondition: 'Windows Firewall dinonaktifkan demi kelancaran koneksi Virtual Machine (VM).',
    recommendedImprovement: 'Aktifkan kembali Windows Firewall dengan aturan pengecualian port (port exception) khusus VM.',
    highlight: true,
  },
  {
    id: 4,
    area: 'Keamanan Sistem Operasi',
    status: 'Peringatan' as HealthStatus,
    currentCondition: '32 unit menggunakan Windows 10 Pro (mendekati akhir dukungan) dan 5 unit Windows 11 Pro.',
    recommendedImprovement: 'Rencanakan upgrade bertahap ke Windows 11 dan penyeragaman master image.',
    highlight: false,
  },
  {
    id: 5,
    area: 'Backup Data',
    status: 'Kritis' as HealthStatus,
    currentCondition: 'Belum tersedia backup data praktikan; master image masih dicadangkan secara manual di penyimpanan eksternal.',
    recommendedImprovement: 'Sediakan penyimpanan jaringan terpusat dan jadwalkan backup master image secara otomatis.',
    highlight: true,
  },
  {
    id: 6,
    area: 'Pemulihan Bencana (Disaster Recovery)',
    status: 'Kritis' as HealthStatus,
    currentCondition: 'Belum tersedia UPS dan belum tersedia komputer cadangan. RTO/RPO berstatus Menunggu Konfirmasi.',
    recommendedImprovement: 'Sediakan UPS untuk switch/server lokal, minimal 3 PC cadangan, serta tetapkan RTO 1 jam & RPO 1 hari.',
    highlight: true,
  },
  {
    id: 7,
    area: 'Keamanan Fisik',
    status: 'Peringatan' as HealthStatus,
    currentCondition: '1 kunci fisik ruangan manual, belum ada CCTV di dalam lab, jarak antar pengguna 25 cm.',
    recommendedImprovement: 'Verifikasi daftar hadir & kontrol akses ruang, serta pertimbangkan pemasangan sekat meja saat ujian.',
    highlight: false,
  },
];

export const ESCALATION_LEVELS = [
  {
    level: 'Level 1',
    role: 'Asisten Laboratorium',
    description: '3 Asisten Lab bertugas sebagai titik kontak pertama, mendampingi praktikum, dan melakukan triase awal.',
  },
  {
    level: 'Level 2',
    role: 'Staf Laboratorium',
    description: 'Menerima eskalasi dari asisten untuk penanganan operasional lanjutan dan koordinasi ruang.',
  },
  {
    level: 'Level 3',
    role: 'Teknisi',
    description: 'Menangani perbaikan perangkat keras (9 PC mati), konfigurasi jaringan/VM, serta master image.',
  },
  {
    level: 'Level 4',
    role: 'Penanggung Jawab Laboratorium',
    description: 'Penanggung Jawab Lab yang mengawasi kesiapan fasilitas serta menyetujui perubahan layanan & pengadaan.',
  },
];

export interface HelpdeskTicket {
  id: string;
  reporterName: string;
  computerNumber: string;
  category: 'Perangkat Keras Komputer' | 'Koneksi Jaringan' | 'Masalah Perangkat Lunak' | 'Akun Pengguna' | 'Masalah Lainnya';
  description: string;
  priority: 'P1 – Kritis' | 'P2 – Tinggi' | 'P3 – Sedang' | 'P4 – Rendah';
  status: 'Menunggu' | 'Diproses' | 'Selesai';
  createdAt: string;
}

export const INITIAL_DEMO_TICKETS: HelpdeskTicket[] = [
  {
    id: 'TKT-2026-001',
    reporterName: 'Tim Survei F4112',
    computerNumber: '9 Unit PC (Temuan Survei)',
    category: 'Perangkat Keras Komputer',
    description: '9 unit PC tidak menyala akibat kendala Power/Motherboard.',
    priority: 'P1 – Kritis',
    status: 'Menunggu',
    createdAt: '16 Okt 2026, 09:00',
  },
  {
    id: 'TKT-2026-002',
    reporterName: 'Asisten Jaga Sesi 2',
    computerNumber: 'VMLepkom / Firewall',
    category: 'Koneksi Jaringan',
    description: 'Windows Firewall nonaktif demi koneksi Virtual Machine; perlu konfigurasi port rule.',
    priority: 'P2 – Tinggi',
    status: 'Diproses',
    createdAt: '16 Okt 2026, 11:30',
  },
  {
    id: 'TKT-2026-003',
    reporterName: 'Laboran LSP',
    computerNumber: '37 Unit PC Aktif',
    category: 'Masalah Perangkat Lunak',
    description: 'Verifikasi seluruh aplikasi praktikum berjalan normal tanpa kendala lisensi.',
    priority: 'P4 – Rendah',
    status: 'Selesai',
    createdAt: '16 Okt 2026, 14:00',
  },
];
