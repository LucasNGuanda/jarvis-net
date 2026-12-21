/* Japonês JL07 · Frases para o dia a dia de um intercâmbio.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR declarada em cada frase, com o número, o autor, a tradução inglesa DIRETA
     e a furigana revisada (tools/japones/dadosJA.json, bloco 24 do coletor);
   - as palavras do dia a dia (estação, correio, biblioteca, aula, quarto…) tiradas de verbetes do Wiktionary (lista LX_PT do gerador:
     cada uma presa a uma definição do verbete), que é onde o leitor procura cada pedaço.
   O que é do site, e a tela diz: a ESCOLHA das 32 frases (só entram frases que o leitor lê inteiras e sem leitura enganosa; lista
   LT_PT do gerador), a tradução para o português, a divisão em situações (situacao.js) e as contas, feitas na hora (números do dia no
   PROGRESSO.md).
   Fora de propósito (o leitor induziria a erro): frases com な de cópula (lido como partícula), 一緒に (o banco só tem 一緒 "igual"),
   右手 (cortado em 右 + 手), 帰りの切符 (帰り lido como verbo), 本は部屋の中 (本 só como contador), 来ました cortado em 来 + ました,
   友達にならない (なら lido como cópula). */
F.registrar("japones/JL07", {
  retoma: ["JG07", "JL01", "JL06"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = Z.ltJa("JL07"), G = Z.sitGrupos(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.6 ${JA}">${t}</span>`;
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const fr = (id) => L.find((f) => f.id === id), par = (id) => { const f = fr(id); return `${Z.ltRuby(f, 18)} (${esc(f.pt)})`; };
    // contas feitas agora: o molde "onde fica?" e a partícula antes de uma forma de 行く
    const onde = L.filter((f) => /はどこ(です|に|？|。)/.test(f.jp));
    const ir = L.flatMap((f) => { const T = Z.ltPecas(f); return T.map((t, i) => ({ t, i, f, T })).filter((x) => x.t.tipo === "banco" && x.t.L.some((a) => /^行/.test(a.lema))).map((x) => ({ f: x.f, antes: x.i ? x.T[x.i - 1].t : "", lugar: x.i > 1 ? x.T[x.i - 2].t : "" })); });
    const antes = {}; ir.forEach((x) => { antes[x.antes] = (antes[x.antes] || 0) + 1; });
    const de3 = [13115757, 2277964, 11851955].map(fr);
    const one = SIM.JA.LEX.find((x) => x.k === "お願い");
    return SIM.jaPaginaLeitura(F, D, {
      tema: "JL07",
      pergunta: R`${jp("駅はどこですか。", 26)} e ${jp("図書館はどこですか。", 26)}: o que muda de uma frase para a outra?`,
      abertura: R`<p>Só o lugar: a estação (${jp("駅", 18)} <i>eki</i>) e a biblioteca (${jp("図書館", 18)} <i>toshokan</i>). O resto, ${jp("はどこですか", 18)}, é a pergunta "onde fica?". Este tema reúne ${L.length} frases curtas do Tatoeba para o dia a dia de quem estuda fora: pedir ajuda, perguntar onde fica, sair e chegar, horários, escola, quarto e casa, amigos e família. Cada frase tem a furigana da fonte e o botão "ouvir".</p>
        <p>As partículas de lugar e de direção estão em ${F.ret("japones/JG07")}; frases só em kana, em ${F.ret("japones/JL01")}.</p>`,
      chute: { q: "O leitor corta お願いします。 em お願い + します. Pelo verbete, o que é お願い aqui?", ops: ["Um verbo: pedir (um favor).", "Um adjetivo: gentil.", "Uma partícula de pedido.", "Um nome próprio."], certa: 0, exp: `O leitor acha お願い na entrada de verbo do verbete do Wiktionary ("${one ? one.en : "to ask for a favor"}"), e します é a forma polida de する (fazer). A fonte traduz a frase inteira por "Please." (por favor).` },
      demoTitulo: "Fato medido: as frases têm moldes que se repetem",
      demo: R`<p><b>Afirmação.</b> Muitas frases do tema seguem o mesmo molde, com uma palavra trocada.</p>
        <p><b>Conta.</b> ${onde.length} das ${L.length} frases perguntam "onde?" com ${jp("は", 16)} + ${jp("どこ", 16)}: ${onde.map((f) => jp(f.jp.replace(/[。？！]+$/, ""), 15)).join(", ")}. O que muda é a palavra antes de ${jp("は", 16)}.</p>
        <p><b>Outra conta.</b> ${ir.length} frases têm uma forma de ${jp("行く", 16)} (ir). O pedaço logo antes dela é ${Object.entries(antes).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${jp(esc(k), 16)} em ${n}`).join(", ")}: ${ir.filter((x) => ["に", "で"].includes(x.antes)).map((x) => jp(esc(x.lugar + x.antes), 15)).join(", ")}. Onde vem ${jp("に", 16)}, a palavra antes dela é o lugar aonde se vai; em ${jp("電車で", 16)}, ${jp("で", 16)} marca o meio. Os usos das duas partículas estão na tabela da fonte, em ${F.ret("japones/JG07")}; isto é contagem nas frases do tema, não regra.</p>
        <p><b>O limite.</b> Molde não é licença para inventar frase: o site não escreve frase japonesa nova. Use as da fonte e troque palavras só depois de conferir com alguém que fala japonês.</p>`,
      extra: R`${F.caixa("ideia", R`<p><b>Três frases, a mesma partícula で:</b> ${de3.map((f) => `${Z.ltRuby(f, 17)} (<span lang="en">"${esc(f.en)}"</span>)`).join("; ")}. A tradução inglesa da fonte mostra três papéis: o meio (de trem), o lugar (na biblioteca) e o instrumento (com caneta). Os usos de ${jp("で", 16)} estão na tabela da fonte, em ${F.ret("japones/JG07")}.</p>`, "Uma partícula, três papéis")}`,
      secoes: F.secao("situacoes", "Laboratório: frases por situação", R`<p>Escolha uma situação, leia as frases, ouça (se o navegador tiver voz japonesa) e só depois ligue o romaji e a tradução. A divisão em situações é do site.</p><div id="lab-sit-lista"></div>
        <p>Treino: você quer dizer uma coisa; qual frase da fonte diz isso? As opções são, sempre que possível, da mesma situação.</p><div id="lab-sit-qual"></div>`),
      pense: R`<p>Guarde as frases como blocos: ${jp("お願いします", 16)}, ${jp("何時ですか", 16)}, ${jp("手伝ってくれるの", 16)}. Numa conversa não dá tempo de montar palavra por palavra; dá para trocar o lugar ou a hora dentro de um bloco que você já conhece, como no molde ${jp("○○はどこですか", 16)}.</p>`,
      pegadinha: R`<p>${jp("お願いします", 16)} é verbo, não "palavra mágica": o leitor acha ${jp("お願い", 16)} como verbo (${one ? `<span lang="en">"${esc(one.en)}"</span>` : "pedir"}) e ${jp("します", 16)} como ${jp("する", 16)}. Por isso ela pega complemento: ${par(11851955)}. E a tradução muda de perspectiva: ${par(13115757)} tem, na fonte, <span lang="en">"${esc(fr(13115757).en)}"</span>; quem decide entre "ir" e "vir" em português é a conversa, não o verbo japonês sozinho.</p>`,
      olimpiada: R`<p>Desafio: escolha uma situação no laboratório, esconda o romaji e a tradução e leia todas as frases em voz alta. Depois, sem olhar, diga em japonês: onde fica a estação, que horas são, você me ajuda, e por favor.</p>`,
      ponte: R`<p>Frases polidas como ${jp("お願いします", 16)} e ${jp("何時ですか", 16)} usam ${jp("です", 16)} e ${jp("ます", 16)}; os níveis de polidez estão em ${F.ret("japones/JG20")}. Textos maiores, com furigana, em ${F.ret("japones/JL03")}.</p>`,
      mapa: { centro: "intercâmbio", sub: "frases da fonte", ramos: [
        { nome: "1. pedir", sub: "ajuda", folhas: [{ rot: "", forma: "お願いします" }, { rot: "", forma: "手伝って" }] },
        { nome: "2. onde fica?", sub: "○○はどこ", folhas: [{ rot: "", forma: "駅" }, { rot: "", forma: "図書館" }] },
        { nome: "3. ir", sub: "lugar + に", folhas: [{ rot: "", forma: "行く" }, { rot: "", forma: "電車で" }] },
        { nome: "4. horas", sub: "何時", folhas: [{ rot: "", forma: "何時ですか" }] },
        { nome: "5. escola e casa", sub: "aula, quarto", folhas: [{ rot: "", forma: "授業" }, { rot: "", forma: "部屋" }] }] },
      mapaLeg: "Frases do dia a dia: pedir, perguntar onde fica, ir, as horas, a escola e a casa.",
      lembrar: R`<ul><li>${jp("○○はどこですか", 15)}: onde fica ○○? (${onde.length} frases do tema usam esse molde.)</li><li>${jp("お願いします", 15)}: por favor (verbo お願い + します).</li><li>${jp("何時ですか", 15)}: que horas são?</li><li>${jp("手伝ってくれるの", 15)}: você me ajuda?</li><li>Lugar + ${jp("に", 15)} + ${jp("行く", 15)}: ir a algum lugar (${ir.filter((x) => x.antes === "に").length} frases do tema).</li></ul>`,
      ex1: 188894, ex2: 2226546,
      chefao: [4272414, 10917227, 10759889],
    });
  },
  montar(F) {
    const L = SIM.ja.ltJa("JL07");
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique no pedaço e veja de onde ele vem", "lab-leitor"); SIM.jaLeitor(document.getElementById("lab-leitor"), F, { frases: L });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.jaLeTraduz(document.getElementById("lab-quiz"), F, { frases: L });
    e = document.getElementById("lab-part"); e.outerHTML = F.lab("Que partícula a fonte usa aqui?", "lab-part"); SIM.jaLeParticula(document.getElementById("lab-part"), F, { frases: L });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha os pedaços na ordem da fonte", "lab-monta"); SIM.jaLeMonta(document.getElementById("lab-monta"), F, { frases: L });
    e = document.getElementById("lab-sit-lista"); e.outerHTML = F.lab("Frases por situação: leia, ouça e confira", "lab-sit-lista"); SIM.jaSitLista(document.getElementById("lab-sit-lista"), F, { frases: L });
    e = document.getElementById("lab-sit-qual"); e.outerHTML = F.lab("Você quer dizer isto: qual é a frase?", "lab-sit-qual"); SIM.jaSitQual(document.getElementById("lab-sit-qual"), F, { frases: L });
  },
});
