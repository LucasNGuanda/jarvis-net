/* Sânscrito SG07 · Outros temas nominais (-i, -u, -ṛ, -an, -as, consoante).
   Nada de memória: as formas são as das tabelas de declinação dos verbetes do Wiktionary em inglês (SIM.SA.DECL). As frases sobre cada tipo são da Wikipedia
   em inglês, "Sanskrit nominals" (SIM.SA.NOTAS.nom_*): nos temas em -i a vogal ganha guṇa em alguns casos e um -n- entra em outros, sobretudo no neutro;
   -i e -u são tão parecidos que se agrupam; os temas em -ṛ são nomes de agente e de parentesco; os temas em consoante podem ter até três formas de tema
   (forte, média, fraca), que não se preveem a partir do nominativo, e as terminações são regulares.
   A regra por modelo é MEDIDA tipo a tipo (SIM.sa.placarDecl) e o texto mostra o placar, inclusive onde ela NÃO funciona (temas em -an).
   Exemplos, exercícios e chefão saem da base comum SIM.saTemaDecl, com estas palavras. A análise das palavras marcadas nas frases da fonte desfaz o sandhi
   do final e o encontro de vogais (y, v) antes de consultar a tabela, e lista todas as casas possíveis. */
F.registrar("sanscrito/SG07", {
  retoma: ["SG04", "SG05", "SG06"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, CS = SA.CASOS, dv = Z.dv, NUM = Z.NUM;
    const LEMAS = SA.DECL.filter((x) => x.tema !== "a" && !(x.gen === "f" && (x.tema === "ā" || x.tema === "ī"))).map((x) => x.iast), B = SIM.saTemaDecl(F, D, { lemas: LEMAS }), { f1, fm } = B;
    const L = (w) => Z.lema(w), deva = L("deva"), agni = L("agni"), mati = L("mati"), guru = L("guru"), pitr = L("pitṛ"), rajan = L("rājan"), atman = L("ātman"), karman = L("karman"), manas = L("manas"), vac = L("vāc"), bhag = L("bhagavat"), vari = L("vāri"), madhu = L("madhu");
    const pl = (t) => B.placares.find((x) => x.tipo === t), pIm = pl("i|m"), pIf = pl("i|f"), pAnM = pl("an|m"), pAnN = pl("an|n"), pAs = pl("as|n");
    const linha = (ws, casas) => `<div style="overflow:auto"><table class="tb"><tr><th>casa</th>${ws.map((w) => `<th>${w.iast}</th>`).join("")}</tr>${casas.map(([c, k]) => `<tr><th>${Z.caso(c).pt} ${NUM[k][1].slice(0, 4)}.</th>${ws.map((w) => `<td>${Z.forma(w, c, k).map((f) => `${dv(f.d)} <b>${f.iast}</b>`).join(" · ")}</td>`).join("")}</tr>`).join("")}</table></div>`;
    const SING = CS.map((c) => [c.id, 0]), M = Z.marcadas(LEMAS);
    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · As outras tabelas</div>
        <div class="q">A primeira palavra do verso II.47 da Bhagavad Gita é ${dv("कर्मण्य्")} <i>karmaṇy</i>. No dicionário, a palavra é ${dv(karman.d)} <i>karman</i> (ação). Não é tema em -a, nem em -ā, nem em -ī: termina em consoante. E o rei, ${dv(rajan.d)} <i>rājan</i>, faz o instrumental ${fm(rajan, "ins", 0)}, onde o <i>a</i> do tema sumiu. Quantas tabelas mais é preciso conhecer para ler um verso, e o que se pode aproveitar das que já se sabe?</div>
        <p>Além dos temas em -a, -ā e -ī, há os temas em <b>-i</b> e <b>-u</b>, em <b>-ṛ</b> e em <b>consoante</b> (-an, -as, -at e outros). A boa notícia: as terminações de base são quase sempre as mesmas (<i>-ā</i> no instrumental, <i>-e</i> no dativo, <i>-aḥ</i> no genitivo, <i>-i</i> no locativo, <i>-bhiḥ</i>, <i>-bhyaḥ</i>, <i>-su</i> no plural). O que muda é o que acontece com o fim do <b>tema</b> quando a terminação encosta nele. Este tema percorre os tipos um a um, com a tabela de uma palavra de cada.</p></div>
        ${F.chute({ q: "O instrumental singular de rājan (rei) é rājñā. O de ātman (alma), que também é masculino em -an, é:", ops: ["ātmñā, pelo mesmo molde.", "ātmanā: aqui o a do tema fica.", "ātmena, como devena."], certa: 1, exp: `ātmanā. Nos temas em -an, a regra "copiar o modelo" falha: pondo as terminações de rājan em ātman, só ${pAnM.ok} de ${pAnM.n} casas saem como no dicionário. Os temas em consoante têm formas fortes e fracas do tema, e a fonte avisa que elas não se preveem a partir do nominativo.` })}`),

      F.secao("laboratorio", "Laboratório: as tabelas", R`<p>As ${B.DL.length} palavras deste tema, de todos os tipos. Abra uma de cada tipo e compare.</p><div id="lab-tab"></div>`),

      F.secao("i-u", "Temas em -i e em -u", R`
        <p>Com exemplos primeiro. ${dv(agni.d)} <i>agni</i> (${agni.pt}): ${fm(agni, "nom", 0)}, ${fm(agni, "acc", 0)}, ${fm(agni, "ins", 0)}, ${fm(agni, "dat", 0)}, ${fm(agni, "gen", 0)}, ${fm(agni, "loc", 0)}. ${dv(guru.d)} <i>guru</i> (${guru.pt}): ${fm(guru, "nom", 0)}, ${fm(guru, "acc", 0)}, ${fm(guru, "ins", 0)}, ${fm(guru, "dat", 0)}, ${fm(guru, "gen", 0)}, ${fm(guru, "loc", 0)}. Troque <i>i</i> por <i>u</i>, <i>e</i> por <i>o</i>, <i>ay</i> por <i>av</i>, e uma tabela vira a outra.</p>
        ${F.demo("Regra 1: -i e -u andam juntos", R`<p><b>Regra.</b> A fonte diz que as declinações em -i e em -u são tão parecidas que se agrupam, e que as terminações ficam mais perto do conjunto básico do que nos temas em -a. Em alguns casos a vogal do tema sobe para o grau guṇa (<i>i</i> → <i>e</i>, <i>ay</i>; <i>u</i> → <i>o</i>, <i>av</i>); em outros, entra um <i>-n-</i> entre o tema e a terminação.</p>
          ${linha([agni, guru], SING.concat([["nom", 2], ["gen", 2], ["loc", 2]]))}
          <p><b>O que observar.</b> Guṇa: no dativo (${f1(agni, "dat", 0).iast}, ${f1(guru, "dat", 0).iast}), no genitivo e ablativo (${f1(agni, "gen", 0).iast}, ${f1(guru, "gen", 0).iast}), no vocativo (${f1(agni, "voc", 0).iast}, ${f1(guru, "voc", 0).iast}) e no nominativo plural (${f1(agni, "nom", 2).iast}, ${f1(guru, "nom", 2).iast}). O <i>-n-</i>: no instrumental (${f1(agni, "ins", 0).iast}) e no genitivo plural (${f1(agni, "gen", 2).iast}). Em <i>guru</i> esse <i>n</i> aparece como <i>ṇ</i> (${f1(guru, "ins", 0).iast}, ${f1(guru, "gen", 2).iast}), por causa do <i>r</i> (${F.ret("sanscrito/SG05")}).</p>
          <p><b>Quanto a regra vale.</b> As terminações de <i>agni</i> postas em <i>ṛṣi</i>: ${pIm.ok} de ${pIm.n} casas (com a troca de <i>n</i> por <i>ṇ</i>; sem ela, ${pIm.semNati}).</p>`)}
        ${F.demo("Regra 2: o feminino e o neutro em -i e -u", R`<p><b>Feminino.</b> Segue o masculino, com duas diferenças: o instrumental sem <i>-n-</i> (${fm(mati, "ins", 0)}) e o acusativo plural em <i>-ḥ</i> (${fm(mati, "acc", 2)}). Além disso, em quatro casas do singular o dicionário aceita também os finais do feminino em -ī (${F.ret("sanscrito/SG06")}): ${["dat", "abl", "loc"].map((c) => Z.forma(mati, c, 0).map((f) => `<i>${f.iast}</i>`).join(" ou ")).join("; ")}. Medida: as terminações de <i>mati</i> acertam ${pIf.ok} de ${pIf.n} casas em <i>bhakti</i>, <i>śānti</i> e <i>oṣadhi</i>.</p>
          <p><b>Neutro.</b> Como em todo neutro, nominativo, acusativo e vocativo são iguais; e a fonte diz que nos outros casos entra um <i>-n-</i> sempre que duas vogais se encontrariam:</p>
          ${linha([vari, madhu], [["nom", 0], ["ins", 0], ["dat", 0], ["gen", 0], ["loc", 0], ["nom", 2]])}`)}
        ${F.formula(R`i \to e,\ ay \qquad u \to o,\ av \qquad \text{(guṇa: dativo, ablativo, genitivo, vocativo sing.; nominativo pl.)}`, "O que acontece com a vogal do tema")}`),

      F.secao("r", "Temas em -ṛ", R`
        <p>Com exemplos primeiro. ${dv(pitr.d)} <i>pitṛ</i> (${pitr.pt}): ${fm(pitr, "nom", 0)}, ${fm(pitr, "acc", 0)}, ${fm(pitr, "ins", 0)}, ${fm(pitr, "gen", 0)}, ${fm(pitr, "loc", 0)}. O nominativo não tem nem o <i>ṛ</i> nem terminação.</p>
        ${F.demo("Regra 3: pai e mãe", R`<p><b>Regra.</b> A fonte diz que os temas em -ṛ são, na maioria, nomes de agente, e incluem os nomes de parentesco, como <i>pitṛ</i> e <i>mātṛ</i>.</p>
          ${linha([pitr, L("mātṛ")], SING.concat([["nom", 2], ["acc", 2], ["gen", 2]]))}
          <p><b>O que observar.</b> O tema aparece de três jeitos: <i>pitar-</i> (acusativo, locativo, nominativo plural), <i>pitr-</i> antes de vogal (instrumental, dativo) e <i>pitṛ-</i> antes de consoante (${f1(pitr, "ins", 2).iast}). O genitivo e o ablativo singular têm um final próprio, <i>-uḥ</i>. O feminino só difere no acusativo plural: ${f1(pitr, "acc", 2).iast} e ${f1(L("mātṛ"), "acc", 2).iast}.</p>`)}`),

      F.secao("consoante", "Temas em consoante", R`
        <p>Com exemplos primeiro. ${dv(rajan.d)} <i>rājan</i> (${rajan.pt}): ${fm(rajan, "nom", 0)}, ${fm(rajan, "acc", 0)}, ${fm(rajan, "ins", 0)}, ${fm(rajan, "ins", 2)}. Quatro formas, três jeitos de escrever o tema: <i>rājān-</i>, <i>rājñ-</i>, <i>rāja-</i>.</p>
        ${F.demo("Regra 4: tema forte, médio e fraco", R`<p><b>Regra.</b> Segundo a fonte, um nome de tema em consoante pode ter até <b>três formas do tema</b>, além de duas formas especiais (o nominativo singular masculino e feminino, alongado; e o nominativo e acusativo plural neutro, alongado ou nasalizado):</p>
          <ul><li><b>forte</b>: no acusativo singular, no nominativo e acusativo dual e no nominativo plural (masculino e feminino);</li><li><b>médio</b>: nos casos cuja terminação começa por consoante, e no nominativo e acusativo singular neutro;</li><li><b>fraco</b>: em todo o resto.</li></ul>
          <p>As terminações são regulares; o que varia é o tema. E a fonte avisa: quais temas uma palavra tem não se prevê pelo nominativo nem pela forma de dicionário.</p>
          ${linha([rajan, atman, bhag], [["nom", 0], ["acc", 0], ["nom", 2], ["ins", 0], ["gen", 0], ["loc", 0], ["ins", 2], ["loc", 2]])}
          <p><b>O que a medida mostra.</b> <i>rājan</i> e <i>ātman</i> são do mesmo tipo, mas no tema fraco <i>rājan</i> perde o <i>a</i> (<i>rājñ-</i>) e <i>ātman</i> não (<i>ātman-</i>). Copiando as terminações de <i>rājan</i> em <i>ātman</i>, só <b>${pAnM.ok} de ${pAnM.n}</b> casas saem como no dicionário; nos neutros, de <i>karman</i> para <i>nāman</i>, <b>${pAnN.ok} de ${pAnN.n}</b>. Aqui não há atalho: cada palavra desse tipo se confere na tabela dela.</p>`)}
        ${F.formula(R`\text{forte: acu. sing., nom. e acu. dual, nom. pl.} \qquad \text{médio: antes de consoante} \qquad \text{fraco: o resto}`, "Os três temas (masculino e feminino em consoante)")}
        ${F.demo("Regra 5: os neutros em -as e em -an", R`<p><b>Temas em -as</b> (${dv(manas.d)} <i>manas</i>, ${manas.pt}). O nominativo e o acusativo singular são o tema, com o <i>s</i> virado em visarga: ${fm(manas, "nom", 0)}. Antes de vogal o <i>s</i> fica: ${fm(manas, "ins", 0)}, ${fm(manas, "gen", 0)}, ${fm(manas, "loc", 0)}. Antes de <i>bh</i>, que é sonoro, <i>-as</i> vira <i>-o</i>, pela mesma regra do encontro de palavras (${F.ret("sanscrito/SG03")}): ${fm(manas, "ins", 2)}. Plural: ${fm(manas, "nom", 2)}. As terminações de <i>manas</i> acertam ${pAs.ok} de ${pAs.n} casas em <i>tapas</i> e <i>namas</i>.</p>
          <p><b>Temas neutros em -an</b> (${dv(karman.d)} <i>karman</i>). O nominativo e o acusativo singular perdem o <i>n</i>: ${fm(karman, "nom", 0)}. As outras formas: ${fm(karman, "ins", 0)}, ${fm(karman, "gen", 0)}, ${fm(karman, "loc", 0)}, plural ${fm(karman, "nom", 2)}.</p>
          <p><b>Tema em consoante simples</b> (${dv(vac.d)} <i>vāc</i>, ${vac.pt}). O final muda conforme o que vem depois, como entre duas palavras: ${fm(vac, "nom", 0)} (antes de pausa), ${fm(vac, "ins", 0)} (antes de vogal), ${fm(vac, "ins", 2)} (antes de sonora), ${fm(vac, "loc", 2)}.</p>`)}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Procurar no dicionário o nominativo</b>: <i>rājā</i>, <i>pitā</i>, <i>ātmā</i>, <i>karma</i>, <i>bhagavān</i> não são os verbetes; os verbetes são os temas, <i>rājan</i>, <i>pitṛ</i>, <i>ātman</i>, <i>karman</i>, <i>bhagavat</i>. (2) <b>Tratar todo <i>-aḥ</i> como nominativo</b>: nos temas em consoante, <i>-aḥ</i> é sobretudo genitivo e ablativo singular (${f1(manas, "gen", 0).iast}, ${f1(rajan, "gen", 0).iast}) e também nominativo ou acusativo plural (${f1(rajan, "acc", 2).iast}). (3) <b>Tratar todo <i>-i</i> final como tema em -i</b>: <i>manasi</i>, <i>karmaṇi</i>, <i>pitari</i> são locativos.</p>`)}
        ${F.caixa("fisico", R`<p>Para reconhecer o tipo de uma palavra desconhecida, o que mais ajuda é o par <b>nominativo + genitivo singular</b>: ${[agni, guru, pitr, rajan, manas].map((w) => `<i>${f1(w, "nom", 0).iast}</i>, <i>${f1(w, "gen", 0).iast}</i>`).join("; ")}. Com eles se vê a vogal ou a consoante do tema e se o tema muda. Depois, a pergunta de sempre: "a terminação começa por vogal ou por consoante?", porque é isso que decide a forma do tema.</p>`, "Pense como linguista")}
        <div class="figura">${B.mapa("rājan")}</div>`),

      F.secao("laboratorio2", "Laboratório: onde a regra do modelo funciona e onde falha", R`<p>O laboratório monta a forma copiando a palavra-modelo do tipo e compara com o dicionário. Experimente <i>ṛṣi</i> (funciona) e depois <i>ātman</i> ou <i>nāman</i> (falha em várias casas).</p><div id="lab-mon"></div>`),

      F.secao("texto", "No texto", R`
        <p>As palavras marcadas nas frases que o dicionário cita, para as palavras deste tema. A primeira coisa que o laboratório faz é desfazer o sandhi.</p>
        <div id="lab-ver"></div>
        <p>Entre elas está o começo do verso II.47 da Gita: <i>karmaṇy</i> é <i>karmaṇi</i> com o <i>i</i> virado em <i>y</i> antes de vogal (${F.ret("sanscrito/SG02")}), e <i>karmaṇi</i> é o <b>locativo singular</b> de <i>karman</i> (ou o dual do nominativo e do acusativo: a tabela não decide; a frase, sim).</p>
        <div id="lab-que"></div><div id="lab-esc"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: dá-se uma forma e pede-se tema, tipo, caso e número; ou dá-se o tema e pede-se uma casa. Nos temas em consoante, o que se cobra é saber onde entra o tema forte e onde o fraco. O treino que rende: uma palavra por tipo, de cor (<i>agni</i>, <i>guru</i>, <i>pitṛ</i>, <i>rājan</i>, <i>manas</i>), e depois comparar toda palavra nova com a do tipo dela.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p>Com este tema, o site tem a tabela do dicionário para ${SA.DECL.length} substantivos e adjetivos, de todos os tipos principais. Faltam os pronomes, que têm tabelas próprias (${F.ret("sanscrito/SG08")}). A leitura de todas as formas foi conferida contra o dicionário: ${SA.MEDIDA.ok} de ${SA.MEDIDA.total}.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", B.exs.join("") + B.chefao),
    ].join("");
  },
  montar(F) {
    const lemas = SIM.SA.DECL.filter((x) => x.tema !== "a" && !(x.gen === "f" && (x.tema === "ā" || x.tema === "ī"))).map((x) => x.iast);
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("A tabela de uma palavra: oito casos, três números", "lab-tab"); SIM.saDeclTabela(document.getElementById("lab-tab"), F, { lemas });
    e = document.getElementById("lab-mon"); e.outerHTML = F.lab("Tema + terminação: monte a forma e confira", "lab-mon"); SIM.saDeclMonta(document.getElementById("lab-mon"), F, { lemas, inicio: "ṛṣi" });
    e = document.getElementById("lab-ver"); e.outerHTML = F.lab("No verso: que caso é a palavra marcada?", "lab-ver"); SIM.saCasoVerso(document.getElementById("lab-ver"), F, { lemas });
    e = document.getElementById("lab-que"); e.outerHTML = F.lab("Que caso é este? Reconheça a forma", "lab-que"); SIM.saQueCaso(document.getElementById("lab-que"), F, { lemas });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a forma pedida", "lab-esc"); SIM.saEscreveForma(document.getElementById("lab-esc"), F, { lemas });
  },
});
