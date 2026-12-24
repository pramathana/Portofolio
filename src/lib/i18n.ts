export type Lang = 'en' | 'id';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Alamat halaman: selalu lewat sini supaya base GitHub Pages dan bahasa ikut. */
export const url = (path = '/', lang: Lang = 'en') => `${BASE}${lang === 'id' ? '/id' : ''}${path}`;
export const aset = (path: string) => `${BASE}${path}`;

const en = {
  nav: { about: 'About', journey: 'Journey', work: 'Work', projects: 'Limitless Project', contact: 'Contact', menu: 'Menu', theme: 'Colour theme', home: 'Home', skip: 'Skip to content', lang: 'Bahasa Indonesia' },
  meta: {
    title: 'Portofolio S-Tier Risk Management Professional',
    desc: 'IT risk, governance and compliance. Career journey, featured work, and Limitless Project: 100 risk projects built in public.',
  },
  hero: {
    tag: 'Becoming an S-tier risk professional, one finished project at a time.',
    role: 'IT Risk, Governance and Compliance at PT Askrindo. BNSP-certified IT auditor.',
    browse: 'Explore Limitless Project', linkedin: 'Connect on LinkedIn',
    count: (n: number) => `Limitless Project: ${n} of 100 done`,
    hint: 'Every block is one project. Point at a block to lift it, click to open it.',
    hintTouch: 'Every block is one project. Tap one to lift it, tap again to open it.',
    skip: 'Skip intro',
  },
  about: {
    h: 'I bridge business processes and IT security.',
    p: [
      'I studied Information Systems at Telkom University and graduated cum laude with a 3.79 GPA, focused on IT risk management. My thesis designed a cyber risk mitigation program on COBIT 2019 and Zero Trust for the aerospace industry, and led to two IEEE papers.',
      'At PT Askrindo I now manage the IT risk register, risk appetite, early warning and key risk indicators, and keep the evidence for ISO 22301 and ISO 9001 ready for audit.',
    ],
    alt: 'Portrait of Stefanus Jesano Pramathana in a black suit',
    cv: 'Download CV',
  },
  journey: { h: 'From classroom to risk register', p: 'Four years, one direction. Scroll to follow the line.' },
  work: { h: 'Featured work', p: 'Five finished pieces. Select one to open it.', open: 'See the full case', live: 'Open the live dashboard', back: 'Back to all work', did: 'What I did', frames: 'Frameworks and tools' },
  projects: {
    h: 'Limitless Project', p: '100 risk projects across industries, built in public. One problem, one framework, one usable result each. A block turns to the accent colour when its result is published. Colour shows status, not a risk score.',
    all: 'All', search: 'Search projects', searchPh: 'Try "bank" or "ISO 22301"', grid: 'Grid', list: 'List', view: 'View',
    planned: 'Planned', done: 'Done', open: 'Open project', pickP: 'Point at or tap a block to preview it, then open its page.',
    none: 'No project matches. Clear the search or choose another group.', clear: 'Clear', match: (n: number) => `${n} projects`,
    data: 'Every project in Limitless Project uses a fictional company or public data.',
  },
  project: {
    back: 'Limitless Project, all 100 projects', industry: 'Industry', category: 'Risk category', output: 'Result', level: 'Level', frameworks: 'Frameworks', status: 'Status',
    lv: { basic: 'Basic', intermediate: 'Intermediate', advanced: 'Advanced' } as Record<string, string>,
    lockedH: 'This result is not published yet', lockedP: 'When the project is finished, you will be able to read and download the result here. New results are announced on LinkedIn.', follow: 'Follow on LinkedIn',
    result: 'Result', files: 'Files', download: 'Download', view: 'Open in a new tab', post: 'Read the LinkedIn post', prev: 'Previous', next: 'Next', finished: 'Finished', map: 'Position in the grid', data: 'Uses a fictional company or public data.',
  },
  extra: { pub: 'Publications', khusus: 'Specific skills', skills: 'Skills', certs: 'Certifications', langs: 'Languages', langsV: 'Indonesian (native), English', read: 'Read the paper' },
  contact: { h: 'Have a risk worth talking about?', p: 'Email is the fastest way to reach me.', email: 'Send an email', linkedin: 'Connect on LinkedIn' },
  e404: { h: 'This page does not exist', p: 'The address may have changed. The full project list is on the home page.', a: 'Go to the home page' },
};

