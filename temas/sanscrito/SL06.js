/* Sânscrito SL06 · Como usar um dicionário sânscrito.
   Nada de memória. A ORDEM DAS LETRAS é a da tabela "Barakhadi" da Wikipedia em inglês ("Devanagari"), que a fonte apresenta com a frase "The
   combinations of all Sanskrit consonants and vowels, each in alphabetical order, are laid out in the bārākhaḍī table"; as letras e a ordem são lidas
   dessa tabela pelo coletor (SIM.GITA.ordem). A tabela põe aṃ e aḥ depois das vogais; o lugar exato de ṃ e ḥ dentro de um dicionário não está nas
   fontes do site, e por isso o laboratório de ordem só usa palavras sem ṃ nem ḥ (dito na página).
   SOB QUE FORMA se procura: é o que se vê nos próprios verbetes que o site baixou do Wiktionary em inglês: o substantivo está no tema (देव), o verbo
   na 3ª pessoa do singular do presente (भवति), com a raiz escrita no cabeçalho; o pronome, no tema (तद्). O site não descreve dicionários impressos
   que não consultou. O caminho "da forma ao verbete" é o do leitor (SIM.sa.cortaTrecho, reconhece), que só conhece o banco do site.
   Versos para os exercícios: seis dos já traduzidos (Annie Besant, 1922; a do site, feita dela). Base comum: SIM.saTemaLeitura. */
