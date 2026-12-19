// ===== "Selected work" intro: letters rise, yellow crayon underline draws itself, =====
// ===== cursor makes the letters swell (variable font weight), scroll eases the title away =====
// index.html mein selected.js se pehle load karein. Markup index.html ke .sel-intro mein hai.
(function () {
  const intro = document.querySelector(".sel-intro");
  const title = intro && intro.querySelector(".sel-title");
  if (!title) return;
  const sansWord = title.querySelector(".si-w"), serifWord = title.querySelector(".si-u em");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const touch = matchMedia("(hover: none)");
  function clamp(v) { return Math.min(1, Math.max(0, v)); }

  // har harf alag span, taake ek ek kar ke upar aaye aur cursor ke paas phoole
  function split(node) {
    const text = node.textContent;
    node.textContent = "";
    return Array.from(text).map(function (ch) {
      const s = document.createElement("span");
      s.className = "si-l";
      s.textContent = ch;
      node.append(s);
      return s;
    });
  }
  const sans = split(sansWord), serif = split(serifWord);
  const letters = sans.concat(serif);
  letters.forEach(function (l, i) { l.style.setProperty("--n", i); });

  if (calm.matches) { intro.classList.add("in"); return; }

  // ---- cursor: paas ke harf bhari (weight 520 -> 800), serif harf thora uchhalte hain ----
  const BASE = 520, TOP = 800;
  const level = letters.map(function () { return 0; });
  const ptr = { x: 0, y: 0, on: false };
  let visible = false, raf = 0, sweepFrom = 0;

  function tick(now) {
    raf = 0;
    const rects = letters.map(function (l) { return l.getBoundingClientRect(); });   // pehle sab padho
    const reach = Math.max(170, Math.min(340, innerWidth * 0.17));
    let busy = ptr.on || (touch.matches && visible);
    letters.forEach(function (l, i) {
      const r = rects[i], cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let goal = 0;
      if (ptr.on) {
        goal = Math.pow(clamp(1 - Math.hypot(cx - ptr.x, (cy - ptr.y) * 0.75) / reach), 2);
      } else if (touch.matches) {                                   // phone: halki lehar khud chalti hai
        goal = (Math.sin(now / 750 - i * 0.55) + 1) / 2 * 0.65;
      } else if (sweepFrom && now > sweepFrom) {                    // shuru mein ek baar lehar guzarti hai
        const q = (now - sweepFrom) / 1500, head = q * (letters.length + 4) - 2;
        goal = Math.pow(clamp(1 - Math.abs(i - head) / 3), 2) * 0.9;
        if (q < 1.2) busy = true; else sweepFrom = 0;
      }
      level[i] += (goal - level[i]) * 0.14;
      if (Math.abs(goal - level[i]) > 0.003) busy = true; else level[i] = goal;
    });
    letters.forEach(function (l, i) {                               // phir sab likho
      const k = level[i];
      if (i < sans.length) l.style.fontWeight = Math.round(BASE + (TOP - BASE) * k);
      else l.style.transform = k > 0.004 ? "translateY(" + (-k * 10).toFixed(1) + "px) rotate(" + (-k * 5).toFixed(2) + "deg) scale(" + (1 + k * 0.07).toFixed(3) + ")" : "";
    });
    if (busy && visible) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf && visible) raf = requestAnimationFrame(tick); }

  addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    ptr.on = true; ptr.x = e.clientX; ptr.y = e.clientY;
    kick();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", function () { ptr.on = false; kick(); });

  // ---- screen par aate hi: harf upar aate hain, line khinchti hai, phir lehar ----
  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting;
    if (visible && !intro.classList.contains("in")) {
      intro.classList.add("in");
      sweepFrom = performance.now() + 1100;
    }
    if (visible) kick();
  }, { threshold: 0.3 }).observe(intro);

  // ---- scroll: title halka neeche rehta hai aur chhota hota hai, note ghul jata hai ----
  let lastP = -1, waiting = false;
  function onScroll() {
    waiting = false;
    const r = intro.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height)).toFixed(3);
    if (p !== lastP) { lastP = p; intro.style.setProperty("--p", p); }
  }
  addEventListener("scroll", function () {
    if (!waiting) { waiting = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
