<p align="right"><strong>EN</strong> / <a href="README.ru.md" lang="ru">RU</a></p>

# Vadim Voronin

My personal portfolio. I study in the TOP-IT program at Tomsk Polytechnic University and build developer tools and desktop apps. Each project starts with a question I had to answer, from how to skip one lecture to how to connect five people’s work in a Unity game.

**[Visit the portfolio](https://quevexvv.github.io/)** · [GitHub profile](https://github.com/quevexvv) · [Project data](src/content/projects.ts) · [MIT license](LICENSE)

![Vadim Voronin, software engineer, beside a layered V with Solid and Section controls](docs/preview-en.webp)

## Run locally

Use Node.js 22.13 or later and npm.

```sh
git clone https://github.com/quevexvv/quevexvv.github.io.git
cd quevexvv.github.io
npm ci
npm run typecheck
npm test
npm run build
npm run preview
```

Open the [English](http://localhost:4173/) or [Russian](http://localhost:4173/ru/) page. Rebuild after editing.

## Deployment

[GitHub Actions](https://github.com/quevexvv/quevexvv.github.io/actions/workflows/check.yml) checks types, runs tests and builds each pull request. Every push to `main` runs the same checks and publishes the contents of `dist/` to GitHub Pages if they pass. You can also run the workflow manually on `main` to republish the site. Generated files stay out of Git.

The old paths `/quevexvv-website/`, `/quevexvv-website/ru/` and `/quevexvv-website/ru.html` redirect to the corresponding language at the new address.

## Edit the site

| File | What to change |
| --- | --- |
| [profile.ts](src/content/profile.ts) | Name, introduction, engineering focus, contact and artwork |
| [projects.ts](src/content/projects.ts) | Case studies, repository links, examples and display order |
| [skills.ts](src/content/skills.ts) | Skill groups and their shared lists of tools |
| [ui.ts](src/content/ui.ts) | Navigation, controls and screen reader labels |
| [tokens.css](tokens.css) | Colors, fonts, spacing and layout limits |

Edit shared contacts and artwork in [profile.ts](src/content/profile.ts) and update the text in its `en` and `ru` blocks. TypeScript editors use [the content types](src/content/types.ts) to flag missing fields.

### Add a case study

Copy an object in [projects.ts](src/content/projects.ts), change `name` and fill in `en` and `ru`. Array order sets the display order. The first case opens by default.

- For screenshots, follow Clean Timetable. Set `kind: "screenshots"` in `proof`, add a bilingual `caption` and include at least one entry in `images`. Each needs a WebP filename from [the project assets](public/assets/projects), width, height and both translations of `alt`.
- For a walkthrough, follow VK Music Desktop. Set `kind: "code"` in `proof`, link `source` to a file at a specific commit and add a bilingual `caption`. Each step in `trace` needs a symbol and an explanation in both languages.
- Omit `proof` for a text-only case. For public code, supply `repository.url`, `repository.label.en` and `repository.label.ru`. Otherwise omit `repository`. Use `install` for a Firefox install link or `site` for a live project.
- An empty projects or skills array removes that section and its navigation link.

Run `npm run typecheck`, `npm test` and `npm run build` after edits. Check both languages.

## How it works

[build.mjs](build.mjs) uses Vite and Vue 3 to render [shared components](src/Page.vue) into static `index.html` and `ru/index.html`. The legacy `ru.html` path serves a copy of the Russian page. No Vue runtime ships to the browser. The language switch, case studies and monogram views work without JavaScript.

[Page.vue](src/Page.vue) composes the [header](src/SiteHeader.vue), [hero](src/Hero.vue), [case studies](src/ProjectCase.vue) and [contacts](src/Contacts.vue). The [browser entry](src/client/index.js) loads styles and scripts for the menu, old bookmarks, monogram and disclosures.

[engraving.js](src/client/engraving.js) draws the lines behind the monogram on a canvas. The metal V follows the mouse while the lines shift in the opposite direction. Drawing stops when the motion settles or the artwork leaves the viewport. Touch input and reduced motion disable parallax. [Monogram.vue](src/Monogram.vue) aligns the image and drawing in one coordinate system. [disclosures.js](src/client/disclosures.js) keeps the panel open until the collapse ends. With reduced motion or without Web Animations, native `<details>` handles toggling.

## Project screenshots

The [Clean Timetable illustration](https://github.com/quevexvv/clean-timetable/blob/b68289196d3eed541f7ab40daac5284748705de9/docs/assets/listing/github-social.png) comes from the extension README. The [PingWin screenshot](https://quevexvv.gitverse.site/pingwin-website/#skills) shows the shared technology list. The [Tail Thief menu](https://github.com/quevexvv/FunFlow-Game/blob/785de5c883e7aeecac5f349ea37a738df83e0c76/docs/screenshot.png) comes from the game documentation.

## Feedback and license

[Open an issue](https://github.com/quevexvv/quevexvv.github.io/issues) for a bug or translation correction. For layout problems, include the language, browser and viewport width.

Released under the [MIT License](LICENSE). The bundled Rubik font is distributed under the [SIL Open Font License 1.1](public/assets/Rubik-OFL.txt).
