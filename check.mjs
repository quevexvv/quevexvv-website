import assert from 'node:assert/strict';
import { loadData, render } from './render.mjs';

const data = loadData();
for (const lang of ['ru', 'en']) {
  const html = render(data, lang);
  assert(html.includes(`<html lang="${lang}">`));
  assert(html.includes(`aria-current="page">${lang.toUpperCase()}</span>`));
  assert(html.includes(lang === 'ru' ? '<a href="./en.html"' : '<a href="./index.html"'));
  assert(!html.includes('{{'));
  assert.equal(html.match(/<details\b/g)?.length ?? 0, data.projects.length);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="' + id + '"'));
}

const example = {
  name: 'A & B',
  ru: { category: 'Test', question: '<test>', role: 'Author', solution: 'Example', result: 'Done' },
};
assert.throws(() => render({ ...data, projects: [example] }, 'en'), /Missing en/);
const page = render({ ...data, projects: [example] }, 'ru');
assert(page.includes('A &amp; B'));
assert(page.includes('&lt;test&gt;'));
assert(!page.includes('class="proof'));
assert(!render({ ...data, projects: [] }, 'ru').includes('#projects'));
assert.throws(() => render({ ...data, projects: [{ ...example, url: 'javascript:void(0)' }] }, 'ru'), /HTTP/);
assert(!render({ ...data, skills: [] }, 'ru').includes('#skills'));
const skills = [{ ru: 'Tools', items: ['A & B', 'C++'] }];
assert(render({ ...data, skills }, 'ru').includes('<li>A &amp; B</li><li>C++</li>'));
console.log('Page checks passed');
