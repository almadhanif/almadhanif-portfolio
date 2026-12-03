// Potong screenshot mentah (assets/raw, 2x) menjadi WebP siap tampil di public/img.
// Static export tidak punya optimasi gambar runtime, jadi ukuran ditentukan di sini.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/img';
mkdirSync(OUT, { recursive: true });

// crop dalam piksel sumber; rasio 16:10 agar semua bingkai browser seragam
const shots = {
  reserva: { left: 540, top: 150, width: 2300 },
  jaga: { left: 520, top: 130, width: 1900 },
  sigap: { left: 600, top: 120, width: 2250 },
  nata: { left: 0, top: 0, width: 2880 },
  prakira: { left: 280, top: 0, width: 2400 },
  solvara: { left: 0, top: 0, width: 2880 },
};

for (const [name, c] of Object.entries(shots)) {
  const height = Math.round((c.width * 10) / 16);
  await sharp(`assets/raw/${name}.png`)
    .extract({ left: c.left, top: c.top, width: c.width, height })
    .resize(1600)
    .webp({ quality: 82 })
    .toFile(`${OUT}/${name}.webp`);
  console.log('ok', name);
}

// Foto profil: "Executive Portrait at Solvara Technology" (crop persegi, wajah di tengah)
await sharp('assets/raw/Executive Portrait at Solvara Technology.png')
  .extract({ left: 60, top: 0, width: 1203, height: 1203 })
  .resize(720)
  .webp({ quality: 85 })
  .toFile(`${OUT}/almadhani-portrait.webp`);

// Visual hero produk (sama dengan hero solvara-tech.com, 2000×1250 sudah berbingkai) → langsung dipakai
for (const k of ['reserva', 'nata', 'jaga', 'sigap', 'prakira']) {
  await sharp(`assets/raw/hero-${k}.webp`).resize(1600).webp({ quality: 84 }).toFile(`${OUT}/hero-${k}.webp`);
}
// Markas Solvara AI Workforce (mode rekam 1920×1080, data simulasi); klip loop: public/video/markas-demo.webm
await sharp('assets/raw/markas-workforce.png').resize(1600).webp({ quality: 86 }).toFile(`${OUT}/markas-workforce.webp`);
await sharp('assets/raw/markas-workforce.png').resize(1200).webp({ quality: 82 }).toFile(`${OUT}/markas-workforce-sm.webp`);
await sharp('assets/raw/solvara-icon.png').resize(96).png().toFile(`${OUT}/solvara-icon.png`);
console.log('ok photo, icon');
