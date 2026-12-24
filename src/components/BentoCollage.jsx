import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function CalendarWidget({ compact = false }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(viewDate);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayNames = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;

  return (
    <div className={`w-full ${compact ? 'px-0.5 py-0.5' : 'px-1 py-1'} text-white select-none`}>
      <div className={`flex items-center justify-between gap-0.5 ${compact ? 'mb-1.5' : 'mb-2.5'}`}>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month - 1, 1))}
          aria-label="Bulan sebelumnya"
          className="p-0.5 text-[#F9D5E5]/80 hover:text-white transition-colors shrink-0"
        >
          <ChevronLeft className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} stroke-[1.75]`} />
        </button>
        <span
          className={`whitespace-nowrap font-semibold uppercase text-[#FDE8F0] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] ${
            compact
              ? 'text-[8.5px] tracking-[0.04em]'
              : 'text-[10.5px] xl:text-[11.5px] tracking-[0.08em]'
          }`}
        >
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => setViewDate(new Date(year, month + 1, 1))}
          aria-label="Bulan berikutnya"
          className="p-0.5 text-[#F9D5E5]/80 hover:text-white transition-colors shrink-0"
        >
          <ChevronRight className={`${compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} stroke-[1.75]`} />
        </button>
      </div>

      <div
        className={`grid grid-cols-7 text-center ${
          compact ? 'gap-y-0.5 text-[8px]' : 'gap-y-1 text-[9.5px] xl:text-[10px]'
        }`}
      >
        {dayNames.map((d, i) => (
          <span
            key={i}
            className="font-medium text-[#F5B8CE]/85 tracking-wider drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
          >
            {d}
          </span>
        ))}
        {cells.map((day, idx) => {
          const isToday = isCurrentMonth && day === today.getDate();
          return (
            <span
              key={idx}
              className={`mx-auto flex items-center justify-center rounded-full tabular-nums transition-colors ${
                compact
                  ? 'w-[17px] h-[17px] text-[8.5px]'
                  : 'w-[22px] h-[22px] xl:w-6 xl:h-6 text-[10.5px] xl:text-[11px]'
              } ${
                day === null
                  ? ''
                  : isToday
                    ? 'bg-[#F7B2C9] text-[#3B1826] font-semibold shadow-sm'
                    : 'text-[#FFF5F8]/90 hover:bg-white/15 font-normal desktop-label'
              }`}
            >
              {day ?? ''}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function PhotoSlot({ index, alt, roundedClass, placeholderClass, shadowClass }) {
  const imageUrl = profileData.desktopPhotos?.[index]?.imageUrl;
  return (
    <div
      className={`w-full overflow-hidden ${
        imageUrl
          ? `${roundedClass} ${shadowClass}`
          : `${placeholderClass} ios-dark-widget ${roundedClass}`
      }`}
    >
      {imageUrl && (
        <img src={imageUrl} alt={alt} className="w-full h-auto block" />
      )}
    </div>
  );
}

export default function BentoCollage({ compact = false, className = '' }) {
  const gapCol = compact ? 'gap-1.5' : 'gap-2 lg:gap-2.5 xl:gap-3';
  const rLarge = compact ? 'rounded-[14px]' : 'rounded-[20px]';
  const rSmall = compact ? 'rounded-[10px]' : 'rounded-[14px]';
  const rWide = compact ? 'rounded-[12px]' : 'rounded-[16px]';
  const shadowLg = 'shadow-[0_10px_28px_rgba(0,0,0,0.3)]';
  const shadowSm = 'shadow-[0_6px_18px_rgba(0,0,0,0.28)]';
  const shadowMd = 'shadow-[0_8px_22px_rgba(0,0,0,0.28)]';

  return (
    <div
      className={`grid ${
        compact
          ? 'grid-cols-[1fr_1.34fr_1fr] gap-1.5'
          : 'grid-cols-[1fr_1.22fr_1fr] gap-2 lg:gap-2.5 xl:gap-3.5'
      } items-start ${className}`}
    >
      {/* Kolom 1: Kotak Besar 1 + 2 Kotak Setengah + Persegi Panjang 2 + Kotak Besar 4 */}
      <div className={`flex flex-col ${gapCol}`}>
        <PhotoSlot
          index={0}
          alt="Widget Foto 1"
          roundedClass={rLarge}
          placeholderClass="aspect-square"
          shadowClass={shadowLg}
        />

        <div className={`grid grid-cols-2 ${compact ? 'gap-1.5' : 'gap-2.5'}`}>
          <PhotoSlot
            index={1}
            alt="Widget Foto 2"
            roundedClass={rSmall}
            placeholderClass="aspect-square"
            shadowClass={shadowSm}
          />
          <PhotoSlot
            index={2}
            alt="Widget Foto 3"
            roundedClass={rSmall}
            placeholderClass="aspect-square"
            shadowClass={shadowSm}
          />
        </div>

        <PhotoSlot
          index={7}
          alt="Widget Persegi Panjang 2"
          roundedClass={rWide}
          placeholderClass={compact ? 'h-9' : 'h-12 xl:h-14'}
          shadowClass={shadowMd}
        />

        <PhotoSlot
          index={5}
          alt="Widget Foto 6"
          roundedClass={rLarge}
          placeholderClass="aspect-square"
          shadowClass={shadowLg}
        />
      </div>

      {/* Kolom 2: Kalender Pink Tanpa Kotak + Kotak Besar 3 */}
      <div className={`flex flex-col ${gapCol}`}>
        <CalendarWidget compact={compact} />
        <PhotoSlot
          index={4}
          alt="Widget Foto 5"
          roundedClass={rLarge}
          placeholderClass="aspect-square"
          shadowClass={shadowLg}
        />
      </div>

      {/* Kolom 3: Persegi Panjang 1 + Kotak Besar 2 */}
      <div className={`flex flex-col ${gapCol}`}>
        <PhotoSlot
          index={6}
          alt="Widget Persegi Panjang 1"
          roundedClass={rWide}
          placeholderClass={compact ? 'h-9' : 'h-12 xl:h-14'}
          shadowClass={shadowMd}
        />
        <PhotoSlot
          index={3}
          alt="Widget Foto 4"
          roundedClass={rLarge}
          placeholderClass="aspect-square"
          shadowClass={shadowLg}
        />
      </div>
    </div>
  );
}
