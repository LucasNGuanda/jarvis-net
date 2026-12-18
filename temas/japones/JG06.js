/* Japonês JG06 · Partículas I: wa, ga, o, no, mo.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese grammar", seção Particles (frases de regra pa_* e as frases com
   transliteração, em SIM.JA.FRASES; o par do elefante, em SIM.JA.ELEF) e "Japanese particles" (tabela "Meaning and usage", em
   SIM.JA.PUSOS; seção "Contrast", em SIM.JA.PCONTR e nas notas pc_*). O site não escreve frase japonesa nova.
   Do site, ditos na tela: a tradução para o português, o rótulo curto de cada uso, a marca das partículas nas frases de contraste
   (conferida pelo gerador contra a leitura da fonte) e as contagens feitas nas frases.
   Exemplos e os exercícios 1 a 9 saem da base comum SIM.jaTemaPart (particulas.js). Conferência à parte: tests/ja/JG06.js.
   O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG06", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, jp = Z.jp, esc = F.escolha;
    const B = SIM.jaTemaPart(F, D, { tema: "JG06", ex1: 6, ex2: 8, ex3: 2 }), nota = B.nota, pg = B.pg, fr = (id) => Z.frase(id), jap = B.jap, rom = B.rom, FR = B.FR, pl = B.placar;
    const um = (a) => [...new Set(a)], E = JA.ELEF, pu = Z.pu;
    const tem = (f, k) => Z.frTok(f).findIndex((t) => t.tipo === "part" && t.limpo === k), conta = (k) => FR.reduce((s, f) => s + Z.frTok(f).filter((t) => t.tipo === "part" && t.limpo === k).length, 0);
    const ambos = FR.filter((f) => tem(f, "は") >= 0 && tem(f, "が") >= 0), antes = ambos.filter((f) => tem(f, "は") < tem(f, "が"));
    const comMo = FR.filter((f) => tem(f, "も") >= 0), moSo = comMo.filter((f) => { const T = Z.frTok(f), i = tem(f, "も"); return !["は", "が"].includes(T[i - 1].limpo) && !(T[i + 1] && ["は", "が"].includes(T[i + 1].limpo)); });
    const g46 = fr("g046"), g57 = fr("g057"), g70 = fr("g070");
    const linha = (f) => `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.pt}</td></tr>`, tabX = (fs) => `<table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>tradução do site</th></tr>${fs.map(linha).join("")}</table>`;
    const GA_V = [["dekiru", "出来る", "ser possível"], ["hoshii", "ほしい", "ser desejado"], ["suki da", "好きだ", "ser gostado"], ["kirai da", "嫌いだ", "ser detestado"], ["wakaru", "分かる", "ser compreensível"]].filter((v) => (N.pa_objga2.en + N.pa_wakaru.en).includes(v[1]));
    const O_V = [["taberu", fr("g025")], ["hajimeru", fr("g027")], ["kite iru", fr("g055")]].filter((v) => rom(v[1]).toLowerCase().includes(v[0]));
    const movO = [{ t: jap(fr("g056")), r: rom(fr("g056")), pt: fr("g056").pt, mov: true }, { t: jap(g57), r: rom(g57), pt: g57.pt, mov: true }, { t: Z.puHtml(pu("o"), pu("o").usos[1], { tam: 22 }), r: pu("o").usos[1].ro, pt: pu("o").usos[1].pt, mov: true },
      { t: jap(fr("g055")), r: rom(fr("g055")), pt: fr("g055").pt, mov: false }, { t: jap(fr("g025")), r: rom(fr("g025")), pt: fr("g025").pt, mov: false }, { t: Z.puHtml(pu("o"), pu("o").usos[0], { tam: 22 }), r: pu("o").usos[0].ro, pt: pu("o").usos[0].pt, mov: false }];

    const exs = B.exs.concat([
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const i = p ? 0 : esc([0, 1]), e = E[i]; return { enun: R`<p>${Z.puMarca(e.jp, e.marcas, { tam: 28 })} (<i>${e.ro}</i>). Qual é a tradução que a fonte dá a esta frase?</p>`, fig: Z.cartao(e.jp, e.ro, D), ...Z.alts(e.pt, [E[1 - i].pt, "O elefante é o nariz comprido.", "O elefante tem o nariz, e ele é comprido demais.", "O nariz comprido é do elefante, não de outro bicho."], p), resp: e.pt,
        dicas: [R`<p>${jp("は")} = "quanto a…"; ${jp("の")} = "de"; ${jp("が")} marca o sujeito.</p>`, R`<p>A outra frase do par é ${Z.puMarca(E[1 - i].jp, E[1 - i].marcas, { tam: 20 })}: "${E[1 - i].pt}"</p>`], sol: R`<p><b>${e.pt}</b> ${N.pa_elef.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const wa = p ? true : esc([true, false]), c = wa ? "Meu pedido é enguia." : "As enguias são para mim (não para essas outras pessoas)."; return { enun: wa ? R`<p>Num restaurante, alguém diz ${jp("僕はウナギだ", "1.4em")} (<i>boku wa unagi da</i>). Segundo a fonte, o que a frase quer dizer ali?</p>` : R`<p>O garçom chega com as enguias e pergunta de quem são. O cliente responde ${jap(fr("g052"), "1.4em")} (<i>${rom(fr("g052"))}</i>). Que tradução a fonte dá?</p>`, fig: Z.casas(["僕", wa ? "は" : "が", "ウナギ", "だ"], D, { marca: [1] }), ...Z.alts(c, ["Meu pedido é enguia.", "As enguias são para mim (não para essas outras pessoas).", "Eu sou uma enguia, e não é piada.", "Eu gosto de enguia.", "A enguia é minha amiga.", "Eu também quero enguia."], p), resp: c,
        dicas: [R`<p>${wa ? "Leia は como \"quanto a mim, …\"." : "が aponta um só entre vários: quem, entre os da mesa?"}</p>`, R`<p>${wa ? N.pa_enguia2.pt : N.pa_exaust.pt}</p>`], sol: R`<p><b>${c}</b> ${wa ? N.pa_enguia.pt : `${N.pa_exaust.pt} Tradução da fonte: "${fr("g052").en}"`}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const wa = p ? false : esc([true, false]), f = fr(wa ? "g048" : "g049"), q = fr(wa ? "g050" : "g051"), o = fr(wa ? "g051" : "g050"); return { enun: R`<p>Segundo a fonte, a que pergunta responde a frase ${jap(f, "1.3em")} (<i>${rom(f)}</i>)?</p>`, fig: B.figF(f, { semLeit: true }), ...Z.alts(`${rom(q)}?`, [`${rom(o)}?`, "Jon-san wa gakusei desu ka?", "Jon-san no gakusei wa nan desu ka?", "Dochira no shigoto ga nan desu ka?"], p), resp: `${rom(q)}?`,
        dicas: [R`<p>${N.pa_pergunta.pt}</p>`, R`<p>As duas perguntas da fonte: "${q.pt}" e "${o.pt}"</p>`], sol: R`<p><b><i>${rom(q)}</i></b> (${jap(q)}): "${q.pt}" A resposta: "${f.pt}"</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const v = pg(GA_V, p, 4); return { enun: R`<p>${N.pa_objga.pt} Com qual destas palavras isso acontece, segundo a fonte?</p>`, fig: Z.casas(["X", "は", "Y", "が", "？"], D, { marca: [3] }), ...Z.alts(`${v[0]} (${v[1]})`, O_V.map((x) => x[0]).concat(["tobu", "kaita", "aruite ita"]), p), resp: `${v[0]} (${v[1]})`,
        dicas: [R`<p>São palavras que descrevem um sujeito, em vez de uma ação feita sobre um objeto.</p>`, R`<p>A lista da fonte: ${GA_V.map((x) => x[0]).join(", ")}.</p>`], sol: R`<p><b>${v[0]}</b> (${jp(v[1])}), na glosa literal "${v[2]}". ${N.pa_objga2.pt} As outras opções aparecem nas frases da fonte com ${jp("を")}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const a = p ? true : esc([true, false]), u = pu("mo").usos[0], c = a ? "は (wa) e が (ga)" : "Sim: ela pode vir depois de outras partículas, como em 私にも."; return { enun: a ? R`<p>Segundo a fonte, quando ${jp("も")} (<i>mo</i>, "também") entra na frase, que partículas ela <b>substitui</b>, em vez de se somar a elas?</p>` : R`<p>${jp("も")} substitui ${jp("は")} e ${jp("が")}. E as outras partículas: segundo a fonte, ${jp("も")} pode aparecer junto delas?</p>`, fig: Z.cartao("も", "mo", D), ...Z.alts(c, a ? ["を (o) e の (no)", "に (ni) e で (de)", "só を (o)", "nenhuma: ela sempre se soma", "todas as partículas"] : ["Não: ela substitui qualquer partícula.", "Sim, mas só antes delas, como em 私もに.", "Só depois de の.", "Não: も só aparece no fim da frase."], p), resp: c,
        dicas: [R`<p>Compare: ${jap(fr("g069"))}</p>`, R`<p>${pu("mo").infoPt}</p>`], sol: R`<p><b>${c}</b> ${pu("mo").infoPt} Exemplo da tabela: ${Z.puHtml(pu("mo"), u, { tam: 20 })} (<i>${u.ro}</i>), "${u.pt}"</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const x = pg(movO, p, 1), c = x.mov ? "o lugar por onde o movimento passa" : "o objeto direto: aquilo que sofre a ação"; return { enun: R`<p>${x.t} (<i>${x.r}</i>): "${x.pt}". O que ${jp("を")} marca nesta frase?</p>`, fig: Z.cartao("を", "o", D), ...Z.alts(c, ["o lugar por onde o movimento passa", "o objeto direto: aquilo que sofre a ação", "o tópico da frase", "o dono de alguma coisa", "o instrumento usado"], p), resp: c,
        dicas: [R`<p>O verbo é de movimento (andar, voar, sair de)?</p>`, R`<p>${N.pa_o2.pt}</p>`], sol: R`<p><b>${c}</b>. ${x.mov ? N.pa_o2.pt : N.pa_o.pt}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const a = p ? true : esc([true, false]), g45 = fr("g045"), c = a ? "O tópico não pode ser indefinido (\"alguém\"); aqui a fonte pede が." : "\"X, mas…\": は contrasta a chuva com outras coisas de que se poderia falar."; return { enun: a ? R`<p>A fonte marca com asterisco, como não aceitável, a frase ${jap(g46, "1.2em")} (<i>${rom(g46)}</i>). Qual é o problema?</p>` : R`<p>${jap(g45, "1.3em")} (<i>${rom(g45)}</i>): "${g45.pt}". Que padrão a fonte associa a este uso de ${jp("は")}?</p>`, fig: Z.cartao(a ? "誰か は ？" : "雨 は …", a ? "dareka wa" : "ame wa", D), ...Z.alts(c, ["O tópico não pode ser indefinido (\"alguém\"); aqui a fonte pede が.", "\"X, mas…\": は contrasta a chuva com outras coisas de que se poderia falar.", "を não pode aparecer na mesma frase que は.", "Falta a cópula no fim da frase.", "は só pode vir depois de nome de pessoa.", "O verbo deveria vir antes do objeto."], p), resp: c,
        dicas: [R`<p>${N.pa_contr.pt}</p>`, R`<p>${N.pa_indef.pt}</p>`], sol: R`<p><b>${c}</b> ${a ? N.pa_indef.pt : N.pa_contr.pt}</p>` }; } }),
    ]);

    const g54 = fr("g054"), chefao = F.chefao({ titulo: "Duas frases, cinco partículas",
      enun: R`<p>A fonte escreve:</p><p>(1) ${jap(g54, "1.5em")} &nbsp; <i>${rom(g54)}</i></p><p>(2) ${Z.puMarca(E[0].jp, E[0].marcas, { tam: 30 })} &nbsp; <i>${E[0].ro}</i></p>
        <p>(a) Em (1), por que a fonte diz que a tradução "John entende japonês" esconde a estrutura da frase? Dê a tradução mais literal. (b) Por que em (1) não aparece ${jp("を")} depois de ${jp("日本語")}? (c) Em (2), qual é o tópico e qual é o sujeito? (d) Reescreva (2) com ${jp("の")}, como a fonte faz, e diga o que muda no sentido. (e) As frases (1) e (2) têm a mesma montagem. Descreva-a com X, Y e o predicado.</p>`,
      fig: Z.casas(["X", "は", "Y", "が", "…"], D, { marca: [1, 3] }),
      dicas: [R`<p>Em (a) e (b), veja o que a fonte diz de <i>wakaru</i>: é um verbo que descreve um sujeito. Em (c), ${jp("は")} marca o tópico e ${jp("が")}, o sujeito.</p>`, R`<p>Em (d), a frase com ${jp("の")} está no laboratório dos contrastes. Em (e): "quanto a X, Y é/está …".</p>`],
      sol: R`<p><b>(a)</b> ${N.pa_wakaru.pt} Mais ao pé da letra: "quanto a John, o japonês é compreensível".</p>
        <p><b>(b)</b> Porque ${jp("日本語")} não é objeto de uma ação: é o sujeito de <i>wakaru</i>, marcado com ${jp("が")}. ${N.pa_objga.pt}</p>
        <p><b>(c)</b> Tópico: ${jp("象")} (<i>zō</i>, elefante), com ${jp("は")}. Sujeito de <i>nagai</i> (comprido): ${jp("鼻")} (<i>hana</i>, nariz), com ${jp("が")}.</p>
        <p><b>(d)</b> ${Z.puMarca(E[1].jp, E[1].marcas, { tam: 22 })} (<i>${E[1].ro}</i>): "${E[1].pt}" Agora o assunto é o nariz (do elefante), e não o elefante. ${N.pa_elef.pt}</p>
        <p><b>(e)</b> X ${jp("は")} Y ${jp("が")} predicado: "quanto a X, Y [predicado]". Em (1), X = John, Y = japonês, predicado = é compreensível. Em (2), X = elefante, Y = nariz, predicado = é comprido. Nas frases deste tema em que ${jp("は")} e ${jp("が")} aparecem juntas, ${jp("は")} vem antes em ${antes.length} de ${ambos.length}.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "partículas I", sub: "depois da palavra", ramos: [
      { nome: "は wa", sub: "tópico", folhas: [{ rot: "quanto a X", forma: "ジョン は" }, { rot: "contraste", forma: "雨 は …" }] },
      { nome: "が ga", sub: "sujeito", folhas: [{ rot: "novo", forma: "犬 が" }, { rot: "só este", forma: "僕 が" }, { rot: "poder", forma: "日本語 が" }, { rot: "mas", forma: "… だ が" }] },
      { nome: "を o", sub: "objeto", folhas: [{ rot: "objeto", forma: "魚 を" }, { rot: "por onde", forma: "道 を" }] },
      { nome: "の no", sub: "de", folhas: [{ rot: "posse", forma: "先生 の 車" }, { rot: "ligação", forma: "猫 の 色" }, { rot: "vira nome", forma: "食べる の" }] },
      { nome: "も mo", sub: "também", folhas: [{ rot: "troca は が", forma: "X も" }, { rot: "depois de に", forma: "私 に も" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · As cinco partículas que mais aparecem</div>
        <div class="q">${jp("象は鼻が長い")} (<i>${E[0].ro}</i>). Palavra por palavra: "elefante · は · nariz · が · comprido". Quem é comprido, o elefante ou o nariz? E por que há duas partículas onde o português põe um "de" só?</div></div>
        <p>No JG05 você viu que o papel de cada palavra vem escrito numa partícula colada depois dela. Agora as cinco que seguram quase toda frase: ${B.PS.map((p) => `${jp(p.k)} <i>${p.r}</i>`).join(", ")}. Todas as frases japonesas são da fonte.</p>
        ${F.chute({ q: "象は鼻が長い: segundo a fonte, qual é a tradução mais literal?", ops: ["O nariz do elefante é comprido.", "Falando do elefante, o nariz dele é comprido.", "O elefante é comprido e tem nariz."], certa: 1, exp: "は marca o tópico (elefante) e が o sujeito de \"comprido\" (nariz). \"O nariz do elefante é comprido\" também existe, mas é outra frase, com の: 象の鼻は長い." })}`),

      F.secao("mapa", "As cinco, de uma vez", R`
        ${nota("pa_pos")}${nota("pa_leit")}
        ${B.resumo}
        <p>A tabela de usos da fonte traz ${pl.exemplos} exemplos para estas partículas, em ${pl.usos} usos diferentes. Em todos os ${pl.depois} a partícula vem depois de alguma coisa, nunca abrindo o exemplo. A que foge da leitura da tabela do kana aqui é ${pl.foge.map((r) => `${jp(Z.pu(r).k)} (${Z.pu(r).regra} → ${r})`).join(", ")}; ${jp("を")} se lê <i>o</i>, que é a leitura que a tabela da "Hepburn romanization" já dá a essa letra (JG01).</p>
        <div id="lab-usos"></div>`),

      F.secao("wa", "は wa: o tópico", R`
        <p>${pu("wa").infoPt}</p>${nota("pa_falando")}
        ${tabX([fr("g044"), fr("g006"), fr("g025")])}
        ${F.formula(R`\text{X}\;\text{は}\;\;\dots \quad=\quad \text{“quanto a X, …”}`, "は: leia \"quanto a X\"")}
        <p><b>O tópico não é o sujeito.</b> O exemplo clássico da fonte:</p>${nota("pa_enguia")}${nota("pa_enguia2")}
        <p><b>Contraste.</b> O mesmo ${jp("は")} serve para separar um assunto dos outros:</p>${nota("pa_contr")}${tabX([fr("g045")])}
        ${nota("pa_indef")}
        <p>A frase que a fonte marca com asterisco, isto é, como <b>não aceitável</b>: ${jap(g46)} (<i>${rom(g46)}</i>). "Alguém" não pode ser tópico, porque não dá para falar "quanto a alguém" sem saber quem é; aí a fonte pede ${jp("が")}.</p>`),

      F.secao("ga", "が ga: o sujeito", R`
        <p>${pu("ga").infoPt}</p>${nota("pa_novo")}${nota("pa_foco")}
        ${B.tabU("ga")}
        <p><b>Um só entre vários.</b></p>${nota("pa_exaust")}${tabX([fr("g048"), fr("g049")])}
        ${nota("pa_pergunta")}${tabX([fr("g050"), fr("g051")])}
        <p>A primeira pergunta já traz John como tópico (${jp("は")}) e quer saber algo sobre ele. A segunda não sabe <b>quem</b>: a palavra de pergunta leva ${jp("が")}, e a resposta também. É o caso das enguias no restaurante: ${jap(fr("g052"))} (<i>${rom(fr("g052"))}</i>), "${fr("g052").pt}"</p>
        <p><b>O ${jp("が")} que o português traduz como objeto.</b></p>${nota("pa_objga")}${tabX([fr("g053"), g54])}${nota("pa_objga2")}${nota("pa_wakaru")}
        <p><b>は e が na mesma frase.</b></p>${nota("pa_elef")}${B.tabC("elefante")}
        ${F.demo("Conferindo nas frases deste tema", R`
          <p>(i) <b>O material.</b> ${FR.length} frases da fonte com as palavras separadas. Nelas o site conta: ${jp("は")} ${conta("は")} vezes, ${jp("が")} ${conta("が")}, ${jp("を")} ${conta("を")}, ${jp("の")} ${conta("の")}, ${jp("も")} ${conta("も")}.</p>
          <p>(ii) <b>は e が juntas.</b> Aparecem na mesma frase em ${ambos.length}: ${ambos.map((f) => `<i>${rom(f)}</i>`).join("; ")}.</p>
          <p>(iii) <b>A ordem.</b> Em ${antes.length} dessas ${ambos.length}, ${jp("は")} vem antes de ${jp("が")}: primeiro o assunto, depois o que se diz dele.</p>
          <p>(iv) <b>O limite da conta.</b> São poucas frases, todas de exemplo: a conta mostra o padrão "X ${jp("は")} Y ${jp("が")} …" nas frases da fonte, e não prova uma regra da língua. Numa delas (<i>${rom(fr("g045"))}</i>) o ${jp("が")} nem é sujeito: é o "mas" do fim, que a tabela de usos também registra.</p>`)}
        ${F.formula(R`\text{X}\;\text{は}\;\;\text{Y}\;\text{が}\;\;\text{predicado} \quad=\quad \text{“quanto a X, Y [predicado]”}`, "は e が na mesma frase")}`),

      F.secao("o", "を o: o objeto", R`
        <p>${pu("o").infoPt}</p>${nota("pa_o")}${tabX([fr("g025"), fr("g027"), fr("g055")])}
        ${nota("pa_o2")}${tabX([fr("g056"), g57])}${B.tabU("o")}
        <p><b>が ou を?</b> Com "querer", a fonte mostra as duas:</p>${nota("pc_gao")}${B.tabC("querer")}`),

      F.secao("no", "の no: de", R`
        <p>${pu("no").infoPt}</p>
        ${B.tabU("no", [0, 1, 2, 3])}
        ${F.formula(R`\text{A}\;\text{の}\;\text{B} \quad=\quad \text{“B de A”}`, "の: o dono vem antes")}
        <p>A ordem é a do JG05: o núcleo (B) fica no fim, e o que o modifica (A ${jp("の")}) vem antes. Nas frases da fonte: ${jap(fr("g001"))} (${fr("g001").pt}); ${jap(fr("g050"))} (${fr("g050").pt}).</p>
        <p>Os outros usos que a tabela da fonte registra, para você reconhecer quando encontrar (voltam no JG19):</p>${B.tabU("no", [4, 5, 6, 7, 8, 9])}`),

      F.secao("mo", "も mo: também", R`
        <p>${pu("mo").infoPt}</p>${nota("pa_mo")}
        ${tabX([fr("g069"), g70])}${B.tabU("mo")}
        <p>Na primeira frase, ${jp("ブリゲッタ も")} ocupa o lugar em que estaria ${jp("ブリゲッタ は")}: ${jp("も")} entrou e ${jp("は")} saiu. No exemplo da tabela, ${jp("も")} vem depois de ${jp("に")}, que continua lá. Nas frases deste tema, ${jp("も")} aparece em ${comMo.length} e em ${moSo.length} delas não tem ${jp("は")} nem ${jp("が")} colada.</p>`),

      F.secao("treino", "Treino", R`<div id="lab-lac"></div><div id="lab-uso"></div><div id="lab-contr"></div><div id="lab-frase"></div><div id="lab-acha"></div>
        ${F.caixa("pegadinha", R`<p>(1) <b>Traduzir は por "é".</b> O "é" é a cópula, no fim; ${jp("は")} só diz qual é o assunto. (2) <b>Achar que o tópico é sempre o sujeito</b>: lembre a enguia. (3) <b>Pôr を com <i>wakaru</i>, <i>dekiru</i>, <i>suki da</i></b>: a fonte dá ${jp("が")}. (4) <b>Inverter o の</b>: em ${jp("先生の車")} o carro é do professor, e não o contrário. (5) <b>Escrever は も</b>: ${jp("も")} toma o lugar de ${jp("は")} e de ${jp("が")}.</p>`, "Cinco tropeços")}
        ${F.caixa("fisico", R`<p>Antes de traduzir, faça duas perguntas à frase. "De que se está falando?" (procure ${jp("は")}). "Quem ou o que tem a propriedade ou faz a ação?" (procure ${jp("が")}). Se só houver ${jp("は")}, as duas respostas costumam coincidir; se houver as duas partículas, não coincidem, e a tradução boa quase nunca é palavra por palavra.</p>`, "Pense como quem lê")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança neste ponto: uma frase com lacuna para escolher entre ${jp("は")} e ${jp("が")}, dada a pergunta a que ela responde; um par de frases que só diferem numa partícula, para explicar a diferença; uma frase do tipo "X ${jp("は")} Y ${jp("が")} …" para traduzir sem cair no "X é Y".</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A fonte fala em tópico e comentário, foco e informação nova: são termos da <b>pragmática</b> e da estrutura da informação, a parte da linguística que estuda como a frase se encaixa no que já foi dito na conversa.</p>`, "Ponte para a universidade")}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>${jp("は")} <i>wa</i>: tópico, "quanto a X". Também contrasta ("X, mas…"). Não pode ser indefinido.</li>
        <li>${jp("が")} <i>ga</i>: sujeito; informação nova; "é este, e não outro". Com <i>dekiru, hoshii, suki da, kirai da, wakaru</i>, marca o que o português traduz como objeto. No fim de uma oração: "mas".</li>
        <li>${jp("を")} <i>o</i>: objeto direto; com verbo de movimento, o lugar por onde se passa.</li>
        <li>${jp("の")} <i>no</i>: A ${jp("の")} B = "B de A".</li>
        <li>${jp("も")} <i>mo</i>: "também"; toma o lugar de ${jp("は")} e ${jp("が")}.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-usos"); e.outerHTML = F.lab("Os usos de cada partícula, com os exemplos da fonte", "lab-usos"); SIM.jaPartUsos(document.getElementById("lab-usos"), F, { tema: "JG06" });
    e = document.getElementById("lab-lac"); e.outerHTML = F.lab("Que partícula falta?", "lab-lac"); SIM.jaPartLacuna(document.getElementById("lab-lac"), F, { tema: "JG06" });
    e = document.getElementById("lab-uso"); e.outerHTML = F.lab("Que uso da partícula é este?", "lab-uso"); SIM.jaPartUsoQuiz(document.getElementById("lab-uso"), F, { tema: "JG06" });
    e = document.getElementById("lab-contr"); e.outerHTML = F.lab("Lado a lado: os contrastes da fonte", "lab-contr"); SIM.jaPartContr(document.getElementById("lab-contr"), F, { tema: "JG06" });
    e = document.getElementById("lab-frase"); e.outerHTML = F.lab("Frase da fonte, palavra por palavra", "lab-frase"); SIM.jaFrase(document.getElementById("lab-frase"), F, { tema: "JG06" });
    e = document.getElementById("lab-acha"); e.outerHTML = F.lab("Ache as partículas da frase", "lab-acha"); SIM.jaAchaPart(document.getElementById("lab-acha"), F, { tema: "JG06" });
  },
});
