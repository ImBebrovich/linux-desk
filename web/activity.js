"use strict";
(() => {
  const key = "linux-desk-activity-v1";
  const dialog = $("#reminders"),
    time = $("#at"),
    daily = $("#daily");
  const title = t("Напоминания|Reminders|Recordatorios|Przypomnienia");
  const message = t(
    "Пора продолжить курс по Linux|Time for your next Linux lesson|Es hora de continuar el curso de Linux|Czas na kolejną lekcję Linuksa",
  );
  const fallback = t(
    "Системные уведомления недоступны. Напомним внутри приложения.|System notifications unavailable. Reminders will appear in the app.|Sin notificaciones del sistema. Verás avisos en la aplicación.|Powiadomienia systemowe niedostępne. Przypomnimy w aplikacji.",
  );
  const pad = (n) => String(n).padStart(2, "0");
  // A local date converted to an ordinal avoids 23- and 25-hour DST days.
  const day = (d) =>
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  const clock = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  let activity = { count: 0, best: 0, at: "19:00", enabled: false };
  function read() {
    try {
      activity = { ...activity, ...JSON.parse(localStorage.getItem(key)) };
    } catch {}
  }
  function write() {
    try {
      localStorage.setItem(key, JSON.stringify(activity));
    } catch {
      toast(
        t(
          "Настройки доступны только в этом сеансе|Session only|Solo esta sesión|Tylko w tej sesji",
        ),
      );
    }
  }
  function streak(n) {
    const form = new Intl.PluralRules("ru").select(n);
    const unit = { one: "день", few: "дня", many: "дней" }[form];
    return t(
      `${n} ${unit} подряд|${n}-day streak|${n} ${n === 1 ? "día seguido" : "días seguidos"}|${n} ${n === 1 ? "dzień" : "dni"} z rzędu`,
    );
  }
  function fillFlame(count) {
    const fill = Math.min(count / 7, 1);
    $("#fire-level").style.clipPath =
      `inset(${((22 - 20 * fill) / 24) * 100}% 0 0)`;
  }
  if (demo) {
    document.body.classList.add("demo");
    const page = el("article");
    main.append(page);
    const tabs = el("div", null, "tabs");
    for (const [id, name] of [
      ["fire", t("Огонёк|Streak|Racha|Seria")],
      ["finish", t("Финал|Finale|Final|Finał")],
    ]) {
      const a = el("a", name);
      a.href = "?preview=" + id;
      if (previewMode === id) a.setAttribute("aria-current", "page");
      tabs.append(a);
    }
    const back = el(
      "a",
      t("Вернуться к курсу|Back to course|Volver al curso|Wróć do kursu"),
    );
    back.href = "./index.html";
    page.append(
      tabs,
      el(
        "small",
        t(
          "Предпросмотр · Серия и прогресс не меняются|Preview · Streak and progress stay unchanged|Vista previa · Sin cambios en la racha ni el progreso|Podgląd · Seria i postęp bez zmian",
        ),
      ),
    );
    if (previewMode === "fire") {
      const flame = $("#flame"),
        label = el("h1"),
        days = el("div", null, "days");
      let tick;
      function show(n) {
        fillFlame(n);
        label.textContent = streak(n);
        [...days.children].forEach((b, i) =>
          b.setAttribute("aria-pressed", String(i + 1 === n)),
        );
      }
      for (let n = 1; n <= 7; n++)
        days.append(
          button(String(n), () => {
            clearInterval(tick);
            show(n);
          }),
        );
      function play() {
        clearInterval(tick);
        let n = 1;
        show(n);
        tick = setInterval(() => {
          show(++n);
          if (n === 7) clearInterval(tick);
        }, 950);
      }
      page.append(
        flame,
        label,
        days,
        button(
          t("Показать 7 дней|Play 7 days|Ver 7 días|Pokaż 7 dni"),
          play,
          "primary",
        ),
      );
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) show(1);
      else play();
    } else {
      page.append(
        el("h1", t("Финал курса|Course finale|Final del curso|Finał kursu")),
        button(
          t("Посмотреть ещё раз|Watch again|Ver de nuevo|Zobacz ponownie"),
          () => celebrate(true),
          "primary",
        ),
      );
      celebrate(true);
    }
    page.append(back);
    return;
  }
  function paint() {
    const label = streak(activity.count);
    fillFlame(activity.count);
    $("#streak span").textContent = label;
    $("#streak").classList.toggle("enabled", activity.enabled);
    $("#streak").title = title + (activity.enabled ? " · " + activity.at : "");
    $("#streak").setAttribute("aria-label", label + ". " + $("#streak").title);
    $("#record").textContent =
      label + " · " + t("Рекорд|Best|Récord|Rekord") + ": " + activity.best;
  }
  function visit() {
    if (document.hidden) return;
    const today = day(new Date());
    if (activity.last === today) return;
    read();
    if (activity.last !== today) {
      activity.count = activity.last === today - 1 ? activity.count + 1 : 1;
      activity.best = Math.max(activity.best, activity.count);
      activity.last = today;
      write();
    }
    paint();
  }
  async function permission() {
    try {
      if (!("Notification" in window)) return false;
      if (Notification.permission === "default")
        await Notification.requestPermission();
      return Notification.permission === "granted";
    } catch {
      return false;
    }
  }
  function notify() {
    toast(message);
    try {
      if (Notification.permission !== "granted") return false;
      const notification = new Notification("Linux Desk", {
        body: message,
        tag: "linux-desk-daily",
        icon: $(".brand img").src,
      });
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
      notification.onerror = () => {
        if (dialog.open) $("#result").textContent = fallback;
      };
      return true;
    } catch {
      return false;
    }
  }
  function due() {
    read();
    const now = new Date(),
      today = day(now);
    if (
      !activity.enabled ||
      activity.sent === today ||
      clock(now) < activity.at
    )
      return;
    activity.sent = today;
    write();
    notify();
  }
  function check() {
    if (navigator.locks) navigator.locks.request(key, due);
    else due();
  }
  $("#reminder-title").textContent = title;
  $("#streak").onclick = () => {
    read();
    paint();
    time.value = activity.at;
    daily.checked = activity.enabled;
    $("#result").textContent = "";
    dialog.showModal();
  };
  $(".schedule span").textContent = t(
    "Напоминать каждый день|Remind me daily|Recordatorio diario|Przypominaj codziennie",
  );
  time.setAttribute(
    "aria-label",
    t("Местное время|Local time|Hora local|Czas lokalny"),
  );
  $("#availability").textContent = t(
    "По местному времени, пока открыта вкладка или приложение. Возвращайся каждый день, чтобы сохранить серию.|Local time, while the app or tab is open. Visit daily to keep your streak.|Hora local, con la aplicación o pestaña abierta. Vuelve cada día para mantener la racha.|Czas lokalny, gdy aplikacja lub karta jest otwarta. Wracaj codziennie, aby utrzymać serię.",
  );
  $("#test-alert").textContent = t(
    "Проверить уведомление|Test notification|Probar aviso|Test powiadomienia",
  );
  $("#test-alert").onclick = async () => {
    await permission();
    $("#result").textContent = notify() ? message : fallback;
  };
  $("#dismiss").textContent = t("Отмена|Cancel|Cancelar|Anuluj");
  $("#dismiss").onclick = () => dialog.close();
  $("#store").textContent = t("Сохранить|Save|Guardar|Zapisz");
  $("#store").onclick = async () => {
    if (!time.reportValidity()) return;
    const at = time.value,
      enabled = daily.checked;
    const granted = enabled && (await permission());
    if (!dialog.open) return;
    read();
    const now = new Date();
    if (enabled && (!activity.enabled || activity.at !== at))
      activity.sent = clock(now) > at ? day(now) : null;
    Object.assign(activity, { at, enabled });
    write();
    paint();
    dialog.close();
    if (enabled && !granted) toast(fallback);
    check();
  };
  $("#offline").textContent = t(
    "Чтобы получать напоминания после закрытия, импортируй ежедневное событие в календарь. Оно управляется отдельно.|For reminders after closing the app, import a daily event into your calendar. Manage it separately there.|Para recibir avisos al cerrar, importa el evento diario en tu calendario y adminístralo allí.|Aby otrzymywać przypomnienia po zamknięciu, zaimportuj codzienne wydarzenie do kalendarza. Zarządzaj nim osobno.",
  );
  $("#calendar").textContent = t(
    "Скачать событие (.ics)|Download event (.ics)|Descargar evento (.ics)|Pobierz wydarzenie (.ics)",
  );
  $("#calendar").onclick = () => {
    if (!time.reportValidity()) return;
    const now = new Date(),
      start = new Date(now);
    if (time.value <= clock(now)) start.setDate(start.getDate() + 1);
    const date = `${start.getFullYear()}${pad(start.getMonth() + 1)}${pad(start.getDate())}`;
    const event = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Linux Desk//Study//EN",
      "BEGIN:VEVENT",
      "UID:daily-study@imbebrovich.github.io",
      "DTSTAMP:" + now.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z",
      `DTSTART:${date}T${time.value.replace(":", "")}00`,
      "DURATION:PT15M",
      "RRULE:FREQ=DAILY",
      "SUMMARY:Linux Desk",
      "URL:https://imbebrovich.github.io/linux-desk/",
      "BEGIN:VALARM",
      "TRIGGER:PT0S",
      "ACTION:DISPLAY",
      "DESCRIPTION:Linux Desk",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ].join("\r\n");
    const a = el("a");
    a.download = "linux-desk.ics";
    a.href = URL.createObjectURL(
      new Blob([event], { type: "text/calendar;charset=utf-8" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  window.addEventListener("storage", (e) => {
    if (e.key === key) {
      read();
      paint();
    }
  });
  window.addEventListener("focus", visit);
  document.addEventListener("visibilitychange", () => {
    visit();
    check();
  });
  document.addEventListener("pointerdown", visit, { passive: true });
  document.addEventListener("keydown", visit);
  read();
  paint();
  visit();
  check();
  setInterval(check, 20000);
})();
