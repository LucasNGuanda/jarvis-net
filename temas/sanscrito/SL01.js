/* Sânscrito SL01 · Frases simples.
   Nada de memória. Os textos: as cinco frases de exemplo da Wikipedia em inglês ("Sanskrit verbs", seção dos particípios; a fonte as escreve em letras
   latinas, e o devanágari é escrito pelo site com o conversor medido do SG02) e três versos da Bhagavad Gita (1.1, 2.3 e 2.23; texto do Wikisource em
   sânscrito, tradução inglesa de Annie Besant, 4ª edição, 1922, domínio público). A tradução para o português é do site, feita da inglesa da fonte.
   O LEITOR (SIM.sa.leVerso, cortaTrecho, reconhece) não traz dado novo: procura cada trecho nas tabelas do site e lista as leituras possíveis, sem
   escolher. A cobertura (quantos trechos têm leitura) é medida na hora e escrita na página. O "roteiro de leitura" é organização do site, não regra
   da gramática, e a página diz isso. Exemplos, 16 exercícios e chefão saem da base comum (SIM.saTemaLeitura). */
F.registrar("sanscrito/SL01", {
  retoma: ["SG03", "SG04", "SG12"],
  html(F) {
    const R = String.raw, Z = SIM.sa, FS = Z.frasesSimples(), VS = FS.concat(Z.gitaVersos(1, [1]), Z.gitaVersos(2, [3, 23]));
    const le = (t) => Z.leVerso([t])[0], d1 = (x) => (x.sols.length ? x.sols[0].partes.map((p) => (x.sols[0].partes.length > 1 ? `<i>${p.w}</i> = ` : "") + Z.descrLeitura(p.leituras[0]) + (p.leituras.length > 1 ? " (ou outra leitura)" : "")).join(" · ") : "sem leitura nas tabelas do site");
    const tab = (f) => `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>trecho</th><th>o que as tabelas do site dizem</th></tr>${le(f.iast[0]).map((x) => `<tr><th>${x.t}</th><td>${d1(x)}</td></tr>`).join("")}</table></div>`;
    const mapa = SIM.ruMapaSvg({ centro: "ler uma frase", sub: "roteiro do site", ramos: [{ nome: "1 cortar", sub: "trechos", folhas: [{ rot: "espaços", forma: "trechos" }, { rot: "emendas", forma: "sandhi" }] }, { nome: "2 pequenas", sub: "indeclináveis", folhas: [{ rot: "na", forma: "não" }, { rot: "ca", forma: "e" }] }, { nome: "3 finais", sub: "caso, pessoa", folhas: [{ rot: "nomes", forma: "caso" }, { rot: "verbos", forma: "pessoa" }] }, { nome: "4 conferir", sub: "tradução", folhas: [{ rot: "fonte", forma: "inglês" }, { rot: "site", forma: "português" }] }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · As primeiras frases",
      pergunta: `Você já tem o alfabeto, o sandhi, os casos e os verbos. Diante de <i>${FS[2].iast[0]}</i>, por onde se começa?`,
      intro: R`<p>Pelo fim das palavras. Em sânscrito, quem faz o quê está escrito na <b>terminação</b>, não na ordem. Este tema junta a gramática num roteiro curto e o aplica a oito textos: cinco frases de exemplo que a fonte dá ao explicar os particípios e três versos da Gita. A ferramenta é o <b>leitor</b>: ele procura cada trecho nas tabelas do site e mostra o que elas permitem ler. Ele não adivinha: o que não está no banco aparece como "sem leitura".</p>`,
      chute: { q: `Em "${FS[2].iast[0]}", a fonte traduz: "${FS[2].en}". Qual palavra diz QUEM matou?`, ops: [FS[2].iast[0].split(" ")[0] + ", porque vem primeiro.", FS[2].iast[0].split(" ")[1] + ", pela terminação (instrumental).", FS[2].iast[0].split(" ")[2] + ", porque é o verbo."], certa: 1, exp: "A do meio. Com o particípio passado, quem pratica a ação vai no instrumental (SG04 e SG12): é a terminação que diz, não a posição. A primeira palavra é quem sofre a ação, no nominativo." },
      lab: ["lab-lei", "Escolha um texto e clique num trecho. Contorno colorido = as tabelas do site têm alguma leitura."],
      textos: "Os oito textos",
      nota: R`<p style="color:var(--ink3)">As cinco frases vêm da fonte em letras latinas; o devanágari delas foi escrito pelo site. As traduções em português são do site, feitas das inglesas.</p>`,
      secoes: [["roteiro", "Um roteiro de leitura", R`
        <p>O roteiro abaixo é <b>organização do site</b>, não regra da gramática: é só a ordem em que os temas anteriores se usam.</p>
        ${F.demo("Passo 1: cortar a frase em trechos e desfazer as emendas", R`<p><b>O que fazer.</b> Separe o que vem entre espaços. Em cada trecho, lembre que o final pode ter mudado por causa da palavra seguinte (${F.ret("sanscrito/SG03")}) e que duas vogais podem ter se fundido (${F.ret("sanscrito/SG02")}).</p><p><b>Com números primeiro.</b> A frase <i>${FS[2].iast[0]}</i> tem ${le(FS[2].iast[0]).length} trechos:</p>${tab(FS[2])}<p>O leitor desfaz o sandhi do final com as tabelas do SG03 antes de procurar a forma.</p>`)}
        ${F.formula(R`\text{trecho} \;\to\; \text{forma de antes de pausa} \;\to\; \text{casa da tabela} \;\to\; \text{palavra do dicionário}`, "O caminho de uma palavra")}
        ${F.demo("Passo 2: achar as palavras pequenas", R`<p><b>O que fazer.</b> Os indeclináveis não mudam de forma: são os mais fáceis de reconhecer e dão o esqueleto da frase. O banco do site tem ${(SIM.SA.IND || []).length} deles, com a definição do dicionário.</p><p><b>Exemplo.</b> <i>${FS[4].iast[0]}</i> ("${FS[4].en}"):</p>${tab(FS[4])}`)}
        ${F.demo("Passo 3: ler as terminações", R`<p><b>O que fazer.</b> Para cada nome, o caso e o número; para cada verbo, a pessoa e o número. É a terminação que liga as palavras: adjetivo e particípio concordam com o nome em caso, número e gênero (${F.ret("sanscrito/SG12")}).</p><p><b>Exemplo.</b> <i>${FS[3].iast[0]}</i> ("${FS[3].en}"):</p>${tab(FS[3])}`)}
        ${F.formula(R`\text{sentido} = \text{palavra do dicionário} + \text{o que a terminação diz (caso e número, ou pessoa e número)}`, "De onde vem o sentido")}
        ${F.demo("Passo 4: conferir com a tradução, sem inverter a ordem", R`<p><b>O que fazer.</b> Só depois de ler o que der, abra a tradução e ligue cada palavra reconhecida a um pedaço dela. A tradução não é o ponto de partida: quem começa por ela decora, não lê.</p><p><b>Exemplo.</b> No primeiro verso da Gita, <i>${VS[5].iast.join(" / ")}</i>, a fonte traduz: "${VS[5].en}". O que as tabelas reconhecem:</p>${tab({ iast: [VS[5].iast.join(" ")] })}`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Ler pela ordem das palavras</b>, como em português: em sânscrito quem decide é a terminação. (2) <b>Tomar a leitura do leitor como certa</b>: uma mesma forma pode estar em mais de uma casa da tabela, e o leitor lista todas sem escolher. (3) <b>Achar que "sem leitura" quer dizer erro</b>: quer dizer só que a palavra não está no banco do site.</p>`)}
        ${F.caixa("fisico", R`<p>Antes de abrir a tradução, escreva no papel três colunas: o trecho, a forma de antes de pausa e o que a terminação diz. Só então compare. O erro mais instrutivo é o da segunda coluna: é ali que o sandhi engana.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Escreva uma forma tirada de um texto e veja o que procurar no dicionário.</p><div id="lab-dic"></div>
        ${F.caixa("olimpiada", R`<p>O que se cobra em leitura é a análise: dizer de que palavra é cada forma, em que caso ou pessoa está, e justificar pela terminação. Treine dizendo isso em voz alta, palavra por palavra, antes de arriscar a tradução.</p>`)}
        ${F.caixa("ponte", R`<p>Os próximos temas usam o mesmo leitor em textos maiores: versos de sabedoria (${F.ret("sanscrito/SL02")}) e os dois primeiros capítulos da Bhagavad Gita (${F.ret("sanscrito/SL03")} e ${F.ret("sanscrito/SL04")}).</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.frasesSimples().concat(Z.gitaVersos(1, [1]), Z.gitaVersos(2, [3, 23]));
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-dic"); e.outerHTML = F.lab("Da forma ao verbete: o que procurar no dicionário", "lab-dic"); SIM.saDicForma(document.getElementById("lab-dic"), F, { exemplos: ["hataḥ", "phaleṣu", "naiva", "karmaṇy", "tvam"] });
  },
});
