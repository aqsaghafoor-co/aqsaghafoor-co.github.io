// Toolkit ke polaroid
const tools = ["HTML", "CSS", "JS", "PHP", "MySQL", "n8n", "AI"].map(function (name, i) {
  const tool = document.createElement("div");
  tool.className = "tool";
  tool.style.left = 3 + i * 13 + "%";
  tool.innerHTML = "<span>" + name + "</span>";
  document.getElementById("tools").append(tool);
  return tool;
});

// Scroll effects
function progress(section) {
  const box = section.getBoundingClientRect();
  return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
}
const stickers = document.querySelectorAll(".sticker");
const ribbonEl = document.getElementById("ribbon");
const rpath = document.getElementById("rp"), rtext = document.getElementById("rtext"), rtp = document.getElementById("rtp");
const rphrase = "OPEN FOR NEW PROJECTS  ·  LET’S WORK TOGETHER  ·  SAY HELLO  ·  ";
let rw = 0, rh = 0, rfs = 24;
function sizeRibbon() {
  rw = innerWidth; rh = document.querySelector(".ribbon .stage").clientHeight;
  document.getElementById("rsvg").setAttribute("viewBox", "0 0 " + rw + " " + rh);
  rfs = Math.max(12, Math.min(20, rw * 0.014));
  rtext.setAttribute("font-size", rfs);
  rtext.setAttribute("dy", (rfs * 0.35).toFixed(1));
  rpath.setAttribute("stroke-width", (rfs * 2.2).toFixed(1));
  rtp.textContent = rphrase.repeat(Math.ceil((rw * 2.5 + 600) / (rphrase.length * rfs * 0.7)) + 1);
}
const rfill = document.getElementById("rfill");
function drawRibbon(p) {
  const amp = Math.min(rh * 0.2, rw * 0.16);
  const length = Math.max(rw * 0.95, 560);
  let d = "";
  for (let x = -80; x <= rw + 80; x += 8) {
    const y = rh * 0.48 + amp * Math.sin(x / length * Math.PI * 2 + p * Math.PI * 2);
    d += (d ? "L" : "M") + x + " " + y.toFixed(1);
  }
  rpath.setAttribute("d", d);
  // black line ke neeche wala hissa white
  rfill.setAttribute("d", d + "L" + (rw + 90) + " " + (rh + 2) + "L-80 " + (rh + 2) + "Z");
  rtp.setAttribute("startOffset", (-p * rw * 0.45).toFixed(1));
}
sizeRibbon();

// Ribbon smoothly scroll ke peeche chalti hai
let ribbonNow = 0;
(function ribbonLoop() {
  const box = ribbonEl.getBoundingClientRect();
  const target = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)));
  ribbonNow += (target - ribbonNow) * 0.07;
  drawRibbon(ribbonNow);
  requestAnimationFrame(ribbonLoop);
})();

// Services: cards neeche se ghoom kar aate hain aur apni jagah baith jate hain
const services = document.querySelector(".services");
const svCards = document.querySelectorAll(".sv-card");
const svLetters = document.querySelectorAll(".services h2 span");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// har card ki aakhri jagah: [x, y, tilt]  (x, y = screen ka hissa)
const SPOTS = [[0.13, 0.48, -12], [0.37, 0.52, -19], [0.63, 0.54, -9], [0.87, 0.47, 7]];
const PHONE = [[0.27, 0.36, -6], [0.73, 0.38, 5], [0.27, 0.66, 4], [0.73, 0.68, -5]];
let svNow = 0, svIn = 0;
(function servicesLoop() {
  requestAnimationFrame(servicesLoop);
  const box = services.getBoundingClientRect();
  if (box.top > innerHeight || box.bottom < 0) return;
  const enter = Math.min(1, Math.max(0, (innerHeight - box.top) / innerHeight));
  svIn = calm ? 1 : svIn + (enter - svIn) * 0.09;
  svNow = calm ? 1 : svNow + (progress(services) - svNow) * 0.09;
  svLetters.forEach(function (letter, i) {
    const t = Math.min(1, Math.max(0, svIn * 1.8 - i * 0.1));
    letter.style.transform = "translateY(" + ((1 - t) * (1 - t) * 110).toFixed(1) + "%)";
  });
  const stage = services.firstElementChild, W = stage.clientWidth, H = stage.clientHeight;
  const spots = W <= 700 ? PHONE : SPOTS;
  svCards.forEach(function (card, i) {
    const t = Math.min(1, Math.max(0, (svNow - i * 0.13) / 0.36));
    const e = 1 - Math.pow(1 - t, 3), left = 1 - e;
    const spot = spots[i], side = i % 2 ? 1 : -1;
    const x = spot[0] * W - card.offsetWidth / 2 + side * left * W * 0.12;
    const y = spot[1] * H - card.offsetHeight / 2 + left * H * 1.1 - (svNow - 0.5) * 30 * (i % 2 ? 1.6 : 0.7);
    card.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + (spot[2] + side * left * 40).toFixed(1) + "deg) rotateY(" + (side * left * 110).toFixed(1) + "deg)";
  });
})();

