/* Sânscrito SG14 · Numerais e indeclináveis.
   Nada de memória. Numerais: Wikipedia em inglês, "Sanskrit nominals", seção Numerals (SIM.SA.NUM: 1 a 10 em tema, a regra de concordância, a tabela de tri
   e catur, 11 a 19, dezenas, os números compostos que ela cita, números grandes até dez milhões, ordinais), mais as tabelas de declinação do Wiktionary dos
   numerais que as têm (NUM.dic: eka, tri, catur e, com uma tabela só para os três gêneros, pañcan a navan). Indeclináveis: Wikipedia em inglês,
   "Sanskrit grammar", seção Indeclinables (SIM.SA.INDECL: classes, partículas, tipos de conjunção com as palavras, interjeições, nomes de uma forma só).
   O gerador confere a tabela de tri e catur da Wikipedia contra o dicionário (42 de 42 formas).
   Duas formações MEDIDAS na hora contra as listas da fonte: (1) número composto "ingênuo" = prefixo de 11 a 19 + dezena: 4 de 7 (a própria fonte separa as
   exceções com um "mas"): o tema mostra que a regra NÃO serve; (2) ordinal das dezenas = nome + -tama: 9 de 10 (a que falha é uma grafia diferente na
   própria fonte, ṣaṣṭí × ṣaṣti-, mostrada como divergência).
   A fonte dá o TIPO de cada conjunção, não a tradução: o tema não traduz as conjunções (isso fica para os verbetes do dicionário, na Leitura). As traduções
   dos rótulos (tipos, emoções das interjeições, sentido das partículas) são do site. As linhas de números acima de dez milhões ficaram de fora: na cópia
   de texto da tabela o expoente se perdeu. dva (2) e daśan (10) não têm tabela no banco. Pares numeral + substantivo: montados pelo site. */
