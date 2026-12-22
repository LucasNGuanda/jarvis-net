/* Ábaco 3D (soroban), α 8.7 (pedido do autor: "eu quero ele praticamente 3D, com uma animação bem fluida ... faz inicialmente um ábaco
   dessa cor", com a foto de um soroban de madeira escura e contas cor de mel).
   Tudo é desenhado num <canvas>, sem biblioteca:
     - cada conta é uma "fotografia" calculada uma vez por pixel (traçado de raios num sólido de revolução: dois cones com a borda
       arredondada e o furo da haste), com luz principal, luz de preenchimento, brilho de verniz e os anéis da madeira torneada;
       a câmera olha um pouco de cima (ângulo ajustável), por isso a face de cima das contas, da barra e da moldura aparece;
     - a moldura é madeira gerada por ruído (veios), com chanfro, face de cima e brilho de verniz;
     - as contas andam com física de mola (velocidade, amortecimento, quique curto ao bater na barra ou na outra conta) e não se
       atravessam: empurrar uma conta empurra as vizinhas, como no ábaco de verdade;
     - dá para clicar numa conta (ela vai e volta para a barra, com as que estão no caminho) ou ARRASTAR com o mouse ou o dedo;
     - teclado: setas escolhem a haste, ↑ ↓ somam e tiram 1, os algarismos 0 a 9 escrevem direto, Delete zera a haste.
   O que é regra da fonte (Wikipedia em inglês, "Soroban"; trechos em tools/bonus/soroban-fonte.json): conta de 5 em cima e quatro de 1
   embaixo, valem quando encostam na barra; um ponto a cada três hastes; 13 hastes no padrão; haste das unidades escolhida pela pessoa.
   Escolhas do site: o lugar dos pontos (a cada três hastes a partir da do meio), as cores, os panos e as outras quantidades de hastes.
   Uso: const a = ABACO.cria(elemento, { hastes: 13, ...opções }); a.valor(); a.poe(1234); a.zera(); a.opcoes({ pano: "feltro" }); a.onMuda(fn). */
