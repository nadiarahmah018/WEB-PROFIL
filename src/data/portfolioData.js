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
  text: 'Mahasiswa semester 5 program studi Informatika Universitas Mulawarman yang memiliki ketertarikan pada pengembangan perangkat lunak dan teknologi digital. Memahami penggunaan berbagai bahasa pemrograman seperti Python, Java, JavaScript, dan Dart, serta memiliki pengalaman dalam berbagai proyek akademik berbasis website dan aplikasi mobile.',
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
    summary: 'Aplikasi pemesanan kopi berbasis Flutter dan Dart dengan arsitektur Clean Architecture dan pola desain MVVM.',
    features: [
      'Autentikasi: Daftar dan masuk akun.',
      'Menu: Lihat katalog produk, filter kategori, pencarian, dan status habis realtime.',
      'Kustomisasi: Pilih ukuran, suhu, gula, es, add-on, dan catatan.',
      'Keranjang: Tampung pesanan, pasang voucher, dan lihat ringkasan pajak.',
      'Pesanan Aktif: Pantau stepper status pesanan secara realtime dan batalkan sebelum dibayar.'
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Clean Architecture', 'MVVM'],
    contributions: [
      'Mengembangkan fitur Keranjang, Kustomisasi Produk, dan Checkout pada aplikasi mobile KopiKita (Flutter & Dart) dengan manajemen state menggunakan Provider.',
      'Mengimplementasikan sistem validasi voucher dinamis dari Cloud Firestore serta logika checkout berbasis Firestore Transaction untuk pembuatan pesanan dan penomoran antrean harian otomatis.',
      'Membangun komponen antarmuka transaksi (sheet Ganti Voucher, halaman Promo & Voucher, serta blok Voucher Saya) sesuai panduan desain aplikasi.',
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
    summary: 'Platform layanan masyarakat kampus dengan IT Project Management Charter, rencana proyek, dan analisis kebutuhan sistem.',
    features: [
      'Pengajuan & Penawaran Bantuan: Form kebutuhan bantuan (dengan jenis, jumlah, batas waktu, urgensi) dan penawaran bantuan yang bisa diklaim.',
      'Pencarian & Filter: Cari cepat, saring berdasarkan jenis, status, dan urgensi, serta urutkan daftar bantuan.',
      'Verifikasi & Pelacakan: Persetujuan/penolakan verifikator dengan alasan wajib, plus status bertahap (Pengajuan → Verifikasi → Pencocokan → Penyaluran → Selesai).',
      'Notifikasi Real-Time: Pemberitahuan otomatis setiap ada perubahan status bantuan.',
      'Multi-Peran & Keamanan: Akses terpisah (Mahasiswa, Verifikator, Admin) dengan login Firebase dan kontak yang baru dibagikan setelah cocok.',
      'Panel Admin: Statistik ringkasan, unduh rekap CSV, dan manajemen pengguna.',
    ],
    stack: ['IT Project Charter', 'Rencana Proyek', 'Analisis Kebutuhan Sistem', 'React'],
    contributions: [
      'Berperan sebagai System Analyst dalam penyusunan spesifikasi kebutuhan sistem, perancangan alur kerja (workflow) dan hak akses multi-peran (Pengunjung, Mahasiswa, Verifikator, Admin).',
      'Menyusun dokumentasi perencanaan proyek dan menyusun dokumentasi penjelasan program serta panduan penggunaan website bersama tim.',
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
    summary: 'Membangun website bersama tim untuk memperkenalkan Kampoeng Jalak Bali kepada pengunjung dan masyarakat umum.',
    features: [
      'Multi-bahasa (ID & EN): Pengalihan bahasa pengunjung dan manajemen terjemahan string di admin.',
      'Halaman Pengunjung: Beranda (slider), Tentang, Wisata Edukasi (dengan komentar), Galeri (pagination), Berita, Katalog Produk, dan Kontak (formulir pesan & peta).',
      'Autentikasi: Daftar akun (Register) dan Login untuk komentar pengunjung serta akses admin.',
      'Statistik Dashboard: Kartu ringkasan data, line chart aktivitas 12 bulan, dan pie chart popularitas wisata.',
      'Manajemen Konten (CRUD): Pengelolaan data Wisata, Informasi, Produk, Galeri, Komentar, Pesan, dan User dengan fitur pencarian.',
      'Pengaturan Sistem Dinamis: 15 kategori pengaturan untuk mengubah teks statis, tema warna, navbar, footer, dan mitra website.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    contributions: [
      'Bertanggung jawab penuh dalam perancangan dan penulisan kode CSS untuk seluruh tampilan halaman',
      'Mengatur tata letak (layouting), tipografi, palet warna tema (warna utama, sekunder, dan aksen), serta komponen UI seperti kartu statistik, tabel manajemen, formulir, navbar, footer, dan bingkai konten interaktif',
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
