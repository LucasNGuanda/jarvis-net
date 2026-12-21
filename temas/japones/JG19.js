/* Japonês JG19 · Juntar orações: conectores e orações que explicam um substantivo.
   Nada de memória. Fontes: da Wikipedia em inglês, "Japanese grammar" (frases com transliteração e tradução; frases de regra sobre
   o núcleo no fim, a forma atributiva, a forma continuativa, as palavras em -na e as "conjunções"; os exemplos da cópula) e a tabela
   de usos da "Japanese particles" (から, ので, のに, けど, が, し, と, なら, で, の). Tudo em SIM.JA.JUNT (GERADO): o gerador corta cada
   frase em pedaços marcados à mão e exige que, sem as marcas, sobre a frase da fonte letra por letra.
   Do site, ditos na tela: os pedaços de cada frase, a tradução, o sentido curto e a família de cada conector, o que vem depois de
   cada だ/な. Medidas (calculadas na hora): antes do conector, 2 de 20 orações terminam em ます/です (から e が); antes do
   substantivo, 0 de 15; だ ou な pela regra do site 13 de 13 (com "sempre だ", 9), e na tabela do JG11, な antes do nome 1 de 1 e
   だ no fim 2 de 2. A tabela de radicais da cópula da mesma página dá である como forma atributiva: mostrado, sem escolher.
   Fora: ば e たら como conectores (só as formas, no JG09), ながら, ため, の de explicação no fim da frase (んだ).
   Conferência: tests/ja/JG19.js. */
