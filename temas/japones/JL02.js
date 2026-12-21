/* Japonês JL02 · Os kanji do primeiro ano em palavras.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR declarada em cada frase, com o número, o autor, a tradução inglesa DIRETA
     e a furigana (leitura em kana de cada kanji) revisada por um usuário do Tatoeba (tools/japones/dadosJA.json, bloco 24 do coletor);
   - a tabela dos 80 kanji do primeiro ano da aba Kanji (Wikipedia "Kyōiku kanji" + leituras em kana do Wiktionary) e as tabelas da
     gramática (JG01 a JG20), que é onde o leitor procura cada pedaço.
   O que é do site, e a tela diz: a ESCOLHA das 25 frases (todas com todo kanji entre os 80 do primeiro ano; lista LT_PT do gerador),
   a tradução para o português (feita da tradução inglesa da fonte), o corte das frases (leitor.js) e o romaji (montado da furigana).
   Medido na hora (números do dia da escrita no PROGRESSO.md): letras lidas pelas tabelas; kanji lidos pela furigana como on, kun ou
   nenhuma das duas, separados por lugar (vizinho de outro kanji ou sozinho entre kana). As leituras que não estão na tabela são
   mostradas lado a lado com as da tabela, SEM explicação: as fontes baixadas não tratam da mudança de som entre kanji (decisão
   registrada no JG04). A página sai da base comum SIM.jaPaginaLeitura (leitura.js). */
