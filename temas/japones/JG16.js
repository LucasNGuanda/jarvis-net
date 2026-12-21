/* Japonês JG16 · Existir e estar: aru e iru.
   Nada de memória. Fontes: os verbetes ある e いる do Wiktionary em inglês (sentidos, rótulos "inanimate" e "of animate objects",
   exemplos com leitura em kana e tradução inglesa, notas de uso, tabela de conjugação de ある); da Wikipedia em inglês, a tabela
   "Some helper auxiliary verbs" e a lista das classes de verbo da "Japanese grammar" (notas ex_*) e a linha "be (inanimate)" /
   "be (animate)" da tabela de verbos respeitosos da "Honorific speech in Japanese". Tudo em SIM.JA.EXIS (GERADO).
   Do site, ditos na tela: a tradução de cada exemplo e de cada sentido; as formas pela regra dos grupos (JG09, JG10, JG12), medidas:
   em ある, 3 de 4 estão na tabela do verbete (a negativa não: a tabela traz ない, 無い); em いる, que o verbete não conjuga por
   extenso, 3 de 4 aparecem nos exemplos (falta いて); os treinos perguntam o que a FONTE usa, e as três frases em que o dicionário
   põe ある com um ser vivo ficam fora do treino e aparecem no texto; a contração das frases do verbete é montagem do site.
   Fora: おる e ござる além da tabela respeitosa, つつある, as outras expressões das notas de uso (とある, だけあって…).
   Conferência: tests/ja/JG16.js. */
