import React from 'react';
import {
  Palette,
  Instagram,
  Github,
  User,
  Mail,
  FileText,
  ArrowUpRight,
} from 'lucide-react';

export function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      {/* Cyan offset */}
      <path
        d="M15.8 3.2c.6 1.5 1.8 2.6 3.3 3v2.7c-1.3-.1-2.5-.5-3.5-1.2v5.8a5.4 5.4 0 1 1-4.7-5.3v2.8a2.7 2.7 0 1 0 1.9 2.6V3.2h3z"
        fill="#25F4EE"
        transform="translate(-0.7 -0.5)"
      />
      {/* Magenta offset */}
      <path
        d="M15.8 3.2c.6 1.5 1.8 2.6 3.3 3v2.7c-1.3-.1-2.5-.5-3.5-1.2v5.8a5.4 5.4 0 1 1-4.7-5.3v2.8a2.7 2.7 0 1 0 1.9 2.6V3.2h3z"
        fill="#FE2C55"
        transform="translate(0.7 0.5)"
      />
      {/* Crisp white core */}
      <path
        d="M15.8 3.2c.6 1.5 1.8 2.6 3.3 3v2.7c-1.3-.1-2.5-.5-3.5-1.2v5.8a5.4 5.4 0 1 1-4.7-5.3v2.8a2.7 2.7 0 1 0 1.9 2.6V3.2h3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GmailIcon({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      {/* Official 4-color Gmail M Logo */}
      <path d="M6 16.5V36C6 37.6569 7.34315 39 9 39H14V22.5L6 16.5Z" fill="#4285F4" />
      <path d="M42 16.5V36C42 37.6569 40.6569 39 39 39H34V22.5L42 16.5Z" fill="#34A853" />
      <path d="M34 22.5V11L42 16.5L34 22.5Z" fill="#FBBC04" />
      <path d="M14 22.5V11L24 18.5L34 11V22.5L24 30L14 22.5Z" fill="#EA4335" />
      <path
        d="M6 16.5L14 22.5V11L11.2 8.9C8.9 7.2 6 8.8 6 11.7V16.5Z"
        fill="#C5221F"
      />
      <path
        d="M42 16.5L34 22.5V11L36.8 8.9C39.1 7.2 42 8.8 42 11.7V16.5Z"
        fill="#FBBC04"
      />
    </svg>
  );
}

export function ProjectAppIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      {/* Back folder tab */}
      <path
        d="M4 9.5C4 7.84315 5.34315 6.5 7 6.5H12.2C13.05 6.5 13.86 6.86 14.43 7.49L15.7 8.9C16.08 9.32 16.62 9.56 17.18 9.56H25C26.6569 9.56 28 10.9031 28 12.56V22.5C28 24.1569 26.6569 25.5 25 25.5H7C5.34315 25.5 4 24.1569 4 22.5V9.5Z"
        fill="#DCEBFF"
      />
      {/* Front folder body */}
      <rect x="4" y="11" width="24" height="14.5" rx="3" fill="#FFFFFF" />
      {/* Subtle code brackets on folder */}
      <path
        d="M13 16L10.5 18.2L13 20.4M19 16L21.5 18.2L19 20.4M17 15.2L15 21.2"
        stroke="#0A84FF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CertificateAppIcon({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      {/* Diploma Paper */}
      <rect x="5" y="5" width="22" height="22" rx="3.2" fill="#FFFFFF" />
      <rect x="8.5" y="9.5" width="11" height="2.2" rx="1.1" fill="#D1D5DB" />
      <rect x="8.5" y="13.5" width="8.5" height="2" rx="1" fill="#E5E7EB" />
      <rect x="8.5" y="17.5" width="6.5" height="2" rx="1" fill="#E5E7EB" />
      {/* Gold Seal + Ribbon */}
      <path d="M19.5 19.5L18.2 25.5L21 23.8L23.8 25.5L22.5 19.5" fill="#FF9500" />
      <circle cx="21" cy="17.5" r="4.2" fill="#FFCC00" stroke="#FFFFFF" strokeWidth="1.2" />
      <path
        d="M19.4 17.5L20.5 18.6L22.7 16.4"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HobbyAppIcon({ className }) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none">
      <defs>
        <linearGradient id={`${id}-pal`} x1="6" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E5E7EB" />
        </linearGradient>
        <linearGradient id={`${id}-brush`} x1="20" y1="6" x2="29" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <path
        d="M17.5 7.5C10.8 7.5 5.5 12.6 5.5 19C5.5 25.4 10.8 30.5 17.5 30.5C19.3 30.5 20.4 29.3 20.4 27.9C20.4 27.2 20.1 26.6 19.8 26.1C19.5 25.6 19.3 25 19.3 24.4C19.3 23.2 20.3 22.2 21.5 22.2H24.1C27.4 22.2 29.5 19.8 29.5 16.8C29.5 11.6 24.1 7.5 17.5 7.5Z"
        fill="#000000"
        fillOpacity="0.16"
      />
      {/* 3D Palette Body */}
      <path
        d="M17.5 6C10.8 6 5.5 11.1 5.5 17.5C5.5 23.9 10.8 29 17.5 29C19.3 29 20.4 27.8 20.4 26.4C20.4 25.7 20.1 25.1 19.8 24.6C19.5 24.1 19.3 23.5 19.3 22.9C19.3 21.7 20.3 20.7 21.5 20.7H24.1C27.4 20.7 29.5 18.3 29.5 15.3C29.5 10.1 24.1 6 17.5 6Z"
        fill={`url(#${id}-pal)`}
      />
      {/* Glossy 3D Paint Blobs */}
      <circle cx="11.5" cy="14.5" r="2.2" fill="#FF3B30" />
      <circle cx="10.9" cy="13.8" r="0.6" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="16" cy="10.8" r="2.2" fill="#FFCC00" />
      <circle cx="15.4" cy="10.1" r="0.6" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="21.5" cy="11.8" r="2.1" fill="#34C759" />
      <circle cx="20.9" cy="11.1" r="0.6" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="11.5" cy="20.2" r="2.2" fill="#007AFF" />
      <circle cx="10.9" cy="19.5" r="0.6" fill="#FFFFFF" fillOpacity="0.7" />
      <circle cx="24" cy="16.4" r="1.8" fill="#AF52DE" />
      {/* Paintbrush */}
      <path d="M27.8 6.8L29.6 8.6L21.8 18.2L19.6 16.4L27.8 6.8Z" fill={`url(#${id}-brush)`} />
      <path d="M19.6 16.4L21.8 18.2L19.2 20.8C18.3 21.5 17.2 20.6 17.6 19.6L19.6 16.4Z" fill="#E5E7EB" />
      <path d="M17.6 19.6C17.2 20.6 18.3 21.5 19.2 20.8L18.1 21.8C17.1 22.3 16.3 21.3 17 20.3L17.6 19.6Z" fill="#EC4899" />
    </svg>
  );
}

