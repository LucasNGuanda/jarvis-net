/* Matemática · módulo GE (Geometria), trigonometria: o hexágono trigonométrico (TG12).
   Acrescenta ao núcleo SIM.tg: HEX (a ordem dos seis vértices), HEXF, hexViz, hexOp, hexTri, hexVal, hexExato, hexRegra, hexFig,
   HEX_POOL e HEX_SIMP (expressões para simplificar, cada uma com a função que a calcula), e traz o laboratório SIM.tgHexagono.
   Desenho próprio do site (SVG). Contas conferidas em Python (tools/matematica/confere-ge.py, bloco TG12). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), T = SIM.tg, RAD = Math.PI / 180;

  /* os seis vértices, no sentido horário a partir do de cima à esquerda; "um" é o centro */
  T.HEX = ["sen", "cos", "cotg", "cossec", "sec", "tg"];
  T.HEXF = {
    sen: { tex: "\\operatorname{sen}", nome: "seno", ang: 120 }, cos: { tex: "\\cos", nome: "cosseno", ang: 60 }, cotg: { tex: "\\operatorname{cotg}", nome: "cotangente", ang: 0 },
    cossec: { tex: "\\operatorname{cossec}", nome: "cossecante", ang: 300 }, sec: { tex: "\\sec", nome: "secante", ang: 240 }, tg: { tex: "\\operatorname{tg}", nome: "tangente", ang: 180 } };
  /* os três triângulos de ponta para baixo: [de cima à esquerda, de cima à direita, de baixo] */
  T.HEXT = [["sen", "cos", "um"], ["tg", "um", "sec"], ["um", "cotg", "cossec"]];
  T.hexViz = (id) => { const i = T.HEX.indexOf(id); return [T.HEX[(i + 5) % 6], T.HEX[(i + 1) % 6]]; };
  T.hexOp = (id) => T.HEX[(T.HEX.indexOf(id) + 3) % 6];
  T.hexTri = (id) => T.HEXT.filter((t) => t.includes(id));
  T.hexTex = (id, exp) => (id === "um" ? "1" : T.HEXF[id].tex + (exp ? `^${exp}` : "") + "\\theta");

  /* os seis valores em g graus; null = não existe. Em múltiplo inteiro de 90° o zero é exato. */
  T.hexVal = (g) => { const d = ((g % 360) + 360) % 360, ex = Math.abs(d - Math.round(d)) < 1e-12 && Math.round(d) % 90 === 0, k = Math.round(d) / 90;
    const s = ex ? [0, 1, 0, -1, 0][k] : Math.sin(d * RAD), c = ex ? [1, 0, -1, 0, 1][k] : Math.cos(d * RAD);
    return { sen: s, cos: c, tg: c === 0 ? null : s / c, cotg: s === 0 ? null : c / s, sec: c === 0 ? null : 1 / c, cossec: s === 0 ? null : 1 / s, um: 1 }; };

  /* valores exatos dos seis, para múltiplos de 30° e de 45°: { id: { tex, txt } ou null } */
  T.hexExato = (g) => { const r = T.ref(g), B = {
      0: { sen: "0", cos: "1", tg: "0", cotg: null, sec: "1", cossec: null }, 30: { sen: "1/2", cos: "√3/2", tg: "√3/3", cotg: "√3", sec: "2√3/3", cossec: "2" },
      45: { sen: "√2/2", cos: "√2/2", tg: "1", cotg: "1", sec: "√2", cossec: "√2" }, 60: { sen: "√3/2", cos: "1/2", tg: "√3", cotg: "√3/3", sec: "2", cossec: "2√3/3" },
      90: { sen: "1", cos: "0", tg: null, cotg: "0", sec: null, cossec: "1" } }[r.ref]; if (!B) return null;
    const v = T.hexVal(g), o = {}, tx = (s) => { const m = s.match(/^(\d*)(√(\d))?(\/(\d))?$/), n = (m[1] || "") + (m[3] ? `\\sqrt{${m[3]}}` : ""); return m[5] ? `\\dfrac{${n}}{${m[5]}}` : n; };
    T.HEX.forEach((id) => { if (B[id] === null) { o[id] = null; return; } const neg = v[id] < 0; o[id] = { txt: (neg ? "−" : "") + B[id], tex: (neg ? "-" : "") + tx(B[id]) }; }); return o; };

  /* a regra que o hexágono dá para um vértice. tipo: "inv" (oposto), "viz" (produto dos vizinhos), "quo" (quociente, sentido horário),
     "quo2" (quociente, sentido anti-horário), "pit" (triângulo). Devolve os vértices usados, as arestas e os triângulos a acender, a identidade
     em TeX e conta(v), que calcula os dois lados com os seis valores v: { esq, dir, def }. */
  T.hexRegra = (id, tipo) => { const i = T.HEX.indexOf(id), X = (k) => T.HEX[((i + k) % 6 + 6) % 6], t = T.hexTex, par = (a, b) => [a, b];
    const todos = (v, ids) => ids.every((k) => v[k] !== null && v[k] !== undefined);
    if (tipo === "pit" || id === "um") { const tris = id === "um" ? T.HEXT : T.hexTri(id), tr = tris[0];
      return { tipo: "pit", id, usa: [...new Set(tris.flat())].filter((k) => k !== id), tris, arestas: tris.flatMap(([a, b, c]) => [par(a, b), par(b, c), par(a, c)]),
        tex: tris.map(([a, b, c]) => `${t(a, 2)} + ${t(b, 2)} = ${t(c, 2)}`.replace(/1\^2/g, "1").replace("1 = ", "1 = ")).join(" \\qquad "),
        conta: (v) => (todos(v, tr) ? { esq: v[tr[0]] ** 2 + v[tr[1]] ** 2, dir: v[tr[2]] ** 2, def: true } : { def: false, falta: tr.filter((k) => v[k] === null) }) }; }
    if (tipo === "inv") { const o = T.hexOp(id); return { tipo, id, usa: [o], tris: [], arestas: [par(id, "um"), par("um", o)], tex: `${t(id)} = \\dfrac{1}{${t(o)}}`,
      conta: (v) => (todos(v, [id, o]) && v[o] !== 0 ? { esq: v[id], dir: 1 / v[o], def: true } : { def: false, falta: [id, o].filter((k) => v[k] === null), zero: v[o] === 0 ? o : null }) }; }
    if (tipo === "viz") { const a = X(-1), b = X(1); return { tipo, id, usa: [a, b], tris: [], arestas: [par(a, id), par(id, b)], tex: `${t(id)} = ${t(a)} \\cdot ${t(b)}`,
      conta: (v) => (todos(v, [id, a, b]) ? { esq: v[id], dir: v[a] * v[b], def: true } : { def: false, falta: [id, a, b].filter((k) => v[k] === null) }) }; }
    const s = tipo === "quo2" ? -1 : 1, a = X(s), b = X(2 * s);
    return { tipo, id, usa: [a, b], tris: [], arestas: [par(id, a), par(a, b)], tex: `${t(id)} = \\dfrac{${t(a)}}{${t(b)}}`,
      conta: (v) => (todos(v, [id, a, b]) && v[b] !== 0 ? { esq: v[id], dir: v[a] / v[b], def: true } : { def: false, falta: [id, a, b].filter((k) => v[k] === null), zero: v[b] === 0 ? b : null }) }; };

  /* o desenho. o = { forte: id, acesos: [ids], arestas: [[a, b]], tris: [[a, b, c]], vals: { id: texto }, apag: [ids], clic, larg } */
  T.hexPos = (id) => (id === "um" ? [230, 160] : [230 + 128 * Math.cos(T.HEXF[id].ang * RAD), 160 - 128 * Math.sin(T.HEXF[id].ang * RAD)]);
  T.hexFig = (o, D) => { o = o || {}; const W = 460, H = 320, P = T.hexPos, f = (x) => +x.toFixed(1), ids = T.HEX.concat(["um"]), ac = o.acesos || [], ap = o.apag || [], comV = !!o.vals;
    const igual = (e, a, b) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a), forteA = (a, b) => (o.arestas || []).some((e) => igual(e, a, b));
    const lin = (a, b) => { const [x1, y1] = P(a), [x2, y2] = P(b), q = forteA(a, b); return `<line data-a="${a}-${b}"${q ? ' data-ac="1"' : ""} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" style="stroke:${q ? "var(--mod)" : "var(--line)"};stroke-width:${q ? 4 : 1.4};stroke-linecap:round"/>`; };
    let s = (o.tris || []).map((t) => `<polygon data-t="${t.join("-")}" points="${t.map((k) => P(k).map(f).join(",")).join(" ")}" style="fill:var(--mod);opacity:.2"/>`).join("");
    T.HEX.forEach((id, i) => { s += lin(id, T.HEX[(i + 1) % 6]) + lin(id, "um"); });
    ids.forEach((id) => { const [x, y] = P(id), um = id === "um", w = um ? 50 : comV ? 96 : 84, h = um ? 50 : comV ? 50 : 40, forte = o.forte === id, aceso = ac.includes(id), apag = ap.includes(id);
      const borda = forte ? "var(--warn)" : aceso ? "var(--mod)" : "var(--ink3)", nome = um ? "1" : id;
      s += `<g data-h="${id}"${forte ? ' data-forte="1"' : ""}${aceso ? ' data-ac="1"' : ""}${apag ? ' data-apag="1"' : ""} style="${o.clic ? "cursor:pointer;" : ""}${apag ? "opacity:.38" : ""}">` +
        `<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${w}" height="${h}" rx="${um ? 25 : 13}" style="fill:var(--card2);stroke:${borda};stroke-width:${forte || aceso ? 3 : 1.4}${apag ? ";stroke-dasharray:5 4" : ""}"/>` +
        `<text x="${f(x)}" y="${f(y + (comV && !um ? -4 : 6))}" text-anchor="middle" style="font-size:${um ? 20 : 16}px;font-weight:700;fill:${forte ? "var(--warn)" : aceso ? "var(--mod)" : "var(--ink)"}">${nome}</text>` +
        (comV && !um ? `<text data-val="${id}" x="${f(x)}" y="${f(y + 16)}" text-anchor="middle" style="font-size:12px;fill:var(--ink2)">${o.vals[id]}</text>` : "") + `</g>`; });
    return D ? D.svg(W, H, s, "hexágono trigonométrico") : `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${o.larg || W}px;display:block;margin:0 auto">${s}</svg>`; };

  /* expressões para simplificar. HEX_POOL: resultado em TeX → função dos seis valores. HEX_SIMP: [expressão em TeX, função, chave do resultado, nível] */
  const t = T.hexTex;
  T.HEX_POOL = { sen: [t("sen"), (v) => v.sen], cos: [t("cos"), (v) => v.cos], tg: [t("tg"), (v) => v.tg], cotg: [t("cotg"), (v) => v.cotg], sec: [t("sec"), (v) => v.sec], cossec: [t("cossec"), (v) => v.cossec],
    um: ["1", () => 1], sentg: [`${t("sen")} \\cdot ${t("tg")}`, (v) => v.sen * v.tg], coscotg: [`${t("cos")} \\cdot ${t("cotg")}`, (v) => v.cos * v.cotg], seccossec: [`${t("sec")} \\cdot ${t("cossec")}`, (v) => v.sec * v.cossec],
    sencos: [`${t("sen")} \\cdot ${t("cos")}`, (v) => v.sen * v.cos], sc2: [`${t("sec", 2)} \\cdot ${t("cossec", 2)}`, (v) => (v.sec * v.cossec) ** 2], tg2: [t("tg", 2), (v) => v.tg ** 2], cotg2: [t("cotg", 2), (v) => v.cotg ** 2] };
  T.HEX_SIMP = [
    [`\\left(1 - ${t("cos", 2)}\\right) \\cdot ${t("cossec")}`, (v) => (1 - v.cos ** 2) * v.cossec, "sen", 1],
    [`\\left(1 - ${t("sen", 2)}\\right) \\cdot ${t("sec")}`, (v) => (1 - v.sen ** 2) * v.sec, "cos", 1],
    [`\\left(${t("sec", 2)} - 1\\right) \\cdot ${t("cotg")}`, (v) => (v.sec ** 2 - 1) * v.cotg, "tg", 1],
    [`\\left(${t("cossec", 2)} - 1\\right) \\cdot ${t("tg")}`, (v) => (v.cossec ** 2 - 1) * v.tg, "cotg", 1],
    [`${t("tg")} \\cdot ${t("cos")} \\cdot ${t("cossec")}`, (v) => v.tg * v.cos * v.cossec, "um", 1],
    [`${t("sen")} \\cdot ${t("sec")} \\cdot ${t("cotg")}`, (v) => v.sen * v.sec * v.cotg, "um", 1],
    [`${t("sec")} - ${t("cos")}`, (v) => v.sec - v.cos, "sentg", 2],
    [`${t("cossec")} - ${t("sen")}`, (v) => v.cossec - v.sen, "coscotg", 2],
    [`${t("tg")} + ${t("cotg")}`, (v) => v.tg + v.cotg, "seccossec", 2],
    [`\\left(${t("sec")} - ${t("cos")}\\right)\\left(${t("cossec")} - ${t("sen")}\\right)`, (v) => (v.sec - v.cos) * (v.cossec - v.sen), "sencos", 2],
    [`${t("sec", 2)} + ${t("cossec", 2)}`, (v) => v.sec ** 2 + v.cossec ** 2, "sc2", 2],
    [`\\dfrac{1 + ${t("tg", 2)}}{1 + ${t("cotg", 2)}}`, (v) => (1 + v.tg ** 2) / (1 + v.cotg ** 2), "tg2", 2],
    [`\\left(${t("sec")} + ${t("tg")}\\right)\\left(${t("sec")} - ${t("tg")}\\right)`, (v) => (v.sec + v.tg) * (v.sec - v.tg), "um", 2],
  ];
  /* as alternativas erradas de uma expressão: resultados do mesmo conjunto que NÃO são iguais a ela (comparados em vários ângulos) */
  T.hexErradas = (i) => { const [, fe, certa] = T.HEX_SIMP[i], gs = [17, 73, 128, 201, 307]; return Object.keys(T.HEX_POOL).filter((k) => k !== certa && gs.some((g) => { const v = T.hexVal(g); return Math.abs(T.HEX_POOL[k][1](v) - fe(v)) > 1e-6; })); };

  const fmt = (x) => (x === null || x === undefined ? "não existe" : (Math.abs(x) < 5e-4 ? 0 : x).toFixed(3).replace(".", ",").replace("-", "−"));
  T.hexFmt = fmt;
  const REGRAS = [["inv", "inversa (oposto)"], ["viz", "produto dos vizinhos"], ["quo", "quociente (horário)"], ["quo2", "quociente (anti-horário)"], ["pit", "pitagórica (triângulo)"]];
  T.HEX_REGRAS = REGRAS;

  /* nome: "O hexágono ao vivo: gire θ e clique num vértice" · matéria: Matemática · tema: TG12 */
  SIM.tgHexagono = (el, F) => { let g = 30, v = "sen", regra = "viz";
    el.insertAdjacentHTML("beforeend", `<div style="padding:12px 16px 0"><div class="bts"><label style="font-size:13px;color:var(--ink2)">θ <input type="range" data-v="g" min="0" max="360" step="1" value="${g}" style="vertical-align:middle;width:260px"> <b data-r="g" style="color:var(--ink);display:inline-block;width:44px"></b></label>` +
      [30, 45, 60, 90, 180].map((x) => `<button class="bt peq" data-g="${x}">${x}°</button>`).join("") + `</div><div class="bts" style="margin-top:8px">` + REGRAS.map(([k, n]) => `<button class="bt peq" data-regra="${k}" aria-pressed="false">${n}</button>`).join("") + `</div></div>` +
      `<div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), nomeDe = (k) => (k === "um" ? "1" : k + " θ");
    const est = () => { const vals = T.hexVal(g), r = T.hexRegra(v, regra), c = r.conta(vals), apag = T.HEX.filter((k) => vals[k] === null);
      return { g, v, regra: r.tipo, usa: r.usa, tris: r.tris.map((x) => x.join("-")), arestas: r.arestas.map((x) => x.join("-")), vals, apag, def: c.def, esq: c.def ? c.esq : null, dir: c.def ? c.dir : null, falta: c.falta || [], zero: c.zero || null, tex: r.tex }; };
    const lado = (r, vals) => { const n = (k) => fmt(vals[k]); if (r.tipo === "pit") { const tr = r.tris[0]; return `(${n(tr[0])})² + (${n(tr[1])})² = ${fmt(vals[tr[0]] ** 2 + vals[tr[1]] ** 2)} e (${n(tr[2])})² = ${fmt(vals[tr[2]] ** 2)}`; }
      const [a, b] = r.usa; return r.tipo === "inv" ? `${n(r.id)} = 1 ÷ (${n(a)})` : r.tipo === "viz" ? `${n(r.id)} = (${n(a)}) × (${n(b)})` : `${n(r.id)} = (${n(a)}) ÷ (${n(b)})`; };
    const desenha = () => { const e = est(), r = T.hexRegra(v, regra), vals = e.vals, rot = {}; T.HEX.forEach((k) => { rot[k] = fmt(vals[k]); });
      q('[data-v="pal"]').innerHTML = T.hexFig({ forte: v, acesos: r.usa, arestas: r.arestas, tris: r.tris, vals: rot, apag: e.apag, clic: true });
      q('[data-r="g"]').textContent = g + "°"; q('[data-v="g"]').value = g; el.querySelectorAll("[data-regra]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.regra === e.regra)));
      const nomeR = REGRAS.find((x) => x[0] === e.regra)[1];
      q('[data-v="lt"]').innerHTML = `<div style="width:100%"><div>θ = <b>${g}°</b> · vértice: <b>${nomeDe(v)}</b> · regra: <b>${nomeR}</b></div><div style="margin-top:4px">${e.regra === "pit" && v === "um" ? "Os três triângulos de ponta para baixo. Conta do primeiro: " : ""}${e.def ? lado(r, vals) : "a conta não pode ser feita neste ângulo"}</div></div>`;
      const exp = { inv: `Opostos pelo centro são inversos: ${nomeDe(v)} = 1 ÷ ${nomeDe(r.usa[0])}.`, viz: `Cada função é o produto das duas vizinhas: ${nomeDe(v)} = ${nomeDe(r.usa[0])} × ${nomeDe(r.usa[1])}.`,
        quo: `Andando no sentido horário: ${nomeDe(v)} = ${nomeDe(r.usa[0])} ÷ ${nomeDe(r.usa[1])}.`, quo2: `Andando no sentido anti-horário: ${nomeDe(v)} = ${nomeDe(r.usa[0])} ÷ ${nomeDe(r.usa[1])}.`,
        pit: "Em cada triângulo de ponta para baixo, o quadrado de cima à esquerda mais o quadrado de cima à direita dá o quadrado de baixo." }[e.regra];
      const av = e.apag.length ? ` Em ${g}°, ${e.apag.map((k) => k).join(" e ")} não exist${e.apag.length > 1 ? "em" : "e"} (${vals.cos === 0 ? "cos θ = 0" : "sen θ = 0"}): ${e.apag.length > 1 ? "esses vértices ficam apagados" : "esse vértice fica apagado"}.` : "";
      const nd = e.def ? "" : e.falta.length ? " Esta regra usa um vértice apagado: aqui ela não vale." : e.zero ? ` Esta regra dividiria por ${e.zero} θ = 0: aqui ela não vale, embora ${nomeDe(v)} exista.` : "";
      q('[data-v="st"]').textContent = exp + av + nd; };
    const poe = (o) => { if (o.g !== undefined) g = Math.max(0, Math.min(360, Math.round(o.g))); if (o.v !== undefined) v = o.v; if (o.regra !== undefined) regra = o.regra; if (v === "um") regra = "pit"; desenha(); };
    q('[data-v="g"]').addEventListener("input", (ev) => poe({ g: +ev.target.value }));
    el.addEventListener("click", (ev) => { const bg = ev.target.closest("[data-g]"), br = ev.target.closest("[data-regra]"), h = ev.target.closest("[data-h]");
      if (bg) poe({ g: +bg.dataset.g }); else if (br) { if (v === "um" && br.dataset.regra !== "pit") v = "sen"; poe({ regra: br.dataset.regra }); }
      else if (h) { const id = h.dataset.h; if (id === "um") poe({ v: "um", regra: "pit" }); else if (id === v) { const i = REGRAS.findIndex((x) => x[0] === regra); poe({ regra: REGRAS[(i + 1) % REGRAS.length][0] }); } else { if (v === "um") regra = "viz"; poe({ v: id }); } } });
    desenha(); SIM.tgHexagono._ult = { poe, est }; };
})();
