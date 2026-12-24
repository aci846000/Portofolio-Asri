import React, { useEffect, useRef, useState } from 'react';
import { FileText, FolderKanban, Code2, Layers } from 'lucide-react';
import AvatarIllustration from './AvatarIllustration';
import BentoCollage from './BentoCollage';
import { SquircleIcon } from './AppIcons';
import TechBadgeGrid from './TechBadgeGrid';
import {
  profileData,
  socialLinks,
  projectsData,
  certificatesData,
} from '../data/portfolioData';

export default function HomeScreen({ onOpenApp, onExternalLink }) {
  const [activePage, setActivePage] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef(null);
  const activePageRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const wheelLockRef = useRef(0);
  const dragRef = useRef({
    active: false,
    x: 0,
    y: 0,
    locked: null,
    time: 0,
    didDrag: false,
  });

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  const page1Apps = [
    { id: 'project', label: 'Project', type: 'internal' },
    { id: 'sertifikat', label: 'Sertifikat', type: 'internal' },
    { id: 'hobi', label: 'Hobi', type: 'internal' },
    { id: 'about', label: 'Tentang', type: 'internal' },
    { id: 'contact', label: 'Gmail', type: 'external', link: socialLinks.gmail },
    { id: 'instagram', label: 'Instagram', type: 'external', link: socialLinks.instagram },
    { id: 'tiktok', label: 'TikTok', type: 'external', link: socialLinks.tiktok },
    { id: 'github', label: 'GitHub', type: 'external', link: socialLinks.github },
  ];

  // Attach non-passive touch listeners so horizontal swipe never gets cancelled by browser pan
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const startDrag = (clientX, clientY) => {
      dragOffsetRef.current = 0;
      dragRef.current = {
        active: true,
        x: clientX,
        y: clientY,
        locked: null,
        time: Date.now(),
        didDrag: false,
      };
    };

    const moveDrag = (clientX, clientY, preventDefaultFn) => {
      if (!dragRef.current.active) return;
      const dx = clientX - dragRef.current.x;
      const dy = clientY - dragRef.current.y;

      if (dragRef.current.locked === null) {
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          dragRef.current.locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
          if (dragRef.current.locked === 'x') {
            dragRef.current.didDrag = true;
            setIsDragging(true);
          }
        }
      }

      if (dragRef.current.locked === 'x') {
        if (preventDefaultFn) preventDefaultFn();
        const page = activePageRef.current;
        const atEdge = (page === 0 && dx > 0) || (page === 1 && dx < 0);
        const nextOffset = atEdge ? dx * 0.25 : dx;
        dragOffsetRef.current = nextOffset;
        setDragOffset(nextOffset);
      }
    };

    const endDrag = () => {
      if (!dragRef.current.active) return;
      if (dragRef.current.locked === 'x') {
        const offset = dragOffsetRef.current;
        const elapsed = Date.now() - dragRef.current.time;
        const velocity = Math.abs(offset) / Math.max(elapsed, 1);
        const page = activePageRef.current;
        if (page === 0 && (offset < -35 || (offset < -14 && velocity > 0.28))) {
          setActivePage(1);
        } else if (page === 1 && (offset > 35 || (offset > 14 && velocity > 0.28))) {
          setActivePage(0);
        }
      }
      dragRef.current.active = false;
      dragRef.current.locked = null;
      dragOffsetRef.current = 0;
      setDragOffset(0);
      setIsDragging(false);
    };

    const onTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      moveDrag(e.touches[0].clientX, e.touches[0].clientY, () => e.preventDefault());
    };
    const onTouchEnd = () => endDrag();

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      startDrag(e.clientX, e.clientY);
    };
    const onMouseMove = (e) => {
      moveDrag(e.clientX, e.clientY);
    };
    const onMouseUp = () => endDrag();

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const handleWheel = (e) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 350) return;
    if (Math.abs(e.deltaX) > 20 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      if (e.deltaX > 0 && activePage === 0) {
        wheelLockRef.current = now;
        setActivePage(1);
      } else if (e.deltaX < 0 && activePage === 1) {
        wheelLockRef.current = now;
        setActivePage(0);
      }
    }
  };

  const handleClickCapture = (e) => {
    if (dragRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.didDrag = false;
    }
  };

  const goToPage = (pageIdx) => {
    dragOffsetRef.current = 0;
    setDragOffset(0);
    setIsDragging(false);
    setActivePage(pageIdx);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      {/* Smooth GPU-Accelerated Swipeable Pages Container */}
      <div
        ref={trackRef}
        onWheel={handleWheel}
        onClickCapture={handleClickCapture}
        style={{
          transform: `translate3d(calc(-${activePage * 100}% + ${dragOffset}px), 0, 0)`,
          transition: isDragging
            ? 'none'
            : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="flex-1 min-h-0 flex will-change-transform touch-pan-y select-none [&_img]:pointer-events-none"
      >
        {/* PAGE 1: Hero Widget + 2-Col Widgets + 4-Col App Grid + Bento Collage */}
        <div className="w-full h-full shrink-0 px-4 pt-2 pb-3 flex flex-col gap-3.5 overflow-y-auto no-scrollbar">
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

          {/* Bento Photo Collage + Pink Calendar (Slide 1) */}
          <section aria-label="Kolase Widget" className="pt-1 pb-2">
            <BentoCollage compact />
          </section>
        </div>

        {/* PAGE 2: LANGUAGES & WEB, TOOLS, FRAMEWORKS & STACK */}
        <div className="w-full h-full shrink-0 px-4 pt-2 pb-3 overflow-y-auto no-scrollbar">
          <TechBadgeGrid />
        </div>
      </div>

      {/* Page Dots Indicator (• •) */}
      <div className="shrink-0 flex items-center justify-center gap-2 py-2.5">
        {[0, 1].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToPage(idx)}
            aria-label={`Halaman ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activePage === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
