import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { pages, render, loadData } from './render.mjs';

const data = loadData();
if (!/^[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(data.profile.image))
  throw new Error('Invalid profile image filename');
const output = Object.entries(pages).map(([lang, file]) => [file, render(data, lang)]);
mkdirSync('dist/assets', { recursive: true });
for (const file of [
  'style.css',
  'engraving.js',
  'tokens.css',
  'assets/mark.svg',
  'assets/rubik.woff2',
  'assets/Rubik-OFL.txt',
  'assets/' + data.profile.image,
]) {
  copyFileSync(file, 'dist/' + file);
}
for (const [file, html] of output) {
  writeFileSync('dist/' + file, html);
  console.log('Built dist/' + file);
}
