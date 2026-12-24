/**
 * Konfigurasi Data Portofolio Asri Hartini
 * ------------------------------------------------------------------
 * Ubah link media sosial, email, daftar proyek, gambar sertifikat,
 * dan data hobi di file ini tanpa perlu menyentuh kode komponen UI.
 */

export const profileData = {
  name: 'Asri Hartini',
  nickname: 'Asri',
  role: 'Full-Stack Web Developer',
  education: 'Mahasiswa D3 Manajemen Informatika',
  location: 'Bandung, Indonesia',
  statusLine: 'Full-Stack Web Dev • Bandung',
  availability: 'Available for Work',
  email: 'hartiniasri32@gmail.com',
  // Simpan file PDF CV kamu di public/assets/cv.pdf
  cvUrl: '/assets/cv.pdf',
  // Slot foto widget di tampilan Desktop/iPad (kosongkan '' jika belum ada gambar)
  desktopPhotos: [
    { id: 'photo-1', label: 'Kotak Besar 1', imageUrl: '/assets/seventeen.jpg' },
    { id: 'photo-2', label: 'Kotak Setengah 1', imageUrl: '/assets/wannaone.jpg' },
    { id: 'photo-3', label: 'Kotak Setengah 2', imageUrl: '/assets/cortis.jpg' },
    { id: 'photo-4', label: 'Kotak Besar 2', imageUrl: '/assets/1.jpg' },
    { id: 'photo-5', label: 'Kotak Besar 3', imageUrl: '/assets/2.jpg' },
    { id: 'photo-6', label: 'Kotak Besar 4', imageUrl: '/assets/3.jpg' },
    { id: 'photo-7', label: 'Persegi Panjang 1', imageUrl: '/assets/eyes-girl.jpg' },
    { id: 'photo-8', label: 'Persegi Panjang 2', imageUrl: '/assets/eyes-boy.jpg' },
  ],
  // Isi dengan URL foto asli atau path lokal (misal '/assets/foto.jpeg'),
  // biarkan kosong ('') untuk menggunakan avatar ilustrasi bawaan.
  avatarUrl: '/assets/foto.jpeg',
  bio: 'Mahasiswa D3 Manajemen Informatika yang berfokus membangun aplikasi web yang fungsional, cepat, dan nyaman digunakan — mulai dari sistem akademik, aplikasi warga, hingga Point of Sale.',
  techStack: [
    'React',
    'Node.js',
    'Express',
    'MySQL',
    'Supabase',
    'Tailwind CSS',
    'JavaScript',
    'Vercel',
  ],
  techCategories: {
    Frontend: ['React 18', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive UI'],
    'Backend & DB': ['Node.js', 'Express.js', 'MySQL', 'Supabase', 'REST API'],
    'Tools & Cloud': ['Git & GitHub', 'Vercel', 'Vite', 'Canva UI', 'VS Code'],
  },
};

export const socialLinks = {
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    handle: '@asri_hartini_a.h',
    url: 'https://www.instagram.com/asri_hartini_a.h?dmpr=MWhtdHgzMGtmYWs0eg==',
    appUrl: 'instagram://user?username=asri_hartini_a.h',
    toastMessage: 'Membuka Instagram...',
  },
  tiktok: {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@auahhh486',
    url: 'https://www.tiktok.com/@auahhh486?_r=1&_t=ZS-9CSLRuitc97',
    toastMessage: 'Membuka TikTok...',
  },
  github: {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/aci846000',
    url: 'https://github.com/aci846000',
    toastMessage: 'Membuka GitHub...',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/asri-hartini',
    url: 'https://www.linkedin.com/in/asri-hartini',
    appUrl: 'linkedin://in/asri-hartini',
    toastMessage: 'Membuka LinkedIn...',
  },
  gmail: {
    id: 'gmail',
    label: 'Gmail',
    handle: 'hartiniasri32@gmail.com',
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=hartiniasri32@gmail.com',
    toastMessage: 'Membuka Gmail...',
  },
};

export const projectCategories = ['Semua', 'Full-Stack', 'Frontend', 'Sistem'];

