import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const mediaDir = path.resolve(__dirname, '../media')

if (!fs.existsSync(mediaDir)) {
  fs.mkdirSync(mediaDir, { recursive: true })
}

export function getHeroAvatarSVG() {
  return `<svg width="1200" height="1400" viewBox="0 0 1200 1400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#efe7da" />
      <stop offset="50%" stop-color="#faf7f2" />
      <stop offset="100%" stop-color="#e3dccf" />
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#1f5c50" stop-opacity="0.14" />
      <stop offset="70%" stop-color="#1f5c50" stop-opacity="0.02" />
      <stop offset="100%" stop-color="transparent" />
    </radialGradient>
    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#182c28" />
      <stop offset="100%" stop-color="#0e1a17" />
    </linearGradient>
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fbd3b9" />
      <stop offset="100%" stop-color="#f1b58f" />
    </linearGradient>
    <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#24211f" />
      <stop offset="100%" stop-color="#151413" />
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="20" stdDeviation="28" flood-color="#12302a" flood-opacity="0.15" />
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="1400" fill="url(#heroBg)" />
  <circle cx="600" cy="620" r="460" fill="url(#halo)" />

  <!-- Geometric rings -->
  <circle cx="600" cy="620" r="430" fill="none" stroke="#1f5c50" stroke-width="2" stroke-dasharray="14 14" opacity="0.25" />
  <circle cx="600" cy="620" r="390" fill="none" stroke="#c4673f" stroke-width="1.5" opacity="0.2" />

  <!-- Avatar Group -->
  <g filter="url(#cardShadow)">
    <!-- Suit Body -->
    <path d="M260 1400 C270 1060 340 940 480 890 L600 1000 L720 890 C860 940 930 1060 940 1400 Z" fill="url(#suitGrad)" />
    
    <!-- Lapels -->
    <path d="M480 890 L545 1160 L600 1160 L575 960 Z" fill="#132420" />
    <path d="M720 890 L655 1160 L600 1160 L625 960 Z" fill="#132420" />

    <!-- White Shirt -->
    <polygon points="545,890 655,890 600,1130" fill="#ffffff" />
    
    <!-- Red/Clay Formal Tie -->
    <polygon points="590,935 610,935 624,1180 600,1210 576,1180" fill="#c4673f" />
    <polygon points="585,920 615,920 610,945 590,945" fill="#a44e27" />

    <!-- Neck -->
    <path d="M535 760 L535 915 Q600 955 665 915 L665 760 Z" fill="#ebb18c" />
    <path d="M535 760 Q600 830 665 760 L665 800 Q600 870 535 800 Z" fill="#df9f78" opacity="0.6" />

    <!-- Ears -->
    <ellipse cx="405" cy="640" rx="35" ry="60" fill="#f1b58f" />
    <ellipse cx="405" cy="640" rx="20" ry="35" fill="#df9f78" opacity="0.5" />
    <ellipse cx="795" cy="640" rx="35" ry="60" fill="#f1b58f" />
    <ellipse cx="795" cy="640" rx="20" ry="35" fill="#df9f78" opacity="0.5" />

    <!-- Head -->
    <path d="M430 530 C430 380 480 320 600 320 C720 320 770 380 770 530 C770 700 700 800 600 800 C500 800 430 700 430 530 Z" fill="url(#skinGrad)" />

    <!-- Eyebrows -->
    <path d="M475 525 Q530 505 570 530" fill="none" stroke="#1c1a19" stroke-width="10" stroke-linecap="round" />
    <path d="M725 525 Q670 505 630 530" fill="none" stroke="#1c1a19" stroke-width="10" stroke-linecap="round" />

    <!-- Eyes -->
    <ellipse cx="525" cy="570" rx="21" ry="15" fill="#1c1a19" />
    <circle cx="533" cy="564" r="5" fill="#ffffff" />
    <ellipse cx="675" cy="570" rx="21" ry="15" fill="#1c1a19" />
    <circle cx="683" cy="564" r="5" fill="#ffffff" />

    <!-- Nose -->
    <path d="M592 555 L586 650 Q600 664 614 650" fill="none" stroke="#df9f78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Smile -->
    <path d="M545 705 Q600 745 655 705" fill="none" stroke="#be5f48" stroke-width="6" stroke-linecap="round" />

    <!-- Hair -->
    <path d="M395 515 C390 330 470 215 600 215 C730 215 810 330 805 515 C790 425 750 365 700 355 C650 345 620 365 570 350 C510 335 440 385 395 515 Z" fill="url(#hairGrad)" />
    <path d="M400 500 C420 425 470 365 540 345 C470 375 425 435 410 500 Z" fill="#3a3532" />
    <path d="M780 455 C760 395 720 355 660 335 C710 365 750 405 770 465 Z" fill="#3a3532" />
  </g>

  <!-- Nameplate badge -->
  <g transform="translate(260, 1240)">
    <rect width="680" height="90" rx="45" fill="#12302a" filter="url(#cardShadow)" />
    <circle cx="50" cy="45" r="28" fill="#1f5c50" />
    <path d="M50 32 L53 41 L62 45 L53 49 L50 58 L47 49 L38 45 L47 41 Z" fill="#ffffff" />
    <text x="96" y="42" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22" font-weight="700" fill="#ffffff" letter-spacing="2">DAVINCI ALRIFANE</text>
    <text x="96" y="66" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#c4673f" letter-spacing="1">FARMASI &amp; AKUNTANSI · DOUBLE MAJOR</text>
  </g>

  <!-- Top placeholder tag -->
  <g transform="translate(60, 60)">
    <rect width="320" height="46" rx="23" fill="#ffffff" stroke="#e3dccf" stroke-width="1.5" />
    <circle cx="26" cy="23" r="8" fill="#1f5c50" />
    <text x="46" y="29" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#12302a" letter-spacing="0.5">PP VEKTOR (BISA DIGANTI DI /ADMIN)</text>
  </g>
</svg>`
}

