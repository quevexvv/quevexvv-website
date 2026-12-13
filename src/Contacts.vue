<script setup lang="ts">
import type { Profile } from './content/types'

defineProps<{
  handle: string
  contact: Profile['contact']
  heading: string
  text: string
  back: string
}>()
</script>

<template>
  <footer class="contact">
    <div class="wrap editorial">
      <h2 class="rail-title">{{ heading }}</h2>
      <div class="sign-off">
        <p>{{ text }}</p>
        <a class="contact-link email" :href="'mailto:' + contact.email">
          {{ contact.email }}
        </a>
        <div class="socials">
          <a class="contact-link" :href="'https://t.me/' + contact.telegram">
            Telegram / @{{ contact.telegram }}
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
          </a>
          <a class="contact-link" :href="contact.url">
            {{ contact.label }} / {{ handle }}
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg>
          </a>
        </div>
      </div>
      <a class="back" href="#top">
        {{ back }}
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-6 6 6-6 6 6" /></svg>
      </a>
    </div>
  </footer>
</template>
