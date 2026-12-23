import React from 'react';
import InAppHeader from '../InAppHeader';

const HOBBIES = [
  {
    tag: '01 · EKSPLORASI',
    title: 'Belajar Hal Baru',
    subtitle: 'CURIOSITY & GROWTH',
    description:
      'Selalu penasaran mencoba teknologi, tools digital, hingga keterampilan baru di luar zona nyaman agar terus bertumbuh dan menemukan cara kerja yang lebih kreatif.',
    badges: ['TECH', 'AI TOOLS', 'DESIGN', 'OTOMASI'],
  },
  {
    tag: '02 · HIBURAN',
    title: 'Menonton Drama',
    subtitle: 'STORYTELLING & RECHARGE',
    description:
      'Menikmati alur cerita yang seru, karakter yang berkesan, dan sinematografi sebagai cara terbaik untuk melepas penat setelah seharian menatap kode.',
    badges: ['DRAMA', 'STORYTELLING', 'RECHARGE'],
  },
  {
    tag: '03 · MUSIK',
    title: 'Menyetel Lagu',
    subtitle: 'MOOD & FOCUS VIBES',
    description:
      'Memutar lagu-lagu favorit untuk menjaga ritme dan suasana hati tetap positif—baik sebagai teman fokus saat ngoding maupun saat bersantai.',
    badges: ['PLAYLIST', 'CHILL', 'FOCUS VIBES'],
  },
];

export default function HobbiesApp({ onBack, hideHeader = false }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F4F1EA] text-[#141414] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader title="Hobi" subtitle="Kegiatan Favorit" onBack={onBack} />
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Top Ribbon Bar */}
        <div className="bg-[#141414] text-white px-5 py-2.5 border-b border-white/20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
          <span>01 / HOBI &amp; MINAT</span>
          <span>DAILY RITUALS ✳</span>
        </div>

        {/* 1. DARK EDITORIAL SECTION */}
        <section className="bg-[#141414] text-white border-b border-[#141414]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column */}
            <div
              className="md:col-span-4 p-5 sm:p-6 md:border-r border-white/20 flex flex-col justify-between gap-4"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
              }}
            >
              <span className="text-[28px] leading-none text-[#EC4899]">✳</span>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/85 leading-relaxed">
                DI LUAR JAM NGODING,
                <br />
                HAL-HAL YANG BIKIN HAPPY.
              </p>
            </div>

            {/* Right Column */}
            <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-center">
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[26px] sm:text-[32px]">
                <span className="block text-white">CURIOUS.</span>
                <span className="block text-[#BEF264] [text-shadow:2px_2px_0_#8B5CF6]">
                  RELAXED.
                </span>
              </h2>

              <div className="mt-4 pl-3.5 border-l-2 border-[#BEF264]">
                <p className="text-[12px] leading-relaxed text-white/85">
                  Di luar layar kerja dan kuliah, saya senang menjaga keseimbangan antara
                  rasa ingin tahu untuk terus belajar hal baru dan waktu santai menikmati
                  drama favorit sambil menyetel lagu-lagu yang bikin mood tetap segar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. KEGIATAN FAVORIT (TIMELINE STYLE LIKE PENGALAMAN) */}
        <section className="bg-[#F4F1EA]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column */}
            <div className="md:col-span-4 p-5 sm:p-6 md:border-r border-[#141414]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#141414]/70">
                02 / KEGIATAN FAVORIT
              </p>
              <h2 className="mt-2 font-display font-black uppercase tracking-tight leading-[0.95] text-[30px] sm:text-[34px] text-[#141414]">
                HOBI
                <br />
                ASRI.
              </h2>
            </div>

            {/* Right Timeline Column */}
            <div className="md:col-span-8 p-5 sm:p-6">
              <div className="relative pl-5 border-l border-dashed border-[#141414]/35 space-y-6">
                {HOBBIES.map((hobby, idx) => (
                  <div
                    key={hobby.title}
                    className={`relative ${
                      idx > 0 ? 'pt-5 border-t border-[#141414]' : ''
                    }`}
                  >
                    <span className="absolute -left-[27px] top-0 bg-[#F4F1EA] text-[#8B5CF6] text-[14px] leading-none">
                      ✳
                    </span>
                    <p className="font-mono text-[10.5px] font-semibold text-[#141414]/65">
                      {hobby.tag}
                    </p>
                    <h3 className="font-display text-[17px] font-bold text-[#141414] mt-0.5">
                      {hobby.title}
                    </h3>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8B5CF6] mt-0.5">
                      {hobby.subtitle}
                    </p>
                    <p className="text-[12px] leading-relaxed text-[#141414]/80 mt-2">
                      {hobby.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {hobby.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full bg-white border border-[#141414] px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase text-[#141414] shadow-[2px_2px_0_#141414]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
