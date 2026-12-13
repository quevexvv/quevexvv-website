<script setup>
import Monogram from './Monogram.vue'
import ProjectCase from './ProjectCase.vue'
import { pages, root, site } from './paths.js'

const { profile, projects, skills, ui, lang } = defineProps([
  'profile', 'projects', 'skills', 'ui', 'lang'
])
const person = profile[lang]
const labels = ui[lang]
const title = `${person.firstName} ${person.lastName} | ${person.role}`
</script>

<template>
  <html :lang="lang">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#101314" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" :content="lang === 'ru' ? 'ru_RU' : 'en_US'" />
      <meta property="og:title" :content="title" />
      <meta property="og:description" :content="person.description" />
      <title>{{ title }}</title>
      <meta name="description" :content="person.description" />
      <link rel="canonical" :href="site.href + pages[lang]" />
      <link v-for="(directory, code) in pages" :key="code" rel="alternate" :hreflang="code" :href="site.href + directory" />
      <link rel="alternate" hreflang="x-default" :href="site.href" />
      <link rel="icon" type="image/svg+xml" :href="root + 'assets/mark.svg'" />
      <link rel="preload" :href="root + 'assets/rubik.woff2'" as="font" crossorigin />
      <link rel="stylesheet" :href="root + 'site.css'" />
      <component is="script" defer :src="root + 'site.js'" />
    </head>
    <body id="top">
      <a class="skip" href="#main">{{ labels.skip }}</a>
      <header class="wrap mast">
        <a class="wordmark" href="#top" :aria-label="profile.handle + ', ' + labels.top">
          <svg width="37" height="24" viewBox="0 0 42 26" aria-hidden="true">
            <path d="M1 2h6l9 17 9-17h5L17 26h-3zM31 2h6L24 26h-5z" fill="currentColor" />
          </svg>
          {{ profile.handle }}
        </a>
        <button hidden class="menu-toggle" type="button" aria-controls="navigation" :aria-label="labels.navigation">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8h20M2 16h20" /></svg>
        </button>
        <nav id="navigation" :aria-label="labels.navigation">
          <a v-if="projects.length" href="#projects">{{ labels.projects }}</a>
          <a href="#approach">{{ labels.approach }}</a>
          <a v-if="skills.length" href="#skills">{{ labels.skills }}</a>
        </nav>
        <div class="language" role="group" :aria-label="labels.language">
          <template v-for="(directory, code, index) in pages" :key="code">
            <span v-if="index" aria-hidden="true">/</span>
            <span v-if="lang === code" aria-current="page">{{ code.toUpperCase() }}</span>
            <a v-else :href="root + directory" :hreflang="code" :lang="code" :aria-label="ui[code].name">{{ code.toUpperCase() }}</a>
          </template>
        </div>
        <a class="git" :href="profile.contact.url">
          {{ profile.contact.label }}
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
        </a>
      </header>
      <main id="main">
        <section class="wrap hero" aria-labelledby="name">
          <div class="identity">
            <h1 id="name">{{ person.firstName }} <br />{{ person.lastName }}</h1>
            <p class="profession">{{ person.role }}</p>
          </div>
          <div class="hero-copy">
            <p class="intro">{{ person.intro }}</p>
            <a class="primary" :href="projects.length ? '#projects' : '#approach'">
              {{ projects.length ? labels.cta : labels.approach }}
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
            </a>
          </div>
          <Monogram :profile="profile" :person="person" :labels="labels" />
        </section>
        <section v-if="projects.length" id="projects" class="work" aria-labelledby="work-title">
          <div class="wrap">
            <div class="work-head"><h2 id="work-title">{{ labels.selected }}</h2></div>
            <ProjectCase v-for="(project, index) in projects" :key="project.name"
              :project="project" :lang="lang" :labels="labels" :first="index === 0" />
          </div>
        </section>
        <section id="approach" class="approach" aria-labelledby="approach-label">
          <div class="wrap editorial">
            <p class="rail-title">{{ labels.approach }}</p>
            <div class="statement">
              <h2 class="thesis" id="approach-label">{{ person.thesis }}</h2>
              <p class="bio">{{ person.bio }}</p>
            </div>
          </div>
        </section>
        <section class="focus-block" aria-labelledby="focus-title">
          <div class="wrap editorial">
            <h2 class="rail-title" id="focus-title">{{ labels.focus }}</h2>
            <dl class="focus-list">
              <div v-for="item in person.focus" :key="item.title">
                <dt>{{ item.title }}</dt><dd>{{ item.text }}</dd>
              </div>
            </dl>
          </div>
        </section>
        <section v-if="skills.length" class="skills" id="skills" aria-labelledby="skills-title">
          <div class="wrap editorial">
            <h2 class="rail-title" id="skills-title">{{ labels.skills }}</h2>
            <dl class="skill-groups">
              <div v-for="group in skills" :key="group[lang]">
                <dt>{{ group[lang] }}</dt>
                <dd><ul><li v-for="item in group.items" :key="item">{{ item }}</li></ul></dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <footer class="contact">
        <div class="wrap editorial">
          <h2 class="rail-title">{{ labels.contact }}</h2>
          <div class="sign-off">
            <p>{{ person.contactText }}</p>
            <a class="contact-link email" :href="'mailto:' + profile.contact.email">
              {{ profile.contact.email }}
            </a>
            <div class="socials">
              <a class="contact-link" :href="'https://t.me/' + profile.contact.telegram">
                Telegram / @{{ profile.contact.telegram }}
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
              </a>
              <a class="contact-link" :href="profile.contact.url">
                {{ profile.contact.label }} / {{ profile.handle }}
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
              </a>
            </div>
          </div>
          <a class="back" href="#top">
            {{ labels.back }}
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-6 6 6-6 6 6" /></svg>
          </a>
        </div>
      </footer>
    </body>
  </html>
</template>
