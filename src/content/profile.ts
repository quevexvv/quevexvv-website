import type { Profile } from './types'

export const profile = {
  handle: "quevexvv",
  contact: {
    label: "GitHub",
    url: "https://github.com/quevexvv",
    email: "voronin.vv.08@gmail.com",
    telegram: "quevexvv"
  },
  image: "profile-v.webp",
  imageOutline: "M10 38 L18 22 L90 18 L285 108 L304 167 L342 86 L421 80 L492 111 L341 475 L282 482 L68 194 Z",
  ru: {
    firstName: "Вадим",
    lastName: "Воронин",
    role: "Инженер-программист",
    description: "Вадим Воронин, инженер-программист и студент программы «ТОП-ИТ» Томского политеха. Инструменты для разработчиков, настольные приложения и командные проекты.",
    intro: "Пишу настольные приложения и инструменты для разработчиков.",
    thesis: "Сначала разбираюсь, что должно измениться после клика.",
    bio: "Учусь на программе «ТОП-ИТ» в Томском политехе. В расписании ТПУ один клик может убрать пару на сегодня или на весь семестр. С таких различий я начинаю проектировать интерфейс и решать, какие данные хранить.",
    focus: [
      {
        title: "Состояние",
        text: "Что сохранится после перезагрузки? Что действует только сегодня?"
      },
      {
        title: "Границы системы",
        text: "Где заканчивается ответственность страницы и начинается ответственность приложения?"
      },
      {
        title: "Отказоустойчивость",
        text: "Если кнопка скачивания исчезнет, музыка должна продолжать играть."
      }
    ],
    contactText: "Открыт к стажировкам, командной работе и новым проектам.",
    imageAlt: "Буква V, собранная из серебристых пластин с одним медным слоем",
    drawingAlt: "Чертёж пластин монограммы V с выделенным медным слоем."
  },
  en: {
    firstName: "Vadim",
    lastName: "Voronin",
    role: "Software engineer",
    description: "Vadim Voronin, software engineer and TOP-IT student at Tomsk Polytechnic University. Explore my work on developer tools, desktop apps and team projects.",
    intro: "I build desktop apps and tools for developers.",
    thesis: "I start by asking what one click should change.",
    bio: "I study in the TOP-IT program at Tomsk Polytechnic University. In a timetable, one click can hide a class for a day or for a whole semester. That distinction shapes both the controls I build and the data I store.",
    focus: [
      {
        title: "State",
        text: "What persists after a reload? What applies only today?"
      },
      {
        title: "System boundaries",
        text: "Where does the web page’s job end and the desktop app’s begin?"
      },
      {
        title: "Resilience",
        text: "If the download button disappears, the music should keep playing."
      }
    ],
    contactText: "I’m open to internships, collaborations and new projects.",
    imageAlt: "A letter V made of silver plates with a single copper layer",
    drawingAlt: "Technical drawing of the stacked V with the copper plate highlighted."
  }
} satisfies Profile
