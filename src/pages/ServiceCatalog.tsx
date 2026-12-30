import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock3,
  Headphones,
  Monitor,
  Network,
  PlusCircle,
  Search,
  SearchX,
  ShieldAlert,
  TriangleAlert,
} from 'lucide-react';
import { SERVICES } from '../data/labData';
import type { ServiceItem } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

const categories = ['Semua', 'Infrastruktur', 'Jaringan', 'Aplikasi', 'Keamanan', 'Pengguna Akhir'] as const;

const needShortcuts = [
  {
    title: 'Persiapan praktikum atau ujian',
    description: 'Cek kesiapan PC dan ajukan kebutuhan untuk sesi terjadwal.',
    to: '/services/LAB-01',
    icon: Monitor,
  },
  {
    title: 'Satu komputer bermasalah',
    description: 'Laporkan nomor unit dan gejala yang terlihat ke Helpdesk.',
    to: '/helpdesk?category=Perangkat%20Keras%20Komputer',
    icon: TriangleAlert,
  },
  {
    title: 'Jaringan atau VMLepkom',
    description: 'Lihat cakupan LAN, internet, dan akses mesin virtual.',
    to: '/services/LAB-02',
    icon: Network,
  },
  {
    title: 'Software atau akun lab',
    description: 'Periksa software praktikum dan dukungan akses akun.',
    to: '/services/LAB-03',
    icon: AppWindow,
  },
];

const iconMap: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Monitor,
  Network,
  AppWindow,
  ShieldAlert,
  Headphones,
  Building2,
};

