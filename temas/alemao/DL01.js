/* Alemão DL01 · Textos nível A1.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), todas com a licença CC BY 2.0 FR declarada na própria frase; cada uma traz o número, o autor e a
     tradução inglesa DIRETA que o Tatoeba liga a ela (tools/alemao/dadosDL.json, montado por tools/alemao/monta-leitura.py);
   - as tabelas do próprio site (SIM.DE: substantivos, verbos, adjetivos, artigos, pronomes, preposições, conjunções, numerais), que
     vêm do Wiktionary e da Wikipedia em inglês, e a lista de palavrinhas MI_PT do gerador (cada uma com a definição do verbete).
   O que é do site, e a tela diz:
   - o NÍVEL: nenhuma fonte dá o nível das frases; A1 aqui quer dizer "até 4 palavras";
   - a ESCOLHA das frases (lista LT_PT do gerador) e a tradução para o português, feita a partir da tradução inglesa da fonte;
   - o leitor (assets/sims/alemao/leitor.js): procura cada palavra nas tabelas e mostra todas as leituras, sem escolher.
   Medido na hora (números do dia da escrita no PROGRESSO.md): cobertura do leitor nas frases; quantas palavras com maiúscula fora do
   começo são substantivos; quantas perguntas começam pelo verbo. A página sai da base comum SIM.dePaginaLeitura (leitura.js). */
F.registrar("alemao/DL01", {
  retoma: ["DG04", "DG09", "DG16"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.de, M = Z.ltMedidas("A1"), L = Z.ltFrases("A1");
    const de = (w, t = 18) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const fr = (s) => L.find((x) => x.de === s) || { de: s, pt: "" }, par = (s) => `${de(s, 17)} (${fr(s).pt})`;
    return SIM.dePaginaLeitura(F, D, {
      niv: "A1",
      pergunta: R`Em ${de("Ich muss Montag arbeiten.", 22)}, onde está a palavra que diz o que a pessoa faz?`,
      abertura: R`<p>No fim. O verbo conjugado, ${de("muss")}, fica logo depois do sujeito; o que ele pede, ${de("arbeiten")}, vai para o fim da frase. Ler alemão começa por saber onde olhar: este tema treina isso em ${M.n} frases curtas, de até quatro palavras, todas tiradas do Tatoeba e todas feitas só de palavras que estão nas tabelas do site.</p>
        <p>O jeito de usar a página: leia a frase sem ajuda, tente traduzir, e só então clique nas palavras ou peça a tradução. As regras de onde vem cada coisa estão na gramática: a posição do verbo em ${F.ret("alemao/DG16")}, o presente em ${F.ret("alemao/DG09")}, os casos em ${F.ret("alemao/DG04")}.</p>`,
      chute: { q: "Em \"Schlag das Buch auf!\", o que é o \"auf\" do fim?", ops: ["Uma preposição: falta o substantivo depois dela.", "A partícula do verbo aufschlagen, que na frase se separa e vai para o fim.", "Um advérbio de lugar: quer dizer \"em cima\".", "Uma palavra solta de ênfase, sem tradução."], certa: 1, exp: "O dicionário traz aufschlagen como verbo separável: conjugado, ele se parte, e a partícula vai para o fim da oração. Uma preposição viria ANTES de um substantivo ou pronome; aqui depois de auf a frase acaba." },
      demoTitulo: "Fato medido: a maiúscula entrega o substantivo",
      demo: R`<p><b>Afirmação.</b> Nas frases deste tema, palavra com maiúscula no meio da frase é substantivo, com uma exceção conhecida.</p>
        <p><b>Conta.</b> Nas ${M.n} frases há ${M.mai} palavras com maiúscula fora da primeira posição. Pelas tabelas do site, ${M.maiSub} são substantivos. ${M.maiFora.length ? `As outras: ${M.maiFora.map((w) => de(w, 16)).join(", ")}, o pronome de cortesia, que também se escreve com maiúscula.` : "Não sobra nenhuma."}</p>
        <p><b>Como usar.</b> Antes de traduzir, passe o olho pelas maiúsculas: são as coisas e as pessoas de que a frase fala. Depois ache o verbo. A primeira palavra não entra na conta, porque toda frase começa com maiúscula: em ${par("Kinder lieben Hunde.")} a primeira é substantivo; em ${par("Wir arbeiten.")}, não.</p>`,
      extra: R`${F.caixa("ideia", R`<p>Das ${M.perg} perguntas do tema, ${M.pergV} começam pelo verbo, como ${par("Ist der Hund schwarz?")}, e ${M.pergW} por uma palavra de pergunta, como ${par("Wo ist dein Buch?")}. Nas que começam por palavra de pergunta, o verbo é a segunda palavra. E as ordens começam pelo verbo: ${par("Geh nach Hause.")}</p>`, "Pergunta e ordem: olhe a primeira palavra")}`,
      pense: R`<p>Leia em três passadas. Primeira: as maiúsculas (de que se fala). Segunda: o verbo conjugado (o que acontece e com quem; a terminação diz a pessoa). Terceira: o fim da frase (um infinitivo, um particípio ou uma partícula que completa o verbo). Em ${par("Ich habe Brot bestellt.")}, o fim é o particípio de ${de("bestellen", 16)}: sem ele, ${de("habe", 16)} seria só "tenho".</p>`,
      pegadinha: R`<p>A mesma forma pode ser duas palavras. ${de("Sein", 16)} em ${par("Sein Haus ist groß.")} é o possessivo "dele"; o verbo da frase é ${de("ist", 16)}, que é forma de ${de("sein", 16)}, "ser". E ${de("Sie", 16)} no começo da frase tanto pode ser "ela" como o tratamento de cortesia: em ${par("Sie kann arbeiten.")} quem decide é o verbo, ${de("kann", 16)}, que está no singular. O leitor do site mostra as duas leituras e não escolhe.</p>`,
      olimpiada: R`<p>Desafio de leitura rápida: abra o laboratório do leitor, esconda a tradução e leia os textos de seis frases de uma vez, sem clicar em nada. Depois confira frase por frase. A meta é chegar ao fim do tema lendo as ${M.n} frases sem ajuda; o treino de remontar a frase mostra se a posição do verbo já ficou automática.</p>`,
      ponte: R`<p>Frase curta quase não tem vírgula: nas ${M.n} deste tema, ${M.virg === 0 ? "nenhuma tem" : M.virg + " têm"}. Nos níveis seguintes (${F.ret("alemao/DL02")} e ${F.ret("alemao/DL03")}) entram as vírgulas, e com elas as orações em que o verbo conjugado vai para o fim (${F.ret("alemao/DG17")}).</p>`,
      chefao: ["Ich muss Montag arbeiten.", "Schlag das Buch auf!", "Ich habe Brot bestellt."],
    });
  },
  montar(F) {
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique na palavra e veja de onde ela vem", "lab-leitor"); SIM.deLeitor(document.getElementById("lab-leitor"), F, { textos: SIM.de.ltTextos("A1") });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.deLeTraduz(document.getElementById("lab-quiz"), F, { frases: SIM.de.ltFrases("A1") });
    e = document.getElementById("lab-lacuna"); e.outerHTML = F.lab("Complete a frase: escreva a palavra que falta", "lab-lacuna"); SIM.deLeLacuna(document.getElementById("lab-lacuna"), F, { frases: SIM.de.ltFrases("A1") });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha as palavras na ordem da fonte", "lab-monta"); SIM.deLeMonta(document.getElementById("lab-monta"), F, { frases: SIM.de.ltFrases("A1") });
  },
});
