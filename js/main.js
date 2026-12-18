const T = (l, t, r, w) => ["tp", l, t, r, w || 5.5],
  S = (c, l, t, r) => ["st", l, t, r, c],
  E = (l, t, r, w) => ["ey", l, t, r, w || 2.2],
  Q = (l, t, r) => ["sq", l, t, r];
const DEC = [
  [
    T(-5, -3, -35),
    T(88, -3, 32),
    S("⭐", -9, 35, -10),
    S("🌼", 98, 60, 12),
    S("💖", 94, 92, 8),
  ],
  [
    T(-5, -3, -42),
    T(88, -3, 38),
    S("⭐", -9, 35, -14),
    S("🌼", 98, 60, 18),
    Q(70, 96, -4),
  ],
  [
    T(-6, -3, -50),
    T(89, -4, 46),
    T(35, 99, 4, 7),
    S("🌙", -10, 40, -8),
    S("✖", 98, 58, 14),
    Q(-4, 70, 80),
  ],
  [
    T(-12, 12, -62, 9),
    T(92, 70, 42, 8),
    T(-5, -4, -45),
    E(-9, 30, -8),
    E(99, 45, 10),
    E(96, 86, 0, 1.6),
    Q(-6, 60, 70),
    Q(72, -6, 6),
  ],
  [
    T(-14, 10, -66, 11),
    T(94, 18, 60, 10),
    T(2, 94, -14, 12),
    T(62, 98, 12, 9),
    E(-10, 25, -8, 2.8),
    E(99, 40, 10, 2.4),
    E(-8, 75, 6, 2),
    E(97, 80, -6, 3),
    E(45, -9, 4, 1.8),
    E(70, 104, 0, 2.2),
    Q(-6, 55, 70),
    Q(70, -7, 5),
    Q(80, 92, -12),
  ],
];
// Turns the pasted story text into paragraphs (an empty line starts a new one)
function esc(t) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function paras(t) {
  return String(t)
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => "<p>" + esc(x).replace(/\n/g, "<br>") + "</p>")
    .join("");
}
function deco(i) {
  $("#frame").dataset.l = i;
  $("#decor").innerHTML = DEC[i]
    .map((d) => {
      const p =
        "left:" +
        d[1] +
        "%;top:" +
        d[2] +
        "%;transform:rotate(" +
        d[3] +
        "deg);";
      if (d[0] == "tp")
        return '<i class="dc tp" style="' + p + "width:" + d[4] + 'rem"></i>';
      if (d[0] == "st")
        return (
          '<i class="dc st" style="' + p + 'font-style:normal">' + d[4] + "</i>"
        );
      if (d[0] == "ey")
        return (
          '<i class="dc ey" style="' +
          p +
          "width:" +
          d[4] +
          'rem"><img src="' +
          EYE +
          '" alt=""></i>'
        );
      return (
        '<svg class="dc sq" style="' +
        p +
        '" viewBox="0 0 100 40"><path d="M2 30 Q15 0 28 28 T55 26 T80 14 T98 30"/></svg>'
      );
    })
    .join("");
}
function eyes(i) {
  clearTimeout(timer);
  $("#eyes").innerHTML = "";
 if (i < 2) return;
const t = (i - 1) / (N - 2);
if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const go = () => {
    const b = $("#eyes");
    if (b.children.length < Math.round(L([1, 7], t))) {
      const d = document.createElement("div");
      d.className = "e";
      d.style.cssText =
        "left:" +
        Math.random() * 92 +
        "%;top:" +
        Math.random() * 90 +
        "%;width:" +
        L([40, 150], t) * (0.6 + Math.random() * 0.8) +
        "px;--o:" +
        L([0.15, 0.9], t);
      d.innerHTML = '<img src="' + EYE + '" alt="">';
      b.append(d);
      setTimeout(() => d.classList.add("on"), 50);
      setTimeout(
        () => {
          d.classList.remove("on");
          setTimeout(() => d.remove(), 900);
        },
        L([2500, 6000], t) * (0.7 + Math.random() * 0.6),
      );
    }
    timer = setTimeout(go, L([7000, 1500], t) * (0.6 + Math.random() * 0.8));
  };
  timer = setTimeout(go, 1200);
}
const bgm = new Audio();
bgm.loop = true;
bgm.volume = 0.5;
let soundOn = false;

