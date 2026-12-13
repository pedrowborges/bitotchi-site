// Bitotchi site: little 8-bit sound effects, made with Web Audio (no files).
// Silent until the visitor's first click or key (browsers require it); the ♪ button in the nav turns them off/on.
(() => {
  let ctx = null;
  let on = localStorage.getItem("bitotchi-sound") !== "off";

  const unlock = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
  };
  addEventListener("pointerdown", unlock, { capture: true });
  addEventListener("keydown", unlock, { capture: true });

  // one square/triangle blip: freq (Hz) → freq2, starting at `at` seconds from now
  function tone(freq, dur, { type = "square", vol = .06, freq2 = null, at = 0 } = {}) {
    const t = ctx.currentTime + at;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (freq2) o.frequency.exponentialRampToValueAtTime(freq2, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + .02);
  }
  const seq = (notes, step, opts) => notes.forEach((f, i) => f && tone(f, step * .95, { ...opts, at: i * step }));

  // memory: one note per icon (a pentatonic run, so any sequence sounds nice)
  const MEM_NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];

  const SOUNDS = {
    boop:  () => tone(520, .12, { freq2: 880, vol: .05 }),                                    // poke a Bitbot
    dizzy: () => { tone(700, .5, { type: "triangle", freq2: 180, vol: .07 }); tone(760, .5, { type: "triangle", freq2: 200, vol: .04, at: .03 }); },
    click: () => tone(330, .05, { vol: .045 }),                                               // buttons
    blip:  () => tone(1200, .03, { vol: .02 }),                                               // nav hover
    x:     () => tone(660, .07, { vol: .05 }),                                                // your mark
    o:     () => tone(440, .07, { vol: .05 }),                                                // the Bitbot's mark
    win:   () => seq([523, 659, 784, 1047], .09, { vol: .05 }),
    lose:  () => seq([392, 330, 262], .14, { type: "triangle", vol: .07 }),
    draw:  () => seq([523, 523], .1, { type: "triangle", vol: .06 }),
    round: () => seq([784, 1047], .08, { vol: .045 }),                                        // memory: round done
    miss:  () => tone(140, .3, { type: "sawtooth", freq2: 90, vol: .05 }),
    chirp: () => seq([880, 1175, 1568], .07, { vol: .045 }),                                  // joined the waitlist
  };

  window.SFX = {
    play(name, arg) {
      if (!on || !ctx || ctx.state !== "running") return;
      if (name === "mem") tone(MEM_NOTES[arg] || 660, .22, { type: "triangle", vol: .08 });
      else SOUNDS[name] && SOUNDS[name]();
    },
    get on() { return on; },
    toggle() { on = !on; localStorage.setItem("bitotchi-sound", on ? "on" : "off"); return on; },
  };
})();
