// Arcana Legacy student guide: tabs, search, and the live parts (keyboard, timetable, school years, first-day list). Content lives in data/guide.js,
// the school's own settings (clock, years) in data/server.js, written by build.js from the server's data folder.
(() => {
  "use strict";
  const G = window.GUIDE, SV = window.SERVER || {}, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // ---- the little markup of the content: [F1] a key, {/broom} a command, **bold**, "- " a list, "> " a note ----
  function md(src) {
    const inline = (t) => esc(t).replace(/\[([^\]\n]{1,16})\]/g, (_, k) => "<kbd>" + k + "</kbd>")
      .replace(/\{(\/[^}\n]{1,60})\}/g, (_, c) => '<code class="cmd" data-copy="' + c.split(" ")[0] + '" title="Click to copy">' + c + "</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    return String(src || "").trim().split(/\n{2,}/).map((b) => {
      const lines = b.split("\n");
      if (lines.every((l) => /^- /.test(l))) return "<ul>" + lines.map((l) => "<li>" + inline(l.slice(2)) + "</li>").join("") + "</ul>";
      if (/^> /.test(b)) return '<div class="note">' + inline(b.replace(/^> /gm, "")) + "</div>";
      if (/^#### /.test(b)) return "<h4>" + inline(b.slice(5)) + "</h4>";
      return "<p>" + inline(b).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }
  const plain = (s) => String(s || "").replace(/\[([^\]]+)\]/g, "$1").replace(/[{}*>#]/g, " ").replace(/\s+/g, " ").trim();

  // ---- tabs and pages ----
  const nav = $("#tabs"), page = $("#page"), results = $("#results");
  nav.innerHTML = G.tabs.map((t) => '<a href="#' + t.id + '" data-tab="' + t.id + '">' + esc(t.name) + "</a>").join("");
  const widgets = {};
  function card(c, tab) {
    const id = tab.id + "-" + slug(c.title);
    let h = '<article class="card' + (c.wide ? " wide" : "") + '" id="' + id + '"><div class="hd">' + (c.icon ? '<img src="img/' + c.icon + '.webp" alt="">' : "") + "<h3>" + esc(c.title) + "</h3></div>";
    if (c.body) h += md(c.body);
    if (c.faq) h += c.faq.map(([q, a]) => "<details><summary>" + esc(q) + "</summary><div>" + md(a) + "</div></details>").join("");
    if (c.widget) h += '<div data-widget="' + c.widget + '"></div>';
    if (c.after) h += md(c.after);
    return h + "</article>";
  }
  function show(tabId, focusId) {
    const tab = G.tabs.find((t) => t.id === tabId) || G.tabs[0];
    $$("a", nav).forEach((a) => a.classList.toggle("on", a.dataset.tab === tab.id));
    page.innerHTML = '<div class="intro">' + (tab.icon ? '<img src="img/' + tab.icon + '.webp" alt="">' : "") + "<div><h2>" + esc(tab.title || tab.name) + "</h2>" + (tab.intro ? "<p>" + esc(tab.intro) + "</p>" : "") + "</div></div>"
      + (tab.groups || [{ cards: tab.cards }]).map((g, i) => (i ? '<div class="sep"></div>' : "") + (g.name ? '<h3 style="margin:0 0 .8rem">' + esc(g.name) + "</h3>" : "") + '<div class="grid' + (g.two ? " two" : "") + '">' + g.cards.map((c) => card(c, tab)).join("") + "</div>").join("");
    for (const el of $$("[data-widget]", page)) { const f = widgets[el.dataset.widget]; if (f) try { f(el); } catch (e) { el.textContent = "This part could not be drawn: " + e.message; } }
    page.hidden = false; results.hidden = true;
    if (focusId) { const el = document.getElementById(focusId); if (el) { el.scrollIntoView({ block: "start" }); el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit"); } }
    else window.scrollTo({ top: Math.min(window.scrollY, nav.offsetTop), behavior: "auto" });
  }
  function route() { const h = decodeURIComponent(location.hash.slice(1)); const [tab, rest] = h.split("/"); show(tab || G.tabs[0].id, rest ? tab + "-" + rest : null); }
  window.addEventListener("hashchange", () => { if (q.value) { q.value = ""; } route(); });

  // ---- copying commands ----
  const toast = $("#toast"); let toastT = 0;
  function say(t) { toast.textContent = t; toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("on"), 1600); }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("code.cmd"); if (!c) return; const t = c.dataset.copy || c.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => say("Copied " + t + ": paste it in the chat with Enter, Ctrl+V"), () => say(t));
  });

  // ---- search ----
  const q = $("#q"), index = [];
  for (const t of G.tabs) for (const g of t.groups || [{ cards: t.cards }]) for (const c of g.cards) index.push({ tab: t, id: t.id + "/" + slug(c.title), title: c.title, text: plain([c.body, c.after, (c.faq || []).flat().join(" "), c.words || ""].join(" ")) });
  for (const k of G.keys) index.push({ tab: G.tabs.find((t) => t.id === "keys"), id: "keys", title: k.label + ": " + k.t, text: plain((k.s || "") + " " + k.group) });
  for (const c of G.commands) index.push({ tab: G.tabs.find((t) => t.id === "commands"), id: "commands", title: c.c + " " + (c.args || ""), text: plain(c.t + " " + (c.s || "") + " " + c.cat) });
  function find(s) {
    const words = s.toLowerCase().split(/\s+/).filter(Boolean); if (!words.length) return [];
    return index.map((x) => { const T = x.title.toLowerCase(), B = x.text.toLowerCase(); let score = 0; for (const w of words) { if (T.includes(w)) score += T.startsWith(w) ? 6 : 4; else if (B.includes(w)) score += 1; else return null; } return { x, score }; })
      .filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 30).map((r) => r.x);
  }
  const mark = (t, words) => { let h = esc(t); for (const w of words) if (w.length > 1) h = h.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); return h; };
  function snippet(t, w) { const i = t.toLowerCase().indexOf(w); if (i < 0) return t.slice(0, 140); const a = Math.max(0, i - 50); return (a ? "…" : "") + t.slice(a, a + 160) + (a + 160 < t.length ? "…" : ""); }
  q.addEventListener("input", () => {
    const s = q.value.trim(); if (!s) { results.hidden = true; page.hidden = false; return; }
    const words = s.toLowerCase().split(/\s+/).filter(Boolean), r = find(s); page.hidden = true; results.hidden = false;
    results.innerHTML = "<h2 style='margin-bottom:1rem'>" + (r.length ? r.length + " found" : "Nothing found") + "</h2>" + (r.length ? r.map((x) => '<a class="res" href="#' + x.id + '"><b>' + mark(x.title, words) + "</b><small>" + esc(x.tab.name) + " · " + mark(snippet(x.text, words[0]), words) + "</small></a>").join("") : "<p class='dim'>Try fewer words, or a key name like F2 or Tab.</p>");
  });
  results.addEventListener("click", (e) => { const a = e.target.closest("a.res"); if (!a) return; e.preventDefault(); q.value = ""; const h = a.getAttribute("href"); if (location.hash === h) route(); else location.hash = h; });
  document.addEventListener("keydown", (e) => { if ((e.key === "/" || e.code === "Slash") && document.activeElement !== q && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } else if (e.key === "Escape" && document.activeElement === q) { q.value = ""; q.dispatchEvent(new Event("input")); q.blur(); } });

  // ---- widget: the keyboard ----
  const LAYOUT = [
    [["escape", "Esc"], "gap", ["f1"], ["f2"], ["f3"], ["f4"], "gap", ["f5"], ["f6"], ["f7"], ["f8"], "gap", ["f9"], ["f10"], ["f11"], ["f12"]],
    [["`", "`"], ["1"], ["2"], ["3"], ["4"], ["5"], ["6"], ["7"], ["8"], ["9"], ["0"], ["-"], ["="], ["backspace", "Back", 2]],
    [["tab", "Tab", 1.5], ["q"], ["w"], ["e"], ["r"], ["t"], ["y"], ["u"], ["i"], ["o"], ["p"], ["["], ["]"], ["\\", "\\", 1.5]],
    [["capslock", "Caps", 1.8], ["a"], ["s"], ["d"], ["f"], ["g"], ["h"], ["j"], ["k"], ["l"], [";"], ["'"], ["enter", "Enter", 2.2]],
    [["lshift", "Shift", 2.3], ["z"], ["x"], ["c"], ["v"], ["b"], ["n"], ["m"], [","], ["."], ["/"], ["rshift", "Shift", 2.9]],
    [["lctrl", "Ctrl", 1.5], ["lalt", "Alt", 1.3], ["space", "Space", 6.4], ["ralt", "Alt", 1.3], ["rctrl", "Ctrl", 1.5], "gap", ["mouse1", "Left mouse", 1.6], ["mouse2", "Right mouse", 1.6], ["wheel", "Wheel", 1.3], ["mouse4", "Mouse 4", 1.3]]
  ];
  const CODE = { Escape: "escape", Backquote: "`", Minus: "-", Equal: "=", Backspace: "backspace", Tab: "tab", BracketLeft: "[", BracketRight: "]", Backslash: "\\", CapsLock: "capslock", Semicolon: ";", Quote: "'", Enter: "enter", ShiftLeft: "lshift", ShiftRight: "rshift", Comma: ",", Period: ".", Slash: "/", ControlLeft: "lctrl", ControlRight: "rctrl", AltLeft: "lalt", AltRight: "ralt", Space: "space" };
  const idOf = (e) => CODE[e.code] || (/^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : /^Digit\d$/.test(e.code) ? e.code[5] : /^F\d{1,2}$/.test(e.code) ? e.code.toLowerCase() : (e.key || "").length === 1 ? e.key.toLowerCase() : null);
  const byKey = {}; for (const k of G.keys) for (const id of k.ids) (byKey[id] = byKey[id] || []).push(k);
  widgets.keyboard = (el) => {
    el.innerHTML = '<div class="kb" role="group" aria-label="Keyboard">' + LAYOUT.map((r) => '<div class="row">' + r.map((k) => {
      if (k === "gap") return '<span class="gap"></span>'; const [id, lab, w] = k, has = byKey[id], ours = has && has.some((x) => x.ours);
      return '<button type="button" data-k="' + esc(id) + '" class="' + (has ? "has" : "") + (ours ? " ours" : "") + '" style="' + (w ? "width:calc(var(--u) * " + w + ")" : "") + '">' + esc(lab || id.toUpperCase()) + "</button>";
    }).join("") + "</div>").join("") + '</div><div class="legend"><span><i style="background:#2b4a73"></i>Arcana Legacy</span><span><i style="background:#4a3f25"></i>The game</span><span>Press a key on your keyboard, or click one.</span></div><div class="keyinfo" aria-live="polite"><span class="dim">Nothing chosen yet.</span></div>';
    const info = $(".keyinfo", el);
    const pick = (id) => { $$(".kb button", el).forEach((b) => b.classList.toggle("on", b.dataset.k === id)); const l = byKey[id];
      info.innerHTML = l ? l.map((k) => "<p><b>" + esc(k.label) + "</b> · " + esc(k.t) + (k.s ? ' <span class="dim">· ' + esc(k.s) + "</span>" : "") + ' <span class="dim small">(' + esc(k.group) + ")</span></p>").join("") : "<p><b>" + esc(id.toUpperCase()) + '</b> <span class="dim">· nothing special at this school. You can give it a command of your own in F3, Keys.</span></p>'; };
    el.addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) pick(b.dataset.k); });
    const onKey = (e) => { if (!document.body.contains(el)) return document.removeEventListener("keydown", onKey); if (document.activeElement === q) return; const id = idOf(e); if (!id || !$('[data-k="' + CSS.escape(id) + '"]', el)) return; if (id !== "f5" && id !== "f12") e.preventDefault(); pick(id); };
    document.addEventListener("keydown", onKey);
  };
  widgets.keylist = (el) => {
    const groups = [...new Set(G.keys.map((k) => k.group))];
    el.innerHTML = groups.map((g) => "<h4>" + esc(g) + '</h4><dl class="klist">' + G.keys.filter((k) => k.group === g && !k.hide).map((k) => "<dt>" + k.label.split(" or ").map((x) => (x.startsWith("/") ? '<code class="cmd" data-copy="' + esc(x) + '">' + esc(x) + "</code>" : "<kbd>" + esc(x) + "</kbd>")).join(" ") + "</dt><dd>" + esc(k.t) + (k.s ? "<small>" + esc(k.s) + "</small>" : "") + "</dd>").join("") + "</dl>").join("");
  };

  // ---- widget: commands with a filter ----
  widgets.commands = (el) => {
    const cats = ["All", ...new Set(G.commands.map((c) => c.cat))]; let on = "All";
    const draw = () => { $(".cmds", el).innerHTML = G.commands.filter((c) => on === "All" || c.cat === on).map((c) => '<div class="cmdrow"><code class="cmd" data-copy="' + esc(c.c) + '" title="Click to copy">' + esc(c.c + (c.args ? " " + c.args : "")) + "</code><p>" + esc(c.t) + (c.s ? "<small>" + esc(c.s) + "</small>" : "") + "</p></div>").join(""); $$(".chips button", el).forEach((b) => b.classList.toggle("on", b.dataset.c === on)); };
    el.innerHTML = '<div class="chips">' + cats.map((c) => '<button type="button" data-c="' + esc(c) + '">' + esc(c) + "</button>").join("") + '</div><div class="cmds"></div><p class="dim small" style="margin-top:.8rem">Click a command to copy it, then press Enter in the game and paste it with Ctrl+V.</p>';
    el.addEventListener("click", (e) => { const b = e.target.closest(".chips button"); if (b) { on = b.dataset.c; draw(); } }); draw();
  };

  // ---- widget: the school clock (same sums as the server's rkl-schoolclock) ----
  const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], DAYNAME = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
  const wrap = (v, n) => ((v % n) + n) % n, pad = (n) => String(n).padStart(2, "0");
  const hm = (s) => { const [h, m] = String(s).split(":").map(Number); return (h || 0) * 3600 + (m || 0) * 60; };
  function schoolAt(ms) {
    const C = SV.clock, rate = C.speed * 60, len = 86400 / rate, local = ms / 1000 + C.utcOffset * 3600, into = wrap(local - hm(C.dayStarts), len), begin = local - into;
    const day = DAYS[new Date(begin * 1000).getUTCDay()], subjects = (C.week && C.week[day]) || [], T = C.timetable;
    const list = T.map((p, i) => { const g0 = hm(p.at), g1 = i + 1 < T.length ? hm(T[i + 1].at) : 86400; let what = p.what, subject = p.subject || "", kind = p.kind;
      if (kind === "class" && !subject && p.slot != null) { subject = subjects[p.slot] || ""; if (!subject) { what = C.freeDay; kind = "free"; } }
      return { what, subject, kind, g0, g1, r0: (begin + g0 / rate - C.utcOffset * 3600) * 1000, r1: (begin + g1 / rate - C.utcOffset * 3600) * 1000 }; });
    const game = into * rate; return { day, list, game, now: list.find((p) => game >= p.g0 && game < p.g1) || list[list.length - 1], len, begin: (begin - C.utcOffset * 3600) * 1000 };
  }
  const gameTime = (s) => pad(Math.floor(wrap(s, 86400) / 3600)) + ":" + pad(Math.floor((wrap(s, 86400) % 3600) / 60));
  const fmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }), fmtPH = new Intl.DateTimeFormat("en-PH", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });
  const label = (p) => (p.kind === "class" && p.subject ? (p.what === p.subject ? p.subject : p.what + ": " + p.subject) : p.what);
  widgets.clock = (el) => {
    if (!SV.clock) { el.innerHTML = '<p class="dim">The timetable is not in this copy of the guide.</p>'; return; }
    const tick = () => {
      if (!document.body.contains(el)) return clearInterval(t); const n = Date.now(), s = schoolAt(n), next = s.list.find((p) => p.g0 > s.game && p.kind === "class") || schoolAt(n + (s.len - (s.game / (SV.clock.speed * 60))) * 1000 + 1000).list.find((p) => p.kind === "class");
      const left = Math.max(0, Math.round((s.now.r1 - n) / 60000)), inNext = next ? Math.max(0, Math.round((next.r0 - n) / 60000)) : null;
      el.innerHTML = '<div class="now"><div><div class="lbl">Now at the school</div><div class="big">' + esc(label(s.now)) + '</div><div class="dim">' + DAYNAME[s.day] + ", " + gameTime(s.game) + " school time · " + left + " real minute" + (left === 1 ? "" : "s") + ' left</div></div><div><div class="lbl">Next class</div><div class="big">' + esc(next ? label(next) : "None") + '</div><div class="dim">' + (next ? (inNext < 1 ? "starting now" : "in " + (inNext >= 60 ? Math.floor(inNext / 60) + " h " : "") + (inNext % 60) + " min") + ", at " + fmt.format(next.r0) + " your time" : "") + "</div></div></div>"
        + '<table class="tt"><thead><tr><th>' + DAYNAME[s.day] + " at school</th><th>School time</th><th>Your time</th><th>Philippine time</th></tr></thead><tbody>" + s.list.map((p) => '<tr class="' + p.kind + (p === s.now ? " on" : "") + '"><td>' + esc(label(p)) + "</td><td>" + gameTime(p.g0) + "</td><td>" + fmt.format(p.r0) + "</td><td>" + fmtPH.format(p.r0) + "</td></tr>").join("") + "</tbody></table>"
        + '<h4>The week of lessons</h4><div class="week">' + DAYS.slice(1).concat("sun").map((d) => '<div class="' + (d === s.day ? "on" : "") + '"><b>' + DAYNAME[d] + "</b>" + ((SV.clock.week[d] || []).length ? SV.clock.week[d].map(esc).join("<br>") : esc(SV.clock.freeDay)) + "</div>").join("") + "</div>";
    }; const t = setInterval(tick, 15000); tick();
  };
  widgets.clockfacts = (el) => {
    if (!SV.clock) return; const C = SV.clock, hourMin = Math.round(60 / (C.speed * 60) * 60 * 10) / 10, dayH = Math.round(86400 / (C.speed * 60) / 360) / 10;
    const starts = []; for (let k = 0; k * dayH < 24 && k < 12; k++) { const s = hm(C.dayStarts) + k * dayH * 3600; starts.push(fmtPH.format(Date.UTC(2026, 0, 1) + (s - C.utcOffset * 3600) * 1000)); }
    el.innerHTML = md("One hour at school lasts **" + hourMin + " real minutes**, and one school day lasts **" + dayH + " real hours**. So there are " + Math.round(24 / dayH) + " school days in one real day.\n\nA new school day starts at " + starts.join(", ") + " (Philippine time). The weekday of a school day is the real weekday when it started.");
  };

  // ---- widget: school years and levels ----
  widgets.years = (el) => {
    const Y = (SV.years && SV.years.length === 7 ? SV.years : [1, 21, 31, 46, 61, 76, 89]), top = (i) => (i < 6 ? Y[i + 1] - 1 : 99), N = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh"];
    el.innerHTML = '<div class="years">' + Y.map((s, i) => '<div data-y="' + i + '"><b>' + (i + 1) + "</b>" + s + "–" + top(i) + "</div>").join("") + '</div><label class="dim small" for="lv">Your level: <b id="lvn" style="color:var(--gold2)">1</b></label><input id="lv" type="range" min="1" max="99" value="1"><p id="lvt"></p>';
    const inp = $("#lv", el), out = $("#lvt", el), n = $("#lvn", el);
    const draw = () => { const l = Number(inp.value), y = Y.filter((s) => l >= s).length - 1; n.textContent = l; $$("[data-y]", el).forEach((d) => d.classList.toggle("on", Number(d.dataset.y) === y));
      out.innerHTML = md("Level " + l + " is a **" + N[y].toLowerCase() + "-year** level." + (y < 6 ? " The top of that year is level " + top(y) + (top(y) - l ? ", " + (top(y) - l) + " level" + (top(y) - l === 1 ? "" : "s") + " away" : ", and you are there") + ". Experience you earn above it is kept and counts as soon as you move up to the " + N[y + 1].toLowerCase() + " year." : " The seventh year goes up to level 99, the highest there is.")); };
    inp.addEventListener("input", draw); draw();
  };

  // ---- widget: houses ----
  widgets.houses = (el) => { el.innerHTML = '<div class="houses">' + G.houses.map((h) => '<div class="house" style="border-color:' + h.colour + '66"><img src="img/lvl_' + h.name + '.webp" alt=""><b style="color:' + h.colour + '">' + esc(h.name) + "</b><span>" + esc(h.t) + "</span></div>").join("") + "</div>"; };

  // ---- widget: the first-day list, kept in this browser ----
  widgets.check = (el) => {
    const KEY = "arcana-guide-first-day", got = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")), L = G.firstDay;
    const draw = () => { const n = L.filter((x, i) => got.has(i)).length; el.innerHTML = '<div class="bar"><i style="width:' + Math.round(n / L.length * 100) + '%"></i></div><p class="dim small">' + n + " of " + L.length + ' done</p><ul class="check">' + L.map((x, i) => '<li class="' + (got.has(i) ? "done" : "") + '"><input type="checkbox" id="fd' + i + '" data-i="' + i + '"' + (got.has(i) ? " checked" : "") + '><label for="fd' + i + '"><span>' + md(x).replace(/^<p>|<\/p>$/g, "") + "</span></label></li>").join("") + "</ul>"; };
    el.addEventListener("change", (e) => { const i = Number(e.target.dataset.i); if (e.target.checked) got.add(i); else got.delete(i); try { localStorage.setItem(KEY, JSON.stringify([...got])); } catch (_) {} draw(); });
    draw();
  };

  route();
})();
