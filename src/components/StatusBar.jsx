import React, { useEffect, useState } from 'react';
import { Wifi, BatteryCharging, BatteryFull } from 'lucide-react';

export function useWibClock() {
  const [timeWIB, setTimeWIB] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now);
      setTimeWIB(formatted.replace('.', ':'));
    };

    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  return timeWIB || '08:00';
}

export default function StatusBar({ onBatteryClick, batterySaver, lightText = true }) {
  const timeWIB = useWibClock();
  const textColor = lightText ? 'text-white desktop-label' : 'text-[#1D1D1F]';
  const barBg = lightText ? 'bg-white' : 'bg-[#1D1D1F]';

  return (
    <header
      className={`relative z-20 flex items-center justify-between px-6 pt-3 pb-2 text-xs font-semibold select-none ${textColor}`}
    >
      {/* Left: Real-time WIB */}
      <div className="flex items-center gap-1.5">
        <span className="text-[14px] font-semibold tracking-tight tabular-nums">
          {timeWIB}
        </span>
        <span className="text-[10px] font-medium opacity-85">WIB</span>
      </div>

      {/* Right: Signal, Wi-Fi, Interactive Battery */}
      <div className="flex items-center gap-2">
        <div className="flex items-end gap-[2px] h-2.5" title="Sinyal 5G Penuh">
          <span className={`w-[2.5px] h-1 ${barBg} rounded-full`} />
          <span className={`w-[2.5px] h-1.5 ${barBg} rounded-full`} />
          <span className={`w-[2.5px] h-2 ${barBg} rounded-full`} />
          <span className={`w-[2.5px] h-2.5 ${barBg} rounded-full`} />
        </div>

        <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />

        <button
          type="button"
          onClick={onBatteryClick}
          title="Klik untuk info baterai"
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
            lightText ? 'bg-white/20 hover:bg-white/30' : 'bg-black/[0.06] hover:bg-black/10'
          }`}
        >
          {batterySaver ? (
            <BatteryCharging className="w-3.5 h-3.5 text-[#34C759] stroke-[2.2]" />
          ) : (
            <BatteryFull className="w-3.5 h-3.5 stroke-[2.2]" />
          )}
          <span className="tabular-nums">{batterySaver ? '100%' : '98%'}</span>
        </button>
      </div>
    </header>
  );
}
