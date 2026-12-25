// Bitotchi site: cursor-following Bitbots, parallax, and two playable mini-games.
"use strict";
// Bot, drawIcon, drawMap come from bitbot.js
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- the cursor */
const mouse = { x: innerWidth / 2, y: innerHeight / 2, active: false };
addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; });
addEventListener("touchmove", (e) => { const t = e.touches[0]; mouse.x = t.clientX; mouse.y = t.clientY; mouse.active = true; }, { passive: true });
document.addEventListener("mouseleave", () => { mouse.active = false; });

/* ---------------- Bitbots in every section */
const bots = [];
let heroBot = null, arenaBot = null;
document.querySelectorAll(".stage[data-races]").forEach((stage) => {
  const races = stage.dataset.races.split(",");
  const mode = stage.dataset.mode;
  races.forEach((race, i) => {
    const n = races.length;
    const frac = mode === "line" ? (i + .5) / n : mode === "watch" ? .5 : .2 + .6 * (i + .5) / n;
    const u = stage.classList.contains("island-stage") ? 6 : stage.classList.contains("desk-stage") ? 4 : 5;
    const baby = race.startsWith("baby:");                 // "baby:Sprout" = that race's baby
    const b = new Bot(stage, baby ? race.slice(5) : race, { mode, u, baby, x: stage.clientWidth * frac, offset: (i - (n - 1) / 2) * 90 });
    b.frac = frac;
    bots.push(b);
    if (stage.classList.contains("island-stage")) heroBot = b;
    if (stage.id === "arenaStage") arenaBot = b;
  });
});

/* ---------------- pixel clouds */
const CLOUD = ["....xxxx........", "..xxxxxxxx.xxx..", ".xxxxxxxxxxxxxxx", "xxxxxxxxxxxxxxxx", ".yyyyyyyyyyyyyy."];
document.querySelectorAll(".cloud").forEach((cv) => {
  cv.width = 16 * 6; cv.height = 5 * 6;
  drawMap(cv.getContext("2d"), 6, CLOUD, { x: "#ffffff", y: "#eee4f6" }, 0, 0, false);
});

/* ---------------- 01: the desktop's notes editor (as in the docs), the island floats beside it */
document.querySelectorAll("canvas.notes").forEach((cv) => {
  const g = cv.getContext("2d");
  const draw = () => {
    g.clearRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#e3d3ea"; g.fillRect(6, 6, 394, 314);
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 394, 314);
    g.fillStyle = "#f5eefa"; g.fillRect(0, 0, 394, 24);
    ["#ff9ec7", "#ffe08a", "#8fe3c8"].forEach((c, i) => { g.fillStyle = c; g.fillRect(10 + i * 14, 8, 8, 8); });
    g.fillStyle = "#8a7fa0"; g.font = '13px "Jersey 15", monospace'; g.textAlign = "center"; g.fillText("notes.md · editor", 197, 17);
    const C = ["#b9a3ff", "#8fe3c8", "#ffc94d", "#cfc6dc", "#9fd3ff", "#ff9ec7"];
    for (let i = 0; i < 14; i++) {
      g.fillStyle = "#ece4f4"; g.fillRect(14, 38 + i * 19, 14, 6);
      g.fillStyle = C[i % 6]; g.fillRect(40 + (i * 7 % 4) * 14, 38 + i * 19, 60 + (i * 37) % 200, 6);
    }
  };
  draw(); document.fonts && document.fonts.ready.then(draw);
});

/* ---------------- parallax: on scroll, and with the mouse (each layer shifts by its depth, eased) */
const movers = [...document.querySelectorAll("[data-speed]")];
const ghosts = [...document.querySelectorAll("[data-drift]")];
const tilt = { x: 0, y: 0 };                          // the mouse's eased offset from the centre, -.5….5
function parallax(dt = 0) {
  if (mouse.active && !matchMedia("(hover: none)").matches) {
    const k = Math.min(1, dt * 5);
    tilt.x += (mouse.x / innerWidth - .5 - tilt.x) * k;
    tilt.y += (mouse.y / innerHeight - .5 - tilt.y) * k;
  }
  const sy = scrollY;
  for (const el of movers) {
    const sec = el.closest("section");
    const base = sec.offsetTop - (sec.id === "top" ? 0 : innerHeight * .3);
    const sp = parseFloat(el.dataset.speed);
    const mx = tilt.x * -240 * sp, my = tilt.y * -160 * sp;     // deeper layers (bigger speed) move more
    el.style.translate = `${Math.round(mx)}px ${Math.round((sy - base) * -sp + my)}px`;
  }
  for (const el of ghosts) {
    const sec = el.closest("section");
    const p = (sy + innerHeight - sec.offsetTop) / (innerHeight + sec.offsetHeight);
    el.style.translate = `${Math.round((p - .5) * -500 * parseFloat(el.dataset.drift) + tilt.x * 40)}px ${Math.round(tilt.y * 24)}px`;
  }
}
parallax();

