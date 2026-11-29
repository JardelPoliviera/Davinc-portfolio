import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'

/** Login akun admin (email + password). Akun pertama dibuat di /admin saat pertama kali dibuka. */
export const Admins: CollectionConfig = {
  slug: 'admins',
  labels: { singular: 'Admin', plural: 'Admin' },
  auth: true,
  admin: { useAsTitle: 'email' },
  access: {
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [{ name: 'name', label: 'Nama', type: 'text' }],
}
