/* Alemão · aba Leitura e tradução: ler um texto científico (DL08).
   Texto: A. Einstein, "Zur Elektrodynamik bewegter Körper" (1905), sete frases da introdução e do começo do § 1, como estão no
   Wikisource em alemão (grafia do original), com a tradução inglesa de Meghnad Saha (1920, Wikisource em inglês). As duas estão
   em domínio público, como a página da tradução declara (SIM.DE.CIEN.dominio). A tradução para o português é do site, feita do
   alemão. Dados: SIM.DE.CIEN (GERADO por tools/alemao/gera-alemao.py, listas CI_FR, CI_PT, CI_FORMAS).
   O que o gerador conferiu: cada frase está na fonte; cada verbo marcado é forma conjugada do infinitivo dito (tabela do
   dicionário); cada forma do glossário é forma da palavra dita. O PAPEL de cada verbo (principal, condição com o verbo na frente,
   relativa, subordinada) é marcação do site, feita pelo conector e pela posição; o método em passos também é do site.
   Leitura de cada palavra: primeiro o glossário do texto (sentido escolhido pelo site para este texto), depois o leitor geral
   (todas as tabelas do site, sem escolher); o que sobra aparece como "sem leitura". A cobertura é medida na hora. */
(function () {
  const SIM = (window.SIM = window.SIM || {}), Z = SIM.de;
  const vis = (r, v) => `<div class="vis"><small>${r}</small><b>${v}</b></div>`;
  const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const emb = (lista, r) => { const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const de = (t, tam) => `<span lang="de" style="font-weight:600${tam ? ";font-size:" + tam + "px" : ""}">${esc(t)}</span>`;
  const C = () => SIM.DE.CIEN, COR = { p: "var(--ok)", c: "var(--warn)", r: "var(--mod)", s: "var(--acc)" }, PAPEIS = ["p", "c", "r", "s"];
  const selFrase = () => `<select data-v="sel" class="bt peq" aria-label="frase" style="font-size:15px;padding:5px 8px">${C().frases.map((f, i) => `<option value="${i}">frase ${i + 1} (${f.n} palavras)</option>`).join("")}</select>`;

  /* ---------- núcleo ---------- */
  Z.ciFrases = () => C().frases;
  Z.CI_PAPEIS = PAPEIS; Z.CI_COR = COR;
  Z.ciPapel = (p) => C().papeis[p];
  // as palavras de uma frase, com a leitura: glossário do texto, leitor geral ou nada
  Z.ciPalavras = (f) => { const ps = Z.leFrase(f.de), out = []; ps.forEach((x, k) => { if (!x.p) return; const g = C().glos[x.t]; let L = x.L;
      if (!g && !L.length && k > 0 && /„/.test(ps[k - 1].t)) L = Z.leAnalisa(x.t, true);          // primeira palavra de uma citação: procurada também com minúscula
      out.push({ t: x.t, g: g || null, L, tipo: g ? "glos" : L.length ? "leitor" : "nada" }); }); return out; };
  Z.ciVerboEm = (f, i) => f.verbos.find((v) => v.i === i) || null;
  Z.ciParticulaEm = (f, i) => f.verbos.find((v) => v.ip === i) || null;
  Z.ciLeitura = (w) => (w.tipo === "glos" ? `${de(w.g.lema)} (${esc(w.g.cl)}${w.g.g ? " " + ({ m: "masculino", f: "feminino", n: "neutro" })[w.g.g] : ""}): <b>${esc(w.g.pt)}</b>. ${esc(w.g.como[0].toUpperCase() + w.g.como.slice(1))}. O dicionário escreve: "${esc(w.g.en.slice(0, 90))}".`
    : w.tipo === "leitor" ? Z.ltResumo({ L: w.L }) : "sem leitura: a palavra não está entre os verbetes que o site baixou.");
  // os cortes que a etimologia do dicionário escreve, para as palavras da frase (pela forma do dicionário)
  Z.ciCortes = (f) => { const E = SIM.DE.CPS.etim, vistos = new Set(), out = []; Z.ciPalavras(f).forEach((w) => { const lema = w.g ? w.g.lema : w.L.length ? w.L[0].lema : w.t; if (E[lema] && !vistos.has(lema)) { vistos.add(lema); out.push({ t: w.t, lema, partes: E[lema].partes }); } }); return out; };
  // o que vem logo depois da palavra de índice i (pontuação ou nada), para saber se ela fecha a oração
  Z.ciDepois = (f, i) => { const ps = Z.leFrase(f.de); let n = -1; for (let k = 0; k < ps.length; k++) { if (ps[k].p && ++n === i) return ps[k + 1] ? ps[k + 1].t.trim() + " " : "."; } return ""; };
  // medidas, contadas na hora
  Z.placarCi = () => { const o = { frases: 0, palavras: 0, glos: 0, leitor: 0, nada: 0, sem: [], verbos: 0, papel: { p: 0, c: 0, r: 0, s: 0 }, sep: 0, fim: 0, sub: 0, frente: 0, cond: 0, cortes: 0, nDe: C().nDe };
    Z.ciFrases().forEach((f) => { o.frases++; const W = Z.ciPalavras(f); W.forEach((w) => { o.palavras++; o[w.tipo]++; if (w.tipo === "nada" && !o.sem.includes(w.t)) o.sem.push(w.t); });
      o.cortes += Z.ciCortes(f).length;
      f.verbos.forEach((v) => { o.verbos++; o.papel[v.papel]++; if (v.part) o.sep++;
        if (v.papel === "r" || v.papel === "s") { o.sub++; if (/^[,.:\u201c]/.test(Z.ciDepois(f, v.i))) o.fim++; }
        if (v.papel === "c") { o.cond++; if (v.i === 0 || W[v.i - 1].t === "und") o.frente++; } }); });
    return o; };
  // a frase em HTML: palavras clicáveis; op.sel = palavra escolhida; op.verbos = pinta os verbos pelo papel; op.marca = conjunto de índices marcados; op.alvo = um índice destacado
  Z.ciHtml = (f, op) => { op = op || {}; const W = Z.ciPalavras(f); let i = -1;
    return Z.leFrase(f.de).map((x) => { if (!x.p) return esc(x.t); i++; const w = W[i], v = Z.ciVerboEm(f, i), pt = Z.ciParticulaEm(f, i); let st = `border-bottom:2px ${w.tipo === "nada" ? "dotted var(--warn)" : "solid var(--line)"};`;
      if (op.clica !== false) st += "cursor:pointer;";
      if (op.verbos && (v || pt)) st += `color:${COR[(v || pt).papel]};border-bottom-color:${COR[(v || pt).papel]};`;
      if (op.alvo === i || (op.alvoPart === i)) st += "background:var(--card2);outline:2px solid var(--mod);border-radius:4px;";
      if (op.marca && op.marca.has(i)) st += "background:var(--card2);outline:2px solid var(--ink2);border-radius:4px;";
      if (op.cores && op.cores[i]) st += `outline:2px ${op.cores[i][1] || "solid"} ${op.cores[i][0]};border-radius:4px;`;
      if (op.sel === i) st += "color:var(--mod);";
      return `<span data-w="${i}" lang="de" style="${st}">${esc(x.t)}</span>`; }).join(""); };
  Z.ciLegenda = () => PAPEIS.map((p) => `<span style="color:${COR[p]};font-weight:600">■ ${esc(Z.ciPapel(p))}</span>`).join(" · ");
  // todos os verbos marcados, um item por verbo
  Z.ciItens = () => Z.ciFrases().flatMap((f, k) => f.verbos.map((v, j) => ({ f, k, j, v })));
  const FR = "font:600 21px/1.7 Inter,system-ui,sans-serif;margin:0";

  /* ---------- laboratórios ---------- */
  /* nome: "Leitor do texto científico: clique nas palavras" · matéria: Alemão · tema: DL08 */
  SIM.deCiLeitor = (el, F) => { let k = 0, sel = null, verbos = false, trad = false;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${selFrase()}<button class="bt peq" data-v="prox">próxima</button><button class="bt peq" data-v="vb">pintar os verbos</button><button class="bt peq" data-v="trad">mostrar traduções</button><button class="bt peq" data-v="ouvir">ouvir</button></div></div></div><div class="palco" data-v="pal" style="padding:14px 16px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="semvoz" style="color:var(--warn)"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), f = () => Z.ciFrases()[k];
    const desenha = () => { const W = Z.ciPalavras(f()); q("[data-v=sel]").value = String(k); q("[data-v=vb]").setAttribute("aria-pressed", String(verbos)); q("[data-v=trad]").textContent = trad ? "esconder traduções" : "mostrar traduções";
      q("[data-v=pal]").innerHTML = `<p style="${FR}">${Z.ciHtml(f(), { sel, verbos })}</p>${verbos ? `<p style="font-size:13px;margin:8px 0 0">${Z.ciLegenda()}</p>` : ""}${trad ? `<p style="font-size:14.5px;color:var(--ink2);margin:10px 0 0"><b>Tradução do site (feita do alemão):</b> ${esc(f().pt)}</p><p style="font-size:13.5px;color:var(--ink3);margin:6px 0 0"><b>Inglês de Saha (1920):</b> <span lang="en">${esc(f().en)}</span></p>` : ""}`;
      q("[data-v=pal]").querySelectorAll("[data-w]").forEach((s) => s.addEventListener("click", () => clica(+s.dataset.w)));
      q("[data-v=lt]").innerHTML = vis("palavras", W.length) + vis("glossário do texto", W.filter((w) => w.tipo === "glos").length) + vis("leitor geral", W.filter((w) => w.tipo === "leitor").length) + vis("sem leitura", W.filter((w) => w.tipo === "nada").length) + vis("verbos conjugados", f().verbos.length);
      const w = sel === null ? null : W[sel], v = sel === null ? null : Z.ciVerboEm(f(), sel) || Z.ciParticulaEm(f(), sel);
      q("[data-v=st]").innerHTML = (w ? `${de(w.t, 17)}: ${Z.ciLeitura(w)}${v ? `<br>Nesta frase: ${Z.ciVerboEm(f(), sel) ? "verbo conjugado" : "partícula separada"} de ${de(v.lema)}, ${esc(Z.ciPapel(v.papel))}${v.con ? ", aberta por " + de(v.con) : ""} (marcação do site).` : ""}<br>` : "Clique numa palavra. Sublinhado pontilhado = sem leitura. ") + `<span style="font-size:12.5px;color:var(--ink3)">Glossário do texto: o sentido foi escolhido pelo site para este texto, e a forma foi conferida com o verbete. Leitor geral: todas as leituras possíveis, sem escolher. ${esc(C().grafia)} Fonte: ${esc(C().fonteDe)}; inglês: ${esc(C().fonteEn)}.</span>`; };
    const poe = (i) => { k = (i + Z.ciFrases().length) % Z.ciFrases().length; sel = null; desenha(); }, clica = (i) => { sel = i; desenha(); };
    q("[data-v=sel]").addEventListener("change", (ev) => poe(+ev.target.value)); q("[data-v=prox]").addEventListener("click", () => poe(k + 1)); q("[data-v=vb]").addEventListener("click", () => { verbos = !verbos; desenha(); }); q("[data-v=trad]").addEventListener("click", () => { trad = !trad; desenha(); });
    if (SIM.deBotaoOuvir) SIM.deBotaoOuvir(el, () => f().de);
    SIM.deCiLeitor._ult = { poe, clica, verbos: (b) => { verbos = b; desenha(); }, trad: (b) => { trad = b; desenha(); }, est: () => ({ k, sel, verbos, trad, st: q("[data-v=st]").textContent, pal: q("[data-v=pal]").textContent, pontilhadas: [...el.querySelectorAll("[data-w]")].filter((s) => /dotted/.test(s.getAttribute("style"))).map((s) => s.textContent) }) }; desenha(); };

  /* nome: "Passo 1: ache todos os verbos conjugados da frase" · matéria: Alemão · tema: DL08 */
  SIM.deCiVerbos = (el, F) => { let k = 0, marca = new Set(), feito = false, certas = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${selFrase()}<button class="bt peq" data-v="prox">próxima</button><button class="bt" data-v="conf">conferir</button></div></div></div><div class="palco" data-v="pal" style="padding:14px 16px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), f = () => Z.ciFrases()[k], alvo = () => new Set(f().verbos.map((v) => v.i)), parts = () => new Set(f().verbos.filter((v) => v.ip !== null).map((v) => v.ip));
    const res = () => { const A = alvo(), P = parts(), m = [...marca].filter((i) => !P.has(i)); return { achou: m.filter((i) => A.has(i)).length, sobra: m.filter((i) => !A.has(i)).length, falta: [...A].filter((i) => !marca.has(i)).length, n: A.size }; };
    const desenha = () => { const A = alvo(), P = parts(), cores = {}; q("[data-v=sel]").value = String(k);
      if (feito) { A.forEach((i) => { cores[i] = [marca.has(i) ? "var(--ok)" : "var(--warn)", marca.has(i) ? "solid" : "dashed"]; }); marca.forEach((i) => { if (!A.has(i) && !P.has(i)) cores[i] = ["var(--bad, #e06666)", "solid"]; }); }
      q("[data-v=pal]").innerHTML = `<p style="${FR}">${Z.ciHtml(f(), feito ? { cores, clica: false } : { marca })}</p>`;
      if (!feito) q("[data-v=pal]").querySelectorAll("[data-w]").forEach((s) => s.addEventListener("click", () => marcaW(+s.dataset.w)));
      const r = res();
      q("[data-v=lt]").innerHTML = vis("marcadas", marca.size) + vis("verbos conjugados", feito ? r.n : "?") + vis("achou", feito ? `${r.achou} de ${r.n}` : "?") + vis("frases certas", `${certas} de ${total}`);
      q("[data-v=st]").innerHTML = !feito ? "Clique em cada verbo CONJUGADO (o que concorda com um sujeito). Infinitivo e particípio não contam. Depois, conferir." : `${r.falta === 0 && r.sobra === 0 ? "Certo." : `Faltou ${r.falta}; a mais, ${r.sobra}.`} Verde = achou; laranja tracejado = faltou; vermelho = não é verbo conjugado. ` + f().verbos.map((v) => `${de(v.t)}${v.part ? " … " + de(v.part) : ""} = ${de(v.lema)} (${esc(Z.ciPapel(v.papel))})`).join("; ") + `. <span style="font-size:12.5px;color:var(--ink3)">A partícula separada (${f().verbos.some((v) => v.part) ? "aqui, " + f().verbos.filter((v) => v.part).map((v) => v.part).join(", ") : "nenhuma nesta frase"}) não conta nem a favor nem contra. Formas conferidas com as tabelas do dicionário; o papel é marcação do site.</span>`; };
    const marcaW = (i) => { if (feito) return; if (marca.has(i)) marca.delete(i); else marca.add(i); desenha(); };
    const confere = () => { if (feito) return; feito = true; total++; const r = res(); if (r.falta === 0 && r.sobra === 0) certas++; desenha(); };
    const poe = (i) => { k = (i + Z.ciFrases().length) % Z.ciFrases().length; marca = new Set(); feito = false; desenha(); };
    q("[data-v=sel]").addEventListener("change", (ev) => poe(+ev.target.value)); q("[data-v=prox]").addEventListener("click", () => poe(k + 1)); q("[data-v=conf]").addEventListener("click", confere);
    SIM.deCiVerbos._ult = { poe, marca: marcaW, confere, est: () => Object.assign({ k, feito, marcadas: [...marca], certas, total, st: q("[data-v=st]").textContent }, res()) }; desenha(); };

  /* nome: "Passo 2: que oração este verbo fecha ou abre?" · matéria: Alemão · tema: DL08 */
  SIM.deCiPapel = (el, F) => { const IT = Z.ciItens(); let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:14px 16px"></div><div class="bts" style="justify-content:center">${PAPEIS.map((p) => `<button class="bt peq" data-p="${p}">${esc(Z.ciPapel(p))}</button>`).join("")}</div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { if (!fila.length) fila = emb(IT, r); x = fila.pop(); res = null; desenha(); };
    const poe = (k, j) => { x = IT.find((y) => y.k === k && y.j === j); res = null; desenha(); };
    const responde = (p) => { if (res !== null) return; res = p; feitos++; if (p === x.v.papel) certos++; desenha(); };
    const desenha = () => { q("[data-v=pal]").innerHTML = `<p style="${FR}">${Z.ciHtml(x.f, { alvo: x.v.i, alvoPart: x.v.ip, clica: false })}</p>`;
      el.querySelectorAll("[data-p]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res === null ? "" : b.dataset.p === x.v.papel ? "var(--ok)" : b.dataset.p === res ? "var(--bad, #e06666)" : ""; });
      q("[data-v=lt]").innerHTML = vis("verbo", de(x.v.t + (x.v.part ? " … " + x.v.part : ""))) + vis("resultado", res === null ? "?" : res === x.v.papel ? "certo" : "ainda não") + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").innerHTML = res === null ? "O verbo destacado é o conjugado de que oração? Olhe a posição dele e a palavra que abre a oração." : `${de(x.v.t)} (de ${de(x.v.lema)}): <b>${esc(Z.ciPapel(x.v.papel))}</b>. ${x.v.papel === "p" ? "Não há conector, e o verbo está no começo da oração (segunda posição, ou logo depois da oração de condição)." : x.v.papel === "c" ? "A oração começa pelo verbo e não é pergunta: é a condição, sem wenn. A principal vem depois, aqui com so." : `A oração é aberta por ${de(x.v.con)} e o verbo conjugado vai para o fim dela.`} <span style="font-size:12.5px;color:var(--ink3)">Marcação do site.</span>`; };
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.p))); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deCiPapel._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe, responde, prox, itens: () => IT.length, est: () => ({ k: x.k, j: x.j, t: x.v.t, papel: x.v.papel, res, certos, feitos, st: q("[data-v=st]").textContent }) }; prox(); };

  /* nome: "Do texto ao dicionário: escreva o infinitivo do verbo destacado" · matéria: Alemão · tema: DL08 */
  SIM.deCiInfinitivo = (el, F) => { const IT = Z.ciItens(); let r = rng(1), fila = [], x = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="palco" data-v="pal" style="padding:14px 16px"></div><div class="bts" style="justify-content:center"><input type="text" data-v="inp" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="escreva o infinitivo" placeholder="o infinitivo" style="font-size:20px;padding:6px 10px;width:300px"><button class="bt peq" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div data-v="tec" style="display:flex;justify-content:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=inp]"); if (F && F.tecladoDe) { q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), inp); }
    const prox = () => { if (!fila.length) fila = emb(IT, r); x = fila.pop(); res = null; inp.value = ""; desenha(); };
    const poe = (k, j) => { x = IT.find((y) => y.k === k && y.j === j); res = null; inp.value = ""; desenha(); };
    const confere = () => { const v = inp.value.trim(); if (!v || res !== null) return; res = v === x.v.lema; feitos++; if (res) certos++; desenha(); };
    const desenha = () => { q("[data-v=pal]").innerHTML = `<p style="${FR}">${Z.ciHtml(x.f, { alvo: x.v.i, alvoPart: x.v.ip, clica: false })}</p>`; inp.style.borderColor = res === null ? "" : res ? "var(--ok)" : "var(--bad, #e06666)";
      q("[data-v=lt]").innerHTML = vis("no texto", de(x.v.t + (x.v.part ? " … " + x.v.part : ""))) + vis("no dicionário", res === null ? "?" : de(x.v.lema)) + vis("placar", `${certos} de ${feitos}`);
      q("[data-v=st]").textContent = res === null ? "Escreva o infinitivo, com minúscula. Se o verbo for separável, a partícula (destacada junto, no fim da oração) volta para a frente." : `${res ? "Certo" : `Você escreveu "${inp.value}"`}: ${x.v.t}${x.v.part ? " … " + x.v.part : ""} é forma de ${x.v.lema} (${x.v.pt}). Forma conferida com a tabela do dicionário.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } });
    SIM.deCiInfinitivo._ult = { semente: (n) => { r = rng(n); fila = []; certos = feitos = 0; prox(); }, poe, digita: (s) => { inp.value = s; }, confere, prox, est: () => ({ k: x.k, j: x.j, t: x.v.t, lema: x.v.lema, res, certos, feitos, st: q("[data-v=st]").textContent }) }; prox(); };
})();
