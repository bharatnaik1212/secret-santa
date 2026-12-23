/* Snowfall, confetti and fireworks (plain canvas) */
const FX = (() => {
  const snow = document.getElementById("snow"), party = document.getElementById("party");
  const s = snow.getContext("2d"), p = party.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["#d4af37", "#e63946", "#ffffff", "#2a9d55", "#ffd66b"];
  let W, H, flakes = [], bits = [], until = 0, lastRocket = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function resize() {
    W = innerWidth; H = innerHeight;
    for (const c of [snow, party]) { c.width = W; c.height = H; }
    const n = calm ? 30 : Math.min(160, W / 8);
    flakes = Array.from({ length: n }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(1, 3.5), v: rnd(.4, 1.4), a: rnd(0, 6) }));
  }
  function confetti(n) {
    for (let k = 0; k < n; k++) bits.push({ x: rnd(0, W), y: rnd(-H * .5, 0), vx: rnd(-1, 1), vy: rnd(2, 5), g: .02,
      life: 260, size: rnd(5, 10), c: COLORS[k % 5], spin: rnd(0, 6) });
  }
  function firework() {
    const x = rnd(W * .1, W * .9), y = rnd(H * .08, H * .5), c = COLORS[Math.floor(rnd(0, 5))];
    for (let k = 0; k < 60; k++) {
      const a = k / 60 * Math.PI * 2, v = rnd(1.5, 5);
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05, life: rnd(45, 80), size: 3, c, dot: true });
    }
  }
  function loop(t) {
    s.clearRect(0, 0, W, H); s.fillStyle = "rgba(255,255,255,.8)";
    for (const f of flakes) {
      f.y += f.v; f.a += .01; f.x += Math.sin(f.a) * .4;
      if (f.y > H) { f.y = -5; f.x = rnd(0, W); }
      s.beginPath(); s.arc(f.x, f.y, f.r, 0, 7); s.fill();
    }
    p.clearRect(0, 0, W, H);
    if (t < until && t - lastRocket > 550) { firework(); lastRocket = t; }
    bits = bits.filter(b => b.life-- > 0 && b.y < H + 20);
    for (const b of bits) {
      b.vy += b.g; if (b.dot) { b.vx *= .97; b.vy *= .97; }
      b.x += b.vx; b.y += b.vy;
      p.globalAlpha = Math.min(1, b.life / 30); p.fillStyle = b.c;
      if (b.dot) { p.beginPath(); p.arc(b.x, b.y, b.size, 0, 7); p.fill(); }
      else { b.spin += .15; p.fillRect(b.x, b.y, b.size, b.size * Math.abs(Math.sin(b.spin)) + 2); }
    }
    p.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  addEventListener("resize", resize);
  resize(); requestAnimationFrame(loop);
  return {
    celebrate() { confetti(calm ? 60 : 250); if (!calm) until = performance.now() + 9000; },
    stop() { bits = []; until = 0; }
  };
})();
