/* Alemão · preposições com acusativo, dativo e as de dois casos (DG14). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.PREPS
     · lista: cada preposição com o grupo em que a Wikipedia a põe ("Accusative case", "Dative case") e com as marcas "[with …]" do verbete
       do Wiktionary, entrada por entrada (preposição e posposição), mais definições e exemplos;
     · contr: as 12 contrações, lidas da definição do verbete ("contraction of X + Y"); o caso sai do cruzamento com a tabela do artigo;
     · frases: 70 frases dos verbetes, com cada "preposição + complemento" conferido pelo gerador contra as tabelas;
     · wos: wo, wohin, woher (definição do verbete).
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md):
     · as listas da Wikipedia contra as marcas do dicionário (placarPpGrupos);
     · "contração = preposição + última letra do artigo" (placarPpContr): regra de letras do site, dita na tela;
     · nas frases de dois casos, quantas são dativo e quantas acusativo, e os pares com a mesma preposição e o mesmo substantivo (ppPares).
   O que é do site e é dito na tela: ligar wo ao dativo e wohin ao acusativo (junta duas frases de fontes diferentes) e os sintagmas
   montados para o treino de escrita (ppSintagma). Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const GRANDE = "font:700 30px/1.25 Inter,system-ui,sans-serif;letter-spacing:.3px";
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const sn = (b) => `<td style="font-weight:700;color:${b ? "var(--ok)" : "var(--warn)"}">${b ? "sim" : "não"}</td>`;
  const COR = { acc: "var(--materia)", dat: "var(--ok)", gen: "var(--acc)" };
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;

  /* ---------- núcleo ---------- */
  Z.ppOrdem = () => DE().PREPS.ordem.slice();
  Z.pp = (p) => DE().PREPS.lista[p];
  Z.PP_GRUPOS = [["acc", "só acusativo"], ["dat", "só dativo"], ["duas", "dois casos"], ["gen", "genitivo"], ["duasD", "divergência"]];
  Z.ppGrupoNome = (g) => Z.PP_GRUPOS.find((x) => x[0] === g)[1];
  Z.ppDoGrupo = (g) => Z.ppOrdem().filter((p) => Z.pp(p).grupo === g);
  Z.PP_ESPERA = { acc: ["acc"], dat: ["dat"], duas: ["acc", "dat"], gen: ["dat", "gen"], duasD: ["acc", "dat"] };
  Z.ppCasosTxt = (cs) => cs.map(Z.casoNome).join(" e ");
  // o dicionário confirma o grupo da Wikipedia? compara só as entradas de PREPOSIÇÃO (as de posposição vão à parte)
  Z.ppCasosPrep = (p) => ["acc", "dat", "gen"].filter((k) => Z.pp(p).dic.some((d) => !d.pos && d.casos.includes(k)));
  Z.ppCasosPos = (p) => ["acc", "dat", "gen"].filter((k) => Z.pp(p).dic.some((d) => d.pos && d.casos.includes(k)));
  Z.ppBate = (p) => { const x = Z.pp(p), e = Z.PP_ESPERA[x.grupo]; return x.casos.join() === e.join(); };
  Z.placarPpGrupos = () => { const o = { total: Z.ppOrdem().length, bate: 0, foge: [], pos: Z.ppOrdem().filter((p) => Z.ppCasosPos(p).length), soPos: Z.ppOrdem().filter((p) => !Z.ppCasosPrep(p).length) };
    for (const [g] of Z.PP_GRUPOS) { const L = Z.ppDoGrupo(g), b = L.filter(Z.ppBate); o[g] = { n: L.length, bate: b.length, foge: L.filter((p) => !Z.ppBate(p)) }; o.bate += b.length; o.foge = o.foge.concat(o[g].foge); }
    return o; };

  Z.ppContr = () => DE().PREPS.contr.slice();
  Z.ppContrDe = (prep, art) => Z.ppContr().find((c) => c.prep === prep && c.art === art) || null;
  Z.ppContrRegra = (prep, art) => prep + art[art.length - 1];
  Z.placarPpContr = () => { const C = Z.ppContr(), ok = C.filter((c) => Z.ppContrRegra(c.prep, c.art) === c.c), arts = {};
    C.forEach((c) => { arts[c.art] = (arts[c.art] || 0) + 1; });
    return { n: C.length, regra: ok.length, foge: C.filter((c) => !ok.includes(c)).map((c) => c.c), dat: C.filter((c) => c.caso === "dat").length, acc: C.filter((c) => c.caso === "acc").length, arts, coloq: C.filter((c) => c.coloq).map((c) => c.c), preps: [...new Set(C.map((c) => c.prep))] }; };

  Z.ppFrases = () => DE().PREPS.frases;
  Z.ppItens = (filtro) => { const l = []; Z.ppFrases().forEach((f) => f.p.forEach((q, j) => { if (!filtro || filtro(q, f)) l.push({ f, q, j }); })); return l; };
  Z.ppFraseHtml = (f, tam, o) => { o = o || {}; let h = "", pos = 0;
    f.p.forEach((q, j) => { h += esc(f.f.slice(pos, q.i)); const escondido = o.lacuna === j, so = o.so === undefined || o.so === j;
      let dentro = esc(q.t); if (escondido) dentro = esc(q.tok) + " " + (q.tipo === "det" ? "____ " + esc(q.comp.split(" ")[1]) : "____");
      h += so ? `<span style="font-weight:700;color:${o.semCor ? "var(--ink)" : COR[q.caso]};${o.semCor ? "text-decoration:underline" : ""}">${dentro}</span>` : esc(q.t); pos = q.i + q.t.length; });
    return `<span lang="de" style="font-size:${tam || 20}px;font-weight:600">${h}${esc(f.f.slice(pos))}</span>`; };
  Z.ppPorque = (q) => { const x = Z.pp(q.prep), g = x.grupo, quem = g === "acc" ? `${q.prep} pede sempre o acusativo` : g === "dat" ? `${q.prep} pede o dativo` : g === "duas" ? `${q.prep} aceita os dois casos, e aqui é ${Z.casoNome(q.caso)}` : `para ${q.prep} o dicionário dá ${Z.ppCasosTxt(x.casos)}, e aqui é ${Z.casoNome(q.caso)}`;
    const forma = q.tipo === "contr" ? `${q.tok} = ${q.prep} + ${q.art}, e ${q.art} é o artigo do ${Z.casoNome(q.caso)} ${Z.COLS["mfn".indexOf(q.g)][1]}` : q.tipo === "pron" ? `${q.comp} é a forma do ${Z.casoNome(q.caso)} do pronome` : `${q.dt} é a forma do ${Z.casoNome(q.caso)} ${q.num === "pl" ? "plural" : Z.COLS["mfn".indexOf(q.g)][1]} na tabela de ${q.det}`;
    return `${quem}; ${forma}`; };
  // pares: a mesma preposição de dois casos com o mesmo substantivo, uma vez no dativo e outra no acusativo
  Z.ppPares = () => { const I = Z.ppItens((q) => q.grupo === "duas" && q.lema), l = [], visto = new Set();
    for (const a of I) if (a.q.caso === "dat") for (const b of I) if (b.q.caso === "acc" && b.q.prep === a.q.prep && b.q.lema === a.q.lema) { const k = a.q.prep + " " + a.q.lema; if (visto.has(k)) continue; visto.add(k); l.push({ prep: a.q.prep, lema: a.q.lema, dat: a, acc: b }); }
    return l; };
  Z.placarPpFrases = () => { const I = Z.ppItens(), o = { frases: Z.ppFrases().length, pedacos: I.length, contr: I.filter((x) => x.q.tipo === "contr").length, pron: I.filter((x) => x.q.tipo === "pron").length, det: I.filter((x) => x.q.tipo === "det").length };
    const D2 = I.filter((x) => x.q.grupo === "duas"); o.duas = { n: D2.length, dat: D2.filter((x) => x.q.caso === "dat").length, acc: D2.filter((x) => x.q.caso === "acc").length, amb: D2.filter((x) => (x.q.amb || []).length).length };
    o.acc = I.filter((x) => x.q.grupo === "acc").length; o.dat = I.filter((x) => x.q.grupo === "dat").length; o.pares = Z.ppPares().length; return o; };
  // opções de lacuna: as formas diferentes do mesmo determinante na mesma coluna
  Z.ppOpcoes = (q) => { const col = q.num === "pl" ? 3 : "mfn".indexOf(q.g); return [...new Set(Z.CASOS.map(([k]) => Z.detForma(q.det, k, col)).filter(Boolean))]; };
  // sintagma montado pelo site: preposição + artigo definido + substantivo; devolve as escritas aceitas (por extenso e, se existir, contraída)
  Z.ppSintagma = (prep, w, caso) => { const s = Z.sintagma("der", w, caso, "sg"); if (!s) return null; const art = s.det, c0 = Z.ppContrDe(prep, art), c = c0 && c0.caso === caso ? c0 : null, l = s.aceitas.map((t) => prep + " " + t); if (c) s.aceitas.forEach((t) => l.push(c.c + " " + t.slice(art.length + 1))); return { art, nome: s.nome, extenso: prep + " " + s.txt, contr: c ? c.c + " " + s.nome : null, aceitas: l }; };
  Z.ppNomesTreino = () => [...new Set(Z.ppItens((q) => q.lema && q.num === "sg").map((x) => x.q.lema))].filter((w) => Z.pal(w) && Z.pal(w).decl && !(Z.genConflito && Z.genConflito(w, "gen"))).sort();
  Z.ppPrepsTreino = () => Z.ppOrdem().filter((p) => ["acc", "dat", "duas"].includes(Z.pp(p).grupo) && Z.ppCasosPrep(p).length && !["bis", "entgegen", "gegenüber"].includes(p));

  /* ---------- laboratórios ---------- */
  /* nome: "Cada preposição: a lista da Wikipedia e o verbete do dicionário" · matéria: Alemão · tema: DG14 */
  SIM.dePpLista = (el, F) => { let p = "an";
    el.insertAdjacentHTML("beforeend", `<div style="padding:10px 18px 0">${Z.PP_GRUPOS.map(([g, nome]) => `<div class="bts" style="margin:4px 0;align-items:center"><small style="width:104px;flex:none;color:var(--ink2)">${nome}</small>${Z.ppDoGrupo(g).map((w) => `<button class="bt peq" lang="de" data-a="${w}" aria-pressed="${w === p}">${w}</button>`).join("")}</div>`).join("")}</div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const x = Z.pp(p);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="${GRANDE}">${esc(p)}</span> <span style="color:var(--ink2)">· ${esc(x.pt)}</span></p>
        <p style="text-align:center;margin:4px 0">Na Wikipedia: grupo <b>${Z.ppGrupoNome(x.grupo)}</b>${x.glosa ? ` (glosa da página: "${esc(x.glosa)}")` : ""}. No dicionário: <b>${Z.ppCasosTxt(x.casos)}</b>.</p>
        ${x.dic.map((d) => `<div data-d style="margin:10px auto;max-width:640px;border-left:3px solid ${COR[d.casos[0]]};padding:2px 12px"><p style="margin:2px 0"><b>${d.pos ? "posposição (vem depois do substantivo)" : "preposição"}</b> · marca do verbete: <span lang="en">[with ${esc(d.marca)}]</span></p><p style="margin:2px 0;color:var(--ink2)" lang="en">${d.defs.slice(0, 5).map(esc).join(" · ")}</p>${d.ex.map((e) => `<p style="margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}</div>`).join("")}${x.exs.length ? `<div style="margin:10px auto;max-width:640px;padding:2px 12px"><p style="margin:2px 0;color:var(--ink2)">Exemplos do verbete (ele não os prende a uma definição):</p>${x.exs.map((e) => `<p style="margin:2px 0"><span lang="de" style="font-weight:600">${esc(e[0])}</span> <span lang="en" style="color:var(--ink3)">${esc(e[1])}</span></p>`).join("")}</div>` : ""}</div>`;
      q("[data-v=st]").textContent = `${Z.ppBate(p) ? "O dicionário confirma o grupo da Wikipedia." : "O dicionário NÃO diz o mesmo que a lista da Wikipedia: o site mostra os dois, sem escolher."} Definições e exemplos em inglês, como no verbete (Wiktionary, CC BY-SA).`; };
    liga(el, "a", (w) => { p = w; desenha(); });
    SIM.dePpLista._ult = { poe: (w) => { p = w; el.querySelectorAll("[data-a]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.a === w)); desenha(); }, est: () => ({ p, grupo: Z.pp(p).grupo, casos: Z.pp(p).casos.slice(), blocos: el.querySelectorAll("[data-d]").length, bate: Z.ppBate(p) }) }; desenha(); };

  /* nome: "As listas da Wikipedia contra o dicionário" · matéria: Alemão · tema: DG14 */
  SIM.dePpRegra = (el, F) => { let modo = "grupos";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["grupos", "os grupos de caso"], ["contr", "as contrações"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => {
      if (modo === "grupos") { const P = Z.placarPpGrupos();
        q("[data-v=lt]").innerHTML = tab(["preposição", "grupo na Wikipedia", "espera-se", "preposição, no dicionário", "posposição, no dicionário", "bate?"], Z.ppOrdem().map((p) => { const x = Z.pp(p); return `<tr data-w="${p}"><th lang="de" style="text-align:left">${p}</th><td>${Z.ppGrupoNome(x.grupo === "duasD" ? "duas" : x.grupo)}</td><td>${Z.ppCasosTxt(Z.PP_ESPERA[x.grupo])}</td><td>${Z.ppCasosTxt(Z.ppCasosPrep(p)) || "—"}</td><td>${Z.ppCasosTxt(Z.ppCasosPos(p)) || "—"}</td>${sn(Z.ppBate(p))}</tr>`; }).join(""));
        q("[data-v=st]").textContent = `Das ${P.total} preposições das listas, o dicionário dá exatamente os casos esperados em ${P.bate}. Fogem: ${P.foge.join(", ") || "nenhuma"}. Só acusativo: ${P.acc.bate} de ${P.acc.n}; só dativo: ${P.dat.bate} de ${P.dat.n}; dois casos: ${P.duas.bate} de ${P.duas.n}; genitivo (com dativo coloquial): ${P.gen.bate} de ${P.gen.n}. Têm entrada de posposição: ${P.pos.join(", ")}.`; }
      else { const P = Z.placarPpContr();
        q("[data-v=lt]").innerHTML = tab(["contração", "preposição", "artigo", "caso do artigo", "preposição + última letra", "bate?"], Z.ppContr().map((c) => `<tr data-w="${c.c}"><th lang="de" style="text-align:left">${c.c}${c.coloq ? " <small style=\"font-weight:400;color:var(--ink2)\">(coloquial)</small>" : ""}</th><td lang="de">${c.prep}</td><td lang="de">${c.art}</td><td>${Z.casoNome(c.caso)}, ${c.cols.map((k) => Z.COLS[k][1]).join(" e ")}</td><td lang="de">${Z.ppContrRegra(c.prep, c.art)}</td>${sn(Z.ppContrRegra(c.prep, c.art) === c.c)}</tr>`).join(""));
        q("[data-v=st]").textContent = `Das ${P.n} contrações baixadas, ${P.dat} levam um artigo do dativo (dem: ${P.arts.dem || 0}; der: ${P.arts.der || 0}) e ${P.acc} levam das, do acusativo. A regra de letras "preposição + última letra do artigo" (do site, não da fonte) acerta ${P.regra} de ${P.n}; foge em ${P.foge.join(", ")}. O dicionário marca como coloquial: ${P.coloq.join(", ") || "nenhuma"}.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.dePpRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, naos: [...el.querySelectorAll("[data-v=lt] td")].filter((x) => x.textContent === "não" && x.style.fontWeight === "700").length, st: q("[data-v=st]").textContent }) }; desenha(); };

  /* nome: "Contrações: junte e separe" · matéria: Alemão · tema: DG14 */
  SIM.dePpContr = (el, F) => { const C = Z.ppContr(); let modo = "junta", r = rng(1), k = 0, ops = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["junta", "juntar"], ["separa", "separar"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), txt = (c) => (modo === "junta" ? c.c : c.prep + " + " + c.art);
    const monta = () => { const c = C[k], outros = Z.emb(C.filter((x) => x !== c && (modo === "junta" ? true : x.prep !== c.prep || x.art !== c.art)), r).slice(0, 3); ops = Z.emb([c].concat(outros), r).map(txt); res = null; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * C.length); } while (n === k); k = n; monta(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === txt(C[k])) certos++; desenha(); };
    const desenha = () => { const c = C[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" style="${GRANDE}">${modo === "junta" ? esc(c.prep) + " + " + esc(c.art) + " = ?" : esc(c.c) + " = ?"}</span></p>
        ${res === null ? `<p style="text-align:center;margin:6px 0">${modo === "junta" ? "Que contração o dicionário dá para esta preposição com este artigo?" : "De que preposição e de que artigo esta contração é feita?"}</p>` : fb(res === txt(c), `<span lang="de">${esc(c.c)} = ${esc(c.prep)} + ${esc(c.art)}</span>`) + `<p style="text-align:center;margin:4px 0">Definição do verbete: <span lang="en">"${esc(c.def)}"</span></p><p style="text-align:center;margin:4px 0">${esc(c.art)} é o artigo do ${Z.casoNome(c.caso)} (${c.cols.map((j) => Z.COLS[j][1]).join(" e ")}), um caso que o dicionário dá a ${esc(c.prep)}.</p>${c.ex.length ? `<p style="text-align:center;margin:4px 0"><span lang="de" style="font-weight:600">${esc(c.ex[0][0])}</span> <span lang="en" style="color:var(--ink3)">${esc(c.ex[0][1])}</span></p>` : ""}`}</div>`;
      q("[data-v=ops]").innerHTML = ops.map((o) => `<button class="bt" lang="de" data-o="${esc(o)}" ${res !== null ? "disabled" : ""} style="${res !== null && o === txt(c) ? "border-color:var(--ok)" : ""}">${esc(o)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. São as ${C.length} contrações cujos verbetes foram baixados; cada uma vem da definição "contraction of … + …" do Wiktionary.`; };
    liga(el, "m", (m) => { modo = m; monta(); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePpContr._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); monta(); }, poe: (i) => { k = i; monta(); }, responde, n: () => C.length, est: () => ({ c: C[k].c, modo, certa: txt(C[k]), ops: ops.slice(), res, certos, feitos }) }; monta(); };

  /* nome: "Que caso vem depois da preposição? Nas frases da fonte" · matéria: Alemão · tema: DG14 */
  SIM.dePpCaso = (el, F) => { let grupo = "todas", I = Z.ppItens(), r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    const GR = [["todas", "todas"], ["duas", "só as de dois casos"]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(GR, "g", grupo)}</div></div><div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center">${[["acc", "acusativo"], ["dat", "dativo"], ["gen", "genitivo"]].map(([c, n]) => `<button class="bt" data-o="${c}">${n}</button>`).join("")}</div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k && I.length > 1); k = n; res = null; desenha(); };
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === I[k].q.caso) certos++; desenha(); };
    const desenha = () => { const it = I[k], f = it.f, x = it.q;
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0">${Z.ppFraseHtml(f, 22, res === null ? { so: it.j, semCor: true } : { so: it.j })}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Em que caso está o que vem depois de <b lang="de">${esc(x.tok)}</b>?</p>` : fb(res === x.caso, `<span lang="de">${esc(x.t)}</span> · ${Z.casoNome(x.caso)}`) + `<p style="text-align:center;margin:4px 0">${esc(Z.ppPorque(x))}.</p>` + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => { b.disabled = res !== null; b.style.borderColor = res !== null && b.dataset.o === x.caso ? "var(--ok)" : ""; });
      const P = Z.placarPpFrases(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${P.pedacos} trechos "preposição + complemento" em ${P.frases} frases dos verbetes, cada um conferido contra as tabelas. Nos ${P.duas.n} com preposição de dois casos: ${P.duas.dat} no dativo e ${P.duas.acc} no acusativo; em nenhum a forma serve aos dois casos.`; };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
    liga(el, "g", (g) => { grupo = g; I = Z.ppItens(g === "duas" ? (x) => x.grupo === "duas" : null); k = -1; prox(); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePpCaso._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, grupo: (g) => { grupo = g; I = Z.ppItens(g === "duas" ? (x) => x.grupo === "duas" : null); el.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g)); k = 0; res = null; desenha(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => I.length, itens: () => I, est: () => ({ f: I[k].f.f, t: I[k].q.t, caso: I[k].q.caso, grupo, res, certos, feitos }) }; desenha(); };

  /* nome: "Lugar ou direção: os pares das fontes" · matéria: Alemão · tema: DG14 */
  SIM.dePpPar = (el, F) => { const P = Z.ppPares(); let r = rng(1), k = 0, ordem = ["dat", "acc"], perg = "acc", res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outro par</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const novo = () => { ordem = r() < 0.5 ? ["dat", "acc"] : ["acc", "dat"]; perg = r() < 0.5 ? "acc" : "dat"; res = null; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * P.length); } while (n === k && P.length > 1); k = n; novo(); };
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === perg) certos++; desenha(); };
    const desenha = () => { const par = P[k];
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:6px 0">Mesma preposição (<b lang="de">${esc(par.prep)}</b>) e mesmo substantivo (<b lang="de">${esc(par.lema)}</b>), em duas frases das fontes. ${res === null ? `Clique na frase em que o trecho marcado está no <b>${Z.casoNome(perg)}</b> (${perg === "acc" ? "direção: para onde?" : "lugar: onde?"}).` : ""}</p>
        ${ordem.map((c) => { const it = par[c]; return `<p style="text-align:center;margin:10px 0"><button class="bt" data-o="${c}" ${res !== null ? "disabled" : ""} style="padding:8px 14px;${res !== null && c === perg ? "border-color:var(--ok)" : ""}">${Z.ppFraseHtml(it.f, 20, res === null ? { so: it.j, semCor: true } : { so: it.j })}</button>${res === null ? "" : `<br><span style="color:var(--ink2)">${esc(it.f.pt)}</span> · <b style="color:${COR[c]}">${Z.casoNome(c)}</b>: ${esc(Z.ppPorque(it.q))}.`}</p>`; }).join("")}
        ${res === null ? "" : fb(res === perg, `<span lang="de">${esc(par[perg].q.t)}</span> é ${Z.casoNome(perg)}`) + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frases das fontes: ${esc(par.dat.f.fonte)}${par.acc.f.fonte !== par.dat.f.fonte ? " e " + esc(par.acc.f.fonte) : ""}. Traduções do site.</p>`}</div>`;
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${P.length} pares achados pelo site nas frases conferidas (mesma preposição de dois casos, mesmo substantivo, um trecho no dativo e outro no acusativo). A fonte: dativo "indicating current location", acusativo "indicating direction toward something".`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePpPar._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i, p, o) => { k = i; perg = p || "acc"; ordem = o || ["dat", "acc"]; res = null; desenha(); }, responde, n: () => P.length, pares: () => P, est: () => ({ prep: P[k].prep, lema: P[k].lema, perg, ordem: ordem.slice(), res, certos, feitos }) }; desenha(); };

  /* nome: "Complete o artigo depois da preposição" · matéria: Alemão · tema: DG14 */
  SIM.dePpLacuna = (el, F) => { const I = Z.ppItens((x) => x.tipo === "det" && Z.ppOpcoes(x).length > 1); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    const responde = (t) => { if (res !== null) return; res = t; feitos++; if (t === I[k].q.dt) certos++; desenha(); };
    const desenha = () => { const it = I[k], f = it.f, x = it.q, p = Z.pal(x.lema);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0">${res === null ? Z.ppFraseHtml(f, 22, { so: it.j, lacuna: it.j, semCor: true }) : Z.ppFraseHtml(f, 22, { so: it.j })}</p>
        <p style="text-align:center;margin:4px 0;color:var(--ink2)"><span lang="de">${esc(Z.derDieDas(x.lema))}</span> = ${esc(p.pt)} (${Z.GEN[p.g]}${x.num === "pl" ? ", aqui no plural" : ""}) · determinante: <span lang="de">${esc(x.det)}</span></p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Que forma a fonte usa depois de <b lang="de">${esc(x.tok)}</b>?</p>` : fb(res === x.dt, `<span lang="de">${esc(x.t)}</span>`) + `<p style="text-align:center;margin:4px 0">${esc(Z.ppPorque(x))}.</p>` + creditoFrase(f)}</div>`;
      q("[data-v=ops]").innerHTML = Z.ppOpcoes(x).map((o) => `<button class="bt" lang="de" data-o="${esc(o)}" ${res !== null ? "disabled" : ""} style="${res !== null && o === x.dt ? "border-color:var(--ok)" : ""}">${esc(o)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} trechos com determinante + substantivo. As opções são as formas diferentes do mesmo determinante, para o mesmo gênero, nos quatro casos.`; };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePpLacuna._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, n: () => I.length, itens: () => I, est: () => ({ f: I[k].f.f, t: I[k].q.t, certa: I[k].q.dt, ops: Z.ppOpcoes(I[k].q), res, certos, feitos }) }; desenha(); };

  /* nome: "Clique na preposição e em tudo o que ela comanda" · matéria: Alemão · tema: DG14 */
  SIM.dePpFrase = (el, F) => { const FS = Z.ppFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const alvo = () => { const f = FS[k], T = Z.sepTokens(f), a = []; T.forEach((t, j) => { if (f.p.some((x) => t.i >= x.i && t.i < x.i + x.t.length)) a.push(j); }); return a; };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    const clica = (j) => { if (res !== null) return; j = +j; sel = sel.includes(j) ? sel.filter((x) => x !== j) : sel.concat([j]); desenha(); };
    const confere = () => { if (res !== null || !sel.length) return; const a = alvo(); res = a.length === sel.length && a.every((x) => sel.includes(x)); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const f = FS[k], T = Z.sepTokens(f), a = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.3">${T.map((t, j) => `<button class="bt" lang="de" data-t="${j}" aria-pressed="${sel.includes(j)}" ${res !== null ? "disabled" : ""} style="font-size:19px;margin:0 2px;${res !== null && a.includes(j) ? "border-color:var(--ok);color:var(--ok)" : ""}">${esc(t.t)}</button>`).join("")}</p>
        ${res === null ? `<p style="text-align:center;margin:8px 0">Clique em cada preposição (ou contração) e nas palavras que ela comanda: ${f.p.length === 1 ? "há um trecho" : "há " + f.p.length + " trechos"} nesta frase. Depois confira.</p>` : fb(res, f.p.map((x) => `<span lang="de">${esc(x.t)}</span> (${Z.casoNome(x.caso)})`).join(" e ")) + f.p.map((x) => `<p style="text-align:center;margin:4px 0">${esc(Z.ppPorque(x))}.</p>`).join("") + creditoFrase(f)}</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(b.dataset.t)));
      const P = Z.placarPpFrases(); q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${P.frases} frases dos verbetes, ${P.pedacos} trechos: ${P.det} com determinante + substantivo, ${P.contr} com contração e ${P.pron} com pronome. Só os trechos conferidos contam; outras preposições da frase ficam de fora.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.dePpFrase._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, frases: () => FS, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.sepTokens(FS[k]).map((t) => t.t) }) }; desenha(); };

  /* nome: "Escreva: preposição, artigo e substantivo" · matéria: Alemão · tema: DG14 */
  SIM.dePpEscreve = (el, F) => { const NS = Z.ppNomesTreino(), PS = Z.ppPrepsTreino(); let r = rng(1), it = null, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div>
      <div class="ctrls" style="justify-content:center"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="sua resposta" style="font-size:20px;padding:6px 10px;width:300px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div>
      <div style="display:flex;justify-content:center">${F.tecladoDe()}</div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), inp = q("[data-v=in]");
    const sint = () => Z.ppSintagma(it.p, it.w, it.caso);
    const prox = () => { let n; do { const p = pick(r, PS), cs = Z.ppCasosPrep(p).filter((c) => c !== "gen"); n = { p, w: pick(r, NS), caso: pick(r, cs) }; } while ((it && n.p === it.p && n.w === it.w) || !Z.ppSintagma(n.p, n.w, n.caso)); it = n; res = null; inp.value = ""; desenha(); };
    const confere = () => { if (res !== null || !inp.value.trim()) return; const t = inp.value.trim().replace(/\s+/g, " ").normalize("NFC"); res = sint().aceitas.includes(t); feitos++; if (res) certos++; desenha(); };
    const desenha = () => { const x = Z.pp(it.p), p = Z.pal(it.w), s = sint(), duas = x.grupo === "duas";
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0"><span lang="de" style="${GRANDE}">${esc(it.p)} + ${esc(Z.derDieDas(it.w))}</span></p>
        <p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(it.p)} = ${esc(x.pt)} · ${esc(it.w)} = ${esc(p.pt)} (${Z.GEN[p.g]})</p>
        <p style="text-align:center;margin:6px 0">${duas ? `Preposição de dois casos. Aqui: <b>${it.caso === "dat" ? "lugar (dativo)" : "direção (acusativo)"}</b>.` : `Que caso <b lang="de">${esc(it.p)}</b> pede? Escreva com o artigo definido nesse caso.`}</p>
        ${res === null ? "" : fb(res, `<span lang="de">${esc([s.extenso, s.contr].filter(Boolean).join(" ou "))}</span>`) + `<p style="text-align:center;margin:4px 0">${Z.casoNome(it.caso)} ${Z.COLS["mfn".indexOf(p.g)][1]} do artigo: <b lang="de">${esc(s.art)}</b>${s.contr ? `; o dicionário tem a contração <b lang="de">${esc(Z.ppContrDe(it.p, s.art).c)}</b> = ${esc(it.p)} + ${esc(s.art)}, e as duas escritas são aceitas` : ""}. Combinação montada pelo site com as tabelas.</p>` + (res ? "" : `<p style="text-align:center;margin:2px 0;color:var(--ink2)">Você escreveu: <span lang="de">${esc(inp.value)}</span></p>`)}</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Maiúsculas contam (substantivo com maiúscula). ${PS.length} preposições × ${NS.length} substantivos das frases do tema; os sintagmas são montados pelo site e podem não fazer sentido como frase: o treino é a forma.`; };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox); inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); confere(); } }); F.ligaTecladoRu(el, inp);
    SIM.dePpEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (p, w, caso) => { it = { p, w, caso }; res = null; inp.value = ""; desenha(); }, responde: (t) => { inp.value = t; confere(); }, nomes: () => NS, preps: () => PS, est: () => ({ ...it, aceitas: sint().aceitas, res, certos, feitos }) }; prox(); };
})();
