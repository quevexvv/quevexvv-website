import { copyFile, mkdir, writeFile } from 'node:fs/promises';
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

for (const [lang, directory] of Object.entries(pages)) {
  const output = 'dist/' + directory;
  await mkdir(output, { recursive: true });
  await writeFile(output + 'index.html', await render(data, lang));
  console.log('Built ' + output + 'index.html');
}

// Serve old Russian bookmarks even with JavaScript disabled.
await copyFile('dist/' + pages.ru + 'index.html', 'dist/ru.html');
