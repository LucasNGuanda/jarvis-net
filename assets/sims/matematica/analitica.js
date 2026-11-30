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
  /* palco cartesiano: cfg = { vista, pts, passo (0 = sem grudar; padrão 1), livre: [nomes dos pontos que não grudam], limita, cena(P), leitor(P), status(P), rot, posRot, hmax, num } */
  GA.palco = (el, cfg) => G.arrasta(el, { vista: cfg.vista, hmax: cfg.hmax || 400, marg: 14, pts: cfg.pts, rot: cfg.rot, posRot: cfg.posRot, ctrls: cfg.ctrls,
    limita: (k, p, P) => { const s = (cfg.livre || []).includes(k) ? 0 : cfg.passo === undefined ? 1 : cfg.passo; let q = s ? [Math.round(p[0] / s) * s, Math.round(p[1] / s) * s] : p; if (cfg.limita) q = cfg.limita(k, q, P) || q; return q; },
    cena: (P) => { const g = GA.grade(cfg.vista, { num: cfg.num }), c = cfg.cena(P) || {}; return Object.assign({}, c, { segs: g.segs.concat(c.segs || []), txt: g.txt.concat(c.txt || []) }); }, leitor: cfg.leitor, status: cfg.status });
  /* reta ax + by = c cortada na janela: devolve os dois pontos da borda (ou null) */
  GA.naJanela = (a, b, c, [x0, x1, y0, y1]) => { const ps = []; const poe = (x, y) => { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9 && !ps.some((q) => Math.hypot(q[0] - x, q[1] - y) < 1e-7)) ps.push([x, y]); };
    if (Math.abs(b) > 1e-12) { poe(x0, (c - a * x0) / b); poe(x1, (c - a * x1) / b); } if (Math.abs(a) > 1e-12) { poe((c - b * y0) / a, y0); poe((c - b * y1) / a, y1); } return ps.length >= 2 ? [ps[0], ps[ps.length - 1]] : null; };

  /* ---------- escrita ---------- */
  const sn = (v) => String(v).replace("-", "−");
  GA.pt = (P) => `(${nt(P[0])}; ${nt(P[1])})`;
  /* valor racional escrito como fração simplificada: procura o menor denominador (até 2000) que deixa o numerador inteiro */
  GA.frac = (v) => { for (let d = 1; d <= 2000; d++) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-7 * Math.max(1, Math.abs(n))) return [Math.round(n), d]; } return [v, 1]; };
  GA.rac = (n, d = 1) => { if (Math.abs(d) < 1e-12) return "não existe"; const [a, b] = GA.frac(n / d); return b === 1 ? sn(Number.isInteger(a) ? a : +a.toFixed(4)) : `${sn(a)}/${b}`; };
  GA.racTex = (n, d = 1) => { const [a, b] = GA.frac(n / d); return b === 1 ? String(Number.isInteger(a) ? a : +a.toFixed(4)) : `${a < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${b}}`; };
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

  /* ---------- GA02: retas ---------- */
  /* reta por dois pontos de coordenadas inteiras, na forma ax + by = c com a, b, c inteiros primos entre si e o primeiro coeficiente não nulo positivo */
  GA.reta = (P, Q) => GA.norm(Q[1] - P[1], P[0] - Q[0], (Q[1] - P[1]) * P[0] + (P[0] - Q[0]) * P[1]);
  GA.norm = (a, b, c) => { const k = 1e6, A0 = Math.round(a * k), B0 = Math.round(b * k), C0 = Math.round(c * k), g = M.mdc(M.mdc(Math.abs(A0), Math.abs(B0)), Math.abs(C0)) || 1, s = A0 < 0 || (A0 === 0 && B0 < 0) ? -1 : 1; return { a: (s * A0) / g, b: (s * B0) / g, c: (s * C0) / g }; };
  /* soma de termos sem "1x" e sem "+ −": ts = [[coef, "x"], [coef, "y"], [coef, ""]]; tex: usa "-" e frações em TeX */
  GA.soma = (ts, tex) => { let s = ""; ts.forEach(([k, v]) => { if (Math.abs(k) < 1e-12) return; const ab = Math.abs(k), num = Number.isInteger(ab) ? String(ab) : tex ? GA.racTex(ab).replace("-", "") : GA.rac(ab), corpo = v && ab === 1 ? v : num + v, neg = k < 0; s += s ? (neg ? (tex ? " - " : " − ") : " + ") + corpo : (neg ? (tex ? "-" : "−") : "") + corpo; }); return s || "0"; };
  GA.eqGeral = (r, tex) => `${GA.soma([[r.a, "x"], [r.b, "y"], [-r.c, ""]], tex)} = 0`;
  GA.eqRed = (r, tex) => (r.b === 0 ? `x = ${tex ? GA.racTex(r.c, r.a) : GA.rac(r.c, r.a)}` : `y = ${GA.soma([[-r.a / r.b, "x"], [r.c / r.b, ""]], tex)}`);
  GA.inc = (r) => (r.b === 0 ? null : -r.a / r.b); /* coeficiente angular (null se a reta é vertical) */
  GA.em = (r, P) => Math.abs(r.a * P[0] + r.b * P[1] - r.c) < 1e-9;
  GA.distPR = (P, r) => Math.abs(r.a * P[0] + r.b * P[1] - r.c) / Math.hypot(r.a, r.b);
  GA.peR = (P, r) => { const t = (r.a * P[0] + r.b * P[1] - r.c) / (r.a * r.a + r.b * r.b); return [P[0] - r.a * t, P[1] - r.b * t]; };
  GA.interR = (r, s) => { const d = r.a * s.b - s.a * r.b; return Math.abs(d) < 1e-12 ? null : [(r.c * s.b - s.c * r.b) / d, (r.a * s.c - s.a * r.c) / d]; };
  GA.paralela = (r, P) => GA.norm(r.a, r.b, r.a * P[0] + r.b * P[1]); GA.perp = (r, P) => GA.norm(r.b, -r.a, r.b * P[0] - r.a * P[1]);
  GA.angR = (r, s) => { const c = Math.abs(r.a * s.a + r.b * s.b) / (Math.hypot(r.a, r.b) * Math.hypot(s.a, s.b)); return Math.acos(Math.min(1, c)) / RAD; };
  const noOutro = (k, p, P, outro) => (Math.abs(p[0] - P[outro][0]) < 1e-9 && Math.abs(p[1] - P[outro][1]) < 1e-9 ? P[k] : p); /* dois pontos de uma reta não podem coincidir */

  /* nome: "A reta por dois pontos: inclinação, equações e interceptos" · matéria: Matemática · tema: GA02 */
  SIM.gaReta = (el, F) => { const VIS = [-8, 8, -5, 6];
    const pa = GA.palco(el, { vista: VIS, pts: { A: [-3, -1], B: [3, 3] }, limita: (k, p, P) => noOutro(k, p, P, k === "A" ? "B" : "A"),
      cena: (P) => { const e = est(P), pp = GA.naJanela(e.r.a, e.r.b, e.r.c, VIS), C = [P.B[0], P.A[1]], pts = []; if (e.ix !== null && Math.abs(e.ix) <= 8) pts.push([[e.ix, 0], "", { r: 3.5, cor: "#4c8dff" }]); if (e.n !== null && e.n >= -5 && e.n <= 6) pts.push([[0, e.n], "", { r: 3.5, cor: "#3dd68c" }]);
        return { segs: (pp ? [[pp[0], pp[1], { cor: "var(--warn)", larg: 2.6 }]] : []).concat(e.m !== null && e.m !== 0 ? [[P.A, C, { cor: "var(--ink2)", larg: 1.6, trac: true }], [C, P.B, { cor: "var(--ink2)", larg: 1.6, trac: true }]] : []), pts }; },
      leitor: (P) => { const e = est(P); return vis("coeficiente angular m", e.m === null ? "não existe" : GA.rac(e.m)) + vis("coeficiente linear n", e.n === null ? "não existe" : GA.rac(e.n)) + vis("equação reduzida", GA.eqRed(e.r)) + vis("equação geral", GA.eqGeral(e.r)) + vis("corta o eixo x em", e.ix === null ? (e.r.c === 0 ? "todo o eixo" : "não corta") : GA.rac(e.ix)); },
      status: (P) => { const e = est(P), dx = P.B[0] - P.A[0], dy = P.B[1] - P.A[1]; return e.m === null ? `A e B têm a mesma abscissa: a reta é <b>vertical</b>. A divisão Δy ÷ Δx seria por zero, então ela <b>não tem coeficiente angular</b> nem equação reduzida; a equação é x = ${sn(P.A[0])}. É a única situação em que a forma y = mx + n falha; a equação geral funciona sempre.` : `De A até B: Δx = ${sn(dx)} e Δy = ${sn(dy)} (tracejados). O <b>coeficiente angular</b> é a razão m = Δy ÷ Δx = ${GA.rac(dy, dx)}: quanto a reta sobe para cada unidade que avança. ${e.m === 0 ? "Aqui m = 0: a reta é horizontal." : e.m > 0 ? "Aqui m é positivo: a reta sobe da esquerda para a direita." : "Aqui m é negativo: a reta desce da esquerda para a direita."} O <b>coeficiente linear</b> n = ${GA.rac(e.n)} é a ordenada do ponto em que a reta corta o eixo y (ponto verde). Equação reduzida: ${GA.eqRed(e.r)}. Passando tudo para um lado e eliminando denominadores, a <b>equação geral</b>: ${GA.eqGeral(e.r)}. Deslize B ao longo da própria reta: m e n não mudam.`; } });
    function est(P) { P = P || pa.P; const r = GA.reta(P.A, P.B), m = GA.inc(r); return { r, m, n: m === null ? null : r.c / r.b, ix: r.a === 0 ? null : r.c / r.a }; }
    SIM.gaReta._ult = { poe: pa.poe, est: () => est() }; };

  /* nome: "Distância de um ponto a uma reta, com a perpendicular e a paralela" · matéria: Matemática · tema: GA02 */
  SIM.gaDistReta = (el, F) => { const VIS = [-8, 8, -5, 6];
    const pa = GA.palco(el, { vista: VIS, pts: { A: [-5, -3], B: [3, 1], P: [-1, 5] }, limita: (k, p, P) => (k === "P" ? p : noOutro(k, p, P, k === "A" ? "B" : "A")),
      cena: (P) => { const e = est(P), pr = GA.naJanela(e.r.a, e.r.b, e.r.c, VIS), pq = GA.naJanela(e.par.a, e.par.b, e.par.c, VIS), pp = GA.naJanela(e.per.a, e.per.b, e.per.c, VIS);
        return { segs: [pq ? [pq[0], pq[1], { cor: "#3dd68c", larg: 1.6, trac: true }] : null, pp ? [pp[0], pp[1], { cor: "#4c8dff", larg: 1.6, trac: true }] : null, pr ? [pr[0], pr[1], { cor: "var(--warn)", larg: 2.6 }] : null, e.d > 1e-9 ? [P.P, e.H, { cor: "#4c8dff", larg: 3.2 }] : null].filter(Boolean), angs: e.d > 0.4 ? [[P.P, e.H, pr ? pr[1] : P.B, { reto: true, cor: "var(--ink3)", r: 9 }]] : [], pts: [[e.H, "H", { pos: [10, -10], r: 4, cor: "#4c8dff" }]] }; },
      leitor: (P) => { const e = est(P); return vis("reta r (por A e B)", GA.eqGeral(e.r)) + vis("distância de P a r", e.num === 0 ? "0" : `${e.num}/√${e.den}${Number.isInteger(Math.sqrt(e.den)) ? " = " + nt(e.d, 3) : " ≈ " + nt(e.d, 3)}`) + vis("pé da perpendicular H", `(${GA.rac(e.H[0])}; ${GA.rac(e.H[1])})`) + vis("perpendicular por P", GA.eqGeral(e.per)) + vis("paralela por P", GA.eqGeral(e.par)); },
      status: (P) => { const e = est(P), m = GA.inc(e.r), mp = GA.inc(e.per); return `A reta r (laranja) passa por A e B: ${GA.eqGeral(e.r)}. A <b>distância</b> de P a r é o comprimento do segmento PH, perpendicular a r (azul). Pela fórmula: substitua as coordenadas de P no lado esquerdo da equação geral, tome o módulo e divida por √(a² + b²): |${GA.soma([[e.r.a * P.P[0], ""], [e.r.b * P.P[1], ""], [-e.r.c, ""]]).replace(/^0$/, "0")}| ÷ √(${e.r.a * e.r.a} + ${e.r.b * e.r.b}) = ${e.num}/√${e.den} ≈ ${nt(e.d, 3)}. ${e.num === 0 ? "Deu zero: P está sobre a reta. " : ""}${m !== null && mp !== null ? `Os coeficientes angulares de r e da perpendicular são ${GA.rac(m)} e ${GA.rac(mp)}: o produto é <b>−1</b>. ` : "Uma das duas retas é vertical e a outra, horizontal. "}A <b>paralela</b> por P (verde) tem os mesmos coeficientes de x e de y que r; só muda o termo independente.`; } });
    function est(P) { P = P || pa.P; const r = GA.reta(P.A, P.B), num = Math.abs(r.a * P.P[0] + r.b * P.P[1] - r.c), den = r.a * r.a + r.b * r.b; return { r, num, den, d: num / Math.sqrt(den), H: GA.peR(P.P, r), per: GA.perp(r, P.P), par: GA.paralela(r, P.P) }; }
    SIM.gaDistReta._ult = { poe: pa.poe, est: () => est() }; };

  /* ---------- GA03: cônicas ---------- */
  /* curva paramétrica como lista de segmentos (para o palco e para figuras em escala) */
  GA.curva = (f, t0, t1, n, est) => { const s = []; let ant = f(t0); for (let i = 1; i <= n; i++) { const p = f(t0 + ((t1 - t0) * i) / n); if (ant && p && Number.isFinite(p[0]) && Number.isFinite(p[1]) && Number.isFinite(ant[0]) && Number.isFinite(ant[1])) s.push([ant, p, est || { cor: "var(--warn)", larg: 2.6 }]); ant = p; } return s; };
  /* circunferência de centro C e raio r: x² + y² + Dx + Ey + F = 0 */
  GA.circGeral = (C, r2) => ({ D: -2 * C[0], E: -2 * C[1], F: C[0] * C[0] + C[1] * C[1] - r2 });
  GA.circRedTxt = (C, r2) => { const t = (v, k) => (k === 0 ? v + "²" : `(${v} ${k < 0 ? "+" : "−"} ${Math.abs(k)})²`); return `${t("x", C[0])} + ${t("y", C[1])} = ${r2}`; };
  GA.circGeralTxt = (C, r2) => { const g = GA.circGeral(C, r2); return `${GA.soma([[1, "x²"], [1, "y²"], [g.D, "x"], [g.E, "y"], [g.F, ""]])} = 0`; };
  /* interseções da reta ax + by = c com a circunferência de centro C e raio r */
  GA.retaCirc = (r, C, raio) => { const d = Math.abs(r.a * C[0] + r.b * C[1] - r.c) / Math.hypot(r.a, r.b), H = GA.peR(C, r); if (d > raio + 1e-9) return { d, H, pts: [] }; const h = Math.sqrt(Math.max(0, raio * raio - d * d)), n = Math.hypot(r.a, r.b), u = [-r.b / n, r.a / n]; return { d, H, pts: h < 1e-9 ? [H] : [[H[0] + h * u[0], H[1] + h * u[1]], [H[0] - h * u[0], H[1] - h * u[1]]] }; };

  /* nome: "Circunferência e reta: equação, distância do centro e posição relativa" · matéria: Matemática · tema: GA03 */
  SIM.gaCirc = (el, F) => { const VIS = [-8, 8, -5, 6];
    const pa = GA.palco(el, { vista: VIS, pts: { C: [-1, 1], R: [2, 1], A: [-6, -4], B: [5, 3] }, limita: (k, p, P) => (k === "A" || k === "B" ? noOutro(k, p, P, k === "A" ? "B" : "A") : k === "R" || k === "C" ? noOutro(k, p, P, k === "R" ? "C" : "R") : p),
      cena: (P) => { const e = est(P), pr = GA.naJanela(e.r.a, e.r.b, e.r.c, VIS); return { circs: [[P.C, e.raio, { cor: "var(--mod)", op: 0.08, larg: 2.4 }]], segs: [[P.C, P.R, { cor: "var(--mod)", larg: 1.8 }], pr ? [pr[0], pr[1], { cor: "var(--warn)", larg: 2.4 }] : null, [P.C, e.x.H, { cor: "#4c8dff", larg: 2, trac: true }]].filter(Boolean), pts: e.x.pts.map((q) => [q, "", { r: 4.5, cor: "#e5484d" }]).concat([[e.x.H, "H", { pos: [8, -10], r: 3, cor: "#4c8dff" }]]) }; },
      leitor: (P) => { const e = est(P); return vis("centro e raio", `${GA.pt(P.C)}, ${GA.raizTxt(e.r2)}`) + vis("equação reduzida", GA.circRedTxt(P.C, e.r2)) + vis("equação geral", GA.circGeralTxt(P.C, e.r2)) + vis("distância do centro à reta", nt(e.x.d, 3)) + vis("reta e circunferência", e.pos); },
      status: (P) => { const e = est(P); return `C é o centro e R é um ponto da circunferência: o raio é CR = ${GA.raizTxt(e.r2)}${Number.isInteger(e.raio) ? "" : " ≈ " + nt(e.raio, 3)}. Um ponto (x; y) está na circunferência quando a distância dele a C é o raio; elevando ao quadrado sai a <b>equação reduzida</b>: ${GA.circRedTxt(P.C, e.r2)}. Desenvolvendo os quadrados, a <b>equação geral</b>: ${GA.circGeralTxt(P.C, e.r2)}. A reta laranja passa por A e B: ${GA.eqGeral(e.r)}. Compare a distância do centro à reta (CH, azul tracejado), ${nt(e.x.d, 3)}, com o raio, ${nt(e.raio, 3)}: ${e.pos === "secantes" ? "é <b>menor</b>, e a reta corta a circunferência em 2 pontos (<b>secante</b>)." : e.pos === "tangentes" ? "é <b>igual</b>, e a reta toca a circunferência num único ponto (<b>tangente</b>), perpendicular ao raio nesse ponto." : "é <b>maior</b>, e a reta não toca a circunferência (<b>exterior</b>)."}`; } });
    function est(P) { P = P || pa.P; const r2 = GA.d2(P.C, P.R), raio = Math.sqrt(r2), r = GA.reta(P.A, P.B), x = GA.retaCirc(r, P.C, raio); return { r2, raio, r, x, pos: x.pts.length === 2 ? "secantes" : x.pts.length === 1 ? "tangentes" : "exteriores" }; }
    SIM.gaCirc._ult = { poe: pa.poe, est: () => est() }; };

  /* nome: "Elipse e hipérbole pelos focos: some ou subtraia as distâncias" · matéria: Matemática · tema: GA03 */
  SIM.gaFocos = (el, F) => { const VIS = [-9, 9, -5.5, 5.5];
    const naCurva = (p, a, c) => { if (Math.abs(a - c) < 1e-9) return [a, 0]; if (a > c) { const b = Math.sqrt(a * a - c * c), t = Math.atan2(p[1] / b, p[0] / a); return [a * Math.cos(t), b * Math.sin(t)]; } const b = Math.sqrt(c * c - a * a), t = Math.asinh(Math.max(-2.2, Math.min(2.2, p[1] / b))); return [(p[0] < 0 ? -1 : 1) * a * Math.cosh(t), b * Math.sinh(t)]; };
    const pa = GA.palco(el, { vista: VIS, passo: 0.5, livre: ["P"], pts: { F: [3, 0], V: [5, 0], P: [3, 3.2] }, rot: { F: "F₂", V: "V", P: "P" },
      limita: (k, p, P) => { if (k === "F") { const x = Math.max(1, Math.min(7, Math.abs(p[0]))); return x === P.V[0] ? P.F : [x, 0]; } if (k === "V") { const x = Math.max(1, Math.min(8, Math.abs(p[0]))); return x === P.F[0] ? P.V : [x, 0]; } return naCurva(p, P.V[0], P.F[0]); },
      cena: (P) => { P.P = naCurva(P.P, P.V[0], P.F[0]); const e = est(P), a = e.a, c = e.c, b = e.b, F1 = [-c, 0], cur = e.tipo === "elipse" ? GA.curva((t) => [a * Math.cos(t), b * Math.sin(t)], 0, 2 * Math.PI, 96) : GA.curva((t) => [a * Math.cosh(t), b * Math.sinh(t)], -2.4, 2.4, 60).concat(GA.curva((t) => [-a * Math.cosh(t), b * Math.sinh(t)], -2.4, 2.4, 60)), ass = e.tipo === "hipérbole" ? [[[-9, (-9 * b) / a], [9, (9 * b) / a], { cor: "var(--ink3)", larg: 1, trac: true }], [[-9, (9 * b) / a], [9, (-9 * b) / a], { cor: "var(--ink3)", larg: 1, trac: true }]] : [];
        return { segs: ass.concat(cur, [[F1, P.P, { cor: "#4c8dff", larg: 2.2 }], [P.F, P.P, { cor: "#3dd68c", larg: 2.2 }]]), pts: [[F1, "F₁", { pos: [0, 16], r: 4.5, cor: "#4c8dff" }], [[-a, 0], "", { r: 3, cor: "var(--ink2)" }]] }; },
      leitor: (P) => { const e = est(P); return vis("curva", e.tipo) + vis("a, b, c", `${nt(e.a)}; ${nt(e.b, 3)}; ${nt(e.c)}`) + vis("PF₁ e PF₂", `${nt(e.d1, 3)} e ${nt(e.d2, 3)}`) + vis(e.tipo === "elipse" ? "PF₁ + PF₂" : "|PF₁ − PF₂|", nt(e.tipo === "elipse" ? e.d1 + e.d2 : Math.abs(e.d1 - e.d2), 3)) + vis("excentricidade c ÷ a", nt(e.e, 3)); },
      status: (P) => { const e = est(P); return e.tipo === "elipse" ? `Os focos F₁ e F₂ estão a c = ${nt(e.c)} do centro, e o vértice V está a a = ${nt(e.a)}. Como V está <b>além</b> do foco (a > c), a curva é uma <b>elipse</b>: o conjunto dos pontos P em que a <b>soma</b> PF₁ + PF₂ vale sempre 2a = ${nt(2 * e.a)}. Arraste P pela curva: as duas distâncias mudam, a soma não. O semieixo menor é b = √(a² − c²) = ${nt(e.b, 3)}, e a equação é x²/${nt(e.a * e.a)} + y²/${nt(e.b * e.b, 3)} = 1. A excentricidade c ÷ a = ${nt(e.e, 3)} está entre 0 e 1: perto de 0, quase uma circunferência; perto de 1, bem achatada. Agora arraste V para <b>antes</b> do foco e veja a curva mudar de tipo.` : `Agora o vértice V está <b>entre</b> o centro e o foco (a = ${nt(e.a)} é menor que c = ${nt(e.c)}): a curva é uma <b>hipérbole</b>, o conjunto dos pontos P em que a <b>diferença</b> |PF₁ − PF₂| vale sempre 2a = ${nt(2 * e.a)}. Ela tem dois ramos e duas <b>assíntotas</b> (tracejadas), as retas y = ±(b/a)x, com b = √(c² − a²) = ${nt(e.b, 3)}. A equação é x²/${nt(e.a * e.a)} − y²/${nt(e.b * e.b, 3)} = 1, e a excentricidade c ÷ a = ${nt(e.e, 3)} é maior que 1. Leve V para além do foco e a curva volta a ser uma elipse.`; } });
    function est(P) { P = P || pa.P; const a = P.V[0], c = P.F[0], tipo = a > c ? "elipse" : "hipérbole", b = Math.sqrt(Math.abs(a * a - c * c)), Q = naCurva(P.P, a, c); return { a, c, b, tipo, e: c / a, P: Q, d1: GA.dist(Q, [-c, 0]), d2: GA.dist(Q, [c, 0]) }; }
    SIM.gaFocos._ult = { poe: pa.poe, est: () => est() }; };

  /* nome: "Parábola: mesma distância ao foco e à diretriz" · matéria: Matemática · tema: GA03 */
  SIM.gaParabola = (el, F) => { const VIS = [-6, 10, -5.5, 5.5];
    const pa = GA.palco(el, { vista: VIS, passo: 0.5, livre: ["P"], pts: { F: [2, 0], P: [2, 4] }, limita: (k, p, P) => { if (k === "F") return [Math.max(0.5, Math.min(4, p[0])), 0]; const y = Math.max(-5.3, Math.min(5.3, p[1])); return [(y * y) / (4 * P.F[0]), y]; },
      cena: (P) => { const pp = P.F[0]; P.P = [(P.P[1] * P.P[1]) / (4 * pp), P.P[1]]; const D0 = [-pp, P.P[1]]; return { segs: [[[-pp, -5.5], [-pp, 5.5], { cor: "#e5484d", larg: 2 }]].concat(GA.curva((y) => [(y * y) / (4 * pp), y], -5.5, 5.5, 80), [[P.F, P.P, { cor: "#3dd68c", larg: 2.2 }], [D0, P.P, { cor: "#4c8dff", larg: 2.2 }]]), angs: [[P.P, D0, [-pp, P.P[1] + 1], { reto: true, cor: "var(--ink3)", r: 8 }]], pts: [[D0, "D", { pos: [-12, 0], r: 3.5, cor: "#4c8dff" }]], txt: [[[-pp - 0.1, 5], "diretriz", { f: 10, cor: "#e5484d", a: "end" }]] }; },
      leitor: (P) => { const e = est(P); return vis("parâmetro p", nt(e.p)) + vis("equação", `y² = ${nt(4 * e.p)}x`) + vis("ponto P", `(${nt(e.P[0], 3)}; ${nt(e.P[1], 3)})`) + vis("PF (ao foco)", nt(e.dF, 3)) + vis("PD (à diretriz)", nt(e.dD, 3)); },
      status: (P) => { const e = est(P); return `O foco é F(${nt(e.p)}; 0) e a diretriz (vermelha) é a reta x = −${nt(e.p)}. A <b>parábola</b> é o conjunto dos pontos que estão à <b>mesma distância</b> do foco e da diretriz. Arraste P: o segmento verde (até o foco) e o azul (até a diretriz, na perpendicular) têm sempre o mesmo comprimento, ${nt(e.dF, 3)}. Como P tem abscissa x, a distância à diretriz é x + p; por isso PF = x + p, sem raiz. O vértice fica na origem, a meio caminho entre o foco e a diretriz, e a equação é y² = 4px = ${nt(4 * e.p)}x. Afaste o foco: a parábola abre mais.`; } });
    function est(P) { P = P || pa.P; const p = P.F[0], y = P.P[1], Q = [(y * y) / (4 * p), y]; return { p, P: Q, dF: GA.dist(Q, [p, 0]), dD: Q[0] + p }; }
    SIM.gaParabola._ult = { poe: pa.poe, est: () => est() }; };
})();
