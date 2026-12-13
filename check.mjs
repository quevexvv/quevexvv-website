import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ssrInterpolate as escapeHtml } from 'vue/server-renderer';
import { data, pages, render } from './render.mjs';
import { projectRedirects } from './src/paths.js';

const root = process.env.PROJECT_PAGES === 'true' ? '/quevexvv-website/' : '/';
const site = 'https://quevexvv.github.io' + root;
const redirects = projectRedirects();
if (root === '/') {
  for (const [file, target] of [['index.html', '/'], ['ru/index.html', '/ru/'], ['ru.html', '/ru/']]) {
    const html = redirects['/quevexvv-website/' + file];
    assert(html.includes(`location.replace('${target}' + location.search + location.hash)`));
    assert(html.includes(`http-equiv="refresh" content="0;url=${target}"`));
    assert(html.includes(`rel="canonical" href="https://quevexvv.github.io${target}"`));
  }
} else {
  assert.deepEqual(redirects, {});
}

assert.deepEqual(pages, { en: '', ru: 'ru/' });
for (const lang of Object.keys(pages)) {
  const html = await render(data, lang);
  if (root === '/') assert(!html.includes('/quevexvv-website/'));
  assert(html.includes(`<html lang="${lang}">`));
  assert(html.includes(`aria-current="page">${lang.toUpperCase()}</span>`));
  assert(html.includes(`href="mailto:${data.profile.contact.email}"`));
  assert(html.includes(`href="https://t.me/${data.profile.contact.telegram}"`));
  assert(html.includes(`<link rel="canonical" href="${site}${pages[lang]}"`));
  for (const asset of ['site.js', 'site.css', 'assets/mark.svg', 'assets/rubik.woff2', 'assets/' + data.profile.image]) {
    if (asset.startsWith('assets/')) assert(existsSync('public/' + asset), asset);
    assert(html.includes(`="${root}${asset}"`), asset);
  }
  const other = lang === 'en' ? 'ru' : 'en';
  assert(html.includes(`<a href="${root}${pages[other]}" hreflang="${other}"`));
  for (const [code, directory] of Object.entries({ ...pages, 'x-default': pages.en })) {
    assert(html.includes(`<link rel="alternate" hreflang="${code}" href="${site}${directory}"`));
  }
  assert(!html.includes('{{'));
  assert(html.includes('<title>' + escapeHtml(data.profile[lang].firstName)));
  assert(html.includes('name="description" content="' + escapeHtml(data.profile[lang].description) + '"'));
  assert(html.includes('property="og:locale" content="' + (lang === 'ru' ? 'ru_RU' : 'en_US') + '"'));
  assert.equal(html.match(/<details\b/g)?.length ?? 0, data.projects.length);
  assert.equal(html.match(/<details class="case" open>/g)?.length ?? 0, Math.min(1, data.projects.length));
  assert.equal(html.match(/<div class="case-panel">/g)?.length ?? 0, data.projects.length);
  assert(html.includes(`d="${data.profile.imageOutline}"`));
  for (const project of data.projects) {
    for (const url of [project.repository?.url, project.proof?.source, project.install, project.site].filter(Boolean)) {
      assert(html.includes(`href="${escapeHtml(url)}"`), url);
    }
    if (project.proof) assert(html.includes(escapeHtml(project.proof.caption[lang])));
    for (const image of project.proof?.images ?? []) {
      assert(html.includes(`alt="${escapeHtml(image.alt[lang])}"`));
      const file = 'assets/projects/' + image.file;
      assert(existsSync('public/' + file), file);
      assert(html.includes(`src="${root}${file}"`));
    }
  }
  for (const [image] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(image.includes('draggable="false"'));
    assert.match(image, /alt="[^"]+"/);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="' + id + '"'));
}

const example = {
  name: 'A & B',
  en: { category: 'Test', question: 'Example', role: 'Author', solution: 'Example', result: 'Done' },
  ru: { category: 'Test', question: '<test>', role: 'Author', solution: 'Example', result: 'Done' },
};
const blank = { ...example, en: { ...example.en, role: '  ' } };
await assert.rejects(() => render({ ...data, projects: [blank] }, 'en'), /Empty text.*en.role/);
const page = await render({ ...data, projects: [example] }, 'ru');
assert(page.includes('A &amp; B'));
assert(page.includes('&lt;test&gt;'));
assert(!page.includes('class="proof'));
assert(!(await render({ ...data, projects: [] }, 'ru')).includes('#projects'));
await assert.rejects(() => render({ ...data, projects: [{ ...example, site: 'javascript:void(0)' }] }, 'ru'), /HTTP/);
assert(!(await render({ ...data, skills: [] }, 'ru')).includes('#skills'));
const skills = [{ ru: 'Tools', items: ['A & B', 'C++'] }];
assert((await render({ ...data, skills }, 'ru')).includes('<li>A &amp; B</li><li>C++</li>'));
console.log('Page checks passed');
