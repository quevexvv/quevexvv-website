<p align="right"><a href="README.md" lang="en">EN</a> / <strong>RU</strong></p>

# Вадим Воронин

Мой сайт-визитка. Учусь на программе «ТОП-ИТ» Томского политеха, пишу инструменты для разработчиков и настольные приложения. Каждый проект начинается с вопроса, который мне пришлось решить. Как убрать из расписания одну лекцию? Как объединить работу пяти человек в одной игре на Unity?

**[Открыть сайт](https://quevexvv.github.io/ru/)** · [Профиль на GitHub](https://github.com/quevexvv) · [Данные проектов](src/content/projects.ts) · [Лицензия MIT](LICENSE)

![Вадим Воронин, инженер-программист. Рядом металлическая V с переключателем «Объём» и «Сечение»](docs/preview-ru.webp)

## Локальный запуск

Нужен Node.js 22.13 или новее и npm.

```sh
git clone https://github.com/quevexvv/quevexvv.github.io.git
cd quevexvv.github.io
npm ci
npm run typecheck
npm test
npm run build
npm run preview
```

Откройте [английскую](http://localhost:4173/) или [русскую](http://localhost:4173/ru/) страницу. После правок повторите сборку.

## Публикация

[GitHub Actions](https://github.com/quevexvv/quevexvv.github.io/actions/workflows/check.yml) проверяет типы, запускает тесты и сборку для каждого PR. При каждом пуше в `main` после успешных проверок GitHub Actions публикует содержимое `dist/` на GitHub Pages. Для повторной публикации можно запустить тот же процесс вручную из ветки `main`. Git игнорирует папку `dist/`.

Старые ссылки `/quevexvv-website/`, `/quevexvv-website/ru/` и `/quevexvv-website/ru.html` перенаправляют на соответствующую языковую версию по новому адресу.

## Редактирование

| Файл | Что можно изменить |
| --- | --- |
| [profile.ts](src/content/profile.ts) | Имя, описание, инженерный фокус, контакт и изображение |
| [projects.ts](src/content/projects.ts) | Кейсы, ссылки, примеры и порядок проектов |
| [skills.ts](src/content/skills.ts) | Категории навыков и общие для двух языков списки технологий |
| [ui.ts](src/content/ui.ts) | Навигация, элементы управления и подписи для экранных дикторов |
| [tokens.css](tokens.css) | Цвета, шрифты, отступы и размеры сетки |

В [profile.ts](src/content/profile.ts) измените общие контакты и изображение, а тексты отредактируйте в блоках `en` и `ru`. Редактор с поддержкой TypeScript подскажет обязательные поля по [описанию типов](src/content/types.ts).

### Как добавить кейс

Скопируйте объект в [projects.ts](src/content/projects.ts), замените `name` и заполните `en` и `ru`. Порядок в массиве задаёт порядок на странице. Первый кейс открыт по умолчанию.

- Для скриншотов возьмите за образец Clean Timetable. В `proof` с `kind: "screenshots"` укажите `caption` на двух языках и хотя бы один элемент `images`. Для каждой картинки нужны имя WebP из [папки проектов](public/assets/projects), ширина, высота и оба перевода `alt`.
- Для разбора кода возьмите за образец VK Music Desktop. В `proof` с `kind: "code"` укажите ссылку `source` на файл в конкретном коммите, подписи `caption` и шаги `trace` с именем символа и пояснениями на обоих языках.
- Для текстового кейса опустите `proof`. Если исходники закрыты, опустите `repository` целиком. Иначе укажите `repository.url` и подписи `repository.label.en` и `repository.label.ru`. Поля `install` и `site` добавляют ссылки на установку расширения и сайт проекта.
- Пустой массив `[]` в файле проектов или навыков скрывает раздел и ссылку на него в меню.

После правок запустите `npm run typecheck`, `npm test` и `npm run build`. Проверьте обе языковые версии.

## Как устроен сайт

[Сборщик](build.mjs) использует Vite и Vue 3. При сборке Vue превращает [общие компоненты](src/Page.vue) в готовые `index.html` и `ru/index.html`. Для старых ссылок сборщик сохраняет копию русской страницы в `ru.html`. В браузере Vue не нужен. Переключение языка, раскрытие кейсов и смена вида монограммы работают без JavaScript.

[Page.vue](src/Page.vue) собирает [шапку](src/SiteHeader.vue), [первый экран](src/Hero.vue), [кейсы](src/ProjectCase.vue) и [контакты](src/Contacts.vue). [Клиентская сборка](src/client/index.js) подключает стили и скрипты для меню, старых ссылок, монограммы и кейсов.

[engraving.js](src/client/engraving.js) рисует линии за монограммой на Canvas. Металлическая V следует за курсором мыши, а линии смещаются в обратную сторону. Когда движение затихает или монограмма уходит за пределы экрана, отрисовка останавливается. При касаниях и в режиме сокращённого движения параллакс отключён. [Monogram.vue](src/Monogram.vue) совмещает снимок и чертёж в одной системе координат. В [disclosures.js](src/client/disclosures.js) панель остаётся открытой до конца анимации. При сокращённом движении и без Web Animations работает обычный `<details>`.

## Скриншоты проектов

Иллюстрация [Clean Timetable](https://github.com/quevexvv/clean-timetable/blob/b68289196d3eed541f7ab40daac5284748705de9/docs/assets/listing/github-social.png) взята из README расширения. Снимок [PingWin](https://quevexvv.gitverse.site/pingwin-website/#skills) показывает раздел «Что мы используем». Снимок [меню Tail Thief](https://github.com/quevexvv/FunFlow-Game/blob/785de5c883e7aeecac5f349ea37a738df83e0c76/docs/screenshot.png) взят из документации игры.

## Обратная связь и лицензия

Об ошибке или неточности перевода можно [сообщить в Issues](https://github.com/quevexvv/quevexvv.github.io/issues). Если проблема в вёрстке, укажите язык, браузер и ширину окна.

Проект распространяется по [лицензии MIT](LICENSE). Для шрифта Rubik действует [SIL Open Font License 1.1](public/assets/Rubik-OFL.txt).
