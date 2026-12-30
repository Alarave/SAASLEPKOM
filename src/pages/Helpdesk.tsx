import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, AlertTriangle, CheckCircle2, Eye, RotateCcw, X, ExternalLink, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ESCALATION_LEVELS,
  INITIAL_DEMO_TICKETS,
} from '../data/labData';
import type { HelpdeskTicket } from '../data/labData';
import { EXTERNAL_LINKS } from '../data/externalLinks';
import { useAuth } from '../context/useAuth';
import { nextSequentialId } from '../utils/nextId';

const STORAGE_KEY = 'f4112_helpdesk_tickets_id_v1';
const HELPDESK_CATEGORIES: HelpdeskTicket['category'][] = [
  'Perangkat Keras Komputer',
  'Koneksi Jaringan',
  'Masalah Perangkat Lunak',
  'Akun Pengguna',
  'Masalah Lainnya',
];
const HELPDESK_SYMPTOMS: Record<HelpdeskTicket['category'], string[]> = {
  'Perangkat Keras Komputer': [
    'PC tidak menyala',
    'Monitor tidak menampilkan gambar',
    'Keyboard, mouse, atau periferal tidak berfungsi',
    'PC lambat, panas, atau mengeluarkan bunyi tidak normal',
    'Gejala perangkat keras lain',
  ],
  'Koneksi Jaringan': [
    'Koneksi LAN terputus',
    'Internet lambat atau tidak tersambung',
    'Tidak dapat mengakses layanan kampus',
    'Gangguan jaringan lain',
  ],
  'Masalah Perangkat Lunak': [
    'Aplikasi tidak dapat dibuka',
    'Aplikasi mengalami error saat digunakan',
    'Perlu instalasi atau pembaruan aplikasi',
    'Masalah aplikasi lain',
  ],
  'Akun Pengguna': [
    'Tidak dapat masuk ke akun',
    'Akun terkunci atau kata sandi bermasalah',
    'Tidak memiliki akses ke layanan yang dibutuhkan',
    'Masalah akun atau akses lain',
  ],
  'Masalah Lainnya': [
    'Proyektor atau sambungan HDMI bermasalah',
    'Gangguan listrik atau fasilitas ruang',
    'Masalah lain yang menghambat kegiatan lab',
  ],
};
type ReportStep = 1 | 2 | 3;
type ReportField = 'reporterName' | 'computerNumber' | 'symptoms' | 'description';