F.registrar("japones/JL02", {
  retoma: ["JG04", "JG05", "JG06"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = Z.ltJa("JL02"), M = Z.ltMedidas(L), C = Z.ltOnKunCtx(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.6 ${JA}">${t}</span>`;
    const fr = (id) => L.find((f) => f.id === id), par = (id) => { const f = fr(id); return `${Z.ltRuby(f, 18)} (${f.pt})`; };
    const kjs = [...new Set(L.flatMap((f) => f.jp.match(/[\u4e00-\u9fff]/g) || []))];
    const leit = (K) => [...(K.on || []).map((l) => l.kana), ...(K.kun || []).map((l) => (l.corte ? l.corte.split("-")[0] : l.kana))].filter(Boolean);
    const troca = C.nem.filter((x) => leit(x.K).some((r) => r.length === x.k.length && r !== x.k && (r.slice(1) === x.k.slice(1) || r.slice(0, -1) === x.k.slice(0, -1)))).length;
    const nemTab = C.nem.map((x) => `<tr><td>${jp(x.c, 18)}</td><td>${jp(x.k, 16)}</td><td>${(x.K.on || []).map((l) => jp(l.kana, 15)).join(", ")}</td><td>${(x.K.kun || []).map((l) => jp(l.kana, 15)).join(", ")}</td><td>${jp(x.f.jp, 15)}</td></tr>`).join("");
    return SIM.jaPaginaLeitura(F, D, {
      tema: "JL02",
      pergunta: R`Em ${jp("一人だ。", 24)} a furigana põe ${jp("ひとり", 20)} em cima dos dois kanji juntos. Dá para saber, pela tabela de leituras, quanto de ${jp("ひとり", 20)} é de ${jp("一", 20)} e quanto é de ${jp("人", 20)}?`,
      abertura: R`<p>Não. A fonte lê os dois kanji de uma vez só, e a tabela do site não reparte essa leitura letra por letra. Ler kanji é isto: às vezes cada um traz a sua leitura da tabela, às vezes a palavra inteira tem uma leitura própria, e às vezes a leitura muda um pouco quando dois kanji se encostam. Este tema treina isso em ${M.n} frases do Tatoeba em que <b>todo kanji é um dos 80 do primeiro ano</b> (os da aba Kanji), com ${M.kanji} kanji ao todo, ${kjs.length} diferentes.</p>
        <p>O jeito de usar a página: leia sem a furigana, tente a leitura de cada kanji, e só então ligue a furigana ou clique no pedaço. As leituras on e kun estão no tema ${F.ret("japones/JG04")}; as partículas, em ${F.ret("japones/JG06")}.</p>`,
      chute: { q: "Em 学校 (gakkō, escola), cada kanji está sozinho ou vizinho de outro kanji. Pela regra do JG04, que tipo de leitura você espera?", ops: ["Kun nos dois: cada kanji é uma palavra japonesa.", "On nos dois: é uma palavra de dois kanji.", "On no primeiro e kun no segundo.", "Não dá para esperar nada antes de ver a furigana."], certa: 1, exp: "A furigana da fonte lê 学 como がっ e 校 como こう. こう é leitura on de 校 na tabela; がっ não está na tabela (lá estão がく e まなぶ): é parecida com a on がく, com a última letra trocada. A regra do JG04 é do site e acerta na maior parte dos casos, não em todos: a medida desta página mostra quantos." },
      demoTitulo: "Fato medido: kanji vizinho de kanji costuma ter leitura on",
      demo: R`<p><b>Afirmação.</b> Nas frases deste tema, o kanji que tem outro kanji ao lado costuma ser lido com a leitura on; o kanji sozinho entre kana, com a kun. (É a regra do site do tema ${F.ret("japones/JG04")}, aqui medida em frases.)</p>
        <p><b>Conta.</b> Só entram os kanji que a furigana da fonte lê sozinhos (no grupo de ${jp("一人", 16)}, que tem uma leitura só, não dá para separar). Vizinhos de outro kanji: <b>${C.junto.on} on</b>, ${C.junto.kun} kun e ${C.junto.nem} com uma leitura que não está na tabela. Sozinhos entre kana: ${C.so.on} on e <b>${C.so.kun} kun</b>${C.so.nem ? ` e ${C.so.nem} fora da tabela` : ""}.</p>
        <p><b>Como usar.</b> É uma tendência, não uma lei: em ${par(9776983)} o ${jp("一", 16)} é ${jp("ひと", 16)}, leitura kun, mesmo ao lado de ${jp("口", 16)}. Use a regra para chutar e a furigana para conferir.</p>`,
      extra: R`${F.caixa("ideia", R`<p>Em ${C.nem.length} kanji a furigana da fonte traz uma leitura que não está na tabela do site. O site não explica a mudança, porque as fontes baixadas não tratam dela; mostra só as duas coisas lado a lado:</p><table class="tb"><thead><tr><th>kanji</th><th>furigana</th><th>on na tabela</th><th>kun na tabela</th><th>frase</th></tr></thead><tbody>${nemTab}</tbody></table><p>Comparando as letras (comparação do site, não explicação): em ${troca} dos ${C.nem.length}, a leitura da furigana é uma leitura da tabela com só a primeira ou só a última letra trocada.</p>`, "Quando a furigana foge da tabela")}`,
      pense: R`<p>Leia em três passadas. Primeira: o fim da frase (${jp("です", 16)}, ${jp("だ", 16)}, um verbo ou um adjetivo). Segunda: as partículas, que separam os pedaços. Terceira: os kanji, cada um com a sua leitura; se dois estão juntos, pense numa palavra só. Em ${par(137609)}, os três kanji formam uma palavra, e a tabela dá as três leituras on: ${jp("だい", 16)}, ${jp("がく", 16)}, ${jp("せい", 16)}.</p>`,
      pegadinha: R`<p>O mesmo kanji muda de leitura de uma frase para outra. ${jp("日", 16)} é ${jp("ひ", 16)} em ${par(10148209)}, mas em ${par(168964)} a palavra ${jp("一日", 16)} tem uma leitura só, ${jp("ついたち", 16)}, que vem da tabela dos dias do mês (${F.ret("japones/JG15")}). E ${jp("生", 16)} é ${jp("せい", 16)} em ${jp("学生", 16)} e em ${jp("生年月日", 16)}: a mesma leitura on, em palavras diferentes.</p>`,
      olimpiada: R`<p>Desafio: esconda a furigana no laboratório do leitor e leia as ${M.n} frases em voz alta, escrevendo o romaji num papel. Depois ligue o romaji e confira. A meta é errar só nos ${C.nem.length} kanji que fogem da tabela.</p>`,
      ponte: R`<p>As frases deste tema usam ${kjs.length} dos 80 kanji do primeiro ano. Os outros estão na aba Kanji, com as leituras; o jeito de procurar um kanji que você não conhece num dicionário está em ${F.ret("japones/JL08")}. Nas frases mais longas de ${F.ret("japones/JL03")} entram kanji de outros anos, e o leitor passa a deixar pedaços sem leitura.</p>`,
      mapa: { centro: "kanji em frases", sub: "primeiro ano", ramos: [
        { nome: "1. o fim da frase", sub: "だ, です, verbo", folhas: [{ rot: "", forma: "です" }, { rot: "", forma: "いる" }] },
        { nome: "2. as partículas", sub: "separam pedaços", folhas: [{ rot: "", forma: "は が を" }] },
        { nome: "3. kanji sozinho", sub: "costuma ser kun", folhas: [{ rot: "", forma: "犬 いぬ" }, { rot: "", forma: "車 くるま" }] },
        { nome: "4. kanji vizinhos", sub: "costumam ser on", folhas: [{ rot: "", forma: "学生" }, { rot: "", forma: "先生" }] },
        { nome: "5. leitura só", sub: "do grupo inteiro", folhas: [{ rot: "", forma: "一人 ひとり" }] },
        { nome: "6. fora da tabela", sub: "a furigana manda", folhas: [{ rot: "", forma: "学校 がっこう" }] }] },
      mapaLeg: "Ler kanji em frases: o fim, as partículas, kanji sozinho e vizinho, a leitura de grupo e a que foge da tabela.",
      lembrar: R`<ul><li>Comece pelo fim da frase e pelas partículas; os kanji vêm depois.</li><li>Kanji vizinho de kanji: chute a leitura on. Kanji sozinho entre kana: chute a kun. Nestas frases a regra acerta ${C.junto.on + C.so.kun} de ${C.junto.on + C.junto.kun + C.junto.nem + C.so.on + C.so.kun + C.so.nem}.</li><li>Alguns grupos de kanji têm uma leitura só (${jp("一人", 15)}, ${jp("一日", 15)}): não se reparte.</li><li>Quando a furigana foge da tabela, vale a furigana.</li></ul>`,
      ex1: 6828192, ex2: 175677,
      chefao: [137609, 1446302, 11648687],
    });
  },
  montar(F) {
    const L = SIM.ja.ltJa("JL02");
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique no pedaço e veja de onde ele vem", "lab-leitor"); SIM.jaLeitor(document.getElementById("lab-leitor"), F, { frases: L });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.jaLeTraduz(document.getElementById("lab-quiz"), F, { frases: L });
    e = document.getElementById("lab-part"); e.outerHTML = F.lab("Que partícula a fonte usa aqui?", "lab-part"); SIM.jaLeParticula(document.getElementById("lab-part"), F, { frases: L });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha os pedaços na ordem da fonte", "lab-monta"); SIM.jaLeMonta(document.getElementById("lab-monta"), F, { frases: L });
  },
});
