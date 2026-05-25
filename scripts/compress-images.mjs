import sharp from 'sharp'
import { readdir, stat } from 'fs/promises'
import { join, extname, basename } from 'path'

const INPUT_DIR  = 'public/portfolio'
const MAX_WIDTH  = 1200   // max display width — no need for larger
const QUALITY    = 82     // WebP quality (0-100), 82 is visually lossless

const files = await readdir(INPUT_DIR)
const images = files.filter(f => /\.(jpg|jpeg|png)$/i.test(f))

let totalBefore = 0
let totalAfter  = 0

for (const file of images) {
  const inputPath  = join(INPUT_DIR, file)
  const outputPath = join(INPUT_DIR, basename(file, extname(file)) + '.webp')

  const before = (await stat(inputPath)).size

  try {
    await sharp(inputPath)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outputPath)

    const after = (await stat(outputPath)).size
    const saving = Math.round((1 - after / before) * 100)

    totalBefore += before
    totalAfter  += after

    console.log(`✓ ${file.padEnd(40)} ${Math.round(before/1024)}KB → ${Math.round(after/1024)}KB  (${saving}% smaller)`)
  } catch (err) {
    console.error(`✗ ${file}: ${err.message}`)
  }
}

const totalSaving = Math.round((1 - totalAfter / totalBefore) * 100)
console.log(`\nTotal: ${Math.round(totalBefore/1024/1024, 1)}MB → ${Math.round(totalAfter/1024/1024, 1)}MB  (${totalSaving}% reduction)`)
