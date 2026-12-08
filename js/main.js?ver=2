// Gate + intro only. The rest of the site (js/app.js, chapters, art, audio) loads after the reader decides.
const $ = s => document.querySelector(s), ch = {}, u = p => p + "?v=" + CONFIG.v, wait = ms => new Promise(r => setTimeout(r, ms));
const loadApp = cb => { const s = document.createElement("script"); s.src = u("js/app.js"); s.onload = cb; document.body.append(s); };
let saved = null; try { saved = JSON.parse(sessionStorage.getItem("ueh_gate")); } catch (e) {}

if (saved && saved.sound && saved.media) {
  // Same tab session (e.g. after "Continue"): no prompts, no intro.
  Object.assign(ch, saved); $("#gate").remove(); $("#intro").remove(); loadApp();
} else {
  document.querySelectorAll("#gate .row button").forEach(b => b.onclick = async () => {
    const g = b.parentNode.dataset.g, v = b.dataset.v;
    b.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    if (g === "media" && v === "allow") {
      delete ch.media; $("#enter").disabled = true;
      try { (await navigator.mediaDevices.getUserMedia({ video: true, audio: true })).getTracks().forEach(t => t.stop()); } catch (e) {} // denied also counts as a decision
    }
    ch[g] = v; $("#enter").disabled = !(ch.sound && ch.media);
  });
  $("#enter").onclick = async () => {
    try { sessionStorage.setItem("ueh_gate", JSON.stringify(ch)); } catch (e) {}
    $("#gate").remove(); $("#intro").hidden = false;
    await Promise.all([CONFIG.logo, ...CONFIG.flash].map(s => { const i = new Image(); i.src = u(s); return i.decode().catch(() => {}); }));
    const logo = $("#logo"), fl = $("#flash"); logo.src = u(CONFIG.logo);
    requestAnimationFrame(() => logo.classList.add("show")); await wait(CONFIG.logoMs);
    logo.classList.remove("show"); await wait(900);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const per = CONFIG.flashTotalMs / CONFIG.flash.length;
      for (const s of CONFIG.flash) { fl.src = u(s); fl.style.opacity = 1; await wait(per); }
      fl.style.opacity = 0;
    }
    loadApp(() => { $("#intro").classList.add("out"); setTimeout(() => $("#intro").remove(), 1000); });
  };
}