export function getAboutAvatarSVG() {
  return `<svg width="1200" height="1500" viewBox="0 0 1200 1500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="aboutBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#faf7f2" />
      <stop offset="50%" stop-color="#f0ece1" />
      <stop offset="100%" stop-color="#e2dad0" />
    </linearGradient>
    <linearGradient id="labCoatGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fcfcfc" />
      <stop offset="100%" stop-color="#e8eef0" />
    </linearGradient>
    <linearGradient id="vestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1f5c50" />
      <stop offset="100%" stop-color="#12302a" />
    </linearGradient>
    <linearGradient id="skinGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fbd3b9" />
      <stop offset="100%" stop-color="#f1b58f" />
    </linearGradient>
    <linearGradient id="hairGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#24211f" />
      <stop offset="100%" stop-color="#151413" />
    </linearGradient>
    <filter id="shadow2" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="24" stdDeviation="32" flood-color="#12302a" flood-opacity="0.14" />
    </filter>
  </defs>

  <rect width="1200" height="1500" fill="url(#aboutBg)" />

  <!-- Pharmacy & Accounting symbols watermark in background -->
  <g opacity="0.08" stroke="#1f5c50" stroke-width="4" fill="none">
    <!-- Mortar & Pestle icon -->
    <path d="M200 350 Q300 480 400 350 L380 450 Q300 520 220 450 Z" />
    <line x1="330" y1="280" x2="270" y2="400" stroke-width="8" stroke-linecap="round" />
    <!-- Graph / Ledger icon -->
    <rect x="800" y="320" width="220" height="160" rx="16" />
    <line x1="840" y1="420" x2="880" y2="380" stroke-width="6" />
    <line x1="880" y1="380" x2="920" y2="410" stroke-width="6" />
    <line x1="920" y1="410" x2="980" y2="350" stroke-width="6" />
  </g>

  <!-- Big circular frame -->
  <circle cx="600" cy="650" r="480" fill="#ffffff" opacity="0.6" />
  <circle cx="600" cy="650" r="480" fill="none" stroke="#1f5c50" stroke-width="2" opacity="0.2" />

  <g filter="url(#shadow2)">
    <!-- Shoulders & Smart Lab/Blazer -->
    <path d="M240 1500 C250 1100 320 980 470 930 L600 1060 L730 930 C880 980 950 1100 960 1500 Z" fill="url(#labCoatGrad)" />
    
    <!-- Inner Teal Vest / Sweater -->
    <polygon points="490,930 710,930 600,1220" fill="url(#vestGrad)" />

    <!-- White Shirt Collar -->
    <polygon points="540,930 660,930 600,1050" fill="#ffffff" />
    
    <!-- Neck -->
    <path d="M535 790 L535 950 Q600 990 665 950 L665 790 Z" fill="#ebb18c" />
    <path d="M535 790 Q600 860 665 790 L665 830 Q600 900 535 830 Z" fill="#df9f78" opacity="0.6" />

    <!-- Ears -->
    <ellipse cx="405" cy="670" rx="35" ry="60" fill="#f1b58f" />
    <ellipse cx="795" cy="670" rx="35" ry="60" fill="#f1b58f" />

    <!-- Head -->
    <path d="M430 560 C430 410 480 350 600 350 C720 350 770 410 770 560 C770 730 700 830 600 830 C500 830 430 730 430 560 Z" fill="url(#skinGrad2)" />

    <!-- Stylish Modern Glasses (representing academic / analytical focus) -->
    <rect x="470" y="580" width="105" height="75" rx="20" fill="none" stroke="#12302a" stroke-width="7" />
    <rect x="625" y="580" width="105" height="75" rx="20" fill="none" stroke="#12302a" stroke-width="7" />
    <line x1="575" y1="615" x2="625" y2="615" stroke="#12302a" stroke-width="7" />
    <line x1="435" y1="610" x2="470" y2="610" stroke="#12302a" stroke-width="6" />
    <line x1="730" y1="610" x2="765" y2="610" stroke="#12302a" stroke-width="6" />

    <!-- Eyebrows -->
    <path d="M475 555 Q530 535 570 560" fill="none" stroke="#1c1a19" stroke-width="10" stroke-linecap="round" />
    <path d="M725 555 Q670 535 630 560" fill="none" stroke="#1c1a19" stroke-width="10" stroke-linecap="round" />

    <!-- Eyes inside glasses -->
    <circle cx="522" cy="618" r="12" fill="#1c1a19" />
    <circle cx="526" cy="614" r="4" fill="#ffffff" />
    <circle cx="678" cy="618" r="12" fill="#1c1a19" />
    <circle cx="682" cy="614" r="4" fill="#ffffff" />

    <!-- Nose -->
    <path d="M592 590 L586 680 Q600 694 614 680" fill="none" stroke="#df9f78" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Warm Smile -->
    <path d="M545 740 Q600 780 655 740" fill="none" stroke="#be5f48" stroke-width="6" stroke-linecap="round" />

    <!-- Hair -->
    <path d="M395 545 C390 360 470 245 600 245 C730 245 810 360 805 545 C790 455 750 395 700 385 C650 375 620 395 570 380 C510 365 440 415 395 545 Z" fill="url(#hairGrad2)" />
    <path d="M400 530 C420 455 470 395 540 375 C470 405 425 465 410 530 Z" fill="#3a3532" />
  </g>

  <!-- Bottom pill banner -->
  <g transform="translate(240, 1340)">
    <rect width="720" height="96" rx="48" fill="#12302a" filter="url(#shadow2)" />
    <rect x="12" y="12" width="72" height="72" rx="36" fill="#1f5c50" />
    <!-- Graduation Cap / Book Icon -->
    <path d="M48 36 L70 47 L48 58 L26 47 Z" fill="#ffffff" />
    <path d="M35 52 L35 63 Q48 70 61 63 L61 52" fill="none" stroke="#ffffff" stroke-width="3" />
    <text x="104" y="46" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22" font-weight="700" fill="#ffffff" letter-spacing="1.5">TENTANG SAYA · DAVINCI</text>
    <text x="104" y="70" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="500" fill="#efe7da">S1 FARMASI (3.86) &amp; S1 AKUNTANSI (3.00)</text>
  </g>
</svg>`
}

