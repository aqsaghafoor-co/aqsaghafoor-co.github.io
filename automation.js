// ===== AI Automation: zoom heading -> peela "Automation" -> content daayen se baayen =====
// reels.js ke BAAD load karein. Data: automation-data.js
// Har project: asli screenshot + uske upar rangeen label card (sirf naam), hover par screenshot ke tukde nikalte hain,
// "turn the page" se agla screenshot page ki tarah palatta hai, click par usi page par lightbox (zoom in / zoom out).
(function () {
  const footer = document.querySelector(".ft-run");
  if (typeof SEL === "undefined" || !footer) return;
  const DIR = "work/automation/", moving = SEL.motion(), clamp = SEL.clamp;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchOnly = matchMedia("(hover: none)").matches;
  const EASE = "cubic-bezier(.16,1,.3,1)";

  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Anton&display=swap";
  document.head.append(font);

  const style = document.createElement("style");
  style.textContent = `
.au.sel{position:relative;padding:0;z-index:2}
.au-stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.au-word{position:absolute;top:50%;left:50%;translate:-50% -50%;font:700 clamp(4rem,17vw,16rem)/1 'Inter Tight','Poppins',sans-serif;letter-spacing:-.04em;color:#f5c530;filter:blur(7px);user-select:none;white-space:nowrap;opacity:0}
.au-panel{position:absolute;inset:0;display:flex;align-items:center;overflow:hidden}
.au-track{--th:min(76vh,700px);display:flex;height:var(--th);width:max-content;will-change:transform}
.au-ch{flex:none;width:min(1240px,94vw);height:100%;display:grid;grid-template-columns:.8fr 2fr .8fr;gap:2vw;align-items:center;padding:0 3vw;color:#2b2a27}
.au-txt small{font:400 .75rem 'DM Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6d6964}
.au-txt h3{margin:10px 0 12px;font:400 clamp(1.8rem,3.2vw,3rem)/1.05 'Instrument Serif',Georgia,serif}
.au-txt p{max-width:24ch;font:400 clamp(1rem,1.3vw,1.2rem)/1.4 'Instrument Serif',Georgia,serif;color:#3d3a35}

/* screenshot frame: container, taake tukde aur card frame ke hisaab se naapen */
.au-pics{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;min-width:0}
.au-shot{position:relative;width:100%;height:calc(var(--th)*.7);container-type:size}
.au-open{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:inherit;cursor:zoom-in;-webkit-tap-highlight-color:transparent}
.au-open:focus-visible{outline:2px solid #14100d;outline-offset:6px;border-radius:8px}
.au-sheet{position:absolute;inset:0;display:grid;place-items:center}
.au-art{position:relative;display:block;transform-origin:0 50%;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.au-img{display:block;max-width:100cqw;max-height:100cqh;width:auto;height:auto;border-radius:6px;box-shadow:0 0 0 1px #14100d1a,0 24px 40px -26px #14100dbb}

/* hover par screenshot ke tukde: apni jagah se nikalte hain */
.au-pc{position:absolute;opacity:0;pointer-events:none;background-repeat:no-repeat;border-radius:2px;
  transition:opacity .15s var(--d),translate .85s cubic-bezier(.34,1.5,.5,1) var(--d),rotate .85s cubic-bezier(.34,1.5,.5,1) var(--d),box-shadow .45s var(--d),border-radius .45s var(--d)}
.au-ch.hov .au-pc{opacity:1;translate:var(--dx) var(--dy);rotate:var(--rt);border-radius:7px;box-shadow:0 0 0 3px #fffdf8,0 18px 24px -12px #14100d8c}

/* label card: screenshot ke barabar (1:1 nahi), shuru mein usay poora dhaanpta hai; screenshot neeche se nikalta hai */
.au-sheet{z-index:1}
.au-card{position:absolute;left:var(--cl,0px);top:var(--ct,0px);width:var(--aw,0px);height:var(--ah,0px);z-index:5;display:grid;place-items:center;padding:0;border-radius:6px;background:var(--c);color:var(--f);container-type:inline-size;pointer-events:none;
  box-shadow:0 24px 40px -26px #14100dbb;opacity:0;translate:0 0;rotate:0deg;transform-origin:0 100%}
.au-card.set{opacity:1}
.au-card.anim{transition:translate .9s ${EASE},rotate .8s cubic-bezier(.34,1.56,.64,1),z-index 0s .38s}
.au-card b{font:400 17cqw/1 'Anton','Impact','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.01em;text-align:center}
.au-ch.out .au-card{z-index:0;translate:calc(var(--aw,0px)*-.025) calc(var(--ah,0px)*-.045);rotate:var(--cr,0deg)}
.au-ch.out .au-sheet{animation:au-pull 1s cubic-bezier(.45,0,.2,1) forwards}
.au-ch:not(.out) .au-sheet{animation:au-push .85s cubic-bezier(.45,0,.2,1)}
.au-ch.out .au-sheet.fin{animation:none;translate:calc(var(--aw,0px)*.025) calc(var(--ah,0px)*.04)}
@keyframes au-pull{0%{translate:0 0}38%{translate:calc(var(--aw,0px)*.2) calc(var(--ah,0px)*.1)}100%{translate:calc(var(--aw,0px)*.025) calc(var(--ah,0px)*.04)}}
@keyframes au-push{0%{translate:calc(var(--aw,0px)*.025) calc(var(--ah,0px)*.04)}38%{translate:calc(var(--aw,0px)*.2) calc(var(--ah,0px)*.1)}100%{translate:0 0}}

/* haath se likha note, chalk arrow, page palatne ka button */
.au-hand{display:flex;flex-direction:column;align-items:flex-start;gap:4px;font:700 clamp(1.15rem,1.7vw,1.55rem)/1.2 var(--hand,'Gaegu','Segoe Script',cursive);color:#1d2230;rotate:-2deg}
.au-hand span,.au-hand em,.au-turn span,.au-count{-webkit-mask-image:var(--crayon);mask-image:var(--crayon);-webkit-mask-size:150px;mask-size:150px}
.au-hand em{font-style:normal;color:#b4432f}
.au-arr{display:block;width:clamp(70px,7vw,100px);height:auto;margin-left:6px;fill:none;stroke:#b4432f;stroke-linecap:round;stroke-linejoin:round;-webkit-mask-image:var(--crayon);mask-image:var(--crayon);-webkit-mask-size:150px;mask-size:150px;transition:translate .6s cubic-bezier(.34,1.56,.64,1)}
.au-arr path{stroke-width:1.7;stroke-dasharray:1;stroke-dashoffset:0}
.au-arr .b{stroke-width:1;opacity:.55}
.au-ch.hov .au-arr{translate:-8px -3px}
.au-ch.hov .au-arr path{animation:au-draw .95s cubic-bezier(.5,0,.2,1) both}
.au-ch.hov .au-arr .b{animation-delay:.12s}
@keyframes au-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.au-ctl{display:flex;align-items:center;justify-content:center;gap:16px;font:700 clamp(1.05rem,1.4vw,1.3rem)/1 var(--hand,'Gaegu','Segoe Script',cursive);color:#1d2230}
.au-turn{display:inline-flex;align-items:center;gap:8px;padding:6px 4px;border:0;background:none;color:#b4432f;font:inherit;cursor:pointer}
.au-turn svg{width:40px;height:auto;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:translate .4s cubic-bezier(.34,1.56,.64,1)}
.au-turn:hover svg,.au-turn:focus-visible svg{translate:6px 0}
.au-turn:focus-visible{outline:2px solid #14100d;outline-offset:3px;border-radius:6px}
.au-count{color:#6d6964}
.au-mark{position:absolute;left:0;width:1px;height:1px;pointer-events:none}

/* lightbox: usi page par, peeche ki website halki dim */
dialog.au-lb{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;color:#fffdf8;overflow:hidden;touch-action:none}
dialog.au-lb::backdrop{background:transparent}
.au-dim{position:absolute;inset:0;background:rgba(20,16,13,.5);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .5s}
.au-lb.on .au-dim{opacity:1}
.au-lbstage{position:absolute;inset:0}
.au-b{position:absolute;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 36px 90px -24px rgba(0,0,0,.6);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.au-b img,.au-b video{display:block;width:100%;height:100%;object-fit:contain;background:#fff}
.au-x,.au-nav,.au-cap{opacity:0;transition:opacity .4s .15s}
.au-lb.on .au-x,.au-lb.on .au-nav,.au-lb.on .au-cap{opacity:1}
.au-x{position:absolute;top:16px;right:18px;width:46px;height:46px;padding:0;border:0;background:none;color:inherit;cursor:pointer}
.au-x i{position:absolute;left:11px;right:11px;top:50%;height:1.5px;background:currentColor;border-radius:2px;rotate:45deg;transition:rotate .5s cubic-bezier(.34,1.56,.64,1)}
.au-x i+i{rotate:-45deg}
.au-x:hover i,.au-x:focus-visible i{rotate:135deg}.au-x:hover i+i,.au-x:focus-visible i+i{rotate:45deg}
.au-nav{position:absolute;top:50%;translate:0 -50%;width:64px;padding:12px;border:0;background:none;color:inherit;cursor:pointer}
.au-nav.pv{left:10px}.au-nav.nx{right:10px}
.au-nav svg{display:block;width:100%;height:auto;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:translate .4s cubic-bezier(.34,1.56,.64,1)}
.au-nav.nx svg{scale:-1 1}
.au-nav.pv:hover svg,.au-nav.pv:focus-visible svg{translate:-5px 0}.au-nav.nx:hover svg,.au-nav.nx:focus-visible svg{translate:5px 0}
.au-x:focus-visible,.au-nav:focus-visible{outline:2px solid #fffdf8;outline-offset:2px;border-radius:8px}
.au-cap{position:absolute;left:0;right:0;bottom:22px;margin:0;display:flex;justify-content:center;gap:14px;font:700 1.15rem/1 var(--hand,'Gaegu','Segoe Script',cursive);color:#fffdf8;pointer-events:none}
.au-cap small{font:400 .8rem 'DM Mono',monospace;letter-spacing:.06em;opacity:.75;align-self:center}

@media(max-width:800px){
  .au-track{--th:min(80vh,720px)}
  .au-ch{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;align-content:center;gap:10px;padding:14px 18px}
  .au-txt p{max-width:none}
  .au-shot{height:calc(var(--th)*.44)}
  .au-hand{flex-direction:row;align-items:center;flex-wrap:wrap;gap:4px 10px}
  .au-arr{width:56px;rotate:50deg}
  .au-nav{width:48px;top:auto;bottom:14px;translate:none}
  .au-nav.pv{left:12px}.au-nav.nx{right:12px}
  .au-cap{bottom:78px;flex-direction:column;align-items:center;gap:6px;font-size:1.05rem;padding:0 16px;text-align:center}
  .au-ch.hov .au-pc{translate:calc(var(--dx)*.5) var(--dy)}
}
@media(prefers-reduced-motion:reduce){.au-pc{display:none}.au-sheet{animation:none!important}.au-card.anim,.au-arr{transition:none}.au-ch.hov .au-arr path{animation:none}}
.au.still .au-stage{position:relative;height:auto;padding:90px 0}
.au.still .zm-title{position:relative;inset:auto}
.au.still .zm-title i{transform:none}
.au.still .au-word{position:relative;top:auto;left:auto;translate:none;display:block;text-align:center;opacity:1}
.au.still .au-panel{position:relative;inset:auto;overflow-x:auto}
.au.still .au-track{height:auto;min-height:520px}`;
  document.head.append(style);

  // ---- haath ke chalk arrows: har project ka alag, do patli lakeeren (thori tedhi, thora doharayi hui) ----
  const ARROWS = [
    { m: "M112 52C96 66 70 64 58 44C50 30 64 24 70 34C76 44 56 62 30 50C22 46 16 38 12 28", h: "M12 28L12.3 42M12 28L23.7 35.6" },
    { m: "M108 14C88 10 70 30 74 42C78 54 52 62 26 56C18 54 12 50 8 46", h: "M8 46L13.1 57.9M8 46L21.7 48.6" },
    { m: "M104 40C90 20 62 22 54 36C48 48 60 54 64 44C68 34 44 36 24 50", h: "M24 50L36.9 48.4M24 50L30.4 37.5" }
  ];
  function arrow(n) {
    const a = ARROWS[n % ARROWS.length];
    return '<svg class="au-arr" viewBox="0 0 120 70" aria-hidden="true"><path pathLength="1" d="' + a.m + '"/><path class="b" pathLength="1" transform="translate(1.6 1.2)" d="' + a.m + '"/><path pathLength="1" d="' + a.h + '"/></svg>';
  }
  const TURN = '<svg viewBox="0 0 44 20" aria-hidden="true"><path d="M3 11C14 8 26 12 40 9M40 9L32 3M40 9L31 15"/></svg>';
  const NAV = '<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M53 21C40 19 22 21 8 19M8 19L21 7M8 19L20 32"/></svg>';

  const DATA = window.AUTOMATIONS || [];
  const section = SEL.el("section", "sel au" + (moving ? "" : " still"));
  section.id = "automation";
  const stage = SEL.el("div", "au-stage");
  const title = SEL.title("AI", "Automation");
  const word = SEL.el("span", "au-word", "Automation");
  word.setAttribute("aria-hidden", "true");
  const panel = SEL.el("div", "au-panel");
  const track = SEL.el("div", "au-track");
  panel.append(track);
  stage.append(title, word, panel);
  section.append(stage);
  footer.before(section);          // video reels ke baad, contact se pehle

  // ---- har project ki halat ----
  const states = DATA.map(function (d, i) {
    const slides = d.items.map(function (it) { return { src: DIR + it[0], t: it[1], video: /\.mp4$/i.test(it[0]) }; });
    const pics = [];
    slides.forEach(function (s, n) { if (!s.video) pics.push(n); });
    const ch = SEL.el("article", "au-ch");
    ch.style.setProperty("--c", d.col); ch.style.setProperty("--f", d.ink); ch.style.setProperty("--cr", d.cr + "deg");
    if (!moving) ch.id = "automation-" + d.id;
    const many = pics.length > 1;
    ch.innerHTML =
      '<div class="au-txt"><small>n8n · 0' + (i + 1) + "</small><h3>" + d.a + " " + d.b + "</h3><p>" + d.note + "</p></div>" +
      '<div class="au-pics"><div class="au-shot"><button class="au-open" type="button" aria-label="Enlarge screenshot: ' + d.a + " " + d.b + '"><span class="au-card" aria-hidden="true"><b>' + d.name + "</b></span></button></div>" +
      (many ? '<div class="au-ctl"><button class="au-turn" type="button" aria-label="Show next screenshot"><span>turn the page</span>' + TURN + '</button><span class="au-count" aria-live="polite"></span></div>' : "") + "</div>" +
      '<div class="au-hand"><span>' + d.hand + "</span>" + arrow(d.arrow) + "<em>" + (touchOnly ? "tap" : "click") + " to zoom</em></div>";
    track.append(ch);
    const st = { d: d, slides: slides, pics: pics, k: 0, busy: false, ch: ch, shot: ch.querySelector(".au-shot"), open: ch.querySelector(".au-open"), card: ch.querySelector(".au-card"), count: ch.querySelector(".au-count"), cur: null };
    return st;
  });

  // ---- ek page (screenshot + uske tukde) ----
  function makeSheet(st, k) {
    const slide = st.slides[st.pics[k]], d = st.d;
    const el = SEL.el("span", "au-sheet" + (st.ch.classList.contains("out") ? " fin" : "")), art = SEL.el("span", "au-art");
    const img = new Image();
    img.className = "au-img"; img.alt = d.a + " " + d.b + ": " + slide.t; img.decoding = "async"; img.src = slide.src;
    art.append(img);
    el.append(art);
    return { el: el, art: art, img: img };
  }
  // label card ko screenshot ke bilkul upar, usi size mein rakhta hai
  function place(st) {
    const s = st.cur, art = s && s.art;
    if (!art || !s.img.naturalWidth || !st.shot.clientWidth) return;
    const o = st.open.style;
    o.setProperty("--cl", art.offsetLeft + "px"); o.setProperty("--ct", art.offsetTop + "px");
    o.setProperty("--aw", art.offsetWidth + "px"); o.setProperty("--ah", art.offsetHeight + "px");
    if (!st.card.classList.contains("set")) {
      st.card.classList.add("set");
      requestAnimationFrame(function () { requestAnimationFrame(function () { st.card.classList.add("anim"); }); });
    }
  }
  function whenReady(st, s) {
    if (s.img.complete && s.img.naturalWidth) place(st);
    else s.img.addEventListener("load", function () { if (st.cur === s) place(st); }, { once: true });
  }
  function counter(st) { if (st.count) st.count.textContent = (st.k + 1) + " / " + st.pics.length; }

  // page palatna: purana page left kinare se ghoomta hai, neeche naya saaf hota hai (peeche jaate waqt ulta)
  function pageTurn(out, inn, dir) {
    const P = "perspective(2600px) rotateY(", O = "0 50%", opt = { duration: 900, easing: "cubic-bezier(.65,0,.35,1)", fill: "both" };
    const away = [{ transform: P + "0deg)", filter: "brightness(1)", transformOrigin: O }, { transform: P + "-98deg)", filter: "brightness(.8)", transformOrigin: O }];
    const settle = [{ transform: "scale(.95)", opacity: 0.35 }, { transform: "none", opacity: 1 }];
    const sink = [{ transform: "none", opacity: 1 }, { transform: "scale(.96)", opacity: 0.4 }];
    let a, b;
    if (dir > 0) { a = out.animate(away, opt); b = inn.animate(settle, opt); }
    else { a = inn.animate(away.slice().reverse(), opt); b = out.animate(sink, opt); }
    return Promise.all([a.finished, b.finished]).catch(function () {}).then(function () { inn.getAnimations().forEach(function (x) { x.cancel(); }); });
  }
  function turn(st, dir) {
    const n = st.pics.length;
    if (st.busy || n < 2) return;
    const old = st.cur;
    st.k = (st.k + dir + n) % n;
    const nu = makeSheet(st, st.k);
    st.cur = nu; counter(st);
    st.open.insertBefore(nu.el, st.card);
    whenReady(st, nu);
    if (calm) { old.el.remove(); return; }
    st.busy = true;
    old.el.style.zIndex = dir > 0 ? 2 : 1; nu.el.style.zIndex = dir > 0 ? 1 : 2;
    pageTurn(dir > 0 ? old.art : old.el, dir > 0 ? nu.art : nu.art, dir).then(function () { old.el.remove(); nu.el.style.zIndex = ""; st.busy = false; });
  }
  // lightbox se wapas aate waqt card ko usi screenshot par bina animation ke le aata hai
  function jump(st, k) {
    if (k === st.k) return Promise.resolve();
    const old = st.cur;
    st.k = k; st.cur = makeSheet(st, k); counter(st);
    st.open.insertBefore(st.cur.el, st.card);
    old.el.remove();
    return (st.cur.img.decode ? st.cur.img.decode() : Promise.resolve()).catch(function () {}).then(function () { place(st); });
  }

  states.forEach(function (st) {
    if (calm) st.ch.classList.add("out");
    st.cur = makeSheet(st, 0);
    st.open.insertBefore(st.cur.el, st.card);
    counter(st); whenReady(st, st.cur);
    if (window.ResizeObserver) new ResizeObserver(function () { place(st); }).observe(st.shot);
    const turnBtn = st.ch.querySelector(".au-turn");
    if (turnBtn) turnBtn.addEventListener("click", function () { turn(st, 1); });
    st.open.addEventListener("click", function () { openSpread(st); });

    // card sirf tab hat'ta hai jab cursor screenshot par ho (scroll se nahi). Phone par hover nahi hota, isliye wahan screen ke beech aate hi
    if (calm) st.ch.classList.add("out");
    else if (touchOnly) {
      if (window.IntersectionObserver) new IntersectionObserver(function (e) { st.ch.classList.toggle("out", e[0].isIntersecting); },
        moving ? { rootMargin: "0px -42% 0px -42%", threshold: 0 } : { threshold: 0.6 }).observe(st.ch);
      else st.ch.classList.add("out");
    } else {
      st.shot.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch" && !SP.open) st.ch.classList.add("out"); });
      st.shot.addEventListener("pointerleave", function () { if (!SP.open) st.ch.classList.remove("out"); });
      st.open.addEventListener("focus", function () { st.ch.classList.add("out"); });
      st.open.addEventListener("blur", function () { if (!SP.open) st.ch.classList.remove("out"); });
    }
    // hover: tukde nikalte hain (mouse), keyboard focus par bhi
    const ch = st.ch;
    ch.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") ch.classList.add("hov"); });
    ch.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") ch.classList.remove("hov"); });
    ch.addEventListener("focusin", function () { ch.classList.add("hov"); });
    ch.addEventListener("focusout", function (e) { if (!ch.contains(e.relatedTarget)) ch.classList.remove("hov"); });
    // phone: hover nahi hota, isliye screen par aate hi tukde khud nikalte aur wapas jate hain; chhuone par bhi
    if (touchOnly && !calm && window.IntersectionObserver) {
      let timer = 0;
      const io = new IntersectionObserver(function (e) {
        clearInterval(timer);
        if (e[0].isIntersecting) {
          ch.classList.add("hov");
          timer = setInterval(function () { ch.classList.toggle("hov"); }, 2600);
        } else ch.classList.remove("hov");
      }, { threshold: 0.6 });
      io.observe(ch);
    }
  });

  // ================= spread: card ke neeche se saari tasveerein documentary contact-sheet ki tarah phail jati hain =================
  // Tasveer par click: frames card ke neeche se nikal kar saaf jagah mein baith jate hain (koi kaala parda nahi, page ka apna rang).
  // Kisi frame par click: camera usi frame par zoom in hota hai. Dobara click / Esc: zoom out. Phir Esc / X: frames wapas card ke neeche.
  const spStyle = document.createElement("style");
  spStyle.textContent = `
.au-sp{position:fixed;inset:0;z-index:70;overflow:hidden;color:#14100d;touch-action:none}
.au-sp[hidden]{display:none}
.sp-bg{position:absolute;inset:0;background:#fffdf8;opacity:0;transition:opacity .45s}
.au-sp.on .sp-bg{opacity:1}
.sp-world{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:0 0;transition:transform 1s cubic-bezier(.16,1,.3,1)}
.sp-slate{position:absolute;z-index:1;display:grid;place-items:center;border-radius:6px;background:var(--c);color:var(--f);container-type:inline-size;transform-origin:0 0;box-shadow:0 24px 40px -26px #14100dbb;cursor:pointer;transition:opacity .5s}
.sp-slate b{font:400 17cqw/1 'Anton','Impact','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.01em;text-align:center}
.sp-meta{position:absolute;transform-origin:0 0;display:flex;flex-direction:column;gap:8px;transition:opacity .5s}
.sp-meta small{font:400 .75rem 'DM Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6d6964}
.sp-meta h3{margin:0;font:400 clamp(1.5rem,2.4vw,2.2rem)/1.05 'Instrument Serif',Georgia,serif}
.sp-meta p{max-width:28ch;margin:0;font:400 clamp(1rem,1.2vw,1.15rem)/1.4 'Instrument Serif',Georgia,serif;color:#3d3a35}
.sp-meta span{font:400 .75rem 'DM Mono',monospace;letter-spacing:.06em;color:#b4432f}
.sp-fr{position:absolute;z-index:2;transform-origin:0 0;border-radius:4px;background:#14100d;box-shadow:0 0 0 1px #14100d1f,0 22px 36px -24px #14100dbb;cursor:zoom-in;transition:opacity .5s}
.sp-fr img,.sp-fr video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;border-radius:inherit}
.sp-fr:focus-visible{outline:2px solid #14100d;outline-offset:4px}
.sp-cap{position:absolute;left:0;top:100%;max-width:100%;margin-top:7px;overflow:hidden;font:400 .72rem/1.2 'DM Mono',monospace;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;text-overflow:ellipsis;color:#6d6964}
.sp-cap b{margin-right:8px;font-weight:400;color:#b4432f}
.au-sp.zoomed .sp-fr:not(.cur),.au-sp.zoomed .sp-slate,.au-sp.zoomed .sp-meta{opacity:.16}
.au-sp.zoomed .sp-fr.cur{cursor:zoom-out}
.sp-x{position:absolute;top:16px;right:18px;width:46px;height:46px;padding:0;border:0;background:none;color:inherit;cursor:pointer;opacity:0;transition:opacity .4s .5s}
.au-sp.on .sp-x{opacity:1}
.sp-x i{position:absolute;left:11px;right:11px;top:50%;height:1.5px;background:currentColor;border-radius:2px;rotate:45deg;transition:rotate .5s cubic-bezier(.34,1.56,.64,1)}
.sp-x i+i{rotate:-45deg}
.sp-x:hover i,.sp-x:focus-visible i{rotate:135deg}.sp-x:hover i+i,.sp-x:focus-visible i+i{rotate:45deg}
.sp-nav{position:absolute;top:50%;translate:0 -50%;width:64px;padding:12px;border:0;background:none;color:inherit;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .4s}
.sp-nav.pv{left:10px}.sp-nav.nx{right:10px}
.sp-nav svg{display:block;width:100%;height:auto;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:translate .4s cubic-bezier(.34,1.56,.64,1)}
.sp-nav.nx svg{scale:-1 1}
.sp-nav.pv:hover svg{translate:-5px 0}.sp-nav.nx:hover svg{translate:5px 0}
.au-sp.zoomed .sp-nav{opacity:1;pointer-events:auto}
.sp-x:focus-visible,.sp-nav:focus-visible{outline:2px solid #14100d;outline-offset:2px;border-radius:8px}
.sp-hint{position:absolute;left:0;right:0;bottom:20px;margin:0;text-align:center;font:700 clamp(1.1rem,1.5vw,1.4rem)/1 var(--hand,'Gaegu','Segoe Script',cursive);color:#1d2230;pointer-events:none;opacity:0;transition:opacity .5s .7s;-webkit-mask-image:var(--crayon);mask-image:var(--crayon);-webkit-mask-size:150px;mask-size:150px}
.au-sp.on .sp-hint{opacity:1}
@media(max-width:800px){.sp-meta h3,.sp-meta p{display:none}.sp-nav{top:auto;bottom:60px;translate:none;width:48px}.sp-hint{bottom:14px}}`;
  document.head.append(spStyle);

  const sp = SEL.el("div", "au-sp");
  sp.hidden = true;
  sp.setAttribute("role", "dialog");
  sp.setAttribute("aria-label", "Workflow screenshots");
  sp.innerHTML = '<div class="sp-bg"></div><div class="sp-world"></div>' +
    '<button class="sp-x" type="button" aria-label="Close"><i></i><i></i></button>' +
    '<button class="sp-nav pv" type="button" aria-label="Previous frame">' + NAV + '</button><button class="sp-nav nx" type="button" aria-label="Next frame">' + NAV + "</button>" +
    '<p class="sp-hint" aria-live="polite"></p>';
  document.body.append(sp);
  const secStyle = getComputedStyle(section);
  ["--hand", "--crayon"].forEach(function (v) { const x = secStyle.getPropertyValue(v); if (x) sp.style.setProperty(v, x); });
  const world = sp.querySelector(".sp-world"), hint = sp.querySelector(".sp-hint");
  const SP = { st: null, open: false, busy: false, frames: [], slate: null, meta: null, cur: -1 };
  const FLY = "cubic-bezier(.16,1,.3,1)", MS = calm ? 0 : 1;

  function sizeOf(slide) {
    if (slide.nw) return Promise.resolve();
    return new Promise(function (done) {
      if (slide.video) { slide.nw = 1280; slide.nh = 720; return done(); }
      const im = new Image();
      im.onload = function () { slide.nw = im.naturalWidth; slide.nh = im.naturalHeight; done(); };
      im.onerror = function () { slide.nw = 1200; slide.nh = 750; done(); };
      im.src = slide.src;
    });
  }
  // frames ko saaf qataron mein baithata hai (documentary contact sheet): har qatar poori chorai tak, neeche har frame ka chhota caption
  function pack(ars, rx, ry, rw, rh, gap, capH) {
    const n = ars.length, total = ars.reduce(function (a, b) { return a + b; }, 0);
    let best = null;
    for (let rows = 1; rows <= n; rows++) {
      const target = total / rows, groups = [];
      let cur = [], sum = 0;
      ars.forEach(function (a, i) {
        cur.push(i); sum += a;
        if (sum >= target * 0.97 && groups.length < rows - 1) { groups.push(cur); cur = []; sum = 0; }
      });
      if (cur.length) groups.push(cur);
      const sums = groups.map(function (g) { return g.reduce(function (a, i) { return a + ars[i]; }, 0); });
      const hs = groups.map(function (g, gi) { return (rw - gap * (g.length - 1)) / sums[gi]; });
      const fixed = (groups.length - 1) * gap + groups.length * capH;
      const sumH = hs.reduce(function (a, b) { return a + b; }, 0);
      let k = Math.min(1, (rh - fixed) / sumH, rh * 0.62 / Math.max.apply(null, hs));
      if (!(k > 0)) continue;
      let area = 0;
      groups.forEach(function (g, gi) { g.forEach(function (i) { area += ars[i] * Math.pow(hs[gi] * k, 2); }); });
      if (!best || area > best.area) best = { area: area, groups: groups, hs: hs, k: k, fixed: fixed };
    }
    const out = [];
    if (!best) return ars.map(function () { return { x: rx, y: ry, w: rw, h: rh / 2 }; });
    const block = best.hs.reduce(function (a, h) { return a + h * best.k; }, 0) + best.fixed;
    let y = ry + Math.max(0, (rh - block) / 2);
    best.groups.forEach(function (g, gi) {
      const h = best.hs[gi] * best.k;
      const rowW = g.reduce(function (a, i) { return a + ars[i] * h; }, 0) + gap * (g.length - 1);
      let x = rx + (rw - rowW) / 2;
      g.forEach(function (i) { out[i] = { x: x, y: y, w: ars[i] * h, h: h }; x += ars[i] * h + gap; });
      y += h + gap + capH;
    });
    return out;
  }
  function flip(from, to) {   // from (screen rect) se to (final box) tak ka transform
    return "translate(" + (from.left - to.x).toFixed(1) + "px," + (from.top - to.y).toFixed(1) + "px) scale(" + (from.width / to.w).toFixed(4) + "," + (from.height / to.h).toFixed(4) + ")";
  }
  function box(el, b) { el.style.left = b.x.toFixed(1) + "px"; el.style.top = b.y.toFixed(1) + "px"; el.style.width = b.w.toFixed(1) + "px"; el.style.height = b.h.toFixed(1) + "px"; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function openSpread(st) {
    if (SP.open || SP.busy) return;
    SP.open = true; SP.busy = true; SP.st = st;
    const sheetRect = st.cur.img.getBoundingClientRect(), cardRect = st.card.getBoundingClientRect();   // click ke waqt jahan hain
    Promise.all(st.slides.map(sizeOf)).then(function () {
      const W = innerWidth, H = innerHeight, small = W < 800, d = st.d, n = st.slides.length;
      const padX = W * 0.05, gap = Math.max(10, W * 0.012), capH = 26;
      const aspect = sheetRect.width && sheetRect.height ? sheetRect.width / sheetRect.height : 1.9;   // card = screenshot ka size
      const slateW = small ? W - padX * 2 : Math.min(W * 0.22, 380);
      const slateH = small ? Math.min(H * 0.13, slateW / aspect) : slateW / aspect;
      const slateB = { x: padX, y: small ? H * 0.09 : H * 0.14, w: slateW, h: slateH };
      const rx = small ? padX : slateB.x + slateW + W * 0.045;
      const ry = small ? slateB.y + slateH + H * 0.1 : H * 0.12;
      const rw = W - padX - rx, rh = (small ? H * 0.92 : H * 0.9) - ry;
      const ars = st.slides.map(function (s) { return Math.min(3, Math.max(0.5, s.nw / s.nh)); });
      const spots = pack(ars, rx, ry, rw, rh, gap, capH);

      world.textContent = ""; world.style.transition = "none"; world.style.transform = "none"; void world.offsetWidth; world.style.transition = "";
      sp.style.setProperty("--c", d.col); sp.style.setProperty("--f", d.ink);
      const slate = SEL.el("div", "sp-slate", "<b></b>");
      slate.firstChild.textContent = d.name;
      slate.setAttribute("aria-label", "Close");
      box(slate, slateB);
      const meta = SEL.el("div", "sp-meta", "<small></small><h3></h3><p></p><span></span>");
      meta.children[0].textContent = "n8n · 0" + (states.indexOf(st) + 1);
      meta.children[1].textContent = d.a + " " + d.b;
      meta.children[2].textContent = d.note;
      meta.children[3].textContent = n + (n === 1 ? " frame" : " frames");
      meta.style.left = slateB.x + "px"; meta.style.top = (slateB.y + slateH + 18) + "px"; meta.style.width = slateW + "px";
      world.append(slate, meta);

      const startAt = st.pics.length ? st.pics[st.k] : 0;
      SP.frames = st.slides.map(function (slide, i) {
        const el = SEL.el("div", "sp-fr");
        el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", "Zoom in: " + slide.t);
        let media;
        if (slide.video) { media = document.createElement("video"); media.muted = true; media.loop = true; media.playsInline = true; media.preload = "metadata"; media.src = slide.src + "#t=0.1"; }
        else { media = new Image(); media.alt = slide.t; media.decoding = "async"; media.src = slide.src; }
        const cap = SEL.el("span", "sp-cap", "<b></b><i></i>");
        cap.firstChild.textContent = pad(i + 1); cap.lastChild.textContent = slide.t; cap.lastChild.style.fontStyle = "normal";
        el.append(media, cap);
        box(el, spots[i]);
        el.style.zIndex = i === startAt ? 3 : 2;
        world.append(el);
        const f = { el: el, x: spots[i].x, y: spots[i].y, w: spots[i].w, h: spots[i].h, video: !!slide.video, media: media };
        el.addEventListener("click", function () {
          if (SP.busy) return;
          if (SP.cur === i) { if (!f.video) unfocus(); } else focusFrame(i);
        });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.click(); } });
        return f;
      });
      SP.slate = slate; SP.meta = meta; SP.cur = -1;
      sp.classList.remove("zoomed");
      hint.textContent = "click a frame to zoom in";
      sp.hidden = false;
      requestAnimationFrame(function () { sp.classList.add("on"); });
      btnFocus();

      const runs = [];
      runs.push(slate.animate([{ transform: flip(cardRect, slateB) }, { transform: "none" }], { duration: 950 * MS, easing: FLY }));
      SP.frames.forEach(function (f, i) {
        const first = i === startAt;
        runs.push(f.el.animate(
          [{ transform: flip(sheetRect, f), opacity: first ? 1 : 0 }, { opacity: 1, offset: 0.22 }, { transform: "none", opacity: 1 }],
          { duration: 1050 * MS, delay: 140 * MS + i * 80 * MS, easing: FLY, fill: "backwards" }));
      });
      runs.push(meta.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 * MS, delay: 650 * MS, fill: "backwards" }));
      Promise.all(runs.map(function (a) { return a.finished; })).catch(function () {}).then(function () {
        SP.frames.forEach(function (f) { f.el.style.zIndex = ""; });
        SP.busy = false;
      });
    });
  }
  function btnFocus() { const x = sp.querySelector(".sp-x"); if (x) x.focus({ preventScroll: true }); }

  // camera is frame par zoom in hota hai (baaqi frames halke ho jate hain)
  function focusFrame(i) {
    const f = SP.frames[i];
    if (!f) return;
    const W = innerWidth, H = innerHeight, k = Math.min(W * 0.86 / f.w, H * 0.68 / f.h);
    const tx = W / 2 - (f.x + f.w / 2) * k, ty = H * 0.46 - (f.y + f.h / 2) * k;
    SP.cur = i;
    sp.classList.add("zoomed");
    world.style.transform = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + k.toFixed(4) + ")";
    SP.frames.forEach(function (q, n) {
      q.el.classList.toggle("cur", n === i);
      if (q.video) { q.media.controls = n === i; if (n === i) q.media.play().catch(function () {}); else q.media.pause(); }
    });
    hint.textContent = SP.frames.length > 1 ? "arrows to move around · click again to zoom out" : "click again to zoom out";
  }
  function unfocus() {
    SP.cur = -1;
    sp.classList.remove("zoomed");
    world.style.transform = "none";
    SP.frames.forEach(function (q) {
      q.el.classList.remove("cur");
      if (q.video) { q.media.controls = false; q.media.pause(); }
    });
    hint.textContent = "click a frame to zoom in";
  }
  function step(dir) { const n = SP.frames.length; if (SP.cur >= 0 && n > 1 && !SP.busy) focusFrame((SP.cur + dir + n) % n); }

  // frames wapas card ke neeche chale jate hain
  function collapse() {
    if (!SP.open || SP.busy) return;
    SP.busy = true;
    const st = SP.st;
    SP.cur = -1; sp.classList.remove("zoomed");
    world.style.transition = "none"; world.style.transform = "none"; void world.offsetWidth; world.style.transition = "";
    SP.frames.forEach(function (q) { if (q.video) { q.media.pause(); q.media.controls = false; } });
    const sheetRect = st.cur.img.getBoundingClientRect(), cardRect = st.card.getBoundingClientRect();
    const slateB = { x: parseFloat(SP.slate.style.left), y: parseFloat(SP.slate.style.top), w: parseFloat(SP.slate.style.width), h: parseFloat(SP.slate.style.height) };
    const startAt = st.pics.length ? st.pics[st.k] : 0, n = SP.frames.length, runs = [];
    sp.classList.remove("on");
    runs.push(SP.slate.animate([{ transform: "none" }, { transform: flip(cardRect, slateB) }], { duration: 800 * MS, delay: 200 * MS, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" }));
    runs.push(SP.meta.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 * MS, fill: "forwards" }));
    SP.frames.forEach(function (f, i) {
      const first = i === startAt;
      runs.push(f.el.animate([{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: flip(sheetRect, f), opacity: first ? 1 : 0 }],
        { duration: 800 * MS, delay: (n - 1 - i) * 60 * MS, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" }));
    });
    Promise.all(runs.map(function (a) { return a.finished; })).catch(function () {}).then(function () {
      sp.hidden = true; world.textContent = "";
      SP.frames = []; SP.open = false; SP.busy = false;
      if (!touchOnly) st.ch.classList.toggle("out", st.shot.matches(":hover"));
      st.open.focus({ preventScroll: true });
    });
  }

  sp.querySelector(".sp-x").addEventListener("click", function () { if (SP.cur >= 0) unfocus(); else collapse(); });
  sp.querySelector(".pv").addEventListener("click", function () { step(-1); });
  sp.querySelector(".nx").addEventListener("click", function () { step(1); });
  sp.addEventListener("click", function (e) {                       // khali jagah / card par click: pehle zoom out, phir band
    if (e.target.closest(".sp-fr, .sp-x, .sp-nav") || SP.busy) return;
    if (SP.cur >= 0) unfocus(); else collapse();
  });
  document.addEventListener("keydown", function (e) {
    if (!SP.open) return;
    if (e.key === "Escape") { e.preventDefault(); if (SP.cur >= 0) unfocus(); else collapse(); }
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if ([" ", "PageDown", "PageUp", "Home", "End", "ArrowUp", "ArrowDown"].indexOf(e.key) >= 0 && !e.target.closest("video, .sp-fr, button")) e.preventDefault();
  });
  sp.addEventListener("wheel", function (e) { e.preventDefault(); }, { passive: false });       // peeche ka page scroll na ho
  sp.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
  addEventListener("resize", function () { if (SP.open && !SP.busy) { collapse(); } });

  if (!moving) return;
  let A = 0, T = 0, W = 0, marks = [];
  // wapas aane par (Back) usi automation par pohanchne ke liye
  DATA.forEach(function (d) {
    const m = SEL.el("i", "au-mark"); m.id = "automation-" + d.id;
    section.append(m); marks.push(m);
  });
  function size() {
    W = stage.clientWidth;
    A = innerHeight * 0.9;                       // zoom ka hissa
    T = track.scrollWidth;                       // daayen se baayen safar
    section.style.height = Math.round(innerHeight + A + T) + "px";
    const ch = track.firstElementChild ? track.firstElementChild.offsetWidth : 1;
    marks.forEach(function (m, i) {
      const x = W / 2 - ch / 2 - i * ch;
      m.style.top = Math.round(A + clamp((W - x) / T) * T) + "px";
    });
  }
  let raf = 0;
  function frame() {
    raf = 0;
    const r = section.getBoundingClientRect(), s = -r.top;
    if (r.bottom < 0 || r.top > innerHeight) return;
    const z = clamp(s / A), p = clamp((s - A) / T);
    SEL.reveal(title, clamp((innerHeight - r.top) / innerHeight));
    SEL.zoom(title, z);
    const k = clamp((z - 0.5) / 0.45);
    word.style.opacity = (k * k * (3 - 2 * k) * (1 - clamp(p / 0.12))).toFixed(3);   // content aate hi peeche ka text fade out
    track.style.transform = "translate3d(" + (W - p * T).toFixed(1) + "px,0,0)";
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", function () { size(); kick(); });
  addEventListener("load", function () { size(); kick(); });
  size(); frame();
})();
