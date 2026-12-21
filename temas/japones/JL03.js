/* Japonês JL03 · Frases mais longas com furigana.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR declarada em cada frase, com o número, o autor, a tradução inglesa DIRETA
     e a furigana REVISADA no Tatoeba (tools/japones/dadosJA.json, bloco 24 do coletor); aqui, frases de 15 a 17 letras, mais longas
     que as dos outros temas da Leitura;
   - as tabelas da gramática (JG01 a JG20), a tabela dos 80 kanji do primeiro ano (aba Kanji) e as palavras tiradas de verbetes do
     Wiktionary (lista LX_PT do gerador: cada uma presa a uma definição do verbete), que é onde o leitor procura cada pedaço.
   O nome do tema no catálogo era "Textos curtos com furigana" (proposta do site); virou "Frases mais longas com furigana", porque a
   fonte dá frases soltas, não textos.
   O que é do site, e a tela diz: a ESCOLHA das frases (lista LT_PT do gerador: só entram frases em que toda letra sem leitura nas
   tabelas é um kanji com furigana da fonte, e em que o corte do leitor não engana), a tradução para o português, o corte e o romaji.
   Medido na hora (números do dia no PROGRESSO.md): letras lidas pelas tabelas, kanji dentro e fora dos 80, grupos de kanji que a
   furigana lê de uma vez só, leituras da furigana que a tabela do site não traz.
   Fora de propósito (o leitor induziria a erro): frases com な de cópula, com 方が (o banco não tem 方), com 一緒に, com ん e んだ
   coloquiais, e as com 学生 (a palavra cortaria 大学生 em 大 + 学生 no tema JL02). */