function onScroll() {
  const k = progress(document.querySelector(".kit"));
  tools.forEach(function (tool, i) {
    const t = Math.min(1, Math.max(0, k * 2 - i * 0.12));
    const y = innerHeight * (1.1 - t * (i % 2 ? 0.95 : 0.4));
    tool.style.transform = "translateY(" + y + "px) rotate(" + (i % 2 ? 1 : -1) * (8 + 30 * (1 - t)) + "deg)";
  });
  const ab = document.querySelector(".about").getBoundingClientRect();
  const off = ab.top + ab.height / 2 - innerHeight / 2;
  stickers.forEach(function (el) { el.style.transform = "translateY(" + (off * el.dataset.s).toFixed(1) + "px)"; });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", function () { sizeRibbon(); onScroll(); });
onScroll();

const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) { if (entry.isIntersecting) entry.target.classList.add("seen"); });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal, .fan").forEach(function (el) { watcher.observe(el); });
// ===== Loader: 96 dots ki ring aur 000 se 100 =====
const loader = document.getElementById("loader"), ring = document.getElementById("ring"), num = document.getElementById("num");
const ringDots = [];
for (let i = 0; i < 96; i++) {
  const angle = i / 96 * Math.PI * 2 - Math.PI / 2;
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("cx", (92 * Math.cos(angle)).toFixed(2));
  c.setAttribute("cy", (92 * Math.sin(angle)).toFixed(2));
  c.setAttribute("r", 1.6);
  ring.append(c);
  ringDots.push(c);
}
let pageReady = document.readyState === "complete", shown = 0, startTime = null;
addEventListener("load", function () { pageReady = true; });
setTimeout(function () { pageReady = true; }, 3500);   // koi file (font, video, thumbnail) atak jaye to bhi loader 3.5 second se zyada nahi rukta
const began = performance.now();
(function load(now) {
  const byTime = Math.min(1, ((now || began) - began) / 2000);
  shown = Math.max(shown, Math.min(byTime, pageReady ? 1 : 0.92));
  num.textContent = String(Math.round(shown * 100)).padStart(3, "0");
  ringDots.forEach(function (c, i) { c.classList.toggle("on", i / 96 < shown); });
  if (shown < 1) return requestAnimationFrame(load);
  setTimeout(function () { loader.classList.add("done"); startTime = performance.now(); }, 380);
})();

