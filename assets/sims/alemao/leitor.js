/* Alemão · aba Leitura: o leitor de textos (DL01 a DL08).
   O leitor NÃO traz dado novo e NÃO traduz: procura cada palavra de uma frase nas tabelas que o site já tem (substantivos com os quatro casos,
   verbos com presente, Präteritum, Konjunktiv I e II, imperativo e particípios, adjetivos nas três declinações, artigos e determinantes,
   pronomes, preposições e contrações, conectores, numerais, dias e meses, palavras com da-/wo-, vocabulário da aba Leitura e as palavrinhas
   sem tabela) e diz de que palavra aquela forma PODE ser e em que casa da tabela ela aparece. Forma igual em duas tabelas aparece com as duas
   leituras: o leitor não escolhe. Palavra fora das tabelas aparece como "sem leitura nas tabelas do site".
   A cobertura (Z.leCobertura) é calculada na hora, palavra por palavra. A maiúscula conta: "Sie" e "sie" são entradas diferentes, e a
   primeira palavra de uma frase é procurada também com minúscula (dito na tela). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE;
  const CASO = { nom: "nominativo", acc: "acusativo", dat: "dativo", gen: "genitivo" }, CS = ["nom", "acc", "dat", "gen"];
  const COL = ["masculino", "feminino", "neutro", "plural"], PES = ["ich", "du", "er, sie, es", "wir", "ihr", "sie, Sie"];
  const TEMPO = { pres: "presente", pret: "Präteritum", sub1: "Konjunktiv I", sub2: "Konjunktiv II" };
  Z.LE_CASO = CASO; Z.LE_TEMPO = Object.assign({ inf: "infinitivo", imp: "imperativo", part2: "particípio II" }, TEMPO);
  const junta = (l) => (l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]);
  const formas = (s) => String(s || "").split(/,\s*/).map((x) => x.replace(/\d+$/, "").trim()).filter(Boolean);
  let IDX = null;

  // bancos de substantivos e de verbos: todos os que os temas criaram (os de cada tema ficam separados para as medidas não mudarem)
  Z.leNomes = () => { const D = DE(), o = {}; ["PAL", "NOM", "NOM2", "NOM3", "NOM4", "NOM5", "NOM6", "NOM7", "NOM8", "NOML"].forEach((k) => Object.keys(D[k] || {}).forEach((w) => { const p = D[k][w]; if (p && p.cl === "substantivo" && !o[w]) o[w] = p; })); return o; };
  Z.leVerbos = () => { const D = DE(), o = {}; ["VERB", "VERB2", "VERB3", "VERB4", "VERB5", "VERB6", "VERB7", "VERB8", "VERB9", "VERB10", "VERBL"].forEach((k) => Object.keys(D[k] || {}).forEach((w) => { if (!o[w]) o[w] = D[k][w]; })); return o; };

  Z.leIndice = () => { if (IDX) return IDX; const D = DE(), M = new Map();
    const poe = (f, lema, cl, pt, como, k) => { if (!f) return; const l = M.get(f) || []; let e = l.find((x) => x.lema === lema && x.cl === cl); if (!e) { e = { lema, cl, pt: pt || "", como: [], casos: [], tempos: [] }; l.push(e); M.set(f, l); } if (como && !e.como.includes(como)) e.como.push(como);
      if (k && k.c && !e.casos.includes(k.c)) e.casos.push(k.c); if (k && k.t && !e.tempos.includes(k.t)) e.tempos.push(k.t); if (k && k.sep) e.sep = k.sep; if (k && k.part) e.part = true; };
    // substantivos: as oito casas da tabela do dicionário
    const NS = Z.leNomes(); Object.keys(NS).forEach((w) => { const p = NS[w]; if (!p.decl) { poe(w, w, "substantivo", p.pt, "forma do dicionário"); (p.pl || []).forEach((f) => poe(f, w, "substantivo", p.pt, "plural")); return; }
      CS.forEach((c) => [0, 1].forEach((n) => formas((p.decl[c] || [])[n]).forEach((f) => poe(f, w, "substantivo", p.pt, CASO[c] + (n ? " do plural" : " do singular"), { c })))); });
    ((D.NUMS || {}).tempo || []).forEach((x) => { if (x.cl === "substantivo") { poe(x.w, x.w, "substantivo", x.pt, "forma do dicionário"); (x.pl || []).forEach((f) => poe(f, x.w, "substantivo", x.pt, "plural")); } else poe(x.w, x.w, x.cl, x.pt, ""); });
    ["dias", "meses"].forEach((k) => ((D.NUMS || {})[k] || []).forEach((x) => { poe(x.w, x.w, "substantivo", x.pt, "forma do dicionário"); (x.gen || []).forEach((f) => poe(f, x.w, "substantivo", x.pt, "genitivo do singular")); }));
    // verbos: infinitivo, quatro tempos simples, imperativo e particípios; o separável aparece inteiro (subordinada, particípio) e em duas partes
    const VS = Z.leVerbos(); Object.keys(VS).forEach((w) => { const v = VS[w], pt = v.pt; poe(w, w, "verbo", pt, "infinitivo", { t: "inf" });
      ["pres", "pret", "sub1", "sub2"].forEach((t) => (v[t] || []).forEach((casa, i) => (casa || []).forEach((f) => { const ps = f.split(" "); poe(ps[0], w, "verbo", pt, TEMPO[t] + ", " + PES[i] + (ps.length > 1 ? " (a partícula " + ps.slice(1).join(" ") + " vai para o fim)" : ""), { t, sep: ps.length > 1 ? ps.slice(1).join(" ") : null }); })));
      if (v.sep && v.dep) v.dep.forEach((casa, i) => (casa || []).forEach((f) => poe(f, w, "verbo", pt, "presente, " + PES[i] + " (forma junta, de oração subordinada)", { t: "pres" })));
      if (v.imp) { (v.imp.s || []).forEach((f) => poe(f.split(" ")[0], w, "verbo", pt, "imperativo, du", { t: "imp", sep: f.split(" ")[1] || null })); (v.imp.p || []).forEach((f) => poe(f.split(" ")[0], w, "verbo", pt, "imperativo, ihr", { t: "imp", sep: f.split(" ")[1] || null })); }
      (v.part2 || []).forEach((f) => poe(f, w, "verbo", pt, "particípio II", { t: "part2" })); (v.part1 || []).forEach((f) => poe(f, w, "verbo", pt, "particípio I")); (v.zu || []).forEach((f) => poe(f, w, "verbo", pt, "infinitivo com zu"));
      if (v.sep && v.pre) poe(v.pre, w, "partícula de verbo separável", pt, "a partícula de " + w, { part: true }); });
    // adjetivos: forma do dicionário, as formas declinadas, comparativo e superlativo
    Object.keys(D.ADJ || {}).forEach((w) => { const a = D.ADJ[w]; poe(w, w, "adjetivo", a.pt, "forma do dicionário (sem terminação)");
      const fs = new Set(); Object.values(a.t || {}).forEach((t) => CS.forEach((c) => (t[c] || []).forEach((f) => f && fs.add(f)))); fs.forEach((f) => poe(f, w, "adjetivo", a.pt, "forma declinada (terminação -" + (f.length > w.length ? f.slice(w.length) : f.slice(-2)) + ")"));
      (a.comp || []).forEach((f) => poe(f, w, "adjetivo", a.pt, "comparativo")); (a.sup || []).forEach((f) => poe(f.split(" ").pop(), w, "adjetivo", a.pt, "superlativo (" + f + ")")); });
    Object.keys(D.PAL || {}).forEach((w) => { const p = D.PAL[w]; if (p.cl !== "substantivo" && !(p.cl === "adjetivo" && (D.ADJ || {})[w]) && !(p.cl === "verbo" && VS[w])) poe(w, w, p.cl, p.pt, ""); });
    // artigos, determinantes e o Ihr de cortesia: caso e coluna
    const tabela = (w, t, cl, pt) => { const m = {}; CS.forEach((c) => (t[c] || []).forEach((f, i) => formas(f).forEach((g) => { (m[g] = m[g] || []).push([CASO[c] + " " + COL[i], c]); }))); Object.keys(m).forEach((f) => m[f].forEach((x) => poe(f, w, cl, pt, x[0], { c: x[1] }))); };
    Object.keys(D.DET || {}).forEach((w) => { const d = D.DET[w]; tabela(w, d.t, d.tipo === "def" || d.tipo === "indef" ? "artigo" : "determinante", d.pt); });
    if ((D.PRONS || {}).ihr) tabela("Ihr", D.PRONS.ihr.t, "determinante", "seu, sua (do senhor, da senhora)");
    // pronomes
    const P = (D.CASOS || {}).pron; if (P) CS.forEach((c) => (P[c] || []).forEach((f, i) => poe(f, P.nom[i], "pronome pessoal", P.cols[i][1], CASO[c], { c })));
    const R = (D.PRONS || {}).refl; if (R) ["acc", "dat"].forEach((c) => (R[c] || []).forEach((f, i) => { if (f === "sich") poe(f, "sich", "pronome reflexivo", "se", CASO[c]); }));
    Object.keys(((D.PRONS || {}).int) || {}).forEach((w) => { const x = D.PRONS.int[w]; CS.forEach((c) => x[c] && poe(x[c], w, "pronome interrogativo", x.pt, CASO[c])); });
    (((D.PRONS || {}).ind) || []).forEach((x) => poe(x.w, x.w, "pronome indefinido", x.pt, ""));
    // preposições, contrações, da-/wo-, conectores, perguntas de lugar
    const PL = ((D.PREPS || {}).lista) || {}; Object.keys(PL).forEach((w) => poe(w, w, "preposição", PL[w].pt, "pede " + junta((PL[w].casos || []).map((c) => CASO[c]))));
    Object.values(((D.PREPS || {}).contr) || {}).forEach((c) => poe(c.c, c.c, "contração", c.prep + " + " + c.art, CASO[c.caso]));
    Object.keys(((D.RFX || {}).da) || {}).forEach((w) => { const x = D.RFX.da[w]; poe(w, w, "advérbio com " + x.ini + "-", x.pt, x.ini + "- + " + x.prep); });
    (((D.SUB || {}).conj) || []).forEach((c) => poe(c.w, c.w, c.tipo === "s" ? "conjunção subordinativa" : c.tipo === "c" ? "conjunção coordenativa" : "advérbio conector", c.pt, c.tipo === "s" ? "manda o verbo para o fim" : c.tipo === "c" ? "não mexe no verbo" : "ocupa a primeira posição"));
    (((D.PREPS || {}).wos) || []).forEach((x) => poe(x.w, x.w, "advérbio interrogativo", x.pt, ""));
    // numerais
    (((D.NUMS || {}).card) || []).forEach((x) => { poe(x.w, x.w, "numeral", String(x.n), "cardinal"); (x.alt || []).forEach((f) => poe(f, x.w, "numeral", String(x.n), "cardinal")); });
    if ((D.NUMS || {}).ein) poe(D.NUMS.ein, "eins", "numeral", "1", "forma de antes do substantivo");
    // palavrinhas sem tabela e o vocabulário da aba Leitura
    Object.keys((D.LEIT || {}).miudas || {}).forEach((w) => { const x = D.LEIT.miudas[w]; poe(w, w, x.cl, x.pt, ""); });
    ["VOCM", "VOCF"].forEach((k) => (D[k] || []).forEach((x) => { if (!(M.get(x.w) || []).some((a) => a.cl === x.cl)) poe(x.w, x.w, x.cl, x.pt, "forma do dicionário"); }));
    IDX = M; return M; };
  Z.leZera = () => { IDX = null; };

  // palavras de uma frase: letras (com trema e ß) e o hífen de dentro; a pontuação fica de fora
  Z.lePalavras = (frase) => String(frase).match(/[A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df]+(?:-[A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df]+)*/g) || [];
  Z.lePedacos = (frase) => { const out = []; let i = 0; const re = /[A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df]+(?:-[A-Za-z\u00c4\u00d6\u00dc\u00e4\u00f6\u00fc\u00df]+)*/g; let m; const s = String(frase); while ((m = re.exec(s))) { if (m.index > i) out.push({ t: s.slice(i, m.index), p: false }); out.push({ t: m[0], p: true }); i = m.index + m[0].length; } if (i < s.length) out.push({ t: s.slice(i), p: false }); return out; };
  // leituras de uma palavra: como está escrita; a primeira palavra da frase também com minúscula
  // um verbo separável só é leitura possível quando as duas partes estão na frase: a parte conjugada antes, a partícula depois
  Z.leBruto = (w, primeira) => { const M = Z.leIndice(), a = (M.get(w) || []).slice(); if (primeira) { const b = w[0].toLowerCase() + w.slice(1); if (b !== w) (M.get(b) || []).forEach((x) => { if (!a.includes(x)) a.push(x); }); } return a; };
  Z.leAnalisa = (w, primeira) => Z.leBruto(w, primeira).filter((L) => !L.sep && !L.part);
  Z.leFrase = (frase) => { let n = 0; const ps = Z.lePedacos(frase).map((x) => (x.p ? Object.assign({ B: Z.leBruto(x.t, n++ === 0) }, x) : x));
    // a partícula de um verbo separável só conta no FIM da oração: a palavra seguinte não existe, ou vem depois de pontuação
    const fim = (j) => { let t = ""; for (let k = j + 1; k < ps.length; k++) { if (ps[k].p) return /[,.;:!?]/.test(t); t += ps[k].t; } return true; };
    const junto = (i, j) => !/[,;:]/.test(ps.slice(i + 1, j).filter((y) => !y.p).map((y) => y.t).join(""));
    ps.forEach((x, i) => { if (!x.p) return; x.L = x.B.filter((L) => { if (L.sep) return ps.some((y, j) => j > i && y.p && y.t === L.sep && fim(j) && junto(i, j) && y.B.some((q) => q.part && q.lema === L.lema)); if (L.part) return fim(i) && ps.some((y, j) => j < i && y.p && junto(j, i) && y.B.some((q) => q.sep === x.t && q.lema === L.lema)); return true; }); });
    ps.forEach((x) => { delete x.B; }); return ps; };
  Z.leCobertura = (frases) => { let n = 0, ok = 0; const fora = {}; frases.forEach((f) => Z.leFrase(f).forEach((x) => { if (!x.p) return; n++; if (x.L.length) ok++; else fora[x.t] = (fora[x.t] || 0) + 1; })); return { n, ok, fora }; };
  Z.leInteira = (frase) => Z.leFrase(frase).every((x) => !x.p || x.L.length);
  Z.leComo = (L) => L.cl + (L.como.length ? ": " + (L.como.length > 4 ? L.como.slice(0, 4).join("; ") + "; e mais " + (L.como.length - 4) : L.como.join("; ")) : "");
})();
