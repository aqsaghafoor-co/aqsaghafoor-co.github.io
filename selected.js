// ===== Selected Work: ek lagataar kaali line =====
// Yeh file sirf line aur headings ke "rise" effect ka kaam karti hai. Index.html mein design.js ke baad load hoti hai.
// Line ka rasta DOM se naapa jata hai: har ".sel-head" ke neeche ek underline, beech mein left/right gutter.
//  - jo hissa sticky (pinned) section ke andar hai, woh us section ke andar apni chhoti SVG mein banta hai
//    aur us section ke scroll ke saath khinchta hai (taake kitaab ya browser ke saath ruka rahe)
//  - baaqi hissa ek bari SVG mein hai aur scroll position ke saath neeche ki taraf khinchta hai
// Naya showcase add karna ho to bas ".sel-head" wala heading add karo, line khud usay shamil kar leti hai.
(function () {
  const sel = document.getElementById("work"), svg = document.getElementById("sel-line");
  if (!sel || !svg) return;
  const NS = "http://www.w3.org/2000/svg";
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const STEP = 6;
  const run = document.querySelector(".ft-run");         // contact + footer
  let pieces = [], dot = null, end = null, tail = null, raf = 0, queued = false;

  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function node(tag, parent) { const e = document.createElementNS(NS, tag); parent.append(e); return e; }

  // seedhe points ko gol kone dekar path bana deta hai
  function rounded(pts, r) {
    let d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
      if (l1 < 0.5 || l2 < 0.5) { d += "L" + b[0].toFixed(1) + " " + b[1].toFixed(1); continue; }
      const k = Math.min(r, l1 / 2, l2 / 2);
      d += "L" + (b[0] - (b[0] - a[0]) / l1 * k).toFixed(1) + " " + (b[1] - (b[1] - a[1]) / l1 * k).toFixed(1) +
        "Q" + b[0].toFixed(1) + " " + b[1].toFixed(1) + " " + (b[0] + (c[0] - b[0]) / l2 * k).toFixed(1) + " " + (b[1] + (c[1] - b[1]) / l2 * k).toFixed(1);
    }
    const z = pts[pts.length - 1];
    return d + "L" + z[0].toFixed(1) + " " + z[1].toFixed(1);
  }
  function piece(parent, pts, radius, kind, section, origin) {
    const path = node("path", parent);
    path.setAttribute("d", rounded(pts, radius));
    const len = path.getTotalLength(), ys = [];
    if (kind === "doc") for (let l = 0; l <= len; l += STEP) ys.push(path.getPointAtLength(l).y);
    path.style.strokeDasharray = len + " " + len;
    path.style.strokeDashoffset = len;
    path.style.visibility = "hidden";
    const p = { path: path, len: len, ys: ys, cur: 0, tgt: 0, kind: kind, section: section, origin: origin || sel };
    pieces.push(p);
    return p;
  }

  // ---- headings: har lafz mask ke andar se upar aata hai ----
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.6, rootMargin: "0px 0px -6% 0px" });
  function rise(h) {
    if (h.dataset.rise || calm.matches) return;
    h.dataset.rise = "1";
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    let i = 0;
    (function walk(parent) {
      Array.from(parent.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(" "); return; }
            const mask = document.createElement("span"), word = document.createElement("span");
            mask.className = "rise"; mask.setAttribute("aria-hidden", "true");
            word.style.setProperty("--i", i++); word.textContent = part;
            mask.append(word); frag.append(mask);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    })(h);
    io.observe(h);
  }

  // ---- line ka rasta naapna ----
  function layout() {
    queued = false;
    sel.querySelectorAll(".sel-head h3, .sel-head h4").forEach(rise);   // .sel-title ko intro.js sambhalta hai
    svg.textContent = "";
    sel.querySelectorAll(".sel-local").forEach(function (n) { n.remove(); });
    pieces = []; dot = null;
    const rule = document.getElementById("sel-rule");
    if (!rule) return;
    const sr = sel.getBoundingClientRect(), W = sr.width, H = sr.height;
    svg.setAttribute("viewBox", "0 0 " + W.toFixed(1) + " " + H.toFixed(1));
    const rr = rule.getBoundingClientRect();
    const cl = rr.left - sr.left, cr = rr.right - sr.left;
    const off = Math.min(24, cl / 2), gx = cl - off, gr = cr + off;     // content se thori door, kabhi us par nahi
    const R = W <= 800 ? 14 : 40;
    let side = "R", doc = [[cl, rule.getBoundingClientRect().bottom - sr.top - 0.5], [gr, rule.getBoundingClientRect().bottom - sr.top - 0.5]];
    const start = doc[0];

    sel.querySelectorAll(".sel-head").forEach(function (h) {
      const x1 = side === "R" ? gr : gx, x2 = side === "R" ? gx : gr;
      const pin = h.closest("[data-pin]"), stage = pin && pin.querySelector("[data-stage]");
      if (pin && stage) {
        const st = stage.getBoundingClientRect(), pt = pin.getBoundingClientRect().top - sr.top;
        doc.push([x1, pt]);
        piece(svg, doc, R, "doc");
        const hy = h.getBoundingClientRect().bottom - st.top - 0.5;
        const loc = [[x1, 0], [x1, hy], [x2, hy]];
        let x = x2;
        side = side === "R" ? "L" : "R";
        if (h.dataset.loop) {                         // kitaab: neeche se ghoom kar doosri taraf nikalti hai
          const slot = pin.querySelector(".gd-slot");
          if (slot) {
            const yb = slot.getBoundingClientRect().bottom - st.top + 36;
            x = x === gx ? gr : gx;
            loc.push([x2, yb], [x, yb]);
            side = x === gr ? "R" : "L";
          }
        }
        loc.push([x, st.height]);
        const local = document.createElementNS(NS, "svg");
        local.setAttribute("class", "sel-local");
        local.setAttribute("aria-hidden", "true");
        local.setAttribute("viewBox", "0 0 " + st.width.toFixed(1) + " " + st.height.toFixed(1));
        local.setAttribute("preserveAspectRatio", "none");
        stage.prepend(local);
        piece(local, loc, R, "local", pin);
        doc = [[x, pt + pin.offsetHeight]];
      } else {
        const y = h.getBoundingClientRect().bottom - sr.top - 0.5;
        doc.push([x1, y], [x2, y]);
        side = side === "R" ? "L" : "R";
      }
    });
    doc.push([side === "R" ? gr : gx, H]);
    piece(svg, doc, R, "doc");
    bridge(side === "R" ? gr : gx, sr.left, R);

    dot = node("circle", svg);
    dot.setAttribute("cx", start[0]); dot.setAttribute("cy", start[1]); dot.setAttribute("r", 3.2);
    dot.style.opacity = 0;
    kick();
  }
  // Selected Work ke neeche: contact ke khali kinare se guzar kar footer ke statement ki underline
  function bridge(fromX, selLeft, R) {
    end = null; tail = null;
    if (!run) return;
    if (!bridge.svg) {
      bridge.svg = node("svg", run);
      bridge.svg.setAttribute("class", "ft-line");
      bridge.svg.setAttribute("aria-hidden", "true");
    }
    const s = bridge.svg;
    s.textContent = "";
    const contact = document.getElementById("contact"), footer = run.querySelector(".ft"), say = run.querySelector(".ft-say");
    if (!contact || !footer || !say) return;
    const box = run.getBoundingClientRect(), sr = say.getBoundingClientRect();
    const edge = footer.getBoundingClientRect().top - box.top;
    let left = sr.left;
    Array.from(contact.children).forEach(function (c) {
      const r = c.getBoundingClientRect();
      if (r.width) left = Math.min(left, r.left);
    });
    const gx = Math.max(10, left - box.left - 22);
    const y = sr.bottom - box.top + 22;
    const x0 = fromX + selLeft - box.left;
    const x1 = sr.right - box.left;
    s.setAttribute("width", box.width); s.setAttribute("height", y + 10);

    // rang dheere dheere: kaala, brown, sunehra (kinare par), yellow, safed
    const g = node("linearGradient", node("defs", s));
    g.id = "ft-fade";
    g.setAttribute("gradientUnits", "userSpaceOnUse");
    g.setAttribute("x1", 0); g.setAttribute("x2", 0);
    g.setAttribute("y1", edge - 200); g.setAttribute("y2", edge + 200);
    [[0, "#14100d"], [0.2, "#14100d"], [0.38, "#6e4a2f"], [0.5, "#b8861f"], [0.64, "#f5c530"], [0.95, "#fffdf8"]].forEach(function (c) {
      const stop = node("stop", g);
      stop.setAttribute("offset", c[0]); stop.setAttribute("stop-color", c[1]);
    });
    tail = piece(s, [[x0, 0], [x0, 34], [gx, 34], [gx, y], [x1, y]], R, "doc", null, run);
    tail.path.setAttribute("stroke", "url(#ft-fade)");
    end = node("circle", s);
    end.setAttribute("cx", x1); end.setAttribute("cy", y); end.setAttribute("r", 4.5);
  }
  function relayout() { if (!queued) { queued = true; requestAnimationFrame(layout); } }

  // ---- scroll ke saath line kheenchna ----
  function targets() {
    const vh = innerHeight;
    pieces.forEach(function (p) {
      if (calm.matches) { p.tgt = p.len; return; }
      if (p.kind === "doc") {
        const read = vh * 0.8 - p.origin.getBoundingClientRect().top;     // screen ka 80% par "padhne ki line"
        let i = 0;
        while (i < p.ys.length && p.ys[i] <= read) i++;
        p.tgt = i >= p.ys.length ? p.len : Math.max(0, i - 1) * STEP;
      } else {
        const b = p.section.getBoundingClientRect();
        p.tgt = p.len * clamp(clamp(-b.top / Math.max(1, b.height - vh)) / 0.7);
      }
    });
  }
  function frame() {
    raf = 0;
    targets();
    let moving = false;
    pieces.forEach(function (p) {
      const diff = p.tgt - p.cur;
      if (Math.abs(diff) > 0.4) { p.cur += calm.matches ? diff : diff * 0.14; moving = true; } else p.cur = p.tgt;
      p.path.style.strokeDashoffset = (p.len - p.cur).toFixed(1);
      p.path.style.visibility = p.cur > 0.5 ? "visible" : "hidden";
    });
    if (dot && pieces[0]) dot.style.opacity = pieces[0].cur > 0.5 ? 1 : 0;
    if (end && tail) end.classList.toggle("on", tail.cur > tail.len - 2);
    if (moving) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", relayout);
  addEventListener("load", relayout);
  addEventListener("sel:layout", relayout);
  calm.addEventListener("change", relayout);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(relayout);
    ro.observe(sel);
    if (run) ro.observe(run);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  layout();
})();