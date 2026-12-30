// Penyimpanan lokal untuk fitur ITSM tambahan hasil REA portal-lab:
// Pengumuman gangguan massal, Jadwal perawatan preventif, dan Masalah berulang (MSL-*).

export interface LabAnnouncement {
  id: number;
  kind: 'gangguan' | 'rawat' | 'info';
  title: string;
  body: string;
  serviceId?: string;
  createdAt: string;
  resolvedAt?: string;
  resolution?: string;
  affectedCount: number;
  userMarkedAffected?: boolean;
}

export interface MaintenanceTask {
  id: number;
  name: string;
  intervalDays: number;
  lastDoneISO: string; // YYYY-MM-DD
  lastNote?: string;
}

export interface ProblemRecord {
  id: string;
  title: string;
  target: string;
  rootCause: string;
  workaround: string;
  permanentFix: string;
  status: 'Diselidiki' | 'Penyebab Diketahui' | 'Tuntas';
  updatedAt: string;
}

export const ANNOUNCEMENTS_STORAGE_KEY = 'f4112_announcements_v1';
export const MAINTENANCE_STORAGE_KEY = 'f4112_maintenance_v1';
export const PROBLEMS_STORAGE_KEY = 'f4112_problems_v1';
export const FAQ_HELPFUL_STORAGE_KEY = 'f4112_faq_helpful_v1';

export const INITIAL_ANNOUNCEMENTS: LabAnnouncement[] = [
  {
    id: 1,
    kind: 'info',
    title: 'Mode Pemetaan Awal Lab F4112',
    body: 'Praktikan disarankan menyimpan data pekerjaan ke akun pribadi setiap selesai sesi.',
    serviceId: 'LAB-04',
    createdAt: '16 Okt 2026',
    affectedCount: 0,
  },
];

export const INITIAL_MAINTENANCE_TASKS: MaintenanceTask[] = [
  { id: 1, name: 'Perbarui Windows & definisi Windows Defender', intervalDays: 7, lastDoneISO: '2026-12-20' },
  { id: 2, name: 'Cadangkan master image ke penyimpanan terpusat', intervalDays: 7, lastDoneISO: '2026-12-18' },
  { id: 3, name: 'Bersihkan unit PC & rapikan kabel LAN', intervalDays: 30, lastDoneISO: '2026-12-05' },
  { id: 4, name: 'Cek proyektor LCD & kabel HDMI 10m', intervalDays: 30, lastDoneISO: '2026-12-15' },
  { id: 5, name: 'Servis berkala AC central (6 diffuser)', intervalDays: 90, lastDoneISO: '2026-10-16' },
  { id: 6, name: 'Uji stopkontak & kelistrikan ruang', intervalDays: 180, lastDoneISO: '2026-09-20' },
];

export const INITIAL_PROBLEMS: ProblemRecord[] = [
  {
    id: 'MSL-001',
    title: '9 unit PC tidak menyala (kendala Power/Motherboard)',
    target: 'Unit 29-37 (AST-IT-PC-004)',
    rootCause: 'Menunggu hasil inspeksi teknis catu daya dan motherboard.',
    workaround: 'Arahkan praktikan ke 37 unit PC aktif (kapasitas sementara maksimal 37 praktikan/sesi).',
    permanentFix: 'Perbaiki komponen PSU/motherboard dan sediakan minimal 3 PC cadangan.',
    status: 'Diselidiki',
    updatedAt: '16 Okt 2026',
  },
];

export function daysUntilDue(task: MaintenanceTask): number {
  const last = new Date(`${task.lastDoneISO}T12:00:00`).getTime();
  const next = last + task.intervalDays * 864e5;
  return Math.ceil((next - Date.now()) / 864e5);
}

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJson<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
