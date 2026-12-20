// ===== Graphic Design: ek hi kitaab, teen sections (logos, thumbnails, branding) =====
// Kitaab ke pages: pehle Logos, phir Thumbnails, phir Branding. Page badalte hi peeche ka bara lafz bhi badalta hai.
// Naya design add karna ho:
//   1. Image ko "design/logos", "design/thumbnails" ya "design/other" folder mein rakho.
//   2. Neeche list mein ek line add karo. Bas. (Logo book mein naye pages khud ban jate hain.)
// w aur h image ka asal size hai (pixels). Likhna zaroori nahi, magar likhne se page hilta nahi.
// Heading, captions aur rang work.css (Selected Work ke system) se aate hain.
const DESIGN = {
  // Sketchbook ke ek spread par 3 logos aate hain, isi tarteeb mein.
  logos: [
    { src: "design/logos/heer.jpg", name: "Heer", text: "Jewellery wordmark", w: 1599, h: 1066 },
    { src: "design/logos/dona.jpg", name: "Dona", text: "Coffee roasters", w: 1599, h: 1066 },
    { src: "design/logos/qahwa.jpg", name: "Qahwa", text: "Coffee", w: 1599, h: 1066 },
    { src: "design/logos/strap.jpg", name: "Strap", text: "Bags", w: 1599, h: 1066 },
    { src: "design/logos/sole.jpg", name: "Sole", text: "Shoes", w: 1599, h: 1066 },
    { src: "design/logos/step.jpg", name: "Step", text: "Shoes", w: 1599, h: 1066 },
    { src: "design/logos/neel-aquarium.jpg", name: "Neel Aquarium", text: "Fish and wave mark", w: 1600, h: 1600 },
    { src: "design/logos/darya-aquarium.jpg", name: "Darya Aquarium", text: "Line mark", w: 1600, h: 1600 }
  ],
  thumbnails: [
    { src: "design/thumbnails/dont-look.jpg", name: "Don’t Look", text: "Horror video thumbnail", w: 1600, h: 900 },
    { src: "design/thumbnails/partition.jpg", name: "Partition", text: "History video thumbnail", w: 1600, h: 900 },
    { src: "design/thumbnails/alone-in-a-crowd.jpg", name: "Alone in a Crowd", text: "Story video thumbnail", w: 1599, h: 1066 },
    { src: "design/thumbnails/recreate-kaaba.jpg", name: "Recreate This: Kaaba", text: "Painting challenge thumbnail", w: 1600, h: 900 },
    { src: "design/thumbnails/recreate-calligraphy.jpg", name: "Recreate This: Calligraphy", text: "Painting challenge thumbnail", w: 1672, h: 941 }
  ],
  other: [
    { src: "design/other/dough.jpg", name: "Dough", text: "Bakery identity and merchandise", w: 1438, h: 2576 },
    { src: "design/other/golden-pride-soap.jpg", name: "Golden Pride", text: "Soap box packaging", w: 1792, h: 2400 },
    { src: "design/other/crunchy-bites.jpg", name: "Crunchy Bites", text: "Snack packet design", w: 1449, h: 2576 },
    { src: "design/other/nugz.png", name: "Nugz", text: "Frozen food pouch", w: 832, h: 1456 },
    { src: "design/other/mono.png", name: "Mono", text: "Logo system, icon and merchandise", w: 1344, h: 896 }
  ]
};

