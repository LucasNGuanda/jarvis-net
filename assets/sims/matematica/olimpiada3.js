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
})();
