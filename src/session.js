/* FocusEar session logic: pure state, no DOM, no media. Source of truth.
   tools/sync_session.py inlines this file into index.html. Tested in tests/unit. */
const FocusSession = (() => {
  const MSG = {
    cam_denied: ["Camera permission was denied.", "Allow camera access in your browser’s site settings, then press Start listening."],
    mic_denied: ["Microphone permission was denied.", "Allow microphone access in site settings, then press Start listening."],
    no_face: ["No face detected.", "Point the rear camera at the group, then tap the preview to place a frame (manual prototype; no automatic detection)."],
    target_lost: ["Selected speaker is no longer visible.", "Select the person again. FocusEar never switches to someone else on its own."],
    mouth_occluded: ["The selected speaker’s mouth is covered.", "Ask them to uncover it or select someone else. Extraction would be unreliable."],
    face_away: ["Visual tracking is uncertain: the face is turned away.", "Aim the camera at the face or select another person."],
    no_audio: ["No microphone audio is available.", "Close other apps that use the microphone, then restart listening."],
    no_sync: ["Audio-video synchronisation is not available.", "Extraction needs aligned audio and video. Not implemented in this prototype."],
    no_model: ["AV-TSE engine is unavailable. You are viewing the interface demo, not extracted speech.", "No model is connected in this build."],
    too_slow: ["Processing is too slow for live listening.", "The model cannot keep up on this device. A smaller model or window is needed."],
    no_output: ["Audio output is unavailable.", "Connect wired headphones or choose another output."],
    hp_out: ["Headphones disconnected.", "Output is paused. Reconnect headphones, then resume."],
    low_conf: ["Extraction confidence is low.", "Only shown when a connected model reports a real confidence value. None is connected."],
  };
  const create = () => ({ mode: "demo", faces: [{ id: 1, x: 30, y: 42 }, { id: 2, x: 72, y: 47 }],
    sel: 1, listening: false, paused: false, cam: "off", mic: "off", error: null, log: [] });
  const has = (s, id) => s.faces.some(f => f.id === id);
  const fail = (s, code) => { if (MSG[code]) s.error = code; return s; };
  const clear = s => { s.error = null; return s; };
  const addFace = (s, x, y) => {
    if (s.faces.length >= 4) return null;
    const id = s.faces.reduce((m, f) => Math.max(m, f.id), 0) + 1;
    s.faces.push({ id, x, y }); if (s.error === "no_face") s.error = null; return id;
  };
  const select = (s, id) => {
    if (!has(s, id)) return s;
    if (s.sel !== id) s.log.push({ t: "switch", from: s.sel, to: id });
    s.sel = id; if (s.error === "target_lost" || s.error === "face_away" || s.error === "mouth_occluded") s.error = null; return s;
  };
  const next = s => {
    if (!s.faces.length) return fail(s, "no_face");
    const i = s.faces.findIndex(f => f.id === s.sel);
    return select(s, s.faces[(i + 1) % s.faces.length].id);
  };
  const loseTarget = s => { s.sel = null; return fail(s, "target_lost"); };
  const removeFace = (s, id) => {
    s.faces = s.faces.filter(f => f.id !== id);
    if (s.sel === id) return loseTarget(s);   // never auto-switch to another person
    if (!s.faces.length) fail(s, "no_face"); return s;
  };
  const setMode = (s, m) => { s.mode = m === "live" ? "live" : "demo"; return s; };
  const start = s => { s.listening = true; s.paused = false;
    if (s.mode === "live") fail(s, "no_model"); return s; };   // no model is integrated
  const stop = s => { s.listening = false; s.paused = false; s.cam = "off"; s.mic = "off"; s.error = null; return s; };
  const pause = (s, p) => { s.paused = p; return s; };
  const levelState = (rms, peak) => peak >= 0.99 ? "clipped" : rms < 0.002 ? "silent" : "ok";
  const label = s => s.sel == null ? "No target selected" : "Listening to Speaker " + s.sel;
  const modelStatus = () => "Not connected";
  return { MSG, create, fail, clear, addFace, select, next, loseTarget, removeFace, setMode, start, stop, pause, levelState, label, modelStatus };
})();
if (typeof module !== "undefined") module.exports = FocusSession;
