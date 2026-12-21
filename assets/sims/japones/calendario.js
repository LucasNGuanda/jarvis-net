/* Japonês · horas, datas e tempo (JG15).
   Tudo sai de SIM.JA.CAL (GERADO, "Japanese calendar": meses, dias da semana, dias do mês, os três jun) e de SIM.JA.NUMS
   ("Japanese counter word": as colunas de tempo da tabela das exceções e a tabela das mudanças de som).
   A fonte só escreve a leitura em letras latinas (sem kana) para meses, dias e semana: o site também não mostra kana deles.
   Do site, e medido (placares calculados na hora):
   - mês = leitura do número + gatsu: com as leituras preferidas (yon, nana, kyū), 9 de 12; com as alternativas shi, shichi, ku,
     12 de 12 (a frase da fonte diz que 月 só aceita certas alternativas);
   - dia do mês acima de 10 = leitura on do número + nichi: a primeira forma da lista em 18 de 21, alguma forma em 20 de 21
     (só 20, hatsuka, foge); do 1 ao 10, a lista da fonte;
   - hora = número + ji, com a tabela das exceções nos casos que ela lista; minutos = número + fun pela tabela das mudanças de som
     (JG14), só de 1 a 10, que é o que as tabelas da fonte cobrem. Hora que a fonte não escreve é montagem do site. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  const C = () => J().CAL;
  const sem = (r) => String(r).replace(/[-\s]/g, "");
  const ALT = { 4: "shi", 7: "shichi", 9: "ku" };
  /* leitura do número com as alternativas trocadas (só na última parte): alt = true troca 4, 7 e 9; alt = "on" troca só o 7 (shichi é a leitura on; nana é kun) */
  Z.calNum = (n, alt) => { const r = sem(Z.nmLe(n).r); if (!alt) return r; const u = n % 10, p = { 4: "yon", 7: "nana", 9: "kyū" }[u]; if (alt === "on" && u !== 7) return r; return p && r.endsWith(p) ? r.slice(0, -p.length) + ALT[u] : r; };
  Z.calMeses = () => C().meses;
  Z.calMesRegra = (m, o) => Z.calNum(m, o && o.alt) + "gatsu";
  Z.placarMes = (o) => { const p = { total: 0, bate: 0, foge: [] }; Z.calMeses().forEach((m) => { p.total++; if (Z.calMesRegra(m.n, o) === m.r) p.bate++; else p.foge.push(m.k); }); return p; };
  Z.calDias = () => C().dias;
  Z.calDiaRegra = (d) => (d > 10 ? Z.calNum(d, "on") + "nichi" : null);
  Z.placarDia = () => { const p = { total: 0, pri: 0, alguma: 0, foge: [], so2: [] }; Z.calDias().forEach((x) => { if (x.d <= 10) return; p.total++; const g = Z.calDiaRegra(x.d), rs = x.r.map(sem);
    if (rs[0] === g) p.pri++; if (rs.includes(g)) { p.alguma++; if (rs[0] !== g) p.so2.push(x.k); } else p.foge.push(x.k); }); return p; };
  Z.calIrreg = (x) => x.d <= 10 || Z.calDiaRegra(x.d) !== sem(x.r[0]);
  Z.calSemana = () => C().semana;
  /* horas: a célula da coluna 時 da tabela das exceções, quando existe; senão número + ji */
  Z.calExc = (n, col) => { const l = J().NUMS.exc.find((x) => x.num === String(n)); return l && l.c[col] ? sem(l.c[col]) : null; };
  Z.calHora = (h) => { const e = Z.calExc(h, "ji"); return e ? { r: e, de: "tabela das exceções" } : { r: Z.calNum(h) + "ji", de: "regra: número + ji (montagem do site)" }; };
  Z.placarHora = () => { const p = { total: 0, bate: 0, foge: [] }; J().NUMS.exc.forEach((l) => { if (!l.c.ji) return; p.total++; const n = +l.num; if (Z.calNum(n) + "ji" === sem(l.c.ji)) p.bate++; else p.foge.push(`${n}: ${l.c.ji}`); }); return p; };
  Z.calMin = (m) => { if (!(m >= 1 && m <= 10)) return null; const e = Z.calExc(m, "fun"), f = Z.ctLe(m, { k: "ふん", r: "fun" }); return { r: e ? [e] : f.map((x) => x.r), de: e ? "tabela das exceções" : "tabela das mudanças de som (JG14)", regra: f.map((x) => x.r) }; };
  Z.calDiaN = (d) => Z.calDias().find((x) => x.d === d);
  /* itens de leitura com a forma escrita pela fonte */
  Z.calItens = () => { const out = []; Z.calMeses().forEach((m) => out.push({ tipo: "mês", kj: m.k, r: m.r, pt: m.pt }));
    Z.calDias().forEach((x) => out.push({ tipo: "dia", kj: x.k, r: sem(x.r[0]), todas: x.r.map(sem), pt: `dia ${x.d}` }));
    J().NUMS.exc.forEach((l) => { if (l.c.ji && +l.num <= 12) out.push({ tipo: "hora", kj: Z.NM_DIG[+l.num] + "時", r: sem(l.c.ji), pt: `${l.num} horas` }); }); return out; };
  Z.calErradas = (it) => { const out = [], ok = it.todas || [it.r]; const poe = (r) => { if (r && !ok.includes(r) && !out.includes(r)) out.push(r); };
    if (it.tipo === "mês") { const n = Z.calMeses().find((m) => m.k === it.kj).n; poe(Z.calMesRegra(n)); poe(Z.calNum(n, true) + "tsuki"); poe(Z.calNum(n) + "getsu"); Z.calMeses().filter((m) => Math.abs(m.n - n) === 1).forEach((m) => poe(m.r)); }
    if (it.tipo === "dia") { const d = +it.pt.split(" ")[1]; poe(Z.calNum(d) + "nichi"); poe(Z.calNum(d, "on") + "nichi"); poe(Z.calNum(d) + "ka"); const t = J().NUMS.trad.find((x) => x.n === d); if (t) poe(t.r); [d - 1, d + 1].forEach((e) => { const x = Z.calDiaN(e); if (x) poe(sem(x.r[0])); }); }
    if (it.tipo === "hora") { const n = +it.pt.split(" ")[0]; poe(Z.calNum(n) + "ji"); poe(Z.calNum(n, true) + "jikan"); poe(Z.calNum(n) + "jikan"); }
    return out; };

  /* nome: "Os meses: número + gatsu" · matéria: Japonês · tema: JG15 */
  SIM.jaCalMes = (el, F) => { let sel = 4, alt = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ms" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt peq" data-a="alt" aria-pressed="false">4, 7 e 9 com shi, shichi, ku</button></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const m = Z.calMeses()[sel - 1]; return { n: sel, alt, regra: Z.calMesRegra(sel, { alt }), fonte: m.r, placar: Z.placarMes({ alt }) }; };
    const desenha = () => { const m = Z.calMeses()[sel - 1], g = Z.calMesRegra(sel, { alt }), p = Z.placarMes({ alt });
      q("[data-v=ms]").innerHTML = Z.calMeses().map((x) => `<button class="bt peq" data-m="${x.n}" aria-pressed="${x.n === sel}" lang="ja" style="font-family:${JA}">${x.k}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${jp(m.k, 34)}</p><p>${m.pt}</p><p>regra: <i>${Z.calNum(sel, alt)}</i> + <i>gatsu</i> = <b><i>${g}</i></b></p><p>fonte: <b><i>${m.r}</i></b> ${g === m.r ? "· bate" : "· <b>não bate</b>"}</p>`;
      q("[data-v=lt]").innerHTML = vis("meses que a regra refaz", `${p.bate} de ${p.total}`) + vis("fogem", p.foge.join(" ") || "nenhum");
      q("[data-v=st]").innerHTML = alt ? "Com shi, shichi e ku, os 12 batem: 月 é um dos contadores que \"só aceitam certas alternativas\" (frase da fonte)." : "Com as leituras preferidas (yon, nana, kyū), abril, julho e setembro fogem."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.m) sel = +t.dataset.m; else if (t.dataset.a === "alt") { alt = !alt; t.setAttribute("aria-pressed", String(alt)); } desenha(); });
    SIM.jaCalMes._ult = { est, poe: (n, a) => { sel = n; if (a !== undefined) alt = a; desenha(); } }; desenha(); };

  /* nome: "Os dias do mês" · matéria: Japonês · tema: JG15 */
  SIM.jaCalDias = (el, F) => { let sel = 1;
    el.insertAdjacentHTML("beforeend", `<div data-v="gr" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:520px;margin:0 auto"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const x = Z.calDiaN(sel); return { d: sel, fonte: x.r, regra: Z.calDiaRegra(sel), irreg: Z.calIrreg(x), placar: Z.placarDia() }; };
    const desenha = () => { const x = Z.calDiaN(sel), g = Z.calDiaRegra(sel), p = Z.placarDia();
      q("[data-v=gr]").innerHTML = Z.calDias().map((y) => `<button class="bt peq" data-d="${y.d}" aria-pressed="${y.d === sel}" style="${Z.calIrreg(y) ? "border-style:dashed" : ""}">${y.d}</button>`).join("");
      q("[data-v=pal]").innerHTML = `<p>${jp(x.k, 34)}</p><p>fonte: ${x.r.map((r, i) => `<b><i>${r}</i></b>${i ? " (também)" : ""}`).join(", ")}</p>` +
        (g ? `<p>regra (on + nichi): <i>${g}</i> · ${x.r.map(sem).includes(g) ? (sem(x.r[0]) === g ? "bate" : "bate com a segunda forma") : "<b>não bate</b>"}</p>` : `<p><small>Até o dia 10 a fonte usa a leitura kun: a forma vem da lista.</small></p>`);
      q("[data-v=lt]").innerHTML = vis("dias 11 a 31: primeira forma", `${p.pri} de ${p.total}`) + vis("alguma forma", `${p.alguma} de ${p.total}`) + vis("fogem", p.foge.join(" ") || "nenhum");
      q("[data-v=st]").innerHTML = "Botão tracejado = dia irregular (até o 10, e os que a regra não dá como primeira forma)."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t && t.dataset.d) { sel = +t.dataset.d; desenha(); } });
    SIM.jaCalDias._ult = { est, poe: (d) => { sel = d; desenha(); } }; desenha(); };

  /* nome: "Que dia da semana é este?" · matéria: Japonês · tema: JG15 */
  SIM.jaCalSemana = (el, F) => { const W = Z.calSemana();
    Z.quiz(el, W, (w) => ({ id: w.k, pal: `<p>${jp(w.k, 34)}</p><small>Que dia da semana é? (o primeiro kanji é o elemento: ${jp(w.el, 16)})</small>`,
      certa: { v: w.en, h: w.pt }, erradas: W.filter((x) => x !== w).map((x) => ({ v: x.en, h: x.pt })),
      dica: "Sol e Lua são domingo e segunda; os outros seguem os planetas.", porque: `${jp(w.k)} <i>${w.r}</i>: ${w.elemPt}, ${w.pt}.` }), "jaCalSemana"); };

  /* nome: "Que horas são?" · matéria: Japonês · tema: JG15 */
  SIM.jaCalHora = (el, F) => { let h = 4, m = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="hs" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="bts" data-v="mi" style="justify-content:center;flex-wrap:wrap;gap:4px;margin-top:6px"></div><div class="palco" data-v="pal" style="padding:12px;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const H = Z.calHora(h), M = m ? Z.calMin(m) : null; return { h, m, hora: H.r, horaDe: H.de, min: M ? M.r : [] }; };
    const desenha = () => { const H = Z.calHora(h), M = m ? Z.calMin(m) : null, p = Z.placarHora();
      q("[data-v=hs]").innerHTML = Array.from({ length: 12 }, (_, i) => i + 1).map((x) => `<button class="bt peq" data-h="${x}" aria-pressed="${x === h}">${x}時</button>`).join("");
      q("[data-v=mi]").innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((x) => `<button class="bt peq" data-m="${x}" aria-pressed="${x === m}">${x ? x + "分" : "sem minutos"}</button>`).join("");
      const kj = Z.nmLe(h).kj + "時" + (m ? Z.nmLe(m).kj + "分" : "");
      q("[data-v=pal]").innerHTML = `<p>${jp(kj, 34)}</p><p><b><i>${H.r}</i></b>${M ? ` <b><i>${M.r.join(" / ")}</i></b>` : ""}</p><p><small>hora: ${H.de}${M ? `; minutos: ${M.de}` : ""}</small></p>`;
      q("[data-v=lt]").innerHTML = vis("horas da tabela que \"número + ji\" refaz", `${p.bate} de ${p.total}`) + vis("as que fogem", p.foge.join("; "));
      q("[data-v=st]").innerHTML = "Os minutos vão só até 10: é o que as tabelas da fonte cobrem para 分. 4, 7 e 9 horas vêm da tabela das exceções (yoji, shichiji, kuji)."; };
    el.addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.h) h = +t.dataset.h; else if (t.dataset.m !== undefined) m = +t.dataset.m; desenha(); });
    SIM.jaCalHora._ult = { est, poe: (hh, mm) => { h = hh; m = mm || 0; desenha(); } }; desenha(); };

  /* nome: "Como se lê esta data ou hora?" · matéria: Japonês · tema: JG15 */
  SIM.jaCalQuiz = (el, F) => { const P = Z.calItens().filter((it) => Z.calErradas(it).length >= 3);
    Z.quiz(el, P, (it) => ({ id: it.kj, pal: `<p>${jp(it.kj, 34)}</p><small>Como se lê (${it.tipo})?</small>`,
      certa: { v: it.r, h: `<i>${it.r}</i>` }, erradas: Z.calErradas(it).map((r) => ({ v: r, h: `<i>${r}</i>` })),
      dica: it.tipo === "dia" ? "Até o dia 10 (e no 14, 20 e 24), leitura nativa + ka." : it.tipo === "mês" ? "Número + gatsu; 4, 7 e 9 usam shi, shichi e ku." : "Número + ji; 4, 7 e 9 são da tabela das exceções.",
      porque: `A fonte escreve <i>${(it.todas || [it.r]).join(" / ")}</i> (${it.pt}).` }), "jaCalQuiz"); };
})();
