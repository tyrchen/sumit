import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sizes = [16, 32, 48, 128];
const svgPath = path.join(__dirname, '../public/icon/icon.svg');
const iconDir = path.join(__dirname, '../public/icon');

async function generateIcons() {
  const svgBuffer = await fs.readFile(svgPath);
  
  for (const size of sizes) {
    const outputPath = path.join(iconDir, `${size}.png`);
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`Generated ${size}x${size} icon`);
  }
}

generateIcons().catch(console.error);