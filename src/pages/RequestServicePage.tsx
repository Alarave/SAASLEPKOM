import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  PlusCircle,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  User,
  ExternalLink,
} from 'lucide-react';
import { SERVICES } from '../data/labData';
import { EXTERNAL_LINKS } from '../data/externalLinks';
import {
  INITIAL_SERVICE_REQUESTS,
  REQUEST_STORAGE_KEY,
} from '../data/portalExtras';
import type { ServiceRequest } from '../data/portalExtras';
import { useAuth } from '../context/useAuth';
import type { UserRole } from '../context/useAuth';
import { nextSequentialId } from '../utils/nextId';

const controlClassName =
  'h-11 w-full rounded-[3px] border border-[#D6D9E0] bg-white px-3.5 text-[13px] text-[#171923] transition-colors placeholder:text-[#858A96] hover:border-[#AEB3BE] focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100';

export const RequestServicePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const requestedService = searchParams.get('service');
  const initialServiceId = SERVICES.some((s) => s.id === requestedService)
    ? (requestedService as string)
    : 'LAB-01';

  const [serviceId, setServiceId] = useState(initialServiceId);
  const [requesterName, setRequesterName] = useState(user?.name || '');
  const [requesterRole, setRequesterRole] = useState<UserRole>(user?.role || 'mahasiswa');
  const [requesterIdentifier, setRequesterIdentifier] = useState(user?.identifier || '');
  const [sessionInfo, setSessionInfo] = useState('Senin, Sesi 1 (08:30 – 10:30 WIB)');
  const [priority, setPriority] = useState<ServiceRequest['priority']>('P2 – Tinggi');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [storageWarning, setStorageWarning] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<ServiceRequest | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requesterName.trim() || !requesterIdentifier.trim() || !notes.trim()) {
      setError('Mohon lengkapi Nama Pemohon, NPM/NIDN/ID, dan Keterangan Kebutuhan Layanan.');
      return;
    }

    const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

    let existing: ServiceRequest[] = INITIAL_SERVICE_REQUESTS;
    try {
      const saved = localStorage.getItem(REQUEST_STORAGE_KEY);
      if (saved) existing = JSON.parse(saved);
    } catch {
      existing = INITIAL_SERVICE_REQUESTS;
    }

    const newReq: ServiceRequest = {
      id: nextSequentialId('REQ-2026', existing),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      requesterName: requesterName.trim(),
      requesterRole,
      requesterIdentifier: requesterIdentifier.trim(),
      sessionInfo: sessionInfo.trim(),
      priority,
      notes: notes.trim(),
      status: 'Diajukan',
      createdAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      handlerNote: 'Menunggu verifikasi Asisten Laboratorium (Level 1).',
    };

    try {
      localStorage.setItem(REQUEST_STORAGE_KEY, JSON.stringify([newReq, ...existing]));
    } catch {
      setStorageWarning(true);
    }

    setSubmittedRequest(newReq);
    setError('');
    setNotes('');
  };

  return (
    <div className="space-y-8 pb-8">
      <header className="flex flex-col gap-5 border-b border-[#D9DCE2] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-700">
            Portal F4112 <span className="px-1.5 text-[#A0A4AD]">/</span> Permintaan layanan
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-[#11131A] sm:text-4xl">
            Ajukan layanan
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#565C68]">
            Pilih layanan yang sesuai, lalu ceritakan kebutuhan atau kendala Anda agar tim lab dapat menindaklanjuti dengan tepat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
          {EXTERNAL_LINKS.serviceRequestFormUrl ? (
            <a
              href={EXTERNAL_LINKS.serviceRequestFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5] hover:text-[#3730A3]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Formulir alternatif
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-[#565C68]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Mode lokal · tersimpan di browser ini
            </span>
          )}
          {!user && (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 border-l border-[#D9DCE2] pl-4 font-semibold text-[#11131A] hover:text-indigo-700"
            >
              <User className="h-3.5 w-3.5" />
              Masuk
            </Link>
          )}
        </div>
      </header>

      {storageWarning && (
        <div role="alert" className="flex items-center gap-2 border-l-2 border-amber-500 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Penyimpanan lokal browser penuh atau diblokir. Pengajuan hanya tersimpan sementara di tab ini.</span>
        </div>
      )}

      {submittedRequest && (
        <div role="status" className="flex flex-col justify-between gap-4 border-l-2 border-emerald-600 bg-emerald-50 px-5 py-4 text-emerald-950 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-display text-sm font-semibold">
                Pengajuan tercatat · {submittedRequest.id}
              </p>
              <p className="mt-1 text-xs text-emerald-900">
                {submittedRequest.serviceId} · {submittedRequest.requesterName} ({submittedRequest.requesterRole})
              </p>
            </div>
          </div>
          <Link
            to={`/lacak?kode=${encodeURIComponent(submittedRequest.id)}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-900 hover:text-emerald-700"
          >
            <span>Lacak pengajuan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-8">
        <form
          onSubmit={handleSubmit}
          aria-label="Formulir permintaan layanan"
          className="border border-[#D9DCE2] bg-white"
          noValidate
        >
          <section aria-labelledby="request-step-1" className="border-b border-[#E5E7EB] px-5 py-6 sm:px-7">
            <div className="mb-5 flex items-start gap-4">
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-indigo-700">01</span>
              <div>
                <h2 id="request-step-1" className="text-sm font-semibold text-[#11131A]">Layanan dan pemohon</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#656B77]">Tentukan layanan, lalu isi identitas untuk verifikasi.</p>
              </div>
            </div>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)]">
              <div>
                <label htmlFor="service-id" className="mb-1.5 block text-xs font-semibold text-[#343945]">
                  Layanan <span className="text-rose-700">*</span>
                </label>
                <select id="service-id" value={serviceId} onChange={(e) => setServiceId(e.target.value)} className={controlClassName}>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>{s.id} — {s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="requester-role" className="mb-1.5 block text-xs font-semibold text-[#343945]">Peran pemohon</label>
                <select id="requester-role" value={requesterRole} onChange={(e) => setRequesterRole(e.target.value as UserRole)} className={controlClassName}>
                  <option value="mahasiswa">Mahasiswa</option>
                  <option value="dosen">Dosen</option>
                  <option value="staf">Staf Laboratorium</option>
                  <option value="asisten">Asisten Laboratorium</option>
                </select>
              </div>
              <div>
                <label htmlFor="requester-name" className="mb-1.5 block text-xs font-semibold text-[#343945]">
                  Nama lengkap <span className="text-rose-700">*</span>
                </label>
                <input
                  id="requester-name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(error && !requesterName.trim())}
                  value={requesterName}
                  onChange={(e) => setRequesterName(e.target.value)}
                  placeholder="Nama sesuai identitas kampus"
                  className={controlClassName}
                />
              </div>
              <div>
                <label htmlFor="requester-identifier" className="mb-1.5 block text-xs font-semibold text-[#343945]">
                  NPM / NIDN / ID petugas <span className="text-rose-700">*</span>
                </label>
                <input
                  id="requester-identifier"
                  type="text"
                  required
                  aria-invalid={Boolean(error && !requesterIdentifier.trim())}
                  value={requesterIdentifier}
                  onChange={(e) => setRequesterIdentifier(e.target.value)}
                  placeholder="Masukkan nomor identitas"
                  className={controlClassName}
                />
              </div>
            </div>
          </section>

          <section aria-labelledby="request-step-2" className="border-b border-[#E5E7EB] px-5 py-6 sm:px-7">
            <div className="mb-5 flex items-start gap-4">
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-indigo-700">02</span>
              <div>
                <h2 id="request-step-2" className="text-sm font-semibold text-[#11131A]">Jadwal dan urgensi</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#656B77]">Bantu tim lab memahami kapan layanan dibutuhkan.</p>
              </div>
            </div>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <div>
                <label htmlFor="session-info" className="mb-1.5 block text-xs font-semibold text-[#343945]">Jadwal / sesi praktikum</label>
                <input
                  id="session-info"
                  type="text"
                  value={sessionInfo}
                  onChange={(e) => setSessionInfo(e.target.value)}
                  className={controlClassName}
                />
              </div>
              <div>
                <label htmlFor="request-priority" className="mb-1.5 block text-xs font-semibold text-[#343945]">
                  Prioritas
                </label>
                <select id="request-priority" value={priority} onChange={(e) => setPriority(e.target.value as ServiceRequest['priority'])} className={controlClassName}>
                  <option value="P1 – Kritis">P1 — Kritis (ujian / gangguan massal)</option>
                  <option value="P2 – Tinggi">P2 — Tinggi (praktikum terjadwal)</option>
                  <option value="P3 – Sedang">P3 — Sedang (aplikasi / jaringan)</option>
                  <option value="P4 – Rendah">P4 — Rendah (instalasi / umum)</option>
                </select>
              </div>
            </div>
          </section>

          <section aria-labelledby="request-step-3" className="px-5 py-6 sm:px-7">
            <div className="mb-5 flex items-start gap-4">
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-indigo-700">03</span>
              <div>
                <h2 id="request-step-3" className="text-sm font-semibold text-[#11131A]">Jelaskan kebutuhan</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#656B77]">Sertakan detail yang membantu tim menyiapkan tindak lanjut.</p>
              </div>
            </div>
            <label htmlFor="request-notes" className="mb-1.5 block text-xs font-semibold text-[#343945]">
              Keterangan <span className="text-rose-700">*</span>
            </label>
            <textarea
              id="request-notes"
              rows={4}
              required
              aria-invalid={Boolean(error && !notes.trim())}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: 30 PC untuk ujian, mata kuliah dan jadwal; atau nama aplikasi dan kendala yang muncul."
              className="min-h-32 w-full resize-y rounded-[3px] border border-[#D6D9E0] bg-white px-3.5 py-3 text-[13px] leading-relaxed text-[#171923] placeholder:text-[#858A96] transition-colors hover:border-[#AEB3BE] focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
            />
            <p className="mt-2 text-[11px] text-[#737986]">Jangan cantumkan kata sandi atau data sensitif di kolom ini.</p>
          </section>

          {error && (
            <div id="request-error" role="alert" className="mx-5 mb-5 flex items-center gap-2 border-l-2 border-rose-700 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-900 sm:mx-7">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-[#E5E7EB] bg-[#FAFAFB] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="text-[11px] leading-relaxed text-[#656B77]">
              {EXTERNAL_LINKS.serviceRequestFormUrl ? 'Pengajuan dicatat di portal ini.' : 'Pengajuan tersimpan di browser yang digunakan.'}
            </p>
            <div className="flex items-center justify-end gap-4">
            <Link
              to="/panduan"
              className="text-xs font-semibold text-[#565C68] hover:text-[#11131A]"
            >
              Panduan
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 border border-[#11131A] bg-[#11131A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#3730A3] hover:bg-[#3730A3]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Kirim pengajuan</span>
            </button>
            </div>
          </div>
        </form>

        <aside className="border-t-2 border-[#11131A] bg-[#ECEEF2] px-5 py-5 sm:px-6 lg:sticky lg:top-24">
          {(() => {
            const svc = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
            return (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#565C68]">Ringkasan layanan</p>
                    <span className="font-mono text-[11px] font-semibold text-indigo-700">{svc.id}</span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-[#11131A]">{svc.name}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#565C68]">{svc.shortDescription}</p>
                </div>
                <div className="border-t border-[#D4D7DE] pt-4">
                  <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#565C68]">
                    <Clock3 className="h-3.5 w-3.5" />
                    Jam operasional
                  </p>
                  <p className="text-xs leading-relaxed text-[#252833]">{svc.operatingHours}</p>
                </div>
                <div className="border-t border-[#D4D7DE] pt-4">
                  <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#565C68]">
                    <User className="h-3.5 w-3.5" />
                    Jalur dukungan
                  </p>
                  <p className="text-xs leading-relaxed text-[#252833]">{svc.supportInfo}</p>
                </div>
                <Link
                  to={`/services/${svc.id}`}
                  className="inline-flex items-center gap-1.5 border-t border-[#D4D7DE] pt-4 text-xs font-semibold text-indigo-800 hover:text-indigo-950"
                >
                  Detail layanan
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })()}
        </aside>
      </div>
    </div>
  );
};
