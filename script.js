/* ===== EDIT YOUR WORDS HERE ===== */
const NAME = "Nouhaila";
const MESSAGES = [
  "You make ordinary days feel a little brighter.",
  "Your smile is one of my favourite things to see.",
  "I admire how kind you are, even when nobody is watching.",
  "I hope this year gives you every good thing you've been waiting for.",
  "Like these flowers, you deserve time, care and lots of sunshine."
];
const LETTER = `Dear Nouhaila,

Happy birthday! I wanted to give you flowers that never fade, so I planted a little garden just for you.

May your new year be full of joy, good health and dreams that come true.

From Ayman`;
/* ================================ */

const $ = id => document.getElementById(id);
const garden = $("garden");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let found = 0, busy = false, typer, timer;

const el = (tag, attrs, parent) => {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
const pop = (parent, delay) => el("g", { class: "pop", style: `animation-delay:${delay}s` }, parent);

/* The five flower heads, drawn around (0,0) */
function ring(g, n, rx, ry, fill, delay) {
  for (let i = 0; i < n; i++) {
    const turn = el("g", { transform: `rotate(${i * 360 / n})` }, g);
    el("ellipse", { cy: -ry * .8, rx, ry, fill }, pop(turn, delay + i * .04));
  }
}
const HEADS = [
  g => { // rose
    ring(g, 6, 13, 15, "#c93c5c", 1);
    ring(g, 5, 9, 10, "#e0627b", 1.4);
    el("path", { d: "M-5 0a5 5 0 1 1 7 4a8 8 0 1 1 3-11", fill: "none", stroke: "#8e1f3c", "stroke-width": 2.5 }, pop(g, 1.8));
  },
  g => { // tulip
    const p = pop(g, 1);
    el("path", { d: "M-20-30Q-25 8 0 8Q25 8 20-30L9-17L0-36L-9-17Z", fill: "#f08a5d" }, p);
    el("path", { d: "M0-36Q-17-10 0 8Q17-10 0-36", fill: "#f6a57c" }, p);
  },
  g => { // sunflower
    ring(g, 16, 5, 16, "#f5b82e", 1);
    el("circle", { r: 12, fill: "#6b4226" }, pop(g, 1.7));
  },
  g => { // lavender
    for (let i = 0; i < 16; i++)
      el("ellipse", { cx: (i % 2 ? 6 : -6) * (1 - i / 20), cy: 20 - i * 4, rx: 5, ry: 7, fill: i % 3 ? "#8b6fc0" : "#a98fd8" }, pop(g, .9 + i * .05));
  },
  g => { // daisy
    ring(g, 13, 4.5, 15, "#fffdf8", 1);
    el("circle", { r: 8, fill: "#f2c037" }, pop(g, 1.6));
  }
];

function flower(type, x, y, height, scale, angle = 0) {
  const base = el("g", { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` }, garden);
  const g = el("g", { class: "sway", style: `animation-delay:-${Math.random() * 4}s` }, base);
  el("path", { class: "stem", pathLength: 1, d: `M0 0Q12 ${-height / 2} 0 ${-height}`, fill: "none", stroke: "#4f7350", "stroke-width": 4 }, g);
  [-1, 1].forEach((side, i) => {
    const at = el("g", { transform: `translate(6 ${-height * (.3 + i * .2)}) scale(${side} 1)` }, g);
    el("path", { d: "M0 0Q14-22 34-16Q22 6 0 0", fill: "#6f9a6a" }, pop(at, .6 + i * .2));
  });
  HEADS[type](el("g", { transform: `translate(0 ${-height})` }, g));
}

function plant(x, y) {
  if (busy || found >= 5) return;
  busy = true;
  const h = innerHeight;
  flower(found, Math.min(Math.max(x, 45), innerWidth - 45), Math.min(Math.max(y, h * .7), h - 75),
    110 + Math.random() * 50, Math.min(1, h / 700));
  timer = setTimeout(() => {
    $("msg").textContent = MESSAGES[found];
    $("count").textContent = `${++found} of 5 secrets found`;
    $("secret").hidden = false;
    $("close").focus();
  }, calm ? 100 : 2200);
}

function bouquet() {
  garden.textContent = "";
  $("hud").hidden = $("plant").hidden = true;
  const x = innerWidth / 2, y = innerHeight * .84, s = Math.min(1.25, innerHeight / 620);
  [[3, -30, 200], [1, 28, 200], [0, -12, 230], [4, 13, 225], [2, 0, 270]]
    .forEach(([type, angle, height]) => flower(type, x, y, height, s, angle));
  const wrap = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, garden);
  el("path", { d: "M-65-95L0-72L65-95L18 30H-18Z", fill: "#fff6ea" }, wrap);
  el("path", { d: "M0-20C-50-50-50 10 0-20C50-50 50 10 0-20L-16 35M0-20L18 33", fill: "none", stroke: "#c93c5c", "stroke-width": 5 }, wrap);
  $("party").hidden = false;
  document.querySelector("h1").textContent = `Happy Birthday, ${NAME}`;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    p.style.cssText = `left:${Math.random() * 100}%;background:${["#e0627b", "#f4a6b7", "#a98fd8", "#f5b82e"][i % 4]};animation-duration:${5 + Math.random() * 5}s;animation-delay:${Math.random() * 6}s`;
    document.body.appendChild(p);
  }
}

$("seed").onclick = () => {
  document.body.classList.add("day");
  $("intro").hidden = true;
  $("hud").hidden = $("plant").hidden = false;
};
garden.addEventListener("click", e => { if (!$("hud").hidden) plant(e.clientX, e.clientY); });
$("plant").onclick = () => plant(innerWidth * (.14 + found * .18), innerHeight * (found % 2 ? .82 : .75));
$("close").onclick = () => {
  $("secret").hidden = true;
  busy = false;
  if (found === 5) bouquet();
};
$("openLetter").onclick = () => { $("party").hidden = true; $("letter").hidden = false; };
$("env").onclick = () => {
  if ($("env").classList.contains("open")) return;
  $("env").classList.add("open");
  timer = setTimeout(() => {
    $("env").hidden = true;
    $("letter").querySelector(".card").hidden = false;
    let i = calm ? LETTER.length : 0;
    typer = setInterval(() => {
      $("text").textContent = LETTER.slice(0, ++i);
      if (i >= LETTER.length) clearInterval(typer);
    }, 40);
  }, calm ? 0 : 900);
};
$("again").onclick = () => {
  clearInterval(typer); clearTimeout(timer);
  found = 0; busy = false;
  garden.textContent = $("text").textContent = "";
  document.querySelectorAll(".petal").forEach(p => p.remove());
  $("count").textContent = "0 of 5 secrets found";
  $("letter").hidden = true;
  $("letter").querySelector(".card").hidden = true;
  $("env").hidden = false;
  $("env").classList.remove("open");
  $("intro").hidden = false;
  document.body.classList.remove("day");
};

for (let i = 0; i < 22; i++) {
  const f = document.createElement("i");
  f.className = "fly";
  f.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:-${Math.random() * 7}s`;
  document.body.appendChild(f);
}
