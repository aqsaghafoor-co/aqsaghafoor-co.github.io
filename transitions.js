// ===== Scroll transitions: naya clean set =====
(function () {
  // Jin logon ne "reduce motion" on kiya hai unke liye sab kuch seedha dikhega
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const root = document.documentElement;
  root.classList.add("tx");

  function clamp(v) { return Math.min(1, Math.max(0, v)); }

  // Text ko words mein todta hai. <br>, <b>, <mark> jaisi tags salamat rehti hain.
  function wrapWords(el, make) {
    const out = [];
    (function walk(node) {
      Array.from(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(" "); return; }
            const pair = make(part, out.length);
            out.push(pair.inner);
            frag.append(pair.outer);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") {
          walk(n);
        }
      });
    })(el);
    return out;
  }

  // Jab element screen mein aaye to class "in" lag jati hai (ek hi baar)
  const seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    });
  }, { threshold: 0.35, rootMargin: "0px 0px -6% 0px" });

  // 1. Scroll progress bar
  const bar = document.createElement("div");
  bar.id = "progress";
  bar.innerHTML = "<i></i>";
  document.body.append(bar);
  const fill = bar.firstChild;
  function progressBar() {
    const max = root.scrollHeight - innerHeight;
    fill.style.transform = "scaleX(" + (max > 0 ? clamp(scrollY / max) : 0).toFixed(4) + ")";
  }

  // 2. Navbar hide / show
  const header = document.querySelector("header");
  let lastY = scrollY;
  function navbar() {
    if (!header) return;
    const y = scrollY, delta = y - lastY;
    if (Math.abs(delta) < 4) return;
    if (delta > 0 && y > 200) header.classList.add("away");
    else if (delta < 0 || y <= 200) header.classList.remove("away");
    lastY = y;
  }

  // 3. Headings: word-by-word mask reveal
  document.querySelectorAll(".orbit h2, .kit h2, .contact h2").forEach(function (h) {
    h.setAttribute("aria-label", (h.innerText || h.textContent).replace(/\s+/g, " ").trim());
    wrapWords(h, function (word, i) {
      const outer = document.createElement("span"), inner = document.createElement("span");
      outer.className = "w";
      inner.className = "wi";
      outer.setAttribute("aria-hidden", "true");
      inner.style.setProperty("--i", i);
      inner.textContent = word;
      outer.append(inner);
      return { outer: outer, inner: inner };
    });
    h.classList.add("split");
    seen.observe(h);
  });

  // 4. About paragraph: scroll ke saath word-by-word dark hota hai
  const para = document.querySelector(".about > p");
  let words = [];
  const marks = [];
  if (para) {
    words = wrapWords(para, function (word) {
      const s = document.createElement("span");
      s.className = "sw";
      s.textContent = word;
      return { outer: s, inner: s };
    });
    para.querySelectorAll("mark").forEach(function (m) {
      const inside = m.querySelectorAll(".sw");
      if (inside.length) marks.push({ el: m, last: words.indexOf(inside[inside.length - 1]) });
    });
  }
  function scrub() {
    if (!para) return;
    const box = para.getBoundingClientRect(), vh = innerHeight;
    const p = clamp((vh * 0.9 - box.top) / (vh * 0.45 + box.height));
    const n = words.length, spread = 4;
    words.forEach(function (w, i) {
      w.style.opacity = (0.16 + 0.84 * clamp(p * (n + spread) - i)).toFixed(3);
    });
    marks.forEach(function (m) {
      m.el.classList.toggle("lit", p * (n + spread) - m.last >= 1);
    });
  }

  // 5. Dark section ke upar ke corners: neeche se aate waqt gol, upar pohanchne par seedhe
  const rounded = Array.from(document.querySelectorAll(".kit, footer"));
  function corners() {
    rounded.forEach(function (el) {
      const t = clamp((innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.9));
      const r = ((1 - t) * 56).toFixed(1);
      el.style.borderRadius = r + "px " + r + "px 0 0";
    });
  }

  // 6. Contact photo: halka parallax
  const photo = document.querySelector(".contact img");
  function parallax() {
    if (!photo) return;
    const c = photo.parentElement.getBoundingClientRect();
    const off = Math.max(-1, Math.min(1, (c.top + c.height / 2 - innerHeight / 2) / innerHeight));
    photo.style.setProperty("--py", (off * -50).toFixed(1) + "px");
  }

  // 8. Toolkit section: background color scroll ke saath badalta hai
  // Rang badalne hon to sirf yeh teen colors badal do (shuru, beech, aakhir)
  const KIT_COLORS = ["#6e4a2f", "#3b2314", "#14100d"].map(function (hex) {
    return [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); });
  });
  const kit = document.querySelector(".kit");
  function kitBackground() {
    if (!kit) return;
    const b = kit.getBoundingClientRect();
    const p = clamp(-b.top / Math.max(1, b.height - innerHeight));
    const seg = p * (KIT_COLORS.length - 1);
    const i = Math.min(KIT_COLORS.length - 2, Math.floor(seg)), t = seg - i;
    const a = KIT_COLORS[i], c = KIT_COLORS[i + 1];
    kit.style.backgroundColor = "rgb(" + [0, 1, 2].map(function (k) { return Math.round(a[k] + (c[k] - a[k]) * t); }).join(",") + ")";
  }

  // Sab kuch ek hi frame mein update hota hai (smooth + halka)
  let ticking = false;
  function update() {
    ticking = false;
    progressBar();
    navbar();
    scrub();
    corners();
    parallax();
    kitBackground();
  }
  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  addEventListener("load", request);
  update();
})();

