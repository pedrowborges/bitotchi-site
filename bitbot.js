// Bitbots for the site: the same sprites as the game (game/scripts/pixel.gd), drawn on small canvases.
"use strict";

const RACES = {
  Sprout: { body: "#a8e6a0", light: "#dcfad0", line: "#4e6b52", acc: "#7fcf7a" },
  Ember:  { body: "#ffb894", light: "#ffe0c8", line: "#7a4a3e", acc: "#ffc94d" },
  Drip:   { body: "#a8d8ff", light: "#e0f2ff", line: "#45607e", acc: "#c8e8ff" },
  Volt:   { body: "#ffe08a", light: "#fff6cc", line: "#7a6230", acc: "#7fdcc0" },
};
const BOT_B = ".obbbbbbbbo.";
const SHAPES = {
  Sprout: { face: 6, shine: [[4, 3], [3, 4], [2, 5]], rows: ["......oo....", ".....obo....", "....obabo...",
    "...obbabbo..", "..obbbabbbo.", ".obbbbabbbo.", BOT_B, BOT_B, BOT_B, BOT_B, BOT_B, "..obbbbbbo..", "...oooooo...", "...o....o..."] },
  Ember: { face: 6, shine: [[6, 4], [7, 4], [6, 5]], rows: [".....o......", "....oao...o.", ".o..oabo.oo.",
    ".oo.oabboao.", ".oaoabbbbao.", ".oabbbbbbbo.", BOT_B, BOT_B, BOT_B, BOT_B, BOT_B, "..obbaabbo..", "...oooooo...", "...o....o..."] },
  Drip: { face: 6, shine: [[5, 2], [4, 3], [3, 4], [3, 5]], rows: [".....oo.....", "....obbo....", "....obbo....",
    "...obbbbo...", "..obbbbbbo..", ".obbbbbbbbo.", BOT_B, BOT_B, BOT_B, BOT_B, BOT_B, "..obbbbbbo..", "...oooooo...", "...o....o..."] },
  Volt: { face: 5, shine: [[2, 4], [3, 3], [4, 3]], rows: ["....oooo....", "....oaao....", "..oooooooo..",
    ".obbbbbbbbo.", ".obbbbbbbbo.", BOT_B, BOT_B, BOT_B, BOT_B, BOT_B, ".oaaaaaaaao.", ".oaaaaaaaao.", "..oooooooo..", "...o....o..."] },
};
const SKINS = {   // same colours as the game's skins
  Classic: null,
  Cotton: (c) => ({ ...c, body: mix(c.body, "#ffffff", .45), light: mix(c.light, "#ffffff", .6) }),
  Lilac: () => ({ body: "#c9b2ff", light: "#ece2ff", acc: "#ff9ec7", line: "#5a4a8e" }),
  Gold: () => ({ body: "#ffd66e", light: "#fff3c4", acc: "#ffffff", line: "#8a6a2a" }),
  Bloom: () => ({ body: "#ffb3cf", light: "#ffe3ee", acc: "#7fd08a", line: "#8a4a6a" }),
  Tide: () => ({ body: "#3fc9b8", light: "#c4f5ec", acc: "#ffffff", line: "#1e5e6a" }),
  Spark: () => ({ body: "#8f7bff", light: "#e0d8ff", acc: "#fff36b", line: "#3a2e7a" }),
};
const CHEEK = "#ff9ec7";
const ICONS = {
  heart: [".x.x.", "xxxxx", "xxxxx", ".xxx.", "..x.."],
  star: ["..x..", ".xxx.", "xxxxx", ".xxx.", "x...x"],
  excl: ["..x..", "..x..", "..x..", ".....", "..x.."],
  ask: [".xxx.", "x...x", "..xx.", ".....", "..x.."],
  zzz: ["xxxxx", "...x.", "..x..", ".x...", "xxxxx"],
  drop: ["..x..", ".xxx.", "xxxxx", "xxxxx", ".xxx."],
  bolt: ["...xx", "..xx.", ".xxxx", "..xx.", ".xx.."],
  sun: ["x.x.x", ".xxx.", "xxxxx", ".xxx.", "x.x.x"],
  flame: [".x..x", ".xx.x", "xxxxx", "xxyxx", ".xyx."],
  food: [".xxx.", "xyxxx", "xxxyx", "xyxxx", ".xxx."],
  soap: [".xxx.", "x..xx", "x...x", "x...x", ".xxx."],
  note: ["..xx.", "..x.x", "..x..", "xxx..", "xxx.."],
};
const ICOL = { heart: "#ff8fb5", star: "#ffc94d", excl: "#ff7f9f", ask: "#a58cf0", zzz: "#8a7fa0", drop: "#7cc4ff",
  bolt: "#e8b730", sun: "#ffb347", flame: "#ff8a5c", food: "#ecc596", soap: "#9fd3ff", note: "#a58cf0" };
