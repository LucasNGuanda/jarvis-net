/* Alemão · aba Leitura: textos (DL01 a DL03). Laboratórios e a página comum dos três temas.
   Textos: SIM.DE.LEIT.frases (frases do Tatoeba, licença CC BY 2.0 FR ou CC0, com autor e número de cada uma; a tradução inglesa é a da
   fonte e a portuguesa é do site, conferida pelo gerador com uma palavra-chave do inglês) e SIM.DE.LEIT.textos (conto dos irmãos Grimm na
   edição de 1857, Wikisource em alemão, com a tradução inglesa de Margaret Hunt, 1884, Wikisource em inglês; a tradução portuguesa é do site).
   O NÍVEL (A1, A2, B1) é classificação do site, pelo número de palavras da frase: nenhuma fonte dá o nível.
   Tudo o que se diz de uma palavra vem do leitor (leitor.js), que só consulta as tabelas do site e não escolhe entre as leituras.
   Técnicas de treino: ler clicando, escolher a tradução, escrever a palavra que falta, remontar a frase. Placar só da sessão. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, emb = Z.emb, vis = Z.vis;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: <span style="font-weight:500;color:var(--ink)">${txt}</span></p>`;
  const de = (t, tam) => `<span lang="de" style="font-weight:600${tam ? ";font-size:" + tam + "px" : ""}">${esc(t)}</span>`;
  const LT = () => DE().LEIT;
  const cap = (s) => s[0].toUpperCase() + s.slice(1), baixo = (s) => s[0].toLowerCase() + s.slice(1);

  /* ---------- núcleo ---------- */
  Z.LT_NIVEL = { A1: "até 4 palavras", A2: "de 5 a 7 palavras", B1: "8 palavras ou mais" };
  Z.ltNivel = (frase) => { const n = Z.lePalavras(frase).length; return n <= 4 ? "A1" : n <= 7 ? "A2" : "B1"; };
  Z.ltFrases = (niv) => LT().frases.filter((f) => !niv || f.niv === niv);
  Z.ltConto = (niv) => (LT().textos || []).filter((t) => !niv || t.niv === niv);
  // textos do leitor: as frases em grupos de seis e, onde houver, o conto
  Z.ltTextos = (niv) => { const L = Z.ltFrases(niv), T = []; for (let i = 0; i < L.length; i += 6) { const g = L.slice(i, i + 6); T.push({ id: niv + "-" + (i / 6 + 1), tit: `Frases ${niv}: ${i + 1} a ${i + g.length}`, de: g.map((f) => f.de), pt: g.map((f) => f.pt), en: g.map((f) => f.en), cred: "Tatoeba, " + g.map((f) => `nº ${f.id} (${f.autor})`).join(", ") + "; licença " + [...new Set(g.map((f) => f.lic))].join(" e ") }); }
    Z.ltConto(niv).forEach((t) => T.push({ id: t.id, tit: `Conto: ${t.tit} (irmãos Grimm, 1857)`, de: t.de, pt: t.pt, en: t.en, cred: t.cred, conto: true })); return T; };
  Z.ltPalavras = (frase) => Z.leFrase(frase).filter((x) => x.p);
  Z.ltLinha = (L) => `${de(L.lema)} (${esc(L.pt)}): ${esc(Z.leComo(L))}`;
  Z.ltResumo = (x) => (x.L.length ? x.L.map(Z.ltLinha).join("<br><i>ou</i> ") : "sem leitura nas tabelas do site");
  // a frase com palavras clicáveis; sel = índice da palavra escolhida; lac = índice da palavra trocada por lacuna
  Z.ltHtml = (frase, o) => { o = o || {}; let i = -1; return Z.leFrase(frase).map((x) => { if (!x.p) return esc(x.t); i++; if (o.lac === i) return `<span data-lac style="border-bottom:2px solid var(--mod);padding:0 6px;color:var(--ink3)">${"_".repeat(Math.max(4, x.t.length))}</span>`; return `<span data-w="${i}" lang="de" style="${o.clica === false ? "" : "cursor:pointer;"}border-bottom:2px ${x.L.length ? "solid var(--line)" : "dotted var(--warn)"};${o.sel === i ? "color:var(--mod)" : ""}">${esc(x.t)}</span>`; }).join(""); };
  Z.ltMarca = (frase, k) => { let i = -1; return Z.lePedacos(frase).map((x) => (x.p && ++i === k ? "«" + x.t + "»" : x.t)).join(""); };
  Z.ltSem = (frase, k) => { let i = -1; return Z.lePedacos(frase).map((x) => (x.p && ++i === k ? "____" : x.t)).join(""); };
  const FIN = ["pres", "pret", "sub1", "sub2"];
  Z.ltFinita = (x) => x.L.length > 0 && x.L.every((L) => L.cl === "verbo" && L.tempos.length > 0 && L.tempos.every((t) => FIN.includes(t) || t === "imp"));
  Z.ltVerbal = (x) => x.L.some((L) => L.cl === "verbo");
  Z.ltNVerbos = (frase) => Z.ltPalavras(frase).filter(Z.ltVerbal).length;
  // lacunas: palavras com leitura, de 3 letras ou mais, sem hífen e que só aparecem uma vez na frase
  Z.ltLacunas = (frase) => { const ps = Z.ltPalavras(frase); return ps.map((x, i) => ({ x, i })).filter(({ x }) => x.L.length && x.t.length >= 3 && !x.t.includes("-") && ps.filter((y) => y.t.toLowerCase() === x.t.toLowerCase()).length === 1).map(({ i }) => i); };
  // remontar: frases de 3 a 10 palavras, sem aspas nem palavra repetida (a vírgula da fonte não entra nas peças)
  Z.ltMontaveis = (L) => L.filter((f) => { const n = Z.lePalavras(f.de).length; return n >= 3 && n <= 10 && !/[;:"\u201e\u201c\u201d()]/.test(f.de) && new Set(Z.lePalavras(f.de).map((w) => w.toLowerCase())).size === n; });
  // a primeira palavra perde a maiúscula quando só tem leitura com minúscula (senão ela entregaria o começo)
  Z.ltPecas = (frase) => Z.lePalavras(frase).map((w, i) => (i === 0 && (Z.leIndice().get(baixo(w)) || []).length ? baixo(w) : w));
  Z.ltCobertura = (niv) => Z.leCobertura(Z.ltFrases(niv).map((f) => f.de));
  Z.ltGrupo = (cl) => (cl === "verbo" || cl === "partícula de verbo separável" ? "verbo" : cl === "substantivo" ? "substantivo" : cl === "adjetivo" ? "adjetivo" : /artigo|determinante|pronome/.test(cl) ? "artigo, determinante ou pronome" : "outra");
  // itens: cada palavra de cada frase, com as leituras
  Z.ltItens = (L) => L.flatMap((f) => Z.ltPalavras(f.de).map((x, i) => ({ f, w: x.t, i, L: x.L, x }))).filter((it) => it.L.length);

  /* ---------- laboratórios ---------- */
  /* nome: "Leitor: clique na palavra e veja de onde ela vem" · matéria: Alemão · tema: DL01, DL02, DL03 */
  SIM.deLeitor = (el, F, op) => { const T = (op && op.textos) || Z.ltTextos("A1"); let k = 0, lin = 0, sel = null, trad = false;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><p style="margin:0 0 4px;font-size:13px;color:var(--ink2)">texto</p><div class="bts"><select data-v="sel" class="bt peq" aria-label="texto" style="font-size:15px;padding:5px 8px;max-width:420px">${T.map((t, i) => `<option value="${i}">${esc(t.tit)}</option>`).join("")}</select><button class="bt peq" data-v="prox">próximo</button><button class="bt peq" data-v="trad">mostrar tradução</button><button class="bt peq" data-v="ouvir">ouvir</button></div></div></div><div class="palco" data-v="pal" style="padding:14px 16px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), cob = () => Z.leCobertura(T[k].de);
    const desenha = () => { const t = T[k], c = cob(), comp = t.de.join(" ").length > 150; q("[data-v=sel]").value = String(k); q("[data-v=trad]").textContent = trad ? "esconder tradução" : "mostrar tradução";
      q("[data-v=pal]").innerHTML = t.de.map((p, i) => `<p data-lin="${i}" style="font:600 ${comp ? 19 : 25}px/1.55 Inter,system-ui,sans-serif;margin:0 0 6px">${Z.ltHtml(p, { sel: lin === i ? sel : null })}</p>${trad ? `<p style="font-size:14.5px;color:var(--ink2);margin:0 0 12px">${esc(t.pt[i])}<br><span style="font-size:12.5px;color:var(--ink3)">inglês da fonte: ${esc(t.en[i])}</span></p>` : ""}`).join("");
      q("[data-v=pal]").querySelectorAll("[data-lin]").forEach((p) => p.querySelectorAll("[data-w]").forEach((s) => s.addEventListener("click", () => clica(+p.dataset.lin, +s.dataset.w))));
      q("[data-v=lt]").innerHTML = vis("palavras", c.n) + vis("o site reconhece", `${c.ok} de ${c.n}`) + vis("texto", `${k + 1} de ${T.length}`);
      const x = sel === null ? null : Z.ltPalavras(t.de[lin])[sel];
      q("[data-v=st]").innerHTML = (x ? `${de(x.t, 17)}: ${Z.ltResumo(x)}<br>` : "Clique numa palavra: o site diz de que palavra aquela forma pode ser e em que casa da tabela ela aparece. Sublinhado pontilhado = sem leitura nas tabelas do site. ") + `<span style="font-size:12.5px;color:var(--ink3)">O leitor reconhece formas, não escolhe o sentido: se houver duas leituras, a frase decide. A primeira palavra da frase é procurada também com minúscula. ${t.conto ? "A grafia é a do original de 1857 (a fonte avisa que segue o original): palavras como gieng, wußte e daß não estão nas tabelas. " : ""}Fonte: ${esc(t.cred)}. Tradução para o português: do site.</span>`; };
    const poe = (i) => { k = (i + T.length) % T.length; sel = null; lin = 0; trad = false; desenha(); }, clica = (l, w) => { lin = l; sel = w; desenha(); }, traduz = () => { trad = !trad; desenha(); };
    q("[data-v=sel]").addEventListener("change", (ev) => poe(+ev.target.value)); q("[data-v=prox]").addEventListener("click", () => poe(k + 1)); q("[data-v=trad]").addEventListener("click", traduz);
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => T[k].de.join(" "));
    SIM.deLeitor._ult = { poe, clica, traduz, textos: () => T, est: () => ({ k, id: T[k].id, lin, sel, trad, cob: cob(), total: T.length, st: q("[data-v=st]").textContent, pontilhadas: [...el.querySelectorAll("[data-w]")].filter((s) => /dotted/.test(s.getAttribute("style"))).map((s) => s.textContent), pal: q("[data-v=pal]").textContent }) }; desenha(); };

  /* nome: "Qual é a tradução? Leia e escolha" · matéria: Alemão · tema: DL01, DL02, DL03 */
  SIM.deLeTraduz = (el, F, op) => { const L = (op && op.frases) || Z.ltFrases("A1"); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div data-v="ops" style="display:grid;gap:6px;max-width:640px;margin:6px auto"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra frase</button><button class="bt peq" data-v="ouvir">ouvir</button></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === L[k].pt) certos++; desenha(); };
    const desenha = () => { const f = L[k]; q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0;font-size:${f.de.length > 50 ? 20 : 26}px">${de(f.de)}</p>${res === null ? "" : fb(res === f.pt, esc(f.pt)) + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Inglês da fonte: "${esc(f.en)}". Tatoeba nº ${f.id}, de ${esc(f.autor)}, ${esc(f.lic)}.</p>`}</div>`;
      q("[data-v=ops]").innerHTML = ops.map((c) => `<button class="bt" data-o="${esc(c)}" ${res !== null ? "disabled" : ""} style="text-align:left;${res !== null && c === f.pt ? "border-color:var(--ok)" : ""}">${esc(c)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${L.length} frases do Tatoeba; as alternativas erradas são traduções de outras frases da mesma lista. A tradução para o português é do site, feita a partir da inglesa da fonte.`; };
    const arma = () => { res = null; const o = emb([...new Set(L.filter((y) => y.pt !== L[k].pt).map((y) => y.pt))], r).slice(0, 3); o.splice(Math.floor(r() * (o.length + 1)), 0, L[k].pt); ops = o; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * L.length); } while (n === k && L.length > 1); k = n; arma(); };
    q("[data-v=prox]").addEventListener("click", prox); if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => L[k].de);
    SIM.deLeTraduz._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; arma(); }, responde, frases: () => L, est: () => ({ k, de: L[k].de, certa: L[k].pt, ops: ops.slice(), res, certos, feitos }) }; arma(); };

  /* nome: "Complete a frase: escreva a palavra que falta" · matéria: Alemão · tema: DL01, DL02, DL03 */
  SIM.deLeLacuna = (el, F, op) => { const L = ((op && op.frases) || Z.ltFrases("A1")).filter((f) => Z.ltLacunas(f.de).length); let r = rng(1), k = 0, lac = Z.ltLacunas(L[0].de)[0], res = null, certos = 0, feitos = 0, dica = false;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div style="padding:6px 18px"><div class="bts" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="a palavra que falta" placeholder="a palavra que falta" style="font-size:18px;padding:6px 10px;width:260px"></div><div data-v="tec"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="dica">dica</button><button class="bt peq" data-v="prox">outra</button></div></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => Z.lePalavras(L[k].de)[lac];
    if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), q("[data-v=in]")); }
    const desenha = () => { const f = L[k], w = alvo(), x = Z.ltPalavras(f.de)[lac];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0;font:600 ${f.de.length > 50 ? 20 : 25}px/1.5 Inter,system-ui,sans-serif">${res === null ? Z.ltHtml(f.de, { lac, clica: false }) : Z.ltHtml(f.de, { sel: lac, clica: false })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p>`
        + (dica && res === null ? `<p style="text-align:center;margin:4px 0">Tem ${w.length} letras e começa por ${de(w[0])}. ${x.L.length ? "É forma de " + de(x.L[0].lema) + " (" + esc(x.L[0].pt) + ")." : ""}</p>` : "")
        + (res === null ? "" : fb(res, de(w)) + `<p style="text-align:center;margin:2px 0">${Z.ltResumo(x)}</p>`) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${L.length} frases; a palavra tirada é sempre uma que o site tem nas tabelas. Maiúscula conta: todo substantivo começa com maiúscula.`; };
    const responde = (t) => { if (res !== null) return; res = t.trim() === alvo(); feitos++; if (res) certos++; desenha(); };
    const arma = (i, l) => { k = i; const ls = Z.ltLacunas(L[k].de); lac = l === undefined ? ls[Math.floor(r() * ls.length)] : l; res = null; dica = false; q("[data-v=in]").value = ""; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * L.length); } while (n === k && L.length > 1); arma(n); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox); q("[data-v=dica]").addEventListener("click", () => { dica = true; desenha(); });
    SIM.deLeLacuna._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i, l) => arma(i, l), responde, frases: () => L, est: () => ({ k, de: L[k].de, lac, alvo: alvo(), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Remonte a frase: ponha as palavras na ordem da fonte" · matéria: Alemão · tema: DL01, DL02, DL03 */
  SIM.deLeMonta = (el, F, op) => { const L = Z.ltMontaveis((op && op.frases) || Z.ltFrases("A1")); let r = rng(1), k = 0, pecas = [], ordem = [], usados = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="pc" style="justify-content:center"></div><div class="bts" style="justify-content:center;margin-top:6px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="desf">desfazer</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), certa = () => Z.ltPecas(L[k].de), fim = () => (L[k].de.match(/[.!?]+$/) || [""])[0];
    const desenha = () => { const f = L[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:6px 0;color:var(--ink2)">${esc(f.pt)}</p><p data-v="resp" style="text-align:center;margin:10px 0;min-height:38px;font:600 24px/1.5 Inter,system-ui,sans-serif" lang="de">${usados.map((i) => esc(ordem[i])).join(" ") || `<span style="color:var(--ink3);font-weight:400;font-size:16px">clique nas palavras, na ordem</span>`}${usados.length ? esc(fim()) : ""}</p>`
        + (res === null ? "" : fb(res, `a fonte escreve ${de(f.de)}`) + (res ? "" : `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">O site só compara com a ordem da fonte. Outra ordem pode existir em alemão (tema DG16), e o site não a julga.</p>`)) + `</div>`;
      q("[data-v=pc]").innerHTML = ordem.map((w, i) => `<button class="bt" lang="de" data-p="${i}" ${usados.includes(i) || res !== null ? "disabled" : ""}>${esc(w)}</button>`).join("");
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.p)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${L.length} frases (sem palavra repetida; a vírgula da fonte não entra nas peças). A primeira palavra aparece com minúscula quando o site a conhece com minúscula, para não entregar o começo.`; };
    const clica = (i) => { if (res !== null || usados.includes(i)) return; usados.push(i); desenha(); };
    const confere = () => { if (res !== null || usados.length !== ordem.length) return; res = usados.map((i) => ordem[i]).join(" ") === certa().join(" "); feitos++; if (res) certos++; desenha(); };
    const arma = (i) => { k = i; pecas = certa(); let o; let t = 0; do { o = emb(pecas, r); } while (o.join(" ") === pecas.join(" ") && ++t < 20); ordem = o; usados = []; res = null; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * L.length); } while (n === k && L.length > 1); arma(n); };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=desf]").addEventListener("click", () => { if (res === null) { usados.pop(); desenha(); } }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deLeMonta._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: arma, clica, confere, resolve: () => { usados = []; const c = certa(), livre = ordem.map((_, i) => i); c.forEach((w) => { const j = livre.find((i) => ordem[i] === w && !usados.includes(i)); usados.push(j); }); desenha(); }, frases: () => L, est: () => ({ k, de: L[k].de, ordem: ordem.slice(), usados: usados.slice(), certa: certa(), res, certos, feitos }) }; arma(0); };

  /* ---------- a página comum de DL01, DL02 e DL03 ---------- */
  // medidas do nível, contadas na hora nas frases: maiúsculas fora do começo, tipo de frase, o que há no fim
  Z.ltMedidas = (niv) => { const L = Z.ltFrases(niv), it = Z.ltItens(L), mai = it.filter((x) => x.i > 0 && /^[A-Z\u00c4\u00d6\u00dc]/.test(x.w)), sub = mai.filter((x) => x.L.some((a) => a.cl === "substantivo"));
    const ult = L.map((f) => { const ps = Z.ltPalavras(f.de); return ps[ps.length - 1]; }), prim = L.map((f) => Z.ltPalavras(f.de)[0]), virg = L.filter((f) => f.de.includes(","));
    const perg = L.filter((f) => /\?$/.test(f.de)), pergV = perg.filter((f) => Z.ltVerbal(Z.ltPalavras(f.de)[0]));
    return { n: L.length, mai: mai.length, maiSub: sub.length, maiFora: [...new Set(mai.filter((x) => !sub.includes(x)).map((x) => x.w))], ultVerbal: ult.filter(Z.ltVerbal).length, primVerbal: prim.filter(Z.ltVerbal).length, virg: virg.length, perg: perg.length, pergV: pergV.length, pergW: perg.length - pergV.length,
      palavras: L.reduce((t, f) => t + Z.lePalavras(f.de).length, 0), sep: L.filter((f) => Z.ltPalavras(f.de).some((x) => x.L.some((a) => a.part))).map((f) => f.de) }; };

  // orações que começam por conector subordinativo (lista do DG17, rótulo do dicionário): a última palavra do trecho é forma de verbo?
  Z.ltSubord = (niv) => { const sub = new Set(SIM.DE.SUB.conj.filter((c) => c.tipo === "s").map((c) => c.w)), out = { n: 0, ok: 0, trechos: [], fora: [] };
    Z.ltFrases(niv).forEach((f) => f.de.split(",").forEach((t) => { const ws = Z.lePalavras(t); if (!ws.length || !sub.has(ws[0].toLowerCase())) return; out.n++; const u = ws[ws.length - 1], v = (Z.leIndice().get(u) || []).some((a) => a.cl === "verbo"); out.trechos.push({ t: t.trim(), con: ws[0].toLowerCase(), ult: u, v }); if (v) out.ok++; else out.fora.push(t.trim()); })); return out; };

  SIM.dePaginaLeitura = (F, D, cfg) => { const R = String.raw, niv = cfg.niv, L = Z.ltFrases(niv), CT = Z.ltConto(niv), cF = Z.ltCobertura(niv);
    const dd = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    // cartão de frase: quebra em linhas de até 40 letras
    const cart = (txt, sub) => { const ws = String(txt).split(" "), ls = [""]; ws.forEach((w) => { if ((ls[ls.length - 1] + " " + w).trim().length > 40) ls.push(w); else ls[ls.length - 1] = (ls[ls.length - 1] + " " + w).trim(); }); const t = ls.length > 1 ? 19 : Math.min(30, Math.floor(700 / Math.max(txt.length, 10))), h = 34 + ls.length * (t + 8) + (sub ? 26 : 6);
      return D.svg(600, h, `<rect x="20" y="8" width="560" height="${18 + ls.length * (t + 8)}" rx="12" style="fill:var(--card2);stroke:var(--line)"/>` + ls.map((l, i) => `<text x="300" y="${32 + t * 0.4 + i * (t + 8)}" text-anchor="middle" style="font:700 ${t}px Inter,system-ui,sans-serif;fill:var(--ink)">${esc(l)}</text>`).join("") + (sub ? D.txt(300, h - 8, sub, "tx2", "middle") : ""), "figura"); };
    const itens = Z.ltItens(L), curtas = L.filter((f) => f.de.length <= 44);
    const umaClasse = itens.filter((x) => new Set(x.L.map((a) => Z.ltGrupo(a.cl))).size === 1 && x.w.length >= 2);
    const umLemaF = (x) => new Set(x.L.map((a) => a.lema)).size === 1;
    const flex = itens.filter((x) => umLemaF(x) && x.L[0].lema.toLowerCase() !== x.w.toLowerCase() && ["verbo", "substantivo", "adjetivo"].includes(x.L[0].cl) && x.L.length === 1);
    const verbos = itens.filter((x) => x.L.every((a) => a.cl === "verbo") && new Set(x.L.flatMap((a) => a.tempos)).size === 1 && umLemaF(x));
    const comCaso = itens.filter((x) => x.L.length === 1 && x.L[0].casos.length === 1 && ["substantivo", "pronome pessoal", "artigo"].includes(x.L[0].cl));
    const umSentido = itens.filter((x) => new Set(x.L.map((a) => a.pt)).size === 1 && x.w.length >= 3 && x.L[0].cl !== "numeral" && x.L[0].cl !== "contração");
    const NS = Z.leNomes(), nomesG = itens.filter((x) => x.L.length === 1 && x.L[0].cl === "substantivo" && NS[x.L[0].lema] && "mfn".includes(NS[x.L[0].lema].g));
    const finUm = L.filter((f) => Z.ltPalavras(f.de).filter(Z.ltFinita).length === 1 && Z.ltNVerbos(f.de) === 1);
    const lemas = [...new Set(itens.filter(umLemaF).map((x) => x.L[0].lema))], ptsTodos = [...new Set(umSentido.map((x) => cap(x.L[0].pt) + "."))];
    const G5 = ["verbo", "substantivo", "adjetivo", "artigo, determinante ou pronome", "outra"], ALT_CL = ["Verbo.", "Substantivo.", "Adjetivo.", "Artigo, determinante ou pronome.", "Outra: preposição, conjunção, advérbio, numeral."];
    const TP = ["pres", "pret", "imp", "inf", "part2"], ALT_T = ["Presente.", "Präteritum.", "Imperativo.", "Infinitivo.", "Particípio II."], verbosT = verbos.filter((x) => TP.includes(x.L[0].tempos[0]));
    const CS = ["nom", "acc", "dat", "gen"], ALT_C = CS.map((c) => cap(Z.LE_CASO[c]) + "."), ART = { m: "der", f: "die", n: "das" };
    const passosDe = (f) => Z.ltPalavras(f.de).map((x, i) => R`<p>(${["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"][i] || i + 1}) ${dd(x.t, 17)}: ${Z.ltResumo(x).split("<br>").join(" ")}</p>`);
    const lac = L.filter((f) => Z.ltLacunas(f.de).length), quem = (a, b) => (a.length ? a : b), autores = [...new Set(L.map((x) => x.autor))];
    const papel = { nom: "é o sujeito, ou o que se diz dele depois de sein", acc: "é o objeto direto, ou vem depois de uma preposição de acusativo", dat: "é a quem se dá ou se diz algo, ou vem depois de uma preposição de dativo", gen: "diz de quem é, ou vem depois de uma preposição de genitivo" };
    const txtCh = CT[0] || null, frCh = (cfg.chefao || []).map((s) => L.find((x) => x.de === s)).filter(Boolean), chDe = txtCh ? txtCh.de : frCh.map((x) => x.de), chPt = txtCh ? txtCh.pt : frCh.map((x) => x.pt), cCh = Z.leCobertura(chDe);
    const chItens = chDe.flatMap((p) => Z.ltPalavras(p)), chV = [...new Set(chItens.filter(Z.ltVerbal).map((x) => `${x.t} (${[...new Set(x.L.filter((a) => a.cl === "verbo").map((a) => a.lema + ", " + a.tempos.map((t) => Z.LE_TEMPO[t]).join(" ou ")))].join("; ou ")})`))], chP = [...new Set(chItens.filter((x) => x.L.some((a) => a.cl === "preposição")).map((x) => `${baixo(x.t)} (${x.L.find((a) => a.cl === "preposição").como.join("")})`))];
    const mapa = SIM.ruMapaSvg({ centro: "ler em alemão", sub: "nível " + niv, ramos: [
      { nome: "1. ache o verbo", sub: "na 2ª posição, ou no fim", folhas: [{ rot: "", forma: verbos[0] ? verbos[0].w : "" }, { rot: "", forma: verbos[1] ? verbos[1].w : "" }] },
      { nome: "2. ache o sujeito", sub: "nominativo", folhas: [{ rot: "", forma: "ich, du, er, wir" }] },
      { nome: "3. casos", sub: "o artigo mostra", folhas: [{ rot: "", forma: "den, dem, des" }] },
      { nome: "4. preposições", sub: "pedem um caso", folhas: [{ rot: "", forma: "in, mit, auf, zu" }] },
      { nome: "5. fim da frase", sub: "particípio, partícula", folhas: [{ rot: "", forma: "ge…t, auf, an" }] },
      { nome: "6. palavrinhas", sub: "não, já, muito", folhas: [{ rot: "", forma: "nicht, schon" }] }] }, Array(20).fill(true)).svg;

    const exemplos = F.exemplo({ titulo: "Da frase ao sentido", casos: [
      { nome: "Fácil: palavra por palavra", gerar: (p) => { const f = p ? curtas[0] : F.escolha(curtas);
        return { enun: R`<p>Leia e traduza: ${dd(f.de)}</p>`, fig: cart(f.de, "frase do Tatoeba"), passos: [...passosDe(f), R`<p><b>Juntando:</b> "${f.pt}"</p>`], resp: f.pt }; } },
      { nome: "Médio: o verbo primeiro", gerar: (p) => { const x = p ? verbos[0] : F.escolha(verbos), a = x.L[0];
        return { enun: R`<p>Em ${dd(x.f.de)}, ache a forma verbal ${dd(x.w)} e diga o infinitivo e em que casa da tabela do verbo ela está.</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "o verbo"), passos: [R`<p>(i) ${dd(x.w)} é forma de ${dd(a.lema)} (${a.pt}).</p>`, R`<p>(ii) Na tabela do verbo, essa forma aparece como: ${a.como.join("; ")}.</p>`, R`<p>(iii) Com o verbo resolvido, o resto da frase se encaixa: "${x.f.pt}"</p>`], resp: a.lema + ", " + Z.LE_TEMPO[a.tempos[0]] }; } },
      { nome: "Difícil: o caso diz a função", gerar: (p) => { const x = p ? comCaso[0] : F.escolha(comCaso), a = x.L[0], c = a.casos[0];
        return { enun: R`<p>Em ${dd(x.f.de)}, em que caso está ${dd(x.w)}, e o que isso diz sobre o papel dela na frase?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "o caso"), passos: [R`<p>(i) ${dd(x.w)} é forma de ${dd(a.lema)} (${a.pt}).</p>`, R`<p>(ii) Nas tabelas do site, essa forma só aparece como: ${a.como.join("; ")}.</p>`, R`<p>(iii) ${cap(Z.LE_CASO[c])}: ${papel[c]}.</p>`, R`<p>(iv) Frase inteira: "${x.f.pt}"</p>`], resp: Z.LE_CASO[c] }; } }] });

    const exTrad = (n, off, nv) => F.exercicio({ n, nivel: nv, gerar: (p) => { const f = SIM.pega(L, p, off), a5 = SIM.alt5(f.pt, [...new Set(L.filter((y) => y.pt !== f.pt).map((y) => y.pt))], p); return { enun: R`<p>Qual é a tradução?</p>`, fig: cart(f.de, "frase"), ...a5, resp: f.pt, dicas: [R`<p>Ache primeiro o verbo conjugado.</p>`, R`<p>${Z.ltNVerbos(f.de) ? "A frase tem " + Z.ltNVerbos(f.de) + " forma(s) de verbo que o site reconhece." : "O site não reconhece forma de verbo nesta frase: use as outras palavras."}</p>`], sol: R`<p><b>${f.pt}</b></p><p>Inglês da fonte: "${f.en}".</p>` }; } });
    const exs = [
      exTrad(1, 2, "Físico"),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = SIM.pega(curtas, p, 7), a5 = SIM.alt5(f.de, [...new Set(curtas.filter((y) => y.de !== f.de).map((y) => y.de))], p); return { enun: R`<p>Qual frase alemã quer dizer "<b>${f.pt}</b>"?</p>`, fig: cart("?", "ache a frase"), ...a5, resp: f.de, dicas: [R`<p>Procure uma palavra que você reconhece.</p>`, R`<p>Inglês da fonte: "${f.en}".</p>`], sol: R`<p><b>${f.de}</b></p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = SIM.pega(umaClasse, p, 4), c = Z.ltGrupo(x.L[0].cl); return { enun: R`<p>Na frase abaixo, a palavra entre « » é de que classe?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "classe da palavra"), alts: ALT_CL, certa: "ABCDE"[G5.indexOf(c)], resp: c, dicas: [R`<p>Tradução da frase: "${x.f.pt}"</p>`, R`<p>Substantivo leva maiúscula em qualquer lugar da frase.</p>`], sol: R`<p>${dd(x.w)}: <b>${x.L[0].cl}</b> (${x.L[0].lema}, ${x.L[0].pt}).</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = SIM.pega(quem(flex, umaClasse), p, 1), lm = x.L[0].lema, a5 = SIM.alt5(lm, lemas.filter((y) => y !== lm), p); return { enun: R`<p>Qual é a forma do dicionário da palavra entre « »?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "forma do dicionário?"), ...a5, resp: lm, dicas: [R`<p>${x.L[0].cl === "verbo" ? "É um verbo: procure o infinitivo." : "Volte ao nominativo singular (ou, no adjetivo, à forma sem terminação)."}</p>`, R`<p>Tradução da frase: "${x.f.pt}"</p>`], sol: R`<p>${dd(x.w)} → <b>${lm}</b> (${x.L[0].pt}): ${x.L[0].como.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Máximo", gerar: (p) => { const f = SIM.pega(L, p, 9), v = Z.ltNVerbos(f.de); return { enun: R`<p>Quantas palavras da frase abaixo o site reconhece como formas de verbo (contando infinitivo e particípio)?</p>`, fig: cart(f.de, "conte os verbos"), num: { v, tol: 0.001, un: "", abs: 0.001 }, py: `${v}`, resp: String(v), dicas: [R`<p>Tradução: "${f.pt}"</p>`, R`<p>Olhe a segunda posição e o fim da frase.</p>`], sol: R`<p>Formas de verbo: ${Z.ltPalavras(f.de).filter(Z.ltVerbal).map((x) => x.t).join(", ") || "nenhuma que o site reconheça"}. Total: <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = SIM.pega(umSentido, p, 3), pt = cap(x.L[0].pt) + ".", a5 = SIM.alt5(pt, ptsTodos.filter((y) => y !== pt), p); return { enun: R`<p>O que quer dizer a palavra entre « »?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "sentido da palavra"), ...a5, resp: x.L[0].pt, dicas: [R`<p>Forma do dicionário: ${x.L[0].lema}.</p>`, R`<p>Tradução da frase: "${x.f.pt}"</p>`], sol: R`<p>${dd(x.w)} (${x.L[0].lema}) = <b>${x.L[0].pt}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const x = SIM.pega(verbosT, p, 2), tp = x.L[0].tempos[0]; return { enun: R`<p>Em que tempo (ou forma) está o verbo entre « »?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "tempo do verbo"), alts: ALT_T, certa: "ABCDE"[TP.indexOf(tp)], resp: Z.LE_TEMPO[tp], dicas: [R`<p>Infinitivo: ${x.L[0].lema} (${x.L[0].pt}).</p>`, R`<p>Tradução da frase: "${x.f.pt}"</p>`], sol: R`<p>${dd(x.w)}: <b>${Z.LE_TEMPO[tp]}</b> (${x.L[0].como.join("; ")}).</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const x = SIM.pega(comCaso, p, 5), c = x.L[0].casos[0]; return { enun: R`<p>Em que caso está a palavra entre « »? (Nas tabelas do site, esta forma só aparece num caso.)</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "caso"), alts: ALT_C, certa: "ABCD"[CS.indexOf(c)], resp: Z.LE_CASO[c], dicas: [R`<p>Forma do dicionário: ${x.L[0].lema}.</p>`, R`<p>Tradução da frase: "${x.f.pt}"</p>`], sol: R`<p>${dd(x.w)}: <b>${Z.LE_CASO[c]}</b> de ${x.L[0].lema} (${x.L[0].como.join("; ")}).</p>` }; } }),
      exTrad(9, 13, "Físico"),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const x = SIM.pega(quem(flex, umaClasse), p, 6), lm = x.L[0].lema, outras = curtas.filter((y) => y.de !== x.f.de && !Z.ltPalavras(y.de).some((w) => w.L.some((a) => a.lema === lm))), a5 = SIM.alt5(x.f.de, [...new Set(outras.map((y) => y.de))], p); return { enun: R`<p>Em qual destas frases aparece uma forma de ${dd(lm)} (${x.L[0].pt})?</p>`, fig: cart(lm, "ache a forma"), ...a5, resp: x.f.de, dicas: [R`<p>A forma na frase pode ser diferente da do dicionário.</p>`, R`<p>Procure ${x.L[0].cl === "verbo" ? "na segunda posição e no fim da frase" : "uma palavra com o mesmo começo"}.</p>`], sol: R`<p><b>${x.f.de}</b>: a forma é ${dd(x.w)}.</p>` }; } }),
      ...[[11, 0, "Físico"], [12, 5, "Físico"], [13, 10, "Máximo"], [14, 15, "Máximo"]].map(([n, off, nv]) => F.exercicio({ n, nivel: nv, gerar: (p) => { const f = SIM.pega(lac, p, off), ls = Z.ltLacunas(f.de), k = p ? ls[0] : F.escolha(ls), w = Z.lePalavras(f.de)[k], x = Z.ltPalavras(f.de)[k];
        return { enun: R`<p>Escreva a palavra que falta (a maiúscula conta). Tradução: "${f.pt}"</p>`, fig: cart(Z.ltSem(f.de, k), "complete"), txt: { v: w, teclado: "de", caixa: true, rot: "palavra" }, resp: w, dicas: [R`<p>Tem ${w.length} letras e começa por ${dd(w[0])}.</p>`, R`<p>É forma de ${x.L[0].lema} (${x.L[0].pt}).</p>`], sol: R`<p>${dd(f.de)}</p><p>${Z.ltResumo(x)}</p>` }; } })),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const f = SIM.pega(quem(finUm, L), p, 3), ps = Z.ltPalavras(f.de), v = ps.findIndex(Z.ltFinita) + 1; return { enun: R`<p>Contando palavra por palavra, em que posição está o verbo conjugado desta frase? (1 = primeira palavra.)</p>`, fig: cart(f.de, "onde está o verbo conjugado?"), num: { v, tol: 0.001, un: "", abs: 0.001 }, py: `${v}`, resp: String(v), dicas: [R`<p>Tradução: "${f.pt}"</p>`, R`<p>Numa afirmação, ele é o segundo ELEMENTO, e um elemento pode ter mais de uma palavra; em pergunta de sim ou não e em ordem, ele abre a frase.</p>`], sol: R`<p>O verbo conjugado é ${dd(ps[v - 1].t)} (${ps[v - 1].L[0].lema}), palavra número <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Físico", gerar: (p) => { const x = SIM.pega(quem(nomesG, umaClasse), p, 2), g = (NS[x.L[0].lema] || {}).g || "n"; return { enun: R`<p>Qual é o artigo, no nominativo singular, do substantivo entre « »?</p>`, fig: cart(Z.ltMarca(x.f.de, x.i), "der, die ou das?"), alts: ["der", "die", "das"], certa: "ABC"["mfn".indexOf(g)], resp: ART[g], dicas: [R`<p>Forma do dicionário: ${x.L[0].lema} (${x.L[0].pt}).</p>`, R`<p>Se houver artigo na frase, ele pode estar em outro caso: pense no nominativo.</p>`], sol: R`<p><b>${ART[g]} ${x.L[0].lema}</b> (${x.L[0].pt}).</p>` }; } }),
    ];
    const chefao = F.chefao({ titulo: txtCh ? "Um conto inteiro: " + txtCh.tit : "Três frases, palavra por palavra",
      enun: R`<p>${chDe.map((s) => dd(s, 17)).join(" ")}</p><p>(a) Traduza. (b) Liste as formas de verbo que o site reconhece e diga o infinitivo e o tempo de cada uma. (c) Liste as preposições e o caso que cada uma pede. (d) Quantas das ${cCh.n} palavras o leitor do site reconhece? Cite as que ficam fora. (e) O leitor não traduz a frase sozinho. Por quê? Dê um exemplo de forma com mais de uma leitura.</p>`,
      fig: cart(txtCh ? txtCh.tit : chDe[0], txtCh ? "conto dos irmãos Grimm, edição de 1857" : "leitura"),
      dicas: [R`<p>(b) e (c): abra o texto no laboratório do leitor e clique nas palavras.</p>`, R`<p>(e) Clique numa forma como ${dd("der")} ou ${dd("sie")} e veja quantas leituras aparecem.</p>`],
      sol: R`<p><b>(a)</b> ${chPt.join(" ")}</p>
        <p><b>(b)</b> ${chV.join("; ") || "nenhuma forma reconhecida"}.${txtCh ? " (Só as que estão nas tabelas do site; o texto tem outras.)" : ""}</p>
        <p><b>(c)</b> ${chP.join("; ") || "nenhuma"}.</p>
        <p><b>(d)</b> ${cCh.ok} de ${cCh.n}.${Object.keys(cCh.fora).length ? " Ficam fora: " + Object.keys(cCh.fora).slice(0, 40).join(", ") + (Object.keys(cCh.fora).length > 40 ? ", ..." : "") + "." : " Nenhuma fica fora."}</p>
        <p><b>(e)</b> Porque ele só compara a forma com as tabelas: não sabe o sentido da frase. Uma mesma forma pode ter várias leituras (${dd("der")} é nominativo masculino, dativo e genitivo feminino e genitivo plural; ${dd("sie")} é "ela" e "eles"), e quem decide é a frase. E as palavras fora das tabelas ele não conhece de modo nenhum.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Leitura e tradução</div><div class="q">${cfg.pergunta}</div>${cfg.abertura}</div>
        ${F.chute(cfg.chute)}`),
      F.secao("laboratorio", "Laboratório: o leitor", R`<p>Escolha um texto, leia, e clique em qualquer palavra para ver de que palavra ela é forma. A tradução só aparece se você pedir.</p><div id="lab-leitor"></div>`),
      F.secao("metodo", "Como ler: a regra deste nível", R`${F.demo(cfg.demoTitulo, cfg.demo)}
        ${F.caixa("ideia", R`<p>O leitor do site procura cada palavra nas tabelas que você já estudou na gramática e mostra <b>todas</b> as leituras possíveis; ele não escolhe. Nas ${L.length} frases deste tema, ele reconhece <b>${cF.ok} de ${cF.n}</b> palavras (conta feita agora, palavra por palavra).${CT.length ? ` No conto, ${Z.leCobertura(CT[0].de).ok} de ${Z.leCobertura(CT[0].de).n}: a grafia é a de 1857 e o vocabulário é mais largo que o do site.` : ""}</p>`, "O que o leitor faz e o que não faz")}
        ${F.formula(R`\text{frase} \;\to\; \text{verbo conjugado} \;\to\; \text{sujeito (nominativo)} \;\to\; \text{o resto, pelos casos}`, "a ordem de ataque")}
        ${F.formula(R`\text{forma na frase} \;\to\; \text{forma do dicionário} \;+\; \text{casa da tabela}`, "o que o leitor devolve")}
        ${cfg.extra || ""}`),
      F.secao("traduz", "Treino 1: escolher a tradução", R`<p>Leia a frase inteira antes de olhar as alternativas.</p><div id="lab-quiz"></div>`),
      F.secao("lacuna", "Treino 2: escrever a palavra que falta", R`<p>A tradução está na tela; falta uma palavra na frase alemã. Escreva-a com a terminação certa.</p><div id="lab-lacuna"></div>`),
      F.secao("monta", "Treino 3: remontar a frase", R`<p>As palavras estão embaralhadas. Use o que você sabe sobre a posição do verbo.</p><div id="lab-monta"></div>`),
      F.secao("caixas", "Olho vivo", R`
        ${F.caixa("fisico", cfg.pense, "Pense como leitor")}
        ${F.caixa("pegadinha", cfg.pegadinha)}
        ${F.caixa("olimpiada", cfg.olimpiada)}
        ${F.caixa("ponte", cfg.ponte)}`),
      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "Ler em alemão: o verbo, o sujeito, os casos, as preposições, o fim da frase e as palavrinhas.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("lembrar", "Para lembrar", R`<ul><li>Ache o verbo conjugado: segunda posição na afirmação, primeira na pergunta de sim ou não e na ordem, última na subordinada.</li><li>Olhe o fim da frase: particípio, infinitivo ou partícula de verbo separável completam o verbo.</li><li>O artigo mostra o caso; o caso mostra a função.</li><li>Substantivo leva maiúscula: é o jeito mais rápido de achá-lo.</li><li>O nível ${niv} deste tema é classificação do site (${Z.LT_NIVEL[niv]}); nenhuma fonte dá o nível das frases.</li></ul>
        <p style="font-size:13px;color:var(--ink3)">Frases: Tatoeba (tatoeba.org), licença CC BY 2.0 FR${L.some((f) => f.lic !== "CC BY 2.0 FR") ? " ou CC0" : ""}. Autores das ${L.length} frases deste tema: ${autores.join(", ")}. O número de cada frase aparece no leitor.${CT.length ? " Conto: " + CT[0].cred + "." : ""} A tradução para o português é do site.</p>`),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  };
})();
