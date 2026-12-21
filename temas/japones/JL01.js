/* Japonês JL01 · Frases só em kana.
   Nada de memória. Fontes:
   - frases do Tatoeba (tatoeba.org), licença CC BY 2.0 FR declarada em cada frase, com o número, o autor e a tradução inglesa DIRETA
     (tools/japones/dadosJA.json, bloco 24 do coletor); todas escritas só com hiragana e katakana;
   - as tabelas da gramática (JG01 a JG20) e as palavras das frases tiradas de verbetes do Wiktionary (lista LX_PT do gerador: cada
     uma presa a uma definição do verbete), que é onde o leitor procura cada pedaço.
   O que é do site, e a tela diz: a ESCOLHA das 30 frases (só entram frases que o leitor lê inteiras e sem leitura enganosa; lista
   LT_PT do gerador), a tradução para o português (feita da tradução inglesa da fonte), o corte das frases e o romaji.
   Medido na hora (números do dia no PROGRESSO.md): letras lidas pelas tabelas, pedaços, partículas, pedaços com mais de uma leitura
   possível nas tabelas, letras em katakana e de onde vêm as palavras em katakana (a etimologia do verbete).
   Fora de propósito (o leitor induziria a erro): いる no sentido de "precisar" (o leitor só tem "existir"), どうも (o leitor cortaria
   どう + も), おい (o leitor acharia "sobrinho"), すみませんでした (o leitor leria interjeição + cópula). */
