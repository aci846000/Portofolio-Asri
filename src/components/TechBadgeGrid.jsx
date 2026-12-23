import React from 'react';

function ReactSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.35">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function JsSvg({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <rect width="40" height="40" fill="#F7DF1E" />
      <path
        d="M21.2 31.2c0 2.6-1.5 4-3.9 4-1.7 0-2.8-.8-3.5-2l2.1-1.3c.4.7.8 1.1 1.5 1.1.8 0 1.2-.3 1.2-1.7v-9.2h2.6v9.1zm7 4c-2.4 0-4-1.1-4.8-2.6l2.1-1.3c.6 1 1.3 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.2-1.8-3.2-4 0-2 1.5-3.6 3.9-3.6 1.7 0 2.9.6 3.8 2.1l-2.1 1.3c-.4-.8-.9-1.1-1.7-1.1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.3 1 3.6 2 3.6 4.2 0 2.4-1.8 3.7-4.4 3.7z"
        fill="#1D1D1F"
      />
    </svg>
  );
}

function Html5Svg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#E34F26" />
      <path d="M12 3.5v17l6-1.5L19.4 3.5H12z" fill="#EF652A" />
      <path
        d="M12 9.5H8.5L8.3 7.2H12V5H6l.6 6.7H12V9.5zm0 5.8l-2.6-.7-.2-1.9H7l.3 3.6L12 17.6v-2.3z"
        fill="#EBEBEB"
      />
      <path
        d="M12 9.5v2.2h2.9l-.3 3-2.6.7v2.3l4.7-1.3.6-6.9H12zm0-4.5v2.2h5.7l.2-2.2H12z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function Css3Svg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#1572B6" />
      <path d="M12 3.5v17l6-1.5L19.4 3.5H12z" fill="#33A9DC" />
      <path
        d="M12 9.5H8.2l.2 2.2H12V9.5zm0-4.5H6l.2 2.2H12V5zm0 10.3l-2.6-.7-.2-1.9H7l.3 3.6L12 17.6v-2.3z"
        fill="#EBEBEB"
      />
      <path
        d="M12 9.5v2.2h2.9l-.3 3-2.6.7v2.3l4.7-1.3.6-6.9H12zm0-4.5v2.2h5.7l.2-2.2H12z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function TailwindSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#06B6D4">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
    </svg>
  );
}

function NodeSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path d="M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9L12 1.8z" fill="#539E43" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function ExpressSvg({ className = 'w-7 h-7', darkBg = false }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <text
        x="16"
        y="20.5"
        textAnchor="middle"
        fill={darkBg ? '#FFFFFF' : '#1D1D1F'}
        fontSize="14.5"
        fontWeight="500"
        letterSpacing="-0.8"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        ex
      </text>
    </svg>
  );
}

function MySqlSvg({ className = 'w-7 h-7', lightText = false }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none">
      <path
        d="M24.5 20.5c-1.4-2.2-3.6-3.7-6.3-4.1-1.5-.2-2.6-1-3.3-2.3-.7-1.3-1-2.8-2.2-3.7-1.1-.8-2.7-.9-3.9-.3-.5.3-.9.7-1.1 1.2.9-.2 1.7.1 2.2.8.5.7.6 1.7 1.1 2.5.8 1.3 2.1 2.2 3.6 2.5 1.8.4 3.4 1.3 4.5 2.7.6.7 1.3 1.2 2.2 1.4.4.1.9.1 1.3 0-.1-.2-.1-.5-.1-.7z"
        fill={lightText ? '#FFFFFF' : '#00758F'}
      />
      <text
        x="16"
        y="25.5"
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        <tspan fill={lightText ? '#FFFFFF' : '#00758F'}>My</tspan>
        <tspan fill={lightText ? '#F29111' : '#F29111'}>SQL</tspan>
      </text>
    </svg>
  );
}

function VsCodeSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M17.5 2.2L21.5 4.1v15.8l-4 1.9L9.2 14.3l-4.9 3.7L2.5 16.8V7.2L4.3 6l4.9 3.7 8.3-7.5z"
        fill="#007ACC"
      />
      <path d="M17.5 2.2v19.6l4-1.9V4.1l-4-1.9z" fill="#1F9CF0" />
      <path d="M17.5 7.4L11.8 12l5.7 4.6V7.4z" fill="#FFFFFF" fillOpacity="0.22" />
    </svg>
  );
}

function GitSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <rect
        x="4.2"
        y="4.2"
        width="15.6"
        height="15.6"
        rx="2.6"
        transform="rotate(45 12 12)"
        fill="#F05032"
      />
      <circle cx="12" cy="8.8" r="1.5" fill="#FFFFFF" />
      <circle cx="12" cy="15.6" r="1.5" fill="#FFFFFF" />
      <circle cx="15.6" cy="12" r="1.5" fill="#FFFFFF" />
      <path d="M12 8.8v6.8M12 8.8l3.6 3.2" stroke="#FFFFFF" strokeWidth="1.6" />
    </svg>
  );
}

function GitHubMiniSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#181717">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function FigmaSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path d="M8.5 2.5h3.5v6.3H8.5a3.15 3.15 0 010-6.3z" fill="#F24E1E" />
      <path d="M12 2.5h3.5a3.15 3.15 0 010 6.3H12V2.5z" fill="#FF7262" />
      <path d="M12 8.8h3.5a3.15 3.15 0 010 6.3H12V8.8z" fill="#1ABCFE" />
      <path d="M8.5 8.8H12v6.3H8.5a3.15 3.15 0 010-6.3z" fill="#A259FF" />
      <path d="M8.5 15.1H12v3.15a3.15 3.15 0 01-3.5 0 3.15 3.15 0 010-3.15z" fill="#0ACF83" />
    </svg>
  );
}

function SupabaseSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        d="M13.6 21.5c-.5.7-1.7.3-1.7-.6v-7.4h7.9c1 0 1.6 1.2.9 2l-7.1 6z"
        fill="#3ECF8E"
      />
      <path
        d="M10.4 2.5c.5-.7 1.7-.3 1.7.6v7.4H4.2c-1 0-1.6-1.2-.9-2l7.1-6z"
        fill="#24B47E"
      />
    </svg>
  );
}

function PostmanSvg({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <circle cx="12" cy="12" r="10" fill="#FF6C37" />
      <path d="M15 7.6l-5.8 5.8 1.9 1.9 5.8-5.8-1.9-1.9z" fill="#FFFFFF" />
      <circle cx="15.9" cy="8.5" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

function CanvaSvg({ className = 'w-full h-full' }) {
  const gradId = React.useId();
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" fill={`url(#${gradId})`} />
      <text
        x="20"
        y="23.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontStyle="italic"
        fontFamily="Georgia, serif"
      >
        Canva
      </text>
    </svg>
  );
}

function AntigravitySvg({ className = 'w-7 h-7' }) {
  const baseId = React.useId();
  const blueId = `${baseId}-blue`;
  const warmId = `${baseId}-warm`;
  const greenId = `${baseId}-green`;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <defs>
        <linearGradient id={blueId} x1="4" y1="20" x2="20" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <radialGradient id={warmId} cx="13.5" cy="6.2" r="7.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF5A36" />
          <stop offset="45%" stopColor="#FBBC04" />
          <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={greenId} cx="8.2" cy="8.5" r="6.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="55%" stopColor="#A3E635" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Curved Antigravity 'A' arch */}
      <path
        d="M12 3.8C9.8 3.8 8.3 6.1 6.7 11.1C5.4 15.2 4.1 18.2 3.4 19.3C3 19.9 3.5 20.5 4.2 20.3C5.6 19.9 7.1 18.5 8.1 16.5C9.2 14.3 10.4 13.1 12 13.1C13.6 13.1 14.8 14.3 15.9 16.5C16.9 18.5 18.4 19.9 19.8 20.3C20.5 20.5 21 19.9 20.6 19.3C19.9 18.2 18.6 15.2 17.3 11.1C15.7 6.1 14.2 3.8 12 3.8Z"
        fill={`url(#${blueId})`}
      />
      <path
        d="M12 3.8C9.8 3.8 8.3 6.1 6.7 11.1C5.4 15.2 4.1 18.2 3.4 19.3C3 19.9 3.5 20.5 4.2 20.3C5.6 19.9 7.1 18.5 8.1 16.5C9.2 14.3 10.4 13.1 12 13.1C13.6 13.1 14.8 14.3 15.9 16.5C16.9 18.5 18.4 19.9 19.8 20.3C20.5 20.5 21 19.9 20.6 19.3C19.9 18.2 18.6 15.2 17.3 11.1C15.7 6.1 14.2 3.8 12 3.8Z"
        fill={`url(#${greenId})`}
      />
      <path
        d="M12 3.8C9.8 3.8 8.3 6.1 6.7 11.1C5.4 15.2 4.1 18.2 3.4 19.3C3 19.9 3.5 20.5 4.2 20.3C5.6 19.9 7.1 18.5 8.1 16.5C9.2 14.3 10.4 13.1 12 13.1C13.6 13.1 14.8 14.3 15.9 16.5C16.9 18.5 18.4 19.9 19.8 20.3C20.5 20.5 21 19.9 20.6 19.3C19.9 18.2 18.6 15.2 17.3 11.1C15.7 6.1 14.2 3.8 12 3.8Z"
        fill={`url(#${warmId})`}
      />
    </svg>
  );
}