F.registrar("japones/JG19", {
  retoma: ["JG09", "JG11", "JG12", "JG13"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, U = JA.JUNT, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const sp = (t) => String(t).replace(/\.$/, "");
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const pol = Z.placarJnPol(), pn = Z.placarJnNa(), pnE = Z.placarJnNa({ estraga: true }), g11 = Z.jnNaJG11();
    const LAC = Z.jnLacunaItens(), REL = Z.jnRel("oracao"), NA = Z.jnNa(), K = Z.jnConectores();
    const sel = (sent, src) => U.con.find((c) => c.sent === sent && (!src || c.src === src));
    const rel = (subst, src) => U.rel.find((r) => r.subst === subst && (!src || r.src === src));
    const polCon = [...new Set(pol.con.pol)];
    const tabCon = `<table class="tb"><tr><th>conector</th><th>sentido (do site)</th><th>família (do site)</th><th>frases</th></tr>${Object.values(U.sent).map((s) => `<tr><td>${jp(s.con, 17)} <i>${s.r}</i></td><td>${s.pt}</td><td>${Z.JN_FAM_PT[s.fam]}</td><td>${U.con.filter((c) => U.sent[c.sent] === s).length}</td></tr>`).join("")}</table>`;
    const sentidos = [...new Set(Object.values(U.sent).map((s) => s.pt))];

    const exemplos = F.exemplo({ titulo: "Juntar orações, passo a passo", casos: [
      { nome: "Um conector entre duas orações", gerar: (p) => { const c = pg([sel("から/motivo", "pu:kara|肉を食べないから、ラーメンはだめだ。"), sel("ので/motivo", "pu:no de|テストがあるので、行けない。"), sel("けど/mas")], p, 0);
        return { enun: R`<p>Desmonte ${jp(c.jp, 20)} (${sp(c.pt)}).</p>`, fig: Z.casas([c.antes, c.con, c.depois.replace(/^、/, "")], D, { marca: [1] }),
          passos: [R`<p>(i) A primeira oração vai até o fim do verbo ou do adjetivo: ${jp(c.antes)}.</p>`, R`<p>(ii) Logo depois vem o conector ${jp(c.con)} <i>${U.sent[c.sent].r}</i>: "${c.sentPt}".</p>`,
            R`<p>(iii) A segunda oração fecha a frase: ${jp(c.depois.replace(/^、/, ""))}. A frase termina num verbo, num adjetivo ou na cópula, como diz a gramática.</p>`,
            R`<p>(iv) A ordem é a do núcleo no fim: o que vem antes do conector é a parte que depende; o principal fica por último.</p>`], resp: c.con }; } },
      { nome: "A oração antes do substantivo", gerar: (p) => { const r = pg([rel("ケーキ"), rel("人", "g047"), rel("水たまり")], p, 0);
        return { enun: R`<p>Em ${jp(r.jp, 20)}, que pedaço explica que substantivo?</p>`, fig: Z.casas([r.oracao.join(""), r.subst], D, { marca: [1] }),
          passos: [R`<p>(i) Ache o substantivo que a frase "explica": ${jp(r.subst)}.</p>`, R`<p>(ii) Tudo o que vem logo antes, até onde começa a oração, é a explicação: ${jp(r.oracao.join(""))}.</p>`,
            R`<p>(iii) Em português, a explicação vem depois, com "que": <b>${r.ptS}</b>. Em japonês, vem antes, sem palavra nenhuma no meio.</p>`,
            R`<p>(iv) O verbo da explicação está na forma simples (${jp(r.oracao[r.oracao.length - 1])}), não em ます: nas ${pol.rel.total} frases deste tema, nenhuma explicação termina em ます ou です.</p>`], resp: r.ptS }; } },
      { nome: "だ ou な?", gerar: (p) => { const a = NA.find((x) => x.w === "学校"), b = NA.find((x) => x.w === "禁煙");
        return { enun: R`<p>Por que a mesma frase tem ${jp("学校な")} e ${jp("禁煙だ")}: ${jp(a.jp, 20)}?</p>`, fig: Z.casas(["学校な", "ので", "禁煙だ"], D, { marca: [0, 2] }),
          passos: [R`<p>(i) ${jp("学校")} vem antes de ${jp("ので")}: a fonte diz que, antes de の (e de ので, のに), substantivo e adjetivo em -na levam な.</p>`,
            R`<p>(ii) ${jp("禁煙")} está no fim da frase: aí vem ${jp("だ")}.</p>`,
            R`<p>(iii) A regra do site (な antes de substantivo e de の; だ no resto) acerta ${pn.bate} de ${pn.total} casos das fontes; com "sempre だ", só ${pnE.bate}.</p>`], resp: "な antes de ので; だ no fim" }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const c = pg(LAC, p, 3), err = K.filter((k) => k !== c.con && !c.jp.includes(k));
        return { enun: R`<p>Que conector liga as duas orações de ${jp(c.jp, 20)} (${sp(c.pt)})?</p>`, fig: Z.cartao(c.jp, "", D),
          ...Z.alts(c.con, err, p), resp: c.con, dicas: [R`<p>Procure o fim da primeira oração.</p>`, R`<p>O conector vem logo depois do verbo, do adjetivo ou da cópula.</p>`], sol: R`<p><b>${jp(c.con)}</b>: ${Z.jnConHtml(c, 17)}. Sentido: ${c.sentPt}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const c = pg(LAC, p, 6), err = sentidos.filter((s) => s !== c.sentPt && !Object.values(U.sent).some((x) => x.pt === s && x.con === c.con));
        return { enun: R`<p>Em ${Z.jnConHtml(c, 20)}, o que quer dizer o conector em destaque?</p>`, fig: Z.cartao(c.con, "?", D),
          ...Z.alts(c.sentPt, err, p), resp: c.sentPt, dicas: [R`<p>Leia a frase inteira: o que a primeira oração é para a segunda?</p>`, R`<p>Na fonte: <span lang="en">"${c.en}"</span>.</p>`], sol: R`<p><b>${c.sentPt}</b>. ${Z.jnInfo(c.con).pt}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const c = pg(LAC, p, 9);
        return { enun: R`<p>Que conector a fonte usa na lacuna de ${Z.jnConHtml(c, 20, true)} (${sp(c.pt)})?</p>`, fig: Z.cartao(c.antes + "＿＿", "", D),
          ...Z.alts(c.con, Z.jnErradas(c.con), p), resp: c.con, dicas: [R`<p>A tradução fala de ${Z.JN_FAM_PT[c.fam]}.</p>`, R`<p>Os conectores dessa família estão na tabela do tema.</p>`], sol: R`<p><b>${jp(c.con)}</b> (${c.sentPt}). As outras opções são de outra família.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const r = pg(REL, p, 1), err = [...r.oracao, ...REL.filter((x) => x !== r).map((x) => x.subst)].filter((x) => x !== r.subst);
        return { enun: R`<p>Em ${jp(r.jp, 20)} (${sp(r.pt)}), a oração ${jp(r.oracao.join(""), 18)} explica que substantivo?</p>`, fig: Z.cartao(r.oracao.join("") + " → ?", "", D),
          ...Z.alts(r.subst, err, p), resp: r.subst, dicas: [R`<p>A explicação vem antes do que ela explica.</p>`, R`<p>Olhe a palavra logo depois da oração.</p>`], sol: R`<p><b>${jp(r.subst)}</b>: ${jp(r.oracao.join("") + r.subst)} = ${r.ptS}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const L = U.rel.filter((r) => Z.jnOrdens(r).erradas.length >= 3), r = pg(L, p, 0), o = Z.jnOrdens(r);
        return { enun: R`<p>Como a fonte diz "${r.ptS}"?</p>`, fig: Z.casas(emb4(r.oracao.concat([r.subst])), D),
          ...Z.alts(o.certa, [...o.erradas, r.oracao.join("") + "の" + r.subst], p), resp: o.certa, dicas: [R`<p>Núcleo no fim: o substantivo fecha o pedaço.</p>`, R`<p>Dentro da oração, a ordem também é a do japonês: o verbo por último.</p>`], sol: R`<p><b>${jp(o.certa)}</b>, como na frase da fonte ${jp(r.jp, 16)}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(NA, p, 4);
        return { enun: R`<p>Que letra a fonte escreve na lacuna de ${Z.jnNaHtml(x, 20, true)}?</p>`, fig: Z.cartao(x.w + "＿" + x.seg, "", D),
          ...Z.alts(x.f, ["だ", "な", "の", "に", "で"], p), resp: x.f, dicas: [R`<p>Olhe o que vem logo depois: ${jp(x.seg)} (${Z.JN_CAT[x.cat]}).</p>`, R`<p>Antes de substantivo e de の vem uma letra; no resto, outra.</p>`], sol: R`<p><b>${jp(x.f)}</b>: depois vem ${Z.JN_CAT[x.cat]}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const c = "em geral não vão para a forma polida (ます)";
        return { enun: R`<p>Segundo a gramática da fonte, o que os verbos que explicam um substantivo fazem com a polidez?</p>`, fig: Z.casas(["知っている", "人"], D, { marca: [0] }),
          ...Z.alts(c, ["vão sempre para a forma polida", "ficam no passado", "levam の no fim", "trocam る por な"], p), resp: c, dicas: [R`<p>A forma atributiva é "quase idêntica" à forma terminal, com uma exceção.</p>`, R`<p>Conte nas frases do tema: ${pol.rel.pol.length} de ${pol.rel.total} terminam em ます ou です.</p>`], sol: R`<p><b>${c}.</b></p>${nota("jn_attr")}` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const c = "rua por andando estava homem";
        return { enun: R`<p>A gramática da fonte traduz "o homem que estava andando pela rua" palavra por palavra, na ordem do japonês. Que ordem é essa?</p>`, fig: Z.casas(["rua", "andando", "homem"], D, { lat: [0, 1, 2] }),
          ...Z.alts(c, ["homem que estava andando pela rua", "homem rua por andando estava", "andando estava homem rua por", "estava andando homem pela rua"], p), resp: c, dicas: [R`<p>O homem é o núcleo: vai para o fim.</p>`, R`<p>Dentro da oração, o verbo também fica por último.</p>`], sol: R`<p><b>${c}.</b></p>${nota("jn_rua")}` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const c0 = sel("から/depois"), c = "depois de terminar";
        return { enun: R`<p>Em ${Z.jnConHtml(c0, 20)} (${c0.pt.replace("depois de terminar", "…")}), o que quer dizer ${jp("終わってから")}?</p>`, fig: Z.casas(["終わって", "から"], D, { marca: [1] }),
          ...Z.alts(c, ["porque terminou", "embora termine", "se terminar", "para terminar"], p), resp: c, dicas: [R`<p>Repare: antes de から está a forma -te, não a forma simples.</p>`, R`<p>Na fonte: <span lang="en">"${c0.en}"</span>.</p>`], sol: R`<p><b>${c}</b>: forma -te + から = "depois de". Com a forma simples, から é "porque", como em ${jp(sel("から/motivo").jp, 16)}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = "な";
        return { enun: R`<p>Complete com a letra que a fonte exige antes de のに, depois de substantivo ou adjetivo em -na: ${jp("静か＿のに")}.</p>`, fig: Z.cartao("静か＿のに", "", D),
          ...Z.alts(c, ["だ", "の", "で", "に"], p), resp: c, dicas: [R`<p>A linha de のに na tabela da fonte fala disso.</p>`, R`<p>É a mesma letra de ${jp("学校なので")}.</p>`], sol: R`<p><b>${jp(c)}</b>: ${Z.jnInfo("のに").pt} <small lang="en">(Na fonte: "Nouns and na-adjectives must be followed by na before using this particle.")</small> ${jp("静かなのに")} é montagem do site com essa frase.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const L = Z.jnLigaItens(), x = pg(L, p, 21), T = Object.keys(Z.JN_LIGA);
        const pal = x.tipo === "con" ? Z.jnConHtml(x.c, 20) : Z.jnRelHtml(x.r, 20), c = Z.JN_LIGA[x.tipo];
        return { enun: R`<p>O que liga as partes destacadas de ${pal}?</p>`, fig: Z.cartao(x.tipo === "con" ? x.c.con : x.r.subst, "", D),
          ...Z.alts(c, [...T.filter((t) => t !== x.tipo).map((t) => Z.JN_LIGA[t]), "uma partícula de fim de frase"], p), resp: c, dicas: [R`<p>Um conector fica entre duas orações; uma explicação fica colada antes de um substantivo.</p>`, R`<p>Com の no lugar do substantivo, a oração inteira vira substantivo.</p>`], sol: R`<p><b>${c}.</b></p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c0 = sel("し/alem"), c = "し";
        return { enun: R`<p>Que conector a fonte usa para ir somando razões, como em "é limpo, é espaçoso: este apartamento é bom"?</p>`, fig: Z.casas(["きれいだ", "＿", "広い", "＿"], D, { marca: [1, 3] }),
          ...Z.alts(c, ["から", "けど", "なら", "と"], p), resp: c, dicas: [R`<p>Na fonte: <span lang="en">"and what's more"</span>.</p>`, R`<p>É uma letra só.</p>`], sol: R`<p><b>${jp(c)}</b>: ${Z.jnConHtml(c0, 17)}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = polCon.join(" e ");
        return { enun: R`<p>Nas ${pol.con.total} frases com conector deste tema, antes de que conectores a fonte põe a forma polida (ます, です)?</p>`, fig: Z.casas(["降っています", "が"], D, { marca: [0] }),
          ...Z.alts(c, ["ので e のに", "けど e し", "と e なら", "nenhum"], p), resp: c, dicas: [R`<p>Uma das frases é ${jp("雨は降っていますが…")}.</p>`, R`<p>A outra é a do senhor Smith.</p>`], sol: R`<p><b>${c}</b>: ${U.con.filter((x) => Z.jnPolida(x.antes)).map((x) => Z.jnConHtml(x, 15)).join("; ")}. Antes do substantivo, nenhuma (${pol.rel.pol.length} de ${pol.rel.total}).</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "que são um tipo de advérbio";
        return { enun: R`<p>O que a gramática da fonte diz das "conjunções" ${U.conj.map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(" e ")}?</p>`, fig: Z.casas(U.conj.map((x) => x.k), D),
          ...Z.alts(c, ["que são partículas, como から", "que só aparecem no fim da frase", "que são formas da cópula", "que vêm sempre depois do verbo"], p), resp: c, dicas: [R`<p>Elas começam a frase; não se grudam no verbo como から.</p>`, R`<p>"As their English translations show…"</p>`], sol: R`<p><b>${c}.</b></p>${nota("jn_conj")}` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const r = rel("の", "g061"), c = "transforma \"nadar no mar\" num substantivo, o sujeito de \"é difícil\"";
        return { enun: R`<p>Em ${Z.jnRelHtml(r, 20)} (${sp(r.pt)}), o que faz o ${jp("の")}?</p>`, fig: Z.casas(["海で泳ぐ", "の", "は", "難しい"], D, { marca: [1] }),
          ...Z.alts(c, ["marca a posse: \"o mar de nadar\"", "faz uma pergunta", "liga duas orações como から", "é a cópula no fim da frase"], p), resp: c, dicas: [R`<p>Depois de ${jp("の")} vem ${jp("は")}: o pedaço é o assunto da frase.</p>`, R`<p>A tabela de ${jp("の")} na fonte fala de "nominalization".</p>`], sol: R`<p><b>${c}.</b> Como em ${jp("食べるのが大好き")} (adoro comer).</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const L = LAC.filter((c) => /^[a-z]+$/.test(U.sent[c.sent].r)), c = pg(L, p, 2), r = U.sent[c.sent].r;
        return { enun: R`<p>Escreva em letras latinas o conector que a fonte usa na lacuna de ${Z.jnConHtml(c, 20, true)} (${sp(c.pt)}).</p>`, fig: Z.cartao(c.antes + "＿＿", "", D), txt: { v: [r], rot: "conector" }, resp: r,
          dicas: [R`<p>Sentido: ${c.sentPt}.</p>`, R`<p>Começa com <i>${r.slice(0, 1)}</i>.</p>`], sol: R`<p><b>${r}</b> (${jp(c.con)}).</p>` }; } }),
    ];
    function emb4(a) { return a.length > 1 ? a.slice(1).concat(a.slice(0, 1)) : a; }

    const ch = sel("と/se", "g080"), chR = rel("水たまり");
    const chefao = F.chefao({ titulo: "Uma frase, três ligações",
      enun: R`<p>Na frase da fonte ${jp(ch.jp, 20)} (${sp(ch.pt)}): (a) que conector liga a primeira oração ao resto, e com que sentido? (b) que oração explica um substantivo, e qual é ele? (c) que forma liga "esquecer a aula" ao que vem depois? (d) por que o verbo antes de ${jp("水たまり")} não está em ます, se a fonte conta frases com ます antes de から e de が?</p>`,
      fig: Z.casas(["上がると", "忘れて", "当たっている", "水たまり"], D, { marca: [0, 1, 3] }),
      dicas: [R`<p>(a) e (c): olhe o fim de cada oração. (b) o que vem logo antes de um substantivo?</p>`, R`<p>(d) A gramática separa a forma atributiva da terminal.</p>`],
      sol: R`<p><b>(a)</b> ${jp("と")}: "${ch.sentPt}".</p><p><b>(b)</b> ${jp(chR.oracao.join(""))} explica ${jp(chR.subst)}: ${chR.ptS}. O ${jp("の")} de ${jp("日の")} marca o sujeito dentro da oração, como na tabela da fonte (${jp("彼の作ったケーキ")}).</p>
        <p><b>(c)</b> A forma -te ${jp("忘れて")} (JG12), que liga ações em sequência.</p><p><b>(d)</b> Antes do substantivo vai a forma atributiva, e nela os verbos em geral não vão para a forma polida; antes de conector, as frases da fonte trazem as duas (antes de から e de が).</p>${nota("jn_attr")}` });

    const mapa = SIM.ruMapaSvg({ centro: "から・のに", sub: "juntar orações", ramos: [
      { nome: "motivo", sub: "porque", folhas: [{ rot: "から", forma: "食べないから" }, { rot: "ので", forma: "あるので" }] },
      { nome: "contraste", sub: "mas", folhas: [{ rot: "けど", forma: "変だけど" }, { rot: "のに", forma: "してんのに" }] },
      { nome: "condição", sub: "se", folhas: [{ rot: "と", forma: "勉強すると" }, { rot: "なら", forma: "暑いなら" }] },
      { nome: "substantivo", sub: "explicado", folhas: [{ rot: "oração", forma: "知っている人" }, { rot: "の", forma: "泳ぐのは" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Juntar orações</div>
        <div class="q">Em português, "o bolo que ele fez" põe a explicação depois do bolo. E em japonês?</div></div>
        <p>Em japonês, tudo o que explica vem antes: ${jp("彼の作ったケーキ")}, "ele-fez-bolo". E as orações se juntam com um conector no fim da primeira: ${jp("テストがあるので、行けない")}, "tenho prova, por isso não posso ir". Neste tema: os conectores (${K.filter((k) => !["て", "で"].includes(k)).map((k) => jp(k, 18)).join(", ")}), a oração antes do substantivo e a escolha entre ${jp("だ")} e ${jp("な")}.</p>
        ${F.chute({ q: "Como você espera que se diga \"as pessoas que eu conheço\"?", ops: ["人 僕が知っている", "僕が知っている人", "僕が人知っている"], certa: 1, exp: "僕が知っている人: a oração vem antes, e o substantivo (人) fecha o pedaço. É a frase da fonte: 僕が知っている人は誰も来なかった." })}`),

      F.secao("conectores", "Conectores: a palavrinha no fim da primeira oração", R`
        ${F.formula(R`\text{oração 1} + \text{から} + \text{oração 2} \qquad \text{肉を食べない} + \text{から} + \text{ラーメンはだめだ}`, "O conector vem no fim da primeira oração")}
        ${nota("jn_fim")}
        <p>Os conectores das frases deste tema (o sentido curto e a família são do site; a frase de cada um é a da tabela da fonte):</p>
        ${tabCon}
        <div id="lab-con"></div>
        ${F.caixa("pegadinha", R`<p><b>${jp("が")} e ${jp("から")} têm dois papéis.</b> ${jp("が")} marca o sujeito (${jp("雨が上がる")}) e também é "mas" no fim de uma oração (${jp("好きだが")}). ${jp("から")} é "de" depois de substantivo (${jp("東京から")}), "porque" depois da forma simples e "depois de" depois da forma -te (${jp("終わってから")}). Quem decide é o que vem antes.</p>`)}
        <p>A forma -te do JG12 também junta orações: ${Z.jnConHtml(sel("て/e", "g011"), 17)} (${sp(sel("て/e", "g011").pt)}). E a da cópula, ${jp("で")}: ${Z.jnConHtml(sel("で/e"), 17)}.</p>
        ${nota("jn_cont")}
        <div id="lab-lac"></div>
        ${nota("jn_conj")}<p>Os exemplos da fonte: ${U.conj.map((x) => `${jp(x.k, 17)} <i>${x.r}</i> <small lang="en">("${x.en}")</small>`).join(", ")}. Elas abrem a frase seguinte; não se grudam no verbo.</p>`),

      F.secao("substantivo", "A oração que explica um substantivo", R`
        ${F.formula(R`\text{oração} + \text{substantivo} \qquad \text{彼の作った} + \text{ケーキ} = \text{o bolo que ele fez}`, "A explicação vem antes, sem palavra no meio")}
        ${nota("jn_head")}${nota("jn_rua")}
        ${F.demo("Antes do substantivo, sem ます: a conta nas frases da fonte", R`
          <p>(i) <b>Com uma frase primeiro.</b> Em ${jp("僕が知っている人は誰も来なかった")}, a oração ${jp("僕が知っている")} termina em ${jp("いる")}, forma simples, e logo depois vem ${jp("人")}.</p>
          <p>(ii) <b>O que a gramática diz.</b> A forma atributiva (a que vem antes do substantivo) é quase a mesma da forma de dicionário, "a não ser que, em geral, os verbos não vão para a forma polida".</p>
          <p>(iii) <b>A conta.</b> Nas ${pol.rel.total} explicações deste tema, ${pol.rel.pol.length} terminam em ます ou です.</p>
          <p>(iv) <b>O contraste.</b> Antes de conector, a fonte põe ます ou です em ${pol.con.pol.length} de ${pol.con.total} frases (${polCon.map((k) => jp(k, 16)).join(" e ")}). Logo, a forma polida "não cabe" antes do substantivo, mas cabe antes de alguns conectores.</p>
          <p>(v) <b>Limite da conta.</b> São poucas frases, e "em geral" não é "nunca": a conta confirma a frase da fonte nestas frases, não prova que ela vale sempre.</p>`)}
        ${nota("jn_attr")}
        <div id="lab-rel"></div>
        <p>Com ${jp("の")} no lugar do substantivo, a oração inteira vira substantivo: ${Z.jnRelHtml(rel("の", "g061"), 17)} (${sp(rel("の", "g061").pt)}). E dentro da explicação, o sujeito pode vir com ${jp("の")} em vez de ${jp("が")}: ${jp("彼の作ったケーキ")}, como diz a linha de ${jp("の")} na tabela da fonte.</p>
        <div id="lab-monta"></div>
        ${F.caixa("fisico", R`<p>Pense como físico: é como montar uma expressão de dentro para fora. Em ${jp("日の当たっている水たまり")}, primeiro se calcula "o sol bate" e o resultado vira um qualificador de "poça", que entra inteiro na frase maior. A ordem japonesa escreve o argumento antes da função; a portuguesa, a função antes do argumento.</p>`)}`),

      F.secao("dana", "だ ou な?", R`
        ${F.formula(R`\text{antes de substantivo ou de の} \to \text{な} \qquad \text{no fim ou antes de outro conector} \to \text{だ}`, "Regra do site, feita das frases da fonte e medida")}
        ${nota("jn_na")}
        <p>A regra acerta ${pn.bate} de ${pn.total} casos das frases da fonte; com "sempre だ", só ${pnE.bate}. Na tabela dos adjetivos do JG11, a forma antes do nome termina em な em ${g11.atrOk} de ${g11.atr.length}, e a do fim em だ em ${g11.presOk} de ${g11.pres.length}.</p>
        <div id="lab-na"></div>
        <p><small>A tabela de radicais da cópula da mesma página dá ${U.copAttr.map((k) => jp(k, 15)).join(", ")} como forma atributiva, e não ${jp("な")}. O site mostra as duas coisas e não escolhe.</small></p>`),

      F.secao("treino", "Treino", R`
        <div id="lab-tipo"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: achar o conector e o sentido dele, achar o substantivo que uma oração explica, pôr a explicação na ordem do japonês, escolher entre だ e な, separar から "porque" de てから "depois de".</p>`)}
        ${F.caixa("ponte", R`<p>Para depois: as formas condicionais em -ba e -tara do JG09 também juntam orações ("se…"), e a fonte do JG17 já usou -nakereba como "se não…". Na Leitura, frases compridas são cadeias destas peças: conector, forma -te, explicação antes do substantivo.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>O conector vem no fim da primeira oração: ${jp("から")}/${jp("ので")} (porque), ${jp("けど")}/${jp("が")}/${jp("のに")} (mas, embora), ${jp("し")} (e além disso), ${jp("と")}/${jp("なら")} (se).</li>
        <li>Forma -te + ${jp("から")} = depois de: ${jp("終わってから")}.</li>
        <li>A explicação vem antes do substantivo, em geral sem ます: ${jp("僕が知っている人")}.</li>
        <li>Oração + ${jp("の")} vira substantivo: ${jp("海で泳ぐのは難しい")}.</li>
        <li>な antes de substantivo e de の/ので/のに; だ no fim e antes dos outros conectores.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-con"); e.outerHTML = F.lab("Os conectores e as frases da fonte", "lab-con"); SIM.jaJnCon(document.getElementById("lab-con"), F);
    e = document.getElementById("lab-lac"); e.outerHTML = F.lab("Que conector falta?", "lab-lac"); SIM.jaJnLacuna(document.getElementById("lab-lac"), F);
    e = document.getElementById("lab-rel"); e.outerHTML = F.lab("A oração que explica um substantivo", "lab-rel"); SIM.jaJnRel(document.getElementById("lab-rel"), F);
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Monte: a oração antes do substantivo", "lab-monta"); SIM.jaJnMonta(document.getElementById("lab-monta"), F);
    e = document.getElementById("lab-na"); e.outerHTML = F.lab("だ ou な? A regra, medida nas frases", "lab-na"); SIM.jaJnNa(document.getElementById("lab-na"), F);
    e = document.getElementById("lab-tipo"); e.outerHTML = F.lab("O que liga as partes desta frase?", "lab-tipo"); SIM.jaJnTipo(document.getElementById("lab-tipo"), F);
  },
});
