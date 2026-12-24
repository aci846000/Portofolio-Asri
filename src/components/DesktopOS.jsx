import React, { useState, useRef, lazy, Suspense } from 'react';
import {
  Wifi,
  ArrowUpRight,
  X,
  Folder,
  FileText,
  Palette,
  User,
  Mail,
  Instagram,
  Github,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import AvatarIllustration from './AvatarIllustration';
import {
  LANGUAGES_WEB,
  TOOLS_LIST,
  CORE_FRAMEWORKS,
  TechTile,
} from './TechBadgeGrid';
import { SquircleIcon, TikTokIcon } from './AppIcons';
import { useWibClock } from './StatusBar';
import { profileData, socialLinks } from '../data/portfolioData';
const ProjectsApp = lazy(() => import('./apps/ProjectsApp'));
const CertificatesApp = lazy(() => import('./apps/CertificatesApp'));
const HobbiesApp = lazy(() => import('./apps/HobbiesApp'));
const AboutModal = lazy(() => import('./apps/AboutModal'));
const ContactModal = lazy(() => import('./apps/ContactModal'));
const CVModal = lazy(() => import('./apps/CVModal'));

function CalendarWidget() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(viewDate);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayNames = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;

  return (
    <div className="w-full px-1 py-1 text-white select-none">
      <div className="flex items-center justify-between gap-1 mb-2.5">
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          aria-label="Bulan sebelumnya"
          className="p-0.5 text-[#F9D5E5]/80 hover:text-white transition-colors shrink-0"
        >
          <ChevronLeft className="w-3.5 h-3.5 stroke-[1.75]" />
        </button>
        <span className="whitespace-nowrap text-[10.5px] xl:text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#FDE8F0] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          aria-label="Bulan berikutnya"
          className="p-0.5 text-[#F9D5E5]/80 hover:text-white transition-colors shrink-0"
        >
          <ChevronRight className="w-3.5 h-3.5 stroke-[1.75]" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center text-[9.5px] xl:text-[10px]">
        {dayNames.map((d, i) => (
          <span
            key={i}
            className="font-medium text-[#F5B8CE]/85 tracking-wider drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
          >
            {d}
          </span>
        ))}
        {cells.map((day, idx) => {
          const isToday = isCurrentMonth && day === today.getDate();
          return (
            <span
              key={idx}
              className={`mx-auto w-[22px] h-[22px] xl:w-6 xl:h-6 flex items-center justify-center rounded-full tabular-nums text-[10.5px] xl:text-[11px] transition-colors ${day === null
                ? ''
                : isToday
                  ? 'bg-[#F7B2C9] text-[#3B1826] font-semibold shadow-sm'
                  : 'text-[#FFF5F8]/90 hover:bg-white/15 font-normal desktop-label'
                }`}
            >
              {day ?? ''}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function DesktopOS({
  activeApp,
  setActiveApp,
  batterySaver,
  onBatteryClick,
  onExternalLink,
  onShowToast,
}) {
  const timeWIB = useWibClock();
  const [hoveredDockIdx, setHoveredDockIdx] = useState(null);
  const [dockMouseX, setDockMouseX] = useState(null);
  const dockItemRefs = useRef([]);

  const desktopIcons = [
    { id: 'project', label: 'Project', type: 'internal', useMacNative: true },
    { id: 'sertifikat', label: 'Sertifikat', type: 'internal', useMacNative: true },
    {
      id: 'cv',
      label: 'CV.pdf',
      type: 'internal',
      useMacNative: true,
    },
    { id: 'instagram', label: 'Instagram', type: 'external', link: socialLinks.instagram },
    { id: 'tiktok', label: 'TikTok', type: 'external', link: socialLinks.tiktok },
    { id: 'github', label: 'GitHub', type: 'external', link: socialLinks.github },
  ];

  const dockItems = [
    { id: 'hobi', label: 'Hobi', type: 'internal' },
    { id: 'about', label: 'Tentang', type: 'internal' },
    { id: 'contact', label: 'Gmail', type: 'external', link: socialLinks.gmail },
    { divider: true },
    { id: 'linkedin', label: 'LinkedIn', type: 'external', link: socialLinks.linkedin },
  ];

  const windowTitles = {
    project: 'Project — Karya Web & Sistem',
    sertifikat: 'Sertifikat — Kredensial & Pelatihan',
    hobi: 'Hobi — Sisi Kreatif & Musik',
    about: 'Tentang Saya — Profil & CV',
    contact: 'Kontak — Mari Berkolaborasi',
    cv: 'CV.pdf — Format ATS (A4)',
  };

  const finderFavorites = [
    { id: 'project', label: 'Project', icon: Folder, color: 'text-[#0A84FF]' },
    { id: 'sertifikat', label: 'Sertifikat', icon: FileText, color: 'text-[#34C759]' },
    { id: 'hobi', label: 'Hobi', icon: Palette, color: 'text-[#FF9F0A]' },
    { id: 'about', label: 'Tentang Saya', icon: User, color: 'text-[#5E5CE6]' },
    { id: 'contact', label: 'Gmail', icon: Mail, color: 'text-[#EA4335]' },
  ];

  const finderLinks = [
    { id: 'instagram', label: 'Instagram', icon: Instagram, link: socialLinks.instagram },
    { id: 'tiktok', label: 'TikTok', icon: TikTokIcon, link: socialLinks.tiktok },
    { id: 'github', label: 'GitHub', icon: Github, link: socialLinks.github },
    { id: 'linkedin', label: 'LinkedIn', icon: ArrowUpRight, link: socialLinks.linkedin },
    {
      id: 'cv',
      label: 'CV.pdf',
      icon: FileText,
      isInternal: true,
    },
  ];

  return (
    <div className="hidden md:flex flex-col h-[100dvh] w-full bg-macos-wallpaper relative overflow-hidden select-none">
      {/* Darkening Overlay (keeps wallpaper sharp while lowering brightness) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#120917]/55"
      />
      {/* macOS Translucent Menu Bar */}
      <header className="relative z-30 h-7 px-4 bg-black/25 backdrop-blur-xl border-b border-white/10 flex items-center justify-between text-[12px] text-white">
        <div className="flex items-center gap-4">
          <span className="font-bold tracking-tight text-[13px]">ASRI.</span>
          <nav className="flex items-center gap-3.5 text-white/80 font-medium">
            <button
              type="button"
              onClick={() => setActiveApp(null)}
              className="font-semibold text-white"
            >
              Finder
            </button>
            <button
              type="button"
              onClick={() => setActiveApp('project')}
              className="hover:text-white transition-colors"
            >
              Project
            </button>
            <button
              type="button"
              onClick={() => setActiveApp('sertifikat')}
              className="hover:text-white transition-colors"
            >
              Sertifikat
            </button>
            <button
              type="button"
              onClick={() => setActiveApp('hobi')}
              className="hover:text-white transition-colors"
            >
              Hobi
            </button>
            <button
              type="button"
              onClick={() => setActiveApp('about')}
              className="hover:text-white transition-colors"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => onExternalLink(socialLinks.gmail)}
              className="hover:text-white transition-colors"
            >
              Gmail
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3 font-medium">
          <Wifi className="w-3.5 h-3.5 text-white/90" />
          <span className="text-[12px] font-medium tabular-nums">
            {timeWIB} WIB
          </span>
        </div>
      </header>

      {/* Main Desktop Workspace */}
      <div className="relative flex-1 flex flex-wrap lg:flex-nowrap items-start justify-between gap-4 lg:gap-6 px-5 md:px-6 lg:px-12 pt-6 md:pt-8 lg:pt-10 pb-24 overflow-y-auto lg:overflow-hidden">
        {/* Left Hero & Tech Stack Unified (Languages, Tools, Frameworks kept together, borderless over wallpaper) */}
        <div className="order-1 w-full md:w-[320px] lg:w-full lg:max-w-[380px] xl:max-w-[420px] flex flex-col shrink-0">
          <div className="flex items-center gap-4">
            <div className="avatar-shine-sweep rounded-full overflow-hidden ring-2 ring-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.4)] shrink-0">
              <AvatarIllustration size="hero-lg" shape="circle" className="border-0" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-white/80 desktop-label">
                {profileData.name}
              </p>
              <h1 className="text-[30px] lg:text-[40px] font-bold tracking-tight text-white leading-[1.08] mt-1 desktop-label">
                {profileData.role}
              </h1>
              <p className="text-[13px] text-white/85 mt-1.5 desktop-label">
                {profileData.education} · {profileData.location}
              </p>
            </div>
          </div>

          <p className="mt-4 text-[11.5px] text-white/65 desktop-label">
            Tip: klik ikon di sebelah kanan, atau gunakan Dock di bawah.
          </p>

          {/* Tech Stack Icon Rows */}
          <div className="mt-6 flex flex-col gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-wider uppercase text-white/65 mb-2 desktop-label">
                LANGUAGES &amp; WEB
              </p>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES_WEB.map((item) => (
                  <div
                    key={item.name}
                    className="transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <TechTile item={item} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-wider uppercase text-white/65 mb-2 desktop-label">
                TOOLS
              </p>
              <div className="flex flex-wrap gap-2">
                {TOOLS_LIST.map((item) => (
                  <div
                    key={item.name}
                    className="transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <TechTile item={item} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-wider uppercase text-white/65 mb-2 desktop-label">
                FRAMEWORKS &amp; STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_FRAMEWORKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Buka ${item.name}`}
                    className={`os-press cursor-pointer w-9 h-9 rounded-[10px] bg-gradient-to-b ${item.gradient} shadow-sm ring-1 ring-white/20 flex items-center justify-center text-white font-bold ${item.small ? 'text-[8.5px]' : 'text-[11px]'
                      } select-none transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105`}
                  >
                    {item.render ? item.render() : item.short}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Staggered Bento Collage: Top-Right on Tablet, Center on Desktop */}
        <div className="order-2 lg:order-2 grid grid-cols-[1fr_1.22fr_1fr] gap-2 lg:gap-2.5 xl:gap-3.5 w-full md:w-[375px] lg:w-[440px] xl:w-[520px] shrink-0 self-start items-start">
          {/* Kolom 1: Kotak Besar 1 + 2 Kotak Setengah + Persegi Panjang 2 + Kotak Besar 4 */}
          <div className="flex flex-col gap-2.5 xl:gap-3">
            {/* Kotak Besar 1 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[0]?.imageUrl
                ? 'rounded-[20px] shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
                : 'aspect-square ios-dark-widget rounded-[20px]'
                }`}
            >
              {profileData.desktopPhotos?.[0]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[0].imageUrl}
                  alt="Widget Foto 1"
                  className="w-full h-auto block"
                />
              )}
            </div>

            {/* 2 Kotak Setengah Ukuran Kotak Besar */}
            <div className="grid grid-cols-2 gap-2.5">
              <div
                className={`w-full overflow-hidden ${profileData.desktopPhotos?.[1]?.imageUrl
                  ? 'rounded-[14px] shadow-[0_6px_18px_rgba(0,0,0,0.28)]'
                  : 'aspect-square ios-dark-widget rounded-[14px]'
                  }`}
              >
                {profileData.desktopPhotos?.[1]?.imageUrl && (
                  <img
                    src={profileData.desktopPhotos[1].imageUrl}
                    alt="Widget Foto 2"
                    className="w-full h-auto block"
                  />
                )}
              </div>
              <div
                className={`w-full overflow-hidden ${profileData.desktopPhotos?.[2]?.imageUrl
                  ? 'rounded-[14px] shadow-[0_6px_18px_rgba(0,0,0,0.28)]'
                  : 'aspect-square ios-dark-widget rounded-[14px]'
                  }`}
              >
                {profileData.desktopPhotos?.[2]?.imageUrl && (
                  <img
                    src={profileData.desktopPhotos[2].imageUrl}
                    alt="Widget Foto 3"
                    className="w-full h-auto block"
                  />
                )}
              </div>
            </div>

            {/* Kotak Persegi Panjang 2 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[7]?.imageUrl
                ? 'rounded-[16px] shadow-[0_8px_22px_rgba(0,0,0,0.28)]'
                : 'h-12 xl:h-14 ios-dark-widget rounded-[16px]'
                }`}
            >
              {profileData.desktopPhotos?.[7]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[7].imageUrl}
                  alt="Widget Persegi Panjang 2"
                  className="w-full h-auto block"
                />
              )}
            </div>

            {/* Kotak Besar 4 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[5]?.imageUrl
                ? 'rounded-[20px] shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
                : 'aspect-square ios-dark-widget rounded-[20px]'
                }`}
            >
              {profileData.desktopPhotos?.[5]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[5].imageUrl}
                  alt="Widget Foto 6"
                  className="w-full h-auto block"
                />
              )}
            </div>
          </div>

          {/* Kolom 2: Kalender Pink Tanpa Kotak + Kotak Besar 3 */}
          <div className="flex flex-col gap-2.5 xl:gap-3">
            <CalendarWidget />

            {/* Kotak Besar 3 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[4]?.imageUrl
                ? 'rounded-[20px] shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
                : 'aspect-square ios-dark-widget rounded-[20px]'
                }`}
            >
              {profileData.desktopPhotos?.[4]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[4].imageUrl}
                  alt="Widget Foto 5"
                  className="w-full h-auto block"
                />
              )}
            </div>
          </div>

          {/* Kolom 3: Persegi Panjang 1 + Kotak Besar 2 */}
          <div className="flex flex-col gap-2.5 xl:gap-3">
            {/* Kotak Persegi Panjang 1 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[6]?.imageUrl
                ? 'rounded-[16px] shadow-[0_8px_22px_rgba(0,0,0,0.28)]'
                : 'h-12 xl:h-14 ios-dark-widget rounded-[16px]'
                }`}
            >
              {profileData.desktopPhotos?.[6]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[6].imageUrl}
                  alt="Widget Persegi Panjang 1"
                  className="w-full h-auto block"
                />
              )}
            </div>

            {/* Kotak Besar 2 */}
            <div
              className={`w-full overflow-hidden ${profileData.desktopPhotos?.[3]?.imageUrl
                ? 'rounded-[20px] shadow-[0_10px_28px_rgba(0,0,0,0.3)]'
                : 'aspect-square ios-dark-widget rounded-[20px]'
                }`}
            >
              {profileData.desktopPhotos?.[3]?.imageUrl && (
                <img
                  src={profileData.desktopPhotos[3].imageUrl}
                  alt="Widget Foto 4"
                  className="w-full h-auto block"
                />
              )}
            </div>
          </div>
        </div>

        {/* macOS Desktop Icons: 2 Horizontal Rows at Bottom on Tablet, Right Column on Desktop */}
        <div
          aria-label="Desktop Icons"
          className="order-3 lg:order-3 w-full lg:w-auto grid grid-cols-3 lg:grid-cols-2 gap-x-6 lg:gap-x-7 gap-y-4 lg:gap-y-5 content-start justify-items-center self-start mt-2 lg:-mt-2 shrink-0"
        >
          {desktopIcons.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.type === 'internal') {
                  setActiveApp(item.id);
                } else {
                  onExternalLink(item.link);
                }
              }}
              className="os-press group flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-white/15 transition-colors focus:outline-none"
            >
              <div className="h-[78px] flex items-center justify-center">
                <SquircleIcon
                  appId={item.id}
                  size="desktop"
                  useMacNative={item.useMacNative}
                />
              </div>
              <span className="desktop-label inline-flex items-center gap-0.5 text-[11.5px] font-medium text-white px-1.5 py-0.5 rounded">
                {item.label}
                {item.type === 'external' && (
                  <ArrowUpRight className="w-2.5 h-2.5 text-white/90" />
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Floating White macOS Finder Window Overlay on Desktop */}
        {activeApp && (
          <div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[4px] flex items-center justify-center p-4 md:p-6"
            onClick={() => setActiveApp(null)}
          >
            <div
              className="w-full max-w-[840px] h-[640px] max-h-[84dvh] rounded-2xl bg-white border border-black/[0.12] shadow-[0_28px_75px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.5)] flex overflow-hidden animate-window-open"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Finder Sidebar (Clean White/Light macOS Style) */}
              <aside className="hidden sm:flex flex-col w-[200px] shrink-0 bg-[#F2F2F7] border-r border-black/[0.08] select-none">
                {/* Traffic Lights */}
                <div className="h-12 px-4 flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveApp(null)}
                    aria-label="Tutup jendela"
                    className="group w-3.5 h-3.5 rounded-full bg-[#FF5F57] border border-black/15 flex items-center justify-center"
                  >
                    <X className="w-2 h-2 text-black/60 opacity-0 group-hover:opacity-100" />
                  </button>
                  <span className="w-3.5 h-3.5 rounded-full bg-[#FEBC2E] border border-black/15" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#28C840] border border-black/15" />
                </div>

                {/* Sidebar Groups */}
                <div className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-5">
                  <div>
                    <p className="px-2.5 mb-1.5 text-[10.5px] font-semibold text-[#8E8E93] tracking-wide">
                      Favorites
                    </p>
                    <div className="space-y-0.5">
                      {finderFavorites.map((item) => {
                        const Icon = item.icon;
                        const active = activeApp === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              item.id === 'contact'
                                ? onExternalLink(socialLinks.gmail)
                                : setActiveApp(item.id)
                            }
                            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors ${active
                              ? 'bg-white text-[#1D1D1F] font-semibold shadow-sm'
                              : 'text-[#3A3A3C] font-medium hover:bg-black/[0.04]'
                              }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="px-2.5 mb-1.5 text-[10.5px] font-semibold text-[#8E8E93] tracking-wide">
                      Links
                    </p>
                    <div className="space-y-0.5">
                      {finderLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              item.isInternal ? setActiveApp(item.id) : onExternalLink(item.link)
                            }
                            className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#3A3A3C] hover:bg-black/[0.04] transition-colors"
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <Icon className="w-4 h-4 shrink-0 text-[#6E6E73]" />
                              <span className="truncate">{item.label}</span>
                            </span>
                            <ArrowUpRight className="w-3 h-3 text-[#8E8E93] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Right Main Finder Content */}
              <div className="flex-1 flex flex-col min-w-0 bg-white">
                {/* Finder Toolbar */}
                <div className="h-12 px-4 bg-white border-b border-black/[0.07] flex items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Mobile/Small-tablet Traffic Light fallback */}
                    <button
                      type="button"
                      onClick={() => setActiveApp(null)}
                      aria-label="Tutup jendela"
                      className="sm:hidden w-3.5 h-3.5 rounded-full bg-[#FF5F57] border border-black/15 shrink-0"
                    />
                    <div className="hidden sm:flex items-center gap-1 text-[#8E8E93]">
                      <ChevronLeft className="w-4 h-4" />
                      <ChevronRight className="w-4 h-4 opacity-45" />
                    </div>
                    <Folder className="w-4 h-4 text-[#0A84FF] shrink-0" />
                    <span className="text-[13px] font-semibold text-[#1D1D1F] truncate">
                      {windowTitles[activeApp]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveApp(null)}
                    aria-label="Tutup jendela"
                    className="os-press inline-flex items-center gap-1 rounded-lg border border-black/[0.09] bg-[#F5F5F7] hover:bg-[#E5E5EA] px-2.5 py-1 text-[11.5px] font-medium text-[#1D1D1F] shrink-0 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Tutup</span>
                  </button>
                </div>

                {/* Active App Content (Unchanged Section Content) */}
                <div className="flex-1 flex flex-col overflow-hidden bg-[#F5F5F7]">
                  <Suspense fallback={null}>
                    {activeApp === 'project' && (
                      <ProjectsApp
                        onBack={() => setActiveApp(null)}
                        onShowToast={onShowToast}
                        hideHeader
                      />
                    )}
                    {activeApp === 'sertifikat' && (
                      <CertificatesApp onBack={() => setActiveApp(null)} hideHeader />
                    )}
                    {activeApp === 'hobi' && (
                      <HobbiesApp onBack={() => setActiveApp(null)} hideHeader />
                    )}
                    {activeApp === 'about' && (
                      <AboutModal
                        onBack={() => setActiveApp(null)}
                        onOpenProjects={() => setActiveApp('project')}
                        hideHeader
                      />
                    )}
                    {activeApp === 'contact' && (
                      <ContactModal
                        onBack={() => setActiveApp(null)}
                        onShowToast={onShowToast}
                        onExternalLink={onExternalLink}
                        hideHeader
                      />
                    )}
                    {activeApp === 'cv' && (
                      <CVModal onBack={() => setActiveApp(null)} hideHeader />
                    )}
                  </Suspense>
                </div>

                {/* Bottom Finder Status Bar */}
                <div className="h-7 px-4 bg-white border-t border-black/[0.07] flex items-center justify-between text-[11px] text-[#6E6E73] shrink-0">
                  <span className="truncate">
                    Asri&apos;s Portfolio &rsaquo;{' '}
                    <span className="font-medium text-[#1D1D1F]">
                      {finderFavorites.find((f) => f.id === activeApp)?.label || activeApp}
                    </span>
                  </span>
                  <span>Finder</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* macOS Frosted Bottom Dock with Smooth Continuous Wave Magnification */}
      <div className="relative z-30 pb-3.5 flex justify-center">
        <nav
          aria-label="macOS Dock"
          onMouseMove={(e) => setDockMouseX(e.clientX)}
          onMouseLeave={() => {
            setDockMouseX(null);
            setHoveredDockIdx(null);
          }}
          className="ios-dark-dock !overflow-visible flex items-end gap-2 rounded-[24px] px-3.5 py-2 shadow-os-dock"
        >
          {dockItems.map((item, idx) => {
            if (item.divider) {
              return (
                <div
                  key={`div-${idx}`}
                  className="w-[1px] h-8 bg-black/15 mx-0.5 self-center"
                />
              );
            }
            const isActive = activeApp === item.id;

            let smooth = 0;
            const el = dockItemRefs.current[idx];
            if (dockMouseX !== null && el) {
              const rect = el.getBoundingClientRect();
              const centerX = rect.left + rect.width / 2;
              const dist = Math.abs(dockMouseX - centerX);
              const maxRadius = 115;
              if (dist < maxRadius) {
                const t = 1 - dist / maxRadius;
                smooth = Math.pow(Math.sin((t * Math.PI) / 2), 2);
              }
            }

            const scale = 1 + smooth * 0.45;
            const translateY = -smooth * 10;
            const marginX = smooth * 10;

            return (
              <button
                key={item.id}
                ref={(node) => {
                  dockItemRefs.current[idx] = node;
                }}
                type="button"
                onMouseEnter={() => setHoveredDockIdx(idx)}
                onClick={() => {
                  if (item.type === 'internal') {
                    setActiveApp(item.id);
                  } else {
                    onExternalLink(item.link);
                  }
                }}
                style={{
                  transform: `translateY(${translateY.toFixed(2)}px) scale(${scale.toFixed(3)})`,
                  marginLeft: `${marginX.toFixed(2)}px`,
                  marginRight: `${marginX.toFixed(2)}px`,
                  transition:
                    dockMouseX !== null
                      ? 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1), margin 110ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), margin 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform, margin',
                }}
                className="group relative flex flex-col items-center focus:outline-none origin-bottom"
              >
                {hoveredDockIdx === idx && (
                  <span className="pointer-events-none absolute -top-8 rounded-md bg-[#1D1D1F]/85 backdrop-blur-md border border-white/10 px-2.5 py-0.5 text-[10.5px] font-medium text-white shadow-md whitespace-nowrap">
                    {item.label}
                  </span>
                )}
                <SquircleIcon
                  appId={item.id}
                  size="sm"
                  showExternalBadge={false}
                  useMacNative={item.useMacNative}
                />
                {isActive && (
                  <span className="mt-1 w-1 h-1 rounded-full bg-[#1D1D1F]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
