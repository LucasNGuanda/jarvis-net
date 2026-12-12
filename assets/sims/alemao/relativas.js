/* Alemão · orações relativas (DG18). Mesmo núcleo SIM.de.
   Dados (GERADOS, em dados.js): SIM.DE.REL
     · tab: a tabela do pronome relativo der (verbete do Wiktionary, entrada "relative"), com as variantes; wp: a mesma tabela na Wikipedia
       ("German pronouns"); o gerador só grava se as duas baterem e se a diferença para o artigo for o genitivo inteiro e o dativo plural;
     · welcher: a tabela do pronome welcher (o dicionário o marca "relative, literary");
     · frases: frases da Wikipedia e de exemplos do Wiktionary com a oração relativa marcada. Em der e welcher o gerador confere: o
       antecedente é forma do substantivo no número dito; o pronome está na casa (caso × gênero e número do antecedente) da tabela; depois
       de preposição, o dicionário dá aquele caso a ela; no nominativo, o verbo está na 3ª pessoa do número do antecedente; o verbo é forma
       conjugada do verbo dito. Em was e wo: o sentido relativo está numa definição do verbete (com o rótulo dela);
     · molde, pessoas: os pedaços das frases que o site monta (resto de uma oração relativa da fonte para cada caso);
     · genEx, usoDeren, usoDessen: os exemplos e as notas de uso dos verbetes deren e dessen; part: o exemplo de particípio da Wikipedia.
   Medidas aqui, sempre na hora (números do dia da escrita no PROGRESSO.md): o verbo no fim da relativa, a vírgula, a distância até o
   antecedente, a concordância recontada no banco de substantivos, os casos (placarRl). A posição do verbo, a vírgula e a distância NÃO são
   exigidas pelo gerador.
   O que é do site e é dito na tela: as frases montadas (rlMonta), as traduções, a função dita em palavras (sujeito, objeto, dono).
   Todo sorteio aceita semente. */
