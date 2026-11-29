# Portofolio Davinc — Next.js + Payload CMS

Website portofolio pribadi dengan **halaman admin** (`/admin`) untuk mengganti foto, teks, galeri, dan pengalaman **tanpa coding**.

- **Frontend:** Next.js 16, React 19, Tailwind CSS v4, Framer Motion
- **CMS / Admin:** Payload CMS 3
- **Database:** SQLite (lokal, tanpa setup) atau MongoDB (produksi)
- **Penyimpanan foto:** folder `media/` lokal, Vercel Blob, atau S3 (R2, Spaces, dll.)

---

## 1. Menjalankan di komputer sendiri (VS Code)

**Syarat:** [Node.js 20.9+](https://nodejs.org) (disarankan versi 22 LTS) dan pnpm.

```bash
# pasang pnpm sekali saja (jika belum ada)
npm install -g pnpm

# di dalam folder proyek ini
pnpm install
cp .env.example .env        # Windows: copy .env.example .env
```

Buka `.env` dan isi `PAYLOAD_SECRET` dengan string acak yang panjang:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Lalu:

```bash
pnpm seed     # isi database dengan konten & foto contoh (sekali saja)
pnpm dev      # jalankan website
```

- Website: <http://localhost:3000>
- Admin: <http://localhost:3000/admin> → saat pertama dibuka, buat akun admin (email + password).

Database lokal tersimpan di `portfolio.db` dan foto di folder `media/`. Keduanya tidak ikut ke Git.

---

## 2. Cara klien mengelola konten

| Menu admin | Isi |
|---|---|
| **Profil & Kontak** | Nama, gelar, kalimat perkenalan, foto utama & kartu hero, foto "Tentang Saya", pendidikan, angka singkat, minat, kontak |
| **Foto Galeri** | Foto Journey (Traveling/Organisasi). Centang **Tampilkan di sorotan** agar muncul di kartu hero / polaroid (Traveling) atau panel "Momen organisasi" (Organisasi). Seret baris untuk mengurutkan. |
| **Pengalaman** | Daftar pengalaman organisasi, bisa diurutkan |
| **Media** | Semua foto yang sudah diunggah |
| **Admin** | Tambah akun admin lain (mis. untuk klien) |

Setiap kali **Save**, halaman depan otomatis diperbarui untuk pengunjung berikutnya.

---

## 3. Hosting

Semua pengaturan lewat environment variables (lihat `.env.example`).

| Variable | Wajib | Keterangan |
|---|---|---|
| `PAYLOAD_SECRET` | Ya | String acak panjang. Jangan dibagikan. |
| `DATABASE_URI` | Ya | `file:./portfolio.db` (SQLite) atau `mongodb+srv://...` (MongoDB) |
| `NEXT_PUBLIC_SERVER_URL` | Ya | URL website, mis. `https://alya.my.id` |
| `BLOB_READ_WRITE_TOKEN` | Vercel | Foto disimpan di Vercel Blob |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | opsional | Foto disimpan di S3 / Cloudflare R2 / DO Spaces |

Jika `BLOB_READ_WRITE_TOKEN` dan `S3_BUCKET` kosong, foto disimpan di folder `media/` di server.

### A. Vercel (gratis untuk mulai) — disarankan

1. **Database:** buat cluster gratis di [MongoDB Atlas](https://www.mongodb.com/atlas) → *Connect → Drivers* → salin connection string. Di *Network Access* izinkan `0.0.0.0/0`.
2. Push proyek ini ke GitHub, lalu *Import Project* di [vercel.com](https://vercel.com).
3. Di Vercel: *Storage → Create → Blob* dan hubungkan ke proyek (otomatis menambah `BLOB_READ_WRITE_TOKEN`).
4. Tambahkan env: `PAYLOAD_SECRET`, `DATABASE_URI` (MongoDB), `NEXT_PUBLIC_SERVER_URL`.
5. **Isi data awal** dari komputer Anda: isi `.env` lokal dengan `DATABASE_URI` dan `BLOB_READ_WRITE_TOKEN` yang sama, lalu `pnpm seed`.
6. Deploy. Buka `https://domain-anda/admin` dan buat akun admin.

> Vercel tidak bisa menyimpan file di disk, jadi **wajib** memakai Blob atau S3 dan MongoDB (bukan SQLite).

### B. VPS / server sendiri (Ubuntu, DigitalOcean, Niagahoster VPS, dll.)

```bash
git clone <repo-anda> portfolio && cd portfolio
pnpm install
cp .env.example .env   # isi PAYLOAD_SECRET & NEXT_PUBLIC_SERVER_URL
pnpm seed              # membuat tabel database + konten contoh
pnpm build
npm i -g pm2 && pm2 start "pnpm start" --name portfolio && pm2 save
```

- Di VPS boleh tetap memakai **SQLite** + folder `media/`. **Backup** kedua file/folder ini secara berkala.
- Pasang Nginx/Caddy sebagai reverse proxy ke port 3000, dan aktifkan HTTPS.

### C. Railway / Render

- Build command: `pnpm install && pnpm build` — Start command: `pnpm start`
- Gunakan MongoDB (Atlas atau add-on) dan S3/R2 untuk foto (disk platform ini bisa hilang saat redeploy, kecuali memakai *volume*).

---

## 4. Struktur proyek

```
src/
├─ app/
│  ├─ (frontend)/        halaman website (layout, page, styles.css)
│  └─ (payload)/         admin & API Payload (otomatis — jangan diubah)
├─ components/           komponen UI (Hero, About, Experience, Journey, Contact, …)
│  └─ ui/                komponen dasar reusable (pulse-fit-hero, LiquidButton, Photo, Section)
├─ collections/          skema data: GalleryPhotos, Experiences, Media, Admins
├─ globals/Profile.ts    skema "Profil & Kontak"
├─ hooks/                pembaruan cache otomatis setelah konten diubah
├─ lib/portfolio.ts      pengambilan data untuk halaman depan
├─ payload.config.ts     konfigurasi Payload (database, storage, bahasa admin)
└─ seed.ts               konten contoh (`pnpm seed`)
```

Warna & font diatur di `src/app/(frontend)/styles.css` (`--color-ink`, `--color-teal`, `--color-clay`, …).

---

## 5. Perintah berguna

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Mode pengembangan |
| `pnpm build` / `pnpm start` | Build & jalankan versi produksi |
| `pnpm seed` | Isi konten contoh (dilewati jika database sudah berisi) |
| `pnpm generate:types` | Perbarui `src/payload-types.ts` setelah mengubah skema |
| `pnpm generate:importmap` | Perbarui import map admin (jika admin error setelah menambah plugin) |

## 6. Masalah umum

- **`pnpm build` gagal "no such table"** → database belum dibuat. Jalankan `pnpm seed` atau `pnpm dev` sekali.
- **Foto tidak muncul setelah pindah hosting** → foto lama ada di folder `media/` / penyimpanan sebelumnya. Unggah ulang lewat admin atau salin folder `media/`.
- **Lupa password admin** → di halaman login klik *Forgot password* (butuh email adapter), atau hapus akun lewat database lalu buat ulang.