F.registrar("japones/JL01", {
  retoma: ["JG01", "JG03", "JG06"],
  html(F) {
    const R = String.raw, D = window.D, Z = SIM.ja, L = Z.ltJa("JL01"), M = Z.ltMedidas(L), JA = Z.FONTE;
    const jp = (t, n = 20) => `<span lang="ja" style="font:500 ${n}px/1.6 ${JA}">${t}</span>`;
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const fr = (id) => L.find((f) => f.id === id), par = (id) => { const f = fr(id); return `${jp(f.jp, 18)} (${f.pt})`; };
    const P = L.flatMap((f) => Z.ltPecas(f).filter((t) => t.tipo === "banco"));
    const amb = [...new Map(P.filter((t) => new Set(t.L.map((a) => a.cl)).size > 1).map((t) => [t.t, t])).values()];
    const KT = /^[\u30a0-\u30ff]+$/, kata = [...new Set(P.filter((t) => KT.test(t.t)).map((t) => t.t))];
    const lex = (k) => SIM.JA.LEX.find((x) => x.k === k) || SIM.JA.KATA.find((x) => x.k === k);
    const origem = kata.map((k) => { const x = lex(k); return { k, x, bor: x && x.bor }; });
    const sumi = SIM.JA.LEX.find((x) => x.k === "すみません");
    const so = L.filter((f) => !/[\u30a0-\u30ff]/.test(f.jp)).length;
    return SIM.jaPaginaLeitura(F, D, {
      tema: "JL01",
      pergunta: R`${jp("トムはトイレだよ。", 26)} não tem espaço entre as palavras nem kanji. Como se sabe onde acaba cada uma?`,
      abertura: R`<p>Pelas palavras que você já conhece. ${jp("は", 18)} e ${jp("よ", 18)} são partículas, ${jp("だ", 18)} é a cópula, e a mudança de hiragana para katakana marca ${jp("トム", 18)} e ${jp("トイレ", 18)}. Este tema treina isso em ${M.n} frases do Tatoeba escritas <b>só em kana</b>: ${so} só em hiragana e ${M.n - so} com katakana. São frases curtas do dia a dia: cumprimentos, perguntas de onde e quanto, desculpas e agradecimentos.</p>
        <p>As letras estão em ${F.ret("japones/JG01")} (hiragana) e ${F.ret("japones/JG03")} (katakana); as partículas, em ${F.ret("japones/JG06")}.</p>`,
      chute: { q: "Em トムはトイレだよ。, qual é o corte certo?", ops: ["トム · は · トイレ · だ · よ", "トムは · トイ · レだ · よ", "トムはトイレ · だよ", "ト · ムはト · イレだよ"], certa: 0, exp: "トム e トイレ estão em katakana, e nestas frases o katakana começa e acaba com a palavra; は e よ são partículas e だ é a cópula. É o corte do leitor do site." },
      demoTitulo: "Fato medido: sem kanji, as palavras conhecidas cortam a frase",
      demo: R`<p><b>Afirmação.</b> Uma frase só em kana se corta pelas palavras que as tabelas já têm: partículas, a cópula, os interrogativos e os demonstrativos, as palavras do dia a dia.</p>
        <p><b>Conta.</b> Nas ${M.n} frases, o leitor do site lê <b>${M.banco} de ${M.letras}</b> letras, em ${M.pecas} pedaços; ${M.part} são partículas. Nenhuma letra ficou sem leitura, porque o site só escolheu frases assim (dito acima).</p>
        <p><b>O limite.</b> ${amb.length} pedaço${amb.length === 1 ? "" : "s"} ${amb.length === 1 ? "tem" : "têm"} mais de uma leitura nas tabelas: ${amb.map((t) => `${jp(esc(t.t), 16)} (${[...new Set(t.L.map((a) => a.cl))].join(" ou ")})`).join(", ")}. O leitor mostra todas e não escolhe; quem escolhe é o sentido da frase.</p>`,
      extra: R`${F.caixa("ideia", R`<p><b>As palavras em katakana destas frases e de onde vêm, pela etimologia do verbete do Wiktionary:</b> ${origem.map((o) => `${jp(o.k, 16)} ${o.x ? `(${esc(o.x.pt)}${o.bor ? `; do inglês <i lang="en">${esc(o.bor)}</i>` : ""})` : ""}`).join(", ")}. Onde não há origem escrita, o verbete baixado não a traz, e o site não completa.</p>`, "O katakana nas frases")}`,
      pense: R`<p>Leia em três passadas. Primeira: o fim (${jp("です", 16)}, ${jp("だ", 16)}, ${jp("か", 16)}, ${jp("よ", 16)}). Segunda: as partículas que separam os pedaços (${jp("は", 16)}, ${jp("が", 16)}, ${jp("で", 16)}, ${jp("から", 16)}). Terceira: o que sobra é palavra. Em ${par(3553339)}, ${jp("が", 16)} separa ${jp("ここ", 16)} de ${jp("トイレ", 16)}, e ${jp("です", 16)} fecha a frase.</p>`,
      pegadinha: R`<p>A mesma palavra muda de sentido com a situação. O verbete de ${jp("すみません", 16)} traz ${sumi ? sumi.defs.map((d) => `"<span lang="en">${esc(d)}</span>"`).join("; ") : "—"}: em ${par(408301)} é desculpa, e em ${par(10985082)} é pedir licença. A tradução inglesa da fonte decide; o leitor dá só a palavra.</p>`,
      olimpiada: R`<p>Desafio: esconda a tradução e leia as ${M.n} frases em voz alta, depois diga o sentido de cada uma. Em seguida, no treino de remontar, monte cinco frases seguidas sem errar a ordem.</p>`,
      ponte: R`<p>Com kanji, a frase ganha um aliado: o kanji marca onde começa uma palavra. Isso está em ${F.ret("japones/JL02")} (os kanji do primeiro ano em frases). As frases deste tema também servem de base para ${F.ret("japones/JL07")}, as frases de um intercâmbio.</p>`,
      mapa: { centro: "frases em kana", sub: "sem kanji", ramos: [
        { nome: "1. o fim", sub: "です, だ, か, よ", folhas: [{ rot: "", forma: "ですか" }] },
        { nome: "2. as partículas", sub: "separam pedaços", folhas: [{ rot: "", forma: "は が で" }] },
        { nome: "3. katakana", sub: "nome e empréstimo", folhas: [{ rot: "", forma: "トム" }, { rot: "", forma: "トイレ" }] },
        { nome: "4. perguntas", sub: "onde, quanto", folhas: [{ rot: "", forma: "どこ" }, { rot: "", forma: "いくら" }] },
        { nome: "5. dia a dia", sub: "cumprimentos", folhas: [{ rot: "", forma: "ありがとう" }, { rot: "", forma: "すみません" }] }] },
      mapaLeg: "Ler sem kanji: o fim da frase, as partículas, o katakana dos nomes e empréstimos, as perguntas e as palavras do dia a dia.",
      lembrar: R`<ul><li>Sem espaço e sem kanji: corte pelas partículas e pelo fim da frase.</li><li>Nestas frases, o katakana começa e acaba com a palavra emprestada ou com o nome.</li><li>Uma mesma forma pode ter mais de uma leitura nas tabelas (${amb.slice(0, 3).map((t) => jp(esc(t.t), 15)).join(", ")}): o sentido da frase escolhe.</li><li>${jp("すみません", 15)} pede desculpa e pede licença; ${jp("ありがとう", 15)} agradece.</li></ul>`,
      ex1: 201726, ex2: 9842777,
      chefao: [9026117, 3553339, 8687007],
    });
  },
  montar(F) {
    const L = SIM.ja.ltJa("JL01");
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leitor: clique no pedaço e veja de onde ele vem", "lab-leitor"); SIM.jaLeitor(document.getElementById("lab-leitor"), F, { frases: L });
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a tradução? Leia e escolha", "lab-quiz"); SIM.jaLeTraduz(document.getElementById("lab-quiz"), F, { frases: L });
    e = document.getElementById("lab-part"); e.outerHTML = F.lab("Que partícula a fonte usa aqui?", "lab-part"); SIM.jaLeParticula(document.getElementById("lab-part"), F, { frases: L });
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Remonte a frase: ponha os pedaços na ordem da fonte", "lab-monta"); SIM.jaLeMonta(document.getElementById("lab-monta"), F, { frases: L });
  },
});
