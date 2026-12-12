/* Alemão DG14 · Preposições com acusativo, dativo e as de dois casos.
   Nada de memória. Da Wikipedia em inglês: "Accusative case" (as seis preposições só de acusativo, as nove de dois casos e a frase sobre
   movimento × lugar), "Dative case" (as dez do dativo, a lista de dois casos com entlang, "location × direction", a frase de zum, as
   quatro do genitivo que a fala usa com dativo) e "Contraction (grammar)" (a frase sobre vom, zum, ans). Do Wiktionary em inglês: o verbete
   de cada preposição (a marca "[with …]" de cada entrada, de preposição e de posposição, as definições e os exemplos), o verbete de cada
   contração (a definição "contraction of … + …"), os de wo, wohin, woher, e as frases de exemplo de dezenas de verbetes.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.PREPS (GERADO). O gerador só grava se as seis do acusativo tiverem só a marca
   de acusativo, se as nove de dois casos tiverem as duas marcas, se cada contração apontar um caso só pelo cruzamento com a tabela do
   artigo, e se, em cada frase, o complemento marcado for, pelas tabelas, uma forma do caso dito (e de nenhum outro caso que a preposição aceite).
   Medido na hora (números do dia da escrita no PROGRESSO.md): listas da Wikipedia × marcas do dicionário; contrações por caso e a regra
   de letras "preposição + última letra do artigo"; dativo × acusativo nos trechos de dois casos; os pares com a mesma preposição e o mesmo substantivo.
   O que é do site e é dito na tela: as traduções; a regra de letras das contrações; ligar wo ao dativo e wohin ao acusativo (junta a frase
   da Wikipedia com as definições do dicionário); os sintagmas montados para escrever.
   O que as fontes NÃO dão e o tema não inventa: quando a contração é obrigatória e quando não se faz; listas de verbos de lugar e de
   direção; regra para as de dois casos fora do sentido de espaço (auf meinen Brief antworten: o caso vem do verbete do verbo, DG15).
   As fontes divergem em dois pontos, e o tema mostra: entlang (Wikipedia: dois casos; dicionário: genitivo ou dativo, e acusativo só
   como posposição) e o registro das contrações (Wikipedia: "informal, spoken"; dicionário: só durchs é marcada como coloquial).
   Fora do tema: verbos com preposição fixa e darauf/worauf (DG15), as preposições do genitivo em detalhe (DG06).
   node tests/tlabsDE.js DG14 refaz as contas por outro caminho. */
