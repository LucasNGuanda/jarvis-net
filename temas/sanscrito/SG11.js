/* Sânscrito SG11 · Imperativo e optativo.
   Nada de memória. Formas: tabelas "Present" dos verbetes do Wiktionary em inglês (SIM.SA.VERB, tempos "imp" e "opt"; os rótulos da tabela do dicionário,
   "imperative" e "optative/potential", estão em SIM.SA.ROT_VB). O que se diz sobre os dois modos vem da Wikipedia em inglês, "Sanskrit verbs"
   (SIM.SA.NOTAS.vb_*): o sistema do presente reúne presente, imperfeito, optativo e imperativo; o imperativo tem terminações próprias; o optativo temático
   leva o sufixo -e e terminações secundárias; nas atemáticas, o optativo leva -yā- na ativa e -ī- na média, sempre com o tema fraco, e o imperativo usa o
   tema forte nas primeiras pessoas e na 3ª do singular da ativa; a 2ª do singular pode não ter terminação, ou levar -dhi ou -hi; as formas do antigo
   injuntivo se usam quase só com mā em proibições (mā bhūḥ).
   A FONTE NÃO DESCREVE O USO dos dois modos em frases; o tema diz isso e fica nos nomes (ordem; desejo ou possibilidade, o rótulo do dicionário).
   Regra MEDIDA na hora (SIM.sa.placarConj): tema + terminações de bhavati, nos temáticos que não são o modelo, contra as tabelas do dicionário.
   Pares sujeito + verbo: montados pelo site. Exemplos, exercícios e chefão: base comum SIM.saTemaVerbo, com tempos imp e opt. */