const id: typeof en = {
  nav: { about: 'Tentang', journey: 'Perjalanan', work: 'Karya', projects: 'Limitless Project', contact: 'Kontak', menu: 'Menu', theme: 'Tema warna', home: 'Beranda', skip: 'Langsung ke isi', lang: 'English' },
  meta: {
    title: 'Portofolio S-Tier Risk Management Professional',
    desc: 'Risiko TI, tata kelola, dan kepatuhan. Perjalanan karir, karya unggulan, dan Limitless Project: 100 proyek risiko yang dikerjakan secara terbuka.',
  },
  hero: {
    tag: 'Menuju profesional risiko S-tier, satu demi satu proyek selesai.',
    role: 'IT Risk, Governance and Compliance di PT Askrindo. Auditor TI bersertifikat BNSP.',
    browse: 'Jelajahi Limitless Project', linkedin: 'Terhubung di LinkedIn',
    count: (n) => `Limitless Project: ${n} dari 100 selesai`,
    hint: 'Setiap balok adalah satu proyek. Arahkan kursor untuk mengangkatnya, klik untuk membukanya.',
    hintTouch: 'Setiap balok adalah satu proyek. Ketuk untuk mengangkatnya, ketuk lagi untuk membukanya.',
    skip: 'Lewati pembuka',
  },
  about: {
    h: 'Saya menjembatani proses bisnis dan keamanan TI.',
    p: [
      'Saya lulusan Sistem Informasi Telkom University dengan predikat cumlaude, IPK 3,79, dan fokus pada manajemen risiko TI. Skripsi saya merancang program mitigasi risiko siber berbasis COBIT 2019 dan Zero Trust untuk industri dirgantara, dan menghasilkan dua makalah IEEE.',
      'Di PT Askrindo saya mengelola register risiko TI, selera risiko, peringatan dini, dan indikator risiko utama, serta menjaga bukti ISO 22301 dan ISO 9001 siap diaudit.',
    ],
    alt: 'Potret Stefanus Jesano Pramathana mengenakan jas hitam',
    cv: 'Unduh CV',
  },
  journey: { h: 'Dari ruang kelas ke register risiko', p: 'Empat tahun, satu arah. Gulir untuk mengikuti garisnya.' },
  work: { h: 'Karya unggulan', p: 'Lima karya yang sudah selesai. Pilih satu untuk membukanya.', open: 'Lihat selengkapnya', live: 'Buka dasbor langsung', back: 'Kembali ke semua karya', did: 'Yang saya kerjakan', frames: 'Framework dan alat' },
  projects: {
    h: 'Limitless Project', p: '100 proyek risiko lintas industri yang dikerjakan terbuka. Setiap proyek berisi satu masalah, satu framework, dan satu hasil yang bisa dipakai. Balok berubah ke warna aksen saat hasilnya terbit. Warna menunjukkan status, bukan skor risiko.',
    all: 'Semua', search: 'Cari proyek', searchPh: 'Coba "bank" atau "ISO 22301"', grid: 'Kisi', list: 'Daftar', view: 'Tampilan',
    planned: 'Direncanakan', done: 'Selesai', open: 'Buka proyek', pickP: 'Arahkan kursor atau ketuk satu balok untuk melihat ringkasannya, lalu buka halamannya.',
    none: 'Tidak ada proyek yang cocok. Hapus pencarian atau pilih kelompok lain.', clear: 'Hapus', match: (n) => `${n} proyek`,
    data: 'Seluruh proyek di Limitless Project memakai perusahaan fiktif atau data publik.',
  },
  project: {
    back: 'Limitless Project, semua 100 proyek', industry: 'Industri', category: 'Kategori risiko', output: 'Hasil', level: 'Tingkat', frameworks: 'Framework', status: 'Status',
    lv: { basic: 'Dasar', intermediate: 'Menengah', advanced: 'Lanjut' },
    lockedH: 'Hasil proyek ini belum terbit', lockedP: 'Setelah proyek selesai, hasilnya bisa dibaca dan diunduh di sini. Hasil baru diumumkan lewat LinkedIn.', follow: 'Ikuti di LinkedIn',
    result: 'Hasil', files: 'Berkas', download: 'Unduh', view: 'Buka di tab baru', post: 'Baca posting LinkedIn', prev: 'Sebelumnya', next: 'Berikutnya', finished: 'Selesai', map: 'Posisi di kisi', data: 'Memakai perusahaan fiktif atau data publik.',
  },
  extra: { pub: 'Publikasi', khusus: 'Keahlian khusus', skills: 'Keahlian', certs: 'Sertifikasi', langs: 'Bahasa', langsV: 'Indonesia (penutur asli), Inggris', read: 'Baca makalah' },
  contact: { h: 'Punya risiko yang perlu dibicarakan?', p: 'Email adalah cara tercepat menghubungi saya.', email: 'Kirim email', linkedin: 'Terhubung di LinkedIn' },
  e404: { h: 'Halaman ini tidak ada', p: 'Alamatnya mungkin sudah berubah. Daftar lengkap proyek ada di beranda.', a: 'Ke beranda' },
};

export const t = (lang: Lang) => (lang === 'id' ? id : en);