/* ---------------- the loop: only bots near the screen move */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!reduce) parallax(dt);
  for (const b of bots) {
    const r = b.stage.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) continue;
    if (b.mode !== "follow") b.x = b.stage.clientWidth * b.frac;
    b.update(dt, mouse);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------------- mini-game cards: little pixel pictures */
const ICON_MAPS = {
  ttt: { map: ["x.x.o.oo", ".x.o..o.", "x.x.o.oo", "........", "o.o.x.x.", ".o..x.x.", "o.o.x.x."], pal: { x: "#e2709f", o: "#3ea688" } },
  fishing: { map: ["....xx....", "..xxxxx..x", ".xyxxxxxxx", "xxxxxxxxx.", ".xxxxxxxxx", "..xxxxx..x", "....xx...."], pal: { x: "#ffab7a", y: "#4a3f5c" } },
  catch: { map: ["....s.....", "...sss....", "..sssss...", "...sss....", "..s...s...", "..........", "o........o", "obbbbbbbbo", ".obbbbbbo.", "..oooooo.."], pal: { s: "#ffc94d", o: "#a87d6c", b: "#ecc596" } },
};
document.querySelectorAll(".card canvas").forEach((cv) => {
  const k = cv.dataset.icon, u = 5; cv.width = cv.height = 18 * u;
  const ctx = cv.getContext("2d");
  if (k === "memory") { drawIcon(ctx, u, "heart", 3, 3); drawIcon(ctx, u, "star", 10, 3); drawIcon(ctx, u, "drop", 3, 10); drawIcon(ctx, u, "bolt", 10, 10); return; }
  const m = ICON_MAPS[k];
  drawMap(ctx, u, m.map, m.pal, Math.floor((18 - m.map[0].length) / 2), Math.floor((18 - m.map.length) / 2), false);
});

/* ---------------- the arena */
const board = document.getElementById("board");
const title = document.getElementById("arenaTitle");
const score = document.getElementById("arenaScore");
const shot = document.getElementById("arenaShot");
const again = document.getElementById("again");
let game = "memory";
const wins = { you: 0, bot: 0 };

document.querySelectorAll(".card").forEach((c) => c.addEventListener("click", () => openGame(c.dataset.game)));
again.addEventListener("click", () => (game === "fishing" || game === "catch") ? location.hash = "#download" : openGame(game));

function openGame(g) {
  game = g;
  document.querySelectorAll(".card").forEach((c) => c.classList.toggle("on", c.dataset.game === g));
  title.textContent = TX("t." + g);
  const inApp = g === "fishing" || g === "catch";
  board.hidden = inApp; shot.hidden = !inApp;
  again.textContent = inApp ? TX("getapp") : TX("again");
  if (inApp) {
    document.getElementById("arenaImg").src = g === "fishing" ? "img/screen-fish.png?v=isl2" : "img/screen-catch.png?v=isl2";
    score.textContent = TX("g.app");
    arenaBot.say(g === "fishing" ? "drop" : "star", 2);
  } else if (g === "ttt") tttStart();
  else memStart();
}

/* tic-tac-toe: you are X, your Bitbot plays O */
let T = [], tttOver = false, botTurn = false;
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
function tttStart() {
  T = Array(9).fill(""); tttOver = false; botTurn = false;
  board.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("button"); b.className = "cell"; b.setAttribute("aria-label", "cell " + (i + 1));
    b.addEventListener("click", () => tttTap(i)); board.appendChild(b);
  }
  tttScore();
}
function tttScore() { score.textContent = TX("score", wins.you, wins.bot); }
function tttPaint(line = []) {
  [...board.children].forEach((c, i) => {
    c.textContent = T[i]; c.classList.toggle("o", T[i] === "O"); c.classList.toggle("win", line.includes(i));
  });
}
function winner() {
  for (const l of LINES) if (T[l[0]] && T[l[0]] === T[l[1]] && T[l[1]] === T[l[2]]) return l;
  return null;
}
function tttTap(i) {
  if (tttOver || botTurn || T[i]) return;
  T[i] = "X"; tttPaint(); window.SFX && SFX.play("x");
  if (tttEnd()) return;
  botTurn = true;
  setTimeout(() => { T[tttMove()] = "O"; botTurn = false; tttPaint(); window.SFX && SFX.play("o"); tttEnd(); }, 450);
}
function tttMove() {
  const free = T.map((v, i) => v ? -1 : i).filter((i) => i >= 0);
  for (const who of ["O", "X"])                       // win, else block
    for (const l of LINES) {
      const v = l.map((i) => T[i]);
      if (v.filter((x) => x === who).length === 2 && v.includes("")) return l[v.indexOf("")];
    }
  if (!T[4]) return 4;
  return free[Math.floor(Math.random() * free.length)];
}
function tttEnd() {
  const l = winner();
  if (l) {
    tttOver = true; tttPaint(l);
    if (T[l[0]] === "X") { window.SFX && SFX.play("win"); wins.you++; arenaBot.feel("closed", "frown", 1.6); arenaBot.say("heart", 1.6); }
    else { window.SFX && SFX.play("lose"); wins.bot++; arenaBot.hopT = 0; arenaBot.feel("happy", "open", 1.4); arenaBot.say("star", 1.6); }
    tttScore(); return true;
  }
  if (T.every((v) => v)) { tttOver = true; window.SFX && SFX.play("draw"); arenaBot.say("note", 1.4); return true; }
  return false;
}

