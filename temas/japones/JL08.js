/* Japonês JL08 · Como usar um dicionário de kanji.
   Nada de memória. Fontes: Wikipedia em inglês, "Kanji" (seções Collation e Dictionaries: ordem por radical e traços, o exemplo de 桜,
   a convenção nos casos duvidosos, a ordem gojūon dos dicionários gerais, on em katakana e kun em hiragana, o ponto antes da
   okurigana, as leituras irregulares) e "Kangxi radicals" (a tabela dos 214 radicais; a página tem o aviso dos editores, mostrado);
   Wiktionary em inglês, o modelo {{Han char}} de cada um dos 80 kanji do primeiro ano (radical, traços além do radical, traços).
   Tudo em SIM.JA.DIC e SIM.JA.NOTAS (dc_*), GERADOS; leituras da aba Kanji (SIM.JA.KANJI).
   Do site, ditos na tela: a tradução do sentido dos radicais que os 80 usam; a ordem nos empates (mesmo radical e mesmos traços:
   a fonte não diz, e os treinos nunca os juntam); o verbete montado à moda do dicionário; a ordem das palavras só com letras da tabela
   básica. Medido na hora (números do dia no PROGRESSO.md): traços = traços do radical + traços além dele (78 de 80; fogem 花 e 草);
   kanji que são o próprio radical; divergências de traços entre as fontes (花, 草) e entre as duas marcas do verbete de 二.
   Forma que a fonte do site não desenha (o radical de 中, muitas variantes) não aparece: o radical vem pelo número e pelo nome.
   Conferência: tests/ja/JL08.js. */
