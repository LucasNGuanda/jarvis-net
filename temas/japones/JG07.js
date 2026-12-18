/* Japonês JG07 · Partículas II: ni, e, de, to, kara, made (e ya).
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese grammar", seção Particles (frases de regra pa_* e as frases com
   transliteração, em SIM.JA.FRASES) e "Japanese particles" (tabela "Meaning and usage", em SIM.JA.PUSOS; seção "Contrast", em
   SIM.JA.PCONTR e nas notas pc_*). O site não escreve frase japonesa nova.
   Do site, ditos na tela: a tradução para o português, o rótulo curto de cada uso, a marca das partículas nas frases de contraste
   (conferida pelo gerador), a escolha de quais exemplos entram em cada contagem e as contagens.
   Exemplos e os exercícios 1 a 9 saem da base comum SIM.jaTemaPart (particulas.js). Conferência à parte: tests/ja/JG07.js.
   O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG07", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, jp = Z.jp, esc = F.escolha;
    const B = SIM.jaTemaPart(F, D, { tema: "JG07", ex1: 1, ex2: 3, ex3: 2 }), nota = B.nota, pg = B.pg, fr = (id) => Z.frase(id), jap = B.jap, rom = B.rom, pl = B.placar;
    const pu = Z.pu, C = (g) => Z.contrDe("JG07", g), us = (r, i) => pu(r).usos.find((u) => u.i === i);
    const linha = (f) => `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.pt}</td></tr>`, tabX = (ids) => `<table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>tradução do site</th></tr>${ids.map((id) => linha(fr(id))).join("")}</table>`;
    const g73 = fr("g073");
    /* に de lugar × で de lugar: os exemplos em que a fonte (tabela de usos ou seção de contraste) diz que a partícula marca lugar; a ESCOLHA da lista é do site */
    const ESTADO = /(^|[ \-])(iru|aru|imasu|sunde)([ .]|$)/i;
    const niLugar = [us("ni", 0).ro].concat(C("lugar").filter((c) => c.marcas[0][2] === "ni").map((c) => c.ro), [rom(fr("g065")), rom(fr("p091"))]);
    const deLugar = [us("de", 1).ro].concat(C("lugar").filter((c) => c.marcas[0][2] === "de").map((c) => c.ro), [rom(fr("g060")), rom(fr("g061"))]);
    const niEst = niLugar.filter((r) => ESTADO.test(r)).length, deEst = deLugar.filter((r) => ESTADO.test(r)).length;
    const cU = (r, i) => { const u = us(r, i); return { h: Z.puHtml(pu(r), u, { tam: 24 }), lac: Z.jp(Z.puLacunaTxt(pu(r), u), "1.4em"), ro: u.ro, pt: u.pt, u }; };
    const cC = (c, k = 0) => ({ h: Z.puMarca(c.jp, [c.marcas[k]], { tam: 24 }), lac: Z.puMarca(c.jp, [c.marcas[k]], { tam: 24, lacuna: true }), ro: c.ro, pt: c.pt });
    const lugares = [{ ...cU("ni", 0), r: "ni" }, { ...cC(C("lugar")[0]), r: "ni" }, { ...cC(C("lugar")[2]), r: "de" }, { ...cU("de", 1), r: "de" }];
    const DE_S = [[fr("g058"), "instrumento: com o que se faz"], [fr("g059"), "instrumento: com o que se faz"], [fr("g060"), "lugar da ação"], [fr("g061"), "lugar da ação"], [fr("g062"), "com o que termina, ou em quanto tempo"], [fr("g063"), "com o que termina, ou em quanto tempo"]];
    const KM = [[cU("kara", 0), "de (origem)"], [cU("kara", 2), "depois de"], [cU("kara", 3), "porque"], [cU("made", 0), "até (limite)"], [cU("made", 1), "até (limite)"]];
    const dir = C("direcao"), c3 = dir[3], c2 = dir[2];

    const exs = B.exs.concat([
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const x = pg(lugares, p, 2), c = x.r === "ni" ? "に (ni): o verbo é de estado (estar, existir, morar)." : "で (de): o verbo é de ação, e a partícula diz onde ela acontece."; return { enun: R`<p>${x.lac} quer dizer "${x.pt}". Que partícula a fonte escreve, e por quê?</p>`, fig: Z.casas(["lugar", "＿", "verbo"], D, { marca: [1] }), ...Z.alts(c, ["に (ni): o verbo é de estado (estar, existir, morar).", "で (de): o verbo é de ação, e a partícula diz onde ela acontece.", "へ (e): é o destino de um movimento.", "を (o): o lugar é o objeto do verbo.", "と (to): o lugar acompanha o sujeito."], p), resp: c,
        dicas: [R`<p>${N.pc_nide.pt}</p>`, R`<p>${N.pc_ni.pt}</p>`], sol: R`<p><b>${c}</b> ${x.h} (<i>${x.ro}</i>). ${x.r === "ni" ? N.pc_ni.pt : N.pc_de.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const i = pg([1, 0, 2, 3, 4], p, 1), x = cU("ni", i), c = i === 1 ? "Sim: aqui に indica direção." : `Não: aqui に marca ${x.u.elPt}, e não direção.`; return { enun: R`<p>${x.h} (<i>${x.ro}</i>): "${x.pt}". Segundo a fonte, dá para trocar este ${jp("に")} por ${jp("へ")}?</p>`, fig: Z.cartao("に → へ ？", "", D), ...Z.alts(c, ["Sim: aqui に indica direção."].concat([0, 2, 3, 4].map((j) => `Não: aqui に marca ${us("ni", j).elPt}, e não direção.`), ["Sim: に e へ sempre se trocam."]), p), resp: c,
        dicas: [R`<p>${N.pc_nie.pt}</p>`, R`<p>Que uso a tabela da fonte dá a este ${jp("に")}? Veja no laboratório dos usos.</p>`], sol: R`<p><b>${c}</b> ${N.pc_nie.pt}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const a = p ? true : esc([true, false]), g67 = fr("g067"), c = a ? "o dia da semana e o destino do movimento" : "um momento no tempo"; return { enun: a ? R`<p>A fonte cita ${jp("日曜日に京都にいきます", "1.3em")} (<i>Nichiyoubi ni Kyoto ni ikimasu</i>, "vou a Quioto no domingo"). O que os dois ${jp("に")} marcam, nesta ordem?</p>` : R`<p>${jap(g67, "1.3em")} (<i>${rom(g67)}</i>): "${g67.pt}" O que ${jp("に")} marca aqui?</p>`, fig: Z.cartao(a ? "日曜日 に 京都 に" : "夕暮れ に", a ? "nichiyoubi ni Kyoto ni" : "yūgure ni", D), ...Z.alts(c, ["o dia da semana e o destino do movimento", "um momento no tempo", "o destino e o instrumento", "o sujeito e o objeto", "o lugar onde se está", "a pessoa que recebe algo"], p), resp: c,
        dicas: [R`<p>${jp("に")} não serve só para lugar.</p>`, R`<p>${N.pc_dia.pt}</p>`], sol: R`<p><b>${c}</b>. ${a ? N.pc_dia.pt : `A fonte dá esta frase como exemplo de: ${N.pa_ni3.pt}`}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const x = pg(DE_S, p, 4), f = x[0]; return { enun: R`<p>${jap(f, "1.3em")} (<i>${rom(f)}</i>): "${f.pt}" Que trabalho ${jp("で")} faz nesta frase?</p>`, fig: B.figF(f, { semLeit: true }), ...Z.alts(x[1], DE_S.map((y) => y[1]).concat(["a língua usada", "o destino do movimento", "o dono de alguma coisa"]), p), resp: x[1],
        dicas: [R`<p>${N.pa_de.pt}</p>`, R`<p>${N.pa_de2.pt} ${N.pa_de3.pt}</p>`], sol: R`<p><b>${x[1]}</b>. ${N.pa_de.pt} ${N.pa_de2.pt} ${N.pa_de3.pt}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const a = p ? true : esc([true, false]), f = fr(a ? "g071" : "g068"), c = a ? "Não: や faz lista incompleta (há outros além dos citados)." : "Sim: と faz lista completa (são esses e só esses)."; return { enun: R`<p>${jap(f, "1.2em")} (<i>${rom(f)}</i>): "${f.pt}" Segundo a fonte, a lista de coisas juntadas pela partícula está completa?</p>`, fig: Z.casas(["A", a ? "や" : "と", "B"], D, { marca: [1] }), ...Z.alts(c, ["Não: や faz lista incompleta (há outros além dos citados).", "Sim: と faz lista completa (são esses e só esses).", "Sim: や faz lista completa.", "Não: と faz lista incompleta.", "A partícula não diz nada sobre isso."], p), resp: c,
        dicas: [R`<p>Repare no "etc." da tradução, ou na falta dele.</p>`, R`<p>${N.pc_yato.pt}</p>`], sol: R`<p><b>${c}</b> ${N.pc_yato.pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const x = pg(KM, p, 2); return { enun: R`<p>${x[0].h} (<i>${x[0].ro}</i>): "${x[0].pt}" Que sentido a partícula em destaque tem aqui?</p>`, fig: Z.cartao(x[0].u.jp, "", D), ...Z.alts(x[1], ["de (origem)", "depois de", "porque", "até (limite)", "junto com", "por meio de"], p), resp: x[1],
        dicas: [R`<p>${pu("kara").infoPt} ${pu("made").infoPt}</p>`, R`<p>Olhe o que vem antes da partícula: um lugar, um verbo na forma em <i>-te</i>, uma oração inteira?</p>`], sol: R`<p><b>${x[1]}</b> (na fonte: <span lang="en">${x[0].u.el}</span>). ${x[1] === "porque" ? N.pa_kara2.pt : ""}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const a = p ? true : esc([true, false]), c = a ? "に: quem se encontra · に: finalidade · へ: destino" : "を: o que se compra · に: finalidade"; return { enun: a ? R`<p>${Z.puMarca(c3.jp, c3.marcas, { tam: 26 })} (<i>${c3.ro}</i>): "${c3.pt}" O que cada partícula em destaque marca, na ordem?</p>` : R`<p>${Z.puMarca(c2.jp, c2.marcas, { tam: 26 })} (<i>${c2.ro}</i>): "${c2.pt}" O que cada partícula em destaque marca, na ordem?</p>`, fig: Z.cartao(a ? "に · に · へ" : "を · に", "", D), ...Z.alts(c, a ? ["に: destino · に: finalidade · へ: quem se encontra", "に: finalidade · に: quem se encontra · へ: destino", "に: lugar onde se está · に: tempo · へ: destino", "に: quem se encontra · に: destino · へ: finalidade"] : ["を: finalidade · に: o que se compra", "を: o que se compra · に: destino", "を: por onde se passa · に: finalidade", "を: o que se compra · に: lugar onde se está"], p), resp: c,
        dicas: [R`<p>${N.pc_comprar.pt}</p>`, R`<p>${a ? N.pc_amigo.pt : N.pa_o.pt}</p>`], sol: R`<p><b>${c}</b>. ${a ? `${N.pc_amigo.pt} ${N.pc_comprar.pt} ${N.pc_pref.pt}` : `${N.pa_o.pt} ${N.pc_comprar.pt}`}</p>` }; } }),
    ]);

    const chefao = F.chefao({ titulo: "Na escola, três vezes",
      enun: R`<p>A fonte escreve três frases com a mesma primeira palavra, ${jp("学校")} (<i>gakkō</i>, escola):</p>
        <p>(1) ${Z.puMarca(C("lugar")[1].jp, C("lugar")[1].marcas, { tam: 26 })} &nbsp; (2) ${Z.puMarca(C("lugar")[2].jp, C("lugar")[2].marcas, { tam: 26 })} &nbsp; (3) ${Z.puMarca(dir[0].jp, dir[0].marcas, { tam: 26 })}</p>
        <p>(a) Traduza as três. (b) Em (1) e (2) a tradução usa a mesma preposição, e o japonês, partículas diferentes. Qual é o critério da fonte? (c) Em qual das três dá para pôr ${jp("へ")} no lugar da partícula, e por quê? (d) A fonte diz: "${N.pc_neru.pt}" Explique com o critério de (b). (e) Na frase ${Z.puMarca(c3.jp, c3.marcas, { tam: 22 })}, por que a fonte prefere ${jp("へ")} para o destino?</p>`,
      fig: Z.casas(["学校", "＿", "いる / 寝る / 行く"], D, { marca: [1] }),
      dicas: [R`<p>Em (b), separe os verbos em "estar em algum lugar" e "fazer algo em algum lugar".</p>`, R`<p>Em (c), ${jp("へ")} só entra onde ${jp("に")} indica direção. Em (e), conte quantos ${jp("に")} a frase já tem.</p>`],
      sol: R`<p><b>(a)</b> (1) "${C("lugar")[1].pt}" (2) "${C("lugar")[2].pt}" (3) "${dir[0].pt}"</p>
        <p><b>(b)</b> ${N.pc_ni.pt} ${N.pc_de.pt} <i>Iru</i> é estar: ${jp("に")}. <i>Neru</i> (dormir) é ação: ${jp("で")}.</p>
        <p><b>(c)</b> Só em (3): é a única em que ${jp("に")} indica direção. ${N.pc_nie.pt}</p>
        <p><b>(d)</b> Dormir é ação, e o lugar de uma ação leva ${jp("で")}; com ${jp("に")}, a fonte glosa a frase como "durmo <i>para</i> a escola" (<span lang="en">${N.pc_neru.en}</span>).</p>
        <p><b>(e)</b> ${N.pc_pref.pt} A frase já tem dois ${jp("に")} que não são direção (quem se encontra e a finalidade); com ${jp("へ")}, o destino fica à vista.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "partículas II", sub: "lugar, tempo, lista", ramos: [
      { nome: "に ni", sub: "ponto", folhas: [{ rot: "estar", forma: "学校 に いる" }, { rot: "ir", forma: "学校 に 行く" }, { rot: "hora, dia", forma: "十一時 に" }, { rot: "para quem", forma: "俺 に" }] },
      { nome: "へ e", sub: "direção", folhas: [{ rot: "para", forma: "日本 へ" }] },
      { nome: "で de", sub: "meio", folhas: [{ rot: "com o quê", forma: "電車 で" }, { rot: "onde age", forma: "学校 で" }, { rot: "língua", forma: "日本語 で" }] },
      { nome: "と や", sub: "listas", folhas: [{ rot: "completa", forma: "A と B" }, { rot: "incompleta", forma: "A や B" }, { rot: "com", forma: "僕 と" }] },
      { nome: "から まで", sub: "de … até", folhas: [{ rot: "de", forma: "東京 から" }, { rot: "até", forma: "下関 まで" }, { rot: "porque", forma: "… から" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Onde, para onde, com o quê, de onde até onde</div>
        <div class="q">${jp("学校にいる")} quer dizer "estou na escola". ${jp("学校で寝る")} quer dizer "durmo na escola". Nos dois casos o português diz "na escola". Por que o japonês troca a partícula?</div></div>
        <p>O JG06 tratou das partículas que dizem quem é o assunto, o sujeito e o objeto. Agora as que dizem <b>as circunstâncias</b>: ${B.PS.map((x) => `${jp(x.k)} <i>${x.r}</i>`).join(", ")}. Todas as frases japonesas são da fonte.</p>
        ${F.chute({ q: "学校に行く (gakkō ni iku) quer dizer \"vou à escola\". Qual destas partículas a fonte diz que pode ficar no lugar de に, sem mudar o sentido?", ops: ["で (de)", "へ (e)", "を (o)"], certa: 1, exp: "Quando に indica direção, a fonte diz que へ pode ficar no lugar dela. で marcaria o lugar onde uma ação acontece, e を o objeto." })}`),

      F.secao("mapa", "As sete, de uma vez", R`
        ${B.resumo}
        <p>A tabela de usos da fonte traz ${pl.exemplos} exemplos para estas partículas, em ${pl.usos} usos. A que foge da leitura da tabela do kana aqui é ${pl.foge.map((r) => `${jp(pu(r).k)} (${pu(r).regra} → ${r})`).join(", ")}.</p>
        <div id="lab-usos"></div>`),

      F.secao("ni", "に ni: o ponto", R`
        <p>${pu("ni").infoPt}</p>${nota("pa_ni")}${tabX(["g064", "g007"])}
        <p>A fonte lista outros sentidos de ${jp("に")} além do destino:</p>${nota("pa_ni2")}${tabX(["g065", "g066"])}${nota("pa_ni3")}${tabX(["g067"])}
        <p>E a tabela de usos:</p>${B.tabU("ni")}
        <p><b>Tempo.</b></p>${nota("pc_dia")}${B.tabC("tempo")}
        <p>Na segunda frase, ${jp("昨日")} (ontem) vai sem partícula nenhuma; o ${jp("に")} que aparece é o de ${jp("仕事に")} (ao trabalho).</p>
        ${F.formula(R`\text{lugar}\;\text{に}\;\text{いる} \quad \text{(estar)} \qquad\quad \text{destino}\;\text{に}\;\text{行く} \quad \text{(ir)} \qquad\quad \text{hora}\;\text{に} \quad \text{(quando)}`, "に: um ponto no espaço ou no tempo")}`),

      F.secao("e", "へ e: a direção", R`
        <p>${pu("e").infoPt}</p>${B.tabU("e")}
        ${nota("pa_e")}${nota("pc_nie")}${B.tabC("direcao")}
        <p>Linha por linha: na primeira, ${jp("に")} é direção, e ${jp("へ")} caberia. Na segunda:</p>${nota("pc_amigo")}<p>Na terceira:</p>${nota("pc_comprar")}<p>E na quarta a fonte usa ${jp("へ")} de propósito:</p>${nota("pc_pref")}`),

      F.secao("de", "で de: o meio e o lugar da ação", R`
        <p>${pu("de").infoPt}</p>${nota("pa_de")}${tabX(["g058", "g059"])}
        ${nota("pa_de2")}${tabX(["g060", "g061"])}${nota("pa_de3")}${tabX(["g062", "g063"])}${B.tabU("de", [0, 1, 2])}
        <p><b>に ou で para lugar?</b></p>${nota("pc_nide")}${nota("pc_ni")}${nota("pc_de")}${B.tabC("lugar")}
        ${F.demo("Conferindo o critério nos exemplos da fonte", R`
          <p>(i) <b>O critério.</b> Lugar com ${jp("に")}: só com verbos de estado, e a fonte dá três, <i>iru</i>, <i>aru</i>, <i>sumu</i>. Lugar com ${jp("で")}: verbos de ação.</p>
          <p>(ii) <b>Os exemplos com に de lugar</b> (da tabela de usos, da seção de contraste e das frases; a escolha da lista é do site): ${niLugar.map((r) => `<i>${r}</i>`).join("; ")}.</p>
          <p>(iii) <b>A conta.</b> Em ${niEst} de ${niLugar.length} aparece uma forma de <i>iru</i>, <i>aru</i> ou <i>sumu</i> (<i>imasu</i> e <i>sunde</i> são formas deles, que você vai conhecer nos temas dos verbos).</p>
          <p>(iv) <b>Os exemplos com で de lugar:</b> ${deLugar.map((r) => `<i>${r}</i>`).join("; ")}. Com um daqueles três verbos: ${deEst} de ${deLugar.length}.</p>
          <p>(v) <b>Conclusão.</b> Nos exemplos da própria fonte, o critério separa os dois grupos sem sobra. A conta olha só as letras da leitura; quem disse que cada exemplo é "de lugar" foi a fonte, e quem juntou a lista foi o site.</p>`)}
        ${F.formula(R`\text{lugar}\;\text{に}\;+\;\text{estar (iru, aru, sumu)} \qquad\quad \text{lugar}\;\text{で}\;+\;\text{ação}`, "Lugar: に com estado, で com ação")}`),

      F.secao("to", "と to e や ya: juntar", R`
        <p>${pu("to").infoPt}</p>${nota("pa_to")}${tabX(["g068"])}
        <p>${pu("ya").infoPt}</p>${nota("pa_ya")}${tabX(["g071"])}${nota("pc_yato")}
        ${B.tabU("to")}${B.tabU("ya")}
        ${nota("pa_cita")}${tabX(["g078"])}
        <p>Na frase do gato, ${jp("と")} fecha o que foi "dito": o miado. É o mesmo ${jp("と")} de citação do exemplo da tabela.</p>`),

      F.secao("kara", "から kara e まで made: de … até", R`
        <p>${pu("kara").infoPt} ${pu("made").infoPt}</p>${nota("pa_kara")}
        <p>${jap(g73)}<br><i>${rom(g73)}</i><br>${g73.pt}</p>
        ${B.tabU("kara")}${B.tabU("made")}${nota("pa_kara2")}
        <p>Uma parente de ${jp("から")} que a fonte cita junto: ${jp("より")} (<i>yori</i>), "a partir de" e também "do que".</p>${nota("pa_yori")}${tabX(["g075", "g076"])}`),

      F.secao("treino", "Treino", R`<div id="lab-lac"></div><div id="lab-uso"></div><div id="lab-contr"></div><div id="lab-frase"></div><div id="lab-acha"></div>
        ${F.caixa("pegadinha", R`<p>(1) <b>Usar に para o lugar de uma ação</b> ("durmo na escola" é com ${jp("で")}). (2) <b>Trocar todo に por へ</b>: só o de direção. (3) <b>Ler へ como <i>he</i></b>: como partícula é <i>e</i>. (4) <b>Usar と numa lista que não acabou</b>: aí é ${jp("や")}. (5) <b>Ler todo から como "de"</b>: depois de uma oração, é "porque".</p>`, "Cinco tropeços")}
        ${F.caixa("fisico", R`<p>Pense em ${jp("に")} como um <b>ponto</b> (onde algo está, aonde chega, em que instante), em ${jp("へ")} como uma <b>seta</b>, em ${jp("で")} como o <b>palco e a ferramenta</b> da ação, e em ${jp("から")} … ${jp("まで")} como as duas pontas de um <b>intervalo</b>. É uma imagem do site para lembrar, não uma regra da fonte; a regra é a de cada seção.</p>`, "Pense como quem lê")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança neste ponto: lacunas para escolher entre ${jp("に")} e ${jp("で")} dado o verbo; uma frase com vários ${jp("に")} para dizer o papel de cada um; um intervalo "de A até B" para montar. Num enunciado de física em japonês, ${jp("から")} e ${jp("まで")} dão os limites (de um ponto a outro, de um instante a outro) e ${jp("で")} dá o meio ou a condição.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A fonte liga cada uso a um nome de <b>caso</b> das gramáticas (locativo, instrumental, ablativo…). São os mesmos nomes dos casos do russo e do sânscrito: lá o papel vem numa terminação colada no fim da palavra; aqui, numa partícula solta depois dela.</p>`, "Ponte para a universidade")}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>${jp("に")} <i>ni</i>: onde se está (com <i>iru, aru, sumu</i>), aonde se vai, quando (hora, dia), para quem, para quê.</li>
        <li>${jp("へ")} <i>e</i>: direção; troca com ${jp("に")} só nesse sentido.</li>
        <li>${jp("で")} <i>de</i>: com o quê, em que língua, e o lugar de uma <b>ação</b>.</li>
        <li>${jp("と")} <i>to</i>: "e" (lista completa), "com", citação. ${jp("や")} <i>ya</i>: lista incompleta.</li>
        <li>${jp("から")} <i>kara</i>: de, desde; depois de uma oração, "porque". ${jp("まで")} <i>made</i>: até.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-usos"); e.outerHTML = F.lab("Os usos de cada partícula, com os exemplos da fonte", "lab-usos"); SIM.jaPartUsos(document.getElementById("lab-usos"), F, { tema: "JG07" });
    e = document.getElementById("lab-lac"); e.outerHTML = F.lab("Que partícula falta?", "lab-lac"); SIM.jaPartLacuna(document.getElementById("lab-lac"), F, { tema: "JG07" });
    e = document.getElementById("lab-uso"); e.outerHTML = F.lab("Que uso da partícula é este?", "lab-uso"); SIM.jaPartUsoQuiz(document.getElementById("lab-uso"), F, { tema: "JG07" });
    e = document.getElementById("lab-contr"); e.outerHTML = F.lab("Lado a lado: os contrastes da fonte", "lab-contr"); SIM.jaPartContr(document.getElementById("lab-contr"), F, { tema: "JG07" });
    e = document.getElementById("lab-frase"); e.outerHTML = F.lab("Frase da fonte, palavra por palavra", "lab-frase"); SIM.jaFrase(document.getElementById("lab-frase"), F, { tema: "JG07" });
    e = document.getElementById("lab-acha"); e.outerHTML = F.lab("Ache as partículas da frase", "lab-acha"); SIM.jaAchaPart(document.getElementById("lab-acha"), F, { tema: "JG07" });
  },
});