const ICOL2 = { food: "#a87d6c", flame: "#ffe08a" };

function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const _maps = {};
function botMap(race) {   // rows with the shine (l) and the 1-px edge shade (s) baked in, like _bot_map()
  if (_maps[race]) return _maps[race];
  const S = SHAPES[race], g = S.rows.map((r) => r.split(""));
  const solid = (c, r) => r >= 0 && r < g.length - 1 && c >= 0 && c < 12 && "bas".includes(g[r][c]);
  for (let r = 0; r < g.length - 1; r++)
    for (let c = 0; c < 12; c++)
      if (g[r][c] === "b" && (!solid(c + 1, r) || !solid(c, r + 1))) g[r][c] = "s";
  for (const [c, r] of S.shine) g[r][c] = "l";
  return (_maps[race] = g.map((r) => r.join("")));
}
/* Baby (the first day after hatching, as in pixel.gd): 10 wide, small and round, big sparkly eyes, a hint of the race on top */
const BABY_R = "obbbbbbbbo";
const BABY = {
  Sprout: ["....oa....", "....oo....", "..oooooo..", ".obbbbbbo.", BABY_R, BABY_R, BABY_R, BABY_R, ".obbbbbbo.", "..oooooo..", "...o..o..."],
  Ember: [".....o....", "....oao...", "..oooooo..", ".obbbbbbo.", BABY_R, BABY_R, BABY_R, BABY_R, ".obbbbbbo.", "..oooooo..", "...o..o..."],
  Drip: ["....oo....", "...obbo...", "..obbbbo..", ".obbbbbbo.", BABY_R, BABY_R, BABY_R, BABY_R, ".obbbbbbo.", "..oooooo..", "...o..o..."],
  Volt: ["...oooo...", "...oaao...", "..oooooo..", ".obbbbbbo.", BABY_R, BABY_R, BABY_R, BABY_R, ".oaaaaaao.", "..oooooo..", "...o..o..."],
};
const _babies = {};
function babyMap(race) {
  if (_babies[race]) return _babies[race];
  const g = BABY[race].map((r) => r.split(""));
  const solid = (c, r) => r >= 0 && r < g.length - 1 && c >= 0 && c < 10 && "bas".includes(g[r][c]);
  for (let r = 0; r < g.length - 1; r++)
    for (let c = 0; c < 10; c++)
      if (g[r][c] === "b" && (!solid(c + 1, r) || !solid(c, r + 1))) g[r][c] = "s";
  g[4][2] = "l"; g[3][3] = "l";                       // shine
  return (_babies[race] = g.map((r) => r.join("")));
}
function rect(ctx, u, x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(x * u, y * u, w * u, h * u); }
function drawMap(ctx, u, map, pal, x, y, flip) {
  map.forEach((row, r) => {
    const n = row.length;
    for (let i = 0; i < n; i++) {
      const k = flip ? row[n - 1 - i] : row[i];
      if (pal[k]) rect(ctx, u, x + i, y + r, 1, 1, pal[k]);
    }
  });
}
function drawIcon(ctx, u, name, x, y) {
  drawMap(ctx, u, ICONS[name], { x: ICOL[name], y: ICOL2[name] || "#ffe08a" }, x, y, false);
}

