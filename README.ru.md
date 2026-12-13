<p align="right"><a href="README.md" lang="en">EN</a> / <strong>RU</strong></p>

# Вадим Воронин

Мой сайт-визитка. Учусь на программе «ТОП-ИТ» Томского политеха, пишу инструменты для разработчиков и настольные приложения. Каждый проект начинается с вопроса, который мне пришлось решить. Как убрать из расписания одну лекцию? Как объединить работу пяти человек в одной игре на Unity?

**[Открыть сайт](https://quevexvv.github.io/quevexvv-website/ru/)** · [Профиль на GitHub](https://github.com/quevexvv) · [Данные проектов](data/projects.json) · [Лицензия MIT](LICENSE)

![Вадим Воронин, инженер-программист. Рядом металлическая V с переключателем «Объём» и «Сечение»](docs/preview-ru.webp)

## Локальный запуск

Нужен Node.js 22.13 или новее и npm.

```sh
git clone https://github.com/quevexvv/quevexvv-website.git
cd quevexvv-website
npm ci
npm test
npm run build
npm run preview
```

Откройте [английскую](http://localhost:4173/quevexvv-website/) или [русскую](http://localhost:4173/quevexvv-website/ru/) страницу. После правок повторите сборку.

## Публикация

[GitHub Actions](https://github.com/quevexvv/quevexvv-website/actions/workflows/check.yml) запускает тесты и сборку для каждого PR. При каждом пуше в `main` после успешных проверок GitHub Actions публикует содержимое `dist/` на GitHub Pages. Git игнорирует эту папку.

## Редактирование

| Файл | Что можно изменить |
| --- | --- |
| [profile.json](data/profile.json) | Имя, описание, инженерный фокус, контакт и изображение |
| [projects.json](data/projects.json) | Кейсы, ссылки, примеры и порядок проектов |
| [skills.json](data/skills.json) | Категории навыков и общие для двух языков списки технологий |
| [ui.json](data/ui.json) | Навигация, элементы управления и подписи для экранных дикторов |
| [tokens.css](tokens.css) | Цвета, шрифты, отступы и размеры сетки |

Чтобы добавить проект, скопируйте объект в `projects.json`, замените общие поля `name` и `url` и заполните обе версии текста, `en` и `ru`. Первый проект открыт по умолчанию.

- Для скриншотов укажите `images` с именем WebP из [папки проектов](public/assets/projects), размерами и описаниями на двух языках. Для разбора кода используйте `trace` и ссылку `source` на файл в конкретном коммите. Добавьте `caption` в оба перевода.
- Для текстового кейса опустите эти поля. Необязательное поле `install` добавляет ссылку на установку расширения в Firefox, а `site` — на сайт проекта.
- Если публичной ссылки нет, уберите `url` и подписи `link` в обеих версиях.
- Чтобы скрыть раздел проектов или навыков вместе со ссылкой в меню, оставьте в его файле пустой массив `[]`.

После правок запустите `npm test` и `npm run build`. Перед открытием PR проверьте обе языковые версии.

## Как устроен сайт

[Сборщик](build.mjs) использует Vite и Vue 3. При сборке Vue превращает [общие компоненты](src/Page.vue) в готовые `index.html` и `ru/index.html`. Для старых ссылок сборщик сохраняет копию русской страницы в `ru.html`. В браузере Vue не нужен. Переключение языка, раскрытие кейсов и смена вида монограммы работают без JavaScript.

[engraving.js](src/engraving.js) рисует линии за монограммой на Canvas. Металлическая V следует за курсором мыши, а линии смещаются в обратную сторону. Когда движение затихает или монограмма уходит за пределы экрана, отрисовка останавливается. При касаниях и в режиме сокращённого движения параллакс отключён. [Monogram.vue](src/Monogram.vue) совмещает снимок и чертёж в одной системе координат. В [disclosures.js](src/disclosures.js) панель остаётся открытой до конца анимации. При сокращённом движении и без Web Animations работает обычный `<details>`.

## Скриншоты проектов

Иллюстрация [Clean Timetable](https://github.com/quevexvv/clean-timetable/blob/b68289196d3eed541f7ab40daac5284748705de9/docs/assets/listing/github-social.png) взята из README расширения. Снимок [PingWin](https://quevexvv.gitverse.site/pingwin-website/#skills) показывает раздел «Что мы используем». Снимок [меню Tail Thief](https://github.com/quevexvv/FunFlow-Game/blob/785de5c883e7aeecac5f349ea37a738df83e0c76/docs/screenshot.png) взят из документации игры.

## Обратная связь и лицензия

Об ошибке или неточности перевода можно [сообщить в Issues](https://github.com/quevexvv/quevexvv-website/issues). Если проблема в вёрстке, укажите язык, браузер и ширину окна.

Проект распространяется по [лицензии MIT](LICENSE). Для шрифта Rubik действует [SIL Open Font License 1.1](public/assets/Rubik-OFL.txt).
