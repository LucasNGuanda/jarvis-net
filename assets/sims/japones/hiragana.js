/* Japonês · laboratórios da tabela do kana (JG01 e JG03): a grade linha × coluna, a ordem da tabela e o banco de palavras lidas em kana.
   Tudo sai de SIM.JA (GERADO) e do núcleo SIM.ja. Nenhuma letra, leitura ou palavra é escrita aqui.
   Banco de palavras (Z.palavras): as 36 palavras com leitura da "Hepburn romanization" e as leituras on e kun dos kanji do primeiro ano
   que o Wiktionary confirma em kana. Numa leitura de kanji, o "sentido" mostrado é o do KANJI na tabela da fonte, e a tela diz isso. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const bts = (k, itens, sel, jp) => itens.map((t, i) => `<button class="bt peq" data-${k}="${i}" aria-pressed="${i === sel}" ${jp ? `lang="ja" style="font:500 19px ${JA};min-width:38px;padding:2px 6px"` : `style="min-width:38px"`}>${t}</button>`).join("");
  const VOG = (Z.VOG = ["a", "i", "u", "e", "o"]);
  /* as linhas da tabela simples, na ordem da fonte: consoante da linha e as cinco casas (letra ou null) */
  Z.grade = () => J().LINHAS.map((L, i) => ({ c: L.c, so: L.so, i })).filter((L) => !J().LINHAS[L.i].marca).map((L) => ({ ...L, casas: VOG.map((v, c) => J().KANA.find((x) => x.tipo === "base" && x.lin === L.i && (L.so ? true : x.col === c)) || null).map((x, c) => (L.so && c ? null : x)) }));
  /* a leitura que a casa "deveria" ter (consoante da linha + vogal da coluna) e se a letra foge dela */
  Z.esperada = (x) => (J().LINHAS[x.lin].so ? "n" : J().LINHAS[x.lin].c + VOG[x.col]);
  Z.foge = (x) => x.tipo === "base" && x.r !== Z.esperada(x);
  Z.ordemTabela = () => Z.grade().flatMap((L) => L.casas.filter((x) => x && x.obs !== "antiga"));
  const soSimples = (k) => [...k].every((c) => { const x = Z.de(c); return x && x.tipo === "base" && x.obs !== "antiga" && Z.ehHira(c); });
  /* banco de palavras em kana com a leitura da fonte. filtro: "simples" (só as 46 letras), "hira" (qualquer hiragana), "tudo" */
  Z.palavras = (filtro) => { const o = [], visto = new Set(), poe = (w) => { if (!visto.has(w.k)) { visto.add(w.k); o.push(w); } };
    (J().KANJI || []).forEach((K) => { K.kun.forEach((l) => { if (l.kana) poe({ k: l.kana, r: l.r.replace(/-/g, ""), pt: `leitura kun do kanji ${K.k}, que na tabela da fonte quer dizer "${K.pt}"`, curto: K.pt, en: "", g: "kun", kj: K.k }); }); });
    (J().KANJI || []).forEach((K) => { K.on.forEach((l) => { if (l.kana) poe({ k: l.kana, r: l.r, pt: `leitura on do kanji ${K.k}, que na tabela da fonte quer dizer "${K.pt}"`, curto: K.pt, en: "", g: "on", kj: K.k }); }); });
    Z.ex().forEach((e) => poe({ ...e, curto: e.pt }));
    return o.filter((w) => (filtro === "simples" ? soSimples(w.k) : filtro === "hira" ? [...w.k].every((c) => Z.ehHira(c)) : true)); };
  /* leituras erradas por troca de letra: a mesma palavra com uma mora lida como a vizinha de linha ou de coluna */
  Z.leiturasTroca = (e) => { const ms = Z.moras(e.k), l = Z.leitura(e.k, Z.confere(e, true)) || Z.leitura(e.k, false), o = new Set(), certo = e.r.toLowerCase(); if (!l) return [];
    ms.forEach((m, i) => { const x = Z.de(m); if (!x || x.tipo !== "base" || !l.passos[i].r) return; J().KANA.filter((y) => y.tipo === "base" && y.obs !== "antiga" && y !== x && (y.lin === x.lin || y.col === x.col) && y.r !== x.r).forEach((y) => { const t = l.passos.map((p, j) => (j === i ? y.r : p.r)).join(""); if (t !== certo) o.add(t); }); });
    return [...o]; };
  /* escritas erradas por troca de letra (para "qual palavra se lê assim?") */
  Z.escritasTroca = (e) => { const o = new Set(); [...e.k].forEach((c, i) => { const x = Z.de(c); if (!x || x.tipo !== "base") return; J().KANA.filter((y) => y.tipo === "base" && y.obs !== "antiga" && y !== x && (y.lin === x.lin || y.col === x.col)).forEach((y) => o.add(e.k.slice(0, i) + (Z.ehKata(c) ? y.k : y.h) + e.k.slice(i + 1))); }); o.delete(e.k); return [...o].filter((k) => Z.romaji(k) !== Z.romaji(e.k)); };

  /* nome: "A grade do kana: linha e coluna" · matéria: Japonês · tema: JG01, JG03 */
  SIM.jaGrade = (el, F, o = {}) => { const G = Z.grade(); let il = 1, ic = 0, esc = o.esc === "k" ? "k" : "h";
    el.insertAdjacentHTML("beforeend", `<div style="margin:0 0 6px"><div class="bts escolha" style="flex-wrap:wrap;gap:4px">linha (consoante): ${bts("l", G.map((L) => (L.so ? "ん" : L.c || "∅")), il)}</div><div class="bts escolha" style="margin-top:8px">coluna (vogal): ${bts("c", VOG, ic)}</div><div class="bts escolha" style="margin-top:8px">${bts("e", ["hiragana", "katakana"], esc === "h" ? 0 : 1)}</div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const L = G[il], x = L.casas[ic]; return { linha: L.c, so: L.so, vogal: VOG[ic], letra: x ? x[esc] : null, leitura: x ? x.r : null, esperada: L.so ? "n" : L.c + VOG[ic], foge: x ? Z.foge(x) : false, antiga: x ? x.obs === "antiga" : false, rara: x ? x.obs === "rara" : false, ipa: x ? x.ipa : null, esc, linhaLetras: L.casas.map((y) => (y ? y[esc] : "")).join("|") }; };
    const desenha = () => { const e = est(), L = G[il], x = L.casas[ic];
      q("[data-v=pal]").innerHTML = `<div style="display:inline-grid;grid-template-columns:repeat(5,64px);gap:6px">${L.casas.map((y, c) => `<div style="border:1px ${y ? "solid" : "dashed"} ${c === ic ? "var(--mod)" : "var(--line)"};border-radius:10px;padding:4px 0;background:${c === ic ? "color-mix(in srgb,var(--mod) 24%,var(--card2))" : "var(--card2)"};opacity:${y ? (y.obs === "antiga" ? 0.55 : 1) : 0.45}"><div lang="ja" style="font:500 30px/1.3 ${JA}">${y ? y[esc] : "·"}</div><div style="font:600 12px var(--f-text);color:var(--ink2)">${y ? y.r : "vazia"}</div></div>`).join("")}</div>`;
      q("[data-v=lt]").innerHTML = vis("casa", L.so ? "ん" : `${L.c || "∅"} + ${VOG[ic]}`) + vis("letra", x ? `<span lang="ja" style="font-family:${JA}">${x[esc]}</span>` : "não existe") + vis("leitura", x ? x.r : "·") + vis("pronúncia", x && x.ipa ? `[${x.ipa}]` : "·");
      q("[data-v=st]").innerHTML = !x ? (L.so ? `O <b>ん</b> fica fora da grade: é uma consoante sozinha, sem vogal, e ocupa só a primeira casa.` : `A casa <b>${e.esperada}</b> está vazia: a tabela da fonte não tem letra para ela.`)
        : e.antiga ? `Esta letra é histórica: a fonte a marca como obsoleta no japonês moderno. Não entra nas 46.`
        : L.so ? `<b>ん</b> lê-se <b>n</b>. É a única letra que não termina em vogal.`
        : e.foge ? `Pela grade seria "${e.esperada}", mas a leitura da fonte é <b>${x.r}</b>${x.ipa ? `, pronúncia [${x.ipa}]` : ""}. ${e.rara ? "A fonte avisa que esta letra quase só aparece como partícula." : "É uma das casas que fogem da conta consoante + vogal."}`
        : `Consoante da linha (<i>${L.c || "nenhuma"}</i>) + vogal da coluna (<i>${VOG[ic]}</i>) = <b>${x.r}</b>. A casa é regular.`;
      el.querySelectorAll("[data-l]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.l === il)); el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.c === ic)); el.querySelectorAll("[data-e]").forEach((b) => b.setAttribute("aria-pressed", (+b.dataset.e ? "k" : "h") === esc)); };
    const poe = (x) => { if (x.linha !== undefined) { const i = typeof x.linha === "number" ? x.linha : G.findIndex((L) => (x.linha === "ん" ? L.so : !L.so && L.c === x.linha)); if (i >= 0 && i < G.length) il = i; } if (x.col !== undefined) { const i = typeof x.col === "number" ? x.col : VOG.indexOf(x.col); if (i >= 0 && i < 5) ic = i; } if (x.esc !== undefined) esc = x.esc === "k" ? "k" : "h"; desenha(); };
    el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => poe({ linha: +b.dataset.l }))); el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ col: +b.dataset.c }))); el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ esc: +b.dataset.e ? "k" : "h" })));
    SIM.jaGrade._ult = { poe, est, linhas: G.length }; desenha(); };

  /* nome: "A ordem da tabela: qual vem depois?" · matéria: Japonês · tema: JG01 */
  SIM.jaOrdem = (el, F, o = {}) => { const O = Z.ordemTabela(), esc = o.esc === "k" ? "k" : "h"; let rnd = Math.random, k = -1, ops = [], certas = 0, total = 0, feito = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), emb = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const est = () => ({ dada: O[k][esc], certa: O[k + 1][esc], ops: ops.slice(), certas, total, feito, n: O.length });
    const desenha = (msg) => { const ini = Math.max(0, Math.min(k - 2, O.length - 5)), jan = O.slice(ini, ini + 5);
      q("[data-v=pal]").innerHTML = Z.casas(jan.map((x, i) => (ini + i === k + 1 && !feito ? "?" : x[esc])), null, { marca: [k + 1 - ini] }) + `<div class="bts" style="justify-content:center;margin-top:8px">${ops.map((t, i) => `<button class="bt" data-o="${i}" lang="ja" style="font:500 26px ${JA};min-width:64px">${t}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("letras na ordem", O.length);
      q("[data-v=st]").innerHTML = msg || "A ordem é a da grade: a linha das vogais (a, i, u, e, o), depois k, s, t, n, h, m, y, r, w e, no fim, o ん. Dentro da linha, sempre a, i, u, e, o."; };
    const nova = () => { let n; do { n = Math.floor(rnd() * (O.length - 1)); } while (n === k); k = n; feito = false; const c = O[k + 1]; const perto = emb(O.filter((x) => x !== c && x !== O[k] && (x.lin === c.lin || x.col === c.col || x.lin === O[k].lin))), resto = emb(O.filter((x) => x !== c && x !== O[k] && !perto.includes(x))); ops = emb(perto.concat(resto).slice(0, 3).concat([c])).map((x) => x[esc]); desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const ok = ops[i] === O[k + 1][esc]; if (ok) certas++; const a = O[k], c = O[k + 1];
      desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} Depois de <i>${a.r}</i> vem <b>${c.r}</b>${c.lin !== a.lin ? `: a linha do <i>${J().LINHAS[a.lin].c || "∅ (vogais)"}</i> acabou e começa a ${J().LINHAS[c.lin].so ? "do ん" : `do <i>${J().LINHAS[c.lin].c}</i>`}` : `: mesma linha, a vogal seguinte que tem letra`}.`);
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = true; if (ops[+b.dataset.o] === c[esc]) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === i) b.style.borderColor = "var(--bad)"; }); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaOrdem._ult = { est, nova, responde, ordem: () => O.map((x) => x[esc]).join(""), semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
