import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidatePortfolio'

export const GalleryPhotos: CollectionConfig = {
  slug: 'gallery-photos',
  labels: { singular: 'Foto Galeri', plural: 'Foto Galeri' },
  orderable: true,
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['photo', 'title', 'category', 'year', 'featured'],
    description:
      'Foto untuk bagian Journey & momen organisasi. Klik "Create New" untuk mengunggah foto baru, seret baris untuk mengubah urutan.',
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'photo', label: 'Foto', type: 'upload', relationTo: 'media', required: true },
    { name: 'title', label: 'Nama tempat / kegiatan', type: 'text', required: true },
    { name: 'caption', label: 'Keterangan singkat', type: 'textarea' },
    {
      name: 'category',
      label: 'Kategori',
      type: 'select',
      required: true,
      defaultValue: 'traveling',
      options: [
        { label: 'Traveling', value: 'traveling' },
        { label: 'Organisasi', value: 'organisasi' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'year', label: 'Tahun', type: 'text', admin: { position: 'sidebar' } },
    {
      name: 'featured',
      label: 'Tampilkan di sorotan',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Traveling → tampil di deretan polaroid. Organisasi → tampil di panel "Momen organisasi".',
      },
    },
  ],
}
