const $ = id => document.getElementById(id);
const EDIT = new URLSearchParams(location.search).has("edit");

/* ---------- placeholders for photos not yet added ---------- */
function placeholder(path, w, h, hue) {
  const f = Math.round(Math.min(w, h) / 16);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="hsl(${hue},45%,28%)"/>
    <rect x="3%" y="3%" width="94%" height="94%" fill="none" stroke="#d4af37" stroke-width="4" stroke-dasharray="14 10"/>
    <g fill="#fff" font-family="sans-serif" text-anchor="middle">
      <text x="50%" y="46%" font-size="${f * 1.4}">📷 ADD PHOTO</text>
      <text x="50%" y="60%" font-size="${f * .8}">${path}</text></g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function setImg(img, path, w, h, hue = 150) {
  img.decoding = "async";
  img.onerror = () => { img.onerror = null; img.src = placeholder(path, w, h, hue); };
  img.src = path;
}

/* ---------- Santa caps ---------- */
const HAT = `<svg viewBox="0 0 100 80"><path d="M14 66C18 30 40 6 62 8c18 2 26 18 28 38-8-10-13-13-18-12 6 10 10 20 12 32z" fill="#c1121f"/>
<path d="M30 40c8-18 20-27 33-28" stroke="#ff6b6b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
<rect x="6" y="61" width="86" height="19" rx="9.5" fill="#fff"/><circle cx="90" cy="49" r="10" fill="#fff"/></svg>`;

function buildPhoto(wrap, photo, w, h) {
  const img = new Image();
  img.alt = "Christmas photo";
  setImg(img, photo.src, w, h);
  wrap.appendChild(img);
  const draw = () => {
    wrap.querySelectorAll(".hat").forEach(e => e.remove());
    photo.hats.forEach((t, i) => {
      const el = document.createElement("div");
      el.className = "hat";
      el.style.cssText = `left:${t.x}%;top:${t.y}%;width:${t.w}%;--r:${t.r}deg;--d:${i * .12}s`;
      el.innerHTML = HAT;
      if (EDIT) el.onclick = e => { e.stopPropagation(); photo.hats.splice(i, 1); draw(); };
      wrap.appendChild(el);
    });
    if (EDIT) out.value = "hats: " + JSON.stringify(photo.hats);
  };
  let out;
  if (EDIT) {
    out = document.createElement("textarea");
    out.className = "edit-out"; out.rows = 3; out.readOnly = true;
    wrap.parentElement.after(out);
    wrap.onclick = e => {
      const r = wrap.getBoundingClientRect(), last = photo.hats[photo.hats.length - 1];
      photo.hats.push({ x: Math.round((e.clientX - r.left) / r.width * 100),
                        y: Math.round((e.clientY - r.top) / r.height * 100),
                        w: last ? last.w : 12, r: 0 });
      draw();
    };
  }
  draw();
}
buildPhoto($("welcomeWrap"), WELCOME_PHOTO, 600, 720);
buildPhoto($("groupWrap"), GROUP_PHOTO, 1200, 700);

/* ---------- screen changes ---------- */
function show(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.toggle("active", el.id === id));
  $(id).scrollTop = 0;
  if (id === "screen3") requestAnimationFrame(buildWall);
}
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
  Music.start(); $("mute").hidden = false; show(b.dataset.go);
}));
$("mute").onclick = () => {
  const m = Music.toggle();
  $("mute").textContent = m ? "🔇" : "🔊";
  $("mute").setAttribute("aria-label", m ? "Unmute music" : "Mute music");
};

/* ---------- memory wall ---------- */
const found = new Set();
const LAST = CEO_PHOTOS.length - 1;
const NEED = Math.max(1, Math.min(SETTINGS.requiredClicks, CEO_PHOTOS.length));
let pos = 0, dir = 1, touching = false, holdUntil = 0, unlocked = false, prev = 0, toastTimer;

