import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = path.join(root, 'public', 'images');
const outputDir = path.join(sourceDir, 'optimized');
const fontSourceDir = path.join(root, 'node_modules', '@fontsource', 'inter', 'files');
const fontOutputDir = path.join(root, 'public', 'fonts');
const imageNames = [
  'hero-weekly-plan',
  'feature-goal-builder',
  'feature-growth-plan',
  'feature-monday-checkin',
  'playbook-reviews',
  'playbook-referrals',
  'playbook-rebooking',
  'team-workshop'
];
const widths = [480, 800, 1200];

await fs.mkdir(outputDir, { recursive: true });
await fs.mkdir(fontOutputDir, { recursive: true });

for (const name of imageNames) {
  const input = path.join(sourceDir, name + '.jpg');
  for (const width of widths) {
    const output = path.join(outputDir, name + '-' + width + '.webp');
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72, effort: 6 })
      .toFile(output);
    const stat = await fs.stat(output);
    console.log(path.relative(root, output) + ': ' + (stat.size / 1024).toFixed(1) + ' KB');
  }
}

for (const weight of [400, 700]) {
  const filename = `inter-latin-${weight}-normal.woff2`;
  await fs.copyFile(path.join(fontSourceDir, filename), path.join(fontOutputDir, filename));
}
console.log('Optimized homepage images and copied Inter 400/700 WOFF2 fonts.');
