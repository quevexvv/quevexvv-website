<p align="right"><strong>EN</strong> / <a href="README.ru.md" lang="ru">RU</a></p>

# Vadim Voronin

My personal portfolio. I study in the TOP-IT program at Tomsk Polytechnic University and build developer tools and desktop apps. Each project starts with a question I had to answer, from how to skip one lecture to how to connect five people’s work in a Unity game.

**[Visit the portfolio](https://quevexvv.github.io/quevexvv-website/)** · [GitHub profile](https://github.com/quevexvv) · [Project data](data/projects.json) · [MIT license](LICENSE)

![Portfolio home page with a layered metal V and an English and Russian language switch](docs/preview.png)

## Run locally

Use Node.js 22.13 or later and npm.

```sh
git clone https://github.com/quevexvv/quevexvv-website.git
cd quevexvv-website
npm ci
npm test
npm run build
npm run preview
```

Open the [English](http://localhost:4173/quevexvv-website/) or [Russian](http://localhost:4173/quevexvv-website/ru.html) page. Rebuild after editing.

## Deployment

[GitHub Actions](https://github.com/quevexvv/quevexvv-website/actions/workflows/check.yml) tests and builds each pull request. Every push to `main` runs the same checks and publishes the contents of `dist/` to GitHub Pages if they pass. Generated files stay out of Git.

## Edit the site

| File | What to change |
| --- | --- |
| [profile.json](data/profile.json) | Name, introduction, engineering focus, contact and artwork |
| [projects.json](data/projects.json) | Case studies, repository links, examples and display order |
| [skills.json](data/skills.json) | Skill groups and their shared lists of tools |
| [ui.json](data/ui.json) | Navigation, controls and screen reader labels |
| [tokens.css](tokens.css) | Colors, fonts, spacing and layout limits |

To add a project, copy an object in `projects.json` and update its shared `name` and `url`. Fill in both `en` and `ru`. The first project opens by default.

- Omit `demo` for a text-only case. The existing demos show how to render a sequence of steps or an interactive timetable.
- For a project without a public link, omit `url` and both `link` labels.
- An empty projects or skills array removes that section and its navigation link.

Run `npm test` and `npm run build` after edits. Check both languages before opening a pull request.

## How it works

[build.mjs](build.mjs) uses Vite and Vue 3 to render [shared components](src/Page.vue) into static `index.html` and `ru.html`. No Vue runtime ships to the browser. The language switch, case studies, timetable filter and monogram views work without JavaScript.

[engraving.js](src/engraving.js) draws the lines behind the monogram on a canvas. The metal V follows the mouse while the lines shift in the opposite direction. Drawing stops when the motion settles or the artwork leaves the viewport. Touch input and reduced motion disable parallax. The optional `imageOutline` is an SVG path on a 500 × 500 grid that moves with the V to hide the lines between its plates.

## Feedback and license

[Open an issue](https://github.com/quevexvv/quevexvv-website/issues) for a bug or translation correction. For layout problems, include the language, browser and viewport width.

Released under the [MIT License](LICENSE). The bundled Rubik font is distributed under the [SIL Open Font License 1.1](public/assets/Rubik-OFL.txt).
