/* Matemática · módulo GE (Geometria), parte analítica: núcleo SIM.ga (plano cartesiano com pontos de arrastar que grudam na grade, contas com
   coordenadas) e laboratórios do GA01 em diante. Usa o palco de arrastar do núcleo plano (SIM.ge) e o desenho em escala (mesma escala nos dois eixos).
   Contas conferidas em Python (tools/matematica/confere-ge.py). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), M = SIM.mb, A = SIM.al, G = SIM.ge, { vis } = A, nt = G.nt, RAD = Math.PI / 180, GA = (SIM.ga = SIM.ga || {});

  /* ---------- grade e palco ---------- */
  GA.grade = ([x0, x1, y0, y1], o = {}) => { const segs = [], txt = [], p = o.passo || 1, cl = "var(--ink3)";
    for (let x = Math.ceil(x0); x <= x1 + 1e-9; x += p) if (x !== 0) { segs.push([[x, y0], [x, y1], { cor: cl, larg: 0.3 }]); if (!o.semNum && x % (o.num || 1) === 0) txt.push([[x, -0.42], String(x).replace("-", "−"), { f: 9, cor: cl }]); }
    for (let y = Math.ceil(y0); y <= y1 + 1e-9; y += p) if (y !== 0) { segs.push([[x0, y], [x1, y], { cor: cl, larg: 0.3 }]); if (!o.semNum && y % (o.num || 1) === 0) txt.push([[-0.32, y - 0.12], String(y).replace("-", "−"), { f: 9, cor: cl, a: "end" }]); }
    segs.push([[x0, 0], [x1, 0], { cor: "var(--ink2)", larg: 1.5 }], [[0, y0], [0, y1], { cor: "var(--ink2)", larg: 1.5 }]); txt.push([[x1 - 0.25, 0.25], "x", { f: 12, cor: "var(--ink2)" }], [[0.3, y1 - 0.35], "y", { f: 12, cor: "var(--ink2)" }]);
    return { segs, txt }; };
  /* palco cartesiano: cfg = { vista, pts, passo (0 = sem grudar; padrão 1), limita, cena(P), leitor(P), status(P), rot, posRot, hmax, num } */
  GA.palco = (el, cfg) => G.arrasta(el, { vista: cfg.vista, hmax: cfg.hmax || 400, marg: 14, pts: cfg.pts, rot: cfg.rot, posRot: cfg.posRot, ctrls: cfg.ctrls,
    limita: (k, p, P) => { const s = cfg.passo === undefined ? 1 : cfg.passo; let q = s ? [Math.round(p[0] / s) * s, Math.round(p[1] / s) * s] : p; if (cfg.limita) q = cfg.limita(k, q, P) || q; return q; },
    cena: (P) => { const g = GA.grade(cfg.vista, { num: cfg.num }), c = cfg.cena(P) || {}; return Object.assign({}, c, { segs: g.segs.concat(c.segs || []), txt: g.txt.concat(c.txt || []) }); }, leitor: cfg.leitor, status: cfg.status });
  /* reta ax + by = c cortada na janela: devolve os dois pontos da borda (ou null) */
  GA.naJanela = (a, b, c, [x0, x1, y0, y1]) => { const ps = []; const poe = (x, y) => { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9 && !ps.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1e-7)) ps.push([x, y]); };
    if (Math.abs(b) > 1e-12) { poe(x0, (c - a * x0) / b); poe(x1, (c - a * x1) / b); } if (Math.abs(a) > 1e-12) { poe((c - b * y0) / a, y0); poe((c - b * y1) / a, y1); } return ps.length >= 2 ? [ps[0], ps[ps.length - 1]] : null; };

  /* ---------- escrita ---------- */
  const sn = (v) => String(v).replace("-", "−");
  GA.pt = (P) => `(${nt(P[0])}; ${nt(P[1])})`;
  /* número racional n/d escrito como fração simplificada (texto) */
  GA.rac = (n, d = 1) => { if (Math.abs(d) < 1e-12) return "não existe"; let a = Math.round(n * 1e6), b = Math.round(d * 1e6); if (b < 0) { a = -a; b = -b; } const g = M.mdc(Math.abs(a), b) || 1; a /= g; b /= g; return b === 1 ? sn(a) : `${sn(a)}/${b}`; };
  GA.racTex = (n, d = 1) => { let a = Math.round(n * 1e6), b = Math.round(d * 1e6); if (b < 0) { a = -a; b = -b; } const g = M.mdc(Math.abs(a), b) || 1; a /= g; b /= g; return b === 1 ? String(a) : `${a < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${b}}`; };
  /* √n simplificada, em texto: 52 → "2√13" */
  GA.raizTxt = (n) => { n = Math.round(n); if (n === 0) return "0"; const r = M.raiz ? M.raiz(n) : null; let k = 1, m = n; if (r) { k = r.k; m = r.m; } else for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) { k = i; m = n / (i * i); break; } return m === 1 ? String(k) : (k === 1 ? "" : k) + "√" + m; };

  /* ---------- contas com pontos ---------- */
  GA.d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2; GA.dist = (P, Q) => Math.sqrt(GA.d2(P, Q)); GA.medio = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  /* determinante dos três pontos: positivo no sentido anti-horário; a área do triângulo é |det| / 2 */
  GA.det3 = (P, Q, S) => (Q[0] - P[0]) * (S[1] - P[1]) - (S[0] - P[0]) * (Q[1] - P[1]);
  GA.area = (ps) => { let s = 0; ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length]; s += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(s) / 2; };
  GA.baric = (P, Q, S) => [(P[0] + Q[0] + S[0]) / 3, (P[1] + Q[1] + S[1]) / 3];
  GA.divide = (P, Q, m, n) => [(n * P[0] + m * Q[0]) / (m + n), (n * P[1] + m * Q[1]) / (m + n)]; /* ponto X de PQ com PX/XQ = m/n */

  /* ---------- GA01: pontos e coordenadas ---------- */
  /* nome: "Distância e ponto médio: arraste A e B" · matéria: Matemática · tema: GA01 */
  SIM.gaDistancia = (el, F) => { const VIS = [-8, 8, -5, 6];
    const pa = GA.palco(el, { vista: VIS, pts: { A: [-4, -2], B: [2, 3] }, posRot: (k, P) => (P[k][1] >= P[k === "A" ? "B" : "A"][1] ? [0, 18] : [0, -18]),
      cena: (P) => { const e = est(P), C = [P.B[0], P.A[1]]; return { pols: e.dx && e.dy ? [{ pts: [P.A, C, P.B], cor: "var(--mod)", op: 0.1, larg: 0.01 }] : [], segs: [[P.A, C, { cor: "#4c8dff", larg: 2.4 }], [C, P.B, { cor: "#3dd68c", larg: 2.4 }], [P.A, P.B, { cor: "var(--warn)", larg: 3 }]], angs: e.dx && e.dy ? [[P.A, C, P.B, { reto: true, cor: "var(--ink3)", r: 9 }]] : [], pts: [[e.M, "M", { pos: [-12, 10], r: 4, cor: "var(--ink)" }]],
        meds: [e.dx ? [P.A, C, "Δx = " + sn(e.dx), { lado: e.dy >= 0 ? -1 : 1, cor: "#4c8dff" }] : null, e.dy ? [C, P.B, "Δy = " + sn(e.dy), { lado: e.dx >= 0 ? -1 : 1, cor: "#3dd68c" }] : null].filter(Boolean) }; },
      leitor: (P) => { const e = est(P); return vis("A", GA.pt(P.A)) + vis("B", GA.pt(P.B)) + vis("Δx e Δy", `${sn(e.dx)} e ${sn(e.dy)}`) + vis("distância AB", `${GA.raizTxt(e.d2)}${Number.isInteger(e.d) ? "" : " ≈ " + nt(e.d, 3)}`) + vis("ponto médio M", GA.pt(e.M)); },
      status: (P) => { const e = est(P); return `Arraste A e B (eles grudam nos pontos de coordenadas inteiras). O segmento AB (laranja) é a hipotenusa de um triângulo retângulo cujos catetos são paralelos aos eixos: Δx = ${sn(P.B[0])} − (${sn(P.A[0])}) = ${sn(e.dx)} (azul) e Δy = ${sn(P.B[1])} − (${sn(P.A[1])}) = ${sn(e.dy)} (verde). Por Pitágoras, AB = √(${e.dx * e.dx} + ${e.dy * e.dy}) = √${e.d2}${GA.raizTxt(e.d2) === "√" + e.d2 ? "" : " = " + GA.raizTxt(e.d2)}. O sinal de Δx e de Δy não importa, porque são elevados ao quadrado. O <b>ponto médio</b> M tem como coordenadas as médias: x = (${sn(P.A[0])} + ${sn(P.B[0])}) ÷ 2 = ${nt(e.M[0])} e y = (${sn(P.A[1])} + ${sn(P.B[1])}) ÷ 2 = ${nt(e.M[1])}.${e.dy === 0 || e.dx === 0 ? " Agora o segmento está paralelo a um eixo: a distância é só a diferença de uma coordenada." : ""}`; } });
    function est(P) { P = P || pa.P; const dx = P.B[0] - P.A[0], dy = P.B[1] - P.A[1]; return { A: P.A.slice(), B: P.B.slice(), dx, dy, d2: dx * dx + dy * dy, d: Math.hypot(dx, dy), M: GA.medio(P.A, P.B) }; }
    SIM.gaDistancia._ult = { poe: pa.poe, est: () => est() }; };

  /* nome: "Triângulo no plano: área pelo determinante, baricentro e alinhamento" · matéria: Matemática · tema: GA01 */
  SIM.gaTriangulo = (el, F) => { const VIS = [-8, 8, -5, 6];
    const pa = GA.palco(el, { vista: VIS, pts: { A: [-5, -3], B: [4, -1], C: [-1, 4] },
      cena: (P) => { const e = est(P), Ma = GA.medio(P.B, P.C), Mb = GA.medio(P.A, P.C), Mc = GA.medio(P.A, P.B); return { pols: [{ pts: [P.A, P.B, P.C], cor: e.alin ? "#e5484d" : "var(--mod)", op: 0.14, larg: 2.2 }], segs: e.alin ? [] : [[P.A, Ma, { cor: "var(--ink3)", larg: 1.2, trac: true }], [P.B, Mb, { cor: "var(--ink3)", larg: 1.2, trac: true }], [P.C, Mc, { cor: "var(--ink3)", larg: 1.2, trac: true }]], pts: e.alin ? [] : [[e.G, "G", { pos: [10, 10], r: 4, cor: "#4c8dff" }]] }; },
      leitor: (P) => { const e = est(P); return vis("A, B, C", `${GA.pt(P.A)} ${GA.pt(P.B)} ${GA.pt(P.C)}`) + vis("determinante D", sn(e.det)) + vis("área = |D| ÷ 2", nt(e.area)) + vis("baricentro G", `(${GA.rac(e.G[0] * 3, 3)}; ${GA.rac(e.G[1] * 3, 3)})`) + vis("sentido A → B → C", e.alin ? "alinhados" : e.det > 0 ? "anti-horário" : "horário"); },
      status: (P) => { const e = est(P), [a, b, c] = [P.A, P.B, P.C]; return `O <b>determinante</b> D = (x_B − x_A)(y_C − y_A) − (x_C − x_A)(y_B − y_A) = (${sn(b[0] - a[0])})(${sn(c[1] - a[1])}) − (${sn(c[0] - a[0])})(${sn(b[1] - a[1])}) = ${sn(e.det)}. ${e.alin ? "Deu <b>zero</b>: os três pontos estão <b>alinhados</b> e não há triângulo. É a condição de alinhamento." : `A <b>área</b> do triângulo é a metade do módulo: |${sn(e.det)}| ÷ 2 = ${nt(e.area)}. O sinal diz o sentido do percurso A → B → C: ${e.det > 0 ? "positivo, anti-horário" : "negativo, horário"}. O <b>baricentro</b> G (encontro das medianas, tracejadas) tem como coordenadas as médias das três: x = (${sn(a[0])} + ${sn(b[0])} + ${sn(c[0])}) ÷ 3 e y = (${sn(a[1])} + ${sn(b[1])} + ${sn(c[1])}) ÷ 3. Arraste um vértice paralelamente ao lado oposto: a área não muda. Leve os três pontos para a mesma reta: o determinante zera.`}`; } });
    function est(P) { P = P || pa.P; const det = GA.det3(P.A, P.B, P.C); return { det, area: Math.abs(det) / 2, G: GA.baric(P.A, P.B, P.C), alin: det === 0, per: GA.dist(P.A, P.B) + GA.dist(P.B, P.C) + GA.dist(P.C, P.A) }; }
    SIM.gaTriangulo._ult = { poe: pa.poe, est: () => est() }; };
})();
