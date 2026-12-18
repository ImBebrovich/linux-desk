const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = vm.createContext({ window: {}, courses: {} });
for (const name of ["terminal", "keys", "en", "ru", "es", "pl"]) {
  const src = fs.readFileSync(`web/${name}.js`, "utf8");
  assert.doesNotMatch(
    src,
    /furros|furry|\blapa|pixie|danyok|велвет|лап[ауые]|🐾|🦴/i,
  );
  vm.runInContext(src, context);
}
const { PracticeShell, shortcuts } = context.window;
for (const [lang, course] of Object.entries(context.courses)) {
  const ids = course.chapters.map((c) => c.id);
  assert.equal(new Set(ids).size, 42);
  assert.deepEqual(
    ids,
    context.courses.en.chapters.map((c) => c.id),
  );
  for (const c of course.chapters) {
    assert(c.title && c.lessons.length && c.quiz.length);
    for (const l of c.lessons) assert(l.title && l.blocks.length);
    for (const q of c.quiz) assert(q.q && q.a.length >= 2 && q.a[q.ok]);
  }
  for (const desktop of Object.values(shortcuts)) {
    for (const [, key] of desktop.keys) assert(course.keydesc[key], key);
  }
  for (const set of ["basics", "packages", "apt"]) {
    const apt = set === "apt";
    const id = apt ? "packages" : set;
    let completed = 0;
    const log = [];
    const shell = PracticeShell.session(
      id,
      { ...course, apt },
      (line) => log.push(line),
      () => {},
      (_, __, count) => (completed = count),
      () => {},
    );
    const commands = apt
      ? [
          "apt search cowsay",
          "sudo apt install cowsay",
          "cowsay Linux",
          "sudo apt upgrade",
          "sudo apt remove cowsay",
        ]
      : course.missions[id].map((s) => s.match(/<code>(.*?)<\/code>/)[1]);
    for (const cmd of commands) {
      shell.run(cmd);
      if (cmd.startsWith("sudo ")) shell.run("demo");
    }
    assert.equal(completed, commands.length, log.join("\n"));
    shell.reset();
    assert.equal(completed, 0);
    shell.run("pwd");
    assert.equal(log.at(-1), "/home/student");
    assert.equal(shell.complete("cd Doc"), "cd Documents/");
  }
  console.log(lang, ids.length, "chapters; exercises passed");
}
