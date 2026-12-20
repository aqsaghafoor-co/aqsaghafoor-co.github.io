// ===== Services: service layers + scroll ke saath banne wali line =====
// Har service ek "layer" hai: bare lafz, beech mein icon, neeche tircha note.
// Nayi service add karni ho to LAYERS mein ek line add karo. Line khud us tak pohanch jati hai.
// Icon ki jagah apni video: "images" folder mein anim-web.mp4, anim-ai.mp4, anim-video.mp4,
// anim-design.mp4 rakh do (square, safed #FFFFFF background). File na ho to drawing wala icon rehta hai.
(function () {
  const root = document.getElementById("help");
  if (!root) return;

  const svg = function (body) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#14100d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' + body + "</g></svg>";
  };
  const ICONS = {
    web: svg('<rect x="10" y="18" width="80" height="64" rx="10" fill="#fffdf8"/><path d="M10 36h80"/><path d="M21 27h.1M31 27h.1"/><path d="M40 49l-13 10 13 10M60 49l13 10-13 10"/>'),
    ai: svg('<path d="M50 24V12"/><circle cx="50" cy="10" r="5" fill="#f5c530"/><rect x="18" y="26" width="64" height="54" rx="18" fill="#fffdf8"/><circle cx="37" cy="49" r="6" fill="#14100d"/><circle cx="63" cy="49" r="6" fill="#14100d"/><path d="M38 66q12 8 24 0M9 45v16M91 45v16"/>'),
    video: svg('<rect x="12" y="38" width="76" height="46" rx="8" fill="#fffdf8"/><path d="M12 38l-3-15 73-13 3 15z" fill="#f5c530"/><path d="M29 20l10 12M52 16l10 12"/><path d="M42 50l20 11-20 11z" fill="#14100d"/>'),
    design: svg('<path d="M50 8l24 42-12 26H38L26 50z" fill="#fffdf8"/><path d="M50 8v36"/><circle cx="50" cy="52" r="7" fill="#f5c530"/><rect x="34" y="76" width="32" height="14" rx="4" fill="#14100d"/>')
  };
  const LAYERS = [
    { a: "Web", b: "Development", icon: "web", text: "Landing pages, business sites and web apps that work on every screen.", href: "#work" },
    { a: "AI", b: "Automation", icon: "ai", text: "n8n workflows and chatbots that handle the repetitive work for you.", href: "#contact" },
    { a: "Video", b: "Editing", icon: "video", text: "UGC ads, shorts and animation made to keep people watching.", href: "#contact" },
    { a: "Graphic", b: "Design", icon: "design", text: "Logos, thumbnails and social posts with one consistent look.", href: "#design" }
  ];

  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Anton&display=swap";
  document.head.append(font);

  const style = document.createElement("style");
  style.textContent = `
#help.ly{position:relative;display:block;height:auto;min-height:0;padding:clamp(90px,14vh,150px) 0 0;background:#fffdf8;color:#14100d;overflow:clip}
.ly-head{display:grid;grid-template-columns:1fr auto 1.4fr;align-items:start;gap:24px;padding:0 clamp(18px,2vw,32px)}
.ly-head p{font:500 1.05rem/1 'Inter Tight','Poppins',sans-serif;text-transform:uppercase;padding-top:.5em}
#help.ly h2{font:400 clamp(3.6rem,10vw,10rem)/.95 'Anton','Impact','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.01em;font-synthesis:none}
.ly-head em{font:inherit;font-style:normal;letter-spacing:inherit}
.ly-body{position:relative;padding:clamp(60px,10vh,120px) 0 clamp(90px,16vh,170px)}
.ly-path{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ly-path path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.ly-track{stroke:#fbeab0}
.ly-ink{stroke:#f5c530}
.ly-knob{fill:#f5c530;stroke:#14100d;stroke-width:3}
.ly-layer{position:relative;display:flex;flex-direction:column;align-items:center;width:max-content;max-width:94%;margin:0 0 clamp(150px,30vh,280px);color:inherit;text-decoration:none}
.ly-layer:nth-of-type(odd){margin-left:auto;margin-right:7%}
.ly-layer:nth-of-type(even){margin-left:7%}
.ly-layer:last-of-type{margin-bottom:0}
.ly-words{display:flex;align-items:center;justify-content:center;font:400 clamp(2.4rem,5.2vw,5.6rem)/1.05 'Anton','Impact','Arial Narrow',sans-serif;text-transform:uppercase;letter-spacing:.01em;font-synthesis:none;white-space:nowrap}
.ly-words>span:last-child{font:inherit;font-style:normal;letter-spacing:inherit}
.ly-icon{display:block;width:0;margin:0 .12em;opacity:0;transform:scale(0) rotate(-35deg);transition:width .7s cubic-bezier(.34,1.56,.64,1),transform .7s cubic-bezier(.34,1.8,.64,1),opacity .3s,margin .7s}
.ly-icon svg{display:block;width:100%;height:auto;aspect-ratio:1;filter:drop-shadow(0 0 3px #fffdf8) drop-shadow(0 8px 8px rgba(20,16,13,.18))}
.ly-icon video{display:none;width:100%;aspect-ratio:1;object-fit:cover;mix-blend-mode:multiply}
.ly-icon.has-video svg{display:none}
.ly-icon.has-video video{display:block}
.ly-icon.has-video{transform:none}
.ly-layer.on .ly-icon.has-video,.ly-layer.on:hover .ly-icon.has-video{width:1.25em;margin:-.15em .15em;transform:none}
.ly-note{max-width:min(330px,80vw);margin-top:10px;padding:14px 20px;border-radius:14px;background:#14100d;color:#fffdf8;font:400 .95rem/1.45 'Poppins',sans-serif;text-align:center;opacity:0;transform:scale(0) rotate(0);transition:transform .7s cubic-bezier(.34,1.7,.64,1) .08s,opacity .3s .08s}
.ly-layer.on .ly-icon{width:.95em;margin:0 .22em;opacity:1;transform:rotate(6deg)}
.ly-layer.on .ly-note{opacity:1;transform:rotate(-5deg)}
.ly-layer.on:hover .ly-icon{transform:rotate(-8deg) scale(1.15)}
.ly-layer.on:hover .ly-note{transform:rotate(-2deg) scale(1.05)}
.ly-layer:focus-visible{outline:3px solid #14100d;outline-offset:10px}
@media(max-width:800px){
  #help.ly{padding-top:64px}
  .ly-head{display:block;padding:0 22px}
  .ly-head p{margin-bottom:10px;font-size:.8rem}
  #help.ly h2{font-size:clamp(2.2rem,11vw,3.2rem)}
  .ly-body{padding:40px 0 60px}
  .ly-layer{margin-bottom:clamp(64px,13vh,100px)}
  .ly-layer:nth-of-type(odd){margin-right:5%}.ly-layer:nth-of-type(even){margin-left:5%}
  .ly-words{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;font-size:clamp(1.7rem,8vw,2.7rem)}
  .ly-note{max-width:min(240px,70vw);margin-top:6px;padding:8px 13px;border-radius:11px;font-size:.76rem;line-height:1.4}
  .ly-words>span:first-child{justify-self:end}
  .ly-words>span:last-child{grid-column:1/-1;justify-self:center}
}
@media(prefers-reduced-motion:reduce){.ly-icon,.ly-note{transition:none}}`;
  document.head.append(style);

  // purani services ki jagah
  root.classList.remove("services", "sx", "fl");
  root.classList.add("ly");
  root.innerHTML =
    '<div class="ly-head"><p>My services</p><h2>From idea<br><em>to launch</em></h2></div>' +
    '<div class="ly-body"><svg class="ly-path" aria-hidden="true"><path class="ly-track"/><path class="ly-ink"/><circle class="ly-knob"/></svg>' +
    LAYERS.map(function (s) {
      const href = document.querySelector(s.href) ? s.href : "#contact";
      return '<a class="ly-layer" href="' + href + '"><span class="ly-words"><span>' + s.a + '</span><i class="ly-icon">' + ICONS[s.icon] + '<video muted loop playsinline preload="auto" aria-hidden="true" src="images/anim-' + s.icon + '.mp4"></video></i><span>' + s.b + '</span></span><span class="ly-note">' + s.text + "</span></a>";
    }).join("") +
    "</div>";

  const body = root.querySelector(".ly-body"), art = body.querySelector(".ly-path");
  const track = art.querySelector(".ly-track"), ink = art.querySelector(".ly-ink"), knob = art.querySelector(".ly-knob");
  const layers = Array.from(body.querySelectorAll(".ly-layer"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let len = 0, ys = [], cur = 0, raf = 0, queued = false, lastW = 0, lastH = 0;

  // video mil jaye to drawing wale icon ki jagah woh
  layers.forEach(function (layer) {
    const v = layer.querySelector("video");
    v.muted = true;
    v.addEventListener("loadeddata", function () { v.parentElement.classList.add("has-video"); relayout(); kick(); });
    if (v.readyState >= 2) v.parentElement.classList.add("has-video");
  });

  // line har layer ke paas se guzarti hai, aur do layers ke beech doosri taraf jhool jati hai
  function layout() {
    queued = false;
    const W = body.clientWidth, H = body.offsetHeight, small = W <= 800;
    if (!W) return;
    lastW = W; lastH = H;
    const thick = small ? 9 : Math.min(26, W * 0.014);
    const side = small ? [0.06, 0.94] : [0.09, 0.91];
    const pts = [[W + 40, 10]];
    layers.forEach(function (layer, i) {
      const right = i % 2 === 0;                 // lafz daayen hain to line baayen se guzre
      const y = layer.offsetTop + layer.offsetHeight * 0.5;
      pts.push([W * side[right ? 0 : 1], y]);
    });
    pts.push([W * (layers.length % 2 ? 0.7 : 0.3), H]);
    let d = "M" + pts[0][0] + " " + pts[0][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], dy = (b[1] - a[1]) * 0.68;
      // pehla mor upar se seedha leta hua aata hai, baaqi "S" ki shakal mein
      const c1 = i === 0 ? [W * 0.55, a[1] + 20] : [a[0], a[1] + dy];
      d += "C" + c1[0].toFixed(1) + " " + c1[1].toFixed(1) + " " + b[0].toFixed(1) + " " + (b[1] - dy).toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1);
    }
    art.setAttribute("viewBox", "0 0 " + W + " " + H);
    [track, ink].forEach(function (p) { p.setAttribute("d", d); p.setAttribute("stroke-width", thick.toFixed(1)); });
    knob.setAttribute("r", (thick * 0.95).toFixed(1));
    len = ink.getTotalLength();
    ys = [];
    let top = 0;
    for (let l = 0; l <= len; l += 8) { top = Math.max(top, ink.getPointAtLength(l).y); ys.push(top); }
    ink.style.strokeDasharray = len + " " + len;
    kick();
  }
  function relayout() { if (!queued) { queued = true; requestAnimationFrame(layout); } }

  function frame() {
    raf = 0;
    const box = body.getBoundingClientRect(), read = innerHeight * 0.72 - box.top;
    let n = 0;
    while (n < ys.length && ys[n] <= read) n++;
    const goal = calm.matches || n >= ys.length ? len : Math.max(0, n - 1) * 8;
    cur = calm.matches || Math.abs(goal - cur) < 0.6 ? goal : cur + (goal - cur) * 0.12;
    ink.style.strokeDashoffset = len - cur;
    const p = ink.getPointAtLength(cur);
    knob.setAttribute("cx", p.x); knob.setAttribute("cy", p.y);
    knob.style.opacity = cur > 2 && cur < len - 2 ? 1 : 0;
    layers.forEach(function (layer) {
      const box = layer.getBoundingClientRect(), on = calm.matches || box.top < innerHeight * 0.74;
      layer.classList.toggle("on", on);
      // video sirf tab chale jab screen par ho
      const v = layer.querySelector("video");
      if (on && !calm.matches && box.bottom > 0 && box.top < innerHeight && v.parentElement.classList.contains("has-video")) {
        if (v.paused) v.play().catch(function () {});
      } else if (!v.paused) v.pause();
    });
    if (cur !== goal) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", relayout);
  addEventListener("load", relayout);
  calm.addEventListener("change", relayout);
  if (window.ResizeObserver) new ResizeObserver(function () {
    if (body.clientWidth !== lastW || body.offsetHeight !== lastH) relayout();
  }).observe(body);
  if (document.fonts) {
    document.fonts.ready.then(relayout);
    document.fonts.addEventListener("loadingdone", relayout);
  }
  layout();
})();