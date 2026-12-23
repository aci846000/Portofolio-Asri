import React from 'react';
import { ChevronLeft } from 'lucide-react';

export default function InAppHeader({ title, subtitle, onBack }) {
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between gap-2 bg-white/85 backdrop-blur-md border-b border-black/[0.07] px-3.5 py-3">
      <button
        type="button"
        onClick={onBack}
        className="os-press inline-flex items-center gap-0.5 rounded-lg px-2 py-1 text-[13px] font-medium text-[#007AFF] hover:bg-[#007AFF]/10"
      >
        <ChevronLeft className="w-4 h-4 stroke-[2.4]" />
        <span>Kembali</span>
      </button>

      <div className="text-center min-w-0">
        <h2 className="font-display text-[15px] font-bold tracking-tight text-[#1D1D1F] truncate">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[10px] font-medium text-[#6E6E73] truncate">{subtitle}</p>
        )}
      </div>

      <div className="w-[76px] shrink-0" />
    </div>
  );
}
