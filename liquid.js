// ===== Ink hover: bade headings (Web Development, AI Automation, Video Editing, Graphic Design) =====
// Reference video jaisa: cursor ke raste par chamakdar, patli patli lakeeron wala "ink" harf ke andar bharta hai,
// kinare khurdure, neeche tapakti boondein, aur kuch der baad wo ghul kar gayab ho jata hai.
// Rang sirf tumhari palette ke: sunehri peela aur brown (dono chamakdar). Har ~900px ke safar par rang badalta hai.
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const BOXES = ".zm-title h3, .sel .wk-auto .sel-head h3";
  const INK = "#14100d";
  const MATS = [
    ["#f5c530", "#fff4b8", "#f5c530", "#c98f12", "#f5c530"],     // peela
    ["#8a5a37", "#e3b78c", "#6e4a2f", "#3b2314", "#8a5a37"]      // brown
  ];
  const OFFS = [0, 0.22, 0.42, 0.7, 1];
  const LIFE = 1150, STEP = 13, CAP = 90, FRAME = 30;
  const pts = [], ptr = { x: 0, y: 0 };
  let last = null, travel = 0, lastMove = 0, on = false, count = 0, raf = 0, lastDraw = 0, lit = [];

  function Rb() { return Math.max(46, Math.min(88, innerWidth * 0.042)); }
  function mat() { return Math.floor(travel / 900) % 2; }

  function build(w, h, r, s, shapes, base) {
    const blur = Math.max(2.5, base * 0.13 / s), disp = Math.max(5, base * 0.24 / s);
    let defs = '<filter id="f" filterUnits="userSpaceOnUse" x="-120" y="-120" width="' + (w + 240).toFixed(0) + '" height="' + (h + 240).toFixed(0) + '" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="' + blur.toFixed(1) + '" result="b"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="t"/>' +
      '<feDisplacementMap in="b" in2="t" scale="' + disp.toFixed(1) + '" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
      '<feColorMatrix in="d" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 28 -12"/></filter>';
    let body = "";
    [0, 1].forEach(function (m) {
      const mine = shapes.filter(function (q) { return q.m === m; });
      if (!mine.length) return;
      const x1 = -r.left / s, y1 = -r.top / s, x2 = (72 - r.left) / s, y2 = (30 - r.top) / s;   // chamak ki dharian (page ke hisaab se, harf ke hisaab se nahi)
      defs += '<linearGradient id="g' + m + '" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '">' +
        MATS[m].map(function (c, i) { return '<stop offset="' + OFFS[i] + '" stop-color="' + c + '"/>'; }).join("") + "</linearGradient>";
      defs += '<mask id="m' + m + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"><g filter="url(#f)" fill="#fff">' +
        mine.map(function (q) {
          const X = ((q.x - r.left) / s).toFixed(1), Y = ((q.y - r.top) / s).toFixed(1);
          return q.rect ? '<rect x="' + (X - q.w / s / 2).toFixed(1) + '" y="' + Y + '" width="' + (q.w / s).toFixed(1) + '" height="' + (q.h / s).toFixed(1) + '" rx="' + (q.w / s / 2).toFixed(1) + '"/>'
                        : '<circle cx="' + X + '" cy="' + Y + '" r="' + (q.r / s).toFixed(1) + '"/>';
        }).join("") + "</g></mask>";
      body += '<rect width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="url(#g' + m + ')" mask="url(#m' + m + ')"/>';
    });
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '"><defs>' + defs + "</defs>" + body + "</svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  function clear(el) { el.classList.remove("lq"); el.style.backgroundImage = ""; el.style.backgroundSize = ""; }

  function frame(now) {
    raf = 0;
    if (now - lastDraw < FRAME) { raf = requestAnimationFrame(frame); return; }
    lastDraw = now;
    while (pts.length && now - pts[0].t > LIFE) pts.shift();
    const base = Rb(), shapes = [];
    pts.forEach(function (p) {
      const a = (now - p.t) / LIFE, r = base * Math.pow(1 - a, 0.65) * (0.72 + 0.28 * p.k);
      shapes.push({ x: p.x, y: p.y, r: r, m: p.m });
      if (p.drip) {                                        // neeche tapakti boond
        const w = r * 0.55, len = base * p.drip * Math.min(1, (now - p.t) / 380) * (1 - a * 0.6);
        shapes.push({ rect: true, x: p.x, y: p.y, w: w, h: len, m: p.m });
        shapes.push({ x: p.x, y: p.y + len, r: w * 0.85, m: p.m });
      }
    });
    const idle = now - lastMove;
    if (on && idle < 700) shapes.push({ x: ptr.x, y: ptr.y, r: base * 0.9 * (1 - idle / 700), m: mat() });
    const next = [];
    if (shapes.length) {
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      shapes.forEach(function (q) {
        const ex = q.rect ? q.w : q.r, ey = q.rect ? q.h : q.r;
        x0 = Math.min(x0, q.x - ex * 1.6); x1 = Math.max(x1, q.x + ex * 1.6); y0 = Math.min(y0, q.y - ey * 1.6); y1 = Math.max(y1, q.y + ey * 1.6 + (q.rect ? q.h : 0));
      });
      document.querySelectorAll(BOXES).forEach(function (box) {
        const br = box.getBoundingClientRect();
        if (br.right < x0 || br.left > x1 || br.bottom < y0 || br.top > y1) return;
        box.querySelectorAll("i, .rise>span").forEach(function (l) {
          const r = l.getBoundingClientRect();
          if (!r.width || r.right < x0 || r.left > x1 || r.bottom < y0 || r.top > y1) return;
          const s = r.width / (l.offsetWidth || r.width) || 1;       // heading zoom hota hai, isliye scale
          const mine = shapes.filter(function (q) {
            const ex = (q.rect ? q.w : q.r) * 1.5 + 12, ey = (q.rect ? q.h : q.r) * 1.5 + 12;
            return q.x + ex > r.left && q.x - ex < r.right && q.y + ey + (q.rect ? q.h : 0) > r.top && q.y - ey < r.bottom;
          });
          if (!mine.length) return;
          l.classList.add("lq");
          l.style.backgroundImage = build(r.width / s, r.height / s, r, s, mine, base) + ",linear-gradient(" + INK + "," + INK + ")";
          l.style.backgroundSize = "100% 100%,100% 100%";
          next.push(l);
        });
      });
    }
    lit.forEach(function (l) { if (next.indexOf(l) < 0) clear(l); });
    lit = next;
    if (pts.length || (on && now - lastMove < 700)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    const now = performance.now();
    on = true; lastMove = now; ptr.x = e.clientX; ptr.y = e.clientY;
    if (!last) last = { x: e.clientX, y: e.clientY };
    const dx = e.clientX - last.x, dy = e.clientY - last.y, d = Math.hypot(dx, dy);
    if (d >= STEP) {
      const n = Math.floor(d / STEP);
      travel += d;
      for (let i = 1; i <= n; i++) {
        pts.push({ x: last.x + dx * i / n, y: last.y + dy * i / n, t: now, m: mat(), k: Math.random(), drip: ++count % 6 === 0 ? 0.9 + Math.random() * 1.3 : 0 });
        if (pts.length > CAP) pts.shift();
      }
      last = { x: e.clientX, y: e.clientY };
    }
    kick();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", function () { on = false; last = null; kick(); });
  addEventListener("blur", function () { on = false; last = null; });
})();
