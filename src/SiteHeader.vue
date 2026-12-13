<script setup lang="ts">
import { pages, root } from './paths.js'
import type { Locale, Localized, UiLabels } from './content/types'

defineProps<{
  handle: string
  githubUrl: string
  githubLabel: string
  lang: Locale
  languageNames: Localized<string>
  labels: Pick<UiLabels, 'top' | 'navigation' | 'projects' | 'approach' | 'skills' | 'language'>
  hasProjects: boolean
  hasSkills: boolean
}>()
</script>

<template>
  <header class="wrap mast">
    <a class="wordmark" href="#top" :aria-label="handle + ', ' + labels.top">
      <svg width="37" height="24" viewBox="0 0 42 26" aria-hidden="true">
        <path d="M1 2h6l9 17 9-17h5L17 26h-3zM31 2h6L24 26h-5z" fill="currentColor" />
      </svg>
      {{ handle }}
    </a>
    <button hidden class="menu-toggle" type="button" aria-controls="navigation" :aria-label="labels.navigation">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8h20M2 16h20" /></svg>
    </button>
    <nav id="navigation" :aria-label="labels.navigation">
      <a v-if="hasProjects" href="#projects">{{ labels.projects }}</a>
      <a href="#approach">{{ labels.approach }}</a>
      <a v-if="hasSkills" href="#skills">{{ labels.skills }}</a>
    </nav>
    <div class="language" role="group" :aria-label="labels.language">
      <template v-for="(directory, code, index) in pages" :key="code">
        <span v-if="index" aria-hidden="true">/</span>
        <span v-if="lang === code" aria-current="page">{{ code.toUpperCase() }}</span>
        <a v-else :href="root + directory" :hreflang="code" :lang="code" :aria-label="languageNames[code]">{{ code.toUpperCase() }}</a>
      </template>
    </div>
    <a class="git" :href="githubUrl">
      {{ githubLabel }}
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
    </a>
  </header>
</template>
