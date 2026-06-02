export interface Program {
  id: string;
  title: string;
  iconName: string;
  description: string;
  image: string;
  details: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  countdownDate: string; // Target parsing date
  description: string;
  poster: string;
  isUpcoming: boolean;
  speaker: string;
}

export interface ActivityDate {
  date: string;
  title: string;
  category: 'training' | 'competition' | 'meeting' | 'social';
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
  socials: {
    instagram?: string;
    linkedin?: string;
    whatsapp?: string;
  };
}

export interface Achievement {
  id: string;
  title: string;
  winner: string;
  competition: string;
  scale: 'Regional' | 'Nasional' | 'Internasional';
  year: number;
  image: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Seminar' | 'Workshop' | 'Competition' | 'Gathering';
  image: string;
  date: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Tips' | 'Artikel' | 'Berita';
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  image: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const staticPrograms: Program[] = [
  {
    id: 'p1',
    title: 'Public Speaking Training',
    iconName: 'Mic',
    description: 'Pelatihan berkala untuk mengasah kemampuan berbicara di depan umum, mengatasi demam panggung, dan mendesain pesan yang persuasif.',
    image: '/src/assets/images/pso_training_1780385984904.png',
    details: [
      'Latihan teknik vokal (intonasi, artikulasi, tempo)',
      'Penguasaan bahasa tubuh dan ekspresi mikro',
      'Metode penyusunan naskah pidato terstruktur',
      'Praktik langsung (Impromptu Speaking) setiap minggu'
    ]
  },
  {
    id: 'p2',
    title: 'MC Academy',
    iconName: 'Tv',
    description: 'Program akselerasi khusus bagi calon Master of Ceremony (MC) formal dan non-formal untuk mengelola jalannya acara nasional.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800&h=500',
    details: [
      'Protokoler kenegaraan dan acara formal kampus',
      'Teknik menghidupkan suasana (Crowd Control) non-formal',
      'Simulasi menghadapi kendala teknis darurat saat acara',
      'Penyusunan cue card profesional'
    ]
  },
  {
    id: 'p3',
    title: 'Speech & Debate Competition',
    iconName: 'Trophy',
    description: 'Mempersiapkan delegasi universitas dalam berbagai kompetisi debat dan pidato di tingkat nasional maupun internasional.',
    image: 'https://images.unsplash.com/photo-1544531516-a5e34126568e?auto=format&fit=crop&q=80&w=800&h=500',
    details: [
      'Pendalaman analisis isu global dan nasional',
      'Teknik membantah argumen (Rebuttal) secara logis',
      'Coaching eksklusif dari pemenang kompetisi nasional',
      'Simulasi tanding persahabatan antar kampus'
    ]
  },
  {
    id: 'p4',
    title: 'Podcast & Broadcasting Class',
    iconName: 'Radio',
    description: 'Pelatihan produksi konten audio-visual berupa podcast, voice over, serta kiat menjadi penyiar radio dan host yang menarik.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800&h=500',
    details: [
      'Pengenalan software editing audio dan mixing',
      'Keterampilan melakukan wawancara narasumber',
      'Teknik olah suara (Voice Over & Dubbing)',
      'Produksi podcast berkala di studio internal'
    ]
  },
  {
    id: 'p5',
    title: 'Leadership & Rhetoric Seminar',
    iconName: 'Users',
    description: 'Seminar eksklusif tahunan yang mendatangkan pembicara nasional untuk melatih retorika kepemimpinan generasi muda.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800&h=500',
    details: [
      'Seminar kepemimpinan transformatif',
      'Materi Charismatic Public Speaking',
      'Workshop penyusunan visi misi organisasi nasional',
      'Networking session bersama tokoh inspiratif'
    ]
  },
  {
    id: 'p6',
    title: 'Community Gathering',
    iconName: 'Heart',
    description: 'Sesi ramah tamah rutin untuk mempererat keakraban antar divisi, membangun kolaborasi solid, dan berbagi pengalaman hidup.',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800&h=500',
    details: [
      'Outbound interaktif dan games melatih kepemimpinan',
      'Malam keakraban dan sharing session alumni',
      'Pemberian apresiasi anggota terbaik bulanan',
      'Diskusi santai progresivitas komunitas'
    ]
  }
];

export const staticEvents: Event[] = [
  {
    id: 'e1',
    title: 'National Speech Championship 2026',
    date: '2026-06-25',
    time: '08:00 - 16:30 WIB',
    location: 'Auditorium Gd. Rektorat Lt. 3 / Zoom Hybrid',
    countdownDate: '2026-06-25T08:00:00',
    description: 'Kompetisi pidato tingkat nasional tahunan yang mempertemukan mahasiswa berbakat dari seluruh Indonesia. Memperebutkan Piala Menteri Pendidikan dan total hadiah 20 Juta Rupiah.',
    poster: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600&h=800',
    isUpcoming: true,
    speaker: 'Dewan Juri: Alumni PSO & Pakar Komunikasi Nasional'
  },
  {
    id: 'e2',
    title: 'Masterclass: Speak to Persuade & Negotiate',
    date: '2026-07-10',
    time: '13:00 - 16:00 WIB',
    location: 'Theater Room Perpustakaan Pusat',
    countdownDate: '2026-07-10T13:00:00',
    description: 'Temukan cara menggunakan kalimat pemantik psikologis untuk meyakinkan audiens dalam negosiasi bisnis, panggung politik, dan sidang pertanggungjawaban.',
    poster: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600&h=800',
    isUpcoming: true,
    speaker: 'Irwan Setiawan (Senior Public Trainer & Negosiator)'
  }
];

export const calendarActivities: ActivityDate[] = [
  { date: '2026-06-05', title: 'Weekly Presentation Drill', category: 'training' },
  { date: '2026-06-12', title: 'Broadcasting & Podcast Session Room B', category: 'training' },
  { date: '2026-06-20', title: 'Technical Meeting & Drawing NSC 2026', category: 'meeting' },
  { date: '2026-06-25', title: 'National Speech Championship 2026', category: 'competition' },
  { date: '2026-07-03', title: 'Community Welcoming Outbound', category: 'social' },
  { date: '2026-07-10', title: 'Masterclass: Speak to Persuade & Negotiate', category: 'training' }
];

export const staticStaff: Staff[] = [
  {
    id: 's1',
    name: 'Andhika Satria Pratama',
    role: 'Ketua Umum (President)',
    department: 'Pengurus Inti',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@andhika_sp', linkedin: 'in/andhikasatria', whatsapp: '+6281234567890' }
  },
  {
    id: 's2',
    name: 'Fadhilla Nurul Izzah',
    role: 'Wakil Ketua Umum',
    department: 'Pengurus Inti',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@fadhilla.izzah', linkedin: 'in/fadhilla-izzah', whatsapp: '+6281298765432' }
  },
  {
    id: 's3',
    name: 'Rahmat Hidayatullah',
    role: 'Sekretaris Umum',
    department: 'Pengurus Inti',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@rahmat_dayat', linkedin: 'in/rahmat-hidayat' }
  },
  {
    id: 's4',
    name: 'Nabila Az-Zahra',
    role: 'Bendahara Umum',
    department: 'Pengurus Inti',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@nabila.azzahra', whatsapp: '+62811445566' }
  },
  {
    id: 's5',
    name: 'Aris Wicaksono',
    role: 'Kepala Divisi Training',
    department: 'Divisi Pelatihan & Kurikulum',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@aris.wicak', linkedin: 'in/aris-wicak' }
  },
  {
    id: 's6',
    name: 'Jessica Claudia',
    role: 'Kepala Divisi MC & Host',
    department: 'Divisi Master of Ceremony',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400&h=400',
    socials: { instagram: '@jess_claudia', linkedin: 'in/jessicaclaudia' }
  }
];

export const staticAchievements: Achievement[] = [
  {
    id: 'a1',
    title: 'Juara 1 Debat Bahasa Inggris National English Fest',
    winner: 'Team A (Rahmat, Fadhilla, & Rifqi)',
    competition: 'National English Festival 2025',
    scale: 'Nasional',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Berhasil mengungguli 45 tim dari universitas top se-Indonesia setelah memperdebatkan geopolitik AI.'
  },
  {
    id: 'a2',
    title: 'Juara 2 National MC Challenge',
    winner: 'Jessica Claudia',
    competition: 'UI Broadcasting Fair 2025',
    scale: 'Nasional',
    year: 2025,
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Menampilkan kecakapan formal dan crowd control yang menakjubkan di bawah tekanan panggung nasional.'
  },
  {
    id: 'a3',
    title: 'Top 3 Best Speaker Asian Youth Speech Championship',
    winner: 'Andhika Satria Pratama',
    competition: 'Asian Youth Summit, Singapore',
    scale: 'Internasional',
    year: 2024,
    image: '/src/assets/images/pso_hero_banner_1780385948963.png',
    description: 'Andhika meraih predikat pembicara terbaik dalam ajang konferensi internasional mengalahkan 12 negara.'
  },
  {
    id: 'a4',
    title: 'Juara Terfavorit Speech & Oratory Contest',
    winner: 'Nabila Az-Zahra',
    competition: 'Bulan Bahasa Nasional 2024',
    scale: 'Nasional',
    year: 2024,
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600&h=400',
    description: 'Orasi kebudayaan Nabila berhasil menarik interaksi dan voting digital terbesar secara daring.'
  }
];

export const staticGallery: GalleryItem[] = [
  {
    id: 'g1',
    title: 'National Public Speaking Seminar',
    category: 'Seminar',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'Maret 2026'
  },
  {
    id: 'g2',
    title: 'Weekly Training & Voice Over Practice',
    category: 'Workshop',
    image: '/src/assets/images/pso_training_1780385984904.png',
    date: 'Mei 2026'
  },
  {
    id: 'g3',
    title: 'Speech & Oratory Grand Final Stage',
    category: 'Competition',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'Oktober 2025'
  },
  {
    id: 'g4',
    title: 'Welcoming Outbound & Team Building',
    category: 'Gathering',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'Januari 2026'
  },
  {
    id: 'g5',
    title: 'Fireside Chat with Alumni Speakers',
    category: 'Gathering',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'Februari 2026'
  },
  {
    id: 'g6',
    title: 'Broadcasting Masterclass with Professional Announcers',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'April 2026'
  }
];

export const staticArticles: Article[] = [
  {
    id: 'ar1',
    title: '5 Tips Mengatasi Nervous Saat Berbicara di Depan Umum',
    excerpt: 'Demam panggung adalah hal alami. Dengan metode pernapasan kotak dan anchoring visual, kamu bisa mengubah kecemasan menjadi antusiasme.',
    content: `Mengapa kita sering gemetaran dan merasa tenggorokan kering sebelum naik panggung? Ini disebabkan oleh respon 'fight-or-flight' alami tubuh terhadap keramaian. Namun, kecemasan tersebut bisa dikelola.

1. **Teknik Pernapasan 4-4-4 (Box Breathing)**
Tarik napas selama 4 detik, tahan selama 4 detik, embuskan selama 4 detik, dan tahan kosong selama 4 detik. Lakukan ini 3 kali sebelum naik panggung untuk menurunkan detak jantung yang cepat.

2. **Gunakan Anchoring Tubuh**
Cari sebuah pegangan atau tumpuan nyata di panggung, rasakan kedua telapak kaki menapak kuat di lantai. Ini membumikan pikiran dan memberi ilusi kedamaian psikologis.

3. **Visualisasikan Kesuksesan**
Alih-alih memikirkan kesalahan, bayangkan kamu sedang menyelesaikan pidato dan mendengar gemuruh tepuk tangan yang meriah dari penonton.

4. **Kuasai 3 Pertanyaan Pertama**
Hafalkan pembukaan pidatomu hingga di luar kepala. Sekali 3 menit pertama terlewati dengan lancar, sisa pidatomu cenderung mengalir jauh lebih tenang.`,
    category: 'Tips',
    author: 'Andhika Satria',
    date: '12 Mei 2026',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800&h=500',
    readTime: '4 min read'
  },
  {
    id: 'ar2',
    title: 'Pentingnya Body Language & Variasi Vokal Pengaruhi Audiens',
    excerpt: 'Kata-kata hanyalah sebagian kecil dari pesan. Suaramu, gerakan tangan, ekspresi, serta postur tubuh adalah penentu utama kredibilitasmu.',
    content: `Sebuah studi legendaris oleh Albert Mehrabian menunjukkan bahwa komunikasi interpersonal dipengaruhi oleh visual (body language) sebesar 55%, nada suara (tonalitas) sebesar 38%, dan kata-verbal hanyalah 7%.

Bagaimana memaksimalkan ini secara profesional?
- **Postur Terbuka (Open Gestures)**: Hindari melipat tangan di dada atau menyembunyikan tangan di belakang kantong. Tangan terbuka menunjukkan kejujuran, kehangatan, dan keterbukaan intelektual.
- **Eye Contact Berkelanjutan**: Kelompokkan audiens menjadi 3 zona (Kiri, Tengah, Kanan). Tatap mata satu orang dalam satu kalimat sebelum berpindah ke zona lainnya.
- **Variasi Vokal**: Naikkan volume suara ketika menekankan poin klimaks. Turunkan volume hingga setengah berbisik untuk memicu fokus audiens atas hal intim atau rahasia.`,
    category: 'Tips',
    author: 'Aris Wicaksono',
    date: '28 April 2026',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=500',
    readTime: '6 min read'
  },
  {
    id: 'ar3',
    title: 'Delegasi PSO Raih Prestasi Gemilang di Ajang Asian Youth Forum 2026',
    excerpt: 'PSO kembali mengukuhkan eksistensinya dengan memboyong penghargaan internasional dalam debat retorika kepemimpinan di Singapura.',
    content: `Singapura - Kabar membanggakan datang dari delegasi Public Speaking Organization tingkat kampus yang berhasil memboyong predikat Honorable Mention dalam Simulasi Kepemimpinan dan Retorika Sosial yang dihelat pada 2-4 Mei 2026 di National University of Singapore (NUS).

Delegasi yang dipimpin oleh Andhika Satria dan Fadhilla memukau juri dalam mosi bertajuk "Global Youth and the Future of Digital Speech Regulation". Selamat kepada para pemenang yang terus mengharumkan nama almamater di kancah global! Organisasi berkomitmen untuk melahirkan speaker berbakat kelas dunia berikutnya.`,
    category: 'Berita',
    author: 'Divisi Humas',
    date: '05 Mei 2026',
    image: '/src/assets/images/pso_hero_banner_1780385948963.png',
    readTime: '3 min read'
  },
  {
    id: 'ar4',
    title: 'Panduan Menjadi MC Profesional: Mengendalikan Audiens dan Durasi',
    excerpt: 'Seorang MC adalah kapten kapal suatu acara. Ketahui teknik menyusun jembatan kata (bridging text) yang mengalir mulus serta mengelola rundown.',
    content: `Menjadi master of ceremony bukan sekadar membaca rangkaian rundown acara yang tertulis di cue card. Anda adalah orang yang menyetir emosi, keterlibatan, dan ketepatan waktu suatu perhelatan akbar.

Beberapa hal krusial MC Profesional:
1. **Bridging Technique (Teknik Jembatan Kata)**
Jangan langsung lompat dari pembicara A ke pembicara B. Rangkum satu kalimat kunci menarik dari pembicara sebelumnya, kaitkan dengan topik berikutnya, baru undang pembicara baru ke atas panggung.

2. **Crowd Control**
Jika audiens mulai bising sendiri, jangan berteriak mematikan. Gunakan penekanan volume suara ritmis, jeda dramatis (silence), atau ajak mereka melakukan tepuk tangan berpola guna merebut kembali atensi penuh.

3. **Peka Rundown**
Ketika pembicara molor melebihi batas, MC harus berkemampuan memotong ramah atau menyesuaikan gimik interaktif di segmen setelahnya agar total durasi tetap kembali seimbang.`,
    category: 'Tips',
    author: 'Jessica Claudia',
    date: '10 Maret 2026',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800&h=500',
    readTime: '5 min read'
  }
];

export const staticTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Amalia',
    role: 'Alumni Angkatan 2023 | Management Trainee di Gojek',
    text: 'Gabung PSO adalah keputusan terbaik selama kuliah. Dulu saya gemetar luar biasa saat presentasi kelas. Pelatihan vokal dan mental di PSO mendongkrak percaya diri saya hingga sukses lolos wawancara kerja MT yang menyaring ribuan pendaftar!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: 't2',
    name: 'Royan Syahputra',
    role: 'Anggota Aktif | Mahasiswa Ilmu Komunikasi 2024',
    text: 'Sistem mentoring di PSO sangat kekeluargaan namun tetap profesional. Instruktur selalu memberi umpan balik konstruktif yang detail pasca latihan pidato mingguan. Sangat merekomendasikan program MC Academy-nya!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: 't3',
    name: 'Putri Salsabila',
    role: 'Finalis National Speech Competition 2025',
    text: 'Dukungan penuh dari tim kepelatihan PSO mematangkan pemikiran kritis saya dalam merancang mosi debat bahasa Inggris. Komunitas ini benar-benar inkubator pemenang kompetisi nasional.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  }
];

