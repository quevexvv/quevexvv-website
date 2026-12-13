import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Page from './Page.vue'
import { profile } from './content/profile'
import { projects } from './content/projects'
import { skills } from './content/skills'
import { ui } from './content/ui'
import type { Content, Locale } from './content/types'

export const data = { profile, projects, skills, ui } satisfies Content
export { pages } from './paths.js'

function checkUrl(url: string) {
  if (!/^https?:$/.test(new URL(url).protocol)) throw new Error('Expected HTTP(S) URL: ' + url)
}

function checkText(value: unknown, path: string) {
  if (typeof value === 'string' && !value.trim()) throw new Error('Empty text: ' + path)
  if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) checkText(item, path + '.' + key)
  }
}

export async function render(content: Content, lang: Locale) {
  const { profile, projects } = content
  checkText(content, 'content')
  checkUrl(profile.contact.url)
  if (!/^[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(profile.image)) throw new Error('Invalid profile image')
  for (const { repository, site, install, proof } of projects) {
    if (repository) checkUrl(repository.url)
    if (site) checkUrl(site)
    if (install) checkUrl(install)
    if (proof?.kind === 'code') checkUrl(proof.source)
    if (proof?.kind === 'screenshots') {
      for (const image of proof.images) {
        if (!/^[\w-]+\.webp$/.test(image.file)) throw new Error('Invalid project image')
      }
    }
  }
  const app = createSSRApp(Page, { ...content, lang })
  return '<!doctype html>\n' + await renderToString(app)
}
