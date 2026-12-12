/* Alemão DG02 · Substantivos: gênero, plural e a letra maiúscula.
   Nada de memória. As terminações e os sentidos de cada gênero, as porcentagens e as listas de exceções vêm da Wikipedia em inglês
   ("Grammatical gender in German"); as frases sobre plural, maiúscula e compostos e a tabela de classes vêm de "German nouns";
   gênero, plural, exemplos e etimologia de cada palavra vêm dos verbetes do Wiktionary em inglês. Tudo passa por tools/alemao/dadosD.json
   e chega por SIM.DE (GERADO por tools/alemao/gera-alemao.py, que confere 109 cruzamentos entre as duas fontes). A tradução é do site.
   Regras de gênero = modelo medido contra o dicionário, na hora (SIM.de.placarGenero, placarIndic, placarComposto). No dia da escrita, 05/12/2026,
   com 332 substantivos: terminações 68 de 86; compostos 25 de 25 (plural do composto = plural da última parte: 22 de 22);
   indicações: Ge- 4 de 17, -nis/-sal 2 de 4, -e 28 de 49, -en 6 de 8, -el/-er 14 de 27, uma sílaba 44 de 91.
   ATENÇÃO: o banco foi montado de propósito com as exceções que a fonte lista, então esses placares são piores que os da língua; o tema diz isso.
   O plural NÃO tem regra na fonte: vem do dicionário. O site só classifica o plural comparando letras (308 com plural: -n/-en 112, -e 98,
   sem terminação 40, -s 24, -er 23, troca o fim 11; 57 ganham trema). O que o texto diz sobre "no banco" é contado na hora, não escrito à mão.
   A escolha das palavras de exemplo de cada linha da tabela de sentidos é do site (dito na tela).
   node tests/tlabsDE.js DG02 refaz as contas por outro caminho. */