F.registrar("japones/JL03", {
  retoma: ["JG04", "JL02", "JL07"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = Z.ltJa("JL03"), M = Z.ltMedidas(L), C = Z.fuConta(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.6 ${JA}">${t}</span>`;
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const fr = (id) => L.find((f) => f.id === id);
    // grupos de dois ou mais kanji com UMA furigana para o grupo todo (a fonte não reparte a leitura)
    const grupos = [...new Map(L.flatMap((f) => Z.fuUnidades(f).filter((u) => u.n > 1)).map((u) => [u.b, u])).values()];
    // leituras da furigana, em kanji do primeiro ano lido sozinho, que a tabela do site não traz
    const ctx = Z.ltOnKunCtx(L), nem = [...new Map(ctx.nem.map((x) => [x.c + x.k, x])).values()];
    // pedaços sem leitura nas tabelas: só kanji com furigana (é a regra da escolha), lidos em voz alta pela fonte
    const fora = [...new Map(L.flatMap((f) => Z.ltPecas(f).filter((t) => t.tipo === "fora").map((t) => [t.t, { t, f }]))).values()];
    const tana = fr(8888518), K7 = Z.lxKanji("七"), K5 = Z.lxKanji("夕");
    const lt = (K) => [...(K.on || []), ...(K.kun || [])].map((l) => l.kana || l.r).join(", ");
    const tam = ((A) => [Math.min(...A), Math.max(...A)])(L.map((f) => [...f.jp].filter((c) => !/[。、？！]/.test(c)).length));
    const pct = (a, b) => Math.round((100 * a) / b);
    const ex13 = F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const A = L.filter((f) => Z.fuConta([f]).fora > 0), f = SIM.pega(A, p, 2), c = Z.fuConta([f]);
      return { enun: R`<p>Quantos kanji desta frase estão <b>fora</b> dos 80 do primeiro ano (a tabela da aba Kanji)?</p><p style="text-align:center">${Z.ltRuby(f, 24)}</p>`, fig: D.svg(600, 60, D.txt(300, 36, "conte os kanji que não estão na aba Kanji", "tx2", "middle"), "figura"),
        num: { v: c.fora, tol: 0.001, un: "", abs: 0.001 }, py: `${c.fora}`, resp: String(c.fora), dicas: [R`<p>Conte primeiro todos os kanji: são ${c.kanji}.</p>`, R`<p>Dos ${c.kanji}, ${c.prim} estão na aba Kanji.</p>`],
        sol: R`<p>Resposta: <b>${c.fora}</b>. Fora dos 80: ${[...f.jp].filter((x) => /[\u4e00-\u9fff]/.test(x) && !Z.fuPrimeiro(x)).join(", ")}; dentro: ${[...f.jp].filter((x) => /[\u4e00-\u9fff]/.test(x) && Z.fuPrimeiro(x)).join(", ") || "nenhum"}.</p>` }; } });
    const ex15 = F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const u = SIM.pega(grupos, p, 1), outras = [...new Set(L.flatMap((f) => Z.fuUnidades(f)).filter((v) => v.b !== u.b && v.k !== u.k).map((v) => v.k))], a5 = SIM.alt5(u.k, outras, p);
      return { enun: R`<p>A furigana da fonte lê ${jp(u.b, 22)} de uma vez só, sem repartir a leitura entre os kanji. Que furigana é essa? (Frase: "${esc(u.f.pt)}")</p><p style="text-align:center">${Z.ltSemFuri(u.f, 24, { i: u.i, n: u.n })}</p>`, fig: D.svg(600, 60, D.txt(300, 36, "leitura do grupo", "tx2", "middle"), "figura"), ...a5, resp: u.k,
        dicas: [R`<p>A leitura do grupo não se monta com as leituras de cada kanji na tabela.</p>`, R`<p>Tem ${[...u.k].length} letras de kana.</p>`], sol: R`<p>${Z.ltRuby(u.f, 20, { i: u.i, n: u.n })}: <b>${esc(u.k)}</b> (<i>${esc(Z.romaji(u.k))}</i>). Tradução inglesa da fonte: <span lang="en">"${esc(u.f.en)}"</span>.</p>` }; } });
    return SIM.jaPaginaLeitura(F, D, {
      tema: "JL03",
      pergunta: R`${jp("七", 26)} e ${jp("夕", 26)} estão entre os 80 kanji do primeiro ano. Dá para ler ${jp("七夕", 26)} só com a tabela deles?`,
      abertura: R`<p>Não. Na tabela do site, ${jp("七", 18)} tem ${jp(lt(K7), 16)} e ${jp("夕", 18)} tem ${jp(lt(K5), 16)}; a furigana da fonte, em ${Z.ltRuby(tana, 18)}, diz ${jp("たなばた", 18)} para os dois juntos. É para isso que serve a furigana: o kana pequeno em cima do kanji diz como a frase da fonte lê aquele kanji.</p>
        <p>Este tema junta ${M.n} frases do Tatoeba mais longas que as dos outros temas da Leitura (de ${tam[0]} a ${tam[1]} letras, sem contar a pontuação), todas com a furigana revisada no Tatoeba. Elas têm ${C.kanji} kanji, contando as repetições: ${C.prim} estão na aba Kanji e ${C.fora} não. Com a furigana, toda letra se lê em voz alta; o sentido, nem sempre (ver a conta abaixo). As leituras on e kun estão em ${F.ret("japones/JG04")}; frases só com os kanji do primeiro ano, em ${F.ret("japones/JL02")}.</p>`,
      chute: { q: "O que a furigana de uma frase diz?", ops: ["Como aquele kanji se lê naquela frase.", "O sentido do kanji.", "Todas as leituras possíveis do kanji.", "A forma de dicionário do verbo."], certa: 0, exp: "A furigana é a leitura em kana que a fonte escreve em cima do kanji, para aquela frase. Ela não traduz: em 七夕 diz たなばた, e o sentido vem do dicionário ou da tradução da fonte." },
      demoTitulo: "Fato medido: a furigana dá o som de tudo; as tabelas dão o sentido de quase tudo",
      demo: R`<p><b>Afirmação.</b> Com a furigana da fonte, toda letra das frases se lê em voz alta. O sentido vem das tabelas do site, e elas não cobrem tudo.</p>
        <p><b>Conta do som.</b> Os ${C.kanji} kanji das ${M.n} frases têm furigana da fonte${C.semFuri ? `, menos ${C.semFuri}` : " (todos)"}. ${C.fora} deles estão fora dos 80 da aba Kanji (${C.foraLista.length} kanji diferentes): ${C.foraLista.map((c) => jp(c, 16)).join(" ")}. A aba Kanji não traz esses: para eles, a leitura vem só da furigana.</p>
        <p><b>Conta do sentido.</b> O leitor lê <b>${M.banco} de ${M.letras}</b> letras como palavras das tabelas (${pct(M.banco, M.letras)}%)${M.kjSolto ? `; ${M.kjSolto} ficam como kanji soltos, com as leituras da tabela` : ""}${M.fora ? `; ${M.fora} ficam sem leitura nas tabelas, e são todas kanji com furigana: ${fora.map((x) => `${jp(esc(x.t.t), 16)} (${esc(x.t.kana || "")})`).join(", ")}` : ""}. Nesses, você sabe dizer, mas o sentido vem da tradução da fonte.</p>
        <p><b>O limite.</b> A furigana é da frase, não do kanji: ${nem.length ? `${nem.length} leitura${nem.length === 1 ? "" : "s"} da furigana em kanji do primeiro ano lido sozinho não ${nem.length === 1 ? "está" : "estão"} na tabela do site: ${nem.map((x) => { const w = Z.ltPecas(x.f).find((t) => t.t.includes(x.c) && (t.kana || "").includes(x.k)); return `${jp(x.c, 16)} = ${jp(x.k, 16)} em ${w ? `${jp(esc(w.t), 16)} (${jp(esc(w.kana), 15)})` : jp(esc(x.f.jp), 15)}`; }).join("; ")}. O site mostra lado a lado e não explica a mudança (falta fonte).` : "nestas frases, toda leitura da furigana em kanji lido sozinho está na tabela do site."}</p>`,
      extra: R`${F.caixa("ideia", R`<p><b>${grupos.length} grupo${grupos.length === 1 ? "" : "s"} de kanji com uma furigana só:</b> ${grupos.map((u) => `${jp(u.b, 17)} ${jp(u.k, 15)}`).join(", ")}. Neles a fonte não reparte a leitura entre os kanji, e o leitor do site também não: mostra o grupo inteiro. Conferindo com a tabela da aba Kanji: ${grupos.map((u) => { const c = Z.compoe(u.b, Z.romaji(u.k, false)); return `${jp(u.b, 16)}: ${c.ok ? "as leituras da tabela fecham " + jp(u.k, 15) : c.motivo === "fora" ? "tem kanji fora dos 80 (" + c.fora.map((x) => jp(x, 15)).join(" ") + ")" : "os kanji estão na tabela, mas nenhuma soma das leituras dá " + jp(u.k, 15)}`; }).join("; ")}.</p>`, "A leitura que não se reparte")}`,
      secoes: F.secao("furigana", "Laboratório: a furigana como muleta", R`<p>Leia as frases com toda a furigana, depois só com a dos kanji que não estão na aba Kanji, e por fim sem nenhuma. Sem furigana, clique num kanji sublinhado para ver a da fonte; a tela conta quantas vezes você pediu.</p><div id="lab-furi-modo"></div>
        <p>Treino: a frase aparece sem furigana e um kanji fica marcado. Que furigana a fonte põe nele? Nos kanji do primeiro ano, algumas opções erradas são outras leituras dele na tabela.</p><div id="lab-furi-quiz"></div>`),
      troca: { 13: ex13, 15: ex15 },
      pense: R`<p>Use a furigana como muleta e tire aos poucos. Primeira leitura: com tudo. Segunda: só nos kanji que você ainda não estudou (o laboratório faz isso com a aba Kanji). Terceira: sem nenhuma, pedindo ajuda só onde travar. A contagem de pedidos mostra o progresso na sessão.</p>`,
      pegadinha: R`<p>A furigana não traduz. Em ${Z.ltRuby(fr(11518025) || L[0], 17)}, ela diz como ler ${jp("準備", 16)}, mas o sentido ("${esc(((SIM.JA.LEX.find((x) => x.k === "準備") || {}).pt) || "preparação")}") vem do dicionário. E a mesma letra muda de leitura com o vizinho: ${jp("日", 16)} é ${jp("に", 16)} em ${jp("日本", 16)} e ${jp("び", 16)} em ${jp("曜日", 16)} (furigana da fonte); leia a furigana da frase, não a primeira leitura da tabela.</p>`,
      olimpiada: R`<p>Desafio: no laboratório da furigana, escolha "sem furigana" e leia todas as frases em voz alta pedindo ajuda o menos possível. Depois, no treino, acerte dez leituras seguidas.</p>`,
      ponte: R`<p>A tabela de leituras dos 80 kanji está na aba Kanji; como achar um kanji novo num dicionário pelo radical e pelos traços, em ${F.ret("japones/JL08")}. As frases do dia a dia, mais curtas, em ${F.ret("japones/JL07")}.</p>`,
      mapa: { centro: "furigana", sub: "kana em cima do kanji", ramos: [
        { nome: "1. o som", sub: "da frase", folhas: [{ rot: "", forma: "七夕" }, { rot: "", forma: "たなばた" }] },
        { nome: "2. em grupo", sub: "não reparte", folhas: [{ rot: "", forma: "今日" }, { rot: "", forma: "一人" }] },
        { nome: "3. muda", sub: "com o vizinho", folhas: [{ rot: "", forma: "日本" }, { rot: "", forma: "曜日" }] },
        { nome: "4. não traduz", sub: "sentido à parte", folhas: [{ rot: "", forma: "準備" }] },
        { nome: "5. muleta", sub: "tirar aos poucos", folhas: [{ rot: "", forma: "toda" }, { rot: "", forma: "nenhuma" }] }] },
      mapaLeg: "Furigana: o som da frase, às vezes para um grupo de kanji, mudando com o vizinho, sem traduzir.",
      lembrar: R`<ul><li>A furigana diz como a frase da fonte lê o kanji; não traduz.</li><li>Às vezes ela vale para um grupo inteiro (${grupos.slice(0, 4).map((u) => jp(u.b, 15)).join(", ")}).</li><li>A mesma letra muda de leitura com o vizinho: ${jp("日本", 15)} にほん, ${jp("曜日", 15)} ようび.</li><li>Nestas ${M.n} frases, ${C.fora} dos ${C.kanji} kanji estão fora da aba Kanji: sem furigana, não daria para ler.</li></ul>`,
      ex1: 224771, ex2: 10903723,
      chefao: [8888518, 10574504, 125089],
    });
  },
  montar(F) {
    const L = SIM.ja.ltJa("JL03");
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique no pedaço e veja de onde ele vem", "lab-leitor"); SIM.jaLeitor(document.getElementById("lab-leitor"), F, { frases: L });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.jaLeTraduz(document.getElementById("lab-quiz"), F, { frases: L });
    e = document.getElementById("lab-part"); e.outerHTML = F.lab("Que partícula a fonte usa aqui?", "lab-part"); SIM.jaLeParticula(document.getElementById("lab-part"), F, { frases: L });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha os pedaços na ordem da fonte", "lab-monta"); SIM.jaLeMonta(document.getElementById("lab-monta"), F, { frases: L });
    e = document.getElementById("lab-furi-modo"); e.outerHTML = F.lab("Furigana: toda, só nos kanji novos, ou nenhuma", "lab-furi-modo"); SIM.jaFuriModo(document.getElementById("lab-furi-modo"), F, { frases: L });
    e = document.getElementById("lab-furi-quiz"); e.outerHTML = F.lab("Que furigana a fonte põe no kanji marcado?", "lab-furi-quiz"); SIM.jaFuriQuiz(document.getElementById("lab-furi-quiz"), F, { frases: L });
  },
});
