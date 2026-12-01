/* Sânscrito SL04 · Bhagavad Gita: capítulo 2.
   Nada de memória. Texto sânscrito do capítulo 2: Wikisource em sânscrito (72 versos). Tradução inglesa: Annie Besant, 4ª edição, 1922 (domínio
   público), numerada verso a verso; o gerador cruza o texto sânscrito das duas fontes. Quem fala: as marcas de Besant ("The Blessed Lord said",
   que o site verte por "O Senhor Bem-aventurado disse"), porque o Wikisource escreve essa marca junta e o coletor não a separa.
   A ESCOLHA dos doze versos é do site. A tradução para o português é do site, feita da de Besant. O que a página conta (versos por voz, metro de
   cada verso, quantas vezes aparece "na", diferenças entre as edições, cobertura do leitor) é contado na hora. O site não resume a doutrina do
   capítulo: mostra os versos, a tradução da fonte e o que as tabelas leem. Exemplos, 16 exercícios e chefão: base comum (SIM.saTemaLeitura). */
F.registrar("sanscrito/SL04", {
  retoma: ["SL03", "SG15"],
  html(F) {
    const R = String.raw, Z = SIM.sa, G = SIM.GITA, NS = [3, 11, 12, 13, 19, 20, 22, 23, 30, 38, 47, 48], VS = Z.gitaVersos(2, NS), C = G.caps["2"], X = G.cruz["2"], FL = Z.falasCap(2), MT = Z.metrosCap(2), DV = Z.divergCap(2);
    const cobCap = Z.gitaVersos(2).reduce((a, v) => { const c = Z.cobertura(v.iast); return { l: a.l + c.lidos, t: a.t + c.total }; }, { l: 0, t: 0 });
    const v = (n) => VS[NS.indexOf(n)], sil = (x) => x.iast.map((l) => Z.escande(l).length).join(" + ");
    const nas = (x) => Z.leVerso(x.iast).flat().filter((t) => t.t === "na").length;
    const tabF = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>quem fala</th><th>versos</th></tr>${FL.map((f) => `<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</table></div>`;
    const tabL = (x) => `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>trecho</th><th>o que as tabelas do site dizem</th></tr>${Z.leVerso(x.iast).flat().map((t) => `<tr><th>${t.t}</th><td>${t.sols.length ? t.sols[0].partes.map((q) => (t.sols[0].partes.length > 1 ? `<i>${q.w}</i> = ` : "") + Z.descrLeitura(q.leituras[0]) + (q.leituras.length > 1 || t.sols.length > 1 ? " (há outras leituras)" : "")).join(" · ") : "sem leitura nas tabelas do site"}</td></tr>`).join("")}</table></div>`;
    const tri = MT.fora.filter((x) => /triṣṭubh/.test(x.k)).map((x) => x.n), irr = MT.fora.filter((x) => !/triṣṭubh/.test(x.k));
    const mapa = SIM.ruMapaSvg({ centro: "capítulo 2", sub: `${C.versos.length} versos`, ramos: [{ nome: "vozes", sub: String(FL.length), folhas: FL.slice(0, 3).map((f) => ({ rot: f[0].split(" ").pop(), forma: f[1] + " versos" })) }, { nome: "metros", sub: "pela contagem", folhas: MT.conta.slice(0, 2).map((m) => ({ rot: m[0].split(" ")[0], forma: m[1] + " versos" })) }, { nome: "edições", sub: "cruzadas", folhas: [{ rot: "iguais", forma: String(X.iguais) }, { rot: "diferentes", forma: String(X.dif) }] }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · Bhagavad Gita, capítulo 2",
      pergunta: `O verso 2.23 diz a mesma coisa quatro vezes, com quatro sujeitos: <i>${v(23).iast.join(" / ")}</i>. Que palavra se repete, e o que ela faz?`,
      intro: R`<p>A palavra é <b>na</b>, "não". O leitor a acha ${nas(v(23))} vezes solta nesse verso; nos outros dois quartos ela vem fundida no trecho <i>${v(23).iast[0].split(" ")[0]}</i>, que as tabelas do site não cortam, porque a segunda parte não está no banco. A tradução da fonte tem as quatro negações (${(v(23).en.match(/\bnot\b|\bnor\b/gi) || []).length}: "not" e "nor"): "${v(23).en}" Quatro orações iguais, cada uma negando uma coisa. Este tema lê doze dos ${C.versos.length} versos do capítulo 2, em que a conversa de verdade começa.</p>`,
      chute: { q: "O capítulo 2 tem " + C.versos.length + " versos. Estão todos em śloka (quartos de 8 sílabas)?", ops: ["Sim, como o capítulo 1.", "Não: alguns têm quartos de 11 sílabas.", "Não: o capítulo é em prosa."], certa: 1, exp: "Não. Pela contagem de sílabas, feita agora: " + MT.conta.map((m) => m[1] + " em " + m[0]).join("; ") + ". Os de 11 sílabas por quarto (triṣṭubh) são os versos " + tri.join(", ") + "; dois deles, o 20 e o 22, estão entre os doze deste tema." },
      lab: ["lab-lei", "Doze versos do capítulo 2. Clique num trecho para ver as leituras que as tabelas do site permitem."],
      textos: "Os doze versos",
      antes: R`<p>A escolha é do site. As traduções dizem do que cada verso fala; o site não acrescenta interpretação.</p>`,
      nota: R`<p style="color:var(--ink3)">Texto: Wikisource em sânscrito. Tradução inglesa: Annie Besant, 1922. Tradução em português: do site, feita da de Besant. No capítulo inteiro, o leitor reconhece ${cobCap.l} de ${cobCap.t} trechos.</p>`,
      secoes: [["forma", "A forma do capítulo 2", R`
        ${F.demo("As vozes", R`<p><b>Contando pelas marcas de fala</b> (as de Besant: "Sanjaya said", "Arjuna said", "The Blessed Lord said"):</p>${tabF}<p>No capítulo 1 a maior parte era de Sañjaya e de Arjuna; aqui, quase tudo é uma voz só.</p>`)}
        ${F.demo("Dois metros no mesmo capítulo", R`<p><b>Medido agora.</b> ${MT.conta.map((m) => `${m[1]} versos em ${m[0]}`).join("; ")}.</p><p><b>Com números primeiro.</b> O verso 2.23 conta ${sil(v(23))} sílabas nas duas linhas: quartos de 8. O verso 2.22 conta ${sil(v(22))}: quartos de 11. Pela tabela de metros do ${F.ret("sanscrito/SG15")}, quatro pādas de 11 são o <b>triṣṭubh</b>.</p>${irr.length ? `<p>Em ${irr.length} versos (${irr.map((x) => x.n).join(", ")}) a contagem do site não dá quartos iguais: ${irr.map((x) => x.k.replace("contagem irregular ", "")).join(" e ")}. O site mostra o número e não corrige o texto.</p>` : ""}`)}
        ${F.formula(R`\text{śloka: } 4 \times 8 = 32 \text{ sílabas} \qquad \text{triṣṭubh: } 4 \times 11 = 44 \text{ sílabas}`, "Os dois metros do capítulo")}
        ${F.demo("Ler pelo paralelismo", R`<p><b>Ideia.</b> Quando o verso repete a mesma armação, basta ler uma oração e trocar as peças. No 2.23:</p>${tabL(v(23))}<p>Os quatro quartos começam do mesmo jeito (<i>nainaṃ</i>, <i>nainaṃ</i>, <i>na cainaṃ</i>, <i>na</i>): reconhecida a armação uma vez, o que sobra em cada quarto é pouco. A tradução da fonte mostra as quatro orações, com o mesmo "him" e um sujeito novo em cada uma.</p>`)}
        ${F.demo("Duas edições do mesmo texto", R`<p><b>O cruzamento</b> do texto do Wikisource com o da edição de Besant, verso a verso: <b>${X.iguais}</b> iguais, <b>${X.dif}</b> diferentes, ${X.semComp} sem comparação.</p>${DV.map((d) => (d.d.length ? `<p>Verso ${d.n}: ${d.d.map((q) => `<i>${q[0]}</i> no Wikisource, <i>${q[1]}</i> em Besant`).join("; ")}.</p>` : `<p>Verso ${d.n}: no Wikisource, <i>${d.a[d.a.length - 1]}</i>; em Besant, <i>${d.b[d.b.length - 1]}</i>.</p>`)).join("")}<p>O site mostra as diferenças e não decide qual leitura está certa.</p>`)}
        ${F.formula(R`\text{capítulo 2} = ${C.versos.length} \text{ versos} \qquad ${X.iguais} + ${X.dif} + ${X.semComp} = ${X.iguais + X.dif + X.semComp}`, "Os versos e o cruzamento das edições")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Escandir um triṣṭubh como se fosse śloka</b>: conte as sílabas da linha antes de dividir. (2) <b>Perder um <i>na</i> emendado</b>: a negação gruda na palavra seguinte pela fusão de vogais (${F.ret("sanscrito/SG02")}); o leitor só a separa quando a outra parte está no banco (em <i>nāyaṃ</i>, do 2.19, ele propõe <i>na</i> + <i>ayaṃ</i>). (3) <b>Confundir os dois <i>mā</i></b>: no 2.47 o leitor lista <i>mā</i> como forma do pronome "eu" e como a partícula de proibição; as tabelas permitem as duas leituras, e quem decide é a frase.</p>`)}
        ${F.caixa("fisico", R`<p>Num verso em paralelo, alinhe as orações uma embaixo da outra e marque o que muda de uma linha para a outra. O que não muda é a armação; o que muda é a informação.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Escanda um quarto de verso: experimente um de 8 e um de 11 sílabas.</p><div id="lab-liv"></div>
        ${F.caixa("olimpiada", R`<p>O capítulo 2 é o mais citado: vale saber de cor dois ou três versos com a análise completa (corte, forma de cada palavra, metro). O 2.23 e o 2.47 são bons candidatos, porque são curtos e regulares.</p>`)}
        ${F.caixa("ponte", R`<p>As palavras que mais se repetem nestes dois capítulos estão contadas no ${F.ret("sanscrito/SL05")}; o caminho da forma ao verbete, no ${F.ret("sanscrito/SL06")}; e o mesmo verso em traduções diferentes, no ${F.ret("sanscrito/SL07")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.gitaVersos(2, [3, 11, 12, 13, 19, 20, 22, 23, 30, 38, 47, 48]);
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-liv"); e.outerHTML = F.lab("Escanda o que você escrever", "lab-liv"); SIM.saMetroLivre(document.getElementById("lab-liv"), F);
  },
});
