/* Sânscrito SL05 · Vocabulário filosófico.
   Nada de memória. O tema MEDE: passa o leitor do site nos 119 versos dos capítulos 1 e 2 da Bhagavad Gita (Wikisource em sânscrito) e conta em quantos
   trechos cada palavra do banco pode estar. A contagem é de leituras POSSÍVEIS (uma forma que serve a duas palavras conta para as duas) e só enxerga o
   que o banco tem: é um piso do que há no texto, não uma lista de frequência do sânscrito, e a página diz isso.
   As definições são as do Wiktionary em inglês, copiadas como estão (em inglês); a tradução curta em português é do site, e cada uma tem de ter uma
   palavra inglesa presente na definição da fonte (o gerador confere). Chamar estas palavras de "vocabulário filosófico" é o nome do catálogo: o site
   não classifica palavra nenhuma como termo de doutrina, só mostra quais se repetem e o que o dicionário diz.
   As palavras baixadas só para a Leitura ficam num banco à parte (SIM.SA.DECL2), para não mexer nas medidas dos temas de gramática.
   Versos para os exercícios: oito dos já traduzidos (tradução inglesa de Annie Besant, 1922; a do site, feita dela). Base comum: SIM.saTemaLeitura. */
F.registrar("sanscrito/SL05", {
  retoma: ["SL04", "SG04"],
  html(F) {
    const R = String.raw, Z = SIM.sa, SA = SIM.SA, VS = Z.gitaVersos(1, [32]).concat(Z.gitaVersos(2, [11, 13, 20, 30, 38, 47, 48])), TODOS = Z.gitaVersos(1).concat(Z.gitaVersos(2));
    const V = Z.vocab(TODOS), tot = TODOS.reduce((s, v) => s + Z.leVerso(v.iast).flat().length, 0), nomes = V.filter((x) => x.classe === "substantivo"), comDef = nomes.filter((x) => (Z.defDe(x.lema) || {}).def).slice(0, 12);
    const linha = (x) => `<tr><th><span lang="sa" style="font-family:${Z.DEVA}">${(Z.defDe(x.lema) || {}).d || ""}</span> ${x.lema}</th><td>${x.classe}</td><td>${x.pt || "–"}</td><td>${x.n}</td><td>${x.refs.length}</td></tr>`;
    const tabTop = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>palavra</th><th>classe</th><th>tradução do site</th><th>trechos</th><th>versos</th></tr>${V.slice(0, 14).map(linha).join("")}</table></div>`;
    const tabDef = `<div style="overflow:auto"><table class="tb"><tr><th>palavra</th><th>trechos</th><th>definição do dicionário (em inglês, como na fonte)</th><th>do site</th></tr>${comDef.map((x) => `<tr><th>${x.lema}</th><td>${x.n}</td><td>${Z.defDe(x.lema).def}</td><td>${x.pt}</td></tr>`).join("")}</table></div>`;
    const PPs = (SA.PP || []).map((p) => ({ p, v: (SA.VERB || []).find((y) => y.raiz.iast === p.raiz.iast) })).filter((x) => x.v);
    const tabPP = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>raiz</th><th>verbo (3ª do singular)</th><th>particípio passado</th></tr>${PPs.map((x) => `<tr><th>√${x.p.raiz.iast}</th><td>${x.v.iast} (${x.v.pt})</td><td>${x.p.iast} (${x.p.pt})</td></tr>`).join("")}</table></div>`;
    const top = nomes[0], ind = V.filter((x) => x.classe === "indeclinável")[0];
    const mapa = SIM.ruMapaSvg({ centro: "o que se repete", sub: "capítulos 1 e 2", ramos: [{ nome: "pequenas", sub: "indeclináveis", folhas: V.filter((x) => x.classe === "indeclinável").slice(0, 3).map((x) => ({ rot: x.lema, forma: x.n + " vezes" })) }, { nome: "pronomes", sub: "quem e o quê", folhas: V.filter((x) => x.classe === "pronome").slice(0, 3).map((x) => ({ rot: x.lema, forma: x.n + " vezes" })) }, { nome: "nomes", sub: "do banco", folhas: nomes.slice(0, 3).map((x) => ({ rot: x.lema, forma: x.n + " vezes" })) }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · As palavras que voltam",
      pergunta: `Nos 119 versos dos dois primeiros capítulos da Gita, qual é a palavra que o leitor do site mais encontra?`,
      intro: R`<p>É <b>${V[0].lema}</b>${V[0].pt ? ` (${V[0].pt})` : ""}: pode estar em ${V[0].n} dos ${tot} trechos. As mais frequentes são as pequenas (partículas e pronomes); entre os substantivos do banco, a primeira é <b>${top.lema}</b> (${top.pt}), em ${top.n} trechos. Este tema conta, mostra o que o dicionário diz de cada palavra e lê oito versos em que elas aparecem. Aprender vocabulário pela contagem é aprender primeiro o que mais rende.</p>`,
      chute: { q: "Das palavras que o leitor reconhece nesses 119 versos, que tipo deve ser o mais frequente?", ops: ["Os substantivos de doutrina, como dharma e yoga.", "As palavras pequenas: partículas e pronomes.", "Os verbos."], certa: 1, exp: `As pequenas. Contado agora: ${V.slice(0, 5).map((x) => x.lema + " " + x.n).join(", ")}. O primeiro substantivo do banco, ${top.lema}, aparece em ${top.n} trechos. Em qualquer texto, quem sabe as palavras pequenas já lê o esqueleto das frases.` },
      lab: ["lab-lei", "Oito versos em que as palavras mais contadas aparecem. Clique num trecho."],
      textos: "Oito versos para ler",
      nota: R`<p style="color:var(--ink3)">Texto: Wikisource em sânscrito. Tradução inglesa: Annie Besant, 1922. Tradução em português: do site, feita da de Besant.</p>`,
      secoes: [["contagem", "A contagem", R`
        ${F.demo("O que foi contado, e o que a contagem não diz", R`<p><b>Como se conta.</b> O leitor passa pelos ${tot} trechos dos ${TODOS.length} versos. Para cada trecho com leitura, cada palavra do banco que alguma leitura possível cita ganha um ponto. Uma forma que serve a duas palavras conta para as duas: por isso o número é um <b>teto</b> para a palavra e a lista é um <b>piso</b> do texto (o que o banco não tem não entra).</p><p><b>Com números primeiro.</b> As quatorze mais contadas:</p>${tabTop}`)}
        ${F.formula(R`\text{contagem de uma palavra} = \text{nº de trechos em que alguma leitura possível a cita} \;\le\; ${tot}`, "O que o número mede")}
        ${F.demo("O que o dicionário diz", R`<p><b>As definições</b> são as do Wiktionary, copiadas em inglês, cortadas no tamanho; a coluna "do site" é a tradução curta que o site usa. Os substantivos do banco mais contados nos dois capítulos:</p>${tabDef}<p>Repare que uma palavra tem vários sentidos no dicionário: qual vale num verso, quem diz é a frase, e a tradução da fonte ajuda a conferir.</p>`)}
        ${F.formula(R`\text{palavra do dicionário} \;\to\; \text{vários sentidos} \;\to\; \text{o da frase}`, "Do verbete ao sentido")}
        ${F.demo("Palavras da mesma raiz", R`<p><b>O que o banco liga.</b> O dicionário dá a raiz de cada verbo e de cada particípio passado. Onde as duas coisas estão no banco, a família aparece:</p>${tabPP}<p>O site só mostra a ligação que o dicionário escreve (a raiz no cabeçalho do verbete). Outras famílias existem e não estão aqui.</p>`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Ler a contagem como frequência exata</b>: é o número de trechos em que a palavra <i>pode</i> estar. (2) <b>Fixar uma tradução só</b>: o verbete tem vários sentidos. (3) <b>Achar que a lista é o vocabulário da Gita</b>: é o que o banco do site reconhece; a maior parte do texto ainda fica sem leitura.</p>`)}
        ${F.caixa("fisico", R`<p>Para cada palavra nova, anote três coisas: o tema (como está no dicionário), o gênero e um verso em que ela aparece. Palavra presa a um verso se lembra; palavra solta se esquece.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>As palavras do banco achadas nos dois capítulos, com a contagem. Clique numa para ver as formas, os versos e o verbete.</p><div id="lab-voc"></div>
        ${F.caixa("olimpiada", R`<p>Vocabulário se cobra dentro do texto: dado um verso, dizer o tema de cada palavra e o sentido que ela tem ali. Treine com os versos deste tema: cubra a tradução, diga as palavras que reconhece e só então confira.</p>`)}
        ${F.caixa("ponte", R`<p>Quando a palavra não está no banco, o caminho é o dicionário: ${F.ret("sanscrito/SL06")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.gitaVersos(1, [32]).concat(Z.gitaVersos(2, [11, 13, 20, 30, 38, 47, 48]));
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-voc"); e.outerHTML = F.lab("Vocabulário medido: as palavras que o leitor acha", "lab-voc"); SIM.saVocabLeit(document.getElementById("lab-voc"), F, { versos: Z.gitaVersos(1).concat(Z.gitaVersos(2)) });
  },
});
