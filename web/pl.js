courses.pl = {
  "keydesc": {
    "copy": "Kopiuj",
    "paste": "Wklej",
    "undo": "Cofnij",
    "save": "Zapisz",
    "termCopy": "Kopiuj w terminalu",
    "termPaste": "Wklej w terminalu",
    "complete": "Dokończ polecenie lub ścieżkę (terminal)",
    "tty": "Awaryjna konsola tekstowa (powrót: Ctrl+Alt+F1 lub F2)",
    "layout": "Zmień układ klawiatury (domyślnie)",
    "menu": "Menu aplikacji",
    "krunner": "KRunner: szukaj i uruchamiaj wszystko",
    "term": "Terminal",
    "files": "Menedżer plików",
    "close": "Zamknij okno",
    "switch": "Przełącz okno",
    "overview": "Przegląd okien i pulpitów",
    "desktop": "Pokaż pulpit",
    "tile": "Przyklej okno do połowy ekranu",
    "maximize": "Maksymalizuj okno",
    "ws": "Przełącz obszar roboczy",
    "lock": "Zablokuj ekran",
    "screenshot": "Zrzut ekranu",
    "taskmgr": "Monitor systemu (menedżer zadań)",
    "apps": "Wszystkie aplikacje",
    "hide": "Zminimalizuj okno",
    "notifications": "Powiadomienia i kalendarz",
    "logout": "Wyloguj / wyłącz",
    "tilingToggle": "Włącz/wyłącz autokafelkowanie",
    "focus": "Przejdź do sąsiedniego okna",
    "move": "Przesuń okno",
    "launcher": "Uruchamianie aplikacji",
    "deskMenu": "Kliknięcie pulpitu: menu główne",
    "fullscreen": "Pełny ekran",
    "float": "Okno pływające",
    "moveWs": "Wyślij okno na obszar N",
    "dragWin": "Przeciągnij okno",
    "resize": "Zmień rozmiar okna",
    "help": "Ta ściąga",
    "exit": "Wyjdź z sesji",
    "scroll": "Przewijaj taśmę okien",
    "colWidth": "Zmień szerokość kolumny",
    "tabbed": "Okna w kartach",
    "reload": "Wczytaj konfigurację ponownie",
    "nextLayout": "Następny układ okien"
  },
  "term": {
    "title": "Terminal ćwiczeniowy",
    "inputLabel": "Polecenie",
    "missionsTitle": "Zadania",
    "reset": "Od nowa",
    "welcome": "Wpisz help, aby zobaczyć polecenia. Do sudo wpisuj tylko demo.",
    "help": "Dostępne: ls, cd, pwd, mkdir, touch, cat, echo, cp, mv, rm, clear, history, whoami, date, uname, fastfetch, sudo, pacman, cowsay, sl, man\nPodpowiedzi: Tab dopełnia, ↑/↓ przewijają historię, Ctrl+C anuluje, Ctrl+L czyści.",
    "notFound": "bash: {0}: nie znaleziono polecenia",
    "noSuch": "{0}: nie ma takiego pliku ani katalogu",
    "notDir": "{0}: to nie jest katalog",
    "isDir": "{0}: to katalog",
    "exists": "{0}: już istnieje",
    "missing": "{0}: brak argumentów",
    "rmNo": "rm: Operation not permitted",
    "rmHint": "(katalogi wymagają rm -r)",
    "noNano": "nano / vim: niedostępne w symulatorze",
    "man": "man {0}: w prawdziwym systemie byłaby tu instrukcja. Wyjście z man: klawisz q.",
    "needRoot": "error: you cannot perform this operation unless you are root. (Potrzebne sudo!)",
    "upgraded": "System zaktualizowany! Wszystkie pakiety świeże ✨",
    "installed": "Gotowe! {0} zainstalowany. Spróbuj go uruchomić.",
    "ynHint": "[Y/n] → Enter = yes",
    "pacmanHelp": "Użyj: pacman -Ss (szukaj), sudo pacman -S (instaluj), sudo pacman -R (usuń), sudo pacman -Syu (aktualizuj)",
    "yaySandbox": "yay działa jak pacman, ale także z pakietami z AUR. W piaskownicy nie ma AUR.",
    "sudoPrompt": "[sudo] demo:",
    "sudoEmpty": "sudo: wpisz demo",
    "noExit": "exit: Terminal ćwiczeniowy",
    "allDone": "Zadania ukończone",
    "pkgDesc": {
      "cowsay": "Gadająca krowa w terminalu",
      "sl": "Pociąg dla tych, co pomylili się w ls",
      "cmatrix": "Matrix w terminalu",
      "gimp": "Edytor grafiki",
      "steam": "Sklep z grami Valve",
      "firefox": "Przeglądarka",
      "lolcat": "Tęczowy tekst",
      "htop": "Podgląd procesów",
      "neofetch": "Starszy brat fastfetch",
      "telegram": "Komunikator"
    },
    "files": {
      "todo": "1. pwd\n2. ls -la\n3. cd Documents\n"
    }
  },
  "missions": {
    "basics": [
      "Sprawdź, gdzie jesteś: <code>pwd</code>",
      "Zobacz, co jest w folderze: <code>ls</code>",
      "Wejdź do Documents: <code>cd Documents</code>",
      "Wróć poziom wyżej: <code>cd ..</code>",
      "Utwórz folder notes: <code>mkdir notes</code>",
      "Utwórz w nim pusty plik: <code>touch notes/plan.txt</code>",
      "Zapisz w nim tekst: <code>echo \"Linux\" > notes/plan.txt</code>",
      "Przeczytaj plik: <code>cat notes/plan.txt</code>",
      "Zrób kopię: <code>cp notes/plan.txt notes/copy.txt</code>",
      "Usuń kopię: <code>rm notes/copy.txt</code>"
    ],
    "packages": [
      "Wyszukaj pakiet: <code>pacman -Ss cowsay</code>",
      "Zainstaluj go (nie zapomnij o sudo!): <code>sudo pacman -S cowsay</code>",
      "Uruchom: <code>cowsay Linux</code>",
      "Zaktualizuj cały system: <code>sudo pacman -Syu</code>",
      "Usuń cowsay: <code>sudo pacman -R cowsay</code>"
    ]
  },
  "chapters": [
    {
      "id": "hello",
      "title": "Pierwsze kroki w Linuksie",
      "lessons": [
        {
          "title": "Jakiego systemu używam?",
          "blocks": [
            {
              "p": "Linux to jądro. Dystrybucja łączy je z programami i narzędziami do instalacji pakietów. Debian i Ubuntu używają APT, Fedora DNF, a Arch Linux pacmana."
            },
            {
              "cmd": "cat /etc/os-release"
            },
            {
              "p": "W terminalu Linux odszukaj PRETTY_NAME lub NAME. W Windows cały kurs działa w symulatorze. Prawdziwe polecenia Linux uruchamiaj w WSL, jeśli jest zainstalowany."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Którego menedżera pakietów używa Ubuntu?",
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
      "title": "Pulpit",
      "lessons": [
        {
          "title": "Czym jest środowisko graficzne",
          "blocks": [
            {
              "p": "El entorno de escritorio controla las ventanas, menús y paneles."
            },
            {
              "p": "Są dwie duże rodziny:"
            },
            {
              "ul": [
                "<b>Klasyczne pulpity</b> (KDE Plasma, GNOME, Cinnamon, Xfce…): okna przeciągasz myszką, jest pasek zadań i menu.",
                "<b>Kafelkowe menedżery okien</b> (Hyprland, Sway, i3, Niri…): okna same układają się w kafelki, sterowanie głównie klawiaturą. Mają osobny rozdział."
              ]
            }
          ]
        },
        {
          "title": "Skróty twojego pulpitu",
          "blocks": [
            {
              "p": "Oto najprzydatniejsze skróty dla twojego pulpitu. <kbd>Super</kbd> to klawisz z logo Windows."
            },
            {
              "keys": true
            },
            {
              "tip": "Pełna ściąga dla wszystkich pulpitów jest w „Skróty klawiszowe” na samym dole listy rozdziałów."
            }
          ]
        },
        {
          "title": "Okna i obszary robocze",
          "blocks": [
            {
              "p": "<b>Wirtualne obszary robocze</b> to kilka „ekranów”, między którymi się przełączasz. Np. na pierwszym przeglądarka, na drugim muzyka i czaty, na trzecim gra. Mniej bałaganu."
            },
            {
              "ul": [
                "Przeciągnij okno do krawędzi ekranu, a zajmie połowę (prawie w każdym pulpicie).",
                "Dwuklik na tytule okna je maksymalizuje.",
                "Kółko myszy nad paskiem zadań lub przełącznikiem obszarów często je przełącza."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Który klawisz nazywa się Super?",
          "a": [
            "Shift",
            "Klawisz z logo Windows",
            "Spacja"
          ],
          "ok": 1
        },
        {
          "q": "Czy można zmienić pulpit bez reinstalacji?",
          "a": [
            "Nie, tylko reinstalacja",
            "Tak, zainstaluj inny i wybierz go przy logowaniu",
            "Tylko przez BIOS"
          ],
          "ok": 1
        },
        {
          "q": "Do czego służą wirtualne obszary robocze?",
          "a": [
            "Do rozłożenia okien na kilka „ekranów”",
            "Do uruchamiania Windows",
            "Do kopii zapasowych"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "files",
      "title": "Pliki i foldery",
      "lessons": [
        {
          "title": "Twój dom: /home/nazwa",
          "blocks": [
            {
              "p": "Wszystkie twoje pliki żyją w <b>folderze domowym</b>: <code>/home/twoja_nazwa</code>. Skrótem jest <code>~</code> (tylda). W środku są standardowe foldery: Dokumenty, Pobrane, Obrazy, Muzyka, Wideo, Pulpit."
            },
            {
              "p": "Linux nie ma liter dysków. Cały system to jedno duże drzewo zaczynające się od korzenia <code>/</code>:"
            },
            {
              "table": {
                "head": [
                  "Folder",
                  "Co tam jest"
                ],
                "rows": [
                  [
                    "<code>/home</code>",
                    "Foldery domowe użytkowników. Tu są twoje pliki"
                  ],
                  [
                    "<code>/etc</code>",
                    "Ustawienia całego systemu (pliki tekstowe)"
                  ],
                  [
                    "<code>/usr</code>",
                    "Zainstalowane programy i ich dane"
                  ],
                  [
                    "<code>/boot</code>",
                    "Jądro i program rozruchowy. Lepiej nie ruszać"
                  ],
                  [
                    "<code>/tmp</code>",
                    "Pliki tymczasowe, czyszczone przy restarcie"
                  ],
                  [
                    "<code>/run/media/nazwa</code>",
                    "Tu pojawiają się pendrive'y i dyski zewnętrzne"
                  ],
                  [
                    "<code>/mnt</code>",
                    "Miejsce do ręcznego montowania dysków"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Pendrive'y i dyski",
          "blocks": [
            {
              "p": "Włóż pendrive'a, a pojawi się w panelu bocznym menedżera plików. Kliknij, aby otworzyć. Przed wyjęciem kliknij ikonę „⏏ wysuń”, inaczej pliki mogą się nie zapisać."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co oznacza ~ w ścieżce?",
          "a": [
            "Korzeń systemu",
            "Twój folder domowy",
            "Kosz"
          ],
          "ok": 1
        },
        {
          "q": "Jak w Linuksie nazywa się najwyższy folder?",
          "a": [
            "C:",
            "/ (korzeń)",
            "home"
          ],
          "ok": 1
        },
        {
          "q": "Które pliki są ukryte?",
          "a": [
            "Te zaczynające się od kropki",
            "Większe niż 1 GB",
            "Tylko systemowe"
          ],
          "ok": 0
        },
        {
          "q": "plan.txt i Plan.txt to…",
          "a": [
            "Ten sam plik",
            "Dwa różne pliki"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "terminal",
      "title": "Terminal bez strachu",
      "lessons": [
        {
          "title": "Po co terminal",
          "blocks": [
            {
              "p": "Terminal to okno, w którym wpisujesz polecenia tekstem. Brzmi groźnie, ale to bardzo wygodne: jedna linijka zastępuje dziesięć kliknięć, a poradniki w sieci prawie zawsze podają instrukcje jako polecenia."
            },
            {
              "table": {
                "head": [
                  "Polecenie",
                  "Co robi",
                  "Przykład"
                ],
                "rows": [
                  [
                    "<code>pwd</code>",
                    "Pokaż, gdzie jestem",
                    "<code>pwd</code>"
                  ],
                  [
                    "<code>ls</code>",
                    "Lista plików w folderze",
                    "<code>ls -la</code> (z ukrytymi)"
                  ],
                  [
                    "<code>cd</code>",
                    "Przejdź do folderu",
                    "<code>cd Documents</code>, <code>cd ..</code>, <code>cd ~</code>"
                  ],
                  [
                    "<code>mkdir</code>",
                    "Utwórz folder",
                    "<code>mkdir notes</code>"
                  ],
                  [
                    "<code>touch</code>",
                    "Utwórz pusty plik",
                    "<code>touch notatka.txt</code>"
                  ],
                  [
                    "<code>cat</code>",
                    "Pokaż zawartość pliku",
                    "<code>cat notatka.txt</code>"
                  ],
                  [
                    "<code>cp</code>",
                    "Kopiuj",
                    "<code>cp a.txt b.txt</code>"
                  ],
                  [
                    "<code>mv</code>",
                    "Przenieś lub zmień nazwę",
                    "<code>mv a.txt nowy.txt</code>"
                  ],
                  [
                    "<code>rm</code>",
                    "Usuń (bez kosza!)",
                    "<code>rm a.txt</code>, <code>rm -r folder</code>"
                  ],
                  [
                    "<code>nano</code>",
                    "Prosty edytor tekstu",
                    "<code>nano notatka.txt</code>"
                  ]
                ]
              }
            },
            {
              "warn": "<code>rm</code> usuwa od razu i na zawsze, z pominięciem kosza. Przeczytaj polecenie jeszcze raz przed Enterem!"
            }
          ]
        },
        {
          "title": "Trening w piaskownicy",
          "blocks": [
            {
              "terminal": "basics"
            }
          ]
        },
        {
          "title": "Triki",
          "blocks": [
            {
              "ul": [
                "<kbd>Tab</kbd> dopełnia nazwę polecenia lub pliku. Naciśnij dwa razy, aby zobaczyć opcje.",
                "<kbd>↑</kbd> i <kbd>↓</kbd> przewijają historię poleceń.",
                "<kbd>Ctrl</kbd>+<kbd>C</kbd> w terminalu <b>przerywa</b> polecenie, a nie kopiuje! Kopiowanie: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>, wklejanie: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>.",
                "<code>man polecenie</code> pokazuje instrukcję (wyjście: <kbd>q</kbd>). Krócej: <code>polecenie --help</code>.",
                "<code>clear</code> lub <kbd>Ctrl</kbd>+<kbd>L</kbd> czyszczą ekran."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Które polecenie pokazuje pliki w folderze?",
          "a": [
            "cd",
            "ls",
            "rm"
          ],
          "ok": 1
        },
        {
          "q": "Jak przejść poziom wyżej?",
          "a": [
            "cd ..",
            "cd /",
            "up"
          ],
          "ok": 0
        },
        {
          "q": "Co robi Ctrl+C w terminalu?",
          "a": [
            "Kopiuje tekst",
            "Przerywa bieżące polecenie",
            "Zamyka okno"
          ],
          "ok": 1,
          "why": "Kopiowanie w terminalu: Ctrl+Shift+C."
        },
        {
          "q": "Gdzie trafiają pliki usunięte przez rm?",
          "a": [
            "Do kosza",
            "Znikają na zawsze",
            "Do /tmp"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "sudo",
      "title": "Uprawnienia i sudo",
      "lessons": [
        {
          "title": "root i sudo",
          "blocks": [
            {
              "p": "Linux ma superużytkownika <b>root</b>: wolno mu wszystko, także zepsuć system. Dlatego zwykle pracujesz jako swój użytkownik, a gdy potrzebujesz czegoś ważnego (instalacja programu, zmiana ustawień systemu), dopisujesz przed poleceniem <code>sudo</code>."
            },
            {
              "cmd": "sudo pacman -Syu",
              "note": "sudo = „wykonaj to jako administrator”. Poprosi o twoje hasło."
            },
            {
              "warn": "Nigdy nie uruchamiaj przez sudo poleceń znalezionych w sieci, których nie rozumiesz. Zwłaszcza z <code>rm -rf</code>, <code>dd</code>, <code>mkfs</code> lub <code>curl … | sudo sh</code>. Grr!"
            }
          ]
        },
        {
          "title": "Uprawnienia plików",
          "blocks": [
            {
              "p": "Każdy plik ma właściciela i trzy rodzaje uprawnień: <b>r</b> (odczyt), <b>w</b> (zapis), <b>x</b> (wykonanie). Zobaczysz je przez <code>ls -l</code>:"
            },
            {
              "cmd": "ls -l ~"
            },
            {
              "p": "Ciąg w rodzaju <code>-rwxr-xr--</code> czyta się trójkami: właściciel (<code>rwx</code>), grupa (<code>r-x</code>), wszyscy inni (<code>r--</code>)."
            },
            {
              "h": "Najczęstszy przypadek: skrypt do uruchomienia"
            },
            {
              "cmd": "chmod +x skrypt.sh",
              "note": "Potem uruchomisz go tak: ./skrypt.sh"
            },
            {
              "tip": "Jeśli program pisze „Permission denied” (brak dostępu), brakuje uprawnień. Do plików systemowych użyj sudo, przy swoich sprawdź właściciela: <code>ls -l</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co robi sudo?",
          "a": [
            "Usuwa plik",
            "Wykonuje polecenie z prawami administratora",
            "Aktualizuje sudo"
          ],
          "ok": 1
        },
        {
          "q": "Dlaczego nie widać hasła przy wpisywaniu?",
          "a": [
            "Klawiatura jest zepsuta",
            "Tak ma być ze względów bezpieczeństwa, po prostu pisz",
            "Trzeba zmienić układ"
          ],
          "ok": 1
        },
        {
          "q": "Co oznacza litera x w uprawnieniach?",
          "a": [
            "Plik można wykonać",
            "Plik usunięto",
            "Plik jest ukryty"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "packages",
      "title": "Instalowanie programów",
      "lessons": [
        {
          "title": "pacman: menedżer pakietów",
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
              "p": "Poniższe przykłady dotyczą Arch Linux."
            },
            {
              "table": {
                "head": [
                  "Zadanie",
                  "Polecenie"
                ],
                "rows": [
                  [
                    "Znajdź program",
                    "<code>pacman -Ss słowo</code>"
                  ],
                  [
                    "Zainstaluj",
                    "<code>sudo pacman -S nazwa</code>"
                  ],
                  [
                    "Usuń razem z niepotrzebnymi zależnościami",
                    "<code>sudo pacman -Rns nazwa</code>"
                  ],
                  [
                    "Lista zainstalowanych",
                    "<code>pacman -Q</code>"
                  ],
                  [
                    "Informacje o pakiecie",
                    "<code>pacman -Si nazwa</code>"
                  ],
                  [
                    "Do jakiego pakietu należy plik",
                    "<code>pacman -Qo /ścieżka/do/pliku</code>"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo pacman -S gimp",
              "note": "Przykład: instalacja edytora grafiki GIMP."
            }
          ]
        },
        {
          "title": "Trening",
          "blocks": [
            {
              "terminal": "packages"
            }
          ]
        },
        {
          "title": "AUR i yay",
          "blocks": [
            {
              "p": "<b>AUR</b> (Arch User Repository) to ogromny katalog pakietów od społeczności: jest tam prawie wszystko, czego nie ma w oficjalnych repozytoriach (Google Chrome, Spotify, VS Code od Microsoftu). Po instalacji możesz skonfigurować <b>yay</b> oddzielnie:"
            },
            {
              "cmd": "yay -S google-chrome",
              "note": "yay działa jak pacman, ale zna też AUR. Zaktualizuj wszystko naraz: yay"
            },
            {
              "warn": "Pakiety w AUR piszą zwykli ludzie i nikt ich nie sprawdza. Wybieraj popularne (patrz liczbę głosów na aur.archlinux.org) i nie instaluj tego, o czym nic nie wiesz."
            },
            {
              "h": "Flatpak"
            },
            {
              "p": "Jeśli włączyłeś(-aś) Flatpak, możesz instalować programy z <a href='https://flathub.org'>flathub.org</a>. Działają w „piaskownicy” i nie ruszają systemu:"
            },
            {
              "cmd": "flatpak install flathub com.spotify.Client"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak zainstalować firefox?",
          "a": [
            "pacman -Ss firefox",
            "sudo pacman -S firefox",
            "install firefox.exe"
          ],
          "ok": 1
        },
        {
          "q": "Które polecenie aktualizuje cały system?",
          "a": [
            "sudo pacman -Syu",
            "sudo pacman -R",
            "update now"
          ],
          "ok": 0
        },
        {
          "q": "Czym jest AUR?",
          "a": [
            "Oficjalny sklep Microsoftu",
            "Katalog pakietów społeczności Archa",
            "Antywirus"
          ],
          "ok": 1
        },
        {
          "q": "Jak usunąć pakiet i jego niepotrzebne zależności?",
          "a": [
            "sudo pacman -Rns nazwa",
            "rm nazwa",
            "sudo pacman -Ss nazwa"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "updates",
      "title": "Aktualizacje i dbanie o system",
      "lessons": [
        {
          "title": "Linux",
          "blocks": [
            {
              "table": {
                "head": [
                  "Linux",
                  "Aktualizacje i dbanie o system"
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
          "title": "Regularne aktualizacje",
          "blocks": [
            {
              "p": "Arch Linux:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "ul": [
                "Przed dużą aktualizacją zajrzyj na <a href='https://archlinux.org/news/'>archlinux.org/news</a>: jeśli trzeba coś zrobić ręcznie, będzie tam napisane.",
                "Jeśli zaktualizowało się jądro (pakiet <code>linux</code>), uruchom ponownie.",
                "Nie przerywaj aktualizacji i nie wyłączaj komputera w połowie.",
                "Nie instaluj pakietów przez <code>pacman -Sy nazwa</code> bez <code>u</code>: to może zepsuć zależności."
              ]
            }
          ]
        },
        {
          "title": "Sprzątanie",
          "blocks": [
            {
              "cmd": "sudo paccache -r",
              "note": "Zostawi tylko 3 ostatnie wersje każdego pakietu."
            },
            {
              "p": "Usuń „sieroty”, czyli pakiety zainstalowane jako zależności, których nikt już nie potrzebuje:"
            },
            {
              "cmd": "sudo pacman -Rns $(pacman -Qdtq)"
            },
            {
              "p": "Odśwież listę najszybszych serwerów lustrzanych:"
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
          "q": "Co zrobić po aktualizacji jądra?",
          "a": [
            "Uruchomić ponownie",
            "Przeinstalować system",
            "Nic nie wolno"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie czytać ważne wiadomości przed aktualizacją?",
          "a": [
            "archlinux.org/news",
            "W prognozie pogody",
            "W koszu"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo actualizar Fedora?",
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
      "title": "Internet, dźwięk i urządzenia",
      "lessons": [
        {
          "title": "Sieć i Wi-Fi",
          "blocks": [
            {
              "p": "Najprościej połączyć się przez ikonę sieci na panelu. Jeśli nie ma grafiki albo coś jest nie tak, są narzędzia tekstowe:"
            },
            {
              "cmd": "nmtui",
              "note": "Wygodne menu w terminalu: strzałki, Enter, Esc."
            },
            {
              "cmd": "nmcli device wifi list",
              "note": "Pokaż sieci w okolicy."
            },
            {
              "cmd": "nmcli device wifi connect \"NazwaSieci\" password \"hasło\""
            }
          ]
        },
        {
          "title": "Bluetooth",
          "blocks": [
            {
              "p": "Słuchawki i pady łączysz przez ikonę Bluetooth na panelu lub w ustawieniach. Z terminala:"
            },
            {
              "cmd": "bluetoothctl",
              "note": "Dalej: power on → scan on → pair ADRES → connect ADRES → exit"
            },
            {
              "tip": "Jeśli Bluetooth w ogóle nie jest widoczny, sprawdź usługę: <code>systemctl status bluetooth</code>. Włącz: <code>sudo systemctl enable --now bluetooth</code>."
            }
          ]
        },
        {
          "title": "Dźwięk",
          "blocks": [
            {
              "cmd": "pavucontrol",
              "note": "Jeśli brak: sudo pacman -S pavucontrol"
            },
            {
              "cmd": "wpctl status",
              "note": "Wszystkie urządzenia audio w terminalu."
            }
          ]
        },
        {
          "title": "Drukarki i ekrany",
          "blocks": [
            {
              "p": "Para configurar impresoras con CUPS, abre <a href='http://localhost:631'>localhost:631</a>."
            },
            {
              "p": "Drugi monitor ustawisz w sekcji „Ekran” (Display) ustawień pulpitu. W pulpitach kafelkowych to linia <code>monitor</code> lub <code>output</code> w konfiguracji."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Które menu w terminalu pomaga połączyć się z Wi-Fi?",
          "a": [
            "nmtui",
            "wifi.exe",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie konfiguruje się drukarki (CUPS)?",
          "a": [
            "localhost:631",
            "/boot",
            "W BIOS-ie"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "games",
      "title": "Gry",
      "lessons": [
        {
          "title": "Steam i Proton",
          "blocks": [
            {
              "p": "Steam ejecuta muchos juegos de Windows con Proton. En Arch activa multilib antes de instalar Steam."
            },
            {
              "cmd": "sudo pacman -S steam"
            },
            {
              "ol": [
                "Otwórz Steam → Ustawienia → Zgodność.",
                "Włącz „Steam Play dla wszystkich pozostałych produktów”.",
                "Wybierz najnowszą wersję Protona."
              ]
            },
            {
              "tip": "Przed zakupem sprawdź grę na <a href='https://www.protondb.com'>protondb.com</a>: gracze piszą, jak działa na Linuksie. Platyna i złoto = świetnie."
            }
          ]
        },
        {
          "title": "Przyspieszamy",
          "blocks": [
            {
              "p": "<b>GameMode</b> na czas gry włącza maksymalną wydajność, a <b>MangoHud</b> pokazuje FPS i temperatury. W Steam: PPM na grze → Właściwości → Opcje uruchamiania:"
            },
            {
              "cmd": "gamemoderun mangohud %command%"
            },
            {
              "p": "Do gier spoza Steam (Epic, GOG, Battle.net) jest <b>Lutris</b>: sam znajduje odpowiednie skrypty instalacji."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co pozwala Steamowi uruchamiać gry z Windows?",
          "a": [
            "Proton",
            "Photoshop",
            "Bluetooth"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie sprawdzić, czy gra działa na Linuksie?",
          "a": [
            "protondb.com",
            "archlinux.org/news",
            "localhost:631"
          ],
          "ok": 0
        },
        {
          "q": "Co pokazuje MangoHud?",
          "a": [
            "FPS i obciążenie w grze",
            "Pogodę",
            "Listę pakietów"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "look",
      "title": "Wygląd i motywy",
      "lessons": [
        {
          "title": "Motywy, ikony, czcionki",
          "blocks": [
            {
              "ul": [
                "<b>KDE</b>: Ustawienia systemowe → Wygląd. „Pobierz nowe…” otwiera katalog motywów.",
                "<b>GNOME</b>: aplikacja Dostrajanie (gnome-tweaks) i <a href='https://extensions.gnome.org'>extensions.gnome.org</a>.",
                "<b>Xfce, Cinnamon, MATE</b>: „Wygląd” w ustawieniach.",
                "<b>Kafelkowe</b>: kolory ustawia się w konfiguracji (zob. rozdział o kafelkach), motywy GTK przez <code>nwg-look</code> z repozytoriów."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co zmienia wygląd okien?",
          "a": [
            "Motyw",
            "SSH",
            "DNS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "tiling",
      "title": "Pulpity kafelkowe",
      "lessons": [
        {
          "title": "Jak to działa",
          "blocks": [
            {
              "p": "W menedżerze kafelkowym okna nie nachodzą na siebie, tylko dzielą ekran jak kafelki. Otwierasz jedno okno, zajmuje cały ekran. Otwierasz drugie, ekran dzieli się na pół. Wszystko obsługuje się klawiaturą, mysz prawie niepotrzebna."
            },
            {
              "table": {
                "head": [
                  "Klawisze",
                  "Akcja"
                ],
                "rows": [
                  [
                    "<kbd>Super</kbd>+<kbd>Enter</kbd>",
                    "Terminal"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>D</kbd>",
                    "Uruchamianie aplikacji"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Q</kbd>",
                    "Zamknij okno"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>1…9</kbd>",
                    "Obszary robocze"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>1…9</kbd>",
                    "Wyślij okno na obszar"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>F1</kbd>",
                    "Ściąga (ta szkoła)"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>",
                    "Wyjście"
                  ]
                ]
              }
            },
            {
              "tip": "W Awesome skróty są trochę inne (ma własne tradycje): ściąga otwiera się przez Super+S."
            }
          ]
        },
        {
          "title": "Gdzie leżą konfiguracje",
          "blocks": [
            {
              "table": {
                "head": [
                  "Pulpit",
                  "Plik konfiguracji",
                  "Wczytaj ponownie"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>~/.config/hypr/hyprland.lua</code>",
                    "zapisz plik (sam wczyta)"
                  ],
                  [
                    "Niri",
                    "<code>~/.config/niri/config.kdl</code>",
                    "zapisz plik"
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
                    "Waybar (panel)",
                    "<code>~/.config/waybar/</code>",
                    "restart waybar"
                  ]
                ]
              }
            },
            {
              "cmd": "nano ~/.config/hypr/hyprland.lua",
              "note": "Otwórz konfigurację Hyprland w edytorze. Zapisz: Ctrl+O, wyjdź: Ctrl+X."
            }
          ]
        },
        {
          "title": "Ustawiamy w konfiguracji: odświeżanie i klawiatura",
          "blocks": [
            {
              "p": "W pulpitach kafelkowych prawie wszystko ustawia się linijkami w konfiguracji, a nie w oknie ustawień. Brzmi groźnie, ale kroki są zawsze te same. Weźmy najczęstszy przypadek: monitor 144/165 Hz działa w 60 Hz."
            },
            {
              "ol": [
                "Sprawdź nazwę monitora i jakie tryby obsługuje (polecenie w tabeli poniżej).",
                "Zrób kopię konfiguracji, żeby było do czego wrócić.",
                "Otwórz konfigurację w nano i dopisz albo popraw linijkę.",
                "Zapisz: <kbd>Ctrl</kbd>+<kbd>O</kbd>, Enter; wyjdź: <kbd>Ctrl</kbd>+<kbd>X</kbd>. Hyprland i Niri same wczytają zmiany, pozostałe trzeba przeładować (klawisze w tabeli wyżej)."
              ]
            },
            {
              "table": {
                "head": [
                  "Pulpit",
                  "Nazwa i tryby",
                  "Co wpisać w konfiguracji"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>hyprctl monitors all</code> (linia availableModes)",
                    "<code>hl.monitor({ output = \"DP-1\", mode = \"2560x1440@165\", position = \"auto\", scale = 1 })</code>"
                  ],
                  [
                    "Niri",
                    "<code>niri msg outputs</code>",
                    "<code>output \"DP-1\" { mode \"2560x1440@165.000\"; }</code> — częstotliwość skopiuj dokładnie z wyniku, razem z cyframi po kropce"
                  ],
                  [
                    "Sway",
                    "<code>swaymsg -t get_outputs</code>",
                    "<code>output DP-1 mode 2560x1440@165Hz</code>"
                  ],
                  [
                    "i3, bspwm, Awesome, Qtile (X11)",
                    "<code>xrandr</code>",
                    "linia autostartu z <code>xrandr --output DP-1 --mode 2560x1440 --rate 165</code> (w i3: <code>exec_always --no-startup-id xrandr …</code>)"
                  ]
                ]
              }
            },
            {
              "p": "Przykład dla Niri. Najpierw kopia, potem edytor:"
            },
            {
              "cmd": "cp ~/.config/niri/config.kdl ~/.config/niri/config.kdl.bak && nano ~/.config/niri/config.kdl"
            },
            {
              "tip": "W Hyprlandzie zamiast trybu jest słowo <code>highrr</code>: <code>mode = \"highrr\"</code> sam wybierze najwyższe odświeżanie. W Niri można podać samą rozdzielczość bez częstotliwości: zostanie wybrana najwyższa."
            },
            {
              "h": "Drugi przykład: układ klawiatury"
            },
            {
              "p": "Układy i klawisze zmiany języka też są w konfiguracji. W Niri to blok <code>input</code>:"
            },
            {
              "cmd": "input {\n    keyboard {\n        xkb {\n            layout \"us,ru\"\n            options \"grp:win_space_toggle\"\n        }\n    }\n}",
              "note": "grp:win_space_toggle — Super+Spacja, grp:alt_shift_toggle — Alt+Shift, grp:caps_toggle — Caps Lock."
            },
            {
              "warn": "Błąd w konfiguracji? Niri i Hyprland pokażą go od razu na ekranie, a Sway przy przeładowaniu. Bez paniki: przywróć kopię poleceniem <code>cp config.kdl.bak config.kdl</code> i wszystko będzie jak dawniej."
            }
          ]
        },
        {
          "title": "Jak zmienić pulpit",
          "blocks": [
            {
              "cmd": "sudo pacman -S hyprland waybar wofi kitty swaybg mako"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Gdzie jest konfiguracja Hyprland?",
          "a": [
            "~/.config/hypr/hyprland.lua",
            "/boot/hypr.cfg",
            "C:\\hypr.ini"
          ],
          "ok": 0
        },
        {
          "q": "Co zrobić przed edycją konfiguracji?",
          "a": [
            "Zrobić kopię zapasową",
            "Usunąć ją",
            "Przeinstalować system"
          ],
          "ok": 0
        },
        {
          "q": "Jak sprawdzić w Niri, jakie częstotliwości obsługuje monitor?",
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
      "title": "Bezpieczeństwo i kopie zapasowe",
      "lessons": [
        {
          "title": "Proste zasady",
          "blocks": [
            {
              "ol": [
                "Aktualizuj regularnie: większość dziur łatają aktualizacje.",
                "Instaluj programy z repozytoriów, a nie z przypadkowych stron.",
                "Nie uruchamiaj na ślepo <code>curl … | sh</code> i innych poleceń z internetu.",
                "Nie pracuj ciągle jako root. Do spraw administracyjnych jest sudo.",
                "Używaj różnych haseł i menedżera haseł (np. KeePassXC: <code>sudo pacman -S keepassxc</code>)."
              ]
            },
            {
              "h": "Zapora sieciowa"
            },
            {
              "cmd": "sudo ufw status verbose"
            },
            {
              "p": "Otwórz port (np. dla serwera gry) albo zamknij go z powrotem:"
            },
            {
              "cmd": "sudo ufw allow 25565/tcp"
            },
            {
              "cmd": "sudo ufw delete allow 25565/tcp"
            },
            {
              "tip": "W KDE zaporą można sterować myszką: Ustawienia systemowe → Sieć → Zapora sieciowa."
            }
          ]
        },
        {
          "title": "Kopie zapasowe",
          "blocks": [
            {
              "p": "Dyski się psują, a ludzie przypadkiem usuwają pliki. Zasada 3-2-1: <b>3</b> kopie, na <b>2</b> różnych nośnikach, <b>1</b> poza domem (chmura)."
            },
            {
              "p": "Skopiuj folder domowy na dysk zewnętrzny (ponowne uruchomienie kopiuje tylko zmiany):"
            },
            {
              "cmd": "rsync -aAX --info=progress2 ~/ /run/media/$USER/NAZWA_DYSKU/backup-home/"
            },
            {
              "p": "Migawka przed aktualizacją wymaga Btrfs i profilu root w Snapperze."
            },
            {
              "cmd": "sudo snapper -c root list"
            },
            {
              "tip": "Do wygodnych kopii myszką jest Pika Backup (przez Flatpak) i Timeshift (z AUR: <code>yay -S timeshift</code>)."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co jest najniebezpieczniejsze?",
          "a": [
            "Aktualizacja systemu",
            "Uruchamianie nieznanych poleceń z internetu przez sudo",
            "Zmiana tapety"
          ],
          "ok": 1
        },
        {
          "q": "Co oznacza zasada 3-2-1?",
          "a": [
            "3 kopie, 2 nośniki, 1 poza domem",
            "3 hasła, 2 przeglądarki, 1 dysk",
            "3 dni bez aktualizacji"
          ],
          "ok": 0
        },
        {
          "q": "Która prosta zapora nada się do domu?",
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
      "title": "Gdy coś się zepsuje",
      "lessons": [
        {
          "title": "Bez paniki, czytaj błędy",
          "blocks": [
            {
              "p": "Pokaż błędy z bieżącego uruchomienia:"
            },
            {
              "cmd": "journalctl -b -p 3",
              "note": "-b: od ostatniego uruchomienia, -p 3: tylko błędy. Przewijaj strzałkami, wyjście: q."
            },
            {
              "cmd": "systemctl --failed",
              "note": "Które usługi się nie uruchomiły."
            },
            {
              "cmd": "systemctl status sddm",
              "note": "Szczegóły konkretnej usługi (tu: ekran logowania)."
            }
          ]
        },
        {
          "title": "Zniknęła grafika",
          "blocks": [
            {
              "p": "Jeśli zamiast pulpitu widzisz czarny ekran, naciśnij <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>. Otworzy się konsola tekstowa. Zaloguj się loginem i hasłem. Potem możesz np. zaktualizować system albo cofnąć ostatnią zmianę:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "cmd": "sudo systemctl restart sddm",
              "note": "Uruchom ponownie ekran logowania (dla GNOME: gdm)."
            },
            {
              "p": "Powrót do grafiki: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F1</kbd> lub <kbd>F2</kbd>."
            }
          ]
        },
        {
          "title": "Cofanie zmian i naprawa z pendrive'a",
          "blocks": [
            {
              "cmd": "sudo snapper -c root list",
              "note": "Migawka przed aktualizacją wymaga Btrfs i profilu root w Snapperze."
            },
            {
              "tip": "Jądro leży na partycji rozruchowej i migawki go nie obejmują. Jeśli cofnąłeś(-aś) się do migawki sprzed aktualizacji jądra, od razu uruchom <code>sudo pacman -Syu</code>, żeby jądro i sterowniki znów pasowały."
            },
            {
              "cmd": "sudo mount -o subvol=@ /dev/sdX2 /mnt && sudo mount /dev/sdX1 /mnt/boot && sudo arch-chroot /mnt",
              "note": "sdX2 to partycja systemowa, sdX1 partycja EFI. Jeśli system jest na ext4, usuń <code>-o subvol=@</code>. Lista partycji: lsblk. Dyski NVMe mają nazwy w stylu nvme0n1p2."
            },
            {
              "h": "Gdzie szukać pomocy"
            },
            {
              "ul": [
                "<a href='https://bbs.archlinux.org'>bbs.archlinux.org</a> i r/archlinux — fora. Pisz szczegółowo: co zrobiłeś(-aś), czego oczekiwałeś(-aś), treść błędu."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak zobaczyć błędy bieżącego uruchomienia?",
          "a": [
            "journalctl -b -p 3",
            "pacman -Syu",
            "rm -rf /"
          ],
          "ok": 0
        },
        {
          "q": "Jak otworzyć awaryjną konsolę tekstową?",
          "a": [
            "Ctrl+Alt+F3",
            "Alt+F4",
            "Super+D"
          ],
          "ok": 0
        },
        {
          "q": "Które polecenie „wchodzi” do zainstalowanego systemu z pendrive'a?",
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
      "title": "Powtórka: podstawy",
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
          "q": "Jak sprawdzić nazwę dystrybucji?",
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
      "title": "Głębiej w bash",
      "lessons": [
        {
          "title": "Ścieżki i wzorce",
          "blocks": [
            {
              "p": "Ścieżka bywa <b>bezwzględna</b> (od korzenia: <code>/home/student/Documents</code>) albo <b>względna</b> (od bieżącego folderu: <code>Documents/notes.txt</code>). <code>.</code> to bieżący folder, <code>..</code> folder wyżej, <code>~</code> folder domowy, a <code>-</code> w <code>cd -</code> poprzedni."
            },
            {
              "p": "Wzorce (wildcards) dopasowują wiele plików naraz: <code>*</code> — dowolne znaki, <code>?</code> — jeden znak, <code>{a,b}</code> — warianty."
            },
            {
              "cmd": "ls ~/Pictures/*.png",
              "note": "Wszystkie pliki PNG w folderze Obrazy."
            },
            {
              "cmd": "mkdir -p project/{src,docs,tests}",
              "note": "Trzy foldery jednym poleceniem. -p tworzy też folder nadrzędny."
            }
          ]
        },
        {
          "title": "Zmienne i aliasy",
          "blocks": [
            {
              "p": "Powłoka ma <b>zmienne środowiskowe</b>. Widzą je wszystkie programy z niej uruchomione:"
            },
            {
              "table": {
                "head": [
                  "Zmienna",
                  "Co przechowuje"
                ],
                "rows": [
                  [
                    "<code>$HOME</code>",
                    "Folder domowy"
                  ],
                  [
                    "<code>$USER</code>",
                    "Nazwę użytkownika"
                  ],
                  [
                    "<code>$PATH</code>",
                    "Gdzie szukać poleceń (foldery rozdzielone dwukropkami)"
                  ],
                  [
                    "<code>$EDITOR</code>",
                    "Domyślny edytor"
                  ]
                ]
              }
            },
            {
              "cmd": "echo $PATH"
            },
            {
              "p": "<b>Alias</b> to krótka nazwa długiego polecenia. Żeby działał zawsze, dopisz go do <code>~/.bashrc</code>:"
            },
            {
              "cmd": "echo \"alias update='sudo pacman -Syu'\" >> ~/.bashrc && source ~/.bashrc",
              "note": "source wczytuje plik ponownie bez restartu terminala."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co robi cd - ?",
          "a": [
            "Przechodzi do poprzedniego folderu",
            "Usuwa folder",
            "Przechodzi do korzenia"
          ],
          "ok": 0
        },
        {
          "q": "Co dopasuje wzorzec *.txt?",
          "a": [
            "Wszystkie pliki kończące się na .txt",
            "Tylko plik o nazwie *.txt",
            "Wszystkie ukryte pliki"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie jest lista folderów, w których bash szuka poleceń?",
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
      "title": "Przekierowania i potoki",
      "lessons": [
        {
          "title": "Dokąd trafia wynik",
          "blocks": [
            {
              "p": "Każde polecenie ma trzy strumienie: wejście (stdin), wyjście (stdout) i błędy (stderr). Można je przekierować:"
            },
            {
              "table": {
                "head": [
                  "Zapis",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>polecenie > plik</code>",
                    "Zapisz wynik do pliku (stara zawartość znika)"
                  ],
                  [
                    "<code>polecenie >> plik</code>",
                    "Dopisz na końcu pliku"
                  ],
                  [
                    "<code>polecenie 2> plik</code>",
                    "Zapisz tylko błędy"
                  ],
                  [
                    "<code>polecenie &> plik</code>",
                    "Wynik i błędy razem"
                  ],
                  [
                    "<code>polecenie > /dev/null</code>",
                    "Wyrzuć wynik („czarna dziura”)"
                  ],
                  [
                    "<code>polecenie &lt; plik</code>",
                    "Weź wejście z pliku"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Qe > ~/my-packages.txt",
              "note": "Lista jawnie zainstalowanych pakietów w pliku. Przyda się przy reinstalacji."
            }
          ]
        },
        {
          "title": "Potok |",
          "blocks": [
            {
              "p": "Kreska <code>|</code> przekazuje wynik jednego polecenia na wejście następnego. Tak z małych poleceń powstają duże:"
            },
            {
              "table": {
                "head": [
                  "Filtr",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>sort</code>",
                    "Posortuj (<code>-n</code> liczbowo, <code>-r</code> odwrotnie)"
                  ],
                  [
                    "<code>uniq -c</code>",
                    "Połącz identyczne sąsiednie linie i policz je"
                  ],
                  [
                    "<code>wc -l</code>",
                    "Policz linie"
                  ],
                  [
                    "<code>head -n 5</code> / <code>tail -n 5</code>",
                    "Pierwsze / ostatnie linie"
                  ],
                  [
                    "<code>less</code>",
                    "Przewijaj długi wynik (wyjście: q, szukanie: /)"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Q | wc -l",
              "note": "Ile pakietów jest zainstalowanych."
            },
            {
              "cmd": "pacman -Q | grep -i nvidia",
              "note": "Które pakiety NVIDIA są zainstalowane."
            },
            {
              "cmd": "du -sh ~/* 2>/dev/null | sort -h | tail -n 5",
              "note": "Pięć najcięższych folderów w katalogu domowym."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Czym > różni się od >>?",
          "a": [
            "> nadpisuje plik, >> dopisuje na końcu",
            "Niczym",
            ">> usuwa plik"
          ],
          "ok": 0
        },
        {
          "q": "Co dostaje polecenie po prawej stronie | ?",
          "a": [
            "Wynik lewego jako wejście",
            "Uruchamia się osobno i niezależnie",
            "Anuluje lewe"
          ],
          "ok": 0
        },
        {
          "q": "Jak wyrzucić błędy polecenia?",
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
      "title": "Szukanie wszystkiego",
      "lessons": [
        {
          "title": "Znaleźć plik",
          "blocks": [
            {
              "cmd": "find ~/Downloads -type f -size +500M",
              "note": "Pliki większe niż 500 MB w Pobranych."
            },
            {
              "cmd": "find ~ -type f -mtime -1",
              "note": "Pliki zmienione w ciągu ostatniej doby."
            },
            {
              "p": "find naprawdę przechodzi przez wszystkie foldery, więc bywa wolny. Szybciej szukać w gotowej bazie: <b>plocate</b>."
            },
            {
              "cmd": "sudo pacman -S plocate && sudo updatedb",
              "note": "Zainstaluj i zbuduj bazę. Potem aktualizuje się sama raz dziennie."
            },
            {
              "cmd": "locate hyprland.lua"
            }
          ]
        },
        {
          "title": "Znaleźć tekst i program",
          "blocks": [
            {
              "cmd": "grep -rn \"monitor\" ~/.config/hypr/",
              "note": "We wszystkich plikach folderu: -r rekurencyjnie, -n z numerem linii."
            },
            {
              "cmd": "which firefox",
              "note": "Gdzie leży program uruchamiany przez polecenie."
            },
            {
              "cmd": "pacman -F libGL.so.1",
              "note": "Który pakiet zawiera plik, nawet niezainstalowany. Bazę plików aktualizuje sudo pacman -Fy."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak znaleźć wszystkie .jpg w katalogu domowym?",
          "a": [
            "find ~ -name \"*.jpg\"",
            "grep jpg ~",
            "ls -jpg"
          ],
          "ok": 0
        },
        {
          "q": "Czym najszybciej znaleźć plik po nazwie w całym systemie?",
          "a": [
            "locate (plocate)",
            "cat",
            "wc"
          ],
          "ok": 0
        },
        {
          "q": "Jak sprawdzić, w którym pakiecie jest libGL.so.1?",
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
      "title": "Edytory i tekst",
      "lessons": [
        {
          "title": "nano i vim",
          "blocks": [
            {
              "p": "<b>nano</b>: podpowiedzi na dole, <code>^</code> to Ctrl. Przydatne: <kbd>Ctrl</kbd>+<kbd>W</kbd> szukaj, <kbd>Ctrl</kbd>+<kbd>K</kbd> wytnij linię, <kbd>Ctrl</kbd>+<kbd>U</kbd> wklej, <kbd>Alt</kbd>+<kbd>U</kbd> cofnij, <kbd>Ctrl</kbd>+<kbd>O</kbd> zapisz, <kbd>Ctrl</kbd>+<kbd>X</kbd> wyjdź."
            },
            {
              "p": "<b>vim</b> prędzej czy później otworzy się sam (np. w gicie). Żeby przetrwać, wystarczy pięć rzeczy:"
            },
            {
              "table": {
                "head": [
                  "Klawisze",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<kbd>i</kbd>",
                    "Tryb wstawiania: teraz można pisać"
                  ],
                  [
                    "<kbd>Esc</kbd>",
                    "Powrót do trybu poleceń"
                  ],
                  [
                    "<code>:w</code> + Enter",
                    "Zapisz"
                  ],
                  [
                    "<code>:q!</code> + Enter",
                    "Wyjdź bez zapisywania"
                  ],
                  [
                    "<code>:wq</code> + Enter",
                    "Zapisz i wyjdź"
                  ]
                ]
              }
            },
            {
              "cmd": "export EDITOR=nano",
              "note": "Żeby programy otwierały nano zamiast vima. Dopisz do ~/.bashrc, żeby działało zawsze."
            }
          ]
        },
        {
          "title": "Porównać i zamienić",
          "blocks": [
            {
              "cmd": "diff -u old.conf new.conf",
              "note": "Czym różnią się dwa pliki: - usunięte, + dodane."
            },
            {
              "cmd": "sed -i 's/stare/nowe/g' plik.txt",
              "note": "Zamień wszędzie w pliku. Bez -i tylko pokaże wynik i nie ruszy pliku."
            },
            {
              "warn": "sed -i od razu zmienia plik. Przed edycją konfiguracji systemowych zrób kopię: <code>sudo cp plik plik.bak</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak wyjść z vima bez zapisywania?",
          "a": [
            ":q! i Enter",
            "Ctrl+C",
            "Alt+F4"
          ],
          "ok": 0
        },
        {
          "q": "Co pokaże diff -u a b?",
          "a": [
            "Różnice między plikami",
            "Rozmiar plików",
            "Usunie b"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-proc",
      "title": "Procesy",
      "lessons": [
        {
          "title": "Podejrzeć i zatrzymać",
          "blocks": [
            {
              "p": "Każdy uruchomiony program to <b>proces</b> z własnym numerem (PID)."
            },
            {
              "cmd": "htop",
              "note": "Żywa lista procesów: F6 sortowanie, F9 zabij, q wyjście. Jeśli brak: sudo pacman -S htop"
            },
            {
              "cmd": "ps aux | grep firefox",
              "note": "Znajdź proces i jego PID."
            },
            {
              "table": {
                "head": [
                  "Polecenie",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>kill PID</code>",
                    "Grzecznie poproś o zakończenie (sygnał TERM)"
                  ],
                  [
                    "<code>kill -9 PID</code>",
                    "Zabij bez gadania (KILL), jeśli zawiesił się na amen"
                  ],
                  [
                    "<code>pkill firefox</code>",
                    "Zakończ po nazwie"
                  ],
                  [
                    "<code>xkill</code> / <code>kill</code> w KRunnerze",
                    "Kliknij zawieszone okno (X11 i KDE)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Tło i pierwszy plan",
          "blocks": [
            {
              "ul": [
                "<code>polecenie &</code> — uruchom w tle i dalej pracuj w terminalu.",
                "<kbd>Ctrl</kbd>+<kbd>Z</kbd> — wstrzymaj bieżące polecenie.",
                "<code>jobs</code> — lista zadań w tle, <code>bg</code> — kontynuuj w tle, <code>fg</code> — przywróć na pierwszy plan.",
                "<code>nohup polecenie &</code> — przeżyje nawet zamknięcie terminala."
              ]
            },
            {
              "cmd": "free -h",
              "note": "Ile pamięci jest zajęte. Kolumna available to to, co naprawdę wolne."
            },
            {
              "cmd": "uptime",
              "note": "Jak długo komputer działa i średnie obciążenie."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co to jest PID?",
          "a": [
            "Numer procesu",
            "Hasło administratora",
            "Typ pliku"
          ],
          "ok": 0
        },
        {
          "q": "Kiedy użyć kill -9?",
          "a": [
            "Gdy proces zawisł i nie reaguje na zwykły kill",
            "Zawsze zamiast kill",
            "Żeby zrestartować PC"
          ],
          "ok": 0
        },
        {
          "q": "Co robi Ctrl+Z w terminalu?",
          "a": [
            "Wstrzymuje polecenie",
            "Cofa ostatnią czynność",
            "Zamyka terminal"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-systemd",
      "title": "Usługi systemd",
      "lessons": [
        {
          "title": "systemctl",
          "blocks": [
            {
              "p": "<b>systemd</b> uruchamia system i pilnuje <b>usług</b>: sieci, dźwięku, Bluetootha, ekranu logowania. Zarządzasz nimi przez <code>systemctl</code>:"
            },
            {
              "table": {
                "head": [
                  "Polecenie",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>systemctl status nazwa</code>",
                    "Czy usługa działa i ostatnie linie jej logu"
                  ],
                  [
                    "<code>sudo systemctl start / stop nazwa</code>",
                    "Uruchom / zatrzymaj teraz"
                  ],
                  [
                    "<code>sudo systemctl restart nazwa</code>",
                    "Uruchom ponownie"
                  ],
                  [
                    "<code>sudo systemctl enable nazwa</code>",
                    "Uruchamiaj przy starcie (<code>--now</code> — i od razu)"
                  ],
                  [
                    "<code>sudo systemctl disable nazwa</code>",
                    "Usuń z autostartu"
                  ],
                  [
                    "<code>systemctl list-units --type=service</code>",
                    "Wszystkie działające usługi"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo systemctl enable --now bluetooth"
            },
            {
              "p": "Są też usługi <b>użytkownika</b>, działające jako ty: <code>systemctl --user status pipewire</code>."
            }
          ]
        },
        {
          "title": "Logi i timery",
          "blocks": [
            {
              "cmd": "journalctl -u NetworkManager -b",
              "note": "Log jednej usługi od bieżącego uruchomienia."
            },
            {
              "cmd": "journalctl -f",
              "note": "Oglądaj log na żywo (wyjście: Ctrl+C)."
            },
            {
              "cmd": "systemctl list-timers"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak włączyć usługę w autostarcie i od razu ją uruchomić?",
          "a": [
            "sudo systemctl enable --now nazwa",
            "sudo systemctl start nazwa",
            "systemctl status nazwa"
          ],
          "ok": 0
        },
        {
          "q": "Jak zobaczyć log jednej usługi?",
          "a": [
            "journalctl -u nazwa",
            "cat nazwa",
            "pacman -Qi nazwa"
          ],
          "ok": 0
        },
        {
          "q": "Czym są timery systemd?",
          "a": [
            "Uruchamianiem usług według harmonogramu",
            "Zegarem na panelu",
            "Stoperem w terminalu"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-disks",
      "title": "Dyski i miejsce",
      "lessons": [
        {
          "title": "Jakie dyski i gdzie miejsce",
          "blocks": [
            {
              "cmd": "lsblk -f",
              "note": "Wszystkie dyski i partycje: system plików, etykieta, UUID, gdzie zamontowane."
            },
            {
              "cmd": "df -h",
              "note": "Ile wolnego miejsca na każdej partycji."
            },
            {
              "cmd": "du -sh ~/.cache",
              "note": "Ile waży folder."
            },
            {
              "cmd": "sudo pacman -S ncdu && ncdu ~",
              "note": "Interaktywnie: strzałkami chodzisz po folderach i widzisz, co zjadło miejsce."
            },
            {
              "warn": "Na Btrfs <code>df</code> czasem kłamie przez migawki i kompresję. Dokładny obraz: <code>sudo btrfs filesystem usage /</code>."
            }
          ]
        },
        {
          "title": "Zamontować dysk na stałe",
          "blocks": [
            {
              "p": "Pendrive’y montują się same. Drugi dysk wewnętrzny można montować przy każdym starcie: wpisuje się go do <code>/etc/fstab</code> po <b>UUID</b> (nazwy typu sdb mogą się zmieniać, UUID nigdy)."
            },
            {
              "cmd": "sudo mkdir -p /mnt/data && sudo mount /dev/sdb1 /mnt/data",
              "note": "Zamontuj ręcznie raz. Odmontuj: sudo umount /mnt/data"
            },
            {
              "p": "Linijka do fstab (UUID weź z <code>lsblk -f</code>):"
            },
            {
              "cmd": "UUID=xxxx-xxxx  /mnt/data  ext4  defaults,nofail  0 2",
              "note": "nofail — system się uruchomi, nawet jeśli dysku nie ma."
            },
            {
              "cmd": "sudo mount -a",
              "note": "Sprawdź fstab bez restartu: brak błędów oznacza, że wszystko się zamontuje."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Które polecenie pokazuje wolne miejsce na partycjach?",
          "a": [
            "df -h",
            "ls -l",
            "free -h"
          ],
          "ok": 0
        },
        {
          "q": "Dlaczego w fstab lepiej pisać UUID niż /dev/sdb1?",
          "a": [
            "Nazwy sdX mogą się zmieniać, UUID jest stały",
            "UUID jest krótszy",
            "Tak jest szybciej"
          ],
          "ok": 0
        },
        {
          "q": "Co robi opcja nofail?",
          "a": [
            "System się uruchomi, nawet jeśli dysku nie ma",
            "Dysk nigdy się nie zepsuje",
            "Wyłącza sprawdzanie dysku na zawsze"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-users",
      "title": "Użytkownicy, grupy, uprawnienia",
      "lessons": [
        {
          "title": "Użytkownicy i grupy",
          "blocks": [
            {
              "cmd": "sudo useradd -m -G wheel -s /bin/bash sister && sudo passwd sister",
              "note": "Nowy użytkownik z folderem domowym i prawem do sudo (grupa wheel)."
            },
            {
              "cmd": "groups",
              "note": "W jakich grupach jesteś."
            },
            {
              "cmd": "sudo usermod -aG docker $USER",
              "note": "Dodaj siebie do grupy. -a jest konieczne, inaczej wypadniesz z pozostałych grup! Zmiany po ponownym zalogowaniu."
            },
            {
              "p": "Grupy dają dostęp do urządzeń i funkcji: <code>wheel</code> — sudo, <code>libvirt</code> — maszyny wirtualne, <code>docker</code> — Docker."
            }
          ]
        },
        {
          "title": "chmod liczbami i chown",
          "blocks": [
            {
              "p": "Uprawnienia można zapisać cyframi: r=4, w=2, x=1, sumowane dla właściciela, grupy i pozostałych."
            },
            {
              "table": {
                "head": [
                  "Liczba",
                  "Uprawnienia",
                  "Do czego"
                ],
                "rows": [
                  [
                    "<code>755</code>",
                    "rwxr-xr-x",
                    "Skrypty i foldery"
                  ],
                  [
                    "<code>644</code>",
                    "rw-r--r--",
                    "Zwykłe pliki"
                  ],
                  [
                    "<code>600</code>",
                    "rw-------",
                    "Sekrety: klucze SSH, hasła"
                  ],
                  [
                    "<code>700</code>",
                    "rwx------",
                    "Prywatny folder"
                  ]
                ]
              }
            },
            {
              "cmd": "chmod 600 ~/.ssh/id_ed25519"
            },
            {
              "cmd": "sudo chown -R $USER:$USER ~/Games",
              "note": "Odzyskaj folder, który przypadkiem utworzyłeś(-aś) przez sudo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co znaczą uprawnienia 644?",
          "a": [
            "Właściciel czyta i pisze, pozostali tylko czytają",
            "Wszyscy mogą wszystko",
            "Nikt nic"
          ],
          "ok": 0
        },
        {
          "q": "Dlaczego usermod potrzebuje -a razem z -G?",
          "a": [
            "Bez -a wypadniesz z pozostałych grup",
            "To przyspiesza polecenie",
            "Bez -a użytkownik zostanie usunięty"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-net",
      "title": "Sieć od środka",
      "lessons": [
        {
          "title": "Diagnostyka",
          "blocks": [
            {
              "cmd": "ip -br a",
              "note": "Interfejsy sieciowe i ich adresy IP, w skrócie."
            },
            {
              "cmd": "ping -c 4 archlinux.org",
              "note": "Czy jest łączność. Jeśli IP odpowiada (ping 1.1.1.1), a nazwa nie — problem z DNS."
            },
            {
              "cmd": "ip route",
              "note": "Przez który router idzie internet (linia default)."
            },
            {
              "cmd": "sudo ss -tulpn",
              "note": "Które programy nasłuchują na portach twojego komputera."
            },
            {
              "cmd": "resolvectl status",
              "note": "Jakie serwery DNS są używane."
            }
          ]
        },
        {
          "title": "Pobieranie z terminala",
          "blocks": [
            {
              "cmd": "curl -LO https://example.com/file.iso",
              "note": "-L podążaj za przekierowaniami, -O zapisz pod oryginalną nazwą."
            },
            {
              "cmd": "curl -s ifconfig.me",
              "note": "Twój zewnętrzny adres IP."
            },
            {
              "cmd": "sha256sum file.iso",
              "note": "Suma kontrolna: porównaj z tą na stronie. Zgadza się — plik jest cały."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "ping 1.1.1.1 działa, a ping archlinux.org nie. Gdzie problem?",
          "a": [
            "W DNS",
            "Spaliła się karta sieciowa",
            "Trzeba przeinstalować system"
          ],
          "ok": 0
        },
        {
          "q": "Jak zobaczyć, które programy nasłuchują na portach?",
          "a": [
            "sudo ss -tulpn",
            "ls /ports",
            "pacman -Q"
          ],
          "ok": 0
        },
        {
          "q": "Po co sha256sum po pobraniu?",
          "a": [
            "Sprawdzić, czy plik nie jest uszkodzony ani podmieniony",
            "Przyspieszyć pobieranie",
            "Rozpakować plik"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-ssh",
      "title": "SSH: inne komputery",
      "lessons": [
        {
          "title": "Połączenie i klucze",
          "blocks": [
            {
              "p": "<b>SSH</b> to bezpieczny terminal na innym komputerze: serwerze, Raspberry Pi, drugim PC."
            },
            {
              "cmd": "ssh user@192.168.1.50"
            },
            {
              "p": "Hasło za każdym razem jest niewygodne i mniej bezpieczne. Zrób parę kluczy: prywatny zostaje u ciebie, publiczny idzie na serwer."
            },
            {
              "cmd": "ssh-keygen -t ed25519",
              "note": "Na pytania można wciskać Enter. Hasło do klucza (passphrase) to dobry pomysł."
            },
            {
              "cmd": "ssh-copy-id user@192.168.1.50",
              "note": "Wyślij klucz publiczny na serwer. Potem logowanie bez hasła."
            },
            {
              "warn": "Plik <code>~/.ssh/id_ed25519</code> bez .pub to twój klucz prywatny. Nikomu go nie wysyłaj, tak jak hasła."
            }
          ]
        },
        {
          "title": "Pliki i wygoda",
          "blocks": [
            {
              "cmd": "scp photo.png user@192.168.1.50:~/",
              "note": "Skopiuj plik na serwer."
            },
            {
              "cmd": "rsync -avP ~/Music/ user@192.168.1.50:~/Music/",
              "note": "Synchronizuj folder: kolejnym razem wysyłane są tylko zmiany."
            },
            {
              "p": "Żeby nie wpisywać adresów, utwórz plik <code>~/.ssh/config</code>:"
            },
            {
              "cmd": "Host pi\n    HostName 192.168.1.50\n    User student",
              "note": "Teraz wystarczy ssh pi."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Który klucz można dać serwerowi?",
          "a": [
            "Publiczny (.pub)",
            "Prywatny (bez .pub)",
            "Oba"
          ],
          "ok": 0
        },
        {
          "q": "Czym skopiować plik na inny komputer przez SSH?",
          "a": [
            "scp",
            "cp",
            "mv"
          ],
          "ok": 0
        },
        {
          "q": "Po co ~/.ssh/config?",
          "a": [
            "Krótkie nazwy i ustawienia dla serwerów",
            "Przechowywanie haseł otwartym tekstem",
            "Włączenie serwera SSH"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-pacman",
      "title": "pacman dla dorosłych",
      "lessons": [
        {
          "title": "Wszystko o pakietach",
          "blocks": [
            {
              "table": {
                "head": [
                  "Polecenie",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>pacman -Qi nazwa</code>",
                    "Szczegóły zainstalowanego pakietu (wersja, rozmiar, zależności)"
                  ],
                  [
                    "<code>pacman -Ql nazwa</code>",
                    "Jakie pliki zainstalował pakiet"
                  ],
                  [
                    "<code>pacman -Qe</code>",
                    "Co zainstalowałeś(-aś) sam(a), bez zależności"
                  ],
                  [
                    "<code>pacman -Qdt</code>",
                    "Sieroty: zależności, których nikt już nie potrzebuje"
                  ],
                  [
                    "<code>pactree nazwa</code>",
                    "Drzewo zależności (pakiet pacman-contrib)"
                  ],
                  [
                    "<code>expac -H M '%m\\t%n' | sort -h | tail</code>",
                    "Najcięższe pakiety (pakiet expac)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Cofnięcie i blokada",
          "blocks": [
            {
              "p": "Nowa wersja programu się zepsuła? Stara leży w pamięci podręcznej i można ją zainstalować z powrotem:"
            },
            {
              "cmd": "ls /var/cache/pacman/pkg/ | grep firefox"
            },
            {
              "cmd": "sudo pacman -U /var/cache/pacman/pkg/firefox-WERSJA-x86_64.pkg.tar.zst"
            },
            {
              "p": "Żeby pacman na razie nie aktualizował tego pakietu, dopisz go w <code>/etc/pacman.conf</code> linią <code>IgnorePkg = firefox</code>. Pamiętaj, by potem usunąć: długie trzymanie starych wersji w Archu jest ryzykowne."
            },
            {
              "cmd": "sudo pacdiff",
              "note": "Ogarnij pliki .pacnew: porównaj nowy wzór konfiguracji ze swoim i zdecyduj, co zostawić."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak zobaczyć pliki zainstalowane przez pakiet?",
          "a": [
            "pacman -Ql nazwa",
            "pacman -Ss nazwa",
            "pacman -R nazwa"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie leżą stare wersje pakietów do cofnięcia?",
          "a": [
            "/var/cache/pacman/pkg",
            "/tmp",
            "~/Downloads"
          ],
          "ok": 0
        },
        {
          "q": "Co robi pacdiff?",
          "a": [
            "Pomaga ogarnąć pliki .pacnew",
            "Usuwa pacmana",
            "Porównuje dwa systemy"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-aur",
      "title": "AUR własnymi rękami",
      "lessons": [
        {
          "title": "Budowanie bez pomocnika",
          "blocks": [
            {
              "p": "yay robi to za ciebie, ale warto rozumieć, co się dzieje. Pakiet w AUR to nie program, tylko <b>przepis</b>: plik PKGBUILD, według którego program budowany jest u ciebie."
            },
            {
              "cmd": "sudo pacman -S --needed base-devel git"
            },
            {
              "cmd": "git clone https://aur.archlinux.org/yay-bin.git && cd yay-bin"
            },
            {
              "cmd": "less PKGBUILD",
              "note": "Najpierw czytamy przepis! Patrz na source (skąd pobiera) i na polecenia w package()."
            },
            {
              "cmd": "makepkg -si",
              "note": "Zbuduj i zainstaluj (z zależnościami). Nigdy nie uruchamiaj makepkg przez sudo."
            }
          ]
        },
        {
          "title": "Jak nie wpaść",
          "blocks": [
            {
              "ul": [
                "Patrz na liczbę głosów i popularność na aur.archlinux.org.",
                "Sprawdź datę ostatniej aktualizacji i komentarze: tam pisze się o problemach.",
                "W PKGBUILD podejrzane jest wszystko, co pobiera pliki z dziwnych stron albo robi <code>curl … | sh</code>.",
                "Przy aktualizacji yay pokazuje diff przepisu. Czytaj go, zwłaszcza przy mało znanych pakietach."
              ]
            },
            {
              "cmd": "yay -Sua",
              "note": "Zaktualizuj tylko pakiety z AUR."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Czym jest PKGBUILD?",
          "a": [
            "Przepisem na zbudowanie pakietu",
            "Gotowym programem",
            "Logami pacmana"
          ],
          "ok": 0
        },
        {
          "q": "Czy można uruchamiać makepkg przez sudo?",
          "a": [
            "Nie, makepkg uruchamia zwykły użytkownik",
            "Tak, tak trzeba",
            "Tylko w piątki"
          ],
          "ok": 0
        },
        {
          "q": "Co jest podejrzane w PKGBUILD?",
          "a": [
            "Pobieranie z dziwnych stron i curl | sh",
            "Komentarze",
            "Pole pkgver"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-archive",
      "title": "Archiwa i kompresja",
      "lessons": [
        {
          "title": "tar i przyjaciele",
          "blocks": [
            {
              "p": "<b>tar</b> skleja wiele plików w jeden, a kompresują go gzip, xz albo zstd. Zapamiętaj litery: <b>c</b> utwórz, <b>x</b> rozpakuj, <b>t</b> pokaż, <b>f</b> plik, <b>v</b> szczegółowo."
            },
            {
              "cmd": "tar -czf backup.tar.gz ~/Documents",
              "note": "Spakuj z gzip."
            },
            {
              "cmd": "tar --zstd -cf backup.tar.zst ~/Documents",
              "note": "zstd: szybszy i zwykle lepiej kompresuje. Nim skompresowane są też pakiety Archa."
            },
            {
              "cmd": "tar -xf backup.tar.gz -C ~/restore",
              "note": "Rozpakuj do folderu (tar sam rozpozna kompresję)."
            },
            {
              "cmd": "tar -tf backup.tar.gz | head",
              "note": "Zobacz, co jest w środku, bez rozpakowywania."
            }
          ]
        },
        {
          "title": "zip, 7z i rar",
          "blocks": [
            {
              "cmd": "zip -r photos.zip ~/Pictures",
              "note": "zip rozumie każdy system — wygodnie wysłać znajomym na Windowsie."
            },
            {
              "cmd": "unzip photos.zip -d photos"
            },
            {
              "cmd": "sudo pacman -S 7zip && 7z x archive.7z",
              "note": "7z rozpakuje prawie wszystko, także .rar."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Która litera w tar oznacza „rozpakuj”?",
          "a": [
            "x",
            "c",
            "z"
          ],
          "ok": 0
        },
        {
          "q": "Jak zobaczyć zawartość archiwum bez rozpakowywania?",
          "a": [
            "tar -tf archiwum",
            "tar -xf archiwum",
            "cat archiwum"
          ],
          "ok": 0
        },
        {
          "q": "Jaki format najwygodniej wysłać znajomemu na Windowsie?",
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
      "title": "Własne skrypty",
      "lessons": [
        {
          "title": "Pierwszy skrypt",
          "blocks": [
            {
              "p": "Skrypt to plik tekstowy z poleceniami. Pierwsza linia (<b>shebang</b>) mówi, czym go uruchamiać:"
            },
            {
              "cmd": "#!/bin/bash\nset -euo pipefail\nname=${1:-przyjacielu}\necho \"Cześć, $name! Dziś jest $(date +%A)\"",
              "note": "set -euo pipefail: zatrzymaj się przy pierwszym błędzie. $1 to pierwszy argument, :-przyjacielu — wartość domyślna. $(…) wstawia wynik polecenia."
            }
          ]
        },
        {
          "title": "Warunki i pętle",
          "blocks": [
            {
              "cmd": "if [ -f ~/.bashrc ]; then\n  echo \"bashrc jest\"\nelse\n  echo \"brak bashrc\"\nfi",
              "note": "-f plik istnieje, -d folder, -z pusty napis. Spacje wewnątrz [ ] są obowiązkowe!"
            },
            {
              "cmd": "for f in ~/Pictures/*.png; do\n  echo \"Znalazłam: $f\"\ndone"
            },
            {
              "p": "Przykład z życia: zmień nazwy wszystkich zrzutów ekranu, dodając datę:"
            },
            {
              "cmd": "for f in Screenshot*.png; do mv -- \"$f\" \"$(date +%F)-$f\"; done"
            },
            {
              "tip": "Sprawdzaj skrypty programem <b>shellcheck</b> (<code>sudo pacman -S shellcheck</code>): znajdzie błędy, które inaczej wyskoczą w najgorszym momencie."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co to jest shebang?",
          "a": [
            "Pierwsza linia #!, która mówi, czym uruchomić skrypt",
            "Błąd basha",
            "Komentarz na końcu"
          ],
          "ok": 0
        },
        {
          "q": "Co przechowuje $1?",
          "a": [
            "Pierwszy argument skryptu",
            "Cenę skryptu",
            "Numer linii"
          ],
          "ok": 0
        },
        {
          "q": "Co robi set -e?",
          "a": [
            "Zatrzymuje skrypt przy pierwszym błędzie",
            "Włącza emoji",
            "Usuwa zmienne"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-boot",
      "title": "Jak uruchamia się Linux",
      "lessons": [
        {
          "title": "Łańcuch rozruchu",
          "blocks": [
            {
              "ol": [
                "<b>UEFI</b> (firmware płyty) znajduje partycję EFI i uruchamia z niej bootloader.",
                "<b>initramfs</b> to mały tymczasowy system: ma sterowniki, by znaleźć i zamontować prawdziwą partycję główną (Btrfs, szyfrowanie, NVMe).",
                "Jądro uruchamia <b>systemd</b> (PID 1), a ten — wszystkie usługi i ekran logowania."
              ]
            },
            {
              "cmd": "systemd-analyze",
              "note": "Ile trwał każdy etap rozruchu."
            },
            {
              "cmd": "systemd-analyze blame | head",
              "note": "Które usługi uruchamiają się najdłużej."
            }
          ]
        },
        {
          "title": "Parametry jądra i initramfs",
          "blocks": [
            {
              "p": "Parametry jądra ustawia się w pliku <code>/etc/kernel/cmdline</code>. Po zmianie odśwież menu startowe:"
            },
            {
              "p": "Zapasowy GRUB ma własne ustawienia: <code>/etc/default/grub</code>, potem <code>sudo grub-mkconfig -o /boot/grub/grub.cfg</code>."
            },
            {
              "cmd": "cat /proc/cmdline",
              "note": "Z jakimi parametrami jądro jest uruchomione teraz."
            },
            {
              "p": "Skład initramfs ustawia się w <code>/etc/mkinitcpio.conf</code> (linie MODULES i HOOKS). Po zmianie przebuduj:"
            },
            {
              "cmd": "sudo mkinitcpio -P"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Czym jest initramfs?",
          "a": [
            "Małym tymczasowym systemem, który montuje prawdziwy korzeń",
            "Plikiem wymiany",
            "Menu startowe"
          ],
          "ok": 0
        },
        {
          "q": "Co uruchamia się jako pierwszy proces (PID 1)?",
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
      "title": "Jądro i moduły",
      "lessons": [
        {
          "title": "Jądra i moduły",
          "blocks": [
            {
              "cmd": "uname -r",
              "note": "Wersja bieżącego jądra."
            },
            {
              "cmd": "sudo pacman -S linux-lts linux-lts-headers",
              "note": "Zapasowe jądro: jeśli nowe coś zepsuje, uruchomisz LTS."
            },
            {
              "cmd": "lsmod | head",
              "note": "Załadowane moduły (sterowniki)."
            },
            {
              "cmd": "modinfo btusb",
              "note": "Co to za moduł i jakie ma parametry."
            }
          ]
        },
        {
          "title": "Czarna lista, DKMS, sysctl",
          "blocks": [
            {
              "p": "Moduł przeszkadza (np. wadliwy sterownik kamerki)? Zablokuj go:"
            },
            {
              "cmd": "echo 'blacklist uvcvideo' | sudo tee /etc/modprobe.d/no-webcam.conf"
            },
            {
              "p": "<b>DKMS</b> przebudowuje zewnętrzne moduły (np. nvidia-580xx) pod każde nowe jądro. Do tego potrzebne są nagłówki: <code>linux-headers</code> dla każdego zainstalowanego jądra."
            },
            {
              "cmd": "dkms status"
            },
            {
              "p": "<b>sysctl</b> zmienia parametry jądra w locie. Stałe — w plikach <code>/etc/sysctl.d/*.conf</code>:"
            },
            {
              "cmd": "sysctl vm.swappiness"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Po co trzymać linux-lts obok linux?",
          "a": [
            "Zapasowe jądro, gdy nowe coś zepsuje",
            "Żeby gry szły szybciej",
            "To wymagane dla Wi-Fi"
          ],
          "ok": 0
        },
        {
          "q": "Co robi DKMS?",
          "a": [
            "Przebudowuje zewnętrzne moduły pod nowe jądro",
            "Usuwa stare jądra",
            "Aktualizuje BIOS"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie trzymać stałe ustawienia sysctl?",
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
      "title": "Btrfs na poważnie",
      "lessons": [
        {
          "title": "Podwoluminy i migawki",
          "blocks": [
            {
              "cmd": "sudo btrfs subvolume list /"
            },
            {
              "cmd": "sudo snapper -c root list",
              "note": "Migawki systemu. Działają na zasadzie kopiowania przy zapisie: prawie nie zajmują miejsca, dopóki pliki się nie zmieniają."
            },
            {
              "cmd": "sudo snapper -c root create -d \"przed eksperymentem\"",
              "note": "Ręczna migawka przed ryzykownymi zmianami."
            },
            {
              "cmd": "sudo snapper -c root status 41..42",
              "note": "Co się zmieniło między dwiema migawkami."
            }
          ]
        },
        {
          "title": "Kompresja i zdrowie",
          "blocks": [
            {
              "cmd": "sudo pacman -S compsize && sudo compsize /usr",
              "note": "Ile naprawdę oszczędza kompresja."
            },
            {
              "cmd": "sudo btrfs filesystem usage /",
              "note": "Dokładny obraz miejsca (df na Btrfs kłamie)."
            },
            {
              "cmd": "sudo btrfs scrub start / && sudo btrfs scrub status /",
              "note": "Sprawdź wszystkie dane po sumach kontrolnych. Warto raz w miesiącu."
            },
            {
              "warn": "<code>btrfs check --repair</code> to ostateczność, tylko na radę znających się ludzi i z kopią zapasową. Można nim pogorszyć sprawę."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Dlaczego cofnięcie systemu nie rusza plików w home?",
          "a": [
            "home to osobny podwolumin @home",
            "Snapper nie umie cofać",
            "Pliki w home są tylko do odczytu"
          ],
          "ok": 0
        },
        {
          "q": "Czym sprawdzić dane Btrfs po sumach kontrolnych?",
          "a": [
            "btrfs scrub",
            "fsck.vfat",
            "rm -rf"
          ],
          "ok": 0
        },
        {
          "q": "Czy migawki zastępują kopię zapasową?",
          "a": [
            "Nie, migawki są na tym samym dysku",
            "Tak, całkowicie",
            "Tylko na SSD"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-units",
      "title": "Własne usługi i timery",
      "lessons": [
        {
          "title": "Własna usługa",
          "blocks": [
            {
              "p": "Usługę opisuje plik <b>unit</b>. Własne systemowe kładzie się w <code>/etc/systemd/system/</code>, użytkownika — w <code>~/.config/systemd/user/</code>."
            },
            {
              "cmd": "[Unit]\nDescription=Mój bot\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nExecStart=/home/student/bot/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=default.target",
              "note": "~/.config/systemd/user/bot.service — bot, który restartuje się po awarii."
            },
            {
              "cmd": "systemctl --user daemon-reload && systemctl --user enable --now bot"
            },
            {
              "cmd": "loginctl enable-linger $USER",
              "note": "Żeby usługi użytkownika działały, nawet gdy nie jesteś zalogowany(-a)."
            }
          ]
        },
        {
          "title": "Poprawki i timery",
          "blocks": [
            {
              "p": "Systemowych plików unit nie edytuje się bezpośrednio (aktualizacja je nadpisze). Zamiast tego robi się <b>drop-in</b>:"
            },
            {
              "cmd": "sudo systemctl edit sddm",
              "note": "Otworzy edytor pliku-dodatku. Wszystko, co tam napiszesz, przetrwa aktualizacje."
            },
            {
              "p": "Timer to para .timer i .service o tej samej nazwie:"
            },
            {
              "cmd": "[Timer]\nOnCalendar=daily\nPersistent=true\n\n[Install]\nWantedBy=timers.target",
              "note": "backup.timer: raz dziennie uruchamia backup.service. Persistent — nadrobi pominięte uruchomienie, jeśli PC był wyłączony."
            },
            {
              "cmd": "systemd-analyze calendar \"Mon *-*-* 10:00\"",
              "note": "Sprawdź harmonogram: kiedy zadziała następnym razem."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Gdzie trzymać własne usługi użytkownika?",
          "a": [
            "~/.config/systemd/user/",
            "/boot",
            "/tmp"
          ],
          "ok": 0
        },
        {
          "q": "Jak poprawnie zmienić usługę systemową?",
          "a": [
            "sudo systemctl edit nazwa (drop-in)",
            "Edytować plik w /usr/lib/systemd bezpośrednio",
            "Nijak"
          ],
          "ok": 0
        },
        {
          "q": "Co robi Persistent=true w timerze?",
          "a": [
            "Nadrabia pominięte uruchomienie",
            "Zabrania zatrzymania",
            "Uruchamia co sekundę"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-net",
      "title": "Sieć od podszewki",
      "lessons": [
        {
          "title": "Połączenia i DNS",
          "blocks": [
            {
              "cmd": "nmcli connection show"
            },
            {
              "cmd": "nmcli connection modify \"Moja sieć\" ipv4.dns \"1.1.1.1 9.9.9.9\" ipv4.ignore-auto-dns yes",
              "note": "Własny DNS dla jednej sieci. Zastosuj: nmcli connection up \"Moja sieć\"."
            },
            {
              "p": "<code>/etc/hosts</code> to lokalna „książka telefoniczna”: nazwa → IP. Wygodne dla domowych serwerów:"
            },
            {
              "cmd": "192.168.1.50  pi.home",
              "note": "Linia w /etc/hosts. Teraz ssh student@pi.home."
            }
          ]
        },
        {
          "title": "Zapora i VPN",
          "blocks": [
            {
              "cmd": "sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp",
              "note": "SSH tylko z sieci domowej."
            },
            {
              "cmd": "sudo ufw status numbered",
              "note": "Reguły z numerami; usuń: sudo ufw delete N."
            },
            {
              "p": "<b>VPN szczerze:</b> zwykły <b>WireGuard</b> jest wbudowany w jądro i bardzo szybki, ale w Rosji (tak jak OpenVPN) często jest blokowany: blokady rozpoznają sam protokół. Działa tam, gdzie go nie blokują, np. do łączenia się z własnym serwerem w domu. Konfiguracja trafia do <code>/etc/wireguard/wg0.conf</code>:"
            },
            {
              "cmd": "sudo pacman -S wireguard-tools && sudo wg-quick up wg0",
              "note": "Rozłącz: sudo wg-quick down wg0."
            },
            {
              "p": "Jeśli WireGuard się nie łączy, potrzebny jest protokół z maskowaniem. <b>AmneziaWG</b> to fork WireGuarda, który ukrywa rozpoznawalne pakiety. Najprościej przez aplikację <b>AmneziaVPN</b> z AUR: wklejasz klucz lub konfigurację od swojego dostawcy VPN (albo własnego serwera z Amnezią) i klikasz Połącz:"
            },
            {
              "cmd": "yay -S amneziavpn-bin",
              "note": "Do terminala jest amneziawg-tools + amneziawg-dkms (AUR): konfiguracja w /etc/amnezia/amneziawg/awg0.conf, uruchomienie: sudo awg-quick up awg0."
            },
            {
              "p": "Jeśli dostawca daje <b>subskrypcję VLESS / Reality</b> (link vless://… albo adres subskrypcji), potrzebny jest klient do niej: <b>Throne</b> (dawniej NekoRay) albo <b>Hiddify</b>. Oba są w AUR, wklejasz link i gotowe:"
            },
            {
              "cmd": "yay -S throne-bin",
              "note": "Albo yay -S hiddify. Pakiety z AUR robią ludzie, nie Arch: sprawdzaj, co instalujesz, i bierz klucze tylko od swojego dostawcy."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Do czego służy /etc/hosts?",
          "a": [
            "Lokalne przypisanie nazw do adresów IP",
            "Przechowywanie haseł Wi-Fi",
            "Lista pakietów"
          ],
          "ok": 0
        },
        {
          "q": "Jak pozwolić na SSH tylko z sieci domowej?",
          "a": [
            "ufw allow from 192.168.1.0/24 to any port 22",
            "ufw disable",
            "ufw allow 22 dla wszystkich"
          ],
          "ok": 0
        },
        {
          "q": "WireGuard nie łączy się przez blokady. Co spróbować?",
          "a": [
            "AmneziaWG (aplikacja AmneziaVPN) albo klient VLESS/Reality",
            "Przeinstalować jądro",
            "Wyłączyć zaporę"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-sshd",
      "title": "Własny serwer SSH",
      "lessons": [
        {
          "title": "Dokręcamy śruby",
          "blocks": [
            {
              "cmd": "sudo pacman -S openssh && sudo systemctl enable --now sshd"
            },
            {
              "cmd": "PermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no",
              "note": "Tylko klucze, żadnego roota. Najpierw upewnij się, że logowanie kluczem działa!"
            },
            {
              "cmd": "sudo sshd -t && sudo systemctl reload sshd",
              "note": "sshd -t sprawdza konfigurację. Błąd w niej może odciąć ci dostęp."
            },
            {
              "warn": "Edytujesz SSH na zdalnym serwerze? Trzymaj otwartą drugą sesję, dopóki nie sprawdzisz nowego logowania. Inaczej możesz zamknąć się na zewnątrz."
            }
          ]
        },
        {
          "title": "Tunele",
          "blocks": [
            {
              "cmd": "ssh -L 8080:localhost:80 user@server",
              "note": "Panel WWW serwera (port 80) otworzy się u ciebie na localhost:8080. Nic nie trzeba wystawiać do internetu."
            },
            {
              "cmd": "ssh -D 1080 user@server",
              "note": "Proxy SOCKS przez serwer."
            },
            {
              "cmd": "sudo journalctl -u sshd | grep -i failed | tail",
              "note": "Kto próbował zgadnąć hasło."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co zrobić przed PasswordAuthentication no?",
          "a": [
            "Upewnić się, że logowanie kluczem działa",
            "Usunąć klucze",
            "Wyłączyć zaporę"
          ],
          "ok": 0
        },
        {
          "q": "Jak sprawdzić konfigurację sshd pod kątem błędów?",
          "a": [
            "sudo sshd -t",
            "ssh -v",
            "cat sshd"
          ],
          "ok": 0
        },
        {
          "q": "Co robi ssh -L 8080:localhost:80?",
          "a": [
            "Przekierowuje port serwera do ciebie",
            "Otwiera port do internetu",
            "Usuwa port 80"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-perf",
      "title": "Wydajność",
      "lessons": [
        {
          "title": "Znaleźć wąskie gardło",
          "blocks": [
            {
              "table": {
                "head": [
                  "Narzędzie",
                  "Co pokazuje"
                ],
                "rows": [
                  [
                    "<code>btop</code>",
                    "Wszystko naraz, ładnie: CPU, pamięć, dyski, sieć, procesy"
                  ],
                  [
                    "<code>sudo iotop</code>",
                    "Kto obciąża dysk"
                  ],
                  [
                    "<code>free -h</code>",
                    "Pamięć i swap"
                  ],
                  [
                    "<code>sensors</code>",
                    "Temperatury (pakiet lm_sensors)"
                  ],
                  [
                    "<code>nvtop</code>",
                    "Obciążenie karty graficznej"
                  ],
                  [
                    "<code>journalctl -k -p 4</code>",
                    "Ostrzeżenia jądra: przegrzanie, błędy dysków"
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
          "title": "Pamięć i procesor",
          "blocks": [
            {
              "p": "<b>zram</b> to skompresowany swap prosto w pamięci: przy braku RAM system zwalnia o wiele mniej niż ze swapem na dysku."
            },
            {
              "cmd": "zramctl",
              "note": "Czy jest zram. Konfiguracja: pakiet zram-generator i /etc/systemd/zram-generator.conf."
            },
            {
              "p": "<b>Governor</b> decyduje, jak szybko procesor podnosi taktowanie:"
            },
            {
              "cmd": "cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor"
            },
            {
              "cmd": "powerprofilesctl set performance",
              "note": "Profil wydajności (albo balanced / power-saver). Wygodne przed grą; na laptopie kosztuje baterię."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Czym jest zram?",
          "a": [
            "Skompresowanym swapem w pamięci RAM",
            "Nowym rodzajem SSD",
            "Sterownikiem karty graficznej"
          ],
          "ok": 0
        },
        {
          "q": "Czym sprawdzić, kto obciąża dysk?",
          "a": [
            "iotop",
            "ping",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "Co zrobić przed tweakami wydajności?",
          "a": [
            "Zmierzyć, gdzie jest wąskie gardło",
            "Od razu zmieniać wszystko",
            "Przeinstalować system"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-gpu",
      "title": "Grafika: Wayland, X11, sterowniki",
      "lessons": [
        {
          "title": "Kto rysuje obraz",
          "blocks": [
            {
              "cmd": "echo $XDG_SESSION_TYPE",
              "note": "wayland albo x11: na czym działa sesja."
            },
            {
              "cmd": "sudo pacman -S vulkan-tools mesa-utils && vulkaninfo --summary && glxinfo -B",
              "note": "Jaka karta i jaki sterownik obsługują Vulkan i OpenGL."
            },
            {
              "p": "<b>Wayland</b> to nowy protokół graficzny: płynniejszy, bezpieczniejszy, lepszy z różnymi częstotliwościami monitorów. <b>X11</b> jest stary, ale niektóre programy wciąż żyją tylko w nim. W Waylandzie działają przez <b>Xwayland</b>."
            }
          ]
        },
        {
          "title": "Grafika hybrydowa i NVIDIA",
          "blocks": [
            {
              "p": "Laptop z dwiema kartami: domyślnie pracuje zintegrowana (oszczędza baterię), a ciężkie rzeczy uruchamia się na dedykowanej:"
            },
            {
              "cmd": "prime-run steam",
              "note": "Pakiet nvidia-prime. Dla AMD+AMD: DRI_PRIME=1 program."
            },
            {
              "cmd": "cat /sys/module/nvidia_drm/parameters/modeset",
              "note": "Y — tryb potrzebny dla Waylanda z NVIDIA jest włączony."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak sprawdzić, czy masz Wayland czy X11?",
          "a": [
            "echo $XDG_SESSION_TYPE",
            "uname -r",
            "ls /wayland"
          ],
          "ok": 0
        },
        {
          "q": "Czym jest Xwayland?",
          "a": [
            "Sposobem uruchamiania programów X11 w Waylandzie",
            "Nowym pulpitem",
            "Sterownikiem NVIDIA"
          ],
          "ok": 0
        },
        {
          "q": "Jak uruchomić program na dedykowanej NVIDIA w laptopie?",
          "a": [
            "prime-run program",
            "sudo program",
            "nvidia program --fast"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-pkg",
      "title": "Własny pakiet i repozytorium",
      "lessons": [
        {
          "title": "PKGBUILD od zera",
          "blocks": [
            {
              "p": "Własny skrypt czy program lepiej instalować jako pakiet: pacman zna jego pliki, zaktualizuje go i czysto usunie."
            },
            {
              "cmd": "pkgname=localrepo-timer\npkgver=1.0\npkgrel=1\npkgdesc=\"Minutnik z cytryną\"\narch=(any)\nlicense=(MIT)\ndepends=(bash libnotify)\nsource=(localrepo-timer)\nsha256sums=(SKIP)\n\npackage() {\n  install -Dm755 localrepo-timer \"$pkgdir/usr/bin/localrepo-timer\"\n}",
              "note": "PKGBUILD obok skryptu localrepo-timer."
            },
            {
              "cmd": "updpkgsums && makepkg --sign"
            },
            {
              "cmd": "namcap PKGBUILD *.pkg.tar.zst",
              "note": "Sprawdza typowe błędy: zależności, uprawnienia, ścieżki."
            },
            {
              "tip": "Zamiast SKIP wstaw prawdziwe sumy: <code>updpkgsums</code> (pakiet pacman-contrib) policzy je sam."
            }
          ]
        },
        {
          "title": "Własne repozytorium",
          "blocks": [
            {
              "cmd": "repo-add --sign --include-sigs /srv/localrepo/localrepo.db.tar.zst /srv/localrepo/*.pkg.tar.zst"
            },
            {
              "cmd": "[localrepo]\nSigLevel = Required TrustedOnly\nServer = file:///srv/localrepo",
              "note": "Sekcja w /etc/pacman.conf. Na każdym komputerze sprawdź odcisk klucza przed dodaniem go do zaufanych kluczy pacmana. Tylko wydawca powinien mieć prawo zapisu w /srv/localrepo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Gdzie package() kładzie pliki?",
          "a": [
            "Do $pkgdir, który potem staje się pakietem",
            "Prosto do /usr",
            "Do folderu domowego"
          ],
          "ok": 0
        },
        {
          "q": "Czym sprawdzić pakiet pod kątem typowych błędów?",
          "a": [
            "namcap",
            "ping",
            "grep"
          ],
          "ok": 0
        },
        {
          "q": "Które polecenie tworzy bazę repozytorium?",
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
      "title": "Kontenery",
      "lessons": [
        {
          "title": "Podman i Docker",
          "blocks": [
            {
              "p": "Kontener to odizolowane pudełko z własnym minisystemem. Program w nim nie przeszkadza głównemu systemowi i usuwa się go jednym poleceniem."
            },
            {
              "cmd": "sudo pacman -S podman && podman run --rm -it archlinux bash",
              "note": "Czysty Arch w kontenerze. --rm — usuń po wyjściu. Podman działa bez roota."
            },
            {
              "cmd": "podman ps -a && podman images",
              "note": "Kontenery i obrazy. Sprzątanie: podman system prune."
            },
            {
              "p": "Docker działa podobnie (<code>sudo pacman -S docker && sudo systemctl enable --now docker</code>), ale przez usługę roota."
            }
          ]
        },
        {
          "title": "distrobox i Flatpak",
          "blocks": [
            {
              "p": "<b>distrobox</b> uruchamia inną dystrybucję w kontenerze, ale z twoim folderem domowym, dźwiękiem i grafiką. Program, który jest tylko dla Ubuntu? Żaden problem:"
            },
            {
              "cmd": "sudo pacman -S distrobox podman && distrobox create -n ubuntu -i ubuntu:24.04 && distrobox enter ubuntu"
            },
            {
              "p": "Uprawnienia programów Flatpak (dostęp do folderów, urządzeń) wygodnie przeglądać i zmieniać we <b>Flatseal</b>:"
            },
            {
              "cmd": "flatpak install flathub com.github.tchx84.Flatseal"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co robi podman run --rm?",
          "a": [
            "Usuwa kontener po wyjściu",
            "Usuwa obraz",
            "Usuwa podmana"
          ],
          "ok": 0
        },
        {
          "q": "Po co distrobox?",
          "a": [
            "Uruchamiać programy z innych dystrybucji jak natywne",
            "Przyspieszyć Wi-Fi",
            "Robić migawki Btrfs"
          ],
          "ok": 0
        },
        {
          "q": "Gdzie wygodnie zmieniać uprawnienia programów Flatpak?",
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
      "title": "Maszyny wirtualne",
      "lessons": [
        {
          "title": "Instalujemy KVM",
          "blocks": [
            {
              "cmd": "grep -Ec '(vmx|svm)' /proc/cpuinfo",
              "note": "Więcej niż zero — procesor obsługuje wirtualizację. Jeśli 0, włącz VT-x/AMD-V (SVM) w BIOS-ie."
            },
            {
              "cmd": "sudo pacman -S qemu-desktop libvirt virt-manager dnsmasq edk2-ovmf swtpm",
              "note": "edk2-ovmf — UEFI, swtpm — TPM dla Windows 11."
            },
            {
              "cmd": "sudo systemctl enable --now libvirtd && sudo usermod -aG libvirt $USER",
              "note": "Zaloguj się ponownie, żeby grupa zadziałała."
            },
            {
              "p": "Potem otwórz <b>Virtual Machine Manager</b>, kliknij „Utwórz maszynę wirtualną” i wybierz ISO. Do prostych zastosowań jest też <b>GNOME Boxes</b>."
            }
          ]
        },
        {
          "title": "Żeby było szybko",
          "blocks": [
            {
              "ul": [
                "Dysk i sieć — typ <b>virtio</b>: wyraźnie szybsze od emulowanych. Windows potrzebuje sterowników virtio-win (ISO ze strony Fedory).",
                "Procesor — tryb <b>host-passthrough</b>.",
                "Nie dawaj maszynie więcej niż połowy rdzeni i pamięci, gospodarz też musi żyć."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Jak sprawdzić, czy procesor obsługuje wirtualizację?",
          "a": [
            "grep -Ec '(vmx|svm)' /proc/cpuinfo",
            "uname -r",
            "lsusb"
          ],
          "ok": 0
        },
        {
          "q": "Jaki typ dysków i sieci jest najszybszy w KVM?",
          "a": [
            "virtio",
            "IDE",
            "dyskietka"
          ],
          "ok": 0
        },
        {
          "q": "Do jakiej grupy dodać się dla libvirt?",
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
      "title": "Głębokie bezpieczeństwo",
      "lessons": [
        {
          "title": "Szyfrowanie i sudo",
          "blocks": [
            {
              "cmd": "sudo cryptsetup luksFormat /dev/sdX1",
              "note": "WYMAŻE wszystko na partycji! Potem: sudo cryptsetup open /dev/sdX1 secret && sudo mkfs.ext4 /dev/mapper/secret"
            },
            {
              "cmd": "sudo cryptsetup luksDump /dev/sdX1",
              "note": "Informacje o szyfrowaniu i slotach kluczy."
            },
            {
              "p": "Uprawnienia sudo edytuje się tylko przez <code>visudo</code>: sprawdzi składnię, więc nie odetniesz sobie sudo."
            },
            {
              "cmd": "sudo EDITOR=nano visudo -f /etc/sudoers.d/10-student"
            },
            {
              "warn": "Zepsuty sudoers = brak sudo. Dlatego tylko visudo, nigdy zwykłym edytorem."
            }
          ]
        },
        {
          "title": "Arch Linux · pacman",
          "blocks": [
            {
              "p": "Si falla la firma, comprueba el reloj y archlinux-keyring. Mantén activa la verificación."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Czym edytuje się uprawnienia sudo?",
          "a": [
            "visudo",
            "nano /etc/sudoers bezpośrednio",
            "chmod 777"
          ],
          "ok": 0
        },
        {
          "q": "Co robi cryptsetup luksFormat z partycją?",
          "a": [
            "Tworzy zaszyfrowaną partycję, wymazując dane",
            "Sprawdza dysk",
            "Przyspiesza dysk"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-rescue",
      "title": "Hardkorowe naprawy",
      "lessons": [
        {
          "title": "Typowe awarie",
          "blocks": [
            {
              "table": {
                "head": [
                  "Problem",
                  "Leczenie"
                ],
                "rows": [
                  [
                    "„unable to lock database”",
                    "pacman nie działa? To <code>sudo rm /var/lib/pacman/db.lck</code>"
                  ],
                  [
                    "Aktualizacja przerwana (prąd, bateria)",
                    "Z konsoli albo chroota: <code>sudo pacman -Syu</code>, potem <code>sudo mkinitcpio -P</code>"
                  ],
                  [
                    "„invalid or corrupted package (PGP signature)”",
                    "Zaktualizuj keyring (patrz poprzedni rozdział)"
                  ],
                  [
                    "Grafika się nie uruchamia",
                    "Ctrl+Alt+F3, log: <code>journalctl -b -1 -p 3</code> (błędy z poprzedniego rozruchu)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Pełny chroot",
          "blocks": [
            {
              "cmd": "lsblk -f\nsudo mount -o subvol=@ /dev/nvme0n1p2 /mnt\nsudo mount /dev/nvme0n1p1 /mnt/boot/efi\nsudo arch-chroot /mnt",
              "note": "Ejemplo Btrfs. Comprueba particiones, subvolumen y puntos de montaje con lsblk y fstab."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "pacman pisze „unable to lock database”, a nie działa. Co robić?",
          "a": [
            "Usunąć /var/lib/pacman/db.lck",
            "Przeinstalować system",
            "Usunąć pacmana"
          ],
          "ok": 0
        },
        {
          "q": "Jak uruchomić tryb minimalny z menu startowego?",
          "a": [
            "Dopisać systemd.unit=rescue.target",
            "Wcisnąć F12",
            "Dopisać quiet"
          ],
          "ok": 0
        },
        {
          "q": "Jak zobaczyć błędy z poprzedniego rozruchu?",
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
      "title": "Zgłaszanie błędów i Git",
      "lessons": [
        {
          "title": "Git w pięć minut",
          "blocks": [
            {
              "table": {
                "head": [
                  "Polecenie",
                  "Co robi"
                ],
                "rows": [
                  [
                    "<code>git status</code>",
                    "Co zmienione"
                  ],
                  [
                    "<code>git diff</code>",
                    "Same zmiany"
                  ],
                  [
                    "<code>git add plik</code>",
                    "Przygotuj do zapisu"
                  ],
                  [
                    "<code>git commit -m \"co zrobiłem\"</code>",
                    "Zapisz wersję"
                  ],
                  [
                    "<code>git log --oneline</code>",
                    "Historia"
                  ],
                  [
                    "<code>git switch -c fix-typo</code>",
                    "Nowa gałąź na twoje zmiany"
                  ]
                ]
              }
            },
            {
              "tip": "Trzymanie konfiguracji w gicie to świetny nawyk: każdą nieudaną zmianę da się cofnąć, a na nowy komputer przenieść jednym poleceniem."
            }
          ]
        },
        {
          "title": "Jak pomagać",
          "blocks": [
            {
              "ul": [
                "<b>Arch Wiki</b> piszą tacy sami użytkownicy. Znalazłeś(-aś) nieścisłość — popraw, to najlepszy wkład w świat Linuksa.",
                "Pomagaj nowicjuszom na czacie: wytłumaczyć komuś to najlepszy sposób, by zrozumieć samemu."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Co koniecznie dołączyć do zgłoszenia błędu?",
          "a": [
            "Kroki, oczekiwania, wynik i log",
            "Tylko „nie działa”",
            "Zrzut ekranu tapety"
          ],
          "ok": 0
        },
        {
          "q": "Które polecenie zapisuje wersję w gicie?",
          "a": [
            "git commit",
            "git status",
            "git log"
          ],
          "ok": 0
        },
        {
          "q": "Kto pisze Arch Wiki?",
          "a": [
            "Użytkownicy, i ty też możesz",
            "Tylko pracownicy Microsoftu",
            "Nikt, pisze się sama"
          ],
          "ok": 0
        }
      ]
    }
  ],
  "ui": {
    "language": "Język",
    "continue": "Kontynuuj",
    "next": "Dalej",
    "prev": "Wstecz",
    "copy": "Kopiuj",
    "quiz": "Sprawdź się",
    "correct": "Dobrze!",
    "wrong": "Nie-e, spróbuj jeszcze raz.",
    "keysTitle": "Skróty klawiszowe",
    "keyCombo": "Klawisze",
    "keyAction": "Co robi",
    "everywhere": "Działa prawie wszędzie",
    "chapter": "Rozdział",
    "reset": "Zacznij od nowa",
    "yourDesktop": "Twój pulpit"
  }
};
