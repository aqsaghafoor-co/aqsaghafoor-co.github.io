// ===== reel-pose.js: pure maths for the video ring (no DOM). Tests: node reel-pose.test.js =====
(function (root) {
  var REEL_SLOTS = 16;
  var DEAL = 0.55;                       // har card formation ka itna hissa leta hai, baaki stagger hai

  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function wrap(a) { return ((a + 180) % 360 + 360) % 360 - 180; }

  // card ka angle: 0 = ring ka door wala beech, +-180 = camera ke sab se qareeb
  function reelAngle(slot, angle, slots) {
    slots = slots || REEL_SLOTS;
    return wrap(slot * 360 / slots + angle);
  }

  // expansion 0..1 -> scene (radius, tilt, roll, perspective, card scale)
  function sceneAt(e) {
    return { radius: lerp(460, 1800, e), tilt: lerp(-22, 0, e), roll: lerp(-20, 0, e), perspective: lerp(1000, 450, e), scale: lerp(0.52, 2.3, e) };
  }

  // cubic-bezier(.5, 0, .15, 1)
  function ease(x) {
    var x1 = 0.5, y1 = 0, x2 = 0.15, y2 = 1;
    function bez(t, a, b) { var m = 1 - t; return 3 * m * m * t * a + 3 * m * t * t * b + t * t * t; }
    x = clamp(x);
    var lo = 0, hi = 1, t = x;
    for (var i = 0; i < 24; i++) {
      t = (lo + hi) / 2;
      if (bez(t, x1, x2) < x) lo = t; else hi = t;
    }
    return bez(t, y1, y2);
  }

  function reelPose(angle, formation, scene) {
    var around = ((angle + 180) % 360 + 360) % 360;
    var order = around / 360;
    var t = clamp((formation - order * (1 - DEAL)) / DEAL);
    var dealt = 1 - Math.pow(1 - t, 3);                 // ease-out cubic
    var placed = -180 + around * dealt;                 // front se apni jagah tak
    var r = placed * Math.PI / 180;
    var radius = scene.radius - (1 - dealt) * order * 24;
    var z = -Math.cos(r) * radius;
    return {
      x: -Math.sin(r) * radius,
      y: 0,
      z: z,
      yaw: placed,
      scale: scene.scale,
      appear: Math.min(1, t * 2.5),                     // intezar karta stack kabhi nazar nahi aata
      behindCamera: z > scene.perspective - 60
    };
  }

  var api = { REEL_SLOTS: REEL_SLOTS, DEAL: DEAL, clamp: clamp, lerp: lerp, wrap: wrap, reelAngle: reelAngle, sceneAt: sceneAt, ease: ease, reelPose: reelPose };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ReelPose = api;
})(typeof window !== "undefined" ? window : this);