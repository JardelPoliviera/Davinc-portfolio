/**
 * Mengisi database dengan data portofolio DAVINCI ALRIFANE:
 * - Profil lengkap (Farmasi & Akuntansi - Double Major)
 * - 6 Pengalaman organisasi dari CV
 * - Riwayat pendidikan lengkap beserta IPK & mata kuliah relevan
 * - Foto profil dalam bentuk PP Vektor (Hero, Polaroid, dan About Me)
 *   yang siap diganti oleh klien kapan saja lewat /admin.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from './payload-types'
import { generateWhatsAppAvatars } from './generate-wa-avatars.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaDir = path.resolve(__dirname, '../media')

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`

// Foto galeri pelengkap untuk bagian perjalanan & kegiatan kampus/organisasi
const activityPhotos = {
  bandung: ['photo-1570168007204-dfb528c6958f', 'Kota Bandung — Pertukaran Mahasiswa Merdeka (PMM 4)'],
  lab: ['photo-1532187863486-abf9dbad1b69', 'Laboratorium Sains & Kimia Farmasi'],
  seminar: ['photo-1517048676732-d65bc937f952', 'Focus Group Discussion (FGD) Farmasi'],
  padang: ['photo-1596401057633-54a8fe8ef647', 'Padang, Sumatera Barat — Kampus & Perjalanan'],
  rapat: ['photo-1522202176988-66273c2fd55f', 'Diskusi Tim dan Koordinasi Kepala Suku PMM 4'],
  toba: ['photo-1726198576662-958131cc62e1', 'Danau Toba — Eksplorasi Nusantara PMM 4'],
  edukasi: ['photo-1576019206484-54273acdfa89', 'Sosialisasi Pendidikan Tinggi Salingka Unand'],
  santri: ['photo-1543269865-cbf427effbad', 'Pertemuan dan Evaluasi Kepengurusan Santri'],
  bukittinggi: ['photo-1604842937136-1648761a6256', 'Bukittinggi & Lembah Anai'],
  singkarak: ['photo-1439853949127-fa647821eba0', 'Danau Singkarak, Sumatera Barat'],
} as const
type ActivityPhotoKey = keyof typeof activityPhotos

const gallery: [ActivityPhotoKey, string, string, 'traveling' | 'organisasi', boolean, string?][] = [
  ['padang', 'Padang & Ranah Minang', '2023', 'traveling', true, 'Perjalanan akademik dan pengabdian di Sumatera Barat'],
  ['bandung', 'PMM 4 Bandung', '2024', 'traveling', true, 'Eksplorasi Kota Bandung selama program pertukaran mahasiswa'],
  ['toba', 'Danau Toba', '2024', 'traveling', true, 'Eksplorasi kebudayaan nusantara bersama modul nusantara'],
  ['bukittinggi', 'Bukittinggi', '2023', 'traveling', true, 'Kunjungan cagar budaya Jam Gadang & Ngarai Sianok'],
  ['singkarak', 'Danau Singkarak', '2022', 'traveling', true, 'Keindahan danau di jantung Ranah Minang'],
  ['lab', 'Praktikum Kimia & Anatomi', '2023', 'organisasi', true, 'Mengampu 1 SKS praktikum Kimia Dasar & Anatomi Fisiologi Manusia'],
  ['seminar', 'FGD Kurikulum Farmasi', '2024', 'organisasi', true, 'Koordinator Divisi Media Creative peninjauan visi-misi Program Studi Farmasi'],
  ['edukasi', 'Sosialisasi Salingka Unand', '2024', 'organisasi', true, 'Sosialisasi sistem perkuliahan kepada siswa SMA/SMK di Provinsi Jambi'],
  ['rapat', 'Koordinasi Kepala Suku PMM', '2024', 'organisasi', true, 'Forum komunikasi kepala suku mingguan bersama tim PMM Pusat'],
  ['santri', 'Wisudawan Terbaik Pesantren', '2022', 'organisasi', false, 'Wisudawan Terbaik Pesantren Terpadu Serambi Mekkah Tahun 2022'],
]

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
    'Mengampu 1 SKS praktikum Kimia Dasar dan 1 SKS praktikum Anatomi Fisiologi Manusia untuk mahasiswa farmasi angkatan 2023. Membimbing jalannya praktikum di laboratorium, keselamatan kerja, serta evaluasi laporan berkala.',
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

payload.logger.info('Menyiapkan foto avatar vektor shadow WhatsApp...')
await generateWhatsAppAvatars()

// Bersihkan data lama jika re-seeding
payload.logger.info('Membersihkan data lama...')
await payload.delete({ collection: 'experiences', where: { id: { exists: true } }, context })
await payload.delete({ collection: 'gallery-photos', where: { id: { exists: true } }, context })
await payload.delete({ collection: 'media', where: { id: { exists: true } }, context })

// 1. Unggah Foto Avatar Vektor Shadow
const heroAvatarBuf = fs.readFileSync(path.join(mediaDir, 'avatar-hero.png'))
const heroDoc = await payload.create({
  collection: 'media',
  context,
  data: { alt: 'Davinci Alrifane — Foto Profil Vektor Shadow (Hero)' },
  file: { data: heroAvatarBuf, mimetype: 'image/png', name: 'avatar-hero.png', size: heroAvatarBuf.length },
})

const aboutAvatarBuf = fs.readFileSync(path.join(mediaDir, 'avatar-about.png'))
const aboutDoc = await payload.create({
  collection: 'media',
  context,
  data: { alt: 'Davinci Alrifane — Foto Profil Vektor Shadow (Tentang Saya)' },
  file: { data: aboutAvatarBuf, mimetype: 'image/png', name: 'avatar-about.png', size: aboutAvatarBuf.length },
})

const polaroidAvatarBuf = fs.readFileSync(path.join(mediaDir, 'avatar-polaroid.png'))
const polaroidDoc = await payload.create({
  collection: 'media',
  context,
  data: { alt: 'Davinci Alrifane — Kartu Identitas Vektor Shadow (Polaroid)' },
  file: { data: polaroidAvatarBuf, mimetype: 'image/png', name: 'avatar-polaroid.png', size: polaroidAvatarBuf.length },
})

// 2. Unggah Foto Aktivitas Galeri
const activityMediaIds: Record<string, Media['id']> = {}
for (const [key, [photoId, alt]] of Object.entries(activityPhotos)) {
  try {
    const res = await fetch(unsplash(photoId))
    if (res.ok) {
      const data = Buffer.from(await res.arrayBuffer())
      const doc = await payload.create({
        collection: 'media',
        context,
        data: { alt },
        file: { data, mimetype: 'image/jpeg', name: `${key}.jpg`, size: data.length },
      })
      activityMediaIds[key] = doc.id
      payload.logger.info(`Foto kegiatan diunggah: ${key}`)
    }
  } catch (err) {
    payload.logger.warn(`Gagal mengunduh foto ${key}, menggunakan placeholder`)
  }
}

// 3. Masukkan Data Galeri
for (const [key, title, year, category, featured, caption] of gallery) {
  const photoId = activityMediaIds[key] ?? polaroidDoc.id
  await payload.create({
    collection: 'gallery-photos',
    context,
    data: { photo: photoId, title, year, category, featured, caption },
  })
}

// 4. Masukkan Pengalaman
for (const [role, organization, period, description, tags] of experiences) {
  await payload.create({
    collection: 'experiences',
    context,
    data: { role, organization, period, description, tags: tags.map((label) => ({ label })) },
  })
}

// 5. Update Global Profile dengan CV Davinci Alrifane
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
    heroPhoto: heroDoc.id,
    heroPolaroid: polaroidDoc.id,
    heroPolaroidCaption: 'Double Major Student',
    aboutPhoto: aboutDoc.id,
    aboutStatement:
      'Saya merupakan mahasiswa jurusan Farmasi di Universitas Dharma Andalas (IPK 3.86/4.00) sekaligus mahasiswa Double Major jurusan Akuntansi di Universitas Andalas (IPK 3.00/4.00). Memiliki interpersonal yang kuat dalam bidang farmakologi dan peracikan obat, kemampuan komunikasi, interaksi, berjiwa pemimpin dan dapat bekerja dalam tim serta sangat terbuka untuk mempelajari hal-hal baru. Minat besar dalam bidang pharmacy dan sains, ditunjang pengetahuan akuntansi yang membantu saya memanajemen waktu dan keuangan dengan baik.',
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
        degree: 'Pendidikan Menengah & Keagamaan',
        school: 'Pesantren Terpadu Serambi Mekkah & SMAS Uswatun Hasanah — Padang Panjang',
        period: '2019 — 2022',
        status: 'Wisudawan Terbaik',
        note: 'Wisudawan Terbaik Pesantren Terpadu Serambi Mekkah Tahun 2022. Aktif dalam kepengurusan santri dan memimpin departemen keagamaan & olahraga OSIS.',
      },
    ],
    stats: [
      { value: '3.86', label: 'IPK Farmasi' },
      { value: '2', label: 'Gelar Double Major' },
      { value: '6+', label: 'Peran Organisasi' },
    ],
    interests: [
      'Farmakologi & Peracikan Obat',
      'Akuntansi & Perpajakan',
      'Kepemimpinan & Public Speaking',
      'Media Creative & Editing (VN, Canva)',
      'Laboratorium Kimia & Anatomi',
      'Time Management & Teamwork',
      'Critical Thinking & Sains',
    ].map((label) => ({ label })),
    email: 'davincyalrifane@gmail.com',
    phone: '+62895620767895',
    linkedinUrl: 'https://www.linkedin.com/in/davinci-alrifane-533554288',
    linkedinHandle: 'davinci-alrifane',
    instagramUrl: 'https://instagram.com/davinc.alrfn',
    instagramHandle: '@davinc.alrfn',
  },
})

payload.logger.info('✓ Seed Davinci Alrifane selesai! Buka http://localhost:3000')
process.exit(0)
