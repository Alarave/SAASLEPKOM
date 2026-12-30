import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  AppWindow,
  Building2,
  CalendarDays,
  Check,
  CircleHelp,
  Clock3,
  Headphones,
  Monitor,
  Network,
  Plus,
  Search,
  Server,
  ShieldAlert,
} from 'lucide-react';
import { SERVICES, SURVEY_METADATA } from '../data/labData';
import type { HealthStatus, ServiceItem } from '../data/labData';
import { getCurrentSession } from '../utils/labSchedule';
import labInteriorImage from '../assets/lab-interior-illustration.jpg';

const iconMap: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Monitor,
  Network,
  AppWindow,
  ShieldAlert,
  Headphones,
  Building2,
};

const statusStyles: Record<HealthStatus, string> = {
  Normal: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  Baik: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  Peringatan: 'bg-amber-50 text-amber-800 ring-amber-600/10',
  Kritis: 'bg-rose-50 text-rose-700 ring-rose-600/10',
};

const categoryStyles: Record<ServiceItem['category'], string> = {
  Infrastruktur: 'bg-indigo-50 text-indigo-700',
  Jaringan: 'bg-sky-50 text-sky-700',
  Aplikasi: 'bg-violet-50 text-violet-700',
  Keamanan: 'bg-rose-50 text-rose-700',
  'Pengguna Akhir': 'bg-amber-50 text-amber-800',
};

const quickStarts = [
  {
    title: 'Siapkan komputer untuk sesi',
    description: 'Ajukan persiapan PC untuk praktikum, ujian, atau sertifikasi.',
    to: '/services/LAB-01',
    icon: Monitor,
    label: 'LAB-01',
    tone: 'bg-indigo-50 text-indigo-700',
  },
  {
    title: 'Laporkan PC bermasalah',
    description: 'Sertakan nomor unit dan gejala yang terlihat saat kejadian.',
    to: '/helpdesk?category=Perangkat%20Keras%20Komputer',
    icon: Headphones,
    label: 'HELPDESK',
    tone: 'bg-amber-50 text-amber-800',
  },
  {
    title: 'Kendala jaringan atau VM',
    description: 'Laporkan masalah LAN, internet, atau akses VMLepkom.',
    to: '/services/LAB-02',
    icon: Network,
    label: 'LAB-02',
    tone: 'bg-sky-50 text-sky-700',
  },
  {
    title: 'Butuh software atau akun',
    description: 'Lihat cakupan instalasi aplikasi praktikum dan akses akun.',
    to: '/services/LAB-03',
    icon: AppWindow,
    label: 'LAB-03',
    tone: 'bg-violet-50 text-violet-700',
  },
];

