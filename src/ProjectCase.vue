<script setup>
const { project, lang, labels, first } = defineProps(['project', 'lang', 'labels', 'first'])
const copy = project[lang]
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
            <template v-for="key in ['role', 'solution', 'result']" :key="key">
              <dt>{{ labels[key] }}</dt>
              <dd>{{ copy[key] }}</dd>
            </template>
          </dl>
          <div class="case-links">
            <a v-if="project.install" class="install" :href="project.install">{{ labels.install }}</a>
            <a v-if="project.url" class="source" :href="project.url">
              {{ copy.link }}
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
            </a>
          </div>
        </div>
        <figure v-if="project.images" class="proof">
          <div class="screens" :class="{ comparison: project.images.length === 2 }">
            <a v-for="(image, index) in project.images" :key="image.file"
              :href="'./assets/projects/' + image.file" draggable="false">
              <span v-if="project.images.length === 2">{{ index ? labels.after : labels.before }}</span>
              <img :src="'./assets/projects/' + image.file" :alt="image[lang]"
                :width="image.width" :height="image.height" loading="lazy" draggable="false" />
            </a>
          </div>
          <figcaption>{{ copy.caption }}</figcaption>
        </figure>
        <figure v-else-if="project.trace" class="trace">
          <figcaption>{{ copy.caption }}</figcaption>
          <dl>
            <div v-for="item in project.trace" :key="item.symbol">
              <dt><code>{{ item.symbol }}</code></dt>
              <dd>{{ item[lang] }}</dd>
            </div>
          </dl>
          <a class="source" :href="project.source">{{ labels.sourceFile }}</a>
        </figure>
      </div>
    </div>
  </details>
</template>