F.registrar("alemao/DG02", {
  retoma: ["DG01"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, G = DE.GENERO, NOMES = Z.nomes(), P = (w) => Z.pal(w);
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const dd = (w, t = 16) => de(Z.derDieDas(w), t), ddp = (w) => `${dd(w)} (${P(w).pt})`;
    const GN = Z.GEN, ART = Z.ART, COR = { m: "var(--mod)", f: "var(--warn)", n: "var(--ok)" };
    const pg = Z.placarGenero(), suf = (s) => pg.por.find((k) => k.s === s), pc = Z.placarComposto(), ppc = Z.placarPluralComposto(), pp = Z.placarPlural(), pal = Z.placarPalpite();
    const SUFOK = pg.por.flatMap((k) => k.certas), SUFNO = pg.por.flatMap((k) => k.falhas);
    const ind = (id) => Z.placarIndic(id), tipo = (w) => Z.pluralTipo(w), PL = Z.comPlural(), PL1 = PL.filter((w) => P(w).pl.length === 1 && tipo(w).fam !== "outro");
    const mudam = PL1.filter((w) => tipo(w).p !== w), COMPS = Z.compostos();
    const FRASES = Z.frasesMaius().filter((f) => f.de.length <= 44);
    const lista = (ws, n = 6) => ws.slice(0, n).map((w) => dd(w)).join(", ");
    const plTxt = (w) => `${dd(w)} → ${de("die " + P(w).pl[0], 16)}`;

    const caixa3 = (itens) => D.svg(560, 150, itens.map(([a, b, c, cor], i) => `<rect x="${14 + i * 180}" y="12" width="170" height="96" rx="12" style="fill:var(--card2);stroke:${cor};stroke-width:1.6"/><text x="${99 + i * 180}" y="50" text-anchor="middle" style="font:700 ${a.length > 9 ? 20 : 26}px Inter,system-ui,sans-serif;fill:var(--ink)">${a}</text><text x="${99 + i * 180}" y="82" text-anchor="middle" style="font:600 ${b.length > 13 ? 14 : 17}px Inter,system-ui,sans-serif;fill:var(--ink2)">${b}</text><text x="${99 + i * 180}" y="130" text-anchor="middle" style="font:600 13px Inter,system-ui,sans-serif;fill:${cor}">${c}</text>`).join(""), "figura");
    const figTres = caixa3(["m", "f", "n"].map((g) => { const w = { m: "Tisch", f: "Lampe", n: "Buch" }[g]; return [ART[g], w, GN[g], COR[g]]; }));
    const figForma = caixa3([["das Mädchen", "sentido: feminino", "forma: -chen", COR.n], ["der Kuchen", "não é diminutivo", "o -chen é coincidência", COR.m], ["die Haustür", "Haus + Tür", "manda a última parte", COR.f]]);
    const figPlural = caixa3([["der Tag", "die Tage", "ganha -e", COR.m], ["das Buch", "die Bücher", "trema e -er", COR.n], ["die Frau", "die Frauen", "ganha -en", COR.f]]);
    const tabSuf = `<table class="tb"><thead><tr><th>gênero</th><th>terminações (tabela da fonte)</th><th>no banco</th></tr></thead><tbody>${["m", "f", "n"].map((g) => { const ks = pg.por.filter((k) => k.g === g); return `<tr><td><b>${ART[g]}</b> · ${GN[g]}</td><td>${G.suf[g].join(", ")}</td><td>${ks.reduce((a, k) => a + k.ok, 0)} de ${ks.reduce((a, k) => a + k.n, 0)}</td></tr>`; }).join("")}</tbody></table>`;
    const tabInd = `<table class="tb"><thead><tr><th>indicação</th><th>gênero</th><th>a fonte diz</th><th>no banco deste tema</th></tr></thead><tbody>${Z.INDIC.map((i) => { const p = ind(i.id); return `<tr><td>${i.nome}</td><td>${GN[i.g]}</td><td>${i.fonte}</td><td>${p.ok} de ${p.n}</td></tr>`; }).join("")}</tbody></table>`;
    const tabSent = (g) => `<table class="tb"><thead><tr><th>${ART[g]} · ${GN[g]}</th><th>palavras do banco (escolha do site)</th><th>ressalva da fonte</th></tr></thead><tbody>${G.sent.filter((s) => s.g === g).map((s) => `<tr><td>${s.pt}</td><td>${s.ex.map((w) => (P(w).g === g ? dd(w, 15) : `<span style="color:var(--warn)">${dd(w, 15)}</span>`)).join(", ") || "—"}</td><td>${s.mas ? `<q lang="en">${s.mas}</q>` : "—"}</td></tr>`).join("")}</tbody></table>`;
    const tabClasses = `<table class="tb"><thead><tr><th>exemplo da fonte (nominativo, genitivo, plural)</th><th>plural</th><th>o que muda</th></tr></thead><tbody>${DE.CLASSES.map((c) => { const m = c.exemplo.match(/^(der|die|das) (\S+),/), w = m[2], x = Z.nome(w) ? tipo(w) : null; return `<tr><td>${de(c.exemplo, 15)}</td><td>${de("die " + c.pl, 15)}</td><td>${x ? Z.pluralTxt(x) : "—"}</td></tr>`; }).join("")}</tbody></table>`;
    const tabPorG = `<table class="tb"><thead><tr><th>plural</th>${["m", "f", "n"].map((g) => `<th>${GN[g]}</th>`).join("")}<th>total</th><th>exemplo</th></tr></thead><tbody>${Object.keys(Z.FAM).map((k) => `<tr><td>${Z.FAM[k]}</td>${["m", "f", "n"].map((g) => `<td style="text-align:center">${pp.porG[g][k]}</td>`).join("")}<td style="text-align:center"><b>${pp.fam[k].length}</b></td><td>${pp.fam[k][0] ? plTxt(pp.fam[k][0]) : "—"}</td></tr>`).join("")}</tbody></table>`;
    const femN = pp.porG.f.n, femTot = Object.keys(Z.FAM).reduce((a, k) => a + pp.porG.f[k], 0);

    const mapa = SIM.ruMapaSvg({ centro: "Substantivos", sub: "gênero · plural", ramos: [
      { nome: "der", sub: "", folhas: [{ rot: "-ling", forma: "Frühling" }, { rot: "-ismus", forma: "Optimismus" }, { rot: "-ig, -ich", forma: "Honig" }, { rot: "dias, meses", forma: "Montag" }] },
      { nome: "die", sub: "", folhas: [{ rot: "-ung", forma: "Übung" }, { rot: "-heit, -keit", forma: "Freiheit" }, { rot: "-schaft", forma: "Landschaft" }, { rot: "-tion, -tät", forma: "Nation" }] },
      { nome: "das", sub: "", folhas: [{ rot: "-chen, -lein", forma: "Mädchen" }, { rot: "-ment", forma: "Dokument" }, { rot: "-tum, -um", forma: "Zentrum" }, { rot: "verbo virou nome", forma: "Leben" }] },
      { nome: "composto", sub: "", folhas: [{ rot: "última parte", forma: "Haustür" }, { rot: "gênero dela", forma: "die Tür" }] },
      { nome: "plural", sub: "", folhas: [{ rot: "-e", forma: "Tage" }, { rot: "-er", forma: "Bilder" }, { rot: "-n, -en", forma: "Frauen" }, { rot: "-s", forma: "Autos" }, { rot: "nada", forma: "Lehrer" }, { rot: "trema", forma: "Bücher" }] },
      { nome: "escrita", sub: "", folhas: [{ rot: "maiúscula", forma: "das Haus" }, { rot: "artigo plural", forma: "die" }] },
    ] }, Array(40).fill(true)).svg;

    const porque = (w) => { const p = Z.generoPalpite(w), g = P(w).g; if (!p) return "nenhuma regra do tema decide: aprende-se com o artigo";
      return (p.por === "composto" ? `composto, e a última parte é ${Z.derDieDas(p.det)}` : p.por === "terminação" ? `terminação ${p.det}, que a tabela dá como ${GN[p.g]}` : `indicação "${p.det}" (${p.pct} na fonte), que aponta ${GN[p.g]}`) + (p.g === g ? "" : `; mas a palavra foge, e o dicionário dá ${GN[g]}`); };
    const exemplos = F.exemplo({
      titulo: "Gênero e plural, passo a passo",
      casos: [
        { nome: "Fácil: o gênero pela terminação", gerar: (p) => { const w = p ? "Freiheit" : F.escolha(SUFOK), x = Z.generoSufixo(w), k = suf(x.s);
          return { enun: R`<p>Sem consultar o dicionário, diga o artigo (der, die ou das) da palavra abaixo, que quer dizer "${P(w).pt}".</p>`, fig: cart(w, "olhe o fim da palavra"),
            passos: [R`<p>(i) Procure no fim da palavra uma terminação da tabela da fonte. Aqui: <b>-${x.s}</b>.</p>`, R`<p>(ii) Na tabela, -${x.s} está na coluna do <b>${GN[x.g]}</b>.</p>`, R`<p>(iii) Confira no banco: de ${k.n} ${k.n === 1 ? "palavra" : "palavras"} com essa terminação, ${k.ok} ${k.ok === 1 ? "tem" : "têm"} esse gênero no dicionário${k.falhas.length ? ` (${k.falhas.length === 1 ? "foge" : "fogem"}: ${k.falhas.join(", ")})` : ""}.</p>`, R`<p>(iv) Resposta: <b>${dd(w, 19)}</b>.</p>`], resp: Z.derDieDas(w) }; } },
        { nome: "Médio: do singular ao plural", gerar: (p) => { const w = p ? "Buch" : F.escolha(mudam), x = tipo(w), i = x.u ? Z.tremaOnde(w) : -1;
          return { enun: R`<p>O dicionário dá, para ${dd(w)} (${P(w).pt}), o plural ${de(x.p, 16)}. Descreva o que mudou e escreva o plural com o artigo.</p>`, fig: cart(w + "  →  " + x.p, "singular e plural do dicionário"),
            passos: [R`<p>(i) Compare letra por letra. ${x.u ? `A vogal ${de(w[i], 16)} virou ${de(x.p[i], 16)}: o plural ganhou trema.` : "Nenhuma vogal mudou."}</p>`, R`<p>(ii) Olhe o fim: ${x.t ? `a palavra ganhou <b>${x.t}</b>.` : "não há terminação nova."}</p>`, R`<p>(iii) O artigo do plural é sempre ${de("die", 16)}, qualquer que seja o gênero do singular (aqui, ${GN[P(w).g]}).</p>`, R`<p>(iv) Plural: <b>${de("die " + x.p)}</b> (${Z.pluralTxt(x)}).</p>`], resp: "die " + x.p }; } },
        { nome: "Difícil: uma palavra composta", gerar: (p) => { const w = p ? "Wörterbuch" : F.escolha(COMPS.filter((k) => P(k).pl && P(k).pl.length)), c = Z.composto(w), u = c.ult;
          return { enun: R`<p>A palavra abaixo quer dizer "${P(w).pt}". Diga o artigo e o plural dela.</p>`, fig: cart(w, w.length + " letras, escritas juntas"),
            passos: [R`<p>(i) Corte a palavra. Pela etimologia do dicionário: ${c.partes.map((x) => de(x, 16)).join(" + ")}.</p>`, R`<p>(ii) A fonte: ${fonte("gen_composto")} A última parte é ${ddp(u)}.</p>`, R`<p>(iii) Então o gênero é o de ${de(u, 16)}: <b>${dd(w, 19)}</b>.</p>`, R`<p>(iv) O plural de ${de(u, 16)} é ${de(P(u).pl[0], 16)}; o da palavra inteira, no dicionário, é <b>${de("die " + P(w).pl[0])}</b>. No banco, o plural do composto termina como o da última parte em ${ppc.ok} de ${ppc.n} casos.</p>`], resp: `${Z.derDieDas(w)}, die ${P(w).pl[0]}` }; } },
      ],
    });

    const ART3 = ["der.", "die.", "das."], letraG = (g) => "ABC"["mfn".indexOf(g)];
    const E_OK = ind("e").certas, E_NO = ind("e").falhas;
    const UML = PL1.filter((w) => /[aou]/.test(w.toLowerCase()) && Z.grupos(w).length <= 2);
    const FEMIN = NOMES.filter((w) => DE.DERIV[w] === "-in" && P(w).g === "f" && P(w).pl && P(w).pl.length === 1);
    const SENTQ = G.sent.filter((s) => s.pt.length < 60);
    const TIPOS5 = [["e", "-e"], ["er", "-er"], ["n", "-n ou -en"], ["s", "-s"], ["zero", "nenhuma: só muda o artigo (e às vezes a vogal)"]];
    const sorteia = (pool, n, fixo, p) => { if (p) return fixo.slice(); const o = []; while (o.length < n) { const w = F.escolha(pool); if (!o.includes(w)) o.push(w); } return o; };
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const w = SIM.pega(SUFOK, p, 4), x = Z.generoSufixo(w);
        return { enun: R`<p>Qual é o artigo da palavra abaixo (${P(w).pt})?</p>`, fig: cart(w, "olhe a terminação"), alts: ART3, certa: letraG(P(w).g), resp: ART[P(w).g], dicas: [R`<p>Procure no fim da palavra uma terminação da tabela: -ung, -heit, -keit, -schaft, -tion (femininas); -chen, -lein, -ment, -um (neutras); -ling, -ismus, -ig (masculinas)...</p>`, R`<p>A terminação é -${x.s}.</p>`], sol: R`<p>Terminação <b>-${x.s}</b>: ${GN[x.g]}. No dicionário: <b>${dd(w, 19)}</b>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const g = p ? "f" : F.escolha(["m", "f", "n"]), s = SIM.pega(G.suf[g], p, 12), a5 = SIM.alt5(s + ".", ["m", "f", "n"].filter((k) => k !== g).flatMap((k) => G.suf[k]).map((x) => x + "."), p), k = suf(s.slice(1));
        return { enun: R`<p>Qual destas terminações a tabela da fonte dá como típica do gênero <b>${GN[g]}</b> (artigo ${de(ART[g], 16)})?</p>`, fig: cart(ART[g] + " ...?", "uma terminação de cada vez"), ...a5, resp: s, dicas: [R`<p>Pense numa palavra que você já conhece com cada terminação e lembre o artigo dela.</p>`], sol: R`<p><b>${s}</b> é terminação de ${GN[g]}${k && k.certas.length ? `: ${lista(k.certas, 3)}` : ""}. As outras alternativas são de outros gêneros.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = p ? "Buch" : F.escolha(mudam), x = tipo(w);
        return { enun: R`<p>Escreva o plural de ${dd(w)} (${P(w).pt}). Só a palavra, sem o artigo; as maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w), "singular"), txt: { v: x.p, teclado: "de", caixa: true, rot: "plural" }, resp: x.p, dicas: [R`<p>O plural se aprende com a palavra. Pista: este é do tipo "${Z.pluralTxt(x)}".</p>`, R`<p>Tem ${x.p.length} letras.</p>`], sol: R`<p>${plTxt(w)}: ${Z.pluralTxt(x)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Máximo", gerar: (p) => { const w = p ? "Haus" : F.escolha(mudam.filter((k) => tipo(k).u || tipo(k).t)), x = tipo(w), v = Z.derDieDas(w);
        return { enun: R`<p>A forma abaixo é um plural. Escreva o <b>singular com o artigo</b> (duas palavras; as maiúsculas contam). Quer dizer: ${P(w).pt}.</p>`, fig: cart("die " + x.p, "plural"), txt: { v, teclado: "de", caixa: true, rot: "artigo e singular" }, resp: v, dicas: [R`<p>Tire a terminação do plural${x.u ? " e o trema que só o plural tem" : ""}. Depois decida o artigo: no plural é sempre die, no singular depende do gênero.</p>`, R`<p>O singular tem ${w.length} letras e o gênero é ${GN[P(w).g]}.</p>`], sol: R`<p>${de("die " + x.p, 16)} é o plural (${Z.pluralTxt(x)}) de <b>${dd(w, 19)}</b>.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const f = SIM.pega(FRASES, p, 3), v = f.mai.filter(Boolean).length;
        return { enun: R`<p>A frase abaixo foi copiada toda em minúsculas. Quantas palavras dela devem começar com <b>maiúscula</b>? (A fonte traduz: <q lang="en">${f.en}</q>)</p>`, fig: cart(f.de.toLowerCase(), "frase de exemplo do dicionário, em minúsculas"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>A primeira palavra da frase, e todo substantivo, onde quer que esteja.</p>`], sol: R`<p>Como a fonte escreve: ${de(f.de, 16)}. Com maiúscula: ${f.ps.filter((_, i) => f.mai[i]).map((x) => x.replace(/[,.!?]/g, "")).join(", ")}. Total: <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const w = SIM.pega(COMPS, p, 10), c = Z.composto(w);
        return { enun: R`<p>${de(w)} (${P(w).pt}) é uma palavra composta: ${c.partes.map((x) => de(x, 16)).join(" + ")}. Qual é o artigo dela?</p>`, fig: cart(c.partes.join(" + "), "as partes, pela etimologia do dicionário"), alts: ART3, certa: letraG(P(w).g), resp: ART[P(w).g], dicas: [R`<p>O composto leva o gênero da última parte.</p>`, R`<p>A última parte é ${dd(c.ult)}.</p>`], sol: R`<p>Última parte: ${ddp(c.ult)}. Logo <b>${dd(w, 19)}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { const ruim = p ? "Irrtum" : F.escolha(SUFNO), q4 = Z.emb(sorteia(SUFOK.filter((k) => Z.generoSufixo(k).s !== Z.generoSufixo(ruim).s), 3, ["Zeitung", "Freiheit", "Dokument"], p).concat([ruim]), p ? Z.rng(7) : Math.random), x = Z.generoSufixo(ruim);
        return { enun: R`<p>Em três destas palavras a terminação diz o gênero certo. Em uma, a terminação <b>engana</b>. Qual?</p>`, fig: cart(q4.join("  ·  "), "quatro terminações da tabela"), alts: q4.map((w) => w + "."), certa: "ABCD"[q4.indexOf(ruim)], resp: ruim, dicas: [R`<p>Diga o artigo que cada terminação pede e compare com o que você sabe das palavras.</p>`, R`<p>As terminações são: ${q4.map((w) => "-" + Z.generoSufixo(w).s).join(", ")}.</p>`], sol: R`<p>A terminação -${x.s} pede ${GN[x.g]}, mas o dicionário dá <b>${dd(ruim, 19)}</b> (${P(ruim).pt}). As outras conferem: ${q4.filter((w) => w !== ruim).map((w) => dd(w)).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const q5 = sorteia(SUFOK, 5, ["Übung", "Mädchen", "Landschaft", "Frühling", "Nation"], p), v = q5.filter((w) => P(w).g === "f").length;
        return { enun: R`<p>Quantas das cinco palavras abaixo são <b>femininas</b> (artigo die)? Em todas, a terminação decide.</p>`, fig: cart(q5.join("  ·  "), "cinco substantivos sem o artigo"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>Terminações femininas da tabela: ${G.suf.f.join(", ")}.</p>`], sol: R`<p>${q5.map((w) => `${dd(w)} (-${Z.generoSufixo(w).s})`).join("; ")}. Femininas: <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const w = p ? "Apfel" : F.escolha(UML), x = tipo(w);
        return { enun: R`<p>O plural de ${dd(w)} (${P(w).pt}) ganha trema?</p>`, fig: cart(Z.derDieDas(w), "e no plural?"), alts: ["Ganha.", "Não ganha."], certa: x.u ? "A" : "B", resp: x.u ? "ganha" : "não ganha", dicas: [R`<p>Não há regra na fonte que decida: é do dicionário. Só a, o, u (e au) podem ganhar trema.</p>`], sol: R`<p>No dicionário: ${plTxt(w)}. ${x.u ? "<b>Ganha</b> trema" : "<b>Não ganha</b> trema"} (${Z.pluralTxt(x)}). No banco, ${pp.trema} de ${pp.n} plurais ganham trema.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const w = SIM.pega(FEMIN, p, 0), v = P(w).pl[0];
        return { enun: R`<p>${dd(w)} (${P(w).pt}) é um feminino formado com -in. Escreva o plural (só a palavra; as maiúsculas contam).</p>`, fig: cart(Z.derDieDas(w), "feminino em -in"), txt: { v, teclado: "de", caixa: true, rot: "plural" }, resp: v, dicas: [R`<p>Os femininos em -in dobram o n antes da terminação do plural.</p>`], sol: R`<p>${plTxt(w)}. No banco, os ${FEMIN.length} femininos em -in fazem o plural em -nen: ${FEMIN.map(plTxt).join("; ")}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const s = p ? G.sent.find((x) => x.en.startsWith("Seasons")) : F.escolha(SENTQ);
        return { enun: R`<p>Pela tabela de sentidos da fonte, de que gênero costumam ser os substantivos deste grupo: <b>${s.pt}</b>?</p>`, fig: cart(s.pt.length > 34 ? s.pt.slice(0, s.pt.lastIndexOf(" ", 34)) + "…" : s.pt, "grupo de sentido"), alts: ["Masculino (der).", "Feminino (die).", "Neutro (das)."], certa: letraG(s.g), resp: GN[s.g], dicas: [R`<p>Lembre uma palavra do grupo com o artigo.${s.ex.length ? " Por exemplo: " + s.ex[0] + "." : ""}</p>`], sol: R`<p>Na tabela: <q lang="en">${s.en}</q> → <b>${GN[s.g]}</b>.${s.ex.length ? " No banco: " + s.ex.map((w) => dd(w)).join(", ") + "." : ""}${s.mas ? ` Ressalva da fonte: <q lang="en">${s.mas}</q>.` : ""}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const w = p ? "Mädchen" : F.escolha(["Mädchen", "Fräulein"]), x = Z.generoSufixo(w), alts = Z.emb(["Porque a terminação -" + x.s + " faz neutro, e a forma da palavra passa na frente do sentido.", "Porque em alemão todo nome de pessoa é neutro.", "Porque a palavra só existe no plural.", "Porque palavras estrangeiras são sempre neutras."], p ? Z.rng(3) : Math.random);
        return { enun: R`<p>${de(w)} quer dizer "${P(w).pt}": é uma pessoa do sexo feminino. Por que o artigo é ${de("das", 16)}, e não ${de("die", 16)}?</p>`, fig: cart("das " + w, "sentido feminino, artigo neutro"), alts, certa: "ABCD"[alts.findIndex((a) => a.startsWith("Porque a terminação"))], resp: "a forma vence o sentido", dicas: [R`<p>Olhe o fim da palavra e procure na tabela das terminações.</p>`], sol: R`<p>${de(w, 16)} termina em <b>-${x.s}</b>, terminação de neutro. E a fonte diz, sobre as regras de sentido: ${fonte("gen_sentido_perde")} A própria tabela de sentidos traz a ressalva: <q lang="en">${G.sent.find((s) => s.en.startsWith("Female")).mas}</q>.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const q5 = sorteia(PL1.filter((w) => /[äöü]/i.test(tipo(w).p)), 5, ["Bücher", "Türen", "Mädchen", "Hände", "Väter"].map((f) => PL1.find((w) => tipo(w).p === f)).filter(Boolean), p), v = q5.filter((w) => tipo(w).u).length;
        return { enun: R`<p>As cinco formas abaixo são plurais, e todas têm trema. Em quantas o trema é <b>novo</b>, isto é, não existe no singular?</p>`, fig: cart(q5.map((w) => tipo(w).p).join("  ·  "), "cinco plurais com trema"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>Volte cada uma ao singular. Algumas palavras já têm trema no singular.</p>`, R`<p>Os singulares: ${q5.join(", ")}.</p>`], sol: R`<p>${q5.map((w) => `${plTxt(w)}${tipo(w).u ? " (trema novo)" : " (já tinha)"}`).join("; ")}. Trema novo: <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Físico", gerar: (p) => { const w = p ? "Frau" : F.escolha(PL1), x = tipo(w);
        return { enun: R`<p>O dicionário dá ${plTxt(w)} (${P(w).pt}). Que terminação a palavra ganhou no plural?</p>`, fig: cart(w + "  →  " + x.p, "compare o fim das duas"), alts: TIPOS5.map((t) => t[1][0].toUpperCase() + t[1].slice(1) + "."), certa: "ABCDE"[TIPOS5.findIndex((t) => t[0] === x.fam)], resp: Z.FAM[x.fam], dicas: [R`<p>Tape o singular dentro do plural e veja o que sobra no fim. O trema não é terminação.</p>`], sol: R`<p>Sobra: <b>${x.t || "nada"}</b>${x.u ? ", e a vogal ganhou trema" : ""}. Tipo: ${Z.FAM[x.fam]}. No banco, esse tipo tem ${pp.fam[x.fam].length} de ${pp.n} plurais.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Físico", gerar: (p) => { const w = p ? "Tisch" : F.escolha(mudam.filter((k) => P(k).g !== "f")), v = "die " + tipo(w).p;
        return { enun: R`<p>Passe para o plural, <b>com o artigo</b> (duas palavras; as maiúsculas contam): ${dd(w, 19)} (${P(w).pt}).</p>`, fig: cart(Z.derDieDas(w), GN[P(w).g] + ", singular"), txt: { v, teclado: "de", caixa: true, rot: "artigo e plural" }, resp: v, dicas: [R`<p>No plural o artigo é o mesmo para os três gêneros.</p>`, R`<p>O plural da palavra é do tipo "${Z.pluralTxt(tipo(w))}".</p>`], sol: R`<p>${dd(w)} → <b>${de(v)}</b>. O artigo do plural é sempre die.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const ruim = p ? "Name" : F.escolha(E_NO.filter((w) => !/^Ge/.test(w))), q4 = Z.emb(sorteia(E_OK, 3, ["Schule", "Frage", "Sonne"], p).concat([ruim]), p ? Z.rng(11) : Math.random);
        return { enun: R`<p>A fonte diz que 90% dos substantivos terminados em -e são femininos. Qual destas quatro palavras é uma das exceções?</p>`, fig: cart(q4.join("  ·  "), "todas terminam em -e"), alts: q4.map((w) => w + "."), certa: "ABCD"[q4.indexOf(ruim)], resp: ruim, dicas: [R`<p>A fonte lista as exceções principais: alguns neutros (Auge, Ende...), nove masculinos (Name, Gedanke...) e os masculinos de pessoa e de animal (Junge, Löwe...).</p>`], sol: R`<p><b>${dd(ruim, 19)}</b> (${P(ruim).pt}) é ${GN[P(ruim).g]}. As outras são femininas: ${q4.filter((w) => w !== ruim).map((w) => dd(w)).join(", ")}. No banco deste tema, que junta de propósito as exceções da fonte, a indicação acerta ${ind("e").ok} de ${ind("e").n}.</p>` }; } }),
    ];

    const CH = ["Mädchen", "Kuchen", "Haustür", "Irrtum", "Freundschaft", "Benzin", "Wochenende", "Übung"].filter((w) => Z.nome(w));
    const chFr = FRASES.find((f) => f.mai.filter(Boolean).length >= 3) || FRASES[0];
    const chefao = F.chefao({
      titulo: "Oito substantivos sem artigo",
      enun: R`<p>Uma lista chegou sem os artigos: <b>${CH.join(", ")}</b>. (a) Para cada palavra, diga que regra deste tema você usaria (composto, terminação, indicação) e que artigo ela daria. (b) Em quais a regra engana? Dê o artigo certo. (c) Uma das palavras termina em -chen e não é diminutivo; outra termina em -in e não é feminino de pessoa. Quais? (d) Escreva o plural de cada uma, com o artigo. (e) Quantas das oito têm plural igual ao singular? (f) Quais delas são compostas, de que partes, e de onde vêm o gênero e o plural de cada uma? (g) A frase "${chFr.de.toLowerCase()}" foi copiada em minúsculas: reescreva-a com as maiúsculas.</p>`,
      fig: cart(CH.slice(0, 4).join("  ·  "), "e mais: " + CH.slice(4).join(" · ")),
      dicas: [R`<p>(a) A ordem que o site usa: primeiro veja se é composto (vale a última parte); depois procure uma terminação da tabela; só então as indicações.</p>`, R`<p>(b) A fonte lista as exceções de -tum e as de -in (termos de química). A do -chen ela não lista: confira no laboratório das terminações.</p>`, R`<p>(d) O plural é do dicionário: use o laboratório "Singular e plural, lado a lado".</p>`],
      sol: R`<p><b>(a) e (b)</b> ${CH.map((w) => `${de(w, 16)}: ${porque(w)} → <b>${Z.derDieDas(w)}</b>`).join("; ")}.</p>
        <p><b>(c)</b> ${dd("Kuchen")} (${P("Kuchen").pt}): o -chen faz parte da palavra, não é o diminutivo. ${dd("Benzin")} (${P("Benzin").pt}): a fonte avisa: ${fonte("gen_in_quimica")}</p>
        <p><b>(d)</b> ${CH.map((w) => (P(w).pl && P(w).pl.length ? `${de("die " + P(w).pl[0], 16)}` : `${de(w, 16)}: o dicionário não dá plural`)).join(", ")}.</p>
        <p><b>(e)</b> ${CH.filter((w) => P(w).pl && P(w).pl[0] === w).length}: ${CH.filter((w) => P(w).pl && P(w).pl[0] === w).map((w) => de(w, 16)).join(", ")}.</p>
        <p><b>(f)</b> ${CH.filter((w) => Z.composto(w)).map((w) => `${de(w, 16)} = ${Z.composto(w).partes.join(" + ")}; o gênero e o plural são os de ${dd(Z.composto(w).ult)} (${de(P(Z.composto(w).ult).pl[0], 16)})`).join("; ")}.</p>
        <p><b>(g)</b> ${de(chFr.de, 16)} A fonte traduz: <q lang="en">${chFr.en}</q>.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <div class="q">Uma menina é ${de("das Mädchen", 22)}, com o artigo neutro. Por quê?</div>
        <p>Porque em alemão o gênero é da <b>palavra</b>, não da coisa. ${de("Mädchen", 16)} termina em -chen, e as palavras formadas com -chen são neutras, seja o que for que elas nomeiem. O gênero de um substantivo alemão se vê muitas vezes no fim da palavra; quando não se vê, aprende-se junto com o artigo. Este tema dá as pistas que funcionam, mede cada uma contra o dicionário, e mostra os plurais e a letra maiúscula.</p></div>
        ${F.chute({ q: "o artigo de der Tisch (a mesa), die Lampe (a lâmpada) e das Buch (o livro), quando as três palavras vão para o plural, é...", ops: ["der, die, das (não muda)", "die para as três", "das para as três", "depende da terminação do plural"], certa: 1, exp: "No plural o artigo definido é die para os três gêneros: die Tische, die Lampen, die Bücher. O gênero só aparece no singular." })}`),

      F.secao("laboratorio", "Laboratório: der, die ou das?", R`<p>Comece chutando. A resposta é sempre a do dicionário; depois de responder, o laboratório diz se alguma regra deste tema chegaria lá. No modo "só as que a terminação decide", toda palavra tem pista.</p><div id="lab-genero"></div>`),

      F.secao("tres", "Três gêneros, e o artigo junto", R`
        <p>${fonte("gen_tres")} O gênero não tem a ver com o objeto: ${fonte("nom_objetos")}</p>
        ${F.fig(figTres, "Um substantivo de cada gênero, com o artigo definido do singular.")}
        <p>O gênero aparece no artigo: ${["m", "f", "n"].map((g) => `${de(ART[g], 16)} para o ${GN[g]}`).join(", ")}. Por isso o conselho da fonte: ${fonte("gen_artigo")} Neste site, todo substantivo alemão aparece com o artigo. E há boa notícia: ${fonte("gen_80")}</p>
        ${F.formula(R`\text{der Tisch} \qquad \text{die Lampe} \qquad \text{das Buch} \quad\xrightarrow{\ \text{plural}\ }\quad \text{die Tische} \qquad \text{die Lampen} \qquad \text{die Bücher}`, "Três artigos no singular, um só no plural")}
        ${F.caixa("fisico", R`<p>Não decore 300 artigos: decore umas 20 terminações e aprenda com o artigo só as palavras que elas não decidem. Das ${pal.total} palavras do banco, o site consegue dar um palpite para ${pal.n} (composto, terminação ou indicação). E desconfie do palpite na medida certa: a terminação acerta ${pal.por["terminação"][1]} de ${pal.por["terminação"][0]} aqui, e as indicações só ${pal.por["indicação"][1]} de ${pal.por["indicação"][0]}.</p>`, "Pense como quem economiza memória")}`),

      F.secao("terminacoes", "O gênero pela terminação", R`
        <p>${fonte("gen_sufixos")} A primeira coluna da tabela da fonte:</p>
        ${tabSuf}
        ${F.demo("Regra 1: a terminação diz o gênero (e quanto ela acerta)", R`<p><b>Afirmação.</b> Um substantivo que termina numa das terminações da tabela tem, quase sempre, o gênero daquela coluna.</p>
          <p><b>Com números primeiro.</b> (i) -ung: ${suf("ung").ok} de ${suf("ung").n} no banco (${lista(suf("ung").certas, 4)}...). (ii) -heit e -keit: ${suf("heit").ok + suf("keit").ok} de ${suf("heit").n + suf("keit").n}. (iii) -schaft: ${suf("schaft").ok} de ${suf("schaft").n}. (iv) -ling: ${suf("ling").ok} de ${suf("ling").n}. (v) -chen e -lein: ${suf("chen").ok + suf("lein").ok} de ${suf("chen").n + suf("lein").n}${suf("chen").falhas.length ? ` (foge ${suf("chen").falhas.map((w) => dd(w)).join(", ")})` : ""}.</p>
          <p><b>No banco inteiro.</b> ${pg.n} palavras têm uma terminação da tabela; em ${pg.ok} o dicionário dá o gênero da tabela. As ${pg.n - pg.ok} que fogem: ${SUFNO.map((w) => dd(w)).join(", ")}.</p>
          <p><b>Por que tantas fogem aqui.</b> O banco deste tema foi montado <b>de propósito</b> com as exceções que a própria fonte lista, para você conhecê-las. A fonte diz que são poucas: ela fala em <q lang="en">very few frequent exceptions</q>. As listas dela: ${fonte("gen_us_exc")} ${fonte("gen_a_exc")} ${fonte("gen_ma_exc")}</p>`)}
        ${F.fig(figForma, "A forma decide. No meio, uma terminação que só coincide; à direita, uma palavra composta.")}
        ${F.caixa("pegadinha", R`<p>A terminação tem de ser um pedaço próprio da palavra. ${dd("Haus")} não "termina em -us": o u faz parte do ditongo. ${dd("Kuchen")} (${P("Kuchen").pt}) termina em -chen por coincidência, não é diminutivo de nada, e é masculino. E a fonte explica o caso de -ung: ${fonte("gen_ung")} ${fonte("gen_ung_exc")}: em ${dd("Sprung")}, o "ung" é do radical.</p>`)}
        <p>Duas terminações com letra miúda. Em -in, os femininos de pessoa (${FEMIN.map((w) => dd(w)).join(", ")}) seguem a regra, mas: ${fonte("gen_in_quimica")} E os diminutivos em -chen e -lein são neutros mesmo quando nomeiam uma pessoa: ${ddp("Mädchen")}, ${ddp("Fräulein")}.</p>
        <div id="lab-genregras"></div>`),

      F.secao("indicacoes", "Indicações mais fracas", R`
        <p>A segunda coluna da tabela da fonte traz pistas que valem só na maioria dos casos, e ela mesma avisa: ${fonte("gen_nao_regra")} Aqui cada uma aparece com a porcentagem que a fonte dá e com a medida no banco deste tema (só nas palavras que nenhuma terminação da primeira coluna decide):</p>
        ${tabInd}
        <p>Os números da direita são bem piores que os da fonte, e o motivo é o mesmo de antes: o banco reúne as exceções que a fonte cita. Leia a coluna da fonte como a regra, e a do banco como a lista do que vigiar.</p>
        <p><b>A pista do -e.</b> É a que mais rende: ${lista(E_OK, 6)}... As exceções que a fonte lista: ${fonte("gen_e_neutros")} ${fonte("gen_e_masc")}. ${fonte("gen_e_fracos")}. No banco: ${E_NO.filter((w) => !/^Ge/.test(w)).map((w) => dd(w)).join(", ")}.</p>
        <p><b>A pista do Ge-.</b> Confere em ${ind("ge").certas.map((w) => dd(w)).join(", ")}; foge em ${ind("ge").falhas.slice(0, 8).map((w) => dd(w)).join(", ")}${ind("ge").falhas.length > 8 ? " e outras" : ""}, todas da lista de exceções da fonte ou formadas de outro jeito.</p>
        <p><b>Uma sílaba.</b> ${fonte("gen_mono")} No banco, ${ind("mono").ok} de ${ind("mono").n} palavras de uma sílaba são masculinas: é a pista mais fraca de todas, boa só como último recurso.</p>
        ${F.caixa("olimpiada", R`<p>Em texto de ciências em alemão, os substantivos abstratos dominam, e quase todos têm terminação que decide: ${["Geschwindigkeit", "Gleichung", "Lösung", "Wissenschaft", "Möglichkeit", "Theorie", "Funktion", "Element"].filter((w) => Z.nome(w)).map(ddp).join("; ")}. O gênero importa na leitura porque o artigo e o adjetivo mudam com ele, e é por eles que se acha quem faz o quê na frase (temas ${F.ret("alemao/DG03")} e ${F.ret("alemao/DG04")}).</p>`)}`),

      F.secao("sentido", "O gênero pelo sentido", R`
        <p>${fonte("gen_sentido")} A tabela da fonte, com palavras do banco em cada linha (a escolha das palavras é do site; em laranja, as que fogem) e a ressalva que a própria fonte faz:</p>
        ${tabSent("m")}${tabSent("f")}${tabSent("n")}
        ${F.demo("Regra 2: quando forma e sentido brigam, ganha a forma", R`<p><b>Afirmação.</b> ${fonte("gen_sentido_perde")} "As regras do parágrafo acima" são as de forma.</p>
          <p><b>Com exemplos primeiro.</b> (i) ${ddp("Mädchen")}: pelo sentido seria feminino, pela terminação -chen é neutro; o dicionário dá neutro. (ii) ${ddp("Fräulein")}: mesmo caso, com -lein. (iii) ${ddp("Säugling")}: pelo sentido (ser humano jovem) seria neutro, pela terminação -ling é masculino; o dicionário dá masculino, e a fonte cita essa palavra como ressalva.</p>
          <p><b>Em geral.</b> Na ordem de procura: primeiro a forma (composto e terminação), depois o sentido. É a ordem que os laboratórios deste tema usam.</p>`)}
        <p>E há palavras com dois gêneros: ${fonte("gen_dois")} No banco, o dicionário dá dois gêneros para ${Object.keys(DE.NOM).filter((w) => P(w).gs).map((w) => `${de(w, 16)} (${P(w).gs.map((g) => ART[g]).join(" ou ")})`).join(", ")}; elas ficam fora das medidas.</p>`),

      F.secao("compostos", "Palavras compostas", R`
        <p>${fonte("nom_compostos")} E o gênero: ${fonte("gen_composto")}</p>
        ${F.formula(R`\underbrace{\text{Haus}}_{\text{das}} + \underbrace{\text{Tür}}_{\text{die}} = \text{die Haustür} \qquad\qquad \underbrace{\text{Wörter}}_{} + \underbrace{\text{Buch}}_{\text{das}} = \text{das Wörterbuch}`, "No composto, a última parte dá o gênero")}
        ${F.demo("Regra 3: no composto, manda a última parte", R`<p><b>Afirmação.</b> O gênero de uma palavra composta é o da última parte.</p>
          <p><b>Com números primeiro.</b> O dicionário dá a etimologia de cada verbete, e nela as partes (por exemplo, ${de("Haus + Tür", 16)}). No banco há ${pc.n} compostos cuja última parte também está no banco: ${pc.certas.slice(0, 6).map((w) => `${dd(w)} ← ${dd(Z.composto(w).ult)}`).join("; ")}... O gênero é o da última parte em <b>${pc.ok} de ${pc.n}</b>.</p>
          <p><b>O plural vai junto.</b> Isto a fonte não diz; é contagem do site: o plural do composto termina como o plural da última parte em ${ppc.ok} de ${ppc.n} (${ppc.certas.slice(0, 3).map((w) => `${de(P(w).pl[0], 16)} como ${de(P(Z.composto(w).ult).pl[0], 16)}`).join("; ")}).</p>
          <p><b>Por que serve.</b> Palavra comprida assusta menos: ache a última parte, que costuma ser uma palavra curta e conhecida, e você tem o gênero e o plural da palavra toda.</p>`)}
        <div id="lab-composto"></div>`),

      F.secao("plural", "O plural", R`
        <p>${fonte("pl_formas")} ${fonte("pl_s")}</p>
        ${F.fig(figPlural, "Três plurais do dicionário. O artigo do plural é sempre die.")}
        <p>A fonte <b>não dá regra</b> para saber qual plural cada palavra faz. Ela diz o que é preciso saber de cada substantivo: ${fonte("nom_tres_formas")} É por isso que o dicionário cita o substantivo com três informações: o gênero, o genitivo e o plural (o genitivo fica para o tema ${F.ret("alemao/DG06")}). A tabela de modelos da fonte:</p>
        ${tabClasses}
        <p>No banco deste tema, ${pp.n} substantivos têm plural no dicionário. Comparando as letras do singular com as do plural (a classificação é do site):</p>
        ${tabPorG}
        <p>O que a contagem mostra (no banco, não como regra da fonte): dos ${femTot} femininos, ${femN} fazem o plural em -n ou -en; o plural em -er só aparece em neutros e masculinos (${pp.porG.f.er} femininos); ${pp.trema} dos ${pp.n} plurais ganham trema; e ${pp.fam.outro.length} trocam o fim da palavra em vez de acrescentar, como ${pp.fam.outro.slice(0, 4).map(plTxt).join(", ")}.</p>
        ${F.caixa("pegadinha", R`<p>Plural igual ao singular existe, e é comum: ${pp.fam.zero.filter((w) => !tipo(w).u).slice(0, 4).map(plTxt).join(", ")}. Nesses, só o artigo (e o verbo) mostram o plural. E há os que só mudam a vogal: ${pp.fam.zero.filter((w) => tipo(w).u).slice(0, 4).map(plTxt).join(", ")}.</p>`)}
        <div id="lab-plural"></div>
        <p>Agora escrevendo, nos dois sentidos:</p><div id="lab-plescreve"></div>`),

      F.secao("maiusculas", "A letra maiúscula", R`
        <p>${fonte("nom_maiuscula")} Vale no meio da frase, para nome comum e para nome próprio. Quem lê ganha um presente: os substantivos saltam aos olhos.</p>
        <p>Vale também para qualquer palavra que esteja <b>servindo de substantivo</b>. A tabela de sentidos tem essa linha entre os neutros: <q lang="en">${G.sent.find((s) => s.en.startsWith("Different parts")).en}</q> Do banco: ${["Leben", "Kochen"].filter((w) => Z.nome(w)).map(ddp).join(", ")}, verbos que viraram nomes e ganharam maiúscula e artigo neutro.</p>
        <div id="lab-maiuscula"></div>
        ${F.caixa("ponte", R`<p>O que este tema chama de "terminação" a linguística chama de sufixo derivacional: um pedaço que transforma uma palavra em outra de outra classe (o adjetivo ${de("frei", 16)} + -heit dá o substantivo ${dd("Freiheit")}). O dicionário registra isso na etimologia: no banco, ela confirma o sufixo em ${Object.keys(DE.DERIV).length} palavras (por exemplo ${Object.keys(DE.DERIV).filter((w) => ["-ung", "-heit", "-schaft", "-chen"].includes(DE.DERIV[w])).slice(0, 5).map((w) => `${de(w, 16)} com ${DE.DERIV[w]}`).join(", ")}). Nos dois casos, sufixo e composto, quem decide o gênero é o último pedaço da palavra.</p>`)}`),

      F.secao("treino", "Treino: pares com o artigo", R`<p>Seis substantivos, sempre com o artigo, para ligar ao sentido. Diga cada um em voz alta com o artigo: é assim que o gênero entra.</p><div id="lab-pares"></div>
        ${F.caixa("fisico", R`<p>Caderno de vocabulário em três colunas: artigo e palavra, plural, sentido. Uma cor por gênero ajuda. No Anki, ponha o artigo e o plural no mesmo cartão da palavra, nunca separados.</p>`, "Pense como quem treina")}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O tema em ramos. As palavras são do banco; as terminações, da tabela da fonte.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-genero"); e.outerHTML = F.lab("der, die ou das?", "lab-genero"); SIM.deGeneroQuiz(document.getElementById("lab-genero"), F);
    e = document.getElementById("lab-genregras"); e.outerHTML = F.lab("As terminações da fonte contra o dicionário", "lab-genregras"); SIM.deGeneroRegras(document.getElementById("lab-genregras"), F);
    e = document.getElementById("lab-composto"); e.outerHTML = F.lab("Palavra composta: a última parte manda", "lab-composto"); SIM.deCompostoLab(document.getElementById("lab-composto"), F);
    e = document.getElementById("lab-plural"); e.outerHTML = F.lab("Singular e plural, lado a lado", "lab-plural"); SIM.dePluralLab(document.getElementById("lab-plural"), F);
    e = document.getElementById("lab-plescreve"); e.outerHTML = F.lab("Escreva o plural", "lab-plescreve"); SIM.dePluralEscreve(document.getElementById("lab-plescreve"), F);
    e = document.getElementById("lab-maiuscula"); e.outerHTML = F.lab("Onde vai a letra maiúscula?", "lab-maiuscula"); SIM.deMaiuscula(document.getElementById("lab-maiuscula"), F);
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: palavra e sentido", "lab-pares"); SIM.dePares(document.getElementById("lab-pares"), F, { lista: SIM.de.nomes() });
  },
});
