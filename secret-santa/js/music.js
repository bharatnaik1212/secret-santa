/* Plays audio/christmas.mp3 if you add one, otherwise a built-in
   music-box "Jingle Bells" (public domain) made with Web Audio. */
const Music = (() => {
  const N = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
  const TUNE = ("E E E2 E E E2 E G C D E4 F F F F F E E E E D D E D2 G2 " +
                "E E E2 E E E2 E G C D E4 F F F F F E E E G G F D C4").split(" ");
  let ctx, gain, audio, timer, started = false, muted = false, i = 0, next = 0;

  function note(freq, t, len) {
    [[1, 1], [2, .25]].forEach(([mult, vol]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + .01);
      g.gain.exponentialRampToValueAtTime(.001, t + len + .25);
      o.connect(g).connect(gain); o.start(t); o.stop(t + len + .3);
    });
  }
  function schedule() {
    while (next < ctx.currentTime + 1.5) {
      const n = TUNE[i++ % TUNE.length], len = (+n.slice(1) || 1) * .24;
      note(N[n[0]], next, len);
      next += len;
    }
  }
  function synth() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || ctx) return;
    ctx = new AC(); gain = ctx.createGain();
    gain.gain.value = muted ? 0 : .08; gain.connect(ctx.destination);
    ctx.resume(); next = ctx.currentTime + .1;
    timer = setInterval(schedule, 400); schedule();
  }
  return {
    start() {               // call only from a user tap
      if (started) return;
      started = true;
      audio = new Audio(SETTINGS.musicFile);
      audio.loop = true; audio.volume = .45; audio.muted = muted;
      audio.play().catch(() => { audio = null; synth(); });
    },
    toggle() {
      muted = !muted;
      if (audio) audio.muted = muted;
      if (gain) gain.gain.value = muted ? 0 : .08;
      return muted;
    }
  };
})();
