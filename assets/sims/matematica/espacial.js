/* Matemática · módulo GE (Geometria), parte espacial: núcleo SIM.g3 e laboratórios do GE07 (geometria de posição).
   Usa o núcleo plano (SIM.ge: desenho em escala e palco de arrastar). Tudo é desenhado em PROJEÇÃO PARALELA (ortogonal): segmentos paralelos continuam
   paralelos e as proporções ao longo de cada direção se mantêm; ângulos e comprimentos aparecem deformados, como em todo desenho de sólido.
   Arestas escondidas saem tracejadas (decididas pelas faces voltadas para trás). Contas conferidas em Python (tools/matematica/confere-ge.py). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), M = SIM.mb, A = SIM.al, G = SIM.ge, { vis } = A, nt = G.nt, RAD = Math.PI / 180, G3 = (SIM.g3 = SIM.g3 || {});

  /* ---------- vetores ---------- */
  G3.soma = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; G3.sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; G3.esc = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  G3.pint = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; G3.vet = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  G3.norma = (a) => Math.hypot(a[0], a[1], a[2]); G3.dist = (a, b) => G3.norma(G3.sub(a, b)); G3.medio = (a, b) => G3.esc(G3.soma(a, b), 0.5);
  G3.ang = (u, v) => Math.acos(Math.max(-1, Math.min(1, G3.pint(u, v) / (G3.norma(u) * G3.norma(v))))) / RAD;

  /* ---------- projeção paralela: gira az em torno do eixo vertical (z) e inclina a câmera el para cima ---------- */
  G3.gira = (P, az) => { const c = Math.cos(az * RAD), s = Math.sin(az * RAD); return [P[0] * c - P[1] * s, P[0] * s + P[1] * c, P[2]]; };
  G3.proj = (P, az, el) => { const q = G3.gira(P, az), c = Math.cos(el * RAD), s = Math.sin(el * RAD); return [q[0], q[2] * c + q[1] * s, q[1] * c - q[2] * s]; }; /* [x da tela, y da tela, profundidade (maior = mais longe)] */
  const normalDe = (V, f) => { let n = [0, 0, 0]; for (let i = 0; i < f.length; i++) { const a = V[f[i]], b = V[f[(i + 1) % f.length]]; n = G3.soma(n, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])]); } return n; };
  G3.normal = normalDe;
  /* face voltada para a câmera? (normal para fora, pelo sentido dos vértices) */
  G3.visivel = (V, f, az, el) => { const n = G3.gira(normalDe(V, f), az); return n[1] * Math.cos(el * RAD) - n[2] * Math.sin(el * RAD) < -1e-9; };

  /* ---------- medidas de poliedros fechados (faces orientadas para fora) ---------- */
  G3.areaFace = (V, f) => G3.norma(normalDe(V, f)) / 2;
  G3.vol = (m) => { let v = 0; m.F.forEach((f) => { for (let i = 1; i < f.length - 1; i++) v += G3.pint(m.V[f[0]], G3.vet(m.V[f[i]], m.V[f[i + 1]])) / 6; }); return v; };
  G3.areaTotal = (m) => m.F.reduce((s, f) => s + G3.areaFace(m.V, f), 0);
  G3.arestas = (m) => { const mapa = {}; m.F.forEach((f, k) => f.forEach((a, i) => { const b = f[(i + 1) % f.length], ch = Math.min(a, b) + "-" + Math.max(a, b); (mapa[ch] = mapa[ch] || { a: Math.min(a, b), b: Math.max(a, b), fs: [] }).fs.push(k); })); return Object.values(mapa); };

  /* ---------- sólidos (base no plano z = 0, centrada na origem) ---------- */
  const NOM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  G3.caixa = (a, b, c) => ({ V: [[-a / 2, -b / 2, 0], [a / 2, -b / 2, 0], [a / 2, b / 2, 0], [-a / 2, b / 2, 0], [-a / 2, -b / 2, c], [a / 2, -b / 2, c], [a / 2, b / 2, c], [-a / 2, b / 2, c]], F: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], nomes: "ABCDEFGH".split(""), a, b, c });
  G3.prisma = (n, r, h, o = {}) => { const V = [], F = [], ini = o.ini === undefined ? -90 - 180 / n : o.ini; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const g = (ini + (360 * i) / n) * RAD; V.push([r * Math.cos(g), r * Math.sin(g), k * h]); }
    F.push(Array.from({ length: n }, (_, i) => n - 1 - i)); F.push(Array.from({ length: n }, (_, i) => n + i)); for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]);
    return { V, F, grupos: [0, 1].concat(Array(n).fill(2)), liso: !!o.liso, nomes: o.liso ? [] : NOM.slice(0, n).split("").concat(NOM.slice(0, n).split("").map((x) => x + "'")), n, r, h }; };
  G3.piramide = (n, r, h, o = {}) => { const V = [], F = [], ini = o.ini === undefined ? -90 - 180 / n : o.ini; for (let i = 0; i < n; i++) { const g = (ini + (360 * i) / n) * RAD; V.push([r * Math.cos(g), r * Math.sin(g), 0]); } V.push([o.dx || 0, o.dy || 0, h]);
    F.push(Array.from({ length: n }, (_, i) => n - 1 - i)); for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n]);
    return { V, F, grupos: [0].concat(Array(n).fill(1)), liso: !!o.liso, nomes: o.liso ? [] : NOM.slice(0, n).split("").concat(["V"]), n, r, h }; };
  G3.tronco = (n, r1, r2, h, o = {}) => { const m = G3.prisma(n, r1, h, o); for (let i = 0; i < n; i++) { const g = Math.atan2(m.V[i][1], m.V[i][0]); m.V[n + i] = [r2 * Math.cos(g), r2 * Math.sin(g), h]; } m.r2 = r2; return m; };
  G3.cilindro = (r, h) => G3.prisma(60, r, h, { liso: true, ini: 0 }); G3.cone = (r, h) => G3.piramide(60, r, h, { liso: true, ini: 0 });

  /* ---------- cena: transforma um modelo 3D no objeto que o G.fig desenha ----------
     o = { az, el, esc (fator), centro: [x, y] (onde cai a origem), semNomes, cor, segs3: [[P, Q, est]], pts3: [[P, rót, est]], pols3: [{ pts, cor, op }], angs3: [[A, V, B, est]], meds3: [[P, Q, texto, est]],
           esferas: [[centro, raio, est]], aneis: [[centro, raio, est]] (círculos horizontais) } */
  G3.cena = (m, o = {}) => { const az = o.az === undefined ? 25 : o.az, el = o.el === undefined ? 20 : o.el, k = o.esc || 1, c0 = o.centro || [0, 0], P2 = (P) => { const q = G3.proj(P, az, el); return [c0[0] + k * q[0], c0[1] + k * q[1]]; }, cor = o.cor || "var(--mod)";
    const r = { pols: [], segs: [], pts: [], txt: [], angs: [], meds: [], circs: [] };
    if (m && m.V) { const vz = m.F.map((f) => G3.visivel(m.V, f, az, el)); m.F.forEach((f, i) => { if (vz[i]) r.pols.push({ pts: f.map((j) => P2(m.V[j])), cor, op: o.opFace === undefined ? 0.1 : o.opFace, larg: 0.01 }); });
      const escond = [], frente = []; G3.arestas(m).forEach((e) => { const v = e.fs.some((f) => vz[f]); if (m.liso) { const gs = e.fs.map((f) => m.grupos[f]), borda = gs[0] !== gs[1], silhueta = e.fs.length === 2 && vz[e.fs[0]] !== vz[e.fs[1]]; if (!borda && !silhueta) return; } (v ? frente : escond).push([P2(m.V[e.a]), P2(m.V[e.b]), v ? { cor, larg: 1.8 } : { cor, larg: 1.1, trac: true }]); });
      r.segs = escond.concat(frente); if (!o.semNomes && m.nomes) { const cg = m.V.reduce((s, v) => G3.soma(s, v), [0, 0, 0]).map((x) => x / m.V.length), cg2 = P2(cg); m.nomes.forEach((nm, i) => { if (nm) { const q = P2(m.V[i]); r.pts.push([q, nm, { pos: G.fora(q, cg2, 14), r: 2.2, cor: "var(--ink2)" }]); } }); } }
    (o.esferas || []).forEach(([C, R, e]) => { r.circs.push([P2(C), k * R, Object.assign({ cor, op: 0.08, larg: 1.8 }, e || {})]); });
    (o.aneis || []).forEach(([C, R, e]) => { const n = 48, pt = (i) => G3.soma(C, [R * Math.cos((i * 2 * Math.PI) / n), R * Math.sin((i * 2 * Math.PI) / n), 0]); for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1), atras = G3.proj(G3.medio(a, b), az, el)[2] > G3.proj(C, az, el)[2]; r.segs.push([P2(a), P2(b), Object.assign({ cor, larg: atras ? 1 : 1.5, trac: atras }, e || {}, atras ? { larg: 1 } : {})]); } });
    (o.pols3 || []).forEach((p) => r.pols.push(Object.assign({}, p, { pts: p.pts.map(P2) })));
    (o.segs3 || []).forEach(([a, b, e]) => r.segs.push([P2(a), P2(b), e || { cor: "var(--warn)", larg: 2 }]));
    (o.angs3 || []).forEach(([a, v, b, e]) => r.angs.push([P2(a), P2(v), P2(b), e || {}]));
    (o.meds3 || []).forEach(([a, b, t, e]) => r.meds.push([P2(a), P2(b), t, e || {}]));
    (o.pts3 || []).forEach(([p, t, e]) => { const q = P2(p); r.pts.push([q, t, Object.assign({ r: 3.5, cor: "var(--warn)", pos: [10, 10] }, e || {})]); });
    r.P2 = P2; return r; };
  /* figura estática de tema */
  G3.fig = (m, o = {}, D) => { const c = G3.cena(m, o), x = o.extra || {}; return G.fig({ pols: c.pols.concat(x.pols || []), segs: c.segs.concat(x.segs || []), pts: c.pts.concat(x.pts || []), txt: (x.txt || []), angs: c.angs.concat(x.angs || []), meds: c.meds.concat(x.meds || []), circs: c.circs, hmax: o.hmax || 250, marg: o.marg === undefined ? 34 : o.marg, vista: o.vista }, D); };

  /* ---------- palco 3D com botões de arrastar em trilhos ----------
     cfg = { knobs: [{ id, rot, min, max, passo, val, fmt }], modelo: (v) => ({ m, o }), esc, centro, leitor: (v) => html, status: (v) => html, az, el, hmax }
     Sempre há o botão "girar" (ângulo da vista). Devolve { poe(valores), val() } */
  G3.palco = (el, cfg) => { const ks = [{ id: "_az", rot: "girar a vista", min: -180, max: 180, passo: 5, val: cfg.az === undefined ? 25 : cfg.az, fmt: (v) => nt(v, 0) + "°" }].concat(cfg.knobs || []), v = {}; ks.forEach((k) => (v[k.id] = k.val));
    const cols = ks.length > 2 ? 2 : ks.length, larg = cols === 2 ? 3.6 : 5, trilho = (i) => { const col = i % cols, lin = Math.floor(i / cols), x0 = cols === 2 ? 0.9 + col * 4.9 : 2.5; return { x0, x1: x0 + larg, y: 0.4 + 0.8 * (Math.ceil(ks.length / cols) - 1 - lin) }; }, base = 0.4 + 0.8 * Math.ceil(ks.length / cols) + 0.15;
    const pos = (k, i) => { const t = trilho(i); return [t.x0 + ((v[k.id] - k.min) / (k.max - k.min)) * (t.x1 - t.x0), t.y]; }, pts = {}; ks.forEach((k, i) => (pts[k.id] = pos(k, i)));
    const pa = G.arrasta(el, { vista: [0, 10, 0, cfg.alto || 6.8], hmax: cfg.hmax || 380, pts, rot: Object.fromEntries(ks.map((k) => [k.id, ""])), ctrls: cfg.ctrls || "",
      limita: (id, p) => { const i = ks.findIndex((k) => k.id === id), k = ks[i], t = trilho(i); let val = k.min + ((Math.max(t.x0, Math.min(t.x1, p[0])) - t.x0) / (t.x1 - t.x0)) * (k.max - k.min); val = Math.round(val / k.passo) * k.passo; v[id] = +Math.max(k.min, Math.min(k.max, val)).toFixed(6); return pos(k, i); },
      cena: (P) => { ks.forEach((k, i) => (P[k.id] = pos(k, i))); const mo = cfg.modelo(v), alto = cfg.alto || 6.8, c = G3.cena(mo.m, Object.assign({ az: v._az, el: cfg.el === undefined ? 20 : cfg.el, esc: cfg.esc || 1, centro: cfg.centro || [5, base + (alto - base) / 2 - 0.2] }, mo.o || {})), x = mo.extra2 || {};
        const segs = c.segs.concat(x.segs || []), txt = (x.txt || []).slice(); ks.forEach((k, i) => { const t = trilho(i); segs.push([[t.x0, t.y], [t.x1, t.y], { cor: "var(--ink3)", larg: 2 }]); txt.push([[(t.x0 + t.x1) / 2, t.y + 0.36], `${k.rot}: ${(k.fmt || ((z) => nt(z)))(v[k.id])}`, { f: 10, cor: "var(--ink2)" }]); });
        return { pols: c.pols.concat(x.pols || []), segs, pts: c.pts.concat(x.pts || []), txt, angs: c.angs, meds: c.meds, circs: c.circs.concat(x.circs || []), setores: x.setores || [], arcos: x.arcos || [] }; },
      leitor: () => (cfg.leitor ? cfg.leitor(v) : ""), status: () => (cfg.status ? cfg.status(v) : "") });
    const poe = (o) => { Object.keys(o || {}).forEach((id) => { const k = ks.find((z) => z.id === id || (id === "az" && z.id === "_az")); if (k) v[k.id] = Math.max(k.min, Math.min(k.max, +o[id])); }); pa.redesenha(); };
    return { poe, val: () => Object.assign({}, v), redesenha: pa.redesenha, arrasta: pa.poe, trilho: (id) => trilho(ks.findIndex((k) => k.id === id)) }; };

  /* ---------- GE07 ---------- */
  /* posição relativa de duas retas (cada uma por dois pontos): tipo, ângulo entre as direções (0° a 90°) e distância */
  G3.posRetas = (P1, Q1, P2, Q2) => { const u = G3.sub(Q1, P1), w = G3.sub(Q2, P2), n = G3.vet(u, w), nn = G3.norma(n), d0 = G3.sub(P2, P1), ang = Math.min(G3.ang(u, w), 180 - G3.ang(u, w));
    if (nn < 1e-9 * G3.norma(u) * G3.norma(w)) { const dist = G3.norma(G3.vet(d0, u)) / G3.norma(u); return { tipo: dist < 1e-9 ? "coincidentes" : "paralelas", ang: 0, dist }; }
    const dist = Math.abs(G3.pint(d0, n)) / nn; return { tipo: dist < 1e-9 ? "concorrentes" : "reversas", ang: +ang.toFixed(9), dist }; };
  /* ângulo entre uma reta (direção d) e um plano (normal n), de 0° a 90°; distância de um ponto a um plano (ponto A, normal n) */
  G3.angRetaPlano = (d, n) => 90 - Math.min(G3.ang(d, n), 180 - G3.ang(d, n)); G3.distPontoPlano = (P, A0, n) => Math.abs(G3.pint(G3.sub(P, A0), n)) / G3.norma(n);
  G3.distPontoReta = (P, A0, B0) => G3.norma(G3.vet(G3.sub(P, A0), G3.sub(B0, A0))) / G3.dist(A0, B0);
  /* retas notáveis de uma caixa ABCDEFGH (ABCD embaixo, EFGH em cima, E sobre A) */
  G3.RETAS = [["AB", 0, 1], ["BC", 1, 2], ["CD", 2, 3], ["AD", 0, 3], ["EF", 4, 5], ["FG", 5, 6], ["GH", 6, 7], ["EH", 4, 7], ["AE", 0, 4], ["BF", 1, 5], ["CG", 2, 6], ["DH", 3, 7], ["AC", 0, 2], ["BD", 1, 3], ["EG", 4, 6], ["AF", 0, 5], ["BG", 1, 6], ["AH", 0, 7], ["AG", 0, 6], ["BH", 1, 7], ["CE", 2, 4]];
  G3.retaDe = (m, nome) => { const r = G3.RETAS.find((x) => x[0] === nome); return [m.V[r[1]], m.V[r[2]]]; };

  /* nome: "Duas retas no paralelepípedo: paralelas, concorrentes ou reversas?" · matéria: Matemática · tema: GE07 */
  SIM.g3Retas = (el, F) => { const m = G3.caixa(4, 3, 2.4), n = G3.RETAS.length;
    const pc = G3.palco(el, { az: 25, esc: 0.78, knobs: [{ id: "r", rot: "reta r (laranja)", min: 0, max: n - 1, passo: 1, val: 0, fmt: (v) => G3.RETAS[v][0] }, { id: "s", rot: "reta s (azul)", min: 0, max: n - 1, passo: 1, val: 6, fmt: (v) => G3.RETAS[v][0] }],
      modelo: (v) => { const r = G3.RETAS[v.r], s = G3.RETAS[v.s]; return { m, o: { segs3: [[m.V[r[1]], m.V[r[2]], { cor: "var(--warn)", larg: 4 }], [m.V[s[1]], m.V[s[2]], { cor: "#4c8dff", larg: 4 }]] } }; },
      leitor: (v) => { const e = est(v); return vis("reta r", e.r) + vis("reta s", e.s) + vis("posição relativa", e.tipo) + vis("ângulo entre elas", G.gr(e.ang)) + vis("distância entre elas", nt(e.dist, 3)); },
      status: (v) => { const e = est(v); const exp = { coincidentes: "As duas escolhas são a <b>mesma</b> reta.", paralelas: "Elas têm a mesma direção e não têm ponto comum: são <b>paralelas</b>, e existe um plano que contém as duas.", concorrentes: "Elas se cruzam num ponto: são <b>concorrentes</b>, e existe um único plano que contém as duas.", reversas: "Elas não se encontram <b>nem</b> têm a mesma direção: são <b>reversas</b>. Nenhum plano contém as duas ao mesmo tempo. Isso só existe no espaço." }[e.tipo];
        return `O paralelepípedo tem arestas 4, 3 e 2,4. Arraste os botões para escolher as retas r e s (arestas e diagonais) e gire a vista: duas retas que parecem se cruzar no desenho podem estar em profundidades diferentes. Agora, r = ${e.r} e s = ${e.s}. ${exp} O ângulo entre duas retas, mesmo reversas, é medido levando uma delas paralelamente até cruzar a outra: ${G.gr(e.ang)}. A distância entre elas é o menor segmento que as liga: ${nt(e.dist, 3)}.`; } });
    function est(v) { v = v || pc.val(); const r = G3.RETAS[v.r], s = G3.RETAS[v.s], q = G3.posRetas(m.V[r[1]], m.V[r[2]], m.V[s[1]], m.V[s[2]]); return Object.assign(q, { r: r[0], s: s[0], az: v._az }); }
    SIM.g3Retas._ult = { poe: (o) => { const z = {}; if (o.r !== undefined) z.r = typeof o.r === "string" ? G3.RETAS.findIndex((x) => x[0] === o.r) : o.r; if (o.s !== undefined) z.s = typeof o.s === "string" ? G3.RETAS.findIndex((x) => x[0] === o.s) : o.s; if (o.az !== undefined) z._az = o.az; pc.poe(z); }, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho, m }; };

  /* nome: "Reta inclinada sobre um plano: projeção, ângulo e as três perpendiculares" · matéria: Matemática · tema: GE07 */
  SIM.g3Inclinada = (el, F) => { const L = 3.2, plano = { V: [[-L, -L, 0], [L, -L, 0], [L, L, 0], [-L, L, 0]], F: [[0, 1, 2, 3], [3, 2, 1, 0]], nomes: [] };
    const pc = G3.palco(el, { az: 30, el: 24, esc: 0.72, knobs: [{ id: "h", rot: "altura de P", min: 0.5, max: 3.5, passo: 0.1, val: 2 }, { id: "d", rot: "afastamento do pé", min: 0.5, max: 3, passo: 0.1, val: 2 }],
      modelo: (v) => { const A0 = [-1, 0.5, 0], Pp = [A0[0] + v.d, A0[1], 0], P = [Pp[0], Pp[1], v.h], r1 = [A0[0], A0[1] - 2.2, 0], r2 = [A0[0], A0[1] + 2.2, 0];
        return { m: plano, o: { opFace: 0.12, segs3: [[r1, r2, { cor: "#3dd68c", larg: 2.2 }], [A0, Pp, { cor: "#4c8dff", larg: 2.6 }], [Pp, P, { cor: "var(--ink2)", larg: 1.6, trac: true }], [A0, P, { cor: "var(--warn)", larg: 3 }]], angs3: [[Pp, A0, P, { rot: "θ", r: 26, dr: 16 }], [A0, Pp, P, { reto: true, cor: "var(--ink3)", r: 10 }], [r2, A0, Pp, { reto: true, cor: "var(--ink3)", r: 10 }]], pts3: [[A0, "A", { pos: [-12, -8] }], [P, "P", { pos: [10, 10] }], [Pp, "P'", { pos: [12, -10], cor: "#4c8dff" }], [r2, "r", { pos: [8, 8], cor: "#3dd68c", r: 0.1 }]] } }; },
      leitor: (v) => { const e = est(v); return vis("PP' (altura)", nt(e.h)) + vis("AP' (projeção)", nt(e.d)) + vis("AP (inclinada)", nt(e.ap, 3)) + vis("ângulo θ com o plano", G.gr(e.teta)) + vis("ângulo entre AP e r", G.gr(e.angR)); },
      status: (v) => { const e = est(v); return `P' é a <b>projeção ortogonal</b> de P sobre o plano: PP' é perpendicular ao plano. A reta AP é inclinada; a sombra dela no plano é AP' (em azul). O <b>ângulo entre a reta e o plano</b> é o ângulo entre a reta e a sua projeção: θ = ${G.gr(e.teta)}, com tg θ = ${nt(e.h)} ÷ ${nt(e.d)}. Pitágoras no triângulo AP'P dá AP = ${nt(e.ap, 3)}, sempre maior que a projeção. A reta verde r passa por A, está no plano e é perpendicular a AP'. Repare na última leitura: o ângulo entre AP e r é sempre <b>90°</b>, por mais que você mude a altura. É o <b>teorema das três perpendiculares</b>.`; } });
    function est(v) { v = v || pc.val(); const A0 = [-1, 0.5, 0], P = [A0[0] + v.d, A0[1], v.h], u = G3.sub(P, A0); return { h: v.h, d: v.d, ap: G3.norma(u), teta: G3.angRetaPlano(u, [0, 0, 1]), angR: G3.ang(u, [0, 1, 0]), az: v._az }; }
    SIM.g3Inclinada._ult = { poe: (o) => { const z = Object.assign({}, o); if (o.az !== undefined) { z._az = o.az; delete z.az; } pc.poe(z); }, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE01: prismas ---------- */
  G3.raioDe = (n, l) => l / (2 * Math.sin(Math.PI / n)); /* raio da circunferência circunscrita ao polígono regular de n lados de medida l */
  G3.areaReg = (n, l) => (n * l * l) / (4 * Math.tan(Math.PI / n));
  G3.move = (m, d) => Object.assign({}, m, { V: m.V.map((p) => G3.soma(p, d)) });
  G3.centra = (m) => { const mn = [0, 1, 2].map((i) => Math.min(...m.V.map((p) => p[i]))), mx = [0, 1, 2].map((i) => Math.max(...m.V.map((p) => p[i]))); return G3.move(m, [0, 1, 2].map((i) => -(mn[i] + mx[i]) / 2)); };
  /* prisma oblíquo: a base de cima escorrega (dx, dy), sem mudar a altura */
  G3.obliquo = (m, dx, dy) => Object.assign({}, m, { V: m.V.map((p, i) => (i >= m.n ? [p[0] + dx, p[1] + (dy || 0), p[2]] : p)) });
  G3.prismaReg = (n, l, h, o) => G3.prisma(n, G3.raioDe(n, l), h, o);
  G3.medidas = (m) => { const fs = m.F.map((f) => G3.areaFace(m.V, f)); return { ab: fs[0], al: fs.slice(2).reduce((s, x) => s + x, 0), at: fs.reduce((s, x) => s + x, 0), vol: G3.vol(m) }; };

  /* nome: "Prisma regular: mude a base e a altura e veja áreas e volume" · matéria: Matemática · tema: GE01 */
  SIM.g3Prisma = (el, F) => { const NOMES = { 3: "triangular", 4: "quadrangular", 5: "pentagonal", 6: "hexagonal", 7: "heptagonal", 8: "octogonal" };
    const pc = G3.palco(el, { az: 25, esc: 0.62, alto: 7.6, hmax: 430, knobs: [{ id: "n", rot: "lados da base", min: 3, max: 8, passo: 1, val: 6, fmt: (v) => String(v) }, { id: "l", rot: "aresta da base", min: 1, max: 2.5, passo: 0.5, val: 2 }, { id: "h", rot: "altura", min: 1, max: 4, passo: 0.5, val: 3 }],
      modelo: (v) => ({ m: G3.centra(G3.prismaReg(v.n, v.l, v.h)), o: {} }),
      leitor: (v) => { const e = est(v); return vis("vértices, arestas, faces", `${e.V}, ${e.A}, ${e.F}`) + vis("área da base", nt(e.ab, 3)) + vis("área lateral", nt(e.al, 3)) + vis("área total", nt(e.at, 3)) + vis("volume", nt(e.vol, 3)); },
      status: (v) => { const e = est(v); return `Prisma <b>${NOMES[e.n]}</b> regular: duas bases iguais e paralelas (polígonos regulares de ${e.n} lados) e ${e.n} faces laterais retangulares. Contagem: ${e.n} + ${e.n} = ${e.V} vértices; ${e.n} + ${e.n} + ${e.n} = ${e.A} arestas; ${e.n} + 2 = ${e.F} faces. A <b>área lateral</b> é a soma de ${e.n} retângulos de ${nt(e.l)} por ${nt(e.h)}: perímetro da base × altura = ${nt(e.n * e.l)} × ${nt(e.h)} = ${nt(e.al, 3)}. O <b>volume</b> é área da base × altura = ${nt(e.ab, 3)} × ${nt(e.h)} = ${nt(e.vol, 3)}. Dobre só a altura: o volume dobra. Dobre só a aresta da base: a área da base fica 4 vezes maior, e o volume também.`; } });
    function est(v) { v = v || pc.val(); const m = G3.prismaReg(v.n, v.l, v.h); return Object.assign(G3.medidas(m), { n: v.n, l: v.l, h: v.h, V: m.V.length, A: G3.arestas(m).length, F: m.F.length, az: v._az }); }
    SIM.g3Prisma._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Prisma oblíquo: incline e veja o que muda e o que não muda (Cavalieri)" · matéria: Matemática · tema: GE01 */
  SIM.g3Obliquo = (el, F) => { const L = 2;
    const pc = G3.palco(el, { az: 20, esc: 0.62, alto: 7.2, hmax: 410, knobs: [{ id: "s", rot: "escorregar a base de cima", min: 0, max: 4, passo: 0.25, val: 2 }, { id: "h", rot: "altura", min: 1, max: 4, passo: 0.5, val: 3 }],
      modelo: (v) => { const m0 = G3.obliquo(G3.prismaReg(4, L, v.h, { ini: -135 }), v.s, 0), mn = G3.centra(m0), d = G3.sub(mn.V[0], m0.V[0]), T = G3.soma(m0.V[5], d), pe = [T[0], T[1], T[2] - v.h];
        return { m: mn, o: { segs3: [[T, pe, { cor: "var(--warn)", larg: 2, trac: true }], [mn.V[1], pe, { cor: "var(--ink3)", larg: 1.2, trac: true }], [mn.V[1], T, { cor: "#4c8dff", larg: 3 }]], angs3: v.s > 0.3 ? [[mn.V[1], pe, T, { reto: true, cor: "var(--ink3)", r: 9 }]] : [] } }; },
      leitor: (v) => { const e = est(v); return vis("área da base", nt(e.ab)) + vis("altura", nt(e.h)) + vis("volume", nt(e.vol, 3)) + vis("aresta lateral", nt(e.aresta, 3)) + vis("área lateral", nt(e.al, 3)); },
      status: (v) => { const e = est(v); return `A base é um quadrado de lado 2. Escorregue a base de cima: o prisma deixa de ser <b>reto</b> e fica <b>oblíquo</b>. A <b>altura</b> (tracejada, em laranja) é a distância entre os planos das bases, e não muda: ${nt(e.h)}. A <b>aresta lateral</b> (azul) cresce: √(${nt(e.h)}² + ${nt(e.s)}²) = ${nt(e.aresta, 3)}. A área lateral também muda: ${nt(e.al, 3)}. Mas o <b>volume não muda</b>: ${nt(e.vol, 3)} = área da base × altura. É o <b>princípio de Cavalieri</b>: as fatias horizontais do prisma oblíquo são iguais às do prisma reto, só deslocadas, como um baralho empurrado de lado. No volume entra a altura, nunca a aresta inclinada.`; } });
    function est(v) { v = v || pc.val(); const m = G3.obliquo(G3.prismaReg(4, L, v.h, { ini: -135 }), v.s, 0); return Object.assign(G3.medidas(m), { s: v.s, h: v.h, aresta: G3.dist(m.V[0], m.V[4]), az: v._az }); }
    SIM.g3Obliquo._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };
  /* prisma reto de base qualquer (pontos 2D no sentido anti-horário) e dois sólidos numa figura só */
  G3.prismaBase = (b, h, nomes) => { const n = b.length, V = b.map((p) => [p[0], p[1], 0]).concat(b.map((p) => [p[0], p[1], h])), F = [Array.from({ length: n }, (_, i) => n - 1 - i), Array.from({ length: n }, (_, i) => n + i)]; for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n + ((i + 1) % n), n + i]); return { V, F, grupos: [0, 1].concat(Array(n).fill(2)), nomes: nomes || [], n, h }; };
  G3.junta = (a, b) => ({ V: a.V.concat(b.V), F: a.F.concat(b.F.map((f) => f.map((i) => i + a.V.length))), nomes: [], liso: !!(a.liso && b.liso), grupos: a.grupos && b.grupos ? a.grupos.concat(b.grupos.map((g) => g + 100)) : undefined });
  /* tronco de cilindro: corte inclinado, com a geratriz menor h1 em x = −r e a maior h2 em x = +r */
  G3.cilTronco = (r, h1, h2) => { const m = G3.cilindro(r, (h1 + h2) / 2); m.V = m.V.map((p, i) => (i >= m.n ? [p[0], p[1], (h1 + h2) / 2 + ((h2 - h1) / 2) * (p[0] / r)] : p)); return m; };

  /* ---------- GE02: pirâmides ---------- */
  G3.piramideReg = (n, l, h, o) => G3.piramide(n, G3.raioDe(n, l), h, o);
  G3.apot = (n, l) => l / (2 * Math.tan(Math.PI / n)); /* apótema do polígono regular */
  G3.medPir = (m) => { const fs = m.F.map((f) => G3.areaFace(m.V, f)), n = m.n, O = [0, 0, 0], Md = G3.medio(m.V[0], m.V[1]), ap = m.V[n]; return { ab: fs[0], al: fs.slice(1).reduce((s, x) => s + x, 0), at: fs.reduce((s, x) => s + x, 0), vol: G3.vol(m), m: G3.dist(O, Md), g: G3.dist(ap, Md), aresta: G3.dist(ap, m.V[0]), R: G3.norma(m.V[0]) }; };
  /* pirâmide menor, cortada por um plano paralelo à base a uma distância d do vértice */
  G3.cortePir = (m, d) => { const ap = m.V[m.n], k = d / m.h; return Object.assign({}, m, { V: m.V.map((p) => G3.soma(ap, G3.esc(G3.sub(p, ap), k))) }); };

  /* nome: "Pirâmide regular: altura, apótemas, aresta lateral, áreas e volume" · matéria: Matemática · tema: GE02 */
  SIM.g3Piramide = (el, F) => {
    const pc = G3.palco(el, { az: 25, esc: 0.8, alto: 7.6, hmax: 430, knobs: [{ id: "n", rot: "lados da base", min: 3, max: 8, passo: 1, val: 4, fmt: (v) => String(v) }, { id: "l", rot: "aresta da base", min: 1, max: 3, passo: 0.5, val: 3 }, { id: "h", rot: "altura", min: 1, max: 4, passo: 0.5, val: 2 }],
      modelo: (v) => { const m0 = G3.piramideReg(v.n, v.l, v.h), d = [0, 0, -v.h / 2], m = G3.move(m0, d), O = d, ap = m.V[v.n], Md = G3.medio(m.V[0], m.V[1]);
        return { m, o: { segs3: [[O, ap, { cor: "var(--warn)", larg: 2.4 }], [O, Md, { cor: "#4c8dff", larg: 2.4 }], [ap, Md, { cor: "#3dd68c", larg: 3 }], [O, m.V[1], { cor: "var(--ink3)", larg: 1.2, trac: true }]], angs3: [[ap, O, Md, { reto: true, cor: "var(--ink3)", r: 8 }]], pts3: [[O, "O", { pos: [-10, -8], r: 2.6, cor: "var(--ink2)" }], [Md, "M", { pos: [4, -12], r: 2.6, cor: "#4c8dff" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("apótema da base OM", nt(e.m, 3)) + vis("apótema VM", nt(e.g, 3)) + vis("aresta lateral", nt(e.aresta, 3)) + vis("área lateral", nt(e.al, 3)) + vis("área total", nt(e.at, 3)) + vis("volume", nt(e.vol, 3)); },
      status: (v) => { const e = est(v); return `Pirâmide regular de base com ${e.n} lados: ${e.n + 1} vértices, ${2 * e.n} arestas, ${e.n + 1} faces. O triângulo colorido VOM é retângulo em O: a <b>altura</b> VO (laranja) = ${nt(e.h)}, o <b>apótema da base</b> OM (azul) = ${nt(e.m, 3)} e o <b>apótema da pirâmide</b> VM (verde), que é a altura de cada face lateral: √(${nt(e.h)}² + ${nt(e.m, 3)}²) = ${nt(e.g, 3)}. Cada face lateral é um triângulo de base ${nt(e.l)} e altura ${nt(e.g, 3)}; são ${e.n}: área lateral ${nt(e.al, 3)}. O <b>volume</b> é um terço do prisma de mesma base e mesma altura: ${nt(e.ab, 3)} × ${nt(e.h)} ÷ 3 = ${nt(e.vol, 3)}.`; } });
    function est(v) { v = v || pc.val(); const m = G3.piramideReg(v.n, v.l, v.h); return Object.assign(G3.medPir(m), { n: v.n, l: v.l, h: v.h, V: m.V.length, A: G3.arestas(m).length, F: m.F.length, az: v._az }); }
    SIM.g3Piramide._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Corte paralelo à base: a pirâmide pequena e o tronco" · matéria: Matemática · tema: GE02 */
  SIM.g3CortePir = (el, F) => { const L = 3, H = 4;
    const pc = G3.palco(el, { az: 25, esc: 0.72, alto: 7.4, hmax: 420, knobs: [{ id: "d", rot: "distância do vértice ao corte", min: 0.5, max: 3.5, passo: 0.25, val: 2 }, { id: "n", rot: "lados da base", min: 3, max: 6, passo: 1, val: 4, fmt: (v) => String(v) }],
      modelo: (v) => { const m = G3.move(G3.piramideReg(v.n, L, H), [0, 0, -H / 2]), c = G3.cortePir(Object.assign({}, m, { h: H }), v.d), ap = m.V[v.n];
        return { m, o: { pols3: [{ pts: c.V.slice(0, v.n), cor: "var(--warn)", op: 0.35, larg: 2 }], segs3: c.V.slice(0, v.n).map((q) => [ap, q, { cor: "var(--warn)", larg: 2.6 }]) } }; },
      leitor: (v) => { const e = est(v); return vis("razão d ÷ h", nt(e.k, 4)) + vis("área do corte ÷ área da base", nt(e.ra, 4)) + vis("volume da pirâmide pequena", nt(e.vp, 3)) + vis("volume do tronco", nt(e.vt, 3)) + vis("pequena ÷ grande", nt(e.rv, 4)); },
      status: (v) => { const e = est(v); return `A pirâmide tem altura 4 e aresta da base 3 (volume ${nt(e.vol, 3)}). O plano laranja, paralelo à base, está a ${nt(e.d)} do vértice e separa uma <b>pirâmide pequena</b> (em cima), semelhante à grande, e um <b>tronco</b> (embaixo). A razão de semelhança é k = ${nt(e.d)} ÷ 4 = ${nt(e.k, 4)}. As <b>áreas</b> ficam multiplicadas por k² = ${nt(e.k * e.k, 4)} e os <b>volumes</b> por k³ = ${nt(e.k ** 3, 4)}. Coloque o corte na metade da altura: a pirâmide pequena fica com só 1/8 do volume, e o tronco com 7/8.`; } });
    function est(v) { v = v || pc.val(); const m = G3.piramideReg(v.n, L, H), c = G3.cortePir(m, v.d), vol = G3.vol(m), vp = G3.vol(c), ab = G3.areaFace(m.V, m.F[0]), ac = G3.areaFace(c.V, c.F[0]); return { d: v.d, n: v.n, k: v.d / H, ab, ac, ra: ac / ab, vol, vp, vt: vol - vp, rv: vp / vol, az: v._az }; }
    SIM.g3CortePir._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE03: cilindros ---------- */
  G3.cil = (r, h) => ({ ab: Math.PI * r * r, al: 2 * Math.PI * r * h, at: 2 * Math.PI * r * (r + h), vol: Math.PI * r * r * h, mer: 2 * r * h, volta: 2 * Math.PI * r });
  const kpi = (k, d = 2) => `${Math.abs(k - 1) < 1e-9 ? "" : nt(k, d)}π ≈ ${nt(k * Math.PI, 2)}`;
  G3.kpi = kpi;

  /* nome: "Cilindro e a sua planificação: raio, altura, áreas e volume" · matéria: Matemática · tema: GE03 */
  SIM.g3Cilindro = (el, F) => { const S = 0.4, ALTO = 7.4;
    const pc = G3.palco(el, { az: 25, el: 18, esc: 0.5, alto: ALTO, hmax: 420, knobs: [{ id: "r", rot: "raio", min: 0.5, max: 2, passo: 0.25, val: 1 }, { id: "h", rot: "altura", min: 1, max: 4, passo: 0.5, val: 3 }],
      modelo: (v) => { const m = G3.move(G3.cilindro(v.r, v.h), [0, 0, -v.h / 2]), yc = 4.75, w = 2 * Math.PI * v.r * S, hs = v.h * S, rs = v.r * S, x0 = 6.7 - w / 2, cx = 6.7;
        return { m, o: { centro: [2, yc], segs3: [[[0, 0, v.h / 2], [v.r, 0, v.h / 2], { cor: "#4c8dff", larg: 2.4 }], [[v.r, 0, -v.h / 2], [v.r, 0, v.h / 2], { cor: "var(--warn)", larg: 2.8 }]] },
          extra2: { pols: [{ pts: [[x0, yc - hs / 2], [x0 + w, yc - hs / 2], [x0 + w, yc + hs / 2], [x0, yc + hs / 2]], cor: "var(--warn)", op: 0.22, larg: 1.6 }], circs: [[[cx, yc + hs / 2 + rs], rs, { cor: "#4c8dff", op: 0.22 }], [[cx, yc - hs / 2 - rs], rs, { cor: "#4c8dff", op: 0.22 }]],
            txt: [[[cx, yc - 0.07], `2πr = ${nt(2 * Math.PI * v.r)}  por  h = ${nt(v.h)}`, { f: 10, cor: "var(--ink)" }], [[cx, ALTO - 0.25], "planificação: 1 retângulo + 2 círculos", { f: 10, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("área da base πr²", kpi(e.r * e.r, 4)) + vis("área lateral 2πrh", kpi(2 * e.r * e.h)) + vis("área total", kpi(2 * e.r * (e.r + e.h), 4)) + vis("volume πr²h", kpi(e.r * e.r * e.h, 4)); },
      status: (v) => { const e = est(v); return `Corte a lateral do cilindro ao longo de uma <b>geratriz</b> (o segmento laranja) e abra: ela vira um <b>retângulo</b>. Um lado é a altura h = ${nt(e.h)}; o outro é a volta inteira da base, 2πr = ${nt(e.volta)}. Por isso a área lateral é 2πr · h. Somando os dois círculos das bases: área total = 2πr(h + r). O <b>volume</b> é área da base × altura, como no prisma: πr²h. Dobre o raio: a área da base e o volume ficam 4 vezes maiores. Dobre a altura: o volume só dobra.${Math.abs(e.h - 2 * e.r) < 1e-9 ? " Agora h = 2r: é o <b>cilindro equilátero</b>, e a seção pelo eixo é um quadrado." : ""}`; } });
    function est(v) { v = v || pc.val(); return Object.assign(G3.cil(v.r, v.h), { r: v.r, h: v.h, az: v._az }); }
    SIM.g3Cilindro._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Cilindro cortado por um plano paralelo ao eixo" · matéria: Matemática · tema: GE03 */
  SIM.g3CorteCil = (el, F) => { const Rr = 2, H = 3, S = 0.62, ALTO = 7;
    const pc = G3.palco(el, { az: 35, el: 22, esc: 0.62, alto: ALTO, hmax: 400, knobs: [{ id: "d", rot: "distância do plano ao eixo", min: 0, max: 1.9, passo: 0.1, val: 1.2 }],
      modelo: (v) => { const m = G3.move(G3.cilindro(Rr, H), [0, 0, -H / 2]), e = est(v), w = e.w / 2, yc = 4.3, C = [7.4, yc];
        return { m, o: { centro: [2.9, yc], pols3: [{ pts: [[v.d, -w, -H / 2], [v.d, w, -H / 2], [v.d, w, H / 2], [v.d, -w, H / 2]], cor: "var(--warn)", op: 0.4, larg: 2 }], segs3: [[[0, 0, -H / 2], [0, 0, H / 2], { cor: "var(--ink3)", larg: 1.2, trac: true }]] },
          extra2: { circs: [[C, Rr * S, { cor: "var(--mod)", op: 0.08 }]], segs: [[[C[0] + v.d * S, C[1] - w * S], [C[0] + v.d * S, C[1] + w * S], { cor: "var(--warn)", larg: 3.4 }], [C, [C[0] + v.d * S, C[1]], { cor: "#4c8dff", larg: 2.2 }], [C, [C[0] + v.d * S, C[1] + w * S], { cor: "var(--ink2)", larg: 1.4, trac: true }]],
            pts: [[C, "O", { pos: [-10, -8], r: 2.6, cor: "var(--ink2)" }]], txt: [[[C[0], ALTO - 0.3], "visto de cima", { f: 10, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("distância ao eixo", nt(e.d)) + vis("largura do corte", nt(e.w, 3)) + vis("altura do corte", nt(H)) + vis("área do corte", nt(e.area, 3)); },
      status: (v) => { const e = est(v); return `O cilindro tem raio 2 e altura 3. Um plano paralelo ao eixo, a uma distância ${nt(e.d)} dele, corta o cilindro num <b>retângulo</b> (laranja): a altura é a do cilindro, e a largura é uma <b>corda</b> da base. Visto de cima, a corda, a distância ao eixo (azul) e o raio (tracejado) formam um triângulo retângulo: meia corda = √(2² − ${nt(e.d)}²) = ${nt(e.w / 2, 3)}, e a largura é ${nt(e.w, 3)}. Com a distância zero, o plano passa pelo eixo e o corte é a <b>seção meridiana</b>, a maior de todas: 4 por 3. Afastando o plano, o retângulo estreita, até sumir quando a distância chega ao raio.`; } });
    function est(v) { v = v || pc.val(); const w = 2 * Math.sqrt(Rr * Rr - v.d * v.d); return { d: v.d, w, area: w * H, az: v._az }; }
    SIM.g3CorteCil._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE04: cones ---------- */
  /* vira o sólido de cabeça para baixo (espelha z e y: a orientação das faces se mantém) */
  G3.vira = (m) => Object.assign({}, m, { V: m.V.map((p) => [p[0], -p[1], m.h - p[2]]) });
  G3.con = (r, h) => { const g = Math.hypot(r, h); return { g, teta: (360 * r) / g, ab: Math.PI * r * r, al: Math.PI * r * g, at: Math.PI * r * (g + r), vol: (Math.PI * r * r * h) / 3 }; };
  G3.troncoCone = (R, r, h) => { const g = Math.hypot(R - r, h); return { g, al: Math.PI * (R + r) * g, vol: (Math.PI * h * (R * R + R * r + r * r)) / 3 }; };

  /* nome: "Cone e a sua planificação: raio, altura, geratriz e o setor" · matéria: Matemática · tema: GE04 */
  SIM.g3Cone = (el, F) => { const S = 0.36, ALTO = 7.6;
    const pc = G3.palco(el, { az: 25, el: 18, esc: 0.55, alto: ALTO, hmax: 430, knobs: [{ id: "r", rot: "raio", min: 0.5, max: 2.5, passo: 0.25, val: 1.5 }, { id: "h", rot: "altura", min: 0.5, max: 4, passo: 0.25, val: 2 }],
      modelo: (v) => { const e = est(v), m = G3.move(G3.cone(v.r, v.h), [0, 0, -v.h / 2]), yc = 4.8, O = [0, 0, -v.h / 2], ap = [0, 0, v.h / 2], B = [v.r, 0, -v.h / 2], C = [6.1, yc - 0.4], Cb = [8.95, yc];
        return { m, o: { centro: [2, yc], segs3: [[O, ap, { cor: "var(--warn)", larg: 2.4 }], [O, B, { cor: "#4c8dff", larg: 2.4 }], [ap, B, { cor: "#3dd68c", larg: 3 }]], angs3: [[ap, O, B, { reto: true, cor: "var(--ink3)", r: 8 }]] },
          extra2: { setores: [[C, e.g * S, 90 - e.teta / 2, 90 + e.teta / 2, { cor: "#3dd68c", op: 0.25, larg: 1.6 }]], circs: [[Cb, v.r * S, { cor: "#4c8dff", op: 0.22 }]],
            txt: [[[C[0], C[1] + e.g * S * 0.55], `${nt(e.teta, 1)}°`, { f: 11, cor: "var(--ink)", w: 700 }], [[6.9, ALTO - 0.25], "planificação: 1 setor + 1 círculo", { f: 10, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("geratriz g", nt(e.g, 3)) + vis("ângulo do setor", nt(e.teta, 1) + "°") + vis("área lateral πrg", kpi(e.r * e.g, 3)) + vis("área total", kpi(e.r * (e.g + e.r), 3)) + vis("volume πr²h/3", kpi((e.r * e.r * e.h) / 3, 3)); },
      status: (v) => { const e = est(v); return `O triângulo colorido é retângulo: altura (laranja) ${nt(e.h)}, raio (azul) ${nt(e.r)} e <b>geratriz</b> (verde) g = √(${nt(e.h)}² + ${nt(e.r)}²) = ${nt(e.g, 3)}. Abrindo a lateral do cone, ela vira um <b>setor circular</b> de raio g. O arco do setor é a volta da base, 2πr; por isso o ângulo do setor é 360° · r/g = ${nt(e.teta, 1)}°, e a área lateral é a fração r/g do círculo de raio g: πg² · r/g = πrg. O <b>volume</b> é um terço do cilindro de mesma base e mesma altura: πr²h/3.${Math.abs(e.g - 2 * e.r) < 1e-9 ? " Agora g = 2r: é o <b>cone equilátero</b>, e o setor é um semicírculo." : ""} Achate o cone (altura pequena): o setor quase fecha o círculo. Estique: o setor fica uma fatia fina.`; } });
    function est(v) { v = v || pc.val(); return Object.assign(G3.con(v.r, v.h), { r: v.r, h: v.h, az: v._az }); }
    SIM.g3Cone._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Cone cortado por um plano paralelo à base: cone pequeno e tronco" · matéria: Matemática · tema: GE04 */
  SIM.g3TroncoCone = (el, F) => { const Rr = 2, H = 4;
    const pc = G3.palco(el, { az: 25, el: 18, esc: 0.72, alto: 7, hmax: 400, knobs: [{ id: "d", rot: "distância do vértice ao corte", min: 0.5, max: 3.5, passo: 0.25, val: 2 }],
      modelo: (v) => { const e = est(v), m = G3.move(G3.cone(Rr, H), [0, 0, -H / 2]), z = H / 2 - v.d, ap = [0, 0, H / 2];
        return { m, o: { aneis: [[[0, 0, z], e.r, { cor: "var(--warn)", larg: 2.6 }]], segs3: [[ap, [e.r, 0, z], { cor: "var(--warn)", larg: 2.4 }], [ap, [-e.r, 0, z], { cor: "var(--warn)", larg: 2.4 }], [[0, 0, z], [e.r, 0, z], { cor: "#4c8dff", larg: 2 }], [[0, 0, -H / 2], ap, { cor: "var(--ink3)", larg: 1.2, trac: true }]] } }; },
      leitor: (v) => { const e = est(v); return vis("razão k = d ÷ h", nt(e.k, 4)) + vis("raio do corte", nt(e.r, 3)) + vis("cone pequeno", kpi(e.vp / Math.PI, 3)) + vis("tronco", kpi(e.vt / Math.PI, 3)) + vis("pequeno ÷ grande", nt(e.rv, 4)); },
      status: (v) => { const e = est(v); return `O cone tem raio 2 e altura 4 (volume ${kpi(e.vol / Math.PI, 3)}). O plano laranja, paralelo à base, está a ${nt(e.d)} do vértice: em cima fica um <b>cone pequeno</b>, semelhante ao grande; embaixo, um <b>tronco de cone</b>. Razão de semelhança: k = ${nt(e.d)} ÷ 4 = ${nt(e.k, 4)}. O raio do corte é 2k = ${nt(e.r, 3)}; a área do corte é k² vezes a da base; o volume do cone pequeno é k³ = ${nt(e.k ** 3, 4)} do total. O tronco tem raios 2 e ${nt(e.r, 3)}, altura ${nt(H - e.d)} e geratriz ${nt(e.gt, 3)}: volume (πh/3)(R² + Rr + r²) = ${kpi(e.vt / Math.PI, 3)}.`; } });
    function est(v) { v = v || pc.val(); const k = v.d / H, r = Rr * k, vol = G3.con(Rr, H).vol, vp = G3.con(r, v.d).vol, t = G3.troncoCone(Rr, r, H - v.d); return { d: v.d, k, r, vol, vp, vt: t.vol, vdif: vol - vp, rv: vp / vol, gt: t.g, alt: t.al, az: v._az }; }
    SIM.g3TroncoCone._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE05: poliedros ---------- */
  /* casco convexo por força bruta (até ~60 pontos): cada plano por 3 pontos que deixa todos os outros de um lado só é uma face */
  G3.casco = (pts) => { const V = []; pts.forEach((p) => { if (!V.some((q) => G3.dist(p, q) < 1e-7)) V.push(p.slice()); });
    const n = V.length, c = V.reduce((s, v) => G3.soma(s, v), [0, 0, 0]).map((x) => x / n), F = [], vistas = {};
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) { let nr = G3.vet(G3.sub(V[j], V[i]), G3.sub(V[k], V[i])); const t = G3.norma(nr); if (t < 1e-9) continue; nr = G3.esc(nr, 1 / t); if (G3.pint(nr, G3.sub(c, V[i])) > 0) nr = G3.esc(nr, -1);
      let fora = false; const no = []; for (let q = 0; q < n; q++) { const d = G3.pint(nr, G3.sub(V[q], V[i])); if (d > 1e-7) { fora = true; break; } if (d > -1e-7) no.push(q); } if (fora) continue;
      const ch = no.join("-"); if (vistas[ch]) continue; vistas[ch] = 1;
      /* ordena os vértices da face em torno do centro dela, no sentido anti-horário visto de fora */
      const cf = no.reduce((s, q) => G3.soma(s, V[q]), [0, 0, 0]).map((x) => x / no.length), e1 = G3.esc(G3.sub(V[no[0]], cf), 1 / G3.dist(V[no[0]], cf)), e2 = G3.vet(nr, e1);
      F.push(no.map((q) => [q, Math.atan2(G3.pint(G3.sub(V[q], cf), e2), G3.pint(G3.sub(V[q], cf), e1))]).sort((a, b) => a[1] - b[1]).map((x) => x[0])); }
    return { V, F, nomes: [] }; };
  const FI = (1 + Math.sqrt(5)) / 2, cic = (a, b, c) => [[a, b, c], [c, a, b], [b, c, a]], sinais = (p) => { let r = [p]; [0, 1, 2].forEach((i) => { if (Math.abs(p[i]) > 1e-12) r = r.concat(r.map((q) => q.map((x, j) => (j === i ? -x : x)))); }); return r; };
  G3.PLATAO = [
    { id: "tetraedro", nome: "tetraedro regular", art: "o", face: "triângulos equiláteros", p: 3, q: 3, pts: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]] },
    { id: "cubo", nome: "cubo (hexaedro regular)", art: "o", face: "quadrados", p: 4, q: 3, pts: sinais([1, 1, 1]) },
    { id: "octaedro", nome: "octaedro regular", art: "o", face: "triângulos equiláteros", p: 3, q: 4, pts: cic(1, 0, 0).flatMap(sinais) },
    { id: "dodecaedro", nome: "dodecaedro regular", art: "o", face: "pentágonos regulares", p: 5, q: 3, pts: sinais([1, 1, 1]).concat(cic(0, 1 / FI, FI).flatMap(sinais)) },
    { id: "icosaedro", nome: "icosaedro regular", art: "o", face: "triângulos equiláteros", p: 3, q: 5, pts: cic(0, 1, FI).flatMap(sinais) },
  ];
  /* poliedro de Platão com aresta a (padrão 1), apoiado numa face (a face de baixo fica horizontal) */
  G3.platao = (id, a = 1) => { const d = G3.PLATAO.find((x) => x.id === id) || G3.PLATAO[id]; let m = G3.casco(d.pts); const ar = G3.arestas(m)[0], k = a / G3.dist(m.V[ar.a], m.V[ar.b]); m.V = m.V.map((p) => G3.esc(p, k)); return G3.deita(m); };
  /* gira o sólido para a primeira face ficar embaixo, horizontal */
  G3.deita = (m) => { const nr = G3.normal(m.V, m.F[0]), t = G3.norma(nr), u = G3.esc(nr, 1 / t), alvo = [0, 0, -1], eixo = G3.vet(u, alvo), s = G3.norma(eixo), c = G3.pint(u, alvo); if (s < 1e-9) return m; const k = G3.esc(eixo, 1 / s);
    const rod = (p) => G3.soma(G3.soma(G3.esc(p, c), G3.esc(G3.vet(k, p), s)), G3.esc(k, G3.pint(k, p) * (1 - c))); return Object.assign({}, m, { V: m.V.map(rod) }); };
  /* corta todos os cantos: em cada aresta, os pontos a uma fração t de cada ponta (0 = nada; 0,5 = os cortes se encontram) */
  G3.trunca = (m, t) => { if (t < 1e-9) return m; const pts = []; G3.arestas(m).forEach((e) => { const A0 = m.V[e.a], B0 = m.V[e.b]; pts.push(G3.soma(A0, G3.esc(G3.sub(B0, A0), t)), G3.soma(B0, G3.esc(G3.sub(A0, B0), t))); }); return G3.casco(pts); };
  const NLADOS = { 3: ["triângulo", "triângulos"], 4: ["quadrilátero", "quadriláteros"], 5: ["pentágono", "pentágonos"], 6: ["hexágono", "hexágonos"], 8: ["octógono", "octógonos"], 10: ["decágono", "decágonos"] };
  G3.conta = (m) => { const ar = G3.arestas(m), tipos = {}; m.F.forEach((f) => (tipos[f.length] = (tipos[f.length] || 0) + 1)); let soma = 0; m.F.forEach((f) => f.forEach((v, i) => { soma += G3.ang(G3.sub(m.V[f[(i + f.length - 1) % f.length]], m.V[v]), G3.sub(m.V[f[(i + 1) % f.length]], m.V[v])); }));
    const graus = m.V.map(() => 0); ar.forEach((e) => { graus[e.a]++; graus[e.b]++; }); const ls = ar.map((e) => G3.dist(m.V[e.a], m.V[e.b]));
    return { V: m.V.length, A: ar.length, F: m.F.length, euler: m.V.length - ar.length + m.F.length, tipos, soma, graus, amin: Math.min(...ls), amax: Math.max(...ls), txt: Object.keys(tipos).map((k) => `${tipos[k]} ${(NLADOS[k] || ["face de " + k + " lados", "faces de " + k + " lados"])[tipos[k] === 1 ? 0 : 1]}`).join(" + ") }; };

  /* nome: "Os cinco poliedros de Platão: vértices, arestas, faces e a relação de Euler" · matéria: Matemática · tema: GE05 */
  SIM.g3Platao = (el, F) => { const ms = G3.PLATAO.map((d) => G3.centra(G3.platao(d.id, d.id === "dodecaedro" ? 1.5 : d.id === "icosaedro" ? 2.2 : d.id === "cubo" ? 2.8 : 3.4))), cs = ms.map(G3.conta);
    const pc = G3.palco(el, { az: 20, el: 18, esc: 0.75, alto: 7, hmax: 400, knobs: [{ id: "s", rot: "poliedro", min: 0, max: 4, passo: 1, val: 0, fmt: (v) => G3.PLATAO[v].id }],
      modelo: (v) => ({ m: ms[v.s], o: { opFace: 0.14 } }),
      leitor: (v) => { const e = est(v); return vis("vértices V", String(e.V)) + vis("arestas A", String(e.A)) + vis("faces F", String(e.F)) + vis("V − A + F", String(e.euler)) + vis("soma dos ângulos das faces", nt(e.soma, 0) + "°"); },
      status: (v) => { const e = est(v), d = G3.PLATAO[v.s]; return `Este é ${d.art} <b>${d.nome}</b>: ${e.F} faces, todas ${d.face} iguais, e em cada vértice se encontram ${d.q} delas. Contando as arestas pelas faces: ${e.F} faces × ${d.p} lados = ${e.F * d.p}, e cada aresta foi contada duas vezes: A = ${e.A}. Contando pelos vértices: ${e.V} vértices × ${d.q} arestas = ${e.V * d.q} = 2A. <b>Relação de Euler</b>: V − A + F = ${e.V} − ${e.A} + ${e.F} = ${e.euler}. A soma de todos os ângulos de todas as faces é (V − 2) · 360° = ${(e.V - 2) * 360}°. Só existem estes cinco poliedros regulares convexos: troque com o botão e gire a vista.`; } });
    function est(v) { v = v || pc.val(); return Object.assign({}, cs[v.s], { s: v.s, id: G3.PLATAO[v.s].id, az: v._az }); }
    SIM.g3Platao._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Corte os cantos de um poliedro e confira V − A + F" · matéria: Matemática · tema: GE05 */
  SIM.g3Trunca = (el, F) => { const ms = G3.PLATAO.map((d) => G3.platao(d.id, d.id === "dodecaedro" ? 1.5 : d.id === "icosaedro" ? 2.2 : d.id === "cubo" ? 2.8 : 3.4)), memo = {}, de = (s, t) => { const ch = s + "/" + t.toFixed(3); if (!memo[ch]) { const m = G3.centra(G3.trunca(ms[s], t)); memo[ch] = { m, c: G3.conta(m) }; } return memo[ch]; };
    const pc = G3.palco(el, { az: 20, el: 18, esc: 0.75, alto: 7.4, hmax: 420, knobs: [{ id: "s", rot: "poliedro", min: 0, max: 4, passo: 1, val: 1, fmt: (v) => G3.PLATAO[v].id }, { id: "t", rot: "tamanho do corte (fração da aresta)", min: 0, max: 0.5, passo: 0.05, val: 0.25 }],
      modelo: (v) => ({ m: de(v.s, v.t).m, o: { opFace: 0.14 } }),
      leitor: (v) => { const e = est(v); return vis("vértices V", String(e.V)) + vis("arestas A", String(e.A)) + vis("faces F", String(e.F)) + vis("V − A + F", String(e.euler)) + vis("faces", e.txt); },
      status: (v) => { const e = est(v), d = G3.PLATAO[v.s], o = de(v.s, 0).c; return `Partimos d${d.art} ${d.nome} (V = ${o.V}, A = ${o.A}, F = ${o.F}) e cortamos todos os cantos, tirando de cada aresta a fração ${nt(v.t)} em cada ponta. ${v.t < 1e-9 ? "Com corte zero, é o poliedro original." : v.t > 0.4999 ? `Com a fração 0,5 os cortes se encontram no meio das arestas: cada aresta antiga vira um único vértice. Ficam V = ${e.V} (= ${o.A}), A = ${e.A} (= 2 · ${o.A}) e F = ${e.F} (= ${o.F} + ${o.V}).` : `Cada canto cortado troca 1 vértice por ${d.q}, cria ${d.q} arestas novas e 1 face nova (um polígono de ${d.q} lados). No total: V = ${o.V} · ${d.q} = ${e.V}; A = ${o.A} + ${o.V} · ${d.q} = ${e.A}; F = ${o.F} + ${o.V} = ${e.F}.`} E a conta de Euler não se mexe: V − A + F = ${e.V} − ${e.A} + ${e.F} = <b>${e.euler}</b>. Faces agora: ${e.txt}.${v.s === 4 && Math.abs(v.t - 0.35) < 0.03 ? " Perto de um terço, o icosaedro cortado fica com 12 pentágonos e 20 hexágonos quase regulares (com a fração 1/3 exata, são regulares)." : ""}`; } });
    function est(v) { v = v || pc.val(); return Object.assign({}, de(v.s, v.t).c, { s: v.s, t: v.t, id: G3.PLATAO[v.s].id, az: v._az }); }
    SIM.g3Trunca._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho, de: (s, t) => de(s, t).c }; };

  /* ---------- GE09: esferas ---------- */
  G3.esf = (R) => ({ area: 4 * Math.PI * R * R, vol: (4 * Math.PI * R ** 3) / 3 });
  /* calota de altura h numa esfera de raio R: raio da base, área (só a parte curva) e volume do segmento */
  G3.calota = (R, h) => ({ r: Math.sqrt(Math.max(0, h * (2 * R - h))), area: 2 * Math.PI * R * h, vol: (Math.PI * h * h * (3 * R - h)) / 3 });
  /* disco e coroa horizontais como polígonos 3D (para pintar cortes) */
  G3.disco = (C, r, n = 40) => Array.from({ length: n }, (_, i) => [C[0] + r * Math.cos((2 * Math.PI * i) / n), C[1] + r * Math.sin((2 * Math.PI * i) / n), C[2]]);
  G3.coroa = (C, r0, r1, est, n = 36) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, P = (r, t) => [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), C[2]]; return Object.assign({ pts: [P(r1, a), P(r1, b), P(r0, b), P(r0, a)], larg: 0.01 }, est); });

  /* nome: "Esfera cortada por um plano: seção, calota, área e volume" · matéria: Matemática · tema: GE09 */
  SIM.g3Esfera = (el, F) => {
    const pc = G3.palco(el, { az: 25, el: 16, esc: 0.78, alto: 7.6, hmax: 430, knobs: [{ id: "R", rot: "raio da esfera", min: 1, max: 2.5, passo: 0.25, val: 2 }, { id: "f", rot: "distância do plano ao centro (fração do raio)", min: 0, max: 0.95, passo: 0.05, val: 0.6 }],
      modelo: (v) => { const e = est(v), O = [0, 0, 0], C = [0, 0, e.d], P = [e.r, 0, e.d];
        return { m: null, o: { esferas: [[O, v.R, {}]], aneis: [[O, v.R, { cor: "var(--mod)" }], [C, e.r, { cor: "var(--warn)", larg: 2.4 }]], pols3: [{ pts: G3.disco(C, e.r), cor: "var(--warn)", op: 0.22, larg: 0.01 }], segs3: [[O, C, { cor: "#4c8dff", larg: 2.4 }], [C, P, { cor: "var(--warn)", larg: 2.4 }], [O, P, { cor: "#3dd68c", larg: 2.6 }], [C, [0, 0, v.R], { cor: "var(--ink2)", larg: 1.6, trac: true }]], angs3: e.d > 0.15 ? [[O, C, P, { reto: true, cor: "var(--ink3)", r: 8 }]] : [], pts3: [[O, "O", { pos: [-10, -8], r: 2.6, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("distância d", nt(e.d, 3)) + vis("raio da seção", nt(e.r, 3)) + vis("área da esfera 4πR²", G3.kpi(4 * e.R * e.R, 3)) + vis("volume 4πR³/3", G3.kpi((4 * e.R ** 3) / 3, 3)) + vis("altura da calota", nt(e.h, 3)) + vis("área da calota 2πRh", G3.kpi(2 * e.R * e.h, 3)); },
      status: (v) => { const e = est(v); return `Todo plano que corta a esfera faz um <b>círculo</b>. O raio da esfera (verde) R = ${nt(e.R)}, a distância do centro ao plano (azul) d = ${nt(e.d, 3)} e o raio da seção (laranja) formam um triângulo retângulo: r = √(${nt(e.R)}² − ${nt(e.d, 3)}²) = ${nt(e.r, 3)}. Com d = 0 o plano passa pelo centro e a seção é um <b>círculo máximo</b>, de raio R. A parte da esfera acima do plano é uma <b>calota</b> de altura h = R − d = ${nt(e.h, 3)} (tracejada): a área dela é 2πRh e o volume do pedaço é πh²(3R − h)/3 = ${G3.kpi(e.cal.vol / Math.PI, 3)}. Dobre o raio da esfera: a área fica 4 vezes maior e o volume, 8 vezes.`; } });
    function est(v) { v = v || pc.val(); const d = v.f * v.R, r = Math.sqrt(v.R * v.R - d * d); return Object.assign(G3.esf(v.R), { R: v.R, f: v.f, d, r, aS: Math.PI * r * r, h: v.R - d, cal: G3.calota(v.R, v.R - d), az: v._az }); }
    SIM.g3Esfera._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Por que 4πR³/3: a esfera e o cilindro sem os dois cones, fatia por fatia" · matéria: Matemática · tema: GE09 */
  SIM.g3EsferaCav = (el, F) => { const Rr = 2, X = 2.7;
    const pc = G3.palco(el, { az: 20, el: 16, esc: 0.62, alto: 7.2, hmax: 410, knobs: [{ id: "d", rot: "altura do corte (0 = centro)", min: -1.8, max: 1.8, passo: 0.1, val: 1 }],
      modelo: (v) => { const e = est(v), O = [-X, 0, 0], C = [-X, 0, v.d], Oc = [X, 0, 0], Cc = [X, 0, v.d], cil = G3.move(G3.cilindro(Rr, 2 * Rr), [X, 0, -Rr]), gs = [0, 90, 180, 270].flatMap((g) => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [[Oc, [X + Rr * c, Rr * s, Rr], { cor: "#4c8dff", larg: 1.3 }], [Oc, [X + Rr * c, Rr * s, -Rr], { cor: "#4c8dff", larg: 1.3 }]]; });
        return { m: cil, o: { opFace: 0.05, esferas: [[O, Rr, {}]], aneis: [[O, Rr, { cor: "var(--mod)" }], [C, e.r, { cor: "var(--warn)", larg: 2.2 }], [Cc, Rr, { cor: "var(--warn)", larg: 2.2 }], [Cc, Math.abs(v.d), { cor: "var(--warn)", larg: 2.2 }]], pols3: [{ pts: G3.disco(C, e.r), cor: "var(--warn)", op: 0.4, larg: 0.01 }].concat(G3.coroa(Cc, Math.abs(v.d), Rr, { cor: "var(--warn)", op: 0.4 })), segs3: gs } }; },
      leitor: (v) => { const e = est(v); return vis("altura do corte d", nt(e.d)) + vis("esfera: círculo de raio", nt(e.r, 3)) + vis("área do círculo", G3.kpi(e.aE / Math.PI, 3)) + vis("coroa: raios", `${nt(Rr)} e ${nt(Math.abs(e.d))}`) + vis("área da coroa", G3.kpi(e.aC / Math.PI, 3)); },
      status: (v) => { const e = est(v); return `À esquerda, uma esfera de raio 2. À direita, um cilindro de raio 2 e altura 4 do qual se retiram <b>dois cones</b> (em azul) com vértice no centro e bases nas tampas. Um mesmo plano horizontal, à altura d = ${nt(e.d)}, corta os dois. Na esfera aparece um círculo de raio √(4 − d²): área π(4 − d²) = ${G3.kpi(e.aE / Math.PI, 3)}. No outro sólido, uma <b>coroa</b>: o círculo de raio 2 menos o círculo do cone, que nessa altura tem raio |d| = ${nt(Math.abs(e.d))}: área 4π − πd² = ${G3.kpi(e.aC / Math.PI, 3)}. As duas áreas são <b>iguais em toda altura</b>. Pelo princípio de Cavalieri, os volumes são iguais: esfera = cilindro − 2 cones = 16π − 2 · (8π/3) = 32π/3 = 4π · 2³/3.`; } });
    function est(v) { v = v || pc.val(); const r = Math.sqrt(Rr * Rr - v.d * v.d); return { d: v.d, r, aE: Math.PI * r * r, aC: Math.PI * Rr * Rr - Math.PI * v.d * v.d, az: v._az }; }
    SIM.g3EsferaCav._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE06: inscrição e circunscrição de sólidos ---------- */
  /* cone de raio r e altura h: geratriz, raio da esfera inscrita, raio da circunscrita e altura do centro da circunscrita acima da base */
  G3.inscCone = (r, h) => { const g = Math.hypot(r, h), Rc = (g * g) / (2 * h); return { g, ri: (r * h) / (g + r), Rc, zc: h - Rc }; };
  /* cilindro de altura h inscrito numa esfera de raio R */
  G3.cilNaEsfera = (R, h) => { const rc = Math.sqrt(Math.max(0, R * R - (h * h) / 4)), vol = Math.PI * rc * rc * h; return { rc, vol, frac: vol / ((4 * Math.PI * R ** 3) / 3) }; };

  /* nome: "Cone com a esfera inscrita e a esfera circunscrita" · matéria: Matemática · tema: GE06 */
  SIM.g3InscCone = (el, F) => { const S = 0.62, ALTO = 8.2;
    const pc = G3.palco(el, { az: 25, el: 16, esc: 0.72, alto: ALTO, hmax: 460, knobs: [{ id: "r", rot: "raio do cone", min: 1, max: 2.5, passo: 0.25, val: 1.5 }, { id: "h", rot: "altura do cone", min: 1.5, max: 4, passo: 0.25, val: 2 }],
      modelo: (v) => { const e = est(v), m = G3.move(G3.cone(v.r, v.h), [0, 0, -v.h / 2]), yc = 5.3, B = [7, yc - (v.h * S) / 2], P = (x, y) => [B[0] + x * S, B[1] + y * S];
        return { m, o: { centro: [2.1, yc], opFace: 0.05, esferas: [[[0, 0, -v.h / 2 + e.ri], e.ri, { cor: "var(--warn)", op: 0.18 }]], aneis: [[[0, 0, -v.h / 2 + e.ri], e.ri, { cor: "var(--warn)" }]] },
          extra2: { pols: [{ pts: [P(-v.r, 0), P(v.r, 0), P(0, v.h)], cor: "var(--mod)", op: 0.1, larg: 1.8 }], circs: [[P(0, e.ri), e.ri * S, { cor: "var(--warn)", op: 0.18 }], [P(0, e.zc), e.Rc * S, { cor: "#4c8dff", op: 0.03 }]],
            segs: [[P(0, e.ri), P(0, 0), { cor: "var(--warn)", larg: 2 }], [P(0, e.zc), P(v.r, 0), { cor: "#4c8dff", larg: 2 }], [P(0, e.zc), P(0, v.h), { cor: "#4c8dff", larg: 2 }]],
            pts: [[P(0, e.ri), "I", { pos: [-10, 0], r: 3, cor: "var(--warn)" }], [P(0, e.zc), "O", { pos: [-10, 0], r: 3, cor: "#4c8dff" }]], txt: [[[7, ALTO - 0.25], "corte pelo eixo (seção meridiana)", { f: 10, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("geratriz g", nt(e.g, 3)) + vis("raio da esfera inscrita", nt(e.ri, 3)) + vis("raio da esfera circunscrita", nt(e.Rc, 3)) + vis("centro O acima da base", nt(e.zc, 3)); },
      status: (v) => { const e = est(v); return `Cortando tudo por um plano que contém o eixo, o problema fica <b>plano</b>: o cone vira um triângulo isósceles (base ${nt(2 * e.r)}, altura ${nt(e.h)}, lados ${nt(e.g, 3)}), a <b>esfera inscrita</b> (laranja) vira o círculo inscrito no triângulo, e a <b>esfera circunscrita</b> (azul) vira o círculo que passa pelos três vértices. Raio da inscrita = área ÷ semiperímetro = ${nt(e.r)} · ${nt(e.h)} ÷ (${nt(e.g, 3)} + ${nt(e.r)}) = ${nt(e.ri, 3)}. Raio da circunscrita: g² ÷ (2h) = ${nt(e.Rc, 3)}. ${e.zc < -1e-9 ? "Agora o cone é tão achatado que o centro O da esfera circunscrita ficou <b>abaixo da base</b>, fora do cone." : Math.abs(e.zc) < 1e-9 ? "Agora o centro O está exatamente no centro da base: a altura é igual ao raio." : "O centro O está dentro do cone; achate o cone (altura menor que o raio) e veja o centro sair por baixo."}`; } });
    function est(v) { v = v || pc.val(); return Object.assign(G3.inscCone(v.r, v.h), { r: v.r, h: v.h, az: v._az }); }
    SIM.g3InscCone._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Cilindro inscrito numa esfera: qual altura dá o maior volume?" · matéria: Matemática · tema: GE06 */
  SIM.g3CilEsfera = (el, F) => { const Rr = 2, ALTO = 7.4, HM = (2 * Rr) / Math.sqrt(3);
    const pc = G3.palco(el, { az: 25, el: 16, esc: 0.62, alto: ALTO, hmax: 420, knobs: [{ id: "h", rot: "altura do cilindro", min: 0.4, max: 3.8, passo: 0.1, val: 2 }],
      modelo: (v) => { const e = est(v), m = G3.move(G3.cilindro(e.rc, v.h), [0, 0, -v.h / 2]), yc = 4.4, x0 = 5.6, x1 = 9.4, y0 = 2.6, y1 = 6.1, vmax = G3.cilNaEsfera(Rr, HM).vol, PX = (h) => x0 + ((h - 0) / 4) * (x1 - x0), PY = (vv) => y0 + (vv / (vmax * 1.12)) * (y1 - y0), curva = [];
        for (let i = 0; i < 40; i++) { const a = (4 * i) / 40, b = (4 * (i + 1)) / 40; curva.push([[PX(a), PY(G3.cilNaEsfera(Rr, a).vol)], [PX(b), PY(G3.cilNaEsfera(Rr, b).vol)], { cor: "var(--mod)", larg: 2 }]); }
        return { m, o: { centro: [2.6, yc], opFace: 0.16, esferas: [[[0, 0, 0], Rr, {}]], aneis: [[[0, 0, 0], Rr, { cor: "var(--mod)" }]], segs3: [[[0, 0, 0], [e.rc, 0, v.h / 2], { cor: "#3dd68c", larg: 2.4 }], [[0, 0, 0], [0, 0, v.h / 2], { cor: "#4c8dff", larg: 2.2 }], [[0, 0, v.h / 2], [e.rc, 0, v.h / 2], { cor: "var(--warn)", larg: 2.2 }]] },
          extra2: { segs: [[[x0, y0], [x1, y0], { cor: "var(--ink3)", larg: 1.2 }], [[x0, y0], [x0, y1], { cor: "var(--ink3)", larg: 1.2 }]].concat(curva, [[[PX(v.h), y0], [PX(v.h), PY(e.vol)], { cor: "var(--warn)", larg: 1.4, trac: true }]]), pts: [[[PX(v.h), PY(e.vol)], "", { r: 4.5, cor: "var(--warn)" }]],
            txt: [[[(x0 + x1) / 2, y0 - 0.3], "altura do cilindro (de 0 a 4)", { f: 10, cor: "var(--ink2)" }], [[(x0 + x1) / 2, y1 + 0.25], "volume do cilindro", { f: 10, cor: "var(--ink2)" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("altura h", nt(e.h)) + vis("raio do cilindro", nt(e.rc, 3)) + vis("volume do cilindro", G3.kpi(e.vol / Math.PI, 3)) + vis("fração do volume da esfera", nt(100 * e.frac, 1) + "%"); },
      status: (v) => { const e = est(v); return `A esfera tem raio 2. Um cilindro está <b>inscrito</b> nela: as duas circunferências das bases ficam na superfície da esfera. O raio da esfera (verde), a meia altura do cilindro (azul) e o raio do cilindro (laranja) formam um triângulo retângulo: raio = √(2² − ${nt(e.h / 2)}²) = ${nt(e.rc, 3)}. Cilindro baixo: raio grande, pouca altura. Cilindro alto: muita altura, raio pequeno. O gráfico mostra o volume em função da altura; o ponto laranja é a posição atual. ${Math.abs(e.h - HM) < 0.06 ? "Você está praticamente no <b>máximo</b>: ele ocorre em h = 2R/√3 ≈ 2,309, e o cilindro ocupa 1/√3 ≈ 57,7% da esfera." : "Procure a altura que leva o ponto ao topo da curva."}`; } });
    function est(v) { v = v || pc.val(); return Object.assign(G3.cilNaEsfera(Rr, v.h), { h: v.h, R: Rr, hmax: HM, az: v._az }); }
    SIM.g3CilEsfera._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* ---------- GE08: sólidos de revolução ---------- */
  /* gira em torno do eixo z o polígono de perfil [[r, z], …] (fechado, no sentido anti-horário com r para a direita e z para cima).
     o.suave: o perfil é uma curva (só a silhueta é desenhada); senão, cada vértice do perfil vira uma circunferência desenhada */
  G3.revolve = (perfil, n = 48, o = {}) => { const m = perfil.length, V = [], F = [], grupos = []; for (let j = 0; j < n; j++) { const a = (2 * Math.PI * j) / n; perfil.forEach(([r, z]) => V.push([r * Math.cos(a), r * Math.sin(a), z])); }
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const i2 = (i + 1) % m, j2 = (j + 1) % n; if (perfil[i][0] < 1e-9 && perfil[i2][0] < 1e-9) continue; F.push([j * m + i, j2 * m + i, j2 * m + i2, j * m + i2]); grupos.push(o.suave ? 0 : i); }
    return { V, F, grupos, liso: true, nomes: [] }; };
  /* área e baricentro de um polígono plano [[x, y], …] (fórmula dos vértices) */
  G3.baric = (P) => { let a = 0, cx = 0, cy = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; a += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; }); a /= 2; return { area: Math.abs(a), x: cx / (6 * a), y: cy / (6 * a) }; };
  G3.pappusV = (P) => { const b = G3.baric(P); return 2 * Math.PI * b.x * b.area; };
  G3.toro = (R, r) => ({ vol: 2 * Math.PI * Math.PI * R * r * r, area: 4 * Math.PI * Math.PI * R * r });
  G3.circPerfil = (R, r, n = 24) => Array.from({ length: n }, (_, i) => [R + r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)]);

  /* nome: "Gire um trapézio em torno de um eixo: volume por partes e pelo baricentro" · matéria: Matemática · tema: GE08 */
  SIM.g3Revolve = (el, F) => {
    const perfilDe = (v) => [[v.a, 0], [v.a + v.w1, 0], [v.a + v.w2, v.h], [v.a, v.h]];
    const pc = G3.palco(el, { az: 20, el: 22, esc: 0.7, alto: 8.6, hmax: 480, knobs: [{ id: "a", rot: "afastamento do eixo", min: 0, max: 1.5, passo: 0.25, val: 0 }, { id: "w1", rot: "largura embaixo", min: 0.5, max: 2.5, passo: 0.25, val: 2 }, { id: "w2", rot: "largura em cima", min: 0, max: 2.5, passo: 0.25, val: 1 }, { id: "h", rot: "altura", min: 1, max: 3, passo: 0.5, val: 2 }],
      modelo: (v) => { const e = est(v), P = perfilDe(v), dz = -v.h / 2, m = G3.move(G3.revolve(P, 48), [0, 0, dz]), p3 = P.map(([x, z]) => [x, 0, z + dz]);
        return { m, o: { opFace: 0.06, pols3: [{ pts: p3, cor: "var(--warn)", op: 0.45, larg: 2.2 }], segs3: [[[0, 0, dz - 0.6], [0, 0, dz + v.h + 0.6], { cor: "var(--ink2)", larg: 1.4, trac: true }], [[0, 0, e.b.y + dz], [e.b.x, 0, e.b.y + dz], { cor: "#4c8dff", larg: 2.2 }]], pts3: [[[e.b.x, 0, e.b.y + dz], "G", { r: 4, cor: "#4c8dff", pos: [8, 10] }]] } }; },
      leitor: (v) => { const e = est(v); return vis("área da figura", nt(e.b.area, 3)) + vis("baricentro ao eixo", nt(e.b.x, 4)) + vis("volume: 2π · distância · área", G3.kpi(e.vol / Math.PI, 3)) + vis("volume por partes", G3.kpi(e.vpartes / Math.PI, 3)); },
      status: (v) => { const e = est(v), nome = v.w2 < 1e-9 ? "triângulo retângulo" : Math.abs(v.w1 - v.w2) < 1e-9 ? "retângulo" : "trapézio retângulo", sol = v.w2 < 1e-9 ? (v.a < 1e-9 ? "cone" : "cone com um furo cilíndrico") : Math.abs(v.w1 - v.w2) < 1e-9 ? (v.a < 1e-9 ? "cilindro" : "tubo (cilindro oco)") : v.a < 1e-9 ? "tronco de cone" : "tronco de cone com um furo cilíndrico";
        return `A figura laranja é um <b>${nome}</b>. Girando uma volta em torno do eixo tracejado, ela varre um <b>${sol}</b>. <b>Por partes</b>: ${v.w2 < 1e-9 ? "cone" : Math.abs(v.w1 - v.w2) < 1e-9 ? "cilindro" : "tronco de cone"} de raios ${nt(v.a + v.w1)} e ${nt(v.a + v.w2)} e altura ${nt(v.h)}${v.a > 1e-9 ? `, menos o cilindro do furo (raio ${nt(v.a)})` : ""}: ${G3.kpi(e.vpartes / Math.PI, 3)}. <b>Pelo baricentro</b> (ponto G, o ponto de equilíbrio da figura): ele está a ${nt(e.b.x, 4)} do eixo e percorre uma circunferência de comprimento 2π · ${nt(e.b.x, 4)}; multiplicando pela área ${nt(e.b.area, 3)}: ${G3.kpi(e.vol / Math.PI, 3)}. Os dois resultados coincidem sempre: é o <b>teorema de Pappus-Guldin</b>. Afaste a figura do eixo: a área não muda, mas o volume cresce, porque G dá uma volta maior.`; } });
    function est(v) { v = v || pc.val(); const P = perfilDe(v), b = G3.baric(P), R1 = v.a + v.w1, R2 = v.a + v.w2; return { a: v.a, w1: v.w1, w2: v.w2, h: v.h, b, vol: 2 * Math.PI * b.x * b.area, vpartes: (Math.PI * v.h * (R1 * R1 + R1 * R2 + R2 * R2)) / 3 - Math.PI * v.a * v.a * v.h, vmalha: G3.vol(G3.revolve(P, 48)), az: v._az }; }
    SIM.g3Revolve._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };

  /* nome: "Toro: um círculo girando em torno de um eixo" · matéria: Matemática · tema: GE08 */
  SIM.g3Toro = (el, F) => {
    const pc = G3.palco(el, { az: 20, el: 30, esc: 0.62, alto: 7.4, hmax: 420, knobs: [{ id: "R", rot: "distância do centro do círculo ao eixo", min: 1.5, max: 3, passo: 0.25, val: 2.25 }, { id: "r", rot: "raio do círculo", min: 0.25, max: 1.25, passo: 0.25, val: 0.75 }],
      modelo: (v) => { const P = G3.circPerfil(v.R, v.r, 24), m = G3.revolve(P, 40, { suave: true });
        return { m, o: { opFace: 0.07, pols3: [{ pts: P.map(([x, z]) => [x, 0, z]), cor: "var(--warn)", op: 0.5, larg: 2.2 }], aneis: [[[0, 0, 0], v.R, { cor: "#4c8dff", larg: 1.6 }]], segs3: [[[0, 0, -v.r - 0.8], [0, 0, v.r + 0.8], { cor: "var(--ink2)", larg: 1.4, trac: true }], [[0, 0, 0], [v.R, 0, 0], { cor: "#4c8dff", larg: 2.2 }]], pts3: [[[v.R, 0, 0], "", { r: 3.5, cor: "#4c8dff" }]] } }; },
      leitor: (v) => { const e = est(v); return vis("área do círculo", G3.kpi(e.r * e.r, 4)) + vis("volta do centro", G3.kpi(2 * e.R, 3)) + vis("volume 2π²Rr²", `${nt(2 * e.R * e.r * e.r, 4)}π² ≈ ${nt(e.vol, 2)}`) + vis("área 4π²Rr", `${nt(4 * e.R * e.r, 3)}π² ≈ ${nt(e.area, 2)}`); },
      status: (v) => { const e = est(v); return `Um círculo de raio r = ${nt(e.r)} (laranja), com o centro a R = ${nt(e.R)} do eixo, gira uma volta e gera um <b>toro</b>, a forma de uma boia ou de uma câmara de pneu. O baricentro do círculo é o centro dele, que percorre a circunferência azul, de comprimento 2πR. <b>Volume</b> = (volta do centro) × (área do círculo) = 2πR · πr² = 2π²Rr². <b>Área</b> da superfície = (volta do centro) × (comprimento da circunferência que gira) = 2πR · 2πr = 4π²Rr. É como se o toro fosse um cilindro de raio r e altura 2πR, dobrado até fechar. Dobre r: o volume fica 4 vezes maior. Dobre R: o volume só dobra.`; } });
    function est(v) { v = v || pc.val(); return Object.assign(G3.toro(v.R, v.r), { R: v.R, r: v.r, az: v._az }); }
    SIM.g3Toro._ult = { poe: pc.poe, est: () => est(), arrasta: pc.arrasta, trilho: pc.trilho }; };
})();
