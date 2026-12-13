<p align="right"><strong>EN</strong> / <a href="README.ru.md" lang="ru">RU</a></p>

# Vadim Voronin

My personal portfolio. I study in the TOP-IT program at Tomsk Polytechnic University and build developer tools and desktop apps. Each project starts with a question I had to answer, from how to skip one lecture to how to connect five people’s work in a Unity game.

**[Visit the portfolio](https://quevexvv.github.io/)** · [GitHub profile](https://github.com/quevexvv) · [Project data](data/projects.json) · [MIT license](LICENSE)

![Vadim Voronin, software engineer, beside a layered V with Solid and Section controls](docs/preview-en.webp)

## Run locally

Use Node.js 22.13 or later and npm.

```sh
git clone https://github.com/quevexvv/quevexvv.github.io.git
cd quevexvv.github.io
npm ci
npm test
npm run build
npm run preview
```

Open the [English](http://localhost:4173/) or [Russian](http://localhost:4173/ru/) page. Rebuild after editing.

## Deployment

[GitHub Actions](https://github.com/quevexvv/quevexvv.github.io/actions/workflows/check.yml) tests and builds each pull request. Every push to `main` runs the same checks and publishes the contents of `dist/` to GitHub Pages if they pass. You can also run the workflow manually on `main` to republish the site. Generated files stay out of Git.

The old paths `/quevexvv-website/`, `/quevexvv-website/ru/` and `/quevexvv-website/ru.html` redirect to the corresponding language at the new address.

## Edit the site

| File | What to change |
| --- | --- |
| [profile.json](data/profile.json) | Name, introduction, engineering focus, contact and artwork |
| [projects.json](data/projects.json) | Case studies, repository links, examples and display order |
| [skills.json](data/skills.json) | Skill groups and their shared lists of tools |
| [ui.json](data/ui.json) | Navigation, controls and screen reader labels |
| [tokens.css](tokens.css) | Colors, fonts, spacing and layout limits |

To add a project, copy an object in `projects.json` and update its shared `name` and `url`. Fill in both `en` and `ru`. The first project opens by default.

- For screenshots, add `images` with WebP filenames from [the project assets](public/assets/projects), dimensions and alt text in both languages. For code walkthroughs, add `trace` and a `source` link to the file at a specific commit. Include a localized `caption` in either case.
- Omit these fields for a text-only case. Add `install` for a Firefox install link or `site` for a live project link.
- For a project without a public link, omit `url` and both `link` labels.
- An empty projects or skills array removes that section and its navigation link.

Run `npm test` and `npm run build` after edits. Check both languages before opening a pull request.

## How it works

[build.mjs](build.mjs) uses Vite and Vue 3 to render [shared components](src/Page.vue) into static `index.html` and `ru/index.html`. The legacy `ru.html` path serves a copy of the Russian page. No Vue runtime ships to the browser. The language switch, case studies and monogram views work without JavaScript.

[engraving.js](src/engraving.js) draws the lines behind the monogram on a canvas. The metal V follows the mouse while the lines shift in the opposite direction. Drawing stops when the motion settles or the artwork leaves the viewport. Touch input and reduced motion disable parallax. [Monogram.vue](src/Monogram.vue) aligns the image and drawing in one coordinate system. [disclosures.js](src/disclosures.js) keeps the panel open until the collapse ends. With reduced motion or without Web Animations, native `<details>` handles toggling.

## Project screenshots

The [Clean Timetable illustration](https://github.com/quevexvv/clean-timetable/blob/b68289196d3eed541f7ab40daac5284748705de9/docs/assets/listing/github-social.png) comes from the extension README. The [PingWin screenshot](https://quevexvv.gitverse.site/pingwin-website/#skills) shows the shared technology list. The [Tail Thief menu](https://github.com/quevexvv/FunFlow-Game/blob/785de5c883e7aeecac5f349ea37a738df83e0c76/docs/screenshot.png) comes from the game documentation.

## Feedback and license

[Open an issue](https://github.com/quevexvv/quevexvv.github.io/issues) for a bug or translation correction. For layout problems, include the language, browser and viewport width.

Released under the [MIT License](LICENSE). The bundled Rubik font is distributed under the [SIL Open Font License 1.1](public/assets/Rubik-OFL.txt).
