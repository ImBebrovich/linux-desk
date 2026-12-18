<div align="center">

# Linux Desk

**Курс по Linux с учебным терминалом. Работает без интернета на Linux и Windows.**

[English](README.md) | **Русский**

**[Открыть Linux Desk в браузере](https://imbebrovich.github.io/linux-desk/)**

[![CI](https://img.shields.io/github/actions/workflow/status/ImBebrovich/linux-desk/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/ImBebrovich/linux-desk/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ImBebrovich/linux-desk?style=flat-square)](https://github.com/ImBebrovich/linux-desk/releases)
[![Linux](https://img.shields.io/badge/Linux-x64%20%7C%20ARM64-215D47?style=flat-square&logo=linux&logoColor=white)](#скачать)
[![Windows](https://img.shields.io/badge/Windows-x64%20%7C%20ARM64-0078D4?style=flat-square)](#скачать)
[![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)](LICENSE)

Создай файл, прочитай его, установи пакет и начни заново. Все изменения в учебном терминале остаются внутри приложения.

<br/>

![Учебный терминал Linux Desk](docs/ru.png)

</div>

---

## Скачать

| Система | x64 (Intel / AMD) | ARM64 |
| --- | --- | --- |
| Linux | [tar.gz](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-linux-x64.tar.gz) | [tar.gz](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-linux-arm64.tar.gz) |
| Windows 10/11 | [ZIP](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-windows-x64.zip) | [ZIP](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-windows-arm64.zip) |

**Для современного браузера:** распакуй [LinuxDesk-web.zip](https://github.com/ImBebrovich/linux-desk/releases/latest/download/LinuxDesk-web.zip) и открой `index.html`. Эта версия работает без интернета и подходит для устройств, на которых не запускается Electron.

**Linux:** распакуй архив и запусти `./LinuxDesk/LinuxDesk` от обычного пользователя. Нужны графическое окружение, glibc и системные библиотеки Electron. Если система блокирует песочницу Chromium, используй браузерную версию.

**Windows:** распакуй ZIP целиком и запусти `LinuxDesk.exe`. Сборки без цифровой подписи. Для тренажёра не нужны WSL и права администратора.

## Что внутри

- **42 главы в трёх разделах.** Начни с файлов и прав доступа, переходи к Bash и SSH, затем разбери загрузку, диски, контейнеры и восстановление системы. Любую главу можно открыть сразу.
- **15 заданий.** Выбери APT или pacman. Команда `help` покажет доступные команды. Когда тренажёр спросит пароль для sudo, введи `demo`. При выходе из тренажёра виртуальные файлы сбрасываются.
- **Поиск и горячие клавиши.** Найди команду в тексте урока или выбери рабочий стол в справочнике. Сочетания клавиш зависят от настроек системы.
- **Тесты и дипломы.** Ответь верно на каждый вопрос, чтобы завершить главу. После 14 глав одного раздела в меню «Прогресс» можно распечатать диплом.
- **Русский, английский, испанский и польский.** Язык и тему можно менять во время обучения. Пройденные главы сохраняются в приложении или профиле браузера. Перемещение веб-версии и очистка данных браузера могут сбросить прогресс.

В курсе есть примеры для разных дистрибутивов. Продвинутые главы про пакеты и восстановление ориентированы на Arch Linux. Команды, которые ты копируешь в настоящий терминал, **могут изменить систему**. Сначала проверь пути, резервные копии и документацию своего дистрибутива.

## Своя тема

Для интерфейса можно выбрать Manrope, Inter, Source Serif 4 или системный шрифт. Для команд и терминала отдельно доступны JetBrains Mono, Fira Code и системный моноширинный шрифт. Все шрифты работают офлайн. Логотип, значок вкладки и кнопки оформления используют акцентный цвет темы.

Солнце и луна в шапке переключают светлую и тёмную темы. В меню **Оформление** выбери «Система», чтобы следовать настройкам устройства, или «Своя», чтобы настроить фон и акцент. Изменения видны сразу. Нажми «Применить» для сохранения или Esc для отмены. Если акцент плохо читается, приложение подберёт контрастный оттенок.

Кнопки «Импорт» и «Экспорт» позволяют перенести палитру между устройствами. Пример файла `theme.json`:

```json
{ "paper": "#171923", "accent": "#ffbd73", "fonts": { "ui": "Inter", "mono": "Fira Code" } }
```

## Разработка

Открой `web/index.html` напрямую или используй Node.js 24 и Python 3.10+:

```sh
npm ci
npm test
npm start
python3 build.py web
python3 build.py linux-x64
```

Другие варианты сборки: `linux-arm64`, `win32-x64`, `win32-arm64`. Архивы для Linux собирай на Linux, чтобы сохранить права на запуск. Скрипт загружает закреплённую версию Electron, проверяет SHA-256 и сохраняет архивы в `dist/`.

## Лицензия и авторство

[GPL-3.0](LICENSE). За основу взята [Школа Лапы из FurrOS](https://github.com/FurrOS-linux/FurrOS/tree/0d1c7719db8d1e24ad90655b137fe7861d2a4f10/src/academy). Авторы и список изменений указаны в [NOTICE](NOTICE.md).
