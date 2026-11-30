// Kavach mobile app: one big button -> listen -> scam brain -> warn aloud, alert family, help after.
const $ = (id) => document.getElementById(id);
const app = $("app");

const T = {
  en: {
    hello1: "Namaste,", hello2: "shall I guard this call?", protect: "Tap to protect", hint: "Put the call on speaker · Never recorded",
    safe: "All safe.", listening: "I’m listening.", careful: "Careful.", carefulSub: "Something’s wrong.",
    sayIdle: "Listening to the call…", info: "Info", stop: "Stop", danger: "Danger", scam1: "This is", scam2: "a scam.", hangNow: "Hang up now.", hangup: "Hang up",
    theySaid: "They said:", callEnded: "Call ended", sent1: "Did you send", sent2: "any money?", yes: "Yes, I did", no: "No",
    tellMe: "Or just tell me what happened…", help1: "Don’t worry.", help2: "Let’s get help.",
    call1930: "Call 1930 now", fast: "The sooner you call, the better the chance to stop the money.",
    tell: "Tell us what happened", speak: "Tap and speak", speaking: "Listening… tap to finish",
    placeholder: "Or type here", make: "Write my complaint", making: "Writing…", copy: "Copy", copied: "Copied ✓",
    portal: "Open portal", done: "Done", details: "Call details and demo", heard: "What Kavach heard",
    empty: "Nothing yet.", risk: "Risk", demo: "Try a demo call (no phone needed)",
    family: "Your family has been alerted", familyDemo: "Family alert ready (demo mode)",
    noKey: "Sarvam key not set, so live listening is off. Open “Call details and demo” below to try a demo call.",
    noMic: "Microphone permission is needed. Allow it in your browser settings and try again.",
    noServer: "Can’t reach Kavach. Check your internet and try again.",
    noComplaint: "Couldn’t write the complaint. Please call 1930 directly.",
    types: { digital_arrest: "Fake police", bank_kyc: "Fake bank", otp_or_upi_pin: "OTP / PIN theft", remote_access_app: "Screen-share trick",
      electricity_bill: "Fake electricity board", family_emergency: "Fake emergency", lottery_prize: "Fake prize", investment: "Fake investment", none: "Scam call" },
    why: { digital_arrest: "Police never arrest anyone over the phone.", bank_kyc: "Banks never ask for KYC or OTP on a call.",
      otp_or_upi_pin: "Never share your OTP or UPI PIN. Banks never ask.", remote_access_app: "Don’t install any app or share your screen.",
      electricity_bill: "The electricity board never asks for money like this.", family_emergency: "Call your family member on their own number first.",
      lottery_prize: "No real prize asks you to pay a fee.", investment: "No one can promise guaranteed returns.", none: "Don’t share OTP, PIN or send money." },
  },
  hi: {
    hello1: "नमस्ते,", hello2: "क्या मैं इस कॉल की रक्षा करूँ?", protect: "दबाकर सुरक्षित करें", hint: "कॉल स्पीकर पर रखें · कुछ रिकॉर्ड नहीं होता",
    safe: "सब ठीक है।", listening: "मैं सुन रहा हूँ।", careful: "सावधान।", carefulSub: "कुछ गड़बड़ है।",
    sayIdle: "कॉल सुन रहा हूँ…", info: "जानकारी", stop: "बंद", danger: "खतरा", scam1: "यह", scam2: "फ्रॉड है।", hangNow: "फ़ोन काटिए।", hangup: "फ़ोन काटें",
    theySaid: "उन्होंने कहा:", callEnded: "कॉल खत्म", sent1: "क्या आपने", sent2: "पैसे भेजे?", yes: "हाँ, भेजे", no: "नहीं",
    tellMe: "या बस बताइए क्या हुआ…", help1: "घबराइए मत।", help2: "मदद लेते हैं।",
    call1930: "अभी 1930 पर कॉल करें", fast: "जितनी जल्दी कॉल करेंगे, पैसे रुकने का मौका उतना ज़्यादा।",
    tell: "बताइए क्या हुआ", speak: "दबाइए और बोलिए", speaking: "सुन रहा है… पूरा होने पर दबाइए",
    placeholder: "या यहाँ लिखिए", make: "मेरी शिकायत लिखें", making: "लिख रहा है…", copy: "कॉपी करें", copied: "कॉपी हो गया ✓",
    portal: "पोर्टल खोलें", done: "हो गया", details: "कॉल की जानकारी और डेमो", heard: "कवच ने क्या सुना",
    empty: "अभी कुछ नहीं।", risk: "खतरा", demo: "डेमो कॉल आज़माएँ (फ़ोन की ज़रूरत नहीं)",
    family: "परिवार को बता दिया गया है", familyDemo: "परिवार को अलर्ट तैयार (डेमो)",
    noKey: "Sarvam key नहीं मिली, लाइव सुनना बंद है। नीचे “कॉल की जानकारी और डेमो” खोलकर डेमो आज़माएँ।",
    noMic: "माइक्रोफ़ोन की अनुमति चाहिए। ब्राउज़र सेटिंग में अनुमति दें और फिर से दबाएँ।",
    noServer: "कवच से जुड़ नहीं पाए। इंटरनेट देखें और फिर से कोशिश करें।",
    noComplaint: "शिकायत नहीं लिख पाए। सीधे 1930 पर कॉल करें।",
    types: { digital_arrest: "नकली पुलिस", bank_kyc: "नकली बैंक", otp_or_upi_pin: "OTP / PIN की चोरी", remote_access_app: "स्क्रीन शेयर धोखा",
      electricity_bill: "नकली बिजली विभाग", family_emergency: "नकली इमरजेंसी", lottery_prize: "नकली इनाम", investment: "नकली निवेश", none: "फ्रॉड कॉल" },
    why: { digital_arrest: "पुलिस कभी फ़ोन पर अरेस्ट नहीं करती।", bank_kyc: "बैंक फ़ोन पर KYC या OTP नहीं माँगता।",
      otp_or_upi_pin: "OTP या UPI पिन किसी को मत बताइए।", remote_access_app: "कोई ऐप डाउनलोड या स्क्रीन शेयर मत कीजिए।",
      electricity_bill: "बिजली विभाग ऐसे पैसे नहीं माँगता।", family_emergency: "पहले परिवार वाले को उनके नंबर पर कॉल कीजिए।",
      lottery_prize: "इनाम के लिए पैसे नहीं देने पड़ते।", investment: "कोई पक्का मुनाफ़ा नहीं दे सकता।", none: "OTP, पिन या पैसे मत दीजिए।" },
  },
};

