import React, { useState, useEffect, useRef } from 'react';
import { BadgeCheck, X, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import InAppHeader from '../InAppHeader';
import { certificatesData } from '../../data/portfolioData';

// In-memory cache so each PDF is parsed & rendered only once per session
const pdfThumbCache = new Map();
let pdfjsPromise = null;

async function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      return mod;
    });
  }
  return pdfjsPromise;
}

function PdfCanvasPreview({ pdfUrl, contain = false }) {
  const containerRef = useRef(null);
  const cacheKey = `${pdfUrl}::${contain ? 'lg' : 'sm'}`;
  const [dataUrl, setDataUrl] = useState(() => pdfThumbCache.get(cacheKey) || null);
  const [isVisible, setIsVisible] = useState(contain);

  useEffect(() => {
    if (contain || dataUrl) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [contain, dataUrl]);

  useEffect(() => {
    if (!isVisible || dataUrl) return;
    let cancelled = false;

    async function renderPdf() {
      try {
        const pdfjsLib = await getPdfJs();
        const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;
        const page = await pdf.getPage(1);
        if (cancelled) return;

        // Lightweight scale for thumbnails (0.65x), sharper for lightbox (1.4x)
        const viewport = page.getViewport({ scale: contain ? 1.4 : 0.65 });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');

        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        if (cancelled) return;

        const url = canvas.toDataURL('image/jpeg', 0.86);
        pdfThumbCache.set(cacheKey, url);
        setDataUrl(url);
      } catch (err) {
        if (!cancelled) {
          console.error('PDF render error:', pdfUrl, err);
        }
      }
    }

    renderPdf();
    return () => {
      cancelled = true;
    };
  }, [isVisible, dataUrl, pdfUrl, contain, cacheKey]);

  return (
    <div ref={containerRef} className="w-full h-full">
      {dataUrl && (
        <img
          src={dataUrl}
          alt=""
          decoding="async"
          className={`w-full h-full ${contain ? 'object-contain' : 'object-cover'}`}
        />
      )}
    </div>
  );
}

function CertificateThumbnail({ cert }) {
  if (cert.imageUrl) {
    return (
      <img
        src={cert.imageUrl}
        alt={cert.title}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    );
  }

  if (cert.pdfUrl) {
    return (
      <div className={`w-full h-full bg-gradient-to-br ${cert.tint || 'from-slate-50 to-slate-100'}`}>
        <PdfCanvasPreview pdfUrl={cert.pdfUrl} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${cert.tint || 'from-slate-50 to-slate-100'}`}
      aria-hidden="true"
    />
  );
}

function CompanyLogoBadge({ cert }) {
  const [failed, setFailed] = useState(false);

  if (cert.logoUrl && !failed) {
    return (
      <img
        src={cert.logoUrl}
        alt={cert.issuer}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain p-1.5"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]">
      <Building2 className="w-5 h-5 stroke-[1.8]" />
    </div>
  );
}

export default function CertificatesApp({ onBack, hideHeader = false }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const openCert = (cert) => {
    setSelectedCert(cert);
    setGalleryIdx(0);
  };

  return (
    <div className="relative flex-1 flex flex-col bg-[#F5F5F7] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader
          title="Sertifikat"
          subtitle={`${certificatesData.length} Dokumen`}
          onBack={onBack}
        />
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 sm:p-5 space-y-4 pb-6">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium text-[#6E6E73]">
            Kredensial &amp; sertifikasi profesional terverifikasi
          </p>
          <span className="text-[11px] font-semibold text-[#8E8E93] tabular-nums">
            {certificatesData.length} Item
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certificatesData.map((cert) => (
            <article
              key={cert.id}
              onClick={() => openCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') openCert(cert);
              }}
              className="os-press group cursor-pointer rounded-[22px] bg-white border border-black/[0.08] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.09)] hover:-translate-y-0.5 transition-all flex flex-col"
            >
              {/* Kotak Besar: Banner Sertifikat Landscape (7:5) tanpa teks */}
              <div className="w-full aspect-[7/5] bg-[#F5F5F7] overflow-hidden">
                <CertificateThumbnail cert={cert} />
              </div>

              {/* Konten Bawah + Lingkaran Kecil Logo Perusahaan */}
              <div className="px-4 pb-4 relative flex-1 flex flex-col">
                {/* Overlapping Small Circular Company Logo */}
                <div className="-mt-7 mb-2.5">
                  <div className="w-[52px] h-[52px] rounded-full bg-white ring-4 ring-white shadow-md overflow-hidden border border-black/[0.06] shrink-0">
                    <CompanyLogoBadge cert={cert} />
                  </div>
                </div>

                {/* Nama Perusahaan & Verified */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-[14px] font-bold tracking-[-0.01em] text-[#1D1D1F] truncate">
                      {cert.issuer}
                    </h3>
                    <BadgeCheck className="w-4 h-4 text-[#0A84FF] shrink-0" />
                  </div>
                  <p className="text-[11px] font-medium text-[#8E8E93] mt-0.5">
                    {cert.category} · {cert.year}
                  </p>
                </div>

                {/* Teks Keterangan di Bawahnya */}
                <p className="text-[12.5px] font-semibold text-[#1D1D1F] leading-snug mt-2.5">
                  {cert.title}
                </p>
                <p className="text-[11.5px] text-[#52525B] leading-relaxed mt-1 line-clamp-2">
                  {cert.description}
                </p>

                <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[10.5px] text-[#8E8E93]">
                  <span className="font-mono truncate">{cert.credentialId}</span>
                  <span className="rounded-full bg-[#1D1D1F] group-hover:bg-[#007AFF] px-4 py-1 text-[11px] font-semibold text-white transition-colors shadow-sm shrink-0">
                    Lihat
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal (Enlarged Image Only, No Text) */}
      {selectedCert && (
        <div
          className="absolute inset-0 z-30 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-[640px] rounded-2xl bg-white p-2 shadow-2xl animate-window-open"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Tutup pratinjau"
              className="os-press absolute -top-3 -right-3 z-20 w-8 h-8 rounded-full bg-white border border-black/10 shadow-md hover:bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full aspect-[7/5] rounded-xl overflow-hidden bg-[#F5F5F7] flex items-center justify-center">
              {selectedCert.galleryImages ? (
                <>
                  <img
                    src={selectedCert.galleryImages[galleryIdx]}
                    alt={`${selectedCert.title} ${galleryIdx + 1}`}
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryIdx((prev) =>
                        prev === 0 ? selectedCert.galleryImages.length - 1 : prev - 1
                      )
                    }
                    className="os-press absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-md flex items-center justify-center text-[#1D1D1F]"
                    aria-label="Sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryIdx((prev) =>
                        (prev + 1) % selectedCert.galleryImages.length
                      )
                    }
                    className="os-press absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-md flex items-center justify-center text-[#1D1D1F]"
                    aria-label="Berikutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-2 right-2 rounded-full bg-black/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-white tabular-nums">
                    {galleryIdx + 1} / {selectedCert.galleryImages.length}
                  </span>
                </>
              ) : selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              ) : selectedCert.pdfUrl ? (
                <PdfCanvasPreview pdfUrl={selectedCert.pdfUrl} contain />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${selectedCert.tint}`}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
