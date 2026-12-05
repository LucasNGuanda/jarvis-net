/* Alemão DG03 · Artigos definidos e indefinidos.
   Nada de memória. As tabelas (artigo definido, indefinido, terminações dos dois tipos, dieser, jeder, kein, dein, ihr, euer) e as frases de regra
   vêm da Wikipedia em inglês ("German declension" e "German articles"); a tabela de cada palavra (der, ein, kein, mein, dein, sein, ihr, unser,
   euer, dieser, jener, welcher) vem do verbete do Wiktionary em inglês; a forma de cada substantivo em cada caso vem da tabela de declinação do
   verbete dele. Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE (GERADO por tools/alemao/gera-alemao.py). O gerador só grava se as duas
   páginas da Wikipedia e o dicionário derem as mesmas tabelas e se o artigo escrito em cada tabela de substantivo do dicionário for o da tabela
   do artigo definido (no dia da escrita, 05/12/2026: 2564 casas de 333 substantivos, sem falha). A tradução é do site.
   Regra "radical + terminação" = modelo medido contra o dicionário, na hora (SIM.de.placarDet). No dia da escrita: 169 de 188 casas nas 12 palavras;
   falha em der (10 de 16: "d" + terminação não dá die nem das) e em euer (3 de 16 pela primeira forma do dicionário, que encurta o radical: eure;
   16 de 16 contando as variantes que o dicionário também dá: euere). Todas as outras: todas as casas.
   Artigo + substantivo (den Tisch, des Hauses) é combinação MONTADA PELO SITE com as duas tabelas, não citação; a tela e o texto dizem isso.
   Este tema ensina as FORMAS. Quando se usa cada caso fica para DG04 a DG06: aqui só se cita a frase da fonte sobre sujeito e objeto.
   node tests/tlabsDE.js DG03 refaz as contas por outro caminho. */
