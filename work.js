// ===== Selected Work: shared helpers + Web Development =====
// Naya project add karna ho to sirf neeche wali list mein add karo. Files "work" folder mein rakho.
// Jis list mein kuch nahi, woh category (aur uska bullet) website par nazar hi nahi aati.
// Graphic design ka kaam design.js mein hai. Connecting line selected.js banata hai.
const WORK = {
  // live = hosted website ka link, local = aap ke computer wala raasta, caseStudy = link (khali ho to button chhupa rehta hai)
  web: [
    { name: "Glassy", text: "An eyewear store with style categories, featured products, customer reviews and a newsletter sign-up.",
      tech: "HTML, CSS, JavaScript", video: "work/glassy.mp4", shots: ["work/glassy.jpg"],
      live: "", local: "../../Documents/glassy/index.html", caseStudy: "" },
    { name: "Qadam", text: "A sneaker store with category filters, product cards, wishlist, cart and a product page with sizes and colours.",
      tech: "HTML, CSS, JavaScript", shots: ["work/qadam-1.jpg", "work/qadam-2.jpg", "work/qadam-3.jpg"],
      live: "", local: "../../Documents/qadam/qadam-website/index.html", caseStudy: "" },
    { name: "Zaiqa House", text: "A restaurant website with a special menu, category filters, table booking, events and gallery.",
      tech: "HTML, CSS, JavaScript", shots: ["work/zaiqa-1.jpg", "work/zaiqa-2.jpg", "work/zaiqa-3.jpg"],
      live: "", local: "../../Documents/zaiqa-House/index.html", caseStudy: "" },
    { name: "QuickCart Pro", text: "An online shop with featured products, star ratings and a shopping cart.",
      tech: "HTML, CSS, JavaScript", shots: ["work/quickcart-1.jpg", "work/quickcart-2.jpg", "work/quickcart-3.jpg"],
      live: "", local: "../../Documents/quickcart-pro/index.html", caseStudy: "" }
  ],
  // misaal: { name: "Lead reply bot", text: "...", tech: "n8n", steps: ["Form", "AI reply", "Sheet", "Email"], shot: "work/bot.jpg" }
  automation: [],
  // Video Editing: jab clips mil jayein to yahan add karo, bullet aur section khud nazar aa jayenge.
  // misaal: { name: "Coffee bottle ad", text: "UGC ad, 30 seconds", youtube: "https://youtu.be/XXXXXXXXXXX" }
  // YouTube Shorts ka link bhi chalta hai (khud seedha frame mein dikhta hai). Apni mp4 ho to: src: "work/clip.mp4", poster: "work/clip.jpg"
  video: [
    { name: "Kinetic motion", text: "Kinetic motion edit", youtube: "https://youtube.com/shorts/3Z9eDUmJz8Q" },
    { name: "Talking head", text: "Talking head edit", youtube: "https://youtube.com/shorts/z1zugbk_7dY" },
    { name: "UGC: bag showcase", text: "UGC ad showcasing a bag", youtube: "https://youtube.com/shorts/ltPmJ1EnElU" },
    { name: "3D cartoon", text: "AI cartoon animation, 3D style", youtube: "https://youtube.com/shorts/w-vTXwj86Bs" },
    { name: "2D explainer", text: "AI cartoon animation, 2D explain style", youtube: "https://youtube.com/shorts/sRzGWzd_m_Q" },
    { name: "Documentary short", text: "Documentary style edit, not AI generated", youtube: "https://youtube.com/shorts/p7Naz0zF3vg" }
  ]
};

// Har hissa (work.js, design.js) yahi helpers use karta hai, taake sab ek jaisa rahe
const SEL = {
  desk: matchMedia("(min-width: 801px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)"),
  clamp: function (v) { return Math.min(1, Math.max(0, v)); },
  el: function (tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  },
  // level "l2" = category (h3), "l3" = showcase (h4). Aakhri lafz serif italic mein.
  head: function (level, no, plain, accent, note) {
    const tag = level === "l2" ? "h3" : "h4";
    return SEL.el("div", "sel-head sel-" + level,
      (no ? '<span class="sel-no">' + no + "</span>" : "") +
      "<" + tag + ">" + plain + " <em>" + accent + "</em></" + tag + ">" +
      (note ? "<p>" + note + "</p>" : ""));
  },
  // bara zoom wala heading: scroll ke saath text qareeb aata hai aur us ke andar se agli cheez nikalti hai
  motion: function () { return !matchMedia("(prefers-reduced-motion: reduce)").matches && innerHeight >= 420; },
  title: function (top, bottom) {
    // har harf alag, taake scroll par ek ek kar ke upar aaye
    const line = function (word) { return "<span>" + word.split("").map(function (c) { return "<i>" + c + "</i>"; }).join("") + "</span>"; };
    return SEL.el("div", "zm-title", '<h3 aria-label="' + top + " " + bottom + '">' + line(top) + line(bottom) + "</h3>");
  },
  // e: 0 = section abhi neeche hai, 1 = poori screen par aa gaya
  reveal: function (title, e) {
    title.querySelectorAll("i").forEach(function (c, n) {
      let k = SEL.clamp((e - 0.2 - n * 0.03) / 0.32);
      k = 1 - Math.pow(1 - k, 3);
      c.style.transform = k < 1 ? "translateY(" + ((1 - k) * 108).toFixed(1) + "%) rotate(" + ((1 - k) * 12).toFixed(1) + "deg)" : "none";
    });
  },
  zoom: function (title, z) {
    title.style.transform = "scale(" + (1 + z * 0.7 + Math.pow(z, 2.6) * 15).toFixed(3) + ")";
    title.style.opacity = (1 - SEL.clamp((z - 0.45) / 0.32)).toFixed(3);
    title.style.visibility = z > 0.9 ? "hidden" : "visible";
  },
  // line ko batata hai ke layout badal gaya hai
  changed: function () { dispatchEvent(new Event("sel:layout")); },
  bullet: function (cat, show) {
    const li = document.querySelector('.sel-list [data-cat="' + cat + '"]');
    if (li) li.hidden = !show;
  }
};