F.registrar("sanscrito/SG14", {
  retoma: ["SG05", "SG06", "SG08", "SG13"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, dv = Z.dv, N = SA.NUM, I = SA.INDECL, NT = SA.NOTAS, esc = F.escolha, nt = Z.nt, C7 = ["nom", "acc", "ins", "dat", "abl", "gen", "loc"];
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr)), cart = (t, s, o) => Z.cartao(t, s, D, o), dvi = (f) => dv(Z.deva(f));
    const TODOS = Z.numTodos(), gr = (g) => TODOS.filter((x) => x.grupo === g), pI = Z.placarNumIngenuo(), pO = Z.placarOrd(), nomeN = (n) => Z.numDe(n).forma;
    const lst = (l) => l.map((x) => `${nt(x.n)} ${dvi(x.forma)} <b>${x.forma}</b>`).join("; ");
    const tabTC = (nome) => `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>caso</th><th>masculino</th><th>neutro</th><th>feminino</th></tr>${C7.map((c) => `<tr><th>${Z.caso(c).pt}</th>${["m", "n", "f"].map((g) => `<td>${dvi(Z.numForma(nome, g, c))} <b>${Z.numForma(nome, g, c)}</b></td>`).join("")}</tr>`).join("")}</table></div>`;
    const semG = N.dic.filter((x) => x.gens.x), f1x = (x, c) => x.gens.x[c][0].filter((f) => !f.ved)[0], NOMES = ["deva", "putra", "aśva", "phala", "jala", "senā", "kanyā", "nadī"].map(Z.lema).filter(Boolean);
    const par = (nome, L, c) => { const nf = Z.forma(L, c, 2)[0], leit = Z.analisa(nf.iast, [L]).filter((a) => a.ni === 2 && a.caso !== "voc"), princ = Z.numCom(nome, L, c), certos = [...new Set(leit.map((a) => Z.numCom(nome, L, a.caso)).concat([princ]))]; return { nf, leit, princ, certos, erradas: SIM.emb(Z.numFormas(nome).filter((f) => !certos.includes(f))) }; };
    const CJ = I.conj, TIPOS = CJ.map((x) => x.pt), PAL = Z.conjPalavras(), PAL1 = PAL.filter((w) => /^[^ .-]+$/.test(w)), FAIXAS = [["de 1 a 4", "em número, gênero e caso"], ["de 5 a 19", "em número e caso, com uma forma só para os três gêneros"], ["de 20 em diante", "só em caso"]];
    const faixaDe = (n) => (n <= 4 ? 0 : n <= 19 ? 1 : 2), ordF = (k) => N.ord.filter((x) => x.f.endsWith(k));
    const mapa = SIM.ruMapaSvg({ centro: "1 a 10", sub: "os temas", ramos: [[1, 2, 3], [4, 5, 6], [7, 8], [9, 10]].map((g, i) => ({ nome: ["um a três", "quatro a seis", "sete e oito", "nove e dez"][i], sub: "", folhas: g.map((n) => ({ rot: String(n), forma: nomeN(n) })) })) }, Array(40).fill(true)).svg;

    const exemplos = F.exemplo({ titulo: "Numerais, passo a passo", casos: [
      { nome: "Ler um número composto", gerar: (p) => { const x = pg(N.juntos, p, 1), u = x.n % 10, d = x.n - u, r = Z.numIngenuo(x.n);
        return { enun: R`<p>A fonte dá o número ${dvi(x.forma)} <b>${x.forma}</b>. Que número é?</p>`, fig: cart(Z.deva(x.forma), x.forma),
          passos: [R`<p>(i) Procure a dezena no fim: <i>${nomeN(d)}</i> é ${d}${/^[aā]/.test(nomeN(d)) ? " (aqui a vogal inicial dela se fundiu com o fim da unidade)" : ""}.</p>`,
            R`<p>(ii) O que sobra na frente é a unidade: ${u} é <i>${nomeN(u)}-</i> em tema.</p>`,
            R`<p>(iii) A unidade vem antes da dezena: ${u} + ${d} = <b>${x.n}</b>.</p>`,
            R`<p>(iv) Cuidado ao montar: pegando o prefixo que a unidade tem em ${10 + u} (<i>${Z.numDe(10 + u).forma}</i>), sairia <i>${r}</i>; a fonte dá <b>${x.forma}</b>. ${r === x.forma ? "Aqui coincide." : "Aqui não coincide: por isso os compostos se aprendem pela lista."}</p>`], resp: String(x.n) }; } },
      { nome: "Três ou quatro, com um substantivo", gerar: (p) => { const nome = pg(["tri", "catur"], p, 0), L = pg(NOMES, p, 5), c = pg(C7, p, 2), x = par(nome, L, c);
        return { enun: R`<p>Que forma de <i>${nome}</i> (${nome === "tri" ? "três" : "quatro"}) acompanha ${dv(x.nf.d)} <i>${x.nf.iast}</i>, ${Z.caso(c).pt} plural de <i>${L.iast}</i> (${L.pt})? (Par montado pelo site.)</p>`, fig: Z.casas(["?", x.nf.d], D, { leit: [nome, x.nf.iast] }),
          passos: [R`<p>(i) A fonte: de um a quatro, o numeral concorda em número, gênero e caso. <i>${L.iast}</i> é ${Z.GEN[L.gen]}.</p>`,
            R`<p>(ii) <i>${nome}</i> só tem plural. No ${Z.GEN[L.gen]}${L.gen === "f" ? `, o tema é outro: <i>${nome === "tri" ? "tisṛ-" : "catasṛ-"}</i>` : ""}.</p>`,
            R`<p>(iii) ${Z.caso(c).pt[0].toUpperCase() + Z.caso(c).pt.slice(1)}: ${dvi(x.princ)} <b>${x.princ}</b>.</p>`,
            R`<p>(iv) Juntas, com o sandhi do final da primeira: <b>${Z.naFrase(x.princ, x.nf.iast)}</b>.</p>`], resp: x.princ }; } },
      { nome: "Fazer um ordinal", gerar: (p) => { const x = pg(N.ordOutros.filter((y) => y.n >= 20), p, 1), r = Z.ordTama(x.n), b = Z.numDe(x.n) || { forma: "śata" };
        return { enun: R`<p>Qual é o ordinal de ${nt(x.n)} (o ${nt(x.n)}º)?</p>`, fig: cart(Z.deva(b.forma) + " + तम", `${b.forma} + -tama`),
          passos: [R`<p>(i) O número é <i>${b.forma}</i>.</p>`,
            R`<p>(ii) De 20 em diante, os ordinais que a fonte dá terminam em <i>-tama</i>, colado no nome do número.</p>`,
            R`<p>(iii) <i>${b.forma.replace(/m$/, "")}</i> + <i>-tama</i> + a terminação do nominativo = <b>${r}</b>.</p>`,
            R`<p>(iv) Na fonte: <i>${x.forma}</i>${x.alt ? `, e também a forma curta <i>${x.alt}</i>` : ""}. ${r === x.forma ? "Confere." : "A fonte escreve diferente: veja a divergência no texto do tema."}</p>`], resp: x.forma }; } }] });

    const exNum = (n, nivel, grupo, d1) => F.exercicio({ n, nivel, gerar: (p) => { const l = gr(grupo), x = pg(l, p, n + 2); return { enun: R`<p>Que número é ${dvi(x.forma)} <b>${x.forma}</b>?</p>`, fig: cart(Z.deva(x.forma), x.forma), ...Z.alts(nt(x.n), SIM.emb(l.filter((y) => y !== x).map((y) => nt(y.n))).concat(TODOS.filter((y) => y.grupo !== grupo).slice(0, 4).map((y) => nt(y.n))), p), resp: nt(x.n),
      dicas: [R`<p>${d1}</p>`, R`<p>${grupo === "1 a 10" ? `Em latim, que a fonte põe ao lado: <i>${N.card[x.n - 1].latim}</i>.` : `Começa por <i>${x.forma.slice(0, 3)}</i>.`}</p>`], sol: R`<p><i>${x.forma}</i> é <b>${nt(x.n)}</b>.</p>` }; } });
    const exNome = (n, nivel, grupo, d1) => F.exercicio({ n, nivel, gerar: (p) => { const l = gr(grupo), x = pg(l, p, n); return { enun: R`<p>Como a fonte dá o número <b>${nt(x.n)}</b>?</p>`, fig: cart(nt(x.n), grupo), ...Z.alts(x.forma, SIM.emb(l.filter((y) => y !== x).map((y) => y.forma)), p), resp: x.forma,
      dicas: [R`<p>${d1}</p>`, R`<p>Começa por <i>${x.forma.slice(0, 2)}</i>.</p>`], sol: R`<p>${nt(x.n)}: ${dvi(x.forma)} <b>${x.forma}</b>.</p>` }; } });
    const exs = [
      exNum(1, "Físico", "1 a 10", "Os dez primeiros lembram os do latim e os do português."),
      exNome(2, "Físico", "11 a 19", "A unidade vem na frente de daśa."),
      exNum(3, "Físico", "dezenas", "As dezenas terminam em -śati, -śat ou -ti."),
      exNome(4, "Físico", "grandes", "Mil é sahasra; os outros nomes são próprios."),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const x = pg(N.ord, p, 3); return { enun: R`<p>Qual é o ordinal masculino de ${x.n} (o ${x.n}º), no nominativo singular?</p>`, fig: cart(Z.deva(nomeN(x.n)), `${nomeN(x.n)} → ${x.n}º`), ...Z.alts(x.m, SIM.emb(N.ord.filter((y) => y !== x).map((y) => y.m)).concat([nomeN(x.n) + "tamaḥ"]), p), resp: x.m,
        dicas: [R`<p>De 1º a 10º os ordinais não são em <i>-tama</i>: cada um tem a sua forma.</p>`, R`<p>Começa por <i>${x.m.slice(0, 3)}</i>.</p>`], sol: R`<p>${dvi(x.m)} <b>${x.m}</b>; no feminino, <i>${x.f}</i>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(N.ord, p, 4), outro = x.tema.slice(0, -1) + (x.f.endsWith("ā") ? "ī" : "ā"); return { enun: R`<p>O ordinal masculino de ${x.n} é <i>${x.m}</i>. Qual é o <b>feminino</b> que a fonte dá?</p>`, fig: Z.casas([Z.deva(x.m), "?"], D, { leit: ["masculino", "feminino"] }), ...Z.alts(x.f, [outro, x.tema + "ī", x.tema + "tamā", x.m, x.tema.slice(0, -1) + "ikā"], p), resp: x.f,
        dicas: [R`<p>A fonte marca o feminino com <i>-ā</i> ou com <i>-ī</i> ao lado de cada um.</p>`, R`<p>Em <i>-ā</i>: ${ordF("ā").map((y) => y.n + "º").join(", ")}. Em <i>-ī</i>: os outros.</p>`], sol: R`<p>${dvi(x.f)} <b>${x.f}</b>. Feminino em <i>-ā</i>: ${ordF("ā").map((y) => y.f).join(", ")}; em <i>-ī</i>: ${ordF("ī").map((y) => y.f).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const nome = pg(["tri", "catur"], p, 0), g = pg(["m", "n", "f"], p, 2), c = pg(C7, p, 2), f = Z.numForma(nome, g, c); return { enun: R`<p>Qual é o <b>${Z.caso(c).pt} ${Z.GENX[g]}</b> de <i>${nome}</i> (${nome === "tri" ? "três" : "quatro"})?</p>`, fig: cart(Z.deva(nome), `${nome} · só plural`), ...Z.alts(f, SIM.emb(Z.numFormas(nome).filter((x) => x !== f)), p), resp: f,
        dicas: [R`<p>${g === "f" ? `O feminino usa o tema <i>${nome === "tri" ? "tisṛ-" : "catasṛ-"}</i>.` : "Do instrumental em diante, o masculino e o neutro têm a mesma forma."}</p>`, R`<p>O nominativo desse gênero é <i>${Z.numForma(nome, g, "nom")}</i>.</p>`], sol: R`<p>${dvi(f)} <b>${f}</b>.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const nome = pg(["tri", "catur"], p, 1), L = pg(NOMES, p, 0), c = pg(C7, p, 5), x = par(nome, L, c); return { enun: R`<p>Que forma de <i>${nome}</i> (${nome === "tri" ? "três" : "quatro"}) concorda com ${dv(x.nf.d)} <i>${x.nf.iast}</i>, plural de <i>${L.iast}</i> (${L.pt}; ${Z.GEN[L.gen]})? (Par montado pelo site.)</p>`, fig: Z.casas(["?", x.nf.d], D, { leit: [nome, x.nf.iast] }), ...Z.alts(x.princ, x.erradas, p), resp: x.princ,
        dicas: [R`<p>Descubra o caso do substantivo; depois, a coluna do gênero dele.</p>`, R`<p>É ${[...new Set(x.leit.map((a) => Z.caso(a.caso).pt))].join(" ou ")} plural.</p>`], sol: R`<p><b>${x.certos.join("</b> ou <b>")}</b>: <i>${Z.naFrase(x.princ, x.nf.iast)}</i>.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const n = pg([3, 7, 25, 1, 12, 100, 4, 19, 20], p, 1), k = faixaDe(n), certo = FAIXAS[k][1]; return { enun: R`<p>Segundo a fonte, o numeral cardinal <b>${n}</b> concorda com o substantivo…</p>`, fig: cart(String(n), "concorda em quê?"), ...Z.alts(certo, FAIXAS.filter((x, i) => i !== k).map((x) => x[1]).concat(["em gênero e número, mas não em caso", "em nada: os numerais são indeclináveis"]), p), resp: certo,
        dicas: [R`<p>A fonte separa três faixas: 1 a 4; 5 a 19; 20 em diante.</p>`, R`<p>${n} está na faixa ${FAIXAS[k][0]}.</p>`], sol: R`<p><b>${certo[0].toUpperCase() + certo.slice(1)}</b> (${FAIXAS[k][0]}).</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const x = pg(N.juntos, p, 3), r = Z.numIngenuo(x.n), u = x.n % 10, d = x.n - u; return { enun: R`<p>Como a fonte dá o número <b>${x.n}</b> (${u} + ${d})?</p>`, fig: cart(`${u} + ${d}`, `${nomeN(u)}- + ${nomeN(d)}`), ...Z.alts(x.forma, [r, nomeN(u) + nomeN(d), nomeN(d) + nomeN(u), nomeN(u) + "ā" + nomeN(d), Z.numDe(10 + u).forma.replace(/[dḍ]aśam$/, "") + "a" + nomeN(d)].concat(N.juntos.filter((y) => y !== x).map((y) => y.forma)).filter((e) => e !== x.forma), p), resp: x.forma,
        dicas: [R`<p>A unidade vem antes da dezena, e a forma da unidade nem sempre é a do tema.</p>`, R`<p>Compare com ${10 + u}: <i>${Z.numDe(10 + u).forma}</i>. ${r === x.forma ? "Aqui o prefixo é o mesmo." : "Aqui o prefixo NÃO é o mesmo."}</p>`], sol: R`<p>${dvi(x.forma)} <b>${x.forma}</b>. ${r === x.forma ? "" : `Pelo prefixo de ${10 + u} sairia <i>${r}</i>, que não é a forma da fonte.`}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const x = pg(pO.linhas.filter((y) => y.ok), p, 2), b = Z.numDe(x.n) || { forma: "śata" }; return { enun: R`<p>Qual é o ordinal de ${nt(x.n)} (de <i>${b.forma}</i>), no masculino?</p>`, fig: cart(Z.deva(b.forma) + " + ?", `${b.forma} + ?`), ...Z.alts(x.fonte, [b.forma + "maḥ", b.forma.replace(/m$/, "") + "thaḥ", b.forma.replace(/m$/, "") + "īyaḥ", b.forma.replace(/m$/, "") + "tvaḥ"].concat(SIM.emb(pO.linhas.filter((y) => y !== x).map((y) => y.fonte))), p), resp: x.fonte,
        dicas: [R`<p>De 20 em diante, a fonte dá ordinais em <i>-tama</i>.</p>`, R`<p>Cole <i>-tamaḥ</i> no nome do número.</p>`], sol: R`<p><b>${x.fonte}</b> (${dvi(x.fonte)}).</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const x = pg(N.comp, p, 1), dg = SA.COMP.tipos.filter((t) => t.id === "dg" || t.id === "db").flatMap((t) => t.exemplos); return { enun: R`<p>A fonte: todos os numerais entram em compostos na forma do tema. O que quer dizer <b>${x.w}</b>?</p>`, fig: Z.casas(x.partes.map((y) => Z.deva(y)), D, { leit: x.partes }), ...Z.alts(x.pt, N.comp.filter((y) => y !== x).map((y) => y.pt).concat(SIM.emb(dg.map((y) => y.pt))), p), resp: x.pt,
        dicas: [R`<p>A primeira parte é o numeral: <i>${x.partes[0]}</i>.</p>`, R`<p>Na fonte: "${x.en}".</p>`], sol: R`<p>"<b>${x.pt}</b>" (na fonte: "${x.en}"; tradução do site). São os compostos com numeral do ${F.ret("sanscrito/SG13")}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Físico", gerar: (p) => { const w = pg(PAL1, p, 7), certos = Z.conjTipos(w); return { enun: R`<p>Em que tipo de conjunção a fonte lista ${dvi(w.replace(/[-. ]/g, ""))} <b>${w}</b>?</p>`, fig: cart(Z.deva(w.replace(/[-. ]/g, "")), w), ...Z.alts(certos[0], TIPOS.filter((t) => !certos.includes(t)), p), resp: certos[0],
        dicas: [R`<p>Os tipos da fonte: ${CJ.filter((x) => x.tipo).map((x) => x.pt).join("; ")}.</p>`, R`<p>Na mesma lista estão: ${CJ.find((x) => x.pt === certos[0]).palavras.filter((y) => y !== w).join(", ") || "só ela"}.</p>`], sol: R`<p><b>${certos.join("</b>; e também <b>")}</b>.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Físico", gerar: (p) => { const x = pg(I.part, p, 1); return { enun: R`<p>O que a fonte diz da partícula <b>${x.w}</b>?</p>`, fig: cart(x.w, "partícula"), ...Z.alts(x.pt, I.part.filter((y) => y !== x).map((y) => y.pt).concat(["marca o fim de uma obra", "marca o começo de uma obra", "liga duas palavras com o sentido de \"e\""]), p), resp: x.pt,
        dicas: [R`<p>A fonte lista três partículas mais comuns.</p>`, R`<p>Na fonte: "${x.en.slice(0, 40)}…".</p>`], sol: R`<p><i>${x.w}</i>: <b>${x.pt}</b> (na fonte: "${x.en}").</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Físico", gerar: (p) => { const cands = I.interj.flatMap((x) => x.palavras.map((w) => ({ w, x }))).filter((y) => I.interj.filter((z) => z.palavras.includes(y.w)).length === 1), y = pg(cands, p, 4); return { enun: R`<p>A interjeição <b>${y.w}</b> está, na fonte, na lista das que exprimem…</p>`, fig: cart(Z.deva(y.w), y.w), ...Z.alts(y.x.pt, I.interj.filter((z) => z !== y.x).map((z) => z.pt), p), resp: y.x.pt,
        dicas: [R`<p>São seis listas: ${I.interj.map((z) => z.pt).join("; ")}.</p>`, R`<p>Na mesma lista: ${y.x.palavras.filter((w) => w !== y.w).join(", ") || "só ela"}.</p>`], sol: R`<p><b>${y.x.pt[0].toUpperCase() + y.x.pt.slice(1)}</b> (na fonte: "${y.x.en}").</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const v = p ? 0 : esc([0, 1]), ops = ["só no dual", "no singular e no plural, mas não no dual", "só no plural", "nos três números", "em nenhum: é indeclinável"]; return v === 0 ? { enun: R`<p>Segundo a fonte, em que número se declina <i>dva</i> (dois)?</p>`, fig: cart(Z.deva("dva"), "dva"), ...Z.alts(ops[0], ops, p), resp: ops[0], dicas: [R`<p>Dois é o próprio dual.</p>`, R`<p>A fonte: "Dvá appears only in the dual."</p>`], sol: R`<p><b>Só no dual.</b> E <i>tri</i> e <i>catur</i>, só no plural.</p>` }
        : { enun: R`<p>Segundo a fonte, em que números se declina <i>eka</i> (um)?</p>`, fig: cart(Z.deva("eka"), "eka"), ...Z.alts(ops[1], ops, p), resp: ops[1], dicas: [R`<p>A fonte diz que uma das formas não ocorre.</p>`, R`<p>A tabela do dicionário tem as colunas: ${N.dic.find((x) => x.iast === "eka").cols.join(", ")}.</p>`], sol: R`<p><b>No singular e no plural</b>: a fonte diz que o dual não ocorre, e a tabela do dicionário só tem essas duas colunas.</p>` }; } }),
    ];
    const chefao = F.chefao({ titulo: "Contar e ligar, de cor",
      enun: R`<p>Sem consultar: (a) escreva os temas de 1 a 10 e os nomes de 11 a 19; (b) as dezenas de 20 a 90; (c) como a fonte dá 21, 23, 26 e 88, dizendo em quais o prefixo da unidade é o mesmo de 11 a 19; (d) o nominativo e o instrumental de <i>tri</i> e de <i>catur</i> nos três gêneros; (e) os ordinais de 1º a 10º, com o feminino; (f) em que tipo a fonte lista <i>ca</i>, <i>vā</i>, <i>tu</i>, <i>yadi</i>, <i>hi</i>, e o que ela diz de <i>atha</i> e de <i>iti</i>.</p>`,
      fig: cart("eka … daśa", "1 … 10", { f: 44 }),
      dicas: [R`<p>Em (c), compare cada um com 11, 13, 16 e 18.</p>`, R`<p>Em (d), o feminino usa <i>tisṛ-</i> e <i>catasṛ-</i>.</p>`],
      sol: R`<p>(a) ${N.card.map((x) => x.temas[0]).join(", ")}; ${N.onze.map((x) => x.forma).join(", ")}.</p><p>(b) ${N.dezenas.map((x) => x.forma).join(", ")}.</p>
        <p>(c) ${[21, 23, 26, 88].map((n) => { const l = pI.linhas.find((y) => y.n === n); return `${n}: <b>${l.fonte}</b> (${l.ok ? "mesmo prefixo" : "prefixo diferente: pela regra ingênua sairia <i>" + l.regra + "</i>"})`; }).join("; ")}.</p>
        <p>(d) ${["tri", "catur"].map((nome) => `<i>${nome}</i>: ${["m", "n", "f"].map((g) => `${Z.GENX[g].slice(0, 4)}. ${Z.numForma(nome, g, "nom")}, ${Z.numForma(nome, g, "ins")}`).join("; ")}`).join(". ")}.</p>
        <p>(e) ${N.ord.map((x) => `${x.m} (${x.f})`).join(", ")}.</p>
        <p>(f) ${["ca", "vā", "tu", "yadi", "hi"].map((w) => `<i>${w}</i>: ${Z.conjTipos(w).join("; ")}`).join(". ")}. <i>atha</i>: ${Z.conjTipos("atha").join("; ")}. <i>iti</i>: ${Z.conjTipos("iti").join("; ")}.</p>` });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · Contar e ligar</div>
        <div class="q">Dezoito é ${dvi(Z.numDe(18).forma)} <i>${Z.numDe(18).forma}</i>; oitenta e oito é ${dvi(Z.numDe(88).forma)} <i>${Z.numDe(88).forma}</i>. Nos dois, o oito vem na frente. E "três" não é uma palavra só: "três deuses" é ${dvi(Z.numForma("tri", "m", "nom"))} <i>${Z.numForma("tri", "m", "nom")}</i>, "três frutos" é ${dvi(Z.numForma("tri", "n", "nom"))} <i>${Z.numForma("tri", "n", "nom")}</i>, e com um feminino é ${dvi(Z.numForma("tri", "f", "nom"))} <i>${Z.numForma("tri", "f", "nom")}</i>. Quais números mudam com o gênero, e até onde?</div>
        <p>Este tema junta as palavras pequenas que amarram um texto: os <b>numerais</b>, que em sânscrito se declinam, e os <b>indeclináveis</b> (conjunções, partículas, interjeições), que nunca mudam de forma. Vale conhecê-los de vista.</p></div>
        ${F.chute({ q: "Em sânscrito, o numeral \"cinco\" muda de forma conforme o gênero do substantivo, como \"três\"?", ops: ["Muda: todo numeral tem masculino, feminino e neutro.", "Não: de 5 a 19 há uma forma só para os três gêneros; ele concorda em número e caso.", "Não muda nada: de cinco em diante os numerais são indeclináveis."], certa: 1, exp: "A fonte: de um a quatro, o numeral concorda em número, gênero e caso; de 5 a 19, em número e caso, com uma forma só para todos os gêneros; de 20 em diante, só em caso. A tabela do dicionário confirma: a de pañca chama-se \"gender-neutral\"." })}`),

      F.secao("laboratorio", "Laboratório: os números", R`<p>Todos os números que a fonte nomeia, por grupo.</p><div id="lab-lis"></div>`),

      F.secao("cardinais", "De um a dez, e daí para cima", R`
        <p>Com a lista primeiro. Os temas de 1 a 10, como a fonte os dá: ${lst(gr("1 a 10"))}.</p>
        ${F.demo("Regra 1: quem concorda com quê", R`<p><b>Regra.</b> A fonte: todos os números se declinam em todos os casos. <b>De um a quatro</b>, o cardinal concorda com o substantivo em número, gênero e caso; <b>de 5 a 19</b>, em número e caso, com uma forma só para os três gêneros; <b>de 20 em diante</b>, só em caso.</p>
          <p><b>Um e dois.</b> A fonte: <i>eka</i> se declina como um adjetivo pronominal (como <i>sarva</i>, do ${F.ret("sanscrito/SG08")}), mas o dual não ocorre; <i>dva</i> só aparece no dual.</p>
          <p><b>De cinco a nove, no dicionário</b> (a tabela se chama "gender-neutral" e só tem plural): ${semG.map((x) => `${x.n}: ${dv(f1x(x, "nom").d)} <b>${f1x(x, "nom").iast}</b>, instrumental <i>${f1x(x, "ins").iast}</i>`).join("; ")}.</p>`)}
        ${F.demo("Regra 2: três e quatro, com tema próprio no feminino", R`<p><b>Regra.</b> <i>tri</i> e <i>catur</i> só têm plural, e o feminino é feito de outro tema. A tabela é a da fonte (com <i>-ḥ</i> onde ela escreve <i>-s</i>); o gerador do site a comparou com as tabelas do dicionário: <b>${N.cruz.ok} de ${N.cruz.total}</b> formas iguais.</p>
          <p><b>três</b></p>${tabTC("tri")}<p><b>quatro</b></p>${tabTC("catur")}
          <p><b>O que observar.</b> Do instrumental em diante, masculino e neutro são iguais. O genitivo tem o <i>ṇ</i> da regra do ${F.ret("sanscrito/SG05")}: <i>${Z.numForma("tri", "m", "gen")}</i>, <i>${Z.numForma("catur", "m", "gen")}</i>.</p>`)}
        ${F.demo("Regra 3: de 11 a 99, a unidade vem na frente", R`<p><b>11 a 19</b> (como a fonte dá): ${lst(gr("11 a 19"))}.</p><p><b>Dezenas:</b> ${lst(gr("dezenas"))}.</p>
          <p><b>Compostos.</b> A fonte dá estes: ${lst(gr("compostos"))}, e separa os de 80 com um "mas".</p>
          <p><b>Uma regra que não serve</b> (medida agora). Parece natural montar o número composto com o prefixo que a unidade tem de 11 a 19 (<i>ekā-</i>, <i>dvā-</i>, <i>trayo-</i>, <i>ṣo-</i>, <i>aṣṭā-</i>) mais a dezena. Contra os ${pI.n} exemplos da fonte, isso acerta <b>${pI.ok}</b>:</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>número</th><th>regra ingênua</th><th>fonte</th><th></th></tr>${pI.linhas.map((l) => `<tr><th>${l.n}</th><td><i>${l.regra}</i></td><td><b>${l.fonte}</b></td><td>${l.ok ? "✓" : "✗"}</td></tr>`).join("")}</table></div>
          <p>Conclusão honesta: os compostos se aprendem pela lista. Para ler, basta reconhecer a dezena no fim e a unidade na frente.</p>
          <p><b>Centenas e números grandes.</b> A fonte escreve as centenas assim: <i>${N.centenas}</i>. E os grandes: ${lst(gr("grandes"))}.</p>`)}
        ${F.formula(R`\text{1 a 4: número, gênero e caso} \qquad \text{5 a 19: número e caso} \qquad \text{20 em diante: só caso}`, "Em que o numeral concorda com o substantivo")}
        <div class="figura">${mapa}</div>`),

      F.secao("laboratorio2", "Laboratório: as tabelas", R`<p>As tabelas do dicionário dos numerais que as têm; em três e quatro, com a forma da Wikipedia ao lado.</p><div id="lab-tab"></div>`),

      F.secao("ordinais", "Ordinais e compostos", R`
        <p>Com a lista primeiro. De 1º a 10º (masculino e feminino): ${N.ord.map((x) => `${x.n}º ${dvi(x.m)} <b>${x.m}</b>, <i>${x.f}</i>`).join("; ")}.</p>
        ${F.demo("Regra 4: primeiro a décimo se decoram; depois, -tama", R`<p><b>Regra.</b> Os dez primeiros ordinais têm forma própria; o feminino é em <i>-ā</i> (${ordF("ā").map((x) => x.n + "º").join(", ")}) ou em <i>-ī</i> (os outros). São adjetivos em -a: declinam-se como <i>deva</i>, <i>phala</i> e <i>senā</i> ou <i>nadī</i>.</p>
          <p><b>De 20 em diante</b>, os que a fonte dá: ${N.ordOutros.filter((x) => x.n >= 20).map((x) => `${nt(x.n)}º <i>${x.forma}</i>${x.alt ? ` (ou <i>${x.alt}</i>)` : ""}`).join("; ")}.</p>
          <p><b>Medida.</b> "Nome do número + <i>-tama</i>" reproduz <b>${pO.ok} de ${pO.n}</b>. ${pO.linhas.filter((l) => !l.ok).map((l) => `O que não bate é o ${l.n}º: a regra dá <i>${l.regra}</i> e a fonte escreve <i>${l.fonte}</i>. É a própria fonte que grafa a dezena de dois jeitos (<i>${Z.numDe(l.n).bruto}</i> na lista das dezenas): o site mostra a divergência e não escolhe.`).join(" ")}</p>`)}
        ${F.demo("Regra 5: numeral em composto", R`<p><b>Regra.</b> A fonte: todos os numerais podem entrar em compostos, como atributo, na forma do <b>tema</b>.</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>composto</th><th>sentido (tradução do site)</th><th>na fonte</th></tr>${N.comp.map((x) => `<tr><th>${dvi(x.junto)} ${x.w}</th><td>${x.pt}</td><td style="color:var(--ink2)">${x.en}</td></tr>`).join("")}</table></div>
          <p>São os compostos de numeral (dvigu) do ${F.ret("sanscrito/SG13")}.</p>`)}
        ${F.formula(R`\text{viṃśati} + \text{tama} = \text{viṃśatitama} \qquad \text{śata} + \text{tama} = \text{śatatama}`, "Ordinal de 20 em diante")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Ler a unidade depois da dezena</b>: <i>${Z.numDe(23).forma}</i> é 23, com o três na frente. (2) <b>Dar gênero a quem não tem</b>: de cinco em diante, a forma é uma só; quem muda com o gênero é só de um a quatro. (3) <b>Tomar <i>${Z.numForma("tri", "f", "nom")}</i> por outra palavra</b>: é o "três" do feminino, que não se parece com <i>${Z.numForma("tri", "m", "nom")}</i>.</p>`)}`),

      F.secao("indeclinaveis", "Indeclináveis: as palavras que não mudam", R`
        <p>Com exemplos primeiro. <i>ca</i>, <i>vā</i>, <i>tu</i>, <i>hi</i>, <i>iti</i>: palavras curtas, sem terminação nenhuma.</p>
        ${F.demo("Regra 6: o que é indeclinável, e as classes", R`<p><b>Regra.</b> A fonte: as palavras que não mudam de forma em caso, número e gênero são os <b>indeclináveis</b>; classificam-se em ${I.classes.map((c) => `${c.pt} <small style="color:var(--ink3)">(${c.en})</small>`).join(", ")}.</p>
          <p><b>Preposições.</b> A fonte: em sânscrito, a "preposição" é um indeclinável de sentido próprio que se <b>prefixa</b> aos verbos e aos derivados deles, modificando, intensificando ou até mudando de todo o sentido da raiz. Compare com os primeiros membros dos compostos adverbiais do ${F.ret("sanscrito/SG13")} (<i>anu-</i>, <i>upa-</i>, <i>prati-</i>).</p>
          <p><b>Advérbios.</b> A fonte: ou são formas fixas herdadas, ou se derivam de nomes, pronomes e numerais; o jeito típico de fazer um advérbio é usar o <b>acusativo singular neutro</b> de um nome ou adjetivo.</p>
          <p><b>Partículas.</b> A fonte dá as três mais comuns:</p><ul>${I.part.map((x) => `<li><b>${x.w}</b>: ${x.pt} <small style="color:var(--ink3)">("${x.en}")</small></li>`).join("")}</ul>`)}
        ${F.demo("Regra 7: as conjunções, por tipo", R`<p><b>Regra.</b> A fonte enumera os tipos principais de conjunção, com as palavras de cada um. Ela dá o tipo, não a tradução de cada palavra; o nome do tipo em português é do site.</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>tipo</th><th>na fonte</th><th>palavras</th></tr>${CJ.map((x) => `<tr><th>${x.pt}</th><td style="color:var(--ink2)">${x.tipo || x.en}</td><td>${x.palavras.map((w) => `<b>${w}</b>`).join(", ")}</td></tr>`).join("")}</table></div>
          <p><b>O que observar.</b> ${PAL.filter((w) => Z.conjTipos(w).length > 1).map((w) => `<i>${w}</i> está em ${Z.conjTipos(w).length} listas`).join("; ")}. E as conjunções de tempo vêm em pares, a primeira com <i>y-</i> e a segunda com <i>t-</i>: é o molde relativo e correlativo do ${F.ret("sanscrito/SG08")}.</p>
          <p><b>Interjeições</b> (por emoção, segundo a fonte): ${I.interj.map((x) => `${x.pt}: ${x.palavras.map((w) => `<i>${w}</i>`).join(", ")}`).join("; ")}.</p>
          <p><b>Nomes de uma forma só.</b> A fonte: alguns nomes têm uma única flexão e se comportam como indeclináveis; os mais comuns são ${I.misc.map((w) => `<i>${w}</i>`).join(", ")}.</p>`)}
        ${F.caixa("fisico", R`<p>Diante de uma palavrinha sem terminação de caso nem de pessoa: é indeclinável. Não tente declinar nem conjugar: procure no dicionário como está. Veja em que lista da fonte ela está, para saber que tipo de ligação faz. Diante de um número: ache a dezena no fim, a unidade na frente, e só então veja em que caso está.</p>`, "Pense como linguista")}`),

      F.secao("treino", "Treino", R`<p>Concordar três e quatro, reconhecer números e classificar conjunções.</p><div id="lab-con"></div><div id="lab-qui"></div><div id="lab-ind"></div>
        ${F.caixa("olimpiada", R`<p>O que se cobra dos numerais: ler um número composto, declinar <i>tri</i> e <i>catur</i> e dar um ordinal. O que rende decorar: de 1 a 10 em voz alta, as dezenas, e as duas tabelas de três e quatro. Dos indeclináveis não se cobra regra, cobra-se reconhecer: uma lista de vinte palavrinhas resolve boa parte de um verso.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p>Os números aparecem nos textos também dentro de compostos (${N.comp.map((x) => `<i>${x.w}</i>`).join(", ")}) e nos nomes das formas de verso, que se contam por sílabas: é o assunto do ${F.ret("sanscrito/SG15")}. O sentido exato de cada conjunção num texto fica para os verbetes do dicionário, na aba Leitura.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-lis"); e.outerHTML = F.lab("Os números que a fonte nomeia", "lab-lis"); SIM.saNumLista(document.getElementById("lab-lis"), F);
    e = document.getElementById("lab-tab"); e.outerHTML = F.lab("As tabelas dos numerais, por gênero", "lab-tab"); SIM.saNumTabela(document.getElementById("lab-tab"), F);
    e = document.getElementById("lab-con"); e.outerHTML = F.lab("Três e quatro concordam com o substantivo", "lab-con"); SIM.saNumConcorda(document.getElementById("lab-con"), F);
    e = document.getElementById("lab-qui"); e.outerHTML = F.lab("Que número é este?", "lab-qui"); SIM.saNumQuiz(document.getElementById("lab-qui"), F);
    e = document.getElementById("lab-ind"); e.outerHTML = F.lab("Indeclináveis: que tipo de conjunção?", "lab-ind"); SIM.saIndeclQuiz(document.getElementById("lab-ind"), F);
  },
});
