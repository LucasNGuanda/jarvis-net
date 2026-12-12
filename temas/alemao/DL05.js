/* Alemão DL05 · Vocabulário de matemática em alemão.
   Nada de memória. Os 76 termos, o gênero, o plural, as formas dos verbos, as definições e as etimologias vêm dos verbetes do
   Wiktionary em inglês (SIM.DE.VOCM, GERADO por tools/alemao/gera-alemao.py, lista VM_PT). A tradução para o português é do site, e
   o gerador só a aceita se a palavra em inglês correspondente estiver numa definição do verbete; o campo "rot" diz se essa
   definição tem rótulo de domínio no dicionário. A divisão em grupos é do site.
   Medido na hora (números do dia da escrita no PROGRESSO.md): a regra do gênero pela terminação (lista da Wikipedia, tema DG02)
   nos substantivos da lista; quantos termos a etimologia do verbete corta em partes; quantos têm rótulo de domínio.
   As contas por extenso citadas ("Sieben plus fünf macht zwölf.", "fünf hoch vier") são frases dos verbetes, já usadas no DG21.
   Página montada por SIM.dePaginaVocab (assets/sims/alemao/leitura2.js), a mesma do DL04. Vocabulário solto continua sendo assunto
   do Anki: aqui é treino na hora, sem repetição espaçada. */
