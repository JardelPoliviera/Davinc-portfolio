import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaDir = path.resolve(__dirname, '../media')

if (!fs.existsSync(mediaDir)) {
  fs.mkdirSync(mediaDir, { recursive: true })
}

/**
 * Creates an authentic WhatsApp-style default avatar silhouette.
 * Solid crisp white silhouette of a person (head circle + shoulders curve)
 * against WhatsApp's iconic soft neutral grey-blue background.
 */
export function getWhatsAppSilhouetteSVG(width, height) {
  const cx = width / 2
  // Position head and shoulders proportionally
  const headRadius = Math.round(width * 0.165)
  const headCy = Math.round(height * 0.38)
  const shoulderTop = Math.round(height * 0.59)
  const shoulderLeft = Math.round(width * 0.18)
  const shoulderRight = Math.round(width * 0.82)
  const bottom = height

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <!-- WhatsApp default avatar background (#CFD9DE) -->
  <rect width="${width}" height="${height}" fill="#CFD9DE" />

  <!-- WhatsApp Silhouette Head -->
  <circle cx="${cx}" cy="${headCy}" r="${headRadius}" fill="#FFFFFF" />

  <!-- WhatsApp Silhouette Shoulders / Torso -->
  <path d="M ${shoulderLeft} ${bottom} C ${shoulderLeft} ${shoulderTop + 140}, ${cx - 70} ${shoulderTop}, ${cx} ${shoulderTop} C ${cx + 70} ${shoulderTop}, ${shoulderRight} ${shoulderTop + 140}, ${shoulderRight} ${bottom} Z" fill="#FFFFFF" />
</svg>`
}

export async function generateWhatsAppAvatars() {
  // 1. Hero Card Avatar (1200 x 1400)
  const heroSvg = getWhatsAppSilhouetteSVG(1200, 1400)
  const heroBuf = await sharp(Buffer.from(heroSvg)).png().toBuffer()
  fs.writeFileSync(path.join(mediaDir, 'avatar-hero.png'), heroBuf)

  // 2. About Me Avatar (1200 x 1500)
  const aboutSvg = getWhatsAppSilhouetteSVG(1200, 1500)
  const aboutBuf = await sharp(Buffer.from(aboutSvg)).png().toBuffer()
  fs.writeFileSync(path.join(mediaDir, 'avatar-about.png'), aboutBuf)

  // 3. Polaroid / Secondary Card Avatar (1200 x 1200)
  const polaroidSvg = getWhatsAppSilhouetteSVG(1200, 1200)
  const polaroidBuf = await sharp(Buffer.from(polaroidSvg)).png().toBuffer()
  fs.writeFileSync(path.join(mediaDir, 'avatar-polaroid.png'), polaroidBuf)

  console.log('✓ Successfully generated WhatsApp-style silhouette avatars:')
  console.log('  - avatar-hero.png')
  console.log('  - avatar-about.png')
  console.log('  - avatar-polaroid.png')

  return { heroBuf, aboutBuf, polaroidBuf }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateWhatsAppAvatars().catch(console.error)
}
