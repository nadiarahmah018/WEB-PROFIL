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
  { title: 'Web & UI', items: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React', 'Figma'] },
  { title: 'Mobile & Backend', items: ['Flutter', 'Dart', 'MySQL', 'Firebase'] },
  { title: 'Data & Sistem', items: ['Python', 'Google Colab', 'Git/GitHub', 'Linux'] },
]

export const projectFilters = ['Semua', 'Web', 'Mobile', 'ML/AI']

export const projects = [
  {
    title: 'KopiKita',
    year: '2026',
    period: 'September – Oktober 2026',
    projectType: 'Tim',
    status: 'Completed',
    category: 'Mobile',
    role: 'Mobile Developer',
    summary: 'Aplikasi pemesanan kopi berbasis Flutter dan Dart dengan arsitektur Clean Architecture dan pola desain MVVM.',
    features: [
      'Pemesanan kopi berbasis Flutter dan Dart',
      'Struktur Clean Architecture dan pola desain MVVM',
      'Integrasi autentikasi basis data berbasis Firebase',
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Clean Architecture', 'MVVM'],
    contributions: [
      'Mengembangkan aplikasi pemesanan kopi berbasis Flutter dan Dart dengan menerapkan arsitektur Clean Architecture dan pola desain MVVM.',
      'Berkolaborasi dengan tim dalam mengintegrasikan layanan autentikasi basis data berbasis Firebase.',
    ],
    image: '/AppKopiKita.png',
    detailImage: '/KP_preview.png',
    link: 'https://github.com/ORU25/KopiKita',
  },
  {
    title: 'UNMUL Peduli',
    year: '2026',
    period: 'September – Desember 2026',
    projectType: 'Tim',
    status: 'Completed',
    category: 'Web',
    role: 'System Analyst',
    summary: 'Platform layanan masyarakat kampus dengan IT Project Management Charter, rencana proyek, dan analisis kebutuhan sistem.',
    features: [
      'IT Project Management Charter dan rencana proyek',
      'Analisis kebutuhan sistem layanan masyarakat kampus',
      'Sinkronisasi spesifikasi teknis dengan tim UI/UX Designer',
    ],
    stack: ['IT Project Charter', 'Rencana Proyek', 'Analisis Kebutuhan Sistem', 'React'],
    contributions: [
      'Berkolaborasi lintas peran bersama tim UI/UX Designer untuk memastikan ketepatan spesifikasi teknis.',
      'Menyusun IT Project Management Charter, rencana proyek, serta analisis kebutuhan sistem untuk platform layanan masyarakat kampus.',
    ],
    image: '/WebUnmulPeduli.png' || placeholder('UNMUL Peduli'),
    detailImage: '/UP_preview.png',
    link: 'https://unmul-peduli.vercel.app/',
  },
  {
    title: 'Kampoeng Jalak Bali',
    year: '2025',
    period: 'Oktober – Desember 2025',
    projectType: 'Tim',
    status: 'Completed',
    category: 'Web',
    role: 'Frontend Web Developer',
    summary: 'Membangun website bersama tim untuk memperkenalkan Kampoeng Jalak Bali kepada pengunjung dan masyarakat umum.',
    features: [
      'Layout 5 halaman utama: Home, Tentang, Wisata & Edukasi, Galeri, dan Kontak',
      'Autentikasi Akses, Panel Admin, Manajemen Data, Pengaturan Sistem.',
      'Dokumentasi manual book penggunaan dan pemeliharaan website',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    contributions: [
      'Membangun website bersama tim untuk memperkenalkan Kampoeng Jalak Bali kepada pengunjung dan masyarakat umum.',
      'Mengembangkan antarmuka pengguna dan merancang layout 5 halaman utama (Home, Tentang, Wisata & Edukasi, Galeri, dan Kontak) menggunakan HTML, CSS, JavaScript, dan PHP dengan fokus pada tampilan responsif serta kemudahan navigasi.',
      'Menyusun dokumentasi manual book sebagai panduan penggunaan dan pemeliharaan website bagi pengelola.',
    ],
    image: '/WebKJB.png' || placeholder('Jalak Bali'),
    detailImage: '/KJB_preview.png',
    link: 'https://www.kampoengjalakbali.com/',
  },
  {
    title: 'Klasifikasi Berry CNN',
    year: '2026',
    period: 'Oktober – November 2026',
    projectType: 'Personal',
    status: 'Completed',
    category: 'ML/AI',
    role: 'Eksperimen ML',
    summary: 'Eksperimen buah beri dengan CNN.',
    features: [
      'Preprocessing dan augmentasi dataset citra buah beri',
      'Pelatihan serta evaluasi arsitektur CNN / MobileNetV2',
      'Demo klasifikasi berbasis web Streamlit',
    ],
    stack: ['Python', 'Google Colab', 'MobileNetV2 / CNN'],
    contributions: [
      'Mengembangkan dan mengevaluasi model CNN (berry_cnn) untuk klasifikasi 5 kelas citra beri di Google Colab',
      'Fokus pada pengembangan model machine learning',
    ],
    image: '/BerryML.png' || placeholder('CNN'),
    detailImage: '/Berry_preview.png',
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
