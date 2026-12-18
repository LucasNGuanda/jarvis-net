/* Japonês · laboratórios do katakana (JG03): pares hiragana ↔ katakana, as letras parecidas, as combinações estendidas e os usos.
   Tudo sai de SIM.JA (GERADO) e do núcleo SIM.ja. Nenhuma letra, leitura ou palavra é escrita aqui. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.ja, J = () => SIM.JA, JA = Z.FONTE;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const gera = (n) => { let s = n | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const emb = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const jp = (t, tam) => `<span lang="ja" style="font:500 ${tam || 22}px/1.3 ${JA}">${t}</span>`;
  Z.USOS = { emprestada: "palavra emprestada", nome: "nome de país, lugar ou marca estrangeira", onomatopeia: "onomatopeia", cientifico: "termo científico", placa: "placa ou anúncio" };
  /* palavras em katakana com leitura: as da página Katakana, as emprestadas da página de romanização e as dos verbetes do Wiktionary */
  Z.palavrasKata = () => { const o = [], v = new Set(); (J().KATA || []).concat(Z.ex(["emprest", "emprest_sep"]).map((e) => ({ ...e, de: "wp" }))).forEach((w) => { if (!v.has(w.k)) { v.add(w.k); o.push({ ...w, curto: w.pt }); } }); return o; };
  /* leituras erradas de uma palavra em katakana: os tropeços (sem traço, sem dobrar) e as trocas de letra vizinha */
  /* palavra curta (パン, ペン) tem poucas trocas possíveis: completa com a leitura de outras palavras do banco, as de tamanho mais próximo */
  Z.erradasKata = (e) => { const c = e.r.toLowerCase(), a = [...new Set(Z.leiturasErradas(e).concat(Z.leiturasTroca(e)))].filter((x) => x !== c); if (a.length >= 4) return a;
    const o = Z.palavrasKata().map((x) => x.r.toLowerCase()).filter((x) => x !== c && !a.includes(x)).sort((x, y) => Math.abs(x.length - c.length) - Math.abs(y.length - c.length) || (x < y ? -1 : 1)); return a.concat(o.slice(0, 4 - a.length)); };
  /* a letra pequena lida como letra grande: ティ → "tei" */
  Z.extIngenua = (k) => [...k].map((c) => { const big = { ァ: "ア", ィ: "イ", ゥ: "ウ", ェ: "エ", ォ: "オ", ャ: "ヤ", ュ: "ユ", ョ: "ヨ", ヮ: "ワ" }[c] || c, x = Z.de(big); return x ? x.r : Z.ext(c) || ""; }).join("");
  Z.parecidas = () => ["シ", "ツ", "ソ", "ン"].map((k) => Z.de(k));

  /* nome: "Jogo de pares: hiragana e katakana" · matéria: Japonês · tema: JG03 */
  SIM.jaPares = (el, F) => { const L = Z.simples(); let rnd = Math.random, hs = [], ks = [], selH = null, selK = null, feitos = new Set(), erros = 0, rodadas = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="nova">outras seis letras</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ hira: hs.map((x) => x.h), kata: ks.map((x) => x.k), feitos: [...feitos], erros, rodadas, fim: feitos.size === hs.length });
    const bt = (x, tipo) => { const ok = feitos.has(x.h), sel = (tipo === "h" ? selH : selK) === x.h; return `<button class="bt" data-${tipo}="${x.h}" ${ok ? "disabled" : ""} lang="ja" style="font:500 30px ${JA};min-width:64px;min-height:58px;${ok ? "border-color:var(--ok);opacity:.55" : sel ? "border-color:var(--mod);background:color-mix(in srgb,var(--mod) 24%,var(--card2))" : ""}">${x[tipo]}</button>`; };
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<div class="bts" style="justify-content:center;gap:6px">${hs.map((x) => bt(x, "h")).join("")}</div><div class="bts" style="justify-content:center;gap:6px;margin-top:10px">${ks.map((x) => bt(x, "k")).join("")}</div>`;
      el.querySelectorAll("[data-h]").forEach((b) => b.addEventListener("click", () => toca("h", b.dataset.h))); el.querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => toca("k", b.dataset.k)));
      q("[data-v=lt]").innerHTML = vis("pares feitos", `${feitos.size} de ${hs.length}`) + vis("erros nesta rodada", erros) + vis("rodadas completas", rodadas);
      q("[data-v=st]").innerHTML = msg || "Em cima, hiragana; embaixo, katakana. Clique numa letra de cima e na letra de baixo que tem o mesmo som."; };
    const toca = (tipo, h) => { if (feitos.has(h)) return; if (tipo === "h") selH = h; else selK = h; if (selH && selK) { const x = Z.de(selH); if (selH === selK) { feitos.add(selH); const fim = feitos.size === hs.length; if (fim) rodadas++; selH = selK = null; desenha(`<b>Certo:</b> ${jp(x.h)} e ${jp(x.k)} são <b>${x.r}</b>.${fim ? ` Rodada completa, com ${erros} erro${erros === 1 ? "" : "s"}.` : ""}`); } else { erros++; const y = Z.de(selK); selH = selK = null; desenha(`<b>Ainda não.</b> ${jp(x.h)} é <i>${x.r}</i>; ${jp(y.k)} é <i>${y.r}</i>.`); } } else desenha(); };
    const nova = () => { hs = emb(L, rnd).slice(0, 6); ks = emb(hs, rnd); selH = selK = null; feitos = new Set(); erros = 0; desenha(); };
    q("[data-a=nova]").addEventListener("click", nova);
    SIM.jaPares._ult = { est, nova, toca, semente: (n) => { rnd = gera(n); rodadas = 0; nova(); } }; nova(); };

  /* nome: "As quatro parecidas: シ ツ ソ ン" · matéria: Japonês · tema: JG03 */
  SIM.jaParecidas = (el, F) => { const P = Z.parecidas(); let rnd = Math.random, k = -1, certas = 0, total = 0, feito = false, hist = { };
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), est = () => ({ letra: P[k].k, certa: P[k].r, ops: P.map((x) => x.r), certas, total, feito });
    const desenha = (msg) => { q("[data-v=pal]").innerHTML = `<div>${jp(P[k].k, 84)}</div><div class="bts" style="justify-content:center;margin-top:8px">${P.map((x, i) => `<button class="bt" data-o="${i}" style="min-width:84px">${x.r}</button>`).join("")}</div>${feito ? `<div style="margin-top:10px">${P.map((x) => `<span style="display:inline-block;margin:0 10px;text-align:center">${jp(x.k, 44)}<br><small>${x.r}</small></span>`).join("")}</div>` : ""}`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = msg || `A fonte avisa: ${J().NOTAS.kata_parecidas.pt}`; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (n === k); k = n; feito = false; desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const ok = i === k; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : `<b>Ainda não:</b> você marcou <i>${P[i].r}</i>, que é ${jp(P[i].k)}.`} ${jp(P[k].k)} é <b>${P[k].r}</b>. Compare as quatro lado a lado, olhando para onde os tracinhos apontam.`); el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = true; if (+b.dataset.o === k) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === i) b.style.borderColor = "var(--bad)"; }); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaParecidas._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };

  /* nome: "Combinações estendidas: os sons que vieram de fora" · matéria: Japonês · tema: JG03 */
  SIM.jaExtTabela = (el, F) => { const E = J().EXT, CORES = [["geral", "de uso geral em empréstimos"], ["precisa", "para transcrição mais exata"], ["outra", "as demais da tabela"]]; let cor = "geral", k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="bts escolha" style="flex-wrap:wrap;gap:4px">${CORES.map(([c, t], i) => `<button class="bt peq" data-c="${c}" aria-pressed="${!i}">${t}</button>`).join("")}</div><div class="bts escolha" style="flex-wrap:wrap;gap:4px;margin-top:8px" data-v="lst"></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), lista = () => E.filter((x) => x.cor === cor);
    const est = () => { const x = lista()[k], cs = [...x.k]; return { cor, n: lista().length, k: x.k, r: x.r, partes: cs, ingenua: Z.extIngenua(x.k), moras: Z.moras(x.k).length, regra: Z.romaji(x.k) }; };
    const desenha = () => { const L = lista(), x = L[k], e = est(), cs = [...x.k];
      q("[data-v=lst]").innerHTML = L.map((y, i) => `<button class="bt peq" data-i="${i}" aria-pressed="${i === k}" lang="ja" style="font:500 18px ${JA};min-width:46px;padding:2px 6px">${y.k}</button>`).join(""); el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => poe({ i: +b.dataset.i })));
      q("[data-v=pal]").innerHTML = cs.length > 1 ? Z.casas(cs.concat([x.k]), null, { leit: cs.map((c, i) => (i ? "pequena" : (Z.de(c) || { r: Z.ext(c) || "" }).r)).concat([x.r]), marca: [cs.length] }) : Z.casas([x.k], null, { leit: [x.r], marca: [0] });
      q("[data-v=lt]").innerHTML = vis("combinação", `<span lang="ja" style="font-family:${JA}">${x.k}</span>`) + vis("leitura", x.r) + vis("moras", e.moras) + vis("neste grupo", L.length);
      q("[data-v=st]").innerHTML = cs.length > 1 ? `${jp(cs[0])} com ${jp(cs.slice(1).join(""))} pequeno = <b>${x.r}</b>, numa mora só. Com todas as letras de tamanho normal seria <i>${e.ingenua}</i>, em ${cs.length} moras.` : `${jp(x.k)} sozinho lê-se <b>${x.r}</b>: é a letra ${jp("ウ")} com dakuten, que só existe para sons estrangeiros.`;
      el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.c === cor)); };
    const poe = (o) => { if (o.cor !== undefined && CORES.some((c) => c[0] === o.cor)) { cor = o.cor; k = 0; } if (o.i !== undefined && o.i >= 0 && o.i < lista().length) k = o.i; if (o.k !== undefined) { const x = E.find((y) => y.k === o.k); if (x) { cor = x.cor; k = lista().indexOf(x); } } desenha(); };
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ cor: b.dataset.c })));
    SIM.jaExtTabela._ult = { poe, est }; desenha(); };

  /* nome: "Por que esta palavra está em katakana?" · matéria: Japonês · tema: JG03 */
  SIM.jaUsoKata = (el, F) => { const P = Z.palavrasKata().filter((w) => w.g && Z.USOS[w.g]), US = Object.keys(Z.USOS).filter((u) => P.some((w) => w.g === u)); let rnd = Math.random, k = -1, certas = 0, total = 0, feito = false;
    el.insertAdjacentHTML("beforeend", `<div class="bts"><button class="bt peq" data-a="prox">outra palavra</button></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), est = () => ({ palavra: P[k].k, certa: P[k].g, usos: US.slice(), certas, total, feito, n: P.length });
    const desenha = (msg) => { const w = P[k]; q("[data-v=pal]").innerHTML = `<div>${jp(w.k, 52)}</div><div style="color:var(--ink2);margin:2px 0 8px"><i>${w.r.toLowerCase()}</i>: ${w.pt}</div><div class="bts" style="justify-content:center;flex-wrap:wrap">${US.map((u, i) => `<button class="bt peq" data-o="${i}">${Z.USOS[u]}</button>`).join("")}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.o)));
      q("[data-v=lt]").innerHTML = vis("acertos nesta sessão", `${certas} de ${total}`) + vis("palavras", P.length);
      q("[data-v=st]").innerHTML = msg || "A fonte lista vários usos do katakana. Em qual deles esta palavra se encaixa? (A classificação de cada palavra segue o exemplo da fonte; nas palavras de dicionário, é do site.)"; };
    const nova = () => { let n; do { n = Math.floor(rnd() * P.length); } while (P.length > 1 && n === k); k = n; feito = false; desenha(); };
    const responde = (i) => { if (feito) return; feito = true; total++; const w = P[k], ok = US[i] === w.g; if (ok) certas++; desenha(`${ok ? "<b>Certo.</b>" : "<b>Ainda não.</b>"} ${jp(w.k)} (${w.pt}): <b>${Z.USOS[w.g]}</b>.${w.lingua ? ` O dicionário dá a origem: ${w.lingua}${w.origem ? `, <i lang="und">${w.origem}</i>` : ""}.` : ""}`); el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = true; if (US[+b.dataset.o] === w.g) b.style.borderColor = "var(--ok)"; else if (+b.dataset.o === i) b.style.borderColor = "var(--bad)"; }); };
    q("[data-a=prox]").addEventListener("click", nova);
    SIM.jaUsoKata._ult = { est, nova, responde, semente: (n) => { rnd = gera(n); certas = 0; total = 0; k = -1; nova(); } }; nova(); };
})();