export const ServiceCatalog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const searchQuery = searchParams.get('q') || '';

  const setSearchQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredServices = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return SERVICES.filter((service) => {
      const matchesCategory = selectedCategory === 'Semua' || service.category === selectedCategory;
      const searchableText = [
        service.id,
        service.name,
        service.category,
        service.shortDescription,
        service.fullDescription,
        service.overview,
        service.eligibleUsers,
        ...service.inScope,
        ...service.outOfScope,
        ...service.slaItems.map((sla) => sla.condition),
      ].join(' ').toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-8 pb-8">
      <header className="grid gap-6 border-y border-[#E8DDC8] py-7 sm:py-9 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A84431]">
            F4112 / Katalog Layanan
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-[#28231F] sm:text-4xl lg:text-[2.8rem]">
            Komputer, jaringan, aplikasi, dan fasilitas F4112.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#70665E] sm:text-base">
            Periksa siapa yang dapat mengajukan, apa yang ditangani, dan apa yang tidak termasuk sebelum membuat permintaan.
          </p>
        </div>
        <div className="flex items-center gap-4 border-t border-[#D8C8AA] pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          <span className="font-display text-5xl font-bold leading-none text-[#C8553D]">{SERVICES.length}</span>
          <span className="max-w-[12ch] text-xs leading-relaxed text-[#70665E]">
            jenis layanan laboratorium
          </span>
        </div>
      </header>

      <section aria-labelledby="need-shortcuts-title" className="grid gap-5 bg-[#F9F1DC] p-5 sm:p-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A84431]">
            Pilih berdasarkan situasi
          </p>
          <h2 id="need-shortcuts-title" className="mt-2 max-w-xs font-display text-xl font-bold leading-snug text-[#28231F]">
            Situasi yang sedang Anda hadapi
          </h2>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#70665E]">
            Pilih satu situasi untuk membuka rincian layanan atau formulir Helpdesk.
          </p>
        </div>
        <div className="grid gap-x-7 sm:grid-cols-2">
          {needShortcuts.map((shortcut, index) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.title}
                to={shortcut.to}
                className="group flex min-w-0 items-start gap-3 border-t border-[#E8DDC8] py-3.5 transition-colors first:border-t-0 hover:text-[#A84431] sm:first:border-t"
              >
                <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#A87922]">
                  0{index + 1}
                </span>
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#A84431]" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-sm font-semibold text-[#4A3B32] group-hover:text-[#A84431]">
                    {shortcut.title}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#70665E]">
                    {shortcut.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Cari dan filter layanan" className="border-y border-[#E8DDC8] py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A87922]" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari nama, kode, atau kebutuhan"
              aria-label="Cari layanan berdasarkan nama, kode, atau kebutuhan"
              className="w-full border border-[#D8C8AA] bg-[#FDFDF7] py-2.5 !pl-10 pr-3 text-sm text-[#28231F] placeholder:text-[#84776A] focus:border-[#C8553D] focus:bg-white focus:shadow-[0_0_0_1px_#C8553D]"
            />
          </label>
          <p className="text-xs text-[#70665E]" aria-live="polite">
            <span className="font-semibold text-[#4A3B32]">{filteredServices.length}</span>
            {' '}dari {SERVICES.length} layanan
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#4A3B32] bg-[#4A3B32] text-[#FDFDF7]'
                    : 'border-[#D8C8AA] bg-transparent text-[#70665E] hover:border-[#C8553D] hover:bg-[#FBF0CE] hover:text-[#4A3B32]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/laptop|servis/.test(searchQuery.toLowerCase()) && (
        <aside className="flex gap-3 border-l-2 border-[#C8553D] bg-[#F9F1DC] px-4 py-3 text-sm text-[#4A3B32]" role="note">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A84431]" aria-hidden="true" />
          <p>
            <strong>Perangkat pribadi tidak termasuk cakupan.</strong> Layanan ini menangani komputer dan fasilitas milik Laboratorium F4112.
          </p>
        </aside>
      )}

      <section aria-labelledby="service-results-title" className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-[#E8DDC8] pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A84431]">
              Direktori F4112
            </p>
            <h2 id="service-results-title" className="mt-1 font-display text-xl font-bold text-[#28231F] sm:text-2xl">
              {selectedCategory === 'Semua' ? 'Semua layanan' : selectedCategory}
            </h2>
          </div>
          <p className="text-[11px] leading-relaxed text-[#70665E]">
            Buka rincian untuk kondisi, cakupan, dan target tiap layanan.
          </p>
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredServices.map((service) => {
              const Icon = iconMap[service.iconName];
              const firstSla = service.slaItems[0];
              const requestPath = service.id === 'LAB-05' ? '/helpdesk' : `/ajukan?service=${service.id}`;
              const requestLabel = service.id === 'LAB-05' ? 'Buka Helpdesk' : 'Ajukan layanan';

              return (
                <article
                  key={service.id}
                  className="grid overflow-hidden border border-[#E8DDC8] bg-[#FDFDF7] transition-colors hover:border-[#C8553D] sm:grid-cols-[76px_minmax(0,1fr)]"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#E8DDC8] bg-[#F9F1DC] px-4 py-3 sm:flex-col sm:items-start sm:justify-start sm:border-b-0 sm:border-r sm:px-4 sm:py-5">
                    <span className="font-mono text-xs font-bold tracking-wide text-[#A84431]">{service.id}</span>
                    <span className="grid h-9 w-9 place-items-center border border-[#D8C8AA] bg-[#FDFDF7] text-[#A84431]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#70665E]">
                        {service.category}
                      </span>
                      <StatusBadge status={service.status} label={service.statusLabel} />
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#28231F]">
                      <Link to={`/services/${service.id}`} className="hover:text-[#A84431]">
                        {service.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#70665E]">{service.shortDescription}</p>

                    <div className="mt-4 grid gap-3 border-t border-[#E8DDC8] pt-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#84776A]">Untuk</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#4A3B32]">{service.eligibleUsers}</p>
                      </div>
                      {firstSla && (
                        <div className="sm:text-right">
                          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#84776A]">
                            <Clock3 className="h-3 w-3" aria-hidden="true" />
                            Waktu respons
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#4A3B32]">
                            {firstSla.priority} / {firstSla.responseTime}
                          </p>
                        </div>
                      )}
                    </div>

                    {firstSla && (
                      <p className="mt-3 border-l border-[#D8C8AA] pl-3 text-xs leading-relaxed text-[#70665E]">
                        <span className="font-semibold text-[#4A3B32]">Contoh kondisi:</span> {firstSla.condition}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DDC8] pt-4">
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A3B32] hover:text-[#A84431]"
                      >
                        Lihat cakupan layanan <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to={requestPath}
                        className="inline-flex items-center gap-1.5 bg-[#C8553D] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#A84431]"
                      >
                        <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {requestLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#E8DDC8] bg-[#FDFDF7] px-5 py-12 text-center">
            <SearchX className="mx-auto h-8 w-8 text-[#A87922]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#28231F]">Tidak ada layanan yang cocok</h3>
            <p className="mt-1 text-sm text-[#70665E]">Coba kata kunci lain atau tampilkan seluruh kategori.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              className="mt-4 border border-[#4A3B32] px-3 py-2 text-xs font-semibold text-[#4A3B32] transition-colors hover:bg-[#F2D06B]"
            >
              Hapus pencarian dan filter
            </button>
          </div>
        )}

        <p className="border-t border-[#E8DDC8] pt-3 text-[11px] leading-relaxed text-[#70665E]">
          Status kondisi merujuk survei terakhir, bukan pemantauan langsung.
        </p>
      </section>
    </div>
  );
};
