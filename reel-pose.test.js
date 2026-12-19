// node reel-pose.test.js
const assert = require("assert");
const { reelAngle, sceneAt, ease, reelPose } = require("./reel-pose.js");
const near = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, a + " != " + b);
let n = 0;
function test(name, fn) { fn(); n++; console.log("ok  " + name); }

test("reelAngle stays in [-180, 180)", () => {
  for (let s = 0; s < 16; s++) for (let a = -900; a <= 900; a += 37) {
    const v = reelAngle(s, a);
    assert.ok(v >= -180 && v < 180, v);
  }
});
test("slot 0 is far centre, slot 8 is nearest the camera", () => {
  near(reelAngle(0, 0), 0);
  near(reelAngle(8, 0), -180);
});
test("sceneAt matches the spec at both ends", () => {
  assert.deepStrictEqual(sceneAt(0), { radius: 460, tilt: -22, roll: -20, perspective: 1000, scale: 0.52 });
  assert.deepStrictEqual(sceneAt(1), { radius: 1800, tilt: 0, roll: 0, perspective: 450, scale: 2.3 });
});
test("ease runs 0 -> 1 and never goes backwards", () => {
  near(ease(0), 0); near(ease(1), 1);
  let p = -1; for (let x = 0; x <= 1; x += 0.02) { const v = ease(x); assert.ok(v >= p - 1e-9); p = v; }
});
test("formation 0: stacked at the front, invisible", () => {
  const sc = sceneAt(0);
  for (let a = -180; a < 180; a += 22.5) {
    const p = reelPose(a, 0, sc);
    near(p.x, 0, 1e-6); assert.ok(p.z > 0); assert.strictEqual(p.appear, 0);
  }
});
test("formation 1: every card sits on the ring at its own angle", () => {
  const sc = sceneAt(1);
  for (let a = -180; a < 180; a += 22.5) {
    const p = reelPose(a, 1, sc), r = a * Math.PI / 180;
    near(p.yaw, a); near(p.appear, 1);
    near(p.x, -Math.sin(r) * sc.radius); near(p.z, -Math.cos(r) * sc.radius);
  }
});
test("cards are dealt in order around the ring", () => {
  const sc = sceneAt(0);
  const early = reelPose(-170, 0.3, sc).appear, late = reelPose(170, 0.3, sc).appear;
  assert.ok(early > late);
});
test("appear only grows as formation grows", () => {
  const sc = sceneAt(0);
  for (const a of [-170, -90, 0, 90, 170]) {
    let p = -1; for (let f = 0; f <= 1.0001; f += 0.05) { const v = reelPose(a, f, sc).appear; assert.ok(v >= p); p = v; }
  }
});
test("behindCamera: nearest card is behind a level camera, far card is not", () => {
  const sc = sceneAt(1);
  assert.strictEqual(reelPose(180 - 1e-9, 1, sc).behindCamera, true);
  assert.strictEqual(reelPose(0, 1, sc).behindCamera, false);
});
test("pure: same input, same output, scene untouched", () => {
  const sc = Object.freeze(sceneAt(0.4));
  assert.deepStrictEqual(reelPose(33, 0.6, sc), reelPose(33, 0.6, sc));
});
console.log("\n" + n + " tests passed");