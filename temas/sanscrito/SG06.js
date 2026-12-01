/* Sânscrito SG06 · Declinação dos temas em -ā e -ī (feminino).
   Nada de memória: as formas são as das tabelas de declinação dos verbetes do Wiktionary em inglês (SIM.SA.DECL: senā, kanyā, chāyā, ṭīkā; nadī, devī).
   O que o texto diz sobre terminações é lido dessas tabelas na hora. Frases da Wikipedia ("Sanskrit nominals", em SIM.SA.NOTAS): nos temas em -ā, algumas
   formas se afastam do padrão, muitas com um -y- no meio; a maioria dos temas em -ī e -ū é feminina; os adjetivos em -a fazem o feminino em -ā ou em -ī.
   A regra por modelo (senā para -ā, nadī para -ī) é MEDIDA contra as outras palavras (SIM.sa.placarDecl); os placares do texto são calculados na hora.
   Exemplos, exercícios e chefão saem da base comum SIM.saTemaDecl (assets/sims/sanscrito/decl2.js), com estas palavras. */
F.registrar("sanscrito/SG06", {
  retoma: ["SG04", "SG05"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, CS = SA.CASOS, dv = Z.dv, NUM = Z.NUM;
    const LEMAS = SA.DECL.filter((x) => x.gen === "f" && (x.tema === "ā" || x.tema === "ī")).map((x) => x.iast), B = SIM.saTemaDecl(F, D, { lemas: LEMAS }), { f1, fm } = B;
    const sena = Z.lema("senā"), nadi = Z.lema("nadī"), deva = Z.lema("deva"), AS = B.DL.filter((x) => x.tema === "ā"), IS = B.DL.filter((x) => x.tema === "ī");
    const pa = B.placares.find((x) => x.tipo === "ā|f"), pi = B.placares.find((x) => x.tipo === "ī|f");
    const fimDe = (L, c, k) => B.fim(L, f1(L, c, k).iast), iguaisFim = ["dat", "abl", "gen", "loc"].filter((c) => f1(sena, c, 0).iast.slice(-2) === f1(nadi, c, 0).iast.slice(-2));
    const comY = CS.filter((c) => /y/.test(fimDe(sena, c.id, 0))).map((c) => c.pt);
    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · As tabelas do feminino</div>
        <div class="q">${dv(deva.d)} <i>deva</i> é "deus"; ${dv(Z.lema("devī").d)} <i>devī</i> é "deusa". O genitivo de <i>deva</i> é ${fm(deva, "gen", 0)}. O de <i>devī</i> não é "devīsya": é ${fm(Z.lema("devī"), "gen", 0)}. E o de ${dv(sena.d)} <i>senā</i> (exército), outro feminino, é ${fm(sena, "gen", 0)}. Por que os femininos não aceitam as terminações de <i>deva</i>, e o que as duas tabelas femininas têm em comum?</div>
        <p>Os temas em <b>-ā</b> e em <b>-ī</b> são os dois grandes tipos de substantivo feminino. Cada um tem a sua tabela, com palavra-modelo própria: <i>senā</i> e <i>nadī</i> (rio). Elas diferem da de <i>deva</i> sobretudo no singular, e se parecem muito entre si: quem aprende uma tem meio caminho andado na outra. É também nessas duas tabelas que os adjetivos em -a vão buscar o feminino.</p></div>
        ${F.chute({ q: "O genitivo singular de senā (exército) é senāyāḥ. Qual é o ablativo singular?", ops: ["senāt, como devāt.", "senāyāḥ: igual ao genitivo.", "senāyai."], certa: 1, exp: `senāyāḥ. Nos femininos em -ā e em -ī, o ablativo e o genitivo do singular são sempre a mesma forma (em nadī: ${f1(nadi, "abl", 0).iast}). Em deva eles são diferentes: devāt e devasya.` })}`),

      F.secao("laboratorio", "Laboratório: as tabelas", R`<p>As tabelas das ${B.DL.length} palavras deste tema. Compare uma em -ā com uma em -ī, casa por casa.</p><div id="lab-tab"></div>`),

      F.secao("a-longo", "Temas em -ā", R`
        <p>Com exemplos primeiro. De <i>senā</i>: sujeito ${fm(sena, "nom", 0)}, objeto ${fm(sena, "acc", 0)}, "com o exército" ${fm(sena, "ins", 0)}, "do exército" ${fm(sena, "gen", 0)}, "no exército" ${fm(sena, "loc", 0)}. O nominativo não tem <i>-ḥ</i>, e em quase todas as outras formas do singular aparece um <i>y</i>.</p>
        ${F.demo("Regra 1: a tabela de senā", R`<p><b>Regra.</b> Os femininos em -ā seguem a tabela de <i>senā</i> (entre parênteses, a mesma casa de <i>deva</i>, para comparar):</p>${B.tabela("senā", "deva")}
          <p><b>O que observar.</b> A fonte resume: algumas formas se afastam do padrão, e em muitas delas aparece um <i>-y-</i> no meio. No singular, isso acontece em: ${comY.join(", ")}. No plural: ${fm(sena, "ins", 2)}, ${fm(sena, "gen", 2)}, ${fm(sena, "loc", 2)} (com <i>-su</i>, e não <i>-ṣu</i>, porque a vogal anterior é <i>ā</i>).</p>
          <p><b>Quanto a regra vale.</b> Postas nas outras ${pa.palavras} palavras em -ā do dicionário (${AS.filter((x) => x !== sena).map((x) => `<i>${x.iast}</i>`).join(", ")}), as terminações de <i>senā</i> acertam <b>${pa.ok} de ${pa.n}</b> casas.</p>`)}
        ${F.formula(R`\text{-ā}\ (\text{nom.}) \quad \text{-ām}\ (\text{acu.}) \quad \text{-ayā}\ (\text{ins.}) \quad \text{-āyai}\ (\text{dat.}) \quad \text{-āyāḥ}\ (\text{abl., gen.}) \quad \text{-āyām}\ (\text{loc.}) \quad \text{-e}\ (\text{voc.})`, "Feminino em -ā, singular")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Pôr <i>-ḥ</i> no nominativo</b>: é ${fm(sena, "nom", 0)}, sem nada. Um <i>-āḥ</i> final, nesta tabela, é plural (${fm(sena, "nom", 2)}) ou é genitivo ou ablativo singular com um <i>y</i> antes (${fm(sena, "gen", 0)}). (2) <b>Confundir o vocativo com um locativo de -a</b>: ${fm(sena, "voc", 0)} é "ó exército!"; ${fm(deva, "loc", 0)} é "no deus". O mesmo <i>-e</i>, dois tipos diferentes: o gênero da palavra resolve. (3) <b>Ler o nominativo dual como locativo</b>: ${fm(sena, "nom", 1)} é dual.</p>`)}`),

      F.secao("i-longo", "Temas em -ī", R`
        <p>Com exemplos primeiro. De <i>nadī</i>: ${fm(nadi, "nom", 0)}, ${fm(nadi, "acc", 0)}, ${fm(nadi, "ins", 0)}, ${fm(nadi, "gen", 0)}, ${fm(nadi, "loc", 0)}. Antes de terminação que começa por vogal, o <i>ī</i> vira <i>y</i>: é a regra do encontro de vogais (${F.ret("sanscrito/SG02")}) funcionando dentro da palavra.</p>
        ${F.demo("Regra 2: a tabela de nadī", R`<p><b>Regra.</b> Os femininos em -ī seguem a tabela de <i>nadī</i> (entre parênteses, <i>senā</i>):</p>${B.tabela("nadī", "senā")}
          <p><b>O que observar.</b> A fonte diz que a maioria dos temas em -ī e em -ū é feminina. O nominativo é o tema puro, ${fm(nadi, "nom", 0)}; o vocativo encurta a vogal, ${fm(nadi, "voc", 0)}.</p>
          <p><b>Quanto a regra vale.</b> Em <i>devī</i>, as terminações de <i>nadī</i> acertam <b>${pi.ok} de ${pi.n}</b> casas. O dicionário dá para <i>devī</i> também algumas formas védicas, que aparecem na tabela do laboratório com a marca.</p>`)}
        ${F.demo("Regra 3: o que as duas tabelas têm em comum", R`<p><b>Regra.</b> No singular, os femininos em -ā e em -ī terminam igual em quatro casos:</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>caso</th><th>senā</th><th>nadī</th><th>deva (para comparar)</th></tr>${["dat", "abl", "gen", "loc"].map((c) => `<tr><th>${Z.caso(c).pt}</th><td>${fm(sena, c, 0)}</td><td>${fm(nadi, c, 0)}</td><td>${fm(deva, c, 0)}</td></tr>`).join("")}</table></div>
          <p><b>Em resumo:</b> dativo em <i>-ai</i>, ablativo e genitivo em <i>-āḥ</i> (iguais entre si), locativo em <i>-ām</i>. Esses três finais são a assinatura do feminino: quando aparecem no fim de uma palavra, vale desconfiar de um tema em -ā ou em -ī.</p>
          <p><b>No plural</b> as duas também andam juntas: ${fm(sena, "acc", 2)} e ${fm(nadi, "acc", 2)} no acusativo; ${fm(sena, "gen", 2)} e ${fm(nadi, "gen", 2)} no genitivo.</p>`)}
        ${F.formula(R`\text{feminino, singular:} \quad \text{dat. } \text{-ai} \qquad \text{abl.} = \text{gen. } \text{-āḥ} \qquad \text{loc. } \text{-ām}`, "A assinatura do feminino")}
        ${F.caixa("fisico", R`<p>Diante de uma forma: "termina em <i>-ai</i>, <i>-āḥ</i> ou <i>-ām</i> com um <i>y</i> antes?" → provavelmente feminino singular. "O <i>y</i> vem depois de consoante (<i>nady-</i>) ou depois de <i>ā</i> (<i>senāy-</i>)?" → tema em -ī ou em -ā. Depois é só devolver a vogal do tema e procurar no dicionário: <i>nadyāḥ</i> → <i>nadī</i>; <i>senāyāḥ</i> → <i>senā</i>.</p>`, "Pense como linguista")}
        <div class="figura">${B.mapa("nadī")}</div>`),

      F.secao("laboratorio2", "Laboratório: monte a forma", R`<p>Raiz mais a terminação da palavra-modelo, comparada com o dicionário.</p><div id="lab-mon"></div>`),

      F.secao("treino", "Treino", R`<p>Primeiro reconhecer, depois escrever.</p><div id="lab-que"></div><div id="lab-esc"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança é o mesmo dos temas em -a: declinar, dar a forma de uma casa, achar o tema. O que costuma derrubar é a mistura das tabelas: dar a um feminino o genitivo em <i>-sya</i>, ou o instrumental em <i>-ena</i>. Vale treinar as três tabelas lado a lado (<i>deva</i>, <i>senā</i>, <i>nadī</i>), linha por linha.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p>Os adjetivos em -a (${F.ret("sanscrito/SG05")}) só têm masculino e neutro nessa forma; a fonte diz que o feminino deles é formado em <b>-ā</b> ou, menos vezes, em <b>-ī</b>. Ou seja: um adjetivo que acompanha um substantivo feminino segue uma das duas tabelas deste tema, e concorda com ele em caso e número. Os outros tipos de tema, inclusive os femininos em -i (como <i>mati</i>), ficam para o ${F.ret("sanscrito/SG07")}.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", B.exs.join("") + B.chefao),
    ].join("");
  },
  montar(F) {
    const lemas = SIM.SA.DECL.filter((x) => x.gen === "f" && (x.tema === "ā" || x.tema === "ī")).map((x) => x.iast);
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("A tabela de uma palavra: oito casos, três números", "lab-tab"); SIM.saDeclTabela(document.getElementById("lab-tab"), F, { lemas });
    e = document.getElementById("lab-mon"); e.outerHTML = F.lab("Tema + terminação: monte a forma e confira", "lab-mon"); SIM.saDeclMonta(document.getElementById("lab-mon"), F, { lemas, inicio: "kanyā" });
    e = document.getElementById("lab-que"); e.outerHTML = F.lab("Que caso é este? Reconheça a forma", "lab-que"); SIM.saQueCaso(document.getElementById("lab-que"), F, { lemas });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a forma pedida", "lab-esc"); SIM.saEscreveForma(document.getElementById("lab-esc"), F, { lemas });
  },
});
