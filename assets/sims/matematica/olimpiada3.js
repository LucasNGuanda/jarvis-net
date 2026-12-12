/* Matemática · aba Olimpíada e demonstrações: laboratórios do módulo GEO (geometria olímpica).
   Usa o núcleo de geometria SIM.ge (pontos, desenho em escala, palco de arrastar) e acrescenta ao SIM.ol as contas de cada tema.
   Contas conferidas em Python por coordenadas (tools/matematica/confere-olim.py) e nos testes (tests/ol/GEO*.js). */
(function () {
  const SIM = window.SIM, A = SIM.al, G = SIM.ge, O = SIM.ol, { vis } = A;
  const dec = (x, c = 2) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(c).replace(".", ",").replace("-", "−");
  const AZ = "#4c8dff", VD = "#3fb950", VM = "#e5484d";

  /* ---------- GEO01: Ceva, Menelaus, reta de Euler, nove pontos ---------- */
  /* D em BC com BD = t·BC; E em CA com CE = t·CA; F em AB com AF = t·AB. Devolve as três razões, o produto e o triângulo formado pelas cevianas duas a duas. */
  O.ceva = (Pa, Pb, Pc, tD, tE, tF) => { const D = G.em(Pb, Pc, tD), E = G.em(Pc, Pa, tE), Ff = G.em(Pa, Pb, tF), r1 = tD / (1 - tD), r2 = tE / (1 - tE), r3 = tF / (1 - tF), X = G.inter(Pa, D, Pb, E), Y = G.inter(Pb, E, Pc, Ff), Zz = G.inter(Pc, Ff, Pa, D);
    const area = X && Y && Zz ? Math.abs(G.vet(G.sub(Y, X), G.sub(Zz, X))) / 2 : 0; return { D, E, F: Ff, r1, r2, r3, prod: r1 * r2 * r3, X, Y, Z: Zz, area, total: Math.abs(G.vet(G.sub(Pb, Pa), G.sub(Pc, Pa))) / 2 }; };
  /* os pontos da reta de Euler e do círculo dos nove pontos */
  O.novePontos = (Pa, Pb, Pc) => { const Oc = G.circun(Pa, Pb, Pc), Gg = G.baricentro(Pa, Pb, Pc), H = G.ortocentro(Pa, Pb, Pc); if (!Oc || !H) return null; const N = G.medio(Oc, H), R = G.dist(Oc, Pa);
    const medios = [G.medio(Pb, Pc), G.medio(Pc, Pa), G.medio(Pa, Pb)], pes = [G.pe(Pa, Pb, Pc), G.pe(Pb, Pc, Pa), G.pe(Pc, Pa, Pb)], meiosH = [G.medio(Pa, H), G.medio(Pb, H), G.medio(Pc, H)], todos = medios.concat(pes, meiosH), ds = todos.map((X) => G.dist(X, N));
    return { O: Oc, G: Gg, H, N, R, medios, pes, meiosH, todos, raio: R / 2, desvio: Math.max(...ds.map((d) => Math.abs(d - R / 2))), OG: G.dist(Oc, Gg), GH: G.dist(Gg, H), colin: Math.abs(G.vet(G.sub(Gg, Oc), G.sub(H, Oc))) }; };

  /* nome: "Ceva: três cevianas e o produto das razões" · matéria: Matemática · tema: GEO01 */
  SIM.olCeva = (el, F) => { const Pa = [3.4, 5.9], Pb = [1.2, 0.9], Pc = [8.8, 0.9], lado = { D: [Pb, Pc], E: [Pc, Pa], F: [Pa, Pb] };
    const tDe = (k, pos) => { const [Q, Rr] = lado[k], d = G.sub(Rr, Q); return Math.max(0.1, Math.min(0.9, G.pint(G.sub(pos, Q), d) / G.pint(d, d))); };
    const ts = (P) => ({ D: tDe("D", P.D), E: tDe("E", P.E), F: tDe("F", P.F) });
    function est(P) { P = P || pa.P; const t = ts(P), c = O.ceva(Pa, Pb, Pc, t.D, t.E, t.F); return Object.assign({ tD: t.D, tE: t.E, tF: t.F, conc: Math.abs(c.prod - 1) < 0.02 }, c); }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 6.6], hmax: 350, pts: { D: G.em(Pb, Pc, 0.4), E: G.em(Pc, Pa, 0.6), F: G.em(Pa, Pb, 0.35) }, limita: (k, pos) => G.em(lado[k][0], lado[k][1], tDe(k, pos)),
      ctrls: `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-b="fecha">mover F para as três se encontrarem</button><button class="bt peq" data-b="med">pontos médios</button></div></div></div>`,
      cena: (P) => { const e = est(P), cor = e.conc ? VD : "var(--warn)"; return { pols: [{ pts: [Pa, Pb, Pc] }].concat(e.conc || !e.X ? [] : [{ pts: [e.X, e.Y, e.Z], cor: VM, op: 0.45, larg: 1 }]), segs: [[Pa, e.D, { cor, larg: 2 }], [Pb, e.E, { cor, larg: 2 }], [Pc, e.F, { cor, larg: 2 }]], pts: G.vertices([Pa, Pb, Pc], ["A", "B", "C"], { r: 3 }).concat(e.conc && e.X ? [[e.X, "P", { pos: [12, 10], r: 4.5, cor: VD }]] : []) }; },
      posRot: (k) => ({ D: [0, -17], E: [15, 6], F: [-15, 6] })[k],
      leitor: (P) => { const e = est(P); return vis("BD / DC", dec(e.r1)) + vis("CE / EA", dec(e.r2)) + vis("AF / FB", dec(e.r3)) + vis("produto", dec(e.prod, 3)); },
      status: (P) => { const e = est(P); return e.conc ? `O produto das três razões é 1 (dentro da precisão do arraste): as três cevianas passam pelo mesmo ponto P.` : `O produto é ${dec(e.prod, 3)}, diferente de 1: as cevianas não se encontram num ponto só. Elas formam o triangulinho vermelho, com ${dec((100 * e.area) / e.total, 1)}% da área de ABC. Arraste D, E e F, ou use o botão para acertar F.`; } });
    const fecha = () => { const t = ts(pa.P), r3 = 1 / ((t.D / (1 - t.D)) * (t.E / (1 - t.E))), tF = r3 / (1 + r3); pa.poe({ F: G.em(Pa, Pb, tF) }); };
    el.querySelector("[data-b=fecha]").addEventListener("click", fecha); el.querySelector("[data-b=med]").addEventListener("click", () => pa.poe({ D: G.medio(Pb, Pc), E: G.medio(Pc, Pa), F: G.medio(Pa, Pb) }));
    SIM.olCeva._ult = { poe: (o) => pa.poe({ D: o.tD == null ? pa.P.D : G.em(Pb, Pc, o.tD), E: o.tE == null ? pa.P.E : G.em(Pc, Pa, o.tE), F: o.tF == null ? pa.P.F : G.em(Pa, Pb, o.tF) }), est, fecha, tri: [Pa, Pb, Pc] }; };

  /* nome: "Reta de Euler e círculo dos nove pontos: arraste o triângulo" · matéria: Matemática · tema: GEO01 */
  SIM.olNovePontos = (el, F) => {
    function est(P) { P = P || pa.P; const area = Math.abs(G.vet(G.sub(P.B, P.A), G.sub(P.C, P.A))) / 2, n = area > 0.4 ? O.novePontos(P.A, P.B, P.C) : null; return Object.assign({ A: P.A.slice(), B: P.B.slice(), C: P.C.slice(), area, ok: !!n }, n || {}); }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 380, pts: { A: [3.6, 6], B: [1.6, 1.4], C: [8.2, 1.4] },
      cena: (P) => { const e = est(P), ps = [P.A, P.B, P.C]; if (!e.ok) return { pols: [{ pts: ps }] };
        return { pols: [{ pts: ps }], circs: [[e.O, e.R, { cor: "var(--ink3)", larg: 1.2, trac: true }], [e.N, e.raio, { cor: "var(--warn)", op: 0.07, larg: 2 }]], segs: [[e.O, e.H, { cor: AZ, larg: 2 }]].concat(ps.map((V, i) => [V, e.pes[i], { cor: "var(--ink3)", larg: 1.1, trac: true }])),
          pts: e.medios.map((X) => [X, "", { r: 4, cor: "var(--warn)" }]).concat(e.pes.map((X) => [X, "", { r: 4, cor: VM }]), e.meiosH.map((X) => [X, "", { r: 4, cor: VD }]), [[e.O, "O", { pos: [11, 9], r: 4, cor: AZ }], [e.G, "G", { pos: [0, -15], r: 4, cor: AZ }], [e.H, "H", { pos: [11, 9], r: 4, cor: AZ }], [e.N, "N", { pos: [0, 15], r: 3.5, cor: "var(--warn)" }]]) }; },
      posRot: (k, P) => G.fora(P[k], G.baricentro(P.A, P.B, P.C), 20),
      leitor: (P) => { const e = est(P); return e.ok ? vis("raio do circuncírculo", dec(e.R)) + vis("raio do círculo dos 9 pontos", dec(e.raio)) + vis("GH / OG", e.OG < 0.02 ? "—" : dec(e.GH / e.OG)) : vis("triângulo", "achatado demais"); },
      status: (P) => { const e = est(P); return e.ok ? `Laranja: pontos médios dos lados. Vermelho: pés das alturas. Verde: pontos médios de AH, BH e CH. Os nove estão no mesmo círculo, de centro N (ponto médio de OH) e raio igual à metade do raio do circuncírculo (tracejado); o maior desvio medido agora é ${e.desvio < 1e-9 ? "menor que 0,000000001" : dec(e.desvio, 6)}. Na reta azul, O, G e H ficam alinhados, com GH igual ao dobro de OG.` + (e.OG < 0.02 ? ` (Triângulo quase equilátero: O, G e H quase coincidem.)` : ``) : `Triângulo achatado demais para desenhar os pontos. Afaste os vértices.`; } });
    SIM.olNovePontos._ult = { poe: pa.poe, est }; };
  /* ---------- GEO02: potência de ponto e eixo radical ---------- */
  O.pot = (P, C, r) => { const d = G.dist(P, C); return d * d - r * r; };
  /* reta PQ contra o círculo (C, r): os dois pontos de corte, o mais perto de P primeiro; null se a reta não corta */
  O.secante = (P, Q, C, r) => { const u = G.sub(Q, P), n = Math.hypot(u[0], u[1]); if (n < 1e-9) return null; const e = [u[0] / n, u[1] / n], w = G.sub(P, C), b = G.pint(w, e), c = G.pint(w, w) - r * r, dl = b * b - c; if (dl < 0) return null;
    const t1 = -b - Math.sqrt(dl), t2 = -b + Math.sqrt(dl), X = G.soma(P, G.esc(e, t1)), Y = G.soma(P, G.esc(e, t2)), [Aa, Bb] = Math.abs(t1) <= Math.abs(t2) ? [X, Y] : [Y, X]; return { A: Aa, B: Bb, PA: G.dist(P, Aa), PB: G.dist(P, Bb), prod: Math.abs(t1 * t2), tangente: dl < 1e-9 }; };
  /* eixo radical de dois círculos: ponto M na reta dos centros e direção perpendicular; null se concêntricos */
  O.eixoRad = (C1, r1, C2, r2) => { const d = G.dist(C1, C2); if (d < 1e-9) return null; const x = (d * d + r1 * r1 - r2 * r2) / (2 * d), e = G.esc(G.sub(C2, C1), 1 / d), M = G.soma(C1, G.esc(e, x)), dir = [-e[1], e[0]];
    const tipo = d > r1 + r2 + 1e-9 ? "exteriores" : Math.abs(d - r1 - r2) <= 1e-9 ? "tangentes por fora" : d > Math.abs(r1 - r2) + 1e-9 ? "secantes" : Math.abs(d - Math.abs(r1 - r2)) <= 1e-9 ? "tangentes por dentro" : "um dentro do outro";
    const h2 = r1 * r1 - x * x, corte = tipo === "secantes" ? [G.soma(M, G.esc(dir, Math.sqrt(h2))), G.soma(M, G.esc(dir, -Math.sqrt(h2)))] : null; return { M, dir, x, d, tipo, corte }; };

  /* nome: "Eixo radical: onde as potências empatam" · matéria: Matemática · tema: GEO02 */
  SIM.olEixoRadical = (el, F) => { const st = { r1: 1.8, r2: 1.2 };
    function est(P) { P = P || pa.P; const e = O.eixoRad(P.O1, st.r1, P.O2, st.r2), p1 = O.pot(P.X, P.O1, st.r1), p2 = O.pot(P.X, P.O2, st.r2); return { O1: P.O1.slice(), O2: P.O2.slice(), X: P.X.slice(), r1: st.r1, r2: st.r2, p1, p2, dif: p1 - p2, eixo: e, noEixo: Math.abs(p1 - p2) < 0.05, t1: p1 > 0 ? Math.sqrt(p1) : null, t2: p2 > 0 ? Math.sqrt(p2) : null }; }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 370, pts: { O1: [3.4, 3.4], O2: [6.6, 3.9], X: [5.6, 5.9] },
      limita: (k, pos, P) => (k === "O1" && G.dist(pos, P.O2) < 0.3 ? P.O1 : k === "O2" && G.dist(pos, P.O1) < 0.3 ? P.O2 : pos),
      ctrls: `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-b="r1m">raio 1 −</button><button class="bt peq" data-b="r1p">raio 1 +</button><button class="bt peq" data-b="r2m">raio 2 −</button><button class="bt peq" data-b="r2p">raio 2 +</button><button class="bt peq" data-b="proj">levar X ao eixo</button></div></div></div>`,
      cena: (P) => { const e = est(P), segs = [], pts = []; if (e.eixo) { segs.push([G.soma(e.eixo.M, G.esc(e.eixo.dir, -14)), G.soma(e.eixo.M, G.esc(e.eixo.dir, 14)), { cor: VM, larg: 2 }], [P.O1, P.O2, { cor: "var(--ink3)", larg: 1, trac: true }]); if (e.eixo.corte) e.eixo.corte.forEach((Z) => pts.push([Z, "", { r: 3.5, cor: VM }])); }
        const tg = (Cc, rr, cor) => { const d = G.dist(P.X, Cc); if (d <= rr + 1e-6) return; const a = Math.atan2(P.X[1] - Cc[1], P.X[0] - Cc[0]), b = Math.acos(rr / d), Tt = [Cc[0] + rr * Math.cos(a + b), Cc[1] + rr * Math.sin(a + b)]; segs.push([P.X, Tt, { cor, larg: 1.5 }]); pts.push([Tt, "", { r: 3, cor }]); }; tg(P.O1, st.r1, AZ); tg(P.O2, st.r2, "var(--warn)");
        return { circs: [[P.O1, st.r1, { cor: AZ, op: 0.1, larg: 2 }], [P.O2, st.r2, { cor: "var(--warn)", op: 0.1, larg: 2 }]], segs, pts }; },
      posRot: (k) => (k === "X" ? [14, -12] : [0, 17]),
      leitor: (P) => { const e = est(P); return vis("potência no círculo 1", dec(e.p1)) + vis("potência no círculo 2", dec(e.p2)) + vis("diferença", dec(e.dif)) + vis("círculos", e.eixo ? e.eixo.tipo : "concêntricos"); },
      status: (P) => { const e = est(P); return (e.noEixo ? `X está no eixo radical (reta vermelha): as duas potências empatam` + (e.t1 != null && e.t2 != null ? `, e as tangentes de X aos dois círculos têm o mesmo comprimento (${dec(e.t1)}).` : `.`) : `X está fora do eixo radical: as potências são diferentes. Arraste X até a reta vermelha, ou use o botão.`) + ` O eixo é perpendicular à reta dos centros` + (e.eixo && e.eixo.corte ? ` e, como os círculos se cortam, passa pelos dois pontos de corte.` : `.`); } });
    const muda = (k, dv) => { st[k] = Math.max(0.6, Math.min(3, Math.round((st[k] + dv) * 10) / 10)); pa.redesenha(); };
    [["r1m", "r1", -0.2], ["r1p", "r1", 0.2], ["r2m", "r2", -0.2], ["r2p", "r2", 0.2]].forEach(([b, k, dv]) => el.querySelector(`[data-b=${b}]`).addEventListener("click", () => muda(k, dv)));
    const dentro = (Q) => Q[0] >= 0.2 && Q[0] <= 9.8 && Q[1] >= 0.2 && Q[1] <= 6.8, noEixo = (Q, e) => G.soma(e.eixo.M, G.esc(e.eixo.dir, G.pint(G.sub(Q, e.eixo.M), e.eixo.dir)));
    /* leva X ao ponto do eixo mais próximo; se ele cair fora da janela, ao ponto do eixo mais próximo do meio da janela */
    const proj = () => { const e = est(); if (!e.eixo) return; let Q = noEixo(pa.P.X, e); if (!dentro(Q)) Q = noEixo([5, 3.5], e); if (!dentro(Q)) return; pa.P.X = Q; pa.redesenha(); }; el.querySelector("[data-b=proj]").addEventListener("click", proj);
    SIM.olEixoRadical._ult = { poe: (o) => { if (o.r1 != null) st.r1 = o.r1; if (o.r2 != null) st.r2 = o.r2; ["O1", "O2", "X"].forEach((k) => { if (o[k]) pa.P[k] = o[k].slice(); }); pa.redesenha(); }, est, proj }; };
  /* centro radical de três círculos [[C, r], …]: encontro de dois eixos; null se os centros estão alinhados */
  O.centroRad = (cs) => { const e12 = O.eixoRad(cs[0][0], cs[0][1], cs[1][0], cs[1][1]), e13 = O.eixoRad(cs[0][0], cs[0][1], cs[2][0], cs[2][1]), e23 = O.eixoRad(cs[1][0], cs[1][1], cs[2][0], cs[2][1]); if (!e12 || !e13 || !e23) return null;
    const Z = G.inter(e12.M, G.soma(e12.M, e12.dir), e13.M, G.soma(e13.M, e13.dir)); if (!Z || Math.abs(G.vet(e12.dir, e13.dir)) < 1e-3) return { eixos: [e12, e13, e23], Z: null }; const pots = cs.map(([C, r]) => O.pot(Z, C, r)); return { eixos: [e12, e13, e23], Z, pots, pot: pots[0], tang: pots[0] > 0 ? Math.sqrt(pots[0]) : null }; };

  /* nome: "Centro radical: três círculos, três eixos, um ponto" · matéria: Matemática · tema: GEO02 */
  SIM.olCentroRadical = (el, F) => { const rs = [1.7, 1.3, 1.5], cores = [AZ, "var(--warn)", VD], ks = ["O1", "O2", "O3"];
    function est(P) { P = P || pa.P; const cs = ks.map((k, i) => [P[k], rs[i]]), c = O.centroRad(cs); return Object.assign({ O1: P.O1.slice(), O2: P.O2.slice(), O3: P.O3.slice(), rs: rs.slice(), ok: !!(c && c.Z) }, c || {}); }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 380, pts: { O1: [3.3, 4.6], O2: [6.8, 4.9], O3: [5.2, 2.2] },
      limita: (k, pos, P) => (ks.some((q) => q !== k && G.dist(pos, P[q]) < 0.4) ? P[k] : pos),
      cena: (P) => { const e = est(P), segs = [], pts = []; (e.eixos || []).forEach((x, i) => segs.push([G.soma(x.M, G.esc(x.dir, -14)), G.soma(x.M, G.esc(x.dir, 14)), { cor: VM, larg: 1.6, trac: i === 2 }]));
        if (e.ok) { pts.push([e.Z, "Z", { pos: [13, -11], r: 5, cor: VM }]); if (e.tang != null) ks.forEach((k, i) => { const Cc = P[k], d = G.dist(e.Z, Cc), a = Math.atan2(e.Z[1] - Cc[1], e.Z[0] - Cc[0]), b = Math.acos(rs[i] / d), Tt = [Cc[0] + rs[i] * Math.cos(a + b), Cc[1] + rs[i] * Math.sin(a + b)]; segs.push([e.Z, Tt, { cor: cores[i], larg: 1.4 }]); pts.push([Tt, "", { r: 3, cor: cores[i] }]); }); }
        return { circs: ks.map((k, i) => [P[k], rs[i], { cor: cores[i], op: 0.1, larg: 2 }]), segs, pts }; },
      posRot: () => [0, 17],
      leitor: (P) => { const e = est(P); return e.ok ? e.pots.map((x, i) => vis("potência de Z no círculo " + (i + 1), dec(x, 3))).join("") + vis("tangente de Z", e.tang != null ? dec(e.tang) : "—") : vis("centros", "alinhados"); },
      status: (P) => { const e = est(P); return e.ok ? `As três retas vermelhas são os eixos radicais dos círculos tomados dois a dois (a tracejada é a do par 2 e 3). Elas passam pelo mesmo ponto Z, o centro radical: a potência de Z é a mesma nos três círculos.` + (e.tang != null ? ` Z está fora dos três, e as tangentes de Z a eles têm o mesmo comprimento.` : ` Z está dentro dos círculos: a potência é negativa e não há tangente.`) + ` Arraste os centros.` : `Centros alinhados (ou quase): os três eixos são paralelos e não há centro radical. Tire um centro da reta.`; } });
    SIM.olCentroRadical._ult = { poe: (o) => { ks.forEach((k) => { if (o[k]) pa.P[k] = o[k].slice(); }); pa.redesenha(); }, est }; };
  /* ---------- GEO03: inversão ---------- */
  O.invPt = (P, C, k) => { const u = G.sub(P, C), d2 = G.pint(u, u); return d2 < 1e-18 ? null : G.soma(C, G.esc(u, (k * k) / d2)); };
  /* imagem da reta AB: ela mesma (se passa pelo centro) ou um círculo pelo centro */
  O.invReta = (Pa, Pb, C, k) => { const H = G.pe(C, Pa, Pb), u = G.sub(Pb, Pa), n = Math.hypot(u[0], u[1]), dir = [u[0] / n, u[1] / n]; if (G.dist(H, C) < 0.03) return { tipo: "reta", M: C.slice(), dir, mesma: true }; const Hl = O.invPt(H, C, k); return { tipo: "circ", C: G.medio(C, Hl), r: G.dist(C, Hl) / 2 }; };
  /* imagem do círculo (C0, r0): uma reta (se passa pelo centro) ou outro círculo */
  O.invCirc = (C0, r0, C, k) => { const u = G.sub(C0, C), d2 = G.pint(u, u), pot = d2 - r0 * r0; if (Math.abs(Math.sqrt(d2) - r0) < 0.03) { const d = Math.sqrt(d2); return { tipo: "reta", M: G.soma(C, G.esc(u, (k * k) / (2 * d2))), dir: [-u[1] / d, u[0] / d] }; } return { tipo: "circ", C: G.soma(C, G.esc(u, (k * k) / pot)), r: (k * k * r0) / Math.abs(pot), pot }; };

  const invCena = (C, k) => ({ circs: [[C, k, { cor: "var(--ink3)", larg: 1.3, trac: true }]], pts: [[C, "O", { pos: [0, 15], r: 3, cor: "var(--ink3)" }]] });
  const longa = (Mm, dir, o) => [G.soma(Mm, G.esc(dir, -16)), G.soma(Mm, G.esc(dir, 16)), o];
  /* nome: "Inversão: retas viram círculos" · matéria: Matemática · tema: GEO03 */
  SIM.olInversao = (el, F) => { const C = [5, 3.5], k = 1.7, st = { modo: "reta" };
    function est(P) { P = P || pa.P; const Ai = O.invPt(P.A, C, k), Bi = O.invPt(P.B, C, k), obj = st.modo === "reta" ? { tipo: "reta" } : { tipo: "circ", C: P.A.slice(), r: G.dist(P.A, P.B) }, img = st.modo === "reta" ? O.invReta(P.A, P.B, C, k) : O.invCirc(P.A, obj.r, C, k);
      return { modo: st.modo, A: P.A.slice(), B: P.B.slice(), Ai, Bi, obj, img, C, k, OA: G.dist(P.A, C), OB: G.dist(P.B, C), OAi: G.dist(Ai, C), OBi: G.dist(Bi, C) }; }
    const longe = (pos) => (G.dist(pos, C) < 0.3 ? null : pos);
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 380, pts: { A: [7.6, 5.2], B: [8.3, 2.2] }, limita: (q, pos, P) => (!longe(pos) || G.dist(pos, P[q === "A" ? "B" : "A"]) < 0.3 ? P[q] : pos),
      ctrls: `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-m="reta" aria-pressed="true">reta por A e B</button><button class="bt peq" data-m="circ" aria-pressed="false">círculo de centro A por B</button></div></div></div>`,
      cena: (P) => { const e = est(P), c = invCena(C, k), segs = [], circs = c.circs.slice(), pts = c.pts.slice();
        if (e.modo === "reta") segs.push(longa(P.A, G.esc(G.sub(P.B, P.A), 1 / G.dist(P.A, P.B)), { cor: AZ, larg: 2 })); else circs.push([P.A, e.obj.r, { cor: AZ, larg: 2, op: 0.05 }]);
        if (e.img.tipo === "reta") segs.push(longa(e.img.M, e.img.dir, { cor: VM, larg: e.img.mesma ? 1.2 : 2, trac: !!e.img.mesma })); else circs.push([e.img.C, e.img.r, { cor: VM, larg: 2, op: 0.05 }]);
        if (e.modo === "reta") pts.push([e.Ai, "A'", { pos: [0, -14], r: 4, cor: VM }]); pts.push([e.Bi, "B'", { pos: [0, -14], r: 4, cor: VM }]);
        return { circs, segs, pts }; },
      posRot: () => [14, -12],
      leitor: (P) => { const e = est(P); return vis("OB · OB'", dec(e.OB * e.OBi, 3)) + vis("k²", dec(k * k, 3)) + vis("figura azul", e.modo === "reta" ? "reta" : "círculo") + vis("imagem (vermelha)", e.img.tipo === "reta" ? "reta" : "círculo"); },
      status: (P) => { const e = est(P); return `Círculo de inversão tracejado, de centro O e raio k = ${dec(k, 1)}. ` + (e.modo === "reta" ? (e.img.mesma ? `A reta azul passa por O: a imagem é ela mesma (os pontos trocam de lugar dentro dela).` : `A reta azul não passa por O: a imagem é um círculo que passa por O. Quanto mais longe a reta, menor o círculo.`) : e.img.tipo === "reta" ? `O círculo azul passa por O: a imagem é uma reta, perpendicular à reta que liga O ao centro A.` : `O círculo azul não passa por O: a imagem é outro círculo. Repare que o centro A NÃO vai para o centro da imagem.` + (Math.abs(e.img.pot - k * k) < 0.08 ? ` Agora a potência de O no círculo azul é quase k²: ele é (quase) a sua própria imagem.` : ``)) + ` Em todo ponto vale OB · OB' = k².`; } });
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { st.modo = b.dataset.m; el.querySelectorAll("[data-m]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); pa.redesenha(); }));
    SIM.olInversao._ult = { poe: (o) => { if (o.modo) { st.modo = o.modo; el.querySelectorAll("[data-m]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.m === o.modo))); } ["A", "B"].forEach((q) => { if (o[q]) pa.P[q] = o[q].slice(); }); pa.redesenha(); }, est }; };

  /* nome: "Inversão: o que acontece com as distâncias" · matéria: Matemática · tema: GEO03 */
  SIM.olInvDist = (el, F) => { const C = [5, 3.5], k = 1.9;
    function est(P) { P = P || pa.P; const Ai = O.invPt(P.A, C, k), Bi = O.invPt(P.B, C, k), OA = G.dist(P.A, C), OB = G.dist(P.B, C), AB = G.dist(P.A, P.B); return { A: P.A.slice(), B: P.B.slice(), Ai, Bi, OA, OB, AB, AiBi: G.dist(Ai, Bi), formula: (k * k * AB) / (OA * OB), angA: G.ang(C, P.A, P.B), angBi: G.ang(C, Bi, Ai), angB: G.ang(C, P.B, P.A), angAi: G.ang(C, Ai, Bi), C, k }; }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 380, pts: { A: [7.4, 5.3], B: [8.2, 2.9] }, limita: (q, pos, P) => (G.dist(pos, C) < 0.45 || G.dist(pos, P[q === "A" ? "B" : "A"]) < 0.3 ? P[q] : pos),
      cena: (P) => { const e = est(P), c = invCena(C, k); return { circs: c.circs, pols: [{ pts: [C, P.A, P.B], cor: AZ, op: 0.1, larg: 1.6 }, { pts: [C, e.Bi, e.Ai], cor: VM, op: 0.16, larg: 1.6 }], segs: [[C, e.OA > G.dist(C, e.Ai) ? P.A : e.Ai, { cor: "var(--ink3)", larg: 1, trac: true }], [C, e.OB > G.dist(C, e.Bi) ? P.B : e.Bi, { cor: "var(--ink3)", larg: 1, trac: true }]], pts: c.pts.concat([[e.Ai, "A'", { pos: [0, -14], r: 4, cor: VM }], [e.Bi, "B'", { pos: [0, -14], r: 4, cor: VM }]]) }; },
      posRot: () => [14, -12],
      leitor: (P) => { const e = est(P); return vis("AB", dec(e.AB)) + vis("OA · OB", dec(e.OA * e.OB)) + vis("A'B' medido", dec(e.AiBi, 3)) + vis("k² · AB / (OA · OB)", dec(e.formula, 3)) + vis("ângulo em A", dec(e.angA, 1) + "°") + vis("ângulo em B'", dec(e.angBi, 1) + "°"); },
      status: () => `Os triângulos OAB (azul) e OB'A' (vermelho) são semelhantes, com os vértices trocados: o ângulo em A é igual ao ângulo em B', e o ângulo em B é igual ao ângulo em A'. Por isso A'B' = k² · AB / (OA · OB): a inversão não mantém distâncias, mas diz exatamente como elas mudam. Arraste A e B.` });
    SIM.olInvDist._ult = { poe: (o) => { ["A", "B"].forEach((q) => { if (o[q]) pa.P[q] = o[q].slice(); }); pa.redesenha(); }, est }; };
  /* ---------- GEO04: razão dupla e divisão harmônica ---------- */
  /* razão dupla de quatro números (posições numa reta): (a, b; c, d) = (c − a)(d − b) / ((c − b)(d − a)) */
  O.rd = (a, b, c, d) => ((c - a) * (d - b)) / ((c - b) * (d - a));
  /* a mesma, para quatro pontos alinhados: posições medidas ao longo da reta */
  O.rdPts = (Pa, Pb, Pc, Pd) => { const far = [Pb, Pc, Pd].reduce((m, X) => (G.dist(Pa, X) > G.dist(Pa, m) ? X : m), Pb), u = G.sub(far, Pa), n2 = G.pint(u, u), t = (X) => G.pint(G.sub(X, Pa), u) / n2; return O.rd(0, t(Pb), t(Pc), t(Pd)); };
  /* conjugado harmônico de c em relação a a e b (null se c é o ponto médio) */
  O.conjHarm = (a, b, c) => { const den = 2 * c - a - b; return Math.abs(den) < 1e-12 ? null : (c * (a + b) - 2 * a * b) / den; };
  /* construção só com régua: V fora da reta AB, E em VC; devolve F, G e D */
  O.quadCompleto = (Pa, Pb, Pc, V, t) => { const E = G.em(V, Pc, t), Ff = G.inter(Pa, E, V, Pb), Gg = G.inter(Pb, E, V, Pa), Dd = Ff && Gg ? G.inter(Ff, Gg, Pa, Pb) : null; return { E, F: Ff, G: Gg, D: Dd }; };

  /* nome: "Razão dupla: mude o ponto de vista e a reta" · matéria: Matemática · tema: GEO04 */
  SIM.olRazaoDupla = (el, F) => { const Y = 1.2, ks = ["A", "B", "C", "D"], cores = [AZ, AZ, "var(--warn)", "var(--warn)"];
    function est(P) { P = P || pa.P; const xs = ks.map((q) => P[q][0]), im = ks.map((q) => G.inter(P.V, P[q], P.P, P.Q)), okk = im.every(Boolean); return { xs, V: P.V.slice(), P: P.P.slice(), Q: P.Q.slice(), rd: O.rd(...xs), im, rd2: okk ? O.rdPts(...im) : null }; }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 390, pts: { A: [1.4, Y], B: [5.6, Y], C: [3.2, Y], D: [8.4, Y], V: [4.6, 6.3], P: [1, 3.6], Q: [9, 2.6] },
      limita: (q, pos, P) => { if (ks.includes(q)) { const x = Math.max(0.4, Math.min(9.6, pos[0])); return ks.some((o) => o !== q && Math.abs(P[o][0] - x) < 0.25) ? P[q] : [x, Y]; } if (q === "V") return pos[1] < Y + 0.6 ? P.V : pos; return pos[1] < Y + 0.3 || G.dist(pos, P[q === "P" ? "Q" : "P"]) < 0.6 ? P[q] : pos; },
      cena: (P) => { const e = est(P), segs = [[[0, Y], [10, Y], { cor: "var(--ink3)", larg: 1.6 }], [G.em(P.P, P.Q, -3), G.em(P.P, P.Q, 4), { cor: VD, larg: 1.6 }]], pts = []; ks.forEach((q, i) => { const dir = G.sub(P[q], P.V); segs.push([G.soma(P.V, G.esc(dir, -0.6)), G.soma(P.V, G.esc(dir, 1.25)), { cor: cores[i], larg: 1.1 }]); if (e.im[i]) pts.push([e.im[i], q + "'", { pos: [12, -9], r: 4, cor: VD }]); }); return { segs, pts }; },
      posRot: (q) => (ks.includes(q) ? [0, 18] : q === "V" ? [14, -10] : [0, -16]),
      leitor: (P) => { const e = est(P); return vis("(A, B; C, D) na reta de baixo", dec(e.rd, 3)) + vis("(A', B'; C', D') na reta verde", e.rd2 == null ? "—" : dec(e.rd2, 3)) + vis("C e D separam A e B?", e.rd < 0 ? "sim" : "não"); },
      status: (P) => { const e = est(P); return `As quatro retas que saem de V cortam a reta de baixo em A, B, C, D e a reta verde em A', B', C', D'. Arraste V, ou gire a reta verde (pontos P e Q): os comprimentos mudam todos, mas a razão dupla é a mesma nas duas retas. Ela só muda quando você mexe em A, B, C ou D.` + (Math.abs(e.rd + 1) < 0.03 ? ` Agora a razão dupla é (quase) −1: divisão harmônica.` : ``); } });
    SIM.olRazaoDupla._ult = { poe: (o) => { ks.forEach((q, i) => { if (o.xs) pa.P[q] = [o.xs[i], Y]; }); ["V", "P", "Q"].forEach((q) => { if (o[q]) pa.P[q] = o[q].slice(); }); pa.redesenha(); }, est }; };

  /* nome: "Conjugado harmônico só com régua" · matéria: Matemática · tema: GEO04 */
  SIM.olHarmonico = (el, F) => { const Y = 1.3, Pa = [2.6, Y], Pb = [6.2, Y], st = { t: 0.5 };
    function est(P) { P = P || pa.P; const q = O.quadCompleto(Pa, Pb, P.C, P.V, st.t), c = P.C[0], dEsp = O.conjHarm(Pa[0], Pb[0], c); return Object.assign({ A: Pa, B: Pb, C: P.C.slice(), V: P.V.slice(), t: st.t, infinito: !q.D || Math.abs(q.D[0]) > 1e6, rd: q.D ? O.rd(Pa[0], Pb[0], c, q.D[0]) : null, rC: Math.abs(c - Pa[0]) / Math.abs(c - Pb[0]), rD: q.D ? Math.abs(q.D[0] - Pa[0]) / Math.abs(q.D[0] - Pb[0]) : null, dEsp }, q); }
    const pa = G.arrasta(el, { vista: [0, 10, 0, 7], hmax: 390, pts: { C: [5, Y], V: [4.2, 6.2] },
      limita: (q, pos, P) => { if (q === "C") { const x = Math.max(0.4, Math.min(9.6, pos[0])); return Math.abs(x - Pa[0]) < 0.25 || Math.abs(x - Pb[0]) < 0.25 ? P.C : [x, Y]; } return pos[1] < Y + 1.2 ? P.V : pos; },
      ctrls: `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-b="cima">E para perto de V</button><button class="bt peq" data-b="baixo">E para perto de C</button><button class="bt peq" data-b="meio">C no ponto médio de AB</button></div></div></div>`,
      cena: (P) => { const e = est(P), segs = [[[0, Y], [10, Y], { cor: "var(--ink3)", larg: 1.6 }], [P.V, Pa, { cor: AZ, larg: 1.3 }], [P.V, Pb, { cor: AZ, larg: 1.3 }], [P.V, P.C, { cor: "var(--ink3)", larg: 1.1, trac: true }]], pts = [[Pa, "A", { pos: [0, 16], r: 4, cor: AZ }], [Pb, "B", { pos: [0, 16], r: 4, cor: AZ }], [e.E, "E", { pos: [13, 0], r: 3.5, cor: "var(--warn)" }]];
        if (e.F && e.G) { segs.push([Pa, e.F, { cor: "var(--warn)", larg: 1.3 }], [Pb, e.G, { cor: "var(--warn)", larg: 1.3 }], [G.em(e.G, e.F, -8), G.em(e.G, e.F, 9), { cor: VM, larg: 1.6 }]); pts.push([e.F, "F", { pos: [13, -4], r: 3.5, cor: "var(--warn)" }], [e.G, "G", { pos: [-13, -4], r: 3.5, cor: "var(--warn)" }]); }
        if (e.D && !e.infinito && e.D[0] > -1 && e.D[0] < 11) pts.push([e.D, "D", { pos: [0, 16], r: 5, cor: VM }]); return { segs, pts }; },
      posRot: (q) => (q === "C" ? [0, 18] : [14, -10]),
      leitor: (P) => { const e = est(P); return vis("CA / CB", dec(e.rC, 3)) + vis("DA / DB", e.infinito ? "—" : dec(e.rD, 3)) + vis("(A, B; C, D)", e.infinito ? "—" : dec(e.rd, 3)) + vis("abscissa de D", e.infinito ? "no infinito" : dec(e.D[0])); },
      status: (P) => { const e = est(P); return `Construção: escolha V fora da reta e E no segmento VC. A reta AE corta VB em F; a reta BE corta VA em G; a reta FG (vermelha) corta a reta AB em D. ` + (e.infinito ? `Com C no ponto médio de AB, a reta FG fica paralela a AB: D foi para o infinito.` : `D é o conjugado harmônico de C: divide AB na mesma razão que C, do outro lado` + (e.D[0] < 0 || e.D[0] > 10 ? ` (agora D está fora da janela).` : `.`)) + ` Mova V ou E: F e G mudam, D não.`; } });
    const muda = (dv) => { st.t = Math.max(0.2, Math.min(0.8, Math.round((st.t + dv) * 10) / 10)); pa.redesenha(); };
    el.querySelector("[data-b=cima]").addEventListener("click", () => muda(-0.1)); el.querySelector("[data-b=baixo]").addEventListener("click", () => muda(0.1)); el.querySelector("[data-b=meio]").addEventListener("click", () => { pa.P.C = [(Pa[0] + Pb[0]) / 2, Y]; pa.redesenha(); });
    SIM.olHarmonico._ult = { poe: (o) => { if (o.t != null) st.t = o.t; if (o.c != null) pa.P.C = [o.c, Y]; if (o.V) pa.P.V = o.V.slice(); pa.redesenha(); }, est }; };
})();
