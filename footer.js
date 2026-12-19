// ===== Footer "offline": the o in the name is a power button =====
// Clip plan: 0.6s switch-on -> pause on colour bars at 2.3s (online). Click: play 2.3s -> end (dusk, night, CRT collapse),
// a light dot flies from the last point of light (clip time 4.72s) into the power-o. Click again: back to 0.6s -> 2.3s.
(function () {
  const root = document.getElementById("offline");
  if (!root) return;
  const SRC = {
    full: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/abdab52e-bb1b-477d-ae7c-26c5f8915433.mp4",
    small: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/15017aa7-135b-471f-a8a1-42a208bc61b2.mp4"
  };
  const vid = root.querySelector(".ofl-vid"), fx = root.querySelector(".ofl-fx"), sky = root.querySelector(".ofl-sky"), btn = root.querySelector(".ofl-power"), o = btn.querySelector(".ofl-o");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(max-width: 760px)");
  const ctx = fx.getContext("2d"), sctx = sky.getContext("2d");
  const clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); };

  if (calm) { root.classList.add("in"); btn.disabled = true; return; }   // no video, no entrance: poster and text only

  let state = "idle", visible = false, started = false, launched = false, dot = null, litAt = -1, lastLit = -1, W = 0, H = 0, dpr = 1;

  // ---- video ----
  function load() {
    if (vid.getAttribute("src")) return;
    vid.src = innerWidth <= 900 ? SRC.small : SRC.full;
    vid.load();
  }
  function seekPlay(t) {
    function go() { vid.currentTime = t; const p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    if (vid.readyState >= 1) go(); else vid.addEventListener("loadedmetadata", go, { once: true });
  }
  function pressed(on) { btn.setAttribute("aria-pressed", on ? "true" : "false"); btn.setAttribute("aria-label", on ? "Power. Take the scene offline" : "Power. Bring the scene back online"); }
  pressed(true);

  function begin() {
    if (started) return; started = true;
    root.classList.add("in");
    load(); state = "intro"; seekPlay(0.6);
  }
  btn.addEventListener("click", function () {
    if (state === "online") { state = "off"; launched = false; seekPlay(2.3); }
    else if (state === "offline") { state = "on"; dot = null; litAt = -1; setLit(0); pressed(true); seekPlay(0.6); }
  });
  function watch() {
    const t = vid.currentTime;
    if ((state === "intro" || state === "on") && t >= 2.3) { vid.pause(); vid.currentTime = 2.3; state = "online"; }
    else if (state === "off") {
      if (t >= 4.72 && !launched) { launched = true; dot = { t0: performance.now() }; }
      if (vid.ended || t >= 4.98) { vid.pause(); state = "offline"; pressed(false); }
    }
  }

  // ---- geometry: clip frame (1920x1080) -> footer pixels, same as object-fit:cover + bottom ----
  function map() {
    const r = vid.getBoundingClientRect(), b = root.getBoundingClientRect();
    const s = Math.max(r.width / 1920, r.height / 1080);
    return { s: s, ox: r.left - b.left + (r.width - 1920 * s) / 2, oy: r.top - b.top + (r.height - 1080 * s) };
  }
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = root.clientWidth; H = root.clientHeight;
    fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr);
    if (phone.matches) { sky.width = 96; sky.height = Math.max(48, Math.round(96 * H / W)); }
  }
  function setLit(v) { if (v !== lastLit) { lastLit = v; root.style.setProperty("--lit", v.toFixed(3)); } }
  // din ka peela parda raat ke saath ghulta hai, aur text raat mein safed ho jata hai
  let lastNight = -1;
  function setNight(p) {
    const v = p.toFixed(3);
    if (v === lastNight) return;
    lastNight = v;
    root.style.setProperty("--night", v);
    root.classList.toggle("dark", p > 0.5);
  }

  // ---- sparkles in the sky ----
  const glints = [];
  for (let i = 0; i < 22; i++) glints.push({ x: 90 + Math.random() * 1740, y: 25 + Math.random() * 380, r: 5 + Math.random() * 8, sp: 0.8 + Math.random() * 1.6, ph: Math.random() * 6.28 });
  function star(x, y, r, a) {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (started) watch();
    const m = map(), t = now / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // glints: ~10 by day, ~22 once the sky is night
    const p = clamp((vid.currentTime - 2.7) / 1.7);
    setNight(p);
    const n = 10 + 12 * (state === "offline" ? 1 : state === "idle" || state === "intro" || state === "on" ? 0 : p);
    ctx.fillStyle = "#fff";          // din mein sunehri chamak, raat mein safed taare
    glints.forEach(function (g, i) {
      const k = clamp(n - i); if (!k) return;
      const tw = Math.pow((Math.sin(t * g.sp + g.ph) + 1) / 2, 2);
      star(m.ox + g.x * m.s, m.oy + g.y * m.s, g.r * m.s * (0.6 + 0.4 * tw) * 1.6, 0.85 * tw * k);
    });

    // scanline on the CRT glass while online
    if (state === "online") {
      const x = m.ox + 806 * m.s, y = m.oy + 505 * m.s, w = 271 * m.s, h = 219 * m.s, band = 52 * m.s;
      const q = (t % 1.8) / 1.8, by = y - band + q * (h + band);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      const gr = ctx.createLinearGradient(0, by, 0, by + band);
      gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.1)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = 0.88 + 0.12 * Math.sin(t * 37);
      ctx.fillStyle = gr; ctx.fillRect(x, by, w, band);
      ctx.restore();
    }

    // the last point of light flies into the power-o
    if (dot) {
      const k = clamp((now - dot.t0) / 780), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const br = root.getBoundingClientRect(), orc = o.getBoundingClientRect();
      const x0 = m.ox + 945 * m.s, y0 = m.oy + 594 * m.s, x2 = orc.left - br.left + orc.width / 2, y2 = orc.top - br.top + orc.height * 0.62;
      const x1 = x0, y1 = y2;                                  // up first, then left
      const a = (1 - e) * (1 - e), b = 2 * (1 - e) * e, c = e * e;
      const x = a * x0 + b * x1 + c * x2, y = a * y0 + b * y1 + c * y2;
      const r = Math.max(2.5, 5 * m.s * 2) * (0.7 + 0.9 * Math.sin(Math.PI * e)) ;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
      g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(.25, "rgba(255,255,255,.3)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 6, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      if (k >= 1) { dot = null; litAt = now; }
    }
    if (litAt >= 0) { const l = 0.9 * (1 - clamp((now - litAt) / 900)); setLit(l); if (l <= 0) litAt = -1; }

    // phone: the sky behind the text is the clip's top rows, blurred and stretched
    if (phone.matches && vid.readyState >= 2) {
      try { sctx.drawImage(vid, 0, 0, 1920, 90, 0, 0, sky.width, sky.height); } catch (e) {}
    }
  }

  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting;
    if (e[0].isIntersecting) load();
    if (e[0].intersectionRatio >= 0.35) begin();
  }, { threshold: [0, 0.35], rootMargin: "400px 0px 0px 0px" }).observe(root);
  addEventListener("resize", size);
  vid.addEventListener("error", function () { vid.removeAttribute("src"); });
  size();
  requestAnimationFrame(frame);
})();