(function () {
  "use strict";
  const A = (window.ABACO = window.ABACO || {});
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const mix = (a, b, t) => a + (b - a) * t;
  const lin = (c) => Math.pow(c / 255, 2.2), srgb = (v) => 255 * Math.pow(clamp(v, 0, 1), 1 / 2.2);
  const reduz = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- cores e materiais (escolhas do site) ---------- */
  A.MADEIRAS = {
    nogueira: { nome: "Nogueira escura", a: [44, 26, 16], b: [92, 58, 34], veio: [26, 15, 9], verniz: 0.32 },
    mogno: { nome: "Mogno", a: [74, 26, 18], b: [128, 54, 34], veio: [46, 14, 10], verniz: 0.36 },
    carvalho: { nome: "Carvalho claro", a: [150, 112, 70], b: [196, 156, 106], veio: [112, 78, 46], verniz: 0.22 },
    ebano: { nome: "Ébano", a: [20, 16, 14], b: [44, 36, 30], veio: [10, 8, 7], verniz: 0.42 },
    laca: { nome: "Laca preta", a: [14, 13, 14], b: [26, 24, 26], veio: [10, 9, 10], verniz: 0.75, lisa: true },
    vermelha: { nome: "Laca vermelha", a: [110, 16, 18], b: [150, 28, 28], veio: [80, 10, 12], verniz: 0.7, lisa: true },
  };
  A.CONTAS = {
    mel: { nome: "Mel (dourada)", base: [212, 146, 62], escuro: [150, 90, 32], brilho: 0.55 },
    ambar: { nome: "Âmbar escuro", base: [176, 98, 34], escuro: [112, 54, 18], brilho: 0.55 },
    ebano: { nome: "Ébano", base: [52, 40, 34], escuro: [24, 18, 15], brilho: 0.7 },
    marfim: { nome: "Marfim", base: [236, 226, 204], escuro: [200, 186, 160], brilho: 0.45 },
    vermelho: { nome: "Vermelho laca", base: [196, 40, 40], escuro: [130, 20, 24], brilho: 0.85, lisa: true },
    jade: { nome: "Jade", base: [70, 160, 120], escuro: [30, 100, 76], brilho: 0.8, lisa: true },
    azul: { nome: "Azul noite", base: [56, 92, 170], escuro: [28, 48, 110], brilho: 0.8, lisa: true },
  };
  A.HASTES = { bambu: { nome: "Bambu", c: [222, 196, 146] }, metal: { nome: "Metal", c: [184, 190, 198], metal: true }, escura: { nome: "Madeira escura", c: [96, 64, 40] } };
  A.BARRAS = { prata: { nome: "Prata", c: [214, 218, 222], metal: true }, marfim: { nome: "Marfim", c: [232, 222, 200] }, madeira: { nome: "Madeira da moldura", c: null } };
  A.PANOS = {
    nenhum: { nome: "Sem pano" },
    feltro: { nome: "Feltro verde", c: [34, 84, 56], tipo: "feltro" },
    veludo: { nome: "Veludo vinho", c: [96, 20, 34], tipo: "veludo" },
    linho: { nome: "Linho cru", c: [196, 180, 150], tipo: "linho" },
    marinho: { nome: "Feltro azul-marinho", c: [26, 36, 72], tipo: "feltro" },
    grafite: { nome: "Feltro grafite", c: [50, 52, 58], tipo: "feltro" },
  };
  A.PADRAO = { hastes: 13, madeira: "nogueira", contas: "mel", haste: "bambu", barra: "prata", pano: "nenhum", angulo: 12, algarismos: true, som: false, mola: "suave" };

  /* ---------- ruído (veios da madeira e trama do pano) ---------- */
  const hash = (i, j, s) => { let h = (i * 374761393 + j * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const ruido = (x, y, s, per) => {
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const w = (a, b) => hash(per ? ((a % per) + per) % per : a, per ? ((b % per) + per) % per : b, s);
    return mix(mix(w(i, j), w(i + 1, j), u), mix(w(i, j + 1), w(i + 1, j + 1), u), v);
  };
  const fbm = (x, y, s, o, per) => { let t = 0, a = 0.5, f = 1, n = 0; for (let k = 0; k < (o || 4); k++) { t += a * ruido(x * f, y * f, s + k * 17, per ? per * f : 0); n += a; a *= 0.5; f *= 2; } return t / n; };

  /* textura de madeira: veio ao longo de x (as barras verticais usam a mesma textura girada) */
  function texMadeira(w, h, M, semente) {
    const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), im = g.createImageData(w, h), d = im.data;
    const A0 = M.a.map(lin), B0 = M.b.map(lin), V0 = M.veio.map(lin), esc = 1 / Math.max(1, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const yy = y * esc * 6, xx = x * esc * 6;
      let t;
      if (M.lisa) t = 0.5 + 0.18 * (fbm(xx * 0.4, yy * 3, semente, 3) - 0.5);
      else {
        const g1 = yy * 2.2 + 3.2 * fbm(xx * 0.08, yy * 0.5, semente, 4) + 0.5 * fbm(xx * 0.9, yy * 4, semente + 3, 2);
        const anel = 0.5 + 0.5 * Math.sin(g1 * Math.PI * 2);
        const fibra = fbm(xx * 0.25, yy * 14, semente + 9, 2);
        t = clamp(Math.pow(anel, 1.6) * 0.75 + fibra * 0.35, 0, 1);
      }
      const veio = M.lisa ? 0 : clamp((0.18 - Math.abs(Math.sin((yy * 2.2 + 3.2 * fbm(xx * 0.08, yy * 0.5, semente, 4)) * Math.PI))) * 3, 0, 1) * 0.55;
      const k = (y * w + x) * 4;
      for (let q = 0; q < 3; q++) { const v = mix(mix(A0[q], B0[q], t), V0[q], veio); d[k + q] = srgb(v); }
      d[k + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c;
  }
  /* pano: ladrilho que se repete sem emenda */
  function texPano(P, tam) {
    const c = document.createElement("canvas"); c.width = c.height = tam; const g = c.getContext("2d"), im = g.createImageData(tam, tam), d = im.data, base = P.c.map(lin);
    for (let y = 0; y < tam; y++) for (let x = 0; x < tam; x++) {
      let f = 1;
      if (P.tipo === "feltro") f = 0.82 + 0.3 * fbm(x / 6, y / 6, 7, 3, tam / 6) + 0.12 * (hash(x, y, 3) - 0.5);
      else if (P.tipo === "veludo") f = 0.78 + 0.34 * fbm(x / 22, y / 22, 11, 3, tam / 22) + 0.06 * (hash(x, y, 5) - 0.5);
      else if (P.tipo === "linho") { const fio = 0.5 + 0.5 * Math.sin((x % 4) / 4 * Math.PI * 2) * Math.sin((y % 4) / 4 * Math.PI * 2); f = 0.86 + 0.16 * fio + 0.16 * (fbm(x / 3, y / 40, 4, 2, 0) - 0.5) + 0.1 * (fbm(x / 40, y / 3, 6, 2, 0) - 0.5); }
      const k = (y * tam + x) * 4; for (let q = 0; q < 3; q++) d[k + q] = srgb(base[q] * f); d[k + 3] = 255;
    }
    g.putImageData(im, 0, 0); return c;
  }

  /* ---------- a conta: traçado de raios num sólido de revolução ---------- */
  const HH = 0.56, RMIN = 0.24, FURO = 0.085, EB = 0.07;
  const perfil = (y) => { const s = Math.sqrt(y * y + EB * EB) - EB; return RMIN + (1 - RMIN) * (1 - s / (HH - 0.012)); };
  const smax = (a, b, k) => 0.5 * (a + b + Math.sqrt((a - b) * (a - b) + k * k));
  const sdf = (x, y, z) => smax((Math.hypot(x, z) - perfil(y)) / 1.75, Math.abs(y) - HH, 0.035);
  /* devolve { c: canvas, cx, cy } com a conta de raio rpx pixels; o centro da conta fica em (cx, cy) */
  function spriteConta(rpx, pitch, C, haste, realce) {
    const SS = 2, esc = rpx * SS, sp = Math.sin(pitch), cp = Math.cos(pitch);
    const meiaW = 1.06, topo = HH * cp + 1.0 * sp + 0.06, base = HH * cp + 0.3 * sp + 0.06;
    const W = Math.ceil(2 * meiaW * esc), H = Math.ceil((topo + base) * esc);
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d"), im = g.createImageData(W, H), d = im.data;
    const dir = [0, -sp, -cp], up = [0, cp, -sp], V = [0, sp, cp];
    const Lk = norm([-0.5, 0.85, 0.62]), Lf = norm([0.7, -0.15, 0.55]), Hk = norm([Lk[0] + V[0], Lk[1] + V[1], Lk[2] + V[2]]);
    const base0 = C.base.map(lin), esc0 = C.escuro.map(lin), hasteC = haste.c.map(lin), ex = realce ? 1.18 : 1;
    for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
      const sx = (px + 0.5) / esc - meiaW, sy = topo - (py + 0.5) / esc;
      let ox = sx * 1 + up[0] * sy - dir[0] * 3, oy = up[1] * sy - dir[1] * 3, oz = up[2] * sy - dir[2] * 3, t = 0, hit = false;
      for (let it = 0; it < 90 && t < 6.5; it++) { const x = ox + dir[0] * t, y = oy + dir[1] * t, z = oz + dir[2] * t, f = sdf(x, y, z); if (f < 0.0008) { hit = true; break; } t += Math.max(f, 0.0015); }
      const k = (py * W + px) * 4; if (!hit) { d[k + 3] = 0; continue; }
      const x = ox + dir[0] * t, y = oy + dir[1] * t, z = oz + dir[2] * t, e = 0.002;
      const n = norm([sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)]);
      const rho = Math.hypot(x, z), naTampa = Math.abs(y) > HH - 0.02 && n[1] * Math.sign(y) > 0.8;
      let cor;
      if (naTampa && rho < FURO) { /* a haste aparecendo pelo furo */ const l = 0.35 + 0.65 * Math.max(0, (-x / FURO) * -0.3 + 0.7); cor = hasteC.map((c) => c * l * 0.9); }
      else {
        const ang = Math.atan2(z, x), anel = C.lisa ? 0 : 0.5 + 0.5 * Math.sin((y * 4.2 + 0.12 * Math.sin(ang * 2 + y * 3) + 0.22 * fbm(ang * 0.8 + 5, y * 3, 21, 3)) * Math.PI * 2);
        const alb = base0.map((b, q) => mix(b, esc0[q], 0.3 * anel * anel + 0.1 * Math.pow(Math.abs(y) / HH, 2)));
        const ndl = Math.max(0, (dot(n, Lk) + 0.25) / 1.25), nfl = Math.max(0, dot(n, Lf)), spec = Math.pow(Math.max(0, dot(n, Hk)), C.lisa ? 70 : 38) * C.brilho, fres = Math.pow(1 - Math.max(0, dot(n, V)), 3);
        const ao = naTampa ? clamp((rho - FURO) / 0.08, 0.45, 1) : 1 - 0.35 * Math.exp(-Math.pow(y / 0.05, 2)) * 0; /* escurece em volta do furo */
        cor = alb.map((a) => (a * (0.16 + 0.92 * ndl + 0.22 * nfl) * ao + spec * 0.9 + fres * 0.08) * ex);
        if (naTampa && rho < FURO + 0.025) cor = cor.map((c) => c * 0.35);
      }
      d[k] = srgb(cor[0]); d[k + 1] = srgb(cor[1]); d[k + 2] = srgb(cor[2]); d[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    const out = document.createElement("canvas"); out.width = Math.ceil(W / SS); out.height = Math.ceil(H / SS); const go = out.getContext("2d"); go.imageSmoothingQuality = "high"; go.drawImage(cv, 0, 0, out.width, out.height);
    return { c: out, cx: meiaW * rpx, cy: topo * rpx };
  }
  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function spriteSombra(rpx) { const w = Math.ceil(rpx * 2.8), h = Math.ceil(rpx * 1.7), c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.translate(w / 2, h / 2); g.scale(1, h / w); const r = g.createRadialGradient(0, 0, 0, 0, 0, w / 2); r.addColorStop(0, "rgba(0,0,0,.5)"); r.addColorStop(0.5, "rgba(0,0,0,.28)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.beginPath(); g.arc(0, 0, w / 2, 0, Math.PI * 2); g.fill(); return c; }
  const rgb = (c, a) => `rgba(${c.map((v) => Math.round(clamp(v, 0, 255))).join(",")},${a === undefined ? 1 : a})`;
  const tom = (c, f) => c.map((v) => srgb(lin(v) * f));

  /* ---------- som da conta batendo (Web Audio, sem arquivo) ---------- */
  let ac = null, ultimoSom = 0;
  function toc(forca) {
    const agora = performance.now(); if (agora - ultimoSom < 22) return; ultimoSom = agora;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime, n = Math.floor(ac.sampleRate * 0.05), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.12));
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = 1900 + Math.random() * 500; f.Q.value = 3.5;
      g.gain.setValueAtTime(clamp(forca, 0.05, 1) * 0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.06); s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t);
      A._sons = (A._sons || 0) + 1;
    } catch (e) {}
  }

  /* ---------- o ábaco ---------- */
  A.pontos = (n) => { const c = (n - 1) / 2, out = []; for (let i = c % 3; i < n; i += 3) if (i > 0 && i < n - 1) out.push(i); return out; };
  A.cria = (el, opc) => {
    const O = Object.assign({}, A.PADRAO, opc || {});
    const cv = document.createElement("canvas"); cv.className = "ab3"; cv.tabIndex = 0; cv.setAttribute("role", "application");
    const viva = document.createElement("div"); viva.className = "ab3-viva"; viva.setAttribute("aria-live", "polite"); viva.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
    el.classList.add("ab3-caixa"); el.appendChild(cv); el.appendChild(viva);
    const g = cv.getContext("2d");
    let N = O.hastes, pts = A.pontos(N), uni = pts.length ? pts[pts.length - 1] : N - 1;
    /* pontosNaUnidade: os pontos seguem a haste das unidades (nela e a cada três para a esquerda); sem a opção, ficam fixos na barra, como num soroban de verdade */
    const refazPts = () => { if (!O.pontosNaUnidade) return; pts = []; for (let i = uni; i >= 0; i -= 3) pts.unshift(i); };
    let dig = Array(N).fill(0), contas = [], U = 60, dpr = 1, Wc = 0, Hc = 0, L = {}, spr = null, sprH = null, somb = null, texH = null, texV = null, pano = null;
    let sel = -1, hover = null, arr = null, raf = 0, ouvintes = [], ultimo = 0, focoTeclado = false;
    const molas = { suave: { k: 520, z: 0.55 }, rapida: { k: 1300, z: 0.62 } };
    /* geometria em "unidades": a distância entre duas hastes vale 1 */
    const G = { R: 0.46, F: 0.62, BAR: 0.22, PROF: 0.55 };
    G.HB = 2 * HH * G.R; G.HU = 2 * G.HB + 0.06; G.HL = 5 * G.HB + 0.06;
    const posOn = (j) => (j < 0 ? G.HU - G.HB / 2 : G.HU + G.BAR + G.HB / 2 + j * G.HB);
    const posOff = (j) => (j < 0 ? G.HB / 2 : G.HU + G.BAR + G.HL - G.HB / 2 - (3 - j) * G.HB);
    const limites = (j) => (j < 0 ? [G.HB / 2, G.HU - G.HB / 2] : [G.HU + G.BAR + G.HB / 2, G.HU + G.BAR + G.HL - G.HB / 2]);
    function alvos(i) { const d = dig[i], c5 = d >= 5, u = d % 5; return [c5 ? posOn(-1) : posOff(-1), ...[0, 1, 2, 3].map((j) => (j < u ? posOn(j) : posOff(j)))]; }
    function novasContas() { contas = []; for (let i = 0; i < N; i++) { const a = alvos(i); contas.push(a.map((y) => ({ y, v: 0, alvo: y, atraso: 0 }))); } }
    novasContas();
    /* -------- medidas e texturas -------- */
    function mede() {
      const r = el.getBoundingClientRect(), w = Math.max(320, Math.floor(r.width)); dpr = Math.min(2.5, window.devicePixelRatio || 1);
      const temPano = O.pano !== "nenhum", M = temPano ? 0.75 : 0.32, embaixo = O.algarismos ? 0.62 : 0;
      U = w / (N + 2 * G.F + 2 * M);
      const p = (O.angulo * Math.PI) / 180, cp = Math.cos(p), sp = Math.sin(p);
      L = { M, p, cp, sp, x0: (M + G.F) * U, topoFace: G.PROF * sp * U };
      L.yIn = (M * U + L.topoFace + G.F * U * cp); /* topo do interior (alto do deck de cima) */
      L.alt = (G.HU + G.BAR + G.HL) * U * cp;
      L.yMold0 = M * U + L.topoFace; L.yMold1 = L.yIn + L.alt + G.F * U * cp;
      Hc = Math.ceil(L.yMold1 + M * U + embaixo * U); Wc = w;
      cv.style.width = Wc + "px"; cv.style.height = Hc + "px"; cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr);
      const M0 = A.MADEIRAS[O.madeira] || A.MADEIRAS.nogueira, C0 = A.CONTAS[O.contas] || A.CONTAS.mel, H0 = A.HASTES[O.haste] || A.HASTES.bambu;
      const rp = G.R * U * dpr;
      spr = spriteConta(rp, p, C0, H0, false); sprH = spriteConta(rp, p, C0, H0, true); somb = spriteSombra(rp);
      const fw = Math.ceil(G.F * U * dpr * cp) + 2;
      texH = texMadeira(Math.ceil(Wc * dpr), fw, M0, 3); texV = texMadeira(Math.ceil((L.yMold1 - L.yMold0) * dpr), Math.ceil(G.F * U * dpr) + 2, M0, 8);
      pano = temPano ? g.createPattern(texPano(A.PANOS[O.pano], 256), "repeat") : null;
      pede();
    }
    const xH = (i) => L.x0 + (i + 0.5) * U;
    const yC = (y) => L.yIn + y * U * L.cp;
    /* -------- desenho -------- */
    function desenha() {
      const M0 = A.MADEIRAS[O.madeira] || A.MADEIRAS.nogueira, H0 = A.HASTES[O.haste] || A.HASTES.bambu, B0 = A.BARRAS[O.barra] || A.BARRAS.prata;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wc, Hc);
      const mx0 = L.M * U, mx1 = Wc - L.M * U, my0 = L.yMold0, my1 = L.yMold1, F = G.F * U, Fv = F * L.cp;
      if (pano) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = pano; g.fillRect(0, 0, cv.width, cv.height); g.restore();
        g.setTransform(dpr, 0, 0, dpr, 0, 0); const vg = g.createRadialGradient(Wc / 2, Hc / 2, Math.min(Wc, Hc) * 0.3, Wc / 2, Hc / 2, Math.max(Wc, Hc) * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.45)"); g.fillStyle = vg; g.fillRect(0, 0, Wc, Hc);
        if (A.PANOS[O.pano].tipo === "veludo") { const br = g.createLinearGradient(0, 0, Wc, Hc); br.addColorStop(0, "rgba(255,255,255,.07)"); br.addColorStop(0.5, "rgba(255,255,255,0)"); br.addColorStop(1, "rgba(255,255,255,.04)"); g.fillStyle = br; g.fillRect(0, 0, Wc, Hc); } }
      /* sombra da moldura no que está embaixo */
      g.save(); g.shadowColor = pano ? "rgba(0,0,0,.6)" : "rgba(0,0,0,.55)"; g.shadowBlur = 0.5 * U; g.shadowOffsetX = 0.1 * U; g.shadowOffsetY = 0.28 * U; g.fillStyle = "#000"; g.fillRect(mx0 + 2, my0 + 2, mx1 - mx0 - 4, my1 - my0 - 4); g.restore();
      /* fundo do ábaco (por dentro da moldura): o pano, ou uma tábua escura */
      const ix0 = mx0 + F, ix1 = mx1 - F, iy0 = L.yIn, iy1 = L.yIn + L.alt;
      if (pano) { g.fillStyle = pano; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillRect(ix0 * dpr, iy0 * dpr, (ix1 - ix0) * dpr, (iy1 - iy0) * dpr); g.restore(); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
      else { const fg = g.createLinearGradient(0, iy0, 0, iy1); fg.addColorStop(0, rgb(tom(M0.a, 0.35))); fg.addColorStop(1, rgb(tom(M0.a, 0.55))); g.fillStyle = fg; g.fillRect(ix0, iy0, ix1 - ix0, iy1 - iy0); }
      /* sombra interna junto da moldura */
      const so = (x, y, w, h, x2, y2) => { const gr = g.createLinearGradient(x, y, x2, y2); gr.addColorStop(0, "rgba(0,0,0,.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x, y, w, h); };
      so(ix0, iy0, ix1 - ix0, 0.5 * U, ix0, iy0 + 0.5 * U); so(ix0, iy0, 0.35 * U, iy1 - iy0, ix0 + 0.35 * U, iy0); so(ix1 - 0.2 * U, iy0, 0.2 * U, iy1 - iy0, ix1, iy0);
      /* hastes, com a sombra delas no fundo */
      const rw = 0.085 * U, yb0 = yC(G.HU), yb1 = yC(G.HU + G.BAR);
      for (let i = 0; i < N; i++) { const x = xH(i); g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(x - rw / 2 + 0.09 * U, iy0, rw, iy1 - iy0); }
      for (let i = 0; i < N; i++) { const x = xH(i), gr = g.createLinearGradient(x - rw / 2, 0, x + rw / 2, 0), c = H0.c; gr.addColorStop(0, rgb(tom(c, 0.35))); gr.addColorStop(0.35, rgb(tom(c, H0.metal ? 1.35 : 1.05))); gr.addColorStop(0.55, rgb(tom(c, H0.metal ? 1.6 : 1))); gr.addColorStop(1, rgb(tom(c, 0.3))); g.fillStyle = gr; g.fillRect(x - rw / 2, iy0, rw, iy1 - iy0); }
      /* barra do meio: sombra, face de cima, frente e pontos */
      const bc = B0.c || M0.b, topoBarra = G.PROF * 0.5 * L.sp * U;
      g.fillStyle = "rgba(0,0,0,.38)"; g.fillRect(ix0, yb1, ix1 - ix0, 0.16 * U);
      const fb = g.createLinearGradient(0, yb0, 0, yb1); fb.addColorStop(0, rgb(tom(bc, B0.metal ? 1.15 : 1))); fb.addColorStop(0.45, rgb(tom(bc, B0.metal ? 0.82 : 0.85))); fb.addColorStop(1, rgb(tom(bc, 0.45))); g.fillStyle = fb; g.fillRect(ix0, yb0, ix1 - ix0, yb1 - yb0);
      g.fillStyle = rgb(tom(bc, 1.3)); g.fillRect(ix0, yb0 - topoBarra, ix1 - ix0, topoBarra);
      if (B0.metal) { const br = g.createLinearGradient(ix0, 0, ix1, 0); br.addColorStop(0, "rgba(255,255,255,0)"); br.addColorStop(0.3, "rgba(255,255,255,.35)"); br.addColorStop(0.42, "rgba(255,255,255,0)"); br.addColorStop(0.75, "rgba(255,255,255,.18)"); br.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = br; g.fillRect(ix0, yb0, ix1 - ix0, (yb1 - yb0) * 0.5); }
      /* pontos das casas: pretos e grandes, com um aro claro para aparecer em qualquer barra (pedido do autor) */
      for (const i of pts) { const x = xH(i), y = (yb0 + yb1) / 2, r = 0.075 * U;
        g.fillStyle = "rgba(255,240,200,.9)"; g.beginPath(); g.arc(x, y, r * 1.28, 0, Math.PI * 2); g.fill();
        const gp = g.createRadialGradient(x - r * 0.35, y - r * 0.35, 0, x, y, r); gp.addColorStop(0, "#3a3a3a"); gp.addColorStop(0.55, "#0b0b0b"); gp.addColorStop(1, "#000"); g.fillStyle = gp; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
      /* sombras das contas e as contas */
      const sx = spr.c.width / dpr, sy = spr.c.height / dpr, ox = spr.cx / dpr, oy = spr.cy / dpr;
      for (let i = 0; i < N; i++) for (const c of contas[i]) g.drawImage(somb, xH(i) - somb.width / dpr / 2 + 0.12 * U, yC(c.y) - somb.height / dpr / 2 + 0.2 * U, somb.width / dpr, somb.height / dpr);
      for (let i = 0; i < N; i++) contas[i].forEach((c, j) => { const h = hover && hover.i === i && hover.j === j - 1; g.drawImage(h ? sprH.c : spr.c, xH(i) - ox, yC(c.y) - oy, sx, sy); });
      /* moldura: quatro peças com cantos em 45°, face de cima e verniz */
      const peca = (pts4, tex, rot, x, y, w, h) => { g.save(); g.beginPath(); pts4.forEach(([a, b], k) => (k ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.clip();
        if (rot) { g.translate(x + w, y); g.rotate(Math.PI / 2); g.drawImage(tex, 0, 0, h, w); } else g.drawImage(tex, x, y, w, h); g.restore(); };
      peca([[mx0, my0], [mx1, my0], [mx1 - F, my0 + Fv], [mx0 + F, my0 + Fv]], texH, false, mx0, my0, mx1 - mx0, Fv + 1);
      peca([[mx0 + F, my1 - Fv], [mx1 - F, my1 - Fv], [mx1, my1], [mx0, my1]], texH, false, mx0, my1 - Fv - 1, mx1 - mx0, Fv + 1);
      peca([[mx0, my0], [mx0 + F, my0 + Fv], [mx0 + F, my1 - Fv], [mx0, my1]], texV, true, mx0, my0, F + 1, my1 - my0);
      peca([[mx1, my0], [mx1, my1], [mx1 - F, my1 - Fv], [mx1 - F, my0 + Fv]], texV, true, mx1 - F - 1, my0, F + 1, my1 - my0);
      /* face de cima (vista um pouco de cima) da peça de cima e a da peça de baixo, por dentro */
      g.save(); g.globalAlpha = 1; g.drawImage(texH, 0, 0, texH.width, Math.max(1, texH.height * 0.3), mx0, my0 - L.topoFace, mx1 - mx0, L.topoFace); g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(mx0, my0 - L.topoFace, mx1 - mx0, L.topoFace); g.restore();
      /* chanfros: luz em cima e à esquerda, sombra embaixo e à direita */
      g.lineWidth = Math.max(1, 0.035 * U); g.strokeStyle = "rgba(255,240,220,.22)"; g.beginPath(); g.moveTo(mx0 + 0.5, my1); g.lineTo(mx0 + 0.5, my0 + 0.5); g.lineTo(mx1, my0 + 0.5); g.stroke();
      g.strokeStyle = "rgba(0,0,0,.45)"; g.beginPath(); g.moveTo(mx0 + F, my0 + Fv); g.lineTo(mx1 - F, my0 + Fv); g.stroke(); g.beginPath(); g.moveTo(mx0 + F, my0 + Fv); g.lineTo(mx0 + F, my1 - Fv); g.stroke();
      g.strokeStyle = "rgba(255,240,220,.18)"; g.beginPath(); g.moveTo(mx0 + F, my1 - Fv); g.lineTo(mx1 - F, my1 - Fv); g.lineTo(mx1 - F, my0 + Fv); g.stroke();
      g.strokeStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.moveTo(mx1 - 0.5, my0); g.lineTo(mx1 - 0.5, my1 - 0.5); g.lineTo(mx0, my1 - 0.5); g.stroke();
      g.strokeStyle = "rgba(0,0,0,.25)"; [[mx0, my0, mx0 + F, my0 + Fv], [mx1, my0, mx1 - F, my0 + Fv], [mx0, my1, mx0 + F, my1 - Fv], [mx1, my1, mx1 - F, my1 - Fv]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
      const vz = g.createLinearGradient(0, my0, 0, my1); vz.addColorStop(0, `rgba(255,255,255,${0.22 * M0.verniz})`); vz.addColorStop(0.08, "rgba(255,255,255,0)"); vz.addColorStop(0.92, "rgba(255,255,255,0)"); vz.addColorStop(1, `rgba(255,255,255,${0.12 * M0.verniz})`);
      g.fillStyle = vz; g.fillRect(mx0, my0, mx1 - mx0, Fv); g.fillRect(mx0, my1 - Fv, mx1 - mx0, Fv);
      /* haste escolhida pelo teclado */
      if (sel >= 0 && focoTeclado) { const x = xH(sel); g.strokeStyle = "rgba(255,214,120,.9)"; g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeRect(x - 0.5 * U, iy0 + 3, U, iy1 - iy0 - 6); g.setLineDash([]); }
      /* algarismos embaixo de cada haste */
      if (O.algarismos) { const cs = getComputedStyle(el), tinta = cs.getPropertyValue("--ink").trim() || "#ddd", fraca = cs.getPropertyValue("--ink3").trim() || "#999"; g.textAlign = "center"; g.textBaseline = "middle";
        for (let i = 0; i < N; i++) { g.font = `${i === uni ? 700 : 500} ${Math.round(0.3 * U)}px Inter, system-ui, sans-serif`; g.fillStyle = i === uni ? tinta : fraca; g.fillText(String(dig[i]), xH(i), my1 + 0.42 * U); }
        g.fillStyle = "rgba(255,214,120,.85)"; g.font = `600 ${Math.round(0.17 * U)}px Inter, system-ui, sans-serif`; g.fillText("unid.", xH(uni), my1 + 0.72 * U); }
    }
    /* -------- física -------- */
    function passo(dt) {
      const m = molas[O.mola] || molas.suave, k = m.k, c = 2 * Math.sqrt(k) * m.z; let anda = false;
      for (let i = 0; i < N; i++) {
        const cs = contas[i];
        for (let j = 0; j < 5; j++) { const b = cs[j]; if (arr && arr.i === i && (arr.j + 1) === j) continue; if (b.atraso > 0) { b.atraso -= dt; anda = true; continue; }
          if (b.livre) continue; const a = k * (b.alvo - b.y) - c * b.v; b.v += a * dt; b.y += b.v * dt; if (Math.abs(b.alvo - b.y) > 0.0005 || Math.abs(b.v) > 0.003) anda = true; else { b.y = b.alvo; b.v = 0; } }
        /* limites e contato entre contas (quique curto e som) */
        const bate = (b, lim, sinal) => { if ((b.y - lim) * sinal < 0) { const v = Math.abs(b.v); b.y = lim; if (v > 0.6 && O.som) toc(v / 6); b.v = -b.v * 0.22; } };
        const lu = limites(-1); bate(cs[0], lu[0], 1); bate(cs[0], lu[1], -1);
        const ll = limites(0); for (let j = 1; j < 5; j++) { bate(cs[j], ll[0] + (j - 1) * G.HB, 1); bate(cs[j], ll[1] - (4 - j) * G.HB, -1); }
        for (let j = 1; j < 4; j++) { const a = cs[j], b = cs[j + 1], sep = G.HB; if (b.y - a.y < sep) { const meio = (a.y + b.y) / 2, va = a.v, vb = b.v; if (Math.abs(va - vb) > 0.6 && O.som) toc(Math.abs(va - vb) / 6);
          const fa = arr && arr.i === i && arr.j === j - 1, fb = arr && arr.i === i && arr.j === j; if (fa) b.y = a.y + sep; else if (fb) a.y = b.y - sep; else { a.y = meio - sep / 2; b.y = meio + sep / 2; } const vm = (va + vb) / 2; a.v = vm; b.v = vm; } }
      }
      return anda;
    }
    function quadro(t) {
      raf = 0; const dt = Math.min(0.05, (t - (ultimo || t)) / 1000); ultimo = t;
      let anda = false; const sub = 6; for (let s = 0; s < sub; s++) anda = passo(dt / sub) || anda;
      desenha(); if (anda || arr) pede(); else ultimo = 0;
    }
    function pede() { if (!raf) raf = requestAnimationFrame(quadro); }
    function aplica(i, imediato, atraso) { const a = alvos(i); contas[i].forEach((b, j) => { b.alvo = a[j]; b.livre = false; if (imediato) { b.y = a[j]; b.v = 0; } if (atraso) b.atraso = atraso; }); pede(); }
    function muda() { const v = valor(); viva.textContent = "valor no ábaco: " + A.fmt(v, decs()); ouvintes.forEach((f) => f(v, dig.slice())); }
    const decs = () => N - 1 - uni;
    function valor() { let v = 0; for (let i = 0; i < N; i++) v += dig[i] * Math.pow(10, uni - i); return +v.toFixed(Math.max(0, decs())); }
    function digitosDe(v) { const out = Array(N).fill(0); let r = Math.round(Math.abs(v) * Math.pow(10, decs())); for (let i = N - 1; i >= 0; i--) { out[i] = r % 10; r = Math.floor(r / 10); } return out; }
    /* -------- mouse e dedo -------- */
    function acha(e) {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, i = Math.floor((x - L.x0) / U);
      if (i < 0 || i >= N || Math.abs(x - xH(i)) > G.R * U * 1.05) return null;
      const hb = (G.HB / 2) * U * L.cp + 0.04 * U;
      for (let j = 0; j < 5; j++) if (Math.abs(y - yC(contas[i][j].y)) < hb) return { i, j: j - 1, x, y };
      return null;
    }
    function clique(i, j) {
      const d = dig[i], c5 = d >= 5 ? 1 : 0, u = d % 5;
      if (j < 0) dig[i] = (1 - c5) * 5 + u; else dig[i] = c5 * 5 + (j < u ? j : j + 1);
      aplica(i); muda();
    }
    cv.addEventListener("pointerdown", (e) => {
      const h = acha(e); if (!h) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); focoTeclado = false;
      const b = contas[h.i][h.j + 1]; arr = { i: h.i, j: h.j, y0: e.clientY, b0: b.y, mexeu: false, id: e.pointerId }; cv.style.cursor = "grabbing";
    });
    cv.addEventListener("pointermove", (e) => {
      if (arr && e.pointerId === arr.id) {
        const dy = (e.clientY - arr.y0) / (U * L.cp); if (Math.abs(e.clientY - arr.y0) > 4) arr.mexeu = true;
        if (!arr.mexeu) return; const cs = contas[arr.i], b = cs[arr.j + 1], lim = limites(arr.j < 0 ? -1 : 0);
        if (arr.j < 0) { b.y = clamp(arr.b0 + dy, lim[0], lim[1]); b.v = 0; }
        else { const j = arr.j; const lo = lim[0] + j * G.HB, hi = lim[1] - (3 - j) * G.HB; b.y = clamp(arr.b0 + dy, lo, hi); b.v = 0;
          for (let q = j - 1; q >= 0; q--) { const c = cs[q + 1]; if (c.y > cs[q + 2].y - G.HB) { c.y = cs[q + 2].y - G.HB; c.v = 0; c.livre = true; } }
          for (let q = j + 1; q < 4; q++) { const c = cs[q + 1]; if (c.y < cs[q].y + G.HB) { c.y = cs[q].y + G.HB; c.v = 0; c.livre = true; } } }
        pede(); return;
      }
      const h = acha(e), antes = hover; hover = h; cv.style.cursor = h ? "grab" : "default"; if ((antes && antes.i) !== (h && h.i) || (antes && antes.j) !== (h && h.j)) pede();
    });
    const solta = (e) => {
      if (!arr || e.pointerId !== arr.id) return; const { i, j, mexeu } = arr; arr = null; cv.style.cursor = "grab";
      if (!mexeu) { clique(i, j); return; }
      const cs = contas[i], c5 = Math.abs(cs[0].y - posOn(-1)) < Math.abs(cs[0].y - posOff(-1)) ? 1 : 0; let u = 0;
      for (let q = 0; q < 4; q++) if (Math.abs(cs[q + 1].y - posOn(q)) < Math.abs(cs[q + 1].y - posOff(q))) u = q + 1;
      dig[i] = c5 * 5 + u; aplica(i); muda();
    };
    cv.addEventListener("pointerup", solta); cv.addEventListener("pointercancel", solta);
    cv.addEventListener("pointerleave", () => { if (hover && !arr) { hover = null; pede(); } });
    /* -------- teclado -------- */
    cv.addEventListener("focus", () => { if (sel < 0) sel = uni; });
    cv.addEventListener("keydown", (e) => {
      if (sel < 0) sel = uni; let ok = true; focoTeclado = true;
      if (e.key === "ArrowLeft") sel = Math.max(0, sel - 1); else if (e.key === "ArrowRight") sel = Math.min(N - 1, sel + 1);
      else if (e.key === "ArrowUp") { dig[sel] = (dig[sel] + 1) % 10; aplica(sel); muda(); } else if (e.key === "ArrowDown") { dig[sel] = (dig[sel] + 9) % 10; aplica(sel); muda(); }
      else if (/^[0-9]$/.test(e.key)) {
        /* na haste das unidades, digitar funciona como numa calculadora: o número anda para a esquerda e o algarismo novo entra nas unidades (74 = 7 e depois 4) */
        if (sel === uni) { for (let k = 0; k < uni; k++) if (dig[k] !== dig[k + 1]) { dig[k] = dig[k + 1]; aplica(k); } dig[uni] = +e.key; aplica(uni); muda(); }
        else { dig[sel] = +e.key; aplica(sel); muda(); if (sel < N - 1) sel++; } }
      else if (e.key === "Delete" || e.key === "Backspace") { dig[sel] = 0; aplica(sel); muda(); } else ok = false;
      if (ok) { e.preventDefault(); viva.textContent = `haste ${sel + 1} de ${N}: ${dig[sel]}`; pede(); }
    });
    cv.addEventListener("blur", () => { focoTeclado = false; pede(); });
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(el.getBoundingClientRect().width - Wc) > 2) mede(); }) : null; if (ro) ro.observe(el);
    mede();
    const api = {
      el: cv, valor, digitos: () => dig.slice(), digitosDe, decs, hastes: () => N, unidade: () => uni, pontos: () => pts.slice(),
      poe(v, comOnda) { const nd = Array.isArray(v) ? v.slice(0, N) : digitosDe(v); nd.forEach((d, i) => { if (dig[i] !== d) { dig[i] = d; aplica(i, false, comOnda && !reduz() ? i * 0.025 : 0); } }); if (reduz()) for (let i = 0; i < N; i++) aplica(i, true); muda(); },
      zera(comOnda) { api.poe(Array(N).fill(0), comOnda !== false); },
      unidadeEm(i) { uni = clamp(i, 0, N - 1); refazPts(); pede(); muda(); },
      opcoes(o) { const n0 = O.hastes; Object.assign(O, o || {}); if (O.hastes !== n0) { N = O.hastes; pts = A.pontos(N); uni = pts.length ? pts[pts.length - 1] : N - 1; refazPts(); dig = Array(N).fill(0); novasContas(); sel = -1; muda(); } mede(); },
      op: () => Object.assign({}, O),
      onMuda(f) { ouvintes.push(f); },
      clica: (i, j) => clique(i, j),
      parado: () => !raf && !arr,
      geometria: () => ({ U, L: Object.assign({}, L), G: Object.assign({}, G), xH: Array.from({ length: N }, (_, i) => xH(i)), y: contas.map((cs) => cs.map((b) => yC(b.y))), yBarra: (yC(G.HU) + yC(G.HU + G.BAR)) / 2 }),
      intro() { if (reduz()) return; for (let i = 0; i < N; i++) contas[i].forEach((b, j) => { b.y = j === 0 ? posOn(-1) : posOn(j - 1); b.atraso = 0.12 + i * 0.035; b.v = 0; }); pede(); },
      destroi() { if (ro) ro.disconnect(); cancelAnimationFrame(raf); cv.remove(); viva.remove(); },
    };
    cv._abaco = api; return api;
  };
  A.fmt = (v, dec) => { const neg = v < 0; v = Math.abs(v); let [i, d] = v.toFixed(dec || 0).split("."); i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "."); d = d ? d.replace(/0+$/, "") : ""; return (neg ? "−" : "") + i + (d ? "," + d : ""); };
  A.contas = (dig) => ({ c: dig >= 5 ? 1 : 0, u: dig % 5 });
  A.mexe = (x, y) => { const a = A.contas(x), b = A.contas(y), p = []; if (b.c > a.c) p.push("desça a conta de 5 até a barra"); if (b.c < a.c) p.push("suba a conta de 5 (longe da barra)"); const d = b.u - a.u; if (d > 0) p.push(`suba ${d === 1 ? "1 conta" : d + " contas"} de 1 até a barra`); if (d < 0) p.push(`desça ${-d === 1 ? "1 conta" : -d + " contas"} de 1`); return p; };
})();