function card(i) {
  const b = document.createElement("button");
  b.className = "card" + (i === LAST ? " gold" : "") + (found.has(i) ? " seen" : "");
  b.dataset.i = i;
  b.setAttribute("aria-label", "Memory " + (i + 1));
  const img = new Image();
  img.alt = ""; img.loading = "lazy"; img.draggable = false;
  setImg(img, CEO_PHOTOS[i], 400, 500, (i * 47) % 360);
  b.appendChild(img);
  return b;
}
function buildWall() {
  const wall = $("wall");
  wall.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "grid";
  CEO_PHOTOS.forEach((_, i) => grid.appendChild(card(i)));
  wall.appendChild(grid);
  wall.scrollTop = pos = 0; dir = 1;
  update();
}
/* slow auto-scroll; stops while a finger or mouse is on the grid */
function scroll(t) {
  const dt = Math.min(.05, (t - prev) / 1000); prev = t;
  const wall = $("wall"), max = wall.scrollHeight - wall.clientHeight;
  if (!touching && !unlocked && t > holdUntil && max > 0) {
    if (Math.abs(wall.scrollTop - pos) > 2) pos = wall.scrollTop;   // user swiped
    pos = Math.max(0, Math.min(max, pos + dir * SETTINGS.scrollSpeed * dt));
    if (pos >= max) dir = -1; else if (pos <= 0) dir = 1;
    wall.scrollTop = pos;
  }
  requestAnimationFrame(scroll);
}
requestAnimationFrame(scroll);

const release = () => { touching = false; holdUntil = performance.now() + 2500; };
$("wall").addEventListener("touchstart", () => touching = true, { passive: true });
$("wall").addEventListener("touchend", release);
$("wall").addEventListener("touchcancel", release);
$("wall").addEventListener("pointerover", e => { if (e.pointerType === "mouse") touching = !!e.target.closest(".card"); });
$("wall").addEventListener("pointerleave", e => { if (e.pointerType === "mouse") touching = false; });
$("wall").addEventListener("click", e => {
  const c = e.target.closest(".card");
  if (c) tap(+c.dataset.i);
});

function toast(msg) {
  const t = $("toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
}
function tap(i) {
  if (unlocked) return;
  holdUntil = performance.now() + 700;
  if (i === LAST && found.size < NEED - 1) return toast(`Not yet! The golden memory opens last ✨ (${NEED - 1 - found.size} more to go)`);
  if (found.has(i)) return toast("Already unwrapped that one! Try another 😄");
  if (i !== LAST && found.size >= NEED - 1) return toast("Now catch the GOLDEN photo below ✨");
  found.add(i);
  document.querySelectorAll(`.card[data-i="${i}"]`).forEach(c => c.classList.add("seen"));
  update();
  if (found.size >= NEED) return unlock();
  const left = NEED - found.size;
  toast(left === 1 ? HINTS[HINTS.length - 1] : HINTS[(found.size - 1) % (HINTS.length - 1)]);
}
function update() {
  const p = found.size / NEED;
  $("bar").style.width = p * 100 + "%";
  $("count").textContent = `${found.size} of ${NEED} memories unlocked 🎁`;
  $("screen3").style.setProperty("--p", p);
  const ready = found.size === NEED - 1 && !unlocked;
  const g = $("golden");
  if (ready && g.hidden) {
    g.innerHTML = "";
    const img = new Image(); img.alt = "Golden memory";
    setImg(img, CEO_PHOTOS[LAST], 400, 500, 45);
    g.append(img, "✨ The last memory ✨");
  }
  g.hidden = !ready;
}
$("golden").onclick = () => tap(LAST);

function unlock() {
  unlocked = true;                       // stops the scrolling
  $("golden").hidden = true;
  $("toast").classList.remove("on");
  $("screen3").classList.add("unlocked");
  setTimeout(() => { $("secret").hidden = false; }, 900);
}

/* ---------- reveal and restart ---------- */
let opening = false, revealTimer;
function open() {
  if (!unlocked || opening || found.size < NEED) return;
  opening = true;
  $("secret").classList.add("opening");
  revealTimer = setTimeout(() => show("screen4"), 1600);
}
$("giftBtn").onclick = open;
$("unwrap").onclick = open;
$("reveal").onclick = () => { FX.celebrate(); show("final"); };
setImg($("secretImg"), SECRET_PHOTO, 500, 400, 350);
setImg($("santaImg"), SANTA_PHOTO, 500, 500, 350);
$("hintImg").onerror = () => { $("hintImg").onerror = null; setImg($("hintImg"), GROUP_PHOTO.src, 1200, 700); };
$("hintImg").src = HINT_PHOTO;

$("restart").onclick = () => {
  clearTimeout(revealTimer); FX.stop();
  found.clear(); unlocked = opening = touching = false; holdUntil = 0;
  $("secret").hidden = true; $("secret").classList.remove("opening");
  $("screen3").classList.remove("unlocked");
  $("wall").innerHTML = "";
  update(); show("screen1");
};