F.registrar("alemao/DG14", {
  retoma: ["DG04", "DG05", "DG06"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, PP = DE.PREPS;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const Mai = (s) => s[0].toUpperCase() + s.slice(1), cn = Z.casoNome;
    const FS = Z.ppFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.ppFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const lista = (ws, t = 15) => ws.map((w) => de(w, t)).join(", ");
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 400 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const pg = Z.placarPpGrupos(), pc = Z.placarPpContr(), pf = Z.placarPpFrases(), PARES = Z.ppPares(), CT = Z.ppContr();
    const ITENS = Z.ppItens(), DETS = Z.ppItens((q) => q.tipo === "det" && Z.ppOpcoes(q).length > 2), CONTS = Z.ppItens((q) => q.tipo === "contr"), DUAS = Z.ppItens((q) => q.grupo === "duas");
    const item = (t, j = 0) => ITENS.find((x) => x.f.f === t && x.j === j);
    const some = (it) => `<span lang="de" style="font-size:19px;font-weight:600">${it.f.f.slice(0, it.q.i)}<span style="color:var(--materia)">____</span>${it.f.f.slice(it.q.i + it.q.t.length)}</span>`;
    const G4 = ["acc", "dat", "duas", "gen"], G_ALT = ["Sempre o acusativo.", "Sempre o dativo.", "Acusativo ou dativo, conforme o sentido.", "O genitivo na língua formal (e o dativo na fala)."];
    const C_ALT = ["Acusativo.", "Dativo.", "Genitivo.", "Nominativo."], cIdx = (c) => ["acc", "dat", "gen", "nom"].indexOf(c);
    const NS = Z.ppNomesTreino(), PFIX = Z.ppPrepsTreino().filter((p) => Z.pp(p).grupo !== "duas" && p !== "außer"), PDUAS = Z.ppDoGrupo("duas");
    const art = (w, caso) => Z.sintagma("der", w, caso, "sg").det, gen = (w) => Z.GEN[Z.pal(w).g];
    const entl = Z.pp("entlang"), exPos = entl.dic.find((d) => d.pos).ex[0];

    /* ---- tabelas ---- */
    const linhaG = (g, nota) => `<tr><th>${Z.ppGrupoNome(g)}</th><td>${Z.ppDoGrupo(g).map((p) => `${de(p, 16)} <span style="color:var(--ink2)">${Z.pp(p).pt}</span>`).join("; ")}</td><td>${nota}</td></tr>`;
    const tabGrupos = `<table class="tb"><thead><tr><th>grupo</th><th>preposições (tradução do site)</th><th>de onde vem a lista</th></tr></thead><tbody>${linhaG("acc", "Wikipedia, \"Accusative case\"")}${linhaG("dat", "Wikipedia, \"Dative case\"")}${linhaG("duas", "as duas páginas")}${linhaG("gen", "Wikipedia, \"Dative case\"")}</tbody></table>`;
    const tabContr = `<table class="tb" style="text-align:center"><thead><tr><th>contração</th><th>=</th><th>caso do artigo</th><th>definição do verbete</th></tr></thead><tbody>${CT.map((c) => `<tr><th lang="de" style="font-size:17px">${c.c}</th><td lang="de">${c.prep} + ${c.art}</td><td>${cn(c.caso)}, ${c.cols.map((k) => Z.COLS[k][1]).join(" e ")}</td><td lang="en" style="text-align:left;color:var(--ink2)">${c.def.length > 70 ? c.def.slice(0, c.def.lastIndexOf(" ", 70)) + " …" : c.def}</td></tr>`).join("")}</tbody></table>`;
    const tabPares = `<table class="tb"><thead><tr><th>lugar: dativo</th><th>direção: acusativo</th></tr></thead><tbody>${PARES.map((p) => `<tr><td>${fm(p.dat.f, 16, { so: p.dat.j })}<br><span style="color:var(--ink2)">${p.dat.f.pt}</span></td><td>${fm(p.acc.f, 16, { so: p.acc.j })}<br><span style="color:var(--ink2)">${p.acc.f.pt}</span></td></tr>`).join("")}</tbody></table>`;
    const tabFrases = (its) => `<table class="tb"><thead><tr><th>frase da fonte</th><th>tradução do site</th><th>trecho</th></tr></thead><tbody>${its.map((it) => `<tr><td>${fm(it.f, 16, { so: it.j })}</td><td>${it.f.pt}</td><td>${cn(it.q.caso)}</td></tr>`).join("")}</tbody></table>`;
    const tabWo = `<table class="tb" style="text-align:center"><thead><tr><th>pergunta</th><th>definição do verbete</th><th>tradução do site</th><th>exemplo do verbete</th></tr></thead><tbody>${PP.wos.map((w) => `<tr><th lang="de" style="font-size:17px">${w.w}</th><td lang="en">${w.en}</td><td>${w.pt}</td><td>${w.ex.length ? `<span lang="de" style="font-weight:600">${w.ex[0][0]}</span> <span lang="en" style="color:var(--ink2)">${w.ex[0][1]}</span>` : ""}</td></tr>`).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "preposições", sub: "que caso?", ramos: [
      { nome: "acusativo", sub: "sempre", folhas: [{ rot: "", forma: "durch, für" }, { rot: "", forma: "gegen, ohne" }, { rot: "", forma: "um, bis" }] },
      { nome: "dativo", sub: "sempre", folhas: [{ rot: "", forma: "aus, bei, mit" }, { rot: "", forma: "nach, seit" }, { rot: "", forma: "von, zu" }] },
      { nome: "dois casos", sub: "lugar × direção", folhas: [{ rot: "", forma: "an, auf, in" }, { rot: "", forma: "über, unter" }, { rot: "", forma: "vor, hinter" }, { rot: "", forma: "neben" }] },
      { nome: "contrações", sub: "prep. + artigo", folhas: [{ rot: "", forma: "im, am, vom" }, { rot: "", forma: "zum, zur" }, { rot: "", forma: "ins, ans, aufs" }] },
      { nome: "perguntas", sub: "do dicionário", folhas: [{ rot: "", forma: "wo?" }, { rot: "", forma: "wohin?" }, { rot: "", forma: "woher?" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Da lista ao trecho, e do trecho à lista",
      casos: [
        { nome: "Fácil: preposição de um caso só", gerar: (p) => { const pr = p ? "mit" : F.escolha(PFIX), w = p ? "Hund" : F.escolha(NS), x = Z.pp(pr), caso = x.casos[0], s = Z.ppSintagma(pr, w, caso);
          return { enun: R`<p>Monte o trecho com ${de(pr, 18)} (${x.pt}) e ${de(Z.derDieDas(w), 18)} (${Z.pal(w).pt}), com o artigo definido.</p>`, fig: cart(pr + " + " + Z.derDieDas(w), "que caso?"),
            passos: [R`<p>(i) Na lista da Wikipedia, ${de(pr, 15)} está no grupo "${Z.ppGrupoNome(x.grupo)}"; a marca do verbete é <span lang="en">[with ${x.dic[0].marca}]</span>. O caso é o ${cn(caso)}.</p>`, R`<p>(ii) ${de(w, 15)} é ${gen(w)}. Na tabela do artigo, ${cn(caso)} ${gen(w)}: ${de(s.art, 16)}.</p>`, R`<p>(iii) O substantivo, na tabela do verbete, nesse caso: ${de(s.nome, 16)}.</p>`, R`<p>(iv) Resultado: ${de(s.extenso, 17)}${s.contr ? R`. O dicionário tem a contração ${de(Z.ppContrDe(pr, s.art).c, 15)} = ${pr} + ${s.art}: ${de(s.contr, 17)}` : ""}. A combinação é montada pelo site com as tabelas.</p>`], resp: s.contr ? s.extenso + " ou " + s.contr : s.extenso }; } },
        { nome: "Médio: a mesma preposição, dois casos", gerar: (p) => { const P = p ? PARES[1] : F.escolha(PARES), a = P.dat, b = P.acc;
          return { enun: R`<p>Duas frases das fontes com ${de(P.prep, 17)} e ${de(P.lema, 17)}: ${de(a.f.f, 18)} e ${de(b.f.f, 18)} Em que caso está o trecho de cada uma, e o que isso diz?</p>`, fig: cart(a.q.t + " · " + b.q.t, "lugar ou direção?"),
            passos: [R`<p>(i) ${de(P.prep, 15)} está na lista das preposições de dois casos. ${fonte("pr_duas")}</p>`, R`<p>(ii) Primeira frase: ${fm(a.f, 16, { so: a.j })} ${Mai(Z.ppPorque(a.q))}. É o lugar onde a coisa está. Tradução: ${a.f.pt}</p>`, R`<p>(iii) Segunda frase: ${fm(b.f, 16, { so: b.j })} ${Mai(Z.ppPorque(b.q))}. É para onde a coisa vai. Tradução: ${b.f.pt}</p>`, R`<p>(iv) O substantivo é o mesmo; quem mostra o caso é a palavra da frente.</p>`], resp: `${a.q.t}: dativo (lugar); ${b.q.t}: acusativo (direção)` }; } },
        { nome: "Difícil: desfazer uma contração", gerar: (p) => { const it = p ? item("Morgen gehe ich zur Schule.") : F.escolha(CONTS), q = it.q, c = CT.find((x) => x.c === q.contr);
          return { enun: R`<p>Frase da fonte: ${de(it.f.f, 19)} Desfaça a contração ${de(q.tok, 17)}, diga o caso e confira com o gênero do substantivo.</p>`, fig: cart(q.tok + " = ? + ?", "desfazer"),
            passos: [R`<p>(i) A definição do verbete: <q lang="en">${c.def}</q> Então ${de(q.contr, 15)} = ${de(c.prep + " " + c.art, 16)}.</p>`, R`<p>(ii) ${de(c.art, 15)} aparece em mais de uma casa da tabela do artigo. Dos casos que o dicionário dá a ${de(c.prep, 15)} (${Z.ppCasosTxt(Z.pp(c.prep).casos)}), só no ${cn(c.caso)} existe ${de(c.art, 15)}: colunas do ${c.cols.map((k) => Z.COLS[k][1]).join(" e do ")}.</p>`, R`<p>(iii) ${de(q.lema, 15)} é ${gen(q.lema)}: confere. Por extenso: ${de(c.prep + " " + c.art + " " + q.comp, 17)}.</p>`, R`<p>(iv) Tradução: ${it.f.pt}</p>`], resp: `${q.contr} = ${c.prep} + ${c.art} (${cn(c.caso)})` }; } },
      ],
    });

    /* ---- exercícios ---- */
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const g = p ? "dat" : F.escolha(G4), pr = p ? "mit" : F.escolha(Z.ppDoGrupo(g)), k = G4.indexOf(g);
        return { enun: R`<p>Segundo as listas da Wikipedia, que caso vem depois de ${de(pr, 19)} (${Z.pp(pr).pt})?</p>`, fig: cart(pr + " + ?", "que caso?"), alts: G_ALT, certa: "ABCD"[k], resp: G_ALT[k], dicas: [R`<p>Só acusativo: ${lista(Z.ppDoGrupo("acc"), 14)}.</p>`, R`<p>Só dativo: ${lista(Z.ppDoGrupo("dat"), 14)}. Dois casos: ${lista(Z.ppDoGrupo("duas"), 14)}.</p>`], sol: R`<p>${de(pr, 16)} está no grupo "${Z.ppGrupoNome(g)}". No verbete: <span lang="en">[with ${Z.pp(pr).dic[0].marca}]</span>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const c = p ? CT.find((x) => x.c === "im") : F.escolha(CT), a5 = SIM.alt5(c.c, amostra(CT.filter((x) => x !== c).map((x) => x.c), 4), p);
        return { enun: R`<p>Que contração o dicionário dá para ${de(c.prep + " + " + c.art, 19)}?</p>`, fig: cart(c.prep + " + " + c.art + " = ?", "contração"), ...a5, resp: c.c, dicas: [R`<p>A contração começa como a preposição.</p>`, R`<p>E termina com a última letra do artigo (${c.art[c.art.length - 1]}).</p>`], sol: R`<p><b>${de(c.c, 17)}</b>. Definição do verbete: <q lang="en">${c.def}</q></p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const c = p ? CT.find((x) => x.c === "zur") : F.escolha(CT);
        return { enun: R`<p>Desfaça a contração ${de(c.c, 19)}: escreva a preposição e o artigo, separados por um espaço.</p>`, fig: cart(c.c + " = ? + ?", "desfazer"), txt: { v: [c.prep + " " + c.art], teclado: "de", rot: "preposição e artigo" }, resp: c.prep + " " + c.art, dicas: [R`<p>A preposição é ${de(c.prep, 14)}.</p>`, R`<p>O artigo está no ${cn(c.caso)} e termina em ${c.art[c.art.length - 1]}.</p>`], sol: R`<p>${de(c.c, 16)} = <b>${de(c.prep + " " + c.art, 17)}</b>. ${Mai(c.art)} é o artigo do ${cn(c.caso)} (${c.cols.map((k) => Z.COLS[k][1]).join(" e ")}).</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const it = p ? item("Wir wandern durch den Wald.") : F.escolha(ITENS), k = cIdx(it.q.caso);
        return { enun: R`<p>Frase da fonte: ${fm(it.f, 19, { so: it.j, semCor: true })} (${it.f.pt}) Em que caso está o que vem depois de ${de(it.q.tok, 16)}?</p>`, fig: cart(it.q.t, "que caso?"), alts: C_ALT, certa: "ABCD"[k], resp: C_ALT[k], dicas: [R`<p>Em que lista está ${de(it.q.prep, 14)}?</p>`, R`<p>Olhe a forma da palavra que vem logo depois da preposição${it.q.tipo === "contr" ? " (aqui o artigo está dentro da contração)" : ""}.</p>`], sol: R`<p>${cn(it.q.caso)[0].toUpperCase() + cn(it.q.caso).slice(1)}: ${Z.ppPorque(it.q)}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const ws = p ? ["für", "mit", "ohne", "in", "durch"] : amostra(amostra(Z.ppDoGrupo("acc"), 3).concat(amostra(Z.ppDoGrupo("dat"), 3), amostra(Z.ppDoGrupo("duas"), 3)), 5), fl = ws.map((w) => (Z.pp(w).grupo === "acc" ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco preposições: ${lista(ws, 17)}. Quantas delas pedem sempre o acusativo?</p>`, fig: cart("sempre acusativo?", "cinco preposições"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>${fonte("cs_acc_prep_lista")}</p>`, R`<p>As de dois casos não contam: nelas o acusativo depende do sentido.</p>`], sol: R`<p>${ws.map((w) => `${de(w, 15)}: ${Z.ppGrupoNome(Z.pp(w).grupo)}`).join("; ")}. Sempre acusativo: ${v}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const it = p ? item("Ich fahre mit dem Bus.") : F.escolha(DETS), ops = Z.ppOpcoes(it.q), k = ops.indexOf(it.q.dt);
        return { enun: R`<p>Frase da fonte, com uma palavra escondida: ${fm(it.f, 19, { so: it.j, lacuna: it.j, semCor: true })} (${it.f.pt}) ${de(it.q.lema, 16)} é ${gen(it.q.lema)}${it.q.num === "pl" ? ", aqui no plural" : ""}. Que forma de ${de(it.q.det, 16)} a fonte usa?</p>`, fig: cart(it.q.tok + " ____ " + it.q.comp.split(" ")[1], "que forma?"), alts: ops.map((x) => `<span lang="de">${x}</span>`), certa: "ABCD"[k], resp: it.q.dt, dicas: [R`<p>Primeiro o caso: em que lista está ${de(it.q.prep, 14)}?${it.q.grupo === "duas" ? " Sendo de dois casos: a frase fala de lugar ou de direção?" : ""}</p>`, R`<p>É o ${cn(it.q.caso)}. Agora a coluna do ${it.q.num === "pl" ? "plural" : gen(it.q.lema)} na tabela de ${de(it.q.det, 14)}.</p>`], sol: R`<p>${fm(it.f, 17, { so: it.j })} ${Mai(Z.ppPorque(it.q))}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const pr = p ? "mit" : F.escolha(PFIX), w = p ? "Bus" : F.escolha(NS), caso = Z.pp(pr).casos[0], s = Z.ppSintagma(pr, w, caso);
        return { enun: R`<p>Escreva o trecho com ${de(pr, 18)} (${Z.pp(pr).pt}) e ${de(Z.derDieDas(w), 18)} (${Z.pal(w).pt}), com o artigo definido no caso que a preposição pede.</p>`, fig: cart(pr + " + " + Z.derDieDas(w), "escreva o trecho"), txt: { v: s.aceitas, teclado: "de", caixa: true, rot: "o trecho" }, resp: s.extenso, dicas: [R`<p>${de(pr, 14)} pede sempre o ${cn(caso)}.</p>`, R`<p>Artigo do ${cn(caso)} ${gen(w)}: ${de(s.art, 14)}.</p>`], sol: R`<p><b>${de(s.extenso, 17)}</b>${s.contr ? R` (ou, com a contração do dicionário, ${de(s.contr, 16)})` : ""}. Combinação montada pelo site com as tabelas.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const P = p ? PARES[0] : F.escolha(PARES), inv = p ? false : Math.random() < 0.5, um = inv ? P.acc : P.dat, dois = inv ? P.dat : P.acc, alts = ["Na primeira.", "Na segunda.", "Nas duas.", "Em nenhuma."], k = inv ? 0 : 1;
        return { enun: R`<p>Duas frases das fontes. Primeira: ${fm(um.f, 18, { so: um.j, semCor: true })} Segunda: ${fm(dois.f, 18, { so: dois.j, semCor: true })} Em qual delas o trecho sublinhado indica direção (para onde)?</p>`, fig: cart(P.prep + " + " + P.lema, "lugar ou direção?"), alts, certa: "ABCD"[k], resp: alts[k], dicas: [R`<p>${fonte("pr_duas")}</p>`, R`<p>Compare a palavra logo depois de ${de(P.prep, 14)} nas duas frases: qual é a forma do acusativo?</p>`], sol: R`<p>${de(P.acc.q.t, 16)} é acusativo (${Z.ppPorque(P.acc.q)}): direção. ${de(P.dat.q.t, 16)} é dativo: lugar. Traduções: ${um.f.pt} ${dois.f.pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const pr = p ? "auf" : F.escolha(PDUAS), w = p ? "Tisch" : F.escolha(NS), caso = p ? "acc" : F.escolha(["acc", "dat"]), s = Z.ppSintagma(pr, w, caso);
        return { enun: R`<p>${de(pr, 18)} (${Z.pp(pr).pt}) é de dois casos. Escreva o trecho com ${de(Z.derDieDas(w), 18)} (${Z.pal(w).pt}) para indicar <b>${caso === "acc" ? "direção (para onde)" : "lugar (onde)"}</b>, com o artigo definido.</p>`, fig: cart(pr + " + " + Z.derDieDas(w), caso === "acc" ? "para onde?" : "onde?"), txt: { v: s.aceitas, teclado: "de", caixa: true, rot: "o trecho" }, resp: s.extenso, dicas: [R`<p>${caso === "acc" ? "É direção" : "É lugar"}: ${cn(caso)}.</p>`, R`<p>Artigo do ${cn(caso)} ${gen(w)}: ${de(s.art, 14)}.</p>`], sol: R`<p><b>${de(s.extenso, 17)}</b>${s.contr ? R` (ou, com a contração do dicionário, ${de(s.contr, 16)})` : ""}. No outro caso seria ${de(Z.ppSintagma(pr, w, caso === "acc" ? "dat" : "acc").extenso, 15)}. Combinação montada pelo site com as tabelas.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const fs = p ? ["Wir sitzen im Garten.", "Ich fahre mit dem Bus.", "Die müden Kinder gingen ins Bett.", "Er stand in der Tür.", "Der Apfel hängt am Baum."].map(fr) : amostra(amostra(FS.filter((f) => f.p.some((q) => q.tipo === "contr") && f.f.length < 45), 4).concat(amostra(FS.filter((f) => !f.p.some((q) => q.tipo === "contr") && f.f.length < 45), 4)), 5), fl = fs.map((f) => (f.p.some((q) => q.tipo === "contr") ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco frases das fontes: ${fs.map((f) => de(f.f, 16)).join(" ")} Em quantas há uma contração de preposição com artigo?</p>`, fig: cart("contração?", "cinco frases"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>As contrações deste tema: ${lista(CT.map((c) => c.c), 14)}.</p>`, R`<p>Cuidado: ${de("in", 14)} e ${de("an", 14)} sozinhas não são contrações.</p>`], sol: R`<p>${fs.map((f) => { const q = f.p.find((x) => x.tipo === "contr"); return q ? `${de(q.tok, 15)} = ${q.prep} + ${q.art}` : `${de(f.p[0].t, 15)}: sem contração`; }).join("; ")}. Total: ${v}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = p ? CT.find((x) => x.c === "beim") : F.escolha(CT), alts = ["Acusativo.", "Dativo.", "Genitivo.", "Depende da frase."], k = c.caso === "acc" ? 0 : 1;
        return { enun: R`<p>Que caso está embutido na contração ${de(c.c, 19)}?</p>`, fig: cart(c.c, "que caso?"), alts, certa: "ABCD"[k], resp: alts[k], dicas: [R`<p>Desfaça: ${de(c.c, 14)} = ${de(c.prep, 14)} + um artigo que termina em ${c.art[c.art.length - 1]}.</p>`, R`<p>O artigo é ${de(c.art, 14)}. Em que casos o dicionário usa ${de(c.prep, 14)}?</p>`], sol: R`<p>${de(c.c, 16)} = ${de(c.prep + " + " + c.art, 16)}. O dicionário dá a ${de(c.prep, 15)}: ${Z.ppCasosTxt(Z.pp(c.prep).casos)}; entre esses casos, ${de(c.art, 15)} só existe no ${cn(c.caso)} (${c.cols.map((j) => Z.COLS[j][1]).join(" e ")}). Não depende da frase: das ${pc.n} contrações, ${pc.dat} são de dativo e ${pc.acc} de acusativo.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const it = p ? item("Wir sitzen im Garten.") : F.escolha(CONTS), q = it.q;
        return { enun: R`<p>Frase da fonte: ${fm(it.f, 19, { so: it.j, semCor: true })} (${it.f.pt}) Escreva, por extenso, as duas palavras que a contração ${de(q.tok, 16)} junta, separadas por um espaço.</p>`, fig: cart(q.tok + " " + q.comp, "por extenso"), txt: { v: [q.prep + " " + q.art, Mai(q.prep) + " " + q.art], teclado: "de", rot: "preposição e artigo" }, resp: q.prep + " " + q.art, dicas: [R`<p>A preposição é ${de(q.prep, 14)}.</p>`, R`<p>${de(q.lema, 14)} é ${gen(q.lema)}, e o caso é o ${cn(q.caso)}.</p>`], sol: R`<p>${de(q.tok, 16)} = <b>${de(q.prep + " " + q.art, 17)}</b>: ${Z.ppPorque(q)}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const certa = "Como preposição, genitivo ou (na fala) dativo; como posposição, acusativo.", a = Z.emb([certa, "Sempre o acusativo, antes ou depois do substantivo.", "Sempre o dativo, antes ou depois do substantivo.", "Dativo para lugar e acusativo para direção, sempre antes do substantivo."], p ? Z.rng(5) : Math.random);
        return { enun: R`<p>Três exemplos do verbete de ${de("entlang", 18)} (${entl.pt}): ${de(fr("Entlang des Flusses stehen viele Bäume.").f, 16)} ${de(fr("Entlang dem Fluss stehen viele Bäume.").f, 16)} ${de(exPos[0], 16)} O que o dicionário diz sobre o caso?</p>`, fig: cart("des Flusses · dem Fluss · den Fluss", "entlang"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>Nos dois primeiros, ${de("entlang", 14)} vem antes do substantivo; no terceiro, depois.</p>`, R`<p>${de("des", 14)} é genitivo, ${de("dem", 14)} é dativo, ${de("den", 14)} é acusativo (masculino).</p>`], sol: R`<p>As marcas do verbete: ${entl.dic.map((d) => `${d.pos ? "posposição" : "preposição"} <span lang="en">[with ${d.marca}]</span>`).join("; ")}. A lista da Wikipedia põe ${de("entlang", 14)} entre as de dois casos, sem falar da posição: as duas fontes não dizem o mesmo.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const cs = p ? ["zum", "ins", "am", "fürs", "zur"].map((x) => CT.find((c) => c.c === x)) : amostra(CT, 5), fl = cs.map((c) => (c.caso === "dat" ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco contrações: ${lista(cs.map((c) => c.c), 17)}. Em quantas o artigo embutido está no dativo?</p>`, fig: cart("dativo?", "cinco contrações"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Desfaça cada uma: a última letra é a do artigo.</p>`, R`<p>-m vem de ${de("dem", 14)} e -r de ${de("der", 14)} (dativo); -s vem de ${de("das", 14)} (acusativo).</p>`], sol: R`<p>${cs.map((c) => `${de(c.c, 15)} = ${c.prep} + ${c.art} (${cn(c.caso)})`).join("; ")}. No dativo: ${v}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const foge = CT.filter((c) => pc.foge.includes(c.c)), bate = CT.filter((c) => !pc.foge.includes(c.c)), c = p ? foge[0] : F.escolha(foge), a5 = SIM.alt5(c.c, amostra(bate.map((x) => x.c), 4), p);
        return { enun: R`<p>Em quatro destas contrações basta escrever a preposição inteira e a última letra do artigo. Em uma delas isso não dá a forma do dicionário. Qual?</p>`, fig: cart("preposição + 1 letra", "qual foge?"), ...a5, resp: c.c, dicas: [R`<p>Desfaça cada uma e monte de novo, letra por letra.</p>`, R`<p>Procure a preposição que termina em n.</p>`], sol: R`<p><b>${de(c.c, 17)}</b> = ${c.prep} + ${c.art}: "preposição + última letra" daria ${de(Z.ppContrRegra(c.prep, c.art), 15)}, e o n some. A regra de letras (do site) acerta ${pc.regra} das ${pc.n}; foge em ${lista(pc.foge, 14)}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const it = p ? item("Ich lege das Buch auf den Tisch.") : F.escolha(Z.ppItens((q) => q.tipo === "det" && q.det === "der" && q.i > 0)), q = it.q;
        return { enun: R`<p>Frase da fonte com um trecho escondido: ${some(it)} (${it.f.pt}) O trecho usa ${de(q.prep, 16)} e ${de(Z.derDieDas(q.lema), 16)}${q.num === "pl" ? " (aqui no plural)" : ""}. Escreva o trecho inteiro.</p>`, fig: cart(q.prep + " + " + Z.derDieDas(q.lema), "o trecho que falta"), txt: { v: [q.t], teclado: "de", caixa: true, rot: "o trecho" }, resp: q.t, dicas: [R`<p>${Z.pp(q.prep).grupo === "duas" ? "Preposição de dois casos: a frase fala de onde algo está ou de para onde algo vai?" : `Em que lista está ${q.prep}?`}</p>`, R`<p>É o ${cn(q.caso)}; artigo: ${de(q.dt, 14)}.</p>`], sol: R`<p>${fm(it.f, 17, { so: it.j })} ${Mai(Z.ppPorque(q))}.</p>` }; } }),
    ];

    const chefao = F.chefao({
      titulo: "As contas das preposições",
      enun: R`<p>(a) Das ${pg.total} preposições das listas da Wikipedia, em quantas o dicionário dá exatamente os casos esperados, e quais fogem? (b) Quantas têm, no dicionário, uma entrada de posposição, e qual delas só existe como posposição? (c) Das ${pc.n} contrações, quantas levam artigo no dativo e quantas no acusativo? Alguma leva ${de("den", 14)} ou ${de("die", 14)}? (d) A regra de letras "preposição + última letra do artigo" acerta quantas? (e) Nos trechos com preposição de dois casos, quantos estão no dativo e quantos no acusativo, e em quantos a forma serviria aos dois? (f) A Wikipedia e o dicionário dizem o mesmo sobre o registro das contrações?</p>`,
      fig: cart("durch · mit · in · im · ins", "seis contas"),
      dicas: [R`<p>(a) e (b): o laboratório "As listas da Wikipedia contra o dicionário", primeiro botão.</p>`, R`<p>(c) e (d): o segundo botão do mesmo laboratório.</p>`, R`<p>(e): a linha de baixo do laboratório "Que caso vem depois da preposição?". (f): compare a frase da Wikipedia com a coluna das definições.</p>`],
      sol: R`<p><b>(a)</b> ${pg.bate} de ${pg.total}. Fogem ${lista(pg.foge)}: para ${de("außer", 14)} o verbete diz <span lang="en">[with ${Z.pp("außer").dic[0].marca}]</span>; ${de("entlang", 14)} está na lista de dois casos da página "Dative case", e o dicionário dá genitivo ou dativo à preposição e acusativo só à posposição.</p>
        <p><b>(b)</b> ${pg.pos.length}: ${lista(pg.pos)}. Só como posposição: ${lista(pg.soPos)}.</p>
        <p><b>(c)</b> ${pc.dat} no dativo (${de("dem", 14)}: ${pc.arts.dem}; ${de("der", 14)}: ${pc.arts.der}) e ${pc.acc} no acusativo, todas com ${de("das", 14)}. Nenhuma das ${pc.n} leva ${de("den", 14)} nem ${de("die", 14)}.</p>
        <p><b>(d)</b> ${pc.regra} de ${pc.n}. Foge em ${lista(pc.foge)}, as três com preposição terminada em n (${de("in", 14)}, ${de("an", 14)}, ${de("von", 14)}) e artigo ${de("dem", 14)}.</p>
        <p><b>(e)</b> ${pf.duas.dat} no dativo e ${pf.duas.acc} no acusativo, de ${pf.duas.n}; em ${pf.duas.amb} a forma serviria aos dois (o gerador recusaria a frase).</p>
        <p><b>(f)</b> Não. A Wikipedia: ${fonte("pr_contr")} O dicionário marca como coloquial só ${lista(pc.coloq)}; as outras ${pc.n - pc.coloq.length} vêm sem marca de registro. O tema mostra as duas fontes e não escolhe.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Preposições com acusativo, dativo e as de dois casos</h2>
        <p>Duas frases do mesmo verbete do dicionário: ${fm("Das Buch liegt auf dem Tisch.", 19)} (${fr("Das Buch liegt auf dem Tisch.").pt}) e ${fm("Ich lege das Buch auf den Tisch.", 19)} (${fr("Ich lege das Buch auf den Tisch.").pt}) A preposição é a mesma, o substantivo é o mesmo, e o artigo muda de ${de("dem", 17)} para ${de("den", 17)}. Em português as duas dizem "em cima da mesa". O que o alemão está marcando com essa letra?</p>
        ${F.chute({ q: "Em \"Ich bin ins Kino gegangen\", ins é:", ops: ["Uma preposição que não existe sozinha.", "in + das: preposição e artigo do acusativo.", "in + dem: preposição e artigo do dativo.", "O plural de in."], certa: 1, exp: "A definição do verbete: contraction of in + das. E das, depois de in, é acusativo: a frase fala de para onde a pessoa foi." })}`),

      F.secao("laboratorio", "Laboratório: cada preposição", R`<p>Escolha uma preposição e veja o grupo em que a Wikipedia a põe e o que o verbete do dicionário diz, entrada por entrada.</p><div id="lab-pplista"></div>`),

      F.secao("grupos", "Quatro grupos", R`
        <p>Em ${F.ret("alemao/DG04")}, ${F.ret("alemao/DG05")} e ${F.ret("alemao/DG06")} as preposições apareceram caso por caso. Juntas, com as frases das fontes:</p>
        <p>${fonte("cs_acc_prep")} ${fonte("cs_acc_prep_lista")}</p>
        <p>${fonte("cs_dat_prep")} ${fonte("cs_dat_prepfunc")}</p>
        <p>${fonte("cs_dat_coloq")}</p>
        ${tabGrupos}
        ${F.formula(R`\underbrace{\text{durch, für, gegen, ohne, um, bis}}_{\text{+ acusativo}} \qquad \underbrace{\text{aus, bei, mit, nach, seit, von, zu}}_{\text{+ dativo}} \qquad \underbrace{\text{an, auf, in, über, unter, vor, hinter, neben, zwischen}}_{\text{+ os dois}}`, "Os três grupos principais (da lista do dativo, só as sete mais curtas)")}
        ${F.demo("Fato medido: as listas da Wikipedia contra o dicionário", R`<p><b>Afirmação.</b> Cada preposição das listas tem, no verbete do Wiktionary, a marca <span lang="en">[with …]</span> do caso esperado, e só ela.</p>
          <p><b>Com números primeiro.</b> ${de("durch", 15)}: <span lang="en">[with ${Z.pp("durch").dic[0].marca}]</span>. ${de("mit", 15)}: <span lang="en">[with ${Z.pp("mit").dic[0].marca}]</span>. ${de("neben", 15)}: <span lang="en">[with ${Z.pp("neben").dic[0].marca}]</span>.</p>
          <p><b>Medida.</b> Bate em <b>${pg.bate} de ${pg.total}</b>: só acusativo, ${pg.acc.bate} de ${pg.acc.n}; só dativo, ${pg.dat.bate} de ${pg.dat.n}; dois casos, ${pg.duas.bate} de ${pg.duas.n}; genitivo com dativo na fala, ${pg.gen.bate} de ${pg.gen.n}.</p>
          <p><b>As que fogem.</b> ${de("außer", 15)}: o verbete acrescenta um genitivo raro (<span lang="en">[with ${Z.pp("außer").dic[0].marca}]</span>). ${de("entlang", 15)}: a página "Dative case" a põe entre as de dois casos; o dicionário dá genitivo ou dativo quando ela vem antes do substantivo e acusativo só quando vem depois (${de(exPos[0], 14)}).</p>
          <p><b>Posposições.</b> ${pg.pos.length} das ${pg.total} têm entrada de posposição (${lista(pg.pos, 14)}); ${lista(pg.soPos, 14)} só existe assim no verbete.</p>`)}
        <div id="lab-ppregra"></div>
        ${F.caixa("pegadinha", R`<p>O caso depois da preposição não diz nada sobre sujeito e objeto: quem manda é a preposição. Em ${fm("Ich fahre mit dem Bus.", 16)} o dativo não é "a quem"; é só o caso que ${de("mit", 15)} pede. E em ${fm("Das Geschenk ist für dich.", 16)} o acusativo não é objeto de verbo nenhum.</p>`)}`),

      F.secao("duas", "As de dois casos: lugar ou direção", R`
        <p>As duas páginas da Wikipedia dizem a mesma coisa com palavras diferentes. Uma: ${fonte("pr_duas")} A outra: ${fonte("cs_dat_duas")}</p>
        ${F.formula(R`\text{auf } \mathbf{dem} \text{ Tisch} \;\; (\text{dativo: onde está}) \qquad\qquad \text{auf } \mathbf{den} \text{ Tisch} \;\; (\text{acusativo: para onde vai})`, "A mesma preposição com os dois casos")}
        <p>Os pares que o site achou nas frases das fontes (mesma preposição, mesmo substantivo):</p>
        ${tabPares}
        <p>O dicionário tem três palavras de pergunta para lugar:</p>
        ${tabWo}
        <p>Juntando a frase da Wikipedia com essas definições (a ligação é do site): quem responde a ${de("wo?", 15)} com uma preposição de dois casos usa o dativo; quem responde a ${de("wohin?", 15)}, o acusativo.</p>
        ${F.demo("Fato medido: nos trechos de dois casos, a forma decide", R`<p><b>Com números primeiro.</b> ${fm("Das Bild hängt an der Wand.", 15)} e ${fm("Ich hänge das Bild an die Wand.", 15)}: ${de("der", 14)} é o dativo feminino, ${de("die", 14)} o acusativo.</p>
          <p><b>Medida.</b> Dos ${pf.pedacos} trechos conferidos, ${pf.duas.n} têm preposição de dois casos: ${pf.duas.dat} no dativo e ${pf.duas.acc} no acusativo. Em ${pf.duas.amb} deles a forma serviria aos dois casos: o gerador só aceita a frase se o complemento for uma forma do caso dito e de nenhum outro que a preposição aceite.</p>
          <p><b>Pares.</b> ${PARES.length} pares com a mesma preposição e o mesmo substantivo nos dois casos.</p>
          <p><b>Cuidado com o alcance.</b> Nem todo acusativo depois dessas preposições é um movimento no espaço. Em ${fm("Du hast nicht auf meinen Brief geantwortet.", 15)} (${fr("Du hast nicht auf meinen Brief geantwortet.").pt}) não há lugar nenhum: o caso vem junto com o verbo, e isso é assunto de ${F.ret("alemao/DG15")}.</p>`)}
        <div id="lab-pppar"></div>
        <p>Agora com todas as frases, uma por vez:</p><div id="lab-ppcaso"></div>
        ${F.caixa("fisico", R`<p>É a diferença entre posição e deslocamento. ${fm("Über dem Wald ist der Himmel blau.", 16)} descreve um estado: onde o céu está. ${fm("Die Vögel flogen über den Wald.", 16)} descreve um percurso: por onde os pássaros passaram. O alemão põe essa informação no artigo.</p>`, "Pense como físico")}`),

      F.secao("contr", "Contrações: preposição + artigo", R`
        <p>${fonte("art_contracao")} ${fonte("cs_dat_zum")}</p>
        <p>As ${pc.n} contrações cujos verbetes foram baixados, com a definição de cada uma:</p>
        ${tabContr}
        ${F.formula(R`\text{in} + \text{dem} = \mathbf{im} \qquad \text{zu} + \text{dem} = \mathbf{zum} \qquad \text{zu} + \text{der} = \mathbf{zur} \qquad \text{in} + \text{das} = \mathbf{ins}`, "A contração guarda a última letra do artigo: -m e -r são do dativo, -s é do acusativo")}
        ${F.demo("Fato medido: que artigos entram em contração", R`<p><b>Com números primeiro.</b> ${de("zum", 15)} = zu + dem; ${de("zur", 15)} = zu + der; ${de("ins", 15)} = in + das.</p>
          <p><b>Medida.</b> Das ${pc.n}: ${pc.arts.dem} com ${de("dem", 14)} e ${pc.arts.der} com ${de("der", 14)} (dativo, ${pc.dat} ao todo), e ${pc.acc} com ${de("das", 14)} (acusativo). Nenhuma com ${de("den", 14)} ou ${de("die", 14)}. Como cada artigo aponta um caso só entre os que a preposição aceita, <b>a contração já diz o caso</b>: ${de("im", 14)} é sempre dativo, ${de("ins", 14)} é sempre acusativo.</p>
          <p><b>Regra de letras (do site, não da fonte).</b> "Preposição inteira + última letra do artigo" dá a forma do dicionário em ${pc.regra} de ${pc.n}. Foge em ${lista(pc.foge, 14)}: nas três a preposição termina em n, e o n some.</p>
          <p><b>O que as fontes não dizem.</b> Quando a contração é obrigatória e quando se escreve por extenso. O dicionário mostra os dois num mesmo exemplo: ${de(Z.pp("in").exs.find((e) => /\(in dem\)/.test(e[0]))[0], 14)} O site aceita as duas escritas.</p>`)}
        <p>Sobre o registro, as fontes não dizem o mesmo. A Wikipedia: ${fonte("pr_contr")} No dicionário, só ${lista(pc.coloq, 14)} leva a marca de coloquial; as outras vêm sem marca, e aparecem em exemplos de todo tipo (${fm("Wir sitzen im Garten.", 15)} ${fm("Morgen gehe ich zur Schule.", 15)}).</p>
        <div id="lab-ppcontr"></div>
        ${F.caixa("pegadinha", R`<p>${de("im", 16)} e ${de("in", 16)} não são variantes: ${de("im", 16)} já tem o artigo dentro. ${fm("Wir sitzen im Garten.", 16)} tem artigo (${de("in dem Garten", 15)}); escrever ${de("im dem", 15)} seria pôr dois artigos.</p>`)}`),

      F.secao("frases", "Nas frases das fontes", R`
        <p>${pf.frases} frases dos verbetes, com ${pf.pedacos} trechos conferidos: ${pf.det} com determinante e substantivo, ${pf.contr} com contração, ${pf.pron} com pronome. Algumas:</p>
        ${tabFrases([item("Wir wandern durch den Wald."), item("Das Geschenk ist für dich."), item("Ich bin seit einer Woche krank."), item("Das Hotel wird von der Firma bezahlt."), item("Er stand in der Tür."), item("Hast du schon an die Tür geklopft?"), item("Ich habe gestern beim Arzt angerufen und einen Termin ausgemacht."), item("Wir kaufen noch Blumen fürs Grab.")])}
        <p>Clique na preposição e em tudo o que ela comanda:</p><div id="lab-ppfrase"></div>
        <p>E complete o artigo:</p><div id="lab-pplacuna"></div>`),

      F.secao("treino", "Treino: escrever", R`<p>O site sorteia uma preposição e um substantivo; você escreve o trecho com o artigo definido (o teclado da tela tem ä, ö, ü e ß).</p><div id="lab-ppescreve"></div>
        ${F.caixa("olimpiada", R`<p>Em enunciado de matemática, duas preposições deste tema têm sentido técnico no dicionário. ${de("durch", 15)}: <q lang="en">${Z.pp("durch").dic[0].defs.find((d) => /divided by/.test(d))}</q>. ${de("um", 15)}: <q lang="en">${Z.pp("um").dic[0].defs.find((d) => /percentage/.test(d))}</q>, como no exemplo do verbete ${de(Z.pp("um").dic[0].ex.find((e) => /%/.test(e[0]))[0], 15)} (<span lang="en">${Z.pp("um").dic[0].ex.find((e) => /%/.test(e[0]))[1]}</span>). As duas pedem o acusativo.</p>`)}
        ${F.caixa("ponte", R`<p>Este tema fecha os quatro casos: o que ${F.ret("alemao/DG04")}, ${F.ret("alemao/DG05")} e ${F.ret("alemao/DG06")} mostraram separado. O próximo passo é o verbo que escolhe a preposição (e, com ela, o caso), em ${F.ret("alemao/DG15")}.</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "As preposições pelo caso que pedem, as contrações com o artigo e as três perguntas de lugar.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-pplista"); e.outerHTML = F.lab("Cada preposição: a lista da Wikipedia e o verbete do dicionário", "lab-pplista"); SIM.dePpLista(document.getElementById("lab-pplista"), F);
    e = document.getElementById("lab-ppregra"); e.outerHTML = F.lab("As listas da Wikipedia contra o dicionário", "lab-ppregra"); SIM.dePpRegra(document.getElementById("lab-ppregra"), F);
    e = document.getElementById("lab-pppar"); e.outerHTML = F.lab("Lugar ou direção: os pares das fontes", "lab-pppar"); SIM.dePpPar(document.getElementById("lab-pppar"), F);
    e = document.getElementById("lab-ppcaso"); e.outerHTML = F.lab("Que caso vem depois da preposição? Nas frases da fonte", "lab-ppcaso"); SIM.dePpCaso(document.getElementById("lab-ppcaso"), F);
    e = document.getElementById("lab-ppcontr"); e.outerHTML = F.lab("Contrações: junte e separe", "lab-ppcontr"); SIM.dePpContr(document.getElementById("lab-ppcontr"), F);
    e = document.getElementById("lab-ppfrase"); e.outerHTML = F.lab("Clique na preposição e em tudo o que ela comanda", "lab-ppfrase"); SIM.dePpFrase(document.getElementById("lab-ppfrase"), F);
    e = document.getElementById("lab-pplacuna"); e.outerHTML = F.lab("Complete o artigo depois da preposição", "lab-pplacuna"); SIM.dePpLacuna(document.getElementById("lab-pplacuna"), F);
    e = document.getElementById("lab-ppescreve"); e.outerHTML = F.lab("Escreva: preposição, artigo e substantivo", "lab-ppescreve"); SIM.dePpEscreve(document.getElementById("lab-ppescreve"), F);
  },
});
