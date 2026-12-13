import { writeFile } from 'node:fs/promises';
import { build } from 'vite';
import { data, pages, render } from './render.mjs';

await build({
  base: './',
  build: {
    assetsDir: '',
    lib: {
      entry: 'src/client.js',
      name: 'Portfolio',
      formats: ['iife'],
      fileName: () => 'site.js',
      cssFileName: 'site',
    },
  },
});

for (const [lang, file] of Object.entries(pages)) {
  await writeFile('dist/' + file, await render(data, lang));
  console.log('Built dist/' + file);
}