F.registrar("japones/JL08", {
  retoma: ["JG04", "JG01"],
  html(F) {
    const R = String.raw, D = window.D, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, DC = JA.DIC, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const P = Z.placarDc(), PR = Z.dcPoolRad(), PT = Z.dcPoolTr(), PONTO = Z.dcComPonto(), POR = Z.dcPorRad();
    const K = (k) => Z.dcK(k), rs = (r) => `${Z.dcRadForma(r) ? Z.dcRadForma(r) + " " : ""}(nº ${r.n}, ${r.nome})`;
    const ordTxt = (L) => L.map((x) => x.k).join(" → ");
    const sakura = { tot: 10, rad: K("木").rad };
    const radsCom2 = [...POR.entries()].filter(([, L]) => L.length >= 2).map(([n]) => Z.dcRad(n));
    const lin = (x) => `${jp(x.k, 16)}: radical ${Z.dcRadHtml(x.rad, 15)} nº ${x.rn}, +${x.as}, ${x.sn} traços`;

    const exemplos = F.exemplo({ titulo: "O dicionário de kanji, passo a passo", casos: [
      { nome: "Achar um kanji pelo radical", gerar: (p) => { const x = p ? K("森") : esc(PT.filter((y) => y.rad.r));
        return { enun: R`<p>Como se acha ${jp(x.k)} (${x.K.pt}) num dicionário de kanji?</p>`, fig: Z.cartao(x.k, `${x.sn} traços`, D),
          passos: [R`<p>(i) <b>O radical.</b> O verbete põe ${jp(x.k)} sob o radical ${Z.dcRadHtml(x.rad, 18)}, ${Z.dcRadTxt(x.rad)}, de ${x.rad.tr} traço${x.rad.tr > 1 ? "s" : ""}.</p>`,
            R`<p>(ii) <b>Os traços além do radical.</b> ${x.sn} − ${x.rad.tr} = ${x.as}. Dentro do radical, ${jp(x.k)} fica entre os de ${x.as} traço${x.as > 1 ? "s" : ""}.</p>`,
            R`<p>(iii) <b>No índice.</b> Vá ao radical nº ${x.rn} e desça até o grupo de +${x.as}: ali está o verbete.</p>`], resp: `radical nº ${x.rn}, +${x.as}` }; } },
      { nome: "Ordenar quatro kanji", gerar: (p) => { const L = p ? ["森", "休", "円", "学"].map(K) : Z.dcSorteiaOrdem(Math.random), O = Z.dcOrdem(L);
        return { enun: R`<p>Em que ordem um dicionário de kanji põe ${L.map((x) => jp(x.k)).join(", ")}?</p>`, fig: Z.casas(L.map((x) => x.k), D, { leit: L.map((x) => `nº ${x.rn}, +${x.as}`) }),
          passos: [R`<p>(i) Ache o radical e os traços além dele de cada um: ${L.map(lin).join("; ")}.</p>`, R`<p>(ii) Ordene pelo número do radical; no empate, pelos traços além dele.</p>`,
            R`<p>(iii) ${ordTxt(O)}.</p>`], resp: ordTxt(O) }; } },
      { nome: "Ler o verbete", gerar: (p) => { const k = p ? "大" : esc(PONTO).k, v = Z.dcVerbete(k);
        return { enun: R`<p>Como um dicionário de kanji escreve as leituras de ${jp(k)} (${v.x.K.pt})?</p>`, fig: Z.cartao(k, "on? kun?", D),
          passos: [R`<p>(i) <b>On em katakana.</b> ${v.on.map((o) => `${jp(o.hira, 17)} → ${jp(o.kata, 17)} <i>${o.r}</i>`).join(", ") || "—"}.</p>`,
            R`<p>(ii) <b>Kun em hiragana, com o ponto antes da okurigana.</b> ${v.kun.map((l) => `${jp(l.dic, 17)} <i>${l.r}</i>`).join(", ") || "—"}.</p>`,
            R`<p>(iii) O ponto separa o que é leitura do kanji do que se escreve em kana depois dele: em ${jp(v.kun.find((l) => l.dic.includes(".")) ? v.kun.find((l) => l.dic.includes(".")).dic : "—", 16)}, só o que vem antes do ponto pertence ao kanji.</p>`], resp: v.on.map((o) => o.kata).concat(v.kun.map((l) => l.dic)).join(", ") }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const c = "pelo radical principal e, dentro de cada radical, pelo número de traços";
        return { enun: R`<p>Segundo a fonte, como os kanji costumam ser ordenados num dicionário de caracteres?</p>`, fig: Z.casas(["木", "本", "村", "林"], D, { leit: ["+0", "+1", "+3", "+4"] }),
          ...Z.alts(c, ["pela leitura on, na ordem do kana", "pelo número total de traços, sem olhar o radical", "pela ordem em que as crianças aprendem na escola", "pelo sentido, juntando os parecidos"], p), resp: c,
          dicas: [R`<p>Primeiro um componente comum, depois uma contagem.</p>`, R`<p>O componente chama-se radical.</p>`], sol: R`<p><b>${c}.</b></p>${nota("dc_ord")}` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(PR, p, 13), c = rs(x.rad);
        return { enun: R`<p>Sob que radical um dicionário de kanji põe ${jp(x.k)} (${x.K.pt})?</p>`, fig: Z.cartao(x.k, `${x.sn} traços`, D),
          ...Z.alts(c, Z.dcRadOps(x).map(rs), p), resp: c, dicas: [R`<p>Procure um pedaço do kanji que também é um kanji que você já viu.</p>`, R`<p>São ${x.rad.tr} traço${x.rad.tr > 1 ? "s" : ""} do radical e ${x.as} além dele.</p>`],
          sol: R`<p><b>${c}</b>: ${Z.dcRadTxt(x.rad)}, mais ${x.as} traço${x.as > 1 ? "s" : ""} (verbete do Wiktionary).</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(PT, p, 2);
        return { enun: R`<p>${jp(x.k)} (${x.K.pt}) tem ${x.sn} traços e fica sob o radical ${Z.dcRadHtml(x.rad, 20)}, de ${x.rad.tr} traço${x.rad.tr > 1 ? "s" : ""}. Com quantos traços além do radical o dicionário o classifica?</p>`, fig: Z.cartao(x.k, `${x.sn} traços`, D),
          num: { v: x.as, tol: 0 }, resp: `${x.as}.`, dicas: [R`<p>Total menos o radical.</p>`, R`<p>${x.sn} − ${x.rad.tr}.</p>`], sol: R`<p>Conta: ${x.sn} − ${x.rad.tr} = <b>${x.as}</b>.</p>`, py: `${x.sn} - ${x.rad.tr}` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(PT, p, 9);
        return { enun: R`<p>No dicionário, ${jp(x.k)} (${x.K.pt}) aparece sob o radical ${Z.dcRadHtml(x.rad, 20)} (${x.rad.tr} traço${x.rad.tr > 1 ? "s" : ""}), no grupo de +${x.as}. Quantos traços tem o kanji?</p>`, fig: Z.cartao(x.k, "quantos traços?", D),
          num: { v: x.sn, tol: 0 }, resp: `${x.sn}.`, dicas: [R`<p>Radical mais o que vem além dele.</p>`, R`<p>${x.rad.tr} + ${x.as}.</p>`], sol: R`<p>Conta: ${x.rad.tr} + ${x.as} = <b>${x.sn}</b>, o número do verbete.</p>`, py: `${x.rad.tr} + ${x.as}` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => {
        return { enun: R`<p>A fonte dá um exemplo: ${jp("桜")} (cerejeira) é classificado como caractere de ${sakura.tot} traços sob o radical ${jp("木")}, de ${sakura.rad.tr}. Com quantos traços além do radical ele aparece no índice?</p>`, fig: Z.cartao("桜", `${sakura.tot} traços`, D),
          num: { v: sakura.tot - sakura.rad.tr, tol: 0 }, resp: `${sakura.tot - sakura.rad.tr}.`, dicas: [R`<p>É a mesma conta de antes.</p>`, R`<p>${sakura.tot} − ${sakura.rad.tr}.</p>`], sol: R`<p>Conta do site: ${sakura.tot} − ${sakura.rad.tr} = <b>${sakura.tot - sakura.rad.tr}</b>.</p>${nota("dc_sakura")}`, py: `${sakura.tot} - ${sakura.rad.tr}` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const k = pg(["大", "学", "休", "生", "出", "森"].filter((y) => Z.dcVerbete(y).on.length), p, 1), v = Z.dcVerbete(k), o = v.on[0], c = o.kata;
        const outros = Z.dcTodos().filter((y) => y.k !== k).flatMap((y) => Z.dcVerbete(y.k).on.map((z) => z.kata)).filter((z) => z !== c);
        return { enun: R`<p>A leitura on de ${jp(k)} é <i>${o.r}</i>. Como um dicionário de kanji a escreve?</p>`, fig: Z.cartao(k, `on: ${o.r}`, D),
          ...Z.alts(c, [o.hira, ...(v.kun[0] ? [Z.paraKata(v.kun[0].kana)] : []), ...outros.slice(0, 6)], p), resp: c, dicas: [R`<p>On e kun usam escritas diferentes no verbete.</p>`, R`<p>On: a escrita das palavras estrangeiras.</p>`],
          sol: R`<p><b>${jp(c)}</b>, em katakana.</p>${nota("dc_onkun")}` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const y = pg(PONTO, p, 5), c = y.l.dic, sem = c.replace(".", ""), ls = [...sem];
        const outros = ls.slice(1).map((_, i) => ls.slice(0, i + 1).join("") + "." + ls.slice(i + 1).join("")).filter((z) => z !== c);
        return { enun: R`<p>Como um dicionário de kanji escreve a leitura kun <i>${y.l.r}</i> de ${jp(y.k)}, com o separador da okurigana?</p>`, fig: Z.cartao(y.k, `kun: ${y.l.r}`, D),
          ...Z.alts(c, [...outros, sem, Z.paraKata(c), ...PONTO.filter((z) => z.k !== y.k).map((z) => z.l.dic).slice(0, 4)], p), resp: c, dicas: [R`<p>O ponto vem logo depois da parte que é leitura do kanji.</p>`, R`<p>Kun: em hiragana.</p>`],
          sol: R`<p><b>${jp(c)}</b>: antes do ponto, a leitura do kanji; depois, a okurigana.</p>${nota("dc_sep")}` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const L = p ? ["面積", "確率", "光", "摩擦"].map((k) => Z.dcPalavras().find((w) => w.k === k)).filter(Boolean) : Z.dcSorteiaPal(Math.random), O = L.slice().sort((a, b) => Z.dcCmpKana(a.kana, b.kana)), c = `${O[0].k} (${O[0].kana})`;
        return { enun: R`<p>Qual destas palavras vem primeiro num dicionário geral japonês?</p>`, fig: Z.casas(L.map((w) => w.k), D, { leit: L.map((w) => w.kana) }),
          ...Z.alts(c, L.slice(1).map((w) => `${w.k} (${w.kana})`).concat(L.filter((w) => w !== O[0]).map((w) => `${w.k} (${w.kana})`), ["nenhuma: o dicionário ordena pelos kanji"]), p), resp: c,
          dicas: [R`<p>O dicionário geral olha o kana, não o kanji.</p>`, R`<p>Ordem da tabela: a, i, u, e, o; ka, ki, ku…</p>`], sol: R`<p><b>${c}</b>. Pelo kana: ${O.map((w) => `${jp(w.k, 15)} ${jp(w.kana, 14)}`).join(" → ")}.</p>${nota("dc_gojuon")}` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const L = p ? ["校", "円", "気", "右"].map(K) : Z.dcSorteiaOrdem(Math.random), O = Z.dcOrdem(L), c = ordTxt(O);
        const porTot = L.slice().sort((a, b) => a.sn - b.sn || a.K.n - b.K.n), aba = L.slice().sort((a, b) => a.K.n - b.K.n), inv = O.slice().reverse(), troca = [O[1], O[0], O[2], O[3]];
        return { enun: R`<p>Em que ordem um dicionário de kanji põe ${L.map((x) => jp(x.k)).join(", ")}?</p>`, fig: Z.casas(L.map((x) => x.k), D),
          ...Z.alts(c, [porTot, aba, inv, troca, [O[0], O[2], O[1], O[3]], [O[0], O[1], O[3], O[2]], [O[3], O[0], O[1], O[2]]].map(ordTxt), p), resp: c, dicas: [R`<p>Ache o radical de cada um e o número dele na tabela.</p>`, R`<p>${L.map((x) => `${x.k}: nº ${x.rn}, +${x.as}`).join("; ")}.</p>`],
          sol: R`<p><b>${c}</b>: ${O.map(lin).join("; ")}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const r = pg(radsCom2, p, radsCom2.findIndex((x) => x.n === 75)), L = POR.get(r.n);
        return { enun: R`<p>Dos 80 kanji do primeiro ano, quantos um dicionário de kanji põe sob o radical ${Z.dcRadHtml(r, 22)} (${Z.dcRadTxt(r)})?</p>`, fig: Z.cartao(Z.dcRadForma(r) || "?", `radical nº ${r.n}`, D),
          num: { v: L.length, tol: 0 }, resp: `${L.length}.`, dicas: [R`<p>Use o índice por radical da página.</p>`, R`<p>Comece por ${jp(L[0].k, 16)}.</p>`], sol: R`<p>São <b>${L.length}</b>: ${L.map((x) => jp(x.k, 16)).join(" ")} (verbetes do Wiktionary).</p>`, py: `${L.length}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const PRO = P.proprio.filter((k) => k !== "王"), c = pg(PRO, p, 8), er = Z.dcTodos().filter((x) => !Z.dcEhRadical(x.k)).map((x) => x.k);
        return { enun: R`<p>Qual destes kanji é, ele mesmo, uma forma da tabela dos 214 radicais?</p>`, fig: Z.cartao("？", "é um radical?", D),
          ...Z.alts(c, p ? er.slice(0, 6) : er, p), resp: c, dicas: [R`<p>Os outros têm um pedaço a mais além do radical.</p>`, R`<p>No verbete, ele fica com 0 traço além do radical.</p>`],
          sol: R`<p><b>${jp(c)}</b>: o verbete dá +0. Dos 80 kanji, ${P.proprio.length} são uma forma da tabela dos radicais.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const r = pg(radsCom2, p, 3), c = `${r.nome} (${r.nomeR})`;
        return { enun: R`<p>Que nome japonês a tabela de Kangxi da fonte dá ao radical ${Z.dcRadHtml(r, 22)}, nº ${r.n}?</p>`, fig: Z.cartao(Z.dcRadForma(r) || "?", `nº ${r.n}`, D),
          ...Z.alts(c, radsCom2.filter((x) => x !== r).map((x) => `${x.nome} (${x.nomeR})`), p), resp: c, dicas: [R`<p>A tabela escreve o nome em hiragana, com a leitura em letras latinas ao lado.</p>`, R`<p>Sentido: ${Z.dcRadSentido(r)}.</p>`],
          sol: R`<p><b>${jp(r.nome)} <i>${r.nomeR}</i></b>, sentido ${Z.dcRadSentido(r)} (tabela "Kangxi radicals").</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "a convenção decide qual radical se usa";
        return { enun: R`<p>Segundo a fonte, o que acontece quando um kanji não tem radical evidente, ou tem mais de um?</p>`, fig: Z.cartao("？", "qual radical?", D),
          ...Z.alts(c, ["o kanji fica fora do dicionário", "usa-se sempre o pedaço da esquerda", "usa-se sempre o pedaço com mais traços", "o kanji aparece sob todos os radicais possíveis"], p), resp: c,
          dicas: [R`<p>A fonte não dá uma regra geométrica.</p>`, R`<p>Uma palavra só: costume.</p>`], sol: R`<p><b>${c}.</b></p>${nota("dc_conv")}` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "pela escrita em kana, na ordem gojūon";
        return { enun: R`<p>E um dicionário GERAL (de palavras, não de caracteres): como ele ordena as entradas, inclusive as escritas com kanji?</p>`, fig: Z.casas(["あ", "い", "う", "え", "お"], D),
          ...Z.alts(c, ["pelo radical e pelos traços do primeiro kanji", "pela leitura em letras latinas, de a a z", "pelo número de traços da palavra inteira", "pela frequência de uso"], p), resp: c,
          dicas: [R`<p>O kana reflete a pronúncia.</p>`, R`<p>A ordem da tabela do kana tem nome próprio.</p>`], sol: R`<p><b>${c}.</b></p>${nota("dc_gojuon")}` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const x = K(pg(P.div, p, 0)), c = `${x.sn} e ${x.snWp}`;
        return { enun: R`<p>Quantos traços o verbete do Wiktionary dá a ${jp(x.k)} (${x.K.pt}), e quantos a tabela da Wikipedia (a da aba Kanji)?</p>`, fig: Z.cartao(x.k, "quantos traços?", D),
          ...Z.alts(c, [`${x.sn} e ${x.sn}`, `${x.snWp} e ${x.snWp}`, `${x.snWp} e ${x.sn}`, `${x.sn + 1} e ${x.snWp}`], p), resp: c, dicas: [R`<p>As duas fontes não concordam.</p>`, R`<p>A diferença é de um traço.</p>`],
          sol: R`<p><b>${c}</b>. O site mostra as duas e não escolhe; o radical dele, ${Z.dcRadTxt(x.rad)}, tem ${x.rad.tr} traços na tabela de Kangxi e ${x.rad.varFora ? `${x.rad.varFora} variante que a fonte do site não desenha` : "variantes"}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const x = K("王"), c = String(x.as).replace("-", "−");
        return { enun: R`<p>${jp("王")} (${x.K.pt}) tem ${x.sn} traços e fica sob o radical ${Z.dcRadHtml(x.rad, 20)}, nº ${x.rn}, de ${x.rad.tr} traços (a tabela lista ${jp("王", 18)} como variante dele). Que número "além do radical" o verbete escreve?</p>`, fig: Z.cartao("王", `${x.sn} traços`, D),
          ...Z.alts(c, ["0", "1", String(x.sn), String(x.rad.tr + x.sn)], p), resp: c, dicas: [R`<p>Faça a conta de sempre: total menos radical.</p>`, R`<p>${x.sn} − ${x.rad.tr}.</p>`],
          sol: R`<p><b>${c}</b>: ${x.sn} − ${x.rad.tr} = ${c}. O kanji tem um traço a menos que a forma principal do radical, e o verbete registra isso com um número negativo.</p>` }; } }),
    ];

    const CH = ["休", "森", "学", "円", "気"].map(K), CHO = Z.dcOrdem(CH);
    const chefao = F.chefao({ titulo: "Um índice inteiro de cabeça", enun: R`<p>${CH.map((x) => jp(x.k, 24)).join(" · ")}</p><p>(a) Diga o radical de cada um (número e nome) e os traços além dele. (b) Ponha os cinco na ordem de um dicionário de kanji. (c) Escreva as leituras de cada um como o verbete as escreve.</p>`,
      fig: Z.casas(CH.map((x) => x.k), D),
      dicas: [R`<p>Em cada um, procure o pedaço que também é um kanji da aba Kanji; o índice da página serve para conferir.</p>`, R`<p>Ordene primeiro pelo número do radical: ${CH.map((x) => `${x.k} nº ${x.rn}`).join(", ")}.</p>`],
      sol: R`<p><b>(a)</b> ${CH.map(lin).join("; ")}.</p><p><b>(b)</b> ${ordTxt(CHO)}.</p><p><b>(c)</b> ${CH.map((x) => { const v = Z.dcVerbete(x.k); return `${jp(x.k, 15)}: ${v.on.map((o) => jp(o.kata, 15)).join(", ")}${v.kun.length ? " · " + v.kun.map((l) => jp(l.dic, 15)).join(", ") : ""}`; }).join("; ")}.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "dicionário", sub: "de kanji", ramos: [
      { nome: "radical", sub: "214 (Kangxi)", folhas: [{ rot: "nº 75", forma: "木" }, { rot: "nº 30", forma: "口" }] },
      { nome: "traços", sub: "além do radical", folhas: [{ rot: "+8", forma: "森" }, { rot: "+1", forma: "本" }] },
      { nome: "verbete", sub: "on e kun", folhas: [{ rot: "on", forma: "ダイ" }, { rot: "kun", forma: "おお.きい" }] },
      { nome: "palavras", sub: "pelo kana", folhas: [{ rot: "1º", forma: "あ" }, { rot: "2º", forma: "い" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Leitura e tradução</div>
        <div class="q">Você acha um kanji que não sabe ler, por exemplo ${jp("森", 26)}. Sem saber a leitura, como se acha ele num dicionário?</div>
        <p>Pelo desenho: o dicionário de kanji agrupa os caracteres pelo <b>radical</b>, um componente comum, e dentro de cada radical conta os <b>traços</b>. ${jp("森")} fica sob ${jp("木")} (árvore), com 8 traços além dele. Neste tema: os 214 radicais da tabela de Kangxi, o índice dos 80 kanji da aba Kanji, como o verbete escreve as leituras e como um dicionário de palavras ordena pelo kana.</p></div>
        ${F.chute({ q: "Num dicionário de kanji, quem vem antes: 本 (radical 木, +1) ou 休 (radical 人, +4)?", ops: ["本: tem menos traços além do radical.", "休: o radical 人 (nº 9) vem antes do 木 (nº 75).", "Tanto faz: a ordem é pela leitura."], certa: 1, exp: "Primeiro vale o número do radical: 人 é o nº 9, 木 é o nº 75. Os traços além do radical só decidem dentro do mesmo radical." })}`),

      F.secao("radicais", "Os radicais e a ordem do dicionário", R`
        ${F.formula(R`\text{ordem} = (\text{nº do radical},\ \text{traços além do radical})`, "Como se ordena num dicionário de kanji")}
        ${nota("dc_ord")}${nota("dc_sakura")}${nota("dc_conv")}
        ${nota("dc_kx")}${nota("dc_kxpop")}
        ${F.caixa("pegadinha", R`<p><b>Aviso da própria fonte.</b> A página "Kangxi radicals" da Wikipedia traz o aviso dos editores de que faltam citações e de que ela se apoia numa só fonte. O site usa a tabela dela assim mesmo (número, forma, traços, sentido e nome) e diz isso aqui. A fonte do site não desenha ${DC.rad.filter((r) => !r.r).length} das 214 formas principais e muitas variantes: essas aparecem pelo número.</p>`)}
        <div id="lab-rad"></div>`),

      F.secao("tracos", "Os traços além do radical", R`
        ${F.formula(R`\text{traços do kanji} = \text{traços do radical} + \text{traços além do radical}`, "A conta que o índice usa")}
        ${F.demo("Fato medido: a conta fecha em quase todos", R`
          <p><b>Afirmação.</b> Os traços do kanji são os traços do radical (tabela de Kangxi) mais os traços além do radical (verbete).</p>
          <p><b>Conta.</b> Nos ${P.n} kanji da aba Kanji, a conta fecha em <b>${P.soma}</b>. Fogem ${P.foge.map((k) => { const x = K(k); return `${jp(k, 16)} (${x.rad.tr} + ${x.as} = ${x.rad.tr + x.as}; o verbete conta ${x.sn})`; }).join(" e ")}: os dois ficam sob ${Z.dcRadHtml(K(P.foge[0]).rad, 16)}, cuja variante a fonte do site não desenha, e a tabela não diz quantos traços a variante tem. O site não explica a diferença.</p>
          <p><b>Um caso curioso.</b> ${jp("王")} fica sob ${jp("玉")} (5 traços) com ${K("王").sn} traços: o verbete escreve ${String(K("王").as).replace("-", "−")} traço além do radical.</p>
          <p><b>O radical sozinho.</b> ${P.zero.length} dos ${P.n} kanji têm 0 traço além do radical: o kanji é o próprio radical.</p>`)}
        ${F.caixa("ideia", R`<p><b>Divergências, mostradas sem escolher.</b> Traços de ${P.div.map((k) => `${jp(k, 16)} (verbete ${K(k).sn}, tabela da Wikipedia ${K(k).snWp})`).join(" e ")}. No verbete de ${P.diverge.map((k) => jp(k, 16)).join(", ")}, as duas marcas discordam: uma dá ${K(P.diverge[0]).as} traço além do radical, a outra ${K(P.diverge[0]).rsAs}. Os treinos de traços deixam esses de fora.</p>`, "As fontes não concordam")}
        <div id="lab-quiz"></div>
        <div id="lab-tr"></div>
        <div id="lab-ord"></div>`),

      F.secao("verbete", "O índice e o verbete", R`
        ${nota("dc_kana")}${nota("dc_onkun")}${nota("dc_sep")}${nota("dc_irreg")}
        <p>O laboratório monta o índice dos 80 kanji por radical, como num dicionário, e o verbete de cada um com essa convenção. O ponto só aparece onde a Wikipedia e o Wiktionary cortam a leitura no mesmo lugar (a mesma conta da aba Kanji): ${PONTO.length} leituras kun.</p>
        <div id="lab-ver"></div>
        ${F.caixa("fisico", R`<p>Pense como físico: o índice é uma ordem lexicográfica com duas chaves, como ordenar pontos por x e, no empate, por y. Mas há empates nas duas chaves (${P.empates.map((g) => g.map((k) => jp(k, 15)).join(" ")).join("; ")}) e a fonte não diz a terceira chave: aí o site fica com a ordem da aba Kanji e diz isso.</p>`)}`),

      F.secao("palavras", "O dicionário de palavras: ordem do kana", R`
        ${nota("dc_gojuon")}
        <p>A ordem das letras é a da tabela do ${F.ret("japones/JG01")}: a, i, u, e, o; ka, ki, ku… O treino só usa palavras com letras da tabela básica: a fonte não diz onde entram as letras com marca, as pequenas e o ${jp("ー", 16)}.</p>
        <div id="lab-goj"></div>`),

      F.secao("caixas", "Para ir além", R`
        ${F.caixa("olimpiada", R`<p>Desafio: no índice por radical, cubra os kanji e, só pelo radical e pelos traços além dele, diga quais dos 80 estão em cada linha. Depois faça o caminho inverso com kanji que você ainda não conhece.</p>`)}
        ${F.caixa("ponte", R`<p>Leituras on e kun estão em ${F.ret("japones/JG04")}; os kanji, na aba Kanji. Com o radical e os traços, dá para achar qualquer kanji novo dos textos de ${F.ret("japones/JL03")} num dicionário.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Dicionário de kanji: radical (214, tabela de Kangxi) e, dentro dele, traços além do radical.</li>
        <li>Traços do kanji = traços do radical + traços além dele (fecha em ${P.soma} de ${P.n} dos kanji da aba Kanji).</li>
        <li>No verbete: on em katakana, kun em hiragana, e um ponto antes da okurigana (${jp("おお.きい", 16)}).</li>
        <li>Dicionário de palavras: pelo kana, na ordem da tabela.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-rad"); e.outerHTML = F.lab("Os 214 radicais, por número de traços", "lab-rad"); SIM.jaDcRadicais(document.getElementById("lab-rad"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é o radical deste kanji?", "lab-quiz"); SIM.jaDcRadQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-tr"); e.outerHTML = F.lab("Quantos traços além do radical?", "lab-tr"); SIM.jaDcTracos(document.getElementById("lab-tr"), F);
    e = document.getElementById("lab-ord"); e.outerHTML = F.lab("Ordene como um dicionário de kanji", "lab-ord"); SIM.jaDcOrdena(document.getElementById("lab-ord"), F);
    e = document.getElementById("lab-ver"); e.outerHTML = F.lab("O índice por radical e o verbete", "lab-ver"); SIM.jaDcVerbete(document.getElementById("lab-ver"), F);
    e = document.getElementById("lab-goj"); e.outerHTML = F.lab("Ordene como um dicionário de palavras", "lab-goj"); SIM.jaDcGojuon(document.getElementById("lab-goj"), F);
  },
});
