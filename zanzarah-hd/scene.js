// The forest at night: every tree, stone and light is drawn here, nothing comes from the game's files.
// Layers are painted once per size and only moved afterwards. Still picture with "prefers-reduced-motion" or the pause button.
(() => {
  const scene = document.getElementById("scene"), g = scene.getContext("2d"), sky = document.getElementById("motes"), m = sky.getContext("2d");
  const calm = document.querySelector(".calm"), hero = document.querySelector(".hero"), quiet = matchMedia("(prefers-reduced-motion: reduce)");
  let W, H, D, VW, VH, layers = [], portal, swirl, fog, px = 0, py = 0, mx = 0, my = 0, run = !quiet.matches, last = 0, t = 0, heroSeen = true;
  try { if (localStorage.zzCalm === "1") run = false; } catch (e) { }

  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const paper = (w, h, draw) => { const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); draw(c.getContext("2d"), w, h); return c; };

  // a gnarled branch: short crooked pieces that fork and get thinner
  function branch(c, r, x, y, a, len, w, depth, moss) {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const k = 1 - i / n * .32, nx = x + Math.cos(a) * len / n, ny = y + Math.sin(a) * len / n;
      c.lineWidth = Math.max(.7, w * k); c.beginPath(); c.moveTo(x, y); c.lineTo(nx, ny); c.stroke();
      x = nx; y = ny; a += (r() - .5) * .5;
      if (depth > 0 && i > 1 && r() < .55) branch(c, r, x, y, a + (r() < .5 ? -1 : 1) * (.5 + r() * .7), len * (.4 + r() * .3), w * k * .55, depth - 1, moss);
      if (moss && depth < 3 && r() < .3) for (let s = 0; s < 3; s++) { const l = moss * (.3 + r()), ox = (r() - .5) * 8; c.lineWidth = .9; c.beginPath(); c.moveTo(x + ox, y); c.quadraticCurveTo(x + ox + 3, y + l * .6, x + ox + (r() - .5) * 6, y + l); c.stroke(); }
    }
    if (depth > 0) for (const s of [-1, 1]) branch(c, r, x, y, a + s * (.25 + r() * .5), len * (.62 + r() * .16), w * .6, depth - 1, moss);
  }
  function tree(c, r, x, y, h, w, color, depth, moss) {
    c.strokeStyle = c.fillStyle = color; c.lineCap = "round";
    c.beginPath(); c.moveTo(x - w * 1.9, y + 6); c.quadraticCurveTo(x - w * .5, y - w * .6, x - w * .46, y - h * .2); c.lineTo(x + w * .46, y - h * .2); c.quadraticCurveTo(x + w * .5, y - w * .6, x + w * 2.1, y + 6); c.fill();
    branch(c, r, x, y - h * .17, -Math.PI / 2 + (r() - .5) * .25, h * .36, w, depth, moss);
  }
  function fern(c, r, x, y, s, color) {
    c.strokeStyle = color;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * .36 + (r() - .5) * .2, l = s * (.7 + r() * .5); let fx = x, fy = y, b = a;
      for (let k = 0; k < 12; k++) {
        const nx = fx + Math.cos(b) * l / 12, ny = fy + Math.sin(b) * l / 12, q = l * .2 * Math.sin((k + 1.5) / 13.5 * Math.PI);
        c.lineWidth = 1.5; c.beginPath(); c.moveTo(fx, fy); c.lineTo(nx, ny);
        for (const d of [-1, 1]) { c.moveTo(nx, ny); c.lineTo(nx + Math.cos(b + d * 1.05) * q, ny + Math.sin(b + d * 1.05) * q); }
        c.stroke(); fx = nx; fy = ny; b += (i - 3) * .045;
      }
    }
  }
  function hill(c, r, y, h, color) {
    c.fillStyle = color; c.beginPath(); c.moveTo(-60, H + 60);
    for (let x = -60; x <= W + 120; x += 40) c.lineTo(x, y + Math.sin(x * .004 + r() * .3) * h + (r() - .5) * h * .25);
    c.lineTo(W + 120, H + 60); c.fill();
  }
  const glow = (c, x, y, r, col, a) => { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(.4, `rgba(${col},${a * .35})`); q.addColorStop(1, `rgba(${col},0)`); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const spark = col => paper(48, 48, c => { glow(c, 24, 24, 24, col, .9); glow(c, 24, 24, 6, "255,255,255", 1); });
  const sprites = ["94,232,208", "188,150,255", "255,226,160"].map(spark);

  function build() {
    const b = hero.getBoundingClientRect(); W = Math.round(b.width); H = Math.round(b.height); VW = innerWidth; VH = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5);
    scene.width = W * D; scene.height = H * D; sky.width = VW * D; sky.height = VH * D;
    const small = W < 641, R = small ? 108 : Math.min(H * .25, W * .17), ground = small ? 400 : H * .86;
    portal = { x: small ? W * .5 : W * .74, y: ground - R * 1.02, r: R };
    const pad = 60, mk = draw => { const c = paper((W + 2 * pad) * D, (H + 2 * pad) * D, c => { c.scale(D, D); c.translate(pad, pad); draw(c); }); c.pad = pad; return c; };
    const k = small ? .7 : 1, n = Math.ceil(W / 150);
    layers = [
      [4, mk(c => { const r = rnd(77); for (let i = 0; i < n + 3; i++) { const x = i * 150 + r() * 90 - 60; if (Math.abs(x - portal.x) > R * .8) tree(c, r, x, ground - 20, H * (.45 + r() * .3) * k, 10 + r() * 9, "#1a2c47", 4, 0); } hill(c, rnd(5), ground - 26, 10, "#182942"); })],
      [9, mk(c => { const r = rnd(4242); for (let i = 0; i < n * .6 + 1; i++) { const x = i * 260 + r() * 120 - 40; if (Math.abs(x - portal.x) > R * 1.35) tree(c, r, x, ground + 14, H * (.6 + r() * .3) * k, 18 + r() * 14, "#0e1a2e", 4, 26); } hill(c, rnd(9), ground, 9, "#0c1626"); stones(c); })],
      [20, mk(c => { const r = rnd(1313); hill(c, rnd(31), ground + (small ? 34 : 50), 13, "#060a13");
        for (let i = 0; i < n * 1.4; i++) fern(c, r, r() * W, ground + (small ? 40 : 58) + r() * 14, (44 + r() * 62) * k, "#070d18");
        if (!small) tree(c, r, W * .985, ground + 80, H * 1.05, 46, "#05080f", 5, 46);
        tree(c, r, small ? -6 : W * -.012, ground + 80, H * (small ? .7 : 1.02), small ? 24 : 42, "#05080f", 5, 40); })]
    ];
    // slowly turning light in the portal: arms of a spiral
    const S = Math.round(R * 2.3 * D);
    swirl = [["150,110,245", 3, 5.2], ["80,225,205", 2, 3.6]].map(([col, arms, twist]) => paper(S, S, c => {
      const im = c.createImageData(S, S), rgb = col.split(",").map(Number);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const dx = (x - S / 2) / (S / 2), dy = (y - S / 2) / (S / 2), d = Math.hypot(dx, dy), o = (y * S + x) * 4; if (d >= 1) continue;
        const v = .5 + .5 * Math.sin(Math.atan2(dy, dx) * arms + Math.log(d + .06) * twist), f = Math.min(1, (1 - d) * 4), core = Math.exp(-d * d * 42) * .8;
        for (let j = 0; j < 3; j++) im.data[o + j] = rgb[j] + (255 - rgb[j]) * Math.min(1, core * .8 + v * v * .08); im.data[o + 3] = 255 * f * Math.min(1, .1 + v * v * v * .5 * (.45 + .55 * d) + core);
      }
      c.putImageData(im, 0, 0);
    }));
    fog = paper(700, 170, c => { const r = rnd(21); for (let i = 0; i < 26; i++) { c.save(); c.translate(80 + r() * 540, 85 + (r() - .5) * 40); c.scale(1.9, .5); glow(c, 0, 0, 46 + r() * 36, "150,190,215", .085); c.restore(); } });
    // the same wood again at the end of the page
    const end = document.getElementById("woods"), fw = end.clientWidth, fh = end.clientHeight, top = small ? 270 : 360; end.width = fw * D; end.height = fh * D;
    const e = end.getContext("2d"), r = rnd(2002); e.scale(D, D); glow(e, fw * .28, top - 50, 260, "150,110,245", .3); glow(e, fw * .28, top - 50, 90, "110,225,215", .5);
    for (let i = 0; i < fw / 110; i++) tree(e, r, i * 110 + r() * 70, top + 12, top * (.6 + r() * .4), 7 + r() * 8, "#14263f", 4, 0);
    for (let i = 0; i < fw / 210; i++) { const x = i * 210 + r() * 130; if (Math.abs(x - fw * .28) > 90) tree(e, r, x, top + 26, top * (.75 + r() * .3), 14 + r() * 15, "#0a1424", 4, 24); }
    e.fillStyle = "#060a13"; e.beginPath(); e.moveTo(0, fh); for (let x = 0; x <= fw + 40; x += 40) e.lineTo(x, top + 16 + Math.sin(x * .006) * 8 + r() * 3); e.lineTo(fw + 40, fh); e.fill();
    for (let i = 0; i < fw / 60; i++) fern(e, r, r() * fw, top + 28, 24 + r() * 40, "#060a13");
    const veil = e.createLinearGradient(0, 0, 0, top * .42); veil.addColorStop(0, "#000"); veil.addColorStop(1, "#0000"); e.globalCompositeOperation = "destination-out"; e.fillStyle = veil; e.fillRect(0, 0, fw, top * .42);
    frame(performance.now(), true);
  }

  // old masonry around the light: wedges with uneven edges, lit from inside, overgrown at the top
  function stones(c) {
    const r = rnd(808), { x, y, r: R } = portal, n = 17, from = .63, span = 1.74, at = (a, k) => [x + Math.cos(a) * R * .8 * k, y + Math.sin(a) * R * 1.06 * k];
    const light = c.createRadialGradient(x, y, R * .74, x, y, R * 1.36); light.addColorStop(0, "#a9efe9"); light.addColorStop(.1, "#5d86ad"); light.addColorStop(.3, "#2b3f63"); light.addColorStop(.62, "#16223a"); light.addColorStop(1, "#0b1322");
    const cuts = [from]; for (let i = 1; i <= n; i++) cuts.push(from + span * (i + (i < n ? (r() - .5) * .42 : 0)) / n);
    for (let i = 0; i < n; i++) {
      const a = cuts[i] * Math.PI, b = cuts[i + 1] * Math.PI, gap = .011, outer = 1.24 + r() * .14, inner = .985 + r() * .035, p = [], m = (a + b) / 2;
      for (let k = 0; k <= 4; k++) p.push(at(a + gap + (b - a - 2 * gap) * k / 4, inner + (r() - .5) * .018));
      for (let k = 5; k >= 0; k--) p.push(at(a + gap + (b - a - 2 * gap) * k / 5, outer + (r() - .5) * .05 - (k === 0 || k === 5 ? .03 : 0)));
      c.beginPath(); p.forEach(([u, v], k) => k ? c.lineTo(u, v) : c.moveTo(u, v)); c.closePath(); c.fillStyle = light; c.fill(); c.lineJoin = "round"; c.lineWidth = 2; c.strokeStyle = "#060b15"; c.stroke();
      c.save(); c.clip();                                                                               // cracks and worn spots
      for (let k = 0; k < 16; k++) { const [u, v] = at(a + (b - a) * r(), inner + (outer - inner) * r()); c.globalAlpha = .1 + r() * .16; c.fillStyle = r() < .5 ? "#060b15" : "#7fa6b8"; c.beginPath(); c.ellipse(u, v, 1 + r() * R * .045, 1 + r() * R * .02, r() * 3, 0, 7); c.fill(); }
      c.globalAlpha = .5; c.lineWidth = 1; c.strokeStyle = "#060b15"; let [u, v] = at(a + (b - a) * r(), outer); c.beginPath(); c.moveTo(u, v); for (let k = 0; k < 4; k++) { u += (x - u) * .05 + (r() - .5) * R * .06; v += (y - v) * .05 + (r() - .5) * R * .06; c.lineTo(u, v); } c.stroke(); c.restore();
      if (i % 3 === 1) {                                                                                // a sign on some of them
        const [su, sv] = at(m, (inner + outer) / 2), z = R * .055; c.save(); c.translate(su, sv); c.rotate(m + Math.PI / 2); c.lineWidth = Math.max(1.4, R * .012); c.lineCap = "round"; c.strokeStyle = "rgba(150,245,232,.8)"; c.shadowColor = "#3fd0ba"; c.shadowBlur = 12 * D; c.beginPath();
        const f = (i / 3 | 0) % 3; if (f === 0) { c.moveTo(0, -z); c.lineTo(z * .7, 0); c.lineTo(0, z); c.lineTo(-z * .7, 0); c.closePath(); c.moveTo(0, -z * 1.6); c.lineTo(0, -z); } else if (f === 1) { c.arc(0, 0, z * .75, .5, 5.2); c.moveTo(0, 0); c.lineTo(0, z * 1.4); } else { c.moveTo(-z, z * .8); c.quadraticCurveTo(-z * .2, -z, 0, z * .2); c.quadraticCurveTo(z * .2, -z, z, z * .8); }
        c.stroke(); c.restore();
      }
    }
    for (let k = 0; k < 90; k++) {                                                                      // moss and hanging tendrils
      const a = (1.12 + r() * .76) * Math.PI, [u, v] = at(a, 1.0 + r() * .3), l = R * (.04 + r() * r() * .42); c.strokeStyle = r() < .3 ? "#1d4a4a" : "#0b1a22"; c.lineWidth = .8 + r() * 1.2; c.beginPath(); c.moveTo(u, v); c.quadraticCurveTo(u + (r() - .5) * 10, v + l * .6, u + (r() - .5) * 8, v + l); c.stroke();
    }
    for (const q of [-1, 1]) for (let k = 0; k < 4; k++) fern(c, r, x + q * R * (.62 + k * .17), y + R * 1.12, R * (.2 + r() * .14), "#0b1626");
  }

  function drawScene() {
    const { x, y, r } = portal, s = Math.min(scrollY, H), at = d => [-px * d, -py * d * .5 + s * d * .012];
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    const lay = ([d, c]) => { const [ox, oy] = at(d); g.drawImage(c, ox - c.pad, oy - c.pad, W + 2 * c.pad, H + 2 * c.pad); };
    const mist = (yy, v, a, k) => { g.globalAlpha = a; for (let i = 0; i < 3; i++) { const w = W * .9 + 300, u = ((t * v + i * w * .62) % (W + w)) - w; g.drawImage(fog, u, yy - 80 * k, w, 170 * k); } g.globalAlpha = 1; };
    const [qx, qy] = at(9), X = x + qx, Y = y + qy, pulse = .86 + .14 * Math.sin(t * .8);
    glow(g, X, Y, r * 3.1, "96,120,220", .34 * pulse); lay(layers[0]); mist(y + r * .7, 9, .9, 1.2);
    g.save(); g.beginPath(); g.ellipse(X, Y, r * .82, r * 1.085, 0, 0, 7); g.clip(); g.fillStyle = "#130f33"; g.fillRect(X - r, Y - r * 1.2, 2 * r, 2.4 * r);
    g.translate(X, Y); g.scale(.8, 1.05); g.globalCompositeOperation = "lighter";
    for (const [i, c] of swirl.entries()) { g.save(); g.rotate(t * (i ? .13 : .085)); g.globalAlpha = i ? .75 : .95; g.drawImage(c, -r * 1.12, -r * 1.12, r * 2.24, r * 2.24); g.restore(); }
    g.restore(); lay(layers[1]);
    g.save(); g.globalCompositeOperation = "lighter"; glow(g, X, Y, r * 1.7, "130,120,240", .26 * pulse); g.translate(X, Y + r * 1.12); g.scale(1, .17); glow(g, 0, 0, r * 2, "110,220,215", .5 * pulse); g.restore();
    mist(y + r * 1.2, -13, 1, 1.5); lay(layers[2]);
  }

  // fairy lights over the whole page and one that follows the pointer
  const N = innerWidth < 641 ? 22 : 46, lights = [], wisp = { x: innerWidth * .7, y: innerHeight * .5, vx: 0, vy: 0, tail: [] }; let aim = null;
  const born = (o, any) => { const q = Math.random(); o.c = q < .5 ? 0 : q < .85 ? 1 : 2; o.x = Math.random(); o.y = any ? Math.random() : 1.05; o.s = 3 + Math.random() * 9; o.v = .006 + Math.random() * .016; o.p = Math.random() * 7; o.w = .3 + Math.random() * .7; return o; };
  for (let i = 0; i < N; i++) lights.push(born({}, true));
  function drawLights(dt) {
    m.setTransform(D, 0, 0, D, 0, 0); m.clearRect(0, 0, VW, VH); m.globalCompositeOperation = "lighter";
    const deep = Math.min(1, scrollY / H);
    for (const o of lights) {
      o.y -= o.v * dt; if (o.y < -.05) born(o);
      const x = o.x * VW + Math.sin(t * o.w + o.p) * 34, y = o.y * VH, a = (.35 + .65 * Math.max(0, Math.sin(t * o.w * 1.7 + o.p * 3))) * (1 - deep * .62);
      m.globalAlpha = a; const s = o.s * 2.6; m.drawImage(sprites[o.c], x - s / 2, y - s / 2, s, s);
    }
    if (aim) {
      const tx = aim.x + Math.sin(t * 1.3) * 26 + 24, ty = aim.y + Math.cos(t * 1.7) * 20 - 26;
      wisp.vx += ((tx - wisp.x) * 2.6 - wisp.vx * 2.4) * dt; wisp.vy += ((ty - wisp.y) * 2.6 - wisp.vy * 2.4) * dt; wisp.x += wisp.vx * dt; wisp.y += wisp.vy * dt;
      wisp.tail.unshift([wisp.x, wisp.y]); wisp.tail.length = Math.min(wisp.tail.length, 22);
      wisp.tail.forEach(([x, y], i) => { const s = 30 * (1 - i / 24); m.globalAlpha = (i ? .2 : .95) * (1 - i / 22); m.drawImage(sprites[0], x - s / 2, y - s / 2, s, s); });
    }
    m.globalAlpha = 1;
  }

  function frame(now, once) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (run) { t += dt; px += (mx - px) * dt * 2; py += (my - py) * dt * 2; }
    if (heroSeen || once) drawScene(); drawLights(run ? dt : 0);
    if (run && !once && !document.hidden) requestAnimationFrame(frame);
  }
  const go = () => { last = performance.now(); requestAnimationFrame(frame); };
  const label = () => { calm.textContent = run ? calm.dataset.pause : calm.dataset.play; };
  calm.hidden = false; label();
  calm.onclick = () => { run = !run; try { localStorage.zzCalm = run ? "0" : "1"; } catch (e) { } label(); if (run) go(); };
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = e.clientX / VW - .5; my = e.clientY / VH - .5; aim = { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && run) go(); });
  new IntersectionObserver(e => { heroSeen = e[0].isIntersecting; }).observe(hero);
  let wait, size = ""; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { const s = hero.clientWidth + "x" + hero.clientHeight + "x" + innerHeight; if (s !== size) { size = s; build(); } }, size ? 150 : 0); }).observe(hero);
  build(); size = hero.clientWidth + "x" + hero.clientHeight + "x" + innerHeight; if (run) go();
})();

