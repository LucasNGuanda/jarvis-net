/* Japonês · núcleo e laboratórios dos kanji em palavras (JG04): leituras on e kun, okurigana, furigana e as palavras da fonte.
   Tudo sai de SIM.JA (GERADO): KANJI (tabela "First grade" da Wikipedia "Kyōiku kanji" + kana dos verbetes do Wiktionary),
   KJW (palavras que a Wikipedia "Kanji" e "Okurigana" escrevem com a leitura) e FURI (o exemplo da "Furigana").
   Nenhuma leitura é escrita aqui. As medidas são contadas na hora, só nas leituras que têm kana conferido. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const sem = (s) => String(s).replace(/[-']/g, "").toLowerCase();

  Z.TIPO_L = { on: "on'yomi", kun: "kun'yomi" };
  Z.kj = (k) => J().KANJI.find((x) => x.k === k);
  /* uma leitura da tabela, desmontada: base (o que o kanji lê) e okurigana (o kana que fica de fora). O corte em kana só vale
     quando o verbete o marca no mesmo lugar em que a Wikipedia põe o hífen (conferido lendo o kana pela regra do site). */
  Z.kjLe = (K, l, tipo) => { const p = l.r.split("-"), base = p[0], oku = p.slice(1).join(""); let kb = null, ko = null;
    if (l.kana) { if (tipo === "kun" && l.corte) { const c = l.corte.split("-"), a = c[0], b = c.slice(1).join("").replace(/\./g, ""); if (a + b === l.kana && (sem(Z.romaji(a) || "") === sem(base) || (a.endsWith("っ") && sem(Z.romaji(l.kana) || "") === sem(l.r)))) { kb = a; ko = b; } else if (!oku) { kb = l.kana; ko = ""; } } else if (!oku) { kb = l.kana; ko = ""; } }
    return { k: K.k, pt: K.pt, tipo, r: l.r, base, oku, lida: sem(l.r), kana: l.kana, kb, ko, forma: kb === null ? null : K.k + ko, moras: kb === null ? null : Z.moras(kb).length }; };
  Z.kjLeituras = (K) => K.on.map((l) => Z.kjLe(K, l, "on")).concat(K.kun.map((l) => Z.kjLe(K, l, "kun")));
  Z.kjTodas = (soKana) => { const o = []; J().KANJI.forEach((K) => Z.kjLeituras(K).forEach((x) => { if (!soKana || x.kb !== null) o.push(x); })); return o; };
  /* a frase da fonte sobre a forma dos on'yomi: duas moras, e a segunda é alongamento (う, い), a vogal i, ku, ki, tsu, chi ou o n */
  Z.ON_2A = "いうくきつちん";
  Z.onForma = (x) => { if (x.kb === null) return null; const ms = Z.moras(x.kb); return { n: ms.length, m2: ms[1] || null, cabe: ms.length === 2 && Z.ON_2A.includes(ms[1]) }; };
  Z.placarOnForma = (tipo) => { const L = Z.kjTodas(true).filter((x) => x.tipo === tipo), o = { total: L.length, uma: 0, duas: 0, mais: 0, cabem: 0, fora: [] };
    L.forEach((x) => { const f = Z.onForma(x); if (f.n === 1) o.uma++; else if (f.n === 2) { o.duas++; if (f.cabe) o.cabem++; else o.fora.push(x); } else o.mais++; }); return o; };
  /* palpite só pela forma (regra do site, feita das frases da fonte): okurigana → kun; duas moras com a segunda da lista → on;
     duas moras fora da lista ou três e mais → kun; uma mora só → não decide */
  Z.palpiteOnKun = (x) => { if (x.oku) return { p: "kun", por: "tem okurigana" }; const f = Z.onForma(x); if (!f) return { p: null, por: "sem kana conferido" };
    if (f.n === 1) return { p: null, por: "uma mora só: a forma não decide" }; if (f.cabe) return { p: "on", por: `duas moras, e a segunda é ${f.m2}` }; return { p: "kun", por: f.n === 2 ? `duas moras, mas a segunda (${f.m2}) não é das que a fonte lista` : `${f.n} moras` }; };
  Z.placarPalpite = () => { const L = Z.kjTodas(true), o = { total: L.length, decididas: 0, certas: 0, indecisas: 0, erradas: [] };
    L.forEach((x) => { const p = Z.palpiteOnKun(x).p; if (!p) { o.indecisas++; return; } o.decididas++; if (p === x.tipo) o.certas++; else o.erradas.push(x); }); return o; };
  Z.placarOku = () => { const o = { on: [0, 0], kun: [0, 0] }; J().KANJI.forEach((K) => { K.on.forEach((l) => { o.on[1]++; if (l.r.includes("-")) o.on[0]++; }); K.kun.forEach((l) => { o.kun[1]++; if (l.r.includes("-")) o.kun[0]++; }); }); return o; };
  Z.placarTem = () => { const o = { n: 0, ambas: 0, soOn: [], soKun: [], maxK: null, max: 0 }; J().KANJI.forEach((K) => { o.n++; const t = K.on.length + K.kun.length; if (t > o.max) { o.max = t; o.maxK = K.k; } if (K.on.length && K.kun.length) o.ambas++; else if (K.on.length) o.soOn.push(K.k); else o.soKun.push(K.k); }); return o; };
  /* palavras escritas com um kanji do primeiro ano: cada leitura kun com kana conferido (o kanji sozinho, ou kanji + okurigana) */
  Z.kjPalavras = () => { const o = []; Z.kjTodas(true).filter((x) => x.tipo === "kun").forEach((x) => { o.push({ forma: x.forma, k: x.k, kana: x.kana, kb: x.kb, ko: x.ko, r: x.lida, rh: x.r, pt: x.pt }); }); return o; };
  Z.kjComOku = () => Z.kjPalavras().filter((w) => w.ko);
  Z.kjAceitas = (forma) => [...new Set(Z.kjPalavras().filter((w) => w.forma === forma).map((w) => w.r))];
  Z.ruby = (base, kana, tam, esconde) => `<ruby lang="ja" style="font:500 ${tam || 30}px/2 ${JA}">${base}<rt style="font-size:.45em;${esconde ? "visibility:hidden" : ""}">${kana}</rt></ruby>`;
  Z.kjRuby = (w, tam, esconde) => Z.ruby(w.k, w.kb, tam, esconde) + (w.ko ? `<span lang="ja" style="font:500 ${tam || 30}px/2 ${JA}">${w.ko}</span>` : "");
  /* formas escritas possíveis para uma leitura em kana: o kanji no lugar das primeiras i letras (i = 1 … todas) */
  Z.kjCortes = (k, kana) => { const cs = [...kana]; return cs.map((_, i) => k + cs.slice(i + 1).join("")); };
  /* tenta montar a leitura de uma palavra com as leituras de cada kanji na tabela (kana lê a si mesmo). Não escolhe: devolve a primeira
     montagem que fecha, ou o motivo de não fechar ("fora" = há kanji fora da lista do primeiro ano; "nao" = nenhuma combinação dá a leitura) */
  Z.compoe = (w, r) => { const alvo = sem(r), cs = [...w], fora = cs.filter((c) => !Z.ehKana(c) && !Z.kj(c)); if (fora.length) return { ok: false, motivo: "fora", fora };
    const vai = (i, resto) => { if (i === cs.length) return resto === "" ? [] : null; const c = cs[i];
      if (Z.ehKana(c)) { const rr = sem(Z.romaji(c) || "?"); if (!resto.startsWith(rr)) return null; const t = vai(i + 1, resto.slice(rr.length)); return t ? [{ c, tipo: "kana", r: rr, kana: c }].concat(t) : null; }
      for (const x of Z.kjLeituras(Z.kj(c))) { const b = sem(x.base); if (!resto.startsWith(b)) continue; const t = vai(i + 1, resto.slice(b.length)); if (t) return [{ c, tipo: x.tipo, r: x.base, kana: x.kb }].concat(t); }
      return null; };
    const partes = vai(0, alvo); return partes ? { ok: true, partes, tipo: partes.filter((p) => p.tipo !== "kana").map((p) => p.tipo).join("-") } : { ok: false, motivo: "nao", fora: [] }; };
  Z.FONTE_DIZ = { kun: "kun'yomi", on: "on'yomi", "on-on": "on-on (as duas partes com on'yomi)", "kun-on": "kun-on (a primeira parte kun, a segunda on)" };
  Z.kjw = (w) => J().KJW.find((x) => x.w === w);
  Z.compoeTxt = (c) => c.ok ? c.partes.map((p) => `${jp(p.c, 20)} <i>${p.r}</i>${p.tipo === "kana" ? " (kana)" : ` (${p.tipo})`}`).join(" + ") : c.motivo === "fora" ? `não se monta com a tabela do site: ${c.fora.map((x) => jp(x, 20)).join(", ")} ${c.fora.length > 1 ? "não são" : "não é"} do primeiro ano` : "nenhuma combinação das leituras da tabela dá esta leitura";

  /* nome: "As leituras de um kanji: on e kun" · matéria: Japonês · tema: JG04 */
  SIM.jaKjLeituras = (el, F) => { const KS = J().KANJI; let k = KS[0].k;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ks" style="flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:10px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const K = Z.kj(k), L = Z.kjLeituras(K); return { k, pt: K.pt, linhas: L.map((x) => ({ tipo: x.tipo, r: x.r, kana: x.kana, forma: x.forma, moras: x.moras, palpite: Z.palpiteOnKun(x).p })), on: Z.placarOnForma("on"), kun: Z.placarOnForma("kun"), palpite: Z.placarPalpite() }; };
    const desenha = () => { const K = Z.kj(k), L = Z.kjLeituras(K), pp = Z.placarPalpite(), po = Z.placarOnForma("on"), pk = Z.placarOnForma("kun");
      q("[data-v=ks]").innerHTML = KS.map((x) => `<button class="bt peq" data-k="${x.k}" aria-pressed="${x.k === k}" style="min-width:34px;padding:2px 4px">${jp(x.k, 20)}</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { k = b.dataset.k; desenha(); }));
      q("[data-v=pal]").innerHTML = `<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;justify-content:center"><div style="text-align:center;min-width:120px">${jp(K.k, 92)}<br><b>${K.pt}</b><br><small style="color:var(--ink3)">${K.tracos} ${K.tracos === 1 ? "traço" : "traços"}</small></div><table class="tb" style="margin:0"><tr><th>tipo</th><th>leitura</th><th>em kana</th><th>escreve-se</th><th>moras do kanji</th><th>palpite pela forma</th></tr>${L.map((x) => { const p = Z.palpiteOnKun(x); return `<tr><td>${x.tipo}</td><td><b>${x.r}</b></td><td>${x.kana ? jp(x.kana, 18) : "sem kana conferido"}</td><td>${x.forma ? jp(x.forma, 20) : "—"}</td><td>${x.moras === null ? "—" : x.moras}</td><td>${p.p ? `${p.p} ${p.p === x.tipo ? "✓" : "✗"}` : "não decide"} <small style="color:var(--ink3)">(${p.por})</small></td></tr>`; }).join("")}</table></div>`;
      q("[data-v=lt]").innerHTML = vis("on com duas moras", `${po.duas} de ${po.total}`) + vis("dessas, a 2ª mora é da lista", `${po.cabem} de ${po.duas}`) + vis("kun com duas moras e 2ª da lista", `${pk.cabem} de ${pk.total}`) + vis("palpite pela forma acerta", `${pp.certas} de ${pp.decididas}`);
      q("[data-v=st]").innerHTML = `No hífen acaba o que o kanji lê; o resto é okurigana, escrito em hiragana. O "palpite pela forma" é uma regra do site montada com as frases da fonte (okurigana → kun; duas moras com a segunda em ${[...Z.ON_2A].map((c) => jp(c, 16)).join(" ")} → on; o resto → kun; uma mora só não decide). Ela é medida nas ${pp.total} leituras com kana conferido: decide ${pp.decididas} e erra ${pp.erradas.length}. Não é regra da língua.`; };
    SIM.jaKjLeituras._ult = { est, poe: (x) => { if (x.k && Z.kj(x.k)) { k = x.k; desenha(); } } }; desenha(); };

  /* nome: "On ou kun? Decida pela leitura" · matéria: Japonês · tema: JG04 */
  SIM.jaOnKun = (el, F) => { const P = Z.kjTodas(true); let rnd = Math.random, i = -1, certas = 0, total = 0, feito = false, resp = null;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra leitura</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), OPS = ["on", "kun"], ROT = { on: "on'yomi: veio do chinês", kun: "kun'yomi: palavra japonesa nativa" };
    const est = () => ({ kanji: P[i].k, leitura: P[i].r, kana: P[i].kana, certa: P[i].tipo, palpite: Z.palpiteOnKun(P[i]).p, certas, total, feito, n: P.length });
    const desenha = (msg) => { const x = P[i]; q("[data-v=pal]").innerHTML = `<div>${jp(x.k, 84)}</div><div style="margin:4px 0 10px">lido <b>${x.r}</b> ${jp(x.kana, 22)}</div><div class="bts" style="justify-content:center">${OPS.map((t, j) => `<button class="bt" data-o="${j}" style="min-width:230px"${feito ? " disabled" : ""}>${ROT[t]}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { const t = OPS[+b.dataset.o]; if (t === x.tipo) b.style.borderColor = "var(--ok)"; else if (t === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("leituras no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "Olhe a forma da leitura: tem hífen (okurigana)? Quantas moras? Como termina? Depois confira com a tabela."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === i); i = n; feito = false; resp = null; desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = OPS[j]; const x = P[i], ok = resp === x.tipo, p = Z.palpiteOnKun(x); if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Na tabela da fonte, <b>${x.r}</b> é leitura <b>${x.tipo}</b> de ${jp(x.k)} (${x.pt}). O palpite pela forma ${p.p ? `dizia ${p.p} (${p.por}): ${p.p === x.tipo ? "acertou" : "errou, e é por isso que ele é só um palpite"}` : `não decidia (${p.por})`}.`); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaOnKun._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; i = -1; nova(); } }; nova(); };

  /* nome: "Okurigana: onde acaba o kanji" · matéria: Japonês · tema: JG04 */
  SIM.jaOkuri = (el, F) => { const P = Z.kjPalavras().filter((w) => [...w.kana].length >= 2 && Z.kjPalavras().filter((y) => y.k === w.k && y.kana === w.kana).length === 1); let rnd = Math.random, i = -1, ops = [], certas = 0, total = 0, feito = false, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra palavra</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ kanji: P[i].k, kana: P[i].kana, leitura: P[i].rh, ops: ops.slice(), certa: P[i].forma, certas, total, feito, n: P.length, comOku: P.filter((w) => w.ko).length });
    const desenha = (msg) => { const w = P[i]; q("[data-v=pal]").innerHTML = `<div>${jp(w.kana, 44)} <span style="color:var(--ink3)">+</span> ${jp(w.k, 60)}</div><div style="margin:2px 0 10px">a palavra é <b>${feito ? w.rh : w.r}</b>; o kanji é ${jp(w.k)} (${w.pt})</div><div class="bts" style="justify-content:center;flex-wrap:wrap">${ops.map((t, j) => `<button class="bt" data-o="${j}" style="min-width:110px"${feito ? " disabled" : ""}>${jp(t, 26)}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (ops[+b.dataset.o] === w.forma) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras no sorteio", P.length) + vis("com okurigana", P.filter((y) => y.ko).length);
      q("[data-v=st]").innerHTML = msg || "A palavra está em kana. Escolha como ela fica escrita com o kanji: o kanji entra no lugar das primeiras letras, e o que sobrar fica em hiragana (okurigana). Às vezes não sobra nada."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === i); i = n; feito = false; resp = -1; const w = P[i]; let c = Z.kjCortes(w.k, w.kana); c = [w.forma].concat(emb(c.filter((t) => t !== w.forma), rnd).slice(0, 3)); c.push(w.k + w.kana); ops = emb([...new Set(c)], rnd); desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const w = P[i], ok = ops[j] === w.forma; if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} A tabela da fonte escreve a leitura <b>${w.rh}</b>: ${w.ko ? `o kanji lê ${jp(w.kb)} e ${jp(w.ko)} fica de fora, como okurigana` : "sem hífen, o kanji cobre a palavra inteira e não há okurigana"}. Escreve-se ${Z.kjRuby(w, 28)}.`); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaOkuri._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; i = -1; nova(); } }; nova(); };

  /* nome: "Furigana: a leitura em cima do kanji" · matéria: Japonês · tema: JG04 */
  SIM.jaFurigana = (el, F) => { const P = Z.kjPalavras(), FU = J().FURI; let escondido = false, sel = -1; const visto = new Set();
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="esc"></button><button class="bt peq" data-a="tudo">mostrar todas de novo</button></div><div class="palco" data-v="pal" style="padding:10px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ n: P.length, escondido, sel, forma: sel >= 0 ? P[sel].forma : null, kana: sel >= 0 ? P[sel].kana : null, revelados: visto.size, rts: [...el.querySelectorAll("[data-w] rt")].filter((r) => r.style.visibility !== "hidden").length, exemplo: FU.w + " " + FU.kana });
    const desenha = () => { q("[data-a=esc]").textContent = escondido ? "mostrar o furigana" : "esconder o furigana"; q("[data-a=esc]").setAttribute("aria-pressed", String(escondido));
      q("[data-v=pal]").innerHTML = `<div style="margin-bottom:6px">${Z.ruby(FU.w, FU.kana, 40)} <small style="color:var(--ink3)">o exemplo da fonte</small></div><div style="display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center">${P.map((w, j) => `<button class="bt" data-w="${j}" aria-pressed="${j === sel}" style="padding:0 8px;min-width:0">${Z.kjRuby(w, 26, escondido && !visto.has(j))}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { sel = +b.dataset.w; visto.add(sel); desenha(); }));
      q("[data-v=lt]").innerHTML = vis("palavras", P.length) + vis("furigana", escondido ? `escondido (${visto.size} reveladas)` : "à mostra") + (sel >= 0 ? vis("leitura", P[sel].r) + vis("sentido do kanji", P[sel].pt) : "");
      q("[data-v=st]").innerHTML = (sel >= 0 ? `${Z.kjRuby(P[sel], 26)}: lê-se <b>${P[sel].r}</b> (${jp(P[sel].kana)}). O furigana ${jp(P[sel].kb)} fica só em cima do kanji${P[sel].ko ? `; o okurigana ${jp(P[sel].ko)} já está em kana e não precisa` : ""}. ${Z.btOuvir(P[sel].kana)} <small data-v="voz" style="color:var(--ink3)"></small><br>` : "") + `Estas são as leituras kun dos kanji do primeiro ano que têm kana conferido, escritas com o kanji. A tabela da fonte não diz quais delas são palavras completas e quais só aparecem dentro de outras palavras. Esconda o furigana, tente ler, e clique para conferir. O sentido mostrado é o do kanji na tabela da fonte.`;
      Z.ligaOuvir(el, q("[data-v=voz]")); };
    q("[data-a=esc]").addEventListener("click", () => { escondido = !escondido; visto.clear(); desenha(); }); q("[data-a=tudo]").addEventListener("click", () => { visto.clear(); sel = -1; desenha(); });
    SIM.jaFurigana._ult = { est, poe: (x) => { if (x.escondido !== undefined) { escondido = !!x.escondido; visto.clear(); } if (x.sel !== undefined) { sel = x.sel; if (sel >= 0) visto.add(sel); } desenha(); } }; desenha(); };

  /* nome: "Um kanji, várias leituras: as palavras da fonte" · matéria: Japonês · tema: JG04 */
  SIM.jaKjFonte = (el, F) => { const W = J().KJW; let w = W[0].w;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ws" style="flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:10px 0"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const x = Z.kjw(w); return { w, leituras: x.l.map((l) => { const c = Z.compoe(w, l.r); return { r: l.r, pt: l.pt, fonte: l.fonte, ok: c.ok, tipo: c.ok ? c.tipo : null, motivo: c.ok ? null : c.motivo }; }), n: W.length }; };
    const desenha = () => { const x = Z.kjw(w);
      q("[data-v=ws]").innerHTML = W.map((y) => `<button class="bt peq" data-w="${y.w}" aria-pressed="${y.w === w}" style="padding:2px 8px">${jp(y.w, 20)}${y.l.length > 1 ? ` <small>×${y.l.length}</small>` : ""}</button>`).join("");
      el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.w; desenha(); }));
      q("[data-v=pal]").innerHTML = `<div style="text-align:center;margin-bottom:8px">${jp(w, 72)}</div><table class="tb" style="margin:0 auto"><tr><th>leitura</th><th>sentido</th><th>na fonte</th><th>a fonte diz que é</th><th>montagem com a tabela do site</th></tr>${x.l.map((l) => { const c = Z.compoe(w, l.r); return `<tr><td><b>${l.r}</b></td><td>${l.pt}</td><td><small lang="en">${l.en}</small></td><td>${l.fonte ? Z.FONTE_DIZ[l.fonte] : "a frase não diz"}</td><td>${Z.compoeTxt(c)}</td></tr>`; }).join("")}</table>`;
      const n = J().NOTAS[x.l[0].nota]; q("[data-v=st]").innerHTML = `${n.pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${n.en}"</small><br>A última coluna é conta do site: ele tenta fechar a leitura da palavra com as leituras de cada kanji na tabela do primeiro ano, e diz quando não fecha. Não é a fonte que monta.`; };
    SIM.jaKjFonte._ult = { est, poe: (x) => { if (x.w && Z.kjw(x.w)) { w = x.w; desenha(); } } }; desenha(); };

  /* nome: "Escreva a leitura da palavra com kanji" · matéria: Japonês · tema: JG04 */
  SIM.jaKjEscreve = (el, F) => { const todas = Z.kjPalavras(), P = [...new Set(todas.map((w) => w.forma))].map((f) => todas.find((w) => w.forma === f)); let rnd = Math.random, i = -1, certas = 0, total = 0, feito = false;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="bts" style="justify-content:center;flex-wrap:wrap;margin:6px 0"><input data-v="in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="leitura em letras latinas" style="font:600 20px var(--f-text);padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);width:280px"><button class="bt" data-v="ok">conferir</button><button class="bt peq" data-v="prox">outra palavra</button></div><div data-v="tec"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]"); Z.teclado(inp, q("[data-v=tec]")); const norm = (s) => Z.normLeitura(String(s).replace(/-/g, ""));
    const est = () => ({ forma: P[i].forma, aceitas: Z.kjAceitas(P[i].forma), certas, total, feito, digitado: inp.value, n: P.length });
    const msg0 = "Escreva como se lê a palavra (o kanji sozinho ou com o okurigana), no sistema Hepburn. Se o kanji sozinho tem mais de uma leitura kun na tabela, qualquer uma delas vale.";
    const desenha = () => { q("[data-v=pal]").innerHTML = `${jp(P[i].forma, 72)}<br><small style="color:var(--ink3)">sentido do kanji: ${P[i].pt}</small>`; q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras no sorteio", P.length); };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === i); i = n; feito = false; inp.value = ""; desenha(); q("[data-v=st]").innerHTML = msg0; };
    const confere = () => { if (feito || !inp.value.trim()) return; feito = true; total++; const ac = Z.kjAceitas(P[i].forma), ok = ac.map(norm).includes(norm(inp.value)); if (ok) certas++; desenha(); const st = q("[data-v=st]"), ws = todas.filter((w) => w.forma === P[i].forma);
      st.innerHTML = `${ok ? "<b>Certo.</b>" : `<b>Ainda não.</b> Você escreveu <i data-v="dig"></i>.`} ${ws.map((w) => `${Z.kjRuby(w, 26)} <b>${w.rh}</b>`).join(" · ")}.`; const d = st.querySelector("[data-v=dig]"); if (d) d.textContent = inp.value; };
    q("[data-v=ok]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", nova); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") confere(); });
    SIM.jaKjEscreve._ult = { est, nova, confere, poe: (x) => { if (x.forma !== undefined) { const j = P.findIndex((p) => p.forma === x.forma); if (j >= 0) { i = j; feito = false; inp.value = ""; desenha(); q("[data-v=st]").innerHTML = msg0; } } if (x.texto !== undefined) inp.value = x.texto; }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; i = -1; nova(); } }; nova(); };
})();