/* memory: watch the sequence, then repeat it */
const MEM = ["heart", "star", "drop", "bolt", "sun", "flame", "food", "soap", "note"];
let seq = [], pos = 0, showing = false, memBest = 0, memOver = false;
function memStart() {
  board.innerHTML = "";
  MEM.forEach((ic, i) => {
    const b = document.createElement("button"); b.className = "cell"; b.setAttribute("aria-label", ic);
    const cv = document.createElement("canvas"); cv.width = cv.height = 7 * 6;
    drawIcon(cv.getContext("2d"), 6, ic, 1, 1); b.appendChild(cv);
    b.addEventListener("click", () => memTap(i)); board.appendChild(b);
  });
  seq = []; memOver = false; memNext();
}
function memLight(i, ms = 380) {
  const c = board.children[i]; if (!c) return;
  c.classList.add("lit"); setTimeout(() => c.classList.remove("lit"), ms);
}
function memNext() {
  seq.push(Math.floor(Math.random() * 9)); pos = 0; showing = true;
  score.textContent = TX("mem.watch", seq.length);
  seq.forEach((i, k) => setTimeout(() => { memLight(i); window.SFX && SFX.play("mem", i); }, 700 + k * 560));
  setTimeout(() => { showing = false; score.textContent = TX("mem.turn", seq.length); }, 700 + seq.length * 560);
}
function memTap(i) {
  if (showing || memOver || game !== "memory") return;
  memLight(i, 200);
  if (i === seq[pos]) window.SFX && SFX.play("mem", i);
  if (i !== seq[pos]) {
    window.SFX && SFX.play("miss"); memOver = true; memBest = Math.max(memBest, seq.length - 1);
    score.textContent = TX("mem.best", seq.length, memBest);
    arenaBot.feel("closed", "frown", 1.6); arenaBot.say("ask", 1.6);
    return;
  }
  if (++pos === seq.length) { setTimeout(() => window.SFX && SFX.play("round"), 180); arenaBot.hopT = 0; arenaBot.say("star", 1); setTimeout(memNext, 700); }
}
openGame("memory");
addEventListener("langchange", () => {
  const inApp = game === "fishing" || game === "catch";
  title.textContent = TX("t." + game);
  again.textContent = inApp ? TX("getapp") : TX("again");
  if (inApp) score.textContent = TX("g.app");
  else if (game === "ttt") tttScore();
  else score.textContent = TX(memOver ? "mem.best" : showing ? "mem.watch" : "mem.turn", seq.length, memBest);
  sndPaint();
});

/* ---------------- trailer: a picture until it's clicked, then YouTube's player (Portuguese page: the Portuguese trailer) */
const TRAILER = { en: "7TY4wvsjomQ", pt: "ZS1kSc8ODtA" };
const trailerFrame = document.querySelector(".video-frame"), trailerBtn = document.getElementById("trailer");
const trailerPaint = () => {              // also after a language change: back to the picture, in the new language
  trailerBtn.querySelector("img").src = "img/trailer-" + (LANG === "pt" ? "pt" : "en") + ".png";
  trailerBtn.setAttribute("aria-label", TX("video"));
  trailerFrame.replaceChildren(trailerBtn);
};
trailerBtn.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + (TRAILER[LANG] || TRAILER.en) + "?autoplay=1&rel=0&playsinline=1&hl=" + LANG;
  f.title = TX("video"); f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  trailerFrame.replaceChildren(f);
});
addEventListener("langchange", trailerPaint);
trailerPaint();

/* ---------------- waitlist (draft: nothing is sent anywhere yet) */
document.getElementById("wait")?.addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("waitOk").hidden = false; window.SFX && SFX.play("chirp");
  e.target.reset();
});

/* ---------------- sounds: buttons and cards click, nav links blip, and the ♪ toggle */
document.querySelectorAll(".pbtn, .card").forEach((b) => b.addEventListener("click", (e) => {
  if (!b.closest("form")) window.SFX && SFX.play("click");     // the waitlist's Join chirps instead
}));
document.querySelectorAll(".links a").forEach((a) => a.addEventListener("mouseenter", () => window.SFX && SFX.play("blip")));
const snd = document.getElementById("sound");
const sndPaint = () => { snd.classList.toggle("off", !SFX.on); snd.setAttribute("aria-pressed", SFX.on); snd.title = SFX.on ? TX("snd.on") : TX("snd.off"); };
snd.addEventListener("click", () => { SFX.toggle(); sndPaint(); SFX.play("click"); });
sndPaint();

/* first screen: start the drop-in once images and fonts are in */
addEventListener("load", () => requestAnimationFrame(() => document.body.classList.add("ready")));
