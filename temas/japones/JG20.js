/* Japonês JG20 · Keigo: os níveis de polidez.
   Nada de memória. Fontes: da Wikipedia em inglês, "Honorific speech in Japanese" (os três tipos de keigo, a tabela "Irregular
   respectful verb forms", os três níveis com 待つ, a escala de よろしく, os pedidos, os títulos, os prefixos お/ご e os exemplos de
   bikago) e "Japanese honorifics" (uma frase sobre cada título e sobre お/ご). Tudo em SIM.JA.KEIGO (GERADO), mais a tabela dos
   cinco níveis já usada no JG13 (SIM.JA.INFO.niveis).
   Do site, ditos na tela: as traduções; a explicação de por que a regra お〜になる quase nunca refaz a tabela. Medidas
   (calculadas na hora): coluna polida = forma -masu do JG09, 9 de 9 (11 verbos fora do banco); お〜になる acerta a forma
   respeitosa da tabela 1 de 14 (会う); お〜する acerta a humilde 0 de 16; 3 formas servem a mais de um verbo (いらっしゃる, 伺う,
   いただく). A tabela é, pelo título, a das formas irregulares: o placar baixo é o esperado, e o tema diz isso.
   Fora: a passiva respeitosa (-(r)areru) além da frase da fonte; teichōgo e bikago além das frases; gênero e grupos (in-group)
   além da frase dos sufixos.
   Conferência: tests/ja/JG20.js. */
