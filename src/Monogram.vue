<script setup>
defineProps(['profile', 'person', 'labels'])
</script>

<template>
  <figure class="specimen">
    <div class="object-field">
      <canvas class="engraving" aria-hidden="true"></canvas>
      <svg class="metal-outline" viewBox="0 0 500 500" aria-hidden="true">
        <path :d="profile.imageOutline || ''" />
      </svg>
      <img
        class="metal"
        :src="'./assets/' + profile.image"
        :alt="person.imageAlt"
        width="1254"
        height="1254"
        fetchpriority="high"
      />
      <svg
        class="section-drawing"
        viewBox="0 0 420 340"
        role="img"
        :aria-label="person.drawingAlt"
      >
        <g class="guide">
          <path d="M210 16v300M30 54h360M75 277h270" stroke-dasharray="5 6" />
          <path d="M51 46v16m318-16v16M146 292h128m-128-7v14m128-14v14" />
        </g>
        <path class="v-face" pathLength="1" d="M52 54h88l70 156 71-156h87L265 277H155Z" />
        <path class="edge-detail" d="M66 63h68l76 169 77-169h67M161 268h98" />
      </svg>
      <span class="register corner-a" aria-hidden="true"></span>
      <span class="register corner-b" aria-hidden="true"></span>
    </div>
    <figcaption class="plate-caption">
      <span class="plate-title">{{ person.figure }}</span>
      <fieldset class="modes">
        <legend class="sr">{{ labels.view }}</legend>
        <label>
          <input type="radio" name="projection" checked />
          <span>{{ labels.volume }}</span>
        </label>
        <label>
          <input id="cut" type="radio" name="projection" />
          <span>{{ labels.section }}</span>
        </label>
      </fieldset>
    </figcaption>
  </figure>
</template>