/** Draws a Bitbot, feet at (x, yb) in units. o: t, walk, nolegs, flip, look {x}, hop, eyes, mouth, skin. */
function drawBot(ctx, u, x, yb, race, o = {}) {
  const t = o.t || 0;
  let C = { ...RACES[race] };
  if (o.skin && SKINS[o.skin]) C = { ...C, ...SKINS[o.skin](C) };
  const baby = !!o.baby;
  const rows = (baby ? babyMap(race) : botMap(race)).slice();
  if (race === "Ember" && Math.sin(t * 12) > 0) rows[0] = baby ? "....o....." : "....o.......";            // flickering flame
  if (o.walk && Math.sin(t * 14) > 0) rows[rows.length - 1] = baby ? "..o....o.." : "....o..o....";     // stepping feet
  if (o.nolegs) rows.pop();
  const shade = mix(C.body, C.line, .16);
  const pal = { o: C.line, b: C.body, l: C.light, a: C.acc, s: shade };
  const x0 = x - (baby ? 5 : 6), y0 = yb - rows.length - (o.hop || 0);
  drawMap(ctx, u, rows, pal, x0, y0, o.flip);
  const look = (o.look && o.look.x) || 0;
  const closed = o.eyes === "closed" || (o.blink !== false && (t % 3.3) < .13 && o.eyes !== "happy");
  const ey = y0 + (baby ? 4 : SHAPES[race].face);
  for (const c of baby ? [2, 6] : [3, 7]) {
    const e = x0 + c + look;
    if (closed) rect(ctx, u, e, ey + 1, 2, 1, C.line);
    else if (o.eyes === "dizzy") {
      rect(ctx, u, e, ey, 2, 2, C.line);
      const k = Math.floor((t * 12) % 4);
      rect(ctx, u, e + [0, 1, 1, 0][k], ey + [0, 0, 1, 1][k], 1, 1, "#fff");
    } else if (o.eyes === "happy") {
      rect(ctx, u, e, ey, 2, 1, C.line); rect(ctx, u, e - 1, ey + 1, 1, 1, C.line); rect(ctx, u, e + 2, ey + 1, 1, 1, C.line);
    } else {
      rect(ctx, u, e, ey, 2, 2, C.line); rect(ctx, u, e, ey, 1, 1, "#fff");
    }
  }
  rect(ctx, u, x0 + (baby ? 1 : 2) + Math.max(0, look), ey + 2, 1, 1, CHEEK);
  rect(ctx, u, x0 + (baby ? 8 : 9) + Math.min(0, look), ey + 2, 1, 1, CHEEK);
  if (baby) {                                                        // a tiny mouth
    const bm = x0 + 4 + look;
    switch (o.mouth || "smile") {
      case "open": rect(ctx, u, bm, ey + 3, 2, 2, C.line); break;
      case "o": rect(ctx, u, bm, ey + 3, 1, 1, C.line); break;
      case "frown": rect(ctx, u, bm, ey + 3, 2, 1, C.line); rect(ctx, u, bm - 1, ey + 4, 1, 1, C.line); rect(ctx, u, bm + 2, ey + 4, 1, 1, C.line); break;
      default: rect(ctx, u, bm, ey + 3, 2, 1, C.line);
    }
    return y0;
  }
  const mx = x0 + 5 + look;
  switch (o.mouth || "smile") {
    case "smile": rect(ctx, u, mx - 1, ey + 3, 1, 1, C.line); rect(ctx, u, mx, ey + 4, 2, 1, C.line); rect(ctx, u, mx + 2, ey + 3, 1, 1, C.line); break;
    case "open": rect(ctx, u, mx, ey + 3, 2, 2, C.line); break;
    case "o": rect(ctx, u, mx, ey + 4, 1, 1, C.line); break;
    case "frown": rect(ctx, u, mx - 1, ey + 4, 1, 1, C.line); rect(ctx, u, mx, ey + 3, 2, 1, C.line); rect(ctx, u, mx + 2, ey + 4, 1, 1, C.line); break;
  }
  return y0;
}
/** The game's speech bubble: white box, ink outline with cut corners, a 5×5 icon, a tail towards the bot. */
function drawBubble(ctx, u, cx, by, icon) {
  const x = cx - 4, y = by - 9, ink = "#6a5a80";
  rect(ctx, u, x + 1, y, 7, 1, ink); rect(ctx, u, x + 1, y + 8, 7, 1, ink);
  rect(ctx, u, x, y + 1, 1, 7, ink); rect(ctx, u, x + 8, y + 1, 1, 7, ink);
  rect(ctx, u, x + 1, y + 1, 7, 7, "#fff");
  rect(ctx, u, x + 4, y + 9, 1, 1, ink);
  drawIcon(ctx, u, icon, x + 2, y + 2);
}

const W = 16, H = 32;   // a bot's canvas in units (room above for its bubble and hops, so the sign is never cut)
const SKIN_CYCLE = ["Classic", "Cotton", "Lilac", "Gold", "Bloom", "Tide", "Spark"];

