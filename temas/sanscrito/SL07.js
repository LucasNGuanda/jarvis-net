/* Sânscrito SL07 · Comparar traduções diferentes do mesmo verso.
   Nada de memória. Duas traduções inglesas em domínio público, as duas do Wikisource em inglês:
     Annie Besant, "The Bhagavad-Gîtâ", 4ª edição, 1922: em prosa, numerada verso a verso, com o texto sânscrito ao lado;
     Edwin Arnold, "The Song Celestial", 1885: em verso, SEM numeração de versos.
   Como Arnold não numera, o site marcou à mão onde começa e onde acaba o trecho de cada um dos sete versos; o gerador confere que as palavras de
   começo e de fim estão na fonte e copia o que há entre elas. O CORTE é do site e a página diz isso.
   A terceira coluna, "do site", é a tradução para o português feita da de Besant: não é uma tradução independente do sânscrito, e a página diz isso.
   Tudo o que a página conta (palavras de cada tradução, sílabas do original, diferenças entre as duas edições do texto sânscrito) é contado na hora.
   O site não diz qual tradução é melhor. Exemplos, 16 exercícios e chefão: base comum (SIM.saTemaLeitura). */
F.registrar("sanscrito/SL07", {
  retoma: ["SL04", "SL06"],
  html(F) {
    const R = String.raw, Z = SIM.sa, G = SIM.GITA, RS = Object.keys(G.arnold), T = RS.map((r) => Z.trads(r)), VS = T.map((t) => t.v);
    const pal = (s) => s.split(/\s+/).filter(Boolean).length, sil = (v) => Z.metroDe(v.iast).ns.reduce((a, b) => a + b, 0);
    const L = T.map((t) => ({ t, b: pal(t.besant), a: pal(t.arnold.join(" ")), s: sil(t.v), la: t.arnold.length })), sb = L.reduce((s, x) => s + x.b, 0), sa = L.reduce((s, x) => s + x.a, 0), ss = L.reduce((s, x) => s + x.s, 0);
    const tab = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>verso</th><th>sílabas do original</th><th>palavras em Besant</th><th>palavras em Arnold</th><th>linhas em Arnold</th></tr>${L.map((x) => `<tr><th>${x.t.v.ref}</th><td>${x.s}</td><td>${x.b}</td><td>${x.a}</td><td>${x.la}</td></tr>`).join("")}<tr><th>soma</th><td>${ss}</td><td>${sb}</td><td>${sa}</td><td>${L.reduce((s, x) => s + x.la, 0)}</td></tr></table></div>`;
    const lado = (t) => `<div style="display:flex;gap:10px;flex-wrap:wrap;margin:8px 0"><div style="flex:1 1 260px;border:1px solid var(--line);border-radius:12px;padding:10px 12px"><small style="color:var(--ink3)">Besant, 1922</small><br>${t.besant}</div><div style="flex:1 1 260px;border:1px solid var(--line);border-radius:12px;padding:10px 12px"><small style="color:var(--ink3)">Arnold, 1885 (corte do site)</small><br>${t.arnold.join("<br>")}</div></div>`;
    const t47 = T[RS.indexOf("2.47")], t22 = T[RS.indexOf("2.22")], t1 = T[RS.indexOf("1.1")], X1 = G.cruz["1"], X2 = G.cruz["2"], DV = Z.divergCap(1).map((d) => ({ c: 1, ...d })).concat(Z.divergCap(2).map((d) => ({ c: 2, ...d })));
    const nome = (s, re) => (s.match(re) || ["–"])[0];
    const mapa = SIM.ruMapaSvg({ centro: "um verso", sub: "várias traduções", ramos: [{ nome: "Besant", sub: "1922", folhas: [{ rot: "forma", forma: "prosa" }, { rot: "versos", forma: "numerados" }] }, { nome: "Arnold", sub: "1885", folhas: [{ rot: "forma", forma: "verso" }, { rot: "versos", forma: "sem número" }] }, { nome: "do site", sub: "português", folhas: [{ rot: "feita de", forma: "Besant" }, { rot: "serve para", forma: "conferir" }] }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · O mesmo verso em outras palavras",
      pergunta: `O verso 2.47 tem ${L[RS.indexOf("2.47")].s} sílabas. Uma tradução o diz em ${L[RS.indexOf("2.47")].b} palavras; outra, em ${L[RS.indexOf("2.47")].a}. Qual das duas está certa?`,
      intro: R`<p>As duas, cada uma no que se propôs. A de Annie Besant (1922) é em prosa e segue o original verso a verso; a de Edwin Arnold (1885) é um poema inglês, e nem numera os versos. Nenhuma substitui o texto: comparar traduções é o jeito de ver <b>onde o tradutor escolheu</b>, e a escolha só se julga voltando às palavras do verso. Este tema põe as duas lado a lado em sete versos e conta o que dá para contar.</p>${lado(t47)}`,
      chute: { q: "Arnold não numera os versos. Como o site sabe qual trecho dele corresponde ao verso 2.47?", ops: ["O site adivinha pelo sentido, na hora.", "O site marcou à mão o começo e o fim do trecho, e o gerador confere que essas palavras estão na fonte.", "A fonte traz uma tabela de correspondência."], certa: 1, exp: "Marcação à mão, conferida: o gerador só grava se as palavras de começo e de fim estiverem no texto de Arnold, e copia o que há entre elas. O corte é do site, e é por isso que cada coluna de Arnold traz esse aviso." },
      lab: ["lab-lei", "Os sete versos, no leitor. A comparação das traduções está no laboratório do treino."],
      textos: "Os sete versos",
      antes: R`<p>Nesta tabela, a tradução em português é a do site e a inglesa é a de Besant. A de Arnold está na seção seguinte e no laboratório.</p>`,
      nota: R`<p style="color:var(--ink3)">A tradução do site foi feita <b>da de Besant</b>: não é uma terceira tradução independente do sânscrito.</p>`,
      secoes: [["comparar", "O que comparar", R`
        ${F.demo("Duas traduções, dois projetos", R`<p><b>As fontes.</b> Besant: prosa, um parágrafo por verso, com o texto sânscrito ao lado. Arnold: versos ingleses corridos, sem numeração. Só isso já muda o tamanho:</p>${tab}<p>Nos sete versos, ${ss} sílabas do original viram ${sb} palavras em Besant e ${sa} em Arnold.</p>`)}
        ${F.formula(R`\dfrac{\text{palavras da tradução}}{\text{sílabas do original}}: \qquad \text{Besant } \dfrac{${sb}}{${ss}} \qquad \text{Arnold } \dfrac{${sa}}{${ss}}`, "Quanto cada tradução se estende")}
        ${F.demo("Primeira coisa a olhar: a ordem das ideias", R`<p><b>Exemplo.</b> O verso 2.22, nas duas:</p>${lado(t22)}<p>As duas trazem a mesma comparação (roupas gastas, roupas novas; corpos gastos, corpos novos) na mesma ordem. Besant usa uma frase; Arnold, ${t22.arnold.length} linhas rimadas, e põe uma fala entre aspas que a prosa de Besant não tem.</p>`)}
        ${F.demo("Segunda: os nomes e as palavras que ficam em sânscrito", R`<p><b>Exemplo.</b> O verso 1.1:</p>${lado(t1)}<p>O mesmo rei aparece como "${nome(t1.besant + " " + (t1.v.falaEn || ""), /Dhrit\S+?(?=[ ,.:])/)}" em Besant e como "${nome(G.arnold["1.1"].en.join(" ") + " Dhritirashtra", /Dhrit\S+?(?=[ ,.:]|$)/)}" na edição de Arnold; o lugar, que Besant verte ("the field of Kuru"), Arnold deixa como nome ("Kurukshetra"). No texto: <i>${t1.v.iast[0].split(" ").slice(0, 2).join(" ")}</i>.</p>`)}
        ${F.demo("Terceira: antes da tradução, a edição", R`<p><b>O cruzamento.</b> Nem o texto sânscrito é um só. Comparando o do Wikisource com o que a edição de Besant imprime, nos dois capítulos: ${X1.iguais + X2.iguais} versos iguais, ${X1.dif + X2.dif} diferentes, ${X1.semComp + X2.semComp} sem comparação.</p>${DV.map((d) => `<p>Verso ${d.c}.${d.n}: ${d.d.length ? d.d.map((q) => `<i>${q[0]}</i> × <i>${q[1]}</i>`).join("; ") : `<i>${d.a[d.a.length - 1]}</i> × <i>${d.b[d.b.length - 1]}</i>`}.</p>`).join("")}<p>Uma tradução traduz <b>uma edição</b>. O site mostra as diferenças e não decide qual leitura está certa.</p>`)}
        ${F.formula(R`\text{texto} \;\to\; \text{edição} \;\to\; \text{tradução} \qquad \text{cada seta é uma escolha de alguém}`, "As camadas entre você e o verso")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Citar a tradução como se fosse o texto</b>: o que Arnold põe entre aspas no 2.22 não está na prosa de Besant. (2) <b>Julgar a tradução pelo tamanho</b>: mais palavras não quer dizer mais fiel, nem menos. (3) <b>Tomar a tradução do site por independente</b>: ela foi feita da de Besant e herda as escolhas dela.</p>`)}
        ${F.caixa("fisico", R`<p>Para comparar duas traduções, sublinhe em cada uma o que corresponde a cada palavra do verso que você reconhece. O que sobra sem sublinhar numa delas é acréscimo do tradutor; o que falta é corte.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Sete versos, três colunas: Besant, Arnold e a do site.</p><div id="lab-cmp"></div>
        ${F.caixa("olimpiada", R`<p>A melhor conferência de uma tradução é a sua própria análise do verso: se você sabe o caso de cada palavra, sabe dizer onde o tradutor foi literal e onde interpretou.</p>`)}
        ${F.caixa("ponte", R`<p>Com este tema a aba Leitura fecha o primeiro ciclo: frases, versos soltos, dois capítulos da Gita, vocabulário, dicionário e traduções. O passo seguinte é o seu: um verso novo por dia, com o roteiro do ${F.ret("sanscrito/SL01")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, RS = Object.keys(SIM.GITA.arnold), VS = RS.map((r) => Z.trads(r).v);
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-cmp"); e.outerHTML = F.lab("Um verso, três traduções", "lab-cmp"); SIM.saComparaTrad(document.getElementById("lab-cmp"), F);
  },
});
