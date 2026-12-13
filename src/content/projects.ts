import type { Project } from './types'

export const projects = [
  {
    name: "Clean Timetable",
    repository: {
      url: "https://github.com/quevexvv/clean-timetable",
      label: {
        en: "Extension source code",
        ru: "Код расширения"
      }
    },
    ru: {
      category: "Расширение браузера",
      question: "Как пропустить одну лекцию и сохранить расписание на следующую неделю?",
      role: "Разработал расширение для студентов ТПУ.",
      solution: "Для постоянного правила я сопоставляю группу, предмет, преподавателей и тип занятия. Для разового пропуска добавляю дату и время начала.",
      result: "Оба сайта расписания ТПУ используют один набор правил из браузера."
    },
    en: {
      category: "Browser extension",
      question: "How do I skip one lecture without changing next week’s timetable?",
      role: "I built a browser extension for TPU students.",
      solution: "A recurring rule matches the group, subject, instructors and class type. For a single skip I add the date and start time.",
      result: "Both TPU timetable sites use the same rules stored in the browser."
    },
    install: "https://addons.mozilla.org/en-US/firefox/addon/clean-timetable-for-tpu/",
    proof: {
      kind: "screenshots",
      caption: {
        en: "One rule hides two classes in this example from the extension’s documentation.",
        ru: "Одно правило скрывает две пары. Пример из документации расширения."
      },
      images: [
        {
          file: "clean-timetable.webp",
          width: 1280,
          height: 640,
          alt: {
            en: "The full TPU timetable and the filtered timetable after hiding two English classes.",
            ru: "Полное расписание ТПУ и расписание после фильтрации двух занятий по английскому языку."
          }
        }
      ]
    }
  },
  {
    name: "VK Music Desktop",
    repository: {
      url: "https://github.com/quevexvv/music-player",
      label: {
        en: "App source code",
        ru: "Код приложения"
      }
    },
    ru: {
      category: "Настольное приложение",
      question: "Как сохранить трек и не вмешаться в работу плеера?",
      role: "Сделал настольный клиент на Electron для VK Музыки.",
      solution: "Воспроизведение оставил веб-плееру. Адаптер определяет текущий трек и передаёт запрос на сохранение в Electron.",
      result: "Воспроизведение не зависит от кнопки скачивания. Поддерживаемые треки можно сохранить в выбранную папку."
    },
    en: {
      category: "Desktop app",
      question: "How can a desktop app save a track without taking over playback?",
      role: "I built the Electron client around VK’s web player.",
      solution: "The page plays music. An adapter identifies the current track and passes the save request to Electron.",
      result: "Playback stays independent of the download button. Supported tracks go to a folder you choose."
    },
    proof: {
      kind: "code",
      caption: {
        en: "How the app saves a track",
        ru: "Как приложение сохраняет трек"
      },
      source: "https://github.com/quevexvv/music-player/blob/12aff39073eec799baad9a65d9c562e1ee51d191/src/main/vk/save-track.ts",
      trace: [
        {
          symbol: "readSnapshot",
          en: "Validate the track data",
          ru: "Проверить данные трека"
        },
        {
          symbol: "resolveTrack",
          en: "Find the audio source",
          ru: "Найти источник аудио"
        },
        {
          symbol: "publishTrack",
          en: "Write a temporary file, then choose a free name",
          ru: "Записать временный файл и подобрать свободное имя"
        }
      ]
    }
  },
  {
    name: "Gemini CLI",
    repository: {
      url: "https://github.com/quevexvv/Gemini_CLI",
      label: {
        en: "Source code",
        ru: "Исходный код"
      }
    },
    en: {
      category: "Developer tool",
      question: "How do I review an AI edit before it touches my files?",
      role: "I built an independent terminal client for Gemini.",
      solution: "The client prepares the edits and shows a diff. It asks for approval before writing files or running a command.",
      result: "I can reject a change and keep working in the same conversation."
    },
    ru: {
      category: "Инструмент разработчика",
      question: "Как проверить правку ИИ до записи в файл?",
      role: "Разработал независимый терминальный клиент для Gemini.",
      solution: "Клиент готовит правки и показывает разницу между версиями. Перед записью или запуском команды он запрашивает подтверждение.",
      result: "Можно отклонить правку и продолжить работу в том же диалоге."
    },
    proof: {
      kind: "code",
      caption: {
        en: "What happens before a write",
        ru: "Что происходит перед записью"
      },
      source: "https://github.com/quevexvv/Gemini_CLI/blob/40ca9c20f0590a7c9c61accf199f03011f42e67c/gemini_cli/tools/local/write_set.py",
      trace: [
        {
          symbol: "changes.propose",
          en: "Prepare a change for each file",
          ru: "Подготовить правку для каждого файла"
        },
        {
          symbol: "approve",
          en: "Stop if the user declines",
          ru: "Остановиться при отказе пользователя"
        },
        {
          symbol: "changes.validate",
          en: "Check file versions again before writing",
          ru: "Повторно проверить версии файлов"
        }
      ]
    }
  },
  {
    name: "PingWin",
    repository: {
      url: "https://github.com/quevexvv/pingwin-website",
      label: {
        en: "Source code",
        ru: "Исходный код"
      }
    },
    en: {
      category: "Team website",
      question: "How do we keep team skills in sync with individual profiles?",
      role: "I built the frontend and deployed it with Docker for the Volga.TOP qualifier.",
      solution: "In Vue, I build the team list from member profiles. I trim spaces and ignore case when checking for duplicates, then group tools by category.",
      result: "Editing a profile updates the team overview in the same build."
    },
    ru: {
      category: "Командный сайт",
      question: "Как обновлять навыки команды вместе с профилями участников?",
      role: "Сделал фронтенд и развернул сайт через Docker для отбора на «Волга.ТОП».",
      solution: "На Vue собрал общий список из профилей. Для поиска повторов убрал лишние пробелы и привёл названия к нижнему регистру, затем сгруппировал технологии по категориям.",
      result: "Достаточно изменить профиль участника, чтобы при сборке обновился список команды."
    },
    site: "https://quevexvv.gitverse.site/pingwin-website/",
    proof: {
      kind: "screenshots",
      caption: {
        en: "Each tool appears once, even if several team members list it in their profiles.",
        ru: "Список технологий собирается из профилей команды. Каждая технология появляется один раз."
      },
      images: [
        {
          file: "pingwin-skills.webp",
          width: 1080,
          height: 559,
          alt: {
            en: "PingWin’s shared list of technologies with a category for each tool.",
            ru: "Раздел «Что мы используем» на сайте PingWin. У каждой технологии указана категория."
          }
        }
      ]
    }
  },
  {
    name: "System Monitor",
    repository: {
      url: "https://github.com/quevexvv/System-Monitor",
      label: {
        en: "Source code",
        ru: "Исходный код"
      }
    },
    en: {
      category: "Linux desktop app",
      question: "What should a monitor show when a sensor is missing?",
      role: "I built a Linux system monitor in Python and PySide6.",
      solution: "I separated data collection from the Qt interface. Each source sends a value, a timestamp and its own status.",
      result: "A missing fan sensor doesn’t hide the CPU, memory or disk readings."
    },
    ru: {
      category: "Приложение для Linux",
      question: "Что показать, если у компьютера нет датчика оборотов?",
      role: "Написал системный монитор для Linux на Python и PySide6.",
      solution: "Я отделил сбор данных от интерфейса Qt. Каждый источник передаёт значение, время измерения и собственный статус.",
      result: "Если датчик оборотов недоступен, показатели процессора, памяти и диска остаются на экране."
    },
    proof: {
      kind: "code",
      caption: {
        en: "Three states of a fan reading",
        ru: "Три состояния датчика вентилятора"
      },
      source: "https://github.com/quevexvv/System-Monitor/blob/d0bd93ca993b391b416fbb33187e9c134cfd21d0/infrastructure/sources/fan_source.py",
      trace: [
        {
          symbol: "OK",
          en: "The sensor returned an RPM value",
          ru: "Получено число оборотов в минуту"
        },
        {
          symbol: "UNAVAILABLE",
          en: "No fan data is available",
          ru: "Данные о вентиляторе недоступны"
        },
        {
          symbol: "ERROR",
          en: "An unexpected read error occurred",
          ru: "При чтении произошла ошибка"
        }
      ]
    }
  },
  {
    name: "Tail Thief",
    repository: {
      url: "https://github.com/quevexvv/FunFlow-Game",
      label: {
        en: "Source code",
        ru: "Исходный код"
      }
    },
    en: {
      category: "Unity game jam",
      question: "How can five people build one game in parallel?",
      role: "I built the core, integrated the scene and packaged the game for the FunFlow × TPU jam.",
      solution: "I defined interfaces for the run, inventory and player controls. The movement code reads the bag’s weight through the inventory interface.",
      result: "We shipped three museum levels. As the bag fills up, the player slides a shorter distance."
    },
    ru: {
      category: "Игра на Unity",
      question: "Как впятером работать над одной игрой параллельно?",
      role: "Отвечал за ядро, интеграцию сцены и сборку для геймджема FunFlow × ТПУ.",
      solution: "Я задал интерфейсы забега, инвентаря и управления. Например, код движения получает вес мешка через интерфейс инвентаря.",
      result: "Мы собрали игру из трёх уровней про ограбление музея. Чем тяжелее добыча, тем короче скольжение персонажа."
    },
    proof: {
      kind: "screenshots",
      caption: {
        en: "Main menu of the Unity build.",
        ru: "Главное меню игры на Unity."
      },
      images: [
        {
          file: "tail-thief.webp",
          width: 1214,
          height: 678,
          alt: {
            en: "Tail Thief main menu, showing the heist setting in a museum.",
            ru: "Главное меню Tail Thief на фоне музейного зала."
          }
        }
      ]
    }
  }
] satisfies Project[]