let lang = "en";
try { lang = localStorage.getItem("kavach-lang") || "en"; } catch (_) {}
const t = (k) => T[lang][k] ?? T.en[k];

let socket = null, audioCtx = null, micStream = null, workletNode = null;
let mode = "guard", running = false, peak = "green", lastRisk = { level: "green", scam_type: "none" };
let callLines = [], timerId = null, startedAt = 0, audioQueue = Promise.resolve(), keyLoaded = true;

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  $("description").placeholder = t("placeholder");
  $("langQuick").textContent = lang === "en" ? "हिंदी" : "EN";
  document.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderRisk(lastRisk);
}
document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("kavach-lang", lang); } catch (_) {}
  applyLang();
}));

function show(screen) {
  app.dataset.screen = screen;
  $("themeColor").setAttribute("content", "#05060A");
  if (screen === "danger") $("topTag").textContent = T[lang].types[lastRisk.scam_type] || T[lang].types.none;
  else if (screen === "after" || screen === "help") $("topTag").textContent = t("callEnded");
  else if (screen === "ready") $("topTag").textContent = "";
  $("brand").textContent = screen === "danger" ? "⚠ " + t("danger") : "Kavach";
}

function toast(msg, ms = 6000) {
  $("toast").textContent = msg; $("toast").hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => ($("toast").hidden = true), ms);
}

function renderRisk(r) {
  app.dataset.level = r.level;
  $("riskScore").textContent = r.score ?? 0;
  $("dangerWhy").textContent = T[lang].why[r.scam_type] || T[lang].why.none;
  $("listenTitle").textContent = r.level === "yellow" ? t("careful") : t("safe");
  $("listenSub").textContent = r.level === "yellow" ? t("carefulSub") : t("listening");
  $("flags").innerHTML = "";
  (r.flags || []).slice(0, 8).forEach((f) => { const s = document.createElement("span"); s.className = "flag"; s.textContent = f; $("flags").appendChild(s); });
  if (app.dataset.screen === "danger") $("topTag").textContent = T[lang].types[r.scam_type] || T[lang].types.none;
  if (r.level !== "green" && (r.flags || []).length) $("dangerSay").textContent = `${t("theySaid")} “${r.flags[0]}”`;
}