export const projectsData = [
  {
    id: 'saku-bumi',
    title: 'Saku Bumi — Sistem Warga & Lingkungan',
    category: 'Full-Stack',
    thumbnailUrl: '/assets/saku-bumi.jpg',
    tint: 'from-emerald-50 via-teal-50 to-emerald-100/80',
    description:
      'Sistem manajemen terpadu lingkungan Bumi Hade RW 11 (didukung Digitech University) untuk mengelola Bank Sampah, Buruan SAE, Rumah Maggot, pemesanan hasil panen, serta Portal Warga & kas harian pengurus.',
    tech: ['React', 'Supabase', 'Tailwind CSS', 'Vercel'],
    domain: 'digi-apa.vercel.app',
    demoUrl: 'https://digi-apa.vercel.app/',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dotColor: 'bg-emerald-500',
    year: '2026',
  },
  {
    id: 'pkbm-bina-mandiri',
    title: 'PKBM Bina Mandiri — LMS & SPMB',
    category: 'Full-Stack',
    thumbnailUrl: '/assets/pkbm.jpg',
    tint: 'from-amber-50 via-orange-50 to-amber-100/80',
    description:
      'Platform web end-to-end LMS & SPMB dengan CBT terenkripsi, presensi otomatis, e-Rapor digital, modul SIBI Kemendikdasmen, Kartu Pelajar Digital 3D, video tutorial Remotion, serta deployment mandiri di Linux VPS (Nginx & PM2).',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'Linux VPS'],
    domain: 'pkbmbinamandiri.sch.id',
    demoUrl: 'https://www.pkbmbinamandiri.sch.id/',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dotColor: 'bg-amber-500',
    year: '2025',
  },
  {
    id: 'fitrah-tumbuh',
    title: 'Fitrah Tumbuh — Company Profile & Landscape',
    category: 'Full-Stack',
    thumbnailUrl: '/assets/fitrah-tumbuh.jpg',
    tint: 'from-amber-50 via-stone-50 to-amber-100/70',
    description:
      'Platform web interaktif & rebranding digital layanan agrikultur dan lansekap asri (OJT PT Pelita Batara Media), dilengkapi katalog portofolio dinamis, formulir konsultasi & lead management terintegrasi backend.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Vercel'],
    domain: 'fitrah-tumbuh-asri.vercel.app',
    demoUrl: 'https://fitrah-tumbuh-asri.vercel.app/',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200/80',
    dotColor: 'bg-violet-500',
    year: '2025',
  },
  {
    id: 'mahir-speaking',
    title: 'Mahir Speaking — AI & Talent E-Learning',
    category: 'Full-Stack',
    thumbnailUrl: '/assets/mahir.jpg',
    tint: 'from-sky-50 via-lime-50 to-sky-100/80',
    description:
      'Platform E-Learning Bahasa Inggris berbasis Mashira AI Companion 24/7 & pemetaan bakat ST-30 (OJT PT Pelita Batara Media × P3), dilengkapi LMS Student Area, gamifikasi XP/leaderboard, Midtrans, dan dashboard admin.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Supabase', 'Midtrans'],
    domain: 'mahirspeaking.com',
    demoUrl: 'https://www.mahirspeaking.com/',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200/80',
    dotColor: 'bg-rose-500',
    year: '2025',
  },
  {
    id: 'bbpvp-bandung',
    title: 'LogRecap BBPVP — Web E-Learning Platform',
    category: 'Full-Stack',
    thumbnailUrl: '/assets/bbpvp.jpg',
    tint: 'from-slate-100 via-zinc-50 to-slate-200/70',
    description:
      'Platform e-learning berbasis web untuk otomatisasi rekapitulasi data pelatihan BBPVP Bandung secara terpusat, dilengkapi manajemen peserta (CRUD) dinamis, pencarian kilat, dan UI/UX responsif.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
    domain: 'log-recap-bbpvp.vercel.app',
    demoUrl: 'https://log-recap-bbpvp.vercel.app/',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
    dotColor: 'bg-sky-500',
    year: '2025',
  },
];

