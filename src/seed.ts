/**
 * Mengisi database dengan data portofolio DAVINCI ALRIFANE:
 * - Profil lengkap (Farmasi & Akuntansi - Double Major)
 * - 6 Pengalaman organisasi dari CV
 * - Riwayat pendidikan lengkap beserta IPK & mata kuliah relevan
 * - Tanpa foto: foto profil & galeri diunggah sendiri oleh klien lewat /admin.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const experiences = [
  [
    'Kepala Suku PMM 4',
    'Pertukaran Mahasiswa Merdeka Angkatan 4 — Bandung',
    'Februari 2024 — Juni 2024',
    'Memimpin mahasiswa inbound di Institut Kesehatan Rajawali, menyampaikan aspirasi kepada koordinator PT Penerima dan Tim Program PMM Pusat. Menjaga soliditas keberagaman nusantara, mengkoordinasikan modul nusantara, dan sukses menyelenggarakan Turnamen Nasional, Festival Kebudayaan Nasional, Islamic Day Activity, Visit Tour Campus, serta Promnight Mahasiswa PMM 4.',
    ['Leadership', 'PMM 4', 'Kolaborasi Nasional', 'Event Organizer'],
  ],
  [
    'Asisten Dosen Praktikum',
    'Program Studi S1 Farmasi, Universitas Dharma Andalas — Padang',
    'September 2023 — Januari 2024',
    'Mengampu 1 SKS praktikum Kimia Dasar dan 1 SKS praktikum Anatomi Fisiologi Manusia untuk mahasiswa farmasi angkatan 2023.',
    ['Asisten Dosen', 'Farmasi', 'Kimia Dasar', 'Anatomi Fisiologi'],
  ],
  [
    'Koordinator Divisi Media Creative',
    'Panitia Focus Group Discussion (FGD) Farmasi — Padang',
    'Januari 2024 — Februari 2024',
    'Mengkoordinir dan menyiapkan draf kebutuhan dosen farmasi, dekan fakultas, dan wakil rektor untuk pembahasan perubahan visi dan misi Prodi Farmasi. Mengelola sistem absensi dan merancang sertifikat resmi untuk kepanitiaan dan tamu undangan.',
    ['Media Creative', 'Desain Grafis', 'FGD', 'Dokumentasi'],
  ],
  [
    'Anggota Bidang Hubungan Masyarakat',
    'Panitia Kegiatan Salingka Unand — Jambi',
    'Januari 2024 — Februari 2024',
    'Melaksanakan program sosialisasi terkait sistem pendidikan perguruan tinggi dan memotivasi siswa-siswi SMA/MA/SMK di Provinsi Jambi untuk melanjutkan jenjang pendidikan ke universitas.',
    ['Public Relations', 'Edukasi', 'Sosialisasi'],
  ],
  [
    'Sekretaris Umum',
    'Badan Eksekutif Santri Pesantren Terpadu Serambi Mekkah — Padang Panjang',
    'Juli 2021 — Juni 2022',
    'Mengelola administrasi persuratan instansi (permohonan izin kegiatan, peminjaman sarana prasarana, penyusunan proposal), merancang jadwal evaluasi bulanan, serta menyusun notulensi berkala.',
    ['Sekretaris Umum', 'Administrasi', 'Microsoft Word', 'Manajemen Proposal'],
  ],
  [
    'Koordinator Keagamaan & Olahraga, Anggota Pendidikan & Humas',
    'OSIS SMAS Uswatun Hasanah — Padang Panjang',
    'Agustus 2019 — Juni 2021',
    'Menyelenggarakan peringatan hari besar Islam (1 Muharram, Maulid Nabi, kajian rutin/kultum), lomba olahraga antar angkatan, peringatan Hari Pahlawan & Hari Guru, serta publikasi digital promosi sekolah.',
    ['OSIS', 'Humas', 'Keagamaan', 'Digital Media'],
  ],
] as const

const payload = await getPayload({ config })
const context = { disableRevalidate: true }

// Bersihkan data lama jika re-seeding
payload.logger.info('Membersihkan data lama...')
await payload.delete({ collection: 'experiences', where: { id: { exists: true } }, context })
await payload.delete({ collection: 'gallery-photos', where: { id: { exists: true } }, context })
await payload.delete({ collection: 'media', where: { id: { exists: true } }, context })

// 1. Masukkan Pengalaman
for (const [role, organization, period, description, tags] of experiences) {
  await payload.create({
    collection: 'experiences',
    context,
    data: { role, organization, period, description, tags: tags.map((label) => ({ label })) },
  })
}

// 2. Update Global Profile dengan CV Davinci Alrifane
await payload.updateGlobal({
  slug: 'profile',
  context,
  data: {
    name: 'DAVINCI ALRIFANE',
    shortName: 'Davinci',
    credential: 'S1 Farmasi & S1 Akuntansi',
    tagline: 'Farmasi, Akuntansi, Kepemimpinan, dan Pengabdian.',
    headline:
      'Mahasiswa Farmasi di Universitas Dharma Andalas & Double Major Akuntansi di Universitas Andalas. Memadukan keahlian farmakologi, peracikan obat, dan kepemimpinan tim dengan manajemen waktu serta keteraturan finansial.',
    location: 'Padang, Indonesia',
    status: 'Terbuka untuk kolaborasi & peluang karir',
    heroPhoto: null,
    heroPolaroid: null,
    heroPolaroidCaption: 'Double Major Student',
    aboutPhoto: null,
    aboutStatement:
      'Saya merupakan mahasiswa jurusan Farmasi di Universitas Dharma Andalas (IPK 3.86/4.00) sekaligus mahasiswa Double Major jurusan Akuntansi di Universitas Andalas (IPK 3.00/4.00). Memiliki pengetahuan dalam bidang farmakologi dan peracikan obat, serta kemampuan komunikasi, interaksi, berjiwa pemimpin dan dapat bekerja dalam tim serta sangat terbuka untuk mempelajari hal-hal baru. Memiliki minat besar dalam bidang pharmacy dan sains, ditunjang pengetahuan akuntansi yang membantu saya memanajemen waktu dan keuangan dengan baik.',
    education: [
      {
        degree: 'S1 Farmasi (IPK 3.86 / 4.00)',
        school: 'Universitas Dharma Andalas — Padang, Indonesia',
        period: 'September 2022 — Sekarang',
        status: 'Sedang Menempuh',
        note: 'Mata Kuliah Relevan: Peracikan Obat, Farmakologi, Undang-Undang dan Etika Profesi Farmasi, Anatomi Fisiologi Manusia, English For Academic Purposes (EAP), Kimia Farmasi, Kimia Medisinal, Spesialit dan Alat Kesehatan.',
      },
      {
        degree: 'S1 Akuntansi — Double Major (IPK 3.00 / 4.00)',
        school: 'Universitas Andalas — Padang, Indonesia',
        period: 'Agustus 2023 — Sekarang',
        status: 'Sedang Menempuh',
        note: 'Mata Kuliah Relevan: Pengantar Akuntansi, Pengantar Perpajakan, Matematika Keuangan Bisnis, Ilmu Ekonomi, Korespondensi dan Tata Bahasa Inggris, Bisnis dan Manajemen.',
      },
      {
        degree: 'Pendidikan Pesantren',
        school: 'Pesantren Terpadu Serambi Mekkah — Padang Panjang',
        period: 'Lulus 2022',
        status: 'Wisudawan Terbaik',
        note: 'Wisudawan Terbaik Pesantren Terpadu Serambi Mekkah Tahun 2022. Sekretaris Umum Badan Eksekutif Santri dan Koordinator Departemen Keagamaan & Olahraga OSIS SMAS Uswatun Hasanah.',
      },
    ],
    stats: [
      { value: '3.86', label: 'IPK Farmasi' },
      { value: '2', label: 'Jurusan (Double Major)' },
      { value: '6+', label: 'Peran Organisasi' },
    ],
    interests: [
      'Farmakologi & Peracikan Obat',
      'Akuntansi & Perpajakan',
      'Leadership & Public Speaking',
      'Communication & Team Work',
      'Problem Solving & Critical Thinking',
      'Editing (Instagram, LinkedIn, VN, Canva)',
      'Microsoft Word, Excel & PowerPoint',
      'Time Management',
    ].map((label) => ({ label })),
    email: 'davincialrifane@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/davinci-alrifane-5335542888',
    linkedinHandle: 'davinci-alrifane',
    instagramUrl: 'https://instagram.com/davinc.alrfn',
    instagramHandle: '@davinc.alrfn',
  },
})

payload.logger.info('✓ Seed Davinci Alrifane selesai! Buka http://localhost:3000')
process.exit(0)
