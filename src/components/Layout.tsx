import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  LayoutDashboard,
  Layers,
  BookOpen,
  Clock,
  HelpCircle,
  SearchCheck,
  Server,
  Headphones,
  ShieldCheck,
  Info,
  Menu,
  X,
  Search,
  ChevronRight,
  ChevronDown,
  PlusCircle,
  LogIn,
  LogOut,
  UserCircle2,
  Megaphone,
} from 'lucide-react';
import { SERVICES, SURVEY_METADATA } from '../data/labData';
import { useAuth } from '../context/useAuth';

interface LayoutProps {
  children: React.ReactNode;
}

const mainNavItems = [
  { to: '/', label: 'Dasbor', icon: LayoutDashboard },
  { to: '/services', label: 'Kategori Layanan', icon: Layers },
  { to: '/panduan', label: 'Panduan Pengajuan', icon: BookOpen },
  { to: '/sla', label: 'SLA & Informasi', icon: Clock },
  { to: '/faq', label: 'FAQ', icon: HelpCircle },
  { to: '/lacak', label: 'Lacak Pengajuan', icon: SearchCheck },
];

const labNavItems = [
  { to: '/infrastructure', label: 'Infrastruktur', icon: Server },
  { to: '/helpdesk', label: 'Helpdesk', icon: Headphones },
  { to: '/operasional', label: 'Pengumuman & Rawat', icon: Megaphone },
  { to: '/security', label: 'Keamanan & Kontinuitas', icon: ShieldCheck },
  { to: '/about', label: 'Tentang Lab', icon: Info },
];

const moreNavItems = [
  ...mainNavItems.slice(2),
  ...labNavItems.filter((item) => item.to !== '/infrastructure' && item.to !== '/helpdesk'),
];

