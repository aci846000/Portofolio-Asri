import React from 'react';
import { User, Home, Mail } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';

export default function DockBar({ activeApp, onOpenAbout, onGoHome, onOpenContact }) {
  const isHome = activeApp === null;

  return (
    <div className="relative z-20 px-4 pb-3 pt-0.5">
      <nav
        aria-label="Dock Pintasan Cepat"
        className={`flex items-center justify-around gap-2 rounded-[26px] px-3 py-2 shadow-os-dock ${
          isHome
            ? 'ios-dark-dock text-[#1D1D1F]'
            : 'bg-white/85 backdrop-blur-xl border border-black/[0.08] text-[#1D1D1F]'
        }`}
      >
        <button
          type="button"
          onClick={onOpenAbout}
          className={`os-press relative z-10 flex-1 flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-medium transition-colors ${
            activeApp === 'about'
              ? 'bg-[#0A84FF]/15 text-[#0A84FF]'
              : isHome
                ? 'text-[#1D1D1F]/85 hover:bg-white/40'
                : 'text-[#1D1D1F]/80 hover:bg-black/[0.04]'
          }`}
        >
          <User className="w-4 h-4 stroke-[2]" />
          <span>Tentang</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          aria-label="Kembali ke Layar Utama"
          className={`os-press relative z-10 flex-1 flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-medium transition-colors ${
            isHome
              ? 'bg-white/55 text-[#1D1D1F] shadow-sm'
              : 'text-[#1D1D1F]/80 hover:bg-black/[0.04]'
          }`}
        >
          <Home className="w-4 h-4 stroke-[2]" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => {
            const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
            if (isMobile) {
              window.location.href = `mailto:${socialLinks.gmail.handle}`;
            } else {
              window.open(socialLinks.gmail.url, '_blank', 'noopener,noreferrer');
            }
          }}
          className={`os-press relative z-10 flex-1 flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-medium transition-colors ${
            isHome
              ? 'text-[#1D1D1F]/85 hover:bg-white/40'
              : 'text-[#1D1D1F]/80 hover:bg-black/[0.04]'
          }`}
        >
          <Mail className="w-4 h-4 stroke-[2]" />
          <span>Gmail</span>
        </button>
      </nav>
    </div>
  );
}
