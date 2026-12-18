/* Japonês · laboratórios dos sons (JG02): marca, som combinado, palavra em moras, regra contra a fonte, questionário e escrever a leitura.
   Tudo sai de SIM.JA (GERADO) e do núcleo SIM.ja. Nenhuma letra, leitura ou palavra é escrita aqui.
   Os laboratórios de palavras aceitam { lista } (palavras no formato de SIM.JA.EX: k, r, pt, en, g) e servem aos outros temas. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const base = (el, ctr) => { el.insertAdjacentHTML("beforeend", `<div data-v="ctr" style="margin:0 0 6px">${ctr}</div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  const bts = (k, itens, sel, jp) => itens.map((t, i) => `<button class="bt peq" data-${k}="${i}" aria-pressed="${i === sel}" ${jp ? `lang="ja" style="font:500 19px ${JA};min-width:38px;padding:2px 6px"` : ""}>${t}</button>`).join("");
  const marca = (el, k, sel) => el.querySelectorAll(`[data-${k}]`).forEach((b) => b.setAttribute("aria-pressed", +b.dataset[k] === sel));
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const grande = (t, tam) => `<span lang="ja" style="font:500 ${tam || 64}px/1.3 ${JA}">${t}</span>`;
  const norm = (Z.normLeitura = (t) => String(t).normalize("NFC").trim().toLowerCase().replace(/[\s-]+/g, "").replace(/[’‘`´]/g, "'"));
  Z.MACRONS = ["ā", "ī", "ū", "ē", "ō", "'"];
  Z.teclado = (inp, onde) => { onde.innerHTML = `<div class="bts" style="gap:4px;flex-wrap:wrap;justify-content:center">${Z.MACRONS.map((k) => `<button class="bt peq" type="button" data-k="${k}" style="min-width:34px">${k}</button>`).join("")}<button class="bt peq" type="button" data-k="apaga">⌫</button></div>`; onde.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { inp.value = b.dataset.k === "apaga" ? inp.value.slice(0, -1) : inp.value + b.dataset.k; inp.dispatchEvent(new Event("input")); inp.focus(); })); };
  /* letras simples que aceitam marca, na ordem da tabela, com as marcadas de cada uma */
  Z.comMarca = () => Z.simples().map((b) => ({ b, ms: J().KANA.filter((x) => x.tipo === "marca" && x.de === b.h) })).filter((x) => x.ms.length);
  /* leituras erradas plausíveis de uma palavra: sem dobrar, sem alongar, sem o apóstrofo, com a vogal junta ou separada */
  Z.leiturasErradas = (e) => { const r = e.r.toLowerCase(), o = new Set(), sem = (s) => s.replace(/ā/g, "a").replace(/ī/g, "i").replace(/ū/g, "u").replace(/ē/g, "e").replace(/ō/g, "o");
    [Z.romaji(e.k, false), Z.romaji(e.k, true), Z.romaji(e.k.replace(/[っッ]/g, "")), Z.romaji(e.k.replace(/ー/g, "")), sem(r), r.replace(/'/g, ""), r.replace(/tch/g, "cch"), r.replace(/([kstpc])\1/g, "$1"), r.replace(/sh/g, "s"), r.replace(/ch/g, "t"), r.replace(/ts/g, "t"), r.replace(/j/g, "z"), r.replace(/(.)$/, "$1$1"), r.replace(/n(?=[^aiueo'])/, "nn"), sem(r).replace(/o/, "ou"), r.replace(/([aiueo])/, "$1$1")].forEach((x) => { if (x && x !== r) o.add(x); });
    return [...o]; };

  /* nome: "Pôr a marca: de surda a sonora" · matéria: Japonês · tema: JG02 */
  SIM.jaMarca = (el, F) => { const CM = Z.comMarca(); let ib = 0, im = 1, esc = "h";
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px" data-v="letras">${bts("b", CM.map((x) => x.b.h), 0, true)}</div><div class="bts escolha" style="margin-top:8px" data-v="marcas"></div><div class="bts escolha" style="margin-top:8px">${bts("e", ["hiragana", "katakana"], 0)}</div>`);
    const ops = () => [null].concat(CM[ib].ms);
    const est = () => { const B = CM[ib].b, M = ops()[im] || null, K = M || B; return { base: B.h, marca: M ? M.sinal : "nenhuma", letra: K[esc], leitura: K.r, ipa: K.ipa, par: K[esc === "h" ? "k" : "h"], opcoes: ops().map((x) => (x ? x.sinal : "nenhuma")), esc, linha: J().LINHAS[B.lin].c, linhaMarcada: M ? J().LINHAS[M.lin].c : null }; };
    const desenha = () => { const e = est(), B = CM[ib].b, o = ops();
      q("[data-v=letras]").innerHTML = bts("b", CM.map((x) => x.b[esc]), ib, true);
      q("[data-v=marcas]").innerHTML = "marca: " + bts("m", o.map((x) => (x ? (x.sinal === "dakuten" ? "dakuten ゛" : "handakuten ゜") : "nenhuma")), im);
      el.querySelectorAll("[data-b]").forEach((b) => b.addEventListener("click", () => poe({ base: +b.dataset.b }))); el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => poe({ marca: +b.dataset.m })));
      q("[data-v=pal]").innerHTML = Z.casas([B[esc], e.marca === "nenhuma" ? "sem marca" : e.marca === "dakuten" ? "゛" : "゜", e.letra], null, { leit: [B.r, e.marca, e.leitura], marca: [2], lat: e.marca === "nenhuma" ? [1] : [] });
      q("[data-v=lt]").innerHTML = vis("letra", `<span lang="ja" style="font-family:${JA}">${e.letra}</span>`) + vis("leitura", e.leitura) + vis("pronúncia", `[${e.ipa}]`) + vis("na outra escrita", `<span lang="ja" style="font-family:${JA}">${e.par}</span>`);
      q("[data-v=st]").innerHTML = e.marca === "nenhuma" ? `A letra <b>${B.r}</b>, da linha do <i>${e.linha || "∅"}</i>, aceita ${CM[ib].ms.length === 2 ? "as duas marcas" : "a marca dakuten"}. Escolha uma marca e veja a consoante mudar; a vogal fica.` : `Com ${e.marca === "dakuten" ? "os dois tracinhos (dakuten)" : "a bolinha (handakuten)"}, <b>${B.r}</b> vira <b>${e.leitura}</b>: a linha do <i>${e.linha}</i> passa a ser a do <i>${e.linhaMarcada}</i>. ${B.r[0] !== e.leitura[0] && B.r.slice(-1) === e.leitura.slice(-1) ? "A vogal é a mesma." : ""}`; };
    const poe = (o) => { if (o.base !== undefined) { const i = typeof o.base === "number" ? o.base : CM.findIndex((x) => x.b.h === Z.paraHira(o.base)); if (i >= 0) { ib = i; im = Math.min(im, CM[ib].ms.length); } } if (o.marca !== undefined) { const i = typeof o.marca === "number" ? o.marca : ops().findIndex((x) => (x ? x.sinal : "nenhuma") === o.marca); if (i >= 0 && i < ops().length) im = i; } if (o.esc !== undefined) esc = o.esc === "k" ? "k" : "h"; marca(el, "e", esc === "h" ? 0 : 1); desenha(); };
    el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ esc: +b.dataset.e ? "k" : "h" })));
    SIM.jaMarca._ult = { poe, est, n: CM.length }; desenha(); };

  /* nome: "Montar um som combinado" · matéria: Japonês · tema: JG02 */
  SIM.jaCombina = (el, F) => { const BS = J().KANA.filter((x) => x.tipo !== "comb" && x.col === 1 && x.obs !== "antiga" && J().KANA.some((y) => y.tipo === "comb" && y.de === x.h)), PQ = ["ゃ", "ゅ", "ょ"], GR = ["や", "ゆ", "よ"]; let ib = 0, ip = 0, esc = "h";
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px" data-v="letras"></div><div class="bts escolha" style="margin-top:8px" data-v="peq"></div><div class="bts escolha" style="margin-top:8px">${bts("e", ["hiragana", "katakana"], 0)}</div>`);
    const est = () => { const B = BS[ib], C = J().KANA.find((x) => x.tipo === "comb" && x.de === B.h && x.peq === PQ[ip]), G = Z.de(GR[ip]), raiz = B.r.slice(0, -1), some = ["sh", "ch", "j"].includes(raiz); return { base: B.h, pequeno: PQ[ip], comb: C[esc], leitura: C.r, ipa: C.ipa, regra: some ? "some o i" : "o i vira y", ingenua: B.r + G.r, moras: 1, esc }; };
    const desenha = () => { const e = est(), B = BS[ib], G = Z.de(GR[ip]), f = (K) => K[esc];
      q("[data-v=letras]").innerHTML = bts("b", BS.map(f), ib, true); q("[data-v=peq]").innerHTML = "com: " + bts("p", GR.map((x) => `${f(Z.de(x))} pequeno`), ip);
      el.querySelectorAll("[data-b]").forEach((b) => b.addEventListener("click", () => poe({ base: +b.dataset.b }))); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ pequeno: +b.dataset.p })));
      q("[data-v=pal]").innerHTML = Z.casas([f(B), f(G), e.comb], null, { leit: [B.r, G.r + " (pequeno)", e.leitura], marca: [2] }) + `<div style="margin-top:6px;font-size:13.5px;color:var(--ink2)">tamanho normal: ${grande(f(B) + f(G), 26)} = duas moras, <i>${B.r}${G.r}</i> &nbsp;·&nbsp; pequeno: ${grande(e.comb, 26)} = uma mora, <i>${e.leitura}</i></div>`;
      q("[data-v=lt]").innerHTML = vis("som combinado", `<span lang="ja" style="font-family:${JA}">${e.comb}</span>`) + vis("leitura", e.leitura) + vis("pronúncia", `[${e.ipa}]`) + vis("regra", e.regra);
      q("[data-v=st]").innerHTML = `<b>${B.r}</b> + <b>${G.r}</b> pequeno = <b>${e.leitura}</b>. ${e.regra === "some o i" ? `Depois de <i>${B.r.slice(0, -1)}</i> o <i>i</i> some e entra direto a vogal: não se escreve "${B.r.slice(0, -1)}y${G.r.slice(1)}".` : `O <i>i</i> de <i>${B.r}</i> vira <i>y</i> e a vogal é a da letra pequena.`} Com a letra de tamanho normal seriam duas moras, <i>${e.ingenua}</i>: o tamanho muda a palavra.`; };
    const poe = (o) => { if (o.base !== undefined) { const i = typeof o.base === "number" ? o.base : BS.findIndex((x) => x.h === Z.paraHira(o.base)); if (i >= 0) ib = i; } if (o.pequeno !== undefined) { const i = typeof o.pequeno === "number" ? o.pequeno : PQ.indexOf(Z.paraHira(o.pequeno)); if (i >= 0) ip = i; } if (o.esc !== undefined) esc = o.esc === "k" ? "k" : "h"; marca(el, "e", esc === "h" ? 0 : 1); desenha(); };
    el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ esc: +b.dataset.e ? "k" : "h" })));
    SIM.jaCombina._ult = { poe, est, n: BS.length }; desenha(); };

  const EXPL = { base: "letra simples", marca: "letra com marca", comb: "som combinado: uma mora só", dobra: "っ pequeno: não se lê, dobra a consoante seguinte", dobrada: "vem depois do っ: a consoante dobra", n: "o ん, sozinho numa mora", longa: "ー: alonga a vogal de antes", junta: "vogal que alonga a de antes" };
  /* nome: "Ler uma palavra, mora por mora" · matéria: Japonês · tema: JG01, JG02, JG03 */
  SIM.jaMorasLab = (el, F, o = {}) => { const P = o.lista || Z.ex(); let k = 0, ver = 0, junta = true;
    const q = base(el, `<div class="bts"><button class="bt peq" data-a="ant">← anterior</button><button class="bt peq" data-a="prox">próxima →</button><button class="bt peq" data-a="mais">mostrar a próxima mora</button><button class="bt peq" data-a="tudo">mostrar tudo</button></div><div class="bts escolha" style="margin-top:8px">vogais vizinhas: ${bts("j", ["juntar (som longo)", "deixar separadas"], 0)}</div><div style="margin-top:8px" data-v="ouv"></div>`);
    const est = () => { const p = P[k], l = Z.leitura(p.k, junta), ms = Z.moras(p.k); return { palavra: p.k, moras: ms, n: ms.length, passos: l ? l.passos.map((x) => x.r) : [], tipos: l ? l.passos.map((x) => x.t) : [], leitura: l ? l.r : null, fonte: p.r, bate: !!l && l.r === p.r.toLowerCase(), visto: ver, pt: p.pt, junta, k, total: P.length, grupo: p.g }; };
    const desenha = () => { const e = est(), todas = ver >= e.n, rot = (i) => e.passos[i] || { dobra: "(dobra)", longa: "(alonga)", junta: "(alonga)" }[e.tipos[i]] || "";
      q("[data-v=pal]").innerHTML = `<div>${grande(e.palavra)}</div>` + Z.casas(e.moras, null, { leit: e.moras.map((m, i) => (i < ver ? rot(i) : "?")), marca: ver < e.n ? [ver] : [] });
      q("[data-v=ouv]").innerHTML = Z.btOuvir(e.palavra) + ` <small data-v="voz" style="color:var(--ink3)"></small>`; Z.ligaOuvir(el, q("[data-v=voz]"));
      q("[data-v=lt]").innerHTML = vis("palavra", `${k + 1} de ${e.total}`) + vis("moras", e.n) + vis("leitura pela regra", todas ? e.leitura : "?") + vis("leitura da fonte", todas ? e.fonte : "?") + vis("sentido", todas ? e.pt : "?");
      q("[data-v=st]").innerHTML = todas ? `<b>${e.leitura}</b>${e.bate ? ": é a leitura que a fonte dá." : `; a fonte escreve <b>${e.fonte}</b>. ${e.grupo === "longa_sep" || e.grupo === "longa_mesmo" ? "A diferença está nas vogais vizinhas: a regra das letras não sabe se elas são do mesmo pedaço da palavra. Troque o botão de cima e compare." : ""}`} Sentido: ${e.pt}${P[k].en ? ` (na fonte: "${P[k].en}")` : ""}.`
        : ver ? `Mora ${ver}: ${grande(e.moras[ver - 1], 20)} ${EXPL[e.tipos[ver - 1]] || ""}${e.passos[ver - 1] ? `, lê-se <b>${e.passos[ver - 1]}</b>` : ""}.` : `Cada casa é uma <b>mora</b>, a unidade que o kana escreve. Tente ler antes de mostrar. A casa em destaque é a próxima.`; };
    const poe = (x) => { if (x.palavra !== undefined) { const i = typeof x.palavra === "number" ? x.palavra : P.findIndex((p) => p.k === x.palavra); if (i >= 0) { k = i; ver = 0; } } if (x.junta !== undefined) junta = !!x.junta; if (x.visto !== undefined) ver = Math.max(0, Math.min(Z.moras(P[k].k).length, +x.visto)); marca(el, "j", junta ? 0 : 1); desenha(); };
    el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { const a = b.dataset.a; if (a === "ant") poe({ palavra: (k + P.length - 1) % P.length }); else if (a === "prox") poe({ palavra: (k + 1) % P.length }); else if (a === "mais") poe({ visto: ver + 1 }); else poe({ visto: 99 }); }));
    el.querySelectorAll("[data-j]").forEach((b) => b.addEventListener("click", () => poe({ junta: +b.dataset.j === 0 })));
    SIM.jaMorasLab._ult = { poe, est }; desenha(); };

  /* nome: "A regra de leitura contra as palavras da fonte" · matéria: Japonês · tema: JG02 */
  SIM.jaRegraLeitura = (el, F) => { const GS = Object.keys(Z.GRUPOS); let ig = 0;
    const q = base(el, `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">${bts("g", GS.map((g) => Z.GRUPOS[g]), 0)}</div>`);
    const est = () => { const g = GS[ig], l = Z.ex(g), pl = Z.placarRomaji(); return { grupo: g, n: l.length, juntando: pl[g][0], semJuntar: pl[g][1], total: pl.total, linhas: l.map((e) => ({ k: e.k, fonte: e.r, a: Z.romaji(e.k, true), b: Z.romaji(e.k, false) })) }; };
    const desenha = () => { const e = est(), ok = (x, f) => (x === f.toLowerCase() ? `<td style="color:var(--ok)">${x} ✓</td>` : `<td style="color:var(--bad)">${x} ✗</td>`);
      q("[data-v=pal]").innerHTML = `<div style="overflow:auto"><table class="tb" style="margin:0 auto"><tr><th>palavra</th><th>leitura da fonte</th><th>regra, juntando as vogais</th><th>regra, sem juntar</th><th>sentido</th></tr>${Z.ex(e.grupo).map((x, i) => `<tr><td lang="ja" style="font:500 20px ${JA}">${x.k}</td><td><b>${x.r}</b></td>${ok(e.linhas[i].a, x.r)}${ok(e.linhas[i].b, x.r)}<td>${x.pt}</td></tr>`).join("")}</table></div>`;
      q("[data-v=lt]").innerHTML = vis("neste grupo, juntando", `${e.juntando} de ${e.n}`) + vis("neste grupo, sem juntar", `${e.semJuntar} de ${e.n}`) + vis("nas 36 palavras, juntando", `${e.total[0]} de ${e.total[2]}`) + vis("nas 36, sem juntar", `${e.total[1]} de ${e.total[2]}`);
      q("[data-v=st]").innerHTML = e.grupo === "longa_sep" ? `Aqui a regra de juntar <b>erra quase tudo</b>: nestas palavras as duas vogais pertencem a pedaços diferentes (a fonte as dá como exemplos de vogais separadas por uma fronteira dentro da palavra), e por isso são escritas separadas. Olhando só as letras do kana não dá para saber: é preciso conhecer a palavra.` : e.grupo === "longa_mesmo" ? `Nestas palavras as vogais estão no mesmo pedaço e formam um som longo: quem acerta é a regra de juntar. Repare em <i>Niigata</i>: a fonte escreve o <i>i</i> longo com duas letras, sem traço.` : `Neste grupo as duas versões da regra ${e.juntando === e.n && e.semJuntar === e.n ? "acertam tudo" : "diferem só onde há vogal longa"}. Os números são contados agora, comparando a regra com a leitura que a fonte escreve.`; };
    const poe = (o) => { if (o.grupo !== undefined) { const i = typeof o.grupo === "number" ? o.grupo : GS.indexOf(o.grupo); if (i >= 0) ig = i; } marca(el, "g", ig); desenha(); };
    el.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => poe({ grupo: +b.dataset.g })));
    SIM.jaRegraLeitura._ult = { poe, est }; desenha(); };

  /* nome: "Qual é a leitura?" · matéria: Japonês · tema: JG01, JG02, JG03 */
  SIM.jaLeQuiz = (el, F, o = {}) => { const ER = o.erradas || Z.leiturasErradas, P = (o.lista || Z.ex()).filter((e) => ER(e).length >= 3); let rnd = Math.random, k = -1, ops = [], certas = 0, total = 0, feito = false;
    const q = base(el, `<div class="bts"><button class="bt peq" data-a="prox">outra palavra</button></div>`);
    const est = () => ({ palavra: P[k].k, certa: P[k].r.toLowerCase(), ops: ops.slice(), certas, total, feito, n: P.length });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<div>${grande(P[k].k)}</div><div class="bts" style="justify-content:center;flex-wrap:wrap;margin-top:8px">${ops.map((t, i) => `<button class="bt" data-o="${i}" style="min-width:120px">${t}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("moras", Z.moras(P[k].k).length);
      q("[data-v=st]").innerHTML = msg || o.ajuda || "Escolha a leitura. As erradas são os tropeços de sempre: esquecer de dobrar a consoante, esquecer a vogal longa, ler o っ como <i>tsu</i>."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; feito = false; const er = ER(P[k]).slice(); for (let i = er.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [er[i], er[j]] = [er[j], er[i]]; }
      ops = er.slice(0, 3).concat([P[k].r.toLowerCase()]); for (let i = ops.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ops[i], ops[j]] = [ops[j], ops[i]]; } desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const ok = ops[i] === P[k].r.toLowerCase(); if (ok) certas++; const l = Z.leitura(P[k].k, Z.confere(P[k], true));
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${grande(P[k].k, 20)} = ${Z.moras(P[k].k).map((m, j) => `${grande(m, 18)} ${l.passos[j].r || "(" + (l.passos[j].t === "dobra" ? "dobra" : "alonga") + ")"}`).join(" · ")} = <b>${P[k].r.toLowerCase()}</b>: ${P[k].pt}.`);
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = true; if (ops[+b.dataset.o] === P[k].r.toLowerCase()) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === i) b.style.borderColor = "var(--bad)"; }); };
    el.querySelector("[data-a=prox]").addEventListener("click", nova);
    SIM.jaLeQuiz._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Escreva a leitura em letras latinas" · matéria: Japonês · tema: JG01, JG02, JG03 */
  SIM.jaEscreveLeitura = (el, F, o = {}) => { const P = o.lista || Z.ex(); let rnd = Math.random, k = -1, certas = 0, total = 0, feito = false;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="bts" style="justify-content:center;flex-wrap:wrap;margin:6px 0"><input data-v="in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="leitura em letras latinas" style="font:600 20px var(--f-text);padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);width:280px"><button class="bt" data-v="ok">conferir</button><button class="bt peq" data-v="prox">outra palavra</button></div><div data-v="tec"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"); Z.teclado(inp, q("[data-v=tec]"));
    const est = () => ({ palavra: P[k].k, certa: P[k].r.toLowerCase(), certas, total, feito, digitado: inp.value });
    const desenha = () => { q("[data-v=pal]").innerHTML = grande(P[k].k, 72); q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("moras", Z.moras(P[k].k).length); };
    const msg0 = "Escreva a leitura no sistema Hepburn. As teclas embaixo do campo põem as vogais com traço (ā, ī, ū, ē, ō) e o apóstrofo. Maiúsculas e espaços não contam; o traço e a consoante dobrada contam.";
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; feito = false; inp.value = ""; desenha(); q("[data-v=st]").innerHTML = msg0; };
    const confere = () => { if (feito || !inp.value.trim()) return; feito = true; total++; const ok = norm(inp.value) === norm(P[k].r); if (ok) certas++; desenha(); const st = q("[data-v=st]"), l = Z.leitura(P[k].k, Z.confere(P[k], true));
      st.innerHTML = `${ok ? "<b>Certo.</b>" : `<b>Ainda não.</b> Você escreveu <i data-v="dig"></i>.`} A leitura é <b>${P[k].r.toLowerCase()}</b> (${Z.moras(P[k].k).map((m, j) => `${grande(m, 18)} ${l.passos[j].r || "·"}`).join(" ")}): ${P[k].pt}.`; const d = st.querySelector("[data-v=dig]"); if (d) d.textContent = inp.value; };
    q("[data-v=ok]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", nova); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") confere(); });
    SIM.jaEscreveLeitura._ult = { est, nova, confere, poe: (x) => { if (x.palavra !== undefined) { const i = P.findIndex((p) => p.k === x.palavra); if (i >= 0) { k = i; feito = false; inp.value = ""; desenha(); q("[data-v=st]").innerHTML = msg0; } } if (x.texto !== undefined) inp.value = x.texto; }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