F.registrar("japones/JG20", {
  retoma: ["JG09", "JG12", "JG13", "JG16"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, KG = JA.KEIGO, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const pm = Z.placarKgMasu(), pr = Z.placarKgRegra("resp"), ph = Z.placarKgRegra("hum"), MU = Z.kgMuitos(), QI = Z.kgQuizItens(), TI = Z.kgTipoItens(), V = KG.verbos;
    const lin = (en) => Z.kgLinha(en), M = KG.matsu, P = KG.pedidos, T = KG.titulos;
    const fs = (L) => L.map((f) => jp(f.k, 15)).join(" / ") || "—";
    const tabNiv = `<table class="tb"><tr><th>nível (JG13)</th><th>"isto é um livro"</th></tr>${JA.INFO.niveis.map((n) => `<tr><td>${n.nome}</td><td>${jp(n.jp, 16)} <i>${n.ro}</i></td></tr>`).join("")}</table>`;
    const tabM = `<table class="tb"><tr><th>na fonte</th><th>frase</th><th>tradução do site</th></tr>${M.map((m) => `<tr><td>${m.rotPt}</td><td>${jp(m.jp, 17)}<br><i>${m.ro}</i></td><td>${m.pt}<br><small lang="en">"${m.en}"</small></td></tr>`).join("")}</table>`;
    const tabT = `<table class="tb"><tr><th>título</th><th>mais ou menos</th><th>para quem (tradução do site)</th></tr>${T.map((t) => `<tr><td>${t.ja.map((k) => jp(k, 16)).join(", ")} <i>${t.r}</i></td><td>${t.eqPt}</td><td>${t.usoPt}</td></tr>`).join("")}</table>`;
    const resp = QI.filter((x) => x.col === "resp"), hum = QI.filter((x) => x.col === "hum");
    const formasDe = (it) => it.v[it.col].map((f) => f.k);

    const exemplos = F.exemplo({ titulo: "Keigo, passo a passo", casos: [
      { nome: "Um verbo, quatro formas", gerar: (p) => { const v = pg([lin("do"), lin("say"), lin("see / look / watch")], p, 0);
        return { enun: R`<p>Quais são as formas de ${jp(v.dic[0].k)} (${v.pt}) na tabela da fonte?</p>`, fig: Z.casas([v.dic[0].k, v.pol[0].k, v.resp[0].k, v.hum[0].k], D, { leit: ["dicionário", "polida", "respeitosa", "humilde"] }),
          passos: [R`<p>(i) Forma de dicionário, com a família e os amigos: ${jp(v.dic[0].k)}.</p>`, R`<p>(ii) Polida (teineigo), para quase todo o dia a dia: ${jp(v.pol[0].k)}, a forma -masu de sempre.</p>`,
            R`<p>(iii) Respeitosa (sonkeigo), para a ação de quem você respeita: ${fs(v.resp)}.</p>`, R`<p>(iv) Humilde (kenjōgo), para a sua própria ação: ${fs(v.hum)}. Nas duas últimas colunas, o verbo tem palavras próprias, e por isso está na tabela.</p>`], resp: `${v.resp[0].k} / ${v.hum[0].k}` }; } },
      { nome: "Quem é o sujeito?", gerar: (p) => ({ enun: R`<p>Por que ${jp(M[1].jp, 19)} usa になる e ${jp(M[2].jp, 19)} usa する?</p>`, fig: Z.casas(["お待ち", "になる", "お待ち", "する"], D, { marca: [1, 3] }),
          passos: [R`<p>(i) Em ${jp(M[1].jp)} quem espera é o professor: o respeito vai para o <b>sujeito</b> (${M[1].pt}).</p>`, R`<p>(ii) Em ${jp(M[2].jp)} quem espera somos nós, pelo professor: o respeito vai para o <b>objeto</b>, e quem fala se rebaixa (${M[2].pt}).</p>`,
            R`<p>(iii) As duas usam a mesma base, ${jp("お待ち")}: お + a base da forma -masu (${jp("待ちます")}).</p>`, R`<p>(iv) Por isso, diz a fonte, uma frase humilde dificilmente tem como sujeito uma terceira pessoa.</p>`], resp: "になる: respeito ao sujeito; する: respeito ao objeto" }) },
      { nome: "A escada de よろしく", gerar: (p) => ({ enun: R`<p>Ponha em ordem de polidez as formas de "conto com você, por favor" da fonte.</p>`, fig: Z.casas(["頼む", "頼みます", "お願いします", "…致します"], D),
          passos: P.map((x, i) => R`<p>(${["i", "ii", "iii", "iv", "v"][i]}) ${jp(x.jp, 17)} <i>${x.ro}</i>: ${x.uso}.</p>`), resp: P.map((x) => x.jp).join(" → ") }) }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const c = "três: polida, respeitosa e humilde";
        return { enun: R`<p>Em quantas categorias principais a fonte divide o keigo?</p>`, fig: Z.casas(["丁寧語", "尊敬語", "謙譲語"], D),
          ...Z.alts(c, ["duas: polida e rude", "cinco, sempre", "quatro: dicionário, polida, respeitosa e humilde", "uma só: a forma -masu"], p), resp: c, dicas: [R`<p>teineigo, sonkeigo, kenjōgo.</p>`, R`<p>Uma se dirige a quem ouve; as outras, a alguém de quem se fala.</p>`], sol: R`<p><b>${c}.</b></p>${nota("kg_tipos")}` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const it = pg(resp, p, 4), c = formasDe(it)[0];
        return { enun: R`<p>Qual é a forma respeitosa de ${it.v.dic.map((d) => jp(d.k)).join(" / ")} (${it.v.pt}) na tabela da fonte?</p>`, fig: Z.cartao(it.v.dic[0].k, "respeitosa?", D),
          ...Z.alts(c, Z.kgErradas(it), p), resp: c, dicas: [R`<p>Respeitosa: para a ação de quem você respeita.</p>`, R`<p>Não é a forma お〜になる de sempre: o verbo está na tabela das formas próprias.</p>`], sol: R`<p><b>${fs(it.v.resp)}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const it = pg(hum, p, 9), c = formasDe(it)[0];
        return { enun: R`<p>Qual é a forma humilde de ${it.v.dic.map((d) => jp(d.k)).join(" / ")} (${it.v.pt}) na tabela da fonte?</p>`, fig: Z.cartao(it.v.dic[0].k, "humilde?", D),
          ...Z.alts(c, Z.kgErradas(it), p), resp: c, dicas: [R`<p>Humilde: para a sua própria ação.</p>`, R`<p>Veja a coluna kenjōgo da tabela.</p>`], sol: R`<p><b>${fs(it.v.hum)}</b>.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(TI.filter((y) => y.col !== "pol"), p, 3), c = Z.KG_COL[x.col];
        return { enun: R`<p>Em que coluna da tabela da fonte está ${jp(x.k)} <i>${x.r}</i>?</p>`, fig: Z.cartao(x.k, "", D),
          ...Z.alts(c, Object.values(Z.KG_COL).concat(["rude (para inferiores)"]), p), resp: c, dicas: [R`<p>Não termina em ます: não é a polida.</p>`, R`<p>De quem é a ação: de quem você respeita, ou sua?</p>`], sol: R`<p><b>${c}</b>, na linha "${x.linhas.join("; ")}".</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const c = "o sujeito da frase";
        return { enun: R`<p>Segundo a fonte, a linguagem respeitosa (sonkeigo) mostra respeito a quem?</p>`, fig: Z.cartao("尊敬語", "sonkeigo", D),
          ...Z.alts(c, ["quem fala", "o objeto da frase, rebaixando quem fala", "só o ouvinte, nunca alguém de quem se fala", "a si mesmo"], p), resp: c, dicas: [R`<p>先生がお待ちになる: quem espera?</p>`, R`<p>A humilde é que vai para o objeto.</p>`], sol: R`<p><b>${c}.</b></p>${nota("kg_resp")}${nota("kg_hum")}` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const t = pg(T.filter((x) => x.r !== "tan"), p, 1), c = t.r;
        return { enun: R`<p>A tabela da fonte dá um título para "${t.usoPt}". Qual?</p>`, fig: Z.cartao("〜" + t.ja[t.ja.length - 1], "", D),
          ...Z.alts(c, T.filter((x) => x !== t).map((x) => x.r), p), resp: c, dicas: [R`<p>De igual para igual, para cima ou para baixo?</p>`, R`<p>Na fonte: <span lang="en">"${t.uso}"</span>.</p>`], sol: R`<p><b>${t.ja.map((k) => jp(k)).join(", ")} <i>${t.r}</i></b>: ${t.eqPt}.</p>${t.nota ? nota(t.nota) : ""}` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const c = "おいでになる";
        return { enun: R`<p>A fonte diz que ${jp("いらっしゃる")} serve de respeitosa para mais de um verbo. Na linha "vir / ir", qual é a outra forma respeitosa que a tabela escreve?</p>`, fig: Z.casas(["来る", "行く", "いる"], D),
          ...Z.alts(c, ["お来になる", "お行きになる", "参る", "伺う"], p), resp: c, dicas: [R`<p>Também termina em になる.</p>`, R`<p>Começa com おいで.</p>`], sol: R`<p><b>${jp(c)}</b>. Formas que servem a mais de um verbo na tabela: ${MU.map((x) => `${jp(x.k)} (${x.linhas.join("; ")})`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const c = "o-yomi ni naru";
        return { enun: R`<p>Pela regra que a fonte descreve (prefixo o-, forma em -i, terminação ni naru), qual é a forma respeitosa de ${jp("読む")} <i>yomu</i> (ler)?</p>`, fig: Z.casas(["お", "読み", "になる"], D, { marca: [0, 2] }),
          ...Z.alts(c, ["o-yomu ni naru", "yomi ni suru", "o-yome ni naru", "go-yomi ni naru"], p), resp: c, dicas: [R`<p>A forma em -i é a base de ${jp("読みます")}.</p>`, R`<p>読む é palavra de origem japonesa: お, não ご.</p>`], sol: R`<p><b>${c}</b>.</p>${nota("kg_son_verbo")}` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const c = "a tabela é a das formas irregulares: só entram verbos que têm forma própria";
        return { enun: R`<p>A regra お〜になる dá a forma respeitosa da tabela da fonte em só ${pr.bate} de ${pr.total} casos. Por quê?</p>`, fig: Z.casas(["お寝になる", "≠", "お休みになる"], D, { marca: [2] }),
          ...Z.alts(c, ["a regra está errada e a fonte não a usa", "a tabela está em outro dialeto", "a regra só vale para verbos do grupo 2", "a tabela mostra a fala informal"], p), resp: c, dicas: [R`<p>Leia o título da tabela.</p>`, R`<p>"Irregular respectful verb forms".</p>`], sol: R`<p><b>${c}.</b> O único acerto é ${pr.quais.map((k) => jp(k)).join(", ")}: ele está na tabela por causa da forma humilde, ${jp("お目に掛かる")}, que é própria (leitura do site).</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = "o mochi shimasu";
        return { enun: R`<p>A fonte dá um exemplo de forma humilde com prefixo e suru. Como fica ${jp("持つ")} <i>motsu</i> (carregar), quando você se oferece para carregar algo para alguém?</p>`, fig: Z.casas(["お", "持ち", "します"], D, { marca: [0, 2] }),
          ...Z.alts(c, ["o-mochi ni narimasu", "mochi itasu", "go-mochi shimasu", "o-motsu shimasu"], p), resp: c, dicas: [R`<p>Humilde: お + forma em -i + する (ou いたす).</p>`, R`<p>Com になる seria a respeitosa.</p>`], sol: R`<p><b>${c}</b>.</p>${nota("kg_ken_verbo")}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = P[3].jp;
        return { enun: R`<p>Na escada da fonte, qual forma fica logo acima de ${jp(P[2].jp)}?</p>`, fig: Z.casas(P.map((x) => x.jp.replace("よろしく", "")), D),
          ...Z.alts(c, [P[0].jp, P[1].jp, P[2].jp, P[4].jp], p), resp: c, dicas: [R`<p>Troca-se o polido します por um humilde.</p>`, R`<p>É o humilde de する na tabela.</p>`], sol: R`<p><b>${jp(c)}</b>: ${P[3].uso}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "go-chūmon";
        return { enun: R`<p>Num restaurante, como os funcionários chamam o pedido do cliente, segundo a fonte?</p>`, fig: Z.casas(["ご", "注文"], D, { marca: [0] }),
          ...Z.alts(c, ["chūmon", "o-chūmon", "chūmon-san", "chūmon-sama"], p), resp: c, dicas: [R`<p>O prefixo vai para as coisas de quem você respeita, não para as suas.</p>`, R`<p>chūmon é palavra de origem chinesa.</p>`], sol: R`<p><b>${c}</b>.</p>${nota("kg_chumon")}${nota("kg_ogo")}` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "sem título: só o nome";
        return { enun: R`<p>Um diretor apresenta um colega da própria empresa a um cliente. Segundo a fonte, como ele fala o nome do colega?</p>`, fig: Z.casas(["Niwa", "?"], D, { marca: [1] }),
          ...Z.alts(c, ["com さん", "com 様", "com 先生", "com くん"], p), resp: c, dicas: [R`<p>Na linguagem humilde, o próprio grupo fica "rebaixado".</p>`, R`<p>Os sufixos caem.</p>`], sol: R`<p><b>${c}.</b></p>${nota("kg_sufixo")}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "方 (kata)";
        return { enun: R`<p>Na linguagem respeitosa, por qual palavra se troca 人 (hito, pessoa), segundo a fonte?</p>`, fig: Z.cartao("人 → ?", "respeitosa", D),
          ...Z.alts(c, ["者 (mono)", "様 (sama)", "君 (kun)", "先生 (sensei)"], p), resp: c, dicas: [R`<p>者 (mono) é a troca da linguagem humilde.</p>`, R`<p>Um cliente é chamado assim.</p>`], sol: R`<p><b>${c}</b>.</p>${nota("kg_kata")}${nota("kg_mono")}` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = "no fim da frase, no verbo";
        return { enun: R`<p>Segundo a fonte, onde fica quase tudo o que marca formalidade, polidez e respeito numa frase japonesa?</p>`, fig: Z.casas(["先生が", "お待ち", "になる"], D, { marca: [2] }),
          ...Z.alts(c, ["no começo da frase", "no sujeito", "em partículas espalhadas pela frase", "só na entonação"], p), resp: c, dicas: [R`<p>Onde fica o verbo em japonês?</p>`, R`<p>JG05: o verbo fecha a frase.</p>`], sol: R`<p><b>${c}.</b></p>${nota("kg_fim")}` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const t = pg(T.filter((x) => ["san", "sama", "kun", "chan", "sensei", "senpai"].includes(x.r)), p, 0);
        return { enun: R`<p>Escreva em letras latinas o título da fonte para "${t.usoPt}".</p>`, fig: Z.cartao("〜?", t.usoPt.length < 40 ? t.usoPt : "", D), txt: { v: [t.r], rot: "título" }, resp: t.r,
          dicas: [R`<p>Na fonte: <span lang="en">"${t.uso}"</span>.</p>`, R`<p>Começa com <i>${t.r[0]}</i>.</p>`], sol: R`<p><b>${t.r}</b> (${t.ja.map((k) => jp(k)).join(", ")}).</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Atendendo um cliente",
      enun: R`<p>Você trabalha numa loja e fala com um cliente. Com a tabela da fonte: (a) como diz que o cliente "vê" o produto? (b) como diz que você "vê" o documento dele? (c) como pede "por favor, conto com o senhor", no nível de trabalho, e no nível acima? (d) Para dizer "nós esperamos pelo senhor", que frase da fonte serve, e por que não a com になる?</p>`,
      fig: Z.casas(["ご覧になる", "拝見する", "お願いします"], D, { marca: [0, 1] }),
      dicas: [R`<p>(a) e (b): a linha "ver" da tabela, colunas respeitosa e humilde.</p>`, R`<p>(d) になる vai para o sujeito: quem é o sujeito?</p>`],
      sol: R`<p><b>(a)</b> ${fs(lin("see / look / watch").resp)} (respeitosa: a ação é do cliente).</p><p><b>(b)</b> ${fs(lin("see / look / watch").hum)} (humilde: a ação é sua).</p>
        <p><b>(c)</b> ${jp(P[2].jp)} (${P[2].uso}); acima, ${jp(P[3].jp)}.</p><p><b>(d)</b> ${jp(M[2].jp)}: お〜する, humilde, porque quem espera somos nós. お〜になる mostra respeito ao sujeito, e a linguagem respeitosa não é usada para falar de si mesmo.</p>${nota("kg_son")}` });

    const mapa = SIM.ruMapaSvg({ centro: "敬語", sub: "keigo", ramos: [
      { nome: "polida", sub: "teineigo", folhas: [{ rot: "verbo", forma: "します" }, { rot: "cópula", forma: "です" }] },
      { nome: "respeitosa", sub: "sonkeigo", folhas: [{ rot: "fazer", forma: "なさる" }, { rot: "regra", forma: "お待ちになる" }] },
      { nome: "humilde", sub: "kenjōgo", folhas: [{ rot: "fazer", forma: "致す" }, { rot: "regra", forma: "お待ちする" }] },
      { nome: "títulos", sub: "depois do nome", folhas: [{ rot: "igual", forma: "さん" }, { rot: "acima", forma: "様" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Keigo</div>
        <div class="q">Em português, "o senhor" já é educado. Em japonês, até o verbo muda conforme quem faz a ação?</div></div>
        <p>Sim. "Fazer" é ${jp("する")} entre amigos, ${jp("します")} no dia a dia, ${jp("なさる")} quando quem faz é o cliente e ${jp("致す")} quando quem faz é você, para o cliente. Neste tema: os três tipos de keigo, a tabela dos verbos de forma própria, a regra お〜になる / お〜する, os pedidos e os títulos depois do nome.</p>
        ${F.chute({ q: "Quando o cliente \"come\", qual forma você espera?", ops: ["いただく", "召し上がる", "食べます"], certa: 1, exp: "召し上がる: é a forma respeitosa da tabela, para a ação de quem você respeita. いただく é a humilde, para a sua própria ação; 食べます é só a polida." })}`),

      F.secao("tipos", "Os três tipos", R`
        ${F.formula(R`\text{する} \to \text{します (polida)} \to \text{なさる (respeitosa)} \;/\; \text{致す (humilde)}`, "O mesmo verbo nos níveis da fonte")}
        ${nota("kg_tipos")}${nota("kg_ref")}${nota("kg_suru")}
        <p>A polida é a do JG13, com です e ます:</p>${nota("kg_teinei")}${nota("kg_teinei2")}
        ${tabNiv}`),

      F.secao("respeito", "Respeitosa e humilde: a tabela e a regra", R`
        ${F.formula(R`\text{respeitosa: } \text{お} + \text{base da forma -masu} + \text{になる} \qquad \text{humilde: } \text{お} + \text{base} + \text{する}`, "A regra que a fonte descreve")}
        ${nota("kg_son")}${nota("kg_son_poder")}${nota("kg_son_verbo")}
        ${nota("kg_ken")}${nota("kg_ken_verbo")}
        <p>Os três níveis com ${jp("待つ")} (esperar), como a fonte os dá:</p>${tabM}
        ${nota("kg_humobj")}
        ${F.demo("A regra お〜になる contra a tabela da fonte", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${jp("待つ")}: base de ${jp("待ちます")} = ${jp("待ち")}; お + 待ち + になる = ${jp("お待ちになる")}, a frase da fonte.</p>
          <p>(ii) <b>A coluna polida.</b> A forma -masu do JG09 refaz a coluna polida da tabela em ${pm.bate} de ${pm.total} verbos do banco (${pm.fora} formas são de verbos fora do banco).</p>
          <p>(iii) <b>A respeitosa.</b> A regra お〜になる dá a forma da tabela em ${pr.bate} de ${pr.total} casos (${pr.quais.map((k) => jp(k, 16)).join(", ")}); a humilde お〜する, em ${ph.bate} de ${ph.total}.</p>
          <p>(iv) <b>Por que tão pouco?</b> A tabela se chama "formas irregulares dos verbos respeitosos": ela existe justamente para listar os verbos em que a regra não vale. ${jp("会う")} deve estar nela por causa da forma humilde ${jp("お目に掛かる")} (leitura do site).</p>
          <p>(v) <b>O que isso ensina.</b> Para estes verbos, decora-se a tabela; para os outros, a fonte dá a regra (お〜になる, お〜する) com os exemplos ${jp("お待ちになる")}, <i>o-yomi ni naru</i> e <i>o mochi shimasu</i>.</p>`)}
        <div id="lab-tab"></div>
        <p>Algumas formas servem a mais de um verbo: ${MU.map((x) => `${jp(x.k, 16)} (${x.linhas.join("; ")})`).join(", ")}.</p>
        ${F.caixa("pegadinha", R`<p><b>A respeitosa nunca é para você.</b> ${nota("kg_son")} Para a sua ação, use a humilde: ${jp("拝見する")}, e não ${jp("ご覧になる")}. E uma forma pode ser humilde sem ninguém a quem servir: ${nota("kg_trem")}</p>`)}
        <div id="lab-quiz"></div>
        <div id="lab-tipo"></div>
        ${nota("kg_kata")}${nota("kg_mono")}`),

      F.secao("pedidos", "Pedidos: a escada de よろしく", R`
        <div id="lab-esc"></div>
        ${nota("kg_pedido_kure")}${nota("kg_pedido_kudasai")}${nota("kg_nasai")}`),

      F.secao("titulos", "Títulos depois do nome e os prefixos お, ご", R`
        ${tabT}
        <div id="lab-tit"></div>
        ${nota("kg_sufixo")}
        ${nota("kg_ogo")}${nota("kg_pref_uso")}${nota("kg_chumon")}${nota("kg_meio")}
        <p>Dois exemplos de "palavras embelezadas" (bikago) da fonte: ${KG.bikago.map((b) => `${jp(b.jp, 16)} <i>${b.ro}</i> (${b.pt})`).join("; ")}.</p>
        ${F.caixa("fisico", R`<p>Pense como físico: o keigo tem dois "eixos" independentes. Um mede a distância até quem ouve (polida: ます, です); o outro, a posição de quem faz a ação (respeitosa sobe o sujeito, humilde rebaixa quem fala). Por isso ${jp("いたします")} junta os dois: humilde no verbo, polida no ます, como a fonte diz em ${jp("する")}.</p>`)}`),

      F.secao("treino", "Treino", R`
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: reconhecer polida, respeitosa e humilde; trocar um verbo da tabela pela forma certa; decidir pela pessoa que faz a ação; ordenar formas de pedido; escolher o título depois do nome.</p>`)}
        ${F.caixa("ponte", R`<p>Para depois: a fonte cita também a terminação -(r)areru como respeitosa (<i>yomareru</i>), com a mesma cara da passiva. Na aba Leitura, as frases do dia a dia de um intercâmbio usam este tema.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Polida (teineigo): ます, です; para quase tudo.</li>
        <li>Respeitosa (sonkeigo): ação de quem você respeita; ${jp("なさる")}, ${jp("いらっしゃる")}, ${jp("召し上がる")}, ou お〜になる.</li>
        <li>Humilde (kenjōgo): a sua ação; ${jp("致す")}, ${jp("参る")}, ${jp("いただく")}, ou お〜する.</li>
        <li>Pedidos: ${jp("頼む")} → ${jp("頼みます")} → ${jp("お願いします")} → ${jp("お願い致します")} → ${jp("お願い申し上げます")}.</li>
        <li>Títulos: さん (igual), 様 (acima), くん, ちゃん, 先輩, 先生; na linguagem humilde, caem para quem é do próprio grupo.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("A tabela dos verbos de forma própria", "lab-tab"); SIM.jaKgTabela(document.getElementById("lab-tab"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a forma respeitosa ou humilde?", "lab-quiz"); SIM.jaKgQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-tipo"); e.outerHTML = F.lab("Polida, respeitosa ou humilde?", "lab-tipo"); SIM.jaKgTipo(document.getElementById("lab-tipo"), F);
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("A escada de よろしく", "lab-esc"); SIM.jaKgEscada(document.getElementById("lab-esc"), F);
    e = document.getElementById("lab-tit"); e.outerHTML = F.lab("Que título vai depois do nome?", "lab-tit"); SIM.jaKgTitulos(document.getElementById("lab-tit"), F);
  },
});