(function () {
  const pen = document.createElement("link");
  pen.rel = "stylesheet";
  pen.href = "https://fonts.googleapis.com/css2?family=Nothing+You+Could+Do&display=swap";
  document.head.append(pen);
  const root = document.getElementById("design-body");
  const top = document.getElementById("design-top");
  if (!root) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const desk = SEL.desk, clamp = SEL.clamp, el = SEL.el;
  const ease = function (t) { return 1 - Math.pow(1 - t, 3); };
  const all = [];          // lightbox aur aakhri strip ke liye
  let reveals = [], strip = null, scene = null;

  function add(tag, cls, parent, text) {
    const e = el(tag, cls);
    if (text) e.textContent = text;
    if (parent) parent.append(e);
    return e;
  }
  function picture(d, parent, eager) {
    const b = add("button", "gd-open", parent);
    b.type = "button";
    b.setAttribute("aria-label", "View " + d.name + " full size");
    const img = add("img", "", b);
    img.alt = d.name + ": " + d.text;
    img.decoding = "async"; img.loading = eager ? "eager" : "lazy";
    if (d.w && d.h) { img.width = d.w; img.height = d.h; }
    img.onload = request;
    img.src = d.src;
    let n = all.indexOf(d);
    if (n < 0) n = all.push(d) - 1;
    b.onclick = function () { open(n); };
    return b;
  }
  function figure(d, cls, parent, eager) {
    const f = add("figure", "gd-item " + cls, parent);
    picture(d, f, eager);
    const cap = add("figcaption", "sel-cap", f);
    add("b", "", cap, d.name);
    add("span", "", cap, d.text);
    return f;
  }
  // har showcase: heading, phir [ aside | kaam ]
  function showcase(cls, no, plain, accent, text, count) {
    const s = add("section", "gd-sub " + cls, root), inner = add("div", "sel-in", s);
    inner.append(SEL.head("l3", no, plain, accent));
    const row = add("div", "gd-row", inner), aside = add("div", "gd-aside", row), show = add("div", "gd-show", row);
    add("p", "", aside, text);
    add("span", "sel-mono", aside, count + (count === 1 ? " piece" : " pieces"));
    return { section: s, inner: inner, row: row, aside: aside, show: show };
  }

  // 1. Logos: khuli sketchbook. Arrows, page par click, swipe ya keyboard se page palatta hai.
  //    Ek spread par 3 logos (2 baayen, 1 bara daayen). Sirf 2 bachen to ek ek dono taraf.
  function logos(sets) {
    if (!sets.length) return;
    const s = add("section", "gd-logos", root), zoomed = SEL.motion();
    let holder = s, title = null;
    if (zoomed) {                       // pehle sirf "Graphic Design", zoom ke andar se kitaab
      s.classList.add("zm");
      holder = add("div", "zm-stage", s);
      title = SEL.title("Graphic", "Design");
      title.querySelector("h3").id = "design-title";
      holder.append(title);
    } else add("div", "sel-in", s).append(SEL.head("l3", "02.1", "Logos, thumbnails &", "branding"));
    sets.forEach(function (s) { s.items.forEach(function (d) { if (all.indexOf(d) < 0) all.push(d); }); });

    // har set apne spreads banata hai (word = peeche ka bara lafz, sub = caption mein chhoti line)
    const spreads = [];
    sets.forEach(function (s) {
      const per = s.per || 3;
      for (let i = 0; i < s.items.length; i += per) {
        const g = s.items.slice(i, i + per);
        spreads.push({ word: (s.words && s.words[i / per]) || s.word, note: s.note, sign: s.sign, sub: !!s.sub, sides: g.length === 3 ? [g.slice(0, 2), g.slice(2)] : [g.slice(0, 1), g.slice(1)] });
      }
    });

    const stage = add("div", "sb", holder);
    if (zoomed) scene = { section: s, title: title, book: stage };
    const wordEl = add("span", "sb-word", stage, spreads[0].word);
    wordEl.setAttribute("aria-hidden", "true");
    wordEl.classList.toggle("long", spreads[0].word.length > 8);
    const row = add("div", "sb-row", stage);
    const prev = add("button", "sb-arrow prev", row), book = add("div", "sb-book", row), next = add("button", "sb-arrow next", row);
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous page"); next.setAttribute("aria-label", "Next page");
    prev.innerHTML = next.innerHTML = '<svg viewBox="0 0 14 44" aria-hidden="true"><polyline points="12,2 2,22 12,42"/></svg>';
    add("div", "sb-shadow", book);
    const pages = add("div", "sb-pages", book);
    const cap = add("p", "sb-caption", stage);
    cap.setAttribute("aria-live", "polite");
    const down = add("button", "sb-down", stage);
    down.type = "button";
    down.setAttribute("aria-label", "Go to the next designs");
    down.innerHTML = '<svg viewBox="0 0 44 22" aria-hidden="true"><polyline points="4,3 22,10 40,3"/><polyline points="4,11 22,18 40,11"/></svg>';
    down.onclick = function () { const t = document.getElementById("reels") || document.querySelector(".ft-run"); if (t) t.scrollIntoView({ behavior: "smooth" }); };

    function page(n, side) {
      const p = el("div", "sb-page " + side), body = add("div", "sb-body", p), items = spreads[n].sides[side === "left" ? 0 : 1];
      if (items.length === 1) body.classList.add("one");
      if (!items.length && spreads[n].note) {         // khali page par haath se likha note
        body.classList.add("jot");
        spreads[n].note.forEach(function (line) { add("p", "sb-note", body, line); });
        if (spreads[n].sign) add("span", "sb-sign", body, spreads[n].sign);
      }
      items.forEach(function (d) {
        const tall = d.w && d.h && d.h > d.w * 1.15;
        const f = add("figure", "sb-card" + (tall ? " tall" : ""), body);
        if (tall) f.style.setProperty("--ar", (d.w / d.h).toFixed(3));
        picture(d, f, true);
        const fc = add("figcaption", "", f);
        add("span", "sb-nm", fc, d.name);
        if (spreads[n].sub && d.text) add("span", "sb-sub", fc, d.text);
      });
      if (side === "right") add("span", "sb-stamp", body, "Aqsa Ghafoor").setAttribute("aria-hidden", "true");
      add("i", "sb-no", p, String(n * 2 + (side === "left" ? 1 : 2)));
      return p;
    }
    function caption(n) {
      cap.textContent = spreads[n].sides[0].concat(spreads[n].sides[1]).map(function (d) { return d.name; }).join(", ");
    }
    let at = 0, busy = false, shownWord = spreads[0].word;
    // peeche ka bara lafz: dhundla hokar badalta hai (Logos -> Thumbnails -> Branding)
    function setWord(w) {
      if (w === shownWord) return;
      shownWord = w;
      function swap() { wordEl.textContent = w; wordEl.classList.toggle("long", w.length > 8); }
      if (calm.matches || !wordEl.animate) { swap(); return; }
      const out = wordEl.animate([{ opacity: 1, filter: "blur(7px)" }, { opacity: 0, filter: "blur(22px)" }], { duration: 320, easing: "ease-in", fill: "forwards" });
      out.onfinish = function () {
        swap();
        const inn = wordEl.animate([{ opacity: 0, filter: "blur(22px)" }, { opacity: 1, filter: "blur(7px)" }], { duration: 480, easing: "ease-out", fill: "forwards" });
        inn.onfinish = function () { inn.cancel(); out.cancel(); };
      };
    }
    function rest() { pages.textContent = ""; pages.append(page(at, "left"), page(at, "right")); caption(at); }

    function turn(step) {
      if (busy || spreads.length < 2) return;
      const to = (at + step + spreads.length) % spreads.length;
      if (calm.matches || !pages.animate) { at = to; setWord(spreads[to].word); rest(); return; }
      busy = true;
      setWord(spreads[to].word);
      const fwd = step > 0;
      // neeche: jo page khulne wala hai. upar: palatne wala waraq, aage aur peeche dono taraf
      const under = fwd ? [page(at, "left"), page(to, "right")] : [page(to, "left"), page(at, "right")];
      const leaf = el("div", "sb-leaf " + (fwd ? "fwd" : "back"));
      const front = page(at, fwd ? "right" : "left"), behind = page(to, fwd ? "left" : "right");
      front.classList.add("front"); behind.classList.add("behind");
      leaf.append(front, behind);
      pages.textContent = "";
      pages.append(under[0], under[1], leaf);
      caption(to);
      const time = { duration: 850, easing: "cubic-bezier(.55,.05,.25,1)", fill: "forwards" };
      leaf.querySelectorAll(".sb-body").forEach(function (b) {
        b.animate([{ filter: "blur(0px)" }, { filter: "blur(3px)", offset: 0.5 }, { filter: "blur(0px)" }], time);
      });
      leaf.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(" + (fwd ? -180 : 180) + "deg)" }], time)
        .onfinish = function () { at = to; busy = false; rest(); };
    }
    prev.onclick = function () { turn(-1); };
    next.onclick = function () { turn(1); };
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    });
    // swipe, aur khali page par click
    let x0 = null, swiped = false;
    book.addEventListener("pointerdown", function (e) { x0 = e.clientX; swiped = false; });
    book.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { swiped = true; turn(dx < 0 ? 1 : -1); }
    });
    book.addEventListener("click", function (e) {
      if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; return; }
      if (e.target.closest(".gd-open")) return;
      const b = book.getBoundingClientRect();
      turn(e.clientX > b.left + b.width / 2 ? 1 : -1);
    }, true);
    rest();
  }

  // Lightbox: asal image, poori, bina crop
  const box = add("dialog", "gd-box", document.body);
  box.setAttribute("aria-label", "Design viewer");
  box.innerHTML = '<img alt=""><div class="gd-ctl"><button type="button" data-go="-1">Previous</button><p></p><button type="button" data-go="1">Next</button><button type="button" data-go="0">Close</button></div>';
  let at = 0;
  function show(n) {
    at = (n + all.length) % all.length;
    const img = box.querySelector("img");
    img.src = all[at].src; img.alt = all[at].name + ": " + all[at].text;
    box.querySelector("p").textContent = all[at].name;
  }
  function open(n) { show(n); if (!box.open) box.showModal(); document.documentElement.style.overflow = "hidden"; }
  box.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
  box.addEventListener("click", function (e) {
    const go = e.target.dataset.go;
    if (go === "0" || e.target === box) box.close();
    else if (go) show(at + Number(go));
  });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(at + 1);
    if (e.key === "ArrowLeft") show(at - 1);
  });

  // ---- scroll ----
  function draw() {
    const vh = innerHeight, still = calm.matches, wide = desk.matches;
    reveals.forEach(function (r) {
      // transform lagne se pehle ki asal jagah: maujooda rect se pichli translate nikal do
      const topNow = r.el.getBoundingClientRect().top - (r.ty || 0);
      const t = still ? 1 : ease(clamp((vh - topNow) / (vh * 0.4)));
      if (r.hinge) {
        r.el.style.transform = "perspective(900px) rotateX(" + ((1 - t) * 24).toFixed(2) + "deg)";
      } else {
        const k = wide ? 1 : 0;
        r.ty = (1 - t) * r.from[1];
        r.el.style.transform = "translate(" + ((1 - t) * r.from[0] * k).toFixed(1) + "px," + r.ty.toFixed(1) + "px) scale(" + (0.94 + 0.06 * t).toFixed(3) + ")";
      }
      r.el.style.opacity = (0.25 + 0.75 * t).toFixed(3);
    });

    if (scene) {
      const box = scene.section.getBoundingClientRect();
      const p = clamp(-box.top / Math.max(1, box.height - scene.book.parentNode.offsetHeight));
      const z = clamp(p / 0.62), t = clamp((z - 0.4) / 0.6), in_ = t * t * (3 - 2 * t);
      SEL.reveal(scene.title, clamp((innerHeight - box.top) / innerHeight));
      SEL.zoom(scene.title, z);
      scene.book.style.transform = in_ < 1 ? "scale(" + (0.25 + 0.75 * in_).toFixed(3) + ")" : "none";
      scene.book.style.opacity = in_.toFixed(3);
      scene.book.style.visibility = in_ > 0.01 ? "visible" : "hidden";
      scene.book.style.pointerEvents = in_ > 0.9 ? "auto" : "none";
    }

    if (strip) {
      const v = strip.view.getBoundingClientRect();
      const extra = Math.max(0, strip.row.scrollWidth - strip.view.clientWidth);
      const q = clamp((vh - v.top) / (vh + v.height));
      strip.row.style.transform = wide ? "translateX(" + (-clamp((q - 0.1) / 0.75) * extra).toFixed(1) + "px)" : "none";
    }
  }

  let waiting = false;
  function request() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; draw(); });
  }

  function build() {
    root.textContent = "";
    const zoomed = SEL.motion() && DESIGN.logos.length > 0;
    document.getElementById("design").classList.toggle("gd-zoom", zoomed);
    if (top) top.textContent = "";
    if (top && !zoomed) {
      const h = SEL.head("l2", "02", "Graphic", "Design", "Select any piece to see it full size.");
      h.querySelector("h3").id = "design-title";
      top.append(h);
    }
    all.length = 0; reveals = []; strip = null; scene = null;
    document.getElementById("design").classList.toggle("gd-desk", desk.matches);
    logos([
      { word: "Logos", items: DESIGN.logos },
      { word: "Thumbnails", items: DESIGN.thumbnails, sub: true },
      { word: "Branding", words: ["Packaging", "Packaging", "Branding"], items: DESIGN.other, sub: true, per: 2,
        note: ["Every brand here started as a small idea.", "I drew the logo, picked the colours and made the packaging so it all feels like one brand.", "Yours could be next."], sign: "Aqsa Ghafoor" }
    ].filter(function (s) { return s.items.length; }));
    SEL.bullet("design", all.length > 0);
    request();
    SEL.changed();
  }
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  addEventListener("load", request);
  desk.addEventListener("change", build);
  calm.addEventListener("change", build);
  build();
})();