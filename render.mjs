import { readFileSync } from 'node:fs';

export const pages = { en: 'index.html', ru: 'ru.html' };

const template = readFileSync(new URL('./page.html', import.meta.url), 'utf8');

export function loadData() {
  const data = {};
  for (const key of ['profile', 'projects', 'skills', 'ui']) {
    const file = 'data/' + key + '.json';
    try {
      data[key] = JSON.parse(readFileSync(file, 'utf8'));
    } catch (error) {
      throw new Error(file + ': ' + error.message);
    }
  }
  return data;
}

function text(value, field) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Empty or missing text: ' + field);
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function link(url) {
  if (!/^https?:$/.test(new URL(url).protocol)) throw new Error('Expected HTTP(S) URL: ' + url);
  return text(url, 'url');
}

function demoPanel(demo) {
  if (!demo) return '';
  const caption = `<figcaption>${text(demo.title, 'demo.title')}</figcaption>`;
  if (demo.type === 'steps') {
    const steps = demo.steps.map(
      (step) =>
        `<li><b>${text(step.title, 'step.title')}</b><span>${text(step.text, 'step.text')}</span></li>`,
    );
    return `<figure class="proof route">${caption}<ol>${steps.join('')}</ol></figure>`;
  }
  if (demo.type !== 'schedule') throw new Error('Unknown demo type: ' + demo.type);
  const weeks = demo.weeks.map((week, i) => {
    const rows = demo.lessons.map((lesson, j) => {
      const name = text(lesson.name, 'lesson.name');
      const label =
        i === 0 && j === 0
          ? `<span class="current">${name}</span><span class="skipped">${text(demo.skipped, 'demo.skipped')}</span>`
          : name;
      return `<p class="lesson"><span>${text(lesson.time, 'lesson.time')}</span>${label}</p>`;
    });
    return `<div><h3>${text(week, 'week')}</h3>${rows.join('')}</div>`;
  });
  return `<figure class="proof timetable">
    ${caption}
    <label class="filter"><input type="checkbox" />${text(demo.action, 'demo.action')}</label>
    <div class="weekdays" aria-live="polite" aria-atomic="true">${weeks.join('')}</div>
  </figure>`;
}

function projectCase(project, lang, ui, open) {
  const name = text(project.name, 'project.name');
  const copy = project[lang];
  if (!copy) throw new Error(`Missing ${lang} translation for ${name}`);
  const field = (key) => text(copy[key], `${name}.${lang}.${key}`);
  const facts = ['role', 'solution', 'result'].map(
    (key) => `<dt>${text(ui[key], 'ui.' + key)}</dt><dd>${field(key)}</dd>`,
  );
  return `<details class="case"${open ? ' open' : ''}>
    <summary>
      <span class="case-category">${field('category')}</span>
      <span class="case-name">${name}</span>
      <span class="expand" aria-hidden="true"></span>
    </summary>
    <div class="case-panel">
      <div class="case-body">
        <div class="case-copy">
          <p class="question">${field('question')}</p>
          <dl class="facts">${facts.join('')}</dl>
          ${
            project.url
              ? `<a class="source" href="${link(project.url)}">${field('link')}
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
          </a>`
              : ''
          }
        </div>
        ${demoPanel(copy.demo)}
      </div>
    </div>
  </details>`;
}

export function render({ profile, projects, skills, ui }, lang) {
  const person = profile[lang];
  const labels = ui[lang];
  const fields = {
    ...labels,
    ...person,
    lang,
    locale: lang === 'ru' ? 'ru_RU' : 'en_US',
    handle: profile.handle,
    contactLabel: profile.contact.label,
    image: profile.image,
    title: `${person.firstName} ${person.lastName} | ${person.role}`,
    focusHeading: labels.focus,
  };
  const groups = skills.map((group) => {
    const items = group.items.map((item) => `<li>${text(item, 'skill')}</li>`);
    return `<div><dt>${text(group[lang], 'skill group ' + lang)}</dt><dd><ul>${items.join('')}</ul></dd></div>`;
  });
  const markup = {
    alternates: Object.entries(pages)
      .map(([code, file]) => `<link rel="alternate" hreflang="${code}" href="./${file}" />`)
      .join('\n    '),
    languageOptions: Object.keys(pages)
      .map((code) => {
        const label = code.toUpperCase();
        if (code === lang) return `<span aria-current="page">${label}</span>`;
        const file = pages[code];
        return `<a href="./${file}" hreflang="${code}" lang="${code}" aria-label="${text(ui[code].name, 'language name')}">${label}</a>`;
      })
      .join('<span aria-hidden="true">/</span>'),
    skillsLink: groups.length ? `<a href="#skills">${text(labels.skills, 'skills')}</a>` : '',
    skillsSection: groups.length
      ? `<section class="skills" id="skills" aria-labelledby="skills-title">
      <div class="wrap editorial">
        <h2 class="rail-title" id="skills-title">${text(labels.skills, 'skills')}</h2>
        <dl class="skill-groups">${groups.join('\n')}</dl>
      </div>
    </section>`
      : '',
    imageOutline: profile.imageOutline ? text(profile.imageOutline, 'imageOutline') : '',
    contactUrl: link(profile.contact.url),
    projectsLink: projects.length ? `<a href="#projects">${text(labels.projects, 'projects')}</a>` : '',
    cases: projects.length
      ? `<section class="work" id="projects" aria-labelledby="work-title">
      <div class="wrap">
        <div class="work-head"><h2 id="work-title">${text(labels.selected, 'selected')}</h2></div>
        ${projects.map((p, i) => projectCase(p, lang, labels, i === 0)).join('\n')}
      </div>
    </section>`
      : '',
    focusItems: person.focus
      .map(
        (item) =>
          `<div><dt>${text(item.title, 'focus.title')}</dt><dd>${text(item.text, 'focus.text')}</dd></div>`,
      )
      .join('\n'),
  };
  return template.replace(/{{(\w+)}}/g, (_, key) => markup[key] ?? text(fields[key], lang + '.' + key));
}
