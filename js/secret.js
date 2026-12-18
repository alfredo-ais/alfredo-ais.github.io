(() => {
const S = CONFIG.secret; if (!S) return;
const K = "ueh_secret", debug = /debug/.test(location.search); let talking = false;
const get = () => { try { const o = JSON.parse(localStorage.getItem(K)) || {}; o.found = o.found || {}; return o; } catch (e) { return { found: {} }; } };
const set = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} };
const prog = () => { try { return JSON.parse(localStorage.getItem("ueh_progress")) || {}; } catch (e) { return {}; } };
const el = (tag, id, cls) => { const d = document.createElement(tag); if (id) d.id = id; if (cls) d.className = cls; return d; };
const allFound = () => { const k = Object.keys(S.hotspots || {}); return k.length > 0 && k.every(x => get().found[x]); };
function say(lines) {
  if (talking) return; talking = true;
  let box = $("#say"); if (!box) { box = el("div", "say"); document.body.append(box); }
  const L = lines.slice(0, 2), ms = S.sayMs || 2600; let i = 0;
  const next = () => {
    if (i >= L.length) { setTimeout(() => { talking = false; }, 900); return; }
    box.textContent = L[i++]; box.classList.add("on");
    setTimeout(() => { box.classList.remove("on"); setTimeout(next, 900); }, ms);
  };
  next();
}
function fillEyes(box) {
  const f = el("div", null, "sfill"), src = ((CONFIG.eyes || {}).images || [])[0];
  const svg = '<svg viewBox="0 0 60 30"><ellipse cx="30" cy="15" rx="28" ry="13" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="30" cy="15" r="8"/></svg>';
  const mk = () => { const d = el("div", null, "se"); d.style.cssText = "left:" + Math.random() * 94 + "%;top:" + Math.random() * 94 + "%;width:" + (30 + Math.random() * 120) + "px;--o:" + (.4 + Math.random() * .5); d.innerHTML = src ? '<img src="' + u(src) + '" alt="">' : svg; return d; };
  for (let i = 0; i < 46; i++) { const d = mk(); f.append(d); setTimeout(() => d.classList.add("on"), Math.random() * 1500); }
  box.append(f);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tm = setInterval(() => {
    if (box.hidden || !f.isConnected) return clearInterval(tm);
    const d = f.children[Math.floor(Math.random() * f.children.length)]; d.classList.remove("on");
    setTimeout(() => { d.style.left = Math.random() * 94 + "%"; d.style.top = Math.random() * 94 + "%"; d.classList.add("on"); }, 900);
  }, 350);
}
async function openSecret() {
  const c = S.chapter || {}; let h = "<p>[Hidden chapter]</p>";
  try { h = await (await fetch(u(c.file))).text(); } catch (e) {}
  let box = $("#secret"); if (!box) { box = el("div", "secret"); document.body.append(box); }
  box.innerHTML = ""; box.hidden = false;
  if (c.art) { const img = el("img"); img.src = u(c.art); img.alt = ""; box.append(img); }
  fillEyes(box);
  const t = el("div", null, "stxt"); t.innerHTML = h; box.append(t);
  const b = el("button", null, "back"); b.textContent = "\u2190 Back to the story"; b.onclick = () => { box.hidden = true; }; t.append(b);
  box.scrollTop = 0;
}
function addBox() {
  const nav = $("#nav"); if (!nav || !allFound() || $("#pw")) return;
  const w = el("div", "pw"), i = el("input");
  i.type = "text"; i.placeholder = "Leave a message\u2026"; i.autocomplete = "off"; i.spellcheck = false; i.maxLength = 40; i.setAttribute("aria-label", "Message");
  i.onkeydown = e => {
    if (e.key !== "Enter") return;
    const v = i.value.trim().replace(/\s+/g, " ").toUpperCase();
    if (v === (S.phrase || "SAVE ME").toUpperCase()) { i.value = ""; i.blur(); openSecret(); }
  };
  w.append(i); nav.append(w);
}
function onPage() {
  const hs = $("#hots"); if (hs) hs.innerHTML = "";
  const cur = prog().current, end = $("#endmark"), h = (S.hotspots || {})[cur]; if (!hs || !end || !h) return;
  const io = new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    const b = el("button", null, "hot" + (debug ? " dbg" : "")); b.tabIndex = -1; b.setAttribute("aria-hidden", "true");
    b.style.cssText = "left:" + h.x + "%;top:" + h.y + "%;width:" + h.w + "%;height:" + h.h + "%";
    b.onclick = () => { const st = get(); st.found[cur] = 1; set(st); addBox(); if (h.say) say(h.say); };
    hs.append(b);
  }); io.observe(end);
}
const iv = setInterval(() => {
  const pg = $("#page"), nav = $("#nav"); if (!pg || !nav) return; clearInterval(iv);
  new MutationObserver(onPage).observe(pg, { childList: true });
  onPage(); addBox();
}, 300);
})();
