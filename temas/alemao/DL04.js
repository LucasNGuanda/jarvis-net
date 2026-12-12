/* Alemão DL04 · Vocabulário de física em alemão.
   Nada de memória. Os 70 termos, o gênero, o plural, as formas dos verbos, as definições e as etimologias vêm dos verbetes do
   Wiktionary em inglês (SIM.DE.VOCF, GERADO por tools/alemao/gera-alemao.py, lista VF_PT). A tradução para o português é do site, e
   o gerador só a aceita se a palavra em inglês correspondente estiver numa definição do verbete; o campo "rot" diz se essa
   definição tem rótulo de domínio no dicionário. A divisão em grupos é do site.
   Medido na hora (números do dia da escrita no PROGRESSO.md): a regra do gênero pela terminação (lista da Wikipedia, tema DG02)
   nos substantivos da lista; quantos termos a etimologia do verbete corta em partes; quantos têm rótulo de domínio.
   Montagens do site, ditas na tela: "die Masse des Körpers" (artigo + substantivo + genitivo, com as formas das tabelas).
   Física (não é dado de língua): quantidade de movimento e impulso são grandezas diferentes; isso está nos temas de Mecânica.
   Página montada por SIM.dePaginaVocab (assets/sims/alemao/leitura2.js), a mesma do DL05. Vocabulário solto continua sendo assunto
   do Anki: aqui é treino na hora, sem repetição espaçada. */
F.registrar("alemao/DL04", {
  retoma: ["DG02", "DL03"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.de, L = SIM.DE.VOCF, W = (w) => L.find((x) => x.w === w) || SIM.DE.VOCM.find((x) => x.w === w), P = Z.placarVoc(L);
    const de = (w, t = 18) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`, com = (w) => de(Z.vcCom(W(w))), pt = (w) => W(w).pt;
    const partes = (w) => Z.vcPartes(W(w)).map((q) => de(q, 16)).join(" + "), schwer = (Z.leIndice().get("schwer") || [{ pt: "" }])[0].pt;
    return SIM.dePaginaVocab(F, D, { lista: L, area: "física",
      pergunta: R`${de("Arbeit", 22)}, ${de("Kraft", 22)}, ${de("Leistung", 22)}: no laboratório, cada uma dessas palavras é uma grandeza com unidade. Quais?`,
      abertura: R`<p>${com("Arbeit")} é ${pt("Arbeit")}, ${com("Kraft")} é ${pt("Kraft")} e ${com("Leistung")} é ${pt("Leistung")}: nos três verbetes o dicionário marca esse sentido com o rótulo de física. A primeira você já leu nas frases do nível A1, com o sentido de todo dia. Ler física em alemão pede a gramática, que a outra aba cobriu, e um vocabulário pequeno e preciso: este tema reúne ${L.length} termos, da mecânica à luz, com o que é preciso para reconhecer cada um num texto.</p>`,
      chute: { q: "A etimologia do dicionário corta Schwerkraft em schwer + Kraft. Kraft é \"força\". O que é Schwerkraft?", ops: ["Gravidade.", "Atrito.", "Pressão.", "Torque."], certa: 0, exp: `schwer é "${schwer}": a "força do peso" é a gravidade. O verbete dá "gravitation, gravity".` },
      demoTitulo: "Regra de leitura: palavra comprida é feita de palavras curtas",
      demo: R`<p><b>Afirmação.</b> Boa parte dos termos de física se desmonta em pedaços que você já conhece.</p>
        <p><b>Conta.</b> Em ${P.partes} dos ${L.length} termos, a etimologia do verbete escreve o corte. Dois tipos aparecem. (i) <b>Palavra + palavra:</b> ${de("Magnetfeld")} = ${partes("Magnetfeld")} (${pt("Magnet")} + ${pt("Feld")} = ${pt("Magnetfeld")}); ${de("Stromkreis")} = ${partes("Stromkreis")} (${pt("Strom")} + ${pt("Kreis")} = ${pt("Stromkreis")}). (ii) <b>Palavra + sufixo:</b> ${de("Messung")} = ${partes("Messung")} (${pt("messen")} → ${pt("Messung")}); ${de("Schwingung")} = ${partes("Schwingung")} (${pt("schwingen")} → ${pt("Schwingung")}).</p>
        <p><b>Como usar.</b> Num composto, a última parte diz o que a coisa é e dá o gênero: ${com("Magnetfeld")} é um ${pt("Feld")}, e é neutro como ${com("Feld")}. Num derivado em ${de("-ung", 16)}, o termo é feminino e nomeia a ação do verbo. O tema ${F.ret("alemao/DL06")} trata só disso.</p>`,
      penseTit: "Pense como físico",
      pense: R`<p>Aprenda os termos em pares de grandeza e verbo: ${de("messen", 16)} e ${com("Messung")}; ${de("beschleunigen", 16)} e ${com("Beschleunigung")}; ${de("schwingen", 16)} e ${com("Schwingung")}; ${de("bewegen", 16)} e ${com("Bewegung")}. Num texto, o verbo conta o que acontece e o substantivo dá o nome da grandeza; quem conhece um reconhece o outro.</p>`,
      pegadinha: R`<p>${com("Impuls")} não é o impulso da mecânica: o dicionário dá, com o rótulo de física, "momentum", a ${pt("Impuls")} (e ${com("Drehimpuls")} é o ${pt("Drehimpuls")}). Em português, impulso é outra grandeza, a força vezes o tempo. Outra: ${com("Strom")} sozinho, num texto de eletricidade, é a ${pt("Strom")}; e ${com("Spannung")} é a ${pt("Spannung")} elétrica (o verbete dá "voltage").</p>`,
      olimpiada: R`<p>Num enunciado, a grandeza quase nunca vem sozinha: vem com o dono no genitivo, como em ${de("die Masse des Körpers", 16)} (a massa do corpo; montagem do site com as formas das tabelas). Reconhecer ${com("Masse")}, ${com("Geschwindigkeit")}, ${com("Beschleunigung")}, ${com("Kraft")} e ${com("Energie")} já deixa ver do que trata um problema de mecânica. Aqui não há nenhuma questão real de prova.</p>`,
      ponte: R`<p>O vocabulário de matemática está em ${F.ret("alemao/DL05")}, no mesmo formato; os dois se encontram em palavras como ${com("Größe")} (${pt("Größe")}), que o dicionário marca com os rótulos de física e de matemática. Como desmontar palavras que não estão em lista nenhuma: ${F.ret("alemao/DL06")}.</p>`,
      ex1: "Kraft", ex2: "Schwerkraft", ex3: "messen",
      chefao: ["Geschwindigkeit", "Beschleunigung", "Drehimpuls", "Gleichgewicht", "Widerstand", "Wellenlänge", "Schwerkraft", "messen"],
      chefaoF: R`Dois termos da lista parecem dizer "impulso" e "corrente (de água)". Quais são, e o que o dicionário diz que eles são em física?`,
      chefaoFsol: R`${com("Impuls")}: com o rótulo de física, "momentum", a ${pt("Impuls")}. ${com("Strom")}: com o rótulo de física, "electric current", a ${pt("Strom")}.` });
  },
  montar(F) {
    const lista = SIM.DE.VOCF;
    let e = document.getElementById("lab-cartoes"); e.outerHTML = F.lab("Cartões: termo, sentido, gênero e plural", "lab-cartoes"); SIM.deVocCartoes(document.getElementById("lab-cartoes"), F, { lista });
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: termo alemão e tradução", "lab-pares"); SIM.deVocPares(document.getElementById("lab-pares"), F, { lista });
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva o termo em alemão (a maiúscula conta)", "lab-escreve"); SIM.deVocEscreve(document.getElementById("lab-escreve"), F, { lista });
    e = document.getElementById("lab-genero"); e.outerHTML = F.lab("der, die ou das? O gênero dos termos, com a regra da terminação ao lado", "lab-genero"); SIM.deVocGenero(document.getElementById("lab-genero"), F, { lista });
    e = document.getElementById("lab-mapa"); e.outerHTML = F.lab("Mapa mental do vocabulário, grupo por grupo", "lab-mapa"); SIM.deVocMapaLab(document.getElementById("lab-mapa"), F, { lista });
  },
});