// ===== Hero: dots ring se ud kar tasveer banate hain =====
const lab = document.querySelector(".lab"), face = document.getElementById("face"), ctx = face.getContext("2d");
// hero ki video (images/hero-portrait.mp4): mil jaye to dots wali tasveer ki jagah woh chalti hai, na mile to dots hi rehte hain
const heroVid = document.getElementById("heroVid");
if (heroVid) {
  heroVid.addEventListener("loadeddata", function () { heroVid.classList.add("ok"); heroVid.play().catch(function () {}); });
  heroVid.addEventListener("error", function () { heroVid.classList.remove("ok"); });
}
const codeText = "WEB DEVELOPER AND AI AUTOMATION BUILDER, CREATING FAST WEBSITES, SMART WORKFLOWS, VIDEOS AND VISUALS FOR GROWING BUSINESSES AND BRANDS.";
const dots = [];
PORTRAIT.forEach(function (row, y) {
  for (let x = 0; x < row.length; x++) {
    if (row[x] !== " ") dots.push({ x: x, y: y, light: Number(row[x]) / 9, a: Math.random(), b: Math.random(), dx: 0, dy: 0 });
  }
});
const mouse = { x: -999, y: -999 };
face.parentElement.addEventListener("pointermove", function (e) {
  const box = face.getBoundingClientRect();
  mouse.x = e.clientX - box.left; mouse.y = e.clientY - box.top;
});
face.parentElement.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
function sizeFace() { face.width = face.clientWidth; face.height = face.clientHeight; }
sizeFace();
addEventListener("resize", sizeFace);
function limit(v) { return Math.min(1, Math.max(0, v)); }
let labNow = 0;
(function labLoop(now) {
  requestAnimationFrame(labLoop);
  const box = lab.getBoundingClientRect();
  if (box.bottom < 0) return;
  labNow += (progress(lab) - labNow) * 0.08;
  const t = startTime ? ((now || 0) - startTime) / 1000 : 0;
  const assemble = limit(t / 2.6);
  const leave = limit((labNow - 0.3) / 0.65);
  const w = face.width, h = face.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(245,197,48,.14)";
  ctx.beginPath();
  for (let x = 0; x <= w; x += 46) { ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + (x - w / 2) * 0.12, h / 2, x, h); }
  for (let y = (labNow * 600) % 46; y <= h; y += 46) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
  const small = innerWidth <= 800;       // phone: portrait chhoti aur beech mein, neeche paragraph
  const size = Math.min(h * (small ? 0.32 : 0.82) / PORTRAIT.length, w * (small ? 0.56 : 0.85) / PORTRAIT[0].length);
  const left = (w - PORTRAIT[0].length * size) / 2, top = small ? h * 0.33 + (h * 0.42 - PORTRAIT.length * size) / 2 : h - PORTRAIT.length * size;
  const band = 1.6 - limit((t - 2.3) / 2.2) * 2.4;          // roshni ki ek lehar
  const useVid = !!heroVid && heroVid.classList.contains("ok");
  (useVid ? [] : dots).forEach(function (dot) {
    const p = limit((assemble - dot.a * 0.45) / 0.55);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    const hx = left + dot.x * size, hy = top + dot.y * size;
    const ex = hx - mouse.x, ey = hy - mouse.y, d = Math.hypot(ex, ey);
    const near = d < 110 ? (110 - d) / 110 : 0;
    dot.dx += ((d ? ex / d * near * 22 : 0) - dot.dx) * 0.15;
    dot.dy += ((d ? ey / d * near * 22 : 0) - dot.dy) * 0.15;
    const angle = dot.a * Math.PI * 2, arc = Math.sin(e * Math.PI) * 60;
    const sx = w / 2 + Math.cos(angle) * 92, sy = h / 2 + Math.sin(angle) * 92;
    let x = sx + (hx - sx) * e + Math.sin(dot.a * 40) * arc + dot.dx;
    let y = sy + (hy - sy) * e + Math.cos(dot.b * 31) * arc + dot.dy;
    x += (dot.b - 0.5) * w * leave;
    y += (dot.a - 0.8) * h * leave;
    const wave = Math.exp(-Math.pow(dot.y / PORTRAIT.length - dot.x / PORTRAIT[0].length * 0.5 - band, 2) * 60);
    const l = Math.min(1, 0.2 + dot.light * 0.75 + near * 0.6 + wave * 0.7);
    ctx.fillStyle = "rgb(" + Math.round(255 * l) + "," + Math.round(214 * l) + "," + Math.round(130 * l) + ")";
    ctx.globalAlpha = startTime ? 1 - leave * 0.9 : 0;
    ctx.fillRect(x, y, size * 0.75, size * 0.75);
  });
  ctx.globalAlpha = 1;
  if (useVid) {
    heroVid.style.opacity = startTime ? (limit(assemble * 1.6) * (1 - leave)).toFixed(3) : 0;
    heroVid.style.transform = "scale(" + (1 + leave * 0.12).toFixed(3) + ")";
    if (leave > 0.97) { if (!heroVid.paused) heroVid.pause(); } else if (heroVid.paused && startTime) heroVid.play().catch(function () {});
  }
  const intro = document.querySelector(".lab .intro");
  intro.style.opacity = assemble > 0.55 ? 1 - leave : 0;
  document.getElementById("code").textContent = codeText.slice(0, Math.floor(limit((t - 1.5) / 2.5) * codeText.length)) + "_";
})();

// ===== About: stickers aur cursors ko pakar kar kahin bhi le jayein =====
let layer = 10;
document.querySelectorAll(".about .sticker, .about .drag").forEach(function (el) {
  el.draggable = false;
  el.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    const startX = e.clientX - el.offsetLeft, startY = e.clientY - el.offsetTop;
    el.style.zIndex = ++layer;
    el.setPointerCapture(e.pointerId);
    el.classList.add("held");
    el.onpointermove = function (move) {
      el.style.right = el.style.bottom = "auto";
      el.style.left = move.clientX - startX + "px";
      el.style.top = move.clientY - startY + "px";
    };
    el.onpointerup = el.onpointercancel = function () { el.onpointermove = null; el.classList.remove("held"); };
  });
});