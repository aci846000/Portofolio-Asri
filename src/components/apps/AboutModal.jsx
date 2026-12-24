import React from 'react';
import InAppHeader from '../InAppHeader';
import { profileData } from '../../data/portfolioData';

const EXPERIENCES = [
  {
    date: 'Sep—Des 2026',
    company: 'PT Len Industri (Persero)',
    role: 'FULL-STACK WEB DEVELOPER & SYSTEM AUTOMATION INTERN',
    description:
      'Menjalani program magang lintas divisi di Human Capital Services (HCS) dan Project Deployment Center (PDC): mengembangkan aplikasi web Point of Sale (POS) end-to-end dengan React.js, mengelola data operasional proyek, serta membangun dashboard monitoring interaktif dan otomatisasi rekapitulasi peserta magang menggunakan Google Apps Script & Google Sheets.',
    tech: ['REACT.JS', 'GOOGLE APPS SCRIPT', 'GOOGLE SHEETS', 'AUTOMATION'],
  },
  {
    date: 'Nov 2026',
    company: 'PKBM Bina Mandiri',
    role: 'FULL-STACK WEBSITE DEVELOPER (FREELANCE)',
    description:
      'Membangun platform LMS & SPMB PKBM Bina Mandiri (CBT terenkripsi, presensi otomatis, e-Rapor digital, modul SIBI Kemendikdasmen, Kartu Pelajar Digital 3D), mengintegrasikan deployment VPS mandiri (Ubuntu, Nginx, PM2, Let’s Encrypt), serta membuat video tutorial animasi interaktif menggunakan Remotion.',
    tech: ['REACT.JS', 'NODE.JS', 'MYSQL', 'TAILWIND', 'LINUX VPS', 'REMOTION'],
  },
  {
    date: 'Jul—Agu 2026',
    company: 'PT Pelita Batara Media',
    role: 'FULL-STACK DEVELOPER',
    description:
      'Mengembangkan website Mahir Speaking secara full-stack dari nol, serta mengelola proses rebranding dan membangun ulang platform Fitrah Tumbuh secara menyeluruh.',
    tech: ['FIGMA', 'REACT', 'VITE', 'NODE.JS', 'POSTGRESQL', 'TAILWIND'],
  },
  {
    date: 'Jun—Agu 2026',
    company: 'BBPVP Bandung',
    role: 'WEB DEVELOPER TRAINEE',
    description:
      'Mengikuti pelatihan intensif pengembangan website untuk menguasai kompetensi dasar hingga lanjutan dalam pengembangan aplikasi web.',
    tech: ['FIGMA', 'REACT', 'VITE', 'NODE.JS', 'MYSQL', 'TAILWIND'],
  },
];

