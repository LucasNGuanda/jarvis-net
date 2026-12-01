/* Sânscrito · laboratórios da aba Leitura além do leitor: vocabulário medido, da forma ao verbete, ordem alfabética e comparação de traduções.
   Nada de dado novo aqui. Acrescenta ao núcleo SIM.sa:
     vocab(versos)        as palavras do banco que o leitor acha nos versos dados, com a contagem (um trecho conta para cada palavra que alguma leitura
                          possível dele cita: é contagem de leituras POSSÍVEIS, dita na tela);
     defDe(lema)          o que o site sabe da palavra (classe, tradução do site, definição do dicionário quando o banco a guarda);
     letrasDe(palavra)    a palavra cortada nas letras da tabela de ordem da fonte (kh, gh… e ai, au contam como uma letra);
     ordemCmp(a, b)       compara duas palavras pela ordem das letras da tabela bārākhaḍī da Wikipedia (vogais antes das consoantes);
     trads(ref)           as traduções disponíveis de um verso: Besant (por verso, numerada), Arnold (trecho cortado pelo site) e a do site. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.sa, S = () => SIM.SA, G = () => SIM.GITA, DEVA = Z.DEVA;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctr}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const rng = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  Z.vocab = (versos) => { const m = new Map(); versos.forEach((v) => Z.leVerso(v.iast).flat().forEach((x) => { const vistos = new Set(); x.sols.forEach((s) => s.partes.forEach((p) => p.leituras.forEach((o) => { if (o.classe === "tema") return; const k = o.classe + "|" + o.lema; if (vistos.has(k)) return; vistos.add(k); if (!m.has(k)) m.set(k, { classe: o.classe, lema: o.lema, pt: o.pt || "", n: 0, refs: [], formas: [] }); const e = m.get(k); e.n++; if (!e.refs.includes(v.ref)) e.refs.push(v.ref); if (!e.formas.includes(p.w)) e.formas.push(p.w); }))); }));
    return [...m.values()].sort((a, b) => b.n - a.n || a.lema.localeCompare(b.lema)); };
  Z.defDe = (lema) => { const D = S(), i = (D.IND || []).find((x) => x.iast === lema), d = D.DECL.concat(D.DECL2 || []).find((x) => x.iast === lema), v = (D.VERB || []).concat(D.VERB2 || []).find((x) => x.iast === lema), p = (D.PRON || []).concat(D.PP || []).find((x) => x.iast === lema);
    if (i) return { d: i.d, classe: i.classe, pt: i.pt, def: i.def, proc: i.iast }; if (d) return { d: d.d, classe: `substantivo ${Z.GENX ? Z.GENX[d.gen] || "" : ""}, tema em -${d.tema}`, pt: d.pt, def: d.def || "", proc: d.iast };
    if (v) return { d: v.d, classe: `verbo da classe ${v.classe}`, pt: v.pt, def: "", proc: "√" + v.raiz.iast }; if (p) return { d: p.d, classe: p.raiz ? "particípio passado de √" + p.raiz.iast : "pronome", pt: p.pt, def: p.def || "", proc: p.raiz ? "√" + p.raiz.iast : p.iast }; return null; };
  const ORD = () => { const o = G().ordem, vs = o.vogais.filter((v) => !/[ṃḥ]/.test(v)), l = vs.concat(o.cons); return { lista: l, pos: new Map(l.map((x, i) => [x, i])), porTam: l.slice().sort((a, b) => b.length - a.length) }; };
  Z.letrasDe = (w) => { const O = ORD(), out = []; let i = 0; w = String(w); while (i < w.length) { const l = O.porTam.find((x) => w.startsWith(x, i)); if (!l) return null; out.push(l); i += l.length; } return out; };
  Z.ordemCmp = (a, b) => { const O = ORD(), A = Z.letrasDe(a), B = Z.letrasDe(b); if (!A || !B) return null; for (let i = 0; i < Math.min(A.length, B.length); i++) { const d = O.pos.get(A[i]) - O.pos.get(B[i]); if (d) return { r: Math.sign(d), i, la: A[i], lb: B[i] }; } return { r: Math.sign(A.length - B.length), i: Math.min(A.length, B.length), la: A[Math.min(A.length, B.length)] || "(fim)", lb: B[Math.min(A.length, B.length)] || "(fim)" }; };
  Z.lemasOrdem = () => { const D = S(); return [...new Set(D.DECL.concat(D.DECL2 || []).map((x) => x.iast).concat((D.VERB || []).map((x) => x.raiz.iast), (D.IND || []).map((x) => x.iast), (D.PP || []).map((x) => x.iast)))].filter((w) => Z.letrasDe(w) && w.length > 1); };
  Z.trads = (ref) => { const m = /(\d+)\.(\d+)/.exec(ref), v = m && Z.gitaVerso(m[1], m[2]), a = m && G().arnold[m[1] + "." + m[2]]; return v ? { v, besant: v.en, arnold: a ? a.en : null, pt: v.pt } : null; };
  Z._lab = { vis, base, rng };

  /* nome: "Da forma ao verbete: o que procurar no dicionário" · matéria: Sânscrito · tema: SL01 */
  SIM.saDicForma = (el, F, op = {}) => { el.insertAdjacentHTML("beforeend", `<div style="display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:6px 0"><input data-v="in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="uma forma em letras latinas (IAST)" style="font:600 18px var(--f-text);padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);width:min(420px,90%)"></div><div data-v="tec" style="display:flex;justify-content:center"></div><div class="bts escolha" style="flex-wrap:wrap;gap:4px;justify-content:center;margin-top:6px">exemplos: ${(op.exemplos || []).map((w) => `<button class="bt peq" data-e="${w}">${w}</button>`).join("")}</div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"); let txt = (op.exemplos || [""])[0];
    const sols = () => (txt ? Z.cortaTrecho(Z.norm ? txt.trim().toLowerCase() : txt.trim(), "") : []);
    const est = () => { const s = sols(); return { texto: txt, n: s.length, cortes: s.map((x) => x.partes.map((p) => p.w).join("+")).join("|"), lemas: [...new Set(s.flatMap((x) => x.partes.flatMap((p) => p.leituras.map((o) => o.lema))))].join(",") }; };
    const desenha = () => { const s = sols(); if (inp.value !== txt) inp.value = txt;
      q("[data-v=pal]").innerHTML = txt ? `<div lang="sa" style="font:600 34px/1.5 ${DEVA}">${Z.deva(txt.trim().toLowerCase().replace(/'/g, ""))}</div><div style="font:600 18px var(--f-text)">${txt}</div>` : `<div style="color:var(--ink3)">escreva uma forma</div>`;
      q("[data-v=lt]").innerHTML = vis("leituras nas tabelas do site", s.length ? s.reduce((n, x) => n + x.partes.reduce((k, p) => k * p.leituras.length, 1), 0) : 0) + vis("cortes possíveis", s.length);
      q("[data-v=st]").innerHTML = !txt ? "Escreva uma forma tirada de um texto, como ela aparece (com o sandhi)." : s.length ? `<ul style="margin:6px 0;text-align:left">${s.slice(0, 6).map((x) => `<li>${x.partes.length > 1 ? `<b>${x.partes.map((p) => p.w).join(" + ")}</b>: ` : ""}${x.partes.map((p) => p.leituras.slice(0, 3).map((o) => { const d = Z.defDe(o.lema); return `${x.partes.length > 1 ? `<i>${p.w}</i> = ` : ""}${Z.descrLeitura(o)} → procurar <b>${d ? d.proc : o.lema}</b>`; }).join("; ou ")).join(" · ")}</li>`).join("")}</ul><span style="color:var(--ink3)">São as leituras que as tabelas do site permitem; ele não escolhe entre elas.</span>` : `<b>${txt}</b>: sem leitura nas tabelas do site. Isso não quer dizer que a forma não exista: o banco tem poucas dezenas de palavras.`; };
    const poe = (o) => { if (o.texto !== undefined) txt = String(o.texto); desenha(); };
    inp.addEventListener("input", () => { txt = inp.value; desenha(); }); Z.teclado(inp, q("[data-v=tec]")); el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ texto: b.dataset.e })));
    SIM.saDicForma._ult = { poe, est }; desenha(); };
})();