export const certificatesData = [
  {
    id: 'len-pkl',
    title: 'Magang PKL — Divisi Human Capital Service & Project Deployment Center',
    issuer: 'PT Len Industri (Persero)',
    logoUrl: '/assets/logo-len.png',
    year: '2025',
    category: 'Industri',
    credentialId: 'LEN-PKL-HCS-PDC',
    description:
      'Menyelesaikan program Praktik Kerja Lapangan (PKL) di PT Len Industri (Persero) pada Divisi Human Capital Service & Project Deployment Center.',
    tint: 'from-sky-50 to-blue-100/70',
    badgeColor: 'bg-sky-100 text-sky-700',
    imageUrl: '',
    pdfUrl: '/certificates/len-ojt.pdf',
  },
  {
    id: 'len-magenta',
    title: 'Konversi Program Magang MAGENTA',
    issuer: 'PT Len Industri (Persero)',
    logoUrl: '/assets/logo-len.png',
    year: '2025',
    category: 'MAGENTA BUMN',
    credentialId: 'LEN-MAGENTA-2025',
    description:
      'Sertifikat konversi program Magang Generasi Bertalenta (MAGENTA) BUMN di PT Len Industri (Persero).',
    tint: 'from-sky-50 to-indigo-100/70',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    imageUrl: '',
    pdfUrl: '/certificates/len-magenta.pdf',
  },
  {
    id: 'len-cv-linkedin',
    title: 'Crafting Effective CV & LinkedIn Profile',
    issuer: 'PT Len Industri (Persero)',
    logoUrl: '/assets/logo-len.png',
    year: '2025',
    category: 'Career Dev',
    credentialId: 'LEN-CAREER-2025',
    description:
      'Pelatihan penyusunan CV profesional yang efektif dan optimasi profil LinkedIn yang diselenggarakan oleh PT Len Industri (Persero).',
    tint: 'from-blue-50 to-cyan-100/70',
    badgeColor: 'bg-sky-100 text-sky-700',
    imageUrl: '',
    pdfUrl: '/certificates/len-crafting.pdf',
  },
  {
    id: 'pelita-batara-ojt',
    title: 'Full-Stack Web Developer (On the Job Training)',
    issuer: 'PT Pelita Batara Media',
    logoUrl: '/assets/logo-pelita.png',
    year: '2026',
    category: 'OJT / Magang',
    credentialId: 'PBM-OJT-FSWD-2026',
    description:
      'Menyelesaikan On the Job Training (OJT) sebagai Full-Stack Web Developer di PT Pelita Batara Media dengan membangun Mahir Speaking dan rebranding Fitrah Tumbuh.',
    tint: 'from-violet-50 to-purple-100/70',
    badgeColor: 'bg-violet-100 text-violet-700',
    imageUrl: '',
    pdfUrl: '/certificates/pt-pelita.pdf',
  },
  {
    id: 'scam-ready-asean',
    title: 'Pelatihan Scam Ready ASEAN',
    issuer: 'Scam Ready ASEAN',
    logoUrl: 'https://www.google.com/s2/favicons?domain=aseanfoundation.org&sz=256',
    year: '2025',
    category: 'Pelatihan',
    credentialId: 'ASEAN-SCAM-READY',
    description:
      'Menyelesaikan pelatihan literasi keamanan digital dan pencegahan penipuan daring tingkat regional melalui program Scam Ready ASEAN.',
    tint: 'from-rose-50 to-pink-100/70',
    badgeColor: 'bg-rose-100 text-rose-700',
    imageUrl: '',
    pdfUrl: '/certificates/asean.pdf',
  },
  {
    id: 'bbpvp-web',
    title: 'Pelatihan Pengembangan Website',
    issuer: 'BBPVP Bandung — Kemnaker RI',
    logoUrl: 'https://www.google.com/s2/favicons?domain=kemnaker.go.id&sz=256',
    year: '2026',
    category: 'Kemnaker RI',
    credentialId: 'BBPVP-WEB-2026',
    description:
      'Pelatihan intensif pengembangan website modern (UI/UX, HTML, CSS, React, Node.js, Express, MySQL) di Balai Besar Pelatihan Vokasi dan Produktivitas Bandung.',
    tint: 'from-emerald-50 to-teal-100/70',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    imageUrl: '',
    pdfUrl: '/certificates/bbpvp-website.pdf',
  },
  {
    id: 'bbpvp-office',
    title: 'Practical Office Lanjutan',
    issuer: 'BBPVP Bandung — Kemnaker RI',
    logoUrl: 'https://www.google.com/s2/favicons?domain=kemnaker.go.id&sz=256',
    year: '2025',
    category: 'Kemnaker RI',
    credentialId: 'BBPVP-OFFICE-ADV',
    description:
      'Sertifikasi kompetensi pengoperasian aplikasi perkantoran tingkat lanjutan untuk pengolahan data, dokumen, dan presentasi profesional.',
    tint: 'from-teal-50 to-cyan-100/70',
    badgeColor: 'bg-teal-100 text-teal-700',
    imageUrl: '/certificates/office-lanjutan.jpeg',
  },
  {
    id: 'bbpvp-fishbone',
    title: 'Peningkatan Produktivitas dengan Teknik Praktis (Metode Fishbone)',
    issuer: 'BBPVP Bandung — Kemnaker RI',
    logoUrl: 'https://www.google.com/s2/favicons?domain=kemnaker.go.id&sz=256',
    year: '2025',
    category: 'Kemnaker RI',
    credentialId: 'BBPVP-FISHBONE',
    description:
      'Pelatihan analisis akar masalah dan peningkatan produktivitas kerja menggunakan teknik praktis metode diagram Fishbone.',
    tint: 'from-amber-50 to-orange-100/70',
    badgeColor: 'bg-amber-100 text-amber-700',
    imageUrl: '/certificates/fishbone.jpeg',
  },
  {
    id: 'myskill-excel',
    title: 'Microsoft Excel Mastery (8 Sertifikat)',
    issuer: 'MySkill',
    logoUrl: 'https://www.google.com/s2/favicons?domain=myskill.id&sz=256',
    year: '2025',
    category: '8 Sertifikat',
    credentialId: 'MYSKILL-EXCEL-8X',
    description:
      'Menyelesaikan rangkaian 8 sertifikat kompetensi Microsoft Excel di MySkill mencakup formula, pengolahan data, lookup, pivot table, dan visualisasi.',
    tint: 'from-orange-50 to-amber-100/70',
    badgeColor: 'bg-orange-100 text-orange-700',
    imageUrl: '/certificates/myskill-1.jpeg',
    galleryImages: [
      '/certificates/myskill-1.jpeg',
      '/certificates/myskill-2.jpeg',
      '/certificates/myskill-3.jpeg',
      '/certificates/myskill-4.jpeg',
      '/certificates/myskill-5.jpeg',
      '/certificates/myskill-6.jpeg',
      '/certificates/myskill-7.jpeg',
      '/certificates/myskill-8.jpeg',
    ],
  },
];

