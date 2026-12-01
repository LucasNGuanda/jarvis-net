/* Sânscrito · o leitor (aba Leitura, SL01 em diante).
   Não traz dado novo: procura cada palavra de um texto em TODAS as tabelas do site (substantivos, pronomes, particípios passados, verbos, numerais,
   indeclináveis) e devolve as leituras possíveis. Não escolhe o sentido e não inventa: o que não está nas tabelas fica "sem leitura nas tabelas do site".
   Acrescenta ao núcleo SIM.sa:
     indiceFormas()         mapa forma (IAST, de antes de pausa) → leituras, montado uma vez com tudo o que o site tem;
     candFinais(w, som)     as formas de antes de pausa que podem estar por trás de w antes do som seguinte (desfaz o sandhi do final: tabelas do SG03;
                            y, v ← i, u antes de vogal; ṃ ← m; -o ← -as; apóstrofo inicial ← a);
     reconhece(w, som)      leituras de uma palavra;
     cortaTrecho(t, som)    um trecho escrito junto (o texto impresso emenda as palavras): tenta inteiro e, se não der, corta em 2 ou 3 partes que as
                            tabelas reconheçam, desfazendo também a fusão de vogais do SG02. São PROPOSTAS do site, listadas todas, sem afirmar a certa;
     leVerso(linhas)        as palavras de um verso com as leituras; cobertura(linhas) = quantos trechos têm alguma leitura.
   A cobertura é medida e mostrada: com poucas dezenas de palavras no banco, a maior parte de um verso fica sem leitura, e a tela diz isso.
   Laboratórios: SIM.saLeitorVerso (um verso: texto, leitura, pādas e escansão, tradução da fonte e do site, palavras reconhecidas). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const ehV = (c) => "aāiīuūṛṝeo".includes((c || "x")[0]);
  let IDX = null;
  Z.indiceFormas = () => { if (IDX) return IDX; IDX = new Map(); const D = S(), poe = (f, o) => { if (!f) return; if (!IDX.has(f)) IDX.set(f, []); const l = IDX.get(f); if (!l.some((x) => x.classe === o.classe && x.lema === o.lema && x.casa === o.casa)) l.push(o); };
    D.DECL.concat(D.DECL2 || []).forEach((L) => { D.CASOS.forEach((c) => [0, 1, 2].forEach((k) => (L.casos[c.id][k] || []).forEach((f) => poe(f.iast, { classe: "substantivo", lema: L.iast, pt: L.pt, casa: `${c.pt} ${Z.NUM[k][1]}`, gen: L.gen })))); poe(L.tema === "an" ? L.iast.slice(0, -1) : L.iast, { classe: "tema", lema: L.iast, pt: L.pt, casa: "tema sem terminação (primeira parte de composto)" }); });
    (D.PRON || []).concat(D.PP || []).forEach((P) => { Object.keys(P.gens).forEach((g) => Object.keys(P.gens[g]).forEach((c) => P.gens[g][c].forEach((col, k) => col.forEach((f) => poe(f.iast, { classe: P.raiz ? "particípio passado" : "pronome", lema: P.iast, pt: P.pt, casa: `${Z.caso(c).pt} ${Z.NUM[k][1]}${g === "x" ? "" : " " + Z.GENX[g]}` }))))); if (P.encl) Z.encl(P).forEach((e) => poe(e.f.iast, { classe: "pronome", lema: P.iast, pt: P.pt, casa: `forma enclítica (${e.caso === "acc" ? "acusativo" : "dativo e genitivo"}) ${Z.NUM[e.ni][1]}` })); if (P.raiz) poe(P.iast, { classe: "tema", lema: P.iast, pt: P.pt, casa: "tema do particípio (em composto)" }); });
    (D.VERB || []).concat(D.VERB2 || []).forEach((V) => Object.keys(V.t).forEach((t) => Object.keys(V.t[t]).forEach((voz) => Object.keys(V.t[t][voz]).forEach((pe) => V.t[t][voz][pe].forEach((col, k) => col.forEach((f) => poe(f.iast, { classe: "verbo", lema: V.iast, pt: V.pt, casa: `${Z.PESN[pe]} do ${Z.NUM[k][1]}, ${Z.TEMPO[t]}${voz === "mid" ? ", voz média" : ""}`, raiz: V.raiz.iast })))))));
    if (D.NUM) { ["tri", "catur"].forEach((nome) => ["m", "n", "f"].forEach((g) => Object.entries(D.NUM.tc[nome][g]).forEach(([c, f]) => poe(f, { classe: "numeral", lema: nome, pt: nome === "tri" ? "três" : "quatro", casa: `${Z.caso(c).pt} plural ${Z.GENX[g]}` })))); D.NUM.dic.forEach((X) => Object.keys(X.gens).forEach((g) => Object.keys(X.gens[g]).forEach((c) => X.gens[g][c].forEach((col, k) => col.forEach((f) => poe(f.iast, { classe: "numeral", lema: X.iast, pt: String(X.n), casa: `${Z.caso(c).pt} ${X.cols[k]}${g === "x" ? "" : " " + Z.GENX[g]}` })))))); }
    if (D.INDECL) { D.INDECL.conj.forEach((x) => x.palavras.filter((w) => /^[^ .-]+$/.test(w)).forEach((w) => poe(w, { classe: "indeclinável", lema: w, pt: "", casa: "conjunção: " + x.pt }))); D.INDECL.misc.forEach((w) => poe(w, { classe: "indeclinável", lema: w, pt: "", casa: "nome de uma forma só" })); D.INDECL.interj.forEach((x) => x.palavras.forEach((w) => poe(w, { classe: "indeclinável", lema: w, pt: "", casa: "interjeição: " + x.pt }))); poe("sma", { classe: "indeclinável", lema: "sma", pt: "", casa: "partícula" }); }
    (D.IND || []).forEach((x) => [x.iast, x.iast.replace(/[sr]$/, "ḥ"), x.iast.replace(/d$/, "t")].forEach((f) => poe(f, { classe: "indeclinável", lema: x.iast, pt: x.pt, casa: x.classe })));
    return IDX; };
  Z.zeraIndice = () => { IDX = null; };
  /* as formas de antes de pausa que podem estar por trás de w, antes do som seguinte */
  Z.candFinais = (w, som) => { w = String(w); if (w.startsWith("'")) w = "a" + w.slice(1); if (w.startsWith("cch")) w = w.slice(1); const c = [w], poe = (x) => { if (x && !c.includes(x)) c.push(x); };
    if (/[yv]$/.test(w) && !ehV(w[w.length - 2]) && ehV(som)) (w.endsWith("y") ? ["i", "ī"] : ["u", "ū"]).forEach((v) => poe(w.slice(0, -1) + v));
    if (Z.origens) Z.origens(w, som || "pausa").forEach((o) => poe(o.de));
    if (w.endsWith("ṃ")) poe(w.slice(0, -1) + "m");
    if (w.endsWith("o")) poe(w.slice(0, -1) + "as");
    /* -a final antes de vogal que não é a: pode ser -as (indras + iti → indra iti) ou -e (SG02); -ā antes de sonora: -ās */
    if (w.endsWith("a") && ehV(som) && (som || "")[0] !== "a") { poe(w + "s"); poe(w.slice(0, -1) + "e"); }
    if (w.endsWith("ā")) poe(w + "s");
    c.slice().forEach((x) => { if (/[sr]$/.test(x)) poe(x.slice(0, -1) + "ḥ"); if (x.endsWith("d")) poe(x.slice(0, -1) + "t"); if (x.endsWith("t")) poe(x.slice(0, -1) + "d"); });
    return c; };
  Z.reconhece = (w, som) => { const I = Z.indiceFormas(), out = []; Z.candFinais(w, som).forEach((c) => (I.get(c) || []).forEach((o) => { if (!out.some((x) => x.classe === o.classe && x.lema === o.lema && x.casa === o.casa)) out.push({ ...o, de: c }); })); return out; };
  /* fusão de vogais (SG02) ao contrário: que pares (fim da 1ª, começo da 2ª) dão cada vogal */
  let REV = null;
  const revVogais = () => { if (REV) return REV; REV = {}; Z.VG.forEach((x) => Z.VG.forEach((y) => { const r = Z.sandhiV("k" + x, y + "t", "palavras"); if (!r) return; const m = /^k([^ ']+)t$/.exec(r.res); if (m && Z.msons(m[1]).length === 1) (REV[m[1]] = REV[m[1]] || []).push([x, y]); })); return REV; };
  const curto = (w) => Z.msons(w).length < 2;
  const leiturasDe = (w, som, soTemaNao) => { const r = Z.reconhece(w, som).filter((x) => !soTemaNao || x.classe !== "tema"); return curto(w) ? r.filter((x) => x.classe === "indeclinável" || x.classe === "pronome") : r; };
  /* corta um trecho escrito junto em partes reconhecidas. Devolve [{ partes: [{ w, leituras }] }], as mais curtas primeiro (no máximo 6) */
  Z.cortaTrecho = (t, som, prof = 2) => { t = String(t); const inteiro = leiturasDe(t, som, true); if (inteiro.length) return [{ partes: [{ w: t, leituras: inteiro }] }]; if (prof <= 0) return [];
    const s = Z.msons(t), R = revVogais(), out = [], vistos = new Set(), tenta = (L, Rr) => { if (!L || !Rr || curto(L) && !Z.indiceFormas().has(L)) return; const chave = L + "|" + Rr; if (vistos.has(chave)) return; vistos.add(chave); const la = leiturasDe(L, Z.somIni(Rr)); if (!la.length) return; Z.cortaTrecho(Rr, som, prof - 1).forEach((sol) => out.push({ partes: [{ w: L, leituras: la }].concat(sol.partes) })); };
    const temApo = t.indexOf("'");
    for (let i = 1; i < s.length; i++) { const L = s.slice(0, i).join(""), Rr = s.slice(i).join("");
      if (!(ehV(s[i - 1]) && ehV(s[i]))) tenta(L, Rr);
      if (ehV(s[i]) && R[s[i]]) R[s[i]].forEach(([x, y]) => tenta(s.slice(0, i).join("") + x, y + s.slice(i + 1).join("")));
      if (ehV(s[i - 1]) && s[i - 1] === "o" && temApo >= 0) tenta(L, "a" + Rr); }
    out.sort((a, b) => a.partes.length - b.partes.length); return out.slice(0, 6); };
  /* um verso (linhas em IAST): cada trecho separado por espaço, com as soluções. O som seguinte é o primeiro do trecho seguinte da mesma linha */
  Z.leVerso = (linhas) => linhas.map((l) => { const ts = String(l).replace(/[|।॥]/g, " ").split(/\s+/).filter(Boolean); return ts.map((t, i) => { const limpo = t.replace(/[-]/g, ""), sols = Z.cortaTrecho(limpo, ts[i + 1] ? Z.somIni(ts[i + 1]) : "pausa"); return { t, sols }; }); });
  Z.cobertura = (linhas) => { const v = Z.leVerso(linhas).flat(); return { lidos: v.filter((x) => x.sols.length).length, total: v.length }; };
  /* pādas de um verso e o metro pelo número de sílabas por pāda (tabela de metros da fonte do SG15) */
  /* pādas de um verso pelo número de sílabas: cada linha é um meio verso; escande-se a linha inteira (as palavras se emendam também entre os pādas)
     e corta-se ao meio. O metro sai do número de sílabas por pāda (tabela de metros da fonte do SG15) */
  Z.metroDe = (linhas) => { const marcas = [], ns = []; linhas.forEach((l) => { const E = Z.escande(l), n = E.length, m = E.map((x) => x.peso).join(""); if (n % 2 === 0 && [8, 11, 12].includes(n / 2)) { marcas.push(m.slice(0, n / 2), m.slice(n / 2)); ns.push(n / 2, n / 2); } else { marcas.push(m); ns.push(n); } });
    const nome = ns.length === 4 && ns.every((n) => n === 8) ? "anuṣṭubh (śloka): 4 pādas de 8 sílabas" : ns.length === 4 && ns.every((n) => n === 11) ? "triṣṭubh: 4 pādas de 11 sílabas" : ns.length === 4 && ns.every((n) => n === 12) ? "jagatī: 4 pādas de 12 sílabas" : null; return { marcas, ns, nome }; };
  const descr = (o) => `${o.classe === "tema" ? "tema de" : o.classe} <i>${o.lema}</i>${o.pt ? ` (${o.pt})` : ""}: ${o.casa}`;
  Z.descrLeitura = descr;

  /* nome: "O leitor: um verso, palavra por palavra" · matéria: Sânscrito · tema: SL01, SL02, SL03, SL04, SL05, SL06, SL07 */
  SIM.saLeitorVerso = (el, F, op = {}) => { const VS = op.versos || []; let iv = 0, it = -1;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">verso: ${VS.map((v, i) => `<button class="bt peq" data-p="${i}">${v.ref}</button>`).join("")}</div>`);
    const flat = (v) => Z.leVerso(v.iast).flat();
    const est = () => { const v = VS[iv], L = flat(v), M = Z.metroDe(v.iast), c = Z.cobertura(v.iast); return { ref: v.ref, trechos: L.length, lidos: c.lidos, metro: M.nome, ns: M.ns.join(), sel: it, selT: it >= 0 ? L[it].t : null, selSols: it >= 0 ? L[it].sols.map((s) => s.partes.map((p) => p.w).join("+")).join("|") : null, temPt: !!v.pt }; };
    const desenha = () => { const v = VS[iv], L = flat(v), M = Z.metroDe(v.iast), c = Z.cobertura(v.iast); el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.p === iv));
      let k = 0; const linhasBt = Z.leVerso(v.iast).map((ln) => `<div style="margin:4px 0">${ln.map((x) => { const i = k++; return `<button class="bt peq" data-w="${i}" aria-pressed="${i === it}" style="margin:2px;font-size:16px;${x.sols.length ? "border-color:var(--mSA)" : "opacity:.75"}">${x.t}</button>`; }).join("")}</div>`).join("");
      const esc = M.marcas.map((m) => Z.marcasTxt(m));
      q("[data-v=pal]").innerHTML = `${v.fala ? `<div style="font-size:13px;color:var(--ink2)">${v.fala}</div>` : ""}<div lang="sa" style="font:500 25px/1.7 ${DEVA}">${v.sa.join("<br>")}</div><div style="margin:6px 0 2px;font-size:13px;color:var(--ink3)">leitura (do transliterador do site); trechos com contorno colorido têm leitura nas tabelas:</div>${linhasBt}<div style="margin-top:8px;font-size:13.5px;color:var(--ink2)">${esc.map((e, i) => `pāda ${i + 1}: <span style="letter-spacing:2px;font-weight:700">${e}</span> (${M.ns[i]})`).join(" · ")}</div>`;
      el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => poe({ trecho: +b.dataset.w })));
      q("[data-v=lt]").innerHTML = vis("metro, pelo número de sílabas", M.nome || `não reconhecido (${M.ns.join(", ")})`) + vis("trechos com leitura", `${c.lidos} de ${c.total}`) + vis("trecho escolhido", it >= 0 ? L[it].t : "clique num trecho");
      const X = it >= 0 ? L[it] : null;
      q("[data-v=st]").innerHTML = (X ? (X.sols.length ? `<b>${X.t}</b>: ${X.sols.length > 1 ? `as tabelas do site permitem ${X.sols.length} leituras (o site não escolhe)` : "leitura pelas tabelas do site"}:<ul style="margin:6px 0">${X.sols.map((s) => `<li>${s.partes.length > 1 ? `<b>${s.partes.map((p) => p.w).join(" + ")}</b>: ` : ""}${s.partes.map((p) => `${s.partes.length > 1 ? `<i>${p.w}</i> = ` : ""}${p.leituras.slice(0, 3).map(descr).join("; ou ")}${p.leituras.length > 3 ? `; e mais ${p.leituras.length - 3}` : ""}`).join(" · ")}</li>`).join("")}</ul>` : `<b>${X.t}</b>: sem leitura nas tabelas do site. A palavra (ou alguma das partes dela) não está no banco. `) : "") + `<b>Tradução da fonte</b> (${v.trad || "inglês"}): "${v.en}"${v.pt ? ` <b>Do site, feita da inglesa:</b> ${v.pt}` : " <span style=\"color:var(--ink3)\">(o site não traduziu este verso para o português)</span>"}`; };
    const poe = (o) => { if (o.verso !== undefined) { const i = typeof o.verso === "number" ? o.verso : VS.findIndex((v) => v.ref === o.verso); if (i >= 0) { iv = i; it = -1; } } if (o.trecho !== undefined) it = Math.max(-1, Math.min(flat(VS[iv]).length - 1, +o.trecho)); desenha(); };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ verso: +b.dataset.p })));
    SIM.saLeitorVerso._ult = { poe, est }; desenha(); };
})();
