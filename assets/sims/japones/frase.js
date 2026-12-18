/* Japonês · núcleo e laboratórios da frase (JG05 em diante): frases da fonte palavra por palavra, partículas, ordem e a cópula.
   Tudo sai de SIM.JA (GERADO): FRASES (modelos de frase com transliteração da Wikipedia "Japanese grammar" e "Japanese particles"),
   PARTS (partículas glosadas pela fonte e as listas por tipo da "Japanese particles") e COP (tabela da cópula).
   O site não escreve frase japonesa nenhuma: só mostra, corta e reordena as da fonte. As medidas são contadas na hora. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const PONT = "。、「」()（）？?！!…\".";
  Z.frLimpo = (t) => { let a = 0, b = t.length; while (a < b && PONT.includes(t[a])) a++; while (b > a && PONT.includes(t[b - 1])) b--; return t.slice(a, b); };
  Z.frases = (tema) => J().FRASES.filter((f) => !tema || f.temas.includes(tema));
  Z.frase = (id) => J().FRASES.find((f) => f.id === id);
  Z.partLeitura = (k) => { for (const t of J().PARTS.tipos) for (const i of t.itens) if (i.k === k) return i.r; return null; };
  Z.partTipos = (k) => J().PARTS.tipos.filter((t) => t.itens.some((i) => i.k === k));
  Z.partGlosa = (k) => J().PARTS.glosadas.find((x) => x.k === k) || null;
  Z.copForma = (kana) => J().COP.formas.find((f) => f.kana === kana) || null;
  /* as palavras de uma frase, com o que o site sabe dizer de cada uma: partícula (está numa lista da fonte E a transliteração da frase
     é a leitura que a lista dá), forma da cópula (está na tabela da fonte) ou "palavra" (o site não classifica) */
  Z.frTok = (f) => f.jp.map((w, i) => { const l = Z.frLimpo(w), ro = Z.frLimpo(f.ro[i] || "").toLowerCase(), grupo = /\s/.test(f.ro[i] || ""), pr = Z.partLeitura(l);
    const part = !grupo && pr !== null && pr === ro, cop = !grupo && !part && !!Z.copForma(l);
    return { i, jp: w, limpo: l, ro: f.ro[i], gl: f.gl ? f.gl[i] : null, grupo, tipo: part ? "part" : cop ? "cop" : "pal" }; });
  Z.frCompleta = (f) => /[。？?]$/.test(f.jp[f.jp.length - 1]) || /[.?]$/.test(f.en.replace(/\)$/, ""));
  Z.frAgrupada = (f) => f.ro.some((r) => /\s/.test(r));
  /* o que se pode contar nas frases de um tema */
  Z.placarFrase = (tema) => { const o = { n: 0, completas: 0, fimCop: 0, fimFinal: 0, fimCaso: 0, fimOutra: 0, partes: 0, partInicio: 0, partDepoisPal: 0, casoFim: [] };
    Z.frases(tema).forEach((f) => { if (Z.frAgrupada(f)) return; o.n++; const T = Z.frTok(f);
      T.forEach((t, i) => { if (t.tipo !== "part") return; o.partes++; if (i === 0) o.partInicio++; else o.partDepoisPal++; });
      if (!Z.frCompleta(f)) return; o.completas++; const u = T[T.length - 1], fin = J().PARTS.finais.some((x) => x.k === u.limpo);
      if (u.tipo === "cop") o.fimCop++; else if (u.tipo === "part" && fin) o.fimFinal++; else if (u.tipo === "part") { o.fimCaso++; o.casoFim.push(f.id); } else o.fimOutra++; }); return o; };
  Z.frCor = { part: "var(--acc)", cop: "var(--ok)", pal: "var(--ink)" };
  Z.frHtml = (f, o = {}) => { const T = Z.frTok(f); return `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:flex-start">${T.map((t) => `<div data-t="${t.i}" style="text-align:center;padding:6px 8px;border:1px solid ${o.marca && o.marca.includes(t.i) ? "var(--mod)" : "var(--line)"};border-radius:10px;min-width:46px;${o.clique ? "cursor:pointer;" : ""}${o.sel && o.sel.includes(t.i) ? "background:var(--bg3);" : ""}"><div style="color:${o.semCor ? "var(--ink)" : Z.frCor[t.tipo]}">${jp(t.jp, o.tam || 26)}</div>${o.semRo ? "" : `<div style="font-size:13px"><i>${t.ro}</i></div>`}${o.glosa && t.gl ? `<div style="font-size:11px;color:var(--ink3)">${t.gl}</div>` : ""}</div>`).join("")}</div>`; };
  Z.frLegenda = `<small style="color:var(--ink3)"><span style="color:var(--acc)">■</span> partícula (está nas listas da fonte) &nbsp; <span style="color:var(--ok)">■</span> forma da cópula (está na tabela da fonte) &nbsp; ■ as outras palavras, que o site não classifica</small>`;
  Z.copRot = (f) => `${f.tempoPt}, ${f.nivelPt}`;

  /* nome: "Frase da fonte, palavra por palavra" · matéria: Japonês · tema: JG05, JG06, JG07, JG08 */
  SIM.jaFrase = (el, F, o = {}) => { const P = Z.frases(o.tema); let k = 0, ro = true, gl = true, tr = true;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="ant">← anterior</button><button class="bt peq" data-a="prox">próxima →</button><button class="bt peq" data-a="ro">leitura</button><button class="bt peq" data-a="gl">glosa da fonte</button><button class="bt peq" data-a="tr">tradução</button></div><div class="palco" data-v="pal" style="padding:12px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const f = P[k], T = Z.frTok(f); return { id: f.id, k, n: P.length, palavras: T.length, tipos: T.map((t) => t.tipo), partes: T.filter((t) => t.tipo === "part").map((t) => t.limpo), ro, gl, tr, temGlosa: !!f.gl }; };
    const desenha = () => { const f = P[k], T = Z.frTok(f); q("[data-a=ro]").setAttribute("aria-pressed", String(ro)); q("[data-a=gl]").setAttribute("aria-pressed", String(gl)); q("[data-a=tr]").setAttribute("aria-pressed", String(tr));
      q("[data-v=pal]").innerHTML = Z.frHtml(f, { semRo: !ro, glosa: gl }) + `<div style="text-align:center;margin-top:10px;min-height:42px">${tr ? `<b>${f.pt}</b><br><small lang="en" style="color:var(--ink3)">Na fonte: "${f.en}"</small>` : `<span style="color:var(--ink3)">tradução escondida</span>`}</div><div style="text-align:center">${Z.btOuvir(f.jp.map(Z.frLimpo).join(""))} <small data-v="voz" style="color:var(--ink3)"></small></div>`;
      q("[data-v=lt]").innerHTML = vis("frase", `${k + 1} de ${P.length}`) + vis("palavras", T.length) + vis("partículas", T.filter((t) => t.tipo === "part").length) + vis("seção da fonte", f.sec.slice(0, 34));
      q("[data-v=st]").innerHTML = `${Z.frLegenda}<br>${f.gl ? "Esta frase tem glosa palavra a palavra na fonte (em inglês, com as etiquetas gramaticais em maiúsculas)." : "A fonte dá esta frase só com a leitura e a tradução, sem glosa."} Os espaços entre as palavras são da fonte, para estudo: o japonês escrito não os usa. A tradução para o português é do site.`; Z.ligaOuvir(el, q("[data-v=voz]")); };
    q("[data-a=ant]").addEventListener("click", () => { k = (k + P.length - 1) % P.length; desenha(); }); q("[data-a=prox]").addEventListener("click", () => { k = (k + 1) % P.length; desenha(); });
    q("[data-a=ro]").addEventListener("click", () => { ro = !ro; desenha(); }); q("[data-a=gl]").addEventListener("click", () => { gl = !gl; desenha(); }); q("[data-a=tr]").addEventListener("click", () => { tr = !tr; desenha(); });
    SIM.jaFrase._ult = { est, poe: (x) => { if (x.id) { const i = P.findIndex((f) => f.id === x.id); if (i >= 0) k = i; } if (x.k !== undefined) k = x.k; ["ro", "gl", "tr"].forEach((c) => { if (x[c] !== undefined) { if (c === "ro") ro = !!x[c]; if (c === "gl") gl = !!x[c]; if (c === "tr") tr = !!x[c]; } }); desenha(); } }; desenha(); };

  /* nome: "Ache as partículas da frase" · matéria: Japonês · tema: JG05, JG06, JG07, JG08 */
  SIM.jaAchaPart = (el, F, o = {}) => { const P = Z.frases(o.tema).filter((f) => !Z.frAgrupada(f) && Z.frTok(f).some((t) => t.tipo === "part")); let rnd = Math.random, k = -1, sel = [], feito = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt" data-a="ok">conferir</button><button class="bt peq" data-a="prox">outra frase</button></div><div class="palco" data-v="pal" style="padding:12px 6px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.frTok(P[k]).filter((t) => t.tipo === "part").map((t) => t.i);
    const est = () => ({ id: P[k].id, alvo: alvo(), sel: sel.slice(), feito, certas, total, n: P.length });
    const desenha = (msg) => { const f = P[k]; q("[data-v=pal]").innerHTML = Z.frHtml(f, { semCor: !feito, clique: !feito, sel, marca: feito ? alvo() : null }) + `<div style="text-align:center;margin-top:8px"><b>${f.pt}</b></div>`;
      if (!feito) el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => { const i = +b.dataset.t; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat([i]); desenha(); }));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("marcadas", sel.length) + vis("frases no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "Clique em todas as partículas da frase (as palavrinhas que vêm depois de outra palavra e dizem o papel dela) e depois em conferir. A cópula não é partícula."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; sel = []; feito = false; desenha(); };
    const confere = () => { if (feito) return; feito = true; total++; const a = alvo(), ok = a.length === sel.length && a.every((i) => sel.includes(i)); if (ok) certas++; const T = Z.frTok(P[k]);
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} As partículas desta frase (borda colorida): ${a.map((i) => { const g = Z.partTipos(T[i].limpo); return `${jp(T[i].limpo)} <i>${T[i].ro}</i> (${g.map((x) => x.pt).join("; ")})`; }).join(", ")}. O tipo entre parênteses é o da lista da fonte em que a partícula aparece; uma mesma partícula pode estar em mais de uma lista.`); };
    q("[data-a=ok]").addEventListener("click", confere); q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaAchaPart._ult = { est, nova, confere, marca: (ids) => { if (!feito) { sel = ids.slice(); desenha(); } }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Núcleo no fim: monte na ordem da fonte" · matéria: Japonês · tema: JG05 */
  SIM.jaOrdemFrase = (el, F, o = {}) => { const P = Z.frases(o.tema).filter((f) => !Z.frAgrupada(f) && f.jp.length >= 2 && f.jp.length <= 4 && new Set(f.jp).size === f.jp.length); let rnd = Math.random, k = -1, ord = [], posta = [], feito = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="limpa">recomeçar</button><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:12px 6px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ id: P[k].id, ordem: ord.slice(), posta: posta.slice(), feito, certas, total, n: P.length, certa: P[k].jp.map((_, i) => i) });
    const caixa = (f, i, at) => `<button class="bt" ${at} style="padding:4px 10px">${jp(f.jp[i], 26)}<br><small><i>${f.ro[i]}</i></small></button>`;
    const desenha = (msg) => { const f = P[k]; q("[data-v=pal]").innerHTML = `<div style="margin-bottom:8px">em português: <b>${f.pt}</b></div><div class="bts" style="justify-content:center;min-height:64px;border-bottom:1px dashed var(--line);padding-bottom:8px">${posta.map((i) => caixa(f, i, "disabled")).join("") || `<span style="color:var(--ink3)">clique nas palavras, na ordem japonesa</span>`}</div><div class="bts" style="justify-content:center;margin-top:8px">${ord.filter((i) => !posta.includes(i)).map((i) => caixa(f, i, `data-p="${i}"`)).join("")}</div>`;
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe(+b.dataset.p)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras", f.jp.length) + vis("itens no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "Monte o pedaço na ordem em que a fonte o escreve. Lembre: o que modifica vem antes, o núcleo vem por último, e a partícula vem depois da palavra a que se refere."; };
    const poe = (i) => { if (feito || posta.includes(i)) return; posta.push(i); const f = P[k]; if (posta.length === f.jp.length) { feito = true; total++; const ok = posta.every((x, j) => x === j); if (ok) certas++;
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} A fonte escreve ${f.jp.map((w) => jp(w)).join(" ")} (<i>${f.ro.join(" ")}</i>)${f.gl ? `, palavra por palavra: ${f.gl.join(" · ")}` : ""}. A última palavra é o núcleo.`); } else desenha(); };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; posta = []; feito = false; const id = P[k].jp.map((_, i) => i); do { ord = emb(id, rnd); } while (ord.every((x, j) => x === j)); desenha(); };
    q("[data-a=prox]").addEventListener("click", nova); q("[data-a=limpa]").addEventListener("click", () => { if (!feito) { posta = []; desenha(); } });
    SIM.jaOrdemFrase._ult = { est, nova, poe, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "は e が: os pares da fonte" · matéria: Japonês · tema: JG05 */
  SIM.jaTopico = (el, F) => { const PARES = [["g005", "g006", ["go_cao", "go_cao2"]], ["g048", "g049", []]].filter((p) => Z.frase(p[0]) && Z.frase(p[1])); let k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="bs"></div><div class="palco" data-v="pal" style="padding:12px 6px"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const dif = (a, b) => a.jp.map((w, i) => i).filter((i) => Z.frLimpo(a.jp[i]) !== Z.frLimpo(b.jp[b.jp.length - a.jp.length + i] || ""));
    const est = () => { const a = Z.frase(PARES[k][0]), b = Z.frase(PARES[k][1]); return { k, n: PARES.length, a: a.id, b: b.id, difA: dif(a, b).map((i) => Z.frLimpo(a.jp[i])), difB: dif(b, a).map((i) => Z.frLimpo(b.jp[i])) }; };
    const desenha = () => { const a = Z.frase(PARES[k][0]), b = Z.frase(PARES[k][1]); q("[data-v=bs]").innerHTML = PARES.map((p, i) => `<button class="bt peq" data-k="${i}" aria-pressed="${i === k}">par ${i + 1}: ${jp(Z.frase(p[0]).jp[0], 16)}</button>`).join("");
      el.querySelectorAll("[data-k]").forEach((x) => x.addEventListener("click", () => { k = +x.dataset.k; desenha(); }));
      q("[data-v=pal]").innerHTML = [[a, dif(a, b)], [b, dif(b, a)]].map(([f, d]) => `${Z.frHtml(f, { marca: d, glosa: true })}<div style="text-align:center;margin:6px 0 16px"><b>${f.pt}</b><br><small lang="en" style="color:var(--ink3)">Na fonte: "${f.en}"</small></div>`).join("");
      q("[data-v=st]").innerHTML = (PARES[k][2].map((n) => `${J().NOTAS[n].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${J().NOTAS[n].en}"</small>`).join("<br>") || "As duas frases vêm da seção da fonte sobre o が que aponta um só entre vários; a diferença de sentido é a que as duas traduções mostram.") + "<br>A borda colorida marca o que muda de uma frase para a outra."; };
    SIM.jaTopico._ult = { est, poe: (x) => { if (x.k !== undefined && PARES[x.k]) { k = x.k; desenha(); } } }; desenha(); };

  /* nome: "A cópula: da, desu e as outras formas" · matéria: Japonês · tema: JG05 */
  SIM.jaCopula = (el, F) => { const C = J().COP, TEMPOS = [...new Set(C.formas.map((f) => f.tempo))], NIVEIS = [...new Set(C.formas.map((f) => f.nivel))]; let esconde = false, sel = C.formas[0].kana; const visto = new Set();
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="esc"></button></div><div class="palco" data-v="pal" style="padding:10px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), em = (t, n) => C.formas.find((f) => f.tempo === t && f.nivel === n);
    const est = () => { const f = Z.copForma(sel); return { sel, r: f.r, tempo: f.tempo, nivel: f.nivel, esconde, revelados: visto.size, n: C.formas.length, casas: el.querySelectorAll("[data-c]").length, vazias: TEMPOS.length * NIVEIS.length - C.formas.length }; };
    const desenha = () => { const f = Z.copForma(sel); q("[data-a=esc]").textContent = esconde ? "mostrar as formas" : "esconder e lembrar"; q("[data-a=esc]").setAttribute("aria-pressed", String(esconde));
      q("[data-v=pal]").innerHTML = `<table class="tb" style="margin:0 auto"><tr><th></th>${NIVEIS.map((n) => `<th>${C.formas.find((x) => x.nivel === n).nivelPt}</th>`).join("")}</tr>${TEMPOS.map((t) => `<tr><th style="text-align:left">${C.formas.find((x) => x.tempo === t).tempoPt}</th>${NIVEIS.map((n) => { const x = em(t, n); return `<td>${x ? `<button class="bt peq" data-c="${x.kana}" aria-pressed="${x.kana === sel}" style="min-width:150px">${esconde && !visto.has(x.kana) ? "?" : `${jp(x.kana, 18)}<br><small><i>${x.r}</i></small>`}</button>` : `<small style="color:var(--ink3)">—</small>`}</td>`; }).join("")}</tr>`).join("")}</table>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { sel = b.dataset.c; visto.add(sel); desenha(); }));
      q("[data-v=lt]").innerHTML = vis("forma", (esconde && !visto.has(sel)) ? "?" : jp(sel, 20)) + vis("leitura", (esconde && !visto.has(sel)) ? "?" : f.r) + vis("o que é", Z.copRot(f));
      q("[data-v=st]").innerHTML = `Tabela "Conjugations of the copula" da fonte, só com as formas que ela escreve por inteiro (as ${C.compostas.length} que ela dá como "continuativa + …" ficam de fora). ${J().NOTAS.go_ja.pt} As casas com traço são as que a tabela não preenche com uma forma própria.`; };
    q("[data-a=esc]").addEventListener("click", () => { esconde = !esconde; visto.clear(); desenha(); });
    SIM.jaCopula._ult = { est, poe: (x) => { if (x.esconde !== undefined) { esconde = !!x.esconde; visto.clear(); } if (x.sel && Z.copForma(x.sel)) { sel = x.sel; visto.add(sel); } desenha(); } }; desenha(); };

  /* nome: "Que forma da cópula é esta?" · matéria: Japonês · tema: JG05 */
  SIM.jaCopulaQuiz = (el, F) => { const P = J().COP.formas; let rnd = Math.random, k = -1, modo = 0, ops = [], feito = false, certas = 0, total = 0, resp = -1;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-m="0">forma → o que é</button><button class="bt peq" data-m="1">o que é → forma</button><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), rot = (f) => (modo === 0 ? Z.copRot(f) : `${jp(f.kana, 20)} <i>${f.r}</i>`);
    const est = () => ({ forma: P[k].kana, certa: ops.indexOf(k), ops: ops.map((i) => P[i].kana), modo, feito, certas, total, n: P.length });
    const desenha = (msg) => { const f = P[k]; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.m === modo)));
      q("[data-v=pal]").innerHTML = `<div style="margin-bottom:10px">${modo === 0 ? `${jp(f.kana, 44)}<br><i>${f.r}</i>` : `<b style="font-size:20px">${Z.copRot(f)}</b>`}</div><div class="bts" style="justify-content:center;flex-wrap:wrap">${ops.map((i, j) => `<button class="bt" data-o="${j}" style="min-width:230px"${feito ? " disabled" : ""}>${rot(P[i])}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.addEventListener("click", () => responde(+b.dataset.o)); if (feito) { if (ops[+b.dataset.o] === k) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === resp) b.style.borderColor = "var(--bad)"; } });
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("formas no sorteio", P.length);
      q("[data-v=st]").innerHTML = msg || "Tempo (passado ou não), afirmação ou negação, e nível (informal, polida, respeitosa): as três coisas estão na forma."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k); k = n; feito = false; resp = -1; ops = emb(emb(P.map((_, i) => i).filter((i) => i !== k), rnd).slice(0, 3).concat([k]), rnd); desenha(); };
    const responde = (j) => { if (feito) return; feito = true; total++; resp = j; const ok = ops[j] === k; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(P[k].kana)} <i>${P[k].r}</i> = ${Z.copRot(P[k])}.`); };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { modo = +b.dataset.m; nova(); })); q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaCopulaQuiz._ult = { est, nova, responde, modo: (m) => { modo = m; nova(); }, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
