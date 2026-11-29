import type { CollectionConfig } from 'payload'
import { anyone, isAdmin } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidatePortfolio'

export const Experiences: CollectionConfig = {
  slug: 'experiences',
  labels: { singular: 'Pengalaman', plural: 'Pengalaman' },
  orderable: true,
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  admin: {
    useAsTitle: 'role',
    defaultColumns: ['role', 'organization', 'period'],
    description: 'Pengalaman organisasi & kegiatan. Seret baris untuk mengubah urutan tampil.',
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'role', label: 'Jabatan / Peran', type: 'text', required: true },
    { name: 'organization', label: 'Organisasi', type: 'text', required: true },
    { name: 'period', label: 'Periode', type: 'text', required: true, admin: { placeholder: '2022 — 2023' } },
    { name: 'description', label: 'Deskripsi', type: 'textarea' },
    {
      name: 'tags',
      label: 'Label',
      type: 'array',
      labels: { singular: 'Label', plural: 'Label' },
      fields: [{ name: 'label', label: 'Label', type: 'text', required: true }],
    },
  ],
}
