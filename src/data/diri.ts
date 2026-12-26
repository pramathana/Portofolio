// Isi profil. Ubah teks di sini; "en" untuk bahasa Inggris, "id" untuk bahasa Indonesia.
type Dua = { en: string; id: string };
const d = (en: string, id: string): Dua => ({ en, id });

export const DIRI = {
  nama: 'Stefanus Jesano Pramathana',
  email: 'jesano.pramathana@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jesanopramathana/',
};

export type Titik = { ukuran: 'besar' | 'kecil' | 'depan'; waktu: Dua; judul: Dua; tempat: Dua; isi: Dua; besar?: string };
export const JEJAK: Titik[] = [
  { ukuran: 'besar', waktu: d('Aug 2022 – Aug 2026', 'Agu 2022 – Agu 2026'), judul: d('Information Systems student', 'Mahasiswa Sistem Informasi'), tempat: d('Telkom University, Bandung', 'Telkom University, Bandung'),
    isi: d('Studied how business processes and systems fit together, and chose IT risk management and GRC as my focus.', 'Mempelajari hubungan proses bisnis dengan sistem, lalu memilih manajemen risiko TI dan GRC sebagai fokus.') },
  { ukuran: 'kecil', waktu: d('Feb – Jun 2025', 'Feb – Jun 2025'), judul: d('Practicum assistant, IT Service Management', 'Asisten praktikum Manajemen Layanan TI'), tempat: d('Telkom University', 'Telkom University'),
    isi: d('Taught ITIL case studies in ManageEngine to 50 students and graded their work.', 'Mengajar studi kasus ITIL dengan ManageEngine kepada 50 mahasiswa dan menilai tugasnya.') },
  { ukuran: 'kecil', waktu: d('Feb – Jun 2025', 'Feb – Jun 2025'), judul: d('Practicum assistant, Information Systems Analysis and Design', 'Asisten praktikum Analisis dan Perancangan Sistem Informasi'), tempat: d('Telkom University', 'Telkom University'),
    isi: d('Taught UML diagrams in Visual Paradigm to more than 400 students and graded their work.', 'Mengajar diagram UML dengan Visual Paradigm kepada lebih dari 400 mahasiswa dan menilai tugasnya.') },
  { ukuran: 'besar', waktu: d('May – Jun 2025', 'Mei – Jun 2025'), judul: d('COBIT 2019 gap assessment', 'Asesmen kesenjangan COBIT 2019'), tempat: d('Diskominfo Jabar', 'Diskominfo Jabar'),
    isi: d('Assessed IT governance at a regional government body across risk, security services and compliance objectives, then wrote the action plan.', 'Menilai tata kelola TI instansi pemerintah daerah pada objektif risiko, layanan keamanan, dan kepatuhan, lalu menyusun rencana aksinya.') },
  { ukuran: 'besar', waktu: d('Jul – Sep 2025', 'Jul – Sep 2025'), judul: d('Enterprise solution intern', 'Magang enterprise solution'), tempat: d('PT Bio Farma', 'PT Bio Farma'),
    isi: d('Wrote URS, FS, FRA and SOP documents under Agile and GAMP 5, reconciled master data, and designed end-to-end ERP scenarios.', 'Menyusun dokumen URS, FS, FRA, dan SOP dengan Agile dan GAMP 5, merekonsiliasi data master, serta merancang skenario ERP dari awal sampai akhir.') },
  { ukuran: 'kecil', waktu: d('Oct – Dec 2025', 'Okt – Des 2025'), judul: d('Marketing and communication intern', 'Magang pemasaran dan komunikasi'), tempat: d('PT Indosat Tbk', 'PT Indosat Tbk'),
    isi: d('Built an automated inventory app for point-of-sale marketing materials across West Java in Google AppSheet.', 'Membuat aplikasi inventaris otomatis untuk materi pemasaran point of sales se-Jawa Barat dengan Google AppSheet.') },
  { ukuran: 'kecil', waktu: d('Mar – Jun 2026', 'Mar – Jun 2026'), judul: d('Practicum assistant, Accounting and Financial Management Systems', 'Asisten praktikum Sistem Akuntansi dan Manajemen Keuangan'), tempat: d('Telkom University', 'Telkom University'),
    isi: d('Taught financial statements in SAP GUI to more than 400 students and graded their work.', 'Mengajar laporan keuangan dengan SAP GUI kepada lebih dari 400 mahasiswa dan menilai tugasnya.') },
  { ukuran: 'besar', waktu: d('Oct 2025 – Jul 2026', 'Okt 2025 – Jul 2026'), judul: d('Thesis on cyber risk mitigation', 'Skripsi mitigasi risiko siber'), tempat: d('Aerospace industry case', 'Kasus industri dirgantara'),
    isi: d('Designed a mitigation program for 11 threats using COBIT 2019 and Zero Trust, and coded its dashboard in more than 8,700 lines.', 'Merancang program mitigasi untuk 11 ancaman dengan COBIT 2019 dan Zero Trust, lalu membuat dasbornya lebih dari 8.700 baris kode.') },
  { ukuran: 'besar', waktu: d('Jun – Aug 2026', 'Jun – Agu 2026'), judul: d('Two IEEE papers', 'Dua makalah IEEE'), tempat: d('ICADEIS 2026 and ICISS 2026', 'ICADEIS 2026 dan ICISS 2026'),
    isi: d('Turned the thesis into two papers: one on a Zero Trust framework for aerospace, one on digital twins, IoT and cloud.', 'Mengembangkan skripsi menjadi dua makalah: satu tentang kerangka Zero Trust untuk dirgantara, satu tentang digital twin, IoT, dan cloud.') },
  { ukuran: 'besar', waktu: d('Aug 2026', 'Agu 2026'), judul: d('Graduated cum laude', 'Lulus cumlaude'), tempat: d('Bachelor of Information Systems, Telkom University', 'S1 Sistem Informasi, Telkom University'),
    isi: d('Completed my degree with a 3.79 GPA and a focus on IT risk management.', 'Menyelesaikan studi dengan IPK 3,79 dan fokus manajemen risiko TI.') },
  { ukuran: 'kecil', waktu: d('Sep 2026', 'Sep 2026'), judul: d('Graduation ceremony', 'Wisuda'), tempat: d('Telkom University', 'Telkom University'),
    isi: d('Officially received my degree, one month before starting work.', 'Resmi diwisuda, satu bulan sebelum mulai bekerja.') },
  { ukuran: 'besar', waktu: d('Oct 2026 – present', 'Okt 2026 – sekarang'), judul: d('IT Risk, Governance and Compliance', 'IT Risk, Governance and Compliance'), tempat: d('PT Askrindo', 'PT Askrindo'),
    isi: d('Manage the IT risk register, risk appetite, key risk indicators and mitigation, and keep ISO 22301 and ISO 9001 evidence ready for audit.', 'Mengelola register risiko TI, selera risiko, indikator risiko utama, dan mitigasi, serta menjaga bukti ISO 22301 dan ISO 9001 siap diaudit.') },
  { ukuran: 'depan', besar: '2027', waktu: d('Next, finishing in 2027', 'Berikutnya, selesai di 2027'), judul: d('Limitless Project: 100 risk management projects', 'Limitless Project: 100 proyek manajemen risiko'), tempat: d('Across industries, built in public', 'Lintas industri, dikerjakan terbuka'),
    isi: d('One real risk problem and one usable result each, from hospitals to nickel smelters. Target: all 100 done in 2027.', 'Satu masalah risiko nyata dan satu hasil yang bisa dipakai per proyek, dari rumah sakit sampai smelter nikel. Target: seluruhnya selesai di 2027.') },
  { ukuran: 'depan', besar: 'S', waktu: d('The goal', 'Tujuan'), judul: d('S-tier risk professional', 'Profesional risiko S-tier'), tempat: d('Still climbing', 'Masih mendaki'),
    isi: d('Someone boards trust to say which risks are worth taking, and why.', 'Orang yang dipercaya direksi untuk mengatakan risiko mana yang layak diambil, dan alasannya.') },
];