const primaryNavItems = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/services', label: 'Layanan', end: false },
  { to: '/infrastructure', label: 'Infrastruktur', end: false },
  { to: '/helpdesk', label: 'Helpdesk', end: false },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isMoreActive = moreNavItems.some(({ to }) => pathname === to || pathname.startsWith(`${to}/`));

  useEffect(() => {
    if (!mobileOpen && !notifOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, notifOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : '/services');
    setSearchQuery('');
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8E8] text-[#28231F]">
      {/* Sidebar Desktop */}
      <aside className="hidden">
        <div className="h-[68px] px-5 flex items-center gap-3 border-b border-white/[0.06] shrink-0">
          <div className="w-9 h-9 rounded-[10px] bg-[#4F46E5] flex items-center justify-center shadow-[0_8px_24px_rgba(79,70,229,0.35)]">
            <Server className="w-4.5 h-4.5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-[13px] tracking-tight text-white truncate">
              F4112 Workspace
            </p>
            <p className="text-[11px] text-slate-400 font-medium truncate">
              Laboratorium Komputer
            </p>
          </div>
          <ChevronDown className="w-4 h-4 ml-auto text-slate-500" />
        </div>

        {/* Tombol Ajukan Layanan di Sidebar */}
        <div className="px-4 pt-4">
          <Link
            to="/ajukan"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#4F46E5] hover:bg-[#6366F1] text-white text-sm font-semibold transition-colors shadow-[0_8px_24px_rgba(79,70,229,0.22)]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Ajukan Layanan</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Navigasi Utama">
          <p className="px-3.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Layanan Portal
          </p>
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/' || item.to === '/services'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#4F46E5] text-white shadow-[0_6px_18px_rgba(79,70,229,0.22)]'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </NavLink>
            );
          })}

          {/* Daftar Layanan Satu per Satu */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setServicesExpanded(!servicesExpanded)}
              className="w-full px-3.5 py-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              <span>Layanan Satu per Satu</span>
              {servicesExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>

            {servicesExpanded && (
              <div className="mt-1 space-y-0.5">
                {SERVICES.map((svc) => (
                  <NavLink
                    key={svc.id}
                    to={`/services/${svc.id}`}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs transition-all duration-150 ${
                        isActive
                          ? 'bg-[#06B6D4]/20 text-[#06B6D4] font-semibold border border-[#06B6D4]/40'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-white/10 shrink-0">
                      {svc.id}
                    </span>
                    <span className="truncate">{svc.name}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <p className="px-3.5 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Operasional Lab F4112
          </p>
          {labNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#4F46E5] text-white shadow-[0_6px_18px_rgba(79,70,229,0.22)]'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3.5 m-3 rounded-xl bg-white/5 border border-white/10 space-y-1 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
            <span className="text-xs font-semibold text-white">Data Survei</span>
          </div>
          <p className="text-xs text-slate-300">{SURVEY_METADATA.surveyDate}</p>
          <p className="text-[11px] text-slate-400">{SURVEY_METADATA.documentVersion}</p>
        </div>
      </aside>

      {/* Konten Utama */}
      <div className="min-h-screen flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="portal-header sticky top-0 z-30 h-[72px] bg-white/90 backdrop-blur-xl border-b border-[#E2E5EA] px-4 sm:px-6">
          <div className="mx-auto flex h-full w-full max-w-[1240px] items-center gap-3 lg:gap-5">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-[10px] border border-[#E2E5EA] bg-white text-[#0B0D12] hover:bg-[#F4F5F7] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/" className="flex shrink-0 items-center gap-3 text-[#0B0D12]">
              <span className="grid h-9 w-9 place-items-center border border-[#0B0D12] bg-[#0B0D12] font-display text-xs font-bold tracking-tight text-white">
                F4
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-tight">F4112</span>
                <span className="mt-1.5 hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-[#737986] sm:inline">
                  Lab service desk
                </span>
              </span>
            </Link>

            <nav className="hidden flex-1 items-center justify-center gap-5 lg:flex" aria-label="Navigasi utama">
              {primaryNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex h-full items-center pt-px text-[13px] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:transition-transform ${
                      isActive
                        ? 'font-semibold text-[#11131A] after:scale-x-100 after:bg-[#4F46E5]'
                        : 'font-medium text-[#69707D] after:scale-x-0 after:bg-[#4F46E5] hover:text-[#11131A] hover:after:scale-x-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setServicesExpanded(!servicesExpanded)}
                  aria-expanded={servicesExpanded}
                  className={`inline-flex h-full items-center gap-1.5 pt-px text-[13px] transition-colors ${
                    isMoreActive ? 'font-semibold text-[#11131A]' : 'font-medium text-[#69707D] hover:text-[#11131A]'
                  }`}
                >
                  Lainnya
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesExpanded ? 'rotate-180' : ''}`} />
                </button>
                {servicesExpanded && (
                  <div className="absolute right-0 top-full mt-3 w-60 border border-[#E2E5EA] bg-white p-1.5 shadow-[0_8px_24px_rgba(11,13,18,0.10)]">
                    {moreNavItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          onClick={() => setServicesExpanded(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-2.5 px-3 py-2.5 text-[13px] transition-colors ${
                              isActive ? 'bg-[#F4F5F7] font-semibold text-[#0B0D12]' : 'text-[#5B6270] hover:bg-[#F4F5F7] hover:text-[#0B0D12]'
                            }`
                          }
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </NavLink>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>

          <form onSubmit={handleSearch} className="relative hidden w-44 items-center xl:flex 2xl:w-52">
            <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#858A96]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari layanan"
              placeholder="Cari layanan atau ID"
              className="w-full border-0 border-b border-[#D9DCE2] bg-transparent py-2 !pl-9 pr-2 text-xs text-[#11131A] placeholder:text-[#858A96] focus:border-[#4F46E5] focus:bg-transparent focus:shadow-none"
            />
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Tombol Ajukan Layanan */}
            <Link
              to="/ajukan"
              className="inline-flex items-center gap-1.5 border border-[#11131A] bg-[#11131A] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#3730A3] hover:bg-[#3730A3]"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Buat pengajuan</span>
            </Link>

            {/* Login / Profil Peran */}
            {user ? (
              <div className="hidden md:flex items-center gap-2 pl-2.5 pr-1.5 py-1 rounded-lg bg-[#F4F5F7] border border-[#E2E5EA]">
                <UserCircle2 className="w-4 h-4 text-[#4F46E5] shrink-0" />
                <div className="hidden sm:block leading-tight">
                  <p className="text-[11px] font-bold text-[#0B0D12]">{user.name}</p>
                  <p className="text-[10px] font-semibold uppercase text-[#4F46E5]">{user.role}</p>
                </div>
                <Link
                  to="/login"
                  className="px-2 py-1 rounded bg-white text-[11px] font-semibold text-slate-600 hover:text-[#0B1F3A]"
                >
                  Ganti
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Keluar"
                  className="p-1 rounded hover:bg-red-100 text-slate-500 hover:text-[#DC2626]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center px-2 py-2 text-xs font-semibold text-[#5B6270] transition-colors hover:text-[#11131A]"
              >
                <LogIn className="mr-1.5 h-3.5 w-3.5" />
                <span>Masuk</span>
              </Link>
            )}

            {/* Notifikasi */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                aria-label="Ringkasan survei laboratorium"
                className="relative hidden items-center gap-2 border-l border-[#E2E5EA] pl-3 text-[#5B6270] transition-colors hover:text-[#0B0D12] sm:inline-flex"
              >
                <Activity className="h-4 w-4" />
                <span className="hidden text-[11px] font-medium 2xl:inline">Survei lab</span>
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-3 w-80 border border-[#E2E5EA] bg-white p-4 shadow-[0_8px_24px_rgba(11,13,18,0.10)] z-50">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <span className="font-display font-semibold text-sm text-[#0B1F3A]">
                      Ringkasan survei F4112
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {SURVEY_METADATA.surveyDate}
                    </span>
                  </div>
                  <ul className="divide-y divide-slate-100 mt-2 text-xs">
                    <li className="py-2.5">
                      <p className="font-semibold text-[#DC2626]">{SURVEY_METADATA.unavailableComputers} Unit PC Tidak Aktif</p>
                      <p className="text-slate-500 mt-0.5">Kendala Power / Motherboard; belum ada PC cadangan.</p>
                    </li>
                    <li className="py-2.5">
                      <p className="font-semibold text-[#F59E0B]">Windows Firewall Nonaktif</p>
                      <p className="text-slate-500 mt-0.5">Dinonaktifkan demi koneksi Virtual Machine.</p>
                    </li>
                    <li className="py-2.5">
                      <p className="font-semibold text-[#2563EB]">Target respons dan penyelesaian</p>
                      <p className="text-slate-500 mt-0.5">Lihat rincian waktu berdasarkan prioritas gangguan.</p>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        <div
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          className={`lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-20 transition-[opacity,transform] duration-200 ease-out ${
            mobileOpen
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : '-translate-y-2 opacity-0 pointer-events-none'
          }`}
        >
            <div
              className="absolute inset-0 bg-[#0B0D12]/30"
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative max-h-full overflow-y-auto border-b border-[#E2E5EA] bg-white px-4 py-4 text-[#0B0D12] shadow-[0_16px_32px_rgba(11,13,18,0.12)] space-y-1">
            {[...mainNavItems, ...labNavItems].map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/' || item.to === '/services'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-[#EEF2FF] text-[#3730A3]' : 'text-[#5B6270] hover:bg-[#F4F5F7] hover:text-[#0B0D12]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <div className="pt-2 mt-2 border-t border-white/10 space-y-1">
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-[#5B6270]">
                Layanan Satu per Satu
              </p>
              {SERVICES.map((svc) => (
                <NavLink
                  key={svc.id}
                  to={`/services/${svc.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs ${
                      isActive ? 'bg-[#EEF2FF] text-[#3730A3] font-semibold' : 'text-[#5B6270] hover:bg-[#F4F5F7] hover:text-[#0B0D12]'
                    }`
                  }
                >
                  <span className="font-mono font-semibold">{svc.id}</span>
                  <span className="truncate">{svc.name}</span>
                </NavLink>
              ))}
            </div>
            <Link
              to="/ajukan"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4F46E5] px-4 py-3 text-sm font-semibold text-white"
            >
              <PlusCircle className="h-4 w-4" />
              Ajukan Layanan
            </Link>
            {!user && (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#E2E5EA] px-4 py-2.5 text-sm font-semibold text-[#0B0D12]"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Konten Halaman */}
        <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="portal-footer mt-auto border-t border-[#E2E5EA] bg-white px-4 py-7 sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3 text-xs text-[#5B6270] sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl leading-relaxed">
              <strong className="text-[#0B0D12]">F4112 Portal Layanan</strong> — Laboratorium Komputer F4112, Universitas Gunadarma.
            </p>
            <p>Data survei {SURVEY_METADATA.surveyDate} · {SURVEY_METADATA.documentVersion}</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
