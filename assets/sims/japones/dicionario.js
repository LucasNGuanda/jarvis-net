/* Japonês · como usar um dicionário de kanji (JL08).
   Tudo sai de SIM.JA.DIC (GERADO): os 214 radicais de Kangxi (Wikipedia "Kangxi radicals": número, forma, variantes, traços,
   sentido em inglês, nome japonês; a página tem o aviso dos editores, mostrado na tela) e, para cada um dos 80 kanji do primeiro
   ano, o radical e os traços do modelo {{Han char}} do verbete do Wiktionary; mais as leituras da aba Kanji (SIM.JA.KANJI) e as
   frases de regra da Wikipedia "Kanji" (Collation, Dictionaries) em SIM.JA.NOTAS (dc_*).
   Forma que a fonte do site não desenha não vem nos dados (o gerador a tira): o radical aparece pelo número e pelo nome.
   Do site, ditos na tela: a ordem dos kanji de mesmo radical e mesmo número de traços (a fonte não diz; fica a ordem da aba Kanji,
   e os treinos de ordenar nunca juntam dois assim); a escrita do verbete à moda do dicionário (on em katakana, kun em hiragana com o
   ponto antes da okurigana), montada pelas frases da fonte; a ordem das palavras pelo kana, só com letras da tabela básica (a fonte
   não diz onde entram as letras com marca, as pequenas e o ー).
   Medido na hora: traços do kanji = traços do radical + traços além do radical (foge quando o radical entra com outra forma);
   kanji que são o próprio radical; divergências entre as duas marcas do mesmo verbete e entre o verbete e a tabela da Wikipedia. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DC = () => J().DIC;

  Z.dcRad = (n) => DC().rad[n - 1];
  Z.dcK = (k) => { const v = DC().kanji[k]; if (!v) return null; return Object.assign({ k, rad: Z.dcRad(v.rn), K: J().KANJI.find((x) => x.k === k) }, v); };
  Z.dcTodos = () => J().KANJI.map((x) => Z.dcK(x.k));
  // forma do radical que dá para mostrar: a da tabela; sem desenho na fonte, a primeira variante desenhada; sem nenhuma, null
  Z.dcRadForma = (r) => r.r || r.var[0] || null;
  Z.dcRadHtml = (r, tam) => (r.r ? jp(r.r, tam) : r.var.length ? `${jp(r.var[0], tam)}<small> (variante)</small>` : `<span style="display:inline-block;padding:0 6px;border:1px dashed var(--ink3);border-radius:6px;font-size:${Math.round((tam || 22) * 0.6)}px" title="a fonte do site não desenha este radical">nº ${r.n}</span>`);
  Z.dcRadSentido = (r) => r.pt || `"${r.en}" (sentido na fonte)`;
  Z.dcRadTxt = (r) => `nº ${r.n}, ${r.nome} <i>${r.nomeR}</i>, "${Z.dcRadSentido(r).replace(/"/g, "")}"`;
  // ordem do dicionário de caracteres (frase da fonte): radical, depois traços; empate (mesmo radical, mesmos traços): a fonte não diz
  Z.dcCmp = (a, b) => a.rn - b.rn || a.as - b.as;
  Z.dcOrdem = (L) => L.slice().sort((a, b) => Z.dcCmp(a, b) || a.K.n - b.K.n);
  Z.dcEmpates = () => { const m = {}; Z.dcTodos().forEach((x) => { (m[x.rn + "/" + x.as] = m[x.rn + "/" + x.as] || []).push(x.k); }); return Object.values(m).filter((g) => g.length > 1); };
  Z.dcPorRad = () => { const m = new Map(); Z.dcOrdem(Z.dcTodos()).forEach((x) => { if (!m.has(x.rn)) m.set(x.rn, []); m.get(x.rn).push(x); }); return m; };
  // o kanji é, ele mesmo, uma forma da tabela dos radicais (a forma principal ou uma variante)?
  Z.dcEhRadical = (k) => DC().rad.some((r) => r.r === k || r.var.includes(k));
  Z.dcSomaOk = (x) => x.sn === x.rad.tr + x.as;
  Z.placarDc = () => { const T = Z.dcTodos(), foge = T.filter((x) => !Z.dcSomaOk(x));
    return { n: T.length, radicais: new Set(T.map((x) => x.rn)).size, soma: T.length - foge.length, foge: foge.map((x) => x.k),
      zero: T.filter((x) => x.as === 0).map((x) => x.k), proprio: T.filter((x) => Z.dcEhRadical(x.k)).map((x) => x.k),
      semGlifo: T.filter((x) => !x.rad.r).map((x) => x.k), div: DC().div.slice(), diverge: T.filter((x) => x.diverge).map((x) => x.k), empates: Z.dcEmpates(),
      max: (() => { let b = null; Z.dcPorRad().forEach((L, n) => { if (!b || L.length > b.L.length) b = { n, L }; }); return { r: Z.dcRad(b.n), k: b.L.map((x) => x.k) }; })() }; };

  // o verbete à moda do dicionário (frases dc_onkun e dc_sep): on em katakana; kun em hiragana, com o ponto antes da okurigana
  // quando as duas fontes cortam a leitura no mesmo lugar (a mesma conta da aba Kanji)
  Z.dcKunPonto = (K, l) => { if (!l.kana) return null; if (!l.corte || !l.corte.includes("-")) return l.kana;
    const [a, ...r] = l.corte.split("-"), cauda = r.join("").replace(/\./g, ""), wp = l.r.split("-");
    if (!cauda || wp.length < 2) return l.kana; return Z.romaji(a, true) === wp[0] || Z.romaji(a, false) === wp[0] ? a + "." + cauda : l.kana; };
  Z.dcVerbete = (k) => { const x = Z.dcK(k), K = x.K;
    return { k, x, on: K.on.filter((o) => o.kana).map((o) => ({ kata: Z.paraKata(o.kana), hira: o.kana, r: o.r })), onSem: K.on.filter((o) => !o.kana).map((o) => o.r),
      kun: K.kun.filter((l) => l.kana).map((l) => ({ dic: Z.dcKunPonto(K, l), kana: l.kana, r: l.r })), kunSem: K.kun.filter((l) => !l.kana).map((l) => l.r) }; };
  Z.dcComPonto = () => Z.dcTodos().flatMap((x) => Z.dcVerbete(x.k).kun.filter((l) => l.dic.includes(".")).map((l) => ({ k: x.k, l })));

  // palavras para a ordem do dicionário geral (frase dc_gojuon): kana só com letras da tabela básica, sem marca, pequena nem ー
  Z.dcBase = () => { const O = Z.ordemTabela(), m = new Map(); O.forEach((c, i) => m.set(c.h, i)); return m; };
  Z.dcPalavras = () => { const B = Z.dcBase(), out = [], visto = new Set();
    J().VOCM.concat(J().VOCF).forEach((w) => { if (!w.kana || visto.has(w.kana) || ![...w.kana].every((c) => B.has(c))) return; visto.add(w.kana); out.push({ k: w.k, kana: w.kana, pt: w.pt }); });
    return out; };
  Z.dcCmpKana = (a, b) => { const B = Z.dcBase(), x = [...a], y = [...b]; for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return B.get(x[i]) - B.get(y[i]); return x.length - y.length; };
  // um conjunto serve ao treino se nenhuma palavra começa com outra inteira (a fonte não diz o que vem antes nesse caso)
  Z.dcConjuntoOk = (L) => L.every((a) => L.every((b) => a === b || !b.kana.startsWith(a.kana)));

  // ---------------------------------------------------------------- laboratórios
  /* nome: "Os 214 radicais, por número de traços" · matéria: Japonês · tema: JL08 */
  SIM.jaDcRadicais = (el, F) => { const R = DC().rad, PR = Z.dcPorRad(), TRS = [...new Set(R.map((r) => r.tr))].sort((a, b) => a - b); let tr = 1, sel = 1;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="trs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="grade" style="padding:10px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ tr, sel, lista: R.filter((r) => r.tr === tr).map((r) => r.n), kanji: (PR.get(sel) || []).map((x) => x.k) });
    const desenha = () => { q("[data-v=trs]").innerHTML = `<small style="align-self:center">traços do radical:</small>` + TRS.map((t) => `<button class="bt peq" data-t="${t}" aria-pressed="${t === tr}">${t}</button>`).join("");
      q("[data-v=grade]").innerHTML = R.filter((r) => r.tr === tr).map((r) => `<button class="bt" data-n="${r.n}" aria-pressed="${r.n === sel}" style="min-width:48px${PR.has(r.n) ? ";border-color:var(--mod)" : ""}">${Z.dcRadHtml(r, 22)}</button>`).join("");
      const r = Z.dcRad(sel), L = PR.get(sel) || [];
      q("[data-v=lt]").innerHTML = vis("radical", Z.dcRadHtml(r, 30)) + vis("número", r.n) + vis("traços", r.tr) + vis("nome", `${jp(r.nome, 18)} <i>${r.nomeR}</i>`) + vis("sentido", Z.dcRadSentido(r)) +
        vis("variantes", r.var.length ? r.var.map((v) => jp(v, 20)).join(" ") + (r.varFora ? ` <small>(+${r.varFora} sem desenho na fonte do site)</small>` : "") : r.varFora ? `<small>${r.varFora} sem desenho na fonte do site</small>` : "—") +
        vis("dos 80 kanji, sob ele", L.length ? L.map((x) => jp(x.k, 20)).join(" ") : "nenhum");
      q("[data-v=st]").innerHTML = `Borda colorida: radical de algum dos 80 kanji da aba Kanji. ${r.r ? "" : "A fonte do site não desenha a forma principal deste radical: ele aparece pelo número. "}Tabela e nomes: Wikipedia, "Kangxi radicals" (a página tem o aviso dos editores de que faltam citações e de que ela se apoia numa só fonte).`; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.t) { tr = +t.dataset.t; sel = R.find((r) => r.tr === tr).n; desenha(); } else if (t.dataset.n) { sel = +t.dataset.n; desenha(); } });
    SIM.jaDcRadicais._ult = { est, filtra: (t) => { tr = t; sel = R.find((r) => r.tr === t).n; desenha(); }, escolhe: (n) => { sel = n; tr = Z.dcRad(n).tr; desenha(); } }; desenha(); };

  // pool dos treinos de radical: kanji que não são o próprio radical (com eles a pergunta não tem graça)
  Z.dcPoolRad = () => Z.dcTodos().filter((x) => x.as > 0);
  // pool dos traços: só onde a conta "traços do radical + traços além" refaz o verbete e as duas marcas do verbete concordam
  Z.dcPoolTr = () => Z.dcTodos().filter((x) => x.as > 0 && Z.dcSomaOk(x) && !x.diverge && x.sn === x.snWp);
  Z.dcRadOps = (x) => { const usados = [...new Set(Z.dcTodos().map((y) => y.rn))].filter((n) => n !== x.rn); return usados.map((n) => Z.dcRad(n)); };

  /* nome: "Qual é o radical deste kanji?" · matéria: Japonês · tema: JL08 */
  SIM.jaDcRadQuiz = (el, F) => { const P = Z.dcPoolRad();
    Z.quiz(el, P, (x) => ({ id: x.k, pal: `${jp(x.k, 46)}<br><small>${x.K.pt} · ${x.sn} traços (verbete)</small><br><small>Sob que radical um dicionário de kanji põe este caractere?</small>`,
      certa: { v: x.rn, h: `${Z.dcRadHtml(x.rad, 22)} <small>${x.rad.nome}</small>` }, erradas: Z.dcRadOps(x).map((r) => ({ v: r.n, h: `${Z.dcRadHtml(r, 22)} <small>${r.nome}</small>` })),
      dica: "Procure um pedaço do kanji que também é um kanji ou um radical que você já viu; ele pode aparecer espremido, com outra forma (as variantes da tabela).",
      porque: `${jp(x.k)}: radical ${Z.dcRadTxt(x.rad)}, mais ${x.as} traço${x.as > 1 ? "s" : ""} (verbete do Wiktionary).` }), "jaDcRadQuiz"); };

  /* nome: "Quantos traços além do radical?" · matéria: Japonês · tema: JL08 */
  SIM.jaDcTracos = (el, F) => { const P = Z.dcPoolTr();
    Z.quiz(el, P, (x) => { const errs = [...new Set([x.as - 1, x.as + 1, x.as + 2, x.sn, x.rad.tr, x.as + 3, x.as + 4])].filter((v) => v > 0 && v !== x.as);
      return { id: x.k, pal: `${jp(x.k, 46)}<br><small>${x.sn} traços no total · radical ${Z.dcRadHtml(x.rad, 18)} com ${x.rad.tr} traço${x.rad.tr > 1 ? "s" : ""}</small><br><small>Com quantos traços além do radical o dicionário classifica este kanji?</small>`,
        certa: { v: x.as, h: String(x.as) }, erradas: errs.map((v) => ({ v, h: String(v) })),
        dica: "Total menos os traços do radical.", porque: `${x.sn} − ${x.rad.tr} = ${x.as}: ${jp(x.k)} fica entre os kanji de ${x.as} traço${x.as > 1 ? "s" : ""} sob ${Z.dcRadHtml(x.rad, 16)}.` }; }, "jaDcTracos"); };

  // quatro kanji com chaves (radical, traços) diferentes
  Z.dcSorteiaOrdem = (rnd, n = 4) => { const T = Z.dcTodos(); for (let t = 0; t < 200; t++) { const L = emb(T, rnd).slice(0, n); if (new Set(L.map((x) => x.rn + "/" + x.as)).size === n) return L; } return T.slice(0, n); };

  /* nome: "Ordene como um dicionário de kanji" · matéria: Japonês · tema: JL08 */
  SIM.jaDcOrdena = (el, F) => { let rnd = Math.random, pecas = [], feitas = [], fim = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:8px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="apaga">apagar</button><button class="bt peq" data-a="prox">outros quatro</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const certa = () => Z.dcOrdem(pecas).map((x) => x.k);
    const nova = () => { pecas = Z.dcSorteiaOrdem(rnd); feitas = []; fim = false; desenha(); };
    const est = () => ({ pecas: pecas.map((x) => x.k), feitas: feitas.map((x) => x.k), certa: certa(), fim, certas, total });
    const info = (x) => `${jp(x.k, 20)} <small>radical nº ${x.rn} ${x.rad.r ? jp(x.rad.r, 14) : ""}, +${x.as}</small>`;
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<p>Clique na ordem em que um dicionário de kanji os põe: primeiro pelo <b>número do radical</b>, depois pelos <b>traços além do radical</b>.</p><ol style="text-align:left;display:inline-block">${feitas.map((x) => `<li>${fim ? info(x) : jp(x.k, 22)}</li>`).join("")}</ol>`;
      q("[data-v=ps]").innerHTML = pecas.map((x, j) => `<button class="bt" data-j="${j}"${feitas.includes(x) || fim ? " disabled" : ""}>${jp(x.k, 30)}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("ordens certas nesta sessão", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = msg || "O site nunca sorteia dois kanji de mesmo radical e mesmo número de traços: para esse empate a fonte não diz a ordem."; };
    const clica = (j) => { if (fim) return; const x = pecas[j]; if (!x || feitas.includes(x)) return; feitas.push(x);
      if (feitas.length === pecas.length) { fim = true; total++; const ok = feitas.map((y) => y.k).join() === certa().join(); if (ok) certas++; desenha(ok ? "<b>Certo.</b>" : `<b>Ainda não.</b> A ordem é ${Z.dcOrdem(pecas).map(info).join(" → ")}.`); } else desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.j !== undefined) clica(+t.dataset.j); else if (t.dataset.a === "apaga" && !fim) { feitas.pop(); desenha(); } else if (t.dataset.a === "prox") nova(); });
    SIM.jaDcOrdena._ult = { est, clica, nova, semente: (n) => { rnd = gera(n); certas = 0; total = 0; nova(); } }; nova(); };

  /* nome: "O índice por radical e o verbete" · matéria: Japonês · tema: JL08 */
  SIM.jaDcVerbete = (el, F) => { const PR = Z.dcPorRad(); let sel = "休";
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="idx" style="padding:10px;max-height:300px;overflow:auto"></div><div class="palco" data-v="ver" style="padding:12px"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const ordem = () => [...PR.values()].flat().map((x) => x.k);
    const est = () => { const v = Z.dcVerbete(sel); return { k: sel, on: v.on.map((o) => o.kata), kun: v.kun.map((l) => l.dic), ordem: ordem() }; };
    const desenha = () => {
      q("[data-v=idx]").innerHTML = [...PR.entries()].map(([n, L]) => { const r = Z.dcRad(n); return `<div style="display:flex;align-items:center;gap:6px;margin:3px 0;flex-wrap:wrap"><span style="min-width:130px;color:var(--ink2)"><small>nº ${n}</small> ${Z.dcRadForma(r) ? Z.dcRadHtml(r, 18) : "<small>(sem desenho)</small>"} <small>${r.tr} tr.</small></span>${L.map((x) => `<button class="bt peq" data-k="${x.k}" aria-pressed="${x.k === sel}" title="+${x.as} traços">${jp(x.k, 18)}<small> +${x.as}</small></button>`).join("")}</div>`; }).join("");
      const v = Z.dcVerbete(sel), x = v.x;
      q("[data-v=ver]").innerHTML = `<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap"><div style="text-align:center">${jp(sel, 64)}<br><small>${x.K.pt}</small></div><div style="text-align:left;flex:1">
        <p>radical: ${Z.dcRadHtml(x.rad, 20)} ${Z.dcRadTxt(x.rad)} · além do radical: <b>${x.as}</b> · traços: <b>${x.sn}</b>${x.snWp !== x.sn ? ` <small>(a tabela da Wikipedia da aba Kanji dá ${x.snWp}: as fontes divergem)</small>` : ""}${x.diverge ? ` <small>(no mesmo verbete, a outra marca dá ${x.rsAs} traço${x.rsAs === 1 ? "" : "s"} além do radical: as duas marcas divergem)</small>` : ""}</p>
        <p>on (katakana): ${v.on.map((o) => `${jp(o.kata, 20)} <i>${o.r}</i>`).join(", ") || "—"}${v.onSem.length ? ` <small>(sem kana: ${v.onSem.join(", ")})</small>` : ""}</p>
        <p>kun (hiragana): ${v.kun.map((l) => `${jp(l.dic, 20)} <i>${l.r}</i>`).join(", ") || "—"}${v.kunSem.length ? ` <small>(sem kana: ${v.kunSem.join(", ")})</small>` : ""}</p></div></div>`;
      q("[data-v=st]").innerHTML = "Índice: os 80 kanji da aba Kanji na ordem de radical e traços (nos empates, a ordem da aba Kanji: a fonte não diz). Verbete montado pelo site com a convenção que a fonte descreve: on em katakana, kun em hiragana, e o ponto antes da okurigana onde as duas fontes cortam a leitura no mesmo lugar."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button[data-k]"); if (!t) return; sel = t.dataset.k; desenha(); });
    SIM.jaDcVerbete._ult = { est, escolhe: (k) => { sel = k; desenha(); } }; desenha(); };

  Z.dcSorteiaPal = (rnd, n = 4) => { const P = Z.dcPalavras(); for (let t = 0; t < 300; t++) { const L = emb(P, rnd).slice(0, n); if (Z.dcConjuntoOk(L)) return L; } return P.slice(0, n); };

  /* nome: "Ordene como um dicionário de palavras" · matéria: Japonês · tema: JL08 */
  SIM.jaDcGojuon = (el, F) => { let rnd = Math.random, pecas = [], feitas = [], fim = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="bts" data-v="ps" style="justify-content:center;flex-wrap:wrap;gap:8px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="apaga">apagar</button><button class="bt peq" data-a="prox">outras quatro</button><button class="bt peq" data-a="kana">mostrar o kana</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s); let kana = true;
    const certa = () => pecas.slice().sort((a, b) => Z.dcCmpKana(a.kana, b.kana)).map((x) => x.k);
    const nova = () => { pecas = Z.dcSorteiaPal(rnd); feitas = []; fim = false; desenha(); };
    const est = () => ({ pecas: pecas.map((x) => x.k), feitas: feitas.map((x) => x.k), certa: certa(), fim, certas, total, kana });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<p>Clique na ordem em que um dicionário geral as põe: pelo <b>kana</b>, na ordem da tabela (a, i, u, e, o; ka, ki…).</p><ol style="text-align:left;display:inline-block">${feitas.map((x) => `<li>${jp(x.k, 20)} ${jp(x.kana, 16)}${fim ? ` <small>${x.pt}</small>` : ""}</li>`).join("")}</ol>`;
      q("[data-v=ps]").innerHTML = pecas.map((x, j) => `<button class="bt" data-j="${j}"${feitas.includes(x) || fim ? " disabled" : ""}>${jp(x.k, 22)}${kana || fim ? `<br>${jp(x.kana, 14)}` : ""}</button>`).join("");
      q("[data-v=lt]").innerHTML = vis("ordens certas nesta sessão", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = msg || "Palavras dos vocabulários JL04 e JL05 escritas só com letras da tabela básica: a fonte não diz onde entram as letras com marca, as pequenas e o ー, e o site não sorteia palavra que começa com outra inteira."; };
    const clica = (j) => { if (fim) return; const x = pecas[j]; if (!x || feitas.includes(x)) return; feitas.push(x);
      if (feitas.length === pecas.length) { fim = true; total++; const ok = feitas.map((y) => y.k).join() === certa().join(); if (ok) certas++; desenha(ok ? "<b>Certo.</b>" : `<b>Ainda não.</b> Pelo kana: ${pecas.slice().sort((a, b) => Z.dcCmpKana(a.kana, b.kana)).map((x) => `${jp(x.k, 15)} ${jp(x.kana, 13)}`).join(" → ")}.`); } else desenha(); };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.j !== undefined) clica(+t.dataset.j); else if (t.dataset.a === "apaga" && !fim) { feitas.pop(); desenha(); } else if (t.dataset.a === "prox") nova(); else if (t.dataset.a === "kana") { kana = !kana; desenha(); } });
    SIM.jaDcGojuon._ult = { est, clica, nova, semente: (n) => { rnd = gera(n); certas = 0; total = 0; nova(); } }; nova(); };
})();
