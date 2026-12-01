/* Sânscrito SG03 · Sandhi consonantal e visarga.
   Nada de memória: as formas vêm das 14 tabelas "Sandhi forms of ..." do apêndice de sandhi do Wiktionary em inglês (Appendix:Sanskrit sandhi), guardadas com
   trecho em tools/sanscrito/dadosS.json (sandhi_consoante) → SIM.SA.SANDHI_C (GERADO por tools/sanscrito/gera-sanscrito.py). As frases de regra (s e r finais:
   visarga antes de pausa; ś, ṣ, s antes de surda palatal, cerebral, dental; visarga antes de k, kh, p, ph; r antes de som sonoro; -as → -o ou -a; -ās → -ā;
   r antes de r cai e alonga; sas e eṣas perdem o s antes de consoante) são as do parágrafo "Rules for final s and r" do mesmo apêndice. O m final:
   Whitney, Sanskrit Grammar, §213 (Wikisource). O gerador confere a leitura de cada forma, que nenhum som cai em duas linhas da mesma tabela e que os
   exemplos de Whitney, §135 (-aḥ + a), saem da tabela de -as. A regra do site (SIM.sa.finalAntes) é a própria tabela, estendida às palavras de mesmo
   final; SIM.sa.placarFinal() confere na hora que ela devolve todas as células.
   Os pares de palavras dos exemplos e exercícios são montados pelo site (não são frases de texto), e isso é dito na tela. A análise dos versos
   (Bhagavad Gita II.47 e IV.8, citados no Wiktionary) só lista o que as tabelas permitem, sem afirmar qual palavra é. */