function music(i) {
  const src = MUSIC[i];
  if (!src) return;
  if (!bgm.src.endsWith(src)) bgm.src = src;
  if (soundOn) bgm.play().catch(() => {});
}

$("#snd").onclick = () => {
  soundOn = !soundOn;
  $("#snd").textContent = soundOn ? "🔊" : "🔇";
  if (soundOn) bgm.play().catch(() => {});
  else bgm.pause();
};
const FOGC = ["#d5dcd2", "#c2cfc0", "#98ab9a", "#7b947f", "#6a3333"],
  LAMP = [0, 0, 0.3, 0.5, 0.7];
function show(i) {
  document.body.classList.remove("sec");
  music(5);
  const r = document.documentElement.style;
  r.setProperty("--creep", i / (N - 1));
  r.setProperty("--dark", DARK[i]);
  r.setProperty("--static", STATIC[i]);
  r.setProperty("--fogc", FOGC[i]);
  r.setProperty("--lamp", LAMP[i]);
  r.setProperty("--cbg", CARD[i][0]);
  r.setProperty("--cfg", CARD[i][1]);
  $("#bd").style.backgroundImage = "url(" + IMG[i] + ")";
  $("#pic").src = IMG[i];
  $("#txt").innerHTML =
    "<h1>" +
    esc(TITLE[i]) +
    "</h1>" +
    paras(TEXT[i]) +
    (i < N - 1
      ? '<label class="cont"><input type="checkbox"> Continue with the story?</label>'
      : "<p>The end.</p>");
  const c = $("#txt input");
  if (c) c.onchange = () => show(i + 1);
  scrollTo(0, 0);
  $("#nav ul").innerHTML = IMG.map(
    (_, k) =>
      '<li class="' +
      (k === i ? "cur" : "") +
      '" data-i="' +
      k +
      '">' +
      (k < i ? "✔" : "🙂") +
      " Chapter " +
      (k + 1) +
      "</li>",
  ).join("");
  clearInterval(window.ef);
  deco(i);
  eyes(i);
  watchers(i);
  music(i);
}
const FIG =
  '<svg viewBox="0 0 40 120"><ellipse cx="20" cy="14" rx="9" ry="11" fill="#030303"/><path d="M8 28L32 28L28 118L12 118Z" fill="#030303"/><path d="M8 28L2 85M32 28L38 85" stroke="#030303" stroke-width="3"/><circle cx="16.5" cy="13" r="1.7" fill="#eef"/><circle cx="23.5" cy="13" r="1.7" fill="#eef"/></svg>';
