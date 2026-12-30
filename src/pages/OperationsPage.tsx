import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Megaphone,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  PlusCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES } from '../data/labData';
import {
  ANNOUNCEMENTS_STORAGE_KEY,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_MAINTENANCE_TASKS,
  INITIAL_PROBLEMS,
  MAINTENANCE_STORAGE_KEY,
  PROBLEMS_STORAGE_KEY,
  daysUntilDue,
  loadJson,
  saveJson,
} from '../data/itsmData';
import type { LabAnnouncement, MaintenanceTask, ProblemRecord } from '../data/itsmData';
import { useAuth } from '../context/useAuth';
import { nextSequentialId } from '../utils/nextId';

type TabKey = 'pengumuman' | 'perawatan' | 'masalah';

export const OperationsPage: React.FC = () => {
  const { canManageStatus } = useAuth();
  const [tab, setTab] = useState<TabKey>('pengumuman');

  const [announcements, setAnnouncements] = useState<LabAnnouncement[]>(() =>
    loadJson(ANNOUNCEMENTS_STORAGE_KEY, INITIAL_ANNOUNCEMENTS)
  );
  const [tasks, setTasks] = useState<MaintenanceTask[]>(() =>
    loadJson(MAINTENANCE_STORAGE_KEY, INITIAL_MAINTENANCE_TASKS)
  );
  const [problems, setProblems] = useState<ProblemRecord[]>(() =>
    loadJson(PROBLEMS_STORAGE_KEY, INITIAL_PROBLEMS)
  );

  // Form pengumuman
  const [annKind, setAnnKind] = useState<LabAnnouncement['kind']>('gangguan');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annService, setAnnService] = useState('LAB-02');

  // Form masalah
  const [probTitle, setProbTitle] = useState('');
  const [probTarget, setProbTarget] = useState('');
  const [probCause, setProbCause] = useState('');
  const [probWorkaround, setProbWorkaround] = useState('');
  const [probFix, setProbFix] = useState('');

  const updateAnnouncements = (next: LabAnnouncement[]) => {
    setAnnouncements(next);
    saveJson(ANNOUNCEMENTS_STORAGE_KEY, next);
  };

  const updateTasks = (next: MaintenanceTask[]) => {
    setTasks(next);
    saveJson(MAINTENANCE_STORAGE_KEY, next);
  };

  const updateProblems = (next: ProblemRecord[]) => {
    setProblems(next);
    saveJson(PROBLEMS_STORAGE_KEY, next);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    const item: LabAnnouncement = {
      id: Math.max(0, ...announcements.map((a) => a.id)) + 1,
      kind: annKind,
      title: annTitle.trim(),
      body: annBody.trim(),
      serviceId: annService || undefined,
      createdAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      affectedCount: 0,
    };
    updateAnnouncements([item, ...announcements]);
    setAnnTitle('');
    setAnnBody('');
  };

  const markAffected = (id: number) => {
    updateAnnouncements(
      announcements.map((a) =>
        a.id === id && !a.userMarkedAffected
          ? { ...a, affectedCount: a.affectedCount + 1, userMarkedAffected: true }
          : a
      )
    );
  };

  const resolveAnnouncement = (id: number) => {
    updateAnnouncements(
      announcements.map((a) =>
        a.id === id
          ? {
              ...a,
              resolvedAt: new Date().toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              }),
              resolution: 'Layanan kembali normal.',
            }
          : a
      )
    );
  };

  const completeMaintenance = (id: number) => {
    const today = new Date().toISOString().slice(0, 10);
    updateTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, lastDoneISO: today, lastNote: `Diselesaikan pada ${today}` }
          : t
      )
    );
  };

  const handleAddProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!probTitle.trim()) return;
    const rec: ProblemRecord = {
      id: nextSequentialId('MSL', problems),
      title: probTitle.trim(),
      target: probTarget.trim() || 'Umum Lab F4112',
      rootCause: probCause.trim() || 'Belum diketahui',
      workaround: probWorkaround.trim() || '-',
      permanentFix: probFix.trim() || '-',
      status: probCause.trim() ? 'Penyebab Diketahui' : 'Diselidiki',
      updatedAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    updateProblems([rec, ...problems]);
    setProbTitle('');
    setProbTarget('');
    setProbCause('');
    setProbWorkaround('');
    setProbFix('');
  };

  const resolveProblem = (id: string) => {
    updateProblems(
      problems.map((p) => (p.id === id ? { ...p, status: 'Tuntas' } : p))
    );
  };

  const activeAnnouncements = announcements.filter((a) => !a.resolvedAt);
  const pastAnnouncements = announcements.filter((a) => !!a.resolvedAt);
  const overdueCount = tasks.filter((t) => daysUntilDue(t) < 0).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Operasional ITSM • Lab F4112
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Pengumuman, Perawatan &amp; Masalah
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pantau gangguan massal, jadwal perawatan preventif, dan analisis akar masalah berulang (`MSL-*`).
          </p>
        </div>

        {canManageStatus ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DCFCE7] text-[#14532D] text-xs font-semibold self-start">
            <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
            Mode Pengelola Aktif
          </span>
        ) : (
          <Link
            to="/login"
            className="text-xs font-semibold text-[#2563EB] hover:underline self-start"
          >
            Masuk sebagai Staf / Asisten untuk mengelola →
          </Link>
        )}
      </div>

      {/* Tab Navigasi */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('pengumuman')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'pengumuman' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Pengumuman ({activeAnnouncements.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('perawatan')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'perawatan' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>Jadwal Perawatan {overdueCount > 0 ? `(${overdueCount} terlambat)` : ''}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('masalah')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'masalah' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Masalah Berulang ({problems.filter((p) => p.status !== 'Tuntas').length})</span>
        </button>
      </div>

      {/* TAB 1: PENGUMUMAN */}
      {tab === 'pengumuman' && (
        <div className="space-y-6">
          {canManageStatus && (
            <form
              onSubmit={handleAddAnnouncement}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                Buat Pengumuman Baru
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={annKind}
                  onChange={(e) => setAnnKind(e.target.value as LabAnnouncement['kind'])}
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                >
                  <option value="gangguan">Gangguan Massal</option>
                  <option value="rawat">Perawatan Terjadwal</option>
                  <option value="info">Info Umum</option>
                </select>
                <select
                  value={annService}
                  onChange={(e) => setAnnService(e.target.value)}
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                >
                  <option value="">Semua / Tidak spesifik layanan</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id} - {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="Judul pengumuman (mis. Jaringan LAN terputus sementara)"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
              />
              <textarea
                rows={2}
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                placeholder="Penjelasan untuk pengguna dan estimasi pemulihan..."
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Tampilkan Pengumuman</span>
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeAnnouncements.length > 0 ? (
              activeAnnouncements.map((a) => (
                <article
                  key={a.id}
                  className={`bg-white rounded-xl border p-5 shadow-sm space-y-3 ${
                    a.kind === 'gangguan' ? 'border-[#FCA5A5]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        a.kind === 'gangguan'
                          ? 'bg-[#FEE2E2] text-[#DC2626]'
                          : a.kind === 'rawat'
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-[#DBEAFE] text-[#2563EB]'
                      }`}
                    >
                      {a.kind === 'gangguan' ? 'Gangguan Massal' : a.kind === 'rawat' ? 'Perawatan' : 'Info'}
                    </span>
                    <span className="text-xs text-slate-500">{a.createdAt}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{a.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{a.body}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    {a.kind === 'gangguan' ? (
                      a.userMarkedAffected ? (
                        <span className="text-xs font-semibold text-[#16A34A]">
                          Tercatat ({a.affectedCount} pengguna terdampak)
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => markAffected(a.id)}
                          className="px-3 py-1.5 rounded-lg bg-[#FEF3C7] text-[#B45309] text-xs font-semibold hover:bg-[#FDE68A]"
                        >
                          Saya juga terdampak ({a.affectedCount})
                        </button>
                      )
                    ) : (
                      <span className="text-xs text-slate-500">
                        {a.serviceId ? `Layanan: ${a.serviceId}` : 'Umum'}
                      </span>
                    )}

                    {canManageStatus && (
                      <button
                        type="button"
                        onClick={() => resolveAnnouncement(a.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB]"
                      >
                        {a.kind === 'gangguan' ? 'Nyatakan Pulih' : 'Akhiri'}
                      </button>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                Tidak ada pengumuman aktif. Seluruh layanan berjalan normal.
              </div>
            )}
          </div>

          {pastAnnouncements.length > 0 && (
            <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h2 className="font-display text-base font-bold text-[#0B1F3A]">Riwayat Pengumuman</h2>
              <ul className="divide-y divide-slate-100 text-sm">
                {pastAnnouncements.map((a) => (
                  <li key={a.id} className="py-2.5 flex flex-wrap justify-between gap-2">
                    <span className="font-medium text-slate-700">{a.title}</span>
                    <span className="text-xs text-slate-500">
                      Selesai: {a.resolvedAt} • {a.affectedCount} terdampak
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: JADWAL PERAWATAN */}
      {tab === 'perawatan' && (
        <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-200">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Jadwal Perawatan Preventif (Usulan)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Interval dan tanggal terakhir merupakan contoh awal karena survei belum mencatat jadwal perawatan resmi.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Pekerjaan</th>
                  <th className="px-5 py-3">Interval</th>
                  <th className="px-5 py-3">Terakhir</th>
                  <th className="px-5 py-3">Berikutnya</th>
                  {canManageStatus && <th className="px-5 py-3 text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[...tasks]
                  .sort((a, b) => daysUntilDue(a) - daysUntilDue(b))
                  .map((t) => {
                    const left = daysUntilDue(t);
                    return (
                      <tr key={t.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5 font-medium text-[#0B1F3A]">
                          {t.name}
                          {t.lastNote && (
                            <span className="block text-xs font-normal text-slate-500">
                              {t.lastNote}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                          {t.intervalDays} hari
                        </td>
                        <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                          {t.lastDoneISO}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          {left < 0 ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
                              <Clock className="w-3.5 h-3.5" />
                              Terlambat {-left} hari
                            </span>
                          ) : left === 0 ? (
                            <span className="text-xs font-bold text-[#B45309]">Hari ini</span>
                          ) : (
                            <span className="text-xs text-slate-600">{left} hari lagi</span>
                          )}
                        </td>
                        {canManageStatus && (
                          <td className="px-5 py-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => completeMaintenance(t.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#DCFCE7] text-[#14532D] hover:bg-[#BBF7D0] text-xs font-semibold"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Catat Selesai
                            </button>
                          </td>
                        )}
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: MASALAH BERULANG */}
      {tab === 'masalah' && (
        <div className="space-y-6">
          {canManageStatus && (
            <form
              onSubmit={handleAddProblem}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                Catat Masalah Berulang (`MSL-*`)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={probTitle}
                  onChange={(e) => setProbTitle(e.target.value)}
                  placeholder="Judul masalah berulang"
                  required
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                />
                <input
                  type="text"
                  value={probTarget}
                  onChange={(e) => setProbTarget(e.target.value)}
                  placeholder="PC / perangkat terkait (mis. Unit 29)"
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={probCause}
                  onChange={(e) => setProbCause(e.target.value)}
                  placeholder="Penyebab dasar (akar masalah)"
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                />
                <input
                  type="text"
                  value={probWorkaround}
                  onChange={(e) => setProbWorkaround(e.target.value)}
                  placeholder="Solusi sementara"
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                />
                <input
                  type="text"
                  value={probFix}
                  onChange={(e) => setProbFix(e.target.value)}
                  placeholder="Solusi permanen"
                  className="px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Simpan Catatan Masalah</span>
              </button>
            </form>
          )}

          <div className="space-y-4">
            {problems.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#DBEAFE] text-[#1E3A8A]">
                      {p.id}
                    </span>
                    <span className="text-xs text-slate-500">{p.target}</span>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      p.status === 'Tuntas'
                        ? 'bg-[#DCFCE7] text-[#16A34A]'
                        : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{p.title}</h3>
                <dl className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <dt className="font-semibold text-slate-500">Penyebab Dasar</dt>
                    <dd className="text-slate-700 mt-0.5">{p.rootCause}</dd>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <dt className="font-semibold text-slate-500">Solusi Sementara</dt>
                    <dd className="text-slate-700 mt-0.5">{p.workaround}</dd>
                  </div>
                  <div className="p-3 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE]">
                    <dt className="font-semibold text-[#1E3A8A]">Solusi Permanen</dt>
                    <dd className="text-[#1E40AF] mt-0.5">{p.permanentFix}</dd>
                  </div>
                </dl>
                {canManageStatus && p.status !== 'Tuntas' && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => resolveProblem(p.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB]"
                    >
                      Tandai Tuntas
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