F.registrar("japones/JG16", {
  retoma: ["JG09", "JG12"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, E = JA.EXIS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const px = Z.placarEx(), EX = Z.exExemplos(), AI = Z.exAruIruItens(), TE = Z.exTeItens(), CT = Z.exContrItens(), XC = Z.exExcecoes();
    const ex = (jpTxt) => EX.find((e) => e.jp === jpTxt);
    const lac = (e) => Z.exHtml(e, 24, true);
    const figL = (e) => Z.cartao(e.jp.replace(e.alvo, "＿"), e.pt.length > 34 ? "" : e.pt, D);
    const coisas = AI.filter((e) => e.v === "aru"), vivos = AI.filter((e) => e.v === "iru");
    const vbDe = (e) => (e.v === "aru" ? "ある" : "いる");
    const rg = (v, f) => Z.exRegra(v, f);
    const tabForm = (v) => `<table class="tb"><tr><th>forma</th><th>pela regra do site</th><th>${v === "aru" ? "tabela do dicionário" : "aparece num exemplo do verbete?"}</th></tr>${Object.keys(Z.EX_FORMAS).map((f) => { const g = rg(v, f), b = Z.exBate(v, f);
      const fo = v === "aru" ? (f === "dic" ? jp("ある", 16) : (Z.exFonte(v, f) || []).map((k) => jp(k, 16)).join(" · ")) : (Z.exNaFrase(v, g.k)[0] ? `sim: ${Z.exHtml(Z.exNaFrase(v, g.k)[0], 15)}` : "não");
      return `<tr><td>${Z.EX_FORMAS[f]}</td><td>${jp(g.k, 16)} <i>${g.r}</i></td><td>${fo}${b === "nao" ? " <b>(não bate)</b>" : ""}</td></tr>`; }).join("")}</table>`;
    const tabHon = `<table class="tb"><tr><th>sentido na fonte</th><th>dicionário</th><th>polido</th><th>respeitoso</th><th>humilde</th></tr>${E.hon.map((h) => `<tr><td lang="en">${h.en}</td>${["dic", "pol", "resp", "hum"].map((c) => `<td>${h[c] ? `${jp(h[c].k, 16)} <i>${h[c].r}</i>` : "(em branco na fonte)"}</td>`).join("")}</tr>`).join("")}</table>`;
    const tabCls = `<table class="tb"><tr><th>classe (fonte)</th><th>exemplos da fonte</th></tr>${[["estativo", "estativos"], ["continuo", "contínuos"], ["pontual", "pontuais"]].map(([k, n]) => `<tr><td>${n}</td><td>${E.classes[k].map((x) => `${jp(x.k, 15)} <i>${x.r}</i> <small lang="en">"${x.en}"</small>`).join("; ")}</td></tr>`).join("")}</table>`;
    const tabAux = `<table class="tb"><tr><th>auxiliar</th><th>liga-se a</th><th>o que muda</th><th>exemplo</th></tr>${E.aux.map((a) => `<tr><td>${jp(a.aux, 16)}</td><td>${a.ligaPt}</td><td>${a.sentidoPt}</td><td>${jp(a.de.k, 15)} → <b>${jp(a.para.k, 15)}</b> (${a.paraPt})</td></tr>`).join("")}</table>`;
    const exLinha = (e) => `<li>${Z.exHtml(e, 18)} · ${e.pt}</li>`;
    const ROT_TE = [...Z.exTeRotulos("iru"), ...Z.exTeRotulos("aru")];

    const exemplos = F.exemplo({ titulo: "Aru, iru e as formas", casos: [
      { nome: "Coisa ou ser vivo", gerar: (p) => { const a = pg(coisas, p, 0), b = pg(vivos, p, 0);
        return { enun: R`<p>Por que a fonte escreve ${Z.exHtml(a, 20)} e ${Z.exHtml(b, 20)}?</p>`, fig: Z.casas([a.alvo, b.alvo], D, { leit: ["coisa", "ser vivo"] }),
          passos: [R`<p>(i) Na primeira frase, quem existe é uma coisa (${a.pt}). O dicionário põe a frase em "${a.sent}".</p>`, R`<p>(ii) Na segunda, quem existe é um ser vivo (${b.pt}): "${b.sent}".</p>`,
            R`<p>(iii) A tabela da gramática diz o mesmo: ${jp("ある")} "to be [inanimate]", ${jp("いる")} "to be [animate]".</p>`, R`<p>(iv) Cuidado: o dicionário tem ${XC.length} frases com ${jp("ある")} e um ser vivo (veja a pegadinha).</p>`], resp: R`${a.alvo} (coisa) e ${b.alvo} (ser vivo)` }; } },
      { nome: "A negativa de aru", gerar: (p) => { const g = rg("aru", "nai"), t = E.conj.nai.tabela;
        return { enun: R`<p>${jp("ある")} é do grupo 1. Qual é a negativa simples?</p>`, fig: Z.casas(["ある", "→", "？"], D),
          passos: [R`<p>(i) Pela regra do JG09: る → ら (coluna do a) + ない = <b>${jp(g.k)}</b> <i>${g.r}</i>.</p>`, R`<p>(ii) A tabela do dicionário escreve, na casa da negativa: ${t.map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(", ")}.</p>`,
            R`<p>(iii) <i>${g.r}</i> não aparece na tabela. A forma da frente é ${jp("無い")} <i>nai</i>, a mesma do JG10.</p>`, R`<p>(iv) Por isso a regra acerta ${px.aru.bate} de ${px.aru.total} formas de ${jp("ある")}: só a negativa foge.</p>`], resp: "ない (nai)" }; } },
      { nome: "Três sentidos de -te iru", gerar: (p) => { const L = TE.filter((e) => e.v === "iru"), a = L.find((e) => e.jp.startsWith("子供")), b = L.find((e) => e.jp.startsWith("壁"));
        return { enun: R`<p>Compare ${Z.exHtml(a, 20)} e ${Z.exHtml(b, 20)}.</p>`, fig: Z.casas(["遊んで", "いる", "かかって", "いる"], D, { marca: [1, 3] }),
          passos: [R`<p>(i) ${a.pt}: a ação está acontecendo. O dicionário: "${a.sent}".</p>`, R`<p>(ii) ${b.pt}: alguém pendurou, e o quadro ficou pendurado. O dicionário: "${b.sent}".</p>`,
            R`<p>(iii) A gramática chama os verbos como ${jp("知る")} de pontuais: com -iru dão "uma ação repetida, ou um estado que continua depois de uma ação".</p>`, R`<p>(iv) E a mesma frase ${jp("朝ご飯を食べていますか？")} está no dicionário em dois sentidos: agora, ou ultimamente.</p>`], resp: "ação em andamento × estado que resulta da ação" }; } }] });

    const vb4 = ["ある", "いる", "です", "する"];
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const e = pg(coisas, p, 1); return { enun: R`<p>Na frase ${lac(e)} (${e.pt}), a fonte usa uma forma de qual verbo?</p>`, fig: figL(e),
        ...Z.alts("ある", vb4, p), resp: "ある", dicas: [R`<p>Quem existe ali?</p>`, R`<p>É uma coisa.</p>`], sol: R`<p><b>${jp("ある")}</b>: a fonte escreve ${Z.exHtml(e, 20)}, no sentido "${e.sent}".</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const e = pg(vivos, p, 2); return { enun: R`<p>Na frase ${lac(e)} (${e.pt}), a fonte usa uma forma de qual verbo?</p>`, fig: figL(e),
        ...Z.alts("いる", vb4, p), resp: "いる", dicas: [R`<p>Quem existe ali?</p>`, R`<p>Uma pessoa.</p>`], sol: R`<p><b>${jp("いる")}</b>: a fonte escreve ${Z.exHtml(e, 20)}, no sentido "${e.sent}".</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const c = "います"; return { enun: R`<p>${jp("いる")} é do grupo 2. Qual é a forma polida (-masu)?</p>`, fig: Z.cartao("いる", "grupo 2", D),
        ...Z.alts(c, ["いります", "あります", "いるます", "いました"], p), resp: c, dicas: [R`<p>Grupo 2: tira o る.</p>`, R`<p>Junta ます.</p>`], sol: R`<p><b>${jp(c)}</b> <i>imasu</i>. A fonte a escreve num exemplo: ${Z.exHtml(Z.exNaFrase("iru", c)[0], 18)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const c = "ない"; return { enun: R`<p>Qual é a negativa simples de ${jp("ある")}, segundo a tabela do dicionário?</p>`, fig: Z.cartao("ある", "negativa?", D),
        ...Z.alts(c, ["あらない", "いない", "ありない", "あるない"], p), resp: c, dicas: [R`<p>A regra do grupo 1 dá uma forma que a tabela não traz.</p>`, R`<p>É a mesma do JG10: ${jp("有る")} → ${jp("無い")}.</p>`], sol: R`<p><b>${jp("ない")}</b> (${jp("無い")}). A regra daria ${jp("あらない")}, que não está na tabela.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const c = "いた"; return { enun: R`<p>Qual é o passado simples (-ta) de ${jp("いる")}?</p>`, fig: Z.cartao("いる", "passado?", D),
        ...Z.alts(c, ["いった", "あった", "いて", "いりた"], p), resp: c, dicas: [R`<p>Grupo 2: tira o る.</p>`, R`<p>Junta た.</p>`], sol: R`<p><b>${jp(c)}</b> <i>ita</i>, como em ${Z.exHtml(Z.exNaFrase("iru", c)[0], 18)}. Cuidado: ${jp("いった")} é o passado de ${jp("行く")} (JG10).</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const L = AI.filter((e) => e.pt.length < 50), e = pg(L, p, 3); return { enun: R`<p>Que quer dizer ${Z.exHtml(e, 22)}?</p>`, fig: Z.cartao(e.jp, "", D),
        ...Z.alts(e.pt, L.filter((x) => x !== e).map((x) => x.pt), p), resp: e.pt, dicas: [R`<p>Leia em kana: ${jp(e.kana, 16)}.</p>`, R`<p>Na fonte: <span lang="en">"${e.en}"</span>.</p>`], sol: R`<p><b>${e.pt}</b> (tradução do site; na fonte: <span lang="en">"${e.en}"</span>).</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const e = TE.find((x) => x.jp.startsWith("子供")), c = e.sent; return { enun: R`<p>Em que sentido o dicionário põe ${Z.exHtml(e, 22)} (${e.pt})?</p>`, fig: Z.casas(["遊んで", "いる"], D, { marca: [1] }),
        ...Z.alts(c, ROT_TE, p), resp: c, dicas: [R`<p>As crianças estão fazendo o quê, agora?</p>`, R`<p>A ação ainda não acabou.</p>`], sol: R`<p><b>${c}.</b></p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const a = E.aux.find((x) => x.aux === "ある"), c = a.ligaPt; return { enun: R`<p>Segundo a tabela dos auxiliares da gramática, a que se liga o ${jp("ある")} de ${jp(a.para.k)}?</p>`, fig: Z.casas([a.de.k, "→", a.para.k], D),
        ...Z.alts(c, [...E.aux.filter((x) => x !== a).map((x) => x.ligaPt), "forma de dicionário de qualquer verbo", "forma -masu"], p), resp: c,
        dicas: [R`<p>${jp("開いて")} é a forma -te.</p>`, R`<p>Verbo que tem objeto.</p>`], sol: R`<p><b>${c}.</b> O dicionário diz o mesmo: "after the conjunctive て form of a transitive verb". Os dois exemplos do verbete são ${jp("閉めてある")} e ${jp("詰めてある")}.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const e = TE.find((x) => x.outros.length), c = "em andamento ou repetida: o dicionário dá as duas"; return { enun: R`<p>${Z.exHtml(e, 22)} aparece no verbete de ${jp("いる")}. Em que sentido?</p>`, fig: Z.cartao(e.jp, "", D),
        ...Z.alts(c, ["só ação em andamento", "só ação repetida", "estado que resulta da ação", "feito de antemão"], p), resp: c,
        dicas: [R`<p>Procure a frase duas vezes no verbete.</p>`, R`<p>As traduções inglesas são "[now]" e "these days".</p>`], sol: R`<p><b>${c}.</b> ${e.pts.join(" / ")} Só o contexto decide.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const e = pg(CT, p, 1), c = Z.exContrai(e.jp), t = e.jp.match(/([てで])(いる|います)/), base = e.jp.slice(0, t.index);
        const err = [e.jp, base + t[2].slice(1).replace(/^/, ""), base + t[1] + "あ" + t[2].slice(1), base + t[1] + "。"].filter((x) => x !== c);
        return { enun: R`<p>Na fala do dia a dia, como fica ${Z.exHtml(e, 22)}, segundo a nota de uso do verbete de ${jp("いる")}?</p>`, fig: Z.cartao(e.jp, "", D),
          ...Z.alts(c, err, p), resp: c, dicas: [R`<p>Uma letra some.</p>`, R`<p>${E.iru.contr.map((x) => `${jp(x.de)} → ${jp(x.para)}`).join("; ")}.</p>`], sol: R`<p><b>${jp(c)}</b>: o い some. A frase contraída é montagem do site; a troca é a da nota de uso.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const e = XC[0], s = Z.exDe("aru", 3), c = "o dicionário usa ある com seres vivos quando a existência é vista de modo objetivo e abstrato"; return { enun: R`<p>${Z.exHtml(e, 22)} (${e.pt}) tem dois seres vivos e usa ${jp("ある")}. O que o dicionário diz?</p>`, fig: Z.cartao("ありました", "", D),
        ...Z.alts(c, ["é um erro de digitação da fonte", "ある vale para pessoas idosas", "ありました é o passado de いる", "a frase está no sentido \"acontecer\""], p), resp: c,
        dicas: [R`<p>Olhe o rótulo do sentido.</p>`, R`<p>"animate".</p>`], sol: R`<p><b>${c}.</b> Na fonte: <span lang="en">"${s.en}"</span>. Por isso essa frase fica fora do treino de "ある ou いる".</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "porque o sentido delas já é contínuo"; return { enun: R`<p>A gramática diz que verbos estativos como ${jp("いる")}, ${jp("出来る")} e ${jp("要る")} em geral não levam -iru. Por quê?</p>`, fig: Z.casas(["いる", "出来る", "要る"], D),
        ...Z.alts(c, ["porque são irregulares", "porque são do grupo 1", "porque só existem na forma polida", "porque não têm forma -te"], p), resp: c, dicas: [R`<p>"Estar" já é um estado.</p>`, R`<p>"semantically continuative".</p>`], sol: R`<p><b>${c}.</b></p>${nota("ex_estat")}` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const h = E.hon[1], qual = pg(["resp", "hum"], p, 0), c = h[qual].k, nome = qual === "resp" ? "respeitosa (sonkeigo)" : "humilde (kenjōgo)";
        return { enun: R`<p>Segundo a tabela de verbos respeitosos da fonte, qual é a forma ${nome} de ${jp("いる")}?</p>`, fig: Z.cartao("いる", nome, D),
          ...Z.alts(c, ["いらっしゃる", "おる", "ござる", "います", "あります"], p), resp: c, dicas: [R`<p>${qual === "resp" ? "Eleva quem está." : "Abaixa quem fala."}</p>`, R`<p>${qual === "resp" ? "Começa com い." : "Começa com お."}</p>`], sol: R`<p><b>${jp(c)}</b> <i>${h[qual].r}</i>.</p>${tabHon}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const e = E.koto.ex[1], c = e.pt; return { enun: R`<p>Que quer dizer ${jp(e.jp, 22)}?</p>`, fig: Z.casas(["行った", "ことが", "あります", "か"], D, { marca: [1, 2] }),
        ...Z.alts(c, ["Você vai ao Japão?", "Há coisas no Japão?", "Você quer ir ao Japão?", "Você foi ao Japão ontem?"], p), resp: c,
        dicas: [R`<p>Passado + こと が ある.</p>`, R`<p>A nota de uso fala de experiência.</p>`], sol: R`<p><b>${c}</b> (na fonte: <span lang="en">"${e.en}"</span>). A nota de uso: <span lang="en">"${E.koto.en}"</span></p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const L = JA.PCONTR.filter((x) => x.grupo === "lugar"), x = pg(L, p, 1), c = x.marcas[0][2] === "ni" ? "に" : "で", t = x.jp.replace(c, "＿");
        return { enun: R`<p>Qual partícula a fonte usa em ${jp(t, 22)} (${x.pt})?</p>`, fig: Z.cartao(t, "", D),
          ...Z.alts(c, ["に", "で", "を", "へ", "が"], p), resp: c, dicas: [R`<p>O verbo é de estar (estativo) ou de ação?</p>`, R`<p>${N.pc_ni.pt.split(";")[0]}.</p>`], sol: R`<p><b>${jp(c)}</b>: ${jp(x.jp)}.</p>${nota(c === "に" ? "pc_ni" : "pc_de")}` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const [v, f] = pg([["iru", "masu"], ["aru", "masu"], ["iru", "nai"], ["aru", "ta"]], p, 2), g = rg(v, f), x = Z.EX_VB[v];
        return { enun: R`<p>Escreva em letras latinas a forma ${Z.EX_FORMAS[f]} de ${jp(x.k)}.</p>`, fig: Z.cartao(x.k, Z.EX_FORMAS[f], D), txt: { v: [g.r], rot: "leitura" }, resp: g.r,
          dicas: [R`<p>${Z.VB_CURTO[x.grupo]}.</p>`, R`<p>Começa com <i>${g.r.slice(0, 2)}</i>.</p>`], sol: R`<p><b>${g.r}</b> (${jp(g.k)}). ${g.passos.join("; ")}.</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Três frases, dois verbos",
      enun: R`<p>Para cada frase da fonte, diga (a) qual verbo é e em que sentido o dicionário a põe, e (b) escreva a forma polida do verbo, de cabeça: ${jp("ドアが閉めてある。")}; ${jp("壁には絵がかかっている。")}; ${jp("彼氏いますか？")}. (c) Explique por que a regra do grupo 1 erra a negativa de ${jp("ある")}, e o que a tabela do dicionário põe no lugar.</p>`,
      fig: Z.casas(["閉めてある", "かかっている", "います"], D),
      dicas: [R`<p>Nas duas primeiras, o verbo vem depois da forma -te: é auxiliar.</p>`, R`<p>(c): JG10, ${jp("有る")} → ${jp("無い")}.</p>`],
      sol: R`<p><b>(a)</b> ${jp("ある")} auxiliar: "${ex("ドアが閉めてある。").sent}" (${ex("ドアが閉めてある。").pt}); ${jp("いる")} auxiliar: "${ex("壁には絵がかかっている。").sent}" (${ex("壁には絵がかかっている。").pt}); ${jp("いる")}: "${ex("彼氏いますか？").sent}" (${ex("彼氏いますか？").pt}).</p>
        <p><b>(b)</b> ${jp("閉めてあります")}, ${jp("かかっています")} e ${jp("います")} (a terceira já está na forma polida).</p>
        <p><b>(c)</b> A regra daria ${jp("あらない")} <i>aranai</i>; a tabela do verbete traz, na casa da negativa, ${E.conj.nai.tabela.map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(", ")}: a forma da frente é ${jp("無い")}, um adjetivo em -i que faz o papel da negativa. A regra acerta as outras ${px.aru.bate} formas que o site monta.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "ある・いる", sub: "aru · iru", ramos: [
      { nome: "coisas", sub: "ある", folhas: [{ rot: "tenho um carro", forma: "車がある" }, { rot: "negativa", forma: "ない" }] },
      { nome: "seres vivos", sub: "いる", folhas: [{ rot: "polida", forma: "います" }, { rot: "negativa", forma: "いない" }] },
      { nome: "-te iru", sub: "ação ou estado", folhas: [{ rot: "brincando", forma: "遊んでいる" }, { rot: "pendurado", forma: "かかっている" }] },
      { nome: "-te aru", sub: "resultado", folhas: [{ rot: "porta fechada", forma: "閉めてある" }, { rot: "coloquial", forma: "遊んでる" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Existir e estar: aru e iru</div>
        <div class="q">Em português dizemos "tem um carro" e "tem uma criança" com o mesmo verbo. O japonês também?</div></div>
        <p>Não. A tabela da gramática da fonte dá ${jp("ある")} <i>aru</i> como "to be [inanimate]" e ${jp("いる")} <i>iru</i> como "to be [animate]". Neste tema: os sentidos dos dois verbos no dicionário, com os exemplos dele; as formas, medidas contra a fonte; e o uso como auxiliares, em -te iru e -te aru.</p>
        ${F.chute({ q: "Numa frase sobre uma criança que está no parque, qual verbo de existência você espera?", ops: ["ある", "いる", "です"], certa: 1, exp: "いる: criança é ser vivo. A tabela da fonte dá いる para \"animate\"." })}`),

      F.secao("coisas", "Coisas e seres vivos", R`
        ${F.formula(R`\text{coisa} + \text{が} + \text{ある} \qquad \text{ser vivo} + \text{が} + \text{いる}`, "Existência: ある para coisas, いる para seres vivos")}
        <p>O que o dicionário traz, sentido por sentido (os exemplos e a tradução inglesa são da fonte; a tradução em português é do site):</p>
        <div id="lab-sent"></div>
        <p>Algumas frases da fonte com ${jp("ある")}:</p><ul>${coisas.slice(0, 6).map(exLinha).join("")}</ul>
        <p>E com ${jp("いる")}:</p><ul>${vivos.map(exLinha).join("")}</ul>
        ${F.caixa("pegadinha", R`<p><b>O dicionário também põe ${jp("ある")} com seres vivos.</b> O sentido marcado "animate" diz: <span lang="en">"${Z.exDe("aru", 3).en}"</span>. E o sentido "${Z.exDe("aru", 5).pt}" traz pessoas:</p><ul>${XC.map(exLinha).join("")}</ul><p>Essas ${XC.length} frases ficam fora do treino abaixo, porque nelas a regra "coisa = ある" não decide.</p>`)}
        <div id="lab-aruiru"></div>
        <p>${jp("ある")} também quer dizer "ter" (${jp("車がある。")}, ${ex("車がある。").pt}) e "acontecer" (${jp("今晩、会議があります。")}, ${ex("今晩、会議があります。").pt}). E ${jp("いる")}, com seres vivos, também quer dizer "ter": ${jp("彼氏いますか？")} (${ex("彼氏いますか？").pt}).</p>
        <p>Lugar: a nota do JG07 continua valendo.</p>${nota("pc_ni")}`),

      F.secao("formas", "As formas", R`
        ${F.demo("As formas pela regra, medidas", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${jp("いる")} é do grupo 2 (o verbete o conjuga pelo modelo do grupo 2): tira o る e junta ます → ${jp(rg("iru", "masu").k)}. A fonte escreve essa forma num exemplo: ${Z.exHtml(Z.exNaFrase("iru", "います")[0], 18)}.</p>
          <p>(ii) <b>A regra em geral.</b> As regras do JG09 (polida e negativa), do JG10 (passado) e do JG12 (forma -te), aplicadas aos dois verbos.</p>
          <p>(iii) <b>A medida em ${jp("ある")}.</b> O verbete traz a tabela de conjugação inteira. Das ${px.aru.total} formas que o site monta, ${px.aru.bate} estão na tabela; não bate a negativa: a regra dá ${jp("あらない")}, e a tabela traz ${E.conj.nai.tabela.map((x) => jp(x.k)).join(", ")}.</p>
          <p>(iv) <b>A medida em ${jp("いる")}.</b> O verbete não escreve a tabela por extenso; das ${px.iru.total} formas, ${px.iru.frase} aparecem nos exemplos do próprio verbete. ${jp(rg("iru", "te").k)} (forma -te) não aparece: é montagem do site.</p>`)}
        <div id="lab-formas"></div>
        <p>${jp("ある")}:</p>${tabForm("aru")}<p>${jp("いる")}:</p>${tabForm("iru")}
        <p>A nota de uso do verbete de ${jp("いる")} (tradução do site):</p><blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${E.iru.nota.pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${E.iru.nota.en}"</small></blockquote>`),

      F.secao("te", "-te iru e -te aru", R`
        ${F.formula(R`\text{verbo na forma -te} + \text{いる} \;/\; \text{ある}`, "Os dois verbos como auxiliares, depois da forma -te (JG12)")}
        ${tabAux}
        ${tabCls}
        ${nota("ex_cont")}${nota("ex_pont")}
        <div id="lab-te"></div>
        <div id="lab-tequiz"></div>
        ${F.caixa("fisico", R`<p>Pense como físico: um processo e o estado final. ${jp("遊んでいる")} descreve o processo (a brincadeira acontecendo); ${jp("かかっている")} e ${jp("閉めてある")} descrevem o estado que ficou depois da ação. Mesma forma, grandezas diferentes: quem decide é o verbo e o contexto.</p>`)}
        <p>Na fala do dia a dia, o い de -te iru muitas vezes some (nota de uso do verbete; ${E.iru.contr.map((x) => `${jp(x.de)} → ${jp(x.para)}`).join(", ")}):</p>
        <div id="lab-contr"></div>`),

      F.secao("treino", "Treino", R`
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: escolher entre ${jp("ある")} e ${jp("いる")} pelo que existe, achar a negativa ${jp("ない")}, separar o -te iru de ação do -te iru de estado, e reconhecer ${jp("〜たことがある")} (experiência).</p>`)}
        ${F.caixa("ponte", R`<p>Dois caminhos para depois. (1) Polidez: na tabela de verbos respeitosos da fonte (tradução do site), ${jp("いる")} vira ${jp("いらっしゃる")} (respeitoso) ou ${jp("おる")} (humilde), e ${jp("ある")} vira ${jp("ござる")} (humilde; a casa do respeitoso está em branco).</p>${tabHon}<p><small>Nota da fonte: <span lang="en">"${E.honRod}"</span></small></p>
          <p>(2) Experiência: a nota de uso de ${jp("ある")} traz ${jp("ことがある")}: ${E.koto.ex.map((e) => `${jp(e.jp, 16)} (${e.pt})`).join("; ")}.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>${jp("ある")}: coisas (existir, estar num lugar, ter, acontecer). ${jp("いる")}: seres vivos.</li>
        <li>O dicionário também usa ${jp("ある")} com seres vivos em alguns sentidos: a regra não decide tudo.</li>
        <li>Formas: ${jp("あります")}, ${jp("あった")}, ${jp("あって")}; negativa <b>${jp("ない")}</b> (não あらない). ${jp("います")}, ${jp("いない")}, ${jp("いた")}, ${jp("いて")}.</li>
        <li>-te iru: ação em andamento, repetida, ou estado resultante. -te aru (verbo transitivo): o resultado continua, ou feito de antemão.</li>
        <li>Coloquial: ${jp("〜ている")} → ${jp("〜てる")}.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-sent"); e.outerHTML = F.lab("Os sentidos de aru e iru no dicionário", "lab-sent"); SIM.jaExSentidos(document.getElementById("lab-sent"), F);
    e = document.getElementById("lab-aruiru"); e.outerHTML = F.lab("Aru ou iru? O que a fonte usa", "lab-aruiru"); SIM.jaExAruIru(document.getElementById("lab-aruiru"), F);
    e = document.getElementById("lab-formas"); e.outerHTML = F.lab("As formas de aru e iru: regra e fonte", "lab-formas"); SIM.jaExFormas(document.getElementById("lab-formas"), F);
    e = document.getElementById("lab-te"); e.outerHTML = F.lab("-te iru e -te aru: a tabela e os exemplos", "lab-te"); SIM.jaExTe(document.getElementById("lab-te"), F);
    e = document.getElementById("lab-tequiz"); e.outerHTML = F.lab("Em que sentido está o -te iru?", "lab-tequiz"); SIM.jaExTeQuiz(document.getElementById("lab-tequiz"), F);
    e = document.getElementById("lab-contr"); e.outerHTML = F.lab("Te iru → te ru: o い que some", "lab-contr"); SIM.jaExContr(document.getElementById("lab-contr"), F);
  },
});