export type Karya = {
  slug: string; judul: Dua; singkat: Dua; waktu: string; ringkas: Dua; butir: { en: string[]; id: string[] }; alat: string[];
  visual: { jenis: 'gambar'; src: string | Dua; alt: Dua } | { jenis: 'video'; src: string; poster: string; alt: Dua } | { jenis: 'cobit' } | { jenis: 'erp' };
  galeri?: { src: string | Dua; ket: Dua }[]; tautan?: string;
};
export const KARYA: Karya[] = [
  { slug: 'zero-trust-thesis', waktu: '2026', judul: d('Cyber risk mitigation program for aerospace', 'Program mitigasi risiko siber untuk dirgantara'), singkat: d('Thesis', 'Skripsi'),
    ringkas: d('An interactive dashboard that maps 11 threats to COBIT 2019 practices, Zero Trust tenets and ISO 27002 controls.', 'Dasbor interaktif yang memetakan 11 ancaman ke praktik COBIT 2019, prinsip Zero Trust, dan kontrol ISO 27002.'),
    butir: { en: ['Analysed business processes end to end to find where the systems were exposed.', 'Scored and ranked 11 threats across identity, network, application, data and infrastructure.', 'Validated the program with experts in three stages, then revised it.', 'Built the dashboard myself, more than 8,700 lines of code in 10 languages.'],
      id: ['Menganalisis proses bisnis dari awal sampai akhir untuk menemukan titik lemah sistem.', 'Menilai dan mengurutkan 11 ancaman pada identitas, jaringan, aplikasi, data, dan infrastruktur.', 'Memvalidasi program bersama pakar dalam tiga tahap, lalu merevisinya.', 'Membuat sendiri dasbornya, lebih dari 8.700 baris kode dalam 10 bahasa.'] },
    alat: ['COBIT 2019', 'NIST SP 800-207', 'ISO/IEC 27002:2022'],
    visual: { jenis: 'gambar', src: '/img/skripsi-hasil.webp', alt: d('Thesis dashboard showing the risk level distribution of 11 threats', 'Dasbor skripsi dengan sebaran tingkat risiko dari 11 ancaman') },
    galeri: [{ src: '/img/skripsi-penilaian.webp', ket: d('Risk assessment of each threat', 'Penilaian risiko setiap ancaman') }, { src: '/img/skripsi-prioritas.webp', ket: d('Threats ranked by priority', 'Ancaman diurutkan menurut prioritas') }],
    tautan: 'https://pramathana.github.io/Integrated-Risk-Mitigation/' },
  { slug: 'guard', waktu: '2026', judul: d('GUARD, a corporate risk management system', 'GUARD, sistem manajemen risiko perusahaan'), singkat: d('GUARD', 'GUARD'),
    ringkas: d('A working system aligned with ISO 31000: every division reports its risks, and the board gets one consolidated picture. It sets up for a lending fintech, a bank, a securities firm or a general company.', 'Sistem yang selaras dengan ISO 31000: setiap divisi melaporkan risikonya, dan direksi menerima satu gambaran utuh. Siap dipasang untuk fintech pendanaan, bank, perusahaan efek, atau perusahaan umum.'),
    butir: { en: ['Follows a risk from identification through controls, actions, indicators and incidents to the board report.', 'Separates duties across the three lines, with approvals and an audit trail.', 'Consolidates division reports into a board pack that exports to PowerPoint and Excel.', 'Runs in English and Indonesian, with email reminders and OpenID Connect sign-in.', 'Ships with 107 automated tests and a fictional company as sample data.'],
      id: ['Mengikuti risiko dari identifikasi, kontrol, aksi, indikator, dan insiden sampai laporan direksi.', 'Memisahkan tugas pada tiga lini, lengkap dengan persetujuan dan jejak audit.', 'Menyatukan laporan divisi menjadi bahan rapat direksi yang bisa diekspor ke PowerPoint dan Excel.', 'Tersedia dalam bahasa Inggris dan Indonesia, dengan email pengingat dan login OpenID Connect.', 'Dilengkapi 107 uji otomatis dan perusahaan fiktif sebagai data contoh.'] },
    alat: ['ISO 31000:2018', 'Three lines model', 'Node.js', 'SQLite'],
    visual: { jenis: 'gambar', src: d('/img/guard-dasbor.webp', '/img/guard-dasbor-id.webp'), alt: d('GUARD dashboard with a five by five risk map of a fictional fintech', 'Dasbor GUARD dengan peta risiko lima kali lima milik fintech fiktif') },
    galeri: [{ src: d('/img/guard-risiko.webp', '/img/guard-risiko-id.webp'), ket: d('One risk, from inherent to target score', 'Satu risiko, dari skor bawaan sampai skor target') }, { src: d('/img/guard-kri.webp', '/img/guard-kri-id.webp'), ket: d('Key risk indicators with their thresholds', 'Indikator risiko utama beserta ambangnya') }, { src: d('/img/guard-konsolidasi.webp', '/img/guard-konsolidasi-id.webp'), ket: d('Consolidated report for the board', 'Laporan gabungan untuk direksi') }] },
  { slug: 'iris', waktu: '2026', judul: d('IRIS, an IT risk information system', 'IRIS, sistem informasi risiko TI'), singkat: d('IRIS', 'IRIS'),
    ringkas: d('One application for the IT risk register, key risk indicators and monthly monitoring, with approvals built in.', 'Satu aplikasi untuk register risiko TI, indikator risiko utama, dan pemantauan bulanan, lengkap dengan persetujuan berjenjang.'),
    butir: { en: ['Records causes, impacts and controls in one register, and scores inherent, current and residual risk on a 5 by 5 heatmap.', 'Sets green, amber and red limits for every indicator, and fills in the status from monthly evidence.', 'Shows the old and proposed versions side by side for approval, with delegation and a full audit trail.', 'Closes the year without losing history, and teaches users through a glossary, learning paths and quizzes.'],
      id: ['Mencatat penyebab, dampak, dan kontrol dalam satu register, serta menilai risiko bawaan, saat ini, dan sisa pada heatmap 5 x 5.', 'Menetapkan batas hijau, kuning, dan merah untuk setiap indikator, lalu mengisi statusnya dari bukti bulanan.', 'Menampilkan versi lama dan usulan berdampingan saat persetujuan, lengkap dengan delegasi dan jejak audit.', 'Menutup tahun tanpa kehilangan riwayat, dan mengajari pengguna lewat glosarium, jalur belajar, dan kuis.'] },
    alat: ['Risk register', 'Key risk indicators', 'Risk appetite', 'Audit trail'],
    visual: { jenis: 'video', src: '/video/iris.mp4', poster: '/img/iris-heatmap.webp', alt: d('Short film of the IRIS features: risk register, indicators, monitoring and approval', 'Video singkat fitur IRIS: register risiko, indikator, pemantauan, dan persetujuan') },
    galeri: [{ src: '/img/iris-heatmap.webp', ket: d('Risk heatmap and indicator status. Illustrative data, interface in Indonesian.', 'Heatmap risiko dan status indikator. Data ilustrasi.') }, { src: '/img/iris-ruang-kendali.webp', ket: d('Every module in one view. Illustrative data, interface in Indonesian.', 'Semua modul dalam satu pandangan. Data ilustrasi.') }] },
  { slug: 'detereco-it-risk', waktu: '2025', judul: d('IT risk assessment for DetereCo', 'Asesmen risiko TI untuk DetereCo'), singkat: d('DetereCo', 'DetereCo'),
    ringkas: d('An end-to-end assessment of core ERP assets and the access rights around them.', 'Asesmen menyeluruh pada aset inti ERP dan hak akses di sekitarnya.'),
    butir: { en: ['Set up the assessment framework around ERP assets and user access rights.', 'Identified and evaluated the risks, then planned the mitigation.', 'Recommended technology changes the team could act on.'],
      id: ['Menyusun kerangka asesmen untuk aset ERP dan hak akses pengguna.', 'Mengidentifikasi dan mengevaluasi risiko, lalu merencanakan mitigasinya.', 'Merekomendasikan perubahan teknologi yang bisa langsung ditindaklanjuti.'] },
    alat: ['IT risk assessment', 'ERP', 'Access management'], visual: { jenis: 'erp' } },
  { slug: 'cobit-diskominfo-jabar', waktu: '2025', judul: d('COBIT 2019 gap assessment for Diskominfo Jabar', 'Asesmen kesenjangan COBIT 2019 untuk Diskominfo Jabar'), singkat: d('COBIT 2019', 'COBIT 2019'),
    ringkas: d('An IT governance assessment of a regional government body across four COBIT objectives.', 'Asesmen tata kelola TI instansi pemerintah daerah pada empat objektif COBIT.'),
    butir: { en: ['Assessed risk optimisation, managed risk, security services and compliance.', 'Measured the gap between current practice and the standard.', 'Wrote a strategic action plan to close it.'],
      id: ['Menilai optimasi risiko, pengelolaan risiko, layanan keamanan, dan kepatuhan.', 'Mengukur kesenjangan antara praktik saat ini dan standar.', 'Menyusun rencana aksi strategis untuk menutupnya.'] },
    alat: ['COBIT 2019'], visual: { jenis: 'cobit' } },
];

