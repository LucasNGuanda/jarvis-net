/* Alemão DL03 · Textos nível B1.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR lida em cada frase, com número, autor e a tradução inglesa direta;
   - um conto inteiro: "Der süße Brei", dos irmãos Grimm, Kinder- und Haus-Märchen, 7ª edição, 1857 (Wikisource em alemão; a página
     avisa que a grafia segue o original), com a tradução inglesa de Margaret Hunt, 1884 (Wikisource em inglês). Os dois textos
     estão em domínio público. O site cortou o conto em 6 parágrafos (o gerador confere que os cortes refazem os dois textos);
   - as tabelas do site (SIM.DE), que vêm do Wiktionary e da Wikipedia em inglês.
   Do site, e a tela diz: o NÍVEL (B1 aqui quer dizer "8 palavras ou mais"), a escolha das frases e a tradução para o português,
   feita das traduções inglesas das fontes.
   Medido na hora (números do dia da escrita no PROGRESSO.md): cobertura do leitor nas frases e no conto; frases com vírgula; em
   quantas orações que começam por conector subordinativo (lista do DG17) a última palavra é forma de verbo.
   A página sai da base comum SIM.dePaginaLeitura (assets/sims/alemao/leitura.js). */
F.registrar("alemao/DL03", {
  retoma: ["DL02", "DG17", "DG18"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.de, M = Z.ltMedidas("B1"), L = Z.ltFrases("B1"), SB = Z.ltSubord("B1"), CT = Z.ltConto("B1")[0], cC = Z.leCobertura(CT.de);
    const de = (w, t = 18) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const fr = (s) => L.find((x) => x.de === s) || { de: s, pt: "" }, par = (s) => `${de(s, 17)} (${fr(s).pt})`;
    const cons = [...new Set(SB.trechos.map((x) => x.con))];
    return SIM.dePaginaLeitura(F, D, {
      niv: "B1",
      pergunta: R`${de("Weil ich Sonntag gearbeitet habe, hatte ich Montag frei.", 21)} Quantos verbos conjugados há aqui, e onde está cada um?`,
      abertura: R`<p>Dois, e os dois estão colados na vírgula: ${de("habe")} fecha a primeira oração e ${de("hatte")} abre a segunda. A oração que começa por ${de("weil")} empurra o verbo conjugado para o fim; a oração principal, que vem depois dela, começa pelo verbo. Frase comprida em alemão se lê assim: corte nas vírgulas, e em cada pedaço ache o verbo conjugado.</p>
        <p>São ${M.n} frases do Tatoeba de 8 palavras ou mais, e ${M.virg} delas têm vírgula. No fim do tema há um texto inteiro: um conto curto dos irmãos Grimm, na edição de 1857. As regras estão em ${F.ret("alemao/DG17")} (subordinadas), ${F.ret("alemao/DG18")} (relativas) e ${F.ret("alemao/DG16")} (posição do verbo).</p>`,
      chute: { q: "\"Falls ich nicht kommen kann, rufe ich Sie an.\" Qual é o verbo da segunda oração?", ops: ["rufen: \"eu chamo\".", "anrufen: \"eu ligo\"; o an do fim é a partícula do verbo.", "kommen: é o único verbo de sentido completo da frase.", "können: kann vale para as duas orações."], certa: 1, exp: "Depois da vírgula a oração principal começa pelo verbo conjugado, rufe, e termina na partícula an: o dicionário traz anrufen como verbo separável. kommen e kann ficam na primeira oração, antes da vírgula." },
      demoTitulo: "Fato medido: depois do conector, o verbo vai para o fim",
      demo: R`<p><b>Afirmação.</b> Nas frases deste tema, toda oração que começa por um conector subordinativo termina numa forma de verbo.</p>
        <p><b>Conta.</b> O site corta cada frase nas vírgulas e separa os pedaços que começam por um conector que o dicionário rotula como subordinativo (a lista do tema ${F.ret("alemao/DG17")}). São ${SB.n} pedaços, com ${cons.map((c) => de(c, 16)).join(", ")}. Em ${SB.ok} deles a última palavra é forma de verbo${SB.fora.length ? "; ficam fora: " + SB.fora.join(" / ") : ""}. Exemplos: ${SB.trechos.slice(0, 3).map((x) => de(x.t.replace(/[.!?]$/, ""), 16)).join("; ")}.</p>
        <p><b>Como usar.</b> Viu ${de("weil", 16)}, ${de("dass", 16)}, ${de("wenn", 16)}, ${de("bevor", 16)} ou ${de("falls", 16)}? Pule para a última palavra antes da vírgula ou do ponto: é o verbo conjugado. Depois volte e leia o meio.</p>`,
      extra: R`${F.caixa("ideia", R`<p>Nem todo pedaço depois de vírgula começa por conector. Há a oração relativa, que começa pelo pronome relativo: ${par("Die Sprache, die ich gerade lerne, ist sehr schwer.")} E há o infinitivo com ${de("zu", 16)}, que não tem verbo conjugado nenhum: ${par("Ich gehe in die Stadt, um Brot zu kaufen.")} Nos dois casos a forma verbal também está no fim do pedaço.</p>
        <p>O conto tem ${cC.n} palavras e o leitor reconhece ${cC.ok}. As outras ficam pontilhadas: a grafia é a de 1857 (${de("gieng", 16)}, ${de("wußte", 16)}, ${de("daß", 16)}, ${de("Armuth", 16)}), e há palavras que o site não tem. Ler um texto de verdade é isso: reconhecer o que dá e deduzir o resto pelo lugar na frase.</p>`, "Relativas, infinitivo com zu e o conto")}`,
      pense: R`<p>Conte as vírgulas antes de ler. Cada vírgula separa duas orações (ou uma oração e um infinitivo com ${de("zu", 16)}), e cada oração tem o seu verbo. Em ${par("Ich glaube, ich weiß, wie man die Aufgabe löst.")} são três pedaços e três verbos conjugados: ${de("glaube", 16)}, ${de("weiß", 16)} e ${de("löst", 16)}; só o último está no fim, porque só o terceiro pedaço começa por uma palavra que manda o verbo para lá.</p>`,
      pegadinha: R`<p>${de("die", 16)} depois de vírgula pode não ser artigo. Em ${de("Die Sprache, die ich gerade lerne, …", 16)} o segundo ${de("die", 16)} é o pronome relativo: retoma ${de("Sprache", 16)}, e por isso o verbo ${de("lerne", 16)} vai para o fim do pedaço. O leitor do site mostra ${de("die", 16)} como artigo e como pronome; quem decide é o que vem depois: artigo pede substantivo, e aqui vem ${de("ich", 16)}.</p>`,
      olimpiada: R`<p>Desafio: leia o conto inteiro no laboratório do leitor sem abrir a tradução, anotando só o verbo conjugado de cada oração. Depois abra a tradução e veja o que você entendeu da história só com os verbos e as maiúsculas. As palavras pontilhadas ficam para o fim: tente deduzi-las pelo lugar na frase antes de conferir.</p>`,
      ponte: R`<p>Texto de ciência é feito de frases como as deste tema, com o vocabulário próprio de cada área. Os temas seguintes cuidam disso: ${F.ret("alemao/DL04")} e ${F.ret("alemao/DL05")} (vocabulário), ${F.ret("alemao/DL06")} (palavras compostas) e ${F.ret("alemao/DL08")} (um texto científico).</p>`,
      chefao: [],
    });
  },
  montar(F) {
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique na palavra e veja de onde ela vem", "lab-leitor"); SIM.deLeitor(document.getElementById("lab-leitor"), F, { textos: SIM.de.ltTextos("B1") });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.deLeTraduz(document.getElementById("lab-quiz"), F, { frases: SIM.de.ltFrases("B1") });
    e = document.getElementById("lab-lacuna"); e.outerHTML = F.lab("Complete a frase: escreva a palavra que falta", "lab-lacuna"); SIM.deLeLacuna(document.getElementById("lab-lacuna"), F, { frases: SIM.de.ltFrases("B1") });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha as palavras na ordem da fonte", "lab-monta"); SIM.deLeMonta(document.getElementById("lab-monta"), F, { frases: SIM.de.ltFrases("B1") });
  },
});
