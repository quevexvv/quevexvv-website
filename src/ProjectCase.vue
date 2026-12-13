<script setup>
const { project, lang, labels, first } = defineProps(['project', 'lang', 'labels', 'first'])
const copy = project[lang]
const demo = copy.demo
</script>

<template>
  <details class="case" :open="first">
    <summary>
      <span class="case-category">{{ copy.category }}</span>
      <span class="case-name">{{ project.name }}</span>
      <span class="expand" aria-hidden="true"></span>
    </summary>
    <div class="case-panel">
      <div class="case-body">
        <div class="case-copy">
          <p class="question">{{ copy.question }}</p>
          <dl class="facts">
            <template v-for="key in ['role', 'solution', 'result']" :key="key">
              <dt>{{ labels[key] }}</dt>
              <dd>{{ copy[key] }}</dd>
            </template>
          </dl>
          <a v-if="project.url" class="source" :href="project.url">
            {{ copy.link }}
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
          </a>
        </div>
        <figure v-if="demo?.type === 'steps'" class="proof route">
          <figcaption>{{ demo.title }}</figcaption>
          <ol>
            <li v-for="step in demo.steps" :key="step.title">
              <b>{{ step.title }}</b><span>{{ step.text }}</span>
            </li>
          </ol>
        </figure>
        <figure v-if="demo?.type === 'schedule'" class="proof timetable">
          <figcaption>{{ demo.title }}</figcaption>
          <label class="filter"><input type="checkbox" />{{ demo.action }}</label>
          <div class="weekdays" aria-live="polite" aria-atomic="true">
            <div v-for="(week, i) in demo.weeks" :key="week">
              <h3>{{ week }}</h3>
              <p v-for="(lesson, j) in demo.lessons" :key="lesson.time" class="lesson">
                <span>{{ lesson.time }}</span>
                <template v-if="i === 0 && j === 0">
                  <span class="current">{{ lesson.name }}</span>
                  <span class="skipped">{{ demo.skipped }}</span>
                </template>
                <template v-else>{{ lesson.name }}</template>
              </p>
            </div>
          </div>
        </figure>
      </div>
    </div>
  </details>
</template>
