(() => {
const C = CONFIG, N = C.chapters.length, K = "ueh_progress", app = $("#app"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let P = { unlocked: 0, read: [], current: 0 }, a = null, muted = ch.sound !== "on", eyeTimer;
try { P = { ...P, ...JSON.parse(localStorage.getItem(K)) }; } catch (e) {}
const save = () => { try { localStorage.setItem(K, JSON.stringify(P)); } catch (e) {} };
const lvl = i => N > 1 ? i / (N - 1) : 0, lerp = (r, t) => r[0] + (r[1] - r[0]) * t;
const SCENE = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><filter id="w"><feTurbulence baseFrequency=".03" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="7"/></filter></defs>
<rect width="800" height="500" fill="#f7f1e1"/><g filter="url(#w)" stroke="#5a4a3a" stroke-width="3">
<circle id="sun" cx="660" cy="80" r="45" fill="#f4d03f"/>
<ellipse cx="200" cy="90" rx="70" ry="30" fill="#bfe3f5"/><ellipse cx="450" cy="60" rx="60" ry="25" fill="#bfe3f5"/>
<rect x="120" y="270" width="24" height="110" fill="#8b5a2b"/><circle cx="132" cy="220" r="60" fill="#6cbf4b"/>
<rect x="300" y="240" width="170" height="140" fill="#c0392b"/><polygon points="285,240 385,155 485,240" fill="#3b7dd8"/>
<rect x="320" y="270" width="50" height="45" fill="#fff"/><rect x="410" y="300" width="40" height="80" fill="#8b5a2b"/>
<path d="M0 380 Q400 365 800 385 L800 500 L0 500Z" fill="#7ccf5a"/></g></svg>`;
const EYE = `<svg viewBox="0 0 60 30"><ellipse cx="30" cy="15" rx="28" ry="13" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="30" cy="15" r="8"/></svg>`;
app.hidden = false;
app.innerHTML = `<div id="scene"></div><div id="vig"></div><div id="eyes"></div><main><article id="page"></article></main><div id="tools"><div id="chap"><button id="book" aria-label="Chapters">📖</button><nav id="nav"><ul></ul></nav></div><button id="allow" title="Allow camera and sound" aria-label="Allow camera and sound">📷</button><button id="mute"></button></div><small id="msg"></small><button id="erase">Erase my data</button>`;
const ICON = { locked: "🔒", read: "✔", open: "🙂" };
const nav = () => {
  $("#nav ul").innerHTML = C.chapters.map((c, i) => {
    const s = i > P.unlocked ? "locked" : P.read.includes(i) ? "read" : "open";
    return '<li class="' + s + (i === P.current ? " cur" : "") + '" data-i="' + i + '"><span>' + ICON[s] + "</span> " + c.title + "</li>";
  }).join("");
};
function sound(i) {
  if (a) { a.pause(); a = null; } const c = C.chapters[i]; if (!c.audio) return;
  const t = lvl(i); a = new Audio(u(c.audio)); a.loop = true; a.muted = muted;
  a.volume = C.volume.min + (C.volume.max - C.volume.min) * t;
  a.preservesPitch = false; a.playbackRate = 1 - 0.3 * t;
  a.play().catch(() => {});
}
function eyes(i) {
  clearTimeout(eyeTimer); $("#eyes").innerHTML = "";
  const t = lvl(i), E = C.eyes; if (reduce || !t || !E) return;
  const spawn = () => {
    const box = $("#eyes");
    if (box.children.length < Math.round(lerp(E.maxAtOnce, t))) {
      const d = document.createElement("div"); d.className = "e";
      d.style.cssText = "left:" + Math.random() * 92 + "%;top:" + Math.random() * 90 + "%;width:" + lerp(E.size, t) * (.6 + Math.random() * .8) + "px;--o:" + lerp(E.opacity, t);
      d.innerHTML = E.images.length ? '<img src="' + u(E.images[Math.floor(Math.random() * E.images.length)]) + '" alt="">' : EYE;
      box.append(d); setTimeout(() => d.classList.add("on"), 50);
      setTimeout(() => { d.classList.remove("on"); setTimeout(() => d.remove(), 900); }, lerp(E.lifeMs, t) * (.7 + Math.random() * .6));
    }
    eyeTimer = setTimeout(spawn, lerp(E.gapMs, t) * (.6 + Math.random() * .8));
  };
  eyeTimer = setTimeout(spawn, 1500);
}
async function open(i) {
  P.current = i; save(); const c = C.chapters[i];
  app.style.setProperty("--creep", lvl(i)); app.style.setProperty("--dark", c.dark != null ? c.dark : lvl(i));
$("#scene").innerHTML = c.art ? '<img src="' + u(c.art) + '" alt=""' + (c.pos ? ' style="object-position:' + c.pos + '"' : "") + '>' : SCENE;
  let h; try { h = await (await fetch(u(c.file))).text(); } catch (e) { h = "<p>This chapter could not be loaded.</p>"; }
  const end = i < N - 1 ? '<label class="cont"><input type="checkbox" id="cont"> Continue with the story?</label>' : '<p class="end">The end.</p>';
  $("#page").innerHTML = h + end + '<i id="endmark"></i>';
  scrollTo(0, 0); nav(); sound(i); eyes(i);
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { if (!P.read.includes(i)) { P.read.push(i); save(); nav(); } o.disconnect(); } }).observe($("#endmark"));
  const k = $("#cont"); if (k) k.onchange = () => { if (!k.checked) return; P.unlocked = Math.max(P.unlocked, i + 1); P.current = i + 1; if (!P.read.includes(i)) P.read.push(i); save(); location.reload(); };
}
$("#nav ul").onclick = e => { const li = e.target.closest("li"); if (!li) return; const i = +li.dataset.i; if (i <= P.unlocked) open(i); else { li.classList.add("shake"); setTimeout(() => li.classList.remove("shake"), 400); } };
const mb = $("#mute"), lab = () => { mb.textContent = muted ? "🔇" : "🔊"; mb.setAttribute("aria-label", muted ? "Sound off" : "Sound on"); };
$("#book").onclick = () => $("#chap").classList.toggle("open");
mb.onclick = () => { muted = !muted; if (a) a.muted = muted; lab(); }; lab();
$("#allow").onclick = async () => {
  let ok = false;
  try { (await navigator.mediaDevices.getUserMedia({ video: true, audio: true })).getTracks().forEach(t => t.stop()); ok = true; } catch (e) {}
  muted = false; if (a) { a.muted = false; a.play().catch(() => {}); } lab();
  ch.sound = "on"; if (ok) ch.media = "allow";
  try { sessionStorage.setItem("ueh_gate", JSON.stringify(ch)); } catch (e) {}
  $("#msg").textContent = ok ? "Camera, microphone, and sound are on." : "Sound is on. Camera and microphone are blocked; change this in your browser's site settings.";
};
document.addEventListener("click", e => {
  if (e.target.closest("#erase")) { try { localStorage.clear(); sessionStorage.clear(); } catch (err) {} location.reload(); return; }
  if (reduce || Math.random() > .15 + .7 * lvl(P.current)) return;
  const s = $("#scene"); s.classList.add("glitch"); setTimeout(() => s.classList.remove("glitch"), 180);
});
open(Math.min(P.current, P.unlocked));
})();
