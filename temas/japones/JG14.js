/* Japonês JG14 · Numerais e contadores.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese numerals" (tabela dos números com leitura on, kun e a preferida;
   centenas e milhares; exemplos 11, 17, 151, 302, 469, 2025; frases nm_*) e "Japanese counter word" (números tradicionais,
   contadores comuns por categoria, tabela das mudanças de som, tabela das exceções, frases de exemplo e de regra ct_*).
   Tudo em SIM.JA.NUMS (GERADO).
   Do site, ditos na tela: a tradução; os nomes curtos dos contadores; o leitor de números (refaz os 46 números que a fonte escreve
   com a leitura; só com a regra das mudanças de som, 45: erra 3000, sanzen); a regra "número + contador" pela tabela das
   mudanças de som (refaz 32 de 36 casos da fonte; erra sanzen, sangai, nanzen, nangai, que a fonte diz serem "um pouco diferentes";
   sem a tabela, 11). Leitura de número ou de número + contador que a fonte não escreve é montagem do site, dito na tela.
   Fora: os contadores de tempo (JG15), números acima de 億 além da tabela, frações e decimais. Conferência: tests/ja/JG14.js. */
F.registrar("japones/JG14", {
  retoma: ["JG04"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, NU = JA.NUMS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const pn = Z.placarNm(), pn0 = Z.placarNm({ soRegra: true }), pc = Z.placarCt(), pc0 = Z.placarCt({ semTabela: true }), CT = Z.ctLista(), IT = Z.ctItens();
    const nl = (n) => Z.nmLe(n), lr = (n) => nl(n).r, ft = (n) => `${nl(n).kj} (${lr(n)})`;
    const cex = (k) => NU.cex.find((x) => x.jp === k), ctd = (kj, r) => Z.ctDe(kj, r);
    const altN = (n, p) => Z.alts(lr(n), Z.nmErradas(n), p);
    const tabD = `<table class="tb"><tr><th>número</th><th>kanji</th><th>leitura on</th><th>leitura kun</th><th>a preferida</th></tr>${NU.tab.filter((x) => x.n <= 10 || [100, 1000, 10000, 1e8].includes(x.n)).map((x) => `<tr><td>${x.n.toLocaleString("pt-BR")}</td><td>${x.k.map((k) => jp(k)).join(" / ")}</td><td>${x.on.map((o) => `${jp(o.k)} <i>${o.r}</i>`).join(", ")}${x.onTx.length ? ` <i>(${x.onTx.join(", ")})</i>` : ""}</td><td>${x.kun.map((o) => `${jp(o.k)} <i>${o.r}</i>`).join(", ") || "—"}${x.arc ? " †" : ""}</td><td><b>${jp(x.pref.k)}</b> <i>${x.pref.r}</i></td></tr>`).join("")}</table>`;
    const tabM = `<table class="tb"><tr><th>×</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<th>${d}</th>`).join("")}</tr>${["100", "1000"].map((l) => `<tr><td>${(+l).toLocaleString("pt-BR")}</td>${NU.mult[l].map((c) => `<td>${c.map((x) => `<i>${x.r}</i>`).join("<br>")}</td>`).join("")}</tr>`).join("")}</table>`;
    const tabC = `<table class="tb"><tr><th>contador</th><th>leitura</th><th>conta</th></tr>${CT.map((c) => `<tr><td>${jp(c.k.join(" "))}</td><td>${c.kana.map((k, i) => `${jp(k, 16)} <i>${c.r[i]}</i>`).join(", ")}</td><td>${c.pt}${c.freq ? " <small>(a fonte marca: muito usado)</small>" : ""}</td></tr>`).join("")}</table>`;
    const COLS = ["k", "s", "t", "h", "f", "p", "w"];
    const tabE = `<table class="tb"><tr><th>número</th>${COLS.map((c) => `<th>${c}-</th>`).join("")}</tr>${NU.euf.map((e) => `<tr><td>${e.num} <i>${e.r}</i></td>${COLS.map((c) => `<td>${e.cols[c].map((x) => `<i>${x.r}-</i>`).join("<br>") || "·"}</td>`).join("")}</tr>`).join("")}</table>`;
    const tabX = `<table class="tb"><tr><th>número</th><th>${jp("つ")}</th><th>${jp("人")}</th><th>${jp("百")}</th><th>${jp("千")}</th><th>${jp("歳")}</th><th>${jp("階")}</th></tr>${NU.exc.filter((l) => l.num === "何" || +l.num <= 10).map((l) => `<tr><td>${l.num}</td>${["tsu", "nin", "hyaku", "sen", "sai", "kai"].map((c) => `<td><i>${l.c[c] || "·"}</i></td>`).join("")}</tr>`).join("")}</table>`;
    const exf = (k) => { const x = cex(k); return R`<p>${jp(x.jp, 20)} <i>${x.ro}</i><br><small>${x.gl}</small><br>${x.pt} <small>(tradução do site${x.en ? `; na fonte: "${x.en}"` : ""})</small></p>`; };

    const exemplos = F.exemplo({ titulo: "Lendo números e contadores", casos: [
      { nome: "Um número da fonte", gerar: (p) => { const x = pg(NU.ex.filter((e) => e.n > 100), p, 1), l = nl(x.n);
        return { enun: R`<p>Como se lê ${jp(x.k)} (${x.n.toLocaleString("pt-BR")})?</p>`, fig: Z.casas(l.partes.map((q) => q.kj), D, { leit: l.partes.map((q) => q.r) }),
          passos: [R`<p>(i) ${N.nm_maior.pt}</p>`, R`<p>(ii) Os pedaços: ${l.partes.map((q) => `${jp(q.kj)} = <i>${q.r}</i>`).join("; ")}.</p>`,
            R`<p>(iii) Junto: <b>${jp(l.k)}</b> (<i>${l.r}</i>).</p>`, R`<p>(iv) A fonte escreve <i>${x.r.join(" / ")}</i> ("${x.en}").</p>`], resp: l.r }; } },
      { nome: "Uma centena com mudança de som", gerar: (p) => { const d = pg([3, 6, 8], p, 1), c = NU.mult["100"][d - 1][0], f = Z.ctLe(d, Z.CT_COL.hyaku)[0];
        return { enun: R`<p>Como se lê ${jp(Z.NM_DIG[d] + "百")}?</p>`, fig: Z.casas([Z.NM_DIG[d], "百"], D, { marca: [1] }),
          passos: [R`<p>(i) Sem mudança seria <i>${Z.nmPref(d).r}hyaku</i>.</p>`, R`<p>(ii) ${N.nm_rendaku.pt}</p>`,
            R`<p>(iii) Na tabela das mudanças de som, a linha ${d} na coluna h- dá <i>${f.pref}-</i>: <b>${jp(f.k)}</b> (<i>${f.r}</i>).</p>`, R`<p>(iv) A tabela das centenas da fonte escreve <i>${c.r}</i>.</p>`], resp: c.r }; } },
      { nome: "Pessoas", gerar: (p) => { const n = pg([1, 2, 4], p, 2), l = NU.exc.find((x) => x.num === String(n)).c.nin;
        return { enun: R`<p>Como se diz "${n} ${n === 1 ? "pessoa" : "pessoas"}" com o contador ${jp("人")}?</p>`, fig: Z.cartao(Z.NM_DIG[n] + "人", "?", D),
          passos: [R`<p>(i) O contador de pessoas é ${jp("人")} <i>nin</i>: ${jp("三人")} <i>sannin</i>.</p>`, R`<p>(ii) ${N.ct_trad.pt}</p>`,
            R`<p>(iii) Para ${n}, a tabela das exceções escreve <b>${l}</b>.</p>`, R`<p>(iv) ${n <= 2 ? `Aqui entra o contador ${jp("り")} <i>ri</i>, que só aparece em ${jp("一人")} e ${jp("二人")}.` : N.ct_alt.pt}</p>`], resp: l }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const n = pg([4, 7, 9], p, 1), x = Z.nmLinha(n), c = x.pref.r;
        return { enun: R`<p>Qual é a leitura que a tabela da fonte dá como preferida para ${jp(x.k[0])} (${n})?</p>`, fig: Z.cartao(x.k[0], "?", D),
          ...Z.alts(c, [...new Set(["shi", "shichi", "ku", "yon", "nana", "kyū", "hachi", "roku"])].filter((r) => r !== c), p), resp: c,
          dicas: [R`<p>Há duas leituras para 4, 7 e 9.</p>`, R`<p>${N.ct_alt.pt.split(".").slice(1).join(".")}</p>`], sol: R`<p><b>${c}.</b> ${N.nm_yon.pt}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(NU.ex.filter((e) => e.n !== 17), p, 3); return { enun: R`<p>Como se lê ${jp(x.k)} (${x.n.toLocaleString("pt-BR")})?</p>`, fig: Z.cartao(x.k, "?", D), ...altN(x.n, p), resp: lr(x.n),
        dicas: [R`<p>Do maior para o menor.</p>`, R`<p>Pedaços: ${nl(x.n).partes.map((q) => q.kj).join(" + ")}.</p>`], sol: R`<p><b>${lr(x.n)}.</b> A fonte escreve <i>${x.r.join(" / ")}</i>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const d = pg([3, 6, 8], p, 2), n = d * 100; return { enun: R`<p>Como se lê ${jp(nl(n).kj)} (${n})?</p>`, fig: Z.casas([Z.NM_DIG[d], "百"], D), ...altN(n, p), resp: lr(n),
        dicas: [R`<p>3, 6 e 8 mudam o som de hyaku.</p>`, R`<p>h vira b ou p.</p>`], sol: R`<p><b>${lr(n)}</b>, como a tabela das centenas da fonte escreve.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const n = pg([3000, 8000], p, 0); return { enun: R`<p>Como se lê ${jp(nl(n).kj)} (${n.toLocaleString("pt-BR")})?</p>`, fig: Z.casas([Z.NM_DIG[n / 1000], "千"], D), ...altN(n, p), resp: lr(n),
        dicas: [R`<p>Olhe a linha 1000 da tabela da fonte.</p>`, R`<p>${n === 3000 ? "O s fica sonoro." : "O 8 dobra a consoante."}</p>`], sol: R`<p><b>${lr(n)}.</b> ${n === 3000 ? "Pela tabela das mudanças de som sairia <i>sansen</i>; a fonte escreve <i>sanzen</i>: é um dos casos em que 千 é \"um pouco diferente\"." : "Igual à tabela das mudanças de som (linha 8, coluna s-)."}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const c = "ichiman"; return { enun: R`<p>Como se lê ${jp("一万")} (10.000)?</p>`, fig: Z.cartao("一万", "?", D),
        ...Z.alts(c, ["man", "jūsen", "issen", "hyakuman"], p), resp: c, dicas: [R`<p>100 é só hyaku, e 1000 é só sen. E 10.000?</p>`, R`<p>A partir de 万 o "um" aparece.</p>`], sol: R`<p><b>${c}.</b> ${N.nm_ichi.pt}</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const c = "四百六十九"; return { enun: R`<p>Como se escreve 469 em numerais chineses?</p>`, fig: Z.cartao("469", "?", D),
        ...Z.alts(c, ["四六九", "四百六九", "四千六十九", "四百六十百九"], p), resp: c, dicas: [R`<p>${N.nm_maior.pt}</p>`, R`<p>Não é posicional: 60 é "seis dez".</p>`], sol: R`<p><b>${c}</b>: ${jp("四百")} + ${jp("六十")} + ${jp("九")}. A fonte lê <i>${NU.ex.find((x) => x.n === 469).r[0]}</i>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const c = pg([ctd("本"), ctd("枚"), ctd("冊"), ctd("台"), ctd("匹")], p, 1), certo = `${c.k[0]} (${c.r[0]})`;
        return { enun: R`<p>Que contador a fonte dá para ${c.pt.split(":").slice(-1)[0].split(";")[0].trim()}?</p>`, fig: Z.cartao("三?", "san…", D),
          ...Z.alts(certo, CT.filter((x) => x !== c && x.r[0] !== "ri").map((x) => `${x.k[0]} (${x.r[0]})`), p), resp: certo,
          dicas: [R`<p>Pense na forma da coisa.</p>`, R`<p>Comprida? Plana? Máquina? Animal? Livro?</p>`], sol: R`<p><b>${certo}</b>: ${c.pt}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const n = pg([1, 3, 6], p, 1), f = Z.ctLe(n, { k: "ほん", r: "hon" })[0], c = f.r;
        return { enun: R`<p>Pela tabela das mudanças de som, como se lê ${jp(Z.NM_DIG[n] + "本")}?</p>`, fig: Z.casas([Z.NM_DIG[n], "本"], D, { marca: [1] }),
          ...Z.alts(c, [Z.nmPref(n).r + "hon", Z.nmPref(n).r + "bon", Z.nmPref(n).r + "pon", "ippon", "sanbon", "roppon"].filter((r) => r !== c), p), resp: c,
          dicas: [R`<p>本 começa com h-.</p>`, R`<p>Linha ${n}, coluna h-: <i>${f.pref}-</i>.</p>`], sol: R`<p><b>${c}</b> (${jp(f.k)}).${n === 3 ? ` A fonte escreve ${jp("三本")} <i>sanbon</i> na frase dos lápis.` : ""}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const n = pg([1, 2, 4, 7], p, 2), r = NU.exc.find((x) => x.num === String(n)).c.nin;
        return { enun: R`<p>Como se lê ${jp(Z.NM_DIG[n] + "人")} (${n} ${n === 1 ? "pessoa" : "pessoas"}), segundo a tabela das exceções?</p>`, fig: Z.cartao(Z.NM_DIG[n] + "人", "?", D),
          ...Z.alts(r, ["hitori", "futari", "yonin", "shichinin", "ichinin", "ninin", "yonnin", "nananin"].filter((x) => x !== r), p), resp: r,
          dicas: [R`<p>${N.ct_trad.pt}</p>`, R`<p>${n <= 2 ? "Números nativos + り." : "Uma das alternativas de 4 e 7."}</p>`], sol: R`<p><b>${r}.</b> ${n > 2 ? N.ct_alt.pt : `${jp("一人")} e ${jp("二人")} usam o contador ${jp("り")}.`}</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const t = pg(NU.trad.filter((x) => x.n < 10), p, 2); return { enun: R`<p>Na tabela dos números tradicionais da fonte, como se lê ${jp(t.k)} (${t.n})?</p>`, fig: Z.cartao(t.k, "?", D),
        ...Z.alts(t.r, NU.trad.filter((x) => x !== t).map((x) => x.r), p), resp: t.r, dicas: [R`<p>São os números nativos com o contador geral つ.</p>`, R`<p>Em hiragana: ${jp(t.kana)}.</p>`], sol: R`<p><b>${t.r}</b> (${jp(t.kana)}).</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = "a primeira fala de três lápis específicos; a segunda, de três lápis quaisquer"; return { enun: R`<p>Qual a diferença, segundo a fonte, entre ${jp("三本の鉛筆を下さい")} e ${jp("鉛筆を三本下さい")}?</p>`, fig: Z.casas(["三本の鉛筆", "鉛筆を三本"], D),
        ...Z.alts(c, ["nenhuma, são iguais", "a primeira é polida; a segunda, simples", "a primeira fala de três lápis quaisquer; a segunda, de três específicos", "a segunda está errada"], p), resp: c,
        dicas: [R`<p>Onde está o número + contador: antes do substantivo ou antes do verbo?</p>`, R`<p>${N.ct_pos.pt.split(".")[0]}.</p>`], sol: R`<p><b>${c}.</b> ${N.ct_pos.pt}</p>${exf("三本の鉛筆を下さい")}${exf("鉛筆を三本下さい")}` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "三階 pode ser sankai ou sangai; 三回 só sankai"; return { enun: R`<p>${jp("三階")} ("terceiro andar") e ${jp("三回")} ("três vezes"): o que a fonte diz das leituras?</p>`, fig: Z.casas(["三階", "三回"], D),
        ...Z.alts(c, ["os dois só sankai", "os dois só sangai", "三階 só sankai; 三回 sankai ou sangai", "三階 só sangai; 三回 só sangai"], p), resp: c,
        dicas: [R`<p>São homófonos, mas a fonte separa os dois.</p>`, R`<p>Um deles segue a tabela das mudanças; o outro é "um pouco diferente".</p>`], sol: R`<p><b>${c}.</b> ${N.ct_kai.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "a primeira vez"; return { enun: R`<p>O que quer dizer ${jp("一回目")} (<i>ikkaime</i>)?</p>`, fig: Z.casas(["一回", "目"], D, { marca: [1] }),
        ...Z.alts(c, ["uma vez", "uma vez por dia", "cada vez", "nenhuma vez"], p), resp: c, dicas: [R`<p>${jp("目")} transforma a quantidade em posição.</p>`, R`<p>Cardinal × ordinal.</p>`], sol: R`<p><b>${c}.</b> ${N.ct_ord.pt} ${N.ct_ord2.pt}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "uma pessoa de cada vez (uma pessoa cada)"; return { enun: R`<p>O que quer dizer ${jp("一人ずつ")} (<i>hitori-zutsu</i>)?</p>`, fig: Z.casas(["一人", "ずつ"], D, { marca: [1] }),
        ...Z.alts(c, ["só uma pessoa", "a primeira pessoa", "uma pessoa sozinha (sem companhia)", "mais de uma pessoa"], p), resp: c, dicas: [R`<p>ずつ forma números distributivos.</p>`, R`<p>Número + contador + ずつ.</p>`], sol: R`<p><b>${c}.</b> ${N.nm_zutsu.pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = "o 2 e o 5 ficam com vogal longa: nī e gō"; return { enun: R`<p>Segundo a fonte, o que muda na leitura dos algarismos num número de telefone?</p>`, fig: Z.casas(["にい", "ごお"], D),
        ...Z.alts(c, ["o 4 vira shi e o 7 vira shichi", "todos os algarismos ganham o contador つ", "o 0 vira zero e o 1 vira hitotsu", "nada muda"], p), resp: c, dicas: [R`<p>São dois algarismos de uma sílaba.</p>`, R`<p>Escritos ${jp("にい")} e ${jp("ごお")}.</p>`], sol: R`<p><b>${c}.</b> ${N.nm_tel.pt}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const it = pg(IT.filter((x) => !/[āīūēō]/.test(x.r) && x.col !== "tsu" && x.n !== "何"), p, 4);
        return { enun: R`<p>Escreva, em letras latinas, a leitura de ${jp(it.kj)} que a tabela das exceções da fonte dá.</p>`, fig: Z.cartao(it.kj, "?", D), txt: { v: Z.ctItemAceitas(it), rot: "leitura" }, resp: it.r,
          dicas: [R`<p>Número + contador, com a mudança de som.</p>`, R`<p>Linha ${it.n} da tabela das mudanças.</p>`], sol: R`<p><b>${it.r}</b>.</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Contando de verdade",
      enun: R`<p>(a) Leia 1.500 e 15.000.000 e diga por que a fonte dá duas leituras para cada um. (b) Pela tabela das mudanças de som, leia ${jp("一本")}, ${jp("三本")}, ${jp("六匹")}, ${jp("八枚")} e ${jp("十冊")}. (c) Por que ${jp("三千")} e ${jp("三階")} escapam dessa tabela? (d) Diga 1, 2, 3 e 4 pessoas com ${jp("人")}.</p>`,
      fig: Z.casas(["一本", "三本", "六匹", "八枚", "十冊"], D),
      dicas: [R`<p>Em (a), procure o que a fonte diz de ${jp("一")} antes de ${jp("千")}.</p>`, R`<p>Em (b), a primeira consoante do contador decide a coluna; 枚 começa com m.</p>`],
      sol: R`<p><b>(a)</b> ${N.nm_issen.pt} O leitor do site dá ${ft(1500)} e ${ft(15000000)}.</p>
        <p><b>(b)</b> ${[[1, "本", "hon", "ほん"], [3, "本", "hon", "ほん"], [6, "匹", "hiki", "ひき"], [8, "枚", "mai", "まい"], [10, "冊", "satsu", "さつ"]].map(([n, kj, r, k]) => `${jp(Z.NM_DIG[n] === "〇" ? "十" : (n === 10 ? "十" : Z.NM_DIG[n]) + kj)}: ${Z.ctLe(n, { k, r }).map((f) => `<i>${f.r}</i>`).join(" ou ")}`).join("; ")} (${jp("八枚")} não muda: m não está nas colunas da tabela; ${jp("六匹")} <i>roppiki</i> é o exemplo da fonte).</p>
        <p><b>(c)</b> ${N.ct_kai.pt}</p>
        <p><b>(d)</b> ${[1, 2, 3, 4].map((n) => { const c = NU.exc.find((x) => x.num === String(n)).c.nin; return `${jp(Z.NM_DIG[n] + "人")} <i>${c || "sannin"}</i>`; }).join(", ")}. ${jp("三人")} segue a regra (a célula da tabela fica vazia; a fonte escreve <i>san-nin</i> numa frase de exemplo).</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "三本", sub: "sanbon", ramos: [
      { nome: "números", sub: "do maior ao menor", folhas: [{ rot: "302", forma: "三百二" }, { rot: "10.000", forma: "一万" }] },
      { nome: "contador", sub: "depois do número", folhas: [{ rot: "compridas", forma: "本" }, { rot: "planas", forma: "枚" }] },
      { nome: "som muda", sub: "1, 3, 6, 8, 10", folhas: [{ rot: "1 + kai", forma: "一回" }, { rot: "6 + hiki", forma: "六匹" }] },
      { nome: "exceções", sub: "nativos", folhas: [{ rot: "1 pessoa", forma: "一人" }, { rot: "2 pessoas", forma: "二人" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Numerais e contadores</div>
        <div class="q">Em japonês não se diz "dois cachorros" juntando ${jp("二")} e ${jp("犬")}: a fonte diz que isso não é gramatical. Diz-se ${jp("二匹の犬")} ou ${jp("犬二匹")}. O que é esse ${jp("匹")} no meio?</div></div>
        <p>${jp("匹")} é um <b>contador</b>: uma palavra que vem colada no número e diz que tipo de coisa se conta (aqui, animais pequenos). Neste tema: como se leem os números, de 1 a centenas de milhões, quais contadores a fonte lista, e as mudanças de som que aparecem quando número e contador se juntam (${jp("一")} + ${jp("回")} = <i>ikkai</i>).</p>
        ${F.chute({ q: "Como se lê 六百 (600)?", ops: ["rokuhyaku", "roppyaku", "rokubyaku"], certa: 1, exp: "roppyaku: o ku do 6 some e o h vira p dobrado. É o exemplo que a própria fonte dá de mudança de som." })}`),

      F.secao("numeros", "Os números", R`
        ${nota("nm_escrita")}
        ${tabD}
        <p><small>† = leitura antiga, segundo a fonte.</small></p>
        ${nota("nm_cardinal")}${nota("nm_yon")}
        ${F.formula(R`469 = \text{四}\,\text{百} + \text{六}\,\text{十} + \text{九} \;\to\; \textit{yon-hyaku roku-jū kyū}`, "Do maior para o menor, zeros subentendidos")}
        ${nota("nm_maior")}${nota("nm_ichi")}
        ${F.demo("O leitor de números, medido na fonte", R`
          <p>(i) <b>Com um número primeiro.</b> 2025 = 2 × 1000 + 2 × 10 + 5: ${jp("二千")} <i>nisen</i>, ${jp("二十")} <i>nijū</i>, ${jp("五")} <i>go</i>. A fonte: <i>${NU.ex.find((x) => x.n === 2025).r[0]}</i>.</p>
          <p>(ii) <b>A regra em geral.</b> Corte em grupos de quatro algarismos (億, 万, unidades). Em cada grupo: milhares, centenas, dezenas, unidades, cada pedaço com a leitura da tabela; 10 sozinho é <i>jū</i>, 100 é <i>hyaku</i>, 1000 é <i>sen</i>, mas o grupo de 万 com valor 1 é <i>ichiman</i>.</p>
          <p>(iii) <b>Centenas e milhares.</b> Aqui o som muda. ${nota("nm_rendaku")}</p>${tabM}
          <p>(iv) <b>A medida.</b> O leitor refaz ${pn.bate} de ${pn.total} números que a fonte escreve com a leitura (as tabelas, os exemplos e as frases). Se as centenas e os milhares saírem da regra das mudanças de som (seção seguinte) em vez da tabela, refaz ${pn0.bate}: erra ${pn0.foge.join("; ")}.</p>`)}
        <div id="lab-leitor"></div><div id="lab-nmquiz"></div>
        ${nota("nm_tel")}`),

      F.secao("contadores", "Os contadores", R`
        ${nota("ct_def")}${nota("ct_sozinho")}
        ${exf("二匹の犬")}${exf("紙二枚")}${exf("パン一斤")}${exf("パン一枚")}
        <p>Os contadores comuns que a fonte lista (sem os de tempo, que ficam para o JG15; os nomes e as traduções são do site):</p>${tabC}
        ${nota("ct_hiki")}
        <div id="lab-qual"></div>
        ${nota("ct_pos")}${exf("三本の鉛筆を下さい")}${exf("鉛筆を三本下さい")}`),

      F.secao("som", "Número + contador: as mudanças de som", R`
        ${nota("ct_euf")}${nota("ct_var")}
        <p>A tabela da fonte (linha = número; coluna = primeira consoante do contador; "·" = sem mudança):</p>${tabE}
        ${F.formula(R`\text{一} + \text{回} \to \textit{ik}\underline{\textit{k}}\textit{ai} \qquad \text{六} + \text{匹} \to \textit{ro}\underline{\textit{pp}}\textit{iki}`, "A forma da tabela entra no lugar do número, e a consoante do contador se ajusta")}
        ${F.demo("A regra do site, medida", R`
          <p>(i) Ache a linha do número e a coluna da primeira consoante do contador (ch e ts contam como t-, sh como s-).</p>
          <p>(ii) Se a casa tem forma (ex.: <i>ipp-</i>), ela entra no lugar do número e a consoante do contador vira a da casa: <i>ipp-</i> + <i>hon</i> = <i>ippon</i>. Se a casa está vazia, número + contador sem mudança.</p>
          <p>(iii) <b>A medida.</b> Contra as células preenchidas da tabela das exceções (colunas ${jp("分")}, ${jp("百")}, ${jp("千")}, ${jp("歳")}, ${jp("階")}), as tabelas das centenas e milhares e os exemplos ${jp("一回")} e ${jp("六匹")}: a regra refaz ${pc.bate} de ${pc.total}. Sem a tabela das mudanças, ${pc0.bate}. Erra ${pc.foge.join(", ")}.</p>`)}
        ${nota("ct_kai")}
        <div id="lab-som"></div>
        ${F.caixa("pegadinha", R`<p><b>Pessoas e coisas em geral não seguem a tabela.</b> ${nota("ct_trad")}</p>${tabX}<p>As células vazias são as regulares (a fonte não escreve a forma).</p>`)}
        ${nota("ct_alt")}${nota("ct_crianca")}
        <div id="lab-ctquiz"></div>
        ${F.caixa("fisico", R`<p>Pense como num sistema de unidades: o número sozinho não diz o que se mede; o contador é a "unidade". E, como em física, a unidade certa depende do que se mede (${jp("本")} para comprido, ${jp("枚")} para plano). A fonte mostra que trocar a unidade muda a quantidade: ${jp("パン一斤")} é um pão inteiro; ${jp("パン一枚")}, uma fatia.</p>`)}
        ${nota("ct_ord")}${nota("ct_ord2")}${nota("nm_zutsu")}`),

      F.secao("treino", "Treino", R`
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: ler números grandes (com 万 e as centenas que mudam de som), escolher o contador pela forma da coisa e ler número + contador, principalmente com 1, 3, 6, 8 e 10 e com as exceções de pessoas (${jp("一人")}, ${jp("二人")}, ${jp("四人")}).</p>`)}
        ${F.caixa("ponte", R`<p>A fonte diz que os números japoneses são "multiplicativos e aditivos", e não posicionais: ${jp("二十")} é "dois dez". Com grupos de quatro algarismos (万, 億), 15.000.000 se lê "mil e quinhentos 万", e não "quinze milhões". É a mesma conta, com outra base de agrupamento.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Preferidas: ${[4, 7, 9].map((n) => `${n} <i>${Z.nmPref(n).r}</i>`).join(", ")}; 10 <i>jū</i>, 100 <i>hyaku</i>, 1000 <i>sen</i>, 10.000 <i>ichiman</i>.</li>
        <li>Centenas que mudam: ${[3, 6, 8].map((d) => `<i>${NU.mult["100"][d - 1][0].r}</i>`).join(", ")}; milhares: <i>sanzen</i>, <i>hassen</i>.</li>
        <li>Contador depois do número: ${["本", "枚", "冊", "台", "匹", "個", "人"].map((k) => jp(k)).join(" ")}.</li>
        <li>Pessoas: <i>hitori</i>, <i>futari</i>, <i>sannin</i>, <i>yonin</i>.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-leitor"); e.outerHTML = F.lab("Leia um número", "lab-leitor"); SIM.jaNmLeitor(document.getElementById("lab-leitor"), F);
    e = document.getElementById("lab-nmquiz"); e.outerHTML = F.lab("Como se lê este número?", "lab-nmquiz"); SIM.jaNmQuiz(document.getElementById("lab-nmquiz"), F);
    e = document.getElementById("lab-qual"); e.outerHTML = F.lab("Que contador se usa?", "lab-qual"); SIM.jaCtQual(document.getElementById("lab-qual"), F);
    e = document.getElementById("lab-som"); e.outerHTML = F.lab("Número + contador: as mudanças de som", "lab-som"); SIM.jaCtSom(document.getElementById("lab-som"), F);
    e = document.getElementById("lab-ctquiz"); e.outerHTML = F.lab("Como se lê este número com contador?", "lab-ctquiz"); SIM.jaCtQuiz(document.getElementById("lab-ctquiz"), F);
  },
});
