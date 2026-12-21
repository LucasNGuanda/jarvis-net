/* Japonês JG18 · Perguntas e palavras interrogativas.
   Nada de memória. Fontes: da Wikipedia em inglês, "Japanese grammar" (か transforma a frase em pergunta; na fala, a entonação
   basta; com do-, os demonstrativos viram interrogativos; quatro frases com a transliteração) e "Pronouns in Japanese" (tabela dos
   demonstrativos e interrogativos; 何 e 誰); a tabela de usos da "Japanese particles" (か, の de pergunta, かな, かしら); do
   Wiktionary em inglês, os verbetes 何, 誰, どこ, いつ, どう, なぜ, どうして, いくら, 幾つ, どれ, どの, どんな, どちら e as formas
   誰か, 誰も, 何か, 何も, どこか, いつか, いつも, 何でも. Tudo em SIM.JA.PERG (GERADO).
   Do site, ditos na tela: a tradução de cada sentido e de cada exemplo; a família de cada palavra (usada para o treino nunca ter
   duas respostas certas); as medidas: série do- (こ → ど) 10 de 10 nas tabelas do JG08 e de "Pronouns in Japanese"; なに ou なん
   pela nota de uso do verbete 何: 6 de 6 nos casos que ela decide, e 5 casos antes de で (a nota diz que as duas leituras existem;
   a fonte lê なん nos cinco); 何 + contador pela regra do JG14: 6 de 7 (erra 何階, a mesma exceção do JG14).
   Fora: かい, かな e かしら além da tabela das partículas; a frase com asterisco ＊誰かは… (a fonte não explica o motivo nas notas).
   Conferência: tests/ja/JG18.js. */
