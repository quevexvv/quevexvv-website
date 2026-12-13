import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import Page from './Page.vue';
import profile from '../data/profile.json';
import projects from '../data/projects.json';
import skills from '../data/skills.json';
import ui from '../data/ui.json';

export const data = { profile, projects, skills, ui };
export const pages = { en: 'index.html', ru: 'ru.html' };

function checkUrl(url) {
  if (!/^https?:$/.test(new URL(url).protocol)) throw new Error('Expected HTTP(S) URL: ' + url);
}

function requireText(value, key) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Empty or missing text: ' + key);
}

export async function render(content, lang) {
  const { profile, projects, skills, ui } = content;
  checkUrl(profile.contact.url);
  if (!/^[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(profile.image)) throw new Error('Invalid profile image');
  for (const project of projects) {
    if (!project[lang]) throw new Error(`Missing ${lang} translation for ${project.name}`);
    requireText(project.name, 'project.name');
    for (const key of ['category', 'question', 'role', 'solution', 'result']) {
      requireText(project[lang][key], project.name + '.' + key);
    }
    if (project.url) {
      checkUrl(project.url);
      requireText(project[lang].link, project.name + '.link');
    }
    if (project.site) checkUrl(project.site);
    if (project.install) checkUrl(project.install);
    if (project.trace) checkUrl(project.source);
    if (project.images || project.trace) requireText(project[lang].caption, 'caption');
    for (const image of project.images ?? []) {
      if (!/^[\w-]+\.webp$/.test(image.file)) throw new Error('Invalid project image');
      requireText(image[lang], image.file);
    }
    for (const item of project.trace ?? []) requireText(item[lang], item.symbol);
  }
  for (const group of skills) {
    requireText(group[lang], 'skill group');
    group.items.forEach(item => requireText(item, 'skill'));
  }
  for (const key of Object.keys(ui.en)) requireText(ui[lang][key], 'ui.' + key);
  const app = createSSRApp(Page, { ...content, lang, pages });
  return '<!doctype html>\n' + await renderToString(app);
}