export const Dashboard: React.FC = () => {
  const sessionInfo = getCurrentSession();

  return (
    <div className="space-y-10 pb-8">
      <section className="editorial-dashboard-hero relative isolate overflow-hidden rounded-[24px] text-white">
        <div className="hero-grid-pattern absolute inset-0 -z-10 opacity-40" />

        <div className="grid gap-10 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-12">
          <div className="dashboard-hero-copy max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2A6F66]" />
              LABORATORIUM KOMPUTER F4112
            </div>
            <h1 className="mt-6 max-w-xl font-display text-[2.55rem] font-semibold leading-[1.05] tracking-[-0.055em] text-[#28231F] sm:text-5xl lg:text-[3.6rem]">
              Layanan lab yang tepat untuk kebutuhan Anda.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#70665E] sm:text-base">
              Temukan dukungan komputer, jaringan, aplikasi, keamanan, dan fasilitas ruang—dengan cakupan layanan dan jalur pengajuan yang jelas.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/ajukan"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#C8553D] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A84431]"
              >
                <Plus className="h-4 w-4" />
                Ajukan kebutuhan
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#4A3B32]/30 bg-transparent px-4 py-3 text-sm font-semibold text-[#4A3B32] transition-colors hover:bg-[#F2D06B]"
              >
                Jelajahi layanan
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#70665E]">
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-3.5 w-3.5" />
                Senin–Sabtu · 07:30–21:00 WIB
              </span>
              <span className="inline-flex items-center gap-2">
                <Server className="h-3.5 w-3.5" />
                6 layanan terdefinisi
              </span>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[490px] overflow-hidden rounded-[12px] border border-white/10 bg-[#1B1C24]">
            <div className="aspect-video overflow-hidden bg-[#1B1C24]">
              <img
                src={labInteriorImage}
                alt="Ilustrasi interior laboratorium komputer dengan deretan PC dan proyektor"
                width={1672}
                height={941}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-4 sm:px-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-white">Gambaran ruang komputer</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-white/55">
                    Ilustrasi, bukan foto kondisi aktual F4112.
                  </p>
                </div>
                <span className="shrink-0 border border-white/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/65">
                  Ilustrasi
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-3">
                <div className="pr-2">
                  <p className="text-[9px] uppercase tracking-wide text-white/45">Siap saat survei</p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {SURVEY_METADATA.availableComputers}
                    <span className="ml-1 text-[10px] font-normal text-white/45">/ {SURVEY_METADATA.totalComputers}</span>
                  </p>
                </div>
                <div className="px-3">
                  <p className="text-[9px] uppercase tracking-wide text-white/45">Perlu cek</p>
                  <p className="mt-1 font-display text-base font-semibold text-rose-200">
                    {SURVEY_METADATA.unavailableComputers}
                    <span className="ml-1 text-[10px] font-normal text-white/45">unit</span>
                  </p>
                </div>
                <div className="pl-3">
                  <p className="text-[9px] uppercase tracking-wide text-white/45">Tersedia</p>
                  <p className="mt-1 font-display text-base font-semibold text-emerald-200">
                    {SURVEY_METADATA.availabilityRate.toFixed(1).replace('.', ',')}%
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[9px] leading-relaxed text-white/40">
                Data survei {SURVEY_METADATA.surveyDate} · {SURVEY_METADATA.documentVersion} · bukan pemantauan langsung.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="quick-start-title" className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600">Mulai dari kebutuhan</p>
            <h2 id="quick-start-title" className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#101117] sm:text-3xl">
              Apa yang ingin Anda selesaikan?
            </h2>
          </div>
          <Link to="/panduan" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900">
            Lihat panduan pengajuan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickStarts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex min-h-[166px] flex-col rounded-[14px] border border-[#E2E5EA] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-[0_12px_30px_rgba(16,17,23,0.07)]"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-10 w-10 place-items-center rounded-[11px] ${item.tone}`}>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-mono text-[10px] font-semibold tracking-wide text-[#858A96]">{item.label}</span>
                </div>
                <span className="mt-5 flex items-center justify-between gap-2 text-sm font-semibold text-[#171923]">
                  {item.title}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA1AB] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                </span>
                <span className="mt-1.5 text-xs leading-relaxed text-[#707582]">{item.description}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="service-catalog-title" className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600">Katalog F4112</p>
            <h2 id="service-catalog-title" className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#101117] sm:text-3xl">
              Layanan dengan cakupan yang jelas.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#707582]">
              Buka detail untuk melihat siapa yang dapat mengajukan, apa yang termasuk, dan bagaimana permintaan ditangani.
            </p>
          </div>
          <Link to="/services" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900">
            Semua layanan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="group flex min-h-[220px] flex-col rounded-[14px] border border-[#E2E5EA] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-[0_12px_30px_rgba(16,17,23,0.07)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-[11px] ${categoryStyles[service.category]}`}>
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${statusStyles[service.status]}`}>
                    {service.statusLabel}
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-wide text-indigo-600">{service.id}</span>
                  <span className="h-1 w-1 rounded-full bg-[#C4C7CE]" />
                  <span className="text-[10px] font-medium text-[#858A96]">{service.category}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#171923] group-hover:text-indigo-700">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#707582]">{service.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
                  Lihat cakupan layanan <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[18px] border border-[#E2E5EA] bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600">Alur permintaan</p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#101117] sm:text-2xl">
                Dari kebutuhan ke tindak lanjut.
              </h2>
            </div>
            <span className="hidden h-10 w-10 place-items-center rounded-[11px] bg-indigo-50 text-indigo-700 sm:grid">
              <Check className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {[
              { number: '01', title: 'Pilih layanan', text: 'Gunakan kebutuhan atau gejala untuk menemukan jalur yang sesuai.' },
              { number: '02', title: 'Lengkapi konteks', text: 'Sertakan sesi, unit, aplikasi, atau kendala yang relevan.' },
              { number: '03', title: 'Pantau tindak lanjut', text: 'Simpan nomor pengajuan untuk mengecek status penanganan.' },
            ].map((step) => (
              <div key={step.number} className="border-t border-[#E8E9ED] pt-4">
                <span className="font-mono text-[11px] font-semibold text-indigo-600">{step.number}</span>
                <h3 className="mt-2 text-sm font-semibold text-[#171923]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#707582]">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link to="/ajukan" className="inline-flex items-center gap-2 rounded-[9px] bg-[#101117] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700">
              Ajukan layanan <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link to="/lacak" className="inline-flex items-center gap-2 rounded-[9px] border border-[#E2E5EA] px-4 py-2.5 text-xs font-semibold text-[#30333D] transition-colors hover:bg-[#F4F5F7]">
              <Search className="h-3.5 w-3.5" />
              Lacak pengajuan
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[18px] bg-[#E9E9F8] p-6 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-700">Informasi operasional</p>
            <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#171923] sm:text-2xl">
              Sebelum datang ke lab.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5E70]">
              Periksa jadwal sesi dan kapasitas ruang. Informasi ini adalah panduan operasional, bukan reservasi otomatis.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex items-start gap-3 rounded-[12px] border border-white/80 bg-white/70 p-3.5">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div>
                <p className="text-xs font-semibold text-[#171923]">{SURVEY_METADATA.operatingHours}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#707582]">{sessionInfo.scheduleName} · kapasitas sampai {SURVEY_METADATA.maxPractitionersPerSession} praktikan per sesi.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-[12px] border border-white/80 bg-white/70 p-3.5">
              <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
              <div>
                <p className="text-xs font-semibold text-[#171923]">{sessionInfo.label}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#707582]">Jam sesi mengikuti jadwal lab; konfirmasi ketersediaan kepada pengelola.</p>
              </div>
            </div>
          </div>
          <Link to="/faq" className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-800 hover:text-indigo-950">
            Baca FAQ layanan <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
