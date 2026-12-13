import { build } from 'vite';
import vue from '@vitejs/plugin-vue';

// Compile the same Vue tree for static output and the fast page checks.
await build({
  plugins: [vue()],
  build: {
    ssr: 'src/page.js',
    outDir: 'node_modules/.portfolio',
    copyPublicDir: false,
  },
});
export const { data, pages, render } = await import('./node_modules/.portfolio/page.js');