export const LANGUAGES_WEB = [
  {
    name: 'React',
    url: 'https://react.dev',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    render: () => <ReactSvg />,
  },
  {
    name: 'JavaScript',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    bg: 'bg-[#F7DF1E]',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    fullBleed: true,
    render: () => <JsSvg />,
  },
  {
    name: 'HTML5',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    render: () => <Html5Svg />,
  },
  {
    name: 'CSS3',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    render: () => <Css3Svg />,
  },
  {
    name: 'Tailwind CSS',
    url: 'https://tailwindcss.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    render: () => <TailwindSvg />,
  },
  {
    name: 'Node.js',
    url: 'https://nodejs.org',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    render: () => <NodeSvg />,
  },
  {
    name: 'Express.js',
    url: 'https://expressjs.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
    render: () => <ExpressSvg />,
  },
  {
    name: 'MySQL',
    url: 'https://www.mysql.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    render: () => <MySqlSvg />,
  },
];

export const TOOLS_LIST = [
  {
    name: 'VS Code',
    url: 'https://code.visualstudio.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    render: () => <VsCodeSvg />,
  },
  {
    name: 'Git',
    url: 'https://git-scm.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    render: () => <GitSvg />,
  },
  {
    name: 'GitHub',
    url: 'https://github.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
    render: () => <GitHubMiniSvg />,
  },
  {
    name: 'Canva',
    url: 'https://www.canva.com',
    bg: 'bg-[#00C4CC]',
    fullBleed: true,
    render: () => <CanvaSvg />,
  },
  {
    name: 'Figma',
    url: 'https://www.figma.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
    render: () => <FigmaSvg />,
  },
  { name: 'Vercel', url: 'https://vercel.com', short: '▲', bg: 'bg-[#0A0A0A]', color: 'text-white' },
  {
    name: 'Supabase',
    url: 'https://supabase.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',
    render: () => <SupabaseSvg />,
  },
  {
    name: 'Postman',
    url: 'https://www.postman.com',
    bg: 'bg-white',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
    render: () => <PostmanSvg />,
  },
  {
    name: 'Antigravity',
    url: 'https://antigravity.google',
    bg: 'bg-white',
    render: () => <AntigravitySvg />,
  },
];

