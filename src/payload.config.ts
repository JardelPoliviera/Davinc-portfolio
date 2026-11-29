import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { buildConfig } from 'payload'
import type { DatabaseAdapterObj } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { id } from '@payloadcms/translations/languages/id'

import { Admins } from './collections/Admins'
import { Experiences } from './collections/Experiences'
import { GalleryPhotos } from './collections/GalleryPhotos'
import { Media } from './collections/Media'
import { Profile } from './globals/Profile'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseURI = process.env.DATABASE_URI || 'file:./portfolio.db'

/** `mongodb://` / `mongodb+srv://` → MongoDB, anything else (`file:...`) → SQLite */
function database(): DatabaseAdapterObj {
  if (databaseURI.startsWith('mongodb')) return mongooseAdapter({ url: databaseURI })
  return sqliteAdapter({ client: { url: databaseURI } })
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Admins.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: '— Admin Portofolio' },
  },
  i18n: {
    fallbackLanguage: 'id',
    supportedLanguages: { id, en },
  },
  collections: [GalleryPhotos, Experiences, Media, Admins],
  globals: [Profile],
  editor: lexicalEditor(),
  db: database(),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    // Photo storage: Vercel Blob if a token is set, else S3 if a bucket is set, else local ./media folder
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
    s3Storage({
      enabled: !process.env.BLOB_READ_WRITE_TOKEN && Boolean(process.env.S3_BUCKET),
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        region: process.env.S3_REGION || 'auto',
        endpoint: process.env.S3_ENDPOINT || undefined,
        forcePathStyle: Boolean(process.env.S3_ENDPOINT),
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
