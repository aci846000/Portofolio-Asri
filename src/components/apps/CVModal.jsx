import React from 'react';
import { Download, FileCheck2 } from 'lucide-react';
import InAppHeader from '../InAppHeader';

export default function CVModal({ onBack, hideHeader = false }) {
  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="flex-1 flex flex-col bg-[#E9E9ED] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader title="CV.pdf" subtitle="Format ATS · 1 Halaman A4" onBack={onBack} />
      )}

      {/* Top Action Bar (hidden when printing) */}
      <div className="no-print px-4 py-2.5 bg-white border-b border-black/[0.08] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 text-[11.5px] font-medium text-[#424245]">
          <FileCheck2 className="w-4 h-4 text-[#34C759] shrink-0" />
          <span>Format ATS · Siap cetak 1 halaman A4</span>
        </div>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="os-press inline-flex items-center gap-1.5 rounded-lg bg-[#007AFF] hover:bg-[#0066D6] px-3.5 py-1.5 text-[11.5px] font-semibold text-white shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download PDF</span>
        </button>
      </div>

      {/* Scrollable A4 Preview Container */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3 sm:p-5 flex justify-center items-start">
        <article
          id="ats-cv-sheet"
          className="w-full max-w-[794px] bg-white text-[#111111] shadow-[0_6px_28px_rgba(0,0,0,0.12)] border border-black/[0.08] px-6 sm:px-8 py-5 sm:py-6 text-[10.5px] leading-[1.36] font-sans"
        >
          {/* ATS HEADER */}
          <header className="text-center pb-2 border-b border-[#111111]">
            <h1 className="text-[19px] font-bold tracking-[0.04em] uppercase text-[#111111]">
              ASRI HARTINI
            </h1>
            <p className="text-[10px] text-[#222222] mt-0.5">
              085156916211 | hartiniasri32@gmail.com | Komp. GBI Blok G12 No 46, Bandung
            </p>
            <p className="text-[10px] text-[#222222] mt-0.5">
              Portofolio:{' '}
              <a
                href="https://portofolio-asri.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0066CC]"
              >
                https://portofolio-asri.vercel.app/
              </a>{' '}
              | LinkedIn: linkedin.com/in/asri-hartini | GitHub: github.com/aci846000
            </p>
          </header>

          {/* RINGKASAN PROFIL */}
          <section className="mt-2.5">
            <h2 className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111]/70 pb-0.5 mb-1">
              RINGKASAN PROFIL
            </h2>
            <p className="text-[10px] text-[#222222] text-justify leading-[1.38]">
              Full-Stack Web Developer berlatar belakang D3 Manajemen Informatika yang berfokus
              pada pengembangan aplikasi web modern, performan, dan responsif. Berpengalaman
              merancang arsitektur web dari nol (from scratch) dengan React.js, Node.js,
              Express.js, MySQL, dan PostgreSQL/Supabase, serta berpengalaman membangun
              otomatisasi sistem dan dashboard monitoring berbasis Google Workspace dan Google Apps
              Script.
            </p>
          </section>

          {/* PENGALAMAN */}
          <section className="mt-2.5">
            <h2 className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111]/70 pb-0.5 mb-1">
              PENGALAMAN
            </h2>

            <div className="space-y-2">
              {/* 1. PT Len Industri */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[10.5px] font-bold text-[#111111]">
                    PT Len Industri (Persero){' '}
                    <span className="font-normal italic">
                      — Full-Stack Web Developer &amp; System Automation Intern
                    </span>
                  </p>
                  <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                    Sep – Des 2026
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10px] text-[#222222]">
                  <li>
                    Mengembangkan aplikasi web Point of Sale (POS) end-to-end dengan React.js untuk
                    digitalisasi alur transaksi divisi Project Deployment Center (PDC) serta validasi
                    data operasional proyek.
                  </li>
                  <li>
                    Merancang dashboard monitoring interaktif dan otomatisasi rekapitulasi database
                    peserta magang divisi Human Capital Services (HCS) menggunakan Google Apps
                    Script dan Google Sheets.
                  </li>
                </ul>
              </div>

              {/* 2. PKBM Bina Mandiri */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[10.5px] font-bold text-[#111111]">
                    PKBM Bina Mandiri{' '}
                    <span className="font-normal italic">
                      — Full-Stack Website Developer (Freelance)
                    </span>
                  </p>
                  <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                    Nov 2026
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10px] text-[#222222]">
                  <li>
                    Membangun platform LMS &amp; SPMB berbasis React.js, Tailwind CSS,
                    Node.js/Express, dan MySQL (CBT terenkripsi, presensi otomatis, e-Rapor digital,
                    modul SIBI Kemendikdasmen, Kartu Pelajar Digital 3D).
                  </li>
                  <li>
                    Mengintegrasikan deployment VPS mandiri (Ubuntu, Nginx, PM2, Let’s Encrypt) dan
                    membuat video tutorial animasi sistem menggunakan Remotion.
                  </li>
                </ul>
              </div>

              {/* 3. PT Pelita Batara Media */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[10.5px] font-bold text-[#111111]">
                    PT Pelita Batara Media{' '}
                    <span className="font-normal italic">
                      — Full-Stack Web Developer (Magang / OJT)
                    </span>
                  </p>
                  <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                    Jul – Agu 2026
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10px] text-[#222222]">
                  <li>
                    Membangun platform e-learning Mahir Speaking dari nol (React, Vite, Node.js,
                    PostgreSQL/Supabase, Midtrans) serta melakukan rebranding penuh platform Fitrah
                    Tumbuh.
                  </li>
                </ul>
              </div>

              {/* 4. BBPVP Bandung */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[10.5px] font-bold text-[#111111]">
                    BBPVP Bandung (Kemnaker RI){' '}
                    <span className="font-normal italic">
                      — Peserta Pelatihan Web Development
                    </span>
                  </p>
                  <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                    Jun – Agu 2026
                  </span>
                </div>
                <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[10px] text-[#222222]">
                  <li>
                    Mengikuti pelatihan intensif pengembangan web standar industri dan membangun
                    proyek e-learning LogRecap menggunakan React.js, Node.js, Express, MySQL, dan
                    Git.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* PENDIDIKAN */}
          <section className="mt-2.5">
            <h2 className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111]/70 pb-0.5 mb-1">
              PENDIDIKAN
            </h2>
            <div className="space-y-0.5 text-[10px] text-[#222222]">
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  <strong className="text-[#111111]">Universitas Teknologi Digital — Bandung</strong>{' '}
                  · D3 Manajemen Informatika (IPK: 3.83 / 4.00)
                </p>
                <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                  2024 – 2027
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p>
                  <strong className="text-[#111111]">SMAN 1 Bojongsoang — Bandung</strong> ·
                  Peminatan MIPA (Nilai Akhir: 90.34)
                </p>
                <span className="text-[9.5px] font-semibold text-[#333333] shrink-0">
                  2021 – 2024
                </span>
              </div>
            </div>
          </section>

          {/* KEAHLIAN */}
          <section className="mt-2.5">
            <h2 className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111]/70 pb-0.5 mb-1">
              KEAHLIAN
            </h2>
            <ul className="space-y-0.5 text-[10px] text-[#222222]">
              <li>
                <strong className="text-[#111111]">Frontend &amp; UI:</strong> React.js, Vite,
                JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Figma, Responsive Web Design
              </li>
              <li>
                <strong className="text-[#111111]">Backend, Database &amp; Server:</strong> Node.js,
                Express.js, REST API, MySQL, PostgreSQL, Supabase, Linux VPS (Ubuntu, Nginx, PM2),
                Git &amp; GitHub, Vercel
              </li>
              <li>
                <strong className="text-[#111111]">Otomatisasi &amp; Produktivitas:</strong> Google
                Workspace, Google Apps Script, Google Sheets Automation, Microsoft Excel, Office
                Suite
              </li>
            </ul>
          </section>

          {/* SERTIFIKASI */}
          <section className="mt-2.5">
            <h2 className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#111111] border-b border-[#111111]/70 pb-0.5 mb-1">
              SERTIFIKASI
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[9.5px] text-[#222222]">
              <p>• BNSP: Pengembangan Web (Kemnaker RI)</p>
              <p>• PT Len Industri: Magang PKL &amp; Konversi MAGENTA</p>
              <p>• BBPVP Bandung: Practical Office Lanjutan</p>
              <p>• MySkill: Microsoft Excel Mastery (8 Sertifikat)</p>
              <p>• BBPVP Bandung: Metode Fishbone &amp; Produktivitas</p>
              <p>• Scam Ready ASEAN: Pelatihan Keamanan Digital</p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
