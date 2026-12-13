<script setup lang="ts">
import SiteHeader from './SiteHeader.vue'
import Hero from './Hero.vue'
import ProjectCase from './ProjectCase.vue'
import Contacts from './Contacts.vue'
import { pages, root, site } from './paths.js'
import type { Content, Locale } from './content/types'

const { profile, projects, skills, ui, lang } = defineProps<Content & { lang: Locale }>()
const hasProjects = projects.length > 0
const hasSkills = skills.length > 0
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
      <link rel="preload" :href="root + 'assets/rubik.woff2'" as="font" crossorigin="" />
      <link rel="stylesheet" :href="root + 'site.css'" />
      <component is="script" defer :src="root + 'site.js'" />
    </head>
    <body id="top">
      <a class="skip" href="#main">{{ labels.skip }}</a>
      <SiteHeader :handle="profile.handle" :github-url="profile.contact.url" :github-label="profile.contact.label"
        :lang="lang" :language-names="{ en: ui.en.name, ru: ui.ru.name }" :labels="labels"
        :has-projects="hasProjects" :has-skills="hasSkills" />
      <main id="main">
        <Hero :person="person" :labels="labels" :has-projects="hasProjects"
          :image="profile.image" :image-outline="profile.imageOutline" />
        <section v-if="hasProjects" id="projects" class="work" aria-labelledby="work-title">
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
        <section v-if="hasSkills" class="skills" id="skills" aria-labelledby="skills-title">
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
      <Contacts :handle="profile.handle" :contact="profile.contact"
        :heading="labels.contact" :text="person.contactText" :back="labels.back" />
    </body>
  </html>
</template>
