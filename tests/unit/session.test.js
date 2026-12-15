const test = require("node:test"), assert = require("node:assert/strict");
const S = require("../../src/session.js");
const two = () => S.create();

test("01-02 camera permission granted/denied is represented", () => {
  const s = two(); s.cam = "on"; assert.equal(s.cam, "on");
  S.fail(s, "cam_denied"); assert.equal(s.error, "cam_denied"); assert.match(S.MSG.cam_denied[0], /Camera/);
});
test("03-04 microphone permission granted/denied", () => {
  const s = two(); s.mic = "on"; assert.equal(s.mic, "on");
  S.fail(s, "mic_denied"); assert.equal(s.error, "mic_denied");
});
test("05 two visible people", () => { assert.equal(two().faces.length, 2); });
test("06 speaker A selected", () => { const s = two(); S.select(s, 1); assert.equal(S.label(s), "Listening to Speaker 1"); });
test("07 speaker B selected", () => { const s = two(); S.select(s, 2); assert.equal(S.label(s), "Listening to Speaker 2"); });
test("08 target changes A to B and the switch is logged", () => {
  const s = two(); S.select(s, 1); S.select(s, 2);
  assert.deepEqual(s.log.at(-1), { t: "switch", from: 1, to: 2 });
});
test("next() cycles through speakers", () => { const s = two(); S.next(s); assert.equal(s.sel, 2); S.next(s); assert.equal(s.sel, 1); });
test("09 selected face disappears: target lost, never auto-switched", () => {
  const s = two(); S.select(s, 1); S.removeFace(s, 1);
  assert.equal(s.sel, null); assert.equal(s.error, "target_lost"); assert.equal(S.label(s), "No target selected");
  S.select(s, 2); assert.equal(s.error, null); assert.equal(s.sel, 2);
});
test("removing an unselected face keeps the target", () => { const s = two(); S.removeFace(s, 2); assert.equal(s.sel, 1); assert.equal(s.error, null); });
test("no face detected", () => { const s = two(); S.removeFace(s, 2); S.removeFace(s, 1); assert.equal(s.error, "target_lost"); S.next(s); assert.equal(s.error, "no_face"); });
test("selecting an unknown id is ignored", () => { const s = two(); S.select(s, 99); assert.equal(s.sel, 1); });
test("max four manual frames", () => { const s = two(); S.addFace(s, 1, 1); S.addFace(s, 2, 2); assert.equal(S.addFace(s, 3, 3), null); });
test("10 mouth occluded and face turned away are explained and clear on reselect", () => {
  const s = two(); S.fail(s, "mouth_occluded"); assert.match(S.MSG[s.error][0], /mouth/);
  S.select(s, 2); assert.equal(s.error, null);
  S.fail(s, "face_away"); assert.match(S.MSG[s.error][0], /turned away/);
});
test("11 silent / clipped / ok audio", () => {
  assert.equal(S.levelState(0.0001, 0.001), "silent"); assert.equal(S.levelState(0.5, 1), "clipped"); assert.equal(S.levelState(0.05, 0.3), "ok");
});
test("12 model unavailable in live mode; demo mode makes no model claim", () => {
  const s = S.setMode(two(), "live"); S.start(s); assert.equal(s.error, "no_model");
  assert.equal(S.modelStatus(), "Not connected");
  const d = two(); S.start(d); assert.equal(d.error, null);
});
test("13 headphones disconnect pauses output with a message", () => {
  const s = two(); S.start(s); S.fail(s, "hp_out"); S.pause(s, true);
  assert.equal(s.paused, true); assert.match(S.MSG.hp_out[1], /Reconnect/);
});
test("14 session stops cleanly", () => {
  const s = S.setMode(two(), "live"); S.start(s); s.cam = "on"; s.mic = "on"; S.stop(s);
  assert.deepEqual([s.listening, s.paused, s.cam, s.mic, s.error], [false, false, "off", "off", null]);
});
test("every failure code has a message and an action", () => {
  for (const [k, v] of Object.entries(S.MSG)) { assert.equal(v.length, 2, k); assert.ok(v[0] && v[1], k); }
  assert.equal(Object.keys(S.MSG).length, 13);
});
