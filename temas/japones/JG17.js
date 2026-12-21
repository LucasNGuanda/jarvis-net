/* Japonês JG17 · Querer, poder e dever.
   Nada de memória. Fontes: da Wikipedia em inglês, "Japanese potential form conjugation (mizenkei base)" (tabela do potencial dos
   três grupos, três exemplos, notas pt_*), e as seções do desiderativo, da obrigação e da forma -te + wa das páginas de conjugação
   (tabela dos sufixos たい e たがる, tabela da obrigação com as conclusões aceitas, formas do leste e do oeste, frases de proibição,
   notas ob_def e gf_wa); do Wiktionary em inglês, os verbetes たい (sentidos, exemplos, notas de uso, tabela "ren'yōkei + -tai"),
   たがる e できる. Tudo em SIM.JA.DEVER (GERADO).
   Do site, ditos na tela: a tradução de cada frase e de cada verbo; as regras (potencial, -tai, começo das frases de dever), medidas:
   potencial 12 de 12 no grupo 1 e 6 de 6 no grupo 2 (tabela da fonte), 10 de 10 no banco do JG09 (9 pela regra, 1 pela tabela);
   -tai 11 de 11 pela regra e 2 de 2 irregulares pela forma polida do JG09; formas de adjetivo do -tai 2 de 2 contra o verbete;
   começo das frases de dever, conselho e proibição 11 de 11 (o verbo de cada frase é leitura do site, tabela DV_PROT). O montador
   aplica essas regras a qualquer verbo do banco: montagem do site, dito na tela. Fora: o -neba dos irregulares (a fonte não
   escreve), -tagaru além da linha da tabela, ほしい além do exemplo do verbete.
   Conferência: tests/ja/JG17.js. */