let wt;
function watchers(i) {
  clearTimeout(wt);
  $("#watch").innerHTML = "";
  if (i < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const n = i - 1;
  const go = () => {
    const b = $("#watch");
    if (b.children.length < n) {
      const d = document.createElement("div");
      d.className = "w";
      d.style.cssText =
        "left:" +
        (Math.random() < 0.5 ? Math.random() * 10 : 78 + Math.random() * 10) +
        "%;top:" +
        (5 + Math.random() * 40) +
        "%;bottom:auto;height:42vh;--o:" +
        (0.35 + i * 0.1);
      d.innerHTML = '<img src="' + CASS + '" alt="">';
      b.append(d);
      setTimeout(() => d.classList.add("on"), 50);
      setTimeout(
        () => {
          d.classList.remove("on");
          setTimeout(() => d.remove(), 2600);
        },
        4000 + Math.random() * 4000,
      );
    }
    wt = setTimeout(go, 5000 + Math.random() * 5000);
  };
  wt = setTimeout(go, 2500);
}
const fkTimer = setInterval(() => {
  if (
    +$("#frame").dataset.l < 2 ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  if (Math.random() < 0.25) {
    document.body.classList.add("fk");
    setTimeout(
      () => document.body.classList.remove("fk"),
      90 + Math.random() * 120,
    );
  }
}, 2500);
function eyeField() {
  const b = $("#eyes");
  b.innerHTML = "";
  const mk = () => {
    const d = document.createElement("div");
    d.className = "e";
    d.style.cssText =
      "left:" +
      Math.random() * 94 +
      "%;top:" +
      Math.random() * 94 +
      "%;width:" +
      (30 + Math.random() * 120) +
      "px;--o:" +
      (0.4 + Math.random() * 0.5);
    d.innerHTML = '<img src="' + EYE + '" alt="">';
    return d;
  };
  for (let i = 0; i < 46; i++) {
    const d = mk();
    b.append(d);
    setTimeout(() => d.classList.add("on"), Math.random() * 1500);
  }
  clearInterval(window.ef);
  window.ef = setInterval(() => {
    if (!b.children.length) return clearInterval(window.ef);
    const d = b.children[Math.floor(Math.random() * b.children.length)];
    d.classList.remove("on");
    setTimeout(() => {
      d.style.left = Math.random() * 94 + "%";
      d.style.top = Math.random() * 94 + "%";
      d.classList.add("on");
    }, 900);
  }, 350);
}
// Hidden chapter: only the full picture, nothing else on screen
function secret() {
  if (!$("#secStyle")) {
    const st = document.createElement("style");
    st.id = "secStyle";
    st.textContent =
      "body.sec .fog,body.sec #grain,body.sec #vig,body.sec #pulse,body.sec #watch,body.sec #eyes,body.sec #fig,body.sec #erase,body.sec::before,body.sec::after{display:none!important}" +
      "body.sec #bd{inset:0!important;filter:none!important;animation:none!important;transform:none!important;background-color:#000;background-size:contain!important;background-repeat:no-repeat!important;background-position:center!important}" +
      "body.sec #txt{position:fixed!important;left:.8rem;bottom:.6rem;top:auto;right:auto;width:auto!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important;z-index:60;font:12px system-ui}" +
      "body.sec #txt::before,body.sec #txt::after{display:none!important}" +
      "body.sec #txt a{color:#fff!important;opacity:.5;text-decoration:none;text-shadow:0 0 3px #000}" +
      "body.sec #txt a:hover{opacity:1}";
    document.head.appendChild(st);
  }
  document.body.classList.add("sec");
  $("#bd").style.backgroundImage = "url(" + SECRET_IMG + ")";
  $("#txt").innerHTML = '<a href="#" id="bk">\u2190 Back to the story</a>';
  $("#bk").onclick = (e) => {
    e.preventDefault();
    show(0);
  };
  clearTimeout(timer);
  clearTimeout(wt);
  $("#watch").innerHTML = "";
  $("#eyes").innerHTML = "";
  scrollTo(0, 0);
}
$("#pw").onkeydown = (e) => {
  if (
    e.key === "Enter" &&
    $("#pw").value.trim().replace(/\s+/g, " ").toUpperCase() === "SAVE ME"
  ) {
    $("#pw").value = "";
    $("#pw").blur();
    secret();
  }
};
$("#nav ul").onclick = (e) => {
  const l = e.target.closest("li");
  if (l) show(+l.dataset.i);
};
let mx = 50, my = 50, tx = 50, ty = 50;
addEventListener("pointermove", (e) => {
  tx = (e.clientX / innerWidth) * 100;
  ty = (e.clientY / innerHeight) * 100;
});
(function lamp() {
  const v = $("#vig");
  if (!v) return;
  mx += (tx - mx) * 0.06;
  my += (ty - my) * 0.06;
  v.style.setProperty("--mx", mx + "%");
  v.style.setProperty("--my", my + "%");
  requestAnimationFrame(lamp);
})();
addEventListener("click", (e) => {
  if (!e.target.closest("#erase")) return;
  const t = (f) => {
    try {
      f();
    } catch (_) {}
  };
  t(() => {
    for (let k = setTimeout(() => {}, 0); k > 0; k--) {
      clearTimeout(k);
      clearInterval(k);
    }
  });
  t(() => ac.close());
  t(() => bgm.pause());
  t(() => document.querySelectorAll("audio").forEach((a) => a.pause()));
  t(() => localStorage.clear());
  t(() => document.documentElement.style.setProperty("--static", 0));
  document.body.className = "";
  document.body.innerHTML = "";
});

show(0);
