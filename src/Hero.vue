<script setup lang="ts">
import Monogram from './Monogram.vue'
import type { ProfileText, UiLabels } from './content/types'

defineProps<{
  person: Pick<ProfileText, 'firstName' | 'lastName' | 'role' | 'intro' | 'imageAlt' | 'drawingAlt'>
  image: string
  imageOutline: string
  labels: Pick<UiLabels, 'cta' | 'approach' | 'view' | 'volume' | 'section'>
  hasProjects: boolean
}>()
</script>

<template>
  <section class="wrap hero" aria-labelledby="name">
    <div class="identity">
      <h1 id="name">{{ person.firstName }} <br />{{ person.lastName }}</h1>
      <p class="profession">{{ person.role }}</p>
    </div>
    <div class="hero-copy">
      <p class="intro">{{ person.intro }}</p>
      <a class="primary" :href="hasProjects ? '#projects' : '#approach'">
        {{ hasProjects ? labels.cta : labels.approach }}
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
      </a>
    </div>
    <Monogram :image="image" :outline="imageOutline" :image-alt="person.imageAlt" :drawing-alt="person.drawingAlt"
      :view="labels.view" :volume="labels.volume" :section="labels.section" />
  </section>
</template>
