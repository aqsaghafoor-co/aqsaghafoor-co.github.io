// ===== Reels ring: 16 cards, sirf scroll se chalta hai =====
// Scroll -> formation (deal) -> expansion (reveal) -> ring ghoomta hai. Drag / wheel / auto-spin / loader nahi.
// Load order: reel-pose.js, phir reels.js (selected.js ke baad). Markup khud banta hai:
// <section id="reels"></section> kisi jagah rakh do, warna yeh footer (.ft-run) se pehle lag jata hai.
(function () {
  if (!window.ReelPose) return;
  const P = window.ReelPose, clamp = P.clamp;

  // Videos work.js ki WORK.video list se aati hain: wahan ek line add karo, ring mein khud aa jayegi.
  // { name, text, youtube: "link" }  ya  { name, text, src: "work/clip.mp4", poster: "work/clip.jpg" }
  function ytId(url) {
    const m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/.exec(url || "");
    return m ? m[1] : "";
  }
  const LIST = (typeof WORK !== "undefined" && WORK.video) || [];
  const REELS = LIST.map(function (c) {
    const link = c.youtube || "", id = ytId(link), short = /\/shorts\//.test(link);
    const thumbs = c.poster ? [c.poster] : id ? [
      "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
      "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg",
      "https://img.youtube.com/vi/" + id + "/0.jpg",
      "https://i.ytimg.com/vi_webp/" + id + "/hqdefault.webp"
    ] : [];
    return { title: c.name || "", tag: c.text || "", src: c.src || "", thumbs: thumbs,
      poster: thumbs[0] || "",
      href: id ? (short ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + id : (c.src || "") };
  }).filter(function (c) { return c.href; });
  if (!REELS.length) return;
  // jitne reels, utne cards; kam hon to itne hi cards ke multiple (12 ke qareeb) taake ek hi reel ring par 180° door dohre, saath saath nazar na aaye
  const SLOTS = Math.min(P.REEL_SLOTS, REELS.length * Math.ceil(12 / REELS.length));
  const LEAD = 0.22;                                   // shuru ka hissa: "VIDEO EDITING" heading zoom hota hai, phir ring banta hai
  const SPIN = 200;                                   // scroll poora hone tak ring kitne degree ghoome
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let root = document.getElementById("reels");
  if (!root) {
    root = document.createElement("section"); root.id = "reels";
    const ft = document.querySelector(".ft-run");
    if (ft) ft.before(root); else document.body.append(root);
  }
  root.className = "rr";
  root.setAttribute("aria-label", "Video reels");
  root.innerHTML = '<div class="rr-stage"><h2 class="rr-title" aria-hidden="true">Videos</h2><div class="rr-u"><div class="rr-ring"></div></div><p class="rr-hint" aria-hidden="true">Scroll</p></div>';
  const stage = root.firstElementChild, u = stage.querySelector(".rr-u"), ring = stage.querySelector(".rr-ring");
  const title = typeof SEL !== "undefined" ? SEL.title("Video", "Editing") : null;       // baaki teeno jaisa bara Anton heading
  if (title) stage.append(title);

  // 16 DOM cards, bas
  const cards = [];
  for (let i = 0; i < SLOTS; i++) {
    const a = document.createElement("a");
    a.className = "rr-card";
    a.innerHTML = '<img class="rr-img" alt="" decoding="async" loading="lazy"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" hidden></video><span class="rr-lab"></span>';
    ring.append(a);
    const c = { el: a, img: a.firstChild, video: a.children[1], lab: a.lastChild, k: 0, n: 0, prev: null, reel: -1, playing: false, t: "", o: "", vis: "" };
    c.video.addEventListener("error", function () { c.video.hidden = true; });
    c.img.addEventListener("error", function () {          // thumbnail na khule to agla address, aakhir mein saaf play card
      const t = c.reel >= 0 ? REELS[c.reel].thumbs : [];
      if (c.n + 1 < t.length) { c.n++; c.img.src = t[c.n]; }
      else { c.img.hidden = true; c.el.classList.add("nopic"); }
    });
    cards.push(c);
  }
  function setReel(c, idx) {
    const r = REELS[idx];
    c.reel = idx;
    c.el.setAttribute("aria-label", r.title + " – " + r.tag);
    c.lab.innerHTML = "<span></span><small></small>";
    c.lab.firstChild.textContent = r.title; c.lab.lastChild.textContent = r.tag;
    c.el.href = r.href;
    if (/^https?:/.test(r.href)) { c.el.target = "_blank"; c.el.rel = "noopener"; } else { c.el.removeAttribute("target"); c.el.removeAttribute("rel"); }
    c.n = 0;
    c.el.classList.toggle("nopic", !r.poster);
    if (r.poster) { c.img.hidden = false; c.img.src = r.poster; } else c.img.hidden = true;
    c.video.hidden = !r.src; c.video.poster = r.poster || "";
    c.video.removeAttribute("src"); c.video.dataset.src = r.src || "";
    c.playing = false;
  }
  function mod(n, m) { return ((n % m) + m) % m; }
  function play(c, yes) {
    if (yes === c.playing) return;
    c.playing = yes;
    const v = c.video;
    if (yes) {
      if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src;
      v.play().catch(function () {});
    } else v.pause();
  }

  // shared values: ring ke CSS variables par, aur sirf badalne par likho
  const last = {};
  function setVar(el, key, val) { if (last[key] !== val) { last[key] = val; el.style.setProperty(key, val); } }

  let now = 0, raf = 0, near = true;
  function target() {
    if (calm) return 1;
    const b = root.getBoundingClientRect();
    return clamp(-b.top / Math.max(1, b.height - innerHeight));
  }
  function frame() {
    raf = 0;
    const t = target();
    now += (t - now) * 0.1;                           // spring jaisa: kabhi snap nahi
    if (Math.abs(t - now) < 0.0004) now = t;

    const base = clamp((now - LEAD) / (1 - LEAD));
    const formation = clamp(base / 0.25);
    const expansion = P.ease(clamp((base - 0.2) / 0.3));
    const spin = calm ? 0 : clamp((base - 0.45) / 0.55) * SPIN;
    if (title) {
      const z = clamp(now / (LEAD + 0.12)), k = clamp((z - 0.4) / 0.6);
      SEL.reveal(title, clamp((innerHeight - root.getBoundingClientRect().top) / innerHeight));
      SEL.zoom(title, z);
      setVar(stage, "--k", (k * k * (3 - 2 * k)).toFixed(3));
    }
    const sc = P.sceneAt(expansion);

    setVar(ring, "--persp", sc.perspective.toFixed(1) + "px");
    setVar(ring, "--tilt", sc.tilt.toFixed(2) + "deg");
    setVar(ring, "--roll", sc.roll.toFixed(2) + "deg");
    setVar(stage, "--e", expansion.toFixed(3));

    cards.forEach(function (c, i) {
      const a = P.reelAngle(i, spin, SLOTS);
      if (c.prev === null) { c.prev = a; setReel(c, mod(i, REELS.length)); }
      else if (Math.abs(a - c.prev) > 180) {          // peeche (camera ke qareeb) se guzra: doosri reel le lo
        c.k += a < c.prev ? 1 : -1;
        setReel(c, mod(i + SLOTS * c.k, REELS.length));
      }
      c.prev = a;
      const p = P.reelPose(a, formation, sc);
      const tr = "translate3d(" + p.x.toFixed(1) + "px," + p.y + "px," + p.z.toFixed(1) + "px) rotateY(" + p.yaw.toFixed(2) + "deg) scale(" + p.scale.toFixed(3) + ")";
      const op = p.behindCamera ? "0" : p.appear.toFixed(2);
      const vis = op === "0" ? "hidden" : "visible";
      if (c.t !== tr) { c.t = tr; c.el.style.transform = tr; }
      if (c.o !== op) { c.o = op; c.el.style.opacity = op; }
      if (c.vis !== vis) { c.vis = vis; c.el.style.visibility = vis; }
      play(c, vis === "visible" && p.appear > 0.9 && Math.abs(a) < 50);   // sirf camera ke saamne wale chalte hain
    });
    if (now !== t && near) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && near) raf = requestAnimationFrame(frame); }

  function fit() { setVar(u, "--u", Math.max(0.45, Math.min(1.1, innerHeight / 880, innerWidth / 1100)).toFixed(3)); kick(); }
  new IntersectionObserver(function (e) {
    near = e[0].isIntersecting;
    if (near) kick(); else cards.forEach(function (c) { play(c, false); });
  }, { rootMargin: "100px 0px" }).observe(root);
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", fit);
  fit(); frame();
})();