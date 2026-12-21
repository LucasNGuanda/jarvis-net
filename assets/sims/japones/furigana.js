/* Japonês · frases mais longas com furigana (JL03).
   As frases são do Tatoeba (SIM.JA.LEIT, tema JL03), com a furigana REVISADA no Tatoeba e a tradução inglesa da fonte. Nada aqui
   cria leitura: o kana que aparece em cima de cada kanji é o da fonte. Do site, e dito na tela: a escolha das frases, a tradução para
   o português e a divisão "kanji do primeiro ano" × "fora dele", que é só a tabela da aba Kanji (os 80 kanji do primeiro ano). */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const KJ = /[\u4e00-\u9fff\u3005]/;

  // unidades de furigana de uma frase: cada pedaço da fonte que tem kana em cima (o "grupo" pode ter mais de um kanji)
  Z.fuUnidades = (f) => { let pos = 0; const out = []; (f.seg || []).forEach((g) => { const b = g[0], i = pos; pos += b.length; if (g[1] != null && KJ.test(b)) out.push({ f, b, k: g[1], i, n: b.length }); }); return out; };
  // um kanji é "do primeiro ano" quando está na tabela da aba Kanji
  Z.fuPrimeiro = (c) => !!Z.lxKanji(c);
  Z.fuFora = (b) => [...b].some((c) => KJ.test(c) && !Z.fuPrimeiro(c));
  // conta os kanji de um conjunto de frases: total, do primeiro ano, fora; e as frases em que TODO kanji tem furigana da fonte
  Z.fuConta = (L) => { const o = { kanji: 0, prim: 0, fora: 0, unid: 0, unidFora: 0, semFuri: 0, foraLista: [] };
    L.forEach((f) => { Z.lxKanaPorLetra(f).forEach((x) => { if (!KJ.test(x.c)) return; o.kanji++; if (Z.fuPrimeiro(x.c)) o.prim++; else { o.fora++; if (!o.foraLista.includes(x.c)) o.foraLista.push(x.c); } if (x.k == null) o.semFuri++; });
      Z.fuUnidades(f).forEach((u) => { o.unid++; if (Z.fuFora(u.b)) o.unidFora++; }); });
    return o; };
  // a frase com furigana conforme o modo: "toda", "fora" (só nos grupos que têm kanji fora dos 80) ou "nenhuma"; abertos = grupos revelados
  Z.fuRuby = (f, modo, tam, abertos, marca, semClique) => { let pos = 0, h = ""; (f.seg || []).forEach((g, gi) => { const b = g[0], i0 = pos; pos += b.length;
      const tem = g[1] != null && KJ.test(b), mostra = tem && (modo === "toda" || (modo === "fora" && Z.fuFora(b)) || (abertos && abertos.has(gi)));
      let x = mostra ? `<ruby>${esc(b)}<rt>${esc(g[1])}</rt></ruby>` : esc(b);
      if (tem && !mostra && !semClique) x = `<span data-g="${gi}" style="cursor:pointer;border-bottom:1px dotted var(--line)">${x}</span>`;
      if (marca && i0 === marca.i) x = `<b style="color:var(--materia)">${x}</b>`;
      h += x; });
    return `<span lang="ja" style="font:500 ${tam || 22}px/2.1 ${Z.FONTE}">${h}</span>`; };
  // quantos grupos aparecem com furigana em cada modo (para a tela)
  Z.fuNoModo = (L, modo) => L.reduce((a, f) => a + Z.fuUnidades(f).filter((u) => modo === "toda" || (modo === "fora" && Z.fuFora(u.b))).length, 0);

  // pergunta de leitura: um grupo com furigana; as outras opções são leituras de OUTROS grupos das frases (base diferente) e, quando o
  // grupo é um kanji só do primeiro ano, as outras leituras dele na tabela (menos 何, em que a fonte diz que as duas leituras existem)
  Z.fuItens = (L) => L.flatMap((f) => Z.fuUnidades(f)).filter((u) => Z.fuErradas(u, L).length >= 3);
  Z.fuErradas = (u, L) => { const out = [], poe = (k) => { if (k && k !== u.k && !out.includes(k)) out.push(k); };
    if (u.n === 1 && u.b !== "何") { const K = Z.lxKanji(u.b); if (K) [...(K.on || []), ...(K.kun || [])].forEach((l) => l.kana && poe(l.kana)); }
    const outras = L.flatMap((f) => Z.fuUnidades(f)).filter((v) => v.b !== u.b);
    outras.filter((v) => Math.abs(v.k.length - u.k.length) <= 1).forEach((v) => poe(v.k));
    outras.forEach((v) => poe(v.k));
    return out; };

  /* nome: "Furigana: toda, só nos kanji novos, ou nenhuma" · matéria: Japonês · tema: JL03 */
  SIM.jaFuriModo = (el, F, o) => { const L = o.frases || [], POR = 4; let modo = "toda", pg = 0, ajudas = 0; const abertos = new Map();
    el.insertAdjacentHTML("beforeend", `<div class="bts" data-v="ms" style="justify-content:center;flex-wrap:wrap;gap:4px"></div><div class="palco" data-v="pal" style="padding:12px"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-a="ant">◀ frases anteriores</button><button class="bt peq" data-a="seg">próximas frases ▶</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), M = [["toda", "furigana em tudo"], ["fora", "só fora dos 80 kanji do 1º ano"], ["nenhuma", "sem furigana"]], np = Math.ceil(L.length / POR);
    const est = () => ({ modo, pg, np, ajudas, ids: L.slice(pg * POR, pg * POR + POR).map((f) => f.id), rt: q("[data-v=pal]").querySelectorAll("rt").length, txt: q("[data-v=pal]").textContent });
    const desenha = () => { const fr = L.slice(pg * POR, pg * POR + POR);
      q("[data-v=ms]").innerHTML = M.map(([m, r]) => `<button class="bt peq" data-m="${m}" aria-pressed="${m === modo}">${r}</button>`).join("");
      q("[data-v=pal]").innerHTML = fr.map((f) => `<p style="text-align:center" data-f="${f.id}">${Z.fuRuby(f, modo, 22, abertos.get(f.id))}<br><small>${esc(f.pt)} (tradução do site; Tatoeba nº ${f.id})</small></p>`).join("");
      const c = Z.fuConta(L);
      q("[data-v=lt]").innerHTML = vis("página", `${pg + 1} de ${np}`) + vis("grupos com furigana neste modo", `${Z.fuNoModo(L, modo)} de ${c.unid}`) + vis("kanji fora dos 80", `${c.fora} de ${c.kanji}`) + vis("furigana pedida (clique)", ajudas);
      q("[data-v=st]").innerHTML = modo === "toda" ? "Toda a furigana da fonte. Leia em voz alta e depois troque o modo." : modo === "fora" ? "Só os grupos que têm algum kanji fora dos 80 da aba Kanji ficam com furigana; os outros você lê sozinho. Clique num kanji sublinhado para ver a furigana." : "Sem furigana: clique num kanji sublinhado para ver a da fonte. A contagem mostra quantas vezes você pediu ajuda nesta sessão."; };
    el.addEventListener("click", (e) => { const g = e.target.closest("[data-g]"); if (g) { const id = +g.closest("[data-f]").dataset.f; if (!abertos.has(id)) abertos.set(id, new Set()); abertos.get(id).add(+g.dataset.g); ajudas++; desenha(); return; }
      const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.m) { modo = t.dataset.m; abertos.clear(); } else if (t.dataset.a === "ant") pg = (pg + np - 1) % np; else if (t.dataset.a === "seg") pg = (pg + 1) % np; else return; desenha(); });
    SIM.jaFuriModo._ult = { est, poe: (m, p) => { modo = m; pg = p || 0; abertos.clear(); desenha(); }, abre: (id, gi) => { if (!abertos.has(id)) abertos.set(id, new Set()); abertos.get(id).add(gi); ajudas++; desenha(); } }; desenha(); };

  /* nome: "Que furigana a fonte põe no kanji marcado?" · matéria: Japonês · tema: JL03 */
  SIM.jaFuriQuiz = (el, F, o) => { const L = o.frases || [], P = Z.fuItens(L);
    Z.quiz(el, P, (u) => { const K = u.n === 1 ? Z.lxKanji(u.b) : null;
      return { id: u.f.id + ":" + u.i, pal: `<p>${Z.fuRuby(u.f, "nenhuma", 24, null, u, true)}</p><p><small>${esc(u.f.pt)} (tradução do site)</small></p><small>Que furigana a fonte põe em ${`<b lang="ja" style="font-family:${Z.FONTE}">${esc(u.b)}</b>`}, nesta frase?</small>`,
        certa: { v: u.k, h: `<span lang="ja" style="font-family:${Z.FONTE}">${esc(u.k)}</span>` }, erradas: Z.fuErradas(u, L).map((k) => ({ v: k, h: `<span lang="ja" style="font-family:${Z.FONTE}">${esc(k)}</span>` })),
        dica: K ? "É um kanji do primeiro ano: algumas opções são outras leituras dele na tabela da aba Kanji. Qual cabe nesta frase?" : "Leia o resto da frase e pense na palavra que cabe; as opções são leituras de outras palavras das frases.",
        porque: `${Z.ltRuby(u.f, 18, { i: u.i, n: u.n })}: a furigana da fonte diz <b lang="ja">${esc(u.k)}</b> (<i>${esc(Z.romaji(u.k))}</i>).${K ? ` Na tabela do site, ${esc(u.b)} tem on ${(K.on || []).map((l) => l.kana || l.r).join(", ") || "—"} e kun ${(K.kun || []).map((l) => l.kana || l.r).join(", ") || "—"}.` : ""} Tradução inglesa da fonte: <span lang="en">"${esc(u.f.en)}"</span> (Tatoeba nº ${u.f.id}).` }; }, "jaFuriQuiz"); };
})();
