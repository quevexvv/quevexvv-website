import assert from 'node:assert/strict';
import { loadData, render } from './render.mjs';

const data = loadData();
const html = render(data, 'ru');
assert(!html.includes('{{'));
assert.equal(html.match(/<details\b/g)?.length ?? 0, data.projects.length);
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="' + id + '"'));

const example = {
  name: 'A & B',
  ru: { category: 'Test', question: '<test>', role: 'Author', solution: 'Example', result: 'Done' },
};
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