F.registrar("alemao/DG03", {
  retoma: ["DG02"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, T = DE.ART.tab, P = (w) => Z.pal(w);
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const dd = (w, t = 16) => de(Z.derDieDas(w), t), GN = Z.GEN, CN = Z.casoNome, COLN = Z.COLS.map((c) => c[1]);
    const sg = (id, w, caso, num) => Z.sintagma(id, w, caso, num || "sg");
    const ND = Z.nomesDecl(), limpo = (w) => Z.CASOS.every(([k]) => Z.formaCaso(w, k, "sg").todas.length === 1 && (!Z.formaCaso(w, k, "pl") || Z.formaCaso(w, k, "pl").todas.length === 1));
    const LIMPOS = ND.filter(limpo), porG = (g) => LIMPOS.filter((w) => P(w).g === g), COMPL = LIMPOS.filter((w) => Z.formaCaso(w, "nom", "pl"));
    const tot = Z.placarDetTotal(), pd = (id) => Z.placarDet(id), cz = DE.ART.cruzNomes;
    const CASOS = Z.CASOS.map((c) => c[0]), casoLetra = (k) => "ABCD"[CASOS.indexOf(k)], CASOS_ALT = Z.CASOS.map((c) => c[1][0].toUpperCase() + c[1].slice(1) + ".");
    const col = (w) => "mfn".indexOf(P(w).g);

    /* tabela desenhada: quatro casos por quatro colunas; marca = casas destacadas */
    const figTab = (t, titulo, marca) => { const X = [150, 250, 350, 450], Y = [62, 92, 122, 152];
      return D.svg(560, 180, `<text x="280" y="22" text-anchor="middle" style="font:700 15px Inter,system-ui,sans-serif;fill:var(--ink)">${titulo}</text>` +
        COLN.map((c, i) => `<text x="${X[i]}" y="42" text-anchor="middle" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${c}</text>`).join("") +
        Z.CASOS.map(([k, nome], j) => `<text x="88" y="${Y[j] + 5}" text-anchor="end" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${nome}</text>` + [0, 1, 2, 3].map((i) => { const f = t[k][i], m = marca && marca(k, i, f);
          return `<rect x="${X[i] - 44}" y="${Y[j] - 13}" width="88" height="26" rx="6" style="fill:var(--card2);stroke:${m ? "var(--ok)" : "var(--line)"};stroke-width:${m ? 1.8 : 1}"/><text x="${X[i]}" y="${Y[j] + 6}" text-anchor="middle" style="font:700 16px Inter,system-ui,sans-serif;fill:${f === null ? "var(--ink3)" : m ? "var(--ok)" : "var(--ink)"}">${f === null ? "—" : f === "" ? "(nada)" : f}</text>`; }).join("")).join("")); };
    const termEin = { nom: T.termEin.nom.map((x) => x || ""), acc: T.termEin.acc.map((x) => x || ""), dat: T.termEin.dat.map((x) => x || ""), gen: T.termEin.gen.map((x) => x || "") };
    const figDef = figTab(DE.DET.der.t, "o artigo definido"), figDer4 = figTab(DE.DET.der.t, 'onde aparece a forma "der"', (k, i, f) => f === "der");
    const figEin = figTab(DE.DET.ein.t, "o artigo indefinido"), figKein = figTab(DE.DET.kein.t, "kein", (k, i) => termEin[k][i] === "");
    const figTermDer = figTab(T.termDer, "terminações do tipo de der (dieser, jener, welcher…)"), figTermEin = figTab(termEin, "terminações do tipo de ein (kein, mein, dein…)", (k, i, f) => f === "");
    const tabHtml = (t, cab) => `<table class="tb" style="text-align:center"><thead><tr><th>${cab || ""}</th>${COLN.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${Z.CASOS.map(([k, nome]) => `<tr><th style="text-align:left">${nome}</th>${[0, 1, 2, 3].map((i) => `<td lang="de">${t[k][i] === null ? "—" : t[k][i]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabPlacar = `<table class="tb"><thead><tr><th>palavra</th><th>sentido</th><th>radical</th><th>tipo</th><th>casas que a regra acerta</th></tr></thead><tbody>${tot.por.map((p) => { const d = Z.det(p.id); return `<tr><td>${de(p.id, 16)}</td><td>${d.pt}</td><td>${de(Z.detRadical(p.id) + "-", 15)}</td><td>${d.tipo === "def" || d.tipo === "der" ? "der" : "ein"}</td><td>${p.ok} de ${p.n}${p.comVar > p.ok ? ` (${p.comVar} contando as variantes do dicionário)` : ""}</td></tr>`; }).join("")}</tbody></table>`;
    const exNome = { m: "Tisch", f: "Lampe", n: "Buch" };
    const tabNome = (w) => `<table class="tb" style="text-align:center"><thead><tr><th>${dd(w)} (${P(w).pt})</th><th>singular</th><th>plural</th></tr></thead><tbody>${Z.CASOS.map(([k, nome]) => `<tr><th style="text-align:left">${nome}</th><td lang="de">${sg("der", w, k).txt}</td><td lang="de">${sg("der", w, k, "pl") ? sg("der", w, k, "pl").txt : "—"}</td></tr>`).join("")}</tbody></table>`;
    const mudaGen = ND.filter((w) => Z.formaCaso(w, "gen", "sg").f !== w).length, mudaAcc = ND.filter((w) => Z.formaCaso(w, "acc", "sg").f !== w).length;
    const lugares = (id, f) => Z.ondeForma(id, f).map(Z.casaTxt).join("; ");

    const mapa = SIM.ruMapaSvg({ centro: "Artigos", sub: "caso · gênero · número", ramos: [
      { nome: "nominativo", sub: "", folhas: [{ rot: "masculino", forma: "der" }, { rot: "feminino", forma: "die" }, { rot: "neutro", forma: "das" }, { rot: "plural", forma: "die" }] },
      { nome: "acusativo", sub: "", folhas: [{ rot: "masculino", forma: "den" }, { rot: "feminino", forma: "die" }, { rot: "neutro", forma: "das" }, { rot: "plural", forma: "die" }] },
      { nome: "dativo", sub: "", folhas: [{ rot: "masculino", forma: "dem" }, { rot: "feminino", forma: "der" }, { rot: "neutro", forma: "dem" }, { rot: "plural", forma: "den" }] },
      { nome: "genitivo", sub: "", folhas: [{ rot: "masculino", forma: "des" }, { rot: "feminino", forma: "der" }, { rot: "neutro", forma: "des" }, { rot: "plural", forma: "der" }] },
      { nome: "tipo der", sub: "", folhas: [{ rot: "este", forma: "dieser" }, { rot: "aquele", forma: "jener" }, { rot: "qual", forma: "welcher" }, { rot: "cada", forma: "jeder" }] },
      { nome: "tipo ein", sub: "", folhas: [{ rot: "um", forma: "ein" }, { rot: "nenhum", forma: "kein" }, { rot: "meu", forma: "mein" }, { rot: "nosso", forma: "unser" }] },
    ] }, Array(40).fill(true)).svg;

    const exemplos = F.exemplo({
      titulo: "Da tabela ao artigo, passo a passo",
      casos: [
        { nome: "Fácil: achar a casa na tabela", gerar: (p) => { const w = p ? "Tisch" : F.escolha(LIMPOS), k = p ? "acc" : F.escolha(["acc", "dat", "gen"]), s = sg("der", w, k);
          return { enun: R`<p>O dicionário dá ${dd(w)} (${P(w).pt}). Escreva essa palavra com o artigo definido no <b>${CN(k)}</b> singular.</p>`, fig: cart(Z.derDieDas(w), GN[P(w).g] + " · nominativo singular"),
            passos: [R`<p>(i) O gênero: o artigo do dicionário é ${de(Z.ART[P(w).g], 16)}, então a palavra é do gênero <b>${GN[P(w).g]}</b>. É a coluna da tabela.</p>`, R`<p>(ii) O caso pedido é o ${CN(k)}. É a linha da tabela.</p>`, R`<p>(iii) No cruzamento da linha do ${CN(k)} com a coluna do ${GN[P(w).g]}, a tabela do artigo definido traz <b>${de(s.det, 17)}</b>.</p>`, R`<p>(iv) O substantivo, na tabela de declinação do dicionário, fica ${de(s.nome, 16)}${s.nome === w ? " (igual ao nominativo)" : " (ele também mudou)"}. Resposta: <b>${de(s.txt)}</b>.</p>`], resp: s.txt }; } },
        { nome: "Médio: o mesmo caso com der, ein e kein", gerar: (p) => { const w = p ? "Kind" : F.escolha(LIMPOS), k = p ? "dat" : F.escolha(["acc", "dat", "gen"]), a = sg("der", w, k), b = sg("ein", w, k), c = sg("kein", w, k), i = col(w);
          return { enun: R`<p>Parta de ${de(a.txt, 17)} (${P(w).pt}, ${CN(k)} singular). Troque o artigo definido por ${de("ein", 16)} e depois por ${de("kein", 16)}, sem mudar o caso.</p>`, fig: cart(a.txt, CN(k) + " singular · " + GN[P(w).g]),
            passos: [R`<p>(i) A casa é a mesma nas três tabelas: linha do ${CN(k)}, coluna do ${GN[P(w).g]}.</p>`, R`<p>(ii) Na tabela das terminações do tipo de ein, essa casa traz ${termEin[k][i] ? `<b>${termEin[k][i]}</b>` : "<b>nada</b> (a palavra fica sem terminação)"}.</p>`, R`<p>(iii) ${de("ein", 16)} + essa terminação: <b>${de(b.det, 17)}</b>. ${de("kein", 16)} + a mesma terminação: <b>${de(c.det, 17)}</b>.</p>`, R`<p>(iv) Resposta: ${de(b.txt)} e ${de(c.txt)}. O substantivo é o mesmo nas três (a forma dele depende do caso, não do artigo).</p>`], resp: b.txt + "; " + c.txt }; } },
        { nome: "Difícil: uma forma, vários lugares", gerar: (p) => { const w = p ? "Frau" : F.escolha(porG("f").filter((x) => COMPL.includes(x))), s = sg("der", w, "dat"), pl = sg("der", w, "gen", "pl");
          return { enun: R`<p>Num texto aparecem ${de(s.txt, 17)} e ${de(pl.txt, 17)} (${P(w).pt}). O dicionário dá ${dd(w)}, plural ${de(P(w).pl[0], 16)}. Em que casos cada uma pode estar?</p>`, fig: cart(s.txt + "  ·  " + pl.txt, "o mesmo artigo, substantivos diferentes"),
            passos: [R`<p>(i) Onde a tabela tem a forma ${de("der", 16)}? Em ${Z.ondeForma("der", "der").length} casas: ${lugares("der", "der")}.</p>`, R`<p>(ii) ${de(w, 16)} é ${GN[P(w).g]}: a casa do nominativo masculino não serve. Sobram dativo feminino, genitivo feminino e genitivo plural.</p>`, R`<p>(iii) Em ${de(s.txt, 16)} o substantivo está no singular: é <b>dativo ou genitivo singular</b>. Só a frase em volta decide entre os dois.</p>`, R`<p>(iv) Em ${de(pl.txt, 16)} o substantivo está no plural (${de(P(w).pl[0], 15)}): é <b>genitivo plural</b>, a única casa do plural com ${de("der", 16)}.</p>`], resp: "dativo ou genitivo singular; genitivo plural" }; } },
      ],
    });

    const D6 = (id) => Z.detDistintas(id), DETS_REG = ["dieser", "jener", "welcher", "kein", "mein", "dein", "sein", "ihr", "unser"];
    const altForma = (id, certa, p) => SIM.alt5(certa + ".", D6(id).filter((f) => f !== certa).map((f) => f + "."), p);
    const EINW = Z.dets().filter((k) => Z.det(k).tipo === "ein"), DERW = Z.dets().filter((k) => Z.det(k).tipo === "der");
    const sorteia = (pool, n, fixo, p) => { if (p) return fixo.slice(); const o = []; while (o.length < n) { const w = F.escolha(pool); if (!o.includes(w)) o.push(w); } return o; };
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const k = p ? "acc" : F.escolha(CASOS), i = p ? 0 : F.escolha([0, 1, 2, 3]), f = Z.detForma("der", k, i);
        return { enun: R`<p>Qual é a forma do artigo definido no <b>${CN(k)} ${COLN[i]}</b>?</p>`, fig: cart(CN(k) + " · " + COLN[i], "uma casa da tabela de der"), ...altForma("der", f, p), resp: f, dicas: [R`<p>A linha é o caso; a coluna é o gênero (ou o plural).</p>`, R`<p>A linha do ${CN(k)} inteira: ${DE.DET.der.t[k].join(", ")}.</p>`], sol: R`<p>Na tabela, ${CN(k)} ${COLN[i]}: <b>${de(f)}</b>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const w = p ? "Tisch" : F.escolha(LIMPOS), k = p ? "acc" : F.escolha(["acc", "dat"]), s = sg("der", w, k);
        return { enun: R`<p>Escreva ${dd(w)} (${P(w).pt}) no <b>${CN(k)}</b> singular, com o artigo definido. As maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w), GN[P(w).g] + " · nominativo"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>Coluna do ${GN[P(w).g]}, linha do ${CN(k)}.</p>`, R`<p>O artigo é ${s.det}.</p>`], sol: R`<p>${CN(k)[0].toUpperCase() + CN(k).slice(1)} ${GN[P(w).g]}: ${de(s.det, 16)}. O substantivo, pelo dicionário: ${de(s.nome, 16)}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const f = p ? "der" : F.escolha(D6("der")), v = Z.ondeForma("der", f).length;
        return { enun: R`<p>A tabela do artigo definido tem 16 casas. Em quantas delas aparece a forma ${de(f, 17)}?</p>`, fig: cart(f, "uma forma, várias casas"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(CASOS.flatMap((k) => DE.DET.der.t[k]))} if x == "${f}"])`, dicas: [R`<p>Percorra a tabela linha por linha.</p>`, R`<p>Não esqueça a coluna do plural.</p>`], sol: R`<p>Aparece em ${lugares("der", f)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const k = p ? "dat" : F.escolha(CASOS), i = p ? 1 : F.escolha([0, 1, 2]), f = Z.detForma("ein", k, i);
        return { enun: R`<p>Qual é a forma do artigo indefinido ${de("ein", 16)} no <b>${CN(k)} ${COLN[i]}</b>?</p>`, fig: cart(CN(k) + " · " + COLN[i], "uma casa da tabela de ein"), ...altForma("ein", f, p), resp: f, dicas: [R`<p>ein mais a terminação daquela casa. Em três casas não há terminação.</p>`, R`<p>A terminação dessa casa: ${termEin[k][i] || "nenhuma"}.</p>`], sol: R`<p>${CN(k)[0].toUpperCase() + CN(k).slice(1)} ${COLN[i]}: ${termEin[k][i] ? "ein + " + termEin[k][i] : "sem terminação"} → <b>${de(f)}</b>.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const w = p ? "Buch" : F.escolha(COMPL.filter((x) => P(x).pl[0] !== x)), pl = P(w).pl[0], certa = pl + ", sem artigo nenhum.", a5 = SIM.alt5(certa, ["eine " + pl + ".", "einen " + pl + ".", "ein " + pl + ".", "eines " + pl + "."], p);
        return { enun: R`<p>${de(sg("ein", w, "nom").txt, 17)} quer dizer "um(a) ${P(w).pt.split(/[,;(]/)[0].trim()}", sem dizer qual. Como fica a mesma ideia no plural (nominativo)?</p>`, fig: cart(sg("ein", w, "nom").txt, "e no plural?"), ...a5, resp: pl + " (sem artigo)", dicas: [R`<p>Olhe a coluna do plural na tabela de ein.</p>`, R`<p>A fonte: o artigo indefinido do plural é nulo.</p>`], sol: R`<p>A tabela de ein não tem plural: ${fonte("art_ein_sem_plural")} Fica só <b>${de(pl)}</b>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const w = p ? "Buch" : F.escolha(COMPL), k = p ? "nom" : F.escolha(["nom", "acc"]), s = sg("kein", w, k, "pl");
        return { enun: R`<p>Escreva "nenhum(a) ${P(w).pt.split(/[,;(]/)[0].trim()}" no plural, no <b>${CN(k)}</b>: ${de("kein", 16)} na forma certa mais o plural de ${dd(w)}, que é ${de(P(w).pl[0], 16)}.</p>`, fig: cart("kein + " + P(w).pl[0], CN(k) + " plural"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "kein e substantivo" }, resp: s.txt, dicas: [R`<p>kein tem plural, e as terminações são as do tipo de ein.</p>`, R`<p>Linha do ${CN(k)}, coluna do plural: terminação ${termEin[k][3]}.</p>`], sol: R`<p>${CN(k)[0].toUpperCase() + CN(k).slice(1)} plural de kein: ${de(s.det, 16)}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const id = p ? "dieser" : F.escolha(["der", "kein", "dieser", "mein", "jener"]), v = D6(id).length;
        return { enun: R`<p>A tabela de ${de(id, 17)} (${Z.det(id).pt}) tem 16 casas. Quantas formas <b>diferentes</b> há nela?</p>`, fig: cart(id, "16 casas, quantas formas?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len(${JSON.stringify(D6(id))})`, dicas: [R`<p>Monte a tabela (radical mais terminação, ou a do artigo definido) e risque as repetidas.</p>`, R`<p>As terminações diferentes do tipo de der são -er, -e, -es, -en, -em; nas do tipo de ein há também a casa sem terminação.</p>`], sol: R`<p>As formas: ${D6(id).map((f) => de(f, 16)).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const id = p ? "dieser" : F.escolha(DERW), k = p ? "dat" : F.escolha(CASOS), i = p ? 2 : F.escolha([0, 1, 2, 3]), f = Z.detForma(id, k, i), a5 = SIM.alt5(f + ".", D6(id).filter((x) => x !== f).map((x) => x + "."), p);
        return { enun: R`<p>${de(id, 17)} (${Z.det(id).pt}) leva as terminações do tipo de der. Qual é a forma dele no <b>${CN(k)} ${COLN[i]}</b>?</p>`, fig: cart(Z.detRadical(id) + "- + ?", CN(k) + " · " + COLN[i]), ...a5, resp: f, dicas: [R`<p>Radical ${Z.detRadical(id)}- mais a terminação da casa.</p>`, R`<p>A terminação da casa é ${T.termDer[k][i]}, a mesma letra final do artigo definido ali (${Z.detForma("der", k, i)}).</p>`], sol: R`<p>${Z.detRadical(id)}- + ${T.termDer[k][i]} = <b>${de(f)}</b>.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const w = p ? "Vater" : F.escolha(LIMPOS), id = p ? "mein" : F.escolha(["mein", "dein", "sein", "unser"]), k = p ? "dat" : F.escolha(["acc", "dat"]), s = sg(id, w, k);
        return { enun: R`<p>Escreva ${de(id, 16)} (${Z.det(id).pt}) com ${dd(w)} (${P(w).pt}) no <b>${CN(k)}</b> singular. As maiúsculas contam.</p>`, fig: cart(id + " + " + w, CN(k) + " · " + GN[P(w).g]), txt: { v: s.txt, teclado: "de", caixa: true, rot: "possessivo e substantivo" }, resp: s.txt, dicas: [R`<p>Os possessivos levam as terminações do tipo de ein.</p>`, R`<p>Terminação da casa: ${termEin[k][col(w)] || "nenhuma"}.</p>`], sol: R`<p>${id} ${termEin[k][col(w)] ? "+ " + termEin[k][col(w)] : "sem terminação"} = ${de(s.det, 16)}; o substantivo, pelo dicionário: ${de(s.nome, 16)}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const certa = "Nominativo masculino, nominativo neutro e acusativo neutro.", a = Z.emb([certa, "Nominativo masculino, acusativo masculino e nominativo neutro.", "Só no nominativo masculino.", "Nominativo e acusativo dos três gêneros.", "Em todas as casas do neutro."], p ? Z.rng(3) : Math.random);
        return { enun: R`<p>Em quais casas ${de("kein", 16)}, ${de("mein", 16)} e as outras palavras do tipo de ein ficam <b>sem terminação</b>?</p>`, fig: cart("kein · mein · dein", "onde não há terminação?"), alts: a, certa: "ABCDE"[a.indexOf(certa)], resp: certa, dicas: [R`<p>São as três casas em que ein aparece puro na tabela.</p>`, R`<p>O acusativo masculino tem terminação: einen.</p>`], sol: R`<p>${fonte("art_quase_igual")} São essas três casas: nelas ${de("kein", 16)} fica ${de("kein", 16)}; nas outras casas há terminação.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const f = p ? "der" : F.escolha(["der", "die", "den", "dem", "des", "das"]), tem = Z.ondeForma("der", f), fora = Z.detCasas("der").filter((c) => c.f !== f), ruim = p ? fora.find((c) => c.caso === "acc" && c.col === 0) : F.escolha(fora), nomeC = (c) => Z.casaTxt(c)[0].toUpperCase() + Z.casaTxt(c).slice(1) + ".";
          const ops = Z.emb(tem.slice(0, 3).map(nomeC).concat([nomeC(ruim)]), p ? Z.rng(5) : Math.random);
        return { enun: R`<p>A forma ${de(f, 17)} do artigo definido aparece em mais de uma casa da tabela. Qual das casas abaixo <b>não</b> é uma delas?</p>`, fig: cart(f, "em que casas ela NÃO está?"), alts: ops, certa: "ABCD"[ops.indexOf(nomeC(ruim))], resp: nomeC(ruim), dicas: [R`<p>Liste as casas em que a forma aparece.</p>`, R`<p>São ${tem.length}: ${lugares("der", f)}.</p>`], sol: R`<p>${de(f, 16)} aparece em: ${lugares("der", f)}. Em ${Z.casaTxt(ruim)} a forma é ${de(ruim.f, 16)}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const pool = LIMPOS.filter((w) => P(w).g !== "f" && Z.formaCaso(w, "gen", "sg").f !== w), w = p ? "Haus" : F.escolha(pool), s = sg("der", w, "gen");
        return { enun: R`<p>O dicionário cita ${dd(w)} (${P(w).pt}) com o genitivo ${de(s.nome, 16)}. Escreva o genitivo singular com o artigo definido. As maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w) + "  →  genitivo", "o substantivo também muda"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>O artigo do genitivo ${GN[P(w).g]} termina em -s.</p>`, R`<p>O substantivo fica como o dicionário dá: ${s.nome}.</p>`], sol: R`<p>Genitivo ${GN[P(w).g]}: ${de("des", 16)}. O substantivo, na tabela do dicionário: ${de(s.nome, 16)}. Fica <b>${de(s.txt)}</b>. No banco, ${mudaGen} de ${ND.length} substantivos mudam de forma no genitivo singular.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Físico", gerar: (p) => { const w = p ? "Tisch" : F.escolha(porG("m")), id = p ? "der" : F.escolha(["der", "ein", "kein", "dieser"]), k = p ? "acc" : F.escolha(CASOS), s = sg(id, w, k);
        return { enun: R`<p>${dd(w)} (${P(w).pt}) é masculino. Num texto aparece ${de(s.txt, 17)}, no singular. Em que caso está?</p>`, fig: cart(s.txt, "masculino singular: que caso?"), alts: CASOS_ALT, certa: casoLetra(k), resp: CN(k), dicas: [R`<p>No masculino singular as quatro casas têm formas diferentes.</p>`, R`<p>A linha do masculino em ${id}: ${CASOS.map((c) => Z.detForma(id, c, 0)).join(", ")}.</p>`], sol: R`<p>Na coluna do masculino de ${de(id, 16)}, a forma ${de(s.det, 16)} só aparece no <b>${CN(k)}</b>.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Físico", gerar: (p) => { const q5 = sorteia(EINW.concat(DERW), 5, ["kein", "dieser", "mein", "welcher", "unser"], p), v = q5.filter((k) => Z.det(k).tipo === "ein").length;
        return { enun: R`<p>Quantas destas cinco palavras levam as terminações do tipo de <b>ein</b> (e não as do tipo de der)?</p>`, fig: cart(q5.join("  ·  "), "tipo de der ou tipo de ein?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(q5.map((k) => Z.det(k).tipo))} if x == "ein"])`, dicas: [R`<p>Tipo de ein: kein e os possessivos. Tipo de der: as que terminam em -er no nominativo masculino.</p>`, R`<p>Possessivos: mein, dein, sein, ihr, unser, euer.</p>`], sol: R`<p>Do tipo de ein: ${q5.filter((k) => Z.det(k).tipo === "ein").map((k) => de(k, 16)).join(", ") || "nenhuma"}. Do tipo de der: ${q5.filter((k) => Z.det(k).tipo === "der").map((k) => de(k, 16)).join(", ") || "nenhuma"}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Físico", gerar: (p) => { const w = p ? "Kind" : F.escolha(LIMPOS), id = p ? "dieser" : F.escolha(DERW), k = p ? "dat" : F.escolha(["acc", "dat"]), s = sg(id, w, k);
        return { enun: R`<p>Escreva ${de(id, 16)} (${Z.det(id).pt}) com ${dd(w)} (${P(w).pt}) no <b>${CN(k)}</b> singular. As maiúsculas contam.</p>`, fig: cart(Z.detRadical(id) + "- + " + w, CN(k) + " · " + GN[P(w).g]), txt: { v: s.txt, teclado: "de", caixa: true, rot: "determinante e substantivo" }, resp: s.txt, dicas: [R`<p>A terminação é a letra final do artigo definido na mesma casa.</p>`, R`<p>O artigo definido ali é ${Z.detForma("der", k, col(w))}; a terminação, ${T.termDer[k][col(w)]}.</p>`], sol: R`<p>${Z.detRadical(id)}- + ${T.termDer[k][col(w)]} = ${de(s.det, 16)}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const w = p ? "Frau" : F.escolha(porG("f")), id = p ? "der" : F.escolha(["der", "ein", "kein", "mein"]), par = p ? 1 : F.escolha([0, 1]), k = par ? "dat" : "nom", s = sg(id, w, k), ops = ["Nominativo ou acusativo.", "Dativo ou genitivo.", "Só nominativo.", "Só dativo."];
        return { enun: R`<p>${dd(w)} (${P(w).pt}) é feminino. Num texto aparece ${de(s.txt, 17)}, no singular. Em que caso pode estar?</p>`, fig: cart(s.txt, "feminino singular: que caso?"), alts: ops, certa: par ? "B" : "A", resp: ops[par], dicas: [R`<p>No feminino singular, as quatro casas só têm duas formas.</p>`, R`<p>A coluna do feminino em ${id}: ${CASOS.map((c) => Z.detForma(id, c, 1)).join(", ")}.</p>`], sol: R`<p>Na coluna do feminino de ${de(id, 16)}: ${CASOS.map((c) => `${CN(c)} ${de(Z.detForma(id, c, 1), 15)}`).join(", ")}. A forma ${de(s.det, 16)} serve a dois casos, e o substantivo feminino não muda no singular: só a frase em volta decide.</p>` }; } }),
    ];

    const CH = "Herr", ch = (id, num) => CASOS.map((k) => { const s = sg(id, CH, k, num); return `${CN(k)} ${s ? de(s.aceitas.join(" ou "), 15) : "—"}`; }).join("; ");
    const chefao = F.chefao({
      titulo: "Um substantivo, dezesseis casas",
      enun: R`<p>O dicionário dá ${dd(CH)} (${P(CH).pt}), um masculino que <b>também muda de forma</b>: a tabela dele traz ${de(Z.formaCaso(CH, "acc", "sg").f, 16)} em todos os casos do singular menos o nominativo, e ${de(P(CH).pl[0], 16)} no plural. (a) Escreva as oito formas com o artigo definido (quatro casos, singular e plural). (b) Faça o mesmo com ${de("kein", 16)}. (c) Com ${de("ein", 16)}, quais das oito não existem? (d) Em (a), que formas do artigo aparecem duas vezes, e em que casas? (e) Só pelo artigo e pelo substantivo, ${de("den " + Z.formaCaso(CH, "acc", "sg").f, 16)} e ${de("den " + Z.formaCaso(CH, "dat", "pl").f, 16)} podem estar em que casos? (f) Monte as tabelas de ${de("unser", 16)} e de ${de("euer", 16)} com "radical mais terminação" e diga onde o dicionário discorda.</p>`,
      fig: cart("der Herr  ·  kein Herr  ·  ein Herr", "quatro casos, singular e plural"),
      dicas: [R`<p>(a) O artigo vem da coluna do masculino (singular) e da coluna do plural; o substantivo vem da tabela do dicionário.</p>`, R`<p>(c) Olhe a coluna do plural de ein.</p>`, R`<p>(f) Use o laboratório "Radical mais terminação, contra o dicionário".</p>`],
      sol: R`<p><b>(a)</b> Singular: ${ch("der", "sg")}. Plural: ${ch("der", "pl")}.</p>
        <p><b>(b)</b> Singular: ${ch("kein", "sg")}. Plural: ${ch("kein", "pl")}.</p>
        <p><b>(c)</b> As quatro do plural: ${fonte("art_ein_sem_plural")}</p>
        <p><b>(d)</b> ${de("den", 16)}: ${Z.ondeForma("der", "den").filter((c) => c.col === 0 || c.col === 3).map(Z.casaTxt).join(" e ")}. ${de("der", 16)}: ${Z.ondeForma("der", "der").filter((c) => c.col === 0 || c.col === 3).map(Z.casaTxt).join(" e ")}. ${de("die", 16)}: ${Z.ondeForma("der", "die").filter((c) => c.col === 3).map(Z.casaTxt).join(" e ")}.</p>
        <p><b>(e)</b> ${de("den", 16)} é acusativo masculino ou dativo plural. Nesta palavra a forma do substantivo não desempata sozinha quando singular e plural coincidem: o dicionário dá, no singular, ${Z.formaCaso(CH, "acc", "sg").todas.map((f) => de(f, 15)).join(" ou ")}, e no dativo plural, ${Z.formaCaso(CH, "dat", "pl").todas.map((f) => de(f, 15)).join(" ou ")}. Com a primeira forma de cada casa: ${de("den " + Z.formaCaso(CH, "acc", "sg").f, 16)} é acusativo singular e ${de("den " + Z.formaCaso(CH, "dat", "pl").f, 16)} é dativo plural.</p>
        <p><b>(f)</b> ${de("unser", 16)}: a regra acerta ${pd("unser").ok} de ${pd("unser").n} casas. ${de("euer", 16)}: ${pd("euer").ok} de ${pd("euer").n} pela primeira forma do dicionário, que encurta o radical (${pd("euer").falhas.slice(0, 3).map((x) => `${de(x.dic, 15)} e não ${de(x.regra, 15)}`).join("; ")}…). A fonte: ${fonte("art_euer")} O dicionário dá a forma comprida como variante nessas casas.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <div class="q">Se ${de("der", 22)} é o artigo masculino, o que ele está fazendo em ${de("der Frau", 22)}?</div>
        <p>Está em outro <b>caso</b>. O artigo alemão muda com três coisas ao mesmo tempo: o gênero do substantivo, o número e o papel dele na frase. São 16 casas numa tabela, e só 6 formas para preenchê-las; por isso a mesma forma aparece em mais de um lugar. ${de("der", 16)} está em ${Z.ondeForma("der", "der").length} casas: ${lugares("der", "der")}. Este tema é a tabela: a do artigo definido, a do indefinido e as das palavras que copiam uma ou outra.</p></div>
        ${F.chute({ q: "ein Buch é \"um livro\". Para dizer \"livros\", no plural e sem dizer quais, o alemão usa...", ops: ["eine Bücher", "einen Bücher", "Bücher, sem artigo nenhum", "ein Bücher"], certa: 2, exp: "O artigo indefinido não tem plural: a coluna do plural da tabela de ein é vazia. Fica só Bücher. Para negar, existe keine Bücher." })}`),

      F.secao("laboratorio", "Laboratório: a tabela de cada artigo", R`<p>Escolha a palavra e clique numa casa: o laboratório acende as outras casas que têm a mesma forma. Depois ligue "esconder e lembrar" e tente dizer cada casa antes de clicar.</p><div id="lab-arttab"></div>`),

      F.secao("tres", "Do que o artigo depende", R`
        <p>${fonte("art_dependem")} A fonte resume para que isso serve: ${fonte("art_formas")}</p>
        <p>${fonte("art_quatro_casos")} E o plural: ${fonte("art_plural_quarto")} Por isso a tabela tem quatro linhas (os casos) e quatro colunas (os três gêneros e o plural). Outra frase da fonte diz o mesmo: ${fonte("art_plural_igual")}</p>
        ${F.caixa("ideia", R`<p>Neste tema os casos são só os <b>nomes das linhas</b>. Quando a frase pede cada um (quem faz, quem recebe, de quem é) é assunto dos temas ${F.ret("alemao/DG04")}, ${F.ret("alemao/DG05")} e ${F.ret("alemao/DG06")}. Aqui o trabalho é saber a tabela de cor, nos dois sentidos: da casa para a forma e da forma para as casas possíveis.</p>`, "O que este tema faz e o que deixa para depois")}`),

      F.secao("definido", "O artigo definido", R`
        <p>${fonte("art_def_the")}</p>
        ${F.fig(figDef, "As 16 casas do artigo definido (tabela do dicionário, igual à das duas páginas da fonte).")}
        ${F.formula(R`\text{der, die, das, die} \quad\big|\quad \text{den, die, das, die} \quad\big|\quad \text{dem, der, dem, den} \quad\big|\quad \text{des, der, des, der}`, "Artigo definido: nominativo | acusativo | dativo | genitivo (masculino, feminino, neutro, plural)")}
        ${F.demo("Fato 1: 16 casas, 6 formas", R`<p><b>Afirmação.</b> A tabela do artigo definido tem 16 casas e só ${D6("der").length} formas diferentes.</p>
          <p><b>Contando.</b> ${D6("der").map((f) => `${de(f, 16)}: ${Z.ondeForma("der", f).length} ${Z.ondeForma("der", f).length === 1 ? "casa" : "casas"} (${lugares("der", f)})`).join(". ")}.</p>
          <p><b>O que se tira disso.</b> (i) Feminino e plural: nominativo = acusativo (${de("die", 16)}). (ii) Neutro: nominativo = acusativo (${de("das", 16)}). Só o masculino separa o nominativo (${de("der", 16)}) do acusativo (${de("den", 16)}). (iii) Masculino e neutro são iguais no dativo (${de("dem", 16)}) e no genitivo (${de("des", 16)}). (iv) No feminino, dativo = genitivo (${de("der", 16)}).</p>
          <p><b>Por que importa.</b> Lendo, o artigo raramente diz o caso sozinho: ${de("der", 16)} diante de um feminino pode ser dativo ou genitivo. O substantivo e o resto da frase desempatam.</p>`)}
        ${F.fig(figDer4, "As quatro casas em que a forma é der.")}
        <p>A mesma tabela aparece no dicionário dentro de cada verbete de substantivo, com o artigo ao lado da palavra. O gerador do site conferiu: em ${cz.casas} casas das tabelas de ${cz.nomes} substantivos, o artigo escrito é o da tabela acima. Três delas, uma de cada gênero (a combinação artigo + substantivo é montada pelo site com as duas tabelas):</p>
        ${["m", "f", "n"].map((g) => tabNome(exNome[g])).join("")}
        ${F.caixa("pegadinha", R`<p>Às vezes o <b>substantivo</b> também muda. Nas três tabelas acima: ${de(sg("der", "Tisch", "gen").txt, 16)}, ${de(sg("der", "Buch", "gen").txt, 16)} (o genitivo masculino e neutro costuma ganhar -s ou -es), e no dativo plural ${de(sg("der", "Tisch", "dat", "pl").txt, 16)}, ${de(sg("der", "Buch", "dat", "pl").txt, 16)}. No banco, ${mudaGen} de ${ND.length} substantivos mudam no genitivo singular e ${mudaAcc} mudam já no acusativo singular. Por isso os laboratórios tiram a forma do substantivo do dicionário, não de regra; as regras ficam para os temas dos casos.</p>`)}`),

      F.secao("indefinido", "O artigo indefinido e kein", R`
        <p>${fonte("art_indef_a")} ${fonte("art_ein_numeral")}</p>
        ${F.fig(figEin, "ein: três colunas. A do plural é vazia.")}
        <p>${fonte("art_ein_sem_plural")} A outra página da fonte acrescenta o que se usa no lugar: ${fonte("art_einige")}</p>
        ${F.fig(figKein, "kein tem as mesmas terminações de ein, e tem plural. Em verde, as três casas sem terminação.")}
        ${F.formula(R`\text{ein Buch} \;\to\; \text{Bücher} \qquad\qquad \text{kein Buch} \;\to\; \text{keine Bücher}`, "ein não tem plural; kein tem")}
        ${F.caixa("fisico", R`<p>Não são duas tabelas para decorar: é uma, com três furos. Ponha a do artigo definido ao lado da de ein e compare a última letra de cada casa: de<b>m</b> e eine<b>m</b>, de<b>n</b> e eine<b>n</b>, de<b>s</b> e eine<b>s</b>, de<b>r</b> e eine<b>r</b>. Só em três casas ein fica sem terminação. A fonte diz isso assim: ${fonte("art_quase_igual")}</p>`, "Pense como quem aprende língua")}`),

      F.secao("tipos", "As palavras que copiam der e as que copiam ein", R`
        <p>${fonte("art_der_palavras")} As terminações desse tipo:</p>
        ${F.fig(figTermDer, "Tipo de der: toda casa tem terminação.")}
        <p>${fonte("art_ein_palavras")} A lista, na outra página: ${fonte("art_possessivos")}. As terminações desse tipo:</p>
        ${F.fig(figTermEin, "Tipo de ein: em verde, as três casas sem terminação.")}
        ${F.demo("Regra: radical mais terminação (e quanto ela acerta)", R`<p><b>Afirmação.</b> Uma palavra do tipo de der se monta tirando o -er e pondo a terminação da casa; uma do tipo de ein, pondo a terminação na palavra inteira.</p>
          <p><b>Com exemplos primeiro.</b> (i) ${de("dieser", 16)}, dativo neutro: dies- + -em = ${de(Z.detForma("dieser", "dat", 2), 16)}. (ii) ${de("welcher", 16)}, acusativo masculino: welch- + -en = ${de(Z.detForma("welcher", "acc", 0), 16)}. (iii) ${de("mein", 16)}, genitivo feminino: mein + -er = ${de(Z.detForma("mein", "gen", 1), 16)}. (iv) ${de("kein", 16)}, nominativo neutro: sem terminação, ${de(Z.detForma("kein", "nom", 2), 16)}.</p>
          <p><b>Medindo.</b> O site monta as tabelas pela regra e compara, casa por casa, com a tabela de cada verbete do dicionário:</p>${tabPlacar}
          <p><b>Onde falha.</b> No total, ${tot.ok} de ${tot.n} casas. O artigo definido não é "d" mais terminação: daria "de" e "des" onde a tabela tem ${de("die", 16)} e ${de("das", 16)} (${pd("der").n - pd("der").ok} casas). E ${de("euer", 16)}: ${fonte("art_euer")}</p>`)}
        <p>Duas tabelas da fonte, por extenso. ${de("dieser", 16)} e ${de("jeder", 16)} (este último só tem singular; no plural a fonte põe ${de("alle", 16)}, "todos"):</p>
        ${tabHtml(T.dieser, "dieser")}${tabHtml(T.jeder, "jeder / alle")}
        <div id="lab-artregra"></div>
        ${F.caixa("olimpiada", R`<p>Em texto de ciências, o artigo é a pista mais barata para achar o caso de um substantivo, e com ele o papel da palavra na frase. O treino que rende é o inverso do da tabela: ver ${de("dem", 16)} e pensar na hora "dativo, masculino ou neutro"; ver ${de("des", 16)} e pensar "genitivo, masculino ou neutro"; ver ${de("den", 16)} e pensar "acusativo masculino ou dativo plural". O laboratório da tabela faz isso: clique na forma e veja as casas.</p>`)}
        ${F.caixa("ponte", R`<p>A fonte chama o alemão de língua fusional: uma terminação só carrega caso, gênero e número de uma vez (a de ${de("dem", 16)} diz "dativo, singular, masculino ou neutro"). E há um detalhe que este tema só cita: ${fonte("art_contracao")} As contrações entram com as preposições, no tema ${F.ret("alemao/DG14")}.</p>`)}`),

      F.secao("treino", "Treino: a forma certa do artigo", R`<p>Uma palavra do banco, um caso e um artigo: escolha a forma. O gênero é o do dicionário.</p><div id="lab-artquiz"></div>
        <p>Agora escrevendo as duas palavras:</p><div id="lab-artescreve"></div>`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O artigo definido por caso, e os dois tipos de palavras que seguem o mesmo desenho.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-arttab"); e.outerHTML = F.lab("A tabela de cada artigo", "lab-arttab"); SIM.deArtTabela(document.getElementById("lab-arttab"), F);
    e = document.getElementById("lab-artregra"); e.outerHTML = F.lab("Radical mais terminação, contra o dicionário", "lab-artregra"); SIM.deArtRegra(document.getElementById("lab-artregra"), F);
    e = document.getElementById("lab-artquiz"); e.outerHTML = F.lab("Qual é a forma do artigo?", "lab-artquiz"); SIM.deArtQuiz(document.getElementById("lab-artquiz"), F);
    e = document.getElementById("lab-artescreve"); e.outerHTML = F.lab("Escreva o artigo e o substantivo", "lab-artescreve"); SIM.deArtEscreve(document.getElementById("lab-artescreve"), F);
  },
});
