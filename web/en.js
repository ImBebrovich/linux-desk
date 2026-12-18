courses.en = {
  "keydesc": {
    "copy": "Copy",
    "paste": "Paste",
    "undo": "Undo",
    "save": "Save",
    "termCopy": "Copy in the terminal",
    "termPaste": "Paste in the terminal",
    "complete": "Complete a command or path (terminal)",
    "tty": "Emergency text console (back: Ctrl+Alt+F1 or F2)",
    "layout": "Switch keyboard layout (default)",
    "menu": "App menu",
    "krunner": "KRunner: search and launch anything",
    "term": "Terminal",
    "files": "File manager",
    "close": "Close window",
    "switch": "Switch windows",
    "overview": "Overview of windows and desktops",
    "desktop": "Show desktop",
    "tile": "Snap window to half of the screen",
    "maximize": "Maximize window",
    "ws": "Switch workspace",
    "lock": "Lock screen",
    "screenshot": "Screenshot",
    "taskmgr": "System monitor (task manager)",
    "apps": "All applications",
    "hide": "Minimize window",
    "notifications": "Notifications and calendar",
    "logout": "Log out / power off",
    "tilingToggle": "Toggle auto-tiling",
    "focus": "Focus the neighbouring window",
    "move": "Move window",
    "launcher": "App launcher",
    "deskMenu": "Click the desktop: main menu",
    "fullscreen": "Fullscreen",
    "float": "Make window floating",
    "moveWs": "Send window to workspace N",
    "dragWin": "Drag window",
    "resize": "Resize window",
    "help": "This cheat sheet",
    "exit": "Leave the session",
    "scroll": "Scroll the window strip",
    "colWidth": "Change column width",
    "tabbed": "Tabbed windows",
    "reload": "Reload config",
    "nextLayout": "Next window layout"
  },
  "term": {
    "title": "Practice terminal",
    "inputLabel": "Command",
    "missionsTitle": "Missions",
    "reset": "Start over",
    "welcome": "Type help for commands. Use only demo for sudo.",
    "help": "Available: ls, cd, pwd, mkdir, touch, cat, echo, cp, mv, rm, clear, history, whoami, date, uname, fastfetch, sudo, pacman, cowsay, sl, man\nTips: Tab completes, ↑/↓ browse history, Ctrl+C cancels, Ctrl+L clears.",
    "notFound": "bash: {0}: command not found",
    "noSuch": "{0}: no such file or directory",
    "notDir": "{0}: not a directory",
    "isDir": "{0}: is a directory",
    "exists": "{0}: already exists",
    "missing": "{0}: missing arguments",
    "rmNo": "rm: Operation not permitted",
    "rmHint": "(directories need rm -r)",
    "noNano": "nano / vim: unavailable in practice mode",
    "man": "man {0}: on a real system you'd see the manual here. Quit man with q.",
    "needRoot": "error: you cannot perform this operation unless you are root. (You need sudo!)",
    "upgraded": "System updated! Every package is fresh ✨",
    "installed": "Done! {0} is installed. Try running it.",
    "ynHint": "[Y/n] → Enter = yes",
    "pacmanHelp": "Use: pacman -Ss (search), sudo pacman -S (install), sudo pacman -R (remove), sudo pacman -Syu (update)",
    "yaySandbox": "yay works just like pacman, but also with AUR packages. There's no AUR in the sandbox.",
    "sudoPrompt": "[sudo] demo:",
    "sudoEmpty": "sudo: type demo",
    "noExit": "exit: Practice terminal",
    "allDone": "Practice complete",
    "pkgDesc": {
      "cowsay": "A talking cow in the terminal",
      "sl": "A train for people who mistype ls",
      "cmatrix": "The Matrix in your terminal",
      "gimp": "Image editor",
      "steam": "Valve's game store",
      "firefox": "Web browser",
      "lolcat": "Rainbow text",
      "htop": "Process viewer",
      "neofetch": "fastfetch's older brother",
      "telegram": "Messenger"
    },
    "files": {
      "todo": "1. pwd\n2. ls -la\n3. cd Documents\n"
    }
  },
  "missions": {
    "basics": [
      "Find out where you are: <code>pwd</code>",
      "See what's in the folder: <code>ls</code>",
      "Go into Documents: <code>cd Documents</code>",
      "Go back up one level: <code>cd ..</code>",
      "Create a folder called notes: <code>mkdir notes</code>",
      "Create an empty file inside it: <code>touch notes/plan.txt</code>",
      "Write some text into it: <code>echo \"Linux\" > notes/plan.txt</code>",
      "Read the file: <code>cat notes/plan.txt</code>",
      "Make a copy: <code>cp notes/plan.txt notes/copy.txt</code>",
      "Delete the copy: <code>rm notes/copy.txt</code>"
    ],
    "packages": [
      "Search for a package: <code>pacman -Ss cowsay</code>",
      "Install it (don't forget sudo!): <code>sudo pacman -S cowsay</code>",
      "Run it: <code>cowsay Linux</code>",
      "Update the whole system: <code>sudo pacman -Syu</code>",
      "Remove cowsay: <code>sudo pacman -R cowsay</code>"
    ]
  },
  "chapters": [
    {
      "id": "hello",
      "title": "Getting started with Linux",
      "lessons": [
        {
          "title": "Which system am I using?",
          "blocks": [
            {
              "p": "Linux is the kernel. A distribution bundles it with software and tools to install packages. Debian and Ubuntu use APT, Fedora uses DNF, and Arch Linux uses pacman."
            },
            {
              "cmd": "cat /etc/os-release"
            },
            {
              "p": "Look for PRETTY_NAME or NAME in a Linux terminal. On Windows you can finish the course in the simulator. For real Linux commands, open WSL if installed."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which package manager does Ubuntu use?",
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
      "title": "The desktop",
      "lessons": [
        {
          "title": "What a desktop environment is",
          "blocks": [
            {
              "p": "Your desktop environment controls how windows, menus and panels look and behave."
            },
            {
              "p": "There are two big families:"
            },
            {
              "ul": [
                "<b>Classic desktops</b> (KDE Plasma, GNOME, Cinnamon, Xfce…): you drag windows with the mouse, there's a taskbar and a menu.",
                "<b>Tiling window managers</b> (Hyprland, Sway, i3, Niri…): windows arrange themselves as tiles, mostly keyboard-driven. They have their own chapter."
              ]
            }
          ]
        },
        {
          "title": "Your desktop's hotkeys",
          "blocks": [
            {
              "p": "Here are the most useful shortcuts for your desktop. <kbd>Super</kbd> is the key with the Windows logo."
            },
            {
              "keys": true
            },
            {
              "tip": "A full cheat sheet for every desktop is in “Hotkeys” at the very bottom of the chapter list."
            }
          ]
        },
        {
          "title": "Windows and workspaces",
          "blocks": [
            {
              "p": "<b>Virtual workspaces</b> are several “screens” you can switch between. For example, the browser on the first, music and chats on the second, a game on the third. Less clutter."
            },
            {
              "ul": [
                "Drag a window to the screen edge and it fills half the screen (in almost every desktop).",
                "Double-click a window title to maximize it.",
                "Scrolling over the taskbar or workspace switcher often switches workspaces."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which key is called Super?",
          "a": [
            "Shift",
            "The key with the Windows logo",
            "Space"
          ],
          "ok": 1
        },
        {
          "q": "Can you change desktop without reinstalling?",
          "a": [
            "No, only by reinstalling",
            "Yes, install another and pick it at login",
            "Only via BIOS"
          ],
          "ok": 1
        },
        {
          "q": "What are virtual workspaces for?",
          "a": [
            "Spreading windows across several “screens”",
            "Running Windows",
            "Backups"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "files",
      "title": "Files and folders",
      "lessons": [
        {
          "title": "Your home: /home/name",
          "blocks": [
            {
              "p": "All your files live in your <b>home folder</b>: <code>/home/your_name</code>. Its short form is <code>~</code> (tilde). Inside are the standard folders: Documents, Downloads, Pictures, Music, Videos, Desktop."
            },
            {
              "p": "Linux has no drive letters. The whole system is one big tree starting at the root <code>/</code>:"
            },
            {
              "table": {
                "head": [
                  "Folder",
                  "What's there"
                ],
                "rows": [
                  [
                    "<code>/home</code>",
                    "Users' home folders. Your files are here"
                  ],
                  [
                    "<code>/etc</code>",
                    "System-wide settings (text files)"
                  ],
                  [
                    "<code>/usr</code>",
                    "Installed programs and their data"
                  ],
                  [
                    "<code>/boot</code>",
                    "Kernel and bootloader. Better not touch"
                  ],
                  [
                    "<code>/tmp</code>",
                    "Temporary files, cleared on reboot"
                  ],
                  [
                    "<code>/run/media/name</code>",
                    "USB sticks and external drives appear here"
                  ],
                  [
                    "<code>/mnt</code>",
                    "A place for mounting disks by hand"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Hidden files and letter case",
          "blocks": [
            {
              "p": "Files and folders whose name starts with a dot (like <code>.config</code>) are <b>hidden</b>. Programs keep their settings there. Show them in the file manager with <kbd>Ctrl</kbd> + <kbd>H</kbd>."
            },
            {
              "p": "Linux is case-sensitive: <code>Plan.txt</code> and <code>plan.txt</code> are two different files!"
            },
            {
              "tip": "Almost all your app settings live in <code>~/.config</code>. If an app goes crazy, renaming its folder there often helps: the app recreates fresh settings."
            }
          ]
        },
        {
          "title": "USB sticks and drives",
          "blocks": [
            {
              "p": "Plug in a USB stick and it appears in the file manager's sidebar. Click it to open. Before unplugging, click the “⏏ eject” icon, otherwise files may not finish writing."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What does ~ mean in a path?",
          "a": [
            "The system root",
            "Your home folder",
            "The trash"
          ],
          "ok": 1
        },
        {
          "q": "What is the topmost folder called in Linux?",
          "a": [
            "C:",
            "/ (root)",
            "home"
          ],
          "ok": 1
        },
        {
          "q": "Which files are hidden?",
          "a": [
            "Those starting with a dot",
            "Those bigger than 1 GB",
            "Only system files"
          ],
          "ok": 0
        },
        {
          "q": "plan.txt and Plan.txt are…",
          "a": [
            "The same file",
            "Two different files"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "terminal",
      "title": "The terminal, no fear",
      "lessons": [
        {
          "title": "Why use a terminal",
          "blocks": [
            {
              "p": "The terminal is a window where you type commands as text. Sounds scary, but it's very handy: one line replaces a dozen clicks, and online guides almost always give instructions as commands."
            },
            {
              "table": {
                "head": [
                  "Command",
                  "What it does",
                  "Example"
                ],
                "rows": [
                  [
                    "<code>pwd</code>",
                    "Show where I am",
                    "<code>pwd</code>"
                  ],
                  [
                    "<code>ls</code>",
                    "List files in a folder",
                    "<code>ls -la</code> (incl. hidden)"
                  ],
                  [
                    "<code>cd</code>",
                    "Change folder",
                    "<code>cd Documents</code>, <code>cd ..</code>, <code>cd ~</code>"
                  ],
                  [
                    "<code>mkdir</code>",
                    "Create a folder",
                    "<code>mkdir notes</code>"
                  ],
                  [
                    "<code>touch</code>",
                    "Create an empty file",
                    "<code>touch note.txt</code>"
                  ],
                  [
                    "<code>cat</code>",
                    "Show a file's contents",
                    "<code>cat note.txt</code>"
                  ],
                  [
                    "<code>cp</code>",
                    "Copy",
                    "<code>cp a.txt b.txt</code>"
                  ],
                  [
                    "<code>mv</code>",
                    "Move or rename",
                    "<code>mv a.txt new.txt</code>"
                  ],
                  [
                    "<code>rm</code>",
                    "Delete (no trash!)",
                    "<code>rm a.txt</code>, <code>rm -r folder</code>"
                  ],
                  [
                    "<code>nano</code>",
                    "Simple text editor",
                    "<code>nano note.txt</code>"
                  ]
                ]
              }
            },
            {
              "warn": "<code>rm</code> deletes immediately and forever, skipping the trash. Re-read the command before pressing Enter!"
            }
          ]
        },
        {
          "title": "Practice in the sandbox",
          "blocks": [
            {
              "terminal": "basics"
            }
          ]
        },
        {
          "title": "Handy tricks",
          "blocks": [
            {
              "ul": [
                "<kbd>Tab</kbd> completes a command or file name. Press twice to see options.",
                "<kbd>↑</kbd> and <kbd>↓</kbd> browse your command history.",
                "<kbd>Ctrl</kbd>+<kbd>C</kbd> in a terminal <b>stops</b> a command, it doesn't copy! Copy here is <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>, paste is <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>.",
                "<code>man command</code> shows the manual (quit: <kbd>q</kbd>). Shorter: <code>command --help</code>.",
                "<code>clear</code> or <kbd>Ctrl</kbd>+<kbd>L</kbd> clear the screen."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which command lists files in a folder?",
          "a": [
            "cd",
            "ls",
            "rm"
          ],
          "ok": 1
        },
        {
          "q": "How do you go up one level?",
          "a": [
            "cd ..",
            "cd /",
            "up"
          ],
          "ok": 0
        },
        {
          "q": "What does Ctrl+C do in a terminal?",
          "a": [
            "Copies text",
            "Stops the current command",
            "Closes the window"
          ],
          "ok": 1,
          "why": "To copy in a terminal use Ctrl+Shift+C."
        },
        {
          "q": "Where do files deleted with rm go?",
          "a": [
            "To the trash",
            "They're gone for good",
            "To /tmp"
          ],
          "ok": 1
        }
      ]
    },
    {
      "id": "sudo",
      "title": "Permissions and sudo",
      "lessons": [
        {
          "title": "root and sudo",
          "blocks": [
            {
              "p": "Linux has a superuser called <b>root</b>: root can do anything, including breaking the system. So normally you work as your own user, and when you need something important (installing an app, changing a system setting) you put <code>sudo</code> in front of the command."
            },
            {
              "cmd": "sudo pacman -Syu",
              "note": "sudo = “run this as administrator”. It asks for your password."
            },
            {
              "warn": "Never run commands through sudo that you found online and don't understand. Especially anything with <code>rm -rf</code>, <code>dd</code>, <code>mkfs</code> or <code>curl … | sudo sh</code>. Grr!"
            }
          ]
        },
        {
          "title": "File permissions",
          "blocks": [
            {
              "p": "Every file has an owner and three kinds of permission: <b>r</b> (read), <b>w</b> (write), <b>x</b> (execute). See them with <code>ls -l</code>:"
            },
            {
              "cmd": "ls -l ~"
            },
            {
              "p": "A string like <code>-rwxr-xr--</code> reads in threes: owner (<code>rwx</code>), group (<code>r-x</code>), everyone else (<code>r--</code>)."
            },
            {
              "h": "Most common case: make a script runnable"
            },
            {
              "cmd": "chmod +x script.sh",
              "note": "Then you can run it: ./script.sh"
            },
            {
              "tip": "If a program says “Permission denied”, it lacks rights. Use sudo for system files; for your own, check the owner with <code>ls -l</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What does sudo do?",
          "a": [
            "Deletes a file",
            "Runs a command with administrator rights",
            "Updates sudo"
          ],
          "ok": 1
        },
        {
          "q": "Why can't you see your password while typing?",
          "a": [
            "The keyboard is broken",
            "It's by design for security, just type",
            "You need to switch layout"
          ],
          "ok": 1
        },
        {
          "q": "What does the letter x mean in file permissions?",
          "a": [
            "The file can be executed",
            "The file is deleted",
            "The file is hidden"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "packages",
      "title": "Installing apps",
      "lessons": [
        {
          "title": "pacman: the package manager",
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
              "p": "The examples below use Arch Linux."
            },
            {
              "table": {
                "head": [
                  "Task",
                  "Command"
                ],
                "rows": [
                  [
                    "Find an app",
                    "<code>pacman -Ss word</code>"
                  ],
                  [
                    "Install",
                    "<code>sudo pacman -S name</code>"
                  ],
                  [
                    "Remove with unneeded dependencies",
                    "<code>sudo pacman -Rns name</code>"
                  ],
                  [
                    "List installed packages",
                    "<code>pacman -Q</code>"
                  ],
                  [
                    "Package info",
                    "<code>pacman -Si name</code>"
                  ],
                  [
                    "Which package owns a file",
                    "<code>pacman -Qo /path/to/file</code>"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo pacman -S gimp",
              "note": "Example: install the GIMP image editor."
            }
          ]
        },
        {
          "title": "Practice",
          "blocks": [
            {
              "terminal": "packages"
            }
          ]
        },
        {
          "title": "AUR and yay",
          "blocks": [
            {
              "p": "<b>AUR</b> (Arch User Repository) is a huge community catalogue: it has almost everything missing from the official repos (Google Chrome, Spotify, Microsoft's VS Code). If you chose “AUR helper” during installation, you have the <b>yay</b> command:"
            },
            {
              "cmd": "yay -S google-chrome",
              "note": "yay works like pacman but also knows the AUR. Update everything at once: yay"
            },
            {
              "warn": "AUR packages are written by regular people and nobody reviews them. Prefer popular ones (check the votes on aur.archlinux.org) and don't install things you know nothing about."
            },
            {
              "h": "Flatpak"
            },
            {
              "p": "If you enabled Flatpak, you can install apps from <a href='https://flathub.org'>flathub.org</a>. They run in a “sandbox” and don't touch the system:"
            },
            {
              "cmd": "flatpak install flathub com.spotify.Client"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you install firefox?",
          "a": [
            "pacman -Ss firefox",
            "sudo pacman -S firefox",
            "install firefox.exe"
          ],
          "ok": 1
        },
        {
          "q": "Which command updates the whole system?",
          "a": [
            "sudo pacman -Syu",
            "sudo pacman -R",
            "update now"
          ],
          "ok": 0
        },
        {
          "q": "What is the AUR?",
          "a": [
            "Microsoft's official store",
            "The Arch community package catalogue",
            "An antivirus"
          ],
          "ok": 1
        },
        {
          "q": "How do you remove a package and its unneeded dependencies?",
          "a": [
            "sudo pacman -Rns name",
            "rm name",
            "sudo pacman -Ss name"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "updates",
      "title": "Updates and care",
      "lessons": [
        {
          "title": "Linux",
          "blocks": [
            {
              "table": {
                "head": [
                  "Linux",
                  "Updates and care"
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
          "title": "Regular updates",
          "blocks": [
            {
              "p": "Arch Linux:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "ul": [
                "Before a big update, check <a href='https://archlinux.org/news/'>archlinux.org/news</a>: if manual steps are needed, they're posted there.",
                "If the kernel (the <code>linux</code> package) was updated, reboot.",
                "Don't interrupt an update or power off halfway.",
                "Don't install packages with <code>pacman -Sy name</code> without the <code>u</code>: it can break dependencies."
              ]
            }
          ]
        },
        {
          "title": "Cleaning up",
          "blocks": [
            {
              "cmd": "sudo paccache -r",
              "note": "Keeps only the 3 latest versions of each package."
            },
            {
              "p": "Remove “orphans”, packages that were installed as dependencies but nobody needs anymore:"
            },
            {
              "cmd": "sudo pacman -Rns $(pacman -Qdtq)"
            },
            {
              "p": "Refresh the list of fastest mirrors:"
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
          "q": "What should you do after a kernel update?",
          "a": [
            "Reboot",
            "Reinstall the system",
            "Nothing is allowed"
          ],
          "ok": 0
        },
        {
          "q": "Where do you read important news before updating?",
          "a": [
            "archlinux.org/news",
            "The weather forecast",
            "The trash"
          ],
          "ok": 0
        },
        {
          "q": "How do you update Fedora?",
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
      "title": "Internet, sound and devices",
      "lessons": [
        {
          "title": "Network and Wi-Fi",
          "blocks": [
            {
              "p": "The easiest way to connect is the network icon on the panel. If there's no graphics or something's off, there are text tools:"
            },
            {
              "cmd": "nmtui",
              "note": "A handy menu right in the terminal: arrows, Enter, Esc."
            },
            {
              "cmd": "nmcli device wifi list",
              "note": "Show networks around you."
            },
            {
              "cmd": "nmcli device wifi connect \"NetworkName\" password \"password\""
            }
          ]
        },
        {
          "title": "Bluetooth",
          "blocks": [
            {
              "p": "Headphones and gamepads connect via the Bluetooth icon on the panel or in settings. From the terminal:"
            },
            {
              "cmd": "bluetoothctl",
              "note": "Then: power on → scan on → pair ADDRESS → connect ADDRESS → exit"
            },
            {
              "tip": "If Bluetooth doesn't show up at all, check the service: <code>systemctl status bluetooth</code>. Enable it: <code>sudo systemctl enable --now bluetooth</code>."
            }
          ]
        },
        {
          "title": "Sound",
          "blocks": [
            {
              "cmd": "pavucontrol",
              "note": "If missing: sudo pacman -S pavucontrol"
            },
            {
              "cmd": "wpctl status",
              "note": "All audio devices in the terminal."
            }
          ]
        },
        {
          "title": "Printers and displays",
          "blocks": [
            {
              "p": "To set up printers using CUPS, open <a href='http://localhost:631'>localhost:631</a>."
            },
            {
              "p": "A second monitor is configured in the “Display” section of your desktop's settings. In tiling desktops it's the <code>monitor</code> or <code>output</code> line in the config."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which terminal menu helps you connect to Wi-Fi?",
          "a": [
            "nmtui",
            "wifi.exe",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "Where are printers (CUPS) configured?",
          "a": [
            "localhost:631",
            "/boot",
            "In the BIOS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "games",
      "title": "Gaming",
      "lessons": [
        {
          "title": "Steam and Proton",
          "blocks": [
            {
              "p": "Steam runs many Windows games through Proton. Enable multilib on Arch before installing Steam."
            },
            {
              "cmd": "sudo pacman -S steam"
            },
            {
              "ol": [
                "Open Steam → Settings → Compatibility.",
                "Turn on “Enable Steam Play for all other titles”.",
                "Pick the latest Proton version."
              ]
            },
            {
              "tip": "Before buying, look the game up on <a href='https://www.protondb.com'>protondb.com</a>: players report how it runs on Linux. Platinum and Gold = great."
            }
          ]
        },
        {
          "title": "Speeding up",
          "blocks": [
            {
              "p": "<b>GameMode</b> turns on maximum performance while you play, and <b>MangoHud</b> shows FPS and temperatures. In Steam: right-click the game → Properties → Launch options:"
            },
            {
              "cmd": "gamemoderun mangohud %command%"
            },
            {
              "p": "For games outside Steam (Epic, GOG, Battle.net) there's <b>Lutris</b>: it finds the right install scripts by itself."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What lets Steam run Windows games?",
          "a": [
            "Proton",
            "Photoshop",
            "Bluetooth"
          ],
          "ok": 0
        },
        {
          "q": "Where can you check whether a game works on Linux?",
          "a": [
            "protondb.com",
            "archlinux.org/news",
            "localhost:631"
          ],
          "ok": 0
        },
        {
          "q": "What does MangoHud show?",
          "a": [
            "FPS and load in game",
            "The weather",
            "The package list"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "look",
      "title": "Looks and themes",
      "lessons": [
        {
          "title": "Themes, icons, fonts",
          "blocks": [
            {
              "ul": [
                "<b>KDE</b>: System Settings → Appearance. “Get New…” opens the theme catalogue.",
                "<b>GNOME</b>: the Tweaks app (gnome-tweaks) and <a href='https://extensions.gnome.org'>extensions.gnome.org</a>.",
                "<b>Xfce, Cinnamon, MATE</b>: “Appearance” in settings.",
                "<b>Tiling</b>: colours are set in the config (see the tiling chapter), GTK themes via <code>nwg-look</code> from the repos."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What changes window appearance?",
          "a": [
            "Theme",
            "SSH",
            "DNS"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "tiling",
      "title": "Tiling desktops",
      "lessons": [
        {
          "title": "How it works",
          "blocks": [
            {
              "p": "In a tiling manager windows don't overlap: they split the screen like tiles. Open one window, it fills the screen. Open a second, the screen splits in half. Everything is keyboard-driven; you barely need the mouse."
            },
            {
              "table": {
                "head": [
                  "Keys",
                  "Action"
                ],
                "rows": [
                  [
                    "<kbd>Super</kbd>+<kbd>Enter</kbd>",
                    "Terminal"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>D</kbd>",
                    "App launcher"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Q</kbd>",
                    "Close window"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>1…9</kbd>",
                    "Workspaces"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>1…9</kbd>",
                    "Send window to a workspace"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>F1</kbd>",
                    "Cheat sheet (this school)"
                  ],
                  [
                    "<kbd>Super</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd>",
                    "Exit"
                  ]
                ]
              }
            },
            {
              "tip": "Awesome's keys are a bit different (it has its own traditions): the cheat sheet opens with Super+S."
            }
          ]
        },
        {
          "title": "Where the configs live",
          "blocks": [
            {
              "table": {
                "head": [
                  "Desktop",
                  "Config file",
                  "Reload"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>~/.config/hypr/hyprland.lua</code>",
                    "save the file (auto)"
                  ],
                  [
                    "Niri",
                    "<code>~/.config/niri/config.kdl</code>",
                    "save the file"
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
              "note": "Open the Hyprland config in an editor. Save: Ctrl+O, quit: Ctrl+X."
            }
          ]
        },
        {
          "title": "Setting things up in the config: refresh rate and keyboard",
          "blocks": [
            {
              "p": "On tiling desktops almost everything is set up with lines in the config rather than in a settings window. Sounds scary, but the steps are always the same. Let's take the most common case: a 144/165 Hz monitor running at 60 Hz."
            },
            {
              "ol": [
                "Find the monitor's name and which modes it supports (the command is in the table below).",
                "Make a copy of the config so you have something to go back to.",
                "Open the config in nano and add or change a line.",
                "Save: <kbd>Ctrl</kbd>+<kbd>O</kbd>, Enter; quit: <kbd>Ctrl</kbd>+<kbd>X</kbd>. Hyprland and Niri pick up the changes by themselves; the others need a config reload (keys are in the table above)."
              ]
            },
            {
              "table": {
                "head": [
                  "Desktop",
                  "Find the name and modes",
                  "What to write in the config"
                ],
                "rows": [
                  [
                    "Hyprland",
                    "<code>hyprctl monitors all</code> (the availableModes line)",
                    "<code>hl.monitor({ output = \"DP-1\", mode = \"2560x1440@165\", position = \"auto\", scale = 1 })</code>"
                  ],
                  [
                    "Niri",
                    "<code>niri msg outputs</code>",
                    "<code>output \"DP-1\" { mode \"2560x1440@165.000\"; }</code> — copy the rate exactly as printed, digits after the dot included"
                  ],
                  [
                    "Sway",
                    "<code>swaymsg -t get_outputs</code>",
                    "<code>output DP-1 mode 2560x1440@165Hz</code>"
                  ],
                  [
                    "i3, bspwm, Awesome, Qtile (X11)",
                    "<code>xrandr</code>",
                    "an autostart line with <code>xrandr --output DP-1 --mode 2560x1440 --rate 165</code> (in i3: <code>exec_always --no-startup-id xrandr …</code>)"
                  ]
                ]
              }
            },
            {
              "p": "An example for Niri. First a copy, then the editor:"
            },
            {
              "cmd": "cp ~/.config/niri/config.kdl ~/.config/niri/config.kdl.bak && nano ~/.config/niri/config.kdl"
            },
            {
              "tip": "Hyprland has the word <code>highrr</code> instead of a mode: <code>mode = \"highrr\"</code> picks the highest refresh rate itself. In Niri you can give just the resolution without a rate, and the highest one is used."
            },
            {
              "h": "Second example: the keyboard layout"
            },
            {
              "p": "Layouts and the language-switch keys live in the config too. In Niri it's the <code>input</code> block:"
            },
            {
              "cmd": "input {\n    keyboard {\n        xkb {\n            layout \"us,ru\"\n            options \"grp:win_space_toggle\"\n        }\n    }\n}",
              "note": "grp:win_space_toggle — Super+Space, grp:alt_shift_toggle — Alt+Shift, grp:caps_toggle — Caps Lock."
            },
            {
              "warn": "A mistake in the config? Niri and Hyprland show it right on screen, Sway when you reload the config. Don't panic: restore the copy with <code>cp config.kdl.bak config.kdl</code> and everything is back as it was."
            }
          ]
        },
        {
          "title": "Switching desktops",
          "blocks": [
            {
              "cmd": "sudo pacman -S hyprland waybar wofi kitty swaybg mako"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Where is the Hyprland config?",
          "a": [
            "~/.config/hypr/hyprland.lua",
            "/boot/hypr.cfg",
            "C:\\hypr.ini"
          ],
          "ok": 0
        },
        {
          "q": "What should you do before editing a config?",
          "a": [
            "Make a backup",
            "Delete it",
            "Reinstall the system"
          ],
          "ok": 0
        },
        {
          "q": "How do you see which refresh rates a monitor supports in Niri?",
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
      "title": "Security and backups",
      "lessons": [
        {
          "title": "Simple rules",
          "blocks": [
            {
              "ol": [
                "Update regularly: most holes are closed by updates.",
                "Install apps from repositories, not random websites.",
                "Don't run <code>curl … | sh</code> or other commands from the internet blindly.",
                "Don't work as root all the time. sudo is there for admin tasks.",
                "Use different passwords and a password manager (e.g. KeePassXC: <code>sudo pacman -S keepassxc</code>)."
              ]
            },
            {
              "h": "Firewall"
            },
            {
              "cmd": "sudo ufw status verbose"
            },
            {
              "p": "Open a port (for a game server, say) or close it again:"
            },
            {
              "cmd": "sudo ufw allow 25565/tcp"
            },
            {
              "cmd": "sudo ufw delete allow 25565/tcp"
            },
            {
              "tip": "In KDE you can manage the firewall with the mouse: System Settings → Network → Firewall."
            }
          ]
        },
        {
          "title": "Backups",
          "blocks": [
            {
              "p": "Disks fail and people delete files by accident. The 3-2-1 rule: <b>3</b> copies, on <b>2</b> different media, <b>1</b> of them off-site (cloud)."
            },
            {
              "p": "Copy your home folder to an external disk (running it again copies only changes):"
            },
            {
              "cmd": "rsync -aAX --info=progress2 ~/ /run/media/$USER/DISK_NAME/backup-home/"
            },
            {
              "p": "Pre-upgrade snapshots require Btrfs and the root profile in Snapper."
            },
            {
              "cmd": "sudo snapper -c root list"
            },
            {
              "tip": "For easy mouse-driven backups there's Pika Backup (via Flatpak) and Timeshift (from the AUR: <code>yay -S timeshift</code>)."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is the most dangerous?",
          "a": [
            "Updating the system",
            "Running unknown internet commands with sudo",
            "Changing the wallpaper"
          ],
          "ok": 1
        },
        {
          "q": "What does the 3-2-1 rule mean?",
          "a": [
            "3 copies, 2 media, 1 off-site",
            "3 passwords, 2 browsers, 1 disk",
            "3 days without updates"
          ],
          "ok": 0
        },
        {
          "q": "Which simple firewall suits a home PC?",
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
      "title": "If something breaks",
      "lessons": [
        {
          "title": "Don't panic, read the errors",
          "blocks": [
            {
              "p": "Show errors from the current boot:"
            },
            {
              "cmd": "journalctl -b -p 3",
              "note": "-b: since the last boot, -p 3: errors only. Scroll with arrows, quit with q."
            },
            {
              "cmd": "systemctl --failed",
              "note": "Which services failed to start."
            },
            {
              "cmd": "systemctl status sddm",
              "note": "Details about a specific service (here: the login screen)."
            }
          ]
        },
        {
          "title": "Graphics are gone",
          "blocks": [
            {
              "p": "If you get a black screen instead of the desktop, press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F3</kbd>. A text console opens. Log in with your username and password. From there you can, for example, update or undo the last change:"
            },
            {
              "cmd": "sudo pacman -Syu"
            },
            {
              "cmd": "sudo systemctl restart sddm",
              "note": "Restart the login screen (for GNOME: gdm)."
            },
            {
              "p": "Back to graphics: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>F1</kbd> or <kbd>F2</kbd>."
            }
          ]
        },
        {
          "title": "Rollbacks and fixing from USB",
          "blocks": [
            {
              "cmd": "sudo snapper -c root list",
              "note": "Pre-upgrade snapshots require Btrfs and the root profile in Snapper."
            },
            {
              "tip": "The kernel lives on the boot partition, and snapshots don't include it. If you rolled back to a snapshot taken before a kernel update, run <code>sudo pacman -Syu</code> right away so the kernel and its drivers match again."
            },
            {
              "cmd": "sudo mount -o subvol=@ /dev/sdX2 /mnt && sudo mount /dev/sdX1 /mnt/boot && sudo arch-chroot /mnt",
              "note": "sdX2 is the system partition, sdX1 the EFI partition. If the system is on ext4, drop <code>-o subvol=@</code>. List partitions with lsblk. NVMe names look like nvme0n1p2."
            },
            {
              "h": "Where to get help"
            },
            {
              "ul": [
                "<a href='https://bbs.archlinux.org'>bbs.archlinux.org</a> and r/archlinux — forums. Be detailed: what you did, what you expected, the error text."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you see the errors of the current boot?",
          "a": [
            "journalctl -b -p 3",
            "pacman -Syu",
            "rm -rf /"
          ],
          "ok": 0
        },
        {
          "q": "How do you open the emergency text console?",
          "a": [
            "Ctrl+Alt+F3",
            "Alt+F4",
            "Super+D"
          ],
          "ok": 0
        },
        {
          "q": "Which command “enters” the installed system from a USB?",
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
      "title": "Review: fundamentals",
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
          "q": "How do you identify the distribution?",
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
      "title": "Deeper into bash",
      "lessons": [
        {
          "title": "Paths and wildcards",
          "blocks": [
            {
              "p": "A path is either <b>absolute</b> (from the root: <code>/home/student/Documents</code>) or <b>relative</b> (from the current folder: <code>Documents/notes.txt</code>). <code>.</code> is the current folder, <code>..</code> the one above, <code>~</code> your home, and <code>-</code> in <code>cd -</code> the previous one."
            },
            {
              "p": "Wildcards match many files at once: <code>*</code> is any characters, <code>?</code> a single character, <code>{a,b}</code> alternatives."
            },
            {
              "cmd": "ls ~/Pictures/*.png",
              "note": "Every PNG in your Pictures folder."
            },
            {
              "cmd": "mkdir -p project/{src,docs,tests}",
              "note": "Three folders in one command. -p also creates the parent."
            }
          ]
        },
        {
          "title": "Variables and aliases",
          "blocks": [
            {
              "p": "The shell has <b>environment variables</b>. Every program started from it can see them:"
            },
            {
              "table": {
                "head": [
                  "Variable",
                  "What it holds"
                ],
                "rows": [
                  [
                    "<code>$HOME</code>",
                    "Your home folder"
                  ],
                  [
                    "<code>$USER</code>",
                    "Your user name"
                  ],
                  [
                    "<code>$PATH</code>",
                    "Where to look for commands (folders separated by colons)"
                  ],
                  [
                    "<code>$EDITOR</code>",
                    "Default editor"
                  ]
                ]
              }
            },
            {
              "cmd": "echo $PATH"
            },
            {
              "p": "An <b>alias</b> is a short name for a long command. To keep it forever, add it to <code>~/.bashrc</code>:"
            },
            {
              "cmd": "echo \"alias update='sudo pacman -Syu'\" >> ~/.bashrc && source ~/.bashrc",
              "note": "source re-reads the file without restarting the terminal."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What does cd - do?",
          "a": [
            "Goes back to the previous folder",
            "Deletes the folder",
            "Goes to the root"
          ],
          "ok": 0
        },
        {
          "q": "What does the wildcard *.txt match?",
          "a": [
            "Every file ending in .txt",
            "Only a file literally named *.txt",
            "Every hidden file"
          ],
          "ok": 0
        },
        {
          "q": "Which variable lists the folders where bash looks for commands?",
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
      "title": "Redirection and pipes",
      "lessons": [
        {
          "title": "Where the output goes",
          "blocks": [
            {
              "p": "Every command has three streams: input (stdin), output (stdout) and errors (stderr). You can redirect them:"
            },
            {
              "table": {
                "head": [
                  "Syntax",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>command > file</code>",
                    "Write the output to a file (old contents are wiped)"
                  ],
                  [
                    "<code>command >> file</code>",
                    "Append to the end of the file"
                  ],
                  [
                    "<code>command 2> file</code>",
                    "Write only the errors"
                  ],
                  [
                    "<code>command &> file</code>",
                    "Output and errors together"
                  ],
                  [
                    "<code>command > /dev/null</code>",
                    "Throw the output away (a “black hole”)"
                  ],
                  [
                    "<code>command &lt; file</code>",
                    "Take the input from a file"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Qe > ~/my-packages.txt",
              "note": "A list of explicitly installed packages. Handy when reinstalling."
            }
          ]
        },
        {
          "title": "The pipe |",
          "blocks": [
            {
              "p": "The pipe <code>|</code> feeds one command's output into the next one's input. Big commands are built from small ones this way:"
            },
            {
              "table": {
                "head": [
                  "Filter",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>grep word</code>",
                    "Keep lines containing the word (<code>-i</code> ignore case, <code>-v</code> the opposite)"
                  ],
                  [
                    "<code>sort</code>",
                    "Sort (<code>-n</code> numerically, <code>-r</code> reversed)"
                  ],
                  [
                    "<code>uniq -c</code>",
                    "Collapse identical neighbouring lines and count them"
                  ],
                  [
                    "<code>wc -l</code>",
                    "Count lines"
                  ],
                  [
                    "<code>head -n 5</code> / <code>tail -n 5</code>",
                    "First / last lines"
                  ],
                  [
                    "<code>less</code>",
                    "Page through long output (quit: q, search: /)"
                  ]
                ]
              }
            },
            {
              "cmd": "pacman -Q | wc -l",
              "note": "How many packages are installed."
            },
            {
              "cmd": "pacman -Q | grep -i nvidia",
              "note": "Which NVIDIA packages are installed."
            },
            {
              "cmd": "du -sh ~/* 2>/dev/null | sort -h | tail -n 5",
              "note": "The five heaviest folders in your home."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How is > different from >>?",
          "a": [
            "> overwrites the file, >> appends to it",
            "No difference",
            ">> deletes the file"
          ],
          "ok": 0
        },
        {
          "q": "What does the command to the right of | get?",
          "a": [
            "The left command's output as its input",
            "It runs separately and independently",
            "It cancels the left one"
          ],
          "ok": 0
        },
        {
          "q": "How do you throw away a command's errors?",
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
      "title": "Finding anything",
      "lessons": [
        {
          "title": "Find a file",
          "blocks": [
            {
              "cmd": "find ~ -name \"*.pdf\"",
              "note": "Every PDF in your home. -iname ignores case."
            },
            {
              "cmd": "find ~/Downloads -type f -size +500M",
              "note": "Files over 500 MB in Downloads."
            },
            {
              "cmd": "find ~ -type f -mtime -1",
              "note": "Files changed in the last 24 hours."
            },
            {
              "p": "find walks through every folder for real, so it can be slow. Searching a ready-made database is faster: <b>plocate</b>."
            },
            {
              "cmd": "sudo pacman -S plocate && sudo updatedb",
              "note": "Install it and build the database. After that it updates itself daily."
            },
            {
              "cmd": "locate hyprland.lua"
            }
          ]
        },
        {
          "title": "Find text and programs",
          "blocks": [
            {
              "cmd": "grep -rn \"monitor\" ~/.config/hypr/",
              "note": "In every file of the folder: -r recursive, -n with line numbers."
            },
            {
              "cmd": "which firefox",
              "note": "Where the program behind a command lives."
            },
            {
              "cmd": "pacman -F libGL.so.1",
              "note": "Which package contains a file, even if it isn't installed. sudo pacman -Fy updates the file database."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you find every .jpg in your home?",
          "a": [
            "find ~ -name \"*.jpg\"",
            "grep jpg ~",
            "ls -jpg"
          ],
          "ok": 0
        },
        {
          "q": "What's the fastest way to find a file by name across the system?",
          "a": [
            "locate (plocate)",
            "cat",
            "wc"
          ],
          "ok": 0
        },
        {
          "q": "How do you find which package has libGL.so.1?",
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
      "title": "Editors and text",
      "lessons": [
        {
          "title": "nano and vim",
          "blocks": [
            {
              "p": "<b>nano</b>: hints at the bottom, <code>^</code> means Ctrl. Useful: <kbd>Ctrl</kbd>+<kbd>W</kbd> search, <kbd>Ctrl</kbd>+<kbd>K</kbd> cut a line, <kbd>Ctrl</kbd>+<kbd>U</kbd> paste, <kbd>Alt</kbd>+<kbd>U</kbd> undo, <kbd>Ctrl</kbd>+<kbd>O</kbd> save, <kbd>Ctrl</kbd>+<kbd>X</kbd> quit."
            },
            {
              "p": "Sooner or later <b>vim</b> will open by itself (in git, for example). Five things are enough to survive:"
            },
            {
              "table": {
                "head": [
                  "Keys",
                  "What it does"
                ],
                "rows": [
                  [
                    "<kbd>i</kbd>",
                    "Insert mode: now you can type"
                  ],
                  [
                    "<kbd>Esc</kbd>",
                    "Back to command mode"
                  ],
                  [
                    "<code>:w</code> + Enter",
                    "Save"
                  ],
                  [
                    "<code>:q!</code> + Enter",
                    "Quit without saving"
                  ],
                  [
                    "<code>:wq</code> + Enter",
                    "Save and quit"
                  ]
                ]
              }
            },
            {
              "cmd": "export EDITOR=nano",
              "note": "So programs open nano instead of vim. Add it to ~/.bashrc to make it permanent."
            }
          ]
        },
        {
          "title": "Compare and replace",
          "blocks": [
            {
              "cmd": "diff -u old.conf new.conf",
              "note": "How two files differ: - removed, + added."
            },
            {
              "cmd": "sed -i 's/old/new/g' file.txt",
              "note": "Replace everywhere in the file. Without -i it only shows the result and leaves the file alone."
            },
            {
              "warn": "sed -i edits the file immediately. Before touching system configs, make a copy: <code>sudo cp file file.bak</code>."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you quit vim without saving?",
          "a": [
            ":q! and Enter",
            "Ctrl+C",
            "Alt+F4"
          ],
          "ok": 0
        },
        {
          "q": "What does diff -u a b show?",
          "a": [
            "The differences between the files",
            "The file sizes",
            "It deletes b"
          ],
          "ok": 0
        },
        {
          "q": "What does sed's -i flag do?",
          "a": [
            "Edits the file in place",
            "Ignores case",
            "Shows help"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-proc",
      "title": "Processes",
      "lessons": [
        {
          "title": "Look and stop",
          "blocks": [
            {
              "p": "Every running program is a <b>process</b> with its own number (PID)."
            },
            {
              "cmd": "htop",
              "note": "A live list of processes: F6 sort, F9 kill, q quit. If missing: sudo pacman -S htop"
            },
            {
              "cmd": "ps aux | grep firefox",
              "note": "Find a process and its PID."
            },
            {
              "table": {
                "head": [
                  "Command",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>kill PID</code>",
                    "Politely ask it to quit (TERM signal)"
                  ],
                  [
                    "<code>kill -9 PID</code>",
                    "Kill it, no questions asked (KILL), if it's frozen solid"
                  ],
                  [
                    "<code>pkill firefox</code>",
                    "Quit by name"
                  ],
                  [
                    "<code>xkill</code> / <code>kill</code> in KRunner",
                    "Click on the frozen window (X11 and KDE)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Background and foreground",
          "blocks": [
            {
              "ul": [
                "<code>command &</code> — run it in the background and keep using the terminal.",
                "<kbd>Ctrl</kbd>+<kbd>Z</kbd> — pause the current command.",
                "<code>jobs</code> — list background jobs, <code>bg</code> — continue in the background, <code>fg</code> — bring it back to the front.",
                "<code>nohup command &</code> — survives even if you close the terminal."
              ]
            },
            {
              "cmd": "free -h",
              "note": "How much memory is used. The available column is what's really free."
            },
            {
              "cmd": "uptime",
              "note": "How long the computer has been on, and the average load."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is a PID?",
          "a": [
            "A process number",
            "The admin password",
            "A file type"
          ],
          "ok": 0
        },
        {
          "q": "When should you use kill -9?",
          "a": [
            "When a process is frozen and ignores a normal kill",
            "Always, instead of kill",
            "To reboot the PC"
          ],
          "ok": 0
        },
        {
          "q": "What does Ctrl+Z do in the terminal?",
          "a": [
            "Pauses the command",
            "Undoes the last action",
            "Closes the terminal"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-systemd",
      "title": "systemd services",
      "lessons": [
        {
          "title": "systemctl",
          "blocks": [
            {
              "p": "<b>systemd</b> boots the system and looks after <b>services</b>: the network, sound, Bluetooth, the login screen. You manage them with <code>systemctl</code>:"
            },
            {
              "table": {
                "head": [
                  "Command",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>systemctl status name</code>",
                    "Is the service running, plus its latest log lines"
                  ],
                  [
                    "<code>sudo systemctl start / stop name</code>",
                    "Start / stop it now"
                  ],
                  [
                    "<code>sudo systemctl restart name</code>",
                    "Restart it"
                  ],
                  [
                    "<code>sudo systemctl enable name</code>",
                    "Start it at boot (<code>--now</code> — and right now too)"
                  ],
                  [
                    "<code>sudo systemctl disable name</code>",
                    "Remove it from autostart"
                  ],
                  [
                    "<code>systemctl list-units --type=service</code>",
                    "All running services"
                  ]
                ]
              }
            },
            {
              "cmd": "sudo systemctl enable --now bluetooth"
            },
            {
              "p": "There are also <b>user</b> services that run as you: <code>systemctl --user status pipewire</code>."
            }
          ]
        },
        {
          "title": "Logs and timers",
          "blocks": [
            {
              "cmd": "journalctl -u NetworkManager -b",
              "note": "One service's log since this boot."
            },
            {
              "cmd": "journalctl -f",
              "note": "Watch the log live (quit: Ctrl+C)."
            },
            {
              "cmd": "systemctl list-timers"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you enable a service at boot and start it right away?",
          "a": [
            "sudo systemctl enable --now name",
            "sudo systemctl start name",
            "systemctl status name"
          ],
          "ok": 0
        },
        {
          "q": "How do you see one service's log?",
          "a": [
            "journalctl -u name",
            "cat name",
            "pacman -Qi name"
          ],
          "ok": 0
        },
        {
          "q": "What are systemd timers?",
          "a": [
            "Starting services on a schedule",
            "The clock on the panel",
            "A stopwatch in the terminal"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-disks",
      "title": "Disks and space",
      "lessons": [
        {
          "title": "Which disks, and where's the space",
          "blocks": [
            {
              "cmd": "lsblk -f",
              "note": "All disks and partitions: file system, label, UUID, where they're mounted."
            },
            {
              "cmd": "df -h",
              "note": "Free space on each partition."
            },
            {
              "cmd": "du -sh ~/.cache",
              "note": "How big a folder is."
            },
            {
              "cmd": "sudo pacman -S ncdu && ncdu ~",
              "note": "Interactive: walk the folders with the arrows and see what ate your space."
            },
            {
              "warn": "On Btrfs, <code>df</code> sometimes lies because of snapshots and compression. The exact picture: <code>sudo btrfs filesystem usage /</code>."
            }
          ]
        },
        {
          "title": "Mount a disk for good",
          "blocks": [
            {
              "p": "USB sticks mount by themselves. A second internal disk can be mounted at every boot: you add it to <code>/etc/fstab</code> by its <b>UUID</b> (names like sdb can change, a UUID never does)."
            },
            {
              "cmd": "sudo mkdir -p /mnt/data && sudo mount /dev/sdb1 /mnt/data",
              "note": "Mount it by hand once. Unmount: sudo umount /mnt/data"
            },
            {
              "p": "The fstab line (take the UUID from <code>lsblk -f</code>):"
            },
            {
              "cmd": "UUID=xxxx-xxxx  /mnt/data  ext4  defaults,nofail  0 2",
              "note": "nofail — the system still boots if the disk is missing."
            },
            {
              "cmd": "sudo mount -a",
              "note": "Test fstab without rebooting: no errors means everything mounts."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which command shows free space on the partitions?",
          "a": [
            "df -h",
            "ls -l",
            "free -h"
          ],
          "ok": 0
        },
        {
          "q": "Why use the UUID in fstab instead of /dev/sdb1?",
          "a": [
            "sdX names can change, the UUID doesn't",
            "The UUID is shorter",
            "It's faster"
          ],
          "ok": 0
        },
        {
          "q": "What does the nofail option do?",
          "a": [
            "The system boots even if the disk is missing",
            "The disk will never break",
            "Turns off disk checks forever"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-users",
      "title": "Users, groups, permissions",
      "lessons": [
        {
          "title": "Users and groups",
          "blocks": [
            {
              "cmd": "sudo useradd -m -G wheel -s /bin/bash sister && sudo passwd sister",
              "note": "A new user with a home folder and sudo rights (the wheel group)."
            },
            {
              "cmd": "groups",
              "note": "Which groups you're in."
            },
            {
              "cmd": "sudo usermod -aG docker $USER",
              "note": "Add yourself to a group. -a is a must, or you'll be dropped from all your other groups! Takes effect after you log in again."
            },
            {
              "p": "Groups give access to devices and features: <code>wheel</code> — sudo, <code>libvirt</code> — virtual machines, <code>docker</code> — Docker."
            }
          ]
        },
        {
          "title": "chmod with numbers, and chown",
          "blocks": [
            {
              "p": "Permissions can be written as numbers: r=4, w=2, x=1, added up for the owner, the group and everyone else."
            },
            {
              "table": {
                "head": [
                  "Number",
                  "Permissions",
                  "For"
                ],
                "rows": [
                  [
                    "<code>755</code>",
                    "rwxr-xr-x",
                    "Scripts and folders"
                  ],
                  [
                    "<code>644</code>",
                    "rw-r--r--",
                    "Regular files"
                  ],
                  [
                    "<code>600</code>",
                    "rw-------",
                    "Secrets: SSH keys, passwords"
                  ],
                  [
                    "<code>700</code>",
                    "rwx------",
                    "A private folder"
                  ]
                ]
              }
            },
            {
              "cmd": "chmod 600 ~/.ssh/id_ed25519"
            },
            {
              "cmd": "sudo chown -R $USER:$USER ~/Games",
              "note": "Take back a folder you accidentally created with sudo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What do 644 permissions mean?",
          "a": [
            "The owner reads and writes, everyone else only reads",
            "Everyone can do everything",
            "Nobody can do anything"
          ],
          "ok": 0
        },
        {
          "q": "Why does usermod need -a together with -G?",
          "a": [
            "Without -a you're removed from your other groups",
            "It makes the command faster",
            "Without -a the user is deleted"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-net",
      "title": "Deeper into networking",
      "lessons": [
        {
          "title": "Diagnostics",
          "blocks": [
            {
              "cmd": "ip -br a",
              "note": "Network interfaces and their IP addresses, in short."
            },
            {
              "cmd": "ping -c 4 archlinux.org",
              "note": "Is there a connection? If an IP pings (ping 1.1.1.1) but a name doesn't, the problem is DNS."
            },
            {
              "cmd": "ip route",
              "note": "Which router the internet goes through (the default line)."
            },
            {
              "cmd": "sudo ss -tulpn",
              "note": "Which programs listen on ports on your computer."
            },
            {
              "cmd": "resolvectl status",
              "note": "Which DNS servers are used."
            }
          ]
        },
        {
          "title": "Downloading from the terminal",
          "blocks": [
            {
              "cmd": "curl -LO https://example.com/file.iso",
              "note": "-L follows redirects, -O saves under the original name."
            },
            {
              "cmd": "curl -s ifconfig.me",
              "note": "Your public IP address."
            },
            {
              "cmd": "sha256sum file.iso",
              "note": "The checksum: compare it with the one on the website. If they match, the file is intact."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "ping 1.1.1.1 works but ping archlinux.org doesn't. What's wrong?",
          "a": [
            "DNS",
            "The network card burned out",
            "You need to reinstall the system"
          ],
          "ok": 0
        },
        {
          "q": "How do you see which programs listen on ports?",
          "a": [
            "sudo ss -tulpn",
            "ls /ports",
            "pacman -Q"
          ],
          "ok": 0
        },
        {
          "q": "Why run sha256sum after a download?",
          "a": [
            "To check the file isn't broken or tampered with",
            "To speed up the download",
            "To unpack the file"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-ssh",
      "title": "SSH: other computers",
      "lessons": [
        {
          "title": "Connecting and keys",
          "blocks": [
            {
              "p": "<b>SSH</b> is a secure terminal on another computer: a server, a Raspberry Pi, your second PC."
            },
            {
              "cmd": "ssh user@192.168.1.50"
            },
            {
              "p": "Typing a password every time is tedious and less secure. Make a key pair: the private key stays with you, the public one goes to the server."
            },
            {
              "cmd": "ssh-keygen -t ed25519",
              "note": "You can press Enter at the questions. A passphrase on the key is a good idea."
            },
            {
              "cmd": "ssh-copy-id user@192.168.1.50",
              "note": "Send the public key to the server. From then on, no password needed."
            },
            {
              "warn": "The file <code>~/.ssh/id_ed25519</code> without .pub is your private key. Never send it to anyone, just like a password."
            }
          ]
        },
        {
          "title": "Files and comfort",
          "blocks": [
            {
              "cmd": "scp photo.png user@192.168.1.50:~/",
              "note": "Copy a file to the server."
            },
            {
              "cmd": "rsync -avP ~/Music/ user@192.168.1.50:~/Music/",
              "note": "Sync a folder: next time only the changes are sent."
            },
            {
              "p": "To stop typing addresses, create <code>~/.ssh/config</code>:"
            },
            {
              "cmd": "Host pi\n    HostName 192.168.1.50\n    User student",
              "note": "Now ssh pi is enough."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which key can you give to the server?",
          "a": [
            "The public one (.pub)",
            "The private one (no .pub)",
            "Both"
          ],
          "ok": 0
        },
        {
          "q": "What copies a file to another computer over SSH?",
          "a": [
            "scp",
            "cp",
            "mv"
          ],
          "ok": 0
        },
        {
          "q": "What is ~/.ssh/config for?",
          "a": [
            "Short names and settings for servers",
            "Storing passwords in plain text",
            "Turning on the SSH server"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-pacman",
      "title": "Grown-up pacman",
      "lessons": [
        {
          "title": "Learn everything about packages",
          "blocks": [
            {
              "table": {
                "head": [
                  "Command",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>pacman -Qi name</code>",
                    "Details of an installed package (version, size, dependencies)"
                  ],
                  [
                    "<code>pacman -Ql name</code>",
                    "Which files the package installed"
                  ],
                  [
                    "<code>pacman -Qe</code>",
                    "What you installed yourself, without dependencies"
                  ],
                  [
                    "<code>pacman -Qdt</code>",
                    "Orphans: dependencies nothing needs any more"
                  ],
                  [
                    "<code>pactree name</code>",
                    "Dependency tree (pacman-contrib package)"
                  ],
                  [
                    "<code>expac -H M '%m\\t%n' | sort -h | tail</code>",
                    "The heaviest packages (expac package)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "Roll back and hold",
          "blocks": [
            {
              "p": "A new version broke something? The old one is in the cache, and you can install it back:"
            },
            {
              "cmd": "ls /var/cache/pacman/pkg/ | grep firefox"
            },
            {
              "cmd": "sudo pacman -U /var/cache/pacman/pkg/firefox-VERSION-x86_64.pkg.tar.zst"
            },
            {
              "p": "To stop pacman from updating that package for now, add it to <code>/etc/pacman.conf</code> with the line <code>IgnorePkg = firefox</code>. Remember to remove it later: holding old versions for long is risky on Arch."
            },
            {
              "cmd": "sudo pacdiff",
              "note": "Sort out .pacnew files: compare the new sample config with yours and decide what to keep."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you see the files a package installed?",
          "a": [
            "pacman -Ql name",
            "pacman -Ss name",
            "pacman -R name"
          ],
          "ok": 0
        },
        {
          "q": "Where are old package versions kept for rollbacks?",
          "a": [
            "/var/cache/pacman/pkg",
            "/tmp",
            "~/Downloads"
          ],
          "ok": 0
        },
        {
          "q": "What does pacdiff do?",
          "a": [
            "Helps you sort out .pacnew files",
            "Removes pacman",
            "Compares two systems"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-aur",
      "title": "The AUR by hand",
      "lessons": [
        {
          "title": "Building without a helper",
          "blocks": [
            {
              "p": "yay does this for you, but it's worth knowing what happens. An AUR package isn't a program, it's a <b>recipe</b>: a PKGBUILD file used to build the program on your machine."
            },
            {
              "cmd": "sudo pacman -S --needed base-devel git"
            },
            {
              "cmd": "git clone https://aur.archlinux.org/yay-bin.git && cd yay-bin"
            },
            {
              "cmd": "less PKGBUILD",
              "note": "Read the recipe first! Look at source (where it downloads from) and at the commands in package()."
            },
            {
              "cmd": "makepkg -si",
              "note": "Build and install (with dependencies). Never run makepkg with sudo."
            }
          ]
        },
        {
          "title": "How not to get caught",
          "blocks": [
            {
              "ul": [
                "Look at the votes and popularity on aur.archlinux.org.",
                "Check the last update date and the comments: problems get reported there.",
                "Anything in a PKGBUILD that downloads from odd websites or runs <code>curl … | sh</code> is suspicious.",
                "When updating, yay shows a diff of the recipe. Read it, especially for little-known packages."
              ]
            },
            {
              "cmd": "yay -Sua",
              "note": "Update only the AUR packages."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is a PKGBUILD?",
          "a": [
            "A recipe for building a package",
            "A ready-made program",
            "pacman's logs"
          ],
          "ok": 0
        },
        {
          "q": "Can you run makepkg with sudo?",
          "a": [
            "No, makepkg runs as a normal user",
            "Yes, that's how it's done",
            "Only on Fridays"
          ],
          "ok": 0
        },
        {
          "q": "What's suspicious in a PKGBUILD?",
          "a": [
            "Downloads from odd websites and curl | sh",
            "Comments",
            "The pkgver field"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "p-archive",
      "title": "Archives and compression",
      "lessons": [
        {
          "title": "tar and friends",
          "blocks": [
            {
              "p": "<b>tar</b> glues many files into one, and gzip, xz or zstd compress it. Remember the letters: <b>c</b> create, <b>x</b> extract, <b>t</b> list, <b>f</b> file, <b>v</b> verbose."
            },
            {
              "cmd": "tar -czf backup.tar.gz ~/Documents",
              "note": "Pack with gzip."
            },
            {
              "cmd": "tar --zstd -cf backup.tar.zst ~/Documents",
              "note": "zstd: faster and usually smaller. Arch packages are compressed with it too."
            },
            {
              "cmd": "tar -xf backup.tar.gz -C ~/restore",
              "note": "Unpack into a folder (tar detects the compression itself)."
            },
            {
              "cmd": "tar -tf backup.tar.gz | head",
              "note": "See what's inside without unpacking."
            }
          ]
        },
        {
          "title": "zip, 7z and rar",
          "blocks": [
            {
              "cmd": "zip -r photos.zip ~/Pictures",
              "note": "Every system understands zip — handy for friends on Windows."
            },
            {
              "cmd": "unzip photos.zip -d photos"
            },
            {
              "cmd": "sudo pacman -S 7zip && 7z x archive.7z",
              "note": "7z unpacks almost anything, including .rar."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Which tar letter means “extract”?",
          "a": [
            "x",
            "c",
            "z"
          ],
          "ok": 0
        },
        {
          "q": "How do you see an archive's contents without unpacking it?",
          "a": [
            "tar -tf archive",
            "tar -xf archive",
            "cat archive"
          ],
          "ok": 0
        },
        {
          "q": "Which format is easiest to send to a friend on Windows?",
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
      "title": "Your own scripts",
      "lessons": [
        {
          "title": "Your first script",
          "blocks": [
            {
              "p": "A script is a text file full of commands. The first line (the <b>shebang</b>) says what runs it:"
            },
            {
              "cmd": "#!/bin/bash\nset -euo pipefail\nname=${1:-friend}\necho \"Hi, $name! Today is $(date +%A)\"",
              "note": "set -euo pipefail: stop at the first error. $1 is the first argument, :-friend a default value. $(…) inserts a command's output."
            }
          ]
        },
        {
          "title": "Conditions and loops",
          "blocks": [
            {
              "cmd": "if [ -f ~/.bashrc ]; then\n  echo \"bashrc is there\"\nelse\n  echo \"no bashrc\"\nfi",
              "note": "-f file exists, -d folder, -z empty string. The spaces inside [ ] are required!"
            },
            {
              "cmd": "for f in ~/Pictures/*.png; do\n  echo \"Found: $f\"\ndone"
            },
            {
              "p": "A real-life example: rename every screenshot, adding the date:"
            },
            {
              "cmd": "for f in Screenshot*.png; do mv -- \"$f\" \"$(date +%F)-$f\"; done"
            },
            {
              "tip": "Check your scripts with <b>shellcheck</b> (<code>sudo pacman -S shellcheck</code>): it finds mistakes that would otherwise pop up at the worst moment."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is a shebang?",
          "a": [
            "The #! first line that says what runs the script",
            "A bash error",
            "A comment at the end"
          ],
          "ok": 0
        },
        {
          "q": "What does $1 hold?",
          "a": [
            "The script's first argument",
            "The script's price",
            "The line number"
          ],
          "ok": 0
        },
        {
          "q": "What does set -e do?",
          "a": [
            "Stops the script at the first error",
            "Turns on emoji",
            "Deletes the variables"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-boot",
      "title": "How Linux boots",
      "lessons": [
        {
          "title": "The boot chain",
          "blocks": [
            {
              "ol": [
                "<b>UEFI</b> (the board's firmware) finds the EFI partition and starts the boot loader from it.",
                "The <b>initramfs</b> is a tiny temporary system: it holds the drivers to find and mount the real root partition (Btrfs, encryption, NVMe).",
                "The kernel starts <b>systemd</b> (PID 1), and systemd starts every service and the login screen."
              ]
            },
            {
              "cmd": "systemd-analyze",
              "note": "How long each boot stage took."
            },
            {
              "cmd": "systemd-analyze blame | head",
              "note": "Which services take the longest to start."
            }
          ]
        },
        {
          "title": "Kernel parameters and the initramfs",
          "blocks": [
            {
              "p": "Kernel parameters live in <code>/etc/kernel/cmdline</code>. After editing, update the boot menu:"
            },
            {
              "p": "The spare GRUB has its own settings: <code>/etc/default/grub</code>, then <code>sudo grub-mkconfig -o /boot/grub/grub.cfg</code>."
            },
            {
              "cmd": "cat /proc/cmdline",
              "note": "Which parameters the kernel was booted with right now."
            },
            {
              "p": "What goes into the initramfs is set in <code>/etc/mkinitcpio.conf</code> (the MODULES and HOOKS lines). After editing, rebuild it:"
            },
            {
              "cmd": "sudo mkinitcpio -P"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is the initramfs?",
          "a": [
            "A tiny temporary system that mounts the real root",
            "A swap file",
            "The boot menu"
          ],
          "ok": 0
        },
        {
          "q": "What starts as the first process (PID 1)?",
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
      "title": "The kernel and modules",
      "lessons": [
        {
          "title": "Kernels and modules",
          "blocks": [
            {
              "cmd": "uname -r",
              "note": "The running kernel's version."
            },
            {
              "cmd": "sudo pacman -S linux-lts linux-lts-headers",
              "note": "A spare kernel: if a new one breaks something, boot the LTS one."
            },
            {
              "cmd": "lsmod | head",
              "note": "Loaded modules (drivers)."
            },
            {
              "cmd": "modinfo btusb",
              "note": "What a module is and which parameters it takes."
            }
          ]
        },
        {
          "title": "Blacklists, DKMS, sysctl",
          "blocks": [
            {
              "p": "A module gets in the way (a buggy webcam driver, say)? Block it:"
            },
            {
              "cmd": "echo 'blacklist uvcvideo' | sudo tee /etc/modprobe.d/no-webcam.conf"
            },
            {
              "p": "<b>DKMS</b> rebuilds third-party modules (nvidia-580xx, for example) for every new kernel. That needs headers: <code>linux-headers</code> for each installed kernel."
            },
            {
              "cmd": "dkms status"
            },
            {
              "p": "<b>sysctl</b> changes kernel parameters on the fly. Permanent ones go in <code>/etc/sysctl.d/*.conf</code>:"
            },
            {
              "cmd": "sysctl vm.swappiness"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Why keep linux-lts next to linux?",
          "a": [
            "A spare kernel if the new one breaks something",
            "To make games faster",
            "Wi-Fi requires it"
          ],
          "ok": 0
        },
        {
          "q": "What does DKMS do?",
          "a": [
            "Rebuilds third-party modules for a new kernel",
            "Removes old kernels",
            "Updates the BIOS"
          ],
          "ok": 0
        },
        {
          "q": "Where do permanent sysctl settings go?",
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
      "title": "Grown-up Btrfs",
      "lessons": [
        {
          "title": "Subvolumes and snapshots",
          "blocks": [
            {
              "cmd": "sudo btrfs subvolume list /"
            },
            {
              "cmd": "sudo snapper -c root list",
              "note": "System snapshots. They're copy-on-write: they take almost no space until files change."
            },
            {
              "cmd": "sudo snapper -c root create -d \"before the experiment\"",
              "note": "A manual snapshot before risky changes."
            },
            {
              "cmd": "sudo snapper -c root status 41..42",
              "note": "What changed between two snapshots."
            }
          ]
        },
        {
          "title": "Compression and health",
          "blocks": [
            {
              "cmd": "sudo pacman -S compsize && sudo compsize /usr",
              "note": "How much compression really saves."
            },
            {
              "cmd": "sudo btrfs filesystem usage /",
              "note": "The exact space picture (df lies on Btrfs)."
            },
            {
              "cmd": "sudo btrfs scrub start / && sudo btrfs scrub status /",
              "note": "Check all data against its checksums. Worth doing monthly."
            },
            {
              "warn": "<code>btrfs check --repair</code> is a last resort, only on advice from people who know, and with a backup. It can make things worse."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Why doesn't a system rollback touch your files in home?",
          "a": [
            "home is a separate subvolume, @home",
            "Snapper can't roll back",
            "Files in home are read-only"
          ],
          "ok": 0
        },
        {
          "q": "What checks Btrfs data against its checksums?",
          "a": [
            "btrfs scrub",
            "fsck.vfat",
            "rm -rf"
          ],
          "ok": 0
        },
        {
          "q": "Do snapshots replace backups?",
          "a": [
            "No, snapshots are on the same disk",
            "Yes, completely",
            "Only on SSDs"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-units",
      "title": "Your own services and timers",
      "lessons": [
        {
          "title": "Your own service",
          "blocks": [
            {
              "p": "A service is described by a <b>unit</b> file. Your own system units go in <code>/etc/systemd/system/</code>, user ones in <code>~/.config/systemd/user/</code>."
            },
            {
              "cmd": "[Unit]\nDescription=My bot\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nExecStart=/home/student/bot/run.sh\nRestart=on-failure\n\n[Install]\nWantedBy=default.target",
              "note": "~/.config/systemd/user/bot.service — a bot that restarts if it crashes."
            },
            {
              "cmd": "systemctl --user daemon-reload && systemctl --user enable --now bot"
            },
            {
              "cmd": "loginctl enable-linger $USER",
              "note": "So user services run even when you're not logged in."
            }
          ]
        },
        {
          "title": "Edits and timers",
          "blocks": [
            {
              "p": "System unit files aren't edited directly (an update would overwrite them). Use a <b>drop-in</b> instead:"
            },
            {
              "cmd": "sudo systemctl edit sddm",
              "note": "Opens an editor for an override file. Whatever you write there survives updates."
            },
            {
              "p": "A timer is a .timer and a .service with the same name:"
            },
            {
              "cmd": "[Timer]\nOnCalendar=daily\nPersistent=true\n\n[Install]\nWantedBy=timers.target",
              "note": "backup.timer: starts backup.service once a day. Persistent — catch up a missed run if the PC was off."
            },
            {
              "cmd": "systemd-analyze calendar \"Mon *-*-* 10:00\"",
              "note": "Check a schedule: when it fires next."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Where do your own user services go?",
          "a": [
            "~/.config/systemd/user/",
            "/boot",
            "/tmp"
          ],
          "ok": 0
        },
        {
          "q": "What's the right way to change a system service?",
          "a": [
            "sudo systemctl edit name (a drop-in)",
            "Edit the file in /usr/lib/systemd directly",
            "There isn't one"
          ],
          "ok": 0
        },
        {
          "q": "What does Persistent=true do in a timer?",
          "a": [
            "Catches up a missed run",
            "Prevents stopping",
            "Runs every second"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-net",
      "title": "Networking inside out",
      "lessons": [
        {
          "title": "Connections and DNS",
          "blocks": [
            {
              "cmd": "nmcli connection show"
            },
            {
              "cmd": "nmcli connection modify \"My network\" ipv4.dns \"1.1.1.1 9.9.9.9\" ipv4.ignore-auto-dns yes",
              "note": "Your own DNS for one network. Apply: nmcli connection up \"My network\"."
            },
            {
              "p": "<code>/etc/hosts</code> is a local “phone book”: name → IP. Handy for home servers:"
            },
            {
              "cmd": "192.168.1.50  pi.home",
              "note": "A line in /etc/hosts. Now ssh student@pi.home."
            }
          ]
        },
        {
          "title": "Firewall and VPN",
          "blocks": [
            {
              "cmd": "sudo ufw allow from 192.168.1.0/24 to any port 22 proto tcp",
              "note": "SSH from the home network only."
            },
            {
              "cmd": "sudo ufw status numbered",
              "note": "Rules with numbers; delete one: sudo ufw delete N."
            },
            {
              "p": "<b>VPN, honestly:</b> plain <b>WireGuard</b> is built into the kernel and very fast, but in Russia it (like OpenVPN) is often cut off: the blocking recognises the protocol itself. It works where it isn't blocked, for example to reach your own home server. The config goes in <code>/etc/wireguard/wg0.conf</code>:"
            },
            {
              "cmd": "sudo pacman -S wireguard-tools && sudo wg-quick up wg0",
              "note": "Disconnect: sudo wg-quick down wg0."
            },
            {
              "p": "If WireGuard won't connect, you need a disguised protocol. <b>AmneziaWG</b> is a WireGuard fork that hides the recognisable packets. The easiest way is the <b>AmneziaVPN</b> app from the AUR: paste the key or config from your VPN provider (or your own Amnezia server) and press Connect:"
            },
            {
              "cmd": "yay -S amneziavpn-bin",
              "note": "For the terminal there is amneziawg-tools + amneziawg-dkms (AUR): config in /etc/amnezia/amneziawg/awg0.conf, start with sudo awg-quick up awg0."
            },
            {
              "p": "If your provider gives you a <b>VLESS / Reality subscription</b> (a vless://… link or a subscription URL), you need a client for it: <b>Throne</b> (formerly NekoRay) or <b>Hiddify</b>. Both are in the AUR: paste the link and you're done:"
            },
            {
              "cmd": "yay -S throne-bin",
              "note": "Or yay -S hiddify. AUR packages are made by people, not by Arch: check what you install, and take keys only from your own provider."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is /etc/hosts for?",
          "a": [
            "Mapping names to IP addresses locally",
            "Storing Wi-Fi passwords",
            "A list of packages"
          ],
          "ok": 0
        },
        {
          "q": "How do you allow SSH only from the home network?",
          "a": [
            "ufw allow from 192.168.1.0/24 to any port 22",
            "ufw disable",
            "ufw allow 22 from everyone"
          ],
          "ok": 0
        },
        {
          "q": "WireGuard won't connect because of blocking. What should you try?",
          "a": [
            "AmneziaWG (the AmneziaVPN app) or a VLESS/Reality client",
            "Reinstall the kernel",
            "Turn off the firewall"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-sshd",
      "title": "Your own SSH server",
      "lessons": [
        {
          "title": "Tightening the screws",
          "blocks": [
            {
              "cmd": "sudo pacman -S openssh && sudo systemctl enable --now sshd"
            },
            {
              "cmd": "PermitRootLogin no\nPasswordAuthentication no\nKbdInteractiveAuthentication no",
              "note": "Keys only, no root. Make sure key login works first!"
            },
            {
              "cmd": "sudo sshd -t && sudo systemctl reload sshd",
              "note": "sshd -t checks the config. A mistake there can lock you out."
            },
            {
              "warn": "Editing SSH on a remote server? Keep a second session open until you've tested the new login. Otherwise you can lock yourself out."
            }
          ]
        },
        {
          "title": "Tunnels",
          "blocks": [
            {
              "cmd": "ssh -L 8080:localhost:80 user@server",
              "note": "The server's web panel (port 80) opens on your localhost:8080. Nothing needs to be exposed to the internet."
            },
            {
              "cmd": "ssh -D 1080 user@server",
              "note": "A SOCKS proxy through the server."
            },
            {
              "cmd": "sudo journalctl -u sshd | grep -i failed | tail",
              "note": "Who tried to guess a password."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What must you do before PasswordAuthentication no?",
          "a": [
            "Make sure key login works",
            "Delete the keys",
            "Turn off the firewall"
          ],
          "ok": 0
        },
        {
          "q": "How do you check the sshd config for errors?",
          "a": [
            "sudo sshd -t",
            "ssh -v",
            "cat sshd"
          ],
          "ok": 0
        },
        {
          "q": "What does ssh -L 8080:localhost:80 do?",
          "a": [
            "Forwards the server's port to you",
            "Opens the port to the internet",
            "Deletes port 80"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-perf",
      "title": "Performance",
      "lessons": [
        {
          "title": "Find the bottleneck",
          "blocks": [
            {
              "table": {
                "head": [
                  "Tool",
                  "What it shows"
                ],
                "rows": [
                  [
                    "<code>btop</code>",
                    "Everything at once, nicely: CPU, memory, disks, network, processes"
                  ],
                  [
                    "<code>sudo iotop</code>",
                    "Who's hammering the disk"
                  ],
                  [
                    "<code>free -h</code>",
                    "Memory and swap"
                  ],
                  [
                    "<code>sensors</code>",
                    "Temperatures (lm_sensors package)"
                  ],
                  [
                    "<code>nvtop</code>",
                    "GPU load"
                  ],
                  [
                    "<code>journalctl -k -p 4</code>",
                    "Kernel warnings: overheating, disk errors"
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
          "title": "Memory and CPU",
          "blocks": [
            {
              "p": "<b>zram</b> is compressed swap right in memory: when RAM runs low, the system slows down far less than with swap on disk."
            },
            {
              "cmd": "zramctl",
              "note": "Is zram there? To set it up: the zram-generator package and /etc/systemd/zram-generator.conf."
            },
            {
              "p": "The <b>governor</b> decides how quickly the CPU raises its clock:"
            },
            {
              "cmd": "cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor"
            },
            {
              "cmd": "powerprofilesctl set performance",
              "note": "The performance profile (or balanced / power-saver). Handy before gaming; on a laptop it costs battery."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What is zram?",
          "a": [
            "Compressed swap in RAM",
            "A new kind of SSD",
            "A GPU driver"
          ],
          "ok": 0
        },
        {
          "q": "What shows who's loading the disk?",
          "a": [
            "iotop",
            "ping",
            "ls"
          ],
          "ok": 0
        },
        {
          "q": "What should you do before performance tweaks?",
          "a": [
            "Measure where the bottleneck is",
            "Change everything at once",
            "Reinstall the system"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-gpu",
      "title": "Graphics: Wayland, X11, drivers",
      "lessons": [
        {
          "title": "Who draws the picture",
          "blocks": [
            {
              "cmd": "echo $XDG_SESSION_TYPE",
              "note": "wayland or x11: what your session runs on."
            },
            {
              "cmd": "sudo pacman -S vulkan-tools mesa-utils && vulkaninfo --summary && glxinfo -B",
              "note": "Which GPU and driver Vulkan and OpenGL use."
            },
            {
              "p": "<b>Wayland</b> is the new display protocol: smoother, safer, better with mixed refresh rates. <b>X11</b> is the old one, but some programs still live only there. They run on Wayland through <b>Xwayland</b>."
            }
          ]
        },
        {
          "title": "Hybrid graphics and NVIDIA",
          "blocks": [
            {
              "p": "A laptop with two GPUs: the integrated one runs by default (saving battery), and heavy stuff runs on the dedicated one:"
            },
            {
              "cmd": "prime-run steam",
              "note": "The nvidia-prime package. For AMD+AMD: DRI_PRIME=1 program."
            },
            {
              "cmd": "cat /sys/module/nvidia_drm/parameters/modeset",
              "note": "Y — the mode Wayland needs with NVIDIA is on."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you know if you're on Wayland or X11?",
          "a": [
            "echo $XDG_SESSION_TYPE",
            "uname -r",
            "ls /wayland"
          ],
          "ok": 0
        },
        {
          "q": "What is Xwayland?",
          "a": [
            "A way to run X11 programs inside Wayland",
            "A new desktop",
            "An NVIDIA driver"
          ],
          "ok": 0
        },
        {
          "q": "How do you run a program on a laptop's dedicated NVIDIA GPU?",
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
      "title": "Your own package and repository",
      "lessons": [
        {
          "title": "A PKGBUILD from scratch",
          "blocks": [
            {
              "p": "Your own script or program is best installed as a package: pacman knows its files, updates it and removes it cleanly."
            },
            {
              "cmd": "pkgname=localrepo-timer\npkgver=1.0\npkgrel=1\npkgdesc=\"A timer with a localrepo\"\narch=(any)\nlicense=(MIT)\ndepends=(bash libnotify)\nsource=(localrepo-timer)\nsha256sums=(SKIP)\n\npackage() {\n  install -Dm755 localrepo-timer \"$pkgdir/usr/bin/localrepo-timer\"\n}",
              "note": "A PKGBUILD next to the localrepo-timer script."
            },
            {
              "cmd": "updpkgsums && makepkg --sign"
            },
            {
              "cmd": "namcap PKGBUILD *.pkg.tar.zst",
              "note": "Checks for common mistakes: dependencies, permissions, paths."
            },
            {
              "tip": "Instead of SKIP, put real checksums: <code>updpkgsums</code> (pacman-contrib package) calculates them for you."
            }
          ]
        },
        {
          "title": "Your own repository",
          "blocks": [
            {
              "cmd": "repo-add --sign --include-sigs /srv/localrepo/localrepo.db.tar.zst /srv/localrepo/*.pkg.tar.zst"
            },
            {
              "cmd": "[localrepo]\nSigLevel = Required TrustedOnly\nServer = file:///srv/localrepo",
              "note": "A section in /etc/pacman.conf. Verify the signing key fingerprint on each computer before trusting it in pacman. Only the publisher should be able to write to /srv/localrepo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "Where does package() put the files?",
          "a": [
            "In $pkgdir, which then becomes the package",
            "Straight into /usr",
            "In your home folder"
          ],
          "ok": 0
        },
        {
          "q": "What checks a package for common mistakes?",
          "a": [
            "namcap",
            "ping",
            "grep"
          ],
          "ok": 0
        },
        {
          "q": "Which command creates a repository database?",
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
      "title": "Containers",
      "lessons": [
        {
          "title": "Podman and Docker",
          "blocks": [
            {
              "p": "A container is an isolated box with its own mini-system. The program inside doesn't bother the main system and is removed with one command."
            },
            {
              "cmd": "sudo pacman -S podman && podman run --rm -it archlinux bash",
              "note": "A clean Arch in a container. --rm — delete it on exit. Podman works without root."
            },
            {
              "cmd": "podman ps -a && podman images",
              "note": "Containers and images. Clean up: podman system prune."
            },
            {
              "p": "Docker works similarly (<code>sudo pacman -S docker && sudo systemctl enable --now docker</code>), but through a root service."
            }
          ]
        },
        {
          "title": "distrobox and Flatpak",
          "blocks": [
            {
              "p": "<b>distrobox</b> runs another distro in a container, but with your home folder, sound and graphics. An app that only exists for Ubuntu? No problem:"
            },
            {
              "cmd": "sudo pacman -S distrobox podman && distrobox create -n ubuntu -i ubuntu:24.04 && distrobox enter ubuntu"
            },
            {
              "p": "Flatpak app permissions (folders, devices) are easy to view and change in <b>Flatseal</b>:"
            },
            {
              "cmd": "flatpak install flathub com.github.tchx84.Flatseal"
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What does podman run --rm do?",
          "a": [
            "Deletes the container on exit",
            "Deletes the image",
            "Deletes podman"
          ],
          "ok": 0
        },
        {
          "q": "What is distrobox for?",
          "a": [
            "Running apps from other distros as if native",
            "Speeding up Wi-Fi",
            "Taking Btrfs snapshots"
          ],
          "ok": 0
        },
        {
          "q": "Where can you easily change Flatpak app permissions?",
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
      "title": "Virtual machines",
      "lessons": [
        {
          "title": "Installing KVM",
          "blocks": [
            {
              "cmd": "grep -Ec '(vmx|svm)' /proc/cpuinfo",
              "note": "More than zero — the CPU supports virtualization. If 0, enable VT-x/AMD-V (SVM) in the BIOS."
            },
            {
              "cmd": "sudo pacman -S qemu-desktop libvirt virt-manager dnsmasq edk2-ovmf swtpm",
              "note": "edk2-ovmf — UEFI, swtpm — the TPM Windows 11 needs."
            },
            {
              "cmd": "sudo systemctl enable --now libvirtd && sudo usermod -aG libvirt $USER",
              "note": "Log out and back in so the group applies."
            },
            {
              "p": "Then open <b>Virtual Machine Manager</b>, click “Create a new VM” and pick an ISO. For simple cases there's also <b>GNOME Boxes</b>."
            }
          ]
        },
        {
          "title": "Making it fast",
          "blocks": [
            {
              "ul": [
                "Disk and network — the <b>virtio</b> type: much faster than emulated ones. Windows needs the virtio-win drivers (an ISO from the Fedora site).",
                "CPU — <b>host-passthrough</b> mode.",
                "Don't give the VM more than half your cores and memory; the host has to live too."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "How do you check that the CPU supports virtualization?",
          "a": [
            "grep -Ec '(vmx|svm)' /proc/cpuinfo",
            "uname -r",
            "lsusb"
          ],
          "ok": 0
        },
        {
          "q": "Which disk and network type is fastest in KVM?",
          "a": [
            "virtio",
            "IDE",
            "floppy"
          ],
          "ok": 0
        },
        {
          "q": "Which group do you join for libvirt?",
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
      "title": "Deep security",
      "lessons": [
        {
          "title": "Encryption and sudo",
          "blocks": [
            {
              "p": "<b>LUKS</b> encrypts a whole partition: if your laptop is stolen, the data can't be read without the password. Encrypting a USB stick:"
            },
            {
              "cmd": "sudo cryptsetup luksFormat /dev/sdX1",
              "note": "WIPES everything on the partition! Then: sudo cryptsetup open /dev/sdX1 secret && sudo mkfs.ext4 /dev/mapper/secret"
            },
            {
              "cmd": "sudo cryptsetup luksDump /dev/sdX1",
              "note": "Details of the encryption and key slots."
            },
            {
              "p": "sudo rights are only edited with <code>visudo</code>: it checks the syntax, so you can't lock yourself out of sudo."
            },
            {
              "cmd": "sudo EDITOR=nano visudo -f /etc/sudoers.d/10-student"
            },
            {
              "warn": "A broken sudoers = no sudo. So visudo only — never edit it with a regular editor."
            }
          ]
        },
        {
          "title": "Arch Linux · pacman",
          "blocks": [
            {
              "p": "If a signature fails, check your clock and archlinux-keyring version. Keep signature checks enabled."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What do you edit sudo rights with?",
          "a": [
            "visudo",
            "nano /etc/sudoers directly",
            "chmod 777"
          ],
          "ok": 0
        },
        {
          "q": "What does cryptsetup luksFormat do to a partition?",
          "a": [
            "Creates an encrypted partition, wiping the data",
            "Checks the disk",
            "Speeds up the disk"
          ],
          "ok": 0
        }
      ]
    },
    {
      "id": "d-rescue",
      "title": "Hardcore repairs",
      "lessons": [
        {
          "title": "Typical crashes",
          "blocks": [
            {
              "table": {
                "head": [
                  "Problem",
                  "Fix"
                ],
                "rows": [
                  [
                    "“unable to lock database”",
                    "pacman isn't running? Then <code>sudo rm /var/lib/pacman/db.lck</code>"
                  ],
                  [
                    "An update was interrupted (power, battery)",
                    "From the console or a chroot: <code>sudo pacman -Syu</code>, then <code>sudo mkinitcpio -P</code>"
                  ],
                  [
                    "“invalid or corrupted package (PGP signature)”",
                    "Update the keyring (see the previous chapter)"
                  ],
                  [
                    "Graphics won't start",
                    "Ctrl+Alt+F3, the log: <code>journalctl -b -1 -p 3</code> (errors from the previous boot)"
                  ]
                ]
              }
            }
          ]
        },
        {
          "title": "A full chroot",
          "blocks": [
            {
              "cmd": "lsblk -f\nsudo mount -o subvol=@ /dev/nvme0n1p2 /mnt\nsudo mount /dev/nvme0n1p1 /mnt/boot/efi\nsudo arch-chroot /mnt",
              "note": "Btrfs example. Check partitions, subvolume and mount points against lsblk and your fstab."
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "pacman says “unable to lock database”, but it isn't running. What now?",
          "a": [
            "Delete /var/lib/pacman/db.lck",
            "Reinstall the system",
            "Remove pacman"
          ],
          "ok": 0
        },
        {
          "q": "How do you boot into a minimal mode from the boot menu?",
          "a": [
            "Add systemd.unit=rescue.target",
            "Press F12",
            "Add quiet"
          ],
          "ok": 0
        },
        {
          "q": "How do you see errors from the previous boot?",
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
      "title": "Bug reports and Git",
      "lessons": [
        {
          "title": "Git in five minutes",
          "blocks": [
            {
              "table": {
                "head": [
                  "Command",
                  "What it does"
                ],
                "rows": [
                  [
                    "<code>git status</code>",
                    "What's changed"
                  ],
                  [
                    "<code>git diff</code>",
                    "The changes themselves"
                  ],
                  [
                    "<code>git add file</code>",
                    "Stage it for saving"
                  ],
                  [
                    "<code>git commit -m \"what I did\"</code>",
                    "Save a version"
                  ],
                  [
                    "<code>git log --oneline</code>",
                    "History"
                  ],
                  [
                    "<code>git switch -c fix-typo</code>",
                    "A new branch for your changes"
                  ]
                ]
              }
            },
            {
              "tip": "Keeping your configs in git is a great habit: any bad edit can be rolled back, and moving to a new computer takes one command."
            }
          ]
        },
        {
          "title": "How to help",
          "blocks": [
            {
              "ul": [
                "The <b>Arch Wiki</b> is written by users just like you. Found something wrong? Fix it — the best gift to the Linux world.",
                "Help newcomers in the chat: explaining to someone else is the best way to understand it yourself."
              ]
            }
          ]
        }
      ],
      "quiz": [
        {
          "q": "What must a bug report include?",
          "a": [
            "The steps, what you expected, what happened, and a log",
            "Just “it doesn't work”",
            "A screenshot of your wallpaper"
          ],
          "ok": 0
        },
        {
          "q": "Which command saves a version in git?",
          "a": [
            "git commit",
            "git status",
            "git log"
          ],
          "ok": 0
        },
        {
          "q": "Who writes the Arch Wiki?",
          "a": [
            "Users — and you can too",
            "Only Microsoft employees",
            "Nobody, it writes itself"
          ],
          "ok": 0
        }
      ]
    }
  ],
  "ui": {
    "language": "Language",
    "continue": "Continue",
    "next": "Next",
    "prev": "Back",
    "copy": "Copy",
    "quiz": "Check yourself",
    "correct": "Correct!",
    "wrong": "Nope, try again.",
    "keysTitle": "Hotkeys",
    "keyCombo": "Keys",
    "keyAction": "What it does",
    "everywhere": "Works almost everywhere",
    "chapter": "Chapter",
    "reset": "Start over",
    "yourDesktop": "Your desktop"
  }
};
