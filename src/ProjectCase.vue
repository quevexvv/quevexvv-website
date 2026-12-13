<script setup lang="ts">
import { root } from './paths.js'
import type { Locale, Project, UiLabels } from './content/types'

const { project, lang, labels, first } = defineProps<{
  project: Project
  lang: Locale
  labels: Pick<UiLabels, 'role' | 'solution' | 'result' | 'install' | 'visit' | 'sourceFile'>
  first: boolean
}>()
const facts = ['role', 'solution', 'result'] as const
const copy = project[lang]
const proof = project.proof
</script>

<template>
  <details class="case" :open="first">
    <summary>
      <span class="case-name">{{ project.name }}</span>
      <span class="question">{{ copy.question }}</span>
      <span class="expand" aria-hidden="true"></span>
    </summary>
    <div class="case-panel">
      <div class="case-body">
        <div class="case-copy">
          <h3>{{ copy.category }}</h3>
          <dl class="facts">
            <template v-for="key in facts" :key="key">
              <dt>{{ labels[key] }}</dt>
              <dd>{{ copy[key] }}</dd>
            </template>
          </dl>
          <div class="case-links">
            <a v-if="project.install" class="project-action" :href="project.install">{{ labels.install }}</a>
            <a v-if="project.site" class="project-action" :href="project.site">{{ labels.visit }}</a>
            <a v-if="project.repository" class="source" :href="project.repository.url">
              {{ project.repository.label[lang] }}
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
            </a>
          </div>
        </div>
        <figure v-if="proof?.kind === 'screenshots'" class="proof">
          <div class="screens">
            <a v-for="image in proof.images" :key="image.file"
              :href="root + 'assets/projects/' + image.file" draggable="false">
              <img :src="root + 'assets/projects/' + image.file" :alt="image.alt[lang]"
                :width="image.width" :height="image.height" loading="lazy" draggable="false" />
            </a>
          </div>
          <figcaption>{{ proof.caption[lang] }}</figcaption>
        </figure>
        <figure v-else-if="proof?.kind === 'code'" class="trace">
          <figcaption>{{ proof.caption[lang] }}</figcaption>
          <dl>
            <div v-for="item in proof.trace" :key="item.symbol">
              <dt><code>{{ item.symbol }}</code></dt>
              <dd>{{ item[lang] }}</dd>
            </div>
          </dl>
          <a class="source" :href="proof.source">{{ labels.sourceFile }}</a>
        </figure>
      </div>
    </div>
  </details>
</template>