export const Helpdesk: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, canManageStatus } = useAuth();
  const requestedCategory = searchParams.get('category');
  const initialCategory =
    HELPDESK_CATEGORIES.find((item) => item === requestedCategory) || 'Perangkat Keras Komputer';
  const [tickets, setTickets] = useState<HelpdeskTicket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DEMO_TICKETS;
    } catch {
      return INITIAL_DEMO_TICKETS;
    }
  });

  const [reporterName, setReporterName] = useState(user?.name || '');
  const [computerNumber, setComputerNumber] = useState('');
  const [category, setCategory] = useState<HelpdeskTicket['category']>(initialCategory);
  const [priority, setPriority] = useState<HelpdeskTicket['priority']>('P2 – Tinggi');
  const [description, setDescription] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [reportStep, setReportStep] = useState<ReportStep>(1);
  const [formErrors, setFormErrors] = useState<Partial<Record<ReportField, string>>>({});
  const previousReportStep = useRef(reportStep);
  const [activeView, setActiveView] = useState<'report' | 'tickets'>('report');
  const [statusFilter, setStatusFilter] = useState<'Semua' | HelpdeskTicket['status']>('Semua');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<HelpdeskTicket | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [ticketRatings, setTicketRatings] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('f4112_ticket_ratings_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const clearFormError = (field: ReportField) => {
    setFormErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFeedback(null);
  };

  useEffect(() => {
    if (previousReportStep.current === reportStep) return;
    previousReportStep.current = reportStep;
    window.requestAnimationFrame(() => document.getElementById(`report-step-${reportStep}`)?.focus());
  }, [reportStep]);

  const rateTicket = (id: string, stars: number) => {
    const next = { ...ticketRatings, [id]: stars };
    setTicketRatings(next);
    try {
      localStorage.setItem('f4112_ticket_ratings_v1', JSON.stringify(next));
    } catch {
      setStorageWarning(true);
    }
  };

  const persistTickets = (next: HelpdeskTicket[]) => {
    setTickets(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setStorageWarning(true);
    }
  };

  useEffect(() => {
    if (!selectedTicket && !resetModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTicket(null);
        setResetModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTicket, resetModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const errors: Partial<Record<ReportField, string>> = {};

    if (reportStep === 1) {
      if (!reporterName.trim()) errors.reporterName = 'Nama pelapor wajib diisi.';
      if (!computerNumber.trim()) errors.computerNumber = 'Nomor PC atau lokasi gangguan wajib diisi.';
    }

    if (reportStep === 2) {
      if (selectedSymptoms.length === 0) errors.symptoms = 'Pilih setidaknya satu gejala yang paling sesuai.';
      if (!description.trim()) errors.description = 'Jelaskan kapan kendala muncul dan dampaknya pada kegiatan.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstError = Object.keys(errors)[0];
      window.requestAnimationFrame(() => document.getElementById(firstError)?.focus());
      return;
    }

    setFormErrors({});
    if (reportStep < 3) {
      setReportStep((step) => (step + 1) as ReportStep);
      return;
    }

    const fullDescription = [
      `Gejala: ${selectedSymptoms.join(', ')}`,
      description.trim(),
    ].join('\n\n');
    const newTicket: HelpdeskTicket = {
      id: nextSequentialId('TKT-2026', tickets),
      reporterName: reporterName.trim(),
      computerNumber: computerNumber.trim(),
      category,
      priority,
      description: fullDescription,
      status: 'Menunggu',
      createdAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    persistTickets([newTicket, ...tickets]);
    setReporterName('');
    setComputerNumber('');
    setDescription('');
    setSelectedSymptoms([]);
    setReportStep(1);
    setStatusFilter('Semua');
    setActiveView('tickets');
    setFeedback({
      type: 'success',
      text: `Tiket ${newTicket.id} berhasil dibuat. Status: Menunggu, diteruskan ke Asisten Laboratorium.`,
    });
  };

  const updateTicketStatus = (id: string, newStatus: HelpdeskTicket['status']) => {
    persistTickets(tickets.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status: newStatus });
    }
  };

  const confirmResetDemo = () => {
    persistTickets(INITIAL_DEMO_TICKETS);
    setResetModalOpen(false);
    setFeedback({
      type: 'success',
      text: 'Data tiket demonstrasi berhasil dikembalikan ke data awal survei.',
    });
  };

  const filteredTickets = tickets.filter((t) =>
    statusFilter === 'Semua' ? true : t.status === statusFilter
  );

  const statusBadge = (st: HelpdeskTicket['status']) => {
    if (st === 'Menunggu') return 'bg-[#FEF3C7] text-[#B45309]';
    if (st === 'Diproses') return 'bg-[#DBEAFE] text-[#2563EB]';
    return 'bg-[#DCFCE7] text-[#16A34A]';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">LAB-05</span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">Helpdesk</h1>
          <p className="text-sm text-slate-600 mt-1">Laporkan gangguan komputer dan pantau tindak lanjutnya.</p>
        </div>
        <details className="relative">
          <summary className="flex min-h-11 cursor-pointer items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700">
            Opsi
          </summary>
          <div className="absolute right-0 top-full z-20 mt-2 flex min-w-56 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              className="flex min-h-10 items-center gap-2 rounded-md px-3 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset data demo
            </button>
            {EXTERNAL_LINKS.helpdeskTicketFormUrl ? (
              <a
                href={EXTERNAL_LINKS.helpdeskTicketFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center gap-2 rounded-md px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Formulir alternatif
              </a>
            ) : (
              <span className="px-3 py-2 text-xs text-slate-500">Formulir alternatif belum tersedia.</span>
            )}
          </div>
        </details>
      </div>

      {/* Banner Peringatan Storage */}
      {storageWarning && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Penyimpanan lokal browser penuh atau diblokir. Data tiket hanya aktif selama tab ini terbuka.</span>
        </div>
      )}

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback.text}</span>
        </div>
      )}

      <nav className="flex gap-2 border-b border-slate-200" aria-label="Menu Helpdesk">
        <button
          type="button"
          aria-pressed={activeView === 'report'}
          onClick={() => setActiveView('report')}
          className={`min-h-11 border-b-2 px-4 text-sm font-semibold transition-colors ${
            activeView === 'report'
              ? 'border-[#2563EB] text-[#0B1F3A]'
              : 'border-transparent text-slate-500 hover:text-[#0B1F3A]'
          }`}
        >
          Buat laporan
        </button>
        <button
          type="button"
          aria-pressed={activeView === 'tickets'}
          onClick={() => setActiveView('tickets')}
          className={`min-h-11 border-b-2 px-4 text-sm font-semibold transition-colors ${
            activeView === 'tickets'
              ? 'border-[#2563EB] text-[#0B1F3A]'
              : 'border-transparent text-slate-500 hover:text-[#0B1F3A]'
          }`}
        >
          Tiket ({tickets.length})
        </button>
      </nav>

      {activeView === 'report' ? (
        <div className="space-y-4">
          <section className="mx-auto w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Buat laporan</h2>
              <span className="text-xs font-medium text-slate-500">{reportStep} dari 3</span>
            </div>

            <ol aria-label="Langkah laporan" className="mb-6 grid grid-cols-3 gap-3">
              {['Data', 'Gejala', 'Kirim'].map((label, index) => {
                const step = (index + 1) as ReportStep;
                const current = step === reportStep;
                const complete = step < reportStep;
                return (
                  <li
                    key={label}
                    aria-current={current ? 'step' : undefined}
                    className={`border-t-2 pt-2 text-xs font-semibold ${
                      current
                        ? 'border-[#2563EB] text-[#0B1F3A]'
                        : complete
                          ? 'border-emerald-500 text-emerald-700'
                          : 'border-slate-200 text-slate-400'
                    }`}
                  >
                    {label}
                  </li>
                );
              })}
            </ol>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {reportStep === 1 && (
                <div className="space-y-4" aria-labelledby="report-step-1">
                  <h3 id="report-step-1" tabIndex={-1} className="text-sm font-semibold text-[#0B1F3A] focus:outline-none">
                    Data pelapor dan perangkat
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reporterName" className="mb-1 block text-xs font-semibold text-slate-700">
                        Nama pelapor *
                      </label>
                      <input
                        id="reporterName"
                        type="text"
                        value={reporterName}
                        onChange={(e) => {
                          setReporterName(e.target.value);
                          clearFormError('reporterName');
                        }}
                        aria-invalid={Boolean(formErrors.reporterName)}
                        aria-describedby={formErrors.reporterName ? 'error-reporterName' : undefined}
                        placeholder="Nama mahasiswa, dosen, atau staf"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {formErrors.reporterName && (
                        <p id="error-reporterName" role="alert" className="mt-1 text-xs text-[#B91C1C]">
                          {formErrors.reporterName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="computerNumber" className="mb-1 block text-xs font-semibold text-slate-700">
                        Nomor PC atau lokasi *
                      </label>
                      <input
                        id="computerNumber"
                        type="text"
                        value={computerNumber}
                        onChange={(e) => {
                          setComputerNumber(e.target.value);
                          clearFormError('computerNumber');
                        }}
                        aria-invalid={Boolean(formErrors.computerNumber)}
                        aria-describedby={formErrors.computerNumber ? 'error-computerNumber' : undefined}
                        placeholder="Contoh: PC-07 atau Lab F4112"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {formErrors.computerNumber && (
                        <p id="error-computerNumber" role="alert" className="mt-1 text-xs text-[#B91C1C]">
                          {formErrors.computerNumber}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {reportStep === 2 && (
                <div className="space-y-4" aria-labelledby="report-step-2">
                  <h3 id="report-step-2" tabIndex={-1} className="text-sm font-semibold text-[#0B1F3A] focus:outline-none">
                    Jenis dan gejala
                  </h3>
                  <div>
                    <label htmlFor="category" className="mb-1 block text-xs font-semibold text-slate-700">
                      Kategori gangguan
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value as HelpdeskTicket['category']);
                        setSelectedSymptoms([]);
                        clearFormError('symptoms');
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    >
                      {HELPDESK_CATEGORIES.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  </div>

                  <fieldset
                    id="symptoms"
                    tabIndex={-1}
                    aria-describedby={formErrors.symptoms ? 'error-symptoms' : undefined}
                    className="space-y-1 focus:outline-none"
                  >
                    <legend className="mb-1 text-xs font-semibold text-slate-700">Apa yang terjadi? *</legend>
                    {HELPDESK_SYMPTOMS[category].map((symptom) => (
                      <label key={symptom} className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-slate-100 py-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={selectedSymptoms.includes(symptom)}
                          onChange={(e) => {
                            setSelectedSymptoms((current) =>
                              e.target.checked
                                ? [...current, symptom]
                                : current.filter((item) => item !== symptom)
                            );
                            clearFormError('symptoms');
                          }}
                          className="h-4 w-4 accent-[#2563EB]"
                        />
                        <span>{symptom}</span>
                      </label>
                    ))}
                    {formErrors.symptoms && (
                      <p id="error-symptoms" role="alert" className="pt-1 text-xs text-[#B91C1C]">
                        {formErrors.symptoms}
                      </p>
                    )}
                  </fieldset>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="priority" className="mb-1 block text-xs font-semibold text-slate-700">
                        Dampak kegiatan
                      </label>
                      <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as HelpdeskTicket['priority'])}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option value="P1 – Kritis">Kritis, kegiatan terhenti</option>
                        <option value="P2 – Tinggi">Tinggi, pekerjaan utama terganggu</option>
                        <option value="P3 – Sedang">Sedang, ada alternatif</option>
                        <option value="P4 – Rendah">Rendah, tidak mendesak</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="description" className="mb-1 block text-xs font-semibold text-slate-700">
                        Keterangan singkat *
                      </label>
                      <textarea
                        id="description"
                        rows={2}
                        value={description}
                        onChange={(e) => {
                          setDescription(e.target.value);
                          clearFormError('description');
                        }}
                        aria-invalid={Boolean(formErrors.description)}
                        aria-describedby={formErrors.description ? 'error-description' : undefined}
                        placeholder="Sejak kapan dan apa dampaknya?"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {formErrors.description && (
                        <p id="error-description" role="alert" className="mt-1 text-xs text-[#B91C1C]">
                          {formErrors.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {reportStep === 3 && (
                <div className="space-y-3" aria-labelledby="report-step-3">
                  <h3 id="report-step-3" tabIndex={-1} className="text-sm font-semibold text-[#0B1F3A] focus:outline-none">
                    Periksa laporan
                  </h3>
                  <dl className="divide-y divide-slate-100 border-y border-slate-100">
                    {[
                      ['Pelapor', reporterName.trim()],
                      ['PC / lokasi', computerNumber.trim()],
                      ['Kategori', category],
                      ['Gejala', selectedSymptoms.join(', ')],
                      ['Dampak', priority],
                      ['Keterangan', description.trim()],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[120px_1fr] sm:gap-3">
                        <dt className="text-xs font-medium text-slate-500">{label}</dt>
                        <dd className="whitespace-pre-wrap text-sm text-[#0B1F3A]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                {reportStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFormErrors({});
                      setReportStep((step) => (step - 1) as ReportStep);
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Kembali
                  </button>
                ) : (
                  <span className="text-xs text-slate-500">* Wajib diisi</span>
                )}
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#0B1F3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {reportStep === 3 ? 'Kirim laporan' : 'Lanjut'}
                  {reportStep === 3 ? (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </form>
          </section>

          <details className="mx-auto w-full max-w-3xl rounded-lg border border-slate-200 bg-white px-4 py-3">
            <summary className="flex min-h-10 cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-[#0B1F3A]">
              Alur penanganan tiket
              <span className="text-xs font-normal text-slate-500">4 tingkat</span>
            </summary>
            <ol className="mt-3 space-y-3 border-l-2 border-[#DBEAFE] pl-4">
              {ESCALATION_LEVELS.map((lvl) => (
                <li key={lvl.level}>
                  <p className="text-xs font-semibold text-[#2563EB]">{lvl.level}: {lvl.role}</p>
                  <p className="text-xs text-slate-600">{lvl.description}</p>
                </li>
              ))}
            </ol>
          </details>
        </div>
      ) : (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Daftar tiket</h2>
            <div className="flex flex-wrap items-center gap-2">
              {(['Semua', 'Menunggu', 'Diproses', 'Selesai'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  aria-pressed={statusFilter === st}
                  onClick={() => setStatusFilter(st)}
                  className={`min-h-9 rounded-full px-3 text-xs font-semibold transition-colors ${
                    statusFilter === st
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">ID tiket</th>
                  <th className="px-5 py-3">Pelapor</th>
                  <th className="px-5 py-3">PC / lokasi</th>
                  <th className="px-5 py-3">Gangguan</th>
                  <th className="px-5 py-3">Prioritas</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTickets.length ? filteredTickets.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-[#2563EB]">
                      {t.id}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#0B1F3A]">{t.reporterName}</td>
                    <td className="px-5 py-3.5 text-slate-600">{t.computerNumber}</td>
                    <td className="px-5 py-3.5">
                      <span className="block text-xs font-semibold text-[#0B1F3A]">{t.category}</span>
                      <span className="text-xs text-slate-500">{t.description}</span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-slate-700">
                      {t.priority}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      {canManageStatus ? (
                        <select
                          value={t.status}
                          onChange={(e) => updateTicketStatus(t.id, e.target.value as HelpdeskTicket['status'])}
                          className={`cursor-pointer rounded-full border-0 px-2.5 py-1 text-xs font-semibold ${statusBadge(t.status)}`}
                        >
                          <option value="Menunggu">Menunggu</option>
                          <option value="Diproses">Diproses</option>
                          <option value="Selesai">Selesai</option>
                        </select>
                      ) : (
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadge(t.status)}`}>
                          {t.status}
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedTicket(t)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Detail
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={7} className="px-5 py-10 text-center text-sm text-slate-500">
                      Belum ada tiket untuk status ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Modal Detail Tiket */}
      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTicket(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {selectedTicket.id}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Detail Laporan Gangguan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                aria-label="Tutup modal"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Pelapor</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.reporterName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Perangkat / PC</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.computerNumber}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Kategori</dt>
                <dd className="font-medium text-slate-700">{selectedTicket.category}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Prioritas</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.priority}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Waktu Dibuat</dt>
                <dd className="text-slate-600">{selectedTicket.createdAt}</dd>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <dt className="text-xs font-semibold text-slate-500 mb-1">Deskripsi Masalah</dt>
                <dd className="p-3 rounded-lg bg-slate-50 text-slate-700 text-xs leading-relaxed">
                  {selectedTicket.description}
                </dd>
              </div>
              {selectedTicket.status === 'Selesai' && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <dt className="text-xs font-semibold text-slate-500">
                    Beri Nilai Penyelesaian (Kepuasan Pelapor)
                  </dt>
                  <dd className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => rateTicket(selectedTicket.id, s)}
                          aria-label={`Nilai ${s} dari 5`}
                          className="p-1 text-[#F59E0B] hover:scale-110 transition-transform"
                        >
                          <Star
                            className="w-5 h-5"
                            fill={(ticketRatings[selectedTicket.id] || 0) >= s ? '#F59E0B' : 'none'}
                          />
                        </button>
                      ))}
                      {ticketRatings[selectedTicket.id] && (
                        <span className="ml-1 text-xs font-semibold text-slate-600">
                          {ticketRatings[selectedTicket.id]}/5
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => updateTicketStatus(selectedTicket.id, 'Diproses')}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700"
                    >
                      Belum beres, buka lagi
                    </button>
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Status:</span>
                {canManageStatus ? (
                  <select
                    value={selectedTicket.status}
                    onChange={(e) =>
                      updateTicketStatus(
                        selectedTicket.id,
                        e.target.value as HelpdeskTicket['status']
                      )
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${statusBadge(
                      selectedTicket.status
                    )}`}
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(selectedTicket.status)}`}>
                    {selectedTicket.status}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Reset Demo */}
      {resetModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setResetModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
              Reset Data Demonstrasi?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tindakan ini akan mengembalikan seluruh daftar tiket Helpdesk di penyimpanan lokal browser (localStorage) ke 3 tiket awal survei.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmResetDemo}
                className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold"
              >
                Ya, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