export default function AboutModal({ onBack, onOpenProjects, hideHeader = false }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F4F1EA] text-[#141414] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader title="Tentang Saya" subtitle="Asri Hartini — 2026" onBack={onBack} />
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* 1. HERO SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-12 border-b border-[#141414]">
          {/* Left Column (~67%) */}
          <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between bg-[#F4F1EA] md:border-r border-[#141414]">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#141414]/80 flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full border border-[#141414] bg-[#BEF264]" />
                AVAILABLE FOR SELECTED WORK / 2026
              </p>

              <h1 className="mt-4 font-display font-black uppercase tracking-tight leading-[0.94] text-[36px] sm:text-[44px] text-[#141414]">
                <span className="block">
                  BIKIN
                  <span className="text-[#8B5CF6] [text-shadow:2px_2px_0_#141414]">
                    HAL
                  </span>
                </span>
                <span className="block text-[#8B5CF6] [text-shadow:2px_2px_0_#141414]">
                  KECIL.
                </span>
                <span className="block">JADI</span>
                <span className="block">BERMAKNA.</span>
              </h1>

              <p className="mt-4 text-[12.5px] leading-relaxed text-[#141414]/80 max-w-[440px]">
                Halo, saya Asri—frontend developer yang berdedikasi menciptakan pengalaman
                digital yang intuitif, responsif, dan memberikan dampak nyata di setiap
                interaksi.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#141414]/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#141414]/75">
              <span>↓ SCROLL TO EXPLORE</span>
              <span className="text-right font-semibold text-[#141414]">
                BANDUNG · 08 APRIL 2006
              </span>
            </div>
          </div>

          {/* Right Column (~33%): Mesh Gradient + Creative ID Card */}
          <div
            className="md:col-span-4 relative p-5 flex items-center justify-center overflow-hidden border-t md:border-t-0 border-[#141414]"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, #F9A8D4 0%, #C084FC 45%, #BEF264 100%)',
            }}
          >
            {/* Creative ID Card */}
            <div className="w-full max-w-[200px] bg-white border border-[#141414] shadow-[4px_4px_0_#141414] p-2.5">
              <div className="flex items-center justify-between font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#141414] pb-1.5 border-b border-[#141414]">
                <span>CREATIVE ID</span>
                <span>NO. 0026</span>
              </div>

              <div className="relative mt-2 aspect-[4/4.2] border border-[#141414] overflow-hidden bg-[#F4F1EA]">
                <img
                  src={profileData.avatarUrl || '/assets/foto.jpeg'}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-[50%_40%]"
                />
                <span className="absolute bottom-0.5 right-1.5 font-display text-[28px] font-black leading-none text-[#BEF264] [text-shadow:1.5px_1.5px_0_#141414]">
                  A
                </span>
              </div>

              <div className="mt-2">
                <p className="font-display text-[13px] font-black uppercase leading-tight text-[#141414]">
                  ASRI HARTINI
                </p>
                <p className="font-mono text-[8.5px] uppercase tracking-wider text-[#141414]/75 mt-0.5">
                  WEB DEVELOPER / FRONTEND
                </p>
              </div>

              {/* Barcode Graphic */}
              <div
                aria-hidden="true"
                className="mt-2 pt-1.5 border-t border-[#141414]/20 flex items-stretch gap-[1.5px] h-4"
              >
                {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1].map(
                  (w, i) => (
                    <span
                      key={i}
                      style={{ flexGrow: w }}
                      className={i % 2 === 0 ? 'bg-[#141414]' : 'bg-transparent'}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Seamless 1-Line Green Marquee Ribbon Bar */}
        <div className="bg-[#BEF264] text-[#141414] py-2 border-b border-[#141414] overflow-hidden select-none">
          <div className="animate-marquee-seamless font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {[0, 1, 2, 3].map((rep) => (
                  <span key={rep} className="inline-flex items-center gap-3 pr-3">
                    <span>LOGIC MEETS BEAUTY</span>
                    <span>✳</span>
                    <span>FAST &amp; RESPONSIVE</span>
                    <span>✳</span>
                    <span>BUILT TO CONNECT</span>
                    <span>✳</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2. INDEPENDENT VISUAL GALLERY */}
        <section className="bg-[#141414] text-white border-b border-[#141414]">
          <div className="px-5 py-2.5 border-b border-white/20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
            <span>02 / INDEPENDENT VISUAL GALLERY</span>
            <span>POSTER / 2026</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Poster Card */}
            <div
              className="md:col-span-5 p-5 flex items-center justify-center md:border-r border-white/20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '12px 12px',
              }}
            >
              <div className="w-full max-w-[220px] border-2 border-white shadow-[5px_5px_0_#8B5CF6] bg-[#991B1B] overflow-hidden">
                <img
                  src="/assets/poster.jpeg"
                  alt="Independent Visual Gallery Poster"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Right Copy */}
            <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[28px] sm:text-[34px]">
                <span className="block text-white">DREAM IT.</span>
                <span className="block text-[#BEF264] [text-shadow:2px_2px_0_#8B5CF6]">
                  DO IT.
                </span>
              </h2>

              <div className="mt-4 pl-3.5 border-l-2 border-[#BEF264]">
                <p className="text-[12px] leading-relaxed text-white/85">
                  Untuk mengubah impian (DREAM) menjadi pencapaian nyata (ACHIEVE),
                  dibutuhkan pola pikir yang tepat (MINDSET), menghargai setiap langkah
                  proses (PROCESS), keberanian untuk melangkah (COURAGE), serta gairah
                  (PASSION) dan tujuan yang kuat (PURPOSE). Melalui ketekunan yang
                  terus-menerus (CONSISTENCY), potensi terbaikmu (POTENTIAL) akan terbuka
                  dan menghasilkan kemajuan nyata (PROGRESS).
                </p>
              </div>

              <p className="mt-4 font-mono text-[10.5px] text-white/55 leading-relaxed">
                Through consistency, your best potential opens up and becomes real
                progress.
              </p>
            </div>
          </div>
        </section>

        {/* 3. FILOSOFI */}
        <section className="bg-[#F4F1EA] border-b border-[#141414]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column */}
            <div className="md:col-span-4 p-5 sm:p-6 md:border-r border-[#141414] flex flex-col justify-between gap-4">
              <span className="text-[28px] leading-none text-[#EC4899]">✳</span>
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#141414] leading-relaxed">
                <p>03 / FILOSOFI</p>
                <p className="mt-2">
                  MENEMUKAN KEINDAHAN,
                  <br />
                  DALAM KETERATURAN.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-8 p-5 sm:p-6">
              <h2 className="font-display text-[20px] sm:text-[23px] font-bold tracking-tight text-[#141414] leading-snug">
                Keanggunan tidak pernah perlu{' '}
                <span className="text-[#8B5CF6]">berteriak</span> untuk didengar.
              </h2>

              <p className="mt-3 font-mono text-[11.5px] leading-relaxed text-[#141414]/80">
                Saya percaya ketenangan punya kekuatannya sendiri. Saya tipe orang yang
                gemar mengamati ritme di sekitar, menemukan keindahan dalam keteraturan,
                dan menghargai hal-hal sederhana yang dikerjakan dengan sungguh-sungguh.
                Bagi saya, keanggunan tidak pernah perlu berteriak—ia terasa lewat
                kejelasan, niat yang tulus, dan sedikit keberanian untuk tetap menjadi
                diri sendiri di tengah dunia yang bising.
              </p>
            </div>
          </div>
        </section>

        {/* 4. PENGALAMAN */}
        <section className="bg-[#F4F1EA]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Column */}
            <div className="md:col-span-4 p-5 sm:p-6 md:border-r border-[#141414]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#141414]/70">
                04 / PENGALAMAN
              </p>
              <h2 className="mt-2 font-display font-black uppercase tracking-tight leading-[0.95] text-[30px] sm:text-[34px] text-[#141414]">
                PENGAL
                <br />
                AMAN.
              </h2>
            </div>

            {/* Right Timeline Column */}
            <div className="md:col-span-8 p-5 sm:p-6">
              <div className="relative pl-5 border-l border-dashed border-[#141414]/35 space-y-6">
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.company}
                    className={`relative ${idx > 0 ? 'pt-5 border-t border-[#141414]' : ''
                      }`}
                  >
                    <span className="absolute -left-[27px] top-0 bg-[#F4F1EA] text-[#8B5CF6] text-[14px] leading-none">
                      ✳
                    </span>
                    <p className="font-mono text-[10.5px] font-semibold text-[#141414]/65">
                      {exp.date}
                    </p>
                    <h3 className="font-display text-[17px] font-bold text-[#141414] mt-0.5">
                      {exp.company}
                    </h3>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8B5CF6] mt-0.5">
                      {exp.role}
                    </p>
                    <p className="text-[12px] leading-relaxed text-[#141414]/80 mt-2">
                      {exp.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white border border-[#141414] px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase text-[#141414] shadow-[2px_2px_0_#141414]"
                        >
                          {t}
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