F.registrar("sanscrito/SL06", {
  retoma: ["SL05", "SG01"],
  html(F) {
    const R = String.raw, Z = SIM.sa, SA = SIM.SA, O = SIM.GITA.ordem, VS = Z.gitaVersos(1, [30, 31]).concat(Z.gitaVersos(2, [12, 19, 22, 23]));
    const vog = O.vogais.filter((v) => !/[ṃḥ]/.test(v)), L = Z.lemasOrdem(), ord = L.slice().sort((a, b) => Z.ordemCmp(a, b).r), prim = ord.slice(0, 6), ult = ord.slice(-6);
    const ex = (a, b) => { const c = Z.ordemCmp(a, b); return `<i>${a}</i> e <i>${b}</i>: letras ${Z.letrasDe(a).join("-")} e ${Z.letrasDe(b).join("-")}; decidem na ${c.i + 1}ª (<i>${c.la}</i> × <i>${c.lb}</i>): vem primeiro <b>${c.r < 0 ? a : b}</b>`; };
    const V0 = SA.VERB[0], D0 = SA.DECL[0], P0 = SA.PRON.find((x) => x.iast === "tad"), PP0 = SA.PP[0];
    const cam = (t) => { const s = Z.cortaTrecho(t, ""); return s.length ? s[0].partes.map((q) => `<i>${q.w}</i>: ${Z.descrLeitura(q.leituras[0])} → procurar <b>${(Z.defDe(q.leituras[0].lema) || { proc: q.leituras[0].lema }).proc}</b>`).join("; ") : "sem leitura nas tabelas do site"; };
    const tabC = `<div style="overflow:auto"><table class="tb"><tr><th>no texto</th><th>o caminho</th></tr>${["phaleṣu", "paśyāmi", "manaḥ", "hastāt", "nāyaṃ", "bhūtāni"].map((t) => `<tr><th>${t}</th><td>${cam(t)}</td></tr>`).join("")}</table></div>`;
    const mapa = SIM.ruMapaSvg({ centro: "dicionário", sub: "da forma ao verbete", ramos: [{ nome: "1 desfazer", sub: "sandhi", folhas: [{ rot: "final", forma: "antes de pausa" }, { rot: "fusão", forma: "duas palavras" }] }, { nome: "2 reduzir", sub: "à citação", folhas: [{ rot: "nome", forma: "tema" }, { rot: "verbo", forma: "raiz" }] }, { nome: "3 achar", sub: "pela ordem", folhas: [{ rot: "vogais", forma: "primeiro" }, { rot: "consoantes", forma: "k … h" }] }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · Achar a palavra",
      pergunta: `Você lê <i>phaleṣu</i> num verso e quer saber o que é. No dicionário não existe verbete "phaleṣu". O que você procura, e em que lugar do alfabeto?`,
      intro: R`<p>Procura <b>phala</b>, o tema: <i>phaleṣu</i> é só uma das formas dele (${Z.reconhece("phaleṣu", "")[0].casa}). E procura na letra <b>ph</b>, que é uma letra só e vem depois de <i>p</i>, não entre <i>pa</i> e <i>pi</i>. Usar um dicionário sânscrito pede três coisas que este tema treina: desfazer o sandhi, reduzir a forma ao que o dicionário lista, e saber a ordem das letras.</p>`,
      chute: { q: "Num dicionário em ordem alfabética do devanágari, qual destas vem primeiro?", ops: ["karman", "kha (qualquer palavra em kh-)", "eva"], certa: 2, exp: `eva. As vogais vêm todas antes das consoantes: ${vog.join(", ")}; depois ${O.cons.slice(0, 6).join(", ")}… E k vem antes de kh, que é outra letra.` },
      lab: ["lab-lei", "Seis versos para tirar palavras. Clique num trecho, veja a forma e pense no que procuraria."],
      textos: "Seis versos de onde tirar palavras",
      nota: R`<p style="color:var(--ink3)">Texto: Wikisource em sânscrito. Tradução inglesa: Annie Besant, 1922. Tradução em português: do site, feita da de Besant.</p>`,
      secoes: [["ordem", "A ordem das letras", R`
        ${F.demo("A ordem, como a fonte a dispõe", R`<p><b>A fonte.</b> A ordem das letras do devanágari segue princípios fonéticos, que consideram o modo e o lugar de articulação; a tabela da fonte dispõe as consoantes e as vogais "cada uma em ordem alfabética". Lendo a tabela:</p><p style="font:600 16px/1.9 var(--f-text);letter-spacing:1px">vogais: ${vog.join(" · ")}<br>consoantes: ${O.cons.join(" · ")}</p><p>É a mesma grade da aba Alfabeto, lida linha por linha: guturais, palatais, cerebrais, dentais, labiais; depois <i>y r l v</i>, as sibilantes e <i>h</i>. A tabela põe <i>aṃ</i> e <i>aḥ</i> logo depois das vogais.</p>`)}
        ${F.formula(R`${vog.slice(0, 6).map((x) => "\\text{" + x + "}").join(" \\lt ")} \lt \dots \lt \text{au} \;\lt\; \text{k} \lt \text{kh} \lt \text{g} \lt \dots \lt \text{s} \lt \text{h}`, "Vogais antes das consoantes")}
        ${F.demo("Comparar duas palavras", R`<p><b>Regra.</b> Corte as duas palavras em letras (aspiradas como <i>kh</i>, <i>bh</i> e os ditongos <i>ai</i>, <i>au</i> são uma letra) e compare da esquerda para a direita; decide a primeira letra diferente.</p><p><b>Com números primeiro.</b> ${ex("deva", "dharma")}. ${ex("phala", "putra")}. ${ex("yoga", "veda")}.</p><p><b>No banco do site</b> (${L.length} palavras sem ṃ nem ḥ), as primeiras na ordem são ${prim.map((w) => `<i>${w}</i>`).join(", ")}; as últimas, ${ult.map((w) => `<i>${w}</i>`).join(", ")}.</p>`)}
        ${F.demo("Sob que forma a palavra está no dicionário", R`<p><b>O que se vê nos verbetes que o site baixou</b> (Wiktionary em inglês):</p><ul><li><b>substantivo</b>: o verbete é o tema, sem terminação: ${Z.dv(D0.d)} <i>${D0.iast}</i>, e não o nominativo <i>${D0.casos.nom[0][0].iast}</i>;</li><li><b>verbo</b>: o verbete é a 3ª pessoa do singular do presente, ${Z.dv(V0.d)} <i>${V0.iast}</i>, e o cabeçalho traz a raiz, √${V0.raiz.iast};</li><li><b>pronome</b>: o tema, ${Z.dv(P0.d)} <i>${P0.iast}</i>;</li><li><b>particípio passado</b>: o tema, <i>${PP0.iast}</i>, com a raiz (√${PP0.raiz.iast}) na definição ou no cabeçalho.</li></ul><p>O site não descreve dicionários impressos que não consultou: outros podem listar o verbo pela raiz.</p>`)}
        ${F.formula(R`\text{forma do texto} \;\xrightarrow{\text{sandhi}}\; \text{forma de antes de pausa} \;\xrightarrow{\text{tabela}}\; \text{tema ou raiz} \;\xrightarrow{\text{ordem}}\; \text{verbete}`, "O caminho até o verbete")}
        ${F.demo("O caminho, em seis formas tiradas dos versos", R`${tabC}<p>O leitor só conhece o banco do site. Para uma palavra de fora dele, o caminho é o mesmo, feito à mão: tirar a terminação com as tabelas do ${F.ret("sanscrito/SG05")} ao ${F.ret("sanscrito/SG07")} e do ${F.ret("sanscrito/SG09")}.</p>`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Procurar a forma do texto</b>: <i>phaleṣu</i>, <i>manaḥ</i> e <i>paśyāmi</i> não são verbetes. (2) <b>Tratar <i>kh</i>, <i>th</i>, <i>bh</i> como duas letras</b>: são uma, e têm lugar próprio na ordem. (3) <b>Procurar com o sandhi do texto</b>: o <i>-o</i>, o <i>-ṃ</i> e o <i>-y</i> finais podem ser só o efeito da palavra seguinte (${F.ret("sanscrito/SG03")}).</p>`)}
        ${F.caixa("fisico", R`<p>Se a forma tem mais de uma análise possível, procure todas: o dicionário decide quando só uma das palavras existe, e o contexto decide quando existem as duas. É exatamente a lista que o laboratório mostra.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Primeiro, da forma ao verbete; depois, a ordem alfabética.</p><div id="lab-dic"></div><div id="lab-ord"></div>
        ${F.caixa("olimpiada", R`<p>Em prova com dicionário, o tempo vai embora na busca. Treine a ordem até não precisar pensar: vogais, cinco fileiras de cinco, <i>y r l v</i>, <i>ś ṣ s</i>, <i>h</i>.</p>`)}
        ${F.caixa("ponte", R`<p>Com a palavra achada, sobra escolher o sentido. Ver como tradutores diferentes escolheram ajuda: ${F.ret("sanscrito/SL07")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.gitaVersos(1, [30, 31]).concat(Z.gitaVersos(2, [12, 19, 22, 23]));
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-dic"); e.outerHTML = F.lab("Da forma ao verbete: o que procurar no dicionário", "lab-dic"); SIM.saDicForma(document.getElementById("lab-dic"), F, { exemplos: ["phaleṣu", "paśyāmi", "manaḥ", "hastāt", "nāyaṃ"] });
    e = document.getElementById("lab-ord"); e.outerHTML = F.lab("Ordem alfabética: qual vem primeiro?", "lab-ord"); SIM.saOrdemAlfa(document.getElementById("lab-ord"), F);
  },
});
