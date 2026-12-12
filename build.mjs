import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { render, loadData } from './render.mjs';

const data = loadData();
if (!/^[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(data.profile.image))
  throw new Error('Invalid profile image filename');
const ru = render(data, 'ru');
const en = render(data, 'en');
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
writeFileSync('dist/index.html', ru);
writeFileSync('dist/en.html', en);
console.log('Built dist/index.html and dist/en.html');
