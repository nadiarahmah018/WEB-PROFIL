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
  photo: '/foto-profile.JPG' || placeholder('NR', 800, 1000),
  github: 'https://github.com/nadiarahmah018',
  linkedin: 'https://linkedin.com/in/nadia-rahmah-510756457',
  instagram: 'ndiarhmh_',
  email: 'nadiarahmah08i2@gmail.com',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kemampuan', label: 'Kemampuan' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'sertifikat', label: 'Sertifikat' },
  { id: 'kontak', label: 'Kontak' },
]

export const about = {
    text: 'Saya merupakan mahasiswa semester 5 S1 Informatika, Fakultas Teknik, Universitas Mulawarman, dengan minat pada pengembangan antarmuka dan teknologi digital. Memiliki ketertarikan dalam membangun website dan aplikasi mobile yang responsif serta interaktif menggunakan React, Flutter, Tailwind CSS, dan Figma. Pengalaman sebagai Asisten Laboratorium Sistem Operasi melatih saya dalam komunikasi teknis, pemecahan masalah, serta menyampaikan konsep yang kompleks dengan cara yang sederhana. Saya ingin berkontribusi sebagai Front-End Developer atau UI/UX Designer dalam menciptakan produk digital yang fungsional, menarik, dan berorientasi pada pengalaman pengguna.',
    facts: ['Samarinda, Kalimantan Timur, Indonesia'],
}

export const highlights = [
  { title: 'Slicing UI responsif', text: 'Menerjemahkan desain menjadi tampilan yang rapi di ponsel maupun desktop.' },
  { title: 'Web & mobile', text: 'Mengembangkan aplikasi web dan mobile, dari antarmuka hingga integrasinya.' },
  { title: 'Eksperimen machine learning', text: 'Mencoba klasifikasi citra dan clustering dengan Python.' },
]

export const skillGroups = [
  { title: 'Web & UI', items: ['HTML', 'CSS', 'PHP', 'JavaScript', 'Tailwind CSS', 'React', 'Figma'],},
  { title: 'Mobile & Backend', items: ['Flutter', 'Dart', 'MySQL', 'Firebase'], },
  { title: 'Data & Sistem', items: ['Python', 'Google Colab', 'Git/GitHub', 'Linux'], },
]

export const projectFilters = ['Semua', 'Web', 'Mobile', 'ML/AI']

export const projects = [
  {
    title: 'KopiKita',
    category: 'Mobile',
    role: 'Mobile Developer',
    summary: 'Aplikasi Flutter pesan kopi tanpa antre dengan pelacakan pesanan realtime.',
    stack: ['Flutter', 'Dart', 'Git', 'Firebase'],
    image: '/AppKopiKita.png',
    link: 'https://github.com/ORU25/KopiKita',
  },
  {
    title: 'UNMUL Peduli',
    category: 'Web',
    role: 'System Analyst',
    summary: 'Platform web dengan dokumentasi project charter, WBS, EVM, dan kebutuhan sistem.',
    stack: ['Charter', 'WBS', 'EVM', 'Kebutuhan Sistem', 'react'],
    image: '/WebUnmulPeduli.png' || placeholder('UNMUL Peduli'),
    link: 'https://unmul-peduli.vercel.app/',
  },
  {
    title: 'Kampoeng Jalak Bali',
    category: 'Web',
    role: 'Web Developer',
    summary: 'Website profil dan promosi Kampoeng Jalak Bali.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    image: '/WebKJB.png' || placeholder('Jalak Bali'),
    link: 'https://www.kampoengjalakbali.com/',
  },
  {
    title: 'Klasifikasi Berry CNN',
    category: 'ML/AI',
    role: 'Eksperimen ML',
    summary: 'Eksperimen buah beri dengan CNN.',
    stack: ['Python', 'Google Colab', 'MobileNetV2 / CNN'],
    image: '/BerryML.png' || placeholder('CNN'),
    link: 'https://berryvission.streamlit.app/',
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
    id: 'aslab-so',
    category: 'Pengalaman',
    title: 'Asisten Laboratorium Sistem Operasi',
    year: 'Juli 2025 – Desember 2026',
    issuer: 'Laboratorium Informatika, Universitas Mulawarman',
    summary:
      'Menyusun modul praktikum dan soal ujian (Deadlock & Storage Management), membimbing sesi lab mingguan, menangani kendala teknis mahasiswa, serta menilai posttest dan ujian akhir praktikum.',
    image: '/certs/aslab-so.pdf',
  },
  {
    id: 'ibm-data-science',
    category: 'Pelatihan',
    title: 'Enterprise Data Science in Practice',
    year: '2026',
    issuer: 'IBM SkillsBuild',
    summary:
      'Mempelajari penerapan data science dalam lingkungan perusahaan untuk mendukung analisis data dan pengambilan keputusan bisnis.',
    image: '/certs/ibm-data-science.pdf',
  },
    {
    id: 'dicoding-python',
    category: 'Pelatihan',
    title: 'Memulai Pemrograman dengan Python',
    year: '2024',
    issuer: 'Dicoding Indonesia',
    summary:
      'Mempelajari dasar pemrograman Python, meliputi tipe data, percabangan, perulangan, array, matriks, fungsi, OOP, unit testing, dan penggunaan library Python.',
    image: '/certs/python-dicoding.pdf',
    
  },
]
