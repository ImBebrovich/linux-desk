<div align="center">

# Linux Desk

**An offline Linux course with a practice terminal for Linux and Windows.**

**English** | [Русский](README.ru.md)

**[Open Linux Desk in your browser](https://imbebrovich.github.io/linux-desk/)**

[![CI](https://img.shields.io/github/actions/workflow/status/ImBebrovich/linux-desk/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/ImBebrovich/linux-desk/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ImBebrovich/linux-desk?style=flat-square)](https://github.com/ImBebrovich/linux-desk/releases)
[![Linux](https://img.shields.io/badge/Linux-x64%20%7C%20ARM64-215D47?style=flat-square&logo=linux&logoColor=white)](#download)
[![Windows](https://img.shields.io/badge/Windows-x64%20%7C%20ARM64-0078D4?style=flat-square)](#download)
[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)](LICENSE)

Create a file, read it back, install a package and try again from scratch. Everything in the practice terminal stays inside the app.

<br/>

![Linux Desk practice terminal](docs/en.png)

</div>

---

## Download

| Platform | x64 (Intel / AMD) | ARM64 |
| --- | --- | --- |
| Linux | [tar.gz](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-linux-x64.tar.gz) | [tar.gz](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-linux-arm64.tar.gz) |
| Windows 10/11 | [ZIP](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-windows-x64.zip) | [ZIP](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-windows-arm64.zip) |

**Any modern desktop browser:** extract [LinuxDesk-web.zip](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-web.zip) and open `index.html`. This small offline edition also works on systems that cannot run Electron.

**Linux:** extract the archive and run `./LinuxDesk/LinuxDesk` as your regular user. Desktop builds require a graphical session, glibc and Electron's system libraries. If your system blocks Chromium sandboxing, use the browser edition.

**Windows:** extract the whole ZIP and start `LinuxDesk.exe`. The builds are unsigned. No WSL or administrator privileges are required for practice.

## What's inside

- **42 chapters in three parts.** Start with files and permissions, move on to Bash and SSH, then explore boot, storage, containers and recovery. You can jump to any topic.
- **15 guided exercises.** Choose APT or pacman. Run `help` to see supported commands. Use `demo` at the simulated sudo prompt. The terminal resets when you leave it.
- **Search and shortcuts.** Look up a command in the lessons or select your desktop to see example key bindings. Local configuration may differ.
- **Quizzes and printable certificates.** Answer each question correctly to complete a chapter. Open Progress after 14 chapters in a section to print its certificate.
- **English, Russian, Spanish and Polish.** Switch languages or themes without losing completed chapters. Progress stays in the current app or browser profile. Moving local web files or clearing browser data can reset it.

Examples cover several distributions. Advanced package and recovery lessons focus on Arch Linux. Commands copied into a real terminal **can change your system**. Check paths, backups and distribution documentation first.

## Daily streak and reminders

The flame fills over seven consecutive days and stays full as your streak grows. Finish all 42 chapters to see the celebration and open your certificates. The animation respects reduced motion settings.

Select the flame above Progress to see your current and longest streaks. Each local calendar day counts once when you visit or return. A missed day resets the current streak. The record stays in this browser or app profile.

Choose a time, enable daily reminders and save. Notifications require permission and an open app or tab. Background tabs may delay delivery. Without permission the reminder appears inside the app. For reminders after quitting, download the `.ics` event and import it into your calendar. The calendar schedule is independent; edit or remove it there to avoid duplicate alerts.

## Custom themes

Choose Manrope, Inter, Source Serif 4 or the system font for the interface. Pick JetBrains Mono, Fira Code or the system monospace font for commands. Fonts are bundled for offline use. The logo, browser tab and theme controls follow the accent color.

Use the sun or moon in the toolbar to switch modes. Open **Appearance** and choose **System** to follow your device, or **Custom** to pick background and accent colors. Preview changes live, then apply or press Esc to cancel. The accent shade adjusts for contrast. Import and export a palette as a `theme.json` file:

```json
{ "paper": "#171923", "accent": "#ffbd73", "fonts": { "ui": "Inter", "mono": "Fira Code" } }
```

## Development

Open `web/index.html` directly, or use Node.js 24 and Python 3.10+:

```sh
npm ci
npm test
npm start
python3 build.py web
python3 build.py linux-x64
```

Other desktop targets: `linux-arm64`, `win32-x64`, `win32-arm64`. Build Linux archives on Linux to preserve executable permissions. The packager downloads a pinned Electron runtime, checks SHA-256 and writes portable archives to `dist/`.

## License and credits

[GPL-3.0](LICENSE). Based on the [FurrOS academy](https://github.com/FurrOS-linux/FurrOS/tree/0d1c7719db8d1e24ad90655b137fe7861d2a4f10/src/academy). See [NOTICE](NOTICE.md) for attribution and changes.
