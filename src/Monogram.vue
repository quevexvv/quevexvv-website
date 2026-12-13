<script setup lang="ts">
import { root } from './paths.js'

defineProps<{
  image: string
  outline: string
  imageAlt: string
  drawingAlt: string
  view: string
  volume: string
  section: string
}>()

// The rear and front outlines share the image's 500-unit coordinate system.
const plates = Array.from({ length: 16 }, (_, index) => {
  const t = index / 15
  const point = (x: number, y: number, dx: number, dy: number) => [Math.round(x + t * dx), Math.round(y + t * dy)]
  return [
    point(14, 38, 152, 109), point(21, 26, 155, 106), point(90, 22, 149, 106),
    point(157, 206, 164, 138), point(218, 59, 196, 60), point(284, 54, 203, 60),
    point(173, 334, 165, 137), point(133, 338, 153, 139),
  ].join(' ')
})
</script>

<template>
  <figure class="specimen">
    <div class="object-field">
      <canvas class="engraving" aria-hidden="true"></canvas>
      <svg class="dial" viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="275" />
        <circle cx="300" cy="300" r="219" stroke-dasharray="2 6" />
        <path d="M-50 300H650M300 4V596" stroke-dasharray="8 5 1 5" />
        <path v-for="i in 120" :key="i" :transform="`rotate(${i * 3} 300 300)`"
          :d="i % 5 ? 'M300 18v4' : 'M300 12v10'" :class="{ major: i % 10 === 0 }" />
        <path class="arc" d="M62 162.5A275 275 0 0 1 300 25M538 437.5A275 275 0 0 1 437.5 538" />
        <path class="major" d="M55 162.5h14m-7-7v14M538 430.5v14m-7-7h14" />
      </svg>
      <div class="stack">
        <svg class="metal-outline" viewBox="0 0 500 500" aria-hidden="true">
          <defs>
            <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
              <path transform="scale(.002)" :d="outline" />
            </clipPath>
          </defs>
        </svg>
        <div class="solid" :class="{ masked: outline }">
          <img class="metal" :src="root + 'assets/' + image" :alt="imageAlt"
            width="1254" height="1254" fetchpriority="high" draggable="false" />
        </div>
        <svg class="section-drawing" viewBox="0 0 500 500" role="img" :aria-label="drawingAlt">
          <defs>
            <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
              <path class="hatch" d="M0 0V6" />
            </pattern>
          </defs>
          <path class="guides" d="M21 5V130M90 5V140M487 84V270M14 38L166 147M133 338L286 477M173 334L338 471M284 54L487 114M140 134L500 113M241 480L388 466" />
          <polygon v-for="(points, i) of plates" :key="i" :points="points" :class="{ copper: i === 9 }" />
          <polygon class="face" :points="plates.at(-1)" />
          <path class="guides" d="M140 78L308 484M310 370L436 64M339 470L494 98M286 477L155 117" />
        </svg>
        <span class="plane" aria-hidden="true"></span>
      </div>
    </div>
    <figcaption class="plate-caption">
      <fieldset class="modes">
        <legend class="sr">{{ view }}</legend>
        <label>
          <input type="radio" name="projection" checked />
          <span>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10" />
            </svg>
            {{ volume }}
          </span>
        </label>
        <label>
          <input id="cut" type="radio" name="projection" />
          <span>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
            </svg>
            {{ section }}
          </span>
        </label>
      </fieldset>
    </figcaption>
  </figure>
</template>