function addLine(text) {
  const box = $("transcript");
  box.querySelector(".muted")?.remove();
  const p = document.createElement("p"); p.textContent = text; box.appendChild(p);
  box.scrollTop = box.scrollHeight;
}

function speak(msg) {
  audioQueue = audioQueue.then(() => new Promise((resolve) => {
    if (msg.audio) {
      const a = new Audio(`data:audio/wav;base64,${msg.audio}`);
      a.onended = resolve; a.onerror = resolve; a.play().catch(resolve);
    } else if ("speechSynthesis" in window && msg.text) {
      const u = new SpeechSynthesisUtterance(msg.text);
      u.lang = lang === "hi" ? "hi-IN" : "en-IN"; u.rate = 0.95;
      u.onend = resolve; u.onerror = resolve; speechSynthesis.speak(u);
    } else resolve();
  }));
}
async function sayLine(key) {
  try {
    const r = await fetch("/api/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, lang }) });
    speak(await r.json());
  } catch (_) {}
}

function startTimer() {
  startedAt = Date.now(); clearInterval(timerId);
  timerId = setInterval(() => {
    const s = Math.floor((Date.now() - startedAt) / 1000);
    if (app.dataset.screen === "listen") $("topTag").textContent = `● ${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }, 1000);
}

function onMessage(ev) {
  const m = JSON.parse(ev.data);
  if (m.type === "status" && m.message === "listening") {
    if (mode === "describe") { $("micBtn").classList.add("on"); $("micText").textContent = t("speaking"); }
    else { show("listen"); startTimer(); }
  } else if (m.type === "transcript") {
    if (mode === "describe") $("description").value = `${$("description").value} ${m.text}`.trim();
    else { callLines.push(m.text); addLine(m.text); $("liveSay").textContent = `“${m.text.length > 90 ? m.text.slice(0, 88) + "…" : m.text}”`; }
  } else if (m.type === "risk") {
    lastRisk = m; renderRisk(m);
    const rank = { green: 0, yellow: 1, red: 2 };
    if (rank[m.level] > rank[peak]) peak = m.level;
    if (m.level === "red" && running) show("danger");
  } else if (m.type === "speak") {
    speak(m);
  } else if (m.type === "alert") {
    $("familyText").textContent = m.sent ? t("family") : t("familyDemo");
    $("familyChip").hidden = false;
  } else if (m.type === "call_ended") {
    finishCall(m.peak);
  } else if (m.type === "error") {
    toast(m.message);
  }
}

async function openSocket(wsMode) {
  mode = wsMode;
  const proto = location.protocol === "https:" ? "wss" : "ws";
  socket = new WebSocket(`${proto}://${location.host}/ws/listen?mode=${wsMode}&lang=${lang}`);
  socket.binaryType = "arraybuffer";
  socket.onmessage = onMessage;
  socket.onclose = () => { if (mode === "describe") stopDescribe(false); };
  const ok = await new Promise((res) => {
    socket.onopen = () => res(true); socket.onerror = () => res(false);
    setTimeout(() => res(socket.readyState === WebSocket.OPEN), 8000);
  });
  if (!ok) toast(t("noServer"));
  return ok;
}

async function startMic() {
  micStream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
  audioCtx = new AudioContext();
  await audioCtx.audioWorklet.addModule("/static/mic-worklet.js");
  workletNode = new AudioWorkletNode(audioCtx, "mic-processor");
  workletNode.port.onmessage = (e) => { if (socket && socket.readyState === WebSocket.OPEN) socket.send(e.data); };
  audioCtx.createMediaStreamSource(micStream).connect(workletNode);
}
function stopMic() {
  workletNode?.disconnect(); workletNode = null;
  audioCtx?.close(); audioCtx = null;
  micStream?.getTracks().forEach((tr) => tr.stop()); micStream = null;
}

function resetCall() {
  callLines = []; peak = "green"; lastRisk = { level: "green", scam_type: "none", score: 0, flags: [] };
  $("transcript").innerHTML = `<p class="muted">${t("empty")}</p>`;
  $("liveSay").textContent = t("sayIdle"); $("dangerSay").textContent = "";
  $("familyChip").hidden = true; renderRisk(lastRisk);
}

async function startGuard() {
  if (!keyLoaded) { toast(t("noKey"), 9000); return; }
  resetCall();
  try { await navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => s.getTracks().forEach((x) => x.stop())); }
  catch (_) { toast(t("noMic")); return; }
  if (!(await openSocket("guard"))) return;
  running = true;
  try { await startMic(); } catch (_) { toast(t("noMic")); endCall(); }
}

function endCall() {
  if (!running) return;
  running = false; clearInterval(timerId); stopMic();
  if (socket && socket.readyState === WebSocket.OPEN) {
    try { socket.send(mode === "demo" ? JSON.stringify({ type: "end" }) : "stop"); } catch (_) {}
    const s = socket; setTimeout(() => { try { s.close(); } catch (_) {} }, 8000);
  }
  if (peak === "green") show("ready");
}

function finishCall(p) {
  running = false; clearInterval(timerId);
  if ((p || peak) !== "green") show("after"); else show("ready");
}

$("startBtn").addEventListener("click", startGuard);
$("stopBtn").addEventListener("click", endCall);
$("hangupBtn").addEventListener("click", () => { endCall(); show("after"); });
$("noBtn").addEventListener("click", () => { sayLine("safe"); show("ready"); });
$("yesBtn").addEventListener("click", () => { sayLine("money_sent"); show("help"); });
$("langQuick").addEventListener("click", () => {
  lang = lang === "en" ? "hi" : "en"; try { localStorage.setItem("kavach-lang", lang); } catch (_) {} applyLang();
});
$("infoBtn").addEventListener("click", () => { $("drawer").open = true; $("drawer").scrollIntoView({ behavior: "smooth" }); });
$("afterDone").addEventListener("click", () => show("ready"));
$("afterMic").addEventListener("click", () => { sayLine("money_sent"); show("help"); startDescribe(); });
$("doneBtn").addEventListener("click", () => {
  $("description").value = ""; $("complaintText").hidden = true; $("complaintActions").hidden = true; show("ready");
});

// Describe what happened, by voice
async function startDescribe() {
  if (!keyLoaded) { toast(t("noKey"), 9000); return; }
  try { if (!(await openSocket("describe"))) return; await startMic(); }
  catch (_) { toast(t("noMic")); stopDescribe(true); }
}
function stopDescribe(sendStop = true) {
  stopMic();
  if (sendStop && socket && socket.readyState === WebSocket.OPEN) {
    try { socket.send("stop"); } catch (_) {}
    const s = socket; setTimeout(() => { try { s.close(); } catch (_) {} }, 4000);
  }
  $("micBtn").classList.remove("on"); $("micText").textContent = t("speak"); mode = "guard";
}
$("micBtn").addEventListener("click", () => ($("micBtn").classList.contains("on") ? stopDescribe(true) : startDescribe()));

$("complaintBtn").addEventListener("click", async () => {
  const b = $("complaintBtn"); b.disabled = true; b.textContent = t("making");
  try {
    const r = await fetch("/api/complaint", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines: callLines, description: $("description").value }) });
    $("complaintText").textContent = (await r.json()).text;
    $("complaintText").hidden = false; $("complaintActions").hidden = false;
    $("complaintText").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (_) { toast(t("noComplaint")); }
  b.disabled = false; b.textContent = t("make");
});
$("copyBtn").addEventListener("click", () => navigator.clipboard.writeText($("complaintText").textContent).then(() => ($("copyBtn").textContent = t("copied"))));