F.registrar("japones/JG18", {
  retoma: ["JG05", "JG08", "JG14"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, PG = JA.PERG, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const ps = Z.placarPgSerie(), pn = Z.placarPgNani(), pnc = Z.placarPgNan(), LAC = Z.pgLacunaItens(), KA = Z.pgKa(), FR = Z.pgFrases();
    const pal = (k) => Z.pgPal(k), uso = (k, i) => pal(k).secs.flatMap((s) => s.usos)[i];
    const exDe = (jpTxt) => [...Z.pgExemplos(), ...Object.values(PG.indef).flatMap((v) => v.ex)].find((e) => e.jp === jpTxt);
    const ka = (jpTxt) => KA.find((x) => x.jp === jpTxt);
    const exLi = (e) => `<li>${Z.pgNeg(e.jp, e.neg, 17)} · ${e.pt}</li>`;
    const frLi = (f) => `<li>${jp(f.jp.join(""), 17)} <small><i>${f.ro.join(" ")}</i></small> · ${f.pt}</li>`;
    const tabPal = `<table class="tb"><tr><th>palavra</th><th>leitura</th><th>sentido (tradução do site)</th><th>família (do site)</th></tr>${Z.pgTodas().map((p) => `<tr><td>${jp(p.k, 18)}</td><td>${p.k !== p.kana ? jp(p.kana, 14) + " " : ""}<i>${Z.romaji(p.kana)}</i></td><td>${p.pt}</td><td>${p.cat}</td></tr>`).join("")}</table>`;
    const IND = Z.pgIndef().filter((x) => x.def);
    const romaji = (k) => Z.romaji(pal(k).kana);

    const exemplos = F.exemplo({ titulo: "Perguntas, passo a passo", casos: [
      { nome: "Da frase à pergunta", gerar: (p) => { const x = ka("分かりますか？"), y = ka("もう、食べたの？");
        return { enun: R`<p>Como a fonte transforma ${jp("分かります")} (entende) em pergunta? E na fala informal?</p>`, fig: Z.casas(["分かります", "＋", "か"], D, { marca: [2] }),
          passos: [R`<p>(i) A gramática: "${N.pq_ka.pt}"</p>`, R`<p>(ii) Então: ${Z.pgNeg(x.jp, x.neg, 20)} <i>${x.ro}</i>: ${x.pt}</p>`,
            R`<p>(iii) Na fala do dia a dia, a gramática diz que basta mudar a entonação.</p>`,
            R`<p>(iv) E a tabela das partículas traz o の de pergunta, informal: ${Z.pgNeg(y.jp, y.neg, 20)} (${y.pt}).</p>`], resp: "分かりますか" }; } },
      { nome: "A série do-", gerar: (p) => { const L = Z.pgSerie().filter((x) => x.fonte === "JG08"), x = pg(L, p, 3);
        return { enun: R`<p>${jp(x.ko)} é da série ko-. Qual é a palavra interrogativa correspondente?</p>`, fig: Z.casas([x.ko, "→", x.d], D, { marca: [2] }),
          passos: [R`<p>(i) A gramática: "${N.pq_dem.pt}"</p>`, R`<p>(ii) Troca-se o こ por ど: ${jp(x.ko)} → <b>${jp(x.regra)}</b>.</p>`,
            R`<p>(iii) A tabela do JG08 escreve ${jp(x.d)}.</p>`, R`<p>(iv) A troca refaz ${ps.bate} de ${ps.total} palavras das duas tabelas da fonte.</p>`], resp: x.d }; } },
      { nome: "なに ou なん?", gerar: (p) => { const a = exDe("何かちょうだい。"), b = FR.find((f) => f.jp.includes("仕事"));
        return { enun: R`<p>Por que ${jp("何か")} se lê <i>nanika</i> e ${jp("何です")} se lê <i>nan desu</i>?</p>`, fig: Z.casas(["何か", "何です", "何回"], D),
          passos: [R`<p>(i) A nota de uso do verbete 何: ${uso("何", 0).pt}</p>`, R`<p>(ii) ${Z.pgNeg(a.jp, a.neg, 18)}: depois de 何 vem か → <b>なに</b> (${a.pt}).</p>`,
            R`<p>(iii) ${jp(b.jp.join(""), 18)} (<i>${b.ro.join(" ")}</i>): antes de で, a nota diz que as duas leituras existem; a fonte lê <b>なん</b>.</p>`,
            R`<p>(iv) Antes de contador, 何 é o prefixo なん-: ${jp("何回")} <i>nankai</i>.</p>`], resp: "なに antes de か; なん antes de だ, で, の e de contador" }; } }] });

    const famErr = (w, n) => Z.pgErradas(w).slice(0, n || 6);
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const c = "分かりますか"; return { enun: R`<p>Como a fonte transforma ${jp("分かります")} (entende) em pergunta, na forma polida?</p>`, fig: Z.cartao("分かります", "pergunta?", D),
        ...Z.alts(c, ["分かりますね", "分かりますよ", "分かります。", "分かりますが"], p), resp: c, dicas: [R`<p>Uma partícula no fim.</p>`, R`<p>"${N.pq_ka.pt}"</p>`], sol: R`<p><b>${jp(c)}</b>: ${N.pq_ka.pt} A tabela das partículas traz este exemplo: ${jp("分かりますか？")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const k = pg(["誰", "どこ", "いつ", "いくら"], p, 0), x = pal(k); return { enun: R`<p>Qual palavra interrogativa quer dizer "${x.pt}"?</p>`, fig: Z.cartao("？", x.pt, D),
        ...Z.alts(k, famErr(k), p), resp: k, dicas: [R`<p>Família: ${x.cat}.</p>`, R`<p>Leitura: <i>${romaji(k)}</i>.</p>`], sol: R`<p><b>${jp(k)}</b> <i>${romaji(k)}</i>: ${x.pt}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const L = LAC.filter((e) => e.pt.length < 45), e = pg(L, p, 1), c = e.pt; return { enun: R`<p>Que quer dizer ${Z.pgNeg(e.jp, e.neg, 22)}?</p>`, fig: Z.cartao(e.jp, "", D),
        ...Z.alts(c, L.filter((x) => x !== e).map((x) => x.pt), p), resp: c, dicas: [R`<p>${jp(e.w)} = ${pal(e.w).pt}.</p>`, R`<p>Na fonte: <span lang="en">"${e.en}"</span>.</p>`], sol: R`<p><b>${c}</b> (tradução do site).</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const L = Z.pgSerie().filter((x) => x.fonte === "JG08"), x = pg(L, p, 0), c = x.d; return { enun: R`<p>${jp(x.ko)} é da série ko-. Qual é a interrogativa da mesma linha da tabela?</p>`, fig: Z.cartao(x.ko, "série do-?", D),
        ...Z.alts(c, ["あ" + x.ko.slice(1), "そ" + x.ko.slice(1), "なに", "だれ"].filter((y) => y !== c), p), resp: c, dicas: [R`<p>As interrogativas começam com do-.</p>`, R`<p>こ → ど.</p>`], sol: R`<p><b>${jp(c)}</b>. ${N.pq_dem.pt}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const c = "どちら"; return { enun: R`<p>Há duas opções, e você quer perguntar "qual?". Segundo a nota de uso do verbete, que palavra se usa?</p>`, fig: Z.casas(["A", "B"], D),
        ...Z.alts(c, ["どれ", "どこ", "どう", "いつ"], p), resp: c, dicas: [R`<p>Com três ou mais, é outra.</p>`, R`<p>A informal é どっち.</p>`], sol: R`<p><b>${jp(c)}</b>. ${uso("どちら", 0).pt} ${uso("どちら", 1).pt}</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const c = "なん"; return { enun: R`<p>Em ${jp("これは何ですか。")}, como se lê 何, segundo a nota de uso do verbete e as frases da fonte?</p>`, fig: Z.casas(["何", "です", "か"], D, { marca: [0] }),
        ...Z.alts(c, ["なに", "いく", "だれ", "なぜ"], p), resp: c, dicas: [R`<p>O que vem logo depois de 何?</p>`, R`<p>Antes de で, a fonte lê なん.</p>`], sol: R`<p><b>${jp(c)}</b>. ${uso("何", 0).pt} Nas frases da gramática, ${jp("何です")} é <i>nan desu</i>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const x = pg(IND, p, 2), c = x.def[0].pt; return { enun: R`<p>Que quer dizer ${jp(x.k)} (${jp(x.w)} + ${jp(x.part)}), no primeiro sentido do dicionário?</p>`, fig: Z.casas([x.w, "＋", x.part], D),
        ...Z.alts(c, IND.filter((y) => y !== x).map((y) => y.def[0].pt), p), resp: c, dicas: [R`<p>${jp(x.w)} = ${pal(x.w).pt}.</p>`, R`<p>${x.part === "か" ? "か deixa a palavra indefinida (algum…)." : x.part === "も" ? "も: todo… ou, com negativa, nenhum…" : "でも: qualquer…"}</p>`],
        sol: R`<p><b>${c}</b> <small lang="en">("${x.def[0].en}")</small>.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const e = exDe("あそこには何もありません。"), c = "com um verbo na negativa"; return { enun: R`<p>Segundo a nota de uso do verbete, com que tipo de verbo ${jp("何も")} (nada) aparece sempre?</p>`, fig: Z.cartao(e.jp, "", D),
        ...Z.alts(c, ["com um verbo no passado", "com um verbo na forma -te", "com um verbo no potencial", "com qualquer verbo"], p), resp: c, dicas: [R`<p>Olhe o fim da frase: ${jp("ありません")}.</p>`, R`<p>ません.</p>`], sol: R`<p><b>${c}.</b> ${PG.indef["何も"].usos[0].pt} Exemplo: ${Z.pgNeg(e.jp, e.neg, 16)} (${e.pt}).</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const e = exDe("これはいくらですか。"), c = "いくら"; return { enun: R`<p>Na loja, para perguntar o preço ("${e.pt}"), qual palavra a fonte usa em ${Z.pgNeg(e.jp, e.neg, 20, true)}?</p>`, fig: Z.cartao(e.jp.replace("いくら", "＿"), "", D),
        ...Z.alts(c, famErr(c), p), resp: c, dicas: [R`<p>Família: quantidade.</p>`, R`<p>Lê-se <i>ikura</i>.</p>`], sol: R`<p><b>${jp(c)}</b>: ${pal(c).pt}. ${jp("幾つ")} (<i>ikutsu</i>) também é "quantos", mas o exemplo de preço da fonte usa ${jp("いくら")}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = "どうして"; return { enun: R`<p>A nota de uso diz que ${jp("なぜ")} soa formal ou escrito. Qual sinônimo, segundo a mesma nota, serve na maioria dos contextos?</p>`, fig: Z.cartao("なぜ", "formal", D),
        ...Z.alts(c, ["いつ", "どこ", "誰", "いくら"], p), resp: c, dicas: [R`<p>Também quer dizer "como".</p>`, R`<p>Começa com どう.</p>`], sol: R`<p><b>${jp(c)}</b>. ${uso("なぜ", 0).pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = "nangai"; return { enun: R`<p>Na tabela das exceções da fonte (JG14), como se lê ${jp("何階")} (que andar)?</p>`, fig: Z.casas(["何", "階"], D),
        ...Z.alts(c, ["nankai", "nanbai", "nanzai", "nanka"], p), resp: c, dicas: [R`<p>A regra do JG14 daria <i>nankai</i>.</p>`, R`<p>階 é uma das exceções que a fonte chama de "um pouco diferentes".</p>`],
        sol: R`<p><b>nangai</b>. A regra do JG14 dá <i>nankai</i> e erra aqui; nas outras ${pnc.total - 1} formas com contador da tabela, ela acerta ${pnc.bate}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const e = exDe("おいくつですか。"), c = e.pt; return { enun: R`<p>Que quer dizer ${Z.pgNeg(e.jp, e.neg, 22)}?</p>`, fig: Z.cartao(e.jp, "", D),
        ...Z.alts(c, ["Quanto custa?", "Quantos você quer?", "Que horas são?", "Onde você mora?"], p), resp: c, dicas: [R`<p>O dicionário diz: "usado com crianças pequenas".</p>`, R`<p>Na fonte: <span lang="en">"${e.en}"</span>.</p>`], sol: R`<p><b>${c}</b> (tradução do site).</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const L = KA.filter((x) => x.part === "か"), x = pg(L, p, 0), c = x.elPt; return { enun: R`<p>Em ${Z.pgNeg(x.jp, x.neg, 22)} (${x.pt}), qual é o uso de か segundo a tabela das partículas?</p>`, fig: Z.cartao(x.jp, "", D),
        ...Z.alts(c, L.filter((y) => y.elPt !== c).map((y) => y.elPt), p), resp: c, dicas: [R`<p>Leia a tradução.</p>`, R`<p>Na fonte: <span lang="en">"${x.el}"</span>.</p>`], sol: R`<p><b>${c}</b>.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const x = ka("もう、食べたの？"), c = x.pt; return { enun: R`<p>Que quer dizer ${jp(x.jp, 22)}?</p>`, fig: Z.casas(["食べた", "の", "？"], D, { marca: [1] }),
        ...Z.alts(c, ["Já comi.", "Vamos comer?", "Quer comer?", "Ainda não comi."], p), resp: c, dicas: [R`<p>O の no fim, com entonação de pergunta.</p>`, R`<p>Na fonte: <span lang="en">"${x.en}"</span>.</p>`], sol: R`<p><b>${c}</b> (tradução do site). A tabela põe este の em "${x.elPt}".</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const e = pg(LAC, p, 5); return { enun: R`<p>Que palavra a fonte usa na lacuna: ${Z.pgNeg(e.jp, e.neg, 22, true)} (${e.pt})?</p>`, fig: Z.cartao(e.jp.split(e.w).join("＿"), "", D),
        ...Z.alts(e.w, famErr(e.w), p), resp: e.w, dicas: [R`<p>Família: ${pal(e.w).cat}.</p>`, R`<p>Leitura: <i>${romaji(e.w)}</i>.</p>`], sol: R`<p><b>${jp(e.w)}</b>, no sentido "${e.sent}". As alternativas erradas são de outra família.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const k = pg(["誰", "どこ", "いつ", "何"], p, 2), r = romaji(k); return { enun: R`<p>Escreva em letras latinas a palavra interrogativa que quer dizer "${pal(k).pt}".</p>`, fig: Z.cartao("？", pal(k).pt, D), txt: { v: [r], rot: "leitura" }, resp: r,
        dicas: [R`<p>Família: ${pal(k).cat}.</p>`, R`<p>Começa com <i>${r.slice(0, 1)}</i>.</p>`], sol: R`<p><b>${r}</b> (${jp(k)}).</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Quatro perguntas",
      enun: R`<p>Monte (ou escolha da fonte) a pergunta japonesa e diga como se lê a palavra interrogativa: (a) "Você entende?"; (b) "Quantos anos você tem?" (para uma criança); (c) "Qual dos dois?"; (d) "O que é isto?". (e) Explique por que ${jp("何")} se lê de jeitos diferentes em ${jp("何か")}, ${jp("何です")} e ${jp("何回")}, e por que ${jp("あそこには何もありません")} precisa da negativa.</p>`,
      fig: Z.casas(["か", "いくつ", "どちら", "何"], D),
      dicas: [R`<p>(a) e (d): か no fim; (b) お + いくつ; (c) duas opções.</p>`, R`<p>(e) A nota de uso do verbete 何 e a do verbete 何も.</p>`],
      sol: R`<p><b>(a)</b> ${jp("分かりますか？")} (tabela das partículas).</p><p><b>(b)</b> ${jp("おいくつですか。")} <i>o-ikutsu desu ka</i> (verbete 幾つ).</p>
        <p><b>(c)</b> ${jp("どちら")} <i>dochira</i>: ${uso("どちら", 0).pt}</p><p><b>(d)</b> ${jp("これは何ですか。")}, com 何 lido <i>nan</i> (montagem do site com o padrão das frases da fonte, como ${jp("ジョンさんの仕事は何ですか。")}).</p>
        <p><b>(e)</b> ${uso("何", 0).pt} Antes de contador, é o prefixo なん-. ${PG.indef["何も"].usos[0].pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "か・ど-", sub: "perguntas", ramos: [
      { nome: "か", sub: "pergunta", folhas: [{ rot: "polida", forma: "分かりますか" }, { rot: "informal", forma: "食べたの？" }] },
      { nome: "série do-", sub: "こ → ど", folhas: [{ rot: "qual", forma: "どれ" }, { rot: "onde", forma: "どこ" }] },
      { nome: "outras", sub: "palavras", folhas: [{ rot: "quem", forma: "誰" }, { rot: "quando", forma: "いつ" }] },
      { nome: "+ か / も", sub: "indefinidos", folhas: [{ rot: "algo", forma: "何か" }, { rot: "nada", forma: "何も" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Perguntas e palavras interrogativas</div>
        <div class="q">Em português, uma pergunta muda a entonação e, às vezes, a ordem. E em japonês?</div></div>
        <p>A gramática da fonte diz: "${N.pq_entoa.pt}" Neste tema: a partícula か e o の de pergunta, as palavras interrogativas do dicionário (quem, onde, quando, como…), a série do- e as formas com か, も e でも (alguém, ninguém, qualquer coisa).</p>
        ${F.chute({ q: "分かります = entende. Como você espera que seja \"Você entende?\"", ops: ["分かりますか", "か分かります", "分かりますの"], certa: 0, exp: "分かりますか: か vai no fim da frase. A tabela das partículas da fonte traz este exemplo." })}`),

      F.secao("ka", "A partícula か", R`
        ${F.formula(R`\text{frase} + \text{か} = \text{pergunta}`, "か no fim transforma a frase em pergunta")}
        ${nota("pq_ka")}${nota("pq_entoa")}
        <p>As frases de pergunta da gramática (transliteração da fonte; tradução do site):</p><ul>${FR.map(frLi).join("")}</ul>
        <div id="lab-ka"></div>
        ${F.caixa("pegadinha", R`<p><b>か não é só pergunta.</b> A tabela das partículas também o põe em alternativas (${Z.pgNeg(ka("これか、それか、どっちか選んでよ。").jp, ["これか", "それか"], 16)}), em "se" (${jp("行くか（どうか）分からない。", 16)}) e depois de uma interrogativa, deixando-a indefinida (${jp("どこかで見たことがある。", 16)}: "em algum lugar").</p>`)}`),

      F.secao("palavras", "As palavras interrogativas", R`
        ${F.formula(R`\text{こ} \to \text{ど}: \quad \text{これ} \to \text{どれ}, \;\; \text{ここ} \to \text{どこ}, \;\; \text{この} \to \text{どの}`, "A série do- sai da série ko-")}
        ${nota("pq_do")}${nota("pq_dem")}${nota("pq_outros")}
        ${tabPal}
        <div id="lab-pal"></div>
        ${F.demo("A série do-, medida", R`
          <p>(i) <b>Com uma palavra primeiro.</b> ${jp("これ")} (isto) → troca こ por ど → ${jp("どれ")}: "qual coisa?" na tabela de "Pronouns in Japanese".</p>
          <p>(ii) <b>Em geral.</b> A regra (leitura do site da frase da gramática) troca a primeira letra da palavra da série ko-.</p>
          <p>(iii) <b>A medida.</b> Nas duas tabelas da fonte (a do JG08 e a de "Pronouns in Japanese"), a troca refaz ${ps.bate} de ${ps.total} palavras da série do-.</p>
          <p>(iv) <b>Prova de que a medida serve:</b> trocando こ por あ, ela acerta ${Z.placarPgSerie({ estraga: true }).bate}.</p>`)}
        <div id="lab-serie"></div>
        ${F.caixa("pegadinha", R`<p><b>どれ ou どちら?</b> ${uso("どちら", 0).pt} ${uso("どちら", 1).pt}</p>`)}
        <p>Mais um aviso de uso, do verbete ${jp("なぜ")}: ${uso("なぜ", 0).pt}</p>`),

      F.secao("nani", "なに ou なん", R`
        ${F.formula(R`\text{何} + \text{だ, で, の} \to \text{なん} \qquad \text{何} + \text{contador} \to \text{なん-}`, "A leitura de 何 (nota de uso do verbete)")}
        <blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${uso("何", 0).pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${uso("何", 0).en}"</small></blockquote>
        <p>A regra acerta ${pn.bate} de ${pn.total - pn.duas} casos da fonte que ela decide; em ${pn.duas} casos antes de で ela não decide, e a fonte lê なん. Antes de contador, a regra do JG14 dá a leitura em ${pnc.bate} de ${pnc.total} formas (erra ${pnc.foge.map((k) => jp(k, 15)).join(", ")}).</p>
        <div id="lab-nani"></div>
        ${F.caixa("fisico", R`<p>Pense como físico: a nota de uso é uma "lei" com domínio de validade. Dentro do domínio (antes de か, も, だ, の, contador), ela prevê e acerta; na fronteira (antes de で), ela própria avisa que há dois estados possíveis, e só o contexto escolhe.</p>`)}`),

      F.secao("indef", "Interrogativa + か, も, でも", R`
        ${F.formula(R`\text{誰} + \text{か} = \text{alguém} \qquad \text{誰} + \text{も} (+\text{negativa}) = \text{ninguém}`, "か deixa indefinido; も, com negativa, nega tudo")}
        <div id="lab-indef"></div>
        <ul>${Object.values(PG.indef).flatMap((v) => v.ex).slice(0, 8).map(exLi).join("")}</ul>
        <p>Notas de uso: ${Object.entries(PG.indef).filter(([, v]) => v.usos.length).map(([k, v]) => `${jp(k, 16)}: ${v.usos.map((u) => u.pt).join(" ")}`).join(" · ")}</p>`),

      F.secao("treino", "Treino", R`
        <div id="lab-quiz"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: pôr か no lugar certo, escolher a interrogativa pela tradução, separar どちら (duas opções) de どれ (três ou mais), ler 何 como なに ou なん, e entender 何か, 何も e 誰も.</p>`)}
        ${F.caixa("ponte", R`<p>Para depois: か também liga uma pergunta dentro de outra frase (${jp("行くか（どうか）分からない。", 16)}, "não sei se ele vai"), e as formas com か e も (${jp("いつも")}, ${jp("どこか")}) viram palavras próprias, com sentidos que o dicionário separa. No JG19, as orações se juntam.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Pergunta: frase + か (${jp("分かりますか")}). Informal: só a entonação, ou の (${jp("食べたの？")}).</li>
        <li>Série do-: こ → ど (${jp("どれ")}, ${jp("どこ")}, ${jp("どの")}, ${jp("どんな")}, ${jp("どちら")}). Duas opções: どちら; três ou mais: どれ.</li>
        <li>${jp("何")}: なに; antes de だ, で, の e de contador, なん.</li>
        <li>${jp("誰")} quem, ${jp("いつ")} quando, ${jp("どう")} como, ${jp("なぜ")} / ${jp("どうして")} por quê, ${jp("いくら")} quanto, ${jp("いくつ")} quantos.</li>
        <li>+ か: alguém, algo, algum lugar. + も com negativa: ninguém, nada.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-ka"); e.outerHTML = F.lab("A partícula か e as outras perguntas", "lab-ka"); SIM.jaPgKa(document.getElementById("lab-ka"), F);
    e = document.getElementById("lab-pal"); e.outerHTML = F.lab("As palavras interrogativas no dicionário", "lab-pal"); SIM.jaPgPalavras(document.getElementById("lab-pal"), F);
    e = document.getElementById("lab-serie"); e.outerHTML = F.lab("A série do-: de demonstrativo a pergunta", "lab-serie"); SIM.jaPgSerie(document.getElementById("lab-serie"), F);
    e = document.getElementById("lab-nani"); e.outerHTML = F.lab("Nani ou nan? A nota de uso, medida", "lab-nani"); SIM.jaPgNani(document.getElementById("lab-nani"), F);
    e = document.getElementById("lab-indef"); e.outerHTML = F.lab("Interrogativa + か, も, でも", "lab-indef"); SIM.jaPgIndef(document.getElementById("lab-indef"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Que palavra interrogativa falta?", "lab-quiz"); SIM.jaPgQuiz(document.getElementById("lab-quiz"), F);
  },
});