(function () {
  const SIM = (window.SIM = window.SIM || {});
  const Z = SIM.de;
  const DE = () => SIM.DE, rng = Z.rng, botoes = Z.botoes, liga = Z.liga;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const fb = (certo, txt) => `<p style="text-align:center;font-weight:700;color:${certo ? "var(--ok)" : "var(--warn)"}">${certo ? "Certo" : "Ainda não"}: ${txt}</p>`;
  const credito = (f) => `<p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">${f.frag ? "Trecho" : "Frase"} da fonte: ${esc(f.fonte)}. Tradução do site.</p>`;
  const tab = (cab, linhas) => `<div style="width:100%;overflow:auto"><table class="tb" style="margin:6px auto;text-align:center"><thead><tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody></table></div>`;
  const de = (t) => `<span lang="de">${esc(t)}</span>`;
  const K4 = ["nom", "acc", "dat", "gen"], NC = { nom: "nominativo", acc: "acusativo", dat: "dativo", gen: "genitivo" }, COLN = ["masculino", "feminino", "neutro", "plural"];

  /* ---------- núcleo ---------- */
  Z.rlFrases = () => DE().REL.frases;
  Z.rlTab = (tipo) => (tipo === "welcher" ? DE().REL.welcher : DE().REL.tab);
  Z.rlForma = (caso, col, tipo) => Z.rlTab(tipo).t[caso][col];
  Z.rlVar = (caso, col, tipo) => (Z.rlTab(tipo).var || {})[caso + "." + "mfnp"[col]] || [];
  Z.rlCasas = (forma, tipo) => { const l = []; for (const k of K4) for (let j = 0; j < 4; j++) if (Z.rlForma(k, j, tipo) === forma || Z.rlVar(k, j, tipo).includes(forma)) l.push([k, j]); return l; };
  Z.rlDifere = () => { const l = []; for (const k of K4) for (let j = 0; j < 4; j++) if (Z.rlForma(k, j) !== Z.detForma("der", k, j)) l.push({ caso: k, col: j, art: Z.detForma("der", k, j), rel: Z.rlForma(k, j) }); return l; };
  Z.rlFormas = (tipo) => [...new Set(K4.flatMap((k) => Z.rlTab(tipo).t[k]))];
  Z.rlNome = (w) => Z.pal(w) || (DE().NOM8 || {})[w] || null;
  Z.RL_TIPOS = { der: "der, die, das", welcher: "welcher", was: "was", wo: "wo" };
  Z.RL_NC = NC; Z.RL_COLN = COLN;
  Z.RL_FUNCAO = { nom: "é o sujeito da oração relativa", acc: "é o objeto direto da oração relativa (o sujeito é outra palavra)", dat: "é o objeto no dativo da oração relativa", gen: "diz de quem é o substantivo que vem logo depois" };
  // a oração relativa, com tudo CONTADO no texto da frase: onde está o verbo, se há vírgula antes, o que há entre o antecedente e a vírgula
  Z.rlOr = (f) => { const pal = f.t.split(" "), iv = pal.indexOf(f.v), n = pal.length, antes = f.f.slice(0, f.i), depois = f.f.slice(f.i + f.t.length);
    const entre = f.ant != null ? antes.slice(f.ai + f.ant.length).replace(/, $/, "").trim() : null;
    return { pal, iv, n, ir: f.prep ? 1 : 0, ultimo: iv === n - 1, virgula: /, $/.test(antes), encaixada: /^, \S/.test(depois), entre, colado: entre === "", resto: depois }; };
  // as palavras da frase, com o índice da palavra do antecedente, do pronome e do verbo da relativa
  Z.rlTokens = (f) => { const out = []; let pos = 0, ia = -1, ir = -1, iv = -1; const o = Z.rlOr(f), pr = f.i + (f.prep ? f.prep.length + 1 : 0); let pv = f.i; for (let j = 0; j < o.iv; j++) pv += o.pal[j].length + 1;
    f.f.split(" ").forEach((w, k) => { const m = w.match(/^(.*?)([.,!?]*)$/); out.push({ t: m[1], depois: m[2] }); if (f.ant != null && pos === f.ai) ia = k; if (pos === pr) ir = k; if (pos === pv) iv = k; pos += w.length + 1; });
    return { toks: out, ia, ir, iv }; };
  // frase com o antecedente sublinhado, a oração relativa em cor, o pronome em negrito e o verbo sublinhado
  Z.rlFraseHtml = (f, tam, o) => { o = o || {}; const or = Z.rlOr(f), cor = o.semCor ? "inherit" : "var(--materia)";
    const ant = f.ant != null && !o.semCor ? esc(f.f.slice(0, f.ai)) + `<span data-ant style="border-bottom:2px dotted var(--ok)">${esc(f.ant)}</span>` + esc(f.f.slice(f.ai + f.ant.length, f.i)) : esc(f.f.slice(0, f.i));
    const cl = or.pal.map((w, j) => (j === or.ir ? (o.lacuna ? `<span style="color:var(--acc)">____</span>` : `<b data-rel>${esc(w)}</b>`) : j === or.iv && !o.semCor ? `<span data-vb style="border-bottom:2px solid var(--acc)">${esc(w)}</span>` : esc(w))).join(" ");
    return `<span lang="de" style="font-size:${tam || 19}px;font-weight:600">${ant}<span data-or style="color:${cor}">${cl}</span>${esc(or.resto)}</span>`; };
  Z.rlPorque = (f) => (f.tipo === "der" || f.tipo === "welcher")
    ? `${de(f.rel)} é ${COLN[f.col]}${f.col < 3 ? " singular" : ""} porque retoma ${de(f.ant)}, e está no ${NC[f.caso]} porque ${f.prep ? `vem depois de ${de(f.prep)}, que aqui pede ${NC[f.caso]}` : Z.RL_FUNCAO[f.caso]}${f.casos.length > 1 ? ` (nessa coluna a forma ${de(f.rel)} serve a ${f.casos.map((k) => NC[k]).join(" e ")}: quem decide é a função)` : ""}`
    : `${de(f.rel)} não muda de forma; o verbete diz: "${esc(f.sent)}"`;
  Z.placarRl = () => { const FS = Z.rlFrases(), O = FS.map((f) => Object.assign({ f }, Z.rlOr(f))), T = FS.filter((f) => f.tipo === "der" || f.tipo === "welcher"), comAnt = O.filter((o) => o.f.ant != null);
    const conc = T.filter((f) => { const x = Z.rlNome(f.lema), col = !x ? -1 : f.num === "pl" ? 3 : "mfn".indexOf(x.g); return x && (x.g === "pl" ? f.num === "pl" : true) && col === f.col && Z.rlCasas(f.rel, f.tipo).some(([k, j]) => k === f.caso && j === col); });
    const porCaso = {}; K4.forEach((k) => (porCaso[k] = T.filter((f) => f.caso === k).length)); const tipos = {}; ["der", "welcher", "was", "wo"].forEach((t) => (tipos[t] = FS.filter((f) => f.tipo === t).length));
    const D = FS.filter((f) => f.tipo === "der");
    return { frases: FS.length, wp: FS.filter((f) => f.wp).length, frag: FS.filter((f) => f.frag).length, tipos, fim: { n: O.length, ult: O.filter((o) => o.ultimo).length, fora: O.filter((o) => !o.ultimo).map((o) => o.f.t) },
      virg: { n: O.length, com: O.filter((o) => o.virgula).length }, enc: { n: O.filter((o) => o.encaixada).length, fim: O.filter((o) => !o.encaixada).length },
      ant: { n: comAnt.length, colado: comAnt.filter((o) => o.colado).length, longe: comAnt.filter((o) => !o.colado).map((o) => ({ f: o.f.f, entre: o.entre })), sem: O.filter((o) => o.f.ant == null).map((o) => o.f.f) },
      conc: { n: T.length, ok: conc.length }, porCaso, prep: T.filter((f) => f.prep).map((f) => f.prep + " " + f.rel), duplas: T.filter((f) => f.casos.length > 1).length,
      artigo: { n: D.length, igual: D.filter((f) => Z.detForma("der", f.caso, f.col) === f.rel).length, proprias: D.filter((f) => Z.detForma("der", f.caso, f.col) !== f.rel).map((f) => f.rel) },
      sep: FS.filter((f) => f.sep).map((f) => f.v), marcas: FS.filter((f) => f.marca && f.marca.length).map((f) => ({ rel: f.rel, marca: f.marca.join(", "), f: f.f })) }; };

  /* ---------- frases montadas pelo site ---------- */
  Z.RL_MOLDE_PT = { nom: "que sabe fazer isso", nomPl: "que sabem fazer isso", acc: "que eu convidei ontem para o café", dat: "a quem eu dou dinheiro", gen: "cujos pais vivem separados" };
  Z.rlPessoas = () => DE().REL.pessoas;
  // "Das ist/sind" + artigo + substantivo + vírgula + pronome + o resto de uma oração relativa da fonte
  Z.rlMonta = (w, num, caso) => { const x = Z.pal(w), M = DE().REL.molde[caso], col = num === "pl" ? 3 : "mfn".indexOf(x.g), art = Z.sintagma("der", w, "nom", num), rel = Z.rlForma(caso, col);
    const resto = caso === "nom" && num === "pl" ? M.restoPl : M.resto, ini = `${num === "pl" ? "Das sind" : "Das ist"} ${art.txt},`;
    return { w, num, caso, col, rel, g: x.g, nome: art.nome, ini, resto, txt: `${ini} ${rel} ${resto}.`, molde: M, pt: `${x.pt}${num === "pl" ? " (plural)" : ""} … ${Z.RL_MOLDE_PT[caso === "nom" && num === "pl" ? "nomPl" : caso]}` }; };
  Z.rlMontaveis = () => Z.rlPessoas().flatMap((w) => ["sg", "pl"].flatMap((num) => K4.map((caso) => [w, num, caso])));
  Z.rlMontaPorque = (m) => `${de(m.nome)} é ${m.num === "pl" ? "plural" : COLN[m.col]}: coluna ${m.num === "pl" ? "do plural" : "do " + COLN[m.col]}. O pronome ${Z.RL_FUNCAO[m.caso]}: linha do ${NC[m.caso]}. Casa da tabela: ${de(m.rel)}`;
  // opções do pronome que falta: a certa e três que não servem (ver o comentário de cada exclusão)
  Z.rlQuizItens = () => Z.rlFrases().filter((f) => !(f.marca || []).includes("dialectal"));
  Z.rlOpcoes = (f, r) => { // was coloquial com substantivo neutro: "das" também serviria, por isso "das" nunca é opção errada de was; wo e was nunca são opção errada de der
    const pool = (f.tipo === "welcher" ? Z.rlFormas("welcher") : f.tipo === "was" ? ["der", "die", "den", "dem", "denen", "dessen", "deren"] : f.tipo === "wo" ? ["der", "die", "das", "den", "was"] : Z.rlFormas()).filter((w) => w !== f.rel), out = [];
    while (out.length < 3) { const w = pool[Math.floor(r() * pool.length)]; if (!out.includes(w)) out.push(w); } out.splice(Math.floor(r() * 4), 0, f.rel); return out; };

  /* ---------- laboratórios ---------- */
  /* nome: "O pronome relativo: a tabela e o artigo" · matéria: Alemão · tema: DG18 */
  SIM.deRlTabela = (el, F) => { let modo = "der", sel = ["nom", 0];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["der", "der, die, das"], ["art", "comparar com o artigo"], ["welcher", "welcher"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const tipo = modo === "welcher" ? "welcher" : "der", dif = Z.rlDifere(), R = DE().REL, [k0, j0] = sel, FS = Z.rlFrases().filter((f) => f.tipo === tipo && f.caso === k0 && f.col === j0);
      const cel = (k, j) => { const f = Z.rlForma(k, j, tipo), v = Z.rlVar(k, j, tipo), d = modo !== "welcher" && dif.some((x) => x.caso === k && x.col === j), n = Z.rlFrases().filter((x) => x.tipo === tipo && x.caso === k && x.col === j).length;
        return `<td><button class="bt peq" lang="de" data-c="${k}.${j}" aria-pressed="${k === k0 && j === j0}" style="font-size:17px;min-width:92px;${d ? "border-color:var(--acc);color:var(--acc)" : ""}">${esc(f)}${modo === "art" ? ` <span style="font-weight:400;color:var(--ink3)">· ${esc(Z.detForma("der", k, j))}</span>` : ""}</button>${v.length ? `<div style="font-size:12px;color:var(--ink3)">também ${v.map(de).join(", ")}</div>` : ""}<div style="font-size:11.5px;color:var(--ink3)">${n ? n + (n === 1 ? " frase" : " frases") : "sem frase"}</div></td>`; };
      q("[data-v=lt]").innerHTML = `<div style="width:100%">` + tab(["", ...COLN], K4.map((k) => `<tr><th style="text-align:left">${NC[k]}</th>${[0, 1, 2, 3].map((j) => cel(k, j)).join("")}</tr>`).join(""))
        + `<p style="text-align:center;margin:6px 0"><b>${NC[k0]}, ${COLN[j0]}</b>: <span lang="de" data-v="forma" style="font-size:22px;font-weight:800;color:var(--materia)">${esc(Z.rlForma(k0, j0, tipo))}</span>${modo !== "welcher" ? ` <span style="color:var(--ink2)">· artigo definido nessa casa: ${de(Z.detForma("der", k0, j0))}</span>` : ""}</p>`
        + (FS.length ? FS.slice(0, 2).map((f) => `<p style="text-align:center;margin:8px 0 0">${Z.rlFraseHtml(f, 18)}</p>${credito(f)}`).join("") : `<p style="text-align:center;color:var(--ink3)" data-v="sem">Nenhuma frase das fontes do tema usa esta casa.</p>`) + `</div>`;
      el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { const [k, j] = b.dataset.c.split("."); sel = [k, +j]; desenha(); }));
      q("[data-v=st]").textContent = modo === "welcher" ? `Tabela do verbete welcher (Wiktionary), que marca o uso relativo como "literary". A Wikipedia diz que ele é mais formal. No tema há ${Z.rlFrases().filter((f) => f.tipo === "welcher").length} frase com welcher.`
        : `Tabela do verbete der, entrada "relative" (Wiktionary); a da Wikipedia é igual. Em cor: as ${dif.length} casas em que o pronome relativo não é igual ao artigo definido (${dif.map((x) => x.rel).filter((w, i, l) => l.indexOf(w) === i).join(", ")}). Nas outras ${16 - dif.length}, as duas tabelas coincidem. O dicionário dá também derer no genitivo feminino e plural.`; };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deRlTabela._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, poe: (k, j) => { sel = [k, j]; desenha(); },
      est: () => ({ modo, sel: sel.join("."), forma: q("[data-v=forma]").textContent, celulas: [...el.querySelectorAll("[data-c]")].map((b) => b.textContent.trim()), cor: [...el.querySelectorAll("[data-c]")].filter((b) => /--acc/.test(b.getAttribute("style"))).map((b) => b.dataset.c), frases: el.querySelectorAll("[data-v=lt] [data-or]").length, sem: !!q("[data-v=sem]") }) }; desenha(); };

  /* nome: "Orações relativas: as contas do tema" · matéria: Alemão · tema: DG18 */
  SIM.deRlRegra = (el, F) => { let modo = "verbo";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div class="bts">${botoes([["verbo", "verbo e vírgula"], ["ant", "antecedente e concordância"], ["casos", "os casos"], ["outros", "was, wo e welcher"]], "m", modo)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), L = (c) => `<tr data-w>${c.map((x, i) => (i ? `<td>${x}</td>` : `<th style="text-align:left">${x}</th>`)).join("")}</tr>`;
    const desenha = () => { const P = Z.placarRl();
      if (modo === "verbo") { q("[data-v=lt]").innerHTML = tab(["o que se conta", "quantas", "medida"], L(["o verbo conjugado é a última palavra da oração relativa", P.fim.n, `${P.fim.ult} de ${P.fim.n}`]) + L(["há vírgula antes da oração relativa", P.virg.n, `${P.virg.com} de ${P.virg.n}`]) + L(["a relativa fica no meio: depois dela a frase continua", P.frases, `${P.enc.n} (nas outras ${P.enc.fim}, ela fecha a frase)`]) + L(["verbo separável na relativa, escrito junto", P.sep.length, P.sep.map(de).join(", ") || "nenhum"]));
        q("[data-v=st]").textContent = `${P.frases} frases e trechos (${P.wp} da Wikipedia; ${P.frag} trecho sem verbo principal, das notas de uso do dicionário). O gerador não exige a posição do verbo nem a vírgula: as duas são contadas aqui, no texto da fonte. ${P.fim.fora.length ? "Verbo fora do fim: " + P.fim.fora.join("; ") + "." : "Nenhuma relativa tem o verbo fora do fim."}`; }
      else if (modo === "ant") { q("[data-v=lt]").innerHTML = tab(["o que se conta", "quantas", "medida"], L(["a relativa vem logo depois do antecedente (só a vírgula no meio)", P.ant.n, `${P.ant.colado} de ${P.ant.n}`]) + L(["pronome na casa certa: gênero e número do antecedente, caso dito", P.conc.n, `${P.conc.ok} de ${P.conc.n}`]) + L(["forma que, na mesma coluna, serve a dois casos (die, das)", P.conc.n, `${P.duplas} de ${P.conc.n}`]))
          + tab(["frase em que há palavras entre o antecedente e a vírgula", "o que há no meio"], P.ant.longe.map((x) => L([de(x.f), de(x.entre)])).join(""));
        q("[data-v=st]").textContent = `A concordância é recontada aqui: o gênero vem do banco de substantivos (verbete de cada um) e a forma, da tabela do pronome. Sem antecedente que seja uma palavra (a relativa retoma a oração inteira): ${P.ant.sem.join("; ")}`; }
      else if (modo === "casos") { q("[data-v=lt]").innerHTML = tab(["caso do pronome", "frases", "exemplo"], K4.map((k) => { const f = Z.rlFrases().find((x) => x.caso === k); return L([NC[k], P.porCaso[k], f ? Z.rlFraseHtml(f, 15) : ""]); }).join(""));
        q("[data-v=st]").textContent = `${P.conc.n} frases com der ou welcher. Depois de preposição: ${P.prep.join(", ")}. Nas ${P.artigo.n} com der, a forma é igual à do artigo definido em ${P.artigo.igual}; formas próprias: ${P.artigo.proprias.join(", ")}. O banco tem pouco dativo e genitivo (as fontes trazem poucos exemplos): os laboratórios de montar e de escrever completam o treino desses casos.`; }
      else { const R = DE().REL; q("[data-v=lt]").innerHTML = tab(["palavra", "frases", "o que o verbete diz (em inglês)"], ["welcher", "was", "wo"].map((t) => L([de(t), P.tipos[t], R.defs[t].map(esc).join("<br>")])).join(""));
        q("[data-v=st]").textContent = `Com rótulo de registro no dicionário: ${P.marcas.map((m) => `${m.rel} (${m.marca})`).join("; ")}. O tema mostra essas frases como a fonte as traz e repete o rótulo; a forma sem rótulo é o pronome der, die, das.`; } };
    liga(el, "m", (m) => { modo = m; desenha(); });
    SIM.deRlRegra._ult = { modo: (m) => { modo = m; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m)); desenha(); }, est: () => ({ modo, linhas: el.querySelectorAll("[data-w]").length, st: q("[data-v=st]").textContent, lt: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Clique no antecedente e no pronome relativo" · matéria: Alemão · tema: DG18 */
  SIM.deRlAcha = (el, F) => { const FS = Z.rlFrases().filter((f) => f.ant != null); let r = rng(1), k = 0, sel = [], res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), alvo = () => { const T = Z.rlTokens(FS[k]); return [T.ia, T.ir]; };
    const desenha = () => { const f = FS[k], T = Z.rlTokens(f), A = alvo();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:10px 0;line-height:2.2">${T.toks.map((t, i) => `<button class="bt peq" lang="de" data-t="${i}" aria-pressed="${sel.includes(i)}" style="font-size:17px;${res !== null && A.includes(i) ? "border-color:var(--ok)" : ""}">${esc(t.t)}</button>${esc(t.depois)}`).join(" ")}</p>`
        + (res === null ? `<p style="text-align:center;color:var(--ink2)">Clique em duas palavras: o pronome relativo e a palavra que ele retoma (o antecedente).</p>` : fb(res, Z.rlPorque(f) + ".") + `<p style="text-align:center">${Z.rlFraseHtml(f, 18)}</p>` + credito(f)) + `</div>`;
      el.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => clica(+b.dataset.t)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${FS.length} frases. O pronome relativo abre a oração relativa (ou vem logo depois de uma preposição); o antecedente quase sempre é a palavra de antes da vírgula.`; };
    const clica = (i) => { if (res !== null) return; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.concat(i); desenha(); };
    const confere = () => { if (res !== null) return; const A = alvo(); res = sel.length === 2 && A.every((i) => sel.includes(i)); feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * FS.length); } while (n === k); k = n; sel = []; res = null; desenha(); };
    q("[data-v=conf]").addEventListener("click", confere); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRlAcha._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; sel = []; res = null; desenha(); }, clica, confere, n: () => FS.length, lista: () => FS, est: () => ({ f: FS[k].f, alvo: alvo(), sel: sel.slice(), res, certos, feitos, tokens: Z.rlTokens(FS[k]).toks.map((t) => t.t) }) }; desenha(); };

  // base dos laboratórios de pergunta com botões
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

  /* nome: "Que pronome relativo falta?" · matéria: Alemão · tema: DG18 */
  SIM.deRlQuiz = (el, F) => { const I = Z.rlQuizItens();
    SIM.deRlQuiz._ult = quiz(el, { itens: I, lang: true, certa: (f) => f.rel, ops: (f, r) => Z.rlOpcoes(f, r).map((w) => [w, w]), rodape: `${I.length} frases das fontes (a frase dialetal fica fora). As opções erradas nunca incluem uma forma que também serviria: por isso "das" não aparece ao lado de "was", nem "was" e "wo" ao lado de der, die, das.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.rlFraseHtml(f, 21, { lacuna: res === null })}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p>` + (res === null ? `<p style="text-align:center;color:var(--ink3);font-size:13.5px">${f.ant != null ? `O antecedente está sublinhado.` : "Aqui a relativa retoma a oração inteira."}</p>` : fb(res === f.rel, Z.rlPorque(f) + ".") + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">${f.frag ? "Trecho" : "Frase"} da fonte: ${esc(f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "Em que caso está o pronome relativo?" · matéria: Alemão · tema: DG18 */
  SIM.deRlCaso = (el, F) => { const I = Z.rlFrases().filter((f) => f.tipo === "der" || f.tipo === "welcher");
    SIM.deRlCaso._ult = quiz(el, { itens: I, certa: (f) => f.caso, ops: () => K4.map((k) => [k, NC[k]]), rodape: `${I.length} frases com der ou welcher. O caso não vem do antecedente: vem do papel do pronome dentro da oração relativa (sujeito, objeto, depois de preposição, dono). O gerador conferiu cada caso na tabela; no nominativo, também a pessoa do verbo.`,
      mostra: (f, res) => `<p style="text-align:center;margin:10px 0">${Z.rlFraseHtml(f, 21)}</p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(f.pt)}</p><p style="text-align:center;color:var(--ink2)">O pronome ${de(f.rel)} está em que caso?</p>` + (res === null ? "" : fb(res === f.caso, Z.rlPorque(f) + ".") + `<p style="text-align:center;margin:2px 0;font-size:13px;color:var(--ink3)">${f.frag ? "Trecho" : "Frase"} da fonte: ${esc(f.fonte)}. Tradução do site.</p>`) }); };

  /* nome: "Monte a oração relativa: gênero do antecedente, caso da função" · matéria: Alemão · tema: DG18 */
  SIM.deRlMonta = (el, F) => { const PS = Z.rlPessoas(); let w = PS[0], num = "sg", caso = "nom";
    el.insertAdjacentHTML("beforeend", `<div style="padding:0 18px"><div class="bts" style="margin:4px 0">${PS.map((x) => `<button class="bt peq" lang="de" data-w="${esc(x)}" aria-pressed="${x === w}">${esc(x)}</button>`).join("")}</div><div class="bts" style="margin:4px 0">${botoes([["sg", "singular"], ["pl", "plural"]], "n", num)}</div><div class="bts" style="margin:4px 0">${botoes(K4.map((k) => [k, NC[k] + ": " + Z.RL_MOLDE_PT[k]]), "k", caso)}</div></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const m = Z.rlMonta(w, num, caso);
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" data-v="txt" style="font-size:22px;font-weight:600">${esc(m.ini)} <b style="color:var(--materia)">${esc(m.rel)}</b> <span style="color:var(--materia)">${esc(m.resto)}</span>.</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(m.pt)}</p><p style="text-align:center;margin:6px 0">${Z.rlMontaPorque(m)}.</p>`
        + tab(["", ...COLN], K4.map((k) => `<tr><th style="text-align:left">${NC[k]}</th>${[0, 1, 2, 3].map((j) => `<td lang="de" style="${k === caso && j === m.col ? "font-weight:800;color:var(--materia);outline:2px solid var(--materia)" : k === caso || j === m.col ? "color:var(--ink)" : "color:var(--ink3)"}">${esc(Z.rlForma(k, j))}</td>`).join("")}</tr>`).join("")) + `</div>`;
      q("[data-v=st]").textContent = `Frase montada pelo site: "Das ist / Das sind" + artigo + substantivo do banco + o pronome da tabela + o resto de uma oração relativa da fonte (${m.molde.fonte}: ${m.molde.f}). ${PS.length} substantivos de pessoa × 2 números × 4 casos = ${Z.rlMontaveis().length} frases. Troque só o substantivo: muda a coluna. Troque só a função: muda a linha.`; };
    el.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => { w = b.dataset.w; el.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-pressed", x === b)); desenha(); }));
    liga(el, "n", (n) => { num = n; desenha(); }); liga(el, "k", (k) => { caso = k; desenha(); });
    SIM.deRlMonta._ult = { poe: (a, b, c) => { w = a; num = b; caso = c; el.querySelectorAll("[data-w]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.w === a)); el.querySelectorAll("[data-n]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.n === b)); el.querySelectorAll("[data-k]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.k === c)); desenha(); }, est: () => ({ w, num, caso, txt: q("[data-v=txt]").textContent, t: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Escreva o pronome relativo" · matéria: Alemão · tema: DG18 */
  SIM.deRlEscreve = (el, F) => { const I = Z.rlMontaveis(); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center;align-items:center;padding:6px 18px"><input type="text" data-v="in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="de" aria-label="o pronome relativo" placeholder="pronome" style="font-size:19px;padding:6px 10px;width:150px"><button class="bt" data-v="conf">conferir</button><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), atual = () => Z.rlMonta(...I[k]);
    const desenha = () => { const m = atual();
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:12px 0"><span lang="de" style="font-size:22px;font-weight:600">${esc(m.ini)} <span style="color:var(--acc)">${res === null ? "____" : esc(m.rel)}</span> ${esc(m.resto)}.</span></p><p style="text-align:center;margin:2px 0;color:var(--ink2)">${esc(m.pt)}</p>`
        + (res === null ? "" : fb(res, `<span lang="de">${esc(m.txt)}</span>`) + `<p style="text-align:center;margin:4px 0">${Z.rlMontaPorque(m)}.</p><p style="text-align:center;font-size:13px;color:var(--ink3)">Frase montada pelo site; o resto da oração relativa vem de ${esc(m.molde.fonte)}.</p>`) + `</div>`;
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} frases montadas pelo site. Escreva só o pronome, em minúsculas. No genitivo feminino e plural o dicionário dá também derer; aqui, antes de substantivo, a forma dos exemplos da fonte é deren.`; };
    const responde = (t) => { if (res !== null) return; res = t.trim() === atual().rel; feitos++; if (res) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; q("[data-v=in]").value = ""; desenha(); };
    q("[data-v=conf]").addEventListener("click", () => responde(q("[data-v=in]").value)); q("[data-v=in]").addEventListener("keydown", (e) => { if (e.key === "Enter") responde(q("[data-v=in]").value); }); q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRlEscreve._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; q("[data-v=in]").value = ""; desenha(); }, responde, lista: () => I, est: () => ({ item: I[k].join("|"), certa: atual().rel, txt: atual().txt, res, certos, feitos, t: q("[data-v=lt]").textContent }) }; desenha(); };

  /* nome: "Onde entra o verbo da oração relativa?" · matéria: Alemão · tema: DG18 */
  SIM.deRlLugar = (el, F) => { const I = Z.rlFrases().filter((f) => f.t.split(" ").length > 2); let r = rng(1), k = 0, res = null, certos = 0, feitos = 0;
    el.insertAdjacentHTML("beforeend", `<div class="leitor" data-v="lt"></div><div class="bts" style="justify-content:center"><button class="bt peq" data-v="prox">outra</button></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const desenha = () => { const f = I[k], o = Z.rlOr(f), resto = o.pal.filter((w, j) => j !== o.iv), ini = o.ir + 1;
      const vaga = (j) => `<button class="bt peq" data-l="${j}" ${res !== null ? "disabled" : ""} style="min-width:26px;padding:2px 6px;${res !== null && j === o.iv ? "border-color:var(--ok);color:var(--ok)" : res === j ? "border-color:var(--warn)" : ""}">${res !== null && j === o.iv ? esc(f.v) : "▾"}</button>`;
      let h = ""; for (let j = 0; j <= resto.length; j++) { if (j >= ini) h += vaga(j) + " "; if (j < resto.length) h += `<span lang="de" style="font-size:19px;font-weight:600">${esc(resto[j])}</span> `; }
      q("[data-v=lt]").innerHTML = `<div style="width:100%"><p style="text-align:center;margin:4px 0;color:var(--ink2)">Oração relativa. O verbo conjugado é ${de(f.v)}: onde ele entra?</p><p style="text-align:center;margin:4px 0;font-size:15px;color:var(--ink3)" lang="de">${esc(f.f.slice(0, f.i))}…${esc(o.resto)}</p><p style="text-align:center;margin:10px 0;line-height:2.3">${h}</p>` + (res === null ? "" : fb(res === o.iv, `${de(f.v)} é a ${o.iv + 1}ª palavra de ${o.n}${o.ultimo ? ": a última da oração relativa" : ""}.`) + `<p style="text-align:center">${Z.rlFraseHtml(f, 18)}</p>` + credito(f)) + `</div>`;
      el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => responde(+b.dataset.l)));
      q("[data-v=st]").textContent = `Acertos nesta sessão: ${certos} de ${feitos}. ${I.length} orações relativas com três palavras ou mais. Vale o lugar em que o verbo está na frase da fonte; o pronome (e a preposição, quando há) fica sempre na frente.`; };
    const responde = (j) => { if (res !== null) return; res = j; feitos++; if (j === Z.rlOr(I[k]).iv) certos++; desenha(); };
    const prox = () => { let n; do { n = Math.floor(r() * I.length); } while (n === k); k = n; res = null; desenha(); };
    q("[data-v=prox]").addEventListener("click", prox);
    SIM.deRlLugar._ult = { semente: (n) => { r = rng(n); certos = feitos = 0; prox(); }, poe: (i) => { k = i; res = null; desenha(); }, responde, itens: () => I, est: () => ({ k, t: I[k].t, certa: Z.rlOr(I[k]).iv, vagas: [...el.querySelectorAll("[data-l]")].map((b) => +b.dataset.l), res, certos, feitos }) }; desenha(); };
})();