export const CORE_FRAMEWORKS = [
  {
    name: 'React 18',
    url: 'https://react.dev',
    gradient: 'from-[#1B2A3A] to-[#0E1722]',
    render: () => <ReactSvg className="w-6 h-6" />,
  },
  {
    name: 'Node.js',
    url: 'https://nodejs.org',
    gradient: 'from-[#68A063] to-[#3C873A]',
    render: () => <NodeSvg className="w-6 h-6" />,
  },
  {
    name: 'Express',
    url: 'https://expressjs.com',
    gradient: 'from-[#3F4756] to-[#1A1E26]',
    render: () => <ExpressSvg className="w-6 h-6" darkBg />,
  },
  {
    name: 'MySQL',
    url: 'https://www.mysql.com',
    gradient: 'from-[#0088AA] to-[#005975]',
    render: () => <MySqlSvg className="w-7 h-7" lightText />,
  },
  {
    name: 'Supabase',
    url: 'https://supabase.com',
    gradient: 'from-[#1A2E25] to-[#0E1B15]',
    render: () => <SupabaseSvg className="w-6 h-6" />,
  },
  {
    name: 'Tailwind',
    url: 'https://tailwindcss.com',
    gradient: 'from-[#0F2A3A] to-[#081924]',
    render: () => <TailwindSvg className="w-6 h-6" />,
  },
  { name: 'Vercel', url: 'https://vercel.com', short: '▲', gradient: 'from-[#2C2C2E] to-[#0A0A0C]' },
  { name: 'REST API', url: 'https://restfulapi.net', short: '{ }', gradient: 'from-[#EC4899] to-[#BE185D]' },
];

export function TechTile({ item, size = 'md' }) {
  const [imgFailed, setImgFailed] = React.useState(false);
  const sizeClass =
    size === 'sm' ? 'w-9 h-9 rounded-[10px]' : 'w-full aspect-square max-w-[44px] rounded-[12px]';
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Buka ${item.name}`}
      className={`os-press cursor-pointer ${sizeClass} ${item.bg} overflow-hidden shadow-sm ring-1 ring-black/10 flex flex-col items-center justify-center select-none`}
    >
      {item.iconUrl && !imgFailed ? (
        <img
          src={item.iconUrl}
          alt={item.name}
          onError={() => setImgFailed(true)}
          className={item.fullBleed ? 'w-full h-full object-cover' : 'w-7 h-7 object-contain'}
        />
      ) : item.render ? (
        item.render()
      ) : (
        <span
          className={`font-bold leading-none ${item.color} ${
            item.small ? 'text-[9.5px]' : item.short?.length > 2 ? 'text-[11px]' : 'text-[15px]'
          }`}
        >
          {item.short}
        </span>
      )}
    </a>
  );
}

export default function TechBadgeGrid() {
  return (
    <div className="flex flex-col gap-3">
      {/* Card 1: LANGUAGES & WEB */}
      <section className="rounded-[22px] ios-dark-widget p-3.5">
        <p className="relative z-10 text-[10px] font-semibold tracking-wider uppercase text-[#1D1D1F]/70 mb-2.5">
          LANGUAGES &amp; WEB
        </p>
        <div className="relative z-10 grid grid-cols-6 gap-2 justify-items-center">
          {LANGUAGES_WEB.map((item) => (
            <TechTile key={item.name} item={item} />
          ))}
        </div>
      </section>

      {/* Card 2: TOOLS */}
      <section className="rounded-[22px] ios-dark-widget p-3.5">
        <p className="relative z-10 text-[10px] font-semibold tracking-wider uppercase text-[#1D1D1F]/70 mb-2.5">
          TOOLS
        </p>
        <div className="relative z-10 grid grid-cols-6 gap-2 justify-items-center">
          {TOOLS_LIST.map((item) => (
            <TechTile key={item.name} item={item} />
          ))}
        </div>
      </section>

      {/* Card 3: FRAMEWORKS & STACK */}
      <section className="rounded-[22px] ios-dark-widget p-3.5">
        <p className="relative z-10 text-[10px] font-semibold tracking-wider uppercase text-[#1D1D1F]/70 mb-2.5">
          FRAMEWORKS &amp; STACK
        </p>
        <div className="relative z-10 grid grid-cols-4 gap-x-2 gap-y-3 justify-items-center">
          {CORE_FRAMEWORKS.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Buka ${item.name}`}
              className="os-press cursor-pointer flex flex-col items-center gap-1"
            >
              <div
                className={`w-10 h-10 rounded-[11px] bg-gradient-to-b ${item.gradient} shadow-sm ring-1 ring-white/15 flex items-center justify-center text-white font-bold ${
                  item.small ? 'text-[9px]' : 'text-xs'
                }`}
              >
                {item.render ? item.render() : item.short}
              </div>
              <span className="text-[9.5px] font-semibold text-[#1D1D1F] text-center leading-tight">
                {item.name}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