export const PUBLIKASI = [
  { tahun: '2026', judul: 'Designing an Integrated Cyber Risk Mitigation Based on Zero Trust Architecture: A Conceptual Framework for the Aerospace Industry', di: 'IEEE, ICADEIS', url: 'https://doi.org/10.1109/ICADEIS71120.2026.11644541' },
  { tahun: '2026', judul: 'A Zero Trust Security Architecture for IoT and Cloud: Conceptualizing a Risk Mitigation Program for Digital Twins in the Aerospace Industry', di: 'IEEE, ICISS', url: 'https://doi.org/10.1109/ICISS71466.2026.11715037' },
  { tahun: '2025', judul: 'Risk Management and Information Security: Panduan Penyusunan Skenario Risiko dan Scoping Asesmen Risiko', di: 'Preprint, ResearchGate', url: 'https://doi.org/10.13140/RG.2.2.13361.65128' },
];
// "pola" = sel yang menyala pada kisi 5 x 5 kecil di tiap kartu (nomor 0 sampai 24)
export const KEAHLIAN_KHUSUS = [
  { nama: d('Adaptive', 'Adaptif'), isi: d('Open to the many possibilities ahead, and able to adjust as situations and conditions change.', 'Sangat terbuka pada berbagai kemungkinan di masa depan, dan mampu mengikuti situasi serta kondisi yang berubah.'), pola: [2, 6, 8, 10, 12, 14, 16, 18, 22] },
  { nama: d('Risk management', 'Manajemen risiko'), isi: d('Risk registers, risk appetite, key risk indicators and mitigation, from assessment to report.', 'Register risiko, selera risiko, indikator risiko utama, dan mitigasi, dari penilaian sampai laporan.'), pola: [2, 3, 4, 8, 9, 14] },
];
export const KEAHLIAN = [
  { nama: d('Governance and compliance', 'Tata kelola dan kepatuhan'), isi: ['COBIT 2019', 'ISO/IEC 27000 series', 'ISO 22301', 'ISO 9001'] },
  { nama: d('Security and risk', 'Keamanan dan risiko'), isi: ['ISO/IEC 27005', 'NIST SP 800-207 Zero Trust', 'AI Risk Management Framework'] },
  { nama: d('Business analysis', 'Analisis bisnis'), isi: ['UML', 'ERD', 'BPMN', 'BRD, FRD, SOP', 'URS, FS'] },
  { nama: d('Tools', 'Alat'), isi: ['SAP GUI', 'ManageEngine', 'Google AppSheet', 'Jira', 'SQL', 'Microsoft Office'] },
];
export const SERTIFIKASI = ['IT Auditor Madya, LSP BNSP', 'SAP01, SAP Fundamental', 'AC010, Business Processes in Financial Accounting', 'SCM500, Business Processes in Procurement'];
