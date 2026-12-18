courses.es = {
  "keydesc": {
    "copy": "Copiar",
    "paste": "Pegar",
    "undo": "Deshacer",
    "save": "Guardar",
    "termCopy": "Copiar en la terminal",
    "termPaste": "Pegar en la terminal",
    "complete": "Completar comando o ruta (terminal)",
    "tty": "Consola de texto de emergencia (volver: Ctrl+Alt+F1 o F2)",
    "layout": "Cambiar distribución de teclado (por defecto)",
    "menu": "Menú de aplicaciones",
    "krunner": "KRunner: buscar y lanzar lo que sea",
    "term": "Terminal",
    "files": "Gestor de archivos",
    "close": "Cerrar ventana",
    "switch": "Cambiar de ventana",
    "overview": "Vista general de ventanas y escritorios",
    "desktop": "Mostrar escritorio",
    "tile": "Ajustar ventana a media pantalla",
    "maximize": "Maximizar ventana",
    "ws": "Cambiar de área de trabajo",
    "lock": "Bloquear pantalla",
    "screenshot": "Captura de pantalla",
    "taskmgr": "Monitor del sistema (administrador de tareas)",
    "apps": "Todas las aplicaciones",
    "hide": "Minimizar ventana",
    "notifications": "Notificaciones y calendario",
    "logout": "Cerrar sesión / apagar",
    "tilingToggle": "Activar/desactivar mosaico automático",
    "focus": "Ir a la ventana vecina",
    "move": "Mover ventana",
    "launcher": "Lanzador de aplicaciones",
    "deskMenu": "Clic en el escritorio: menú principal",
    "fullscreen": "Pantalla completa",
    "float": "Ventana flotante",
    "moveWs": "Enviar ventana al área N",
    "dragWin": "Arrastrar ventana",
    "resize": "Cambiar tamaño de ventana",
    "help": "Esta chuleta",
    "exit": "Salir de la sesión",
    "scroll": "Desplazar la tira de ventanas",
    "colWidth": "Cambiar ancho de columna",
    "tabbed": "Ventanas en pestañas",
    "reload": "Recargar configuración",
    "nextLayout": "Siguiente disposición"
  },
  "term": {
    "title": "Terminal de práctica",
    "inputLabel": "Comando",
    "missionsTitle": "Misiones",
    "reset": "Empezar de nuevo",
    "welcome": "Escribe help para ver los comandos. Usa solo demo para sudo.",
    "help": "Disponibles: ls, cd, pwd, mkdir, touch, cat, echo, cp, mv, rm, clear, history, whoami, date, uname, fastfetch, sudo, pacman, cowsay, sl, man\nTrucos: Tab completa, ↑/↓ recorren el historial, Ctrl+C cancela, Ctrl+L limpia.",
    "notFound": "bash: {0}: orden no encontrada",
    "noSuch": "{0}: no existe el archivo o el directorio",
    "notDir": "{0}: no es un directorio",
    "isDir": "{0}: es un directorio",
    "exists": "{0}: ya existe",
    "missing": "{0}: faltan argumentos",
    "rmNo": "rm: Operation not permitted",
    "rmHint": "(los directorios necesitan rm -r)",
    "noNano": "nano / vim: no disponible en el simulador",
    "man": "man {0}: en un sistema real verías aquí el manual. Sal de man con la tecla q.",
    "needRoot": "error: you cannot perform this operation unless you are root. (¡Necesitas sudo!)",
    "upgraded": "¡Sistema actualizado! Todos los paquetes están al día ✨",
    "installed": "¡Listo! {0} instalado. Prueba a ejecutarlo.",
    "ynHint": "[Y/n] → Enter = yes",
    "pacmanHelp": "Usa: pacman -Ss (buscar), sudo pacman -S (instalar), sudo pacman -R (quitar), sudo pacman -Syu (actualizar)",
    "yaySandbox": "yay funciona igual que pacman, pero también con paquetes de AUR. En el arenero no hay AUR.",
    "sudoPrompt": "[sudo] demo:",
    "sudoEmpty": "sudo: escribe demo",
    "noExit": "exit: Terminal de práctica",
    "allDone": "Práctica completada",
    "pkgDesc": {
      "cowsay": "Una vaca que habla en la terminal",
      "sl": "Un tren para quien se equivoca al escribir ls",
      "cmatrix": "Matrix en la terminal",
      "gimp": "Editor de imágenes",
      "steam": "La tienda de juegos de Valve",
      "firefox": "Navegador",
      "lolcat": "Texto arcoíris",
      "htop": "Visor de procesos",
      "neofetch": "El hermano mayor de fastfetch",
      "telegram": "Mensajería"
    },
    "files": {
      "todo": "1. pwd\n2. ls -la\n3. cd Documents\n"
    }
  },
  "missions": {
    "basics": [
      "Averigua dónde estás: <code>pwd</code>",
      "Mira qué hay en la carpeta: <code>ls</code>",
      "Entra en Documents: <code>cd Documents</code>",
      "Vuelve un nivel arriba: <code>cd ..</code>",
      "Crea una carpeta llamada notes: <code>mkdir notes</code>",
      "Crea un archivo vacío dentro: <code>touch notes/plan.txt</code>",
      "Escribe texto en él: <code>echo \"Linux\" > notes/plan.txt</code>",
      "Lee el archivo: <code>cat notes/plan.txt</code>",
      "Haz una copia: <code>cp notes/plan.txt notes/copy.txt</code>",
      "Borra la copia: <code>rm notes/copy.txt</code>"
    ],
    "packages": [
      "Busca un paquete: <code>pacman -Ss cowsay</code>",
      "Instálalo (¡no olvides sudo!): <code>sudo pacman -S cowsay</code>",
      "Ejecútalo: <code>cowsay Linux</code>",
      "Actualiza todo el sistema: <code>sudo pacman -Syu</code>",
      "Quita cowsay: <code>sudo pacman -R cowsay</code>"
    ]
  },
  "chapters": [
    {
      "id": "hello",
      "title": "Primeros pasos en Linux",
      "lessons": [
        {
          "title": "¿Qué sistema utilizo?",
          "blocks": [
            {
              "p": "Linux es el núcleo. Una distribución reúne el núcleo, los programas y las herramientas de instalación. Debian y Ubuntu usan APT, Fedora usa DNF y Arch Linux usa pacman."
            },
            {
              "cmd": "cat /etc/os-release"
            },
            {
              "p": "Busca PRETTY_NAME o NAME en una terminal Linux. En Windows puedes completar el curso en el simulador. Para ejecutar comandos reales abre WSL si está instalado."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué gestor de paquetes usa Ubuntu?",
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
      "title": "El escritorio",
      "lessons": [
        {
          "title": "Qué es un entorno de escritorio",
          "blocks": [
            {
              "p": "Środowisko graficzne zarządza oknami, menu i panelami."
            },
            {
              "p": "Hay dos grandes familias:"
            },
            {
              "ul": [
                "<b>Escritorios clásicos</b> (KDE Plasma, GNOME, Cinnamon, Xfce…): arrastras ventanas con el ratón, hay barra de tareas y menú.",
                "<b>Gestores de ventanas en mosaico</b> (Hyprland, Sway, i3, Niri…): las ventanas se colocan solas como baldosas y se maneja sobre todo con el teclado. Tienen su propio capítulo."
              ]
            }
          ]
        },
        {
          "title": "Los atajos de tu escritorio",
          "blocks": [
            {
              "p": "Estos son los atajos más útiles de tu escritorio. <kbd>Super</kbd> es la tecla con el logo de Windows."
            },
            {
              "keys": true
            },
            {
              "tip": "La chuleta completa de todos los escritorios está en «Atajos de teclado», al final de la lista de capítulos."
            }
          ]
        },
        {
          "title": "Ventanas y áreas de trabajo",
          "blocks": [
            {
              "p": "Las <b>áreas de trabajo virtuales</b> son varias «pantallas» entre las que te mueves. Por ejemplo, el navegador en la primera, música y chats en la segunda, un juego en la tercera. Menos desorden."
            },
            {
              "ul": [
                "Arrastra una ventana al borde de la pantalla y ocupará la mitad (en casi todos los escritorios).",
                "Doble clic en el título de una ventana la maximiza.",
                "La rueda del ratón sobre la barra de tareas o el selector de áreas suele cambiarlas."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué tecla se llama Super?",
          "a": [
            "Shift",
            "La tecla con el logo de Windows",
            "Espacio"
          ],
          "ok": 1
        },
        {
          "q": "¿Se puede cambiar de escritorio sin reinstalar?",
          "a": [
            "No, solo reinstalando",
            "Sí, instalas otro y lo eliges al entrar",
            "Solo desde la BIOS"
          ],
          "ok": 1
        },
        {
          "q": "¿Para qué sirven las áreas de trabajo virtuales?",
          "a": [
            "Para repartir ventanas en varias «pantallas»",
            "Para ejecutar Windows",
            "Para copias de seguridad"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "files",
      "title": "Archivos y carpetas",
      "lessons": [
        {
          "title": "Tu casa: /home/nombre",
          "blocks": [
            {
              "p": "Todos tus archivos viven en tu <b>carpeta personal</b>: <code>/home/tu_nombre</code>. Su forma corta es <code>~</code> (virgulilla). Dentro están las carpetas estándar: Documentos, Descargas, Imágenes, Música, Vídeos, Escritorio."
            },
            {
              "p": "Linux no tiene letras de unidad. Todo el sistema es un gran árbol que empieza en la raíz <code>/</code>:"
            },
            {
              "table": {
                "head": [
                  "Carpeta",
                  "Qué contiene"
                ],
                "rows": [
                  [
                    "<code>/home</code>",
                    "Carpetas personales de los usuarios. Aquí están tus archivos"
                  ],
                  [
                    "<code>/etc</code>",
                    "Configuración de todo el sistema (archivos de texto)"
                  ],
                  [
                    "<code>/usr</code>",
                    "Programas instalados y sus datos"
                  ],
                  [
                    "<code>/boot</code>",
                    "Núcleo y gestor de arranque. Mejor no tocar"
                  ],
                  [
                    "<code>/tmp</code>",
                    "Archivos temporales, se borran al reiniciar"
                  ],
                  [
                    "<code>/run/media/nombre</code>",
                    "Aquí aparecen las memorias USB y discos externos"
                  ],
                  [
                    "<code>/mnt</code>",
                    "Lugar para montar discos a mano"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Archivos ocultos y mayúsculas",
          "blocks": [
            {
              "p": "Los archivos y carpetas cuyo nombre empieza por un punto (como <code>.config</code>) están <b>ocultos</b>. Ahí guardan los programas su configuración. Muéstralos en el gestor de archivos con <kbd>Ctrl</kbd> + <kbd>H</kbd>."
            },
            {
              "p": "Linux distingue mayúsculas y minúsculas: <code>Plan.txt</code> y <code>plan.txt</code> son ¡dos archivos distintos!"
            },
            {
              "tip": "Casi toda la configuración de tus programas está en <code>~/.config</code>. Si un programa se vuelve loco, renombrar su carpeta ahí suele ayudar: el programa creará una configuración nueva."
            }
          ]
        },
        {
          "title": "Memorias USB y discos",
          "blocks": [
            {
              "p": "Conecta una memoria USB y aparecerá en el panel lateral del gestor de archivos. Haz clic para abrirla. Antes de quitarla, pulsa el icono «⏏ expulsar»; si no, puede que los archivos no terminen de escribirse."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué significa ~ en una ruta?",
          "a": [
            "La raíz del sistema",
            "Tu carpeta personal",
            "La papelera"
          ],
          "ok": 1
        },
        {
          "q": "¿Cómo se llama la carpeta más alta en Linux?",
          "a": [
            "C:",
            "/ (raíz)",
            "home"
          ],
          "ok": 1
        },
        {
          "q": "¿Qué archivos están ocultos?",
          "a": [
            "Los que empiezan por un punto",
            "Los de más de 1 GB",
            "Solo los del sistema"
          ],
          "ok": 0
        },
        {
          "q": "plan.txt y Plan.txt son…",
          "a": [
            "El mismo archivo",
            "Dos archivos distintos"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "terminal",
      "title": "La terminal sin miedo",
      "lessons": [
        {
          "title": "Para qué sirve la terminal",
          "blocks": [
            {
              "p": "La terminal es una ventana donde escribes comandos como texto. Suena aterrador, pero es muy práctico: una línea sustituye a diez clics, y las guías de internet casi siempre dan las instrucciones como comandos."
            },
            {
              "table": {
                "head": [
                  "Comando",
                  "Qué hace",
                  "Ejemplo"
                ],
                "rows": [
                  [
                    "<code>pwd</code>",
                    "Mostrar dónde estoy",
                    "<code>pwd</code>"
                  ],
                  [
                    "<code>ls</code>",
                    "Listar archivos de una carpeta",
                    "<code>ls -la</code> (con ocultos)"
                  ],
                  [
                    "<code>cd</code>",
                    "Cambiar de carpeta",
                    "<code>cd Documents</code>, <code>cd ..</code>, <code>cd ~</code>"
                  ],
                  [
                    "<code>mkdir</code>",
                    "Crear una carpeta",
                    "<code>mkdir notes</code>"
                  ],
                  [
                    "<code>touch</code>",
                    "Crear un archivo vacío",
                    "<code>touch nota.txt</code>"
                  ],
                  [
                    "<code>cat</code>",
                    "Mostrar el contenido de un archivo",
                    "<code>cat nota.txt</code>"
                  ],
                  [
                    "<code>cp</code>",
                    "Copiar",
                    "<code>cp a.txt b.txt</code>"
                  ],
                  [
                    "<code>mv</code>",
                    "Mover o renombrar",
                    "<code>mv a.txt nuevo.txt</code>"
                  ],
                  [
                    "<code>rm</code>",
                    "Borrar (¡sin papelera!)",
                    "<code>rm a.txt</code>, <code>rm -r carpeta</code>"
                  ],
                  [
                    "<code>nano</code>",
                    "Editor de texto sencillo",
                    "<code>nano nota.txt</code>"
                  ]
                ]
              }
            },
            {
              "warn": "<code>rm</code> borra al instante y para siempre, sin pasar por la papelera. ¡Relee el comando antes de pulsar Enter!"
            }
          ]
        },
        {
          "title": "Práctica en el arenero",
          "blocks": [
            {
              "terminal": "basics"
            }
          ]
        },
        {
          "title": "Trucos",
          "blocks": [
            {
              "ul": [
                "<kbd>Tab</kbd> completa el nombre de un comando o archivo. Púlsalo dos veces para ver opciones.",
                "<kbd>↑</kbd> y <kbd>↓</kbd> recorren el historial de comandos.",
                "<kbd>Ctrl</kbd>+<kbd>C</kbd> en la terminal <b>detiene</b> un comando, ¡no copia! Copiar aquí es <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> y pegar <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>.",
                "<code>man comando</code> muestra el manual (salir: <kbd>q</kbd>). Más corto: <code>comando --help</code>.",
                "<code>clear</code> o <kbd>Ctrl</kbd>+<kbd>L</kbd> limpian la pantalla."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué comando lista los archivos de una carpeta?",
          "a": [
            "cd",
            "ls",
            "rm"
          ],
          "ok": 1
        },
        {
          "q": "¿Cómo subes un nivel?",
          "a": [
            "cd ..",
            "cd /",
            "up"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace Ctrl+C en la terminal?",
          "a": [
            "Copia texto",
            "Detiene el comando actual",
            "Cierra la ventana"
          ],
          "ok": 1,
          "why": "Para copiar en la terminal usa Ctrl+Shift+C."
        },
        {
          "q": "¿Adónde van los archivos borrados con rm?",
          "a": [
            "A la papelera",
            "Desaparecen para siempre",
            "A /tmp"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "sudo",
      "title": "Permisos y sudo",
      "lessons": [
        {
          "title": "root y sudo",
          "blocks": [
            {
              "p": "Linux tiene un superusuario llamado <b>root</b>: puede hacerlo todo, incluso romper el sistema. Por eso normalmente trabajas con tu propio usuario y, cuando necesitas algo importante (instalar un programa, cambiar un ajuste del sistema), pones <code>sudo</code> delante del comando."
            },
            {
              "cmd": "sudo pacman -Syu",
              "note": "sudo = «ejecuta esto como administrador». Te pedirá tu contraseña."
            },
            {
              "warn": "Nunca ejecutes con sudo comandos que encontraste en internet y no entiendes. Sobre todo si llevan <code>rm -rf</code>, <code>dd</code>, <code>mkfs</code> o <code>curl … | sudo sh</code>. ¡Grr!"
            }
          ]
        },
        {
          "title": "Permisos de archivos",
          "blocks": [
            {
              "p": "Cada archivo tiene un dueño y tres tipos de permiso: <b>r</b> (leer), <b>w</b> (escribir), <b>x</b> (ejecutar). Míralos con <code>ls -l</code>:"
            },
            {
              "cmd": "ls -l ~"
            },
            {
              "p": "Una cadena como <code>-rwxr-xr--</code> se lee de tres en tres: dueño (<code>rwx</code>), grupo (<code>r-x</code>), todos los demás (<code>r--</code>)."
            },
            {
              "h": "El caso más común: hacer ejecutable un script"
            },
            {
              "cmd": "chmod +x script.sh",
              "note": "Después puedes ejecutarlo así: ./script.sh"
            },
            {
              "tip": "Si un programa dice «Permission denied» (permiso denegado), le faltan permisos. Para archivos del sistema usa sudo; para los tuyos, revisa el dueño con <code>ls -l</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué hace sudo?",
          "a": [
            "Borra un archivo",
            "Ejecuta un comando con permisos de administrador",
            "Actualiza sudo"
          ],
          "ok": 1
        },
        {
          "q": "¿Por qué no ves la contraseña al escribirla?",
          "a": [
            "El teclado está roto",
            "Es así por seguridad, solo escribe",
            "Hay que cambiar la distribución"
          ],
          "ok": 1
        },
        {
          "q": "¿Qué significa la letra x en los permisos?",
          "a": [
            "El archivo se puede ejecutar",
            "El archivo está borrado",
            "El archivo está oculto"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "packages",
      "title": "Instalar programas",
      "lessons": [
        {
          "title": "pacman: el gestor de paquetes",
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
              "p": "Los siguientes ejemplos usan Arch Linux."
            },
            {
              "table": {
                "head": [
                  "Tarea",
                  "Comando"
                ],
                "rows": [
                  [
                    "Buscar un programa",
                    "<code>pacman -Ss palabra</code>"
                  ],
                  [
                    "Instalar",
                    "<code>sudo pacman -S nombre</code>"
                  ],
                  [
                    "Quitar con sus dependencias innecesarias",
                    "<code>sudo pacman -Rns nombre</code>"
                  ],
                  [
                    "Lista de instalados",
                    "<code>pacman -Q</code>"
                  ],
                  [
                    "Información de un paquete",
                    "<code>pacman -Si nombre</code>"
                  ],
                  [
                    "Qué paquete contiene un archivo",
                    "<code>pacman -Qo /ruta/al/archivo</code>"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo pacman -S gimp",
              "note": "Ejemplo: instalar el editor de imágenes GIMP."
            }
          ]
        },
        {
          "title": "Práctica",
          "blocks": [
            {
              "terminal": "packages"
            }
          ]
        },
        {
          "title": "AUR y yay",
          "blocks": [
            {
              "p": "<b>AUR</b> (Arch User Repository) es un enorme catálogo de la comunidad: tiene casi todo lo que falta en los repositorios oficiales (Google Chrome, Spotify, el VS Code de Microsoft). Después de la instalación puedes configurar <b>yay</b> por separado:"
            },
            {
              "cmd": "yay -S google-chrome",
              "note": "yay funciona como pacman pero también conoce AUR. Actualiza todo de una vez: yay"
            },
            {
              "warn": "Los paquetes de AUR los escribe gente normal y nadie los revisa. Elige los populares (mira los votos en aur.archlinux.org) y no instales nada de lo que no sepas nada."
            },
            {
              "h": "Flatpak"
            },
            {
              "p": "Si activaste Flatpak, puedes instalar programas de <a href='https://flathub.org'>flathub.org</a>. Funcionan en un «arenero» y no tocan el sistema:"
            },
            {
              "cmd": "flatpak install flathub com.spotify.Client"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo instalas firefox?",
          "a": [
            "pacman -Ss firefox",
            "sudo pacman -S firefox",
            "install firefox.exe"
          ],
          "ok": 1
        },
        {
          "q": "¿Qué comando actualiza todo el sistema?",
          "a": [
            "sudo pacman -Syu",
            "sudo pacman -R",
            "update now"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué es AUR?",
          "a": [
            "La tienda oficial de Microsoft",
            "El catálogo de paquetes de la comunidad de Arch",
            "Un antivirus"
          ],
          "ok": 1
        },
        {
          "q": "¿Cómo quitas un paquete y sus dependencias innecesarias?",
          "a": [
            "sudo pacman -Rns nombre",
            "rm nombre",
            "sudo pacman -Ss nombre"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "updates",
      "title": "Actualizaciones y cuidado",
      "lessons": [
        {
          "title": "Linux",
          "blocks": [
            {
              "table": {
                "head": [
                  "Linux",
                  "Actualizaciones y cuidado"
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
          "title": "Actualizaciones regulares",
          "blocks": [
            {
              "p": "Arch Linux:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "ul": [
                "Antes de una gran actualización mira <a href='https://archlinux.org/news/'>archlinux.org/news</a>: si hay que hacer algo a mano, lo publican ahí.",
                "Si se actualizó el núcleo (el paquete <code>linux</code>), reinicia.",
                "No interrumpas una actualización ni apagues a medias.",
                "No instales paquetes con <code>pacman -Sy nombre</code> sin la <code>u</code>: puede romper dependencias."
              ]
            }
          ]
        },
        {
          "title": "Limpieza",
          "blocks": [
            {
              "cmd": "sudo paccache -r",
              "note": "Deja solo las 3 últimas versiones de cada paquete."
            },
            {
              "p": "Quita los «huérfanos», paquetes instalados como dependencias que ya nadie necesita:"
            },
            {
              "cmd": "sudo pacman -Rns $(pacman -Qdtq)"
            },
            {
              "p": "Actualiza la lista de espejos más rápidos:"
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
          "q": "¿Qué haces tras actualizar el núcleo?",
          "a": [
            "Reiniciar",
            "Reinstalar el sistema",
            "No se puede hacer nada"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde lees noticias importantes antes de actualizar?",
          "a": [
            "archlinux.org/news",
            "En el pronóstico del tiempo",
            "En la papelera"
          ],
          "ok": 0
        },
        {
          "q": "Jak zaktualizować Fedorę?",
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
      "title": "Internet, sonido y dispositivos",
      "lessons": [
        {
          "title": "Red y Wi-Fi",
          "blocks": [
            {
              "p": "Lo más fácil es conectarse con el icono de red del panel. Si no hay gráficos o algo falla, hay herramientas de texto:"
            },
            {
              "cmd": "nmtui",
              "note": "Un menú cómodo dentro de la terminal: flechas, Enter, Esc."
            },
            {
              "cmd": "nmcli device wifi list",
              "note": "Muestra las redes cercanas."
            },
            {
              "cmd": "nmcli device wifi connect \"NombreRed\" password \"contraseña\""
            }
          ]
        },
        {
          "title": "Bluetooth",
          "blocks": [
            {
              "p": "Auriculares y mandos se conectan con el icono de Bluetooth del panel o en la configuración. Desde la terminal:"
            },
            {
              "cmd": "bluetoothctl",
              "note": "Luego: power on → scan on → pair DIRECCIÓN → connect DIRECCIÓN → exit"
            },
            {
              "tip": "Si Bluetooth no aparece en absoluto, revisa el servicio: <code>systemctl status bluetooth</code>. Actívalo: <code>sudo systemctl enable --now bluetooth</code>."
            }
          ]
        },
        {
          "title": "Sonido",
          "blocks": [
            {
              "cmd": "pavucontrol",
              "note": "Si no está: sudo pacman -S pavucontrol"
            },
            {
              "cmd": "wpctl status",
              "note": "Todos los dispositivos de audio en la terminal."
            }
          ]
        },
        {
          "title": "Impresoras y pantallas",
          "blocks": [
            {
              "p": "Aby skonfigurować drukarki w CUPS, otwórz <a href='http://localhost:631'>localhost:631</a>."
            },
            {
              "p": "Un segundo monitor se configura en la sección «Pantalla» (Display) de la configuración de tu escritorio. En los escritorios en mosaico es la línea <code>monitor</code> u <code>output</code> del archivo de configuración."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué menú de terminal te ayuda a conectar el Wi-Fi?",
          "a": [
            "nmtui",
            "wifi.exe",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde se configuran las impresoras (CUPS)?",
          "a": [
            "localhost:631",
            "/boot",
            "En la BIOS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "games",
      "title": "Juegos",
      "lessons": [
        {
          "title": "Steam y Proton",
          "blocks": [
            {
              "p": "Steam uruchamia wiele gier z Windows przez Proton. W Arch przed instalacją Steam włącz multilib."
            },
            {
              "cmd": "sudo pacman -S steam"
            },
            {
              "ol": [
                "Abre Steam → Parámetros → Compatibilidad.",
                "Activa «Steam Play para todos los demás títulos».",
                "Elige la última versión de Proton."
              ]
            },
            {
              "tip": "Antes de comprar, busca el juego en <a href='https://www.protondb.com'>protondb.com</a>: los jugadores cuentan cómo va en Linux. Platino y Oro = genial."
            }
          ]
        },
        {
          "title": "A toda velocidad",
          "blocks": [
            {
              "p": "<b>GameMode</b> activa el máximo rendimiento mientras juegas y <b>MangoHud</b> muestra FPS y temperaturas. En Steam: clic derecho en el juego → Propiedades → Opciones de lanzamiento:"
            },
            {
              "cmd": "gamemoderun mangohud %command%"
            },
            {
              "p": "Para juegos fuera de Steam (Epic, GOG, Battle.net) está <b>Lutris</b>: encuentra solo los scripts de instalación adecuados."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué permite a Steam ejecutar juegos de Windows?",
          "a": [
            "Proton",
            "Photoshop",
            "Bluetooth"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde compruebas si un juego funciona en Linux?",
          "a": [
            "protondb.com",
            "archlinux.org/news",
            "localhost:631"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué muestra MangoHud?",
          "a": [
            "FPS y carga en el juego",
            "El tiempo",
            "La lista de paquetes"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "look",
      "title": "Aspecto y temas",
      "lessons": [
        {
          "title": "Temas, iconos, fuentes",
          "blocks": [
            {
              "ul": [
                "<b>KDE</b>: Preferencias del sistema → Apariencia. «Obtener nuevos…» abre el catálogo de temas.",
                "<b>GNOME</b>: la app Retoques (gnome-tweaks) y <a href='https://extensions.gnome.org'>extensions.gnome.org</a>.",
                "<b>Xfce, Cinnamon, MATE</b>: «Apariencia» en la configuración.",
                "<b>Mosaico</b>: los colores se definen en la configuración (ver el capítulo de mosaicos), los temas GTK con <code>nwg-look</code> de los repositorios."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué cambia la apariencia de las ventanas?",
          "a": [
            "Tema",
            "SSH",
            "DNS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "tiling",
      "title": "Escritorios en mosaico",
      "lessons": [
        {
          "title": "Cómo funciona",
          "blocks": [
            {
              "p": "En un gestor en mosaico las ventanas no se superponen: se reparten la pantalla como baldosas. Abres una ventana y ocupa toda la pantalla. Abres otra y la pantalla se divide en dos. Todo se maneja con el teclado; el ratón casi sobra."
            },
            {
              "table": {
                "head": [
                  "Teclas",
                  "Acción"
                ],
                "rows": [
                  [
                    "<kbd>Super</kbd>+<kbd>Enter</kbd>",
                    "Terminal"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>D</kbd>",
                    "Lanzador de aplicaciones"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Q</kbd>",
                    "Cerrar ventana"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>1…9</kbd>",
                    "Áreas de trabajo"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>1…9</kbd>",
                    "Enviar ventana a un área"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>F1</kbd>",
                    "Chuleta (esta escuela)"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>",
                    "Salir"
                  ]
                ]
              }
            },
            {
              "tip": "En Awesome los atajos son algo distintos (tiene sus propias tradiciones): la chuleta se abre con Super+S."
            }
          ]
        },
        {
          "title": "Dónde están las configuraciones",
          "blocks": [
            {
              "table": {
                "head": [
                  "Escritorio",
                  "Archivo de configuración",
                  "Recargar"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>~/.config/hypr/hyprland.lua</code>",
                    "guardar el archivo (automático)"
                  ],
                  [
                    "Niri",
                    "<code>~/.config/niri/config.kdl</code>",
                    "guardar el archivo"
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
                    "reiniciar waybar"
                  ]
                ]
              }
            },
            {
              "cmd": "nano ~/.config/hypr/hyprland.lua",
              "note": "Abre la configuración de Hyprland en un editor. Guardar: Ctrl+O, salir: Ctrl+X."
            }
          ]
        },
        {
          "title": "Ajustar desde la configuración: hercios y teclado",
          "blocks": [
            {
              "p": "En los escritorios en mosaico casi todo se ajusta con líneas en la configuración, no en una ventana de ajustes. Suena a miedo, pero los pasos son siempre los mismos. Veamos el caso más común: un monitor de 144/165 Hz funcionando a 60 Hz."
            },
            {
              "ol": [
                "Averigua el nombre del monitor y qué modos admite (el comando está en la tabla de abajo).",
                "Haz una copia de la configuración para poder volver atrás.",
                "Abre la configuración en nano y añade o cambia una línea.",
                "Guarda: <kbd>Ctrl</kbd>+<kbd>O</kbd>, Enter; sal: <kbd>Ctrl</kbd>+<kbd>X</kbd>. Hyprland y Niri cargan los cambios solos; los demás necesitan recargar la configuración (las teclas están en la tabla de arriba)."
              ]
            },
            {
              "table": {
                "head": [
                  "Escritorio",
                  "Nombre y modos",
                  "Qué escribir en la configuración"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>hyprctl monitors all</code> (la línea availableModes)",
                    "<code>hl.monitor({ output = \"DP-1\", mode = \"2560x1440@165\", position = \"auto\", scale = 1 })</code>"
                  ],
                  [
                    "Niri",
                    "<code>niri msg outputs</code>",
                    "<code>output \"DP-1\" { mode \"2560x1440@165.000\"; }</code> — copia la frecuencia tal cual sale, con los decimales"
                  ],
                  [
                    "Sway",
                    "<code>swaymsg -t get_outputs</code>",
                    "<code>output DP-1 mode 2560x1440@165Hz</code>"
                  ],
                  [
                    "i3, bspwm, Awesome, Qtile (X11)",
                    "<code>xrandr</code>",
                    "una línea de arranque con <code>xrandr --output DP-1 --mode 2560x1440 --rate 165</code> (en i3: <code>exec_always --no-startup-id xrandr …</code>)"
                  ]
                ]
              }
            },
            {
              "p": "Un ejemplo para Niri. Primero la copia, luego el editor:"
            },
            {
              "cmd": "cp ~/.config/niri/config.kdl ~/.config/niri/config.kdl.bak && nano ~/.config/niri/config.kdl"
            },
            {
              "tip": "Hyprland tiene la palabra <code>highrr</code> en lugar de un modo: <code>mode = \"highrr\"</code> elige sola la frecuencia más alta. En Niri puedes poner solo la resolución sin frecuencia y se usa la más alta."
            },
            {
              "h": "Segundo ejemplo: la distribución del teclado"
            },
            {
              "p": "Las distribuciones y las teclas para cambiar de idioma también están en la configuración. En Niri es el bloque <code>input</code>:"
            },
            {
              "cmd": "input {\n    keyboard {\n        xkb {\n            layout \"us,ru\"\n            options \"grp:win_space_toggle\"\n        }\n    }\n}",
              "note": "grp:win_space_toggle — Super+Espacio, grp:alt_shift_toggle — Alt+Shift, grp:caps_toggle — Bloq Mayús."
            },
            {
              "warn": "¿Un error en la configuración? Niri y Hyprland lo muestran en pantalla, y Sway al recargar la configuración. Sin pánico: recupera la copia con <code>cp config.kdl.bak config.kdl</code> y todo vuelve a estar como antes."
            }
          ]
        },
        {
          "title": "Cambiar de escritorio",
          "blocks": [
            {
              "cmd": "sudo pacman -S hyprland waybar wofi kitty swaybg mako"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Dónde está la configuración de Hyprland?",
          "a": [
            "~/.config/hypr/hyprland.lua",
            "/boot/hypr.cfg",
            "C:\\hypr.ini"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué haces antes de editar una configuración?",
          "a": [
            "Una copia de seguridad",
            "Borrarla",
            "Reinstalar el sistema"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo ves en Niri qué frecuencias admite el monitor?",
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
      "title": "Seguridad y copias de seguridad",
      "lessons": [
        {
          "title": "Reglas sencillas",
          "blocks": [
            {
              "ol": [
                "Actualiza con regularidad: la mayoría de agujeros se cierran con actualizaciones.",
                "Instala programas desde los repositorios, no desde webs cualquiera.",
                "No ejecutes a ciegas <code>curl … | sh</code> ni otros comandos de internet.",
                "No trabajes siempre como root. Para tareas de administración está sudo.",
                "Usa contraseñas distintas y un gestor de contraseñas (p. ej. KeePassXC: <code>sudo pacman -S keepassxc</code>)."
              ]
            },
            {
              "h": "Cortafuegos"
            },
            {
              "cmd": "sudo ufw status verbose"
            },
            {
              "p": "Abre un puerto (por ejemplo, para un servidor de juegos) o ciérralo de nuevo:"
            },
            {
              "cmd": "sudo ufw allow 25565/tcp"
            },
            {
              "cmd": "sudo ufw delete allow 25565/tcp"
            },
            {
              "tip": "En KDE puedes gestionar el cortafuegos con el ratón: Preferencias del sistema → Red → Cortafuegos."
            }
          ]
        },
        {
          "title": "Copias de seguridad",
          "blocks": [
            {
              "p": "Los discos fallan y la gente borra archivos sin querer. La regla 3-2-1: <b>3</b> copias, en <b>2</b> soportes distintos, <b>1</b> de ellas fuera de casa (la nube)."
            },
            {
              "p": "Copia tu carpeta personal a un disco externo (al repetirlo solo copia los cambios):"
            },
            {
              "cmd": "rsync -aAX --info=progress2 ~/ /run/media/$USER/NOMBRE_DISCO/backup-home/"
            },
            {
              "p": "Las instantáneas previas requieren Btrfs y el perfil root de Snapper."
            },
            {
              "cmd": "sudo snapper -c root list"
            },
            {
              "tip": "Para copias cómodas con el ratón están Pika Backup (vía Flatpak) y Timeshift (de AUR: <code>yay -S timeshift</code>)."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es lo más peligroso?",
          "a": [
            "Actualizar el sistema",
            "Ejecutar con sudo comandos desconocidos de internet",
            "Cambiar el fondo"
          ],
          "ok": 1
        },
        {
          "q": "¿Qué significa la regla 3-2-1?",
          "a": [
            "3 copias, 2 soportes, 1 fuera de casa",
            "3 contraseñas, 2 navegadores, 1 disco",
            "3 días sin actualizar"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué cortafuegos sencillo sirve para casa?",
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
      "title": "Si algo se rompe",
      "lessons": [
        {
          "title": "Sin pánico, lee los errores",
          "blocks": [
            {
              "p": "Muestra los errores del arranque actual:"
            },
            {
              "cmd": "journalctl -b -p 3",
              "note": "-b: desde el último arranque, -p 3: solo errores. Desplázate con flechas, sal con q."
            },
            {
              "cmd": "systemctl --failed",
              "note": "Qué servicios no arrancaron."
            },
            {
              "cmd": "systemctl status sddm",
              "note": "Detalles de un servicio concreto (aquí: la pantalla de acceso)."
            }
          ]
        },
        {
          "title": "Desaparecieron los gráficos",
          "blocks": [
            {
              "p": "Si ves una pantalla negra en lugar del escritorio, pulsa <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>. Se abrirá una consola de texto. Entra con tu usuario y contraseña. Desde ahí puedes, por ejemplo, actualizar o deshacer el último cambio:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "cmd": "sudo systemctl restart sddm",
              "note": "Reinicia la pantalla de acceso (en GNOME: gdm)."
            },
            {
              "p": "Volver a los gráficos: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F1</kbd> o <kbd>F2</kbd>."
            }
          ]
        },
        {
          "title": "Volver atrás y reparar desde el USB",
          "blocks": [
            {
              "cmd": "sudo snapper -c root list",
              "note": "Las instantáneas previas requieren Btrfs y el perfil root de Snapper."
            },
            {
              "tip": "El kernel está en la partición de arranque y las instantáneas no lo incluyen. Si volviste a una instantánea anterior a una actualización del kernel, ejecuta enseguida <code>sudo pacman -Syu</code> para que el kernel y sus controladores vuelvan a coincidir."
            },
            {
              "cmd": "sudo mount -o subvol=@ /dev/sdX2 /mnt && sudo mount /dev/sdX1 /mnt/boot && sudo arch-chroot /mnt",
              "note": "sdX2 es la partición del sistema, sdX1 la partición EFI. Si el sistema está en ext4, quita <code>-o subvol=@</code>. Lista las particiones con lsblk. En NVMe los nombres son tipo nvme0n1p2."
            },
            {
              "h": "Dónde pedir ayuda"
            },
            {
              "ul": [
                "<a href='https://bbs.archlinux.org'>bbs.archlinux.org</a> y r/archlinux — foros. Da detalles: qué hiciste, qué esperabas, el texto del error."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo ves los errores del arranque actual?",
          "a": [
            "journalctl -b -p 3",
            "pacman -Syu",
            "rm -rf /"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo abres la consola de texto de emergencia?",
          "a": [
            "Ctrl+Alt+F3",
            "Alt+F4",
            "Super+D"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué comando «entra» en el sistema instalado desde un USB?",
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
      "title": "Repaso: conceptos básicos",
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
          "q": "¿Cómo identificar la distribución?",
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
      "title": "Bash más a fondo",
      "lessons": [
        {
          "title": "Rutas y comodines",
          "blocks": [
            {
              "p": "Una ruta puede ser <b>absoluta</b> (desde la raíz: <code>/home/student/Documents</code>) o <b>relativa</b> (desde la carpeta actual: <code>Documents/notes.txt</code>). <code>.</code> es la carpeta actual, <code>..</code> la de arriba, <code>~</code> tu carpeta personal y <code>-</code> en <code>cd -</code> la anterior."
            },
            {
              "p": "Los comodines (wildcards) abarcan muchos archivos a la vez: <code>*</code> cualquier cosa, <code>?</code> un solo carácter, <code>{a,b}</code> alternativas."
            },
            {
              "cmd": "ls ~/Pictures/*.png",
              "note": "Todos los PNG de tu carpeta Imágenes."
            },
            {
              "cmd": "mkdir -p project/{src,docs,tests}",
              "note": "Tres carpetas con un solo comando. -p crea también la carpeta padre."
            }
          ]
        },
        {
          "title": "Variables y alias",
          "blocks": [
            {
              "p": "La shell tiene <b>variables de entorno</b>. Todos los programas lanzados desde ella las ven:"
            },
            {
              "table": {
                "head": [
                  "Variable",
                  "Qué guarda"
                ],
                "rows": [
                  [
                    "<code>$HOME</code>",
                    "Tu carpeta personal"
                  ],
                  [
                    "<code>$USER</code>",
                    "Tu nombre de usuario"
                  ],
                  [
                    "<code>$PATH</code>",
                    "Dónde buscar comandos (carpetas separadas por dos puntos)"
                  ],
                  [
                    "<code>$EDITOR</code>",
                    "Editor predeterminado"
                  ]
                ]
              }
            },
            {
              "cmd": "echo $PATH"
            },
            {
              "p": "Un <b>alias</b> es un nombre corto para un comando largo. Para que dure siempre, añádelo a <code>~/.bashrc</code>:"
            },
            {
              "cmd": "echo \"alias update='sudo pacman -Syu'\" >> ~/.bashrc && source ~/.bashrc",
              "note": "source vuelve a leer el archivo sin reiniciar la terminal."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué hace cd - ?",
          "a": [
            "Vuelve a la carpeta anterior",
            "Borra la carpeta",
            "Va a la raíz"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué abarca el comodín *.txt?",
          "a": [
            "Todos los archivos que terminan en .txt",
            "Solo un archivo llamado *.txt",
            "Todos los archivos ocultos"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué variable guarda las carpetas donde bash busca comandos?",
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
      "title": "Redirecciones y tuberías",
      "lessons": [
        {
          "title": "Adónde va la salida",
          "blocks": [
            {
              "p": "Todo comando tiene tres flujos: entrada (stdin), salida (stdout) y errores (stderr). Se pueden redirigir:"
            },
            {
              "table": {
                "head": [
                  "Sintaxis",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>comando > archivo</code>",
                    "Escribir la salida en un archivo (se borra lo anterior)"
                  ],
                  [
                    "<code>comando >> archivo</code>",
                    "Añadir al final del archivo"
                  ],
                  [
                    "<code>comando 2> archivo</code>",
                    "Escribir solo los errores"
                  ],
                  [
                    "<code>comando &> archivo</code>",
                    "Salida y errores juntos"
                  ],
                  [
                    "<code>comando > /dev/null</code>",
                    "Tirar la salida (un «agujero negro»)"
                  ],
                  [
                    "<code>comando &lt; archivo</code>",
                    "Tomar la entrada de un archivo"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Qe > ~/my-packages.txt",
              "note": "La lista de paquetes instalados a propósito, en un archivo. Útil al reinstalar."
            }
          ]
        },
        {
          "title": "La tubería |",
          "blocks": [
            {
              "p": "La barra <code>|</code> pasa la salida de un comando a la entrada del siguiente. Así se montan comandos grandes con piezas pequeñas:"
            },
            {
              "table": {
                "head": [
                  "Filtro",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>grep palabra</code>",
                    "Quedarse con las líneas que la contienen (<code>-i</code> sin mayúsculas, <code>-v</code> al revés)"
                  ],
                  [
                    "<code>sort</code>",
                    "Ordenar (<code>-n</code> por números, <code>-r</code> al revés)"
                  ],
                  [
                    "<code>uniq -c</code>",
                    "Juntar líneas vecinas iguales y contarlas"
                  ],
                  [
                    "<code>wc -l</code>",
                    "Contar líneas"
                  ],
                  [
                    "<code>head -n 5</code> / <code>tail -n 5</code>",
                    "Primeras / últimas líneas"
                  ],
                  [
                    "<code>less</code>",
                    "Pasar páginas de una salida larga (salir: q, buscar: /)"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Q | wc -l",
              "note": "Cuántos paquetes hay instalados."
            },
            {
              "cmd": "pacman -Q | grep -i nvidia",
              "note": "Qué paquetes de NVIDIA hay instalados."
            },
            {
              "cmd": "du -sh ~/* 2>/dev/null | sort -h | tail -n 5",
              "note": "Las cinco carpetas más pesadas de tu carpeta personal."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿En qué se diferencia > de >>?",
          "a": [
            "> sobrescribe el archivo, >> añade al final",
            "En nada",
            ">> borra el archivo"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué recibe el comando a la derecha de | ?",
          "a": [
            "La salida del de la izquierda como entrada",
            "Se ejecuta aparte y de forma independiente",
            "Cancela el de la izquierda"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo tiras los errores de un comando?",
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
      "title": "Encontrarlo todo",
      "lessons": [
        {
          "title": "Encontrar un archivo",
          "blocks": [
            {
              "cmd": "find ~ -name \"*.pdf\"",
              "note": "Todos los PDF de tu carpeta personal. -iname no distingue mayúsculas."
            },
            {
              "cmd": "find ~/Downloads -type f -size +500M",
              "note": "Archivos de más de 500 MB en Descargas."
            },
            {
              "cmd": "find ~ -type f -mtime -1",
              "note": "Archivos modificados en las últimas 24 horas."
            },
            {
              "p": "find recorre de verdad todas las carpetas, así que puede ser lento. Es más rápido buscar en una base ya hecha: <b>plocate</b>."
            },
            {
              "cmd": "sudo pacman -S plocate && sudo updatedb",
              "note": "Instálalo y crea la base. Después se actualiza sola una vez al día."
            },
            {
              "cmd": "locate hyprland.lua"
            }
          ]
        },
        {
          "title": "Encontrar texto y programas",
          "blocks": [
            {
              "cmd": "grep -rn \"monitor\" ~/.config/hypr/",
              "note": "En todos los archivos de la carpeta: -r recursivo, -n con número de línea."
            },
            {
              "cmd": "which firefox",
              "note": "Dónde está el programa que lanza un comando."
            },
            {
              "cmd": "pacman -F libGL.so.1",
              "note": "Qué paquete contiene un archivo, aunque no esté instalado. sudo pacman -Fy actualiza la base de archivos."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo encuentras todos los .jpg de tu carpeta personal?",
          "a": [
            "find ~ -name \"*.jpg\"",
            "grep jpg ~",
            "ls -jpg"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué es lo más rápido para encontrar un archivo por nombre en todo el sistema?",
          "a": [
            "locate (plocate)",
            "cat",
            "wc"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo sabes en qué paquete está libGL.so.1?",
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
      "title": "Editores y texto",
      "lessons": [
        {
          "title": "nano y vim",
          "blocks": [
            {
              "p": "<b>nano</b>: pistas abajo, <code>^</code> significa Ctrl. Útil: <kbd>Ctrl</kbd>+<kbd>W</kbd> buscar, <kbd>Ctrl</kbd>+<kbd>K</kbd> cortar línea, <kbd>Ctrl</kbd>+<kbd>U</kbd> pegar, <kbd>Alt</kbd>+<kbd>U</kbd> deshacer, <kbd>Ctrl</kbd>+<kbd>O</kbd> guardar, <kbd>Ctrl</kbd>+<kbd>X</kbd> salir."
            },
            {
              "p": "Tarde o temprano <b>vim</b> se abrirá solo (en git, por ejemplo). Para sobrevivir bastan cinco cosas:"
            },
            {
              "table": {
                "head": [
                  "Teclas",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<kbd>i</kbd>",
                    "Modo inserción: ya puedes escribir"
                  ],
                  [
                    "<kbd>Esc</kbd>",
                    "Volver al modo de órdenes"
                  ],
                  [
                    "<code>:w</code> + Enter",
                    "Guardar"
                  ],
                  [
                    "<code>:q!</code> + Enter",
                    "Salir sin guardar"
                  ],
                  [
                    "<code>:wq</code> + Enter",
                    "Guardar y salir"
                  ]
                ]
              }
            },
            {
              "cmd": "export EDITOR=nano",
              "note": "Para que los programas abran nano en vez de vim. Añádelo a ~/.bashrc para que sea permanente."
            }
          ]
        },
        {
          "title": "Comparar y reemplazar",
          "blocks": [
            {
              "cmd": "diff -u old.conf new.conf",
              "note": "En qué se diferencian dos archivos: - quitado, + añadido."
            },
            {
              "cmd": "sed -i 's/viejo/nuevo/g' archivo.txt",
              "note": "Reemplazar en todo el archivo. Sin -i solo muestra el resultado y no toca el archivo."
            },
            {
              "warn": "sed -i cambia el archivo al momento. Antes de tocar configuraciones del sistema, haz una copia: <code>sudo cp archivo archivo.bak</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo sales de vim sin guardar?",
          "a": [
            ":q! y Enter",
            "Ctrl+C",
            "Alt+F4"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué muestra diff -u a b?",
          "a": [
            "Las diferencias entre los archivos",
            "El tamaño de los archivos",
            "Borra b"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace la opción -i de sed?",
          "a": [
            "Edita el archivo en el sitio",
            "Busca sin distinguir mayúsculas",
            "Muestra la ayuda"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-proc",
      "title": "Procesos",
      "lessons": [
        {
          "title": "Ver y parar",
          "blocks": [
            {
              "p": "Cada programa en marcha es un <b>proceso</b> con su propio número (PID)."
            },
            {
              "cmd": "htop",
              "note": "Lista de procesos en vivo: F6 ordenar, F9 matar, q salir. Si no está: sudo pacman -S htop"
            },
            {
              "cmd": "ps aux | grep firefox",
              "note": "Encontrar un proceso y su PID."
            },
            {
              "table": {
                "head": [
                  "Comando",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>kill PID</code>",
                    "Pedirle con educación que termine (señal TERM)"
                  ],
                  [
                    "<code>kill -9 PID</code>",
                    "Matarlo sin preguntar (KILL), si está colgado del todo"
                  ],
                  [
                    "<code>pkill firefox</code>",
                    "Terminar por nombre"
                  ],
                  [
                    "<code>xkill</code> / <code>kill</code> en KRunner",
                    "Hacer clic en la ventana colgada (X11 y KDE)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Segundo plano y primer plano",
          "blocks": [
            {
              "ul": [
                "<code>comando &</code> — lánzalo en segundo plano y sigue usando la terminal.",
                "<kbd>Ctrl</kbd>+<kbd>Z</kbd> — pausar el comando actual.",
                "<code>jobs</code> — lista de tareas en segundo plano, <code>bg</code> — seguir en segundo plano, <code>fg</code> — traerla al frente.",
                "<code>nohup comando &</code> — sobrevive aunque cierres la terminal."
              ]
            },
            {
              "cmd": "free -h",
              "note": "Cuánta memoria está ocupada. La columna available es lo realmente libre."
            },
            {
              "cmd": "uptime",
              "note": "Cuánto tiempo lleva encendido el ordenador y la carga media."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es un PID?",
          "a": [
            "El número de un proceso",
            "La contraseña de administrador",
            "Un tipo de archivo"
          ],
          "ok": 0
        },
        {
          "q": "¿Cuándo usar kill -9?",
          "a": [
            "Cuando un proceso está colgado e ignora un kill normal",
            "Siempre, en vez de kill",
            "Para reiniciar el PC"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace Ctrl+Z en la terminal?",
          "a": [
            "Pausa el comando",
            "Deshace la última acción",
            "Cierra la terminal"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-systemd",
      "title": "Servicios de systemd",
      "lessons": [
        {
          "title": "systemctl",
          "blocks": [
            {
              "p": "<b>systemd</b> arranca el sistema y cuida de los <b>servicios</b>: la red, el sonido, el Bluetooth, la pantalla de inicio de sesión. Se manejan con <code>systemctl</code>:"
            },
            {
              "table": {
                "head": [
                  "Comando",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>systemctl status nombre</code>",
                    "Si el servicio funciona y las últimas líneas de su registro"
                  ],
                  [
                    "<code>sudo systemctl start / stop nombre</code>",
                    "Arrancar / parar ahora"
                  ],
                  [
                    "<code>sudo systemctl restart nombre</code>",
                    "Reiniciarlo"
                  ],
                  [
                    "<code>sudo systemctl enable nombre</code>",
                    "Arrancarlo al encender (<code>--now</code> — y también ahora)"
                  ],
                  [
                    "<code>sudo systemctl disable nombre</code>",
                    "Quitarlo del arranque automático"
                  ],
                  [
                    "<code>systemctl list-units --type=service</code>",
                    "Todos los servicios en marcha"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo systemctl enable --now bluetooth"
            },
            {
              "p": "También hay servicios de <b>usuario</b>, que funcionan a tu nombre: <code>systemctl --user status pipewire</code>."
            }
          ]
        },
        {
          "title": "Registros y temporizadores",
          "blocks": [
            {
              "cmd": "journalctl -u NetworkManager -b",
              "note": "El registro de un servicio desde este arranque."
            },
            {
              "cmd": "journalctl -f",
              "note": "Ver el registro en vivo (salir: Ctrl+C)."
            },
            {
              "cmd": "systemctl list-timers"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo activas un servicio al arrancar y lo inicias ya?",
          "a": [
            "sudo systemctl enable --now nombre",
            "sudo systemctl start nombre",
            "systemctl status nombre"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo ves el registro de un solo servicio?",
          "a": [
            "journalctl -u nombre",
            "cat nombre",
            "pacman -Qi nombre"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué son los temporizadores de systemd?",
          "a": [
            "Arrancar servicios según un horario",
            "El reloj del panel",
            "Un cronómetro en la terminal"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-disks",
      "title": "Discos y espacio",
      "lessons": [
        {
          "title": "Qué discos hay y dónde está el espacio",
          "blocks": [
            {
              "cmd": "lsblk -f",
              "note": "Todos los discos y particiones: sistema de archivos, etiqueta, UUID, dónde están montados."
            },
            {
              "cmd": "df -h",
              "note": "Espacio libre en cada partición."
            },
            {
              "cmd": "du -sh ~/.cache",
              "note": "Cuánto pesa una carpeta."
            },
            {
              "cmd": "sudo pacman -S ncdu && ncdu ~",
              "note": "Interactivo: recorres las carpetas con las flechas y ves qué se comió el espacio."
            },
            {
              "warn": "En Btrfs, <code>df</code> a veces miente por las instantáneas y la compresión. La imagen exacta: <code>sudo btrfs filesystem usage /</code>."
            }
          ]
        },
        {
          "title": "Montar un disco para siempre",
          "blocks": [
            {
              "p": "Los USB se montan solos. Un segundo disco interno se puede montar en cada arranque: se añade a <code>/etc/fstab</code> por su <b>UUID</b> (los nombres tipo sdb pueden cambiar, el UUID nunca)."
            },
            {
              "cmd": "sudo mkdir -p /mnt/data && sudo mount /dev/sdb1 /mnt/data",
              "note": "Montarlo a mano una vez. Desmontar: sudo umount /mnt/data"
            },
            {
              "p": "La línea para fstab (toma el UUID de <code>lsblk -f</code>):"
            },
            {
              "cmd": "UUID=xxxx-xxxx  /mnt/data  ext4  defaults,nofail  0 2",
              "note": "nofail — el sistema arranca aunque falte el disco."
            },
            {
              "cmd": "sudo mount -a",
              "note": "Probar fstab sin reiniciar: si no hay errores, todo se monta."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué comando muestra el espacio libre de las particiones?",
          "a": [
            "df -h",
            "ls -l",
            "free -h"
          ],
          "ok": 0
        },
        {
          "q": "¿Por qué usar el UUID en fstab en vez de /dev/sdb1?",
          "a": [
            "Los nombres sdX pueden cambiar, el UUID no",
            "El UUID es más corto",
            "Es más rápido"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace la opción nofail?",
          "a": [
            "El sistema arranca aunque falte el disco",
            "El disco nunca se romperá",
            "Desactiva la comprobación del disco para siempre"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-users",
      "title": "Usuarios, grupos y permisos",
      "lessons": [
        {
          "title": "Usuarios y grupos",
          "blocks": [
            {
              "cmd": "sudo useradd -m -G wheel -s /bin/bash sister && sudo passwd sister",
              "note": "Un usuario nuevo con carpeta personal y permiso de sudo (grupo wheel)."
            },
            {
              "cmd": "groups",
              "note": "A qué grupos perteneces."
            },
            {
              "cmd": "sudo usermod -aG docker $USER",
              "note": "Añadirte a un grupo. ¡-a es obligatorio, o te sacará de los demás grupos! Se aplica al volver a iniciar sesión."
            },
            {
              "p": "Los grupos dan acceso a dispositivos y funciones: <code>wheel</code> — sudo, <code>libvirt</code> — máquinas virtuales, <code>docker</code> — Docker."
            }
          ]
        },
        {
          "title": "chmod con números, y chown",
          "blocks": [
            {
              "p": "Los permisos se pueden escribir con números: r=4, w=2, x=1, sumados para el dueño, el grupo y los demás."
            },
            {
              "table": {
                "head": [
                  "Número",
                  "Permisos",
                  "Para qué"
                ],
                "rows": [
                  [
                    "<code>755</code>",
                    "rwxr-xr-x",
                    "Scripts y carpetas"
                  ],
                  [
                    "<code>644</code>",
                    "rw-r--r--",
                    "Archivos normales"
                  ],
                  [
                    "<code>600</code>",
                    "rw-------",
                    "Secretos: claves SSH, contraseñas"
                  ],
                  [
                    "<code>700</code>",
                    "rwx------",
                    "Una carpeta privada"
                  ]
                ]
              }
            },
            {
              "cmd": "chmod 600 ~/.ssh/id_ed25519"
            },
            {
              "cmd": "sudo chown -R $USER:$USER ~/Games",
              "note": "Recuperar una carpeta que creaste sin querer con sudo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué significan los permisos 644?",
          "a": [
            "El dueño lee y escribe, los demás solo leen",
            "Todos pueden todo",
            "Nadie puede nada"
          ],
          "ok": 0
        },
        {
          "q": "¿Por qué usermod necesita -a junto a -G?",
          "a": [
            "Sin -a te sacan de tus otros grupos",
            "Hace el comando más rápido",
            "Sin -a se borra el usuario"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-net",
      "title": "La red más a fondo",
      "lessons": [
        {
          "title": "Diagnóstico",
          "blocks": [
            {
              "cmd": "ip -br a",
              "note": "Las interfaces de red y sus direcciones IP, en resumen."
            },
            {
              "cmd": "ping -c 4 archlinux.org",
              "note": "¿Hay conexión? Si una IP responde (ping 1.1.1.1) pero un nombre no, el problema es el DNS."
            },
            {
              "cmd": "ip route",
              "note": "Por qué router sale internet (la línea default)."
            },
            {
              "cmd": "sudo ss -tulpn",
              "note": "Qué programas escuchan en puertos de tu ordenador."
            },
            {
              "cmd": "resolvectl status",
              "note": "Qué servidores DNS se usan."
            }
          ]
        },
        {
          "title": "Descargar desde la terminal",
          "blocks": [
            {
              "cmd": "curl -LO https://example.com/file.iso",
              "note": "-L sigue las redirecciones, -O guarda con el nombre original."
            },
            {
              "cmd": "curl -s ifconfig.me",
              "note": "Tu dirección IP pública."
            },
            {
              "cmd": "sha256sum file.iso",
              "note": "La suma de comprobación: compárala con la de la web. Si coincide, el archivo está entero."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "ping 1.1.1.1 funciona pero ping archlinux.org no. ¿Qué falla?",
          "a": [
            "El DNS",
            "Se quemó la tarjeta de red",
            "Hay que reinstalar el sistema"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo ves qué programas escuchan en puertos?",
          "a": [
            "sudo ss -tulpn",
            "ls /ports",
            "pacman -Q"
          ],
          "ok": 0
        },
        {
          "q": "¿Para qué sha256sum tras una descarga?",
          "a": [
            "Para comprobar que el archivo no está roto ni alterado",
            "Para acelerar la descarga",
            "Para descomprimirlo"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-ssh",
      "title": "SSH: otros ordenadores",
      "lessons": [
        {
          "title": "Conexión y claves",
          "blocks": [
            {
              "p": "<b>SSH</b> es una terminal segura en otro ordenador: un servidor, una Raspberry Pi, tu segundo PC."
            },
            {
              "cmd": "ssh user@192.168.1.50"
            },
            {
              "p": "Escribir la contraseña cada vez es pesado y menos seguro. Crea un par de claves: la privada se queda contigo y la pública va al servidor."
            },
            {
              "cmd": "ssh-keygen -t ed25519",
              "note": "Puedes pulsar Enter en las preguntas. Una frase de paso para la clave es buena idea."
            },
            {
              "cmd": "ssh-copy-id user@192.168.1.50",
              "note": "Enviar la clave pública al servidor. A partir de ahí, sin contraseña."
            },
            {
              "warn": "El archivo <code>~/.ssh/id_ed25519</code> sin .pub es tu clave privada. No se la envíes a nadie, igual que una contraseña."
            }
          ]
        },
        {
          "title": "Archivos y comodidad",
          "blocks": [
            {
              "cmd": "scp photo.png user@192.168.1.50:~/",
              "note": "Copiar un archivo al servidor."
            },
            {
              "cmd": "rsync -avP ~/Music/ user@192.168.1.50:~/Music/",
              "note": "Sincronizar una carpeta: la próxima vez solo se envían los cambios."
            },
            {
              "p": "Para no escribir direcciones, crea <code>~/.ssh/config</code>:"
            },
            {
              "cmd": "Host pi\n    HostName 192.168.1.50\n    User student",
              "note": "Ahora basta con ssh pi."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué clave puedes darle al servidor?",
          "a": [
            "La pública (.pub)",
            "La privada (sin .pub)",
            "Las dos"
          ],
          "ok": 0
        },
        {
          "q": "¿Con qué copias un archivo a otro ordenador por SSH?",
          "a": [
            "scp",
            "cp",
            "mv"
          ],
          "ok": 0
        },
        {
          "q": "¿Para qué sirve ~/.ssh/config?",
          "a": [
            "Nombres cortos y ajustes para servidores",
            "Guardar contraseñas en texto plano",
            "Activar el servidor SSH"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-pacman",
      "title": "pacman para mayores",
      "lessons": [
        {
          "title": "Saberlo todo de los paquetes",
          "blocks": [
            {
              "table": {
                "head": [
                  "Comando",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>pacman -Qi nombre</code>",
                    "Detalles de un paquete instalado (versión, tamaño, dependencias)"
                  ],
                  [
                    "<code>pacman -Ql nombre</code>",
                    "Qué archivos instaló el paquete"
                  ],
                  [
                    "<code>pacman -Qe</code>",
                    "Lo que instalaste tú, sin dependencias"
                  ],
                  [
                    "<code>pacman -Qdt</code>",
                    "Huérfanos: dependencias que ya nadie necesita"
                  ],
                  [
                    "<code>pactree nombre</code>",
                    "Árbol de dependencias (paquete pacman-contrib)"
                  ],
                  [
                    "<code>expac -H M '%m\\t%n' | sort -h | tail</code>",
                    "Los paquetes más pesados (paquete expac)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Volver atrás y congelar",
          "blocks": [
            {
              "p": "¿La nueva versión de un programa falla? La anterior está en la caché y puedes volver a instalarla:"
            },
            {
              "cmd": "ls /var/cache/pacman/pkg/ | grep firefox"
            },
            {
              "cmd": "sudo pacman -U /var/cache/pacman/pkg/firefox-VERSIÓN-x86_64.pkg.tar.zst"
            },
            {
              "p": "Para que pacman no actualice ese paquete de momento, añádelo en <code>/etc/pacman.conf</code> con la línea <code>IgnorePkg = firefox</code>. Acuérdate de quitarlo luego: mantener versiones viejas mucho tiempo en Arch es arriesgado."
            },
            {
              "cmd": "sudo pacdiff",
              "note": "Ordenar los archivos .pacnew: comparar la nueva configuración de ejemplo con la tuya y decidir qué quedarte."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo ves los archivos que instaló un paquete?",
          "a": [
            "pacman -Ql nombre",
            "pacman -Ss nombre",
            "pacman -R nombre"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde están las versiones viejas de los paquetes para volver atrás?",
          "a": [
            "/var/cache/pacman/pkg",
            "/tmp",
            "~/Downloads"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace pacdiff?",
          "a": [
            "Ayuda a ordenar los archivos .pacnew",
            "Desinstala pacman",
            "Compara dos sistemas"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-aur",
      "title": "El AUR a mano",
      "lessons": [
        {
          "title": "Compilar sin ayudante",
          "blocks": [
            {
              "p": "yay lo hace por ti, pero conviene saber qué pasa. Un paquete del AUR no es un programa, es una <b>receta</b>: un archivo PKGBUILD con el que el programa se construye en tu equipo."
            },
            {
              "cmd": "sudo pacman -S --needed base-devel git"
            },
            {
              "cmd": "git clone https://aur.archlinux.org/yay-bin.git && cd yay-bin"
            },
            {
              "cmd": "less PKGBUILD",
              "note": "¡Primero se lee la receta! Mira source (de dónde descarga) y los comandos de package()."
            },
            {
              "cmd": "makepkg -si",
              "note": "Compilar e instalar (con dependencias). Nunca ejecutes makepkg con sudo."
            }
          ]
        },
        {
          "title": "Cómo no caer",
          "blocks": [
            {
              "ul": [
                "Mira los votos y la popularidad en aur.archlinux.org.",
                "Revisa la fecha de la última actualización y los comentarios: ahí se avisa de los problemas.",
                "En un PKGBUILD es sospechoso todo lo que descarga de webs raras o hace <code>curl … | sh</code>.",
                "Al actualizar, yay muestra un diff de la receta. Léelo, sobre todo en paquetes poco conocidos."
              ]
            },
            {
              "cmd": "yay -Sua",
              "note": "Actualizar solo los paquetes del AUR."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es un PKGBUILD?",
          "a": [
            "Una receta para construir un paquete",
            "Un programa ya hecho",
            "Los registros de pacman"
          ],
          "ok": 0
        },
        {
          "q": "¿Se puede ejecutar makepkg con sudo?",
          "a": [
            "No, makepkg se ejecuta como usuario normal",
            "Sí, así se hace",
            "Solo los viernes"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué es sospechoso en un PKGBUILD?",
          "a": [
            "Descargas de webs raras y curl | sh",
            "Los comentarios",
            "El campo pkgver"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-archive",
      "title": "Archivos comprimidos",
      "lessons": [
        {
          "title": "tar y sus amigos",
          "blocks": [
            {
              "p": "<b>tar</b> junta muchos archivos en uno, y gzip, xz o zstd lo comprimen. Recuerda las letras: <b>c</b> crear, <b>x</b> extraer, <b>t</b> listar, <b>f</b> archivo, <b>v</b> detallado."
            },
            {
              "cmd": "tar -czf backup.tar.gz ~/Documents",
              "note": "Empaquetar con gzip."
            },
            {
              "cmd": "tar --zstd -cf backup.tar.zst ~/Documents",
              "note": "zstd: más rápido y suele comprimir mejor. Los paquetes de Arch también usan zstd."
            },
            {
              "cmd": "tar -xf backup.tar.gz -C ~/restore",
              "note": "Extraer en una carpeta (tar detecta solo la compresión)."
            },
            {
              "cmd": "tar -tf backup.tar.gz | head",
              "note": "Ver qué hay dentro sin extraerlo."
            }
          ]
        },
        {
          "title": "zip, 7z y rar",
          "blocks": [
            {
              "cmd": "zip -r photos.zip ~/Pictures",
              "note": "Cualquier sistema entiende zip: ideal para amigos con Windows."
            },
            {
              "cmd": "unzip photos.zip -d photos"
            },
            {
              "cmd": "sudo pacman -S 7zip && 7z x archive.7z",
              "note": "7z extrae casi todo, también .rar."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué letra de tar significa «extraer»?",
          "a": [
            "x",
            "c",
            "z"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo ves el contenido de un archivo comprimido sin extraerlo?",
          "a": [
            "tar -tf archivo",
            "tar -xf archivo",
            "cat archivo"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué formato es más cómodo para enviar a un amigo con Windows?",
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
      "title": "Tus propios scripts",
      "lessons": [
        {
          "title": "Tu primer script",
          "blocks": [
            {
              "p": "Un script es un archivo de texto con comandos. La primera línea (el <b>shebang</b>) dice con qué se ejecuta:"
            },
            {
              "cmd": "#!/bin/bash\nset -euo pipefail\nname=${1:-amigo}\necho \"¡Hola, $name! Hoy es $(date +%A)\"",
              "note": "set -euo pipefail: parar en el primer error. $1 es el primer argumento, :-amigo un valor por defecto. $(…) inserta la salida de un comando."
            }
          ]
        },
        {
          "title": "Condiciones y bucles",
          "blocks": [
            {
              "cmd": "if [ -f ~/.bashrc ]; then\n  echo \"bashrc existe\"\nelse\n  echo \"no hay bashrc\"\nfi",
              "note": "-f existe el archivo, -d carpeta, -z texto vacío. ¡Los espacios dentro de [ ] son obligatorios!"
            },
            {
              "cmd": "for f in ~/Pictures/*.png; do\n  echo \"Encontré: $f\"\ndone"
            },
            {
              "p": "Un ejemplo real: renombrar todas las capturas añadiendo la fecha:"
            },
            {
              "cmd": "for f in Screenshot*.png; do mv -- \"$f\" \"$(date +%F)-$f\"; done"
            },
            {
              "tip": "Revisa tus scripts con <b>shellcheck</b> (<code>sudo pacman -S shellcheck</code>): encuentra errores que, si no, saldrían en el peor momento."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es el shebang?",
          "a": [
            "La primera línea #! que dice con qué ejecutar el script",
            "Un error de bash",
            "Un comentario al final"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué guarda $1?",
          "a": [
            "El primer argumento del script",
            "El precio del script",
            "El número de línea"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace set -e?",
          "a": [
            "Para el script en el primer error",
            "Activa los emoji",
            "Borra las variables"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-boot",
      "title": "Cómo arranca Linux",
      "lessons": [
        {
          "title": "La cadena de arranque",
          "blocks": [
            {
              "ol": [
                "<b>UEFI</b> (el firmware de la placa) encuentra la partición EFI y lanza desde ella el gestor de arranque.",
                "El <b>initramfs</b> es un sistema diminuto y temporal: lleva los controladores para encontrar y montar la partición raíz de verdad (Btrfs, cifrado, NVMe).",
                "El kernel lanza <b>systemd</b> (PID 1), y systemd arranca todos los servicios y la pantalla de inicio de sesión."
              ]
            },
            {
              "cmd": "systemd-analyze",
              "note": "Cuánto tardó cada fase del arranque."
            },
            {
              "cmd": "systemd-analyze blame | head",
              "note": "Qué servicios tardan más en arrancar."
            }
          ]
        },
        {
          "title": "Parámetros del kernel e initramfs",
          "blocks": [
            {
              "p": "Los parámetros del kernel están en <code>/etc/kernel/cmdline</code>. Tras editarlo, actualiza el menú de arranque:"
            },
            {
              "p": "El GRUB de reserva tiene sus propios ajustes: <code>/etc/default/grub</code>, luego <code>sudo grub-mkconfig -o /boot/grub/grub.cfg</code>."
            },
            {
              "cmd": "cat /proc/cmdline",
              "note": "Con qué parámetros arrancó el kernel ahora."
            },
            {
              "p": "Lo que lleva el initramfs se define en <code>/etc/mkinitcpio.conf</code> (líneas MODULES y HOOKS). Tras editarlo, regenéralo:"
            },
            {
              "cmd": "sudo mkinitcpio -P"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es el initramfs?",
          "a": [
            "Un sistema diminuto y temporal que monta la raíz de verdad",
            "Un archivo de intercambio",
            "El menú de arranque"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué se lanza como primer proceso (PID 1)?",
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
      "title": "El kernel y los módulos",
      "lessons": [
        {
          "title": "Kernels y módulos",
          "blocks": [
            {
              "cmd": "uname -r",
              "note": "La versión del kernel en uso."
            },
            {
              "cmd": "sudo pacman -S linux-lts linux-lts-headers",
              "note": "Un kernel de repuesto: si el nuevo rompe algo, arrancas con el LTS."
            },
            {
              "cmd": "lsmod | head",
              "note": "Módulos (controladores) cargados."
            },
            {
              "cmd": "modinfo btusb",
              "note": "Qué es un módulo y qué parámetros acepta."
            }
          ]
        },
        {
          "title": "Listas negras, DKMS, sysctl",
          "blocks": [
            {
              "p": "¿Un módulo molesta (un controlador de webcam con fallos, por ejemplo)? Bloquéalo:"
            },
            {
              "cmd": "echo 'blacklist uvcvideo' | sudo tee /etc/modprobe.d/no-webcam.conf"
            },
            {
              "p": "<b>DKMS</b> recompila los módulos de terceros (nvidia-580xx, por ejemplo) para cada kernel nuevo. Para eso hacen falta las cabeceras: <code>linux-headers</code> de cada kernel instalado."
            },
            {
              "cmd": "dkms status"
            },
            {
              "p": "<b>sysctl</b> cambia parámetros del kernel en caliente. Los permanentes van en <code>/etc/sysctl.d/*.conf</code>:"
            },
            {
              "cmd": "sysctl vm.swappiness"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Para qué tener linux-lts junto a linux?",
          "a": [
            "Un kernel de repuesto si el nuevo rompe algo",
            "Para que los juegos vayan más rápido",
            "El Wi-Fi lo exige"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace DKMS?",
          "a": [
            "Recompila módulos de terceros para el kernel nuevo",
            "Borra kernels viejos",
            "Actualiza la BIOS"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde van los ajustes permanentes de sysctl?",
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
      "title": "Btrfs en serio",
      "lessons": [
        {
          "title": "Subvolúmenes e instantáneas",
          "blocks": [
            {
              "cmd": "sudo btrfs subvolume list /"
            },
            {
              "cmd": "sudo snapper -c root list",
              "note": "Instantáneas del sistema. Usan copia en escritura: casi no ocupan espacio mientras los archivos no cambien."
            },
            {
              "cmd": "sudo snapper -c root create -d \"antes del experimento\"",
              "note": "Una instantánea manual antes de cambios arriesgados."
            },
            {
              "cmd": "sudo snapper -c root status 41..42",
              "note": "Qué cambió entre dos instantáneas."
            }
          ]
        },
        {
          "title": "Compresión y salud",
          "blocks": [
            {
              "cmd": "sudo pacman -S compsize && sudo compsize /usr",
              "note": "Cuánto ahorra de verdad la compresión."
            },
            {
              "cmd": "sudo btrfs filesystem usage /",
              "note": "La imagen exacta del espacio (df miente en Btrfs)."
            },
            {
              "cmd": "sudo btrfs scrub start / && sudo btrfs scrub status /",
              "note": "Comprobar todos los datos con sus sumas. Conviene una vez al mes."
            },
            {
              "warn": "<code>btrfs check --repair</code> es el último recurso, solo si te lo aconseja gente que sabe y con copia de seguridad. Puede empeorarlo todo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Por qué volver atrás el sistema no toca tus archivos de home?",
          "a": [
            "home es un subvolumen aparte, @home",
            "Snapper no sabe volver atrás",
            "Los archivos de home son de solo lectura"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué comprueba los datos de Btrfs con sus sumas?",
          "a": [
            "btrfs scrub",
            "fsck.vfat",
            "rm -rf"
          ],
          "ok": 0
        },
        {
          "q": "¿Las instantáneas sustituyen a las copias de seguridad?",
          "a": [
            "No, están en el mismo disco",
            "Sí, del todo",
            "Solo en SSD"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-units",
      "title": "Tus propios servicios y temporizadores",
      "lessons": [
        {
          "title": "Tu propio servicio",
          "blocks": [
            {
              "p": "Un servicio se describe con un archivo <b>unit</b>. Los tuyos del sistema van en <code>/etc/systemd/system/</code>, los de usuario en <code>~/.config/systemd/user/</code>."
            },
            {
              "cmd": "[Unit]\nDescription=Mi bot\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nExecStart=/home/student/bot/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=default.target",
              "note": "~/.config/systemd/user/bot.service — un bot que se reinicia si se cae."
            },
            {
              "cmd": "systemctl --user daemon-reload && systemctl --user enable --now bot"
            },
            {
              "cmd": "loginctl enable-linger $USER",
              "note": "Para que los servicios de usuario funcionen aunque no hayas iniciado sesión."
            }
          ]
        },
        {
          "title": "Cambios y temporizadores",
          "blocks": [
            {
              "p": "Los archivos unit del sistema no se editan directamente (una actualización los sobrescribiría). Se usa un <b>drop-in</b>:"
            },
            {
              "cmd": "sudo systemctl edit sddm",
              "note": "Abre un editor para un archivo de anulación. Lo que escribas ahí sobrevive a las actualizaciones."
            },
            {
              "p": "Un temporizador es un .timer y un .service con el mismo nombre:"
            },
            {
              "cmd": "[Timer]\nOnCalendar=daily\nPersistent=true\n\n[Install]\nWantedBy=timers.target",
              "note": "backup.timer: lanza backup.service una vez al día. Persistent — recupera una ejecución perdida si el PC estaba apagado."
            },
            {
              "cmd": "systemd-analyze calendar \"Mon *-*-* 10:00\"",
              "note": "Comprobar un horario: cuándo salta la próxima vez."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Dónde van tus servicios de usuario?",
          "a": [
            "~/.config/systemd/user/",
            "/boot",
            "/tmp"
          ],
          "ok": 0
        },
        {
          "q": "¿Cuál es la forma correcta de cambiar un servicio del sistema?",
          "a": [
            "sudo systemctl edit nombre (un drop-in)",
            "Editar el archivo de /usr/lib/systemd directamente",
            "No se puede"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace Persistent=true en un temporizador?",
          "a": [
            "Recupera una ejecución perdida",
            "Impide pararlo",
            "Lo lanza cada segundo"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-net",
      "title": "La red por dentro",
      "lessons": [
        {
          "title": "Conexiones y DNS",
          "blocks": [
            {
              "cmd": "nmcli connection show"
            },
            {
              "cmd": "nmcli connection modify \"Mi red\" ipv4.dns \"1.1.1.1 9.9.9.9\" ipv4.ignore-auto-dns yes",
              "note": "Tu propio DNS para una red. Aplicar: nmcli connection up \"Mi red\"."
            },
            {
              "p": "<code>/etc/hosts</code> es una «agenda» local: nombre → IP. Práctica para servidores de casa:"
            },
            {
              "cmd": "192.168.1.50  pi.home",
              "note": "Una línea en /etc/hosts. Ahora ssh student@pi.home."
            }
          ]
        },
        {
          "title": "Cortafuegos y VPN",
          "blocks": [
            {
              "cmd": "sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp",
              "note": "SSH solo desde la red de casa."
            },
            {
              "cmd": "sudo ufw status numbered",
              "note": "Reglas numeradas; borrar una: sudo ufw delete N."
            },
            {
              "p": "<b>VPN, con sinceridad:</b> el <b>WireGuard</b> normal va integrado en el kernel y es muy rápido, pero en Rusia (igual que OpenVPN) suele estar bloqueado: los bloqueos reconocen el propio protocolo. Funciona donde no lo bloquean, por ejemplo para entrar a tu propio servidor de casa. La configuración va en <code>/etc/wireguard/wg0.conf</code>:"
            },
            {
              "cmd": "sudo pacman -S wireguard-tools && sudo wg-quick up wg0",
              "note": "Desconectar: sudo wg-quick down wg0."
            },
            {
              "p": "Si WireGuard no conecta, hace falta un protocolo camuflado. <b>AmneziaWG</b> es un fork de WireGuard que oculta los paquetes reconocibles. Lo más fácil es la app <b>AmneziaVPN</b> del AUR: pegas la clave o la configuración de tu proveedor de VPN (o de tu propio servidor con Amnezia) y pulsas Conectar:"
            },
            {
              "cmd": "yay -S amneziavpn-bin",
              "note": "Para la terminal está amneziawg-tools + amneziawg-dkms (AUR): configuración en /etc/amnezia/amneziawg/awg0.conf, se inicia con sudo awg-quick up awg0."
            },
            {
              "p": "Si tu proveedor te da una <b>suscripción VLESS / Reality</b> (un enlace vless://… o una URL de suscripción), necesitas un cliente para ella: <b>Throne</b> (antes NekoRay) o <b>Hiddify</b>. Los dos están en el AUR: pegas el enlace y listo:"
            },
            {
              "cmd": "yay -S throne-bin",
              "note": "O yay -S hiddify. Los paquetes del AUR los hacen personas, no Arch: revisa lo que instalas y usa claves solo de tu propio proveedor."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Para qué sirve /etc/hosts?",
          "a": [
            "Asociar nombres a IP en local",
            "Guardar contraseñas del Wi-Fi",
            "Una lista de paquetes"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo permites SSH solo desde la red de casa?",
          "a": [
            "ufw allow from 192.168.1.0/24 to any port 22",
            "ufw disable",
            "ufw allow 22 para todos"
          ],
          "ok": 0
        },
        {
          "q": "WireGuard no conecta por los bloqueos. ¿Qué probar?",
          "a": [
            "AmneziaWG (la app AmneziaVPN) o un cliente VLESS/Reality",
            "Reinstalar el kernel",
            "Apagar el cortafuegos"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-sshd",
      "title": "Tu propio servidor SSH",
      "lessons": [
        {
          "title": "Apretando tornillos",
          "blocks": [
            {
              "cmd": "sudo pacman -S openssh && sudo systemctl enable --now sshd"
            },
            {
              "cmd": "PermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no",
              "note": "Solo claves, nada de root. ¡Antes comprueba que entrar con clave funciona!"
            },
            {
              "cmd": "sudo sshd -t && sudo systemctl reload sshd",
              "note": "sshd -t comprueba la configuración. Un error ahí puede dejarte fuera."
            },
            {
              "warn": "¿Editas SSH en un servidor remoto? Deja abierta una segunda sesión hasta probar el nuevo acceso. Si no, te puedes quedar fuera."
            }
          ]
        },
        {
          "title": "Túneles",
          "blocks": [
            {
              "cmd": "ssh -L 8080:localhost:80 user@server",
              "note": "El panel web del servidor (puerto 80) se abre en tu localhost:8080. No hace falta exponer nada a internet."
            },
            {
              "cmd": "ssh -D 1080 user@server",
              "note": "Un proxy SOCKS a través del servidor."
            },
            {
              "cmd": "sudo journalctl -u sshd | grep -i failed | tail",
              "note": "Quién intentó adivinar la contraseña."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué debes hacer antes de PasswordAuthentication no?",
          "a": [
            "Comprobar que entrar con clave funciona",
            "Borrar las claves",
            "Apagar el cortafuegos"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo compruebas errores en la configuración de sshd?",
          "a": [
            "sudo sshd -t",
            "ssh -v",
            "cat sshd"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace ssh -L 8080:localhost:80?",
          "a": [
            "Te trae el puerto del servidor",
            "Abre el puerto a internet",
            "Borra el puerto 80"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-perf",
      "title": "Rendimiento",
      "lessons": [
        {
          "title": "Encontrar el cuello de botella",
          "blocks": [
            {
              "table": {
                "head": [
                  "Herramienta",
                  "Qué muestra"
                ],
                "rows": [
                  [
                    "<code>btop</code>",
                    "Todo a la vez y bonito: CPU, memoria, discos, red, procesos"
                  ],
                  [
                    "<code>sudo iotop</code>",
                    "Quién machaca el disco"
                  ],
                  [
                    "<code>free -h</code>",
                    "Memoria y swap"
                  ],
                  [
                    "<code>sensors</code>",
                    "Temperaturas (paquete lm_sensors)"
                  ],
                  [
                    "<code>nvtop</code>",
                    "Carga de la tarjeta gráfica"
                  ],
                  [
                    "<code>journalctl -k -p 4</code>",
                    "Avisos del kernel: sobrecalentamiento, errores de disco"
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
          "title": "Memoria y CPU",
          "blocks": [
            {
              "p": "<b>zram</b> es swap comprimido en la propia memoria: cuando falta RAM, el sistema se ralentiza mucho menos que con swap en disco."
            },
            {
              "cmd": "zramctl",
              "note": "¿Hay zram? Para configurarlo: el paquete zram-generator y /etc/systemd/zram-generator.conf."
            },
            {
              "p": "El <b>governor</b> decide lo rápido que la CPU sube la frecuencia:"
            },
            {
              "cmd": "cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor"
            },
            {
              "cmd": "powerprofilesctl set performance",
              "note": "El perfil de rendimiento (o balanced / power-saver). Útil antes de jugar; en un portátil gasta más batería."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué es zram?",
          "a": [
            "Swap comprimido en la RAM",
            "Un nuevo tipo de SSD",
            "Un controlador gráfico"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué muestra quién carga el disco?",
          "a": [
            "iotop",
            "ping",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hacer antes de ajustar el rendimiento?",
          "a": [
            "Medir dónde está el cuello de botella",
            "Cambiarlo todo a la vez",
            "Reinstalar el sistema"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-gpu",
      "title": "Gráficos: Wayland, X11, controladores",
      "lessons": [
        {
          "title": "Quién dibuja la imagen",
          "blocks": [
            {
              "cmd": "echo $XDG_SESSION_TYPE",
              "note": "wayland o x11: sobre qué funciona tu sesión."
            },
            {
              "cmd": "sudo pacman -S vulkan-tools mesa-utils && vulkaninfo --summary && glxinfo -B",
              "note": "Qué tarjeta y qué controlador usan Vulkan y OpenGL."
            },
            {
              "p": "<b>Wayland</b> es el protocolo gráfico nuevo: más fluido, más seguro, mejor con monitores de distintas frecuencias. <b>X11</b> es el antiguo, pero algunos programas aún solo viven ahí. En Wayland funcionan gracias a <b>Xwayland</b>."
            }
          ]
        },
        {
          "title": "Gráficos híbridos y NVIDIA",
          "blocks": [
            {
              "p": "Un portátil con dos tarjetas: por defecto trabaja la integrada (ahorra batería), y lo pesado se lanza en la dedicada:"
            },
            {
              "cmd": "prime-run steam",
              "note": "El paquete nvidia-prime. Para AMD+AMD: DRI_PRIME=1 programa."
            },
            {
              "cmd": "cat /sys/module/nvidia_drm/parameters/modeset",
              "note": "Y — el modo que Wayland necesita con NVIDIA está activo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo sabes si usas Wayland o X11?",
          "a": [
            "echo $XDG_SESSION_TYPE",
            "uname -r",
            "ls /wayland"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué es Xwayland?",
          "a": [
            "Una forma de ejecutar programas X11 dentro de Wayland",
            "Un escritorio nuevo",
            "Un controlador de NVIDIA"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo lanzas un programa en la NVIDIA dedicada de un portátil?",
          "a": [
            "prime-run programa",
            "sudo programa",
            "nvidia programa --fast"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-pkg",
      "title": "Tu propio paquete y repositorio",
      "lessons": [
        {
          "title": "Un PKGBUILD desde cero",
          "blocks": [
            {
              "p": "Tu propio script o programa se instala mejor como paquete: pacman conoce sus archivos, lo actualiza y lo quita limpiamente."
            },
            {
              "cmd": "pkgname=localrepo-timer\npkgver=1.0\npkgrel=1\npkgdesc=\"Un temporizador con limón\"\narch=(any)\nlicense=(MIT)\ndepends=(bash libnotify)\nsource=(localrepo-timer)\nsha256sums=(SKIP)\n\npackage() {\n  install -Dm755 localrepo-timer \"$pkgdir/usr/bin/localrepo-timer\"\n}",
              "note": "Un PKGBUILD junto al script localrepo-timer."
            },
            {
              "cmd": "updpkgsums && makepkg --sign"
            },
            {
              "cmd": "namcap PKGBUILD *.pkg.tar.zst",
              "note": "Busca errores típicos: dependencias, permisos, rutas."
            },
            {
              "tip": "En vez de SKIP, pon sumas reales: <code>updpkgsums</code> (paquete pacman-contrib) las calcula por ti."
            }
          ]
        },
        {
          "title": "Tu propio repositorio",
          "blocks": [
            {
              "cmd": "repo-add --sign --include-sigs /srv/localrepo/localrepo.db.tar.zst /srv/localrepo/*.pkg.tar.zst"
            },
            {
              "cmd": "[localrepo]\nSigLevel = Required TrustedOnly\nServer = file:///srv/localrepo",
              "note": "Sección de /etc/pacman.conf. Comprueba la huella de la clave en cada equipo antes de confiar en ella en pacman. Solo quien publica el repositorio debe poder escribir en /srv/localrepo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Dónde pone package() los archivos?",
          "a": [
            "En $pkgdir, que luego se convierte en el paquete",
            "Directamente en /usr",
            "En tu carpeta personal"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué revisa un paquete en busca de errores típicos?",
          "a": [
            "namcap",
            "ping",
            "grep"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué comando crea la base de datos de un repositorio?",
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
      "title": "Contenedores",
      "lessons": [
        {
          "title": "Podman y Docker",
          "blocks": [
            {
              "p": "Un contenedor es una caja aislada con su propio minisistema. El programa de dentro no molesta al sistema principal y se borra con un comando."
            },
            {
              "cmd": "sudo pacman -S podman && podman run --rm -it archlinux bash",
              "note": "Un Arch limpio en un contenedor. --rm — borrarlo al salir. Podman funciona sin root."
            },
            {
              "cmd": "podman ps -a && podman images",
              "note": "Contenedores e imágenes. Limpiar: podman system prune."
            },
            {
              "p": "Docker funciona parecido (<code>sudo pacman -S docker && sudo systemctl enable --now docker</code>), pero a través de un servicio de root."
            }
          ]
        },
        {
          "title": "distrobox y Flatpak",
          "blocks": [
            {
              "p": "<b>distrobox</b> ejecuta otra distro en un contenedor, pero con tu carpeta personal, sonido y gráficos. ¿Un programa que solo existe para Ubuntu? Sin problema:"
            },
            {
              "cmd": "sudo pacman -S distrobox podman && distrobox create -n ubuntu -i ubuntu:24.04 && distrobox enter ubuntu"
            },
            {
              "p": "Los permisos de las apps Flatpak (carpetas, dispositivos) se ven y cambian fácilmente en <b>Flatseal</b>:"
            },
            {
              "cmd": "flatpak install flathub com.github.tchx84.Flatseal"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué hace podman run --rm?",
          "a": [
            "Borra el contenedor al salir",
            "Borra la imagen",
            "Desinstala podman"
          ],
          "ok": 0
        },
        {
          "q": "¿Para qué sirve distrobox?",
          "a": [
            "Ejecutar programas de otras distros como si fueran nativos",
            "Acelerar el Wi-Fi",
            "Hacer instantáneas de Btrfs"
          ],
          "ok": 0
        },
        {
          "q": "¿Dónde cambias fácilmente los permisos de las apps Flatpak?",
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
      "title": "Máquinas virtuales",
      "lessons": [
        {
          "title": "Instalar KVM",
          "blocks": [
            {
              "cmd": "grep -Ec '(vmx|svm)' /proc/cpuinfo",
              "note": "Más de cero — la CPU admite virtualización. Si sale 0, activa VT-x/AMD-V (SVM) en la BIOS."
            },
            {
              "cmd": "sudo pacman -S qemu-desktop libvirt virt-manager dnsmasq edk2-ovmf swtpm",
              "note": "edk2-ovmf — UEFI, swtpm — el TPM que pide Windows 11."
            },
            {
              "cmd": "sudo systemctl enable --now libvirtd && sudo usermod -aG libvirt $USER",
              "note": "Cierra sesión y vuelve a entrar para que se aplique el grupo."
            },
            {
              "p": "Luego abre <b>Virtual Machine Manager</b>, pulsa «Crear una máquina virtual» y elige una ISO. Para casos sencillos también está <b>GNOME Boxes</b>."
            }
          ]
        },
        {
          "title": "Que vaya rápido",
          "blocks": [
            {
              "ul": [
                "Disco y red — tipo <b>virtio</b>: bastante más rápidos que los emulados. Windows necesita los controladores virtio-win (una ISO de la web de Fedora).",
                "CPU — modo <b>host-passthrough</b>.",
                "No le des a la VM más de la mitad de núcleos y memoria; el anfitrión también tiene que vivir."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Cómo compruebas que la CPU admite virtualización?",
          "a": [
            "grep -Ec '(vmx|svm)' /proc/cpuinfo",
            "uname -r",
            "lsusb"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué tipo de disco y red es el más rápido en KVM?",
          "a": [
            "virtio",
            "IDE",
            "disquete"
          ],
          "ok": 0
        },
        {
          "q": "¿A qué grupo te unes para libvirt?",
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
      "title": "Seguridad a fondo",
      "lessons": [
        {
          "title": "Cifrado y sudo",
          "blocks": [
            {
              "p": "<b>LUKS</b> cifra una partición entera: si te roban el portátil, sin la contraseña no se pueden leer los datos. Cifrar un USB:"
            },
            {
              "cmd": "sudo cryptsetup luksFormat /dev/sdX1",
              "note": "¡BORRA todo lo de la partición! Luego: sudo cryptsetup open /dev/sdX1 secret && sudo mkfs.ext4 /dev/mapper/secret"
            },
            {
              "cmd": "sudo cryptsetup luksDump /dev/sdX1",
              "note": "Detalles del cifrado y de las ranuras de claves."
            },
            {
              "p": "Los permisos de sudo solo se editan con <code>visudo</code>: revisa la sintaxis, así no te quedas sin sudo."
            },
            {
              "cmd": "sudo EDITOR=nano visudo -f /etc/sudoers.d/10-student"
            },
            {
              "warn": "Un sudoers roto = sin sudo. Así que solo visudo, nunca un editor normal."
            }
          ]
        },
        {
          "title": "Arch Linux · pacman",
          "blocks": [
            {
              "p": "Sprawdź zegar i pakiet archlinux-keyring. Nie wyłączaj weryfikacji podpisów."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Con qué se editan los permisos de sudo?",
          "a": [
            "visudo",
            "nano /etc/sudoers directamente",
            "chmod 777"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué hace cryptsetup luksFormat con una partición?",
          "a": [
            "Crea una partición cifrada borrando los datos",
            "Comprueba el disco",
            "Acelera el disco"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-rescue",
      "title": "Reparaciones extremas",
      "lessons": [
        {
          "title": "Averías típicas",
          "blocks": [
            {
              "table": {
                "head": [
                  "Problema",
                  "Solución"
                ],
                "rows": [
                  [
                    "«unable to lock database»",
                    "¿pacman no está en marcha? Entonces <code>sudo rm /var/lib/pacman/db.lck</code>"
                  ],
                  [
                    "Una actualización se cortó (luz, batería)",
                    "Desde la consola o un chroot: <code>sudo pacman -Syu</code>, luego <code>sudo mkinitcpio -P</code>"
                  ],
                  [
                    "«invalid or corrupted package (PGP signature)»",
                    "Actualiza el keyring (ver el capítulo anterior)"
                  ],
                  [
                    "No arrancan los gráficos",
                    "Ctrl+Alt+F3, el registro: <code>journalctl -b -1 -p 3</code> (errores del arranque anterior)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Un chroot completo",
          "blocks": [
            {
              "cmd": "lsblk -f\nsudo mount -o subvol=@ /dev/nvme0n1p2 /mnt\nsudo mount /dev/nvme0n1p1 /mnt/boot/efi\nsudo arch-chroot /mnt",
              "note": "Przykład Btrfs. Sprawdź partycje, podwolumin i punkty montowania w lsblk oraz fstab."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "pacman dice «unable to lock database» pero no está en marcha. ¿Qué haces?",
          "a": [
            "Borrar /var/lib/pacman/db.lck",
            "Reinstalar el sistema",
            "Desinstalar pacman"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo arrancas en modo mínimo desde el menú de arranque?",
          "a": [
            "Añadiendo systemd.unit=rescue.target",
            "Pulsando F12",
            "Añadiendo quiet"
          ],
          "ok": 0
        },
        {
          "q": "¿Cómo ves los errores del arranque anterior?",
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
      "title": "Informes de errores y Git",
      "lessons": [
        {
          "title": "Git en cinco minutos",
          "blocks": [
            {
              "table": {
                "head": [
                  "Comando",
                  "Qué hace"
                ],
                "rows": [
                  [
                    "<code>git status</code>",
                    "Qué ha cambiado"
                  ],
                  [
                    "<code>git diff</code>",
                    "Los cambios en sí"
                  ],
                  [
                    "<code>git add archivo</code>",
                    "Prepararlo para guardar"
                  ],
                  [
                    "<code>git commit -m \"qué hice\"</code>",
                    "Guardar una versión"
                  ],
                  [
                    "<code>git log --oneline</code>",
                    "El historial"
                  ],
                  [
                    "<code>git switch -c fix-typo</code>",
                    "Una rama nueva para tus cambios"
                  ]
                ]
              }
            },
            {
              "tip": "Guardar tus configuraciones en git es un gran hábito: cualquier cambio fallido se deshace, y pasarlas a un ordenador nuevo es un solo comando."
            }
          ]
        },
        {
          "title": "Cómo ayudar",
          "blocks": [
            {
              "ul": [
                "La <b>Arch Wiki</b> la escriben usuarios como tú. ¿Ves algo mal? Corrígelo: es el mejor regalo al mundo Linux.",
                "Ayuda a los novatos en el chat: explicárselo a otro es la mejor forma de entenderlo tú."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "¿Qué debe incluir un informe de fallo?",
          "a": [
            "Los pasos, lo esperado, lo que pasó y un registro",
            "Solo «no funciona»",
            "Una captura de tu fondo de pantalla"
          ],
          "ok": 0
        },
        {
          "q": "¿Qué comando guarda una versión en git?",
          "a": [
            "git commit",
            "git status",
            "git log"
          ],
          "ok": 0
        },
        {
          "q": "¿Quién escribe la Arch Wiki?",
          "a": [
            "Los usuarios, y tú también puedes",
            "Solo empleados de Microsoft",
            "Nadie, se escribe sola"
          ],
          "ok": 0
        }
      ]
    }
  ],
  "ui": {
    "language": "Idioma",
    "continue": "Continuar",
    "next": "Siguiente",
    "prev": "Atrás",
    "copy": "Copiar",
    "quiz": "Ponte a prueba",
    "correct": "¡Correcto!",
    "wrong": "Nop, inténtalo otra vez.",
    "keysTitle": "Atajos de teclado",
    "keyCombo": "Teclas",
    "keyAction": "Qué hace",
    "everywhere": "Funciona casi en todas partes",
    "chapter": "Capítulo",
    "reset": "Empezar de nuevo",
    "yourDesktop": "Tu escritorio"
  }
};
