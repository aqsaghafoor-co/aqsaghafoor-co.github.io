// ===== Flow tube: a glass tube that fills with yellow liquid as you scroll =====
// Used by services.js now. Phase 2 (Selected Work) will use the same engine so both lines look identical.
//   const tube = FlowTube.create(hostElement);
//   tube.set(points, width, height, tubeWidth);   // points = [[x, y], ...] in host pixels
//   tube.at(readY)  -> fill length for a "reading line" at readY
//   tube.draw(length)
(function () {
  const NS = "http://www.w3.org/2000/svg", STEP = 5;
  function mk(tag, parent, attrs) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.append(e);
    return e;
  }
  // S-curves with vertical tangents: the line always flows downward, so it never overshoots sideways
  function curve(pts, k) {
    let d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const b = pts[i], c = pts[i + 1], dy = (c[1] - b[1]) * k;
      d += "C" + b[0].toFixed(1) + " " + (b[1] + dy).toFixed(1) + " " + c[0].toFixed(1) + " " + (c[1] - dy).toFixed(1) + " " + c[0].toFixed(1) + " " + c[1].toFixed(1);
    }
    return d;
  }
  let count = 0;
  function create(host) {
    const id = "fl-mask-" + ++count;
    const svg = mk("svg", null, { class: "fl-tube", "aria-hidden": "true" });
    host.prepend(svg);
    const mask = mk("mask", mk("defs", svg), { id: id, maskUnits: "userSpaceOnUse" });
    const mpath = mk("path", mask, { fill: "none", stroke: "#fff", "stroke-linecap": "round" });
    const wall = mk("path", svg, { class: "fl-wall" });
    const bore = mk("path", svg, { class: "fl-bore" });
    const liq = mk("path", svg, { class: "fl-liq" });
    const sheen = mk("path", mk("g", svg, { mask: "url(#" + id + ")" }), { class: "fl-sheen" });
    const head = mk("g", svg, { class: "fl-head" });
    const ring = mk("circle", head), core = mk("circle", head);
    const t = { len: 0, ys: [] };

    t.set = function (pts, W, H, w) {
      const d = curve(pts, 0.5);
      svg.setAttribute("viewBox", "0 0 " + W.toFixed(1) + " " + H.toFixed(1));
      mask.setAttribute("x", -50); mask.setAttribute("y", -50);
      mask.setAttribute("width", W + 100); mask.setAttribute("height", H + 100);
      [wall, bore, liq, sheen, mpath].forEach(function (p) { p.setAttribute("d", d); });
      wall.setAttribute("stroke-width", w + 3);
      bore.setAttribute("stroke-width", w);
      liq.setAttribute("stroke-width", w - 4);
      mpath.setAttribute("stroke-width", w - 4);
      sheen.setAttribute("stroke-width", Math.max(2, (w - 4) * 0.4));
      ring.setAttribute("r", w / 2 + 1.5); core.setAttribute("r", Math.max(2, w / 4));
      t.len = liq.getTotalLength();
      t.ys = [];
      for (let l = 0; l <= t.len; l += STEP) t.ys.push(liq.getPointAtLength(l).y);
      [liq, mpath].forEach(function (p) { p.style.strokeDasharray = t.len + " " + t.len; });
    };
    t.at = function (readY) {
      let i = 0;
      while (i < t.ys.length && t.ys[i] <= readY) i++;
      return i >= t.ys.length ? t.len : Math.max(0, i - 1) * STEP;
    };
    t.draw = function (cur) {
      const off = (t.len - cur).toFixed(1);
      liq.style.strokeDashoffset = off; mpath.style.strokeDashoffset = off;
      if (cur > 1) {
        const p = liq.getPointAtLength(Math.min(cur, t.len));
        head.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
        head.style.opacity = 1;
      } else head.style.opacity = 0;
    };
    return t;
  }
  window.FlowTube = { create: create, curve: curve };
})();