class Bot {
  constructor(stage, race, opts = {}) {
    this.stage = stage; this.race = race; this.u = opts.u || 5; this.mode = opts.mode || "follow";
    this.offset = opts.offset || 0; this.skin = "Classic"; this.baby = !!opts.baby;
    this.rest = opts.rest || null;                  // how it looks when nothing else is going on: {eyes, mouth, bubble}
    this.el = document.createElement("div"); this.el.className = "bot";
    this.cv = document.createElement("canvas");
    this.cv.width = W * this.u; this.cv.height = H * this.u;
    this.el.appendChild(this.cv); stage.appendChild(this.el);
    this.ctx = this.cv.getContext("2d");
    this.x = opts.x != null ? opts.x : stage.clientWidth * (.2 + Math.random() * .6);
    this.flip = false; this.look = 0; this.walk = false;
    this.hopT = -1; this.bubble = null; this.mood = null; this.t = Math.random() * 3;
    this.clicks = []; this.wander = this.x; this.waitT = 0;
    this.el.addEventListener("click", (e) => { e.stopPropagation(); this.poke(); });
    this.el.addEventListener("mousedown", (e) => { if (e.detail > 1) e.preventDefault(); });   // fast clicks: no text selection
  }
  say(icon, sec = 1.4) { this.bubble = { icon, until: this.t + sec }; }
  feel(eyes, mouth, sec) { this.mood = { eyes, mouth, until: this.t + sec }; }
  poke() {
    this.clicks = this.clicks.filter((c) => this.t - c < 1.4).concat(this.t);
    if (this.clicks.length >= 4) {                  // poked too much: dizzy, "!"
      this.clicks = []; this.say("excl", 1.4); this.feel("dizzy", "o", 1.4); window.SFX && SFX.play("dizzy");
    } else {
      this.hopT = 0; this.say(this.mode === "line" ? "star" : "heart"); this.feel("happy", "open", .9); window.SFX && SFX.play("boop");
    }
    if (this.mode === "line") {                     // the races row: each click shows the next look
      this.skin = SKIN_CYCLE[(SKIN_CYCLE.indexOf(this.skin) + 1) % SKIN_CYCLE.length];
    }
  }
  update(dt, mouse) {
    this.t += dt;
    const r = this.stage.getBoundingClientRect();
    const sx = r.left + this.x;                     // the bot's x on screen
    if (this.mode === "follow") {
      const near = false;                            // they just walk around (no chasing the cursor); still clickable
      let target;
      if (near) target = mouse.x - r.left + this.offset;
      else {                                         // nobody around: it wanders a little
        this.waitT -= dt;
        if (this.waitT <= 0) { this.wander = r.width * (.1 + Math.random() * .8); this.waitT = 3 + Math.random() * 4; }
        target = this.wander;
      }
      target = Math.max(40, Math.min(r.width - 40, target));
      const dx = target - this.x;
      this.walk = Math.abs(dx) > 8;
      if (this.walk) {
        this.x += Math.sign(dx) * Math.min(Math.abs(dx), (near ? 170 : 60) * dt);
        this.flip = dx > 0; this.look = Math.sign(dx);
      } else this.look = near ? Math.sign(Math.round((mouse.x - sx) / 40)) : 0;
    } else {                                         // watch / line: stays, eyes follow the cursor
      this.walk = false;
      this.look = mouse.active ? Math.max(-1, Math.min(1, Math.round((mouse.x - sx) / 60))) : 0;
    }
    if (this.hopT >= 0) { this.hopT += dt; if (this.hopT > .45) this.hopT = -1; }
    if (this.bubble && this.t > this.bubble.until) this.bubble = null;
    if (this.mood && this.t > this.mood.until) this.mood = null;
    this.el.style.left = this.x + "px";
    this.draw();
  }
  draw() {
    const c = this.ctx, u = this.u;
    c.clearRect(0, 0, this.cv.width, this.cv.height);
    const hop = this.hopT >= 0 ? Math.round(Math.sin(Math.PI * this.hopT / .45) * 3) : 0;
    const top = drawBot(c, u, 8, H, this.race, {
      t: this.t, walk: this.walk, flip: this.flip, look: { x: this.look }, hop, skin: this.skin, baby: this.baby,
      eyes: this.mood ? this.mood.eyes : this.rest && this.rest.eyes,
      mouth: this.mood ? this.mood.mouth : this.rest && this.rest.mouth || (this.walk ? "o" : "smile"),
    });
    const icon = this.bubble ? this.bubble.icon : this.rest && this.rest.bubble;
    if (icon) drawBubble(c, u, 8, top - 1, icon);
  }
}
window.Bitbot = { Bot, drawBot, drawIcon, drawMap, rect, ICONS, RACES };
