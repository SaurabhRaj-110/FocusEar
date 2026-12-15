// Acceptance smoke test: drives the real index.html in jsdom with stubbed media devices.
// It checks UI behaviour and labelling. It cannot test real cameras, microphones or models.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");

function load(getUserMedia) {
  const html = fs.readFileSync(path.join(__dirname, "../../index.html"), "utf8");
  const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "http://localhost/",
    beforeParse(w) {
      w.HTMLCanvasElement.prototype.getContext = () => ({ clearRect() {}, fillRect() {}, set fillStyle(v) {} });
      w.HTMLMediaElement.prototype.play = () => Promise.resolve();
      w.scrollTo = () => {};
      Object.defineProperty(w.navigator, "mediaDevices", { value: { getUserMedia, enumerateDevices: async () => [] }, configurable: true });
    } });
  return dom.window;
}
const deny = () => Promise.reject(new DOMException("denied", "NotAllowedError"));
const tick = () => new Promise(r => setTimeout(r, 20));
const click = (w, sel) => w.document.querySelector(sel).click();
const text = (w, sel) => w.document.querySelector(sel).textContent;

test("demo mode is labelled as simulation and shows no model output", () => {
  const w = load(deny); click(w, '[data-go="listen"]');
  assert.match(text(w, "#banner"), /DEMO MODE — SIMULATED SPEAKER EXTRACTION/);
  assert.match(text(w, "#out"), /no audio is produced/i);
  assert.equal(text(w, "#t-model"), "Not connected");
});
test("selecting and switching between two speakers updates the target", () => {
  const w = load(deny); click(w, '[data-go="listen"]');
  assert.equal(text(w, "#target"), "Listening to Speaker 1");
  w.document.querySelectorAll(".mk")[1].click();
  assert.equal(text(w, "#target"), "Listening to Speaker 2");
  click(w, "#b-next"); assert.equal(text(w, "#target"), "Listening to Speaker 1");
});
test("camera and microphone permission denied are explained", async () => {
  const w = load(deny); click(w, '[data-go="listen"]'); click(w, "#b-start"); await tick();
  assert.equal(w.document.querySelector("#err").hidden, false);
  assert.match(text(w, "#err"), /permission was denied/i);
  assert.match(text(w, "#b-start"), /Start listening/);
});
test("live capture mode reports that no model is connected", async () => {
  const w = load(deny); click(w, '[data-go="listen"]'); click(w, "#m-live");
  assert.match(text(w, "#banner"), /MODEL NOT CONNECTED/);
  assert.match(text(w, "#out"), /Model not connected/);
  click(w, "#b-start"); await tick();
  assert.equal(text(w, "#t-model"), "Not connected");
});
test("failure preview: target lost clears the target and never picks someone else", () => {
  const w = load(deny); click(w, '[data-go="listen"]');
  const sel = w.document.querySelector("#fail"); sel.value = "target_lost"; sel.dispatchEvent(new w.Event("change"));
  assert.equal(text(w, "#target"), "No target selected");
  assert.match(text(w, "#err"), /no longer visible/);
  assert.match(text(w, "#err"), /never switches to someone else/);
});
test("all 13 failure messages are offered", () => {
  const w = load(deny); assert.equal(w.document.querySelectorAll("#fail option").length, 14);
});
test("page has no network calls in its own script", () => {
  const html = fs.readFileSync(path.join(__dirname, "../../index.html"), "utf8");
  const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  assert.doesNotMatch(js, /\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/);
});