export function LinkedInSolidIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function GitHubSolidIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/* Authentic macOS Blue Folder SVG */
export function MacFolderIcon({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-md`} fill="none">
      <path
        d="M6 16C6 12.6863 8.68629 10 12 10H23.5147C25.106 10 26.6321 10.6321 27.7574 11.7574L30.2426 14.2426C31.3679 15.3679 32.894 16 34.4853 16H52C55.3137 16 58 18.6863 58 22V48C58 51.3137 55.3137 54 52 54H12C8.68629 54 6 51.3137 6 48V16Z"
        fill="url(#folderBack)"
      />
      <rect x="6" y="20" width="52" height="34" rx="6" fill="url(#folderFront)" />
      <path d="M6 26H58" stroke="white" strokeOpacity="0.35" strokeWidth="1" />
      <defs>
        <linearGradient id="folderBack" x1="32" y1="10" x2="32" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#45A2F8" />
          <stop offset="1" stopColor="#2F88E8" />
        </linearGradient>
        <linearGradient id="folderFront" x1="32" y1="20" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#77C5FF" />
          <stop offset="1" stopColor="#3B99F7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Authentic macOS Document / Certificate Icon */
export function MacDocumentIcon({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-md`} fill="none">
      <path
        d="M14 10C14 7.79086 15.7909 6 18 6H40L52 18V54C52 56.2091 50.2091 58 48 58H18C15.7909 58 14 56.2091 14 54V10Z"
        fill="#FFFFFF"
      />
      <path d="M40 6L52 18H44C41.7909 18 40 16.2091 40 14V6Z" fill="#E5E7EB" />
      <rect x="21" y="26" width="22" height="3" rx="1.5" fill="#9CA3AF" />
      <rect x="21" y="33" width="18" height="3" rx="1.5" fill="#D1D5DB" />
      <rect x="21" y="40" width="14" height="3" rx="1.5" fill="#D1D5DB" />
      <circle cx="42" cy="44" r="6" fill="#34C759" />
      <path d="M39.5 44L41.2 45.7L44.8 42.2" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Authentic macOS PDF Document Icon */
export function MacPdfIcon({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" className={`${className} drop-shadow-md`} fill="none">
      <path
        d="M14 10C14 7.79086 15.7909 6 18 6H40L52 18V54C52 56.2091 50.2091 58 48 58H18C15.7909 58 14 56.2091 14 54V10Z"
        fill="#FFFFFF"
      />
      <path d="M40 6L52 18H44C41.7909 18 40 16.2091 40 14V6Z" fill="#E5E7EB" />
      <rect x="20" y="25" width="24" height="11" rx="2.5" fill="#FF3B30" />
      <text
        x="32"
        y="33.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.5"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        PDF
      </text>
      <rect x="20" y="41" width="24" height="2.8" rx="1.4" fill="#D1D5DB" />
      <rect x="20" y="46.5" width="17" height="2.8" rx="1.4" fill="#E5E7EB" />
    </svg>
  );
}

export const APP_META = {
  project: {
    id: 'project',
    label: 'Project',
    kind: 'folder',
    icon: ProjectAppIcon,
    image: '/assets/icon-project.jpg',
    gradient: 'from-[#5AC8FA] via-[#2B95FF] to-[#0066FF]',
  },
  sertifikat: {
    id: 'sertifikat',
    label: 'Sertifikat',
    kind: 'document',
    icon: CertificateAppIcon,
    image: '/assets/icon-sertifikat.jpg',
    gradient: 'from-[#34C759] to-[#178A3B]',
  },
  hobi: {
    id: 'hobi',
    label: 'Hobi',
    icon: HobbyAppIcon,
    gradient: 'from-[#FFB340] via-[#FF8A00] to-[#FF5E00]',
  },
  about: {
    id: 'about',
    label: 'Tentang',
    icon: User,
    image: '/assets/icon-tentang.jpg',
    gradient: 'from-[#FFFFFF] to-[#F5F5F7]',
  },
  contact: {
    id: 'contact',
    label: 'Gmail',
    icon: GmailIcon,
    gradient: 'from-[#FFFFFF] to-[#F3F4F6]',
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    icon: Instagram,
    customBg:
      'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    external: true,
  },
  tiktok: {
    id: 'tiktok',
    label: 'TikTok',
    icon: TikTokIcon,
    gradient: 'from-[#18181B] to-[#050505]',
    external: true,
  },
  github: {
    id: 'github',
    label: 'GitHub',
    icon: GitHubSolidIcon,
    gradient: 'from-[#2B3137] to-[#16191D]',
    external: true,
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: LinkedInSolidIcon,
    gradient: 'from-[#0A66C2] to-[#004182]',
    external: true,
  },
  cv: {
    id: 'cv',
    label: 'CV.pdf',
    kind: 'pdf',
    icon: FileText,
    gradient: 'from-[#FF3B30] to-[#D70015]',
    external: true,
  },
};

export function SquircleIcon({ appId, size = 'md', showExternalBadge = true, useMacNative = false }) {
  const meta = APP_META[appId];
  if (!meta) return null;

  const sizeClass =
    size === 'sm'
      ? 'w-11 h-11 rounded-[11px]'
      : size === 'lg'
        ? 'w-16 h-16 rounded-[16px]'
        : size === 'desktop'
          ? 'w-[78px] h-[78px] rounded-[20px]'
          : 'w-[58px] h-[58px] rounded-[15px]';

  const nativeSizeClass =
    size === 'sm'
      ? 'w-11 h-11'
      : size === 'desktop'
        ? 'w-[78px] h-[78px]'
        : 'w-14 h-14';

  if (useMacNative && meta.kind === 'pdf') {
    return <MacPdfIcon className={nativeSizeClass} />;
  }

  if (meta.image) {
    return (
      <div
        className={`relative ${sizeClass} bg-white shadow-os-icon ring-1 ring-black/10 overflow-hidden flex items-center justify-center select-none`}
      >
        <img
          src={meta.image}
          alt={meta.label}
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (useMacNative && meta.kind === 'pdf') {
    return <MacPdfIcon className={nativeSizeClass} />;
  }

  if (useMacNative && meta.kind === 'folder') {
    return <MacFolderIcon className={nativeSizeClass} />;
  }
  if (useMacNative && meta.kind === 'document') {
    return <MacDocumentIcon className={nativeSizeClass} />;
  }

  const Icon = meta.icon || FileText;
  const iconSizeClass =
    size === 'sm' ? 'w-6 h-6' : size === 'desktop' ? 'w-11 h-11' : 'w-8 h-8';

  return (
    <div
      style={meta.customBg ? { background: meta.customBg } : undefined}
      className={`relative ${sizeClass} ${
        meta.customBg ? '' : `bg-gradient-to-b ${meta.gradient}`
      } shadow-os-icon ring-1 ring-black/15 flex items-center justify-center text-white select-none`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[inherit] bg-gradient-to-b from-white/25 to-transparent" />
      <Icon className={`${iconSizeClass} stroke-[2] relative z-10`} />
      {meta.external && showExternalBadge && (
        <span className="absolute -top-1 -right-1 z-20 w-4 h-4 rounded-full bg-white text-[#1D1D1F] shadow ring-1 ring-black/15 flex items-center justify-center">
          <ArrowUpRight className="w-2.5 h-2.5 stroke-[2.5]" />
        </span>
      )}
    </div>
  );
}
