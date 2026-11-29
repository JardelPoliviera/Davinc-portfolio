import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '../access'
import { revalidateGlobalAfterChange } from '../hooks/revalidatePortfolio'

export const Profile: GlobalConfig = {
  slug: 'profile',
  label: 'Profil & Kontak',
  access: { read: anyone, update: isAdmin },
  admin: { description: 'Data utama website: nama, foto profil, tentang saya, pendidikan, dan kontak.' },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identitas',
          fields: [
            { name: 'name', label: 'Nama lengkap', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                { name: 'shortName', label: 'Nama panggilan', type: 'text', required: true },
                { name: 'credential', label: 'Gelar', type: 'text', admin: { placeholder: 'S.Farm.' } },
              ],
            },
            { name: 'headline', label: 'Kalimat perkenalan (Hero)', type: 'textarea' },
            {
              type: 'row',
              fields: [
                { name: 'location', label: 'Lokasi', type: 'text' },
                { name: 'status', label: 'Status', type: 'text', admin: { placeholder: 'Terbuka untuk peluang kerja' } },
              ],
            },
            { name: 'tagline', label: 'Tagline (footer)', type: 'text' },
          ],
        },
        {
          label: 'Foto',
          description: 'Klik kolom foto untuk mengunggah atau memilih foto baru.',
          fields: [
            {
              name: 'heroPhoto',
              label: 'Foto utama (kartu pertama di Hero)',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Kartu berikutnya diambil otomatis dari Foto Galeri (Traveling + sorotan).' },
            },
            { name: 'heroPolaroid', label: 'Foto kartu kedua (Hero)', type: 'upload', relationTo: 'media' },
            { name: 'heroPolaroidCaption', label: 'Label kartu kedua', type: 'text', defaultValue: 'jejak terakhir' },
            { name: 'aboutPhoto', label: 'Foto bagian Tentang Saya', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Tentang Saya',
          fields: [
            { name: 'aboutStatement', label: 'Pernyataan pribadi', type: 'textarea' },
            {
              name: 'education',
              label: 'Pendidikan',
              type: 'array',
              labels: { singular: 'Pendidikan', plural: 'Pendidikan' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'degree', label: 'Program', type: 'text', required: true },
                    { name: 'status', label: 'Status', type: 'text', admin: { placeholder: 'Lulus' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'school', label: 'Kampus', type: 'text' },
                    { name: 'period', label: 'Periode', type: 'text' },
                  ],
                },
                { name: 'note', label: 'Catatan', type: 'textarea' },
              ],
            },
            {
              name: 'stats',
              label: 'Angka singkat',
              type: 'array',
              maxRows: 3,
              labels: { singular: 'Angka', plural: 'Angka' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', label: 'Angka', type: 'text', required: true },
                    { name: 'label', label: 'Keterangan', type: 'text', required: true },
                  ],
                },
              ],
            },
            {
              name: 'interests',
              label: 'Minat & keahlian',
              type: 'array',
              labels: { singular: 'Minat', plural: 'Minat' },
              fields: [{ name: 'label', label: 'Minat', type: 'text', required: true }],
            },
          ],
        },
        {
          label: 'Kontak',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'email', label: 'Email', type: 'email' },
                { name: 'phone', label: 'No. WhatsApp', type: 'text', admin: { placeholder: '+62 812 ...' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'linkedinUrl', label: 'Link LinkedIn', type: 'text' },
                { name: 'linkedinHandle', label: 'Nama tampil LinkedIn', type: 'text' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'instagramUrl', label: 'Link Instagram', type: 'text' },
                { name: 'instagramHandle', label: 'Nama tampil Instagram', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
