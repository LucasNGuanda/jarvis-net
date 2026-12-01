/* Matemática · módulos MK3 e MK4 (Cálculo 3 e Cálculo 4): núcleo SIM.c3 (integração numérica, curvas e campos) e laboratórios do CIII01 em diante.
   Usa o plano cartesiano com pontos de arrastar (SIM.ga), o palco 3D (SIM.g3) e o desenho em escala (SIM.ge).
   Tudo o que aparece como número nos laboratórios é calculado na hora (integração de Simpson, derivada exata de cada curva do catálogo).
   Contas conferidas em Python (tools/matematica/confere-c34.py). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), A = SIM.al, G = SIM.ge, GA = SIM.ga, G3 = SIM.g3, { vis } = A, nt = G.nt, RAD = Math.PI / 180, C3 = (SIM.c3 = SIM.c3 || {});
  const sn = (v) => String(v).replace("-", "−");

  /* ---------- núcleo numérico ---------- */
  C3.simpson = (f, a, b, n = 400) => { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
  C3.norma = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));
  /* integral dupla num retângulo (regra do ponto médio) e num domínio dado por função indicadora */
  C3.dupla = (f, [x0, x1], [y0, y1], n = 200, dentro) => { const hx = (x1 - x0) / n, hy = (y1 - y0) / n; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = x0 + (i + 0.5) * hx, y = y0 + (j + 0.5) * hy; if (!dentro || dentro(x, y)) s += f(x, y); } return s * hx * hy; };
  /* integral de linha de um campo F = [P, Q] ao longo de r(t), com r'(t) dado */
  C3.linha = (Fc, r, dr, t0, t1, n = 800) => C3.simpson((t) => { const p = r(t), d = dr(t), f = Fc(p[0], p[1]); return f[0] * d[0] + f[1] * d[1]; }, t0, t1, n);

  /* ---------- CIII01: curvas e funções vetoriais ---------- */
  /* catálogo de curvas planas: r, r' e r'' exatos, intervalo do parâmetro e escrita */
  C3.CURVAS = [
    { id: "circunferência", tx: "r(t) = (3 cos t; 3 sen t)", t0: 0, t1: 2 * Math.PI, r: (t) => [3 * Math.cos(t), 3 * Math.sin(t)], d: (t) => [-3 * Math.sin(t), 3 * Math.cos(t)], dd: (t) => [-3 * Math.cos(t), -3 * Math.sin(t)] },
    { id: "elipse", tx: "r(t) = (5 cos t; 3 sen t)", t0: 0, t1: 2 * Math.PI, r: (t) => [5 * Math.cos(t), 3 * Math.sin(t)], d: (t) => [-5 * Math.sin(t), 3 * Math.cos(t)], dd: (t) => [-5 * Math.cos(t), -3 * Math.sin(t)] },
    { id: "parábola", tx: "r(t) = (t; t²/2 − 3)", t0: -3.6, t1: 3.6, r: (t) => [t, (t * t) / 2 - 3], d: (t) => [1, t], dd: () => [0, 1] },
    { id: "espiral", tx: "r(t) = (0,4t cos t; 0,4t sen t)", t0: 0, t1: 4 * Math.PI, r: (t) => [0.4 * t * Math.cos(t), 0.4 * t * Math.sin(t)], d: (t) => [0.4 * (Math.cos(t) - t * Math.sin(t)), 0.4 * (Math.sin(t) + t * Math.cos(t))], dd: (t) => [0.4 * (-2 * Math.sin(t) - t * Math.cos(t)), 0.4 * (2 * Math.cos(t) - t * Math.sin(t))] },
    { id: "cicloide", tx: "r(t) = (t − sen t − 6; 1 − cos t − 2)", t0: 0, t1: 4 * Math.PI, r: (t) => [t - Math.sin(t) - 6, 1 - Math.cos(t) - 2], d: (t) => [1 - Math.cos(t), Math.sin(t)], dd: (t) => [Math.sin(t), Math.cos(t)] },
  ];
  /* velocidade escalar, comprimento de arco desde t0 e curvatura (|x'y'' − y'x''| / |r'|³) */
  C3.curvaEm = (c, t) => { const r = c.r(t), d = c.d(t), dd = c.dd(t), v = Math.hypot(d[0], d[1]), cr = d[0] * dd[1] - d[1] * dd[0], k = v < 1e-9 ? Infinity : Math.abs(cr) / v ** 3; return { r, d, dd, v, s: C3.simpson((u) => Math.hypot(...c.d(u)), c.t0, t, 600), k, raio: k < 1e-9 ? Infinity : 1 / k, centro: k < 1e-9 || v < 1e-9 ? null : [r[0] - (d[1] / v) * (Math.sign(cr) / k), r[1] + (d[0] / v) * (Math.sign(cr) / k)] }; };

  /* nome: "Curva parametrizada: posição, velocidade, comprimento percorrido e curvatura" · matéria: Matemática · tema: CIII01 */
  SIM.c3Curva = (el, F) => { const VIS = [-8, 8, -6, 6], TY = -5.5, TX0 = -7, TX1 = 7; let ic = 0;
    const tDe = (x, c) => c.t0 + ((x - TX0) / (TX1 - TX0)) * (c.t1 - c.t0), xDe = (t, c) => TX0 + ((t - c.t0) / (c.t1 - c.t0)) * (TX1 - TX0);
    const pa = GA.palco(el, { vista: VIS, passo: 0, pts: { T: [-3.5, TY] }, rot: { T: "t" }, posRot: () => [0, 18],
      ctrls: `<div class="ctrls"><div><div class="bts" data-v="curvas">${C3.CURVAS.map((c, i) => `<button class="bt peq${i === 0 ? " on" : ""}" data-c="${i}">${c.id}</button>`).join("")}</div></div></div>`,
      limita: (k, p) => [Math.max(TX0, Math.min(TX1, p[0])), TY],
      cena: (P) => { const c = C3.CURVAS[ic], e = est(P), o = { segs: [[[TX0, TY], [TX1, TY], { cor: "var(--ink3)", larg: 2 }]].concat(GA.curva(c.r, c.t0, c.t1, 240, { cor: "var(--mod)", larg: 1.6 }), GA.curva(c.r, c.t0, e.t, Math.max(4, Math.round((240 * (e.t - c.t0)) / (c.t1 - c.t0))), { cor: "var(--warn)", larg: 3.2 }), GA.seta(e.r, [e.r[0] + e.d[0] * 0.6, e.r[1] + e.d[1] * 0.6], { cor: "#4c8dff", larg: 2.6 })), circs: [], pts: [[e.r, "", { r: 5, cor: "var(--warn)" }]], txt: [] };
        if (e.centro && e.raio < 30) { o.circs.push([e.centro, e.raio, { cor: "#3dd68c", op: 0.03, larg: 1.2, trac: true }]); } return o; },
      leitor: (P) => { const e = est(P); return vis("t", nt(e.t, 3)) + vis("posição r(t)", `(${nt(e.r[0], 2)}; ${nt(e.r[1], 2)})`) + vis("velocidade r′(t)", `(${nt(e.d[0], 2)}; ${nt(e.d[1], 2)})`) + vis("rapidez |r′(t)|", nt(e.v, 3)) + vis("comprimento percorrido", nt(e.s, 3)) + vis("raio de curvatura", e.raio > 1e6 ? "infinito" : nt(e.raio, 3)); },
      status: (P) => { const c = C3.CURVAS[ic], e = est(P); return `Curva: <b>${c.id}</b>, ${c.tx}, com t de ${nt(c.t0, 2)} a ${nt(c.t1, 2)}. Arraste o botão <b>t</b> no trilho de baixo. O ponto laranja é a <b>posição</b> r(t). A seta azul é a <b>velocidade</b> r′(t) (desenhada com 60% do tamanho): sempre <b>tangente</b> à curva, apontando no sentido do percurso; o módulo dela, a <b>rapidez</b>, é ${nt(e.v, 3)}. O trecho laranja é o caminho já percorrido: o comprimento dele é a soma (integral) da rapidez de ${nt(c.t0, 2)} até t, ${nt(e.s, 3)}. ${e.raio > 1e6 ? "Neste ponto a curvatura é zero (trecho reto)." : `O círculo verde tracejado é o que melhor acompanha a curva neste ponto; o raio dele, ${nt(e.raio, 3)}, é o <b>raio de curvatura</b> (o inverso da curvatura, ${nt(e.k, 4)}). Onde a curva fecha mais, o círculo encolhe.`}`; } });
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { ic = +b.dataset.c; el.querySelectorAll("[data-c]").forEach((x) => x.classList.toggle("on", x === b)); pa.redesenha(); }));
    function est(P) { P = P || pa.P; const c = C3.CURVAS[ic], t = tDe(P.T[0], c); return Object.assign(C3.curvaEm(c, t), { t, curva: c.id, ic }); }
    SIM.c3Curva._ult = { poe: (o) => { if (o.curva !== undefined) { ic = typeof o.curva === "number" ? o.curva : C3.CURVAS.findIndex((c) => c.id === o.curva); el.querySelectorAll("[data-c]").forEach((x) => x.classList.toggle("on", +x.dataset.c === ic)); } if (o.t !== undefined) pa.poe({ T: [xDe(o.t, C3.CURVAS[ic]), TY] }); else pa.redesenha(); }, est: () => est() }; };

  /* nome: "Hélice: velocidade constante em módulo, comprimento de uma volta e curvatura" · matéria: Matemática · tema: CIII01 */
  SIM.c3Helice = (el, F) => {
    const pc = G3.palco(el, { az: 30, el: 18, esc: 0.66, alto: 8.4, hmax: 470, knobs: [{ id: "a", rot: "raio a", min: 1, max: 3, passo: 0.5, val: 2 }, { id: "b", rot: "subida por radiano b", min: 0.1, max: 0.5, passo: 0.1, val: 0.3 }, { id: "t", rot: "t (em voltas)", min: 0, max: 2.5, passo: 0.05, val: 1.25, fmt: (v) => nt(v, 2) }],
      modelo: (v) => { const e = est(v), H = 3 * 2 * Math.PI * v.b, dz = -H / 2, r = (t) => [v.a * Math.cos(t), v.a * Math.sin(t), v.b * t + dz], segs = []; for (let i = 0; i < 180; i++) { const t0 = (6 * Math.PI * i) / 180, t1 = (6 * Math.PI * (i + 1)) / 180; segs.push([r(t0), r(t1), { cor: t1 <= e.t + 1e-9 ? "var(--warn)" : "var(--mod)", larg: t1 <= e.t + 1e-9 ? 3 : 1.4 }]); }
        const p = r(e.t), d = [-v.a * Math.sin(e.t), v.a * Math.cos(e.t), v.b]; return { m: null, o: { segs3: [[[0, 0, dz], [0, 0, dz + H], { cor: "var(--ink3)", larg: 1.2, trac: true }]].concat(segs, [[p, G3.soma(p, G3.esc(d, 0.8)), { cor: "#4c8dff", larg: 2.8 }], [[0, 0, p[2]], p, { cor: "var(--ink3)", larg: 1.2 }]]), aneis: [[[0, 0, dz], v.a, { cor: "var(--ink3)", larg: 1 }]], pts3: [[p, "", { r: 4.5, cor: "var(--warn)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("rapidez √(a² + b²)", nt(e.v, 4)) + vis("comprimento até t", nt(e.s, 3)) + vis("comprimento de uma volta", nt(e.volta, 3)) + vis("curvatura a/(a² + b²)", nt(e.k, 4)) + vis("altura subida", nt(e.z, 3)); },
      status: (v) => { const e = est(v); return `A <b>hélice</b> r(t) = (a cos t; a sen t; bt), com a = ${nt(v.a)} e b = ${nt(v.b)}: o ponto gira em torno do eixo e sobe ao mesmo tempo. A velocidade r′(t) = (−a sen t; a cos t; b) (seta azul) muda de direção o tempo todo, mas o módulo é sempre o mesmo: √(a² + b²) = ${nt(e.v, 4)}. Por isso o comprimento percorrido é só rapidez × t: até t = ${nt(e.t, 3)} rad (${nt(v.t, 2)} volta${v.t === 1 ? "" : "s"}), ${nt(e.s, 3)}; uma volta completa mede 2π√(a² + b²) = ${nt(e.volta, 3)}, mais que a circunferência 2πa = ${nt(2 * Math.PI * v.a, 3)}. Desenrolando o cilindro, a hélice vira uma reta inclinada, e esse comprimento é uma hipotenusa. A curvatura, a/(a² + b²) = ${nt(e.k, 4)}, também é constante.`; } });
    function est(v) { v = v || pc.val(); const t = 2 * Math.PI * v.t, sp = Math.hypot(v.a, v.b); return { a: v.a, b: v.b, t, v: sp, s: sp * t, volta: 2 * Math.PI * sp, k: v.a / (v.a * v.a + v.b * v.b), z: v.b * t, az: v._az }; }
    SIM.c3Helice._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };
})();
