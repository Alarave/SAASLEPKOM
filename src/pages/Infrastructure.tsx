import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, MonitorOff, Server, Search, X, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import {
  INFRASTRUCTURE_INVENTORY,
  IT_ASSET_SUMMARY,
  KEY_IT_ASSETS,
  SURVEY_METADATA,
} from '../data/labData';
import type { ItAssetRecord } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

const availabilityChartData = [
  { name: 'Tersedia (Menyala)', count: SURVEY_METADATA.availableComputers, color: '#2A6F66' },
  { name: 'Tidak Tersedia (Mati)', count: SURVEY_METADATA.unavailableComputers, color: '#C8553D' },
];

export const Infrastructure: React.FC = () => {
  const [pcFilter, setPcFilter] = useState<'all' | 'available' | 'unavailable'>('all');
  const [selectedUnit, setSelectedUnit] = useState<{ idx: number; available: boolean } | null>(null);
  const [assetSearch, setAssetSearch] = useState('');
  const [assetStatusFilter, setAssetStatusFilter] = useState<'semua' | 'aktif' | 'tidak aktif'>('semua');
  const [selectedAsset, setSelectedAsset] = useState<ItAssetRecord | null>(null);

  useEffect(() => {
    if (!selectedAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAsset]);

  const units = Array.from({ length: SURVEY_METADATA.totalComputers }, (_, i) => ({
    idx: i + 1,
    available: i < SURVEY_METADATA.availableComputers,
  }));

  const visibleUnits = units.filter((u) => {
    if (pcFilter === 'available') return u.available;
    if (pcFilter === 'unavailable') return !u.available;
    return true;
  });

  const filteredAssets = useMemo(() => {
    const q = assetSearch.toLowerCase().trim();
    return KEY_IT_ASSETS.filter((asset) => {
      const matchStatus =
        assetStatusFilter === 'semua' || asset.status === assetStatusFilter;
      const matchQuery =
        !q ||
        asset.id.toLowerCase().includes(q) ||
        asset.name.toLowerCase().includes(q) ||
        asset.category.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [assetSearch, assetStatusFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Item Konfigurasi &amp; Pemantauan Aset
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Infrastruktur Laboratorium
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Inventaris perangkat keras, jaringan, fasilitas ruang, dan visualisasi ketersediaan 46 unit PC (Survei {SURVEY_METADATA.surveyDate}).
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-lg bg-[#DBEAFE] text-[#1E3A8A] text-xs font-semibold">
          Ketersediaan: {SURVEY_METADATA.availableComputers}/{SURVEY_METADATA.totalComputers} PC ({SURVEY_METADATA.availabilityRate}%)
        </div>
      </div>

      {/* Kartu Inventaris Infrastruktur */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {INFRASTRUCTURE_INVENTORY.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">{item.name}</span>
              <StatusBadge status={item.status} label={item.status} />
            </div>
            <p className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {item.count} <span className="text-xs font-normal text-slate-500">Unit</span>
            </p>
            <p className="text-xs text-slate-500">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* Grafik Ketersediaan Komputer */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Server className="w-5 h-5 text-[#2563EB]" />
              <span>Grafik Ketersediaan Komputer</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan unit PC menyala (37) dan unit PC mati (9) dari total 46 unit.
            </p>
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={availabilityChartData} layout="vertical" margin={{ left: 20, right: 30 }}>
              <XAxis type="number" domain={[0, 46]} tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => [`${v} Unit`, 'Jumlah']} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={28}>
                {availabilityChartData.map((entry, idx) => (
                  <Cell key={`bar-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Visualisasi interaktif proporsi 46 PC */}
      <section className="inventory-map-panel overflow-hidden border border-[#E8DDC8] bg-[#F9F1DC] p-5 sm:p-7">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-300">
              F4112 / Snapshot survei
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#28231F] sm:text-2xl">
                Model 3D ketersediaan komputer
              </h2>
              <span className="border border-[#4A3B32]/20 px-2 py-1 font-mono text-[10px] text-[#70665E]">
                {SURVEY_METADATA.totalComputers} UNIT
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#70665E]">
              Representasi proporsi status dari survei {SURVEY_METADATA.surveyDate}; bukan denah meja atau pemetaan fisik perangkat.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 xl:justify-end">
            <button
              type="button"
              onClick={() => setPcFilter('all')}
              className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                pcFilter === 'all' ? 'border-[#4A3B32] bg-[#FDFDF7] text-[#28231F]' : 'border-[#4A3B32]/20 text-[#70665E] hover:border-[#4A3B32]/50 hover:text-[#28231F]'
              }`}
            >
              Semua ({SURVEY_METADATA.totalComputers})
            </button>
            <button
              type="button"
              onClick={() => setPcFilter('available')}
              className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                pcFilter === 'available'
                  ? 'border-[#2A6F66] bg-[#A8D0C8] text-[#20564F]'
                  : 'border-[#2A6F66]/30 text-[#2A6F66] hover:border-[#2A6F66]/60'
              }`}
            >
              Tersedia ({SURVEY_METADATA.availableComputers})
            </button>
            <button
              type="button"
              onClick={() => setPcFilter('unavailable')}
              className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                pcFilter === 'unavailable'
                  ? 'border-[#C8553D] bg-[#F9E2DC] text-[#A84431]'
                  : 'border-[#C8553D]/30 text-[#A84431] hover:border-[#C8553D]/60'
              }`}
            >
              Tidak tersedia ({SURVEY_METADATA.unavailableComputers})
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#4A3B32]/15 py-3 text-[11px] text-[#70665E]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 bg-[#2A6F66]" />
            Tersedia saat survei
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 bg-[#C8553D]" />
            Tidak tersedia saat survei
          </span>
          <span className="font-mono text-[#70665E]">Pilih unit untuk detail</span>
        </div>

        <div className="pc-map-stage relative isolate mt-4 overflow-hidden border border-[#E8DDC8] bg-[#FDF8E8] px-3 py-8 sm:px-6 sm:py-10">
          <div className="pc-map-floor" aria-hidden="true" />
          <div className="pc-map-grid relative grid grid-cols-5 gap-x-2 gap-y-3 sm:grid-cols-8 sm:gap-x-3 md:grid-cols-10 lg:grid-cols-12">
            {visibleUnits.map((u) => {
              const unitLabel = `#${u.idx < 10 ? `0${u.idx}` : u.idx}`;
              const statusLabel = u.available ? 'Tersedia saat survei' : 'Tidak tersedia saat survei';
              return (
                <button
                  key={u.idx}
                  type="button"
                  onClick={() => setSelectedUnit(u)}
                  aria-label={`Unit representatif ${unitLabel}, ${statusLabel}`}
                  aria-pressed={selectedUnit?.idx === u.idx}
                  className={`pc-unit-tile relative flex min-h-[66px] flex-col items-center justify-center gap-1 border px-1 py-2 text-center transition-colors ${
                    u.available
                      ? 'border-[#BBD9D2] bg-[#E1F0EC] text-[#2A6F66] shadow-[0_2px_0_rgba(42,111,102,0.14),0_5px_12px_rgba(74,59,50,0.08)] hover:border-[#2A6F66]'
                      : 'border-[#E9B7AA] bg-[#F9E2DC] text-[#A84431] shadow-[0_2px_0_rgba(168,68,49,0.12),0_5px_12px_rgba(74,59,50,0.08)] hover:border-[#C8553D]'
                  } ${
                    selectedUnit?.idx === u.idx
                      ? 'z-10 ring-2 ring-[#C8553D] ring-offset-2 ring-offset-[#FDF8E8]'
                      : ''
                  }`}
                >
                  <span className={`grid h-7 w-9 place-items-center border ${
                    u.available ? 'border-[#2A6F66]/25 bg-white/65' : 'border-[#C8553D]/25 bg-white/65'
                  }`}>
                    {u.available ? (
                      <Monitor className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <MonitorOff className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono text-[10px] font-semibold">{unitLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 border border-[#E8DDC8] bg-[#FDFDF7] p-4 sm:flex-row sm:items-center sm:px-5">
          <div>
            <p className="text-sm font-semibold text-[#28231F]">
              {selectedUnit
                ? `Unit Representatif #${selectedUnit.idx < 10 ? `0${selectedUnit.idx}` : selectedUnit.idx} — ${
                    selectedUnit.available ? 'Tersedia (Menyala)' : 'Tidak Tersedia (Mati)'
                  }`
                : 'Distribusi status unit'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#70665E]">
              {selectedUnit
                ? selectedUnit.available
                  ? `Tercatat tersedia pada survei ${SURVEY_METADATA.surveyDate}. Nomor ini representatif, bukan lokasi meja fisik.`
                  : `Termasuk unit tidak tersedia pada survei ${SURVEY_METADATA.surveyDate}; nomor fisik belum diverifikasi.`
                : `Pilih tile untuk melihat status. ${SURVEY_METADATA.availableComputers} tersedia dan ${SURVEY_METADATA.unavailableComputers} tidak tersedia pada survei.`}
            </p>
          </div>
          <Link
            to="/helpdesk"
            className="inline-flex shrink-0 items-center justify-center border border-[#C8553D]/50 px-3.5 py-2.5 text-xs font-semibold text-[#A84431] transition-colors hover:border-[#C8553D] hover:bg-[#F9E2DC]"
          >
            Laporkan gangguan
          </Link>
        </div>
      </section>

      {/* Ringkasan Klasifikasi Aset IT */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#2563EB]" />
              <span>Ringkasan Klasifikasi Aset IT (Ruang F4112)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Estimasi total keseluruhan aset teknologi informasi (tidak termasuk furnitur, AC, dan kelistrikan gedung).
            </p>
            <p className="text-[11px] text-amber-700 mt-1">
              * {IT_ASSET_SUMMARY.valuationNote}
            </p>
          </div>
          <div className="px-3.5 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold">
            Total Estimasi: {IT_ASSET_SUMMARY.totalValueFormatted}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {IT_ASSET_SUMMARY.categories.map((cat) => (
            <div
              key={cat.category}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-bold text-[#0B1F3A]">{cat.category}</p>
                <StatusBadge status={cat.status} label={cat.status} />
              </div>
              <p className="font-display text-lg font-bold text-[#2563EB]">{cat.value}</p>
              <div className="text-xs text-slate-600 flex justify-between">
                <span>{cat.types}</span>
                <span>{cat.units}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daftar Inventaris Aset IT */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Daftar Inventaris Aset Teknologi Informasi (IT)
            </h2>
            <p className="text-xs text-slate-500">
              Laboratorium Komputer LEPKOM / LSP — Ruang F4112 • Total Nilai Aset IT:{' '}
              <strong className="text-[#0B1F3A]">{IT_ASSET_SUMMARY.totalValueFormatted}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={assetSearch}
                onChange={(e) => setAssetSearch(e.target.value)}
                placeholder="Cari ID / nama aset..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            {(['semua', 'aktif', 'tidak aktif'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setAssetStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  assetStatusFilter === st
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
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3">ID Aset</th>
                <th className="px-5 py-3">Nama Aset</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Nilai Aset</th>
                <th className="px-5 py-3">Pemeliharaan Terakhir</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                <tr
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3 font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
                    {asset.id}
                  </td>
                  <td className="px-5 py-3 font-medium text-[#0B1F3A]">{asset.name}</td>
                  <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{asset.category}</td>
                  <td className="px-5 py-3 text-slate-700 font-medium whitespace-nowrap">
                    {asset.value}
                  </td>
                  <td className="px-5 py-3 text-slate-500 whitespace-nowrap">
                    {asset.lastMaintenance}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge
                      status={asset.status === 'aktif' ? 'Baik' : 'Kritis'}
                      label={asset.status === 'aktif' ? 'Aktif' : 'Tidak Aktif'}
                    />
                  </td>
                </tr>
              ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center space-y-3">
                    <p className="text-sm text-slate-500">
                      Tidak ada aset TI yang sesuai dengan filter atau kata kunci pencarian.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setAssetSearch('');
                        setAssetStatusFilter('semua');
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B1F3A]"
                    >
                      Reset Filter
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal Detail Aset */}
      {selectedAsset && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedAsset(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-slate-100 gap-3">
              <div>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {selectedAsset.id}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] mt-0.5">
                  {selectedAsset.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                aria-label="Tutup detail aset"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Kategori</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedAsset.category}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Lokasi</dt>
                <dd className="font-medium text-slate-700">Ruang F4112 (Universitas Gunadarma)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Estimasi Nilai Aset</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedAsset.value}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Pemeliharaan Terakhir</dt>
                <dd className="text-slate-700">{selectedAsset.lastMaintenance}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Status Operasional</dt>
                <dd>
                  <StatusBadge
                    status={selectedAsset.status === 'aktif' ? 'Baik' : 'Kritis'}
                    label={selectedAsset.status === 'aktif' ? 'Aktif' : 'Tidak Aktif'}
                  />
                </dd>
              </div>
            </dl>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Link
                to="/helpdesk"
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Laporkan Aset Ini
              </Link>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
