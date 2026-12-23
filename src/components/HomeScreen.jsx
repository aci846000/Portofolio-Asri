import React, { useRef, useState } from 'react';
import { FileText, FolderKanban, Code2, Layers } from 'lucide-react';
import AvatarIllustration from './AvatarIllustration';
import { SquircleIcon } from './AppIcons';
import TechBadgeGrid from './TechBadgeGrid';
import {
  profileData,
  socialLinks,
  projectsData,
  certificatesData,
} from '../data/portfolioData';

export default function HomeScreen({ onOpenApp, onExternalLink }) {
  const scrollRef = useRef(null);
  const [activePage, setActivePage] = useState(0);

  const page1Apps = [
    { id: 'project', label: 'Project', type: 'internal' },
    { id: 'sertifikat', label: 'Sertifikat', type: 'internal' },
    { id: 'hobi', label: 'Hobi', type: 'internal' },
    { id: 'about', label: 'Tentang', type: 'internal' },
    {
      id: 'contact',
      label: 'Gmail',
      type: 'mailto',
      url: `mailto:${profileData.email}`,
    },
    { id: 'instagram', label: 'Instagram', type: 'external', link: socialLinks.instagram },
    { id: 'tiktok', label: 'TikTok', type: 'external', link: socialLinks.tiktok },
    { id: 'github', label: 'GitHub', type: 'external', link: socialLinks.github },
  ];

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const page = Math.round(el.scrollLeft / el.clientWidth);
    if (page !== activePage) {
      setActivePage(page);
    }
  };

  const goToPage = (pageIdx) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      left: pageIdx * el.clientWidth,
      behavior: 'smooth',
    });
    setActivePage(pageIdx);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Swipeable Horizontal Pages Container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
      >
        {/* PAGE 1: Hero Widget + 2-Col Widgets + 4-Col App Grid */}
        <div className="w-full shrink-0 snap-center px-4 pt-2 pb-1 flex flex-col justify-between gap-3.5 overflow-y-auto no-scrollbar">
          {/* Top Full-Width Hero Section (No Box) */}
          <section
            onClick={() => onOpenApp('about')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenApp('about');
            }}
            className="os-press cursor-pointer px-1 pt-2 pb-1 flex items-center justify-between gap-3.5"
          >
            <div className="min-w-0 flex-1 desktop-label">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/70">
                {profileData.name}
              </p>
              <h1 className="text-[21px] font-bold tracking-[-0.02em] text-white leading-[1.15] mt-1">
                {profileData.role}
              </h1>
              <p className="text-[12px] font-medium text-white/80 leading-snug mt-1.5">
                {profileData.education}
              </p>
              <p className="text-[11px] text-white/60 leading-snug mt-0.5">
                {profileData.location}
              </p>
            </div>

            <div className="avatar-shine-sweep rounded-full overflow-hidden ring-2 ring-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.4)] shrink-0">
              <AvatarIllustration size="hero" shape="circle" className="border-0" />
            </div>
          </section>

          {/* 2-Column Square Widgets Row */}
          <section className="grid grid-cols-2 gap-3">
            {/* Left Widget: LinkedIn */}
            <button
              type="button"
              onClick={() => onExternalLink(socialLinks.linkedin)}
              className="os-press text-left rounded-[22px] ios-dark-widget p-3.5 flex flex-col justify-between min-h-[126px]"
            >
              <div className="relative z-10 flex items-center">
                <SquircleIcon appId="linkedin" size="sm" showExternalBadge={false} />
              </div>

              <div className="relative z-10 mt-2">
                <p className="text-[15px] font-bold text-[#1D1D1F] leading-tight">
                  LinkedIn
                </p>
                <p className="text-[11px] text-[#1D1D1F]/70 mt-0.5 leading-tight font-medium truncate">
                  {socialLinks.linkedin.handle}
                </p>
              </div>
            </button>

            {/* Right Widget: Sertifikat & CV */}
            <div className="rounded-[22px] ios-dark-widget p-3.5 flex flex-col justify-between min-h-[126px]">
              <div className="relative z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenApp('sertifikat')}
                  className="os-press w-9 h-10 rounded-lg bg-white flex flex-col items-center justify-center shadow-sm"
                  aria-label="Buka Sertifikat"
                >
                  <FileText className="w-5 h-5 text-[#FF3B30]" />
                  <span className="text-[7px] font-bold text-[#FF3B30] -mt-0.5">
                    CERT
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenApp('cv')}
                  className="os-press w-9 h-10 rounded-lg bg-white flex flex-col items-center justify-center shadow-sm"
                  title="Buka CV.pdf"
                  aria-label="Buka CV"
                >
                  <FileText className="w-5 h-5 text-[#0A84FF]" />
                  <span className="text-[7px] font-bold text-[#0A84FF] -mt-0.5">
                    CV
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenApp('sertifikat')}
                className="os-press relative z-10 mt-2 text-left"
              >
                <p className="text-[15px] font-bold text-[#1D1D1F] leading-tight">
                  Sertifikat &amp; CV
                </p>
                <p className="text-[11px] text-[#1D1D1F]/70 mt-0.5 leading-tight font-medium">
                  {certificatesData.length} Kredensial · CV.pdf
                </p>
              </button>
            </div>
          </section>

          {/* 4-Column iOS App Icons Grid */}
          <section aria-label="Aplikasi Layar Utama" className="pt-1">
            <div className="grid grid-cols-4 gap-x-3 gap-y-4 justify-items-center">
              {page1Apps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    if (app.type === 'internal') {
                      onOpenApp(app.id);
                    } else if (app.type === 'mailto') {
                      window.location.href = app.url;
                    } else {
                      onExternalLink(app.link);
                    }
                  }}
                  className="os-press flex flex-col items-center gap-1.5 focus:outline-none"
                >
                  <SquircleIcon appId={app.id} size="md" />
                  <span className="text-[11px] font-medium text-white/95 tracking-tight truncate max-w-[68px]">
                    {app.label}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* PAGE 2: LANGUAGES & WEB, TOOLS, FRAMEWORKS & STACK */}
        <div className="w-full shrink-0 snap-center px-4 pt-2 pb-2 overflow-y-auto no-scrollbar">
          <TechBadgeGrid />
        </div>
      </div>

      {/* Page Dots Indicator (• •) */}
      <div className="flex items-center justify-center gap-2 py-2.5">
        {[0, 1].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToPage(idx)}
            aria-label={`Halaman ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              activePage === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
