/* Sânscrito SL02 · Subhāṣitas: versos de sabedoria.
   Nada de memória. O que é um subhāṣita e os DOIS exemplos em sânscrito: Wikipedia em inglês, "Subhashita" (a página só traz dois versos no original,
   com tradução; o tema diz isso). Para ter mais texto, o tema junta versos que as outras fontes do site já traziam com tradução: três da Bhagavad Gita
   (2.33, 2.37 e 2.69; Wikisource em sânscrito e tradução de Annie Besant, 1922) e três citações de verbetes do Wiktionary (Mahābhārata, Rāmāyaṇa e
   Bhāgavata Purāṇa). CHAMAR ESSES SEIS de "versos de sabedoria" é escolha do site, dita na página: a fonte só chama de subhāṣita os dois primeiros.
   O texto dos dois subhāṣitas é copiado como a fonte o escreve, inclusive onde a contagem de sílabas não fecha (medido na hora pelo escansor do SG15).
   Traduções para o português: do site, feitas das inglesas. Exemplos, 16 exercícios e chefão: base comum (SIM.saTemaLeitura). */
F.registrar("sanscrito/SL02", {
  retoma: ["SL01", "SG15"],
  html(F) {
    const R = String.raw, Z = SIM.sa, G = SIM.GITA, SB = Z.subhVersos(), VS = SB.concat(Z.gitaVersos(2, [69, 37, 33]), Z.frasesFonte(["MBh|15.44.30-31", "R|5.30.17", "BhP|11.23.2"]));
    const sil = (v) => v.iast.map((l) => Z.escande(l).length), M = VS.map((v) => Z.metroDe(v.iast)), s1 = sil(SB[0]), s2 = sil(SB[1]), nSloka = VS.filter((v, i) => M[i].nome && /anuṣṭubh/.test(M[i].nome)).length;
    const tabM = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>texto</th><th>sílabas por linha</th><th>metro, pela contagem</th></tr>${VS.map((v, i) => `<tr><th>${v.ref}</th><td>${sil(v).join(" + ")}</td><td>${M[i].nome || "a contagem não bate com metro da tabela"}</td></tr>`).join("")}</table></div>`;
    const mapa = SIM.ruMapaSvg({ centro: "subhāṣita", sub: "su + bhāṣita", ramos: [{ nome: "forma", sub: "curto", folhas: [{ rot: "pādas", forma: "4 ou 2" }, { rot: "metro", forma: "sempre" }] }, { nome: "conteúdo", sub: "uma ideia", folhas: [{ rot: "máxima", forma: "conselho" }, { rot: "enigma", forma: "lição" }] }, { nome: "autor", sub: "quase sempre", folhas: [{ rot: "nome", forma: "perdido" }, { rot: "via", forma: "oral" }] }] }, Array(40).fill(true)).svg;
    const pag = SIM.saPaginaLeitura(F, D, { versos: VS, det: "Sânscrito · Leitura · Versos que se guardam de cor",
      pergunta: `Um verso de duas linhas diz que há três joias na terra, e uma delas é o próprio tipo de verso em que isso está escrito. Que verso é esse?`,
      intro: R`<p>É um <b>subhāṣita</b>. A fonte define: um gênero literário de poemas epigramáticos em sânscrito, cuja mensagem é um aforismo, uma máxima, um conselho, um fato, uma verdade, uma lição ou um enigma; <i>su</i> quer dizer "bom" e <i>bhāṣita</i>, "falado": "bem dito". São versos curtos, feitos para a memória. Este tema lê os dois que a fonte traz no original e mais seis versos de outras fontes do site.</p>`,
      chute: { q: `O segundo subhāṣita da fonte repete quatro vezes a mesma palavra no começo de cada quarto: "${SB[1].iast[0].split(" ")[0]}". Cada linha tem ${s2[0]} sílabas. Que metro é?`, ops: ["Śloka (anuṣṭubh): quartos de 8 sílabas.", "Triṣṭubh: quartos de 11 sílabas.", "Jagatī: quartos de 12 sílabas."], certa: 1, exp: `${s2[0]} sílabas por linha são dois quartos de ${s2[0] / 2}. Pela tabela de metros da fonte (SG15), quatro pādas de 11 sílabas são o triṣṭubh. Nem todo verso de sabedoria é śloka.` },
      lab: ["lab-lei", "Os oito textos deste tema. Clique num trecho para ver o que as tabelas do site permitem ler."],
      textos: "Os oito textos",
      antes: R`<p>Os dois primeiros são os que a fonte chama de subhāṣita. Os outros seis são versos que as fontes do site já traziam com tradução; juntá-los aqui é <b>escolha do site</b>.</p>`,
      nota: R`<p style="color:var(--ink3)">O texto dos dois subhāṣitas está como a fonte o escreve. Traduções em português: do site, feitas das inglesas.</p>`,
      secoes: [["genero", "O que é um subhāṣita", R`
        ${F.demo("O que a fonte diz: forma", R`<p><b>A fonte.</b> Subhāṣitas são versos curtos e fáceis de guardar, tipicamente em quatro <i>pādas</i>, às vezes só dois, e sempre com a estrutura de um metro; muitos são compostos no <i>anuṣṭubh</i>, o que os deixa fáceis de lembrar e melodiosos na recitação.</p><p><b>Com números primeiro.</b> A contagem de sílabas dos oito textos, feita agora pelo escansor do ${F.ret("sanscrito/SG15")}:</p>${tabM}<p>${nSloka} dos ${VS.length} textos dão quatro pādas de 8 (śloka).</p>`)}
        ${F.formula(R`\text{subhāṣita} = \text{su (bom)} + \text{bhāṣita (falado)} = \text{“bem dito”}`, "O nome")}
        ${F.demo("O que a fonte diz: autor e transmissão", R`<p><b>A fonte.</b> Os autores da maioria dos subhāṣitas são desconhecidos; essa poesia epigramática teve muitos seguidores e foi criada, memorizada e transmitida de boca em boca.</p><p>Os dois exemplos vêm com o nome da coletânea: o primeiro, <i>${SB[0].obra}</i>; o segundo, <i>${SB[1].obra}</i>.</p>`)}
        ${F.demo("A métrica como conferência", R`<p><b>Ideia.</b> Se o verso tem metro, contar as sílabas confere a cópia. O primeiro subhāṣita, como a fonte o escreve, dá <b>${s1.join(" + ")}</b> sílabas nas duas linhas${s1[0] !== s1[1] ? `: as linhas não têm o mesmo tamanho, e ${s1.includes(16) ? "só uma delas tem as 16 de um meio śloka" : "nenhuma tem 16"}` : ""}. O segundo dá ${s2.join(" + ")}, regular.</p><p>O site <b>não corrige</b> o texto da fonte: mostra a contagem e para aí. Dizer qual palavra está a mais pediria outra edição do verso, que não está entre as fontes.</p>`)}
        ${F.formula(R`\text{metro regular} \;\Rightarrow\; \text{mesmo número de sílabas em cada pāda} \qquad \text{śloka: } 8 \qquad \text{triṣṭubh: } 11`, "Contar para conferir")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Achar que todo verso curto é śloka</b>: o segundo exemplo é triṣṭubh. (2) <b>Confiar cegamente na cópia</b>: a contagem de sílabas do primeiro exemplo não fecha. (3) <b>Ler a tradução como se fosse o verso</b>: a tradução inglesa do segundo exemplo tem quatro linhas para duas do original.</p>`)}
        ${F.caixa("fisico", R`<p>Num verso com repetição, comece pelo que se repete. No segundo subhāṣita, a mesma palavra abre os quatro quartos: reconhecida uma vez, sobra pouco para ler em cada um, e a estrutura do verso aparece antes do sentido.</p>`, "Pense como linguista")}
        <div class="figura">${mapa}</div>`]],
      treino: R`<p>Escanda um quarto de verso de qualquer um dos textos: escreva-o em letras latinas.</p><div id="lab-liv"></div>
        ${F.caixa("olimpiada", R`<p>Verso curto se cobra de dois jeitos: análise (de que palavra é cada forma) e métrica (contar, pesar, dizer o metro). Decorar um subhāṣita com a escansão é o treino mais barato que existe: vinte e poucas sílabas.</p>`)}
        ${F.caixa("ponte", R`<p>Os versos da Gita deste tema voltam no ${F.ret("sanscrito/SL04")}, dentro do capítulo de onde saíram. A leitura palavra por palavra continua no ${F.ret("sanscrito/SL03")}.</p>`)}` });
    return pag.html;
  },
  montar(F) {
    const Z = SIM.sa, VS = Z.subhVersos().concat(Z.gitaVersos(2, [69, 37, 33]), Z.frasesFonte(["MBh|15.44.30-31", "R|5.30.17", "BhP|11.23.2"]));
    let e = document.getElementById("lab-lei"); e.outerHTML = F.lab("O leitor: um verso, palavra por palavra", "lab-lei"); SIM.saLeitorVerso(document.getElementById("lab-lei"), F, { versos: VS });
    e = document.getElementById("lab-liv"); e.outerHTML = F.lab("Escanda o que você escrever", "lab-liv"); SIM.saMetroLivre(document.getElementById("lab-liv"), F);
  },
});