// ===== Footer: statement, links aur 20 / 26 apni baari par =====
(function () {
  const footer = document.querySelector(".ft");
  if (!footer) return;
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      // numbers sab se aakhir mein: statement aur links ke baad
      if (el.classList.contains("ft-num")) setTimeout(function () { el.classList.add("pop"); }, 650);
      else el.classList.add("in");
    });
  }, { threshold: 0.6 });
  footer.querySelectorAll(".ft-say, .ft-nav, .ft-num").forEach(function (el) { io.observe(el); });

  // link dabane par: lafz blink, page smooth scroll (html ki setting), pohanch kar heading roshan
  const headings = { "#work": ".sel-title", "#about": ".about .kicker", "#contact": ".contact h2" };
  function flash(el, cls) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  }
  footer.querySelectorAll(".ft-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      flash(a, "go");
      setTimeout(function () { a.classList.remove("go"); }, 1200);
      const h = document.querySelector(headings[a.getAttribute("href")]);
      if (!h) return;
      const seen = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        seen.disconnect();
        setTimeout(function () { flash(h, "ft-arrived"); setTimeout(function () { h.classList.remove("ft-arrived"); }, 1600); }, 350);
      }, { threshold: 0.9 });
      seen.observe(h);
      setTimeout(function () { seen.disconnect(); }, 5000);
    });
  });
})();


// ===== Contact: scroll karte hue kaghaz typewriter se bahar nikalta hai =====
(function () {
  const sec = document.getElementById("contact");
  const stage = document.getElementById("twStage");
  if (!sec || !stage) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;
  function update() {
    busy = false;
    let p = 1;
    if (!still) {
      const r = stage.getBoundingClientRect(), vh = innerHeight;
      const from = vh * 0.92, to = vh / 2 - r.height / 2;      // stage neeche se aaye -> beech mein pohnche
      p = Math.max(0, Math.min(1, (from - r.top) / Math.max(1, from - to)));
    }
    sec.style.setProperty("--e", (1 - Math.pow(1 - p, 2.2)).toFixed(4));
  }
  function request() { if (!busy) { busy = true; requestAnimationFrame(update); } }
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  addEventListener("load", request);
  update();
})();