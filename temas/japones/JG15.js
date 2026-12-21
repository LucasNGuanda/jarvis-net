/* Japonês JG15 · Horas, datas e tempo.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese calendar" (os 12 meses, os 7 dias da semana com o elemento de cada um,
   os 31 dias do mês com a leitura, os três 旬; frases cal_*) e "Japanese counter word" (contadores de tempo, a coluna 時, 分, 日 e
   月 da tabela das exceções e a frase sobre 間, ct_kan). Tudo em SIM.JA.CAL e SIM.JA.NUMS (GERADOS). As duas páginas foram
   cruzadas pelo gerador: 15 dias e 3 meses que as duas escrevem batem.
   A seção da semana da fonte tem o aviso dos editores "unreferenced section": dito na tela.
   Do site, ditos na tela: a tradução; a regra do mês (número + gatsu: 9 de 12 com as leituras preferidas, 12 de 12 com shi, shichi,
   ku); a regra dos dias 11 a 31 (leitura on + nichi: 18 de 21 na primeira forma, 20 de 21 em alguma forma; foge hatsuka);
   hora de 1 a 12 = número + ji, com a tabela das exceções em 4, 7, 9; minutos só de 1 a 10 (o que as tabelas cobrem).
   Fora por falta de fonte: o ano (era e algarismos), "meia hora", manhã e tarde, a ordem ano-mês-dia. Conferência: tests/ja/JG15.js. */