// Demo calls: same brain, scripted lines, no microphone
async function runDemo(script) {
  if (running) return;
  resetCall(); $("drawer").open = false; window.scrollTo({ top: 0, behavior: "smooth" });
  if (!(await openSocket("demo"))) return;
  running = true; show("listen"); startTimer();
  await new Promise((r) => setTimeout(r, 2500));
  for (const line of script.lines) {
    if (!running || socket.readyState !== WebSocket.OPEN) return;
    socket.send(JSON.stringify({ type: "line", text: line }));
    await new Promise((r) => setTimeout(r, 3000));
  }
  if (running) { running = false; clearInterval(timerId); socket.send(JSON.stringify({ type: "end" })); }
  const s = socket; setTimeout(() => { try { s.close(); } catch (_) {} }, 8000);
}
fetch("/api/demo-scripts").then((r) => r.json()).then((list) => list.forEach((s) => {
  const b = document.createElement("button"); b.textContent = s.title; b.onclick = () => runDemo(s); $("demoButtons").appendChild(b);
})).catch(() => {});

fetch("/health").then((r) => r.json()).then((h) => { keyLoaded = !!h.sarvam_key_loaded; if (!keyLoaded) toast(t("noKey"), 9000); }).catch(() => {});

$("toast").addEventListener("click", () => ($("toast").hidden = true));
applyLang();
