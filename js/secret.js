(() => {
const S = CONFIG.secret; if (!S) return;
const K = "ueh_secret", debug = /debug/.test(location.search);
let curH = null, talking = false;
const get = () => { try { const o = JSON.parse(localStorage.getItem(K)) || {}; o.found = o.found || {}; return o; } catch (e) { return { found: {} }; } };
const set = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} };
const prog = () => { try { return JSON.parse(localStorage.getItem("ueh_progress")) || {}; } catch (e) { return {}; } };
const el = (tag, id, cls) => { const d = document.createElement(tag); if (id) d.id = id; if (cls) d.className = cls; return d; };
const allFound = () => { const k = Object.keys(S.hotspots || {}); return k.length > 0 && k.every(x => get().found[x]); };
function place(b, h) {
  if (h.fit) {
    const W = innerWidth, H = innerHeight, k = Math.max(W / h.fit[0], H / h.fit[1]);
    const p = h.pos || [.5, .5], ox = (W - h.fit[0] * k) * p[0], oy = (H - h.fit[1] * k) * p[1];
    b.style.left = (ox + h.x * k) + "px"; b.style.top = (oy + h.y * k) + "px";
    b.style.width = (h.w * k) + "px"; b.style.height = (h.h * k) + "px";
  } else {
    b.style.left = h.x + "%"; b.style.top = h.y + "%"; b.style.width = h.w + "%"; b.style.height = h.h + "%";
  }
}
addEventListener("resize", () => { const b = $(".hot"); if (b && curH) place(b, curH); });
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
function showRoom(name) {
  const r = (S.rooms || {})[name]; if (!r) return;
  const box = $("#secret"); box.innerHTML = "";
  const img = el("img"); img.src = u(r.img); img.alt = ""; box.append(img);
  const dirs = { up: "▲", down: "▼", left: "◀", right: "▶" };
  for (const d in (r.exits || {})) {
    const b = el("button", null, "arr " + d); b.textContent = dirs[d] || "▶"; b.setAttribute("aria-label", "Go " + d);
    b.onclick = () => showRoom(r.exits[d]); box.append(b);
  }
  if (r.text) { const p = el("p", null, "stxt"); p.textContent = r.text; box.append(p); }
  const x = el("button", null, "sx"); x.textContent = "✕"; x.setAttribute("aria-label", "Leave the secret");
  x.onclick = () => { box.hidden = true; }; box.append(x);
}
function openSecret() {
  let box = $("#secret"); if (!box) { box = el("div", "secret"); document.body.append(box); }
  box.hidden = false; showRoom(S.start);
}
function addBox() {
  const nav = $("#nav"); if (!nav || !allFound() || $("#pw")) return;
  const w = el("div", "pw"), i = el("input");
  i.type = "text"; i.placeholder = "Leave a message…"; i.autocomplete = "off"; i.spellcheck = false; i.maxLength = 40; i.setAttribute("aria-label", "Message");
  i.onkeydown = e => {
    if (e.key !== "Enter") return;
    const v = i.value.trim().replace(/\s+/g, " ").toUpperCase();
    if (v === (S.phrase || "SAVE ME").toUpperCase()) { i.value = ""; i.blur(); openSecret(); }
  };
  w.append(i); nav.append(w);
}
function onPage() {
  document.querySelectorAll(".hot").forEach(n => n.remove()); curH = null;
  const cur = prog().current, end = $("#endmark"), h = (S.hotspots || {})[cur]; if (!end || !h) return;
  const io = new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    const b = el("button", null, "hot" + (debug ? " dbg" : "")); b.tabIndex = -1; b.setAttribute("aria-hidden", "true");
    curH = h; place(b, h);
    b.onclick = () => { const st = get(); st.found[cur] = 1; set(st); addBox(); if (h.say) say(h.say); };
    document.body.append(b);
  }); io.observe(end);
}
const iv = setInterval(() => {
  const pg = $("#page"), nav = $("#nav"); if (!pg || !nav) return; clearInterval(iv);
  new MutationObserver(onPage).observe(pg, { childList: true });
  onPage(); addBox();
}, 300);
})();