// launcher pages, large pictures, newest release, language switch at the same place of the page
(() => {
  const tabs = document.querySelectorAll(".tabs button"), pics = document.querySelectorAll(".stage img");
  tabs.forEach((b, i) => b.onclick = () => { tabs.forEach((o, k) => o.setAttribute("aria-pressed", k === i)); pics.forEach((p, k) => { p.classList.toggle("on", k === i); p.setAttribute("aria-hidden", k !== i); }); });
  const pair = document.querySelector(".pair"), [was, now] = pair.querySelectorAll("img"), bar = pair.querySelector("input"), places = document.querySelectorAll(".places button");
  const slide = () => pair.style.setProperty("--at", bar.value + "%"); bar.oninput = slide; slide();
  places.forEach(b => b.onclick = async () => {
    places.forEach(o => o.setAttribute("aria-pressed", o === b)); const url = [0, 1].map(k => `${b.dataset.pic}-${k}.jpg`);
    await Promise.all(url.map(u => { const i = new Image(); i.src = u; return i.decode().catch(() => { }); }));      // both sides change together
    if (b.getAttribute("aria-pressed") !== "true") return;
    was.src = url[0]; now.src = url[1]; was.alt = "Original, " + b.ariaLabel; now.alt = "HD Patch, " + b.ariaLabel;
  });
  const box = document.querySelector("dialog"), big = box.querySelector("img");
  document.querySelectorAll(".arches a").forEach(a => a.onclick = e => { if (!box.showModal) return; e.preventDefault(); big.src = a.href; big.alt = a.querySelector("img").alt; box.showModal(); });
  box.onclick = () => box.close();
  const guide = document.getElementById("linux"); document.querySelectorAll('a[href="#linux"]').forEach(a => a.addEventListener("click", () => { guide.open = true; })); if (location.hash === "#linux") guide.open = true;
  fetch("https://api.github.com/repos/BockwurstWilly/ZanZarah-HD-Patch/releases/latest").then(r => r.ok ? r.json() : Promise.reject()).then(j => {
    const a = (j.assets || []).find(a => /^ZanZarahHD_Setup\.exe$/i.test(a.name)); if (!a) return;
    document.querySelectorAll("[data-version]").forEach(e => e.textContent = j.tag_name.replace(/^v/, ""));
    document.querySelectorAll("[data-size]").forEach(e => e.textContent = (a.size / 1048576).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 }) + " MB");
  }).catch(() => { });
  const other = document.querySelector(".lang a:not([aria-current])"), key = "zzPlace";
  other.addEventListener("click", () => { try { sessionStorage[key] = scrollY / document.documentElement.scrollHeight; } catch (e) { } });
  try { const p = sessionStorage[key]; if (p) { sessionStorage.removeItem(key); scrollTo({ top: p * document.documentElement.scrollHeight, behavior: "instant" }); } } catch (e) { }
})();
