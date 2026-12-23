import React from 'react';
import { profileData } from '../data/portfolioData';

export default function AvatarIllustration({ size = 'md', shape = 'squircle', className = '' }) {
  const radiusClass =
    shape === 'circle'
      ? 'rounded-full'
      : size === 'sm'
      ? 'rounded-xl'
      : 'rounded-2xl';

  const sizeClasses =
    size === 'lg'
      ? `w-20 h-20 ${radiusClass}`
      : size === 'sm'
      ? `w-11 h-11 ${radiusClass}`
      : size === 'hero-lg'
      ? `w-24 h-24 lg:w-28 lg:h-28 ${radiusClass}`
      : size === 'hero'
      ? `w-[84px] h-[84px] ${radiusClass}`
      : `w-14 h-14 ${radiusClass}`;

  if (profileData.avatarUrl) {
    return (
      <img
        src={profileData.avatarUrl}
        alt={profileData.name}
        className={`${sizeClasses} border border-white/15 object-cover ${
          size === 'hero' || size === 'hero-lg' ? 'object-[50%_46%] scale-[1.2]' : 'object-[50%_44%]'
        } shadow-sm bg-white shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses} border border-black/10 shadow-sm bg-gradient-to-br from-sky-100 via-indigo-50 to-amber-50 flex items-center justify-center overflow-hidden shrink-0`}
      aria-label={`Avatar ${profileData.name}`}
    >
      <svg
        viewBox="0 0 80 80"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="40" cy="40" r="38" fill="url(#avatarGrad)" fillOpacity="0.35" />
        {/* Hijab / Shoulders */}
        <path
          d="M17 80C17 59 26 49 40 49C54 49 63 59 63 80H17Z"
          fill="#3B82F6"
        />
        <path
          d="M22 44C22 25 29 16 40 16C51 16 58 25 58 44C58 51 54 57 40 57C26 57 22 51 22 44Z"
          fill="#6366F1"
        />
        {/* Face */}
        <circle cx="40" cy="38" r="13.5" fill="#FFE2C6" />
        {/* Glasses */}
        <rect
          x="29.5"
          y="33.5"
          width="8.5"
          height="6.5"
          rx="2.2"
          fill="#FFFFFF"
          fillOpacity="0.45"
          stroke="#1D1D1F"
          strokeWidth="1.6"
        />
        <rect
          x="42"
          y="33.5"
          width="8.5"
          height="6.5"
          rx="2.2"
          fill="#FFFFFF"
          fillOpacity="0.45"
          stroke="#1D1D1F"
          strokeWidth="1.6"
        />
        <line x1="38" y1="36.5" x2="42" y2="36.5" stroke="#1D1D1F" strokeWidth="1.6" />
        {/* Eyes */}
        <circle cx="33.7" cy="36.7" r="1.3" fill="#1D1D1F" />
        <circle cx="46.2" cy="36.7" r="1.3" fill="#1D1D1F" />
        {/* Cheeks */}
        <circle cx="29.5" cy="42.5" r="2" fill="#FB7185" fillOpacity="0.35" />
        <circle cx="50.5" cy="42.5" r="2" fill="#FB7185" fillOpacity="0.35" />
        {/* Smile */}
        <path
          d="M36.5 44C37.8 45.6 42.2 45.6 43.5 44"
          stroke="#1D1D1F"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="avatarGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
