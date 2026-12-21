/* Japonês · aba Leitura: o leitor de frases (JL01 a JL08).
   O leitor NÃO traz dado novo e NÃO traduz. O japonês não separa as palavras com espaço: o leitor corta a frase procurando, a cada
   ponto, as formas que as tabelas do site já têm (partículas, cópula, demonstrativos, pronomes, interrogativos, verbos e as formas de
   cada tabela, adjetivos, palavras com kanji, palavras em kana e em katakana, numerais, contadores, meses e dias, keigo, a terminação
   polida, o vocabulário da aba Leitura) e escolhe o corte que deixa MENOS letras sem leitura (empate: menos pedaços). Isso é regra do
   site, dita na tela.
   Três tipos de pedaço: palavra das tabelas; kanji solto da tabela do primeiro ano (o leitor dá as leituras possíveis, não decide);
   e "sem leitura nas tabelas do site". Uma partícula (ou a cópula) de uma letra só conta logo depois de um pedaço reconhecido (senão qualquer
   letra solta de uma palavra desconhecida viraria partícula).
   A leitura em kana da frase NÃO é do leitor: é a furigana da própria fonte (Tatoeba, revisada por um usuário). O leitor só a usa para
   marcar, entre as leituras possíveis de um pedaço, a que a furigana confirma. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja;
  const JA = () => SIM.JA;
  const KANJI = /[\u4e00-\u9fff\u3005]/;
  const PONT = /^[。、？！「」『』（）・…ー〜!?,.　 ：:；;”“"']$/;
  let IDX = null, MAXL = 1;

  // romaji de uma forma em kana (regra do JG02); nada quando não é kana
  const rom = (k) => { try { return k && /^[\u3040-\u30ff]+$/.test(k) ? Z.leitura(k).r : ""; } catch (e) { return ""; } };
  const semKj = (s) => String(s || "").replace(/[\u4e00-\u9fff\u3005]/g, "");

  Z.lxIndice = () => { if (IDX) return IDX; const J = JA(), M = new Map();
    const poe = (f, o) => { if (!f || /\s/.test(f)) return; const l = M.get(f) || []; if (!l.some((x) => x.lema === o.lema && x.cl === o.cl && x.kana === o.kana && x.como === o.como)) l.push(Object.assign({ como: "", kana: "", pt: "", tema: "" }, o)); M.set(f, l); if (f.length > MAXL) MAXL = f.length; };
    // partículas (JG06, JG07)
    const PU = {}; Object.values(J.PUSOS || {}).forEach((x) => { if (x.k && !PU[x.k]) PU[x.k] = x; });
    ((J.PARTS || {}).todas || []).forEach((p) => poe(p, { lema: p, kana: p, cl: "partícula", tema: PU[p] ? PU[p].tema : "JG06" }));
    // cópula (JG05)
    ((J.COP || {}).formas || []).forEach((c) => poe(c.kana, { lema: "だ", kana: c.kana, cl: "cópula", como: c.tempoPt + ", " + c.nivelPt, pt: "ser", tema: "JG05" }));
    // terminação polida dos verbos: os quatro moldes da tabela de pares de polidez (JG10)
    [["ます", "polida"], ["ました", "polida do passado"], ["ません", "polida negativa"], ["ませんでした", "polida negativa do passado"]].forEach((x) => poe(x[0], { lema: "ます", kana: x[0], cl: "terminação polida", como: x[1], tema: "JG10" }));
    // demonstrativos e pronomes (JG08), interrogativos (JG18)
    ((J.NOMS || {}).dem || []).forEach((g) => g.itens.forEach((x) => x.kana && poe(x.kana, { lema: x.kana, kana: x.kana, cl: "demonstrativo", pt: x.pt, tema: "JG08" })));
    ((J.NOMS || {}).pron || []).forEach((x) => poe(x.k, { lema: x.k, kana: /^[\u3040-\u30ff]+$/.test(x.k) ? x.k : "", r: x.r, cl: "pronome", como: x.pessoaPt + ", " + x.nivelPt, tema: "JG08" }));
    ((J.PERG || {}).palavras || []).forEach((x) => { const o = { lema: x.k, kana: x.kana, cl: "interrogativo", pt: x.pt, tema: "JG18" }; poe(x.k, o); poe(x.kana, o); });
    Object.keys((J.PERG || {}).indef || {}).forEach((w) => { const x = J.PERG.indef[w]; poe(w, { lema: w, cl: "indefinido", pt: ((x.defs || [])[0] || {}).pt || "", tema: "JG18" }); });
    // verbos (JG09 em diante): a forma de dicionário, as formas da tabela e a base da forma -masu
    const verbo = (k, r, pt, tema) => poe(k, { lema: k, r, cl: "verbo", como: "forma de dicionário", pt, tema });
    ((J.VERBS || {}).lista || []).forEach((v) => { verbo(v.k, v.r, v.pt, "JG09"); Object.keys(v.f || {}).forEach((f) => { const x = v.f[f]; [x].concat(x.var || []).forEach((y) => poe(y.k, { lema: v.k, r: y.r, cl: "verbo", como: (J.VERBS.formaPt || {})[f] || f, pt: v.pt, tema: "JG09" })); });
      const m = (v.f || {}).masu; if (m && /ます$/.test(m.k)) poe(m.k.slice(0, -2), { lema: v.k, r: m.r.replace(/masu$/, ""), cl: "verbo", como: "base da forma -masu (vem antes de ます, ました, ません…)", pt: v.pt, tema: "JG09" }); });
    [["ta", "PASS", "passado simples (-ta)", "JG10"], ["nai", "PASS", "negativa simples (-nai)", "JG10"]].forEach((q) => ((J[q[1]] || {})[q[0]] || []).forEach((v) => { verbo(v.k, v.r, v.pt, q[3]); [v.f].concat(v.var || []).forEach((y) => y && poe(y.k, { lema: v.k, r: y.r, cl: "verbo", como: q[2], pt: v.pt, tema: q[3] })); }));
    ((J.TE || {}).verbos || []).forEach((v) => { verbo(v.k, v.r, v.pt, "JG12"); [v.f].concat(v.var || []).forEach((y) => y && poe(y.k, { lema: v.k, r: y.r, cl: "verbo", como: "forma -te", pt: v.pt, tema: "JG12" })); });
    ((J.DEVER || {}).pot || []).forEach((v) => (v.pot || []).forEach((y) => poe(y.k, { lema: v.k, r: y.r, cl: "verbo", como: "potencial", pt: v.pt, tema: "JG17" })));
    const EX = J.EXIS || {}; Object.keys(EX.conj || {}).forEach((f) => { const c = EX.conj[f]; ((c.fonte || []).concat(c.tabela || [])).forEach((y) => { poe(y.k, { lema: "有る", kana: y.kana, r: y.r, cl: "verbo", como: (J.VERBS.formaPt || {})[f] || f, pt: "existir (coisas)", tema: "JG16" }); poe(y.kana, { lema: "有る", kana: y.kana, r: y.r, cl: "verbo", como: (J.VERBS.formaPt || {})[f] || f, pt: "existir (coisas)", tema: "JG16" }); }); });
    ((J.KEIGO || {}).verbos || []).forEach((v) => ["dic", "pol", "resp", "hum"].forEach((c) => (v[c] || []).forEach((y) => { const o = { lema: y.k, kana: y.kana, r: y.r, cl: "verbo", como: { dic: "forma de dicionário", pol: "forma polida", resp: "respeitosa (sonkeigo)", hum: "humilde (kenjōgo)" }[c], pt: v.pt, tema: "JG20" }; poe(y.k, o); if (c !== "dic" && c !== "pol") poe(y.kana, o); })));
    // adjetivos (JG11): as formas da tabela, em kana e com o kanji do adjetivo
    ((J.ADJS || {}).lista || []).forEach((a) => { const base = (((a.f || {}).pres || [])[0] || {}).k || ""; poe(a.k, { lema: a.k, kana: base, r: a.r, cl: "adjetivo", como: "forma de dicionário", pt: a.pt, tema: "JG11" });
      const corta = a.tipo === "i" ? 1 : 0, kb = a.k.slice(0, a.k.length - corta), hb = base.slice(0, base.length - corta);
      Object.keys(a.f || {}).forEach((f) => (a.f[f] || []).forEach((y) => { if (/\s/.test(y.k)) return; const o = { lema: a.k, kana: y.k, r: y.r, cl: "adjetivo", como: f, pt: a.pt, tema: "JG11" }; poe(y.k, o); if (hb && y.k.indexOf(hb) === 0 && kb !== hb) poe(kb + y.k.slice(hb.length), o); })); });
    ((J.ADJS || {}).attr || []).forEach((a) => poe(a.k, { lema: a.k, r: a.r, cl: "adjetivo", como: "só antes de substantivo", pt: a.pt, tema: "JG11" }));
    // palavras com kanji e leituras da fonte (JG04), palavras em kana e em katakana (JG01 a JG03)
    (J.KJW || []).forEach((w) => (w.l || []).forEach((l) => poe(w.w, { lema: w.w, r: l.r, cl: "palavra", pt: l.pt, tema: "JG04" })));
    (J.EX || []).forEach((x) => { const o = { lema: x.kj || x.k, kana: x.k, r: x.r, cl: "palavra", pt: x.pt, tema: "JG02" }; poe(x.k, o); if (x.kj) poe(x.kj, o); });
    (J.KATA || []).forEach((x) => poe(x.k, { lema: x.k, kana: x.k, r: x.r, cl: "palavra em katakana", pt: x.pt, tema: "JG03" }));
    (Z.palavras ? Z.palavras("tudo") : []).forEach((x) => { if (x.g === "on" || x.kj || !x.k) return; poe(x.k, { lema: x.kj ? x.kj : x.k, kana: x.k, r: x.r, cl: "palavra", pt: x.curto || x.pt, tema: x.kj ? "JG04" : "JG01" }); });
    // kanji do primeiro ano: palavra com okurigana (a fonte marca o corte); o kanji sozinho fica como "kanji solto"
    (J.KANJI || []).forEach((k) => (k.kun || []).forEach((l) => { if (l.corte && l.corte.indexOf("-") > 0) { const fim = l.corte.split("-")[1]; poe(k.k + fim, { lema: k.k + fim, kana: l.kana, r: rom(l.kana), cl: "palavra", como: "leitura kun com okurigana", pt: k.pt, tema: "JG04" }); } }));
    // numerais, contadores, meses e dias (JG14, JG15)
    ((J.NUMS || {}).tab || []).forEach((n) => (n.k || []).forEach((k) => poe(k, { lema: k, cl: "numeral", pt: String(n.n), kana: (n.pref || {}).k || "", r: (n.pref || {}).r || "", tema: "JG14" })));
    ((J.NUMS || {}).cont || []).forEach((c) => (c.k || []).forEach((k, i) => poe(k, { lema: k, kana: (c.kana || [])[i] || "", r: (c.r || [])[i] || "", cl: "contador", pt: c.pt, tema: "JG14" })));
    ["meses", "semana"].forEach((q) => ((J.CAL || {})[q] || []).forEach((x) => poe(x.k, { lema: x.k, r: x.r, cl: "palavra de tempo", pt: x.pt, tema: "JG15" })));
    ((J.CAL || {}).dias || []).forEach((x) => poe(x.k, { lema: x.k, r: (x.r || [])[0] || "", cl: "palavra de tempo", pt: "dia " + x.d + " do mês", tema: "JG15" }));
    // conectores (JG19)
    ((J.JUNT || {}).conj || []).forEach((x) => poe(x.k, { lema: x.k, kana: x.k, r: x.r, cl: "conector", pt: x.en === "and then" ? "e então" : "e também, de novo", tema: "JG19" }));
    // vocabulário e palavras da aba Leitura
    // (verbo do grupo 1 ou 2: as formas são montadas pelas regras do site, JG09, JG10 e JG12, e a tela diz isso)
    ["VOCM", "VOCF", "LEX"].forEach((q) => (J[q] || []).forEach((x) => { const o = { lema: x.k, kana: x.kana, r: rom(x.kana), cl: x.cl || "palavra", pt: x.pt, tema: x.tema || "JL" }; poe(x.k, Object.assign({ como: x.cl === "verbo" ? "forma de dicionário" : "" }, o)); if (x.kana !== x.k) poe(x.kana, o);
      if (x.cl === "verbo" && (x.tipo === "godan" || x.tipo === "ichidan")) Z.lxFormasVerbo(x).forEach((y) => poe(y.k, Object.assign({}, o, { como: y.como + " (montada pela regra do site)", kana: "", r: y.r }))); }));
    // romaji de quem tem kana e não tem leitura
    M.forEach((l) => l.forEach((x) => { if (!x.kana && /^[\u3040-\u30ff]+$/.test(x.lema)) x.kana = x.lema; if (!x.r) x.r = rom(x.kana); }));
    IDX = M; return M; };
  Z.lxZera = () => { IDX = null; };
  // formas de um verbo do vocabulário pelas regras do site: base e forma -masu, -nai (JG09), -ta (JG10), -te (JG12)
  Z.lxFormasVerbo = (x) => { const r0 = (() => { try { return Z.leitura(x.kana, false).r; } catch (e) { return ""; } })(); // sem juntar vogais: おもう é omou, não omō (a regra do verbo trabalha com a última letra)
    const v = { k: x.k, r: r0, rs: [r0], grupo: x.tipo }, out = [], poe = (g, como) => { if (g && g.k) out.push({ k: g.k, r: g.r, como }); };
    try { const m = Z.vbRegra(v, "masu"); poe(m, "polida (-masu)"); if (m && /ます$/.test(m.k)) out.push({ k: m.k.slice(0, -2), r: m.r.replace(/masu$/, ""), como: "base da forma -masu" }); } catch (e) { /* sem forma */ }
    try { poe(Z.vbRegra(v, "nai"), "negativa simples (-nai)"); } catch (e) { /* sem forma */ }
    try { poe(Z.paTaRegra(v), "passado simples (-ta)"); } catch (e) { /* sem forma */ }
    try { poe(Z.teRegra(v), "forma -te"); } catch (e) { /* sem forma */ }
    return out; };
  Z.lxKanji = (c) => (JA().KANJI || []).find((k) => k.k === c) || null;

  // corte da frase: menos letras sem leitura; depois menos kanji soltos; depois menos pedaços
  // com a frase da fonte (f.seg), a furigana dela filtra as leituras: fica só a entrada cuja leitura bate com a furigana do trecho
  // (ou que não tem leitura guardada); um trecho que corta ao meio um grupo de kanji com uma leitura só não é palavra das tabelas
  const nr = (r) => String(r || "").toLowerCase().replace(/[\s'\-.]/g, "").replace(/ā/g, "a").replace(/ī/g, "i").replace(/ū/g, "u").replace(/ē/g, "e").replace(/ō/g, "o").replace(/ou/g, "o").replace(/(aa|ii|uu|ee|oo)/g, (m) => m[0]).replace(/n(?=[aiueoy])/g, "n");
  Z.lxBateLeitura = (x, kana) => { if (x.kana) return x.kana === kana || Z.paraHira(x.kana) === Z.paraHira(kana); if (x.r) return nr(x.r) === nr(rom(Z.paraHira(kana))); return true; };
  Z.lxCorta = (frase, f) => { const s = String(frase), n = s.length, M = Z.lxIndice(), F = f && f.seg ? f : null;
    // estado: 0 = começo ou depois de pedaço sem leitura; 1 = depois de pedaço reconhecido
    const T = Array.from({ length: n + 1 }, () => [null, null]);
    T[0][0] = { c: [0, 0, 0], prev: null };
    const menor = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
    const tenta = (j, st, c, prev, tok) => { const o = T[j][st]; if (!o || menor(c, o.c)) T[j][st] = { c, prev, tok }; };
    for (let i = 0; i < n; i++) for (let st = 0; st < 2; st++) { const o = T[i][st]; if (!o) continue; const ch = s[i];
      if (PONT.test(ch) && !(ch === "ー" && i > 0 && /[\u30a0-\u30ff]/.test(s[i - 1]))) { tenta(i + 1, 0, o.c.slice(), [i, st], { t: ch, tipo: "pont" }); continue; }
      for (let L = Math.min(MAXL, n - i); L >= 1; L--) { const w = s.slice(i, i + L), l = M.get(w); if (!l) continue;
        let ok = l.filter((x) => !(L === 1 && st === 0 && /^[\u3040-\u30ff]$/.test(w) && (x.cl === "partícula" || x.cl === "cópula" || x.cl === "terminação polida")));
        if (F && ok.length) { const q = Z.lxKanaDe(F, { i, t: w }); ok = q.inteiro && q.k != null ? ok.filter((x) => Z.lxBateLeitura(x, q.k)) : []; }
        if (!ok.length) continue;
        tenta(i + L, 1, [o.c[0], o.c[1], o.c[2] + 1], [i, st], { t: w, tipo: "banco", L: ok }); }
      if (KANJI.test(ch) && Z.lxKanji(ch)) tenta(i + 1, 1, [o.c[0], o.c[1] + 1, o.c[2] + 1], [i, st], { t: ch, tipo: "kanji", K: Z.lxKanji(ch) });
      // grupo de kanji que a furigana da fonte lê de uma vez só (一人 ひとり): um pedaço só, com os kanji da tabela que houver nele
      if (F && KANJI.test(ch)) { const P = Z.lxKanaPorLetra(F), x = P[i]; if (x && x.grupo > 1) { const w = s.slice(i, i + x.grupo); if ([...w].every((c) => KANJI.test(c))) tenta(i + x.grupo, 1, [o.c[0] + (/* letras fora da tabela contam como sem leitura */ [...w].filter((c) => !Z.lxKanji(c)).length), o.c[1] + 1, o.c[2] + 1], [i, st], { t: w, tipo: "kanji", K: Z.lxKanji(w[0]), Ks: [...w].map(Z.lxKanji), junto: true }); } }
      tenta(i + 1, 0, [o.c[0] + 1, o.c[1], o.c[2] + 1], [i, st], { t: ch, tipo: "fora" }); }
    let fim = T[n][0]; if (T[n][1] && (!fim || menor(T[n][1].c, fim.c))) fim = T[n][1];
    const out = []; let cur = fim; while (cur && cur.prev) { out.unshift(cur.tok); const p = cur.prev; cur = T[p[0]][p[1]]; }
    // letras sem leitura vizinhas viram um pedaço só
    const res = []; out.forEach((t) => { const u = res[res.length - 1]; if (t.tipo === "fora" && u && u.tipo === "fora") u.t += t.t; else res.push(Object.assign({}, t)); });
    let pos = 0; res.forEach((t) => { t.i = pos; pos += t.t.length; }); return res; };

  // furigana da fonte: kana de cada letra da frase (null = a letra já é kana ou pontuação; "" = parte de um grupo com uma leitura só)
  Z.lxKanaPorLetra = (f) => { const out = []; (f.seg || []).forEach((g) => { const b = g[0], r = g[1]; if (r == null) { for (const c of b) out.push({ c, k: null }); return; } out.push({ c: b[0], k: r, grupo: b.length }); for (const c of b.slice(1)) out.push({ c, k: "" }); }); return out; };
  Z.lxKanaDe = (f, tok) => { const L = Z.lxKanaPorLetra(f); let k = "", inteiro = true; for (let i = tok.i; i < tok.i + tok.t.length; i++) { const x = L[i]; if (!x) return { k: null, inteiro: false }; if (x.k == null) k += x.c; else k += x.k; if (x.grupo && i + x.grupo > tok.i + tok.t.length) inteiro = false; if (x.k === "" && i === tok.i) inteiro = false; } return { k, inteiro }; };
  Z.lxKanaFrase = (f) => Z.lxKanaPorLetra(f).map((x) => (x.k == null ? x.c : x.k)).join("");
  // pedaços da frase com as leituras; a que a furigana confirma vem marcada
  Z.lxFrase = (f) => Z.lxCorta(f.jp, f).map((t) => { const q = Z.lxKanaDe(f, t); t.kana = q.inteiro ? q.k : null; if (t.L && t.kana) t.L.forEach((x) => { x.bate = !!x.kana && x.kana === t.kana; });
    if (t.tipo === "kanji" && t.kana && t.K) { const K = t.K; t.bateOn = (K.on || []).some((l) => l.kana === t.kana); t.bateKun = (K.kun || []).some((l) => l.kana === t.kana || (l.corte && l.corte.split("-")[0] === t.kana)); }
    t.r = t.tipo === "pont" ? t.t : t.kana ? (t.tipo === "banco" && t.L.some((x) => x.cl === "partícula") && t.kana === "は" ? "wa" : t.tipo === "banco" && t.L.some((x) => x.cl === "partícula") && t.kana === "へ" ? "e" : rom(t.kana)) : ""; return t; });
  // romaji da frase: pedaço que termina em っ (consoante dobrada) é lido junto com o seguinte, senão a dobra se perderia; kanji soltos
  // vizinhos são escritos juntos (são uma palavra que as tabelas do site não têm inteira)
  Z.lxRomaji = (f) => { const P = Z.lxFrase(f).filter((t) => t.tipo !== "pont"), out = []; let acc = "", part = false;
    P.forEach((t, j) => { if (!t.kana) { if (acc) { out.push(rom(acc)); acc = ""; } out.push("?"); return; }
      const ehPart = t.tipo === "banco" && t.L.some((x) => x.cl === "partícula"); acc += ehPart && !acc && t.kana === "は" ? "わ" : ehPart && !acc && t.kana === "へ" ? "え" : t.kana;
      const prox = P[j + 1], kjSeg = t.tipo === "kanji" && prox && prox.tipo === "kanji" && prox.kana;
      if ((!/[っッ]$/.test(acc) && !kjSeg) || j === P.length - 1) { out.push(rom(Z.paraHira(acc)) || acc); acc = ""; } });
    if (acc) out.push(rom(acc)); return out.join(" "); };
  Z.lxCobertura = (fs) => { let n = 0, b = 0, k = 0; const fora = {}; fs.forEach((f) => Z.lxCorta(f.jp || f, f).forEach((t) => { if (t.tipo === "pont") return; n += t.t.length; if (t.tipo === "banco") b += t.t.length; else if (t.tipo === "kanji") k += t.t.length; else fora[t.t] = (fora[t.t] || 0) + 1; })); return { n, b, k, f: n - b - k, fora }; };
  Z.lxInteira = (f) => Z.lxCorta(f.jp || f, f).every((t) => t.tipo === "pont" || t.tipo === "banco");
  Z.lxRuby = (f) => (f.seg || []).map((g) => (g[1] == null ? g[0] : "<ruby>" + g[0] + "<rt>" + g[1] + "</rt></ruby>")).join("");
  Z.lxComo = (x) => x.cl + (x.como ? " (" + x.como + ")" : "") + (x.pt ? ": " + x.pt : "");
})();
