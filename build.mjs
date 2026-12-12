import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { render, loadData } from './render.mjs';

const data = loadData();
if (!/^[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(data.profile.image))
  throw new Error('Invalid profile image filename');
const page = render(data, 'ru');
mkdirSync('dist/assets', { recursive: true });
for (const file of [
  'style.css',
  'tokens.css',
  'assets/mark.svg',
  'assets/rubik.woff2',
  'assets/Rubik-OFL.txt',
  'assets/' + data.profile.image,
]) {
  copyFileSync(file, 'dist/' + file);
}
writeFileSync('dist/index.html', page);
console.log('Built dist/index.html');