F.registrar("japones/JG15", {
  retoma: ["JG14"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, C = JA.CAL, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const pm = Z.placarMes(), pma = Z.placarMes({ alt: true }), pd = Z.placarDia(), ph = Z.placarHora();
    const sem = (r) => String(r).replace(/[-\s]/g, "");
    const dia = (d) => Z.calDiaN(d), dr = (d) => sem(dia(d).r[0]), mes = (m) => C.meses[m - 1];
    const itDe = (kj) => Z.calItens().find((x) => x.kj === kj);
    const altIt = (kj, p) => { const it = itDe(kj); return Z.alts(it.r, Z.calErradas(it), p); };
    const tabMes = `<table class="tb"><tr><th>mês</th><th>escrita</th><th>leitura da fonte</th><th>número + gatsu (regra do site)</th></tr>${C.meses.map((m) => { const g = Z.calMesRegra(m.n), a = Z.calMesRegra(m.n, { alt: true }); return `<tr><td>${m.pt}</td><td>${jp(m.k)}</td><td><i>${m.r}</i></td><td><i>${g}</i>${g === m.r ? "" : ` × <b>com a alternativa: <i>${a}</i></b>`}</td></tr>`; }).join("")}</table>`;
    const tabDia = `<table class="tb"><tr>${[0, 1, 2].map(() => "<th>dia</th><th>escrita</th><th>leitura da fonte</th>").join("")}</tr>${Array.from({ length: 11 }, (_, i) => `<tr>${[0, 11, 22].map((o) => { const d = i + 1 + o; const x = dia(d); return x ? `<td>${d}${Z.calIrreg(x) ? " *" : ""}</td><td>${jp(x.k, 16)}</td><td><i>${x.r.join(" / ")}</i></td>` : "<td></td><td></td><td></td>"; }).join("")}</tr>`).join("")}</table>`;
    const tabSem = `<table class="tb"><tr><th>escrita</th><th>leitura</th><th>elemento (primeiro kanji)</th><th>dia</th></tr>${C.semana.map((w) => `<tr><td>${jp(w.k)}</td><td><i>${w.r}</i></td><td>${jp(w.el)} ${w.elemPt}</td><td>${w.pt}</td></tr>`).join("")}</table>`;
    const tabCont = `<table class="tb"><tr><th>contador</th><th>leitura</th><th>conta</th></tr>${C.cont.map((c) => `<tr><td>${jp(c.k.join(" / "))}</td><td>${c.kana.map((k, i) => `${jp(k, 16)} <i>${c.r[i]}</i>`).join(", ")}</td><td>${c.pt}</td></tr>`).join("")}</table>`;
    const tabJun = `<table class="tb"><tr><th>escrita</th><th>leitura</th><th>período</th></tr>${C.jun.map((j) => `<tr><td>${jp(j.k)}</td><td><i>${j.r}</i></td><td>${j.pt}</td></tr>`).join("")}</table>`;
    const tabHora = `<table class="tb"><tr><th>número</th><th>${jp("時")} (hora)</th><th>${jp("分")} (minutos)</th><th>${jp("日")} (dia)</th><th>${jp("月")} (mês)</th></tr>${JA.NUMS.exc.filter((l) => l.num !== "何" && ["ji", "fun", "nichi", "gatsu"].some((c) => l.c[c])).map((l) => `<tr><td>${l.num}</td>${["ji", "fun", "nichi", "gatsu"].map((c) => `<td><i>${l.c[c] || "·"}</i></td>`).join("")}</tr>`).join("")}</table>`;

    const exemplos = F.exemplo({ titulo: "Lendo datas e horas", casos: [
      { nome: "Um mês", gerar: (p) => { const m = mes(pg([4, 7, 9], p, 1)), g = Z.calMesRegra(m.n), a = Z.calMesRegra(m.n, { alt: true });
        return { enun: R`<p>Como se lê ${jp(m.k)} (${m.pt})?</p>`, fig: Z.casas([m.k.slice(0, -1), "月"], D, { marca: [1] }),
          passos: [R`<p>(i) ${N.cal_meses.pt.split(".").slice(0, 2).join(".")}.</p>`, R`<p>(ii) Com a leitura preferida do número (JG14) sairia <i>${g}</i>.</p>`,
            R`<p>(iii) Mas a fonte escreve <b><i>${m.r}</i></b>: com ${jp("月")} o número usa a outra leitura, a que dá <i>${a}</i>.</p>`, R`<p>(iv) Por isso a regra do site acerta ${pm.bate} de ${pm.total} meses com as leituras preferidas e ${pma.bate} de ${pma.total} com as alternativas.</p>`], resp: m.r }; } },
      { nome: "Um dia do começo do mês", gerar: (p) => { const d = pg([3, 4, 8], p, 1), x = dia(d);
        return { enun: R`<p>Como se lê ${jp(x.k)} (dia ${d})?</p>`, fig: Z.casas([x.k.slice(0, -1), "日"], D, { marca: [1] }),
          passos: [R`<p>(i) ${N.cal_dias.pt}</p>`, R`<p>(ii) Até o 10 não vale "número + nichi": o dia vem da lista da fonte.</p>`,
            R`<p>(iii) A lista dá <b><i>${x.r[0]}</i></b>.</p>`, R`<p>(iv) Compare com os números tradicionais do JG14: ${(JA.NUMS.trad.find((t) => t.n === d) || {}).r || ""}. O começo é parecido, o fim não.</p>`], resp: x.r[0] }; } },
      { nome: "Uma hora com minutos", gerar: (p) => { const [h, m] = pg([[4, 3], [9, 6], [7, 8]], p, 0), H = Z.calHora(h), M = Z.calMin(m);
        return { enun: R`<p>Como se lê ${jp(Z.NM_DIG[h] + "時" + Z.NM_DIG[m] + "分")} (${h}h0${m})?</p>`, fig: Z.casas([Z.NM_DIG[h] + "時", Z.NM_DIG[m] + "分"], D),
          passos: [R`<p>(i) Hora: número + ${jp("時")} <i>ji</i>. Para ${h}, a tabela das exceções escreve <b><i>${H.r}</i></b>.</p>`,
            R`<p>(ii) Minutos: número + ${jp("分")} <i>fun</i>, com a mudança de som do JG14.</p>`, R`<p>(iii) Para ${m}, a tabela escreve <b><i>${M.r.join(" / ")}</i></b>.</p>`, R`<p>(iv) Junto: <i>${H.r} ${M.r[0]}</i>.</p>`], resp: `${H.r} ${M.r[0]}` }; } }] });

    const regulares = C.meses.filter((m) => Z.calMesRegra(m.n) === m.r && m.n < 10).map((m) => m.k);
    const dias10 = C.dias.filter((x) => x.d <= 10).map((x) => x.k);
    const diasReg = C.dias.filter((x) => x.d > 10 && !Z.calIrreg(x)).map((x) => x.k);
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const k = pg(regulares, p, 2), it = itDe(k); return { enun: R`<p>Como se lê ${jp(k)} (${it.pt})?</p>`, fig: Z.cartao(k, "?", D), ...altIt(k, p), resp: it.r,
        dicas: [R`<p>Número + ${jp("月")}.</p>`, R`<p>${jp("月")} aqui se lê <i>gatsu</i>.</p>`], sol: R`<p><b>${it.r}</b>: número + <i>gatsu</i>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const m = mes(pg([4, 7, 9], p, 0)); return { enun: R`<p>Como se lê ${jp(m.k)} (${m.pt})?</p>`, fig: Z.cartao(m.k, "?", D), ...altIt(m.k, p), resp: m.r,
        dicas: [R`<p>4, 7 e 9 têm duas leituras (JG14).</p>`, R`<p>Com ${jp("月")} vale a que NÃO é a preferida na contagem.</p>`], sol: R`<p><b>${m.r}.</b> A preferida daria <i>${Z.calMesRegra(m.n)}</i>, que a fonte não usa.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const k = pg(dias10.slice(1), p, 3), it = itDe(k); return { enun: R`<p>Como se lê ${jp(k)} (${it.pt})?</p>`, fig: Z.cartao(k, "?", D), ...altIt(k, p), resp: it.r,
        dicas: [R`<p>Até o dia 10 a leitura é nativa.</p>`, R`<p>Termina em <i>-ka</i>.</p>`], sol: R`<p><b>${it.r}</b>, como a lista da fonte escreve.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const k = pg(diasReg, p, 4), it = itDe(k); return { enun: R`<p>Como se lê ${jp(k)} (${it.pt})?</p>`, fig: Z.cartao(k, "?", D), ...altIt(k, p), resp: it.r,
        dicas: [R`<p>Depois do 10, leitura on do número.</p>`, R`<p>Número + <i>nichi</i>.</p>`], sol: R`<p><b>${it.r}</b>: leitura on do número + <i>nichi</i>.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const w = pg(C.semana, p, 5), c = w.pt; return { enun: R`<p>Que dia da semana é ${jp(w.k)} (<i>${w.r}</i>)?</p>`, fig: Z.cartao(w.k, "?", D),
        ...Z.alts(c, C.semana.filter((x) => x !== w).map((x) => x.pt), p), resp: c, dicas: [R`<p>O primeiro kanji é o elemento.</p>`, R`<p>${jp(w.el)} = ${w.elemPt}.</p>`], sol: R`<p><b>${c}</b>: ${jp(w.el)} ${w.elemPt}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const h = pg([4, 7, 9], p, 1), H = Z.calHora(h); return { enun: R`<p>Como se lê ${jp(Z.NM_DIG[h] + "時")} (${h} horas)?</p>`, fig: Z.cartao(Z.NM_DIG[h] + "時", "?", D), ...altIt(Z.NM_DIG[h] + "時", p), resp: H.r,
        dicas: [R`<p>Número + <i>ji</i>, mas 4, 7 e 9 estão na tabela das exceções.</p>`, R`<p>São as mesmas alternativas do mês.</p>`], sol: R`<p><b>${H.r}</b>, pela tabela das exceções.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const m = pg([1, 3, 6, 8], p, 2), M = Z.calMin(m), c = M.r[0]; return { enun: R`<p>Como se lê ${jp(Z.NM_DIG[m] + "分")} (${m} ${m === 1 ? "minuto" : "minutos"})?</p>`, fig: Z.casas([Z.NM_DIG[m], "分"], D, { marca: [1] }),
        ...Z.alts(c, [Z.nmPref(m).r + "fun", Z.nmPref(m).r + "pun", Z.nmPref(m).r + "bun", "ippun", "sanpun", "roppun", "happun"].filter((r) => r !== c), p), resp: c,
        dicas: [R`<p>${jp("分")} começa com f: coluna h- da tabela das mudanças (JG14).</p>`, R`<p>O f vira p.</p>`], sol: R`<p><b>${c}</b>, pela tabela das exceções.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const j = pg(C.jun, p, 1), c = j.pt; return { enun: R`<p>Que parte do mês é ${jp(j.k)} (<i>${j.r}</i>)?</p>`, fig: Z.casas([j.k[0], "旬"], D),
        ...Z.alts(c, [...C.jun.filter((x) => x !== j).map((x) => x.pt), "o mês inteiro", "a última semana"], p), resp: c, dicas: [R`<p>${jp("上")} em cima, ${jp("中")} meio, ${jp("下")} embaixo.</p>`, R`<p>${N.cal_jun.pt}</p>`], sol: R`<p><b>${c}.</b></p>${tabJun}` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const c = "tsuitachi"; return { enun: R`<p>${jp("一日")} pode querer dizer "um dia" (contando) ou "dia 1" do mês. Como a fonte lê o dia 1 do mês?</p>`, fig: Z.cartao("一日", "dia 1", D),
        ...altIt("一日", p), resp: c, dicas: [R`<p>Não é <i>ichinichi</i>.</p>`, R`<p>${N.cal_tsuitachi.pt.split(",")[0]}.</p>`], sol: R`<p><b>${c}.</b> ${N.cal_tsuitachi.pt}</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = "hatsuka"; return { enun: R`<p>Qual é o único dia entre 11 e 31 que a regra "leitura on + nichi" não refaz?</p>`, fig: Z.cartao("二十日", "?", D),
        ...Z.alts(c, ["nijūnichi", "nijūka", "futsuka", "tōka"], p), resp: c, dicas: [R`<p>É um número redondo.</p>`, R`<p>O dia 20.</p>`], sol: R`<p><b>${c}</b> (${jp("二十日")}). A regra daria <i>nijūnichi</i>. Os dias 14 e 24 têm duas formas na fonte, e a primeira (<i>${dr(14)}</i>, <i>${dr(24)}</i>) também foge da regra.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const d = pg([14, 24], p, 0), c = dr(d); return { enun: R`<p>A fonte dá duas leituras para ${jp(dia(d).k)} (dia ${d}). Qual vem primeiro?</p>`, fig: Z.cartao(dia(d).k, "?", D),
        ...Z.alts(c, [sem(dia(d).r[1]), Z.calNum(d, true) + "nichi", Z.calNum(d) + "ka"].filter((r) => r !== c), p), resp: c,
        dicas: [R`<p>O fim parece o do dia 4.</p>`, R`<p>Dia 4 = <i>${dr(4)}</i>.</p>`], sol: R`<p><b>${c}</b>; a segunda é <i>${sem(dia(d).r[1])}</i>, que é a da regra.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "sem 間, 時間 vira erro; com 週, as duas formas são muito usadas"; return { enun: R`<p>Para dizer um período de tempo, a fonte diz que se junta ${jp("間")} <i>kan</i>. O que ela diz de ${jp("時間")} e de ${jp("週間")}?</p>`, fig: Z.casas(["時", "間"], D, { marca: [1] }),
        ...Z.alts(c, ["nos dois o 間 é obrigatório", "nos dois o 間 é opcional", "sem 間, 週間 vira erro; com 時, as duas formas são muito usadas", "os dois são raros"], p), resp: c, dicas: [R`<p>Em um deles, com e sem ${jp("間")} são os dois muito usados.</p>`, R`<p>${N.ct_kan.pt.split(".")[1]}.</p>`], sol: R`<p><b>${c}.</b> ${N.ct_kan.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "porque o ka de kagetsu já expressa a duração"; return { enun: R`<p>Por que, segundo a fonte, quase não se ouve <i>kagetsukan</i>?</p>`, fig: Z.casas(["ヶ月", "間"], D),
        ...Z.alts(c, ["porque é falta de educação", "porque só se usa na escrita", "porque 月 não aceita contadores", "porque kagetsu quer dizer outra coisa"], p), resp: c,
        dicas: [R`<p>É redundante.</p>`, R`<p>Olhe o ${jp("ヶ")}.</p>`], sol: R`<p><b>${c}.</b> ${N.ct_kan.pt.split(".").slice(-2).join(".")}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "os algarismos arábicos são quase a norma no dia a dia"; return { enun: R`<p>A lista dos dias está em numerais tradicionais (${jp("三日")}). O que a fonte diz da escrita ${jp("3日")}?</p>`, fig: Z.casas(["三日", "3日"], D),
        ...Z.alts(c, ["é errada", "só se usa em documentos oficiais", "lê-se diferente de 三日", "é coisa de criança"], p), resp: c, dicas: [R`<p>Pense num calendário de parede.</p>`, R`<p>"Muitíssimo comum".</p>`], sol: R`<p><b>${c}.</b> ${N.cal_arab.pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = "três meses (de duração)"; return { enun: R`<p>Qual é a diferença entre ${jp("三月")} e ${jp("三ヶ月")}? Diga o que o segundo quer dizer.</p>`, fig: Z.casas(["三月", "三ヶ月"], D),
        ...Z.alts(c, ["março", "três vezes por mês", "três de março", "o mês que vem"], p), resp: c, dicas: [R`<p>Um é nome de mês; o outro é período.</p>`, R`<p>${jp("ヶ月")} <i>kagetsu</i>: períodos de um mês.</p>`], sol: R`<p><b>${c}.</b> ${jp("三月")} <i>${mes(3).r}</i> é março; ${jp("ヶ月")} <i>kagetsu</i> conta ${C.cont.find((x) => x.r[0] === "kagetsu").pt}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const k = pg([...C.meses.filter((m) => m.n < 10).map((m) => m.k), ...dias10.filter((x) => !/[āīūēō]/.test(itDe(x).r))], p, 7), it = itDe(k);
        return { enun: R`<p>Escreva, em letras latinas, a leitura de ${jp(k)} (${it.pt}) que a fonte dá.</p>`, fig: Z.cartao(k, "?", D), txt: { v: it.todas || [it.r], rot: "leitura" }, resp: it.r,
          dicas: [R`<p>${it.tipo === "mês" ? "Número + gatsu (4, 7 e 9 com a outra leitura)." : "Leitura nativa + ka (o dia 1 é especial)."}</p>`, R`<p>Começa com <i>${it.r.slice(0, 2)}</i>.</p>`], sol: R`<p><b>${it.r}</b>.</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Um dia inteiro",
      enun: R`<p>Leia em voz alta, e escreva em letras latinas: (a) ${jp("四月十四日")}; (b) ${jp("七月二十日")}; (c) ${jp("九時十分")}; (d) diga que dia da semana é ${jp("木曜日")} e de onde vem o nome. (e) Em quais pedaços de (a), (b) e (c) a leitura do número que o JG14 dá como preferida não serve?</p>`,
      fig: Z.casas(["四月", "十四日", "七月", "二十日", "九時", "十分"], D),
      dicas: [R`<p>Mês: as alternativas de 4, 7 e 9. Dia: 14 e 20 estão entre os irregulares.</p>`, R`<p>Em (c), ${jp("九時")} está na tabela das exceções e ${jp("十分")} na das mudanças de som.</p>`],
      sol: R`<p><b>(a)</b> <i>${mes(4).r} ${dia(14).r.join(" / ")}</i>.</p>
        <p><b>(b)</b> <i>${mes(7).r} ${dr(20)}</i>.</p>
        <p><b>(c)</b> <i>${Z.calHora(9).r} ${Z.calMin(10).r.join(" / ")}</i> (a tabela das exceções; a das mudanças de som também dá <i>${Z.calMin(10).regra.join(" / ")}</i>).</p>
        <p><b>(d)</b> ${C.semana.find((w) => w.k === "木曜日").pt}: ${jp("木")} ${C.semana.find((w) => w.k === "木曜日").elemPt}. A seção da semana da fonte está marcada pelos editores como sem referências.</p>
        <p><b>(e)</b> Em ${jp("四月")} (<i>shi</i>, não <i>yon</i>), ${jp("七月")} (<i>shichi</i>), ${jp("九時")} (<i>ku</i>), ${jp("十四日")} (a primeira forma, <i>${dr(14)}</i>, usa o nome nativo do dia 4) e ${jp("二十日")} (nome próprio, <i>${dr(20)}</i>). Em ${jp("十分")} o número fica, mas o som muda: <i>${Z.calMin(10).r.join(" / ")}</i>. ${N.cal_dias.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "四月", sub: "shigatsu", ramos: [
      { nome: "meses", sub: "número + gatsu", folhas: [{ rot: "abril", forma: "四月" }, { rot: "julho", forma: "七月" }] },
      { nome: "dias", sub: "até 10: nativo", folhas: [{ rot: "dia 1", forma: "一日" }, { rot: "dia 20", forma: "二十日" }] },
      { nome: "semana", sub: "elemento + 曜日", folhas: [{ rot: "domingo", forma: "日曜日" }, { rot: "sábado", forma: "土曜日" }] },
      { nome: "horas", sub: "ji e fun", folhas: [{ rot: "4 horas", forma: "四時" }, { rot: "1 minuto", forma: "一分" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Horas, datas e tempo</div>
        <div class="q">${jp("四月")} é abril. Pela regra do JG14, 4 se lê <i>yon</i>, e ${jp("月")} aqui se lê <i>gatsu</i>. Então abril é <i>yongatsu</i>?</div></div>
        <p>Não: a fonte escreve <i>${mes(4).r}</i>. Neste tema: os meses, os dias do mês (com os dez primeiros, que têm nome próprio), os dias da semana, as horas e os minutos, e as palavras que contam tempo. Tudo com a leitura das fontes; o que o site monta é dito na tela.</p>
        ${F.chute({ q: "Como se lê 三日 (dia 3)?", ops: ["sannichi", "mikka", "mittsu"], certa: 1, exp: "mikka: até o dia 10 a fonte usa a leitura nativa do número, com o fim -ka." })}`),

      F.secao("meses", "Os meses", R`
        ${nota("cal_meses")}
        ${F.formula(R`\text{四} + \text{月} \to \textit{shi} + \textit{gatsu} = \textit{shigatsu}`, "Mês = número + gatsu, com 4, 7 e 9 na leitura alternativa")}
        ${tabMes}
        ${F.demo("A regra do mês, medida", R`
          <p>(i) <b>Com um número primeiro.</b> Março: ${jp("三")} <i>san</i> + <i>gatsu</i> = <i>sangatsu</i>. A fonte escreve <i>${mes(3).r}</i>.</p>
          <p>(ii) <b>A regra em geral.</b> Leitura do número (JG14) + <i>gatsu</i>.</p>
          <p>(iii) <b>A medida.</b> Com as leituras preferidas (yon, nana, kyū), refaz ${pm.bate} de ${pm.total}: fogem ${pm.foge.map((k) => jp(k)).join(", ")}. Trocando 4, 7 e 9 por <i>shi</i>, <i>shichi</i>, <i>ku</i>, refaz ${pma.bate} de ${pma.total}.</p>
          <p>(iv) Isso confirma o que o JG14 já dizia: alguns contadores aceitam só certas alternativas, e ${jp("月")} é um deles.</p>`)}
        <div id="lab-mes"></div>`),

      F.secao("dias", "Os dias do mês", R`
        ${nota("cal_dias")}${nota("cal_tsuitachi")}
        ${tabDia}
        <p><small>* = irregular: os dez primeiros, e os que a regra abaixo não dá como primeira forma.</small></p>
        ${F.demo("A regra dos dias 11 a 31, medida", R`
          <p>(i) <b>Com um número primeiro.</b> Dia 15: ${jp("十五")} <i>jūgo</i> + <i>nichi</i> = <i>jūgonichi</i>. A fonte: <i>${dia(15).r.join(" / ")}</i>.</p>
          <p>(ii) <b>A regra.</b> Leitura on do número + <i>nichi</i>. Como 7 tem a leitura on <i>shichi</i> (a kun é <i>nana</i>), o 17 sai <i>jūshichinichi</i>.</p>
          <p>(iii) <b>A medida.</b> Nos dias 11 a 31, a regra dá a primeira forma da fonte em ${pd.pri} de ${pd.total} e alguma das formas em ${pd.alguma} de ${pd.total}. Só ${pd.foge.map((k) => jp(k)).join(", ")} (<i>${dr(20)}</i>) foge de todo; ${pd.so2.map((k) => jp(k)).join(" e ")} batem só com a segunda forma.</p>`)}
        ${nota("cal_arab")}
        <div id="lab-dias"></div>
        <p>A fonte divide o mês em três ${jp("旬")} <i>jun</i>:</p>${nota("cal_jun")}${tabJun}`),

      F.secao("semana", "Os dias da semana", R`
        <p>Cada nome é um elemento + ${jp("曜日")} <i>yōbi</i>. <b>Atenção:</b> a seção da fonte sobre a semana está marcada pelos editores como sem referências ("unreferenced section"). O site mostra a tabela como a fonte a escreve.</p>
        ${tabSem}
        <div id="lab-semana"></div>
        ${F.caixa("pegadinha", R`<p><b>${jp("一日")} tem duas leituras.</b> Como dia do mês é <i>${dr(1)}</i>; contando dias de duração, a regra "número + contador" daria <i>ichinichi</i>. Da mesma forma, ${jp("三月")} é março e ${jp("三ヶ月")} são três meses de duração. ${nota("ct_kan")}</p>`)}`),

      F.secao("horas", "Horas, minutos e duração", R`
        ${F.formula(R`\text{九} + \text{時} \to \textit{kuji} \qquad \text{三} + \text{分} \to \textit{sanpun}`, "Hora = número + ji; minutos = número + fun, com a mudança de som")}
        <p>As colunas de tempo da tabela das exceções da fonte ("·" = a fonte não escreve, porque a forma é regular):</p>${tabHora}
        ${F.demo("As horas, medidas", R`
          <p>(i) As horas que a tabela lista são justamente as que "número + ji" erra: ${ph.bate} de ${ph.total} batem (${ph.foge.join("; ")}). São as alternativas de 4, 7 e 9.</p>
          <p>(ii) As outras horas (1, 2, 3, 5, 6, 8, 10, 11, 12) a fonte não escreve: o site as monta com "número + ji" e diz isso no laboratório.</p>
          <p>(iii) Os minutos seguem a tabela das mudanças de som do JG14 (coluna h-, porque f conta como h). As tabelas da fonte só cobrem de 1 a 10.</p>`)}
        <div id="lab-hora"></div>
        <p>Os contadores de tempo que a fonte lista (traduções do site):</p>${tabCont}
        <div id="lab-calquiz"></div>
        ${F.caixa("fisico", R`<p>Pense como num relógio de laboratório: o instante (${jp("九時")}, "às 9") e o intervalo (${jp("九時間")}, "9 horas de duração") são grandezas diferentes, e o japonês marca a diferença com ${jp("間")} <i>kan</i>.</p>`)}`),

      F.secao("treino", "Treino", R`
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: ler uma data inteira (mês + dia), principalmente com 4, 7, 9, 14, 20 e 24, ler horas com minutos de 1 a 10 e separar o instante da duração (${jp("時")} × ${jp("時間")}, ${jp("月")} × ${jp("ヶ月")}).</p>`)}
        ${F.caixa("ponte", R`<p>O que o JG14 mediu continua valendo: a regra "número + contador" acerta a maior parte, e as tabelas das fontes guardam o resto. Aqui a medida mostra que os nomes dos dias do mês são o pedaço mais irregular: ${C.dias.filter((x) => Z.calIrreg(x)).length} de ${C.dias.length} são irregulares.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Mês = número + <i>gatsu</i>; 4, 7 e 9: <i>shi</i>, <i>shichi</i>, <i>ku</i>.</li>
        <li>Dias 1 a 10: nomes nativos (<i>tsuitachi</i>, <i>futsuka</i>, <i>mikka</i>…); 11 em diante: on + <i>nichi</i>, menos <i>hatsuka</i> (20) e as primeiras formas de 14 e 24.</li>
        <li>Semana: elemento + <i>yōbi</i>.</li>
        <li>Hora: número + <i>ji</i> (<i>yoji</i>, <i>shichiji</i>, <i>kuji</i>); minutos: número + <i>fun</i> com a mudança de som.</li>
        <li>Duração: + ${jp("間")} <i>kan</i> (${jp("時間")}, ${jp("週間")}); meses de duração: ${jp("ヶ月")} <i>kagetsu</i>.</li></ul>
        ${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-mes"); e.outerHTML = F.lab("Os meses: número + gatsu", "lab-mes"); SIM.jaCalMes(document.getElementById("lab-mes"), F);
    e = document.getElementById("lab-dias"); e.outerHTML = F.lab("Os dias do mês", "lab-dias"); SIM.jaCalDias(document.getElementById("lab-dias"), F);
    e = document.getElementById("lab-semana"); e.outerHTML = F.lab("Que dia da semana é este?", "lab-semana"); SIM.jaCalSemana(document.getElementById("lab-semana"), F);
    e = document.getElementById("lab-hora"); e.outerHTML = F.lab("Que horas são?", "lab-hora"); SIM.jaCalHora(document.getElementById("lab-hora"), F);
    e = document.getElementById("lab-calquiz"); e.outerHTML = F.lab("Como se lê esta data ou hora?", "lab-calquiz"); SIM.jaCalQuiz(document.getElementById("lab-calquiz"), F);
  },
});
