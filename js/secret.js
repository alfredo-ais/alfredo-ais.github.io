(() => {
const S = CONFIG.secret; if (!S) return;
const K = "ueh_secret", debug = /debug/.test(location.search);
const get = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
const set = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} };
const prog = () => { try { return JSON.parse(localStorage.getItem("ueh_progress")) || {}; } catch (e) { return {}; } };
const el = (tag, id, cls) => { const d = document.createElement(tag); if (id) d.id = id; if (cls) d.className = cls; return d; };
function showRoom(name) {
  const r = S.rooms[name]; if (!r) return;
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
  const st = get(); st.found = true; set(st);
  let box = $("#secret"); if (!box) { box = el("div", "secret"); document.body.append(box); }
  box.hidden = false; showRoom(S.start); addMenu();
}
function addMenu() {
  const ul = $("#nav ul"); if (!ul || !get().found || ul.querySelector(".sec")) return;
  const li = el("li", null, "sec"); li.textContent = "🗝 Secret";
  li.onclick = e => { e.stopPropagation(); openSecret(); }; ul.append(li);
}
function onPage() {
  document.querySelectorAll(".hot").forEach(n => n.remove());
  const end = $("#endmark"), h = (S.hotspots || {})[prog().current]; if (!end || !h) return;
  const io = new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    const b = el("button", null, "hot" + (debug ? " dbg" : "")); b.tabIndex = -1; b.setAttribute("aria-hidden", "true");
    b.style.cssText = "left:" + h.x + "%;top:" + h.y + "%;width:" + h.w + "%;height:" + h.h + "%";
    b.onclick = openSecret; document.body.append(b);
  }); io.observe(end);
}
const iv = setInterval(() => {
  const pg = $("#page"), ul = $("#nav ul"); if (!pg || !ul) return; clearInterval(iv);
  new MutationObserver(onPage).observe(pg, { childList: true });
  new MutationObserver(addMenu).observe(ul, { childList: true });
  onPage(); addMenu();
}, 300);
})();