export const hobbiesData = {
  intro:
    'Di luar jam ngoding dan kuliah, aku suka menyeimbangkan logika dengan eksplorasi visual dan musik agar ide selalu segar.',
  items: [
    {
      id: 'canva-design',
      title: 'Desain Grafis & UI di Canva',
      tag: 'Visual Design',
      description:
        'Merancang poster acara, feed media sosial, hingga wireframe cepat dengan permainan warna cerah dan tipografi yang bersih.',
      cardBg: 'bg-gradient-to-br from-amber-50 to-orange-50/80',
      iconBg: 'bg-amber-500 text-white',
      span: 'col-span-2',
      tools: ['Canva', 'Layouting', 'Color Palette'],
    },
    {
      id: 'digital-illustration',
      title: 'Ilustrasi Digital',
      tag: 'Kreatif',
      description:
        'Eksplorasi gambar karakter, stiker pastel, dan ikon vektor tipis untuk mempercantik proyek web.',
      cardBg: 'bg-gradient-to-br from-rose-50 to-pink-50/80',
      iconBg: 'bg-rose-500 text-white',
      span: 'col-span-1',
      tools: ['Vector Art', 'Doodling'],
    },
    {
      id: 'music-vibes',
      title: 'Playlist & Musik',
      tag: 'Mood Booster',
      description:
        'Menemani sesi debugging larut malam dengan lo-fi beats, indie pop Indonesia, dan akustik santai.',
      cardBg: 'bg-gradient-to-br from-violet-50 to-indigo-50/80',
      iconBg: 'bg-violet-500 text-white',
      span: 'col-span-1',
      tools: ['Lo-Fi', 'Indie Pop'],
    },
  ],
  favoriteTracks: [
    { title: 'Coding in Bandung Rain', artist: 'Lo-Fi Study Beats', duration: '3:12' },
    { title: 'Afternoon Matcha', artist: 'Indie Acoustic', duration: '2:48' },
    { title: 'Midnight Commit', artist: 'Chill Synthwave', duration: '3:35' },
  ],
};
