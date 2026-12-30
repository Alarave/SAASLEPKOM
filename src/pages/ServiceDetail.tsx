import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Headphones,
  CheckCircle2,
  XCircle,
  PlusCircle,
  AlertCircle,
  Users,
  Info,
  SearchX,
  ChevronDown,
} from 'lucide-react';
import { SERVICES, SURVEY_METADATA } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

export const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const currentIndex = SERVICES.findIndex((s) => s.id === serviceId);
  const service = currentIndex >= 0 ? SERVICES[currentIndex] : null;

  if (!service) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-4">
        <SearchX className="w-10 h-10 text-slate-400 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-[#0B1F3A]">
          Layanan tidak ditemukan
        </h1>
        <p className="text-sm text-slate-600">
          Kode layanan <code className="font-mono font-semibold">{serviceId}</code> tidak terdaftar pada Katalog Layanan F4112 (LAB-01 s.d. LAB-06).
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Layanan</span>
        </Link>
      </div>
    );
  }

  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService = currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;
  const helpdeskLink =
    service.id === 'LAB-01'
      ? '/helpdesk?category=Perangkat%20Keras%20Komputer'
      : '/helpdesk';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0B1F3A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Layanan</span>
        </Link>

        {/* Pengalih Satu per Satu */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SERVICES.map((s) => (
            <Link
              key={s.id}
              to={`/services/${s.id}`}
              className={`px-2.5 py-1 rounded font-mono text-xs font-semibold transition-colors ${
                s.id === service.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {s.id}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Konten Utama Kiri */}
        <div className="lg:col-span-8 space-y-6">
          {/* Ringkasan Layanan */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded bg-[#DBEAFE] text-[#1E3A8A]">
                  {service.id}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {service.category}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]">
                Target waktu layanan
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              {service.name}
            </h1>
            <p className="text-sm font-medium text-[#2563EB]">{service.overview}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{service.fullDescription}</p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to={`/ajukan?service=${service.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Ajukan Layanan Ini</span>
              </Link>
              <Link
                to={helpdeskLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors"
              >
                <AlertCircle className="w-4 h-4 text-[#DC2626]" />
                <span>Laporkan Gangguan</span>
              </Link>
            </div>
          </section>

          {service.id === 'LAB-01' && (
            <section className="overflow-hidden rounded-xl border border-[#DDE3F2] bg-white shadow-sm">
              <div className="border-b border-[#E7EAF2] px-5 py-4 sm:px-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F46E5]">
                  Panduan pemilihan layanan
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-[#101828]">
                  Apakah LAB-01 sesuai kebutuhan Anda?
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Gunakan layanan ini untuk menyiapkan komputer lab bagi praktikum, ujian, atau sertifikasi LSP.
                  Layanan mencakup unit PC dan periferal di ruang F4112.
                </p>
              </div>

              <div className="grid md:grid-cols-2">
                <div className="space-y-3 px-5 py-4 sm:px-6">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Cantumkan saat mengajukan
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                      <span>Jenis kegiatan dan mata kuliah atau nama ujian/sertifikasi.</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                      <span>Tanggal, sesi, dan perkiraan jumlah peserta atau komputer yang dibutuhkan.</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                      <span>Jika melaporkan kendala, sebutkan nomor/lokasi PC serta gejala yang terlihat.</span>
                    </li>
                  </ul>
                  <p className="border-l-2 border-[#4F46E5] bg-[#F5F6FF] px-3 py-2 text-xs leading-relaxed text-slate-700">
                    Kapasitas usulan saat ini maksimal {SURVEY_METADATA.maxPractitionersPerSession} praktikan per sesi.
                    Masukkan kebutuhan khusus pada kolom keterangan.
                  </p>
                </div>

                <div className="border-t border-[#E7EAF2] bg-[#F8FAFC] px-5 py-4 md:border-l md:border-t-0 sm:px-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Kondisi perangkat terakhir
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Baseline survei {SURVEY_METADATA.surveyDate}
                      </p>
                    </div>
                    <StatusBadge status={service.status} label={service.statusLabel} />
                  </div>
                  <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200">
                    <div className="pr-2">
                      <p className="font-display text-2xl font-bold text-[#101828]">
                        {SURVEY_METADATA.availableComputers}
                        <span className="text-sm font-medium text-slate-500">/{SURVEY_METADATA.totalComputers}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] leading-tight text-slate-500">PC siap pakai</p>
                    </div>
                    <div className="px-3">
                      <p className="font-display text-2xl font-bold text-amber-700">
                        {SURVEY_METADATA.unavailableComputers}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-tight text-slate-500">PC tidak aktif</p>
                    </div>
                    <div className="pl-3">
                      <p className="font-display text-2xl font-bold text-slate-700">0</p>
                      <p className="mt-0.5 text-[11px] leading-tight text-slate-500">PC cadangan</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-600">
                    Angka ini merupakan hasil survei, bukan ketersediaan real-time. Untuk komputer bermasalah,
                    buat laporan Helpdesk agar teknisi dapat menindaklanjuti unitnya.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* SLA Layanan - Langsung di Bawah Deskripsi Layanan */}
          <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#2563EB]" />
                <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                  SLA Layanan {service.id}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]">
                <Info className="w-3.5 h-3.5" />
                Target waktu per prioritas
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Prioritas</th>
                    <th className="px-5 py-3">Kondisi</th>
                    <th className="px-5 py-3">Target Respons</th>
                    <th className="px-5 py-3">Target Penyelesaian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {service.slaItems.map((sla) => (
                    <tr key={sla.priority} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${sla.badgeClass}`}
                        >
                          {sla.priority}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">{sla.condition}</td>
                      <td className="px-5 py-3.5 font-semibold text-[#0B1F3A] whitespace-nowrap">
                        {sla.responseTime}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[#2563EB] whitespace-nowrap">
                        {sla.resolutionTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Cakupan Layanan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h2 className="font-display text-base font-bold text-[#16A34A] flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5" />
                <span>Termasuk dalam Layanan</span>
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                {service.inScope.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h2 className="font-display text-base font-bold text-[#DC2626] flex items-center gap-2">
                <XCircle className="w-4.5 h-4.5" />
                <span>Tidak Termasuk</span>
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                {service.outOfScope.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Bagian Sekunder: Informasi Teknis Pengelola (Data Survei) */}
          <details className="bg-white rounded-xl border border-slate-200 shadow-sm group">
            <summary className="px-6 py-4 cursor-pointer flex items-center justify-between gap-3 list-none hover:bg-slate-50 rounded-xl transition-colors">
              <div className="flex items-center gap-2.5">
                <StatusBadge status={service.status} label={service.statusLabel} />
                <span className="font-display text-sm font-bold text-[#0B1F3A]">
                  Informasi Teknis Pengelola (Data Survei &amp; Audit)
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180" />
            </summary>

            <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-5 text-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Kondisi Saat Ini</p>
                  <p className="text-slate-700 leading-relaxed">{service.currentCondition}</p>
                </div>
                <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] space-y-1">
                  <p className="text-xs font-semibold text-[#1E3A8A] uppercase">Rekomendasi Perbaikan</p>
                  <ul className="list-disc pl-4 text-[#1E40AF] space-y-1">
                    {service.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
                  Item Konfigurasi (CI)
                </p>
                <ul className="list-disc pl-5 text-slate-700 space-y-1">
                  {service.configurationItems.map((ci, idx) => (
                    <li key={idx}>{ci}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
                  Ketergantungan Layanan
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.dependencies.map((dep, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700"
                    >
                      {dep}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-2.5">Indikator KPI</th>
                      <th className="px-4 py-2.5">Baseline (Survei)</th>
                      <th className="px-4 py-2.5">Target Penyelesaian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {service.kpi.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-medium text-[#0B1F3A]">{item.metric}</td>
                        <td className="px-4 py-2.5 text-slate-600">{item.baseline}</td>
                        <td className="px-4 py-2.5 text-[#2563EB] font-medium">{item.target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </details>

          {/* Navigasi Layanan Sebelumnya / Berikutnya */}
          <div className="flex items-center justify-between gap-4 pt-2">
            {prevService ? (
              <Link
                to={`/services/${prevService.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-xs font-semibold text-[#0B1F3A] shadow-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#2563EB]" />
                <span>Sebelumnya: {prevService.id}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextService && (
              <Link
                to={`/services/${nextService.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-xs font-semibold text-[#0B1F3A] shadow-sm transition-colors"
              >
                <span>Berikutnya: {nextService.id}</span>
                <ArrowRight className="w-4 h-4 text-[#2563EB]" />
              </Link>
            )}
          </div>
        </div>

        {/* Panel Informasi Kanan */}
        <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Informasi Layanan</h2>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              {service.id}
            </span>
          </div>

          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>Pengguna yang Berhak</span>
              </dt>
              <dd className="text-slate-700 mt-0.5">{service.eligibleUsers}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Jam Layanan</span>
              </dt>
              <dd className="text-slate-700 mt-0.5">{service.operatingHours}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Cara Mengajukan</dt>
              <dd className="text-slate-700 mt-0.5">{service.requestChannel}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5" />
                <span>Dukungan</span>
              </dt>
              <dd className="text-slate-700 mt-0.5">{service.supportInfo}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Pemilik Layanan</dt>
              <dd className="text-[#0B1F3A] font-medium mt-0.5">{service.owner}</dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            <Link
              to={`/ajukan?service=${service.id}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Ajukan {service.id}</span>
            </Link>
            <Link
              to={helpdeskLink}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Laporkan Gangguan {service.id}</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
