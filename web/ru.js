courses.ru = {
  "keydesc": {
    "copy": "Копировать",
    "paste": "Вставить",
    "undo": "Отменить",
    "save": "Сохранить",
    "termCopy": "Копировать в терминале",
    "termPaste": "Вставить в терминале",
    "complete": "Дописать команду или путь (в терминале)",
    "tty": "Аварийная текстовая консоль (вернуться: Ctrl+Alt+F1 или F2)",
    "layout": "Сменить раскладку (по умолчанию)",
    "menu": "Меню приложений",
    "krunner": "KRunner: поиск и запуск всего",
    "term": "Терминал",
    "files": "Файловый менеджер",
    "close": "Закрыть окно",
    "switch": "Переключить окно",
    "overview": "Обзор окон и рабочих столов",
    "desktop": "Показать рабочий стол",
    "tile": "Прилепить окно к половине экрана",
    "maximize": "Развернуть окно",
    "ws": "Переключить рабочий стол",
    "lock": "Заблокировать экран",
    "screenshot": "Скриншот",
    "taskmgr": "Системный монитор (диспетчер задач)",
    "apps": "Все приложения",
    "hide": "Свернуть окно",
    "notifications": "Уведомления и календарь",
    "logout": "Выход / выключение",
    "tilingToggle": "Включить/выключить автоплитку",
    "focus": "Перейти к соседнему окну",
    "move": "Переместить окно",
    "launcher": "Запуск приложений",
    "deskMenu": "Клик по рабочему столу: главное меню",
    "fullscreen": "Во весь экран",
    "float": "Сделать окно плавающим",
    "moveWs": "Отправить окно на рабочий стол N",
    "dragWin": "Перетащить окно",
    "resize": "Изменить размер окна",
    "help": "Эта шпаргалка",
    "exit": "Выйти из сеанса",
    "scroll": "Листать ленту окон",
    "colWidth": "Сменить ширину колонки",
    "tabbed": "Окна вкладками",
    "reload": "Перечитать конфиг",
    "nextLayout": "Следующая раскладка окон"
  },
  "term": {
    "title": "Учебный терминал",
    "inputLabel": "Команда",
    "missionsTitle": "Задания",
    "reset": "Начать заново",
    "welcome": "Введи help для списка команд. После sudo вводи только demo.",
    "help": "Доступно: ls, cd, pwd, mkdir, touch, cat, echo, cp, mv, rm, clear, history, whoami, date, uname, fastfetch, sudo, pacman, cowsay, sl, man\nПодсказки: Tab дописывает, ↑/↓ листают историю, Ctrl+C отменяет, Ctrl+L очищает.",
    "notFound": "bash: {0}: команда не найдена",
    "noSuch": "{0}: нет такого файла или каталога",
    "notDir": "{0}: это не каталог",
    "isDir": "{0}: это каталог",
    "exists": "{0}: уже существует",
    "missing": "{0}: не хватает аргументов",
    "rmNo": "rm: Operation not permitted",
    "rmHint": "(для каталогов нужен rm -r)",
    "noNano": "nano / vim: недоступно в тренажёре",
    "man": "man {0}: в настоящей системе тут была бы инструкция. Выход из man: клавиша q.",
    "needRoot": "error: you cannot perform this operation unless you are root. (Нужно sudo!)",
    "upgraded": "Система обновлена! Все пакеты свежие ✨",
    "installed": "Готово! {0} установлен. Попробуй его запустить.",
    "ynHint": "[Y/n] → Enter = yes",
    "pacmanHelp": "Используй: pacman -Ss (поиск), sudo pacman -S (установка), sudo pacman -R (удаление), sudo pacman -Syu (обновление)",
    "yaySandbox": "yay работает так же, как pacman, только с пакетами из AUR. В песочнице AUR нет.",
    "sudoPrompt": "[sudo] demo:",
    "sudoEmpty": "sudo: введи demo",
    "noExit": "exit: Учебный терминал",
    "allDone": "Все задания выполнены",
    "pkgDesc": {
      "cowsay": "Говорящая корова в терминале",
      "sl": "Паровоз для тех, кто опечатался в ls",
      "cmatrix": "Матрица в терминале",
      "gimp": "Графический редактор",
      "steam": "Игровой магазин Valve",
      "firefox": "Браузер",
      "lolcat": "Радужный текст",
      "htop": "Диспетчер процессов",
      "neofetch": "Старый брат fastfetch",
      "telegram": "Мессенджер"
    },
    "files": {
      "todo": "1. pwd\n2. ls -la\n3. cd Documents\n"
    }
  },
  "missions": {
    "basics": [
      "Узнай, где ты сейчас: <code>pwd</code>",
      "Посмотри, что в папке: <code>ls</code>",
      "Зайди в Documents: <code>cd Documents</code>",
      "Вернись на уровень выше: <code>cd ..</code>",
      "Создай папку notes: <code>mkdir notes</code>",
      "Создай в ней пустой файл: <code>touch notes/plan.txt</code>",
      "Запиши в файл текст: <code>echo \"Linux\" > notes/plan.txt</code>",
      "Прочитай файл: <code>cat notes/plan.txt</code>",
      "Сделай копию: <code>cp notes/plan.txt notes/copy.txt</code>",
      "Удали копию: <code>rm notes/copy.txt</code>"
    ],
    "packages": [
      "Найди пакет: <code>pacman -Ss cowsay</code>",
      "Установи его (не забудь sudo!): <code>sudo pacman -S cowsay</code>",
      "Запусти: <code>cowsay Linux</code>",
      "Обнови всю систему: <code>sudo pacman -Syu</code>",
      "Удали cowsay: <code>sudo pacman -R cowsay</code>"
    ]
  },
  "chapters": [
    {
      "id": "hello",
      "title": "С чего начать в Linux",
      "lessons": [
        {
          "title": "Какая у меня система?",
          "blocks": [
            {
              "p": "Linux — ядро системы. Дистрибутив объединяет ядро, программы и инструменты для их установки. Например, Ubuntu и Debian используют APT, Fedora — DNF, Arch Linux — pacman."
            },
            {
              "cmd": "cat /etc/os-release"
            },
            {
              "p": "В терминале Linux найди строку PRETTY_NAME или NAME. В Windows можно пройти весь курс в тренажёре. Для работы с настоящими командами Linux открой WSL, если он установлен."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какой менеджер пакетов использует Ubuntu?",
          "a": [
            "APT",
            "DNF",
            "pacman"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "desktop",
      "title": "Рабочий стол",
      "lessons": [
        {
          "title": "Что такое оболочка",
          "blocks": [
            {
              "p": "Рабочий стол — это окна, меню и панели. Их вид и поведение зависят от выбранного окружения."
            },
            {
              "ul": [
                "<b>Классические рабочие столы</b> (KDE Plasma, GNOME, Cinnamon, Xfce…): окна перетаскиваются мышкой, есть панель задач и меню.",
                "<b>Плиточные менеджеры окон</b> (Hyprland, Sway, i3, Niri…): окна сами раскладываются плитками, управление в основном с клавиатуры. Им посвящена отдельная глава."
              ]
            }
          ]
        },
        {
          "title": "Горячие клавиши твоего стола",
          "blocks": [
            {
              "p": "Вот самые полезные сочетания именно для твоей оболочки. Клавиша <kbd>Super</kbd> — это кнопка с логотипом Windows."
            },
            {
              "keys": true
            },
            {
              "tip": "Полная шпаргалка по всем оболочкам есть в разделе «Горячие клавиши» в самом низу списка глав."
            }
          ]
        },
        {
          "title": "Окна и рабочие столы",
          "blocks": [
            {
              "p": "<b>Виртуальные рабочие столы</b> — это несколько «экранов», между которыми можно переключаться. Например, на первом браузер, на втором музыка и чаты, на третьем игра. Так меньше беспорядка."
            },
            {
              "ul": [
                "Перетащи окно к краю экрана, и оно займёт половину (почти во всех оболочках).",
                "Двойной клик по заголовку окна разворачивает его.",
                "Колёсико мыши над панелью задач или рабочими столами часто их переключает."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какая клавиша называется Super?",
          "a": [
            "Shift",
            "Клавиша с логотипом Windows",
            "Пробел"
          ],
          "ok": 1
        },
        {
          "q": "Можно ли сменить оболочку без переустановки?",
          "a": [
            "Нет, только переустановка",
            "Да, поставить другую и выбрать её на экране входа",
            "Только через BIOS"
          ],
          "ok": 1
        },
        {
          "q": "Для чего нужны виртуальные рабочие столы?",
          "a": [
            "Чтобы разложить окна по разным «экранам»",
            "Чтобы запускать Windows",
            "Для резервного копирования"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "files",
      "title": "Файлы и папки",
      "lessons": [
        {
          "title": "Твой дом: /home/имя",
          "blocks": [
            {
              "p": "Все твои файлы живут в <b>домашней папке</b>: <code>/home/твоё_имя</code>. Коротко её пишут как <code>~</code> (тильда). Внутри стандартные папки: Документы, Загрузки, Изображения, Музыка, Видео, Рабочий стол."
            },
            {
              "p": "В Linux нет букв дисков. Вся система — одно большое дерево, которое начинается с корня <code>/</code>:"
            },
            {
              "table": {
                "head": [
                  "Папка",
                  "Что там"
                ],
                "rows": [
                  [
                    "<code>/home</code>",
                    "Домашние папки пользователей. Тут твои файлы"
                  ],
                  [
                    "<code>/etc</code>",
                    "Настройки всей системы (текстовые файлы)"
                  ],
                  [
                    "<code>/usr</code>",
                    "Установленные программы и их данные"
                  ],
                  [
                    "<code>/boot</code>",
                    "Ядро и загрузчик. Лучше не трогать"
                  ],
                  [
                    "<code>/tmp</code>",
                    "Временные файлы, очищаются при перезагрузке"
                  ],
                  [
                    "<code>/run/media/имя</code>",
                    "Сюда подключаются флешки и внешние диски"
                  ],
                  [
                    "<code>/mnt</code>",
                    "Место для ручного подключения дисков"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Скрытые файлы и регистр букв",
          "blocks": [
            {
              "p": "Файлы и папки, имя которых начинается с точки (например <code>.config</code>), считаются <b>скрытыми</b>. В них программы хранят настройки. Показать их в файловом менеджере: <kbd>Ctrl</kbd> + <kbd>H</kbd>."
            },
            {
              "p": "Linux различает большие и маленькие буквы: <code>Plan.txt</code> и <code>plan.txt</code> — два разных файла!"
            },
            {
              "tip": "Почти все настройки твоих программ лежат в <code>~/.config</code>. Если программа «сошла с ума», часто помогает переименовать её папку там, и программа создаст настройки заново."
            }
          ]
        },
        {
          "title": "Флешки и диски",
          "blocks": [
            {
              "p": "Вставь флешку, и она появится в боковой панели файлового менеджера. Нажми на неё, чтобы открыть. Прежде чем вытаскивать, нажми значок «⏏ извлечь», иначе файлы могут не успеть записаться."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что означает ~ в пути?",
          "a": [
            "Корень системы",
            "Твою домашнюю папку",
            "Корзину"
          ],
          "ok": 1
        },
        {
          "q": "Как в Linux называется самая верхняя папка?",
          "a": [
            "C:",
            "/ (корень)",
            "home"
          ],
          "ok": 1
        },
        {
          "q": "Какие файлы скрытые?",
          "a": [
            "Те, что начинаются с точки",
            "Те, что больше 1 ГБ",
            "Только системные"
          ],
          "ok": 0
        },
        {
          "q": "plan.txt и Plan.txt — это…",
          "a": [
            "Один файл",
            "Два разных файла"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "terminal",
      "title": "Терминал без страха",
      "lessons": [
        {
          "title": "Зачем нужен терминал",
          "blocks": [
            {
              "p": "Терминал — это окно, где ты пишешь команды текстом. Звучит страшно, но на деле это очень удобно: одна строчка заменяет десяток кликов, а инструкции в интернете почти всегда даны в виде команд."
            },
            {
              "table": {
                "head": [
                  "Команда",
                  "Что делает",
                  "Пример"
                ],
                "rows": [
                  [
                    "<code>pwd</code>",
                    "Показать, где я",
                    "<code>pwd</code>"
                  ],
                  [
                    "<code>ls</code>",
                    "Показать файлы в папке",
                    "<code>ls -la</code> (со скрытыми)"
                  ],
                  [
                    "<code>cd</code>",
                    "Перейти в папку",
                    "<code>cd Documents</code>, <code>cd ..</code>, <code>cd ~</code>"
                  ],
                  [
                    "<code>mkdir</code>",
                    "Создать папку",
                    "<code>mkdir notes</code>"
                  ],
                  [
                    "<code>touch</code>",
                    "Создать пустой файл",
                    "<code>touch note.txt</code>"
                  ],
                  [
                    "<code>cat</code>",
                    "Показать содержимое файла",
                    "<code>cat note.txt</code>"
                  ],
                  [
                    "<code>cp</code>",
                    "Копировать",
                    "<code>cp a.txt b.txt</code>"
                  ],
                  [
                    "<code>mv</code>",
                    "Переместить или переименовать",
                    "<code>mv a.txt new.txt</code>"
                  ],
                  [
                    "<code>rm</code>",
                    "Удалить (без корзины!)",
                    "<code>rm a.txt</code>, <code>rm -r папка</code>"
                  ],
                  [
                    "<code>nano</code>",
                    "Простой текстовый редактор",
                    "<code>nano note.txt</code>"
                  ]
                ]
              }
            },
            {
              "warn": "<code>rm</code> удаляет сразу и навсегда, мимо корзины. Перед Enter перечитай команду!"
            }
          ]
        },
        {
          "title": "Тренировка в песочнице",
          "blocks": [
            {
              "terminal": "basics"
            }
          ]
        },
        {
          "title": "Лайфхаки",
          "blocks": [
            {
              "ul": [
                "<kbd>Tab</kbd> дописывает имя команды или файла. Нажми дважды, чтобы увидеть варианты.",
                "<kbd>↑</kbd> и <kbd>↓</kbd> листают историю команд.",
                "<kbd>Ctrl</kbd>+<kbd>C</kbd> в терминале <b>прерывает</b> команду, а не копирует! Копирование тут: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>, вставка: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>.",
                "<code>man команда</code> покажет инструкцию (выход: <kbd>q</kbd>). Короче: <code>команда --help</code>.",
                "<code>clear</code> или <kbd>Ctrl</kbd>+<kbd>L</kbd> очищают экран."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какая команда показывает файлы в папке?",
          "a": [
            "cd",
            "ls",
            "rm"
          ],
          "ok": 1
        },
        {
          "q": "Как подняться на уровень выше?",
          "a": [
            "cd ..",
            "cd /",
            "up"
          ],
          "ok": 0
        },
        {
          "q": "Что делает Ctrl+C в терминале?",
          "a": [
            "Копирует текст",
            "Прерывает текущую команду",
            "Закрывает окно"
          ],
          "ok": 1,
          "why": "Копировать в терминале: Ctrl+Shift+C."
        },
        {
          "q": "Куда попадают файлы, удалённые через rm?",
          "a": [
            "В корзину",
            "Удаляются насовсем",
            "В папку /tmp"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "sudo",
      "title": "Права и sudo",
      "lessons": [
        {
          "title": "root и sudo",
          "blocks": [
            {
              "p": "В Linux есть суперпользователь <b>root</b>: ему можно всё, в том числе сломать систему. Поэтому обычно ты работаешь под своим пользователем, а когда нужно что-то важное (установить программу, поменять системную настройку), пишешь перед командой <code>sudo</code>."
            },
            {
              "cmd": "sudo pacman -Syu",
              "note": "sudo = «выполни это от имени администратора». Попросит твой пароль."
            },
            {
              "warn": "Никогда не запускай через sudo команды, которые нашёл в интернете и не понимаешь. Особенно если там есть <code>rm -rf</code>, <code>dd</code>, <code>mkfs</code> или <code>curl … | sudo sh</code>. "
            }
          ]
        },
        {
          "title": "Права на файлы",
          "blocks": [
            {
              "p": "У каждого файла есть владелец и три вида прав: <b>r</b> (читать), <b>w</b> (писать), <b>x</b> (выполнять). Посмотреть их можно командой <code>ls -l</code>:"
            },
            {
              "cmd": "ls -l ~"
            },
            {
              "p": "Строка вроде <code>-rwxr-xr--</code> читается тройками: владелец (<code>rwx</code>), группа (<code>r-x</code>), все остальные (<code>r--</code>)."
            },
            {
              "h": "Самое частое: сделать скрипт запускаемым"
            },
            {
              "cmd": "chmod +x script.sh",
              "note": "После этого его можно запустить: ./script.sh"
            },
            {
              "tip": "Если программа пишет «Permission denied» (доступ запрещён), значит не хватает прав. Для системных файлов используй sudo, а для своих проверь владельца: <code>ls -l</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что делает sudo?",
          "a": [
            "Удаляет файл",
            "Выполняет команду с правами администратора",
            "Обновляет sudo"
          ],
          "ok": 1
        },
        {
          "q": "Почему не видно пароль при вводе?",
          "a": [
            "Клавиатура сломалась",
            "Так задумано для безопасности, просто печатай",
            "Нужно переключить раскладку"
          ],
          "ok": 1
        },
        {
          "q": "Что значит буква x в правах файла?",
          "a": [
            "Файл можно выполнять",
            "Файл удалён",
            "Файл скрытый"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "packages",
      "title": "Установка программ",
      "lessons": [
        {
          "title": "pacman: менеджер пакетов",
          "blocks": [
            {
              "table": {
                "head": [
                  "Linux",
                  "Firefox"
                ],
                "rows": [
                  [
                    "Debian / Ubuntu",
                    "sudo apt install firefox-esr (Debian) / sudo apt install firefox (Ubuntu)"
                  ],
                  [
                    "Fedora",
                    "sudo dnf install firefox"
                  ],
                  [
                    "Arch",
                    "sudo pacman -S firefox"
                  ],
                  [
                    "openSUSE",
                    "sudo zypper install MozillaFirefox"
                  ]
                ]
              }
            },
            {
              "p": "Далее примеры для Arch Linux."
            },
            {
              "table": {
                "head": [
                  "Задача",
                  "Команда"
                ],
                "rows": [
                  [
                    "Найти программу",
                    "<code>pacman -Ss слово</code>"
                  ],
                  [
                    "Установить",
                    "<code>sudo pacman -S имя</code>"
                  ],
                  [
                    "Удалить вместе с ненужными зависимостями",
                    "<code>sudo pacman -Rns имя</code>"
                  ],
                  [
                    "Список установленного",
                    "<code>pacman -Q</code>"
                  ],
                  [
                    "Информация о пакете",
                    "<code>pacman -Si имя</code>"
                  ],
                  [
                    "Какой пакет владеет файлом",
                    "<code>pacman -Qo /путь/к/файлу</code>"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo pacman -S gimp",
              "note": "Пример: установить графический редактор GIMP."
            }
          ]
        },
        {
          "title": "Тренировка",
          "blocks": [
            {
              "terminal": "packages"
            }
          ]
        },
        {
          "title": "AUR и yay",
          "blocks": [
            {
              "p": "<b>AUR</b> (Arch User Repository) — огромный каталог пакетов от сообщества: там есть почти всё, чего нет в официальных репозиториях (например, Google Chrome, Spotify, VS Code от Microsoft). После установки можешь отдельно настроить <b>yay</b>:"
            },
            {
              "cmd": "yay -S google-chrome",
              "note": "yay работает как pacman, но ещё умеет AUR. Обновить всё сразу: yay"
            },
            {
              "warn": "Пакеты в AUR пишут обычные люди, их никто не проверяет. Ставь популярные (смотри число голосов на aur.archlinux.org) и не ставь то, о чём ничего не знаешь."
            },
            {
              "h": "Flatpak"
            },
            {
              "p": "Если ты включил(а) Flatpak, программы можно ставить с <a href='https://flathub.org'>flathub.org</a>. Они работают в «песочнице» и не трогают систему:"
            },
            {
              "cmd": "flatpak install flathub com.spotify.Client"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как установить программу firefox?",
          "a": [
            "pacman -Ss firefox",
            "sudo pacman -S firefox",
            "install firefox.exe"
          ],
          "ok": 1
        },
        {
          "q": "Какая команда обновляет всю систему?",
          "a": [
            "sudo pacman -Syu",
            "sudo pacman -R",
            "update now"
          ],
          "ok": 0
        },
        {
          "q": "Что такое AUR?",
          "a": [
            "Официальный магазин Microsoft",
            "Каталог пакетов от сообщества Arch",
            "Антивирус"
          ],
          "ok": 1
        },
        {
          "q": "Чем удалить пакет и его ненужные зависимости?",
          "a": [
            "sudo pacman -Rns имя",
            "rm имя",
            "sudo pacman -Ss имя"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "updates",
      "title": "Обновления и уход",
      "lessons": [
        {
          "title": "Linux",
          "blocks": [
            {
              "table": {
                "head": [
                  "Linux",
                  "Обновления и уход"
                ],
                "rows": [
                  [
                    "Debian / Ubuntu",
                    "sudo apt update && sudo apt upgrade"
                  ],
                  [
                    "Fedora",
                    "sudo dnf upgrade --refresh"
                  ],
                  [
                    "Arch",
                    "sudo pacman -Syu"
                  ],
                  [
                    "openSUSE Tumbleweed",
                    "sudo zypper dup"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Регулярные обновления",
          "blocks": [
            {
              "p": "Arch Linux:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "ul": [
                "Перед большим обновлением загляни на <a href='https://archlinux.org/news/'>archlinux.org/news</a>: если нужно что-то сделать руками, там напишут.",
                "Если обновилось ядро (пакет <code>linux</code>), перезагрузись.",
                "Не прерывай обновление и не выключай компьютер посередине.",
                "Не ставь пакеты через <code>pacman -Sy имя</code> без <code>u</code>: это может поломать зависимости."
              ]
            }
          ]
        },
        {
          "title": "Уборка",
          "blocks": [
            {
              "cmd": "sudo paccache -r",
              "note": "Оставит только 3 последние версии каждого пакета."
            },
            {
              "p": "Удалить «сирот» — пакеты, которые ставились как зависимости, но больше никому не нужны:"
            },
            {
              "cmd": "sudo pacman -Rns $(pacman -Qdtq)"
            },
            {
              "p": "Обновить список самых быстрых зеркал:"
            },
            {
              "cmd": "sudo reflector --latest 20 --sort rate --protocol https --save /etc/pacman.d/mirrorlist"
            },
            {
              "cmd": "sudo snapper -c root list"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что сделать после обновления ядра?",
          "a": [
            "Перезагрузиться",
            "Переустановить систему",
            "Ничего нельзя делать"
          ],
          "ok": 0
        },
        {
          "q": "Где читать важные новости перед обновлением?",
          "a": [
            "archlinux.org/news",
            "В погоде",
            "В корзине"
          ],
          "ok": 0
        },
        {
          "q": "Как обновить Fedora?",
          "a": [
            "sudo dnf upgrade",
            "sudo apt upgrade",
            "sudo pacman -Syu"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "devices",
      "title": "Интернет, звук и устройства",
      "lessons": [
        {
          "title": "Сеть и Wi-Fi",
          "blocks": [
            {
              "p": "Проще всего подключиться через значок сети на панели. Если графики нет или что-то не так, есть текстовые способы:"
            },
            {
              "cmd": "nmtui",
              "note": "Удобное меню прямо в терминале: стрелки, Enter, Esc."
            },
            {
              "cmd": "nmcli device wifi list",
              "note": "Показать сети вокруг."
            },
            {
              "cmd": "nmcli device wifi connect \"ИмяСети\" password \"пароль\""
            }
          ]
        },
        {
          "title": "Bluetooth",
          "blocks": [
            {
              "p": "Наушники и геймпады подключаются через значок Bluetooth на панели или в настройках. Из терминала:"
            },
            {
              "cmd": "bluetoothctl",
              "note": "Дальше: power on → scan on → pair АДРЕС → connect АДРЕС → exit"
            },
            {
              "tip": "Если Bluetooth вообще не виден, проверь, включена ли служба: <code>systemctl status bluetooth</code>. Включить: <code>sudo systemctl enable --now bluetooth</code>."
            }
          ]
        },
        {
          "title": "Звук",
          "blocks": [
            {
              "cmd": "pavucontrol",
              "note": "Если не установлен: sudo pacman -S pavucontrol"
            },
            {
              "cmd": "wpctl status",
              "note": "Все звуковые устройства в терминале."
            }
          ]
        },
        {
          "title": "Принтеры и экраны",
          "blocks": [
            {
              "p": "Для настройки принтеров через CUPS открой <a href='http://localhost:631'>localhost:631</a>."
            },
            {
              "p": "Второй монитор настраивается в разделе «Экран» (Display) настроек твоей оболочки. В плиточных оболочках это строчка <code>monitor</code> или <code>output</code> в конфиге."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какое меню в терминале помогает подключить Wi-Fi?",
          "a": [
            "nmtui",
            "wifi.exe",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "Где настраиваются принтеры (CUPS)?",
          "a": [
            "localhost:631",
            "/boot",
            "В BIOS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "games",
      "title": "Игры",
      "lessons": [
        {
          "title": "Steam и Proton",
          "blocks": [
            {
              "p": "Steam запускает многие игры для Windows через Proton. Для установки Steam в Arch включи репозиторий multilib."
            },
            {
              "cmd": "sudo pacman -S steam"
            },
            {
              "ol": [
                "Открой Steam → Настройки → Совместимость.",
                "Включи «Steam Play для всех остальных продуктов».",
                "Выбери последнюю версию Proton."
              ]
            },
            {
              "tip": "Перед покупкой проверь игру на <a href='https://www.protondb.com'>protondb.com</a>: там игроки пишут, как она работает на Linux. Платина и золото = отлично."
            }
          ]
        },
        {
          "title": "Ускоряемся",
          "blocks": [
            {
              "p": "<b>GameMode</b> на время игры включает максимальную производительность, а <b>MangoHud</b> показывает FPS и температуру. В Steam: ПКМ по игре → Свойства → Параметры запуска:"
            },
            {
              "cmd": "gamemoderun mangohud %command%"
            },
            {
              "p": "Для игр не из Steam (Epic, GOG, Battle.net) есть <b>Lutris</b>: он сам находит нужные скрипты установки."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что позволяет Steam запускать Windows-игры?",
          "a": [
            "Proton",
            "Photoshop",
            "Bluetooth"
          ],
          "ok": 0
        },
        {
          "q": "Где проверить, работает ли игра на Linux?",
          "a": [
            "protondb.com",
            "archlinux.org/news",
            "localhost:631"
          ],
          "ok": 0
        },
        {
          "q": "Что показывает MangoHud?",
          "a": [
            "FPS и нагрузку в игре",
            "Погоду",
            "Список пакетов"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "look",
      "title": "Красота и оформление",
      "lessons": [
        {
          "title": "Темы, иконки, шрифты",
          "blocks": [
            {
              "ul": [
                "<b>KDE</b>: Параметры системы → Оформление. Кнопка «Загрузить новые…» открывает каталог тем.",
                "<b>GNOME</b>: приложение «Твики» (gnome-tweaks) и сайт <a href='https://extensions.gnome.org'>extensions.gnome.org</a>.",
                "<b>Xfce, Cinnamon, MATE</b>: «Внешний вид» в настройках.",
                "<b>Плиточные</b>: цвета задаются в конфиге (см. главу про плитки), темы GTK — через <code>nwg-look</code> из репозиториев."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что меняет внешний вид окон?",
          "a": [
            "Тема",
            "SSH",
            "DNS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "tiling",
      "title": "Плиточные оболочки",
      "lessons": [
        {
          "title": "Как это работает",
          "blocks": [
            {
              "p": "В плиточном менеджере окна не накладываются друг на друга, а делят экран, как плитки. Открыл одно окно, оно на весь экран. Открыл второе, экран делится пополам. Всё управляется клавишами, мышь почти не нужна."
            },
            {
              "table": {
                "head": [
                  "Клавиши",
                  "Действие"
                ],
                "rows": [
                  [
                    "<kbd>Super</kbd>+<kbd>Enter</kbd>",
                    "Терминал"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>D</kbd>",
                    "Запуск приложений"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Q</kbd>",
                    "Закрыть окно"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>1…9</kbd>",
                    "Рабочие столы"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>1…9</kbd>",
                    "Отправить окно на рабочий стол"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>F1</kbd>",
                    "Шпаргалка (эта школа)"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>",
                    "Выйти"
                  ]
                ]
              }
            },
            {
              "tip": "В Awesome клавиши немного другие (он со своими традициями): шпаргалка открывается по Super+S."
            }
          ]
        },
        {
          "title": "Где лежат конфиги",
          "blocks": [
            {
              "table": {
                "head": [
                  "Оболочка",
                  "Файл настроек",
                  "Перечитать"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>~/.config/hypr/hyprland.lua</code>",
                    "сохранить файл (подхватит сам)"
                  ],
                  [
                    "Niri",
                    "<code>~/.config/niri/config.kdl</code>",
                    "сохранить файл"
                  ],
                  [
                    "Sway",
                    "<code>~/.config/sway/config</code>",
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>"
                  ],
                  [
                    "i3",
                    "<code>~/.config/i3/config</code>",
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>"
                  ],
                  [
                    "bspwm",
                    "<code>~/.config/bspwm/bspwmrc</code>, <code>~/.config/sxhkd/sxhkdrc</code>",
                    "<kbd>Super</kbd>+<kbd>Esc</kbd>"
                  ],
                  [
                    "Awesome",
                    "<code>~/.config/awesome/rc.lua</code>",
                    "<kbd>Super</kbd>+<kbd>Ctrl</kbd>+<kbd>R</kbd>"
                  ],
                  [
                    "Qtile",
                    "<code>~/.config/qtile/config.py</code>",
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>"
                  ],
                  [
                    "Waybar (панель)",
                    "<code>~/.config/waybar/</code>",
                    "перезапуск waybar"
                  ]
                ]
              }
            },
            {
              "cmd": "nano ~/.config/hypr/hyprland.lua",
              "note": "Открыть конфиг Hyprland в редакторе. Сохранить: Ctrl+O, выйти: Ctrl+X."
            }
          ]
        },
        {
          "title": "Настраиваем через конфиг: герцовка и раскладка",
          "blocks": [
            {
              "p": "В плиточных оболочках почти всё настраивается не в окне настроек, а строчками в конфиге. Звучит страшно, но порядок всегда один и тот же. Разберём на самом частом примере: монитор на 144/165 Гц работает на 60 Гц."
            },
            {
              "ol": [
                "Узнай имя монитора и какие режимы он умеет (команда из таблицы ниже).",
                "Сделай копию конфига, чтобы было куда откатиться.",
                "Открой конфиг в nano, допиши или поправь строчку.",
                "Сохрани: <kbd>Ctrl</kbd>+<kbd>O</kbd>, Enter, выйди: <kbd>Ctrl</kbd>+<kbd>X</kbd>. Hyprland и Niri подхватят изменения сами, остальным нужна перезагрузка конфига (клавиши — в таблице выше)."
              ]
            },
            {
              "table": {
                "head": [
                  "Оболочка",
                  "Узнать имя и режимы",
                  "Что написать в конфиге"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>hyprctl monitors all</code> (строка availableModes)",
                    "<code>hl.monitor({ output = \"DP-1\", mode = \"2560x1440@165\", position = \"auto\", scale = 1 })</code>"
                  ],
                  [
                    "Niri",
                    "<code>niri msg outputs</code>",
                    "<code>output \"DP-1\" { mode \"2560x1440@165.000\"; }</code> — частоту копируй точно как в выводе, вместе с цифрами после точки"
                  ],
                  [
                    "Sway",
                    "<code>swaymsg -t get_outputs</code>",
                    "<code>output DP-1 mode 2560x1440@165Hz</code>"
                  ],
                  [
                    "i3, bspwm, Awesome, Qtile (X11)",
                    "<code>xrandr</code>",
                    "строка автозапуска с <code>xrandr --output DP-1 --mode 2560x1440 --rate 165</code> (в i3: <code>exec_always --no-startup-id xrandr …</code>)"
                  ]
                ]
              }
            },
            {
              "p": "Пример для Niri. Сначала копия и редактор:"
            },
            {
              "cmd": "cp ~/.config/niri/config.kdl ~/.config/niri/config.kdl.bak && nano ~/.config/niri/config.kdl"
            },
            {
              "tip": "В Hyprland есть слово <code>highrr</code> вместо режима: <code>mode = \"highrr\"</code> сам выберет максимальную частоту. В Niri можно указать только разрешение без частоты: возьмётся самая высокая."
            },
            {
              "h": "Второй пример: раскладка клавиатуры"
            },
            {
              "p": "Раскладки и клавиши смены языка тоже живут в конфиге. В Niri это блок <code>input</code>:"
            },
            {
              "cmd": "input {\n    keyboard {\n        xkb {\n            layout \"us,ru\"\n            options \"grp:win_space_toggle\"\n        }\n    }\n}",
              "note": "grp:win_space_toggle — Super+Пробел, grp:alt_shift_toggle — Alt+Shift, grp:caps_toggle — Caps Lock."
            },
            {
              "warn": "Ошибка в конфиге? Niri и Hyprland покажут её прямо на экране, а Sway — при перезагрузке конфига. Не паникуй: верни копию <code>cp config.kdl.bak config.kdl</code>, и всё станет как было."
            }
          ]
        },
        {
          "title": "Как сменить оболочку",
          "blocks": [
            {
              "cmd": "sudo pacman -S hyprland waybar wofi kitty swaybg mako"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Где лежит конфиг Hyprland?",
          "a": [
            "~/.config/hypr/hyprland.lua",
            "/boot/hypr.cfg",
            "C:\\hypr.ini"
          ],
          "ok": 0
        },
        {
          "q": "Что сделать перед правкой конфига?",
          "a": [
            "Сделать резервную копию",
            "Удалить его",
            "Переустановить систему"
          ],
          "ok": 0
        },
        {
          "q": "Как узнать, какие частоты умеет монитор в Niri?",
          "a": [
            "niri msg outputs",
            "pacman -Q",
            "ping monitor"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "security",
      "title": "Безопасность и бэкапы",
      "lessons": [
        {
          "title": "Простые правила",
          "blocks": [
            {
              "ol": [
                "Обновляйся регулярно: большинство дыр закрывается обновлениями.",
                "Ставь программы из репозиториев, а не со случайных сайтов.",
                "Не запускай <code>curl … | sh</code> и прочие команды из интернета вслепую.",
                "Не работай постоянно под root. Для админских дел есть sudo.",
                "Используй разные пароли и менеджер паролей (например, KeePassXC: <code>sudo pacman -S keepassxc</code>)."
              ]
            },
            {
              "h": "Фаервол"
            },
            {
              "cmd": "sudo ufw status verbose"
            },
            {
              "p": "Открыть порт (например, для игрового сервера) или снова закрыть:"
            },
            {
              "cmd": "sudo ufw allow 25565/tcp"
            },
            {
              "cmd": "sudo ufw delete allow 25565/tcp"
            },
            {
              "tip": "В KDE фаерволом можно управлять мышкой: Параметры системы → Сеть → Брандмауэр."
            }
          ]
        },
        {
          "title": "Резервные копии",
          "blocks": [
            {
              "p": "Диски ломаются, а люди случайно удаляют файлы. Правило 3-2-1: <b>3</b> копии, на <b>2</b> разных носителях, <b>1</b> из них вне дома (облако)."
            },
            {
              "p": "Скопировать домашнюю папку на внешний диск (повторный запуск копирует только изменения):"
            },
            {
              "cmd": "rsync -aAX --info=progress2 ~/ /run/media/$USER/ИМЯ_ДИСКА/backup-home/"
            },
            {
              "p": "Снимок перед обновлением пакетов доступен на Btrfs с настроенным профилем root в Snapper."
            },
            {
              "cmd": "sudo snapper -c root list"
            },
            {
              "tip": "Для удобных бэкапов мышкой есть Pika Backup (через Flatpak) и Timeshift (из AUR: <code>yay -S timeshift</code>)."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что опаснее всего?",
          "a": [
            "Обновлять систему",
            "Запускать незнакомые команды из интернета через sudo",
            "Менять обои"
          ],
          "ok": 1
        },
        {
          "q": "Что значит правило 3-2-1?",
          "a": [
            "3 копии, 2 носителя, 1 вне дома",
            "3 пароля, 2 браузера, 1 диск",
            "3 дня без обновлений"
          ],
          "ok": 0
        },
        {
          "q": "Какой простой фаервол подходит для дома?",
          "a": [
            "ufw",
            "pacman",
            "grub"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "rescue",
      "title": "Если что-то сломалось",
      "lessons": [
        {
          "title": "Не паникуй и читай ошибки",
          "blocks": [
            {
              "p": "Посмотреть ошибки с текущей загрузки:"
            },
            {
              "cmd": "journalctl -b -p 3",
              "note": "-b: с последнего включения, -p 3: только ошибки. Листать стрелками, выйти: q."
            },
            {
              "cmd": "systemctl --failed",
              "note": "Какие службы не запустились."
            },
            {
              "cmd": "systemctl status sddm",
              "note": "Подробности о конкретной службе (тут: экран входа)."
            }
          ]
        },
        {
          "title": "Пропала графика",
          "blocks": [
            {
              "p": "Если вместо рабочего стола чёрный экран, нажми <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>. Откроется текстовая консоль. Войди своим логином и паролем. Дальше можно, например, обновиться или откатить последнее изменение:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "cmd": "sudo systemctl restart sddm",
              "note": "Перезапустить экран входа (для GNOME: gdm)."
            },
            {
              "p": "Вернуться в графику: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F1</kbd> или <kbd>F2</kbd>."
            }
          ]
        },
        {
          "title": "Откат и починка с флешки",
          "blocks": [
            {
              "cmd": "sudo snapper -c root list",
              "note": "Снимок перед обновлением пакетов доступен на Btrfs с настроенным профилем root в Snapper."
            },
            {
              "tip": "Ядро лежит на загрузочном разделе, и снимки его не сохраняют. Если откатился на снимок, сделанный до обновления ядра, сразу выполни <code>sudo pacman -Syu</code>: ядро и драйверы снова совпадут."
            },
            {
              "cmd": "sudo mount -o subvol=@ /dev/sdX2 /mnt && sudo mount /dev/sdX1 /mnt/boot && sudo arch-chroot /mnt",
              "note": "sdX2 — раздел с системой, sdX1 — EFI-раздел. Если система стоит на ext4, убери <code>-o subvol=@</code>. Посмотреть разделы: lsblk. Для NVMe имена вида nvme0n1p2."
            },
            {
              "h": "Где искать помощь"
            },
            {
              "ul": [
                "<a href='https://bbs.archlinux.org'>bbs.archlinux.org</a> и r/archlinux — форумы. Пиши подробно: что делал, что ожидал, текст ошибки."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как посмотреть ошибки текущей загрузки?",
          "a": [
            "journalctl -b -p 3",
            "pacman -Syu",
            "rm -rf /"
          ],
          "ok": 0
        },
        {
          "q": "Как открыть аварийную текстовую консоль?",
          "a": [
            "Ctrl+Alt+F3",
            "Alt+F4",
            "Super+D"
          ],
          "ok": 0
        },
        {
          "q": "Какая команда «входит» в установленную систему с флешки?",
          "a": [
            "arch-chroot",
            "cd /mnt",
            "chmod +x"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "final",
      "title": "Итоги: основы",
      "lessons": [
        {
          "title": "Linux",
          "blocks": [
            {
              "cmd": "cat /etc/os-release"
            },
            {
              "cmd": "uname -r"
            },
            {
              "cmd": "whoami"
            },
            {
              "cmd": "pwd"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как узнать название дистрибутива?",
          "a": [
            "cat /etc/os-release",
            "pwd",
            "ls ~"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-shell",
      "title": "Bash поглубже",
      "lessons": [
        {
          "title": "Пути и шаблоны",
          "blocks": [
            {
              "p": "Путь бывает <b>абсолютный</b> (от корня: <code>/home/student/Documents</code>) и <b>относительный</b> (от текущей папки: <code>Documents/notes.txt</code>). <code>.</code> — текущая папка, <code>..</code> — папка выше, <code>~</code> — домашняя, <code>-</code> в <code>cd -</code> — предыдущая."
            },
            {
              "p": "Шаблоны (wildcards) подставляют сразу много файлов: <code>*</code> — любые символы, <code>?</code> — один символ, <code>{a,b}</code> — варианты."
            },
            {
              "cmd": "ls ~/Pictures/*.png",
              "note": "Все PNG в папке «Изображения»."
            },
            {
              "cmd": "mkdir -p project/{src,docs,tests}",
              "note": "Три папки одной командой. -p создаёт и родительскую."
            }
          ]
        },
        {
          "title": "Переменные и алиасы",
          "blocks": [
            {
              "p": "У оболочки есть <b>переменные окружения</b>. Их видят все программы, запущенные из неё:"
            },
            {
              "table": {
                "head": [
                  "Переменная",
                  "Что хранит"
                ],
                "rows": [
                  [
                    "<code>$HOME</code>",
                    "Домашняя папка"
                  ],
                  [
                    "<code>$USER</code>",
                    "Имя пользователя"
                  ],
                  [
                    "<code>$PATH</code>",
                    "Где искать команды (папки через двоеточие)"
                  ],
                  [
                    "<code>$EDITOR</code>",
                    "Редактор по умолчанию"
                  ]
                ]
              }
            },
            {
              "cmd": "echo $PATH"
            },
            {
              "p": "<b>Алиас</b> — короткое имя для длинной команды. Чтобы он жил всегда, допиши его в <code>~/.bashrc</code>:"
            },
            {
              "cmd": "echo \"alias update='sudo pacman -Syu'\" >> ~/.bashrc && source ~/.bashrc",
              "note": "source перечитывает файл без перезапуска терминала."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что делает cd - ?",
          "a": [
            "Переходит в предыдущую папку",
            "Удаляет папку",
            "Переходит в корень"
          ],
          "ok": 0
        },
        {
          "q": "Что подставит шаблон *.txt?",
          "a": [
            "Все файлы, оканчивающиеся на .txt",
            "Только файл с именем *.txt",
            "Все скрытые файлы"
          ],
          "ok": 0
        },
        {
          "q": "Где хранится список папок, в которых bash ищет команды?",
          "a": [
            "$HOME",
            "$PATH",
            "$USER"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "p-pipes",
      "title": "Перенаправления и конвейеры",
      "lessons": [
        {
          "title": "Куда идёт вывод",
          "blocks": [
            {
              "p": "У каждой команды есть три потока: ввод (stdin), вывод (stdout) и ошибки (stderr). Их можно перенаправлять:"
            },
            {
              "table": {
                "head": [
                  "Запись",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>команда > файл</code>",
                    "Записать вывод в файл (старое содержимое стирается)"
                  ],
                  [
                    "<code>команда >> файл</code>",
                    "Дописать в конец файла"
                  ],
                  [
                    "<code>команда 2> файл</code>",
                    "Записать только ошибки"
                  ],
                  [
                    "<code>команда &> файл</code>",
                    "Вывод и ошибки вместе"
                  ],
                  [
                    "<code>команда > /dev/null</code>",
                    "Выбросить вывод («чёрная дыра»)"
                  ],
                  [
                    "<code>команда &lt; файл</code>",
                    "Взять ввод из файла"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Qe > ~/my-packages.txt",
              "note": "Список явно установленных пакетов в файл. Пригодится при переустановке."
            }
          ]
        },
        {
          "title": "Конвейер |",
          "blocks": [
            {
              "p": "Палка <code>|</code> отдаёт вывод одной команды на вход другой. Так из маленьких команд собираются большие:"
            },
            {
              "table": {
                "head": [
                  "Фильтр",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>grep слово</code>",
                    "Оставить строки со словом (<code>-i</code> без учёта регистра, <code>-v</code> наоборот)"
                  ],
                  [
                    "<code>sort</code>",
                    "Отсортировать (<code>-n</code> по числам, <code>-r</code> наоборот)"
                  ],
                  [
                    "<code>uniq -c</code>",
                    "Схлопнуть одинаковые соседние строки и посчитать"
                  ],
                  [
                    "<code>wc -l</code>",
                    "Посчитать строки"
                  ],
                  [
                    "<code>head -n 5</code> / <code>tail -n 5</code>",
                    "Первые / последние строки"
                  ],
                  [
                    "<code>less</code>",
                    "Листать длинный вывод (выход: q, поиск: /)"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Q | wc -l",
              "note": "Сколько пакетов установлено."
            },
            {
              "cmd": "pacman -Q | grep -i nvidia",
              "note": "Какие пакеты NVIDIA стоят."
            },
            {
              "cmd": "du -sh ~/* 2>/dev/null | sort -h | tail -n 5",
              "note": "Пять самых тяжёлых папок в домашней."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Чем > отличается от >>?",
          "a": [
            "> перезаписывает файл, >> дописывает в конец",
            "Ничем",
            ">> удаляет файл"
          ],
          "ok": 0
        },
        {
          "q": "Что делает команда в конвейере справа от | ?",
          "a": [
            "Получает на вход вывод левой",
            "Запускается параллельно и независимо",
            "Отменяет левую"
          ],
          "ok": 0
        },
        {
          "q": "Как выбросить ошибки команды?",
          "a": [
            "2>/dev/null",
            "| grep",
            ">> errors"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-find",
      "title": "Поиск всего",
      "lessons": [
        {
          "title": "Найти файл",
          "blocks": [
            {
              "cmd": "find ~ -name \"*.pdf\"",
              "note": "Все PDF в домашней папке. -iname — без учёта регистра."
            },
            {
              "cmd": "find ~/Downloads -type f -size +500M",
              "note": "Файлы больше 500 МБ в «Загрузках»."
            },
            {
              "cmd": "find ~ -type f -mtime -1",
              "note": "Файлы, изменённые за последние сутки."
            },
            {
              "p": "find ищет по-честному, обходя все папки, поэтому бывает медленным. Быстрее искать по готовой базе: <b>plocate</b>."
            },
            {
              "cmd": "sudo pacman -S plocate && sudo updatedb",
              "note": "Поставить и построить базу. Дальше база обновляется сама раз в день."
            },
            {
              "cmd": "locate hyprland.lua"
            }
          ]
        },
        {
          "title": "Найти текст и программу",
          "blocks": [
            {
              "cmd": "grep -rn \"monitor\" ~/.config/hypr/",
              "note": "Во всех файлах папки: -r рекурсивно, -n с номером строки."
            },
            {
              "cmd": "which firefox",
              "note": "Где лежит программа, которую запускает команда."
            },
            {
              "cmd": "pacman -F libGL.so.1",
              "note": "Какой пакет содержит файл, даже если он не установлен. Базу файлов обновляет sudo pacman -Fy."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как найти все .jpg в домашней папке?",
          "a": [
            "find ~ -name \"*.jpg\"",
            "grep jpg ~",
            "ls -jpg"
          ],
          "ok": 0
        },
        {
          "q": "Чем быстрее всего найти файл по имени по всей системе?",
          "a": [
            "locate (plocate)",
            "cat",
            "wc"
          ],
          "ok": 0
        },
        {
          "q": "Как узнать, в каком пакете файл libGL.so.1?",
          "a": [
            "pacman -F libGL.so.1",
            "which libGL.so.1",
            "pacman -Syu"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-text",
      "title": "Редакторы и текст",
      "lessons": [
        {
          "title": "nano и vim",
          "blocks": [
            {
              "p": "<b>nano</b>: подсказки снизу, <code>^</code> — это Ctrl. Полезное: <kbd>Ctrl</kbd>+<kbd>W</kbd> поиск, <kbd>Ctrl</kbd>+<kbd>K</kbd> вырезать строку, <kbd>Ctrl</kbd>+<kbd>U</kbd> вставить, <kbd>Alt</kbd>+<kbd>U</kbd> отменить, <kbd>Ctrl</kbd>+<kbd>O</kbd> сохранить, <kbd>Ctrl</kbd>+<kbd>X</kbd> выйти."
            },
            {
              "p": "<b>vim</b> рано или поздно откроется сам (например, в git). Чтобы выжить, хватит пяти вещей:"
            },
            {
              "table": {
                "head": [
                  "Клавиши",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<kbd>i</kbd>",
                    "Режим вставки: теперь можно печатать"
                  ],
                  [
                    "<kbd>Esc</kbd>",
                    "Обратно в командный режим"
                  ],
                  [
                    "<code>:w</code> + Enter",
                    "Сохранить"
                  ],
                  [
                    "<code>:q!</code> + Enter",
                    "Выйти без сохранения"
                  ],
                  [
                    "<code>:wq</code> + Enter",
                    "Сохранить и выйти"
                  ]
                ]
              }
            },
            {
              "cmd": "export EDITOR=nano",
              "note": "Чтобы программы открывали nano вместо vim. Допиши в ~/.bashrc, чтобы работало всегда."
            }
          ]
        },
        {
          "title": "Сравнить и заменить",
          "blocks": [
            {
              "cmd": "diff -u old.conf new.conf",
              "note": "Чем отличаются два файла: - убрано, + добавлено."
            },
            {
              "cmd": "sed -i 's/старое/новое/g' файл.txt",
              "note": "Заменить везде в файле. Без -i только покажет результат, файл не тронет."
            },
            {
              "warn": "sed -i правит файл сразу. Перед правкой системных конфигов делай копию: <code>sudo cp файл файл.bak</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как выйти из vim без сохранения?",
          "a": [
            ":q! и Enter",
            "Ctrl+C",
            "Alt+F4"
          ],
          "ok": 0
        },
        {
          "q": "Что покажет diff -u a b?",
          "a": [
            "Отличия между файлами",
            "Размер файлов",
            "Удалит b"
          ],
          "ok": 0
        },
        {
          "q": "Что делает флаг -i у sed?",
          "a": [
            "Правит файл на месте",
            "Ищет без учёта регистра",
            "Показывает справку"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-proc",
      "title": "Процессы",
      "lessons": [
        {
          "title": "Посмотреть и остановить",
          "blocks": [
            {
              "p": "Каждая запущенная программа — это <b>процесс</b> со своим номером (PID)."
            },
            {
              "cmd": "htop",
              "note": "Живой список процессов: F6 сортировка, F9 убить, q выход. Если нет: sudo pacman -S htop"
            },
            {
              "cmd": "ps aux | grep firefox",
              "note": "Найти процесс и его PID."
            },
            {
              "table": {
                "head": [
                  "Команда",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>kill PID</code>",
                    "Вежливо попросить завершиться (сигнал TERM)"
                  ],
                  [
                    "<code>kill -9 PID</code>",
                    "Убить без разговоров (KILL), если завис намертво"
                  ],
                  [
                    "<code>pkill firefox</code>",
                    "Завершить по имени"
                  ],
                  [
                    "<code>xkill</code> / <code>kill</code> в KRunner",
                    "Кликнуть по зависшему окну (в X11 и KDE)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Фон и передний план",
          "blocks": [
            {
              "ul": [
                "<code>команда &</code> — запустить в фоне и продолжить работать в терминале.",
                "<kbd>Ctrl</kbd>+<kbd>Z</kbd> — приостановить текущую команду.",
                "<code>jobs</code> — список фоновых задач, <code>bg</code> — продолжить в фоне, <code>fg</code> — вернуть на передний план.",
                "<code>nohup команда &</code> — не умрёт, даже если закрыть терминал."
              ]
            },
            {
              "cmd": "free -h",
              "note": "Сколько памяти занято. Строка available — сколько реально свободно."
            },
            {
              "cmd": "uptime",
              "note": "Сколько компьютер работает и средняя нагрузка."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что такое PID?",
          "a": [
            "Номер процесса",
            "Пароль администратора",
            "Тип файла"
          ],
          "ok": 0
        },
        {
          "q": "Когда использовать kill -9?",
          "a": [
            "Когда процесс завис и не реагирует на обычный kill",
            "Всегда вместо kill",
            "Чтобы перезагрузить ПК"
          ],
          "ok": 0
        },
        {
          "q": "Что делает Ctrl+Z в терминале?",
          "a": [
            "Приостанавливает команду",
            "Отменяет последнее действие",
            "Закрывает терминал"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-systemd",
      "title": "Службы systemd",
      "lessons": [
        {
          "title": "systemctl",
          "blocks": [
            {
              "p": "<b>systemd</b> запускает систему и следит за <b>службами</b>: сетью, звуком, Bluetooth, экраном входа. Управлять ими — <code>systemctl</code>:"
            },
            {
              "table": {
                "head": [
                  "Команда",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>systemctl status имя</code>",
                    "Работает ли служба и последние строки её журнала"
                  ],
                  [
                    "<code>sudo systemctl start / stop имя</code>",
                    "Запустить / остановить сейчас"
                  ],
                  [
                    "<code>sudo systemctl restart имя</code>",
                    "Перезапустить"
                  ],
                  [
                    "<code>sudo systemctl enable имя</code>",
                    "Запускать при включении (<code>--now</code> — и прямо сейчас)"
                  ],
                  [
                    "<code>sudo systemctl disable имя</code>",
                    "Убрать из автозапуска"
                  ],
                  [
                    "<code>systemctl list-units --type=service</code>",
                    "Все запущенные службы"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo systemctl enable --now bluetooth"
            },
            {
              "p": "Службы бывают и <b>пользовательские</b>, они работают от твоего имени: <code>systemctl --user status pipewire</code>."
            }
          ]
        },
        {
          "title": "Журнал и таймеры",
          "blocks": [
            {
              "cmd": "journalctl -u NetworkManager -b",
              "note": "Журнал одной службы с текущей загрузки."
            },
            {
              "cmd": "journalctl -f",
              "note": "Смотреть журнал вживую (выход: Ctrl+C)."
            },
            {
              "cmd": "systemctl list-timers"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как включить службу в автозапуск и запустить сразу?",
          "a": [
            "sudo systemctl enable --now имя",
            "sudo systemctl start имя",
            "systemctl status имя"
          ],
          "ok": 0
        },
        {
          "q": "Как посмотреть журнал одной службы?",
          "a": [
            "journalctl -u имя",
            "cat имя",
            "pacman -Qi имя"
          ],
          "ok": 0
        },
        {
          "q": "Что такое таймеры systemd?",
          "a": [
            "Запуск служб по расписанию",
            "Часы на панели",
            "Секундомер в терминале"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-disks",
      "title": "Диски и место",
      "lessons": [
        {
          "title": "Что за диски и где место",
          "blocks": [
            {
              "cmd": "lsblk -f",
              "note": "Все диски и разделы: файловая система, метка, UUID, куда подключены."
            },
            {
              "cmd": "df -h",
              "note": "Сколько свободно на каждом разделе."
            },
            {
              "cmd": "du -sh ~/.cache",
              "note": "Сколько весит папка."
            },
            {
              "cmd": "sudo pacman -S ncdu && ncdu ~",
              "note": "Интерактивно: стрелками ходишь по папкам и видишь, что съело место."
            },
            {
              "warn": "На Btrfs <code>df</code> иногда врёт из-за снимков и сжатия. Точная картина: <code>sudo btrfs filesystem usage /</code>."
            }
          ]
        },
        {
          "title": "Подключить диск навсегда",
          "blocks": [
            {
              "p": "Флешки подключаются сами. А второй внутренний диск можно подключать при каждой загрузке. Для этого его вписывают в <code>/etc/fstab</code> по <b>UUID</b> (буквы вроде sdb могут меняться, UUID — никогда)."
            },
            {
              "cmd": "sudo mkdir -p /mnt/data && sudo mount /dev/sdb1 /mnt/data",
              "note": "Подключить вручную один раз. Отключить: sudo umount /mnt/data"
            },
            {
              "p": "Строчка для fstab (UUID возьми из <code>lsblk -f</code>):"
            },
            {
              "cmd": "UUID=xxxx-xxxx  /mnt/data  ext4  defaults,nofail  0 2",
              "note": "nofail — система загрузится, даже если диска нет."
            },
            {
              "cmd": "sudo mount -a",
              "note": "Проверить fstab без перезагрузки: если ошибок нет, всё подключится."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какая команда показывает свободное место на разделах?",
          "a": [
            "df -h",
            "ls -l",
            "free -h"
          ],
          "ok": 0
        },
        {
          "q": "Почему в fstab лучше писать UUID, а не /dev/sdb1?",
          "a": [
            "Имена sdX могут меняться, UUID постоянный",
            "UUID короче",
            "Так быстрее"
          ],
          "ok": 0
        },
        {
          "q": "Что делает опция nofail?",
          "a": [
            "Система загрузится, даже если диска нет",
            "Диск никогда не сломается",
            "Отключает проверку диска навсегда"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-users",
      "title": "Пользователи, группы, права",
      "lessons": [
        {
          "title": "Пользователи и группы",
          "blocks": [
            {
              "cmd": "sudo useradd -m -G wheel -s /bin/bash sister && sudo passwd sister",
              "note": "Новый пользователь с домашней папкой и правом на sudo (группа wheel)."
            },
            {
              "cmd": "groups",
              "note": "В каких группах ты состоишь."
            },
            {
              "cmd": "sudo usermod -aG docker $USER",
              "note": "Добавить себя в группу. -a обязательно, иначе тебя выкинет из остальных групп! Изменения — после перезахода."
            },
            {
              "p": "Группы дают доступ к устройствам и функциям: <code>wheel</code> — sudo, <code>libvirt</code> — виртуальные машины, <code>docker</code> — Docker."
            }
          ]
        },
        {
          "title": "chmod числами и chown",
          "blocks": [
            {
              "p": "Права можно писать цифрами: r=4, w=2, x=1, и складывать для владельца, группы и остальных."
            },
            {
              "table": {
                "head": [
                  "Число",
                  "Права",
                  "Для чего"
                ],
                "rows": [
                  [
                    "<code>755</code>",
                    "rwxr-xr-x",
                    "Скрипты и папки"
                  ],
                  [
                    "<code>644</code>",
                    "rw-r--r--",
                    "Обычные файлы"
                  ],
                  [
                    "<code>600</code>",
                    "rw-------",
                    "Секреты: ключи SSH, пароли"
                  ],
                  [
                    "<code>700</code>",
                    "rwx------",
                    "Личная папка"
                  ]
                ]
              }
            },
            {
              "cmd": "chmod 600 ~/.ssh/id_ed25519"
            },
            {
              "cmd": "sudo chown -R $USER:$USER ~/Games",
              "note": "Вернуть себе папку, которую случайно создал через sudo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что значат права 644?",
          "a": [
            "Владелец читает и пишет, остальные только читают",
            "Все могут всё",
            "Никто ничего"
          ],
          "ok": 0
        },
        {
          "q": "Почему в usermod нужен -a вместе с -G?",
          "a": [
            "Без -a тебя уберут из остальных групп",
            "Это ускоряет команду",
            "Без -a удалится пользователь"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-net",
      "title": "Сеть поглубже",
      "lessons": [
        {
          "title": "Диагностика",
          "blocks": [
            {
              "cmd": "ip -br a",
              "note": "Сетевые интерфейсы и их IP-адреса, кратко."
            },
            {
              "cmd": "ping -c 4 archlinux.org",
              "note": "Есть ли связь. Если по IP пингуется (ping 1.1.1.1), а по имени нет — проблема в DNS."
            },
            {
              "cmd": "ip route",
              "note": "Через какой роутер идёт интернет (строка default)."
            },
            {
              "cmd": "sudo ss -tulpn",
              "note": "Какие программы слушают порты на твоём компьютере."
            },
            {
              "cmd": "resolvectl status",
              "note": "Какие DNS-серверы используются."
            }
          ]
        },
        {
          "title": "Качаем из терминала",
          "blocks": [
            {
              "cmd": "curl -LO https://example.com/file.iso",
              "note": "-L следовать за перенаправлениями, -O сохранить под исходным именем."
            },
            {
              "cmd": "curl -s ifconfig.me",
              "note": "Твой внешний IP-адрес."
            },
            {
              "cmd": "sha256sum file.iso",
              "note": "Контрольная сумма: сравни с той, что на сайте. Совпало — файл целый."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "ping 1.1.1.1 работает, а ping archlinux.org нет. В чём проблема?",
          "a": [
            "В DNS",
            "Сгорела сетевая карта",
            "Нужно переустановить систему"
          ],
          "ok": 0
        },
        {
          "q": "Как посмотреть, какие программы слушают порты?",
          "a": [
            "sudo ss -tulpn",
            "ls /ports",
            "pacman -Q"
          ],
          "ok": 0
        },
        {
          "q": "Зачем sha256sum после скачивания?",
          "a": [
            "Проверить, что файл не битый и не подменён",
            "Ускорить скачивание",
            "Распаковать файл"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-ssh",
      "title": "SSH: другие компьютеры",
      "lessons": [
        {
          "title": "Подключение и ключи",
          "blocks": [
            {
              "p": "<b>SSH</b> — безопасный терминал на другом компьютере: сервере, Raspberry Pi, втором ПК."
            },
            {
              "cmd": "ssh user@192.168.1.50"
            },
            {
              "p": "Пароль каждый раз — неудобно и менее безопасно. Сделай пару ключей: закрытый остаётся у тебя, открытый уходит на сервер."
            },
            {
              "cmd": "ssh-keygen -t ed25519",
              "note": "На вопросы можно жать Enter. Пароль на ключ (passphrase) — хорошая идея."
            },
            {
              "cmd": "ssh-copy-id user@192.168.1.50",
              "note": "Отправить открытый ключ на сервер. Дальше вход без пароля."
            },
            {
              "warn": "Файл <code>~/.ssh/id_ed25519</code> без .pub — твой закрытый ключ. Никому его не отправляй, как пароль."
            }
          ]
        },
        {
          "title": "Файлы и удобства",
          "blocks": [
            {
              "cmd": "scp photo.png user@192.168.1.50:~/",
              "note": "Скопировать файл на сервер."
            },
            {
              "cmd": "rsync -avP ~/Music/ user@192.168.1.50:~/Music/",
              "note": "Синхронизировать папку: повторно передаются только изменения."
            },
            {
              "p": "Чтобы не писать адреса, заведи файл <code>~/.ssh/config</code>:"
            },
            {
              "cmd": "Host pi\n    HostName 192.168.1.50\n    User student",
              "note": "Теперь достаточно ssh pi."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какой ключ можно отдавать на сервер?",
          "a": [
            "Открытый (.pub)",
            "Закрытый (без .pub)",
            "Оба"
          ],
          "ok": 0
        },
        {
          "q": "Чем скопировать файл на другой компьютер по SSH?",
          "a": [
            "scp",
            "cp",
            "mv"
          ],
          "ok": 0
        },
        {
          "q": "Зачем ~/.ssh/config?",
          "a": [
            "Короткие имена и настройки для серверов",
            "Хранить пароли открытым текстом",
            "Включить SSH-сервер"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-pacman",
      "title": "pacman для взрослых",
      "lessons": [
        {
          "title": "Узнать всё о пакетах",
          "blocks": [
            {
              "table": {
                "head": [
                  "Команда",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>pacman -Qi имя</code>",
                    "Подробно об установленном пакете (версия, размер, зависимости)"
                  ],
                  [
                    "<code>pacman -Ql имя</code>",
                    "Какие файлы поставил пакет"
                  ],
                  [
                    "<code>pacman -Qe</code>",
                    "Что ставил(а) ты сам(а), без зависимостей"
                  ],
                  [
                    "<code>pacman -Qdt</code>",
                    "Сироты: зависимости, которые больше никому не нужны"
                  ],
                  [
                    "<code>pactree имя</code>",
                    "Дерево зависимостей (пакет pacman-contrib)"
                  ],
                  [
                    "<code>expac -H M '%m\\t%n' | sort -h | tail</code>",
                    "Самые тяжёлые пакеты (пакет expac)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Откат и заморозка",
          "blocks": [
            {
              "p": "Новая версия программы сломалась? Старая лежит в кэше, её можно поставить обратно:"
            },
            {
              "cmd": "ls /var/cache/pacman/pkg/ | grep firefox"
            },
            {
              "cmd": "sudo pacman -U /var/cache/pacman/pkg/firefox-ВЕРСИЯ-x86_64.pkg.tar.zst"
            },
            {
              "p": "Чтобы pacman пока не обновлял этот пакет, допиши его в <code>/etc/pacman.conf</code>, строка <code>IgnorePkg = firefox</code>. Не забудь убрать потом: долго держать старые версии в Arch опасно."
            },
            {
              "cmd": "sudo pacdiff",
              "note": "Разобрать файлы .pacnew: сравнить новый образец настроек со своим и решить, что оставить."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как посмотреть файлы, которые поставил пакет?",
          "a": [
            "pacman -Ql имя",
            "pacman -Ss имя",
            "pacman -R имя"
          ],
          "ok": 0
        },
        {
          "q": "Где лежат старые версии пакетов для отката?",
          "a": [
            "/var/cache/pacman/pkg",
            "/tmp",
            "~/Downloads"
          ],
          "ok": 0
        },
        {
          "q": "Что делает pacdiff?",
          "a": [
            "Помогает разобрать файлы .pacnew",
            "Удаляет pacman",
            "Сравнивает две системы"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-aur",
      "title": "AUR своими руками",
      "lessons": [
        {
          "title": "Сборка без помощника",
          "blocks": [
            {
              "p": "yay делает это за тебя, но полезно понимать, что происходит. Пакет в AUR — это не программа, а <b>рецепт</b>: файл PKGBUILD, по которому программа собирается у тебя."
            },
            {
              "cmd": "sudo pacman -S --needed base-devel git"
            },
            {
              "cmd": "git clone https://aur.archlinux.org/yay-bin.git && cd yay-bin"
            },
            {
              "cmd": "less PKGBUILD",
              "note": "Сначала читаем рецепт! Смотри на source (откуда качается) и на команды в package()."
            },
            {
              "cmd": "makepkg -si",
              "note": "Собрать и установить (с зависимостями). Никогда не запускай makepkg через sudo."
            }
          ]
        },
        {
          "title": "Как не попасться",
          "blocks": [
            {
              "ul": [
                "Смотри на число голосов и популярность на aur.archlinux.org.",
                "Проверь дату последнего обновления и комментарии: о проблемах пишут там.",
                "В PKGBUILD подозрительно всё, что качает файлы с непонятных сайтов или делает <code>curl … | sh</code>.",
                "При обновлении yay показывает diff рецепта. Читай его, особенно у малоизвестных пакетов."
              ]
            },
            {
              "cmd": "yay -Sua",
              "note": "Обновить только пакеты из AUR."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что такое PKGBUILD?",
          "a": [
            "Рецепт сборки пакета",
            "Готовая программа",
            "Логи pacman"
          ],
          "ok": 0
        },
        {
          "q": "Можно ли запускать makepkg через sudo?",
          "a": [
            "Нет, makepkg запускают от обычного пользователя",
            "Да, так и надо",
            "Только по пятницам"
          ],
          "ok": 0
        },
        {
          "q": "Что подозрительно в PKGBUILD?",
          "a": [
            "Скачивание с непонятных сайтов и curl | sh",
            "Комментарии",
            "Поле pkgver"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-archive",
      "title": "Архивы и сжатие",
      "lessons": [
        {
          "title": "tar и его друзья",
          "blocks": [
            {
              "p": "<b>tar</b> склеивает много файлов в один, а сжатие делают gzip, xz или zstd. Запомни буквы: <b>c</b> создать, <b>x</b> распаковать, <b>t</b> посмотреть, <b>f</b> файл, <b>v</b> подробно."
            },
            {
              "cmd": "tar -czf backup.tar.gz ~/Documents",
              "note": "Упаковать с gzip."
            },
            {
              "cmd": "tar --zstd -cf backup.tar.zst ~/Documents",
              "note": "zstd: быстрее и обычно лучше сжимает. Им же сжаты пакеты Arch."
            },
            {
              "cmd": "tar -xf backup.tar.gz -C ~/restore",
              "note": "Распаковать в папку (tar сам поймёт тип сжатия)."
            },
            {
              "cmd": "tar -tf backup.tar.gz | head",
              "note": "Посмотреть, что внутри, не распаковывая."
            }
          ]
        },
        {
          "title": "zip, 7z и rar",
          "blocks": [
            {
              "cmd": "zip -r photos.zip ~/Pictures",
              "note": "zip понятен любой системе, удобно отправлять друзьям на Windows."
            },
            {
              "cmd": "unzip photos.zip -d photos"
            },
            {
              "cmd": "sudo pacman -S 7zip && 7z x archive.7z",
              "note": "7z распаковывает почти всё, включая .rar."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Какая буква в tar означает «распаковать»?",
          "a": [
            "x",
            "c",
            "z"
          ],
          "ok": 0
        },
        {
          "q": "Как посмотреть содержимое архива без распаковки?",
          "a": [
            "tar -tf архив",
            "tar -xf архив",
            "cat архив"
          ],
          "ok": 0
        },
        {
          "q": "Какой формат удобнее всего отправить другу на Windows?",
          "a": [
            "zip",
            "tar.zst",
            "pkg.tar.zst"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-script",
      "title": "Свои скрипты",
      "lessons": [
        {
          "title": "Первый скрипт",
          "blocks": [
            {
              "p": "Скрипт — текстовый файл с командами. Первая строка (<b>shebang</b>) говорит, чем его запускать:"
            },
            {
              "cmd": "#!/bin/bash\nset -euo pipefail\nname=${1:-друг}\necho \"Привет, $name! Сегодня $(date +%A)\"",
              "note": "set -euo pipefail: остановиться при первой ошибке. $1 — первый аргумент, :-друг — значение по умолчанию. $(…) подставляет вывод команды."
            }
          ]
        },
        {
          "title": "Условия и циклы",
          "blocks": [
            {
              "cmd": "if [ -f ~/.bashrc ]; then\n  echo \"bashrc есть\"\nelse\n  echo \"нет bashrc\"\nfi",
              "note": "-f файл существует, -d папка, -z пустая строка. Пробелы внутри [ ] обязательны!"
            },
            {
              "cmd": "for f in ~/Pictures/*.png; do\n  echo \"Нашла: $f\"\ndone"
            },
            {
              "p": "Пример из жизни: переименовать все скриншоты, добавив дату:"
            },
            {
              "cmd": "for f in Screenshot*.png; do mv -- \"$f\" \"$(date +%F)-$f\"; done"
            },
            {
              "tip": "Проверяй скрипты программой <b>shellcheck</b> (<code>sudo pacman -S shellcheck</code>): она найдёт ошибки, которые иначе вылезут в самый неудобный момент."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что такое shebang?",
          "a": [
            "Первая строка #!, которая говорит, чем запускать скрипт",
            "Ошибка bash",
            "Комментарий в конце"
          ],
          "ok": 0
        },
        {
          "q": "Что хранится в $1?",
          "a": [
            "Первый аргумент скрипта",
            "Цена скрипта",
            "Номер строки"
          ],
          "ok": 0
        },
        {
          "q": "Что делает set -e?",
          "a": [
            "Останавливает скрипт при первой ошибке",
            "Включает эмодзи",
            "Удаляет переменные"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-boot",
      "title": "Как грузится Linux",
      "lessons": [
        {
          "title": "Цепочка загрузки",
          "blocks": [
            {
              "ol": [
                "<b>UEFI</b> (прошивка платы) находит EFI-раздел и запускает с него загрузчик.",
                "<b>initramfs</b> — маленькая временная система: в ней драйверы, чтобы найти и подключить настоящий корневой раздел (Btrfs, шифрование, NVMe).",
                "Ядро запускает <b>systemd</b> (PID 1), а он — все службы и экран входа."
              ]
            },
            {
              "cmd": "systemd-analyze",
              "note": "Сколько заняла каждая стадия загрузки."
            },
            {
              "cmd": "systemd-analyze blame | head",
              "note": "Какие службы грузятся дольше всех."
            }
          ]
        },
        {
          "title": "Параметры ядра и initramfs",
          "blocks": [
            {
              "p": "Параметры ядра задаются в файле <code>/etc/kernel/cmdline</code>. После правки обнови меню загрузки:"
            },
            {
              "p": "У запасного GRUB свои настройки: <code>/etc/default/grub</code>, после правки <code>sudo grub-mkconfig -o /boot/grub/grub.cfg</code>."
            },
            {
              "cmd": "cat /proc/cmdline",
              "note": "С какими параметрами загружено ядро сейчас."
            },
            {
              "p": "Состав initramfs — в <code>/etc/mkinitcpio.conf</code> (строки MODULES и HOOKS). После правки пересобери:"
            },
            {
              "cmd": "sudo mkinitcpio -P"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что такое initramfs?",
          "a": [
            "Маленькая временная система, которая подключает настоящий корень",
            "Файл подкачки",
            "Меню загрузки"
          ],
          "ok": 0
        },
        {
          "q": "Кто запускается первым процессом (PID 1)?",
          "a": [
            "systemd",
            "GRUB",
            "bash"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-kernel",
      "title": "Ядро и модули",
      "lessons": [
        {
          "title": "Ядра и модули",
          "blocks": [
            {
              "cmd": "uname -r",
              "note": "Версия текущего ядра."
            },
            {
              "cmd": "sudo pacman -S linux-lts linux-lts-headers",
              "note": "Запасное ядро: если новое что-то сломает, загрузишься с LTS."
            },
            {
              "cmd": "lsmod | head",
              "note": "Загруженные модули (драйверы)."
            },
            {
              "cmd": "modinfo btusb",
              "note": "Что за модуль и какие у него параметры."
            }
          ]
        },
        {
          "title": "Чёрный список, DKMS, sysctl",
          "blocks": [
            {
              "p": "Модуль мешает (например, глючный драйвер веб-камеры)? Запрети его:"
            },
            {
              "cmd": "echo 'blacklist uvcvideo' | sudo tee /etc/modprobe.d/no-webcam.conf"
            },
            {
              "p": "<b>DKMS</b> пересобирает сторонние модули (например, nvidia-580xx) под каждое новое ядро. Для этого нужны заголовки: <code>linux-headers</code> под каждое установленное ядро."
            },
            {
              "cmd": "dkms status"
            },
            {
              "p": "<b>sysctl</b> меняет параметры ядра на лету. Постоянные — в файлах <code>/etc/sysctl.d/*.conf</code>:"
            },
            {
              "cmd": "sysctl vm.swappiness"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Зачем держать linux-lts рядом с linux?",
          "a": [
            "Запасное ядро, если новое что-то сломает",
            "Чтобы игры шли быстрее",
            "Это обязательно для Wi-Fi"
          ],
          "ok": 0
        },
        {
          "q": "Что делает DKMS?",
          "a": [
            "Пересобирает сторонние модули под новое ядро",
            "Удаляет старые ядра",
            "Обновляет BIOS"
          ],
          "ok": 0
        },
        {
          "q": "Где хранить постоянные настройки sysctl?",
          "a": [
            "/etc/sysctl.d/*.conf",
            "~/.bashrc",
            "/boot/grub"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-btrfs",
      "title": "Btrfs по-взрослому",
      "lessons": [
        {
          "title": "Подтома и снимки",
          "blocks": [
            {
              "cmd": "sudo btrfs subvolume list /"
            },
            {
              "cmd": "sudo snapper -c root list",
              "note": "Снимки системы. Снимки делаются копированием-при-записи: почти не занимают места, пока файлы не меняются."
            },
            {
              "cmd": "sudo snapper -c root create -d \"перед экспериментом\"",
              "note": "Ручной снимок перед рискованными правками."
            },
            {
              "cmd": "sudo snapper -c root status 41..42",
              "note": "Что изменилось между двумя снимками."
            }
          ]
        },
        {
          "title": "Сжатие и здоровье",
          "blocks": [
            {
              "cmd": "sudo pacman -S compsize && sudo compsize /usr",
              "note": "Сколько реально сэкономлено сжатием."
            },
            {
              "cmd": "sudo btrfs filesystem usage /",
              "note": "Точная картина места (df на Btrfs врёт)."
            },
            {
              "cmd": "sudo btrfs scrub start / && sudo btrfs scrub status /",
              "note": "Проверить все данные по контрольным суммам. Полезно раз в месяц."
            },
            {
              "warn": "<code>btrfs check --repair</code> — последнее средство, только по совету знающих людей и с бэкапом. Им можно сделать хуже."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Почему откат системы не трогает файлы в home?",
          "a": [
            "home — отдельный подтом @home",
            "Snapper не умеет откатывать",
            "Файлы в home только для чтения"
          ],
          "ok": 0
        },
        {
          "q": "Чем проверить данные Btrfs по контрольным суммам?",
          "a": [
            "btrfs scrub",
            "fsck.vfat",
            "rm -rf"
          ],
          "ok": 0
        },
        {
          "q": "Заменяют ли снимки бэкап?",
          "a": [
            "Нет, снимки на том же диске",
            "Да, полностью",
            "Только на SSD"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-units",
      "title": "Свои службы и таймеры",
      "lessons": [
        {
          "title": "Своя служба",
          "blocks": [
            {
              "p": "Служба описывается файлом <b>unit</b>. Свои системные кладут в <code>/etc/systemd/system/</code>, пользовательские — в <code>~/.config/systemd/user/</code>."
            },
            {
              "cmd": "[Unit]\nDescription=Мой бот\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nExecStart=/home/student/bot/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=default.target",
              "note": "~/.config/systemd/user/bot.service — бот, который перезапускается при падении."
            },
            {
              "cmd": "systemctl --user daemon-reload && systemctl --user enable --now bot"
            },
            {
              "cmd": "loginctl enable-linger $USER",
              "note": "Чтобы пользовательские службы работали, даже когда ты не вошёл(ла)."
            }
          ]
        },
        {
          "title": "Правки и таймеры",
          "blocks": [
            {
              "p": "Системные unit-файлы не правят напрямую (обновление их перезапишет). Вместо этого делают <b>drop-in</b>:"
            },
            {
              "cmd": "sudo systemctl edit sddm",
              "note": "Откроет редактор для файла-дополнения. Всё, что ты там напишешь, переживёт обновления."
            },
            {
              "p": "Таймер — пара из .timer и .service с одним именем:"
            },
            {
              "cmd": "[Timer]\nOnCalendar=daily\nPersistent=true\n\n[Install]\nWantedBy=timers.target",
              "note": "backup.timer: раз в день запускает backup.service. Persistent — догнать пропущенный запуск, если ПК был выключен."
            },
            {
              "cmd": "systemd-analyze calendar \"Mon *-*-* 10:00\"",
              "note": "Проверить расписание: когда сработает в следующий раз."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Где хранить свои пользовательские службы?",
          "a": [
            "~/.config/systemd/user/",
            "/boot",
            "/tmp"
          ],
          "ok": 0
        },
        {
          "q": "Как правильно изменить системную службу?",
          "a": [
            "sudo systemctl edit имя (drop-in)",
            "Править файл в /usr/lib/systemd напрямую",
            "Никак"
          ],
          "ok": 0
        },
        {
          "q": "Что делает Persistent=true в таймере?",
          "a": [
            "Догоняет пропущенный запуск",
            "Запрещает остановку",
            "Запускает каждую секунду"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-net",
      "title": "Сеть изнутри",
      "lessons": [
        {
          "title": "Соединения и DNS",
          "blocks": [
            {
              "cmd": "nmcli connection show"
            },
            {
              "cmd": "nmcli connection modify \"Моя сеть\" ipv4.dns \"1.1.1.1 9.9.9.9\" ipv4.ignore-auto-dns yes",
              "note": "Свой DNS для одной сети. Применить: nmcli connection up \"Моя сеть\"."
            },
            {
              "p": "<code>/etc/hosts</code> — локальная «телефонная книга»: имя → IP. Удобно для домашних серверов:"
            },
            {
              "cmd": "192.168.1.50  pi.home",
              "note": "Строчка в /etc/hosts. Теперь ssh student@pi.home."
            }
          ]
        },
        {
          "title": "Фаервол и VPN",
          "blocks": [
            {
              "cmd": "sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp",
              "note": "SSH только из домашней сети."
            },
            {
              "cmd": "sudo ufw status numbered",
              "note": "Правила с номерами; удалить: sudo ufw delete N."
            },
            {
              "p": "<b>VPN честно:</b> обычный <b>WireGuard</b> встроен в ядро и очень быстрый, но в России его (как и OpenVPN) часто режут: блокировки узнают сам протокол. Работает он там, где не блокируют, — например, для доступа к своему домашнему серверу. Конфиг кладётся в <code>/etc/wireguard/wg0.conf</code>:"
            },
            {
              "cmd": "sudo pacman -S wireguard-tools && sudo wg-quick up wg0",
              "note": "Отключить: sudo wg-quick down wg0."
            },
            {
              "p": "Если WireGuard не подключается, нужны протоколы с маскировкой. <b>AmneziaWG</b> — форк WireGuard, который прячет «узнаваемые» пакеты. Проще всего — приложение <b>AmneziaVPN</b> из AUR: вставляешь ключ или конфиг от своего VPN-провайдера (или своего сервера с Amnezia) и жмёшь «Подключиться»:"
            },
            {
              "cmd": "yay -S amneziavpn-bin",
              "note": "Для терминала есть amneziawg-tools + amneziawg-dkms (AUR): конфиг в /etc/amnezia/amneziawg/awg0.conf, запуск sudo awg-quick up awg0."
            },
            {
              "p": "Если провайдер выдаёт <b>подписку VLESS / Reality</b> (ссылка vless://… или URL подписки) — нужен клиент для неё: <b>Throne</b> (бывший NekoRay) или <b>Hiddify</b>. Оба в AUR, вставляешь ссылку — готово:"
            },
            {
              "cmd": "yay -S throne-bin",
              "note": "Или yay -S hiddify. Пакеты из AUR собирают люди, а не Arch: смотри, что ставишь, и бери ключи только у своего провайдера."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Для чего /etc/hosts?",
          "a": [
            "Сопоставить имена и IP-адреса локально",
            "Хранить пароли Wi-Fi",
            "Список пакетов"
          ],
          "ok": 0
        },
        {
          "q": "Как разрешить SSH только из домашней сети?",
          "a": [
            "ufw allow from 192.168.1.0/24 to any port 22",
            "ufw disable",
            "ufw allow 22 от всех"
          ],
          "ok": 0
        },
        {
          "q": "WireGuard не подключается из-за блокировок. Что попробовать?",
          "a": [
            "AmneziaWG (приложение AmneziaVPN) или клиент VLESS/Reality",
            "Переустановить ядро",
            "Выключить фаервол"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-sshd",
      "title": "Свой SSH-сервер",
      "lessons": [
        {
          "title": "Закручиваем гайки",
          "blocks": [
            {
              "cmd": "sudo pacman -S openssh && sudo systemctl enable --now sshd"
            },
            {
              "cmd": "PermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no",
              "note": "Только ключи, никакого root. Сначала убедись, что вход по ключу работает!"
            },
            {
              "cmd": "sudo sshd -t && sudo systemctl reload sshd",
              "note": "sshd -t проверяет конфиг. Ошибка в нём — и можно остаться без доступа."
            },
            {
              "warn": "Правишь SSH на удалённом сервере — держи открытой вторую сессию, пока не проверишь новый вход. Иначе можно запереть себя снаружи."
            }
          ]
        },
        {
          "title": "Туннели",
          "blocks": [
            {
              "cmd": "ssh -L 8080:localhost:80 user@server",
              "note": "Веб-панель сервера (порт 80) откроется у тебя на localhost:8080. Ничего не надо открывать в интернет."
            },
            {
              "cmd": "ssh -D 1080 user@server",
              "note": "SOCKS-прокси через сервер."
            },
            {
              "cmd": "sudo journalctl -u sshd | grep -i failed | tail",
              "note": "Кто пытался подобрать пароль."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что сделать перед PasswordAuthentication no?",
          "a": [
            "Убедиться, что вход по ключу работает",
            "Удалить ключи",
            "Выключить фаервол"
          ],
          "ok": 0
        },
        {
          "q": "Как проверить конфиг sshd на ошибки?",
          "a": [
            "sudo sshd -t",
            "ssh -v",
            "cat sshd"
          ],
          "ok": 0
        },
        {
          "q": "Что делает ssh -L 8080:localhost:80?",
          "a": [
            "Пробрасывает порт сервера к тебе",
            "Открывает порт в интернет",
            "Удаляет порт 80"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-perf",
      "title": "Производительность",
      "lessons": [
        {
          "title": "Найти узкое место",
          "blocks": [
            {
              "table": {
                "head": [
                  "Инструмент",
                  "Что показывает"
                ],
                "rows": [
                  [
                    "<code>btop</code>",
                    "Всё сразу красиво: CPU, память, диски, сеть, процессы"
                  ],
                  [
                    "<code>sudo iotop</code>",
                    "Кто грузит диск"
                  ],
                  [
                    "<code>free -h</code>",
                    "Память и swap"
                  ],
                  [
                    "<code>sensors</code>",
                    "Температуры (пакет lm_sensors)"
                  ],
                  [
                    "<code>nvtop</code>",
                    "Нагрузка на видеокарту"
                  ],
                  [
                    "<code>journalctl -k -p 4</code>",
                    "Предупреждения ядра: перегрев, ошибки дисков"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo pacman -S btop lm_sensors nvtop iotop"
            }
          ]
        },
        {
          "title": "Память и процессор",
          "blocks": [
            {
              "p": "<b>zram</b> — сжатый swap прямо в памяти: при нехватке RAM система тормозит гораздо меньше, чем со swap на диске."
            },
            {
              "cmd": "zramctl",
              "note": "Есть ли zram. Настроить: пакет zram-generator и /etc/systemd/zram-generator.conf."
            },
            {
              "p": "<b>Governor</b> решает, как быстро процессор поднимает частоту:"
            },
            {
              "cmd": "cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor"
            },
            {
              "cmd": "powerprofilesctl set performance",
              "note": "Профиль производительности (или balanced / power-saver). Удобно перед игрой, на ноутбуке — дороже для батареи."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что такое zram?",
          "a": [
            "Сжатый swap в оперативной памяти",
            "Новый вид SSD",
            "Драйвер видеокарты"
          ],
          "ok": 0
        },
        {
          "q": "Чем посмотреть, кто нагружает диск?",
          "a": [
            "iotop",
            "ping",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "Что сделать перед твиками производительности?",
          "a": [
            "Измерить, где узкое место",
            "Сразу менять всё подряд",
            "Переустановить систему"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-gpu",
      "title": "Графика: Wayland, X11, драйверы",
      "lessons": [
        {
          "title": "Кто рисует картинку",
          "blocks": [
            {
              "cmd": "echo $XDG_SESSION_TYPE",
              "note": "wayland или x11: на чём работает сеанс."
            },
            {
              "cmd": "sudo pacman -S vulkan-tools mesa-utils && vulkaninfo --summary && glxinfo -B",
              "note": "Какая видеокарта и драйвер используются для Vulkan и OpenGL."
            },
            {
              "p": "<b>Wayland</b> — новый графический протокол: плавнее, безопаснее, лучше с разными частотами мониторов. <b>X11</b> — старый, но некоторые программы всё ещё живут только в нём. Они работают в Wayland через <b>Xwayland</b>."
            }
          ]
        },
        {
          "title": "Гибридная графика и NVIDIA",
          "blocks": [
            {
              "p": "Ноутбук с двумя видеокартами: по умолчанию работает встроенная (экономит батарею), а тяжёлое запускают на дискретной:"
            },
            {
              "cmd": "prime-run steam",
              "note": "Пакет nvidia-prime. Для AMD+AMD: DRI_PRIME=1 программа."
            },
            {
              "cmd": "cat /sys/module/nvidia_drm/parameters/modeset",
              "note": "Y — режим, нужный для Wayland с NVIDIA, включён."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как узнать, Wayland у тебя или X11?",
          "a": [
            "echo $XDG_SESSION_TYPE",
            "uname -r",
            "ls /wayland"
          ],
          "ok": 0
        },
        {
          "q": "Что такое Xwayland?",
          "a": [
            "Способ запускать программы X11 внутри Wayland",
            "Новый рабочий стол",
            "Драйвер NVIDIA"
          ],
          "ok": 0
        },
        {
          "q": "Как запустить программу на дискретной NVIDIA в ноутбуке?",
          "a": [
            "prime-run программа",
            "sudo программа",
            "nvidia программа --fast"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-pkg",
      "title": "Свой пакет и репозиторий",
      "lessons": [
        {
          "title": "PKGBUILD с нуля",
          "blocks": [
            {
              "p": "Свой скрипт или программу лучше ставить пакетом: pacman будет знать о файлах, обновит и чисто удалит."
            },
            {
              "cmd": "updpkgsums && makepkg --sign"
            },
            {
              "cmd": "namcap PKGBUILD *.pkg.tar.zst",
              "note": "Проверка на типичные ошибки: зависимости, права, пути."
            },
            {
              "tip": "Вместо SKIP положи настоящие суммы: <code>updpkgsums</code> (пакет pacman-contrib) посчитает их сам."
            }
          ]
        },
        {
          "title": "Свой репозиторий",
          "blocks": [
            {
              "cmd": "repo-add --sign --include-sigs /srv/localrepo/localrepo.db.tar.zst /srv/localrepo/*.pkg.tar.zst"
            },
            {
              "cmd": "[localrepo]\nSigLevel = Required TrustedOnly\nServer = file:///srv/localrepo",
              "note": "Секция в /etc/pacman.conf. На каждом компьютере проверь отпечаток ключа и добавь его в доверенное кольцо pacman. Каталог /srv/localrepo должен быть доступен для записи только издателю."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Куда package() кладёт файлы?",
          "a": [
            "В $pkgdir, который потом станет пакетом",
            "Прямо в /usr",
            "В домашнюю папку"
          ],
          "ok": 0
        },
        {
          "q": "Чем проверить пакет на типичные ошибки?",
          "a": [
            "namcap",
            "ping",
            "grep"
          ],
          "ok": 0
        },
        {
          "q": "Какая команда создаёт базу репозитория?",
          "a": [
            "repo-add",
            "pacman -Syu",
            "mkinitcpio"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-containers",
      "title": "Контейнеры",
      "lessons": [
        {
          "title": "Podman и Docker",
          "blocks": [
            {
              "p": "Контейнер — изолированная коробка со своей мини-системой. Программа в нём не мешает основной системе, а удаляется одной командой."
            },
            {
              "cmd": "sudo pacman -S podman && podman run --rm -it archlinux bash",
              "note": "Чистый Arch в контейнере. --rm — удалить после выхода. Podman работает без root."
            },
            {
              "cmd": "podman ps -a && podman images",
              "note": "Контейнеры и образы. Чистка: podman system prune."
            },
            {
              "p": "Docker устроен похоже (<code>sudo pacman -S docker && sudo systemctl enable --now docker</code>), но работает через root-службу."
            }
          ]
        },
        {
          "title": "distrobox и Flatpak",
          "blocks": [
            {
              "p": "<b>distrobox</b> запускает другой дистрибутив в контейнере, но с твоей домашней папкой, звуком и графикой. Программа, которая есть только для Ubuntu? Без проблем:"
            },
            {
              "cmd": "sudo pacman -S distrobox podman && distrobox create -n ubuntu -i ubuntu:24.04 && distrobox enter ubuntu"
            },
            {
              "p": "Права Flatpak-программ (доступ к папкам, устройствам) удобно смотреть и менять в <b>Flatseal</b>:"
            },
            {
              "cmd": "flatpak install flathub com.github.tchx84.Flatseal"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что делает podman run --rm?",
          "a": [
            "Удаляет контейнер после выхода",
            "Удаляет образ",
            "Удаляет podman"
          ],
          "ok": 0
        },
        {
          "q": "Зачем distrobox?",
          "a": [
            "Запускать программы других дистрибутивов, как родные",
            "Ускорять Wi-Fi",
            "Делать снимки Btrfs"
          ],
          "ok": 0
        },
        {
          "q": "Где удобно менять права Flatpak-программ?",
          "a": [
            "Flatseal",
            "GRUB",
            "htop"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-vm",
      "title": "Виртуальные машины",
      "lessons": [
        {
          "title": "Ставим KVM",
          "blocks": [
            {
              "cmd": "grep -Ec '(vmx|svm)' /proc/cpuinfo",
              "note": "Больше нуля — процессор умеет виртуализацию. Если 0, включи VT-x/AMD-V (SVM) в BIOS."
            },
            {
              "cmd": "sudo pacman -S qemu-desktop libvirt virt-manager dnsmasq edk2-ovmf swtpm",
              "note": "edk2-ovmf — UEFI, swtpm — TPM для Windows 11."
            },
            {
              "cmd": "sudo systemctl enable --now libvirtd && sudo usermod -aG libvirt $USER",
              "note": "Перезайди в систему, чтобы группа применилась."
            },
            {
              "p": "Дальше открой <b>Virtual Machine Manager</b>, нажми «Создать ВМ» и выбери ISO. Для простых случаев есть ещё <b>GNOME Boxes</b>."
            }
          ]
        },
        {
          "title": "Чтобы было быстро",
          "blocks": [
            {
              "ul": [
                "Диск и сеть — тип <b>virtio</b>: заметно быстрее эмулируемых. Для Windows нужны драйверы virtio-win (ISO с сайта Fedora).",
                "Процессор — режим <b>host-passthrough</b>.",
                "Не отдавай ВМ больше половины ядер и памяти, хозяину тоже надо жить."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Как проверить, что процессор умеет виртуализацию?",
          "a": [
            "grep -Ec '(vmx|svm)' /proc/cpuinfo",
            "uname -r",
            "lsusb"
          ],
          "ok": 0
        },
        {
          "q": "Какой тип дисков и сети быстрее в KVM?",
          "a": [
            "virtio",
            "IDE",
            "floppy"
          ],
          "ok": 0
        },
        {
          "q": "В какую группу добавить себя для libvirt?",
          "a": [
            "libvirt",
            "wheel",
            "audio"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-security",
      "title": "Глубокая безопасность",
      "lessons": [
        {
          "title": "Шифрование и sudo",
          "blocks": [
            {
              "p": "<b>LUKS</b> шифрует раздел целиком: украли ноутбук — без пароля данные не прочитать. Зашифровать флешку:"
            },
            {
              "cmd": "sudo cryptsetup luksFormat /dev/sdX1",
              "note": "СОТРЁТ всё на разделе! Потом: sudo cryptsetup open /dev/sdX1 secret && sudo mkfs.ext4 /dev/mapper/secret"
            },
            {
              "cmd": "sudo cryptsetup luksDump /dev/sdX1",
              "note": "Сведения о шифровании и слотах ключей."
            },
            {
              "p": "Права sudo правят только через <code>visudo</code>: он проверит синтаксис, и ты не запрёшь себя без sudo."
            },
            {
              "cmd": "sudo EDITOR=nano visudo -f /etc/sudoers.d/10-student"
            },
            {
              "warn": "Сломанный sudoers = нет sudo. Поэтому только visudo, никогда не правь его обычным редактором."
            }
          ]
        },
        {
          "title": "Arch Linux · pacman",
          "blocks": [
            {
              "p": "Если проверка подписи не проходит, проверь время и актуальность пакета archlinux-keyring. Оставь проверку подписей включённой."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Чем правят права sudo?",
          "a": [
            "visudo",
            "nano /etc/sudoers напрямую",
            "chmod 777"
          ],
          "ok": 0
        },
        {
          "q": "Что делает cryptsetup luksFormat с разделом?",
          "a": [
            "Создаёт шифрованный раздел, стирая данные",
            "Проверяет диск",
            "Ускоряет диск"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-rescue",
      "title": "Хардкорный ремонт",
      "lessons": [
        {
          "title": "Типичные аварии",
          "blocks": [
            {
              "table": {
                "head": [
                  "Проблема",
                  "Лечение"
                ],
                "rows": [
                  [
                    "«unable to lock database»",
                    "pacman не запущен? Тогда <code>sudo rm /var/lib/pacman/db.lck</code>"
                  ],
                  [
                    "Обновление прервалось (свет, батарея)",
                    "Из консоли или chroot: <code>sudo pacman -Syu</code>, затем <code>sudo mkinitcpio -P</code>"
                  ],
                  [
                    "«invalid or corrupted package (PGP signature)»",
                    "Обновить keyring (см. прошлую главу)"
                  ],
                  [
                    "Не грузится графика",
                    "Ctrl+Alt+F3, журнал: <code>journalctl -b -1 -p 3</code> (ошибки прошлой загрузки)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Полный chroot",
          "blocks": [
            {
              "cmd": "lsblk -f\nsudo mount -o subvol=@ /dev/nvme0n1p2 /mnt\nsudo mount /dev/nvme0n1p1 /mnt/boot/efi\nsudo arch-chroot /mnt",
              "note": "Пример для Btrfs. Сверь имена разделов, подтома и точки монтирования с lsblk и fstab своей системы."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "pacman пишет «unable to lock database», а он не запущен. Что делать?",
          "a": [
            "Удалить /var/lib/pacman/db.lck",
            "Переустановить систему",
            "Удалить pacman"
          ],
          "ok": 0
        },
        {
          "q": "Как загрузиться в минимальный режим из меню загрузки?",
          "a": [
            "Добавить systemd.unit=rescue.target",
            "Нажать F12",
            "Добавить quiet"
          ],
          "ok": 0
        },
        {
          "q": "Как посмотреть ошибки прошлой загрузки?",
          "a": [
            "journalctl -b -1 -p 3",
            "dmesg --future",
            "pacman -Qe"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-final",
      "title": "Отчёт об ошибке и Git",
      "lessons": [
        {
          "title": "Git за пять минут",
          "blocks": [
            {
              "table": {
                "head": [
                  "Команда",
                  "Что делает"
                ],
                "rows": [
                  [
                    "<code>git status</code>",
                    "Что изменено"
                  ],
                  [
                    "<code>git diff</code>",
                    "Сами изменения"
                  ],
                  [
                    "<code>git add файл</code>",
                    "Подготовить к сохранению"
                  ],
                  [
                    "<code>git commit -m \"что сделал\"</code>",
                    "Сохранить версию"
                  ],
                  [
                    "<code>git log --oneline</code>",
                    "История"
                  ],
                  [
                    "<code>git switch -c fix-typo</code>",
                    "Новая ветка для своих правок"
                  ]
                ]
              }
            },
            {
              "tip": "Хранить конфиги в git — отличная привычка: любую неудачную правку можно откатить, а на новый компьютер перенести одной командой."
            }
          ]
        },
        {
          "title": "Как помогать",
          "blocks": [
            {
              "ul": [
                "<b>Arch Wiki</b> пишут такие же пользователи. Нашёл неточность — поправь, это лучший вклад в Linux-мир.",
                "Помогай новичкам в чате: объяснить другому — лучший способ понять самому."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Что обязательно приложить к баг-репорту?",
          "a": [
            "Шаги, ожидание, результат и лог",
            "Только «не работает»",
            "Скриншот обоев"
          ],
          "ok": 0
        },
        {
          "q": "Какая команда сохраняет версию в git?",
          "a": [
            "git commit",
            "git status",
            "git log"
          ],
          "ok": 0
        },
        {
          "q": "Кто пишет Arch Wiki?",
          "a": [
            "Пользователи, и ты тоже можешь",
            "Только сотрудники Microsoft",
            "Никто, она сама"
          ],
          "ok": 0
        }
      ]
    }
  ],
  "ui": {
    "language": "Язык",
    "continue": "Продолжить",
    "next": "Дальше",
    "prev": "Назад",
    "copy": "Копировать",
    "quiz": "Проверь себя",
    "correct": "Верно!",
    "wrong": "Не-а, попробуй ещё.",
    "keysTitle": "Горячие клавиши",
    "keyCombo": "Клавиши",
    "keyAction": "Что делает",
    "everywhere": "Работает почти везде",
    "chapter": "Глава",
    "reset": "Начать заново",
    "yourDesktop": "Твой рабочий стол"
  }
};
