import React from 'react';
import { Code2, Sparkles, Terminal, MapPin, MousePointerClick } from 'lucide-react';
import { profileData, projectsData, certificatesData } from '../data/portfolioData';

export function DesktopLeftWidget({ activeApp, onOpenApp }) {
  const quickNav = [
    { id: null, label: 'Home Screen', bg: 'bg-white' },
    { id: 'project', label: 'Project (5)', bg: 'bg-sun' },
    { id: 'sertifikat', label: 'Sertifikat (3)', bg: 'bg-mint' },
    { id: 'hobi', label: 'Hobi & Kreatif', bg: 'bg-coral' },
  ];

  return (
    <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0">
      {/* Identity Card */}
      <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-brutal">
        <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-extrabold text-ink mb-3">
          <Terminal className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Asri OS v1.0</span>
        </div>
        <h2 className="font-display text-2xl font-extrabold text-ink leading-tight">
          {profileData.name}
        </h2>
        <p className="text-sm font-bold text-ink/75 mt-1">{profileData.role}</p>
        <p className="text-xs text-ink/75 leading-relaxed mt-2.5">
          {profileData.bio}
        </p>

        <div className="mt-4 pt-3 border-t-2 border-ink/10 flex items-center gap-2 text-xs font-bold text-ink/80">
          <MapPin className="w-4 h-4 text-ink shrink-0" />
          <span>{profileData.location}</span>
        </div>
      </div>

      {/* Quick Remote Control */}
      <div className="rounded-3xl border-2 border-ink bg-paper p-4 shadow-brutal">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-ink mb-2.5">
          <MousePointerClick className="w-4 h-4 stroke-[2.5]" />
          <span>Navigasi Cepat</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {quickNav.map((nav) => (
            <button
              key={nav.label}
              type="button"
              onClick={() => onOpenApp(nav.id)}
              className={`tactile-btn rounded-xl border-2 border-ink px-2.5 py-2 text-xs font-bold text-ink shadow-brutal-sm ${
                activeApp === nav.id ? `${nav.bg} ring-2 ring-ink/20` : 'bg-white hover:bg-sun/30'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export function DesktopRightWidget() {
  return (
    <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0">
      {/* Tech Stack Widget */}
      <div className="rounded-3xl border-2 border-ink bg-white p-5 shadow-brutal">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl border-2 border-ink bg-sky flex items-center justify-center">
            <Code2 className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold uppercase text-ink/60">
              Kemampuan
            </p>
            <h3 className="font-display text-sm font-extrabold text-ink">
              Tech Stack Favorit
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {profileData.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border-2 border-ink bg-paper px-2.5 py-1 text-xs font-bold text-ink"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Stats & Status */}
      <div className="rounded-3xl border-2 border-ink bg-mint p-5 shadow-brutal">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-ink mb-2">
          <Sparkles className="w-4 h-4 stroke-[2.5]" />
          <span>Ringkasan Portofolio</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-2">
          <div className="rounded-2xl border-2 border-ink bg-white p-3">
            <p className="font-display text-2xl font-extrabold text-ink">
              {projectsData.length}
            </p>
            <p className="text-[11px] font-bold text-ink/70">Proyek Web</p>
          </div>
          <div className="rounded-2xl border-2 border-ink bg-white p-3">
            <p className="font-display text-2xl font-extrabold text-ink">
              {certificatesData.length}
            </p>
            <p className="text-[11px] font-bold text-ink/70">Sertifikat</p>
          </div>
        </div>

        <div className="mt-3 rounded-xl border-2 border-ink bg-cream px-3 py-2 text-[11px] font-bold text-ink">
          💡 Tip: Klik ikon aplikasi di layar HP untuk membuka tampilan interaktif.
        </div>
      </div>
    </aside>
  );
}