F.registrar("sanscrito/SG03", {
  retoma: ["SG01", "SG02"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, TS = SA.SANDHI_C, P = SA.PALAVRAS, esc = F.escolha, dv = Z.dv, NT = Z.NOME_T;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr)), cart = (t, s, o) => Z.cartao(t, s, D, o), tab = (id) => TS.find((t) => t.id === id);
    const pf = Z.placarFinal();
    /* palavras para a segunda posição, pelo som inicial (são as palavras de exemplo da aba Alfabeto) */
    const porSom = {}; P.forEach((w) => { const s = Z.somIni(w.iast); (porSom[s] = porSom[s] || []).push(w); });
    const seg = (sons, p, i = 0) => { const ok = sons.filter((s) => porSom[s]); const s = pg(ok, p, i); return pg(porSom[s], p, 0); };
    const figSoma = (a, b, res) => Z.casas([Z.deva(a), "+", Z.deva(b), "=", res === null ? "?" : Z.deva(res)], D, { leit: [a, "", b, "", res === null ? "?" : res], marca: [4] });
    const forma = (id, som) => Z.finalAntes(tab(id).base.iast, som).forma, fm = (id, som) => { const f = forma(id, som); return `${dv(Z.deva(f))} <b>${f}</b>`; };
    const linhaT = (t) => t.linhas.map((l) => `<tr><td>${l.pt}${Object.keys(l.muda).length ? ` <small>(${Object.entries(l.muda).map(([k, v]) => (v === "'" ? "o a seguinte some" : `${k} seguinte vira ${v}`)).join("; ")})</small>` : ""}</td><td>${l.formas.map((f) => `${dv(f.d)} <b>${f.iast}</b>${f.nota ? ` <small>(${f.nota})</small>` : ""}`).join(" · ")}</td></tr>`).join("");
    const tabela = (id) => `<div style="overflow:auto"><table class="tb"><tr><th>antes de</th><th>${tab(id).base.iast} vira</th></tr>${linhaT(tab(id))}</table></div>`;
    /* exercício de juntar: primeira palavra de uma tabela, segunda começando por um dos sons dados */
    const junta = (n, nivel, ids, sons, d1, d2, extra) => F.exercicio({ n, nivel, gerar: (p) => { const id = pg(ids, p, 0), t = tab(id), a = t.base.iast, w = seg(sons, p, 0), b = w.iast, r = Z.juntaC(a, b), er = t.linhas.map((l) => l.formas[0].iast + " " + b).concat([a + " " + b, r.a + " " + b, t.linhas[0].formas[0].iast + " " + r.b]).filter((x) => x !== r.res);
      return { enun: R`<p>Junte ${dv(Z.deva(a))} (<i>${a}</i>) com ${dv(Z.deva(b))} (<i>${b}</i>, ${w.pt}). Como fica?</p>`, fig: figSoma(a, b, null), ...Z.alts(r.res, er, p), resp: r.res,
        dicas: [R`<p>${d1} A segunda palavra começa por <i>${r.som}</i>.</p>`, R`<p>${d2}</p>`], sol: R`<p>${Z.explFinal(t, t.linhas[r.linha], r.som)} Resultado: <b>${r.res}</b>, escrito ${dv(Z.deva(r.res))}.${extra ? " " + extra : ""} (O par de palavras foi montado pelo site, só para treinar o encontro.)</p>` }; } });
    const sonoras = ["g", "gh", "j", "d", "dh", "b", "bh", "m", "n", "y", "r", "l", "v", "h"], vogNaoA = ["ā", "i", "ī", "u", "ū", "ṛ", "e", "ai", "o", "au"], todasVog = ["a"].concat(vogNaoA);

    const exemplos = F.exemplo({ titulo: "Finais em s, m e t, passo a passo", casos: [
      { nome: "Uma palavra em -as antes de três começos", gerar: (p) => { const t = tab("indras"), a = t.base.iast, w1 = seg(sonoras, p, 0), w2 = seg(["c", "ch"], p, 0), w3 = seg(vogNaoA, p, 2), rs = [w1, w2, w3].map((w) => Z.juntaC(a, w.iast));
        return { enun: R`<p>Como fica ${dv(t.base.d)} (<i>${a}</i>) antes de ${[w1, w2, w3].map((w) => `<i>${w.iast}</i>`).join(", de ")}?</p>`, fig: Z.casas([t.base.d, "+", "?"], D, { leit: [a, "", "três começos"] }),
          passos: [R`<p>(i) O final é <b>-as</b>. Tudo depende do primeiro som da palavra seguinte: sonoro ou surdo? vogal ou consoante?</p>`,
            R`<p>(ii) <i>${w1.iast}</i> começa por <i>${rs[0].som}</i>, consoante sonora. Diante de sonora, <b>-as</b> vira <b>-o</b>: <b>${rs[0].res}</b> (${dv(Z.deva(rs[0].res))}).</p>`,
            R`<p>(iii) <i>${w2.iast}</i> começa por <i>${rs[1].som}</i>, surda palatal. O <i>s</i> se acomoda ao lugar da boca dela e vira <i>ś</i>: <b>${rs[1].res}</b> (${dv(Z.deva(rs[1].res))}).</p>`,
            R`<p>(iv) <i>${w3.iast}</i> começa por <i>${rs[2].som}</i>, vogal que não é <i>a</i>. O <i>s</i> cai, e as duas vogais ficam lado a lado: <b>${rs[2].res}</b> (${dv(Z.deva(rs[2].res))}).</p>`,
            R`<p>(v) No fim da frase, antes de pausa, a mesma palavra seria <b>${forma("indras", "pausa")}</b>, com o visarga. Quatro formas, uma palavra só.</p>`], resp: rs.map((r) => r.res).join("; ") }; } },
      { nome: "Final em m e em n", gerar: (p) => { const m = tab("devam").base.iast, n = tab(pg(["bhavān", "trīn"], p, 0)).base.iast, w1 = seg(["g", "t", "s", "y", "c", "r", "v"], p, 0), w2 = seg(["a", "i", "u", "p", "b", "m"], p, 0), w3 = seg(["c", "ch", "t", "th"], p, 0), r1 = Z.juntaC(m, w1.iast), r2 = Z.juntaC(m, w2.iast), r3 = Z.juntaC(n, w3.iast);
        return { enun: R`<p>(a) Como fica <i>${m}</i> antes de <i>${w1.iast}</i> e antes de <i>${w2.iast}</i>? (b) E <i>${n}</i> antes de <i>${w3.iast}</i>?</p>`, fig: Z.casas([Z.deva(m), Z.deva(n)], D, { leit: [m, n] }),
          passos: [R`<p>(i) O <b>-m</b> final só se mantém antes de pausa, de vogal e de labial (<i>p, ph, b, bh, m</i>). Antes de qualquer outra consoante vira <b>anusvāra</b>, o ponto em cima.</p>`,
            R`<p>(ii) <i>${w1.iast}</i> começa por <i>${r1.som}</i>: <b>${r1.res}</b> (${dv(Z.deva(r1.res))}).</p>`,
            R`<p>(iii) <i>${w2.iast}</i> começa por <i>${r2.som}</i>: <b>${r2.res}</b> (${dv(Z.deva(r2.res))}). O <i>m</i> ${r2.a.endsWith("m") ? "ficou" : "virou anusvāra"}.</p>`,
            R`<p>(iv) O <b>-n</b> final quase nunca muda. A exceção importante: antes de <i>c, ch, ṭ, ṭh, t, th</i> aparece uma sibilante do lugar da consoante seguinte, e o <i>n</i> vira anusvāra.</p>`,
            R`<p>(v) <i>${w3.iast}</i> começa por <i>${r3.som}</i>: <b>${r3.res}</b> (${dv(Z.deva(r3.res))}).</p>`], resp: `${r1.res}; ${r2.res}; ${r3.res}` }; } },
      { nome: "Final em t", gerar: (p) => { const a = tab("pāt").base.iast, w1 = seg(["g", "d", "b", "bh", "y", "v", "a", "i", "u"], p, 1), w2 = seg(["n", "m"], p, 0), w3 = seg(["c", "j", "ś", "l"], p, 0), rs = [w1, w2, w3].map((w) => Z.juntaC(a, w.iast));
        return { enun: R`<p>Como fica ${dv(tab("pāt").base.d)} (<i>${a}</i>) antes de ${[w1, w2, w3].map((w) => `<i>${w.iast}</i>`).join(", de ")}?</p>`, fig: Z.casas([tab("pāt").base.d, "+", "?"], D, { leit: [a, "", "três começos"] }),
          passos: [R`<p>(i) Um <b>-t</b> final é uma muda surda. Antes de pausa e de consoante surda ele fica como está.</p>`,
            R`<p>(ii) Antes de som sonoro (vogal ou consoante sonora) ele fica sonoro também, <i>d</i>. <i>${w1.iast}</i> começa por <i>${rs[0].som}</i>: <b>${rs[0].res}</b>.</p>`,
            R`<p>(iii) Antes de nasal, vira a nasal do mesmo lugar, <i>n</i>. <i>${w2.iast}</i>: <b>${rs[1].res}</b>.</p>`,
            R`<p>(iv) Antes de palatal, de cerebral e de <i>l</i>, o <i>t</i> se iguala à consoante seguinte. <i>${w3.iast}</i> começa por <i>${rs[2].som}</i>: <b>${rs[2].res}</b>${rs[2].mudou ? " (aqui a segunda palavra também mudou no começo)" : ""}.</p>`,
            R`<p>(v) Em devanágari: ${rs.map((r) => dv(Z.deva(r.res))).join(" · ")}. A ideia é sempre a mesma: o final copia o que puder do som seguinte.</p>`], resp: rs.map((r) => r.res).join("; ") }; } }] });

    const exs = [
      junta(1, "Físico", ["indras"], sonoras, "O final é -as.", "Antes de consoante sonora, -as vira -o."),
      junta(2, "Físico", ["indras"], vogNaoA, "O final é -as.", "Antes de vogal que não seja a, o s cai e fica -a; as vogais não se juntam."),
      junta(3, "Físico", ["indras"], ["a"], "O final é -as.", "Antes de a, -as vira -o e o a seguinte some (avagraha)."),
      junta(4, "Físico", ["uṣās"], sonoras.concat(todasVog), "O final é -ās.", "Antes de qualquer som sonoro (vogal ou consoante), -ās perde o s."),
      junta(5, "Físico", ["agnis"], sonoras.filter((s) => s !== "r").concat(todasVog), "O final é -is (vogal que não é a, mais s).", "Antes de som sonoro, o s vira r."),
      junta(6, "Físico", ["indras", "agnis", "uṣās"], ["c", "ch"], "O final é um s.", "Antes de c ou ch (surdas palatais), o s vira a sibilante palatal, ś."),
      junta(7, "Físico", ["indras", "agnis", "antar"], ["k", "kh", "p", "ph"], "O final é s ou r.", "Antes de k, kh, p, ph, o final vira visarga."),
      junta(8, "Físico", ["devam"], ["g", "c", "t", "d", "n", "y", "r", "v", "s", "ś", "h", "j"], "O final é -m.", "Antes de consoante que não seja labial, o m vira anusvāra (ṃ)."),
      junta(9, "Físico", ["devam"], todasVog.concat(["p", "b", "bh", "m"]), "O final é -m.", "Antes de vogal e de labial, o m não muda."),
      junta(10, "Máximo", ["bhavān", "trīn", "āsan"], ["c", "ch", "t", "th"], "O final é -n.", "Antes de c, ch, t, th entra uma sibilante do lugar da consoante seguinte, e o n vira anusvāra."),
      junta(11, "Físico", ["pāt"], ["g", "d", "dh", "b", "bh", "y", "v", "r"].concat(todasVog), "O final é -t.", "Antes de som sonoro, o t fica sonoro: d."),
      junta(12, "Máximo", ["pāt", "vāk", "anuṣṭup"], ["n", "m"], "O final é uma muda surda.", "Antes de nasal, a muda vira a nasal do mesmo lugar da boca."),
      junta(13, "Máximo", ["pāt"], ["c", "ch", "j", "ś", "l", "h"], "O final é -t.", "O t se iguala à palatal ou ao l seguinte; com ś e h, a segunda palavra também muda."),
      junta(14, "Máximo", ["antar", "agnis"], ["r"], "O final é r (ou um s que viraria r).", "Dois r seguidos não ficam: o primeiro cai e a vogal anterior se alonga."),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const [w, som, certo, er] = pg([["indro", "g", "indras", ["indros", "indrar", "indram", "indrau", "indrās"]], ["agnir", "a", "agnis", ["agnim", "agnin", "agnit", "agnī", "agnes"]], ["uṣā", "g", "uṣās", ["uṣas", "uṣām", "uṣān", "uṣar", "uṣāt"]], ["devaṃ", "g", "devam", ["devan", "devas", "devaṅ", "devat", "devās"]], ["pāc", "c", "pāt", ["pās", "pām", "pān", "pāk", "pār"]], ["indraś", "c", "indras", ["indram", "indrat", "indrak", "indrān", "indraṃ"]]], p, 0), o = Z.origens(w, som).map((x) => x.de); return { enun: R`<p>Num texto aparece <b>${w}</b> (${dv(Z.deva(w))}) antes de uma palavra começada por <i>${som}</i>. Qual destas formas, posta nesse lugar, daria exatamente <i>${w}</i>?</p>`, fig: cart(Z.deva(w), `${w} + ${som}…`), ...Z.alts(certo, er.filter((x) => !o.includes(x)), p), resp: certo,
        dicas: [R`<p>Faça o caminho de volta: que final vira <i>${w.slice(-1)}</i> antes de <i>${som}</i>?</p>`, R`<p>Teste cada alternativa na tabela do final dela.</p>`], sol: R`<p>Antes de <i>${som}</i>, <b>${certo}</b> vira <b>${w}</b>. ${o.length > 1 ? `Pelas tabelas, ${o.join(" e ")} dariam a mesma forma: a ambiguidade só se resolve com o dicionário.` : "Pelas tabelas, é o único final que dá essa forma."}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const w = seg(["g", "d", "b", "t", "k", "p", "m", "n", "r"], p, 0), r = Z.juntaC("sas", w.iast), certo = r.res, a = Z.juntaC("indras", w.iast); return { enun: R`<p>O pronome <i>sas</i> ("ele, esse") vem antes de <i>${w.iast}</i>. Como fica?</p>`, fig: figSoma("sas", w.iast, null), ...Z.alts(certo, ["so " + w.iast, "saḥ " + w.iast, "sas " + w.iast, "sar " + w.iast, "saś " + w.iast, "sā " + w.iast], p), resp: certo,
        dicas: [R`<p><i>sas</i> não segue a tabela comum de -as.</p>`, R`<p>Ele perde o <i>s</i> antes de qualquer consoante.</p>`], sol: R`<p><i>sas</i> (e também <i>eṣas</i>) é exceção: perde o <i>s</i> antes de qualquer consoante. Fica <b>${certo}</b>. Uma palavra comum em -as, no mesmo lugar, daria <i>${a.res}</i>. Só antes de <i>a</i> ele se comporta como as outras (vira <i>${forma("sas", "a")}</i>, e o <i>a</i> seguinte some); antes de pausa é <i>${forma("sas", "pausa")}</i>.</p>` }; } }),
    ];
    const v2 = Z.versoPalavras("Bhag|IV.8"), g2 = SA.FRASES["Bhag|IV.8"], limpa = (h) => h.replace(/<\/?b>/g, ""), v1 = Z.versoPalavras("Bhag|Chapter II.47"), g1 = SA.FRASES["Bhag|Chapter II.47"];
    const an = (L) => L.map((x) => ({ x, a: Z.analisaFinal(x.w, x.som) })).filter((o) => o.a.tipo === "consoante");
    const chefao = F.chefao({ titulo: "Os finais de dois versos da Gita",
      enun: R`<p>Dois versos da Bhagavad Gita, como o dicionário os cita:</p><p style="text-align:center">${dv(limpa(g1.sa.join(" ")))}<br><i>${limpa(g1.iast.join(" "))}</i></p><p style="text-align:center">${dv(limpa(g2.sa.join(" ")))}<br><i>${limpa(g2.iast.join(" "))}</i></p><p>(a) Ache, nos dois versos, todas as palavras que terminam em consoante, em anusvāra ou em visarga. (b) Para cada uma, diga que som vem depois e que final (ou finais) a palavra podia ter antes do sandhi. (c) Há um <i>-o</i> antes de avagraha no primeiro verso: de que final ele pode ter vindo? (d) Em quais casos as tabelas deixam duas possibilidades?</p>`,
      fig: Z.casas(an(v1).concat(an(v2)).slice(0, 5).map((o) => Z.deva(o.x.w)), D),
      dicas: [R`<p>Use o laboratório "No verso": clique em cada palavra. Ou faça à mão, com as tabelas de -as, de -s/-r e de -m.</p>`, R`<p>(c) Na tabela de -as, procure a linha "consoante sonora · a".</p>`],
      sol: R`<p><b>(a) e (b)</b> No verso II.47: ${an(v1).map((o) => `<b>${o.x.w}</b> antes de <i>${o.x.som}</i> ← ${o.a.origens.map((y) => y.de).join(" ou ")}`).join("; ")}. No verso IV.8: ${an(v2).map((o) => `<b>${o.x.w}</b> antes de ${o.x.som === "pausa" ? "pausa" : `<i>${o.x.som}</i>`} ← ${o.a.origens.map((y) => y.de).join(" ou ")}`).join("; ")}.</p>
        <p><b>(c)</b> <i>saṅgo</i> vem antes de um <i>a</i> que sumiu. Pela tabela de -as, <b>saṅgas</b> antes de <i>a</i> dá exatamente <i>saṅgo '</i>. (Um <i>-o</i> final verdadeiro é raro: ${F.ret("sanscrito/SG02")}.)</p>
        <p><b>(d)</b> Sempre que a forma do verso termina em <i>-r</i> antes de som sonoro, ou em <i>-s</i> antes de <i>t</i>: tanto um <i>s</i> quanto um <i>r</i> original dariam o mesmo resultado (${an(v1).concat(an(v2)).filter((o) => o.a.origens.length > 1).map((o) => o.x.w).join(", ")}). As tabelas param aí; o dicionário decide. Este site não afirma, aqui, qual é a palavra.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "final + começo", sub: "o final copia o vizinho", ramos: [
      { nome: "-as", sub: "", folhas: [{ rot: "+ sonora", forma: forma("indras", "g") }, { rot: "+ a", forma: forma("indras", "a") + " ऽ" }, { rot: "+ outra vogal", forma: forma("indras", "i") }, { rot: "+ pausa", forma: forma("indras", "pausa") }] },
      { nome: "-ās", sub: "", folhas: [{ rot: "+ som sonoro", forma: forma("uṣās", "g") }, { rot: "+ pausa", forma: forma("uṣās", "pausa") }] },
      { nome: "-is, -us, -ar", sub: "s ou r", folhas: [{ rot: "+ som sonoro", forma: forma("agnis", "g") }, { rot: "+ r", forma: forma("agnis", "r") }, { rot: "+ pausa", forma: forma("agnis", "pausa") }] },
      { nome: "s + surda", sub: "qualquer vogal antes", folhas: [{ rot: "+ c, ch", forma: forma("indras", "c") }, { rot: "+ ṭ, ṭh", forma: forma("indras", "ṭ") }, { rot: "+ t, th", forma: forma("indras", "t") }, { rot: "+ k, p", forma: forma("indras", "k") }] },
      { nome: "-m", sub: "", folhas: [{ rot: "+ consoante", forma: forma("devam", "g") }, { rot: "+ vogal, labial", forma: forma("devam", "a") }] },
      { nome: "-t", sub: "e as outras mudas", folhas: [{ rot: "+ sonoro", forma: forma("pāt", "g") }, { rot: "+ nasal", forma: forma("pāt", "n") }, { rot: "+ c, ch", forma: forma("pāt", "c") }, { rot: "+ surda", forma: forma("pāt", "k") }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · O fim da palavra</div>
        <div class="q">O nome do deus Indra, quando é o sujeito da frase, é <i>indras</i>. Mas num texto ele quase nunca aparece assim. Aparece como ${fm("indras", "pausa")}, como ${fm("indras", "g")}, como ${fm("indras", "i")}, como ${fm("indras", "c")}. Quatro grafias para a mesma palavra, no mesmo caso, com o mesmo sentido. O que decide qual delas se usa?</div>
        <p>Quem decide é a palavra <b>seguinte</b>. No sânscrito, o último som de uma palavra se ajusta ao primeiro som da que vem depois, e a escrita registra o ajuste. Com as vogais, isso já foi visto (${F.ret("sanscrito/SG02")}). Este tema trata dos finais em <b>consoante</b>, e começa pelo <b>s</b> final, que antes de pausa vira o sopro chamado <b>visarga</b> (${dv("ः")}, <i>ḥ</i>). Ler um verso sem saber isso é procurar no dicionário palavras que não existem.</p></div>
        ${F.chute({ q: "A palavra indras vem antes de uma palavra começada por g, que é uma consoante sonora. Como o texto escreve indras?", ops: ["indras, sem mudança.", "indro.", "indraḥ."], certa: 1, exp: "indro. Antes de consoante sonora (e antes de a), o final -as vira -o. A forma com visarga, indraḥ, é a de antes de pausa." })}`),

      F.secao("laboratorio", "Laboratório: as tabelas da fonte", R`<p>Escolha um final e o som que vem depois. A tabela inteira daquele final aparece embaixo, com a linha em destaque.</p><div id="lab-tab"></div>`),

      F.secao("visarga", "O s e o r finais", R`
        <p>Com exemplos primeiro, todos de <i>indras</i>: antes de pausa, ${fm("indras", "pausa")}; antes de <i>c</i>, ${fm("indras", "c")}; antes de <i>t</i>, ${fm("indras", "t")}; antes de <i>g</i>, ${fm("indras", "g")}; antes de <i>i</i>, ${fm("indras", "i")}.</p>
        ${F.demo("Regra 1: antes de pausa e de consoante surda", R`<p><b>Regra.</b> Um <i>s</i> ou <i>r</i> final vira:</p>
          <ul><li><b>visarga</b> (<i>ḥ</i>) antes de pausa;</li><li><b>ś</b> antes das surdas palatais <i>c, ch</i>; <b>ṣ</b> antes das surdas cerebrais <i>ṭ, ṭh</i>; <b>s</b> antes das surdas dentais <i>t, th</i>;</li><li><b>visarga</b>, em geral, antes de <i>k, kh, p, ph</i>;</li><li>antes de uma sibilante, visarga ou a própria sibilante seguinte.</li></ul>
          <p><b>Por quê.</b> É a tabela do alfabeto (${F.ret("sanscrito/SG01")}): o <i>s</i> final toma o lugar da boca da surda que vem depois. Para as palatais, as cerebrais e as dentais existe uma sibilante do mesmo lugar (<i>ś, ṣ, s</i>). Para as guturais e as labiais não existe, e fica o sopro.</p>
          <p><b>Vale para qualquer vogal antes do s:</b> ${fm("agnis", "c")}, ${fm("uṣās", "c")}, ${fm("antar", "c")}.</p>`)}
        ${F.demo("Regra 2: antes de som sonoro, três casos", R`<p><b>Regra.</b> Antes de vogal ou de consoante sonora, o resultado depende da vogal que vem antes do <i>s</i>:</p>
          <ol><li><b>-as</b> vira <b>-o</b> antes de consoante sonora e antes de <i>a</i> (e esse <i>a</i> some, marcado pelo avagraha); vira <b>-a</b> antes de qualquer outra vogal: ${fm("indras", "g")}, ${fm("indras", "i")}.</li>
          <li><b>-ās</b> vira <b>-ā</b> antes de qualquer som sonoro: ${fm("uṣās", "g")}.</li>
          <li>Depois de qualquer outra vogal, <b>s</b> e <b>r</b> viram <b>r</b>: ${fm("agnis", "g")}, ${fm("antar", "g")}. Só antes de outro <i>r</i> o final cai, e a vogal breve se alonga: ${fm("agnis", "r")}, ${fm("antar", "r")}.</li></ol>
          <p><b>A tabela inteira de -as:</b></p>${tabela("indras")}`)}
        ${F.formula(R`\text{-as} \;+\; \text{sonora ou } a \;\to\; \text{-o} \qquad \text{-as} \;+\; \text{outra vogal} \;\to\; \text{-a} \qquad \text{-ās} \;+\; \text{sonoro} \;\to\; \text{-ā}`, "Os três casos de -as e -ās")}
        ${F.caixa("pegadinha", R`<p>Quatro tropeços. (1) <b>Procurar no dicionário a forma do texto</b>: <i>indro</i>, <i>indraś</i>, <i>indraḥ</i> não são verbetes. No Wiktionary, por exemplo, o verbete é ${dv("इन्द्र")} (<i>indra</i>), sem o <i>s</i>. (2) <b>Tratar todo <i>-o</i> final como vogal</b>: pode ser um <i>-as</i> disfarçado (a gramática de Whitney diz que o <i>o</i> final verdadeiro é raro). (3) <b>Achar que <i>-ar</i> e <i>-as</i> são iguais</b>: antes de surda e de pausa dão o mesmo resultado (${forma("antar", "pausa")} e ${forma("indras", "pausa")}), mas antes de sonora <i>antar</i> fica <i>antar</i>, não "anto". (4) <b>Esquecer o pronome <i>sas</i></b> ("ele"): ele perde o <i>s</i> antes de qualquer consoante (${forma("sas", "g")}), e só antes de <i>a</i> vira ${forma("sas", "a")}.</p>`)}`),

      F.secao("laboratorio2", "Laboratório: junte duas palavras", R`<p>A primeira palavra é a de uma das tabelas; a segunda, uma das palavras da aba Alfabeto. Decida antes de clicar.</p><div id="lab-jun"></div>`),

      F.secao("nasais", "O m e o n finais", R`
        <p>Com exemplos primeiro: ${fm("devam", "a")} antes de vogal, ${fm("devam", "g")} antes de <i>g</i>. O <i>m</i> virou um ponto em cima da sílaba.</p>
        ${F.demo("Regra 3: o m final vira anusvāra antes de consoante", R`<p><b>Regra.</b> O <b>-m</b> final só se mantém antes de pausa, de vogal e de labial. Antes de qualquer outra consoante ele se acomoda a ela, e a escrita o marca com o <b>anusvāra</b> (${dv("ं")}, <i>ṃ</i>).</p>
          ${tabela("devam")}
          <p><b>Na leitura.</b> Pelas tabelas, um anusvāra no fim da palavra vem de um <i>-m</i>: ao procurar a palavra, troque o ponto por <i>m</i>.</p>`)}
        ${F.demo("Regra 4: o n final quase nunca muda", R`<p><b>Regra.</b> O <b>-n</b> final fica como está antes de pausa, de gutural, de labial e da maioria das sonoras. As mudanças: antes de <i>c, ch</i>, de <i>ṭ, ṭh</i> e de <i>t, th</i> entra uma sibilante do lugar da consoante seguinte e o <i>n</i> vira anusvāra; antes de <i>j, jh, ś</i> e de <i>ḍ, ḍh, ṇ</i> ele vira a nasal daquele lugar; depois de vogal breve e antes de vogal, ele dobra.</p>
          ${tabela("bhavān")}
          <p><b>Vogal breve antes do n:</b> ${fm("āsan", "a")} antes de vogal (o <i>n</i> dobra).</p>`)}
        ${F.formula(R`\text{-m} \;+\; \text{consoante (não labial)} \;\to\; \text{-ṃ} \qquad \text{-n} \;+\; c,\ t \;\to\; \text{-ṃś},\ \text{-ṃs}`, "Os finais nasais")}`),

      F.secao("mudas", "As mudas finais: t, k, ṭ, p", R`
        <p>Com exemplos primeiro, todos de <i>${tab("pāt").base.iast}</i>: ${fm("pāt", "k")} antes de surda, ${fm("pāt", "g")} antes de sonora, ${fm("pāt", "n")} antes de nasal, ${fm("pāt", "c")} antes de <i>c</i>.</p>
        ${F.demo("Regra 5: a muda final copia a voz e a nasalidade", R`<p><b>Regra.</b> Uma muda final é surda antes de pausa e de consoante surda; fica <b>sonora</b> antes de vogal e de consoante sonora; vira a <b>nasal</b> do mesmo lugar antes de nasal.</p>
          <div style="overflow:auto"><table class="tb"><tr><th>final</th><th>antes de pausa ou surda</th><th>antes de sonoro</th><th>antes de nasal</th></tr>${["vāk", "rāṭ", "pāt", "anuṣṭup"].map((id) => `<tr><td>${NT[id]}</td><td>${fm(id, "pausa")}</td><td>${fm(id, "g")}</td><td>${fm(id, "n")}</td></tr>`).join("")}</table></div>
          <p><b>O t faz mais.</b> Além disso, ele passa para o lugar da boca da consoante seguinte quando ela é palatal, cerebral ou <i>l</i>:</p>${tabela("pāt")}
          <p><b>A segunda palavra também pode mudar:</b> depois de um <i>t</i> assim, um <i>ś</i> inicial vira <i>ch</i>, e um <i>h</i> inicial vira a aspirada sonora (<i>dh</i>).</p>`)}
        ${F.caixa("fisico", R`<p>Uma pergunta resolve quase tudo: <b>"o som seguinte é sonoro ou surdo?"</b>. Sonoros: todas as vogais, as sonoras da tabela (<i>g, gh, j…</i>), as nasais, as semivogais e o <i>h</i>. Surdos: <i>k, kh, c, ch, ṭ, ṭh, t, th, p, ph</i> e as três sibilantes. Diante de sonoro, o final fica sonoro (<i>t</i> → <i>d</i>, <i>s</i> → <i>r</i> ou some); diante de surdo, fica surdo e toma o lugar da boca do vizinho. Na leitura, a pergunta se inverte: "este <i>-o</i>, este <i>-r</i>, este <i>-ṃ</i>, este <i>-d</i> é o final verdadeiro, ou é um final ajustado ao que vem depois?"</p>`, "Pense como linguista")}
        ${F.caixa("ideia", R`<p>Este tema cuida do encontro entre <b>palavras</b> (o sandhi externo). Dentro da palavra há outras mudanças de consoante, que a fonte só exemplifica. Elas aparecem nos temas de declinação e de conjugação, na hora em que forem precisas.</p>`, "O que ficou de fora")}`),

      F.secao("verso", "No texto: o caminho de volta", R`
        <p>Os dois versos abaixo são da Bhagavad Gita. Clique em cada palavra: o laboratório diz que som vem depois e que finais, pelas tabelas, dariam a forma que está escrita.</p>
        <div id="lab-ver"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: dá-se um par de palavras e pede-se a forma juntada; ou, mais difícil e mais útil, dá-se um trecho e pede-se a forma de dicionário de cada palavra. O roteiro para o segundo tipo: (1) marcar todo <i>-o</i>, <i>-e</i> antes de avagraha, <i>-r</i>, <i>-ś</i>, <i>-ṣ</i>, <i>-ṃ</i>, <i>-d</i>, <i>-n</i> final; (2) olhar o som seguinte; (3) listar os finais que dariam aquilo; (4) só então abrir o dicionário.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p>O que estas tabelas descrevem tem nome na fonética: <b>assimilação</b> (um som copia traços do vizinho: a voz, o lugar da boca, a nasalidade). Muitas línguas fazem isso na fala; o sânscrito é um dos casos em que a escrita registra. A regra usada pelo site é a própria tabela da fonte, estendida às palavras de mesmo final: ela devolve <b>${pf.ok} de ${pf.n}</b> células das 14 tabelas, e os exemplos de Whitney para <i>-aḥ</i> + <i>a</i> saem da tabela de -as (${SA.SANDHI_C_CRUZ.ok} de ${SA.SANDHI_C_CRUZ.total}).</p>`)}
        <div class="figura">${mapa}</div>`),

      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("O fim da palavra muda: as tabelas da fonte", "lab-tab"); SIM.saFinalTabela(document.getElementById("lab-tab"), F);
    e = document.getElementById("lab-jun"); e.outerHTML = F.lab("Junte duas palavras: o final e o começo", "lab-jun"); SIM.saFinalJunta(document.getElementById("lab-jun"), F);
    e = document.getElementById("lab-ver"); e.outerHTML = F.lab("No verso: de onde veio este final?", "lab-ver"); SIM.saFinalVerso(document.getElementById("lab-ver"), F);
  },
});
