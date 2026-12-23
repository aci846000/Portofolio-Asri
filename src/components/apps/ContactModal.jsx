import React from 'react';
import { Mail, Copy, ExternalLink, Send } from 'lucide-react';
import InAppHeader from '../InAppHeader';
import { profileData, socialLinks } from '../../data/portfolioData';

export default function ContactModal({
  onBack,
  onShowToast,
  onExternalLink,
  hideHeader = false,
}) {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      onShowToast('Email berhasil disalin!');
    } catch {
      onShowToast(`Email: ${profileData.email}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F5F7] animate-app-open overflow-hidden">
      {!hideHeader && (
        <InAppHeader title="Kontak" subtitle="Terhubung" onBack={onBack} />
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5 pb-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#007AFF] to-[#0055D4] p-4 text-white shadow-os-card">
          <h3 className="font-display text-base font-bold">
            Mari Berkolaborasi! 👋
          </h3>
          <p className="text-xs text-white/90 leading-relaxed mt-1">
            Terbuka untuk proyek pengembangan web, kolaborasi freelance, atau
            kesempatan magang/kerja di bidang Full-Stack & Frontend.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-black/[0.07] p-4 shadow-os-card">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
            Email Langsung
          </p>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-[#1D1D1F] truncate">
                {profileData.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="os-press shrink-0 rounded-lg bg-[#F5F5F7] hover:bg-black/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-[#1D1D1F] flex items-center gap-1"
            >
              <Copy className="w-3 h-3" />
              <span>Salin</span>
            </button>
          </div>

          <a
            href={`mailto:${profileData.email}?subject=Halo%20Asri%20-%20Kolaborasi%20Proyek`}
            className="os-press mt-3 w-full rounded-xl bg-[#1D1D1F] hover:bg-black py-2.5 text-xs font-semibold text-white flex items-center justify-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim Email Sekarang</span>
          </a>
        </div>

        <div className="rounded-2xl bg-white border border-black/[0.07] p-4 shadow-os-card space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73]">
            Media Sosial
          </p>
          {Object.values(socialLinks).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onExternalLink(item)}
              className="os-press w-full flex items-center justify-between rounded-xl bg-[#F5F5F7] hover:bg-black/[0.05] px-3 py-2.5 text-xs font-semibold text-[#1D1D1F]"
            >
              <div className="flex items-center gap-2">
                <span>{item.label}</span>
                <span className="text-[11px] font-normal text-[#6E6E73]">
                  {item.handle}
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#6E6E73]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
