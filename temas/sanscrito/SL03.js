/* Sânscrito SL03 · Bhagavad Gita: capítulo 1, versos escolhidos.
   Nada de memória. Texto sânscrito do capítulo 1: Wikisource em sânscrito (47 versos). Tradução inglesa: Annie Besant, 4ª edição, 1922 (domínio
   público), Wikisource em inglês, numerada verso a verso; a edição dela traz também o texto sânscrito, e o gerador CRUZA as duas fontes (a página
   mostra quantos versos têm o texto igual e onde diferem). Quem fala cada verso: as marcas "X uvāca" do texto e "X said" de Besant.
   A ESCOLHA dos nove versos é do site (o começo, o pedido de Arjuna, o desânimo dele e o fim do capítulo). A tradução para o português é do site,
   feita da inglesa de Besant; os nomes próprios estão na grafia do texto sânscrito. Tudo o que a página conta (versos por pessoa, metro de cada
   verso, cobertura do leitor) é contado na hora. O site NÃO resume o capítulo por conta própria: o enredo que aparece é o dos nove versos traduzidos.
   Exemplos, 16 exercícios e chefão: base comum (SIM.saTemaLeitura). */
F.registrar("sanscrito/SL03", {
  retoma: ["SL01", "SG15"],
  html(F) {
    const R = String.raw, Z = SIM.sa, G = SIM.GITA, NS = [1, 2, 21, 28, 29, 30, 31, 32, 47], VS = Z.gitaVersos(1, NS), C = G.caps["1"], X = G.cruz["1"], FL = Z.falasCap(1), MT = Z.metrosCap(1), DV = Z.divergCap(1);
    const cobCap = Z.gitaVersos(1).reduce((a, v) => { const c = Z.cobertura(v.iast); return { l: a.l + c.lidos, t: a.t + c.total }; }, { l: 0, t: 0 });
    const tabF = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>quem fala</th><th>versos</th></tr>${FL.map((f) => `<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</table></div>`;
    const marcas = C.versos.filter((v) => v.falaPt).map((v) => `${v.n}: ${v.falaPt.replace(/ disse$/, "")}`).join("; ");
    const mapa = SIM.ruMapaSvg({ centro: "capítulo 1", sub: `${C.versos.length} versos`, ramos: FL.map((f) => ({ nome: f[0], sub: `${f[1]} versos`, folhas: C.versos.filter((v) => v.falaPt && v.falaPt.startsWith(f[0])).slice(0, 2).map((v) => ({ rot: "fala no", forma: "verso " + v.n })) })) }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · Bhagavad Gita, capítulo 1",
      pergunta: `O primeiro verso da Gita é uma pergunta: <i>${VS[0].iast[1]}</i>. Quem pergunta, e a quem?`,
      intro: R`<p>Quem pergunta é Dhṛtarāṣṭra, e a pergunta vai para Sañjaya: o texto marca <i>dhṛtarāṣṭra uvāca</i> antes do verso, e a tradução da fonte diz "Dhritarâshtra said". O verso inteiro, na tradução da fonte: "${VS[0].en}" Este tema lê nove dos ${C.versos.length} versos do capítulo 1, com o leitor do site. Você já conhece o primeiro: é o verso que o ${F.ret("sanscrito/SG15")} escandiu.</p>`,
      chute: { q: "O capítulo 1 tem " + C.versos.length + " versos. Quantos deles o texto põe na boca de Dhṛtarāṣṭra?", ops: ["Só um: o primeiro.", "Cerca de metade.", "Nenhum: ele só ouve."], certa: 0, exp: "Só o primeiro. Contando pelas marcas de fala do texto: " + FL.map((f) => f[0] + " " + f[1]).join(", ") + ". Ele faz a pergunta, e o resto do capítulo é a resposta de Sañjaya, que conta o que cada um disse." },
      lab: ["lab-lei", "Nove versos do capítulo 1. Clique num trecho para ver as leituras que as tabelas do site permitem."],
      textos: "Os nove versos",
      antes: R`<p>A escolha é do site: a pergunta que abre o livro (1), o começo da resposta (2), o pedido de Arjuna (21), o desânimo dele (28 a 32) e o fim do capítulo (47).</p>`,
      nota: R`<p style="color:var(--ink3)">Texto: Wikisource em sânscrito. Tradução inglesa: Annie Besant, 1922. Tradução em português: do site, feita da de Besant. No capítulo inteiro, o leitor reconhece ${cobCap.l} de ${cobCap.t} trechos.</p>`,
      secoes: [["quem", "Quem fala no capítulo 1", R`
        ${F.demo("As marcas de fala", R`<p><b>O que o texto traz.</b> Antes de cada mudança de voz vem uma linha fora do verso: o nome de quem fala e <i>uvāca</i>, que a fonte traduz por "said" (disse). Ela não conta para o metro. As marcas do capítulo 1 (verso em que cada fala começa): ${marcas}.</p><p><b>Contando.</b> Cada verso pertence à última marca que veio antes dele:</p>${tabF}`)}
        ${F.formula(R`\text{nome} + \textit{uvāca} = \text{“… disse”} \qquad \text{vale até a próxima marca}`, "A marca de fala")}
        ${F.demo("Uma fala dentro da outra", R`<p><b>O que se vê nos versos.</b> O verso 21 começa com Sañjaya contando ("${VS[2].en.split(":")[0]}:") e, depois da marca, continua com as palavras de Arjuna. O verso 28 faz o mesmo. A marca muda a voz, mas quem narra tudo, do verso 2 ao fim, é Sañjaya respondendo a Dhṛtarāṣṭra: o verso 47 fecha o capítulo de novo na voz dele.</p>`)}
        ${F.demo("O metro do capítulo", R`<p><b>Medido agora</b>, pelo número de sílabas de cada verso: ${MT.conta.map((m) => `${m[1]} em ${m[0]}`).join("; ")}.${MT.fora.length ? ` Fora do śloka: versos ${MT.fora.map((x) => x.n).join(", ")}.` : " Todo o capítulo 1 está em śloka: quatro quartos de 8 sílabas."}</p>`)}
        ${F.formula(R`\text{capítulo 1} = ${C.versos.length} \text{ versos} \times 32 \text{ sílabas} = ${C.versos.length * 32} \text{ sílabas}`, "O tamanho do capítulo")}
        ${F.demo("Duas edições do mesmo texto", R`<p><b>O cruzamento.</b> A edição de Besant traz o texto sânscrito ao lado da tradução. O site comparou verso a verso com o do Wikisource (sem contar espaços, e tratando igual a nasal escrita com ponto ou com letra): <b>${X.iguais}</b> versos iguais, <b>${X.dif}</b> diferente${X.dif === 1 ? "" : "s"} e ${X.semComp} sem comparação (nos versos que abrem fala, a página de Besant põe o texto em outro lugar).</p>${DV.map((d) => `<p>Verso ${d.n}: no Wikisource, <i>${d.a.join(" / ")}</i>; em Besant, <i>${d.b.join(" / ")}</i>.</p>`).join("")}<p>O site mostra a diferença e não decide qual está certa.</p>`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Contar a linha da fala no metro</b>: <i>arjuna uvāca</i> fica fora das 32 sílabas. (2) <b>Achar que o verso acaba onde a frase acaba</b>: os versos 28 a 31 são uma frase só, que atravessa os versos (repare nas vírgulas no fim das traduções). (3) <b>Tomar os nomes por nomes diferentes de pessoas diferentes</b>: nas traduções destes versos, Arjuna chama a mesma pessoa de Kṛṣṇa, Keśava e Govinda.</p>`)}
        ${F.caixa("fisico", R`<p>Antes de ler um capítulo, faça a lista das marcas de fala e conte os versos de cada voz, como na tabela acima. É o mapa do texto: diz quem conta, quem pergunta e onde a conversa muda de mão.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Tire uma forma de um dos versos e veja o que procurar no dicionário.</p><div id="lab-dic"></div>
        ${F.caixa("olimpiada", R`<p>Num texto contínuo, a análise pede também o contexto: quem fala, com quem, e a que frase o verso pertence. Treine lendo dois versos seguidos e dizendo onde a frase começa e onde termina.</p>`)}
        ${F.caixa("ponte", R`<p>O capítulo termina com Arjuna sentado no carro, sem lutar. A resposta começa no capítulo 2: ${F.ret("sanscrito/SL04")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.gitaVersos(1, [1, 2, 21, 28, 29, 30, 31, 32, 47]);
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-dic"); e.outerHTML = F.lab("Da forma ao verbete: o que procurar no dicionário", "lab-dic"); SIM.saDicForma(document.getElementById("lab-dic"), F, { exemplos: ["paśyāmi", "me", "na", "manaḥ", "hastāt"] });
  },
});
