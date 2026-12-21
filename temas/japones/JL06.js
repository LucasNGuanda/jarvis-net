/* Japonês JL06 · Palavras emprestadas em katakana.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR declarada em cada frase, com o número, o autor e a tradução inglesa DIRETA
     (tools/japones/dadosJA.json, bloco 24 do coletor); todas com pelo menos uma palavra em katakana;
   - a origem de cada palavra: a ETIMOLOGIA do verbete do Wiktionary (modelos bor, der e clip of; a PRIMEIRA origem que o verbete
     escreve; emprestimo.js). As palavras com várias entradas de etimologia (バス, パン) vêm de SIM.JA.KTET, com a tradução do sentido
     de cada entrada feita pelo site (KTET_PT do gerador).
   O que é do site, e a tela diz: a ESCOLHA das 31 frases (só entram frases que o leitor lê inteiras e sem leitura enganosa; lista
   LT_PT do gerador), a tradução para o português, o nome das línguas em português e as contas, feitas na hora (números do dia no
   PROGRESSO.md).
   Fora de propósito (o leitor induziria a erro): ミルクはいかが (o leitor cortaria はい + か + が), frases com な de cópula (o leitor
   o lê como partícula), 本がテーブルの上にある (o leitor só tem 本 como contador), 来ました cortado em 来 + ました, e as frases com
   パンダ (o leitor cortaria パン + ダ). */
