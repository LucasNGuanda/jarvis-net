/* Japonês JL05 · Vocabulário de física em japonês.
   Nada de memória. Fonte: Wiktionary em inglês, um verbete por termo (leitura do cabeçalho, definições, rótulo de domínio, tabela de
   kanji com a leitura de cada kanji, etimologia), coletados pelo bloco 25 de tools/japones/monta-dados.py. A lista, a tradução e a
   divisão em grupos são do site (lista VF_PT do gerador, que exige um trecho da definição do verbete).
   Medido na hora (números do dia da escrita no PROGRESSO.md): a leitura do termo é a soma das leituras das partes? (comparação de letras
   do site, sem explicar a mudança: as fontes baixadas não tratam dela); quantas definições têm rótulo de domínio; quantos termos têm um
   sentido comum ao lado do de física (lido nas definições do verbete). Página da base comum SIM.jaPaginaVocab (leitura2.js). */
F.registrar("japones/JL05", {
  retoma: ["JG04", "JG11", "JL04"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = SIM.JA.VOCF, P = Z.placarVc(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.5 ${JA}">${t}</span>`, W = (k) => L.find((x) => x.k === k);
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const com = (c) => L.filter((x) => x.k.includes(c)), den = com("電"), ryo = com("力"), sa = L.filter((x) => /さ$/.test(x.k));
    // termos com um sentido comum ao lado do de física: o verbete traz uma definição com "(physics)" e outra sem
    const dois = L.filter((x) => x.defs.some((d) => /^\(physics\)/.test(d)) && x.defs.some((d) => !/^\(/.test(d)));
    const CH = ["加速度", "重力", "仕事", "実験", "電流", "摩擦", "振動", "エネルギー"].map(W), chM = CH.filter((x) => Z.vcMuda(x) && Z.vcMuda(x) !== "igual");
    const muda = L.filter((x) => Z.vcMuda(x) && Z.vcMuda(x) !== "igual");
    const shi = W("仕事");
    return SIM.jaPaginaVocab(F, D, {
      lista: L, area: "física", mapaCentro: "física",
      pergunta: R`Num livro de física em japonês aparece ${jp("仕事", 24)}. O dicionário dá a esta palavra "emprego" como primeiro sentido. Ela quer dizer emprego no livro de física?`,
      abertura: R`<p>Não. O verbete de ${jp("仕事", 18)} traz três definições: ${shi.defs.map((d) => `"${esc(d)}"`).join("; ")}. A última, com o rótulo de física, é o <b>trabalho</b> de uma força. É a mesma situação do português, em que "trabalho" também é emprego. Este tema traz ${L.length} termos de física, cada um com leitura, sentido e partes tirados do verbete do Wiktionary, e mede quantas vezes a leitura da palavra é só a soma das partes.</p>
        <p>Leituras on e kun estão em ${F.ret("japones/JG04")}; o vocabulário de matemática, em ${F.ret("japones/JL04")}.</p>`,
      chute: { q: "Em 仕事, a tabela do verbete dá 仕 = し e 事 = こと. Como se lê a palavra?", ops: ["しこと: a soma das partes.", "しごと: o こ ganhou a marca ゛.", "じこと: o し ganhou a marca ゛.", "しごとう: a soma com uma letra a mais."], certa: 1, exp: "O cabeçalho do verbete de 仕事 escreve しごと. A soma das partes daria しこと: o こ virou ご. O site só compara as letras; não explica a mudança." },
      demoTitulo: "Fato medido: a soma das partes acerta quase sempre",
      demo: R`<p><b>Afirmação.</b> Num termo de física escrito com kanji, a leitura costuma ser a soma das leituras que o verbete dá a cada parte.</p>
        <p><b>Conta.</b> Dos ${L.length} termos, ${L.length - P.soma} ${L.length - P.soma === 1 ? "não tem" : "não têm"} partes para somar (${L.filter((x) => !Z.vcSoma(x)).map((x) => jp(x.k, 16)).join(", ")}, escrito só em katakana). Nos ${P.soma} outros, a soma acerta <b>${P.igual}</b>. ${muda.length ? `Fogem ${muda.map((x) => `${jp(x.k, 16)} (${Z.vcPartesHtml(x, 16)} daria ${jp(Z.vcSoma(x), 16)}; o verbete escreve ${jp(x.kana, 16)}: ${Z.VC_MUDA[Z.vcMuda(x)]})`).join(" e ")}.` : ""}</p>
        <p><b>Como usar.</b> Leia somando as partes e confira no verbete.</p>`,
      penseTit: "Pense como físico",
      pense: R`<p>O kanji carrega o sentido, e os termos de um mesmo assunto se repetem. ${jp("電", 16)} está em ${den.length} termos da lista, ${den.map((x) => `${jp(x.k, 16)} (${x.pt})`).join(", ")}, todos do grupo eletricidade; ${jp("力", 16)} está em ${ryo.length}: ${ryo.map((x) => `${jp(x.k, 16)} (${x.pt})`).join(", ")}. Quem reconhece o kanji já sabe de que parte da física o termo vem, antes de saber qual é.</p>
        <p>${sa.map((x) => jp(x.k, 16)).join(" e ")} terminam em ${jp("さ", 16)}, como ${jp("安さ", 16)}, a forma em -sa de ${jp("安い", 16)} na tabela de ${F.ret("japones/JG11")}. O site só aponta a semelhança das letras: os verbetes baixados destas duas palavras não trazem etimologia.</p>`,
      pegadinha: R`<p>Em ${dois.length} termos o verbete traz um sentido comum ao lado do de física: ${dois.map((x) => `${jp(x.k, 16)} ("${esc(x.defs.find((d) => !/^\(/.test(d)))}" e "${esc(x.defs.find((d) => /^\(physics\)/.test(d)))}")`).join("; ")}. Num enunciado de física, vale o sentido com o rótulo; fora dele, quase sempre o outro.</p>`,
      olimpiada: R`<p>Desafio: na lista do fim da página, cubra a coluna da leitura e leia os ${L.length} termos em voz alta; depois descubra o grupo de cada um só pelos kanji que você já conhece (${jp("電", 16)}, ${jp("力", 16)}, ${jp("速", 16)}…). A meta é acertar todas as leituras, inclusive as ${P.marca + P.tsu} que fogem da soma.</p>`,
      ponte: R`<p>São as grandezas da aba Física do site, com outro nome: ${jp("速度", 16)}, ${jp("加速度", 16)}, ${jp("仕事", 16)}, ${jp("エネルギー", 16)}. O vocabulário de matemática está em ${F.ret("japones/JL04")}; o jeito de achar num dicionário um kanji que você não conhece, em ${F.ret("japones/JL08")}.</p>`,
      ex1: "物理", ex2: "実験", ex3: "電",
      chefao: CH.map((x) => x.k),
      chefaoF: "Em quais dos oito a leitura da palavra não é a soma das partes, e qual deles não tem partes para somar?",
      chefaoFsol: `${chM.length ? `A leitura foge da soma em ${chM.map((x) => `${x.k} (${Z.VC_MUDA[Z.vcMuda(x)]})`).join(" e ")}` : "A leitura não foge da soma em nenhum"}; ${CH.filter((x) => !Z.vcSoma(x)).map((x) => x.k).join(" e ")} se escreve só em katakana e não tem partes; nos outros, a soma acerta.`,
    });
  },
  montar(F) {
    const L = SIM.JA.VOCF;
    let e = document.getElementById("lab-cartoes"); e.outerHTML = F.lab("Cartões: o termo, a leitura e o sentido", "lab-cartoes"); SIM.jaVocCartoes(document.getElementById("lab-cartoes"), F, { lista: L });
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: termo e sentido", "lab-pares"); SIM.jaVocPares(document.getElementById("lab-pares"), F, { lista: L });
    e = document.getElementById("lab-leitura"); e.outerHTML = F.lab("Qual é a leitura deste termo?", "lab-leitura"); SIM.jaVocLeitura(document.getElementById("lab-leitura"), F, { lista: L });
    e = document.getElementById("lab-soma"); e.outerHTML = F.lab("A soma das partes: kanji por kanji", "lab-soma"); SIM.jaVocSoma(document.getElementById("lab-soma"), F, { lista: L });
  },
});
