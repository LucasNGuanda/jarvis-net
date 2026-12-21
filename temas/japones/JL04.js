/* Japonês JL04 · Vocabulário de matemática em japonês.
   Nada de memória. Fonte: Wiktionary em inglês, um verbete por termo (leitura do cabeçalho, definição usada, rótulo de domínio, tabela
   de kanji com a leitura de cada kanji, etimologia), coletados pelo bloco 25 de tools/japones/monta-dados.py. A lista, a tradução e a
   divisão em grupos são do site (lista VM_PT do gerador, que exige um trecho da definição do verbete).
   Medido na hora (números do dia da escrita no PROGRESSO.md): a leitura do termo é a soma das leituras das partes? (comparação de letras
   do site, sem explicar a mudança: as fontes baixadas não tratam dela); quantas definições têm rótulo de domínio; quantas letras em
   kanji são do primeiro ano. Página da base comum SIM.jaPaginaVocab (leitura2.js). */
F.registrar("japones/JL04", {
  retoma: ["JG04", "JG14"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = SIM.JA.VOCM, P = Z.placarVc(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.5 ${JA}">${t}</span>`, W = (k) => L.find((x) => x.k === k);
    const com = (c) => L.filter((x) => x.k.includes(c)), san = com("算"), su = com("数");
    const CH = ["足し算", "直径", "平方根", "素数", "証明", "微分", "三角形", "確率"].map(W), chM = CH.filter((x) => Z.vcMuda(x) && Z.vcMuda(x) !== "igual");
    const bun = (SIM.JA.VOCM.find((x) => x.k === "分数") || {});
    return SIM.jaPaginaVocab(F, D, {
      lista: L, area: "matemática", mapaCentro: "matemática",
      pergunta: R`${jp("足し算", 24)} (adição) e ${jp("計算", 24)} (cálculo) têm o mesmo kanji, ${jp("算", 24)}. Ele se lê do mesmo jeito nos dois?`,
      abertura: R`<p>Na tabela de kanji dos dois verbetes, sim: ${jp("算", 18)} é ${jp("さん", 18)}. Mas a palavra ${jp("足し算", 18)} se lê ${jp("たしざん", 18)}, com ${jp("ざん", 18)}, e ${jp("計算", 18)} se lê ${jp("けいさん", 18)}. A leitura que vale é a do verbete da palavra inteira. Este tema traz ${L.length} termos de matemática, cada um com leitura, sentido e partes tirados do verbete do Wiktionary, e mede quantas vezes a leitura da palavra é só a soma das partes.</p>
        <p>Os números (一, 二, 百, 千…) e a leitura deles estão no tema ${F.ret("japones/JG14")}; leituras on e kun, em ${F.ret("japones/JG04")}.</p>`,
      chute: { q: "Em 直径 (diâmetro), a tabela do verbete dá 直 = ちょく e 径 = けい. Como se lê a palavra?", ops: ["ちょくけい: a soma das partes.", "ちょっけい: o く virou っ.", "じきけい: outra leitura de 直.", "なおけい: a leitura kun de 直."], certa: 1, exp: "O cabeçalho do verbete de 直径 escreve ちょっけい. A soma das partes daria ちょくけい: uma letra virou o っ pequeno. O site só compara as letras; não explica a mudança." },
      demoTitulo: "Fato medido: a soma das partes acerta quase sempre",
      demo: R`<p><b>Afirmação.</b> Num termo de matemática escrito com kanji, a leitura costuma ser a soma das leituras que a tabela do verbete dá a cada kanji.</p>
        <p><b>Conta.</b> Nos ${P.soma} termos da lista, a soma acerta <b>${P.igual}</b>. Nos outros ${P.soma - P.igual}: ${san.filter((x) => Z.vcMuda(x) === "marca").map((x) => jp(x.k, 16)).join(", ")} (o ${jp("さ", 16)} de ${jp("算", 16)} ganhou a marca ゛ e virou ${jp("ざ", 16)}) e ${L.filter((x) => Z.vcMuda(x) === "tsu").map((x) => jp(x.k, 16)).join(", ")} (o ${jp("く", 16)} virou ${jp("っ", 16)}).</p>
        <p><b>Como usar.</b> Leia somando as partes e confira no verbete.</p>`,
      penseTit: "Pense como leitor de enunciado",
      pense: R`<p>O kanji carrega o sentido. A etimologia do verbete de ${jp("数学", 16)} diz que ${jp("数", 16)} é "number" (número); e ${jp("数", 16)} está em ${su.length} termos da lista: ${su.map((x) => `${jp(x.k, 16)} (${x.pt})`).join(", ")}. Quem reconhece ${jp("数", 16)} já sabe que o termo tem a ver com número, antes de saber qual.</p>`,
      pegadinha: R`<p>O mesmo jeito de escrever pode ter duas leituras e dois sentidos. O verbete de ${jp("分数", 16)} traz ${jp("ぶんすう", 16)}, "fração", e ${jp("ふんすう", 16)}, "número de minutos". Num enunciado de matemática, é ${jp("ぶんすう", 16)}${bun.kana ? "; é a leitura que a lista usa" : ""}.</p>`,
      olimpiada: R`<p>Desafio: na lista do fim da página, cubra a coluna da leitura e leia os ${L.length} termos em voz alta; depois descubra o sentido de cada um só pelos kanji que você já conhece. A meta é acertar todas as leituras, inclusive as ${P.marca + P.tsu} que fogem da soma.</p>`,
      ponte: R`<p>${jp("微分", 16)} e ${jp("積分", 16)} são o que a aba Cálculo da Matemática ensina com outro nome: derivada e integral. O vocabulário de física está em ${F.ret("japones/JL05")}; o jeito de achar num dicionário um kanji que você não conhece, em ${F.ret("japones/JL08")}.</p>`,
      ex1: "数学", ex2: "割り算", ex3: "算",
      chefao: CH.map((x) => x.k),
      chefaoF: "Em quais dos oito a leitura da palavra não é a soma das partes?",
      chefaoFsol: chM.length ? `Em ${chM.map((x) => `${x.k} (${Z.VC_MUDA[Z.vcMuda(x)]})`).join(" e ")}; nos outros, a soma acerta.` : "Em nenhum.",
    });
  },
  montar(F) {
    const L = SIM.JA.VOCM;
    let e = document.getElementById("lab-cartoes"); e.outerHTML = F.lab("Cartões: o termo, a leitura e o sentido", "lab-cartoes"); SIM.jaVocCartoes(document.getElementById("lab-cartoes"), F, { lista: L });
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: termo e sentido", "lab-pares"); SIM.jaVocPares(document.getElementById("lab-pares"), F, { lista: L });
    e = document.getElementById("lab-leitura"); e.outerHTML = F.lab("Qual é a leitura deste termo?", "lab-leitura"); SIM.jaVocLeitura(document.getElementById("lab-leitura"), F, { lista: L });
    e = document.getElementById("lab-soma"); e.outerHTML = F.lab("A soma das partes: kanji por kanji", "lab-soma"); SIM.jaVocSoma(document.getElementById("lab-soma"), F, { lista: L });
  },
});