export const staticFAQs: FAQ[] = [
  {
    question: 'Siapa saja yang boleh mendaftar menjadi anggota PSO?',
    answer: 'Pendaftaran terbuka bagi seluruh mahasiswa aktif program Sarjana (S1) maupun Diploma (D3/D4) dari semua angkatan dan jurusan di kampus kami. Tidak diperlukan keahlian berbicara khusus sebagai prasyarat!'
  },
  {
    question: 'Apakah ada proses seleksi penentuan kelulusan?',
    answer: 'Kami mengutamakan komitmen belajar dan kemauan berkembang. Seleksi yang dilakukan berupa wawancara sederhana dan demonstrasi public speaking amatir selama 1-2 menit untuk memetakan level penempatan fokus program pelatihan Anda.'
  },
  {
    question: 'Kapan dan di mana jadwal latihan rutin mingguan dilaksanakan?',
    answer: 'Latihan rutin diselenggarakan setiap hari Jumat pukul 15.30 - 18.00 WIB bertempat di Ruang Teater Perpustakaan Pusat atau via Zoom Meeting jika berhalangan tatap muka.'
  },
  {
    question: 'Apakah PSO memungut biaya bulanan anggota?',
    answer: 'Sebagai unit organisasi intra-kampus resmi, keanggotaan PSO adalah gratis dan mendapatkan subsidi operasional dari rektorat. Iuran sukarela hanya diadakan dalam kepanitiaan event internal tertentu.'
  },
  {
    question: 'Bagaimana cara mendaftar jika kuota resmi telah penuh?',
    answer: 'Formulir pendaftaran digital di website ini dibuka menjelang semester ganjil. Jika kuota penuh, silakan hubungi kontak narahubung resmi agar nama Anda tercatat dalam waiting list periode akselerasi tambahan.'
  }
];
