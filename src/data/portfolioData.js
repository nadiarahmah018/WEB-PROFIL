const placeholder = (text, w = 800, h = 450) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#3a0d12"/><circle cx="82%" cy="18%" r="${h * 0.42}" fill="#7a141a"/><text x="50%" y="55%" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="72" fill="#f5f0eb">${text}</text></svg>`,
  )

export const profile = {
  name: 'Nadia Rahmah',
  status: 'Mahasiswa S1 Informatika · Asisten Lab OS',
  semester: 'Semester 5',
  city: 'Samarinda',
  photo: '/foto_profile.png' || placeholder('NR', 800, 1000),
  github: 'https://github.com/nadiarahmah018',
  linkedin: 'https://linkedin.com/in/nadia-rahmah-51075645',
  whatsapp: '+62 831 1626 2390',
  instagram: 'ndiarahmah08',
  email: 'nadiarahmah08i2@gmail.com',
}

export const navLinks = [
  { id: 'profil', label: 'Profil' },
  { id: 'kemampuan', label: 'Kemampuan' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'kontak', label: 'Kontak' },
]

export const highlights = [
  { title: 'Slicing UI responsif', text: 'Menerjemahkan desain menjadi tampilan yang rapi di ponsel maupun desktop.' },
  { title: 'Web & mobile', text: 'Mengembangkan aplikasi web dan mobile, dari antarmuka hingga integrasinya.' },
  { title: 'Eksperimen machine learning', text: 'Mencoba klasifikasi citra dan clustering dengan Python.' },
]

export const skillGroups = [
  { title: 'Bahasa & Web', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'C++', 'Java', 'Dart', 'VB.NET'] },
  { title: 'Mobile & UI/UX', items: ['Flutter', 'Figma', 'Canva', 'Tailwind CSS', 'React (dasar)'] },
  { title: 'Data & ML', items: ['Google Colab', 'Jupyter Notebook', 'MobileNetV2 / CNN', 'K-Means'] },
  { title: 'Tools & Lainnya', items: ['Git', 'GitHub', 'MySQL', 'VirtualBox (Ubuntu Linux)'] },
]

export const projectFilters = ['Semua', 'Web', 'Mobile', 'ML/AI']

export const projects = [
  {
    title: 'KopiKita',
    category: 'Mobile',
    role: 'Mobile Developer',
    summary: 'Aplikasi mobile pemesanan kopi dengan antarmuka checkout dan integrasi Git.',
    stack: ['Flutter', 'Dart', 'Git'],
    image: '/AppKopiKita.png',
    link: profile.github,
  },
  {
    title: 'UNMUL Peduli',
    category: 'Web',
    role: 'System Analyst',
    summary: 'Platform web dengan dokumentasi project charter, WBS, EVM, dan kebutuhan sistem.',
    stack: ['Charter', 'WBS', 'EVM', 'Kebutuhan Sistem'],
    image: '/WebUnmulPeduli.png' || placeholder('UNMUL Peduli'),
    link: profile.github,
  },
  {
    title: 'Kampoeng Jalak Bali',
    category: 'Web',
    role: 'Web Developer',
    summary: 'Website profil dan promosi Kampoeng Jalak Bali.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    image: '/WebKJB.png' || placeholder('Jalak Bali'),
    link: profile.github,
  },
  {
    title: 'Klasifikasi RealWaste & Berry CNN',
    category: 'ML/AI',
    role: 'Eksperimen ML',
    summary: 'Eksperimen klasifikasi citra sampah (RealWaste) dan buah beri dengan CNN.',
    stack: ['Python', 'Google Colab', 'MobileNetV2 / CNN'],
    image: '/BerryML.png' || placeholder('CNN'),
    link: profile.github,
  },
]

export const education = {
  degree: 'S1 Informatika',
  school: 'Fakultas Teknik, Universitas Mulawarman',
  city: 'Samarinda',
  period: 'Juli 2024 – Juni 2028 (rencana)',
}

export const experience = {
  role: 'Jurusan IPA',
  place: 'MAN PASER',
  period: 'Juli 2021 – Juli 2024',
}

export const certificates = [
  {
    category: 'Publikasi / Riset',
    title: 'Literasi Keuangan Digital dengan Money Lover',
    year: '',
    issuer: 'Dharma: Jurnal Pengabdian Masyarakat',
    summary: 'Artikel pengabdian masyarakat tentang literasi keuangan digital bagi DWP Kemenperin UPT Samarinda.',
  },
  {
    category: 'Pengalaman / Lab',
    title: 'Asisten Laboratorium Sistem Operasi',
    year: 'Juli 2025 – Desember 2026',
    issuer: 'Laboratorium Informatika, Universitas Mulawarman',
    summary: 'Menyusun modul praktikum dan soal ujian (Deadlock & Storage Management), membimbing sesi lab mingguan, menangani kendala teknis mahasiswa, serta menilai posttest dan ujian akhir praktikum.',
  },
  {
    category: 'Kegiatan & Pelatihan',
    title: '',
    year: '',
    issuer: '', 
    summary: '',
  },
]
