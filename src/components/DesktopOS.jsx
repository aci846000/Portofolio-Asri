import React, { useState, useRef, lazy, Suspense } from 'react';
import {
  Wifi,
  BatteryCharging,
  BatteryFull,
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
          <button
            type="button"
            onClick={onBatteryClick}
            className="flex items-center gap-1 hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
            title="Klik untuk info baterai"
          >
            {batterySaver ? (
              <BatteryCharging className="w-3.5 h-3.5 text-[#30D158]" />
            ) : (
              <BatteryFull className="w-3.5 h-3.5 text-white/90" />
            )}
            <span className="text-[11px] tabular-nums">
              {batterySaver ? '100%' : '98%'}
            </span>
          </button>
          <span className="text-[12px] font-medium tabular-nums">
            {timeWIB} WIB
          </span>
        </div>
      </header>

      {/* Main Desktop Workspace */}
      <div className="relative flex-1 flex items-start justify-between px-8 lg:px-14 pt-8 pb-4 overflow-hidden">
        {/* Left Hero & Tech Stack Directly on Wallpaper (No Box) */}
        <div className="w-full max-w-[640px] flex flex-col">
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

          {/* Primary Action Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveApp('project')}
              className="os-press relative overflow-hidden rounded-full bg-gradient-to-b from-[#34C759] to-[#1E9B40] hover:from-[#3CD162] hover:to-[#22A846] border border-white/30 px-4 py-1.5 text-[12px] font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_4px_12px_rgba(0,0,0,0.3)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full"
              />
              <span className="relative z-10">Lihat Project</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveApp('sertifikat')}
              className="os-press relative overflow-hidden rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-4 py-1.5 text-[12px] font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(0,0,0,0.22)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full"
              />
              <span className="relative z-10">Sertifikat</span>
            </button>
            <button
              type="button"
              onClick={() => onExternalLink(socialLinks.gmail)}
              className="os-press relative overflow-hidden rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-4 py-1.5 text-[12px] font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(0,0,0,0.22)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full"
              />
              <span className="relative z-10">Kontak saya</span>
            </button>
          </div>

          <p className="mt-3 text-[11.5px] text-white/65 desktop-label">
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

        {/* Right Side macOS Desktop Icons (Clean over wallpaper) */}
        <div
          aria-label="Desktop Icons"
          className="grid grid-cols-2 gap-x-7 gap-y-5 content-start self-start pt-1"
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
              <SquircleIcon
                appId={item.id}
                size="desktop"
                useMacNative={item.useMacNative}
              />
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