F.registrar("japones/JL06", {
  retoma: ["JG03", "JL01"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = Z.ltJa("JL06"), K = Z.ktMedidas(L), P = Z.ktPalavras(L), O = Z.ktComOrigem(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.6 ${JA}">${t}</span>`;
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const de = (k) => P.find((x) => x.k === k) || Z.ktDe(k);
    const naoEn = O.filter((x) => x.l !== "en"), clip = P.filter((x) => x.clip), longas = P.filter((x) => x.k.includes("ー"));
    const ori = (x) => `do ${Z.ktLingua(x.l)}: ${x.w}`;
    const todasOri = [...new Set(O.map(ori).concat(SIM.JA.KATA.filter((y) => y.de === "wt" && y.lingua).map((y) => Z.ktDe(y.k)).filter((y) => y && y.l).map(ori)))];
    const marca = (y) => ({ i: y.i, n: y.n });
    const itensKt = P.flatMap((x) => x.fr.map((y) => ({ x, y })));
    const exOrigem = F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const it = SIM.pega(itensKt.filter((z) => z.x.l && !z.x.nome), p, 2), x = it.x, a5 = SIM.alt5(ori(x), todasOri, p);
      return { enun: R`<p>Pela etimologia do verbete do Wiktionary, de que língua e de que palavra veio a palavra marcada?</p><p style="text-align:center">${Z.ltRuby(it.y.f, 22, marca(it.y))}</p>`, fig: Z.cartao(x.k, x.r, D), ...a5, resp: ori(x),
        dicas: [R`<p>Leia em voz alta: <i>${esc(x.r)}</i>. Ela quer dizer "${esc(x.pt)}".</p>`, R`<p>Nem toda palavra em katakana veio do inglês: nas frases do tema, ${naoEn.length} vieram de outra língua.</p>`],
        sol: R`<p>${jp(x.k, 18)} <i>${esc(x.r)}</i>: <b>${Z.ktOrigemTxt(x)}</b> (a primeira origem que o verbete escreve).</p>` }; } });
    const exLonga = F.exercicio({ n: 15, nivel: "Físico", gerar: (p) => { const A = L.filter((f) => f.jp.includes("ー")), f = SIM.pega(A, p, 1), v = (f.jp.match(/ー/g) || []).length;
      return { enun: R`<p>Quantas vogais longas marcadas com ー tem esta frase?</p><p style="text-align:center">${Z.ltRuby(f, 24)}</p>`, fig: Z.cartao(f.jp, "conte os ー", D), num: { v, tol: 0.001, un: "", abs: 0.001 }, py: `${v}`, resp: String(v),
        dicas: [R`<p>O traço ー vem logo depois da letra cuja vogal se alonga (tema ${F.ret("japones/JG03")}).</p>`, R`<p>Romaji do site: <i>${esc(Z.lxRomaji(f))}</i>; cada vogal com traço em cima é uma vogal longa.</p>`],
        sol: R`<p><b>${v}</b>: ${P.filter((x) => x.k.includes("ー") && f.jp.includes(x.k)).map((x) => `${jp(x.k, 16)} <i>${esc(x.r)}</i>`).join(", ")}.</p>` }; } });
    const bas = Z.ktVariasHtml("バス"), pan = Z.ktVariasHtml("パン");
    return SIM.jaPaginaLeitura(F, D, {
      tema: "JL06",
      pergunta: R`${jp("コーヒー", 26)}, ${jp("ペン", 26)} e ${jp("パン", 26)} estão em katakana. Vieram todas do inglês?`,
      abertura: R`<p>Não. A etimologia do verbete do Wiktionary diz que ${jp("コーヒー", 18)} e ${jp("ペン", 18)} vieram do holandês (<i>koffie</i>, <i>pen</i>) e ${jp("パン", 18)} do português (<i>pão</i>). O katakana marca a palavra que veio de fora, mas não diz de onde. Este tema lê ${K.frases} frases do Tatoeba com ${K.n} palavras em katakana diferentes: o que elas querem dizer, como se leem e de que língua o dicionário diz que vieram.</p>
        <p>As letras e as combinações estendidas estão em ${F.ret("japones/JG03")}; frases só em kana, em ${F.ret("japones/JL01")}.</p>`,
      chute: { q: "De que língua a etimologia do verbete diz que パン (pan, pão) veio?", ops: ["Do inglês pan.", "Do português pão.", "Do francês pain.", "Do holandês brood."], certa: 1, exp: "A primeira entrada do verbete diz: do português pão, que vem do latim pānem. O verbete também tem uma entrada para パン do inglês pan, mas com outro sentido (panela; panorâmica no cinema)." },
      demoTitulo: "Fato medido: as palavras em katakana das frases e de onde vêm",
      demo: R`<p><b>Afirmação.</b> Nas frases do tema, quase toda palavra em katakana é emprestada, mas nem todas do inglês.</p>
        <p><b>Conta.</b> ${K.n} palavras diferentes em katakana. ${K.origem} têm a língua de origem escrita na etimologia do verbete: ${Z.ktPorTxt(K.por)}. ${K.clip ? `${K.clip} é encurtamento de outra palavra em katakana (${clip.map((x) => `${jp(x.k, 16)} de ${jp(esc(x.clip), 16)}`).join(", ")}), e a etimologia não diz a língua. ` : ""}${K.nome ? `${K.nome} é nome próprio (${P.filter((x) => x.nome).map((x) => jp(x.k, 16)).join(", ")}). ` : ""}As que não vieram do inglês: ${naoEn.map((x) => `${jp(x.k, 16)} (${Z.ktLingua(x.l)} <i>${esc(x.w)}</i>)`).join(", ")}.</p>
        <p><b>Duas contas da leitura.</b> Em romaji, as ${K.fimOk === K.n ? K.n : `${K.fimOk} de ${K.n}`} palavras terminam em vogal ou em n. ${K.longa} têm o traço ー, e em ${K.longaOk === K.longa ? "todas" : `${K.longaOk}`} cada ー corresponde a uma vogal longa no romaji (${longas.slice(0, 4).map((x) => `${jp(x.k, 16)} <i>${esc(x.r)}</i>`).join(", ")}).</p>
        <p><b>O limite.</b> A origem é a <b>primeira</b> que o verbete escreve. Às vezes a mesma etimologia cita outras (${P.filter((x) => x.outras && x.outras.length).map((x) => `${jp(x.k, 16)}: ${Z.ktOutrasTxt(x)}`).join("; ")}), e o site não escolhe entre elas.</p>`,
      extra: R`${F.caixa("ideia", R`<p><b>Uma escrita, várias palavras.</b> O verbete de ${jp("バス", 16)} tem quatro entradas de etimologia:</p>${bas}<p>E o de ${jp("パン", 16)}:</p>${pan}<p>Nas frases do tema, ${jp("バス", 16)} é sempre ônibus e ${jp("パン", 16)} é pão: quem decide é a frase (e a tradução da fonte), não a escrita. O leitor do site só conhece o sentido de ônibus e o de pão. (Traduções dos sentidos: do site.)</p>`, "Mesma escrita, origens diferentes")}`,
      secoes: F.secao("katakana", "Laboratório: as palavras em katakana", R`<p>Clique numa palavra para ver a leitura, o sentido, a origem que o verbete escreve e as frases do tema em que ela aparece.</p><div id="lab-kt-lista"></div>
        <p>Treino: a palavra em katakana numa frase; de que língua ela veio?</p><div id="lab-kt-origem"></div>
        <p>Treino ao contrário: a origem e o sentido; qual é a palavra em katakana?</p><div id="lab-kt-qual"></div>`),
      pense: R`<p>Diante de uma palavra em katakana, leia em voz alta, devagar, e procure a palavra de origem: ${jp("テーブル", 16)} <i>tēburu</i> é <i>table</i>, ${jp("ホテル", 16)} <i>hoteru</i> é <i>hotel</i>. O som ajuda a achar o sentido; a língua de origem, só o dicionário confirma (${jp("ペン", 16)} parece inglês, e o verbete diz holandês).</p>`,
      pegadinha: R`<p>O som parecido engana nos dois sentidos. ${jp("バス", 16)} pode ser ônibus, banho, um peixe ou o baixo da música, conforme a entrada do verbete (caixa acima). E o leitor do site corta pelas palavras que conhece: numa frase com ${jp("パンダ", 16)} (panda, na tradução da fonte), ele acharia ${jp("パン", 16)} e deixaria o ${jp("ダ", 16)} sem leitura, porque não conhece ${jp("パンダ", 16)}. Por isso essas frases ficaram fora do tema.</p>`,
      olimpiada: R`<p>Desafio: no laboratório das palavras, esconda a origem e diga, para cada uma das ${K.n} palavras, a palavra de origem e a língua. Depois confira: quantas você achou que eram do inglês e não eram?</p>`,
      ponte: R`<p>As palavras em katakana aparecem muito no dia a dia de quem mora no Japão: ${F.ret("japones/JL07")} (frases de um intercâmbio) usa várias destas. Com kanji, a leitura muda de jeito: ${F.ret("japones/JL02")}.</p>`,
      mapa: { centro: "katakana", sub: "palavras de fora", ramos: [
        { nome: "1. do inglês", sub: `${K.por.en || 0} nas frases`, folhas: [{ rot: "", forma: "カメラ" }, { rot: "", forma: "ホテル" }] },
        { nome: "2. do holandês", sub: "pelo verbete", folhas: [{ rot: "", forma: "コーヒー" }, { rot: "", forma: "ペン" }] },
        { nome: "3. outras línguas", sub: "it., pt., fr.", folhas: [{ rot: "", forma: "ピアノ" }, { rot: "", forma: "パン" }] },
        { nome: "4. encurtamento", sub: "de outra palavra", folhas: [{ rot: "", forma: "テレビ" }] },
        { nome: "5. vogal longa", sub: "o traço ー", folhas: [{ rot: "", forma: "コーヒー" }, { rot: "", forma: "ニュース" }] }] },
      mapaLeg: "Palavras emprestadas: a língua de origem que o verbete escreve, o encurtamento e a vogal longa.",
      lembrar: R`<ul><li>Katakana marca a palavra que veio de fora; a língua de origem, só o dicionário diz.</li><li>Nas frases do tema: ${Z.ktPorTxt(K.por)}.</li><li>O traço ー alonga a vogal de antes: ${jp("コーヒー", 15)} <i>kōhī</i>.</li><li>A mesma escrita pode ter várias origens (${jp("バス", 15)}): a frase escolhe.</li></ul>
        <p style="font-size:13px;color:var(--ink3)">Origens: etimologia dos verbetes do Wiktionary em inglês (CC BY-SA 4.0). O nome das línguas em português e a tradução dos sentidos são do site.</p>`,
      ex1: 174630, ex2: 9699016,
      chefao: [11071139, 878467, 10739232],
      troca: { 13: exOrigem, 15: exLonga },
    });
  },
  montar(F) {
    const L = SIM.ja.ltJa("JL06");
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique no pedaço e veja de onde ele vem", "lab-leitor"); SIM.jaLeitor(document.getElementById("lab-leitor"), F, { frases: L });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.jaLeTraduz(document.getElementById("lab-quiz"), F, { frases: L });
    e = document.getElementById("lab-part"); e.outerHTML = F.lab("Que partícula a fonte usa aqui?", "lab-part"); SIM.jaLeParticula(document.getElementById("lab-part"), F, { frases: L });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha os pedaços na ordem da fonte", "lab-monta"); SIM.jaLeMonta(document.getElementById("lab-monta"), F, { frases: L });
    e = document.getElementById("lab-kt-lista"); e.outerHTML = F.lab("As palavras em katakana das frases e de onde vêm", "lab-kt-lista"); SIM.jaKtLista(document.getElementById("lab-kt-lista"), F, { frases: L });
    e = document.getElementById("lab-kt-origem"); e.outerHTML = F.lab("De que língua veio esta palavra?", "lab-kt-origem"); SIM.jaKtOrigem(document.getElementById("lab-kt-origem"), F, { frases: L });
    e = document.getElementById("lab-kt-qual"); e.outerHTML = F.lab("Qual é a palavra em katakana?", "lab-kt-qual"); SIM.jaKtQual(document.getElementById("lab-kt-qual"), F, { frases: L });
  },
});