F.registrar("sanscrito/SG11", {
  retoma: ["SG09"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, dv = Z.dv, N = SA.NOTAS, TS = ["imp", "opt"];
    const B = SIM.saTemaVerbo(F, D, { tempos: TS }), { fm } = B, V = Z.verbo, bh = V("bhavati"), ga = V("gacchati"), med = B.MED[0], asti = V("asti");
    const pi = Z.placarConj(["imp"]), po = Z.placarConj(["opt"]), pic = Z.placarConj(["imp"], { cru: true });
    const comN = B.TEMA.find((x) => /ṇi$/.test(Z.vf(x, "imp", "act", "1", 0)[0].iast));
    const linhaT = (rot, i0) => { const ls = SA.TERM_WP.slice(i0, i0 + 3).map((l) => l.replace(/^\| (Secondary|Imperative) /, "").split("|").map((x) => x.trim()).filter(Boolean)); return `<p><b>${rot}</b></p><div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>pessoa</th><th>singular</th><th>dual</th><th>plural</th><th>singular</th><th>dual</th><th>plural</th></tr><tr><th></th><th colspan="3">voz ativa</th><th colspan="3">voz média</th></tr>${ls.map((c) => `<tr><th>${c[0]}ª</th>${c.slice(1, 7).map((x) => `<td><i>${x}</i></td>`).join("")}</tr>`).join("")}</table></div>`; };
    const iSec = SA.TERM_WP.findIndex((l) => l.startsWith("| Secondary")), iImp = SA.TERM_WP.findIndex((l) => l.startsWith("| Imperative"));
    const AT = B.ATEM.filter((x) => Z.vozes(x).includes("act")), fs = (x, t, pe, k) => Z.vf(x, t, "act", pe, k).map((f) => f.iast).join(" / ");
    const temaPuro = B.TEMA.every((x) => Z.vf(x, "imp", "act", "2", 0)[0].iast === Z.temaPres(x)), raw = SA.MODELO_RAW.opt.act;
    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · Mandar e desejar</div>
        <div class="q">${dv(ga.d)} <i>gacchati</i> é "ele vai". "Vai!" é ${fm(ga, "imp", "2", 0)}: a palavra fica mais curta do que qualquer forma do presente. E "que ele vá", "ele iria" é ${fm(ga, "opt", "3", 0)}. De onde saem essas duas formas, e por que elas não dão trabalho para quem já sabe o presente?</div>
        <p>Porque são do mesmo <b>sistema</b>. A fonte chama de sistema do presente o conjunto feito com um só tema: o presente, o imperfeito e os modos <b>imperativo</b> e <b>optativo</b>. O tema é o que você já tira da forma do dicionário (${F.ret("sanscrito/SG09")}); o que muda são as terminações. Este tema traz as duas tabelas, as regras dos verbos temáticos (medidas) e o que acontece nos atemáticos.</p></div>
        ${F.chute({ q: "O tema do presente de gacchati é gaccha-. Qual é o imperativo de 2ª pessoa do singular (\"vai!\")?", ops: ["gacchasi, igual ao presente.", "gaccha: o tema puro, sem terminação.", "gacchatu."], certa: 1, exp: "gaccha. Nos verbos temáticos, a 2ª pessoa do singular do imperativo ativo é o tema sem terminação nenhuma. gacchatu existe, mas é a 3ª pessoa (\"que ele vá\"); gacchasi é o presente (\"tu vais\")." })}`),

      F.secao("laboratorio", "Laboratório: as duas tabelas", R`<p>Os ${SA.VERB.length} verbos do banco, no imperativo e no optativo, como o dicionário os dá. Troque de modo e compare casa por casa.</p><div id="lab-tab"></div>`),

      F.secao("sistema", "O sistema do presente", R`
        <p>Com um exemplo primeiro. De <i>bhavati</i>, a 3ª pessoa do singular em quatro lugares: presente ${fm(bh, "pres", "3", 0)}, imperfeito ${fm(bh, "impf", "3", 0)}, imperativo ${fm(bh, "imp", "3", 0)}, optativo ${fm(bh, "opt", "3", 0)}. O pedaço <i>bhav-</i> está nos quatro.</p>
        ${F.demo("Regra 1: um tema, quatro tabelas", R`<p><b>Regra.</b> A fonte: o sistema do presente inclui o presente, o imperfeito e os modos optativo e imperativo (e restos do antigo subjuntivo, que o sânscrito clássico não tem mais). Cada um usa uma série de terminações: o presente, as primárias; o imperfeito e o optativo, as <b>secundárias</b>; o imperativo, uma série só dele.</p>
          ${linhaT("Terminações secundárias (optativo, imperfeito)", iSec)}${linhaT("Terminações do imperativo", iImp)}
          <p><b>Sobre o sentido.</b> As fontes deste site dão as formas, não o uso em frases. Os nomes dizem o essencial: o imperativo é o modo da ordem; o optativo, que a tabela do dicionário rotula "${SA.ROT_VB.find((x) => /optative/.test(x))}", é o do desejo e da possibilidade. Como cada um aparece nos textos fica para a Leitura.</p>`)}`),

      F.secao("imperativo", "O imperativo", R`
        <p>Com a tabela primeiro. O imperativo ativo de <i>bhavati</i>:</p>${B.tabela("bhavati", "imp", "act")}
        ${F.demo("Regra 2: imperativo dos verbos temáticos", R`<p><b>Regra.</b> Tema do presente mais as terminações do imperativo. O que observar em <i>bhavati</i>: (1) a 2ª do singular é ${temaPuro ? "o tema puro, sem terminação" : "curta"}: ${fm(bh, "imp", "2", 0)}; (2) a 3ª pessoa troca o <i>-ti</i> do presente por <i>-tu</i>: ${fm(bh, "imp", "3", 0)}, ${fm(bh, "imp", "3", 2)}; (3) existe 1ª pessoa, com vogal longa: ${fm(bh, "imp", "1", 0)}, ${fm(bh, "imp", "1", 1)}, ${fm(bh, "imp", "1", 2)}; (4) o dual e a 2ª do plural (${fm(bh, "imp", "2", 2)}) têm formas próprias. A fonte acrescenta que algumas dessas formas são restos de um antigo subjuntivo.</p>
          <p><b>Em outro verbo.</b> <i>gacchati</i>: ${fm(ga, "imp", "2", 0)}, ${fm(ga, "imp", "3", 0)}, ${fm(ga, "imp", "2", 2)}, ${fm(ga, "imp", "1", 0)}.</p>
          <p><b>Quanto a regra vale.</b> Nos ${pi.verbos} verbos temáticos do banco que não são o modelo: <b>${pi.ok} de ${pi.n}</b> casas do imperativo. Sem a regra do <i>n</i> que vira <i>ṇ</i> seriam ${pic.ok}${comN ? `: em <i>${comN.iast}</i>, a 1ª do singular é ${fm(comN, "imp", "1", 0)}` : ""}. A medida compara com as tabelas do dicionário, não com textos.</p>`)}
        ${F.formula(R`\text{-atu}\ \ \text{-atām}\ \ \text{-antu} \qquad \text{-a}\ \ \text{-atam}\ \ \text{-ata} \qquad \text{-āni}\ \ \text{-āva}\ \ \text{-āma}`, "Imperativo ativo, verbo temático (3ª, 2ª, 1ª pessoa)")}
        ${F.demo("Regra 3: imperativo dos verbos atemáticos", R`<p><b>Regra.</b> A fonte: nas classes atemáticas o imperativo usa o tema <b>forte</b> em todas as formas de 1ª pessoa e na 3ª do singular da ativa. A 2ª do singular da ativa pode ficar <b>sem terminação</b> (classes 5 e 8), levar <b>-dhi</b> (a maior parte da classe 3, a classe 7) ou <b>-hi</b> (classe 9, classe 3 em <i>-ā</i>).</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>verbo</th><th>classe</th><th>3ª singular</th><th>2ª singular</th><th>3ª plural</th><th>1ª singular</th></tr>${AT.map((x) => `<tr><th>${dv(x.d)} ${x.iast} <small style="color:var(--ink3)">${x.pt}</small></th><td>${x.classe}ª</td>${[["3", 0], ["2", 0], ["3", 2], ["1", 0]].map(([pe, k]) => `<td><i>${fs(x, "imp", pe, k)}</i></td>`).join("")}</tr>`).join("")}</table></div>
          <p><b>Como ler.</b> A coluna da 2ª do singular mostra os três casos da regra, e também formas que só a tabela ensina${asti ? `, como a de <i>asti</i>: ${fm(asti, "imp", "2", 0)}` : ""}. Quando o dicionário dá duas formas na mesma casa, as duas estão na tabela.</p>`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Ler ${fm(bh, "imp", "2", 2)} como presente</b>: no presente, a 2ª do plural é ${fm(bh, "pres", "2", 2)}; no imperativo, ${fm(bh, "imp", "2", 2)}. Uma letra de diferença. (2) <b>Confundir a 3ª do dual do imperativo ativo com a 3ª do singular do imperativo médio</b>: as duas são ${fm(bh, "imp", "3", 1)}. (3) <b>Achar que a 1ª pessoa do imperativo é presente</b>: ${fm(bh, "imp", "1", 0)} não é "eu me torno" (${fm(bh, "pres", "1", 0)}).</p>`)}`),

      F.secao("optativo", "O optativo", R`
        <p>Com a tabela primeiro. O optativo ativo de <i>bhavati</i>:</p>${B.tabela("bhavati", "opt", "act")}
        ${F.demo("Regra 4: optativo dos verbos temáticos", R`<p><b>Regra.</b> A fonte: o optativo do presente leva o sufixo <b>-e</b> e as terminações secundárias. Ela escreve as formas com os pedaços separados: <i>${raw["3"][0]}</i>, <i>${raw["2"][0]}</i>, <i>${raw["1"][0]}</i>; <i>${raw["3"][2]}</i>. Onde a terminação começa por vogal entra um <i>-y-</i>: ${fm(bh, "opt", "1", 0)}, ${fm(bh, "opt", "3", 2)}.</p>
          <p><b>Em outro verbo.</b> <i>gacchati</i>: ${fm(ga, "opt", "3", 0)}, ${fm(ga, "opt", "2", 0)}, ${fm(ga, "opt", "1", 0)}, ${fm(ga, "opt", "3", 2)}. O sinal do optativo temático é esse <i>e</i> logo depois da raiz do tema.</p>
          <p><b>Quanto a regra vale.</b> Nos ${po.verbos} verbos temáticos que não são o modelo: <b>${po.ok} de ${po.n}</b> casas do optativo.</p>`)}
        ${F.formula(R`\text{-et}\ \ \text{-etām}\ \ \text{-eyuḥ} \qquad \text{-eḥ}\ \ \text{-etam}\ \ \text{-eta} \qquad \text{-eyam}\ \ \text{-eva}\ \ \text{-ema}`, "Optativo ativo, verbo temático (3ª, 2ª, 1ª pessoa)")}
        ${F.demo("Regra 5: optativo dos verbos atemáticos", R`<p><b>Regra.</b> A fonte: nas classes atemáticas o optativo leva o sufixo <b>-yā-</b> na voz ativa e <b>-ī-</b> na média, e o tema que vem antes é sempre o <b>fraco</b>.</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>verbo</th><th>classe</th><th>presente, 3ª singular</th><th>presente, 3ª dual</th><th>optativo, 3ª singular</th><th>optativo, 3ª plural</th></tr>${AT.map((x) => `<tr><th>${dv(x.d)} ${x.iast}</th><td>${x.classe}ª</td><td><i>${fs(x, "pres", "3", 0)}</i></td><td><i>${fs(x, "pres", "3", 1)}</i></td><td><b>${fs(x, "opt", "3", 0)}</b></td><td><i>${fs(x, "opt", "3", 2)}</i></td></tr>`).join("")}</table></div>
          <p><b>Como ler.</b> Compare o optativo com a 3ª do dual do presente, que tem o tema fraco: é o mesmo começo, seguido de <i>-yāt</i>. Em <i>karoti</i> a fonte avisa que o <i>-u-</i> do tema <i>kuru-</i> cai de modo irregular: ${fm("karoti", "opt", "3", 0)}.${asti ? ` E o de <i>asti</i> é ${fm(asti, "opt", "3", 0)}.` : ""}</p>`)}
        ${med ? F.demo("Regra 6: os dois modos na voz média", R`<p><b>Regra.</b> As mesmas ideias, com as terminações da voz média. De <i>${med.iast}</i> (${med.pt}):</p><p><b>imperativo</b></p>${B.tabela(med.iast, "imp", "mid")}<p><b>optativo</b></p>${B.tabela(med.iast, "opt", "mid")}
          <p><b>O que observar.</b> No imperativo médio, a 2ª do singular termina em <i>-sva</i>: ${fm(med, "imp", "2", 0)}. No optativo, o <i>e</i> continua lá: ${fm(med, "opt", "3", 0)}, ${fm(med, "opt", "1", 0)}.</p>`) : ""}
        ${F.caixa("fisico", R`<p>Diante de uma forma: "tem <i>e</i> entre o tema e a terminação (<i>-et</i>, <i>-eyuḥ</i>, <i>-eta</i>)?" → optativo temático. "Tem <i>-yā-</i> (<i>-yāt</i>, <i>-yām</i>)?" → optativo atemático. "Termina em <i>-tu</i>, <i>-ntu</i>, <i>-āni</i>, <i>-sva</i>, <i>-dhi</i>, <i>-hi</i>, ou é o tema puro?" → imperativo. Depois, a pessoa e o número saem do fim da palavra, como no presente.</p>`, "Pense como linguista")}
        <div class="figura">${B.mapa("bhavati")}</div>`),

      F.secao("laboratorio2", "Laboratório: monte a forma", R`<p>Verbos temáticos: raiz do tema mais a terminação de <i>bhavati</i> no modo escolhido, comparada com o dicionário.</p><div id="lab-mon"></div>`),

      F.secao("treino", "Treino", R`<p>Reconhecer, escrever e casar com o sujeito.</p><div id="lab-que"></div><div id="lab-esc"></div><div id="lab-suj"></div>
        ${F.caixa("olimpiada", R`<p>O que se cobra: dar a forma de uma casa nos dois modos e, principalmente, <b>distinguir</b> presente, imperativo e optativo de um mesmo verbo. Treine em trincas, em voz alta: <i>${Z.vf(ga, "pres", "act", "3", 0)[0].iast}, ${Z.vf(ga, "imp", "act", "3", 0)[0].iast}, ${Z.vf(ga, "opt", "act", "3", 0)[0].iast}</i>; <i>${Z.vf(ga, "pres", "act", "2", 0)[0].iast}, ${Z.vf(ga, "imp", "act", "2", 0)[0].iast}, ${Z.vf(ga, "opt", "act", "2", 0)[0].iast}</i>. Dos atemáticos, vale decorar as 2ªs do singular do imperativo, que são as mais irregulares.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p><b>E para proibir?</b> A fonte, ao falar do aoristo, diz que as formas do antigo injuntivo se usam quase só com a partícula <i>mā</i> em proibições, e dá o exemplo <i>mā bhūḥ</i>, "don't be" (não sejas). Essas formas são do sistema do aoristo, assunto do ${F.ret("sanscrito/SG10")}. O imperfeito, que também usa o tema do presente e as terminações secundárias, está no mesmo tema.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", B.exs.join("") + B.chefao),
    ].join("");
  },
  montar(F) {
    const tempos = ["imp", "opt"];
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("A tabela de um verbo: três pessoas, três números", "lab-tab"); SIM.saVerbTabela(document.getElementById("lab-tab"), F, { tempos });
    e = document.getElementById("lab-mon"); e.outerHTML = F.lab("Tema + terminação: monte a forma do verbo", "lab-mon"); SIM.saVerbMonta(document.getElementById("lab-mon"), F, { tempos });
    e = document.getElementById("lab-que"); e.outerHTML = F.lab("Que pessoa e que número? Reconheça a forma", "lab-que"); SIM.saVerbQue(document.getElementById("lab-que"), F, { tempos });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-esc"); SIM.saVerbEscreve(document.getElementById("lab-esc"), F, { tempos });
    e = document.getElementById("lab-suj"); e.outerHTML = F.lab("Sujeito e verbo: quem faz a ação?", "lab-suj"); SIM.saVerbSujeito(document.getElementById("lab-suj"), F, { tempos });
  },
});
