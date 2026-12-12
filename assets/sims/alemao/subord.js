/* Alemão · orações subordinadas e conectores (DG17). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.SUB
     · conj: os conectores do tema, cada um com o tipo (s = conjunção subordinativa, c = coordenativa, a = advérbio conector), a definição do
       Wiktionary em que o gerador achou o sentido e o que o verbete marca (classe e rótulos "subordinating", "coordinating", "conjunctive");
     · frases: frases da Wikipedia ("German sentence structure") e de exemplos dos verbetes do Wiktionary, cortadas em orações. De cada
       oração o gerador confere o conector e o verbo conjugado (forma finita, ou imperativo, do verbo dito; separável junto na subordinada).
       A POSIÇÃO do verbo NÃO é exigida pelo gerador: é medida aqui;
     · cond: a linha da fonte com a condicional sem conjunção.
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md): onde cai o verbo conjugado em cada tipo de oração (placarSb),
   a vírgula antes da subordinada, o verbo separável, e o rótulo do dicionário contra a posição medida.
   O que é do site e é dito na tela: as frases viradas (sbVira), as orações com dass montadas com frases do DG16 (sbDass), os grupos de
   sentido dos conectores, as traduções, a divisão em orações.
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const creditoFrase = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const Mai = (s) => s[0].toUpperCase() + s.slice(1), Min = (s) => s[0].toLowerCase() + s.slice(1), de = (t) => `<span lang="de">${esc(t)}</span>`;

  /* ---------- núcleo ---------- */
  Z.sbFrases = () => DE().SUB.frases;
  Z.sbConj = () => DE().SUB.conj;
  Z.SB_TIPOS = { p: "oração principal", s: "oração subordinada", c: "principal depois de conjunção coordenativa", a: "principal depois de advérbio conector" };
  Z.SB_CON = { s: "conjunção subordinativa", c: "conjunção coordenativa", a: "advérbio conector" };
  Z.SB_EFEITO = { s: "o verbo conjugado vai para o fim", c: "não ocupa lugar: a oração segue como se ela não estivesse lá", a: "ocupa o campo inicial: o verbo vem logo depois" };
  Z.SB_POS = { fim: "última palavra", logo: "logo depois do conector", seg: "uma palavra depois", prim: "primeira palavra", outro: "outro lugar" };
  Z.sbCor = (t) => ({ p: "var(--ink)", s: "var(--materia)", c: "var(--ok)", a: "var(--warn)" }[t]);
  // grupos de sentido: divisão do site, para os laboratórios não porem lado a lado conectores quase iguais
  Z.SB_GRUPO = { dass: "conteúdo", ob: "conteúdo", weil: "causa", da: "causa", denn: "causa", darum: "causa", deshalb: "causa", deswegen: "causa", also: "causa", wenn: "condição", falls: "condição", sonst: "condição",
    als: "tempo", bevor: "tempo", nachdem: "tempo", sobald: "tempo", solange: "tempo", während: "tempo", bis: "tempo", seit: "tempo", seitdem: "tempo", dann: "tempo", damit: "finalidade", sodass: "finalidade",
    obwohl: "contraste", trotzdem: "contraste", aber: "contraste", doch: "contraste", jedoch: "contraste", sondern: "contraste", und: "soma", oder: "soma", indem: "meio" };
  // as orações de uma frase, com a posição do verbo CONTADA nas palavras: iv = índice do verbo; base = 1 se há conector
  Z.sbOr = (f) => f.cl.map((c, k) => { const pal = c.t.split(" "), iv = pal.indexOf(c.v), base = c.con ? 1 : 0, n = pal.length;
    const pos = c.con ? (iv === n - 1 && iv > base ? "fim" : iv === base ? "logo" : iv === base + 1 ? "seg" : iv === n - 1 ? "fim" : "outro") : (iv === 0 ? "prim" : iv === 1 ? "seg" : iv === n - 1 ? "fim" : "outro");
    return Object.assign({}, c, { f, k, pal, iv, base, n, pos, ultimo: iv === n - 1, depoisDeSub: k > 0 && f.cl[k - 1].tipo === "s", virgula: k > 0 ? /,/.test(c.antes) : null }); });
  Z.sbTodas = () => Z.sbFrases().flatMap((f) => Z.sbOr(f));
  Z.sbCon = (w, tipo) => Z.sbConj().find((c) => c.w === w && (!tipo || c.tipo === tipo)) || null;
  Z.sbDic = (c) => c.dic.map((d) => (d.classe === "Conjunction" ? "conjunção" : "advérbio") + (d.rot.length ? " (" + d.rot.join(", ") + ")" : "")).join("; ");
  // frase com as orações em cor; o verbo conjugado de cada uma sublinhado; lacuna = { k, que: "con" | "v" }
  Z.sbFraseHtml = (f, tam, o) => { o = o || {}; let h = "", pos = 0;
    Z.sbOr(f).forEach((c) => { h += esc(f.f.slice(pos, c.i)); const lac = o.lacuna && o.lacuna.k === c.k ? o.lacuna.que : null;
      h += `<span data-or="${c.tipo}" style="color:${o.semCor ? "inherit" : Z.sbCor(c.tipo)}">` + c.pal.map((w, j) => (j === 0 && c.con ? (lac === "con" ? `<span style="color:var(--acc)">____</span>` : `<b data-con style="${o.semCor ? "" : "border-bottom:2px dotted " + Z.sbCor(c.tipo)}">${esc(w)}</b>`) : j === c.iv ? (lac === "v" ? "" : o.semVerbo ? esc(w) : `<span data-vb style="border-bottom:2px solid var(--acc)">${esc(w)}</span>`) : esc(w))).filter((x) => x !== "").join(" ") + "</span>"; pos = c.i + c.t.length; });
    return `<span lang="de" style="font-size:${tam || 19}px;font-weight:600">${h}${esc(f.f.slice(pos))}</span>`; };
  Z.sbPorque = (c) => { const v = de(c.v), onde = c.ultimo && c.n > 1 ? "no fim da oração" : c.iv === 0 ? "abrindo a oração" : `na ${c.iv + 1}ª palavra`;
    return c.tipo === "s" ? `${de(c.con)} é ${Z.SB_CON.s}: ${v} está ${onde}${c.ultimo ? "" : " (aqui o verbo NÃO fecha a oração: o que vem depois dele é um infinitivo com zu)"}${c.sep ? `; ${de(c.lema)} é separável e, na subordinada, escreve-se junto` : ""}`
      : c.tipo === "a" ? `${de(c.con)} é ${Z.SB_CON.a} e ocupa o campo inicial: ${v} vem ${c.pos === "logo" ? "logo depois dele" : onde}`
      : c.tipo === "c" ? `${de(c.con)} é ${Z.SB_CON.c} e não conta: depois dela vem um campo e então ${v}`
      : c.depoisDeSub ? `oração principal depois da subordinada: a subordinada inteira é o campo inicial, e ${v} vem ${c.iv === 0 ? "logo depois da vírgula" : onde}`
      : `oração principal: ${v} ${c.iv === 0 ? "abre a oração (pergunta de sim ou não ou ordem)" : "em segundo lugar"}${c.part ? `, com a partícula ${de(c.part)} no fim` : ""}`; };
  Z.placarSb = () => { const C = Z.sbTodas(), S = C.filter((c) => c.tipo === "s"), A = C.filter((c) => c.tipo === "a"), K = C.filter((c) => c.tipo === "c"), PS = C.filter((c) => c.tipo === "p" && c.depoisDeSub), P0 = C.filter((c) => c.tipo === "p" && !c.depoisDeSub);
    const SV = S.filter((c) => c.k > 0), porCon = {}; C.filter((c) => c.con).forEach((c) => { const x = (porCon[c.con + "|" + c.tipo] = porCon[c.con + "|" + c.tipo] || { w: c.con, tipo: c.tipo, n: 0, fim: 0, logo: 0, seg: 0, outro: 0 }); x.n++; x[c.pos]++; });
    const rot = (t, r) => { const L = Z.sbConj().filter((c) => c.tipo === t); return { n: L.length, com: L.filter((c) => c.dic.some((d) => d.rot.includes(r))).map((c) => c.w), outro: L.filter((c) => c.dic.some((d) => d.classe === "Conjunction" && d.rot.some((x) => x !== r && x !== "conjunctive") && !d.rot.includes(r))).map((c) => c.w) }; };
    return { frases: Z.sbFrases().length, wp: Z.sbFrases().filter((f) => f.wp).length, oracoes: C.length, conj: Z.sbConj().length, tipos: { s: S.length, a: A.length, c: K.length, p: PS.length + P0.length },
      s: { n: S.length, fim: S.filter((c) => c.ultimo).length, fora: S.filter((c) => !c.ultimo).map((c) => c.t), frente: S.filter((c) => c.k === 0).length, atras: SV.length },
      ps: { n: PS.length, prim: PS.filter((c) => c.iv === 0).length }, a: { n: A.length, logo: A.filter((c) => c.pos === "logo").length }, c: { n: K.length, seg: K.filter((c) => c.pos === "seg").length },
      p0: { n: P0.length, prim: P0.filter((c) => c.iv === 0).length, seg: P0.filter((c) => c.iv === 1).length, longe: P0.filter((c) => c.iv > 1).map((c) => c.t) },
      virg: { n: SV.length, com: SV.filter((c) => c.virgula).length, sem: SV.filter((c) => !c.virgula).map((c) => c.f.f) },
      sepS: { n: S.filter((c) => c.sep).length, junto: S.filter((c) => c.sep && !c.part).length }, sepP: { n: C.filter((c) => c.tipo !== "s" && c.sep).length, fim: C.filter((c) => c.tipo !== "s" && c.sep && c.pal[c.n - 1] === c.part).length },
      porCon: Object.values(porCon), rotS: rot("s", "subordinating"), rotC: rot("c", "coordinating"), semFrase: Z.sbConj().filter((c) => !porCon[c.w + "|" + c.tipo]).map((c) => c.w) }; };

  /* ---------- frases montadas pelo site ---------- */
  const PRON = ["ich", "du", "er", "sie", "es", "wir", "ihr", "man"];
  // virar: [principal, subordinada] ↔ [subordinada, principal]. Só frases de duas orações, afirmações, com sujeito pronome colado ao verbo.
  // Fora, depois de ler uma a uma as frases viradas: sodass (a consequência não vai para a frente), trotzdem como conjunção (uso raro), principal
  // que começa por "es" (o "es" some quando a oração com dass vai para a frente) e três frases em que a ordem nova soa forçada.
  const VIRA_FORA = ["Ich freue mich riesig", "Ich gebe dir mein Wort", "Er mag Senf"];
  Z.sbVira = (f) => { if (f.cl.length !== 2 || !/\.$/.test(f.f) || VIRA_FORA.some((x) => f.f.startsWith(x))) return null; const [a, b] = Z.sbOr(f);
    if ([a.con, b.con].some((w) => w === "sodass" || w === "trotzdem") || a.pal[0] === "Es" || (a.tipo === "p" ? a.n : b.n) < 3) return null;
    if (a.tipo === "p" && b.tipo === "s" && a.iv === 1 && PRON.includes(a.pal[0].toLowerCase()) && b.virgula) { const suj = a.pal[0].toLowerCase(), resto = a.pal.slice(2).join(" "), R = resto ? " " + resto : "";
      return { de: "ps", txt: `${Mai(b.t)}, ${a.v} ${suj}${R}.`, erradas: [`${Mai(b.t)}, ${suj} ${a.v}${R}.`, `${Mai(b.t)}, ${suj}${R} ${a.v}.`], sub: b, pri: a }; }
    if (a.tipo === "s" && b.tipo === "p" && b.iv === 0 && PRON.includes(b.pal[1]) ) { const suj = b.pal[1], resto = b.pal.slice(2).join(" "), R = resto ? " " + resto : "";
      return { de: "sp", txt: `${Mai(suj)} ${b.v}${R}, ${Min(a.t)}.`, erradas: [`${Mai(b.v)} ${suj}${R}, ${Min(a.t)}.`, `${Mai(suj)}${R} ${b.v}, ${Min(a.t)}.`], sub: a, pri: b }; }
    return null; };
  Z.sbViraveis = () => Z.sbFrases().filter((f) => Z.sbVira(f));
  // de principal a subordinada com dass: as afirmações simples do DG16 que começam pelo sujeito
  const DETS = ["der", "die", "das", "ein", "eine", "mein", "meine", "dein", "deine", "sein", "seine", "ihr", "ihre", "unser", "unsere", "euer", "eure", "dieser", "diese", "dieses"];
  Z.sbDass = (f) => { if (!Z.orSimples || !Z.orSimples(f)) return null; const c = Z.orClausulas(f)[0]; if (!c.pre || c.pre.x !== "suj" || !/\.$/.test(f.f)) return null;
    const p0 = c.pre.t.split(" ")[0], suj = PRON.concat(DETS).includes(p0.toLowerCase()) ? Min(c.pre.t) : c.pre.t, meio = c.nuc.filter((s) => s !== c.pre && s !== c.v && s !== c.fim).map((s) => s.t);
    const fim = c.fim ? (c.fim.x === "sep" ? [c.fim.t + c.v.t] : [c.fim.t, c.v.t]) : [c.v.t], sub = ["dass", suj].concat(meio, fim).join(" ");
    return { sub, txt: `Ich weiß, ${sub}.`, junto: c.fim && c.fim.x === "sep" ? c.fim.t + c.v.t : null, v: c.v.t, lema: c.v.x, fim: c.fim ? c.fim.x : null }; };
  Z.sbDassLista = () => (Z.orFrases ? Z.orFrases().filter((f) => Z.sbDass(f)) : []);
  // lacuna de conector: a certa e três de outros grupos de sentido
  Z.sbLacunas = () => Z.sbTodas().filter((c) => c.con);
  Z.sbOpcoes = (c, r) => { const g = Z.SB_GRUPO[c.con], pool = [...new Set(Z.sbConj().map((x) => x.w))].filter((w) => Z.SB_GRUPO[w] !== g), out = [];
    while (out.length < 3) { const w = pool[Math.floor(r() * pool.length)]; if (!out.includes(w)) out.push(w); } out.splice(Math.floor(r() * 4), 0, c.con); return out; };

  /* ---------- laboratórios ---------- */
  /* nome: "Cada conector: o que o dicionário diz e onde vai o verbo" · matéria: Alemão · tema: DG17 */
  SIM.deSbLista = (el, F) => { const CJ = Z.sbConj(); let tipo = "s", k = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes(["s", "c", "a"].map((t) => [t, Z.SB_CON[t]]), "m", tipo)}</div></div><div style="padding:0 18px"><div class="bts" data-v="ws" style="margin:4px 0"></div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), doTipo = () => CJ.map((c, i) => i).filter((i) => CJ[i].tipo === tipo);
    const desenha = () => { const c = CJ[k], P = Z.placarSb(), x = P.porCon.find((y) => y.w === c.w && y.tipo === c.tipo), ors = Z.sbTodas().filter((o) => o.con === c.w && o.tipo === c.tipo);
      q("[data-v=ws]").innerHTML = doTipo().map((i) => `<button class="bt peq" lang="de" data-w="${i}" aria-pressed="${i === k}">${esc(CJ[i].w)}</button>`).join("");
      el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { k = +b.dataset.w; desenha(); }));
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:8px 0"><span lang="de" style="font-size:30px;font-weight:800;color:${Z.sbCor(c.tipo)}">${esc(c.w)}</span> <span style="color:var(--ink2)">· ${esc(c.pt)}</span></p>`
        + tab(["neste tema", "o que o verbete marca", "definição do dicionário (em inglês)", "nas frases do tema"], `<tr><td>${Z.SB_CON[c.tipo]}</td><td data-v="dic">${Z.sbDic(c)}</td><td style="max-width:300px">${esc(c.en)}</td><td data-v="cont">${x ? `${x.n} ${x.n === 1 ? "oração" : "orações"}: verbo ${x.fim ? `no fim em ${x.fim}` : ""}${x.logo ? `logo depois em ${x.logo}` : ""}${x.seg ? `uma palavra depois em ${x.seg}` : ""}${x.outro ? `; em outro lugar em ${x.outro}` : ""}` : "sem frase no banco"}</td></tr>`)
        + `<p style="text-align:center;margin:4px 0">${Mai(Z.SB_EFEITO[c.tipo])}.</p>` + ors.slice(0, 3).map((o) => `<p style="text-align:center;margin:8px 0 0">${Z.sbFraseHtml(o.f, 18)}</p>${creditoFrase(o.f)}`).join("") + `</div>`;
      q("[data-v=st]").textContent = `${P.conj} conectores (${CJ.filter((y) => y.tipo === "s").length} conjunções subordinativas, ${CJ.filter((y) => y.tipo === "c").length} coordenativas, ${CJ.filter((y) => y.tipo === "a").length} advérbios; trotzdem aparece duas vezes). O tipo "neste tema" é a leitura do site, exigida pelo gerador na classe do verbete; o rótulo do dicionário vai ao lado, mesmo quando diz outra coisa. Sem frase no banco: ${P.semFrase.join(", ")}.`; };
    liga(el, "m", (m) => { tipo = m; k = doTipo()[0]; desenha(); });
    SIM.deSbLista._ult = { tipo: (t) => { tipo = t; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === t)); k = doTipo()[0]; desenha(); }, poe: (i) => { k = i; tipo = CJ[i].tipo; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === tipo)); desenha(); }, n: () => CJ.length, est: () => ({ w: CJ[k].w, tipo, lista: doTipo().length, dic: q("[data-v=dic]").textContent, cont: q("[data-v=cont]").textContent, frases: el.querySelectorAll("[data-v=lt] [data-or]").length }) }; desenha(); };

  /* nome: "Onde fica o verbo: as contas do tema" · matéria: Alemão · tema: DG17 */
  SIM.deSbRegra = (el, F) => { let modo = "tipos";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["tipos", "por tipo de oração"], ["con", "por conector"], ["virg", "vírgula e separáveis"], ["dic", "o rótulo do dicionário"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
    const desenha = () => { const P = Z.placarSb();
      if (modo === "tipos") { q("[data-v=lt]").innerHTML = tab(["oração", "quantas", "onde está o verbo conjugado", "medida"], L(["subordinada (dass, weil, wenn…)", P.s.n, "última palavra da oração", `${P.s.fim} de ${P.s.n}`]) + L(["principal depois da subordinada", P.ps.n, "primeira palavra, logo depois da vírgula", `${P.ps.prim} de ${P.ps.n}`]) + L(["depois de advérbio conector (dann, also…)", P.a.n, "logo depois do conector", `${P.a.logo} de ${P.a.n}`]) + L(["depois de conjunção coordenativa (und, aber…)", P.c.n, "uma palavra depois da conjunção", `${P.c.seg} de ${P.c.n}`]) + L(["principal que abre a frase", P.p0.n, "segunda palavra (ou primeira, em pergunta e ordem)", `${P.p0.seg} na 2ª, ${P.p0.prim} na 1ª`]));
        q("[data-v=st]").textContent = `${P.frases} frases (${P.wp} da Wikipedia), ${P.oracoes} orações. Subordinadas em que o verbo NÃO é a última palavra: ${P.s.fora.join("; ") || "nenhuma"} (depois do verbo vem um infinitivo com zu). Principais em que o verbo não é a 1ª nem a 2ª palavra: ${P.p0.longe.length} (o campo inicial tem mais de uma palavra: ${P.p0.longe.join("; ")}). Nas ${P.c.n} orações com conjunção coordenativa o campo inicial é sempre um pronome, por isso "uma palavra depois".`; }
      else if (modo === "con") { q("[data-v=lt]").innerHTML = tab(["conector", "tipo neste tema", "orações", "verbo no fim", "logo depois", "uma palavra depois", "outro lugar"], P.porCon.map((x) => L([de(x.w), Z.SB_CON[x.tipo], x.n, x.fim || "", x.logo || "", x.seg || "", x.outro || ""])).join(""));
        q("[data-v=st]").textContent = `Cada conector cai sempre na mesma coluna, menos falls (em duas orações o verbo é seguido de "zu regnen"). trotzdem aparece em duas linhas: como conjunção (verbo no fim; o dicionário diz "menos frequente") e como advérbio (verbo logo depois).`; }
      else if (modo === "virg") { q("[data-v=lt]").innerHTML = tab(["o que se conta", "quantas", "medida"], L(["subordinada depois da principal: tem vírgula antes?", P.virg.n, `${P.virg.com} de ${P.virg.n}`]) + L(["subordinada que abre a frase", P.s.frente, `a principal começa pelo verbo em ${P.ps.prim} de ${P.ps.n}`]) + L(["verbo separável em subordinada: escrito junto?", P.sepS.n, `${P.sepS.junto} de ${P.sepS.n}`]) + L(["verbo separável em principal: partícula no fim?", P.sepP.n, `${P.sepP.fim} de ${P.sepP.n}`]));
        q("[data-v=st]").textContent = `Sem vírgula nas fontes: ${P.virg.sem.join("; ") || "nenhuma"}. A fonte diz que as orações dependentes são marcadas com vírgula; esta frase do dicionário vem sem ela, e o site a mostra como está.`; }
      else { const CJ = Z.sbConj(); q("[data-v=lt]").innerHTML = tab(["conector", "tipo neste tema (pela posição do verbo)", "o que o verbete marca"], CJ.map((c) => L([de(c.w), Z.SB_CON[c.tipo], Z.sbDic(c)])).join(""));
        q("[data-v=st]").textContent = `Das ${P.rotS.n} subordinativas do tema, o verbete traz o rótulo "subordinating" em ${P.rotS.com.length} (${P.rotS.com.join(", ")}); nas outras, só a classe "conjunção". Das ${P.rotC.n} coordenativas, "coordinating" em ${P.rotC.com.length}. also: o verbete o chama de conjunção coordenativa, mas nas frases o verbo vem logo depois dele, como depois de um advérbio. jedoch: a Wikipedia o lista entre as conjunções que não ocupam lugar; o exemplo do dicionário o traz com o verbo logo depois. O site mostra as duas coisas e não escolhe.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deSbRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; desenha(); };

  // base dos laboratórios de pergunta com botões; as opções podem mudar a cada item
  const quiz = (el, o) => { let r = rng(1), k = 0, res = null, certos = 0, feitos = 0, ops = [];
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" data-v="ops" style="justify-content:center"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), I = o.itens;
    const responde = (c) => { if (res !== null) return; res = c; feitos++; if (c === o.certa(I[k])) certos++; desenha(); };
    const desenha = () => { q("[data-v=lt]").innerHTML = `<div style="width:100%">${o.mostra(I[k], res)}</div>`;
      q("[data-v=ops]").innerHTML = ops.map(([c, n]) => `<button class="bt" ${o.lang ? 'lang="de"' : ""} data-o="${esc(c)}" ${res !== null ? "disabled" : ""} style="${res !== null && c === o.certa(I[k]) ? "border-color:var(--ok)" : ""}">${esc(n)}</button>`).join("");
      el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => responde(b.dataset.o)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${o.rodape}`; };
    const arma = () => { res = null; ops = o.ops(I[k], r); desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k && I.length > 1); k = n; arma(); };
    q("[data-v=prox]").addEventListener("click", prox);
    const U = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; arma(); }, responde, n: () => I.length, itens: () => I, est: () => ({ k, certa: o.certa(I[k]), ops: ops.map((x) => x[0]), res, certos, feitos, t: q("[data-v=lt]").textContent }) }; arma(); return U; };

  /* nome: "Clique no verbo conjugado de cada oração" · matéria: Alemão · tema: DG17 */
  SIM.deSbVerbo = (el, F) => { const FS = Z.sbFrases(); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    // as palavras da frase, com o índice de cada verbo conjugado
    const toks = () => { const f = FS[k], out = []; let pos = 0; Z.sbOr(f).forEach((c) => { let p = c.i; c.pal.forEach((w, j) => { out.push({ t: w, depois: "", alvo: j === c.iv, or: c.k }); p += w.length + 1; }); pos = c.i + c.t.length; const prox = f.cl[c.k + 1]; out[out.length - 1].depois = f.f.slice(pos, prox ? prox.i : f.f.length).trim(); }); return out; };
    const alvo = () => toks().map((t, i) => (t.alvo ? i : -1)).filter((i) => i >= 0);
    const desenha = () => { const f = FS[k], T = toks(), A = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.2">${T.map((t, i) => `<button class="bt peq" lang="de" data-t="${i}" aria-pressed="${sel.includes(i)}" style="font-size:17px;${res !== null && A.includes(i) ? "border-color:var(--ok)" : ""}">${esc(t.t)}</button>${esc(t.depois)}`).join(" ")}</p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">Esta frase tem ${f.cl.length} orações: clique no verbo conjugado de cada uma (${f.cl.length} palavras).</p>` : fb(res, Z.sbOr(f).map((c) => Z.sbPorque(c)).join("; ") + ".") + creditoFrase(f)) + `</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. Verbo conjugado é o que leva a terminação da pessoa; particípio e infinitivo não contam. Na subordinada ele costuma ser a última palavra; na principal, a segunda parte (ou a primeira, depois de uma subordinada).`; };
    const clica = (i) => { if (res !== null) return; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat(i); desenha(); };
    const confere = () => { if (res !== null) return; const A = alvo(); res = A.length === sel.length && A.every((i) => sel.includes(i)); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deSbVerbo._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: toks().map((t) => t.t) }) }; desenha(); };

  /* nome: "Que tipo de conector é? Olhe onde está o verbo" · matéria: Alemão · tema: DG17 */
  SIM.deSbTipo = (el, F) => { const I = Z.sbLacunas();
    SIM.deSbTipo._ult = quiz(el, { itens: I, ops: () => ["s", "c", "a"].map((t) => [t, Z.SB_CON[t]]), certa: (c) => c.tipo, rodape: `${I.length} orações com conector. Subordinativa: verbo no fim. Coordenativa: a oração segue como principal comum (campo inicial, depois o verbo). Advérbio conector: ele é o campo inicial, e o verbo vem logo depois.`,
      mostra: (c, res) => `<p style="text-align:center;margin:10px 0">${Z.sbFraseHtml(c.f, 21, { semCor: true })}</p><p style="text-align:center;color:var(--ink2)">O conector ${de(c.pal[0])} é de que tipo?</p>` + (res === null ? "" : fb(res === c.tipo, Z.sbPorque(c) + ".") + `<p style="text-align:center;font-size:13px;color:var(--ink3)">O verbete marca: ${Z.sbDic(Z.sbCon(c.con, c.tipo))}.</p>` + creditoFrase(c.f)) }); };

  /* nome: "Onde entra o verbo? Clique no lugar" · matéria: Alemão · tema: DG17 */
  SIM.deSbLugar = (el, F) => { const I = Z.sbTodas().filter((c) => c.n > 2 && (c.con || c.depoisDeSub)); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const c = I[k], resto = c.pal.filter((w, j) => j !== c.iv), ini = c.con ? 1 : 0;
      // lugares possíveis: depois de cada palavra que sobra (e antes da primeira, quando não há conector)
      const vaga = (j) => `<button class="bt peq" data-l="${j}" ${res !== null ? "disabled" : ""} style="min-width:26px;padding:2px 6px;${res !== null && j === c.iv ? "border-color:var(--ok);color:var(--ok)" : res === j ? "border-color:var(--warn)" : ""}">${res !== null && j === c.iv ? esc(c.v) : "▾"}</button>`;
      let h = ""; for (let j = 0; j <= resto.length; j++) { if (j >= ini) h += vaga(j) + " "; if (j < resto.length) h += `<span lang="de" style="font-size:19px;font-weight:600">${esc(resto[j])}</span> `; }
      const outras = Z.sbOr(c.f).filter((o) => o.k !== c.k).map((o) => o.t).join(" / ");
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;color:var(--ink2)">${Mai(Z.SB_TIPOS[c.tipo])}${c.depoisDeSub ? " (vem depois de uma subordinada)" : ""}. O verbo conjugado é ${de(c.v)}: onde ele entra?</p><p style="text-align:center;margin:10px 0;line-height:2.3">${h}</p><p style="text-align:center;font-size:13.5px;color:var(--ink3)">O resto da frase: ${de(outras)}</p>` + (res === null ? "" : fb(res === c.iv, Z.sbPorque(c) + ".") + `<p style="text-align:center">${Z.sbFraseHtml(c.f, 18)}</p>` + creditoFrase(c.f)) + `</div>`;
      el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.l)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} orações: subordinadas, principais depois de subordinada e orações com conector. Vale o lugar em que o verbo está na frase da fonte.`; };
    const responde = (j) => { if (res !== null) return; res = j; feitos++; if (j === I[k].iv) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deSbLugar._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, itens: () => I, est: () => ({ k, t: I[k].t, certa: I[k].iv, vagas: [...el.querySelectorAll("[data-l]")].map((b) => +b.dataset.l), res, certos, feitos }) }; desenha(); };

  /* nome: "Vire a frase: a subordinada muda de lado" · matéria: Alemão · tema: DG17 */
  SIM.deSbVira = (el, F) => { const I = Z.sbViraveis();
    SIM.deSbVira._ult = quiz(el, { itens: I, lang: true, certa: (f) => Z.sbVira(f).txt, rodape: `${I.length} frases de duas orações com sujeito pronome. As três opções são montadas pelo site com as palavras da frase da fonte; duas delas estão erradas de propósito. Quando a subordinada vai para a frente, ela é o campo inicial inteiro: o verbo da principal vem logo depois da vírgula.`,
      ops: (f, r) => { const v = Z.sbVira(f), L = [v.txt].concat(v.erradas); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L.map((x) => [x, x]); },
      mostra: (f, res) => { const v = Z.sbVira(f); return `<p style="text-align:center;margin:10px 0">${Z.sbFraseHtml(f, 21)}</p><p style="text-align:center;color:var(--ink2)">${v.de === "ps" ? "Ponha a subordinada na frente." : "Ponha a principal na frente."} Qual é a frase certa?</p>` + (res === null ? "" : fb(res === v.txt, `<span lang="de">${esc(v.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">${v.de === "ps" ? `Com a subordinada na frente, ${de(v.pri.v)} vem logo depois da vírgula e o sujeito ${de(v.pri.pal[0].toLowerCase())} passa para depois dele.` : `Com a principal na frente, ela volta à ordem comum: ${de(Mai(v.pri.pal[1]))} no campo inicial e ${de(v.pri.v)} em segundo. Dentro da subordinada nada muda.`}</p>` + creditoFrase(f)); } }); };

  /* nome: "Que conector falta? Use a tradução" · matéria: Alemão · tema: DG17 */
  SIM.deSbLacuna = (el, F) => { const I = Z.sbLacunas();
    SIM.deSbLacuna._ult = quiz(el, { itens: I, lang: true, certa: (c) => c.con, rodape: `${I.length} orações com conector. As três opções erradas vêm de outros grupos de sentido (causa, condição, tempo, conteúdo, finalidade, contraste: divisão do site). A resposta é a palavra que está na frase da fonte; a tradução mostrada é do site.`,
      ops: (c, r) => Z.sbOpcoes(c, r).map((w) => [w, c.iv >= 0 && c.k === 0 ? Mai(w) : (c.antes === ". " ? Mai(w) : w)]),
      mostra: (c, res) => `<p style="text-align:center;margin:10px 0">${Z.sbFraseHtml(c.f, 21, { semCor: true, lacuna: res === null ? { k: c.k, que: "con" } : null })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(c.f.pt)}</p>` + (res === null ? "" : fb(res === c.con, `${de(c.con)} (${esc(Z.sbCon(c.con, c.tipo).pt)}), ${Z.SB_CON[c.tipo]}: ${Z.SB_EFEITO[c.tipo]}`) + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">Frase da fonte: ${esc(c.f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "Escreva a oração com dass: o verbo vai para o fim" · matéria: Alemão · tema: DG17 */
  SIM.deSbEscreve = (el, F) => { const I = Z.sbDassLista(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center;align-items:center;padding:6px 18px"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="o resto da oração, depois de dass" placeholder="… (o resto, depois de dass)" style="font-size:19px;padding:6px 10px;width:380px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div data-v="tec"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s); q("[data-v=tec]").innerHTML = F.tecladoDe(); F.ligaTecladoRu(q("[data-v=tec]"), q("[data-v=in]"));
    const limpa = (t) => t.trim().replace(/\s+/g, " ").replace(/[.]$/, "").replace(/^(Ich weiß, )?dass /, "");
    const desenha = () => { const f = I[k], d = Z.sbDass(f);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0">${Z.orFraseHtml(f, 22, { so: ["v", "fim"] })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;color:var(--ink2)">Escreva só o que vem depois de <span lang="de" style="font-weight:700;color:var(--ink)">Ich weiß, dass</span> (Eu sei que …):</p>`
        + (res === null ? "" : fb(res, `<span lang="de">${esc(d.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">O verbo conjugado ${de(d.v)} vai para o fim${d.junto ? ` e se junta à partícula: ${de(d.junto)}` : d.fim === "part" ? ", depois do particípio" : d.fim === "inf" ? ", depois do infinitivo" : ""}. O resto fica na mesma ordem.</p><p style="text-align:center;font-size:13px;color:var(--ink3)">A oração com dass é montada pelo site com as partes da frase da fonte (${esc(f.fonte)}); "Ich weiß, dass" é o começo de um exemplo da Wikipedia.</p>`) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} afirmações do DG16 que começam pelo sujeito. Maiúsculas contam (substantivo com maiúscula); o ponto final é opcional.`; };
    const responde = (t) => { if (res !== null) return; const d = Z.sbDass(I[k]); res = limpa(t) === d.sub.replace(/^dass /, ""); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; q("[data-v=in]").value = ""; desenha(); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deSbEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; q("[data-v=in]").value = ""; desenha(); }, responde, lista: () => I, est: () => ({ f: I[k].f, certa: Z.sbDass(I[k]).txt, res, certos, feitos }) }; desenha(); };
})();
