"use strict";
(() => {
  const root = document.documentElement;
  const dialog = $("dialog");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const presets = {
    light: { paper: "#ffffff", accent: "#176045" },
    dark: { paper: "#191b1d", accent: "#93d9b4" },
  };
  const names = {
    system: t("Система|System|Sistema|System"),
    light: t("Светлая|Light|Claro|Jasny"),
    dark: t("Тёмная|Dark|Oscuro|Ciemny"),
    custom: t("Своя|Custom|Personalizado|Własny"),
  };
  const valid = (value) =>
    typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
  const isPalette = (p) => valid(p?.paper) && valid(p?.accent);
  const rgb = (hex) =>
    hex
      .slice(1)
      .match(/../g)
      .map((v) => parseInt(v, 16));
  function luminance(hex) {
    const [r, g, b] = rgb(hex)
      .map((n) => n / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function mix(a, b, fraction) {
    const to = rgb(b);
    return (
      "#" +
      rgb(a)
        .map((v, i) =>
          Math.round(v + (to[i] - v) * fraction)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")
    );
  }
  function ratio(a, b) {
    const x = luminance(a) + 0.05,
      y = luminance(b) + 0.05;
    return Math.max(x, y) / Math.min(x, y);
  }
  function palette({ paper, accent }) {
    const dark = luminance(paper) < 0.179;
    const ink = dark ? "#ffffff" : "#000000";
    const side = mix(paper, dark ? "#000000" : "#ffffff", 0.15);
    const sidebar = ratio(ink, paper) > 6 ? mix(side, ink, 0.035) : side;
    const tint = mix(paper, accent, 0.11);
    const active = ratio(ink, tint) >= 5 ? tint : side;
    function legible(color) {
      for (let n = 0; n < 100; n += 2) {
        const result = mix(color, ink, n / 100);
        if ([paper, sidebar, active].every((bg) => ratio(bg, result) >= 4.5))
          return result;
      }
      return ink;
    }
    return {
      paper,
      side: sidebar,
      active,
      ink: legible(mix(paper, ink, 0.88)),
      muted: legible(mix(paper, ink, 0.58)),
      accent: legible(accent),
      line: mix(paper, ink, 0.14),
      error: legible(dark ? "#ffb19b" : "#a63528"),
    };
  }
  const activeMode = () =>
    Object.hasOwn(names, state.theme) ? state.theme : "system";
  const resolve = (mode) =>
    mode === "system" ? (system.matches ? "dark" : "light") : mode;
  const original = () =>
    isPalette(state.palette)
      ? state.palette
      : presets[resolve(activeMode())] || presets.light;
  let draft, mode;
  function apply(selection, custom) {
    const resolved = resolve(selection);
    const colors = palette(resolved === "custom" ? custom : presets[resolved]);
    const dark = luminance(colors.paper) < 0.179;
    root.dataset.theme = dark ? "dark" : "light";
    for (const [key, value] of Object.entries(colors))
      root.style.setProperty("--" + key, value);
    const label = dark
      ? t(
          "Включить светлую тему|Switch to light mode|Activar tema claro|Włącz jasny motyw",
        )
      : t(
          "Включить тёмную тему|Switch to dark mode|Activar tema oscuro|Włącz ciemny motyw",
        );
    $("#theme").title = label;
    $("#theme").setAttribute("aria-label", label);
    return colors;
  }
  const restore = () => apply(activeMode(), original());
  const title = t("Оформление|Appearance|Apariencia|Wygląd");
  $("#appearanceTitle").textContent =
    $("#customize span").textContent =
    $("#customize").title =
      title;
  $("#customize").setAttribute("aria-label", title);
  $("#theme").onclick = () => {
    state.theme = root.dataset.theme === "dark" ? "light" : "dark";
    restore();
    save();
  };
  const controls = [];
  function preview(next) {
    mode = next;
    const colors = apply(mode, draft);
    for (const item of $("#modes").children)
      item.setAttribute("aria-pressed", String(item.dataset.mode === mode));
    for (const { key, picker, hex } of controls)
      picker.value = hex.value = mode === "custom" ? draft[key] : colors[key];
    $("#contrast").textContent =
      t(
        "Контраст акцента|Accent contrast|Contraste del acento|Kontrast akcentu",
      ) +
      ` ${ratio(colors.accent, colors.paper).toFixed(1)}:1 · ${colors.accent.toUpperCase()}. ` +
      t(
        "Оттенок подстраивается для читаемости.|The shade adjusts for readability.|El tono se ajusta para facilitar la lectura.|Odcień dopasowuje się do czytelności.",
      );
    $("#invalid").textContent = "";
    $("#apply").disabled = false;
  }
  for (const [key, name] of Object.entries(names)) {
    const b = button(name, () => preview(key));
    b.dataset.mode = key;
    $("#modes").append(b);
  }
  for (const [key, name] of [
    ["paper", t("Фон|Background|Fondo|Tło")],
    ["accent", t("Акцент|Accent|Acento|Akcent")],
  ]) {
    const row = el("div"),
      picker = el("input"),
      hex = el("input");
    picker.type = "color";
    picker.setAttribute("aria-label", name);
    hex.setAttribute("aria-label", name + " HEX");
    hex.maxLength = 7;
    hex.spellcheck = false;
    function change(value) {
      if (!valid(value)) {
        $("#apply").disabled = true;
        $("#invalid").textContent = "HEX: #123ABC";
        return;
      }
      if (mode !== "custom")
        draft = Object.fromEntries(
          controls.map((c) => [c.key, c.picker.value]),
        );
      draft[key] = value.toLowerCase();
      preview("custom");
    }
    picker.oninput = () => change(picker.value);
    hex.oninput = () => change(hex.value);
    controls.push({ key, picker, hex });
    row.append(el("span", name), picker, hex);
    $("#colors").append(row);
  }
  $("#customize").onclick = () => {
    draft = { ...original() };
    preview(activeMode());
    dialog.showModal();
  };
  const upload = $("#upload");
  upload.onchange = async () => {
    const file = upload.files[0];
    if (!file) return;
    upload.value = "";
    try {
      if (file.size > 4096) throw Error();
      const data = JSON.parse(await file.text());
      if (!isPalette(data)) throw Error();
      draft = { paper: data.paper, accent: data.accent };
      preview("custom");
    } catch {
      $("#invalid").textContent = t(
        "Неверный файл темы|Invalid theme file|Archivo de tema no válido|Nieprawidłowy plik motywu",
      );
    }
  };
  $("#files").append(
    button(t("Импорт|Import|Importar|Importuj"), () => upload.click()),
    button(t("Экспорт|Export|Exportar|Eksportuj"), () => {
      const a = el("a");
      a.download = "linux-desk.json";
      const data = Object.fromEntries(
        controls.map((c) => [c.key, c.picker.value]),
      );
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
      );
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }),
  );
  const commit = button(
    t("Применить|Apply|Aplicar|Zastosuj"),
    () => {
      state.theme = mode;
      if (mode === "custom") state.palette = draft;
      save();
      dialog.close();
    },
    "primary",
  );
  commit.id = "apply";
  $("#actions").append(
    button(t("Отмена|Cancel|Cancelar|Anuluj"), () => dialog.close()),
    commit,
  );
  dialog.onclose = restore;
  system.onchange = () => (dialog.open ? preview(mode) : restore());
  restore();
})();