F.registrar("alemao/DL05", {
  retoma: ["DG02", "DG21", "DL04"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.de, L = SIM.DE.VOCM, W = (w) => L.find((x) => x.w === w) || SIM.DE.VOCF.find((x) => x.w === w), P = Z.placarVoc(L);
    const de = (w, t = 18) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`, com = (w) => de(Z.vcCom(W(w))), pt = (w) => W(w).pt, rot = (w) => W(w).rot;
    const partes = (w) => Z.vcPartes(W(w)).map((q) => de(q, 16)).join(" + ");
    const quatro = ["Summe", "Differenz", "Produkt", "Quotient"], verbos4 = ["addieren", "subtrahieren", "multiplizieren", "dividieren"];
    return SIM.dePaginaVocab(F, D, { lista: L, area: "matemática",
      pergunta: R`${de("Funktion", 22)}, ${de("Vektor", 22)}, ${de("Integral", 22)}: essas você lê sem saber alemão. E ${de("Gleichung", 22)}, ${de("Bruch", 22)}, ${de("Wurzel", 22)}?`,
      abertura: R`<p>${com("Gleichung")} é ${pt("Gleichung")}, ${com("Bruch")} é ${pt("Bruch")} e ${com("Wurzel")} é ${pt("Wurzel")}. Parte do vocabulário de matemática é internacional e se reconhece de longe; a outra parte é alemã de raiz e tem de ser aprendida. Este tema reúne ${L.length} termos, do número à derivada, com o que é preciso para reconhecer cada um num enunciado: o sentido, o artigo e o plural.</p>
        <p>Os números por extenso e as contas faladas estão em ${F.ret("alemao/DG21")}; o vocabulário de física, no mesmo formato, em ${F.ret("alemao/DL04")}.</p>`,
      chute: { q: "A etimologia do dicionário corta Dreieck em drei + Ecke. Que figura é?", ops: ["Triângulo.", "Quadrado.", "Círculo.", "Cubo."], certa: 0, exp: `drei é o numeral 3 (tema DG21), e o dicionário dá "triangle". Do mesmo jeito, Viereck (vier + Ecke) é "${W("Viereck").pt}".` },
      demoTitulo: "Regra de leitura: quatro operações, quatro resultados, quatro verbos",
      demo: R`<p><b>Afirmação.</b> Um enunciado de aritmética se resolve reconhecendo doze palavras.</p>
        <p><b>Passo a passo.</b> (i) <b>Os resultados:</b> ${quatro.map((w) => `${com(w)} (${pt(w)})`).join(", ")}. (ii) <b>Os verbos:</b> ${verbos4.map((w) => `${de(w)} (${pt(w)})`).join(", ")}; os quatro terminam em ${de("-ieren", 16)}, e o particípio deles não leva ${de("ge-", 16)}: ${verbos4.map((w) => de(W(w).part2[0], 16)).join(", ")}. (iii) <b>As partes da fração:</b> ${com("Bruch")} (${pt("Bruch")}), ${com("Zähler")} (${pt("Zähler")}) e ${com("Nenner")} (${pt("Nenner")}); o dicionário corta os dois últimos em ${partes("Zähler")} e ${partes("Nenner")}.</p>
        <p><b>Como usar.</b> Ache primeiro o verbo do pedido: ${de("berechnen", 16)} (${pt("berechnen")}), ${de("bestimmen", 16)} (${pt("bestimmen")}), ${de("lösen", 16)} (${pt("lösen")}), ${de("beweisen", 16)} (${pt("beweisen")}), ${de("zeigen", 16)} (${pt("zeigen")}). Ele diz o que o enunciado quer; os substantivos dizem com o quê.</p>`,
      penseTit: "Pense como matemático",
      pense: R`<p>As figuras se nomeiam contando: ${com("Dreieck")} = ${partes("Dreieck")}, ${com("Viereck")} = ${partes("Viereck")}. E as medidas vêm em família: ${com("Länge")} (${pt("Länge")}), ${com("Breite")} (${pt("Breite")}), ${com("Höhe")} (${pt("Höhe")}); ${com("Umfang")} (${pt("Umfang")}) e ${com("Flächeninhalt")} (${pt("Flächeninhalt")}), que o dicionário corta em ${partes("Flächeninhalt")}. Aprender por família rende mais do que aprender em ordem alfabética.</p>`,
      pegadinha: R`<p>${de("gerade", 16)} é três coisas. Como adjetivo de número, é "${pt("gerade")}", e ${de("ungerade", 16)} é "${pt("ungerade")}". Com maiúscula e artigo, ${com("Gerade")} é a ${pt("Gerade")} da geometria. E nas frases do nível B1 a mesma palavra apareceu como advérbio. Quem decide é a maiúscula e o que vem em volta. Outra: ${com("Satz")} num texto de matemática é o teorema (o dicionário dá "proposition, theorem", com o rótulo de matemática); fora dele, é a frase.</p>`,
      olimpiada: R`<p>O pedido de um enunciado costuma caber num verbo, e os do tema estão no grupo "demonstrar e resolver": ${de("berechnen", 16)}, ${de("bestimmen", 16)}, ${de("beweisen", 16)}, ${de("zeigen", 16)}, ${de("lösen", 16)}. A resposta tem nome: ${com("Lösung")} (${pt("Lösung")}), ${com("Ergebnis")} (${pt("Ergebnis")}), ${com("Beweis")} (${pt("Beweis")}). Aqui não há nenhuma questão real de prova.</p>`,
      ponte: R`<p>O grupo "álgebra e análise" já fala a língua do cálculo: ${com("Ableitung")} (${pt("Ableitung")}), ${com("Integral")} (${pt("Integral")}), ${com("Grenzwert")} (${pt("Grenzwert")}, que o dicionário corta em ${partes("Grenzwert")}), ${com("Reihe")} (${pt("Reihe")}), ${com("Folge")} (${pt("Folge")}). E ${com("Primzahl")} (${pt("Primzahl")}) vem com o rótulo "${rot("Primzahl")}".</p>`,
      ex1: "Bruch", ex2: "Mittelwert", ex3: "berechnen",
      chefao: ["Gleichung", "Ungleichung", "Ableitung", "Flächeninhalt", "Durchmesser", "Wahrscheinlichkeit", "Vielfaches", "beweisen"],
      chefaoF: R`${de("Zähler", 16)} e ${de("Nenner", 16)}: de que verbos o dicionário diz que eles vêm, e qual fica em cima na fração?`,
      chefaoFsol: R`${com("Zähler")} = ${partes("Zähler")} e ${com("Nenner")} = ${partes("Nenner")}. ${de("Zähler", 16)} é o ${pt("Zähler")}, em cima; ${de("Nenner", 16)} é o ${pt("Nenner")}: a definição do dicionário diz "${W("Nenner").en}".` });
  },
  montar(F) {
    const lista = SIM.DE.VOCM;
    let e = document.getElementById("lab-cartoes"); e.outerHTML = F.lab("Cartões: termo, sentido, gênero e plural", "lab-cartoes"); SIM.deVocCartoes(document.getElementById("lab-cartoes"), F, { lista });
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: termo alemão e tradução", "lab-pares"); SIM.deVocPares(document.getElementById("lab-pares"), F, { lista });
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva o termo em alemão (a maiúscula conta)", "lab-escreve"); SIM.deVocEscreve(document.getElementById("lab-escreve"), F, { lista });
    e = document.getElementById("lab-genero"); e.outerHTML = F.lab("der, die ou das? O gênero dos termos, com a regra da terminação ao lado", "lab-genero"); SIM.deVocGenero(document.getElementById("lab-genero"), F, { lista });
    e = document.getElementById("lab-mapa"); e.outerHTML = F.lab("Mapa mental do vocabulário, grupo por grupo", "lab-mapa"); SIM.deVocMapaLab(document.getElementById("lab-mapa"), F, { lista });
  },
});