(function () {
  const webRoot = document.getElementById("work-body");
  const videoRoot = document.getElementById("video-body");
  if (!webRoot) return;
  const desk = SEL.desk, clamp = SEL.clamp, el = SEL.el;
  let pins = [];

  function info(p, i, total) {
    const url = p.live || (location.protocol === "file:" ? p.local : "");
    return el("div", "wk-info",
      '<span class="wk-no">' + (i + 1) + " / " + total + "</span>" +
      '<div><h4 class="wk-name">' + p.name + "</h4><p>" + p.text + "</p><small>" + p.tech + "</small></div>" +
      '<div class="wk-links">' + (url ? '<a class="wk-btn" href="' + url + '" target="_blank" rel="noopener">Live preview</a>' : "") +
      (p.caseStudy ? '<a class="wk-btn line" href="' + p.caseStudy + '" target="_blank" rel="noopener">Case study</a>' : "") + "</div>");
  }
  function videoTag(src, poster, label) {
    const v = el("video");
    v.src = src; v.poster = poster || ""; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("aria-label", label);
    v.onclick = function () { v.paused ? v.play() : v.pause(); };
    return v;
  }
  function browser(p) {
    const win = el("div", "wk-win", '<div class="wk-bar"><i></i><i></i><i></i><span></span></div><div class="wk-screen"></div>');
    if (p) fill(win.querySelector(".wk-screen"), p);
    return win;
  }
  function fill(screen, p) {
    if (p.video) screen.append(videoTag(p.video, p.shots[0], p.name + " website recording"));
    else p.shots.forEach(function (src, i) {
      const img = el("img", i ? "" : "on");
      img.src = src; img.alt = p.name + " website, screen " + (i + 1); img.loading = "lazy";
      screen.append(img);
    });
  }
  // ek category = ek section, andar sticky stage, uske andar heading + body
  function category(root, cls, no, plain, accent, note) {
    const section = el("section", "wk-cat " + cls), stage = el("div", "wk-stage"), inner = el("div", "sel-in"), body = el("div", "wk-body");
    inner.append(SEL.head("l2", no, plain, accent, note), body);
    stage.append(inner);
    section.append(stage);
    root.append(section);
    return { section: section, stage: stage, body: body };
  }
  // pinned section: height items ki tadaad ke hisaab se, draw(p) scroll ke saath chalta hai
  function pin(c, screens, draw) {
    c.section.style.height = screens * 100 + "vh";
    c.section.classList.add("pinned");
    c.section.dataset.pin = "1";      // selected.js is se pinned section pehchanta hai
    c.stage.dataset.stage = "1";
    pins.push({ section: c.section, draw: draw });
  }

  // 1. Web: "printing press". Kaale kamre mein lohe ke rollers par akhbaar jaisa paper chalta hai,
  //    har website uska ek safha hai. Scroll karne se paper aage barhta hai.
  //    Naya project list mein add karo, uska safha khud ban jata hai.
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const PW = 900, K = 1.8;                       // paper ki chorai, aur tasveer ki sharpness
  const R = 70, LB = 620, LF = 460, LD = 1000;    // roller, peeche khara hissa, seedha hissa, aage latakta hissa
  const ARC = R * Math.PI / 2;
  const FRONT = LB + ARC + LF + ARC;             // aage wala khara hissa kahan se shuru hota hai
  const PAGE = 1180, HEAD = 1000, SHOT_Y = 330, SHOT_H = 430;  // har safhe ki lambai, pehla safha, screenshot kahan
  const LEAF = LD, STRIPS = 16;              // hawa mein udne wala pehla safha (roller mein jaane se pehle)
  const INKS = ["#1f9fd6", "#d64f8a", "#e9b71c", "#27418f", "#2f8a55", "#b4432f"];
  let press = null, box = null, boxShots = [], boxAt = 0;

  // ---- project dekhne wali khirki ----
  function show(n) {
    const screen = box.querySelector(".wk-screen"), item = (boxAt = (n + boxShots.length) % boxShots.length, boxShots[boxAt]);
    screen.textContent = "";
    if (item.video) {
      const v = videoTag(item.video, item.poster, item.label);
      v.controls = true; v.autoplay = true;
      screen.append(v);
    } else {
      const img = el("img", "on");
      img.src = item.src; img.alt = item.label;
      screen.append(img);
    }
    box.querySelector(".wk-count").textContent = (boxAt + 1) + " / " + boxShots.length;
    box.querySelector(".wk-pager").hidden = boxShots.length < 2;
  }
  function openProject(p, i, total) {
    if (!box) {
      box = el("dialog", "wk-view");
      document.body.append(box);
      box.addEventListener("click", function (e) {
        const go = e.target.dataset.go;
        if (e.target === box || go === "0") box.close();
        else if (go) show(boxAt + Number(go));
      });
      box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") show(boxAt + 1);
        if (e.key === "ArrowLeft") show(boxAt - 1);
      });
      box.addEventListener("close", function () { box.textContent = ""; document.documentElement.style.overflow = ""; });
    }
    box.textContent = "";
    const inner = el("div", "wk-viewin sel"), win = browser(), close = el("button", "wk-close", "Close");
    close.type = "button"; close.dataset.go = "0";
    win.querySelector("span").textContent = p.name;
    inner.append(close, win, el("div", "wk-pager", '<button type="button" data-go="-1">Previous</button><span class="wk-count"></span><button type="button" data-go="1">Next</button>'), info(p, i, total));
    box.append(inner);
    box.setAttribute("aria-label", p.name);
    boxShots = p.video ? [{ video: p.video, poster: p.shots[0], label: p.name + " website recording" }]
      : p.shots.map(function (src, k) { return { src: src, label: p.name + " website, screen " + (k + 1) }; });
    show(0);
    box.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  // ---- paper par chhapai (ek lamba canvas) ----
  function print(list, pics) {
    const total = HEAD + list.length * PAGE + 1500;
    const c = document.createElement("canvas");
    c.width = PW * K; c.height = total * K;
    const g = c.getContext("2d");
    g.scale(K, K);
    g.fillStyle = "#f1ede3"; g.fillRect(0, 0, PW, total);
    const serif = "'Instrument Serif', Georgia, serif";
    function text(str, x, y, size, font, color, max, align) {
      g.font = (font || "400 {s}px " + serif).replace("{s}", size);
      g.fillStyle = color || "#14100d"; g.textAlign = align || "left"; g.textBaseline = "alphabetic";
      g.fillText(str, x, y, max);
    }
    function wrap(str, x, y, width, line, size, font) {
      g.font = font.replace("{s}", size);
      let row = "";
      str.split(" ").forEach(function (word) {
        if (row && g.measureText(row + " " + word).width > width) { text(row, x, y, size, font); y += line; row = word; }
        else row += (row ? " " : "") + word;
      });
      text(row, x, y, size, font);
      return y;
    }
    const rule = function (y, h) { g.fillStyle = "#14100d"; g.fillRect(40, y, PW - 80, h || 2); };
    function bar(y, label) {
      INKS.forEach(function (ink, k) { g.fillStyle = ink; g.fillRect(40 + k * 46, y, 46, 16); });
      text(label, PW - 40, y + 14, 18, "600 {s}px 'Poppins', sans-serif", "#14100d", 500, "right");
      g.save(); g.setLineDash([9, 8]); g.strokeStyle = "#14100d88"; g.beginPath(); g.moveTo(40, y + 30); g.lineTo(PW - 40, y + 30); g.stroke(); g.restore();
    }
    function picture(img, x, y, w, h, name) {
      g.fillStyle = "#14100d"; g.fillRect(x - 3, y - 3, w + 6, h + 6);
      if (img && img.naturalWidth) {
        const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), sw = w / k, sh = h / k;
        g.drawImage(img, (img.naturalWidth - sw) / 2, 0, sw, sh, x, y, w, h);
      } else {
        g.fillStyle = "#d8d3c6"; g.fillRect(x, y, w, h);
        text(name, x + w / 2, y + h / 2 + 10, Math.min(34, w / 9), null, "#14100d99", w - 20, "center");
      }
    }
    // pehla safha: naam ka masthead
    bar(60, "Edition No. 1");
    text("Aqsa Ghafoor", PW / 2, 280, 200, null, null, PW - 80, "center");
    rule(320, 6);
    text("Websites I have built", PW / 2, 420, 76, null, null, PW - 80, "center");
    rule(460, 2);
    list.forEach(function (p, i) {
      g.fillStyle = INKS[i % INKS.length]; g.fillRect(60, 520 + i * 86, 34, 34);
      text(p.name, 118, 550 + i * 86, 52, null, null, 560);
      text("Page " + (i + 2), PW - 60, 548 + i * 86, 24, "500 {s}px 'Poppins', sans-serif", null, 160, "right");
    });
    // har website ka safha
    list.forEach(function (p, i) {
      const y = HEAD + i * PAGE, shots = pics[i];
      bar(y + 30, "Page " + (i + 2) + " — " + p.name);
      g.fillStyle = "#14100d"; g.fillRect(40, y + 90, PW - 80, 200);
      text(p.name, PW / 2, y + 232, 150, null, "#ebe7dd", PW - 140, "center");
      picture(shots[0], 40, y + SHOT_Y, PW - 80, SHOT_H, p.name);
      const ty = wrap(p.text, 40, y + SHOT_Y + SHOT_H + 58, PW - 80, 46, 40, "400 {s}px " + serif);
      text(p.tech, 40, ty + 42, 20, "600 {s}px 'Poppins', sans-serif", INKS[i % INKS.length], PW - 80);
      p.shots.slice(1, 3).forEach(function (_, k) {
        picture(shots[k + 1], 40 + k * 420, y + 920, 400, 210, p.name);
      });
    });
    const end = HEAD + list.length * PAGE;
    bar(end + 30, "Last page");
    text("Your site", PW / 2, end + 320, 210, null, null, PW - 80, "center");
    text("could be on the next page.", PW / 2, end + 420, 70, null, null, PW - 80, "center");
    rule(end + 480, 6);
    return c;
  }

  // ---- 3D scene ----
  function pieces(world) {
    const out = [];
    function add(s, len, y, z, angle, shade) {
      const c = el("canvas", "pr-sheet");
      c.width = PW * K; c.height = Math.ceil(len * K) + 1;
      c.style.width = PW + "px"; c.style.height = c.height / K + "px";
      c.style.transform = "translate3d(" + -PW / 2 + "px," + (y - c.height / K / 2).toFixed(2) + "px," + z.toFixed(2) + "px) rotateX(" + angle.toFixed(2) + "deg)";
      world.append(c);
      out.push({ g: c.getContext("2d"), c: c, s: s, shade: shade });
    }
    add(0, LB, -R - LB / 2, -LF / 2 - R, 0, 0.16);
    const N = 9, step = ARC / N;
    for (let i = 0; i < N; i++) {          // peeche wala mor
      const a = (i + 0.5) / N * Math.PI / 2;
      add(LB + i * step, step, -R + R * Math.sin(a), -LF / 2 - R * Math.cos(a), a * 180 / Math.PI, 0.16 + 0.28 * Math.sin(a * 2) - 0.1 * Math.sin(a));
    }
    add(LB + ARC, LF, 0, 0, 90, 0.04);
    for (let i = 0; i < N; i++) {          // aage wala mor
      const a = (i + 0.5) / N * Math.PI / 2;
      add(LB + ARC + LF + i * step, step, R - R * Math.cos(a), LF / 2 + R * Math.sin(a), 90 - a * 180 / Math.PI, 0.04 + 0.1 * (i / N) - 0.12 * Math.sin(a * 2));
    }
    add(FRONT, LD, R + LD / 2, LF / 2 + R, 0, 0.12);
    return out;
  }
  function roller(world, y, z, r) {
    const N = 18, side = 2 * r * Math.tan(Math.PI / N) + 1, len = PW + 130;
    for (let i = 0; i < N; i++) {
      const a = i / N * 360, f = el("div", "pr-steel");
      const lit = Math.max(0, Math.cos((a - 45) * Math.PI / 180));
      f.style.cssText = "width:" + len + "px;height:" + side + "px;filter:brightness(" + (0.35 + lit * lit * 1.5).toFixed(2) + ");transform:translate3d(" + -len / 2 + "px," + (y - side / 2) + "px," + z + "px) rotateX(" + a + "deg) translateZ(" + r + "px)";
      world.append(f);
    }
    [-1, 1].forEach(function (s) {
      const cap = el("div", "pr-cap");
      cap.style.cssText = "width:" + 2 * r + "px;height:" + 2 * r + "px;transform:translate3d(" + (s * len / 2 - r) + "px," + (y - r) + "px," + z + "px) rotateY(90deg)";
      world.append(cap);
    });
  }

  function web(list) {
    press = null;
    if (!list.length) return;
    if (!SEL.motion()) {                               // motion band ho to seedhi list
      const count = list.length + (list.length === 1 ? " project" : " projects");
      const c = category(webRoot, "wk-web", "01", "Web", "Development", count);
      list.forEach(function (p, i) {
        const item = el("article", "wk-item");
        item.append(browser(p), info(p, i, list.length));
        item.querySelector(".wk-screen").onclick = function () { openProject(p, i, list.length); };
        c.body.append(item);
      });
      return;
    }
    const section = el("section", "wk-cat wk-web"), run = el("div", "pr-run"), stage = el("div", "pr-stage");
    const plan = story(list.length);
    run.style.height = 100 + plan.total * 36 + "vh";
    const word = el("span", "pr-word", "Websites");
    word.setAttribute("aria-hidden", "true");
    const title = SEL.title("Web", "Development");
    const view = el("div", "pr-view"), world = el("div", "pr-world"), shadow = el("i", "pr-shadow");
    view.setAttribute("aria-hidden", "true");
    view.append(world);
    const bar = el("div", "pr-bar",
      '<span class="pr-now"><i></i><span></span></span><span class="pr-ticks"></span>' +
      '<span class="pr-acts"><button type="button" class="pr-open">Open screens</button><a class="pr-live" target="_blank" rel="noopener">Live preview</a></span>');
    stage.append(word, shadow, view, title, bar);
    run.append(stage);
    section.append(run);
    webRoot.append(section);

    const sheets = pieces(world);
    roller(world, -R, -LF / 2, R - 14);
    roller(world, R, LF / 2, R - 3);
    const leaf = makeLeaf(world);

    const pics = list.map(function (p) { return p.shots.slice(0, 3).map(function () { return new Image(); }); });
    press = { run: run, stage: stage, view: view, world: world, sheets: sheets, leaf: leaf, title: title, word: word, shadow: shadow, list: list, bar: bar, paper: null, t: null, feed: 0, now: -1, story: plan };
    const mine = press;
    let pending = 0;
    function reprint() {
      clearTimeout(pending);
      pending = setTimeout(function () { mine.paper = print(list, pics); printLeaf(mine); mine.t = null; request(); }, 60);
    }
    list.forEach(function (p, i) {
      pics[i].forEach(function (img, k) { img.onload = img.onerror = reprint; img.src = p.shots[k]; });
      const tick = el("button");
      tick.type = "button";
      tick.setAttribute("aria-label", "Show " + p.name);
      tick.onclick = function () {
        const top = run.getBoundingClientRect().top + scrollY;
        scrollTo({ top: top + (run.offsetHeight - stage.offsetHeight) * plan.ticks[i] / plan.total, behavior: "smooth" });
      };
      bar.querySelector(".pr-ticks").append(tick);
    });
    function open() { const i = Math.max(0, mine.now); openProject(list[i], i, list.length); }
    bar.querySelector(".pr-open").onclick = open;
    view.onclick = function () { if (mine.feed > 0.95) open(); };
    mine.paper = print(list, pics);
    printLeaf(mine);
    if (document.fonts) Promise.all(["400 40px 'Instrument Serif'", "600 20px 'Poppins'", "500 20px 'Poppins'"].map(function (f) { return document.fonts.load(f); })).then(reprint, reprint);
  }

  // hawa wala safha: patli pattiyon se bana, taake lehra sake
  function makeLeaf(world) {
    const out = [], len = LEAF / STRIPS;
    for (let i = 0; i < STRIPS; i++) {
      const c = el("canvas", "pr-sheet");
      c.width = PW * K; c.height = Math.ceil(len * K) + 2;
      c.style.width = PW + "px"; c.style.height = c.height / K + "px";
      world.append(c);
      out.push(c);
    }
    return out;
  }
  function printLeaf(P) {
    P.leaf.forEach(function (c, i) {
      const g = c.getContext("2d");
      g.drawImage(P.paper, 0, i * LEAF / STRIPS * K, c.width, c.height, 0, 0, c.width, c.height);
      g.fillStyle = "rgba(20,16,13,.16)"; g.fillRect(0, 0, 3, c.height); g.fillRect(c.width - 3, 0, 3, c.height);
      if (!i) g.fillRect(0, 0, c.width, 3);
      if (i === STRIPS - 1) g.fillRect(0, c.height - 4, c.width, 4);
    });
  }
  // wave = kitna lehrata hai (radian), turn = ghumao (degree), lift = upar neeche
  function placeLeaf(P, wave, phase, turn, lift, alpha) {
    const len = LEAF / STRIPS, pts = [];
    let y = 0, z = 0;
    for (let i = 0; i < STRIPS; i++) {
      const a = wave * Math.sin(i / STRIPS * Math.PI * 1.7 + phase);
      pts.push({ a: a, y: y + Math.cos(a) * len / 2, z: z + Math.sin(a) * len / 2 });
      y += Math.cos(a) * len; z += Math.sin(a) * len;
    }
    const cy = R + LEAF / 2 + lift, cz = LF / 2 + R;
    const base = "translate3d(0," + cy.toFixed(1) + "px," + cz + "px) rotateZ(" + turn[2].toFixed(2) + "deg) rotateY(" + turn[1].toFixed(2) + "deg) rotateX(" + turn[0].toFixed(2) + "deg) ";
    P.leaf.forEach(function (c, i) {
      const p = pts[i], h = c.height / K;
      c.style.visibility = alpha > 0.01 ? "visible" : "hidden";
      c.style.opacity = alpha.toFixed(3);
      c.style.transform = base + "translate3d(" + -PW / 2 + "px," + (p.y - y / 2 - h / 2).toFixed(2) + "px," + (p.z - z / 2).toFixed(2) + "px) rotateX(" + (p.a * 180 / Math.PI).toFixed(2) + "deg)";
      c.style.filter = "brightness(" + (1 - 0.085 * (1 - Math.min(1, wave * 6)) + p.a * 0.32).toFixed(3) + ")";
    });
  }

  // Scroll ki kahani (waqt ki ikaiyon mein):
  //   0 - ZOOM: heading qareeb aata hai    ZOOM - FEED: safha hawa mein
  //   FEED - PRESS: safha roller ke paas    PRESS ke baad: roller content deta hai
  const ZOOM = 1.6, FEED = 3.4, PRESS = 4.7, EXIT = 1.5;
  function story(n) {
    const keys = [{ t: 0, off: -FRONT, page: 0 }], ticks = [];
    let t = 0;
    function to(dur, off, page) { t += dur; keys.push({ t: t, off: off, page: page }); }
    to(PRESS, -FRONT, 0);
    to(1.2, -FRONT + 620, 0); to(0.3, -FRONT + 620, 0);      // safha roller mein chadhta hai
    for (let k = 0; k < n; k++) {
      const off = HEAD + k * PAGE + SHOT_Y + SHOT_H / 2 - FRONT - 225;
      to(1, off, k); ticks.push(t + 0.25); to(0.55, off, k);
    }
    to(EXIT, keys[keys.length - 1].off + 520, n - 1);     // aakhir: press door ja kar ghul jata hai
    return { keys: keys, ticks: ticks, total: t };
  }
  function mix(a, b, f) { return a + (b - a) * f; }
  function smooth(f) { f = clamp(f); return f * f * (3 - 2 * f); }

  // har frame: heading, safha, paper, camera
  let running = false;
  function roll() {
    running = false;
    const P = press;
    if (!P || !P.paper) return;
    const box2 = P.run.getBoundingClientRect();
    if (box2.top > innerHeight || box2.bottom < 0) return;
    const W = P.stage.clientWidth, H = P.stage.clientHeight, n = P.list.length;
    const progress = clamp(-box2.top / Math.max(1, P.run.offsetHeight - H));
    const goal = progress * P.story.total;
    if (P.t === null) P.t = goal;
    P.t += (goal - P.t) * 0.14;
    if (Math.abs(goal - P.t) < 0.003) P.t = goal;
    const time = P.t, keys = P.story.keys;

    const z = clamp(time / ZOOM), appear = smooth((z - 0.4) / 0.6);
    const air = clamp((time - ZOOM) / (FEED - ZOOM)), feed = smooth((time - FEED) / (PRESS - FEED));
    P.feed = feed;
    SEL.reveal(P.title, clamp((innerHeight - box2.top) / innerHeight));
    SEL.zoom(P.title, z);
    const out = smooth((time - (P.story.total - EXIT)) / EXIT);

    let j = 0;
    while (j < keys.length - 2 && keys[j + 1].t < time) j++;
    const a = keys[j], b = keys[j + 1];
    const f = smooth((time - a.t) / (b.t - a.t));
    const off = mix(a.off, b.off, f), inPress = feed >= 0.999;

    P.sheets.forEach(function (sh, i) {
      sh.c.style.visibility = inPress ? "visible" : "hidden";
      if (!inPress) return;
      const g = sh.g, w = sh.c.width, h = sh.c.height, sy = (sh.s + off) * K;
      g.clearRect(0, 0, w, h);
      const top = Math.max(0, sy), bottom = Math.min(P.paper.height, sy + h);
      if (bottom <= top) return;                               // yahan abhi paper pahuncha hi nahi
      const at = top - sy, size = bottom - top;
      g.drawImage(P.paper, 0, top, w, size, 0, at, w, size);
      g.fillStyle = sh.shade > 0 ? "rgba(20,16,13," + (sh.shade * 0.7).toFixed(3) + ")" : "rgba(255,250,235," + (-sh.shade).toFixed(3) + ")";
      g.fillRect(0, at, w, size);
      g.fillStyle = "rgba(20,16,13,.16)"; g.fillRect(0, at, 3, size); g.fillRect(w - 3, at, 3, size);   // paper ke kinare
      if (!i) {                                                // peeche wala paper upar ja kar ghul jata hai
        const fade = g.createLinearGradient(0, 0, 0, h);
        fade.addColorStop(0, "#000"); fade.addColorStop(0.7, "#000"); fade.addColorStop(0.97, "rgba(0,0,0,0)");
        g.globalCompositeOperation = "destination-out";
        g.fillStyle = fade; g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "source-over";
      }
    });

    // hawa mein safha: lehrata, ghoomta, upar neeche hota; phir seedha ho kar roller ke saamne aa jata hai
    const loose = 1 - feed;
    const lift = Math.sin(air * Math.PI * 2.2) * 60 * loose;
    placeLeaf(P, (0.05 + 0.17 * Math.sin(air * Math.PI)) * loose, air * 7,
      [Math.cos(air * Math.PI * 1.6) * 16 * loose, Math.sin(air * Math.PI * 2) * 30 * loose, Math.sin(air * Math.PI * 1.3 + 0.5) * -9 * loose],
      lift, inPress ? 0 : appear);

    // camera: pehle safha beech mein chhota, phir press ka tircha manzar
    const small = W <= 800, swing = Math.sin(clamp((time - PRESS) / (P.story.total - PRESS)) * Math.PI * n * 0.9);
    const sf = Math.min(H * 0.56 / LEAF, W * 0.6 / PW) * mix(0.3, 1, appear);
    const far = small ? W / 1010 : Math.min(W / 1750, H / 1150);
    const scale = mix(sf, far, feed) * (1 - 0.45 * out);
    const yaw = mix(0, (small ? -12 : -25) + swing * (small ? 4 : 8), feed);
    const pitch = mix(0, -17 + swing * 3, feed);
    const tx = mix(0, small ? 0 : W * 0.06, feed), ty = mix(0, -H * (small ? 0.03 : 0.11), feed) - H * 0.22 * out;
    const cy = mix(R + LEAF / 2, 110, feed), cz = mix(LF / 2 + R, 60, feed);
    P.world.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) scale3d(" + scale + "," + scale + "," + scale + ") rotateX(" + pitch.toFixed(2) + "deg) rotateY(" + yaw.toFixed(2) + "deg) translate3d(0," + (-cy).toFixed(1) + "px," + (-cz).toFixed(1) + "px)";
    P.stage.style.setProperty("--roll", clamp(feed * 1.2 - 0.1).toFixed(3));
    const gone = (1 - clamp(out * 1.15)).toFixed(3);
    P.view.style.opacity = gone;
    P.view.style.pointerEvents = out > 0.4 ? "none" : "";
    P.word.style.opacity = (clamp(feed * 1.2 - 0.1) * gone).toFixed(3);
    P.shadow.style.opacity = (appear * loose).toFixed(3);
    P.shadow.style.transform = "translate(-50%,0) scale(" + (1 - lift / 400).toFixed(3) + ")";
    P.bar.classList.toggle("on", time > PRESS + 0.6 && out < 0.3);

    const now = f < 0.5 ? a.page : b.page;
    if (now !== P.now) {
      P.now = now;
      const p = P.list[now], live = P.bar.querySelector(".pr-live"), url = p.live || (location.protocol === "file:" ? p.local : "");
      P.bar.querySelector(".pr-now span").textContent = p.name;
      P.bar.querySelector(".pr-now i").style.background = INKS[now % INKS.length];
      live.hidden = !url;
      if (url) live.href = url;
      Array.from(P.bar.querySelector(".pr-ticks").children).forEach(function (b, k2) { b.setAttribute("aria-current", k2 === now); });
    }
    if (P.t !== goal) rollSoon();
  }
  function rollSoon() { if (!running) { running = true; requestAnimationFrame(roll); } }

  // 2. Automation (abhi khali): nodes aur lines ek ek karke, aakhir mein screenshot
  function automation(list) {
    list.forEach(function (p, n) {
      const c = category(webRoot, "wk-auto", "", "AI", "Automation", "");
      const flow = el("div", "wk-flow");
      p.steps.forEach(function (step, i) {
        if (i) flow.append(el("i"));
        flow.append(el("b", "", step));
      });
      const result = el("figure", "wk-result", '<img src="' + p.shot + '" alt="' + p.name + ' screenshot"><figcaption><h4 class="wk-name">' + p.name + "</h4><p>" + p.text + "</p><small>" + p.tech + "</small></figcaption>");
      c.body.append(flow, result);
      if (desk.matches) pin(c, 2, function (q) {
        Array.from(flow.children).forEach(function (part, i) { part.classList.toggle("on", q * 1.5 * flow.children.length >= i + 0.3); });
        result.classList.toggle("on", q > 0.68);
      });
    });
  }

  // 3. Video Editing: Web Development jaisa bara zoom heading, phir YouTube player.
  // Video add karna ho to WORK.video mein ek line: { name: "Naam", text: "Chhoti line", youtube: "https://youtu.be/XXXXXXXXXXX" }
  function ytId(url) {
    const m = /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/.exec(url || "");
    return m ? m[1] : "";
  }
  function video(list) {
    if (!videoRoot) return;
    const clips = list.map(function (c) {
      const link = c.youtube || "", id = ytId(link), short = /\/shorts\//.test(link) || !!c.vertical;
      return { name: c.name || "", text: c.text || "", id: id, src: c.src || "", short: short,
        poster: c.poster || (id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : ""),
        watch: id ? (short ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + id : "" };
    }).filter(function (c) { return c.id || c.src; });

    const zoomed = SEL.motion();
    const section = el("section", "wk-cat wk-video" + (zoomed ? " zm" : ""));
    let holder = section, title = null;
    if (zoomed) {
      holder = el("div", "zm-stage");
      title = SEL.title("Video", "Editing");
      holder.append(title);
      section.append(holder);
    } else {
      const inner = el("div", "sel-in");
      inner.append(SEL.head("l2", "03", "Video", "Editing", clips.length ? clips.length + (clips.length === 1 ? " clip" : " clips") : ""));
      section.append(inner);
    }

    const vd = el("div", "vd"), word = el("span", "vd-word", "Videos"), frame = el("div", "vd-frame"), cap = el("div", "sel-cap vd-cap"), strip = el("div", "wk-strip");
    word.setAttribute("aria-hidden", "true");
    vd.append(word, frame, cap);
    holder.append(vd);
    videoRoot.append(section);

    function start(c) {
      if (c.id) {
        if (location.protocol === "file:") { window.open(c.watch, "_blank", "noopener"); return; }   // computer se kholne par YouTube embed nahi chalta
        const f = el("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + c.id + "?autoplay=1&rel=0&playsinline=1";
        f.title = c.name; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
        frame.textContent = ""; frame.append(f);
      } else {
        const v = el("video");
        v.src = c.src; v.poster = c.poster; v.controls = true; v.playsInline = true;
        frame.textContent = ""; frame.append(v);
        v.play().catch(function () {});
      }
    }
    function show(i, go) {
      const c = clips[i];
      frame.textContent = "";
      frame.classList.toggle("vert", c.short);
      const b = el("button", "vd-poster", (c.poster ? '<img alt="" src="' + c.poster + '">' : "") + '<i class="vd-play" aria-hidden="true"></i>');
      b.type = "button"; b.setAttribute("aria-label", "Play " + c.name);
      b.onclick = function () { start(c); };
      frame.append(b);
      cap.innerHTML = "<b>" + c.name + "</b><span>" + c.text + "</span>";
      Array.from(strip.children).forEach(function (s, k) { s.setAttribute("aria-pressed", k === i); });
      if (go) start(c);
    }
    if (clips.length) {
      clips.forEach(function (c, i) {
        const b = el("button", "", (c.poster ? '<img src="' + c.poster + '" alt="" loading="lazy">' : "") + "<span>" + c.name + "</span>");
        b.type = "button";
        b.onclick = function () { show(i, true); };
        strip.append(b);
      });
      if (clips.length > 1) vd.append(strip);
      show(0, false);
    } else {
      frame.classList.add("empty");
      frame.append(el("p", "vd-empty", "New edits are on the way."));
    }

    if (zoomed) pins.push({ section: section, draw: function (q, box) {
      const z = clamp(q / 0.62), t = clamp((z - 0.4) / 0.6), k = t * t * (3 - 2 * t);
      SEL.reveal(title, clamp((innerHeight - box.top) / innerHeight));
      SEL.zoom(title, z);
      vd.style.transform = k < 1 ? "scale(" + (0.25 + 0.75 * k).toFixed(3) + ")" : "none";
      vd.style.opacity = k.toFixed(3);
      vd.style.visibility = k > 0.01 ? "visible" : "hidden";
      vd.style.pointerEvents = k > 0.9 ? "auto" : "none";
    } });
  }

  const bold = document.createElement("link");       // bare headings ka font (Services wala)
  bold.rel = "stylesheet"; bold.href = "https://fonts.googleapis.com/css2?family=Anton&display=swap";
  document.head.append(bold);
  const font = document.createElement("link");
  font.rel = "stylesheet"; font.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif&display=swap";
  font.onload = function () { dispatchEvent(new Event("press:font")); };
  document.head.append(font);

  function build() {
    webRoot.textContent = "";
    if (videoRoot) videoRoot.textContent = "";
    pins = [];
    web(WORK.web); automation(WORK.automation);   // Videos ab reels.js ke ring mein hain (WORK.video ki list wahi padhta hai)
    SEL.bullet("web", WORK.web.length > 0);
    SEL.bullet("video", !!videoRoot);
    request();
    SEL.changed();
  }
  let waiting = false;
  function update() {
    waiting = false;
    rollSoon();
    pins.forEach(function (item) {
      const box = item.section.getBoundingClientRect();
      if (box.top > innerHeight * 1.5 || box.bottom < -innerHeight) return;
      item.draw(clamp(-box.top / Math.max(1, box.height - innerHeight)), box);
    });
  }
  function request() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }

  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  desk.addEventListener("change", build);
  calm.addEventListener("change", build);
  addEventListener("load", request);
  build();
})();