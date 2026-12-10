/* Alemão DL02 · Textos nível A2.
   Nada de memória. Mesmas fontes e mesmas regras do DL01:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR lida em cada frase, com número, autor e a tradução inglesa direta
     (tools/alemao/dadosDL.json); a escolha (lista LT_PT do gerador) e a tradução para o português são do site;
   - as tabelas do site (SIM.DE), que vêm do Wiktionary e da Wikipedia em inglês.
   O NÍVEL é classificação do site: A2 aqui quer dizer "de 5 a 7 palavras". Nenhuma fonte dá o nível das frases.
   Medido na hora (números do dia da escrita no PROGRESSO.md): cobertura do leitor; em quantas frases a última palavra é forma de
   verbo; maiúsculas fora do começo; vírgulas. A página sai da base comum SIM.dePaginaLeitura (assets/sims/alemao/leitura.js). */
F.registrar("alemao/DL02", {
  retoma: ["DL01", "DG11", "DG13"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.de, M = Z.ltMedidas("A2"), L = Z.ltFrases("A2");
    const de = (w, t = 18) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const fr = (s) => L.find((x) => x.de === s) || { de: s, pt: "" }, par = (s) => `${de(s, 17)} (${fr(s).pt})`;
    const fimV = L.filter((f) => { const ps = Z.ltPalavras(f.de); return Z.ltVerbal(ps[ps.length - 1]); });
    const fimPart = fimV.filter((f) => { const ps = Z.ltPalavras(f.de); return ps[ps.length - 1].L.some((a) => a.tempos.includes("part2")); }).length;
    const fimInf = fimV.filter((f) => { const ps = Z.ltPalavras(f.de); return ps[ps.length - 1].L.some((a) => a.tempos.includes("inf")); }).length;
    return SIM.dePaginaLeitura(F, D, {
      niv: "A2",
      pergunta: R`${de("Er hat ein kleines Auto gekauft.", 22)} Ele <i>tem</i> um carro pequeno?`,
      abertura: R`<p>Não é isso que a frase diz. Quem lê só até ${de("Auto")} entende "ele tem um carro pequeno"; a última palavra, ${de("gekauft")}, muda tudo: é o particípio de ${de("kaufen")}, e ${de("hat … gekauft")} é o Perfekt, "comprou". Nas frases de 5 a 7 palavras deste tema, o verbo começa a se dividir em dois pedaços, um no começo e um no fim, e ler bem é juntar os dois antes de traduzir.</p>
        <p>São ${M.n} frases do Tatoeba, todas feitas só de palavras das tabelas do site. De onde vem cada coisa: o Perfekt em ${F.ret("alemao/DG11")}, os modais em ${F.ret("alemao/DG13")}, os separáveis em ${F.ret("alemao/DG10")}.</p>`,
      chute: { q: "\"Wo hat er seine Katze gefunden?\" Qual é o verbo que diz o que ele fez?", ops: ["haben: ele tem o gato.", "finden: ele achou o gato.", "sein: o gato é dele.", "suchen: ele procurou o gato."], certa: 1, exp: "hat é só o auxiliar do Perfekt. O que aconteceu está no fim: gefunden é o particípio de finden, e hat … gefunden quer dizer \"achou\". O seine do meio é o possessivo, não o verbo sein." },
      demoTitulo: "Fato medido: o fim da frase completa o verbo",
      demo: R`<p><b>Afirmação.</b> Em boa parte das frases deste nível, a última palavra é uma forma de verbo que completa o verbo conjugado do começo.</p>
        <p><b>Conta.</b> Das ${M.n} frases, ${fimV.length} terminam numa palavra que o site reconhece como forma de verbo: em ${fimPart} ela pode ser um particípio, como em ${par("Ich habe noch kein Brot gekauft.")}, e em ${fimInf} pode ser um infinitivo, como em ${par("Er will in der Stadt leben.")} (No nível A1 eram ${Z.ltMedidas("A1").ultVerbal} de ${Z.ltMedidas("A1").n}.)</p>
        <p><b>Como usar.</b> Achou ${de("haben", 16)}, ${de("sein", 16)} ou um modal (${de("können", 16)}, ${de("wollen", 16)}, ${de("sollen", 16)}, ${de("mögen", 16)}) conjugado? Pule para o fim da frase antes de traduzir: é lá que está o verbo que carrega o sentido.</p>`,
      extra: R`${F.caixa("ideia", R`<p>Três coisas que aparecem aqui e não apareciam no nível anterior. O pronome ${de("sich", 16)}, que acompanha verbos reflexivos: ${par("Wer kümmert sich um den Hund?")} (${F.ret("alemao/DG15")}). A vírgula: ${M.virg} das ${M.n} frases têm uma, e depois dela começa outra oração, como em ${par("Ich kam, weil ich es wollte.")} (${F.ret("alemao/DG17")}). E formas do Konjunktiv: ${de("sei", 16)} em ${par("Sie sagte, sie sei zu Hause.")} (${F.ret("alemao/DG20")}) e ${de("wäre", 16)} em ${par("Wenn das doch nur möglich wäre!")} (${F.ret("alemao/DG12")}).</p>`, "O que há de novo no A2")}`,
      pense: R`<p>Leia pelas pontas. Primeiro o verbo conjugado, perto do começo; depois a última palavra; só então o meio. Em ${par("Das Mädchen hat die Tür aufgemacht.")}, as pontas são ${de("hat", 16)} e ${de("aufgemacht", 16)}: "abriu". O meio, ${de("die Tür", 16)}, diz o quê. O particípio de um verbo separável traz o ${de("ge", 16)} no meio da palavra, depois da partícula.</p>`,
      pegadinha: R`<p>${de("das", 16)} nem sempre é artigo. Em ${par("Warum schreibst du das nicht auf?")} não há substantivo depois dele: ali ${de("das", 16)} é o pronome "isso". E o ${de("auf", 16)} do fim não é preposição: é a partícula de ${de("aufschreiben", 16)}. Em ${par("Es liegen Briefe auf dem Tisch.")}, ao contrário, ${de("auf", 16)} vem antes de ${de("dem Tisch", 16)} e é preposição mesmo. O leitor do site mostra as leituras possíveis; quem decide é o que vem depois.</p>`,
      olimpiada: R`<p>Desafio: no laboratório do leitor, antes de clicar em qualquer coisa, diga em voz alta as duas pontas do verbo de cada frase e só depois traduza. No treino de remontar, as frases deste nível têm de 5 a 7 peças: o lugar do verbo conjugado e o da última palavra são os dois que você põe primeiro.</p>`,
      ponte: R`<p>No nível seguinte (${F.ret("alemao/DL03")}) quase toda frase tem vírgula e mais de um verbo conjugado. A regra das pontas continua valendo, mas oração por oração: em cada trecho entre vírgulas, ache o verbo conjugado e olhe o fim do trecho.</p>`,
      chefao: ["Wir haben vergessen, Brot zu kaufen.", "Für Bücher interessiert sie sich nicht.", "Warum schreibst du das nicht auf?"],
    });
  },
  montar(F) {
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique na palavra e veja de onde ela vem", "lab-leitor"); SIM.deLeitor(document.getElementById("lab-leitor"), F, { textos: SIM.de.ltTextos("A2") });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.deLeTraduz(document.getElementById("lab-quiz"), F, { frases: SIM.de.ltFrases("A2") });
    e = document.getElementById("lab-lacuna"); e.outerHTML = F.lab("Complete a frase: escreva a palavra que falta", "lab-lacuna"); SIM.deLeLacuna(document.getElementById("lab-lacuna"), F, { frases: SIM.de.ltFrases("A2") });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha as palavras na ordem da fonte", "lab-monta"); SIM.deLeMonta(document.getElementById("lab-monta"), F, { frases: SIM.de.ltFrases("A2") });
  },
});