F.registrar("japones/JG17", {
  retoma: ["JG09", "JG11", "JG12"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, DV = JA.DEVER, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const pp = Z.placarDvPot(), pb = Z.dvPotBanco(), pt = Z.placarDvTai(), pa = Z.placarDvTaiAdj(), pr = Z.placarDvProt(), IT = Z.dvItens();
    const GO = Z.dvPot().filter((x) => x.sec === "godan"), IC = Z.dvPot().filter((x) => x.sec === "ichidan"), IR = Z.dvPot().filter((x) => x.sec === "irreg");
    const TD = Z.dvTaiDemo(), TDr = TD.filter((d) => d.grupo !== "irregular");
    const dk = (k) => IR.find((x) => x.k === k);
    const fr = (L, jpTxt) => L.find((x) => x.jp === jpTxt);
    const uso = (i) => DV.taiUso[i];
    const errPot = (x) => { const base = x.k.slice(0, -1), u = x.k.slice(-1);
      if (x.sec === "godan") { const i = Z.vbKana(u, "i"), a = Z.vbKana(u, "a"), e = Z.vbKana(u, "e"); return [base + i.h + "れる", base + a.h + "せる", base + e.h, x.k + "れる"]; }
      return [base + "させる", base + "られ", x.k + "れる", base + "ます"]; };
    const tabTai = `<table class="tb"><tr><th>verbo</th><th>grupo</th><th>a tabela do verbete たい</th></tr>${TD.map((d) => `<tr><td>${jp(d.k, 16)} ${jp(d.kana, 13)}</td><td>${d.grupo === "irregular" ? "irregular" : Z.VB_CURTO[d.grupo]}</td><td>${jp(d.tai[0], 16)} <i>${Z.romaji(d.tai[0])}</i></td></tr>`).join("")}</table>`;
    const tabSuf = `<table class="tb"><tr><th>sufixo</th><th>como se conjuga (fonte)</th><th>exemplo da fonte</th></tr>${DV.tai.map((t) => `<tr><td>${jp(t.aux, 18)} <i>${t.r}</i></td><td lang="en">${t.tipo}</td><td>${Z.dvNeg(t.jp, t.neg, 15)}<br><small>${t.pt}</small></td></tr>`).join("")}</table>`;
    const tabIrr = `<table class="tb"><tr><th>verbo</th><th>potencial na tabela da fonte</th></tr>${IR.map((x) => `<tr><td>${jp(x.k, 16)} <i>${x.r}</i></td><td>${x.pot.map((p) => `${jp(p.k, 15)} <i>${p.r}</i>`).join("<br>")}</td></tr>`).join("")}</table>`;
    const exLi = (e) => `<li>${Z.dvNeg(e.jp, e.neg, 17)} · ${e.pt}</li>`;
    const CONS = Object.keys(Z.DV_CONS);

    const exemplos = F.exemplo({ titulo: "Poder, querer e dever, passo a passo", casos: [
      { nome: "Poder: os dois grupos", gerar: (p) => { const a = pg(GO, p, 7), b = pg(IC, p, 0), ga = Z.dvPotRegra(a), gb = Z.dvPotRegra(b);
        return { enun: R`<p>Qual é o potencial de ${jp(a.k)} <i>${a.r}</i> (${a.pt}) e de ${jp(b.k)} <i>${b.r}</i> (${b.pt})?</p>`, fig: Z.casas([a.k, "→", a.pot[0].k], D),
          passos: [R`<p>(i) ${jp(a.k)} é do grupo 1: ${ga.passos.join("; ")} → <b>${jp(ga.k)}</b>. A tabela da fonte escreve ${jp(a.pot[0].k)} <i>${a.pot[0].r}</i>.</p>`,
            R`<p>(ii) ${jp(b.k)} é do grupo 2: ${gb.passos.join("; ")} → <b>${jp(gb.k)}</b>. A tabela escreve ${jp(b.pot[0].k)}: o ら está entre parênteses.</p>`,
            R`<p>(iii) Com o ら, ${jp(Z.dvExpande(b.pot[0].k)[0])} é igual à forma da passiva ("ser visto"), como a fonte diz na nota do ra-nuki; sem o ら, ${jp(Z.dvExpande(b.pot[0].k)[1])} é a forma da fala (ra-nuki).</p>`,
            R`<p>(iv) A regra acerta ${pp.godan.bate} de ${pp.godan.total} no grupo 1 e ${pp.ichidan.bate} de ${pp.ichidan.total} no grupo 2.</p>`], resp: R`${a.pot[0].k} e ${b.pot[0].k}` }; } },
      { nome: "Querer e não querer", gerar: (p) => { const v = { k: "死ぬ", r: "shinu", grupo: "godan" }, b = Z.vbRadical(v, "i"), f = Z.dvTaiFormas(b.k + "たい", b.r + "tai");
        return { enun: R`<p>Como se diz "não querer morrer" com ${jp("死ぬ")} <i>shinu</i>?</p>`, fig: Z.casas(["死に", "たい", "→", "たくない"], D, { marca: [1, 3] }),
          passos: [R`<p>(i) Forma contínua (a mesma de ${jp(b.k + "ます")}): ${jp(b.k)}.</p>`, R`<p>(ii) Junta たい: ${jp(b.k + "たい")} <i>${b.r}tai</i>, "querer morrer".</p>`,
            R`<p>(iii) O verbete diz que o resultado se conjuga como adjetivo (JG11): tira o い e junta くない → <b>${jp(f.neg.k)}</b>.</p>`, R`<p>(iv) Essa é uma das duas formas que o verbete escreve por extenso; o site confere as duas: ${pa.bate} de ${pa.total}.</p>`], resp: f.neg.k }; } },
      { nome: "Dever: desmontando a frase", gerar: (p) => { const o = fr(DV.obr, "もっと太らなければだめだ"), g = Z.dvProt(o.neg), n = Z.dvNai(g.v);
        return { enun: R`<p>Desmonte ${Z.dvNeg(o.jp, [o.neg], 20)} (${o.pt}).</p>`, fig: Z.casas(["太らなければ", "だめだ"], D, { marca: [0] }),
          passos: [R`<p>(i) O verbo é ${jp("太る")} <i>futoru</i>, "engordar" (leitura do site), do grupo 1.</p>`, R`<p>(ii) Negativa (JG09): ${jp(n.k)}.</p>`,
            R`<p>(iii) ない se conjuga como adjetivo: na forma condicional, ${jp("なければ")} → ${jp(g.k)}: "se não engordar".</p>`,
            R`<p>(iv) A conclusão ${jp("だめだ")} quer dizer "não é bom". "Se não engordar, não é bom" = "precisa engordar". A tabela da fonte aceita também ${o.apod.slice(1).map((a) => jp(a.k)).join(", ")}.</p>`], resp: "太らなければ + だめだ" }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(GO, p, 10), c = x.pot[0].k; return { enun: R`<p>${jp(x.k)} <i>${x.r}</i> (${x.pt}) é do grupo 1. Qual é o potencial que a tabela da fonte escreve?</p>`, fig: Z.cartao(x.k, "poder?", D),
        ...Z.alts(c, errPot(x), p), resp: c, dicas: [R`<p>A última letra muda de coluna.</p>`, R`<p>Coluna do e, e depois る.</p>`], sol: R`<p><b>${jp(c)}</b> <i>${x.pot[0].r}</i>. ${Z.dvPotRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(IC, p, 5), c = x.pot[0].k; return { enun: R`<p>${jp(x.k)} <i>${x.r}</i> (${x.pt}) é do grupo 2. Como a tabela da fonte escreve o potencial?</p>`, fig: Z.cartao(x.k, "poder?", D),
        ...Z.alts(c, errPot(x), p), resp: c, dicas: [R`<p>Grupo 2: tira o る.</p>`, R`<p>A tabela põe uma letra entre parênteses.</p>`], sol: R`<p><b>${jp(c)}</b> <i>${x.pot[0].r}</i>: com o ら, ${jp(Z.dvExpande(c)[0])}; sem ele, ${jp(Z.dvExpande(c)[1])}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const d = pg(TDr, p, 6), g = Z.dvTaiRegra(d), c = d.tai[0], u = d.kana.slice(-1), base = d.kana.slice(0, -1);
        const err = d.grupo === "godan" ? [base + Z.vbKana(u, "a").h + "たい", base + Z.vbKana(u, "e").h + "たい", d.kana + "たい", base + Z.vbKana(u, "i").h + "ます"] : [d.kana + "たい", base + "りたい", base + "たくない", base + "ないたい"];
        return { enun: R`<p>Que forma de "querer" a tabela do verbete たい escreve para ${jp(d.k)} ${jp(d.kana, 16)} (${Z.VB_CURTO[d.grupo]})?</p>`, fig: Z.cartao(d.k, "querer?", D),
          ...Z.alts(c, err, p), resp: c, dicas: [R`<p>A mesma base da forma -masu.</p>`, R`<p>Tira o ます e junta たい.</p>`], sol: R`<p><b>${jp(c)}</b>. ${g.passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const f = Z.dvTaiFormas("読みたい", "yomitai"), c = f.neg.k; return { enun: R`<p>${jp("読みたい")} é "querer ler". Qual é a forma negativa simples, "não querer ler"?</p>`, fig: Z.cartao("読みたい", "negativa?", D),
        ...Z.alts(c, ["読みたいない", "読みたない", "読まない", "読みたくありたい"], p), resp: c, dicas: [R`<p>O -tai se conjuga como adjetivo em -i (JG11).</p>`, R`<p>Tira o い e junta くない.</p>`], sol: R`<p><b>${jp(c)}</b> <i>${f.neg.r}</i>, como ${jp("死にたくない")} no verbete.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const L = IT.filter((x) => x.pt.length < 60), x = pg(L, p, 4), c = Z.DV_CONS[x.c]; return { enun: R`<p>Que construção está destacada em ${Z.dvNeg(x.jp, x.neg, 20)} (${x.pt})?</p>`, fig: Z.cartao(x.neg[0], "", D),
        ...Z.alts(c, CONS.map((k) => Z.DV_CONS[k]), p), resp: c, dicas: [R`<p>Olhe o fim do pedaço destacado.</p>`, R`<p>Na fonte, a frase está em "${x.onde}".</p>`], sol: R`<p><b>${c}</b>: a frase está em "${x.onde}".</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const t = DV.tai[1], c = "porque quem quer é a gata, e não quem fala"; return { enun: R`<p>Na frase ${Z.dvNeg(t.jp, t.neg, 20)} (${t.pt}), por que a fonte usa -tagaru, e não -tai?</p>`, fig: Z.casas(["出", "たがって"], D, { marca: [1] }),
        ...Z.alts(c, ["porque a frase está no passado", "porque 出る é do grupo 2", "porque -tai não tem forma -te", "porque a frase é uma pergunta"], p), resp: c, dicas: [R`<p>De quem é a vontade?</p>`, R`<p>Leia a nota de uso do verbete たい.</p>`], sol: R`<p><b>${c}.</b> ${DV.tagaru.usoPt}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const c = "o potencial \"conseguir comer\", na fala do dia a dia (sem o ら)"; return { enun: R`<p>Segundo a fonte, o que é ${jp("食べれる")}?</p>`, fig: Z.casas(["食べ", "(ら)", "れる"], D, { marca: [1] }),
        ...Z.alts(c, ["a passiva \"ser comido\"", "a causativa \"fazer comer\"", "um erro que ninguém usa", "a negativa \"não comer\""], p), resp: c, dicas: [R`<p>Falta uma letra em relação a ${jp("食べられる")}.</p>`, R`<p>ra-nuki kotoba.</p>`], sol: R`<p><b>${c}.</b></p>${nota("pt_ranuki")}${nota("pt_tokyo")}` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const x = dk("勉強する"), c = x.pot[0].k; return { enun: R`<p>Qual é o potencial de ${jp("勉強する")} (estudar) na tabela da fonte?</p>`, fig: Z.cartao("勉強する", "poder?", D),
        ...Z.alts(c, ["勉強しれる", "勉強される", "勉強せる", "勉強しられる"], p), resp: c, dicas: [R`<p>する não segue a regra dos grupos.</p>`, R`<p>Na tabela, ${jp("する")} → ${jp(dk("する").pot[0].k)}.</p>`], sol: R`<p><b>${jp(c)}</b> <i>${x.pot[0].r}</i>.</p>${nota("pt_suru")}` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const v = pg([Z.vb("書く"), Z.vb("読む"), Z.vb("帰る")], p, 0), g = Z.dvMonta(v, "nakereba"), n = Z.dvNai(v), b = n.k.slice(0, -2);
        return { enun: R`<p>Monte "ter de ${v.pt}" com ${jp(v.k)} na forma -nakereba naranai.</p>`, fig: Z.cartao(v.k, "dever?", D),
          ...Z.alts(g.k, [b + "ないければならない", v.k.slice(0, -1) + Z.vbKana(v.k.slice(-1), "e").h + "なければならない", b + "なくてならない", b + "なければいい"], p), resp: g.k,
          dicas: [R`<p>Comece pela negativa: ${jp(n.k)}.</p>`, R`<p>ない → なければ, e depois ならない.</p>`], sol: R`<p><b>${jp(g.k)}</b>: ${g.passos.join("; ")}. Montagem do site, com as regras do JG09 e do JG11.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const o = pg(DV.proib, p, 2), c = o.pt; return { enun: R`<p>Que quer dizer ${Z.dvNeg(o.jp, [o.neg], 22)}?</p>`, fig: Z.cartao(o.neg, "", D),
        ...Z.alts(c, [...DV.proib.filter((x) => x !== o).map((x) => x.pt), "É preciso mentir.", "Pode mentir."], p), resp: c, dicas: [R`<p>Forma -te + は + "não é bom".</p>`, R`<p>Na fonte: <span lang="en">"${o.en}"</span>.</p>`], sol: R`<p><b>${c}</b> (tradução do site).</p>${nota("gf_wa")}` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const e = DV.potEx[0], c = "が"; return { enun: R`<p>Em ${jp(e.jp.replace("が", "＿"), 22)} (${e.pt}), que partícula a fonte usa antes de できる?</p>`, fig: Z.cartao(e.jp.replace("が", "＿"), "", D),
        ...Z.alts(c, ["を", "に", "で", "へ"], p), resp: c, dicas: [R`<p>O que "se consegue fazer" não leva a partícula de objeto, na fonte.</p>`, R`<p>É a partícula de sujeito.</p>`], sol: R`<p><b>${jp(c)}</b>.</p>${nota("pt_ga")}` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const u = uso(2), a = u.ex[0], b = u.ex[1], c = b.jp; return { enun: R`<p>Qual das frases do verbete quer dizer "${b.pt}"?</p>`, fig: Z.casas([a.jp, b.jp], D),
        ...Z.alts(c, [a.jp, "彼女は帰りたがる", "彼女は帰れる", "彼女は帰らなければならない"], p), resp: c, dicas: [R`<p>Quem quer é quem fala, e o que se quer é que OUTRA pessoa faça.</p>`, R`<p>A nota de uso fala de 欲しい.</p>`], sol: R`<p><b>${jp(c)}</b>. ${u.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const o = DV.obr.find((x) => x.oeste), c = "a do oeste do Japão"; return { enun: R`<p>Na frase ${Z.dvNeg(o.jp, [o.neg], 22)} (${o.pt}), a forma -neba é, segundo a fonte, de que região?</p>`, fig: Z.casas(["慎ま", "ねば", "ならぬ"], D, { marca: [1] }),
        ...Z.alts(c, ["a do leste do Japão", "só da escrita antiga, sem região", "a de Okinawa", "a fonte não diz"], p), resp: c, dicas: [R`<p>A fonte separa -nakereba e -neba por região.</p>`, R`<p>"Fully western".</p>`], sol: R`<p><b>${c}.</b> ${DV.obFormas.map((f) => `${f.pt}: <small>${f.formas}</small>`).join("; ")}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const e = uso(1).ex[1], c = e.pt; return { enun: R`<p>Que quer dizer ${jp(e.jp, 22)}?</p>`, fig: Z.casas(["食べ", "たかった"], D, { marca: [1] }),
        ...Z.alts(c, ["Eu comi aquilo.", "Eu não queria comer aquilo.", "Eu consigo comer aquilo.", "Eu tenho de comer aquilo."], p), resp: c, dicas: [R`<p>たい + o passado dos adjetivos (かった).</p>`, R`<p>Na fonte: <span lang="en">"${e.en}"</span>.</p>`], sol: R`<p><b>${c}</b> (tradução do site). ${uso(1).pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = "会えば"; return { enun: R`<p>${jp("会う")} <i>au</i> (encontrar) é do grupo 1. Qual é a forma condicional em -ba, a da frase de conselho da fonte?</p>`, fig: Z.cartao("会う", "-ba?", D),
        ...Z.alts(c, ["会いば", "会わば", "会うば", "会えて"], p), resp: c, dicas: [R`<p>A última letra vai para a coluna do e.</p>`, R`<p>Depois, ば.</p>`], sol: R`<p><b>${jp(c)}</b>, como em ${Z.dvNeg(fr(DV.obr, "この会議に登録することに関して誰と会えばよろしいでしょうか").jp, ["会えば"], 16)} (${fr(DV.obr, "この会議に登録することに関して誰と会えばよろしいでしょうか").pt}).</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const x = pg(pb.filter((y) => y.via === "regra" && y.v.grupo === "godan"), p, 1);
        return { enun: R`<p>Escreva em letras latinas o potencial de ${jp(x.v.k)} <i>${x.v.r}</i> (${x.v.pt}).</p>`, fig: Z.cartao(x.v.k, "poder", D), txt: { v: [x.r], rot: "leitura" }, resp: x.r,
          dicas: [R`<p>Grupo 1: coluna do e + る.</p>`, R`<p>Começa com <i>${x.r.slice(0, 2)}</i>.</p>`], sol: R`<p><b>${x.r}</b> (${jp(x.k)}), a mesma forma que a tabela do JG09 escreve.</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Um verbo, quatro vontades",
      enun: R`<p>Com ${jp("読む")} <i>yomu</i> (ler), escreva de cabeça: (a) "conseguir ler"; (b) "querer ler" e "não querer ler"; (c) "ter de ler", nas formas do leste e do oeste; (d) "não pode ler" (proibição). (e) Explique por que ${jp("食べれる")} aparece na fala, mas a tabela da fonte escreve ${jp("食べ(ら)れる")}.</p>`,
      fig: Z.casas(["読める", "読みたい", "読まなければ", "読んでは"], D),
      dicas: [R`<p>(a) e (b): JG09; (c) comece pela negativa ${jp("読まない")}; (d) forma -te do JG12.</p>`, R`<p>(e) A forma longa também é a da passiva.</p>`],
      sol: R`<p><b>(a)</b> ${jp(Z.dvMonta(Z.vb("読む"), "pot").k)} <i>yomeru</i> (a tabela do JG09 escreve essa forma).</p>
        <p><b>(b)</b> ${jp(Z.dvMonta(Z.vb("読む"), "tai").k)} e ${jp(Z.dvMonta(Z.vb("読む"), "taku").k)}.</p>
        <p><b>(c)</b> Leste: ${jp(Z.dvMonta(Z.vb("読む"), "nakereba").k)}; oeste: ${jp(Z.dvMonta(Z.vb("読む"), "neba").k)}.</p>
        <p><b>(d)</b> ${jp(Z.dvMonta(Z.vb("読む"), "tewa").k)}.</p>
        <p><b>(e)</b> ${N.pt_ranuki.pt} ${N.pt_tokyo.pt}</p><p><small>(a) a (d), menos o potencial, são montagem do site com as regras do JG09 ao JG12.</small></p>` });

    const mapa = SIM.ruMapaSvg({ centro: "たい・れる", sub: "querer · poder · dever", ramos: [
      { nome: "poder", sub: "potencial", folhas: [{ rot: "grupo 1", forma: "書ける" }, { rot: "grupo 2", forma: "見(ら)れる" }] },
      { nome: "querer", sub: "-tai", folhas: [{ rot: "quero", forma: "書きたい" }, { rot: "não quero", forma: "書きたくない" }] },
      { nome: "dever", sub: "-nakereba", folhas: [{ rot: "leste", forma: "書かなければ" }, { rot: "oeste", forma: "書かねば" }] },
      { nome: "proibir", sub: "-te wa", folhas: [{ rot: "não pode", forma: "書いては" }, { rot: "conselho", forma: "書けばいい" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Querer, poder e dever</div>
        <div class="q">Em português, "posso", "quero" e "devo" são verbos à parte. E em japonês?</div></div>
        <p>Em japonês, os três viram pedaços que se grudam no verbo: ${jp("書ける")} (consigo escrever), ${jp("書きたい")} (quero escrever), ${jp("書かなければならない")} (tenho de escrever). Neste tema: o potencial, o -tai e as frases de dever e de proibição, com as tabelas e as frases da fonte, e as regras do site medidas contra elas.</p>
        ${F.chute({ q: "書く (escrever) é do grupo 1. Qual destes você espera que seja \"conseguir escrever\"?", ops: ["書かれる", "書ける", "書きれる"], certa: 1, exp: "書ける: no grupo 1, a última letra vai para a coluna do e e junta-se る. A tabela da fonte escreve 書ける." })}`),

      F.secao("poder", "Poder: o potencial", R`
        ${F.formula(R`\text{grupo 1: } \text{く} \to \text{け} + \text{る} \qquad \text{grupo 2: } \text{る} \to \text{(ら)れる}`, "O potencial pela regra do site, medido na tabela da fonte")}
        ${nota("pt_def")}
        <p>Os exemplos da fonte (tradução do site): ${DV.potEx.map((e) => `${jp(e.jp, 17)} (${e.pt})`).join("; ")}.</p>
        ${F.demo("A regra do potencial, medida", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${jp("書く")}: a última letra く vai para a coluna do e, け, e junta る: ${jp("書ける")}. A tabela da fonte escreve ${jp(GO.find((x) => x.k === "書く").pot[0].k)}.</p>
          <p>(ii) <b>Grupo 1 em geral.</b> A regra acerta ${pp.godan.bate} de ${pp.godan.total} verbos da tabela.</p>
          <p>(iii) <b>Grupo 2.</b> Tira o る e junta (ら)れる: ${pp.ichidan.bate} de ${pp.ichidan.total} (a primeira forma de cada linha; ${jp("達しる")}, ${jp("察しる")} e ${jp("信じる")} têm uma segunda forma na tabela).</p>
          <p>(iv) <b>No banco do JG09.</b> Com o ら, a regra dá a forma que a tabela do JG09 escreve em ${pb.filter((x) => x.bate && x.via === "regra").length} verbos; ${jp("来る")} vem da tabela do potencial (${jp("来(ら)れる")}).</p>
          <p>(v) <b>Prova de que a medida serve:</b> com a coluna do a no lugar da do e, a regra acerta ${Z.placarDvPot({ estraga: true }).godan.bate} no grupo 1.</p>`)}
        <div id="lab-pot"></div>
        ${nota("pt_ga")}
        ${F.caixa("pegadinha", R`<p><b>${jp("食べられる")} tem dois sentidos.</b> A forma longa do grupo 2 também é a da passiva ("ser comido"). Na fala, o ら cai no potencial:</p>${nota("pt_ranuki")}${nota("pt_tokyo")}<p>O site mostra as duas formas, com e sem o ら, e não diz que uma delas é errada.</p>`)}
        <p>Os irregulares e os verbos em -suru vêm da tabela:</p>${tabIrr}${nota("pt_suru")}${nota("pt_koto")}
        <div id="lab-potquiz"></div>
        ${nota("pt_ichi")}
        ${F.caixa("fisico", R`<p>Pense como físico: o potencial descreve uma <i>possibilidade</i>, não um evento. A fonte diz que ele vale "haja ou não um agente que faça a ação de propósito": ${jp("小雨なら運動会ができる")} fala da gincana, não de quem a organiza. É como a diferença entre o estado em que algo pode acontecer e o acontecimento em si.</p>`)}`),

      F.secao("querer", "Querer: -tai e -tagaru", R`
        ${F.formula(R`\text{forma contínua} + \text{たい} \qquad \text{書き} + \text{たい} = \text{書きたい}`, "Querer: a base da forma -masu sem o ます, mais たい")}
        ${tabSuf}
        ${tabTai}
        <p>A regra do site (a base da forma -masu + たい) refaz ${pt.regra.bate} de ${pt.regra.total} linhas dos grupos 1 e 2; nos ${pt.irreg.total} irregulares, a base vem da forma polida do JG09 e também bate (${pt.irreg.bate} de ${pt.irreg.total}). Com a coluna do a no lugar da do i, só ${Z.placarDvTai({ estraga: true }).regra.bate} batem (os dois do grupo 2, que não mudam de coluna).</p>
        <div id="lab-tai"></div>
        <p>As notas de uso do verbete たい (tradução do site):</p>
        ${DV.taiUso.map((u) => `<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${u.pt}${u.ex.length ? `<ul>${u.ex.map(exLi).join("")}</ul>` : ""}<small lang="en" style="color:var(--ink3)">Na fonte: "${u.en}"</small></blockquote>`).join("")}
        <p>Os sentidos do verbete: ${DV.taiSent.map((s) => `<b>${s.pt}</b> <small lang="en">("${s.en}")</small><ul>${s.ex.map(exLi).join("")}</ul>`).join("")}</p>`),

      F.secao("dever", "Dever, conselho e proibição", R`
        ${F.formula(R`\text{ない} \to \text{なければ} + \text{ならない} \;/\; \text{いけない} \;/\; \text{だめだ}`, "Dever: \"se não fizer, não é bom\"")}
        ${nota("ob_def")}
        ${F.formula(R`\text{forma -te} + \text{は} + \text{いけない} \;/\; \text{ならない} \;/\; \text{だめだ}`, "Proibição: \"se fizer, não é bom\"")}
        ${nota("gf_wa")}
        <div id="lab-obr"></div>
        <p>O começo de cada frase (-eba, -nakereba, -neba, -te wa) montado pelas regras do JG09 ao JG12 acerta ${pr.bate} de ${pr.total} frases da fonte. O verbo de cada frase é leitura do site.</p>
        <div id="lab-monta"></div>`),

      F.secao("treino", "Treino", R`
        <div id="lab-qual"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: formar o potencial dos dois grupos, reconhecer o ra-nuki, separar -tai (vontade de quem fala) de -tagaru (de outra pessoa) e de ほしい (querer que outro faça), e desmontar -nakereba naranai e -te wa ikenai.</p>`)}
        ${F.caixa("ponte", R`<p>Para depois: a fonte diz que a forma longa do grupo 2 (${jp("食べられる")}) é também a da passiva, e que ${jp("ことができる")} é a saída menos ambígua. E o -tai, por se conjugar como adjetivo, leva todas as formas do JG11: ${Object.keys(Z.DV_TAI_F).map((f) => jp(Z.dvTaiFormas("読みたい", "yomitai")[f].k, 15)).join(", ")} (montagem do site).</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Poder: grupo 1, coluna do e + る (${jp("書ける")}); grupo 2, tira o る + (ら)れる (${jp("見(ら)れる")}); する → ${jp("できる")}, 来る → ${jp("来(ら)れる")}.</li>
        <li>O que se consegue fazer costuma levar が: ${jp("野球ができる")}.</li>
        <li>Querer: base da forma -masu + たい (${jp("書きたい")}); conjuga como adjetivo: ${jp("書きたくない")}, ${jp("書きたかった")}. A vontade de outra pessoa: -tagaru.</li>
        <li>Dever: ${jp("〜なければならない")} / ${jp("いけない")} / ${jp("だめだ")}; no oeste, ${jp("〜ねばならぬ")}. Conselho: ${jp("〜ばいい")}.</li>
        <li>Proibição: forma -te + は + ${jp("いけない")} / ${jp("ならない")} / ${jp("だめだ")}.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-pot"); e.outerHTML = F.lab("O potencial: a tabela e a regra", "lab-pot"); SIM.jaDvPot(document.getElementById("lab-pot"), F);
    e = document.getElementById("lab-potquiz"); e.outerHTML = F.lab("Qual é o potencial?", "lab-potquiz"); SIM.jaDvPotQuiz(document.getElementById("lab-potquiz"), F);
    e = document.getElementById("lab-tai"); e.outerHTML = F.lab("Querer: o -tai e as suas formas", "lab-tai"); SIM.jaDvTai(document.getElementById("lab-tai"), F);
    e = document.getElementById("lab-obr"); e.outerHTML = F.lab("Dever e não poder: as frases da fonte", "lab-obr"); SIM.jaDvObr(document.getElementById("lab-obr"), F);
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Montador: querer, poder e dever com qualquer verbo", "lab-monta"); SIM.jaDvMonta(document.getElementById("lab-monta"), F);
    e = document.getElementById("lab-qual"); e.outerHTML = F.lab("Querer, poder ou dever? A construção da frase", "lab-qual"); SIM.jaDvQual(document.getElementById("lab-qual"), F);
  },
});