export function getPolaroidAvatarSVG() {
  return `<svg width="1200" height="1200" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="polBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#12302a" />
      <stop offset="100%" stop-color="#1f5c50" />
    </linearGradient>
    <filter id="polShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="24" flood-color="#000000" flood-opacity="0.25" />
    </filter>
  </defs>

  <rect width="1200" height="1200" fill="url(#polBg)" />
  <circle cx="600" cy="540" r="340" fill="#ffffff" opacity="0.1" />
  <circle cx="600" cy="540" r="280" fill="#ffffff" opacity="0.15" />

  <!-- Monogram & Badge -->
  <g filter="url(#polShadow)">
    <circle cx="600" cy="500" r="210" fill="#faf7f2" />
    <text x="600" y="550" font-family="Georgia, serif" font-size="140" font-weight="700" fill="#12302a" text-anchor="middle" font-style="italic">DA</text>
  </g>

  <!-- Bottom card text -->
  <text x="600" y="840" font-family="ui-sans-serif, system-ui, sans-serif" font-size="44" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="4">DAVINCI ALRIFANE</text>
  <text x="600" y="900" font-family="ui-sans-serif, system-ui, sans-serif" font-size="24" font-weight="600" fill="#c4673f" text-anchor="middle" letter-spacing="2">DOUBLE MAJOR · PADANG, INDONESIA</text>
  <text x="600" y="950" font-family="ui-sans-serif, system-ui, sans-serif" font-size="18" font-weight="400" fill="#efe7da" opacity="0.8" text-anchor="middle">Foto profil vektor · Dapat diubah kapan saja di /admin</text>
</svg>`
}

export async function generateAllAvatars() {
  const heroSvg = getHeroAvatarSVG()
  const aboutSvg = getAboutAvatarSVG()
  const polaroidSvg = getPolaroidAvatarSVG()

  const heroBuf = await sharp(Buffer.from(heroSvg)).png().toBuffer()
  const aboutBuf = await sharp(Buffer.from(aboutSvg)).png().toBuffer()
  const polaroidBuf = await sharp(Buffer.from(polaroidSvg)).png().toBuffer()

  fs.writeFileSync(path.join(mediaDir, 'avatar-hero.png'), heroBuf)
  fs.writeFileSync(path.join(mediaDir, 'avatar-about.png'), aboutBuf)
  fs.writeFileSync(path.join(mediaDir, 'avatar-polaroid.png'), polaroidBuf)

  console.log('✓ Successfully generated avatar-hero.png, avatar-about.png, avatar-polaroid.png in media/')
  return { heroBuf, aboutBuf, polaroidBuf }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateAllAvatars().catch(console.error)
}
