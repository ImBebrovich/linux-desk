"use strict";
document.addEventListener("dragstart", (event) => event.preventDefault());
const $ = (s) => document.querySelector(s);
const main = $("main");
const previewMode = new URLSearchParams(location.search).get("preview");
const demo = ["fire", "finish"].includes(previewMode);
const languages = ["ru", "en", "es", "pl"];
let state = {};
try {
  state = JSON.parse(localStorage.getItem("desk-v1")) || {};
} catch {}
const lang = [state.lang, navigator.language.slice(0, 2), "en"].find((l) =>
  languages.includes(l),
);
const t = (s) => s.split("|")[languages.indexOf(lang)];
const { ui, chapters, keydesc, missions, term } = courses[lang];
const levels = [
  t("Основы|Fundamentals|Fundamentos|Podstawy"),
  t("Командная строка|Command line|Línea de comandos|Wiersz poleceń"),
  t("Система|System|Sistema|System"),
];
const lab = t("Практика|Practice|Práctica|Ćwiczenia");
const report = t("Прогресс|Progress|Progreso|Postęp");
const done = new Set(state.done);
let current, timer;
function save() {
  if (demo) return;
  state.done = [...done];
  try {
    localStorage.setItem("desk-v1", JSON.stringify(state));
  } catch {
    toast(
      t(
        "Прогресс доступен до закрытия страницы|Session only: storage unavailable|Almacenamiento no disponible|Zapis niedostępny",
      ),
    );
  }
}
function toast(text) {
  $("output").textContent = text;
  $("output").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => ($("output").hidden = true), 2500);
}
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
// Only static, bundled course material contains markup.
function rich(tag, html, cls) {
  const node = el(tag, null, cls);
  node.innerHTML = html;
  return node;
}
function button(text, fn, cls) {
  const b = el("button", text, cls);
  b.onclick = fn;
  return b;
}
function arrow(direction) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", `arrow ${direction}`);
  svg.setAttribute("viewBox", "0 0 20 20");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute(
    "d",
    direction === "chevron" ? "M7 4.5 12.5 10 7 15.5" : "M3 10h14M11 4l6 6-6 6",
  );
  svg.append(path);
  return svg;
}
function link(title, id, cls, direction) {
  const a = el("a", title, cls);
  if (direction) {
    a.classList.add("step-link");
    if (direction === "back") a.prepend(arrow(direction));
    else a.append(arrow(direction));
  }
  a.href = "#" + id;
  a.onclick = () => document.body.classList.remove("open");
  if (id === current) a.setAttribute("aria-current", "page");
  return a;
}
const number = (n) => String(n).padStart(2, "0");
const index = chapters.map((c) =>
  JSON.stringify([c.title, c.lessons]).toLowerCase(),
);
function sidebar(justCompleted) {
  const nav = $("nav"),
    query = $("#search").value.toLowerCase().trim();
  nav.replaceChildren();
  levels.forEach((name, level) => {
    const group = el("details");
    const summary = el("summary", name);
    summary.prepend(arrow("chevron"));
    group.append(summary);
    chapters.forEach((c, i) => {
      if (Math.floor(i / 14) !== level || !index[i].includes(query)) return;
      const a = link(c.title, c.id);
      const marker = el("span");
      if (done.has(c.id)) {
        marker.append($("#checkmark").content.cloneNode(true));
        marker.classList.toggle("earned", c.id === justCompleted);
        a.setAttribute(
          "aria-label",
          c.title + ", " + t("Пройдено|Completed|Completado|Ukończono"),
        );
      } else marker.textContent = number(i + 1);
      a.prepend(marker);
      group.append(a);
      if (
        query ||
        c.id === current ||
        (!level && !chapters.some((c) => c.id === current))
      )
        group.open = true;
    });
    if (group.children.length > 1) nav.append(group);
  });
  if (!nav.children.length)
    nav.append(
      el("p", t("Ничего не найдено|No results|Sin resultados|Brak wyników")),
    );
  const bar = el("progress");
  bar.max = chapters.length;
  bar.value = done.size;
  $("#progress").replaceChildren(
    link(`${report}   ${done.size} / ${chapters.length}`, "progress"),
    bar,
  );
}
function table(head, rows) {
  const box = el("div", null, "scroll"),
    grid = el("table");
  for (const [i, row] of [head, ...rows].entries()) {
    const tr = el("tr");
    row.forEach((cell) => tr.append(rich(i ? "td" : "th", cell)));
    grid.append(tr);
  }
  box.append(grid);
  return box;
}
function keys() {
  const box = el("div"),
    select = el("select"),
    list = el("div");
  select.setAttribute("aria-label", ui.yourDesktop);
  for (const [id, de] of Object.entries(shortcuts))
    if (id !== "common") select.add(new Option(de.name, id));
  select.value = state.de || "kde";
  select.onchange = () => {
    state.de = select.value;
    save();
    list.replaceChildren(
      ...[select.value, "common"].map((id) =>
        table(
          [id === "common" ? ui.everywhere : shortcuts[id].name, ui.keyAction],
          shortcuts[id].keys.map(([combo, key]) => [
            combo,
            keydesc[key] || key,
          ]),
        ),
      ),
    );
  };
  select.onchange();
  box.append(select, list);
  return box;
}
function practice(set) {
  const box = el("section"),
    mount = el("div"),
    select = el("select");
  select.add(new Option("Arch Linux · pacman", "arch"));
  select.add(new Option("Debian / Ubuntu · APT", "apt"));
  select.setAttribute("aria-label", "Linux");
  select.value = state.pkg || "arch";
  select.onchange = () => {
    state.pkg = select.value;
    save();
    const apt = select.value === "apt";
    const packages = missions.packages.map((s) =>
      apt
        ? s
            .replace("pacman -Ss", "apt search")
            .replace("pacman -Syu", "apt upgrade")
            .replace("pacman -S", "apt install")
            .replace("pacman -R", "apt remove")
        : s,
    );
    const config = {
      apt,
      missions: { ...missions, packages },
      term: {
        ...term,
        os: apt ? "NAME=Debian" : 'NAME="Arch Linux"',
        help: apt ? term.help.replace("pacman", "apt") : term.help,
      },
    };
    mount.replaceChildren(PracticeShell.create(set, config, toast));
  };
  select.onchange();
  box.append(select, mount);
  return box;
}
function block(b) {
  if (b.keys) return keys();
  if (b.terminal) return practice(b.terminal);
  if (b.table) return table(b.table.head, b.table.rows);
  if (b.ul || b.ol) {
    const list = el(b.ul ? "ul" : "ol");
    (b.ul || b.ol).forEach((item) => list.append(rich("li", item)));
    return list;
  }
  if (b.cmd) {
    const box = el("div", null, "example"),
      pre = el("pre", b.cmd);
    box.append(pre);
    if (!/luksFormat|mkfs|\brm\b|\bdd\b/.test(b.cmd))
      box.append(
        button(ui.copy, async () => {
          try {
            await navigator.clipboard.writeText(b.cmd);
            toast("✓ " + ui.copy);
          } catch {
            const field = el("textarea");
            field.value = b.cmd;
            field.readOnly = true;
            pre.replaceWith(field);
            field.select();
            field.onblur = () => field.replaceWith(pre);
            toast("Ctrl + C");
          }
        }),
      );
    if (b.note) box.append(rich("small", b.note));
    return box;
  }
  return rich(
    b.h ? "h3" : "p",
    b.p || b.h || b.tip || b.warn,
    b.warn ? "warn" : b.tip ? "tip" : "",
  );
}
function celebrate(preview = false) {
  const dialog = $("#graduation"),
    seal = $("#seal");
  seal.replaceChildren($("#checkmark").content.cloneNode(true));
  $("#finish-title").textContent = t(
    "Курс пройден!|Course complete!|¡Curso completado!|Kurs ukończony!",
  );
  $("#finish-text").textContent = t(
    "Все 42 главы пройдены. Три диплома уже можно распечатать.|All 42 chapters complete. Your three certificates are ready to print.|Has completado los 42 capítulos. Ya puedes imprimir tus tres diplomas.|Wszystkie 42 rozdziały ukończone. Możesz wydrukować trzy dyplomy.",
  );
  $("#finish-close").textContent = t("Закрыть|Close|Cerrar|Zamknij");
  $("#finish-close").onclick = () => dialog.close();
  $("#diplomas").textContent = t(
    "К дипломам|View certificates|Ver diplomas|Zobacz dyplomy",
  );
  $("#diplomas").onclick = () => {
    dialog.close();
    location.hash = "progress";
  };
  if (preview) {
    $("#finish-text").textContent = t(
      "Демонстрация финала. Прогресс не изменён.|Finale preview. Your progress is unchanged.|Vista previa del final. Tu progreso no cambia.|Podgląd finału. Postęp bez zmian.",
    );
    $("#diplomas").textContent = t("Повторить|Replay|Repetir|Powtórz");
    $("#diplomas").onclick = () => {
      dialog.close();
      void dialog.offsetWidth;
      celebrate(true);
    };
  }
  dialog.showModal();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 24; i++) {
    const piece = el("i");
    seal.append(piece);
    const angle = (i * Math.PI) / 12;
    const x = Math.cos(angle) * (i % 2 ? 88 : 126),
      y = Math.sin(angle) * 64;
    const burst = piece.animate(
      [
        { opacity: 0, transform: "translate(0,0)" },
        { opacity: 1, offset: 0.2 },
        {
          opacity: 0,
          transform: `translate(${x}px,${y}px) rotate(${i * 49}deg)`,
        },
      ],
      { duration: 900, delay: 300 + (i % 3) * 60, easing: "ease-out" },
    );
    burst.onfinish = () => piece.remove();
  }
}
function quiz(c) {
  const form = el("section", null, "quiz");
  form.append(el("h2", ui.quiz));
  let correct = 0;
  for (const question of c.quiz) {
    const group = el("fieldset"),
      feedback = el("small");
    feedback.setAttribute("role", "status");
    group.append(el("legend", question.q));
    const options = Object.keys(question.a);
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    for (const i of options)
      group.append(
        button(question.a[i], (e) => {
          const ok = +i === question.ok;
          feedback.textContent = ok ? ui.correct : ui.wrong;
          e.target.className = ok ? "correct" : "wrong";
          e.target.disabled = true;
          if (!ok) return;
          group.disabled = true;
          if (++correct === c.quiz.length) {
            const first = !done.has(c.id);
            done.add(c.id);
            save();
            sidebar(first ? c.id : null);
            if (first && chapters.every((ch) => done.has(ch.id))) celebrate();
            else toast(`${report}: ${done.size} / 42`);
          }
        }),
      );
    group.append(feedback);
    form.append(group);
  }
  return form;
}
function render() {
  if (demo) return;
  document.body.classList.remove("open");
  const id = location.hash.slice(1) || state.page;
  const i = chapters.findIndex((c) => c.id === id);
  current =
    i >= 0 || ["practice", "packages-lab", "keys", "progress"].includes(id)
      ? id
      : "hello";
  state.page = current;
  save();
  sidebar();
  const page = el("article");
  page.classList.toggle(
    "lab",
    current === "practice" || current === "packages-lab",
  );
  $("#practice").classList.toggle("selected", page.classList.contains("lab"));
  $("#keys").classList.toggle("selected", current === "keys");
  main.replaceChildren(page);
  const heading = (meta, title) =>
    page.append(el("div", meta, "meta"), el("h1", title));
  if (current === "keys") {
    heading("Linux Desk", ui.keysTitle);
    page.append(keys());
  } else if (current === "practice" || current === "packages-lab") {
    page.append(el("h1", term.title));
    const tabs = el("div", null, "tabs");
    tabs.append(
      link(chapters[2].title, "practice"),
      link(chapters[5].title, "packages-lab"),
    );
    page.append(tabs, practice(current === "practice" ? "basics" : "packages"));
  } else if (current === "progress") {
    heading(report, `${done.size} / 42`);
    const previews = el("div", null, "preview-links");
    for (const [id, label] of [
      ["fire", t("Как растёт огонёк|Preview streak|Ver racha|Zobacz serię")],
      ["finish", t("Посмотреть финал|Preview finale|Ver final|Zobacz finał")],
    ]) {
      const a = el("a", label);
      a.href = "?preview=" + id;
      previews.append(a);
    }
    page.append(previews);
    levels.forEach((name, n) => {
      const group = chapters.slice(n * 14, n * 14 + 14),
        count = group.filter((c) => done.has(c.id)).length;
      page.append(el("h2", `${name} · ${count} / 14`));
      if (count === 14)
        page.append(
          button(
            t(
              "Распечатать диплом|Print certificate|Imprimir diploma|Drukuj dyplom",
            ),
            () => {
              const cert = el("section", null, "certificate");
              cert.append(
                el("h2", "Linux Desk"),
                el("h1", name),
                el("p", student.value),
                el("p", "14 / 14 · " + new Date().toLocaleDateString(lang)),
              );
              document.body.append(cert);
              window.print();
              cert.remove();
            },
          ),
        );
      else
        page.append(
          link(
            ui.continue,
            group.find((c) => !done.has(c.id)).id,
            null,
            "forward",
          ),
        );
    });
    const student = el("input");
    student.placeholder = t(
      "Имя для диплома|Name on certificate|Nombre para el diploma|Imię na dyplomie",
    );
    if (
      levels.some((_, n) =>
        chapters.slice(n * 14, n * 14 + 14).every((c) => done.has(c.id)),
      )
    )
      page.querySelector("h1").after(student);
    page.append(
      el("hr"),
      button(ui.reset, () => {
        if (confirm(`${ui.reset}? (${done.size} / 42)`)) {
          done.clear();
          save();
          location.hash = "hello";
        }
      }),
    );
  } else {
    const n = Math.max(i, 0),
      c = chapters[n];
    heading(
      `${levels[Math.floor(n / 14)]}   /   ${ui.chapter} ${number(n + 1)}`,
      c.title,
    );
    if (n >= 4)
      page.append(
        el(
          "small",
          t(
            "Примеры с pacman и AUR относятся к Arch Linux. Перед изменениями проверь документацию своего дистрибутива.|pacman and AUR examples target Arch Linux. Check your distribution’s documentation before making changes.|Los ejemplos con pacman y AUR son para Arch Linux. Consulta la documentación de tu distribución.|Przykłady z pacman i AUR dotyczą Arch Linux. Sprawdź dokumentację swojej dystrybucji.",
          ),
        ),
      );
    for (const lesson of c.lessons)
      page.append(el("h2", lesson.title), ...lesson.blocks.map(block));
    if (n === 0) page.append(link(lab, "practice", "primary", "forward"));
    page.append(quiz(c));
    const footer = el("footer");
    if (n) footer.append(link(ui.prev, chapters[n - 1].id, null, "back"));
    footer.append(
      link(
        n === 41 ? report : ui.next,
        chapters[n + 1]?.id || "progress",
        "primary",
        "forward",
      ),
    );
    page.append(footer);
  }
  page.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  main.scrollTop = 0;
  main.focus({ preventScroll: true });
  $("nav [aria-current]")?.scrollIntoView({ block: "nearest" });
}
document.documentElement.lang = lang;
$("#lang").value = lang;
$("#lang").setAttribute("aria-label", ui.language);
$("#lang").onchange = (e) => {
  state.lang = e.target.value;
  save();
  location.reload();
};
$("#menu").onclick = () => document.body.classList.toggle("open");
$("#practice").textContent = lab;
$("#practice").onclick = () => (location.hash = "practice");
$("#keys").textContent = ui.keysTitle;
$("#keys").onclick = () => (location.hash = "keys");
$("#search").placeholder = t(
  "Поиск по курсу|Search lessons|Buscar lecciones|Szukaj w kursie",
);
$("#search").oninput = sidebar;
window.onhashchange = render;
render();
