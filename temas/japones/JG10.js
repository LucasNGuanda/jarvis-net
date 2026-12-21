/* Japonês JG10 · Passado e negativo.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese conjugation (ren'yōkei base)" (seção Perfective: frases pf_*, tabela de
   conjugação do perfectivo, frases de exemplo), "Japanese negative form conjugation (mizenkei base)" (frases ng_*, tabela de conjugação
   do negativo, frases de exemplo) e "Japanese conjugation" (seção Politeness stylization: pares simples → polido e frases po_*).
   A tabela das mudanças de som (onbin) e o banco de verbos são os do JG09 (SIM.JA.VERBS). Tudo em SIM.JA.PASS (GERADO).
   Do site, ditos na tela: a tradução; a regra do -ta (continuativa + mudança de som da tabela + た ou だ; grupo 2: tira o る + た),
   medida contra a tabela do perfectivo (dá a forma com glosa em 18 de 25 verbos regulares e uma forma da mesma linha nos outros 7:
   os sete verbos em -う de que a tabela dá primeiro a forma em -うた; sem a exceção, 行く também); a regra do -nai (a do JG09), medida na
   tabela do negativo (20 de 21; 有る dá primeiro 無い, como a fonte avisa); o -nakatta (い final → かった: 6 de 6); os polidos
   (ます → ません, ました, ませんでした: 6 de 6 pares da fonte). Forma montada só pela regra é sempre marcada como tal.
   Fora: as formas regionais e antigas das tabelas (-n, -nu, -zu, -nanda; a tabela as traz e o site só as mostra como "outras formas");
   os verbos compostos com する e em -zuru da tabela do negativo; o -ta dos adjetivos (JG11).
   Conferência à parte: tests/ja/JG10.js. */
F.registrar("japones/JG10", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, PS = JA.PASS, VS = JA.VERBS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const um = (a) => [...new Set(a)], GC = Z.VB_CURTO, TA = PS.ta, NAI = PS.nai, ft = (f) => `${f.k} (${f.r})`, fh = (f) => `${jp(f.k)} (<i>${f.r}</i>)`;
    const xa = (L, k) => L.find((x) => x.k === k), vh = (x) => `${jp(x.k)} (<i>${x.rs.join(" / ")}</i>)`;
    const pt = Z.placarPa("ta"), pt0 = Z.placarPa("ta", { semExc: true }), pn = Z.placarPa("nai"), pk = Z.placarNakatta(), pp = Z.placarPol();
    const godT = TA.filter((x) => x.grupo === "godan" && Z.paBate(x, "ta") === "pri" && x.k !== "行く"), ichT = TA.filter((x) => x.grupo === "ichidan"), uta = TA.filter((x) => Z.paBate(x, "ta") === "var");
    const godN = NAI.filter((x) => x.grupo === "godan" && Z.paBate(x, "nai") === "pri"), ichN = NAI.filter((x) => x.grupo === "ichidan"), irrT = TA.filter(Z.paIrreg), irrN = NAI.filter(Z.paIrreg);
    const sorT = Z.paSorteaveis("ta"), sorN = Z.paSorteaveis("nai"), ONB = VS.onbin, aru = xa(NAI, "有る"), iku = xa(TA, "行く");
    const altF = (x, forma, p) => Z.alts(ft(x.f), Z.paErradas(x, forma).map(ft), p);
    const ON_TXT = ONB.map((b) => `${b.fins.map((f) => f[0]).join(" ")}: ${b.pt}`).concat(["し: fica como está (não está na tabela)"]);
    const onDe = (x) => { const i = Z.vbKana(x.k.slice(-1), "i"); const b = ONB.find((y) => y.fins.some((f) => f[0] === i.h)); return b ? `${b.fins.map((f) => f[0]).join(" ")}: ${b.pt}` : ON_TXT[4]; };
    const POL = PS.pol, polS = POL.filter((p) => p.t !== "masu");
    const FRT = Z.paFrases("ta"), FNT = um(FRT.map((f) => f.fnpt));
    const MESMO = [["読む", "呼ぶ"], ["勝つ", "狩る"], ["言う", "行く"]].map(([a, b]) => [xa(TA, a), xa(TA, b)]);
    const comMasu = Z.vbs().filter((v) => v.f.masu && !Z.vbIrreg(v)), kaku = Z.vb("書く");
    const casas = (x) => Z.paCasas(x);
    const tabOn = `<table class="tb"><tr><th>forma continuativa termina em</th><th>o que a fonte diz</th><th>exemplos da fonte (forma -te)</th></tr>${ONB.map((b) => `<tr><td>${b.fins.map((f) => `${jp(f[0])} <i>${f[1]}</i>`).join(", ")}</td><td>${b.pt}</td><td>${b.ex.map((e) => `${jp(e.antes[0])} → ${jp(e.k)} <i>${e.r}</i>`).join("<br>")}</td></tr>`).join("")}</table>`;
    const tabT = (L, forma) => `<table class="tb"><tr><th>dicionário</th><th>tradução do site</th><th>grupo</th><th>forma da fonte (com glosa)</th><th>outras formas na mesma linha</th><th>regra do site</th></tr>${L.map((x) => { const b = Z.paBate(x, forma), g = Z.paRegra(x, forma);
      return `<tr><td>${vh(x)}</td><td>${x.pt}</td><td>${GC[x.grupo]}</td><td>${fh(x.f)}<br><small lang="en">"${x.f.en}"</small></td><td><small>${x.var.length ? x.var.map((v) => `${jp(v.k)} <i>${v.r}</i>`).join("<br>") : "nenhuma"}</small></td><td>${b === null ? "irregular: da tabela" : b === "pri" ? "igual" : b === "var" ? `${jp(g.k)}: outra forma da linha` : `<b>${g.k}</b>`}</td></tr>`; }).join("")}</table>`;
    const tabPol = `<table class="tb"><tr><th>simples</th><th>polido</th><th>sentido (tradução do site)</th></tr>${POL.map((p) => `<tr><td><i>${p.de}</i></td><td><i>${p.para}</i></td><td>${p.pt}</td></tr>`).join("")}</table>`;
    const frHtml = (f) => R`<p>${Z.paFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small><br><small>Função, segundo a fonte: <b>${f.fnpt}</b>.</small></p>`;

    const exemplos = F.exemplo({ titulo: "Do dicionário ao passado e ao negativo", casos: [
      { nome: "Passado de um verbo do grupo 1", gerar: (p) => { const x = pg(godT, p, 5), g = Z.paTaRegra(x), i = Z.vbKana(x.k.slice(-1), "i");
        return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 1. Monte o passado simples (-ta).</p>`, fig: Z.casas([x.k.slice(0, -1), i.h, "→", g.k.slice(-2)], D, { marca: [3] }),
          passos: [R`<p>(i) Forma continuativa: o último kana vai para a coluna do i, ${jp(x.k.slice(-1))} → ${jp(i.h)}.</p>`,
            R`<p>(ii) Procure ${jp(i.h)} na tabela das mudanças de som: ${onDe(x)}.</p>`,
            R`<p>(iii) ${g.passos[2]}: <b>${jp(g.k)}</b> (<i>${g.r}</i>).</p>`,
            R`<p>(iv) A tabela da fonte dá ${fh(x.f)}, "${x.f.en}". Bate.</p>`], resp: `${g.k} (${g.r})` }; } },
      { nome: "Negativo e passado de um verbo do grupo 2", gerar: (p) => { const x = pg(ichN, p, 6), y = xa(TA, x.k), g = Z.paNaiRegra(x), k = Z.paNakatta(g.k, g.r);
        return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 2. Monte o negativo simples e o passado negativo.</p>`, fig: Z.casas([x.k.slice(0, -1), "ない", "なかった"], D, { marca: [1, 2] }),
          passos: [R`<p>(i) Grupo 2: o ${jp("る")} sai, ${jp(x.k)} → ${jp(x.k.slice(0, -1))}.</p>`,
            R`<p>(ii) Junte ${jp("ない")}: <b>${jp(g.k)}</b> (<i>${g.r}</i>). A tabela da fonte dá ${fh(x.f)}.</p>`,
            R`<p>(iii) ${jp("ない")} é gramaticalmente um adjetivo; o passado dele é <i>nakatta</i>. Troque o ${jp("い")} final por ${jp("かった")}: <b>${jp(k.k)}</b> (<i>${k.r}</i>).</p>`,
            R`<p>(iv) ${y ? `E o passado afirmativo, da tabela: ${fh(y.f)}.` : `O passado afirmativo, pela regra: ${jp(x.k.slice(0, -1) + "た")} (<i>${x.r.slice(0, -2)}ta</i>).`}</p>`], resp: `${g.k}; ${k.k}` }; } },
      { nome: "Do simples ao polido", gerar: (p) => { const x = pg(polS, p, 2), base = POL.find((q) => q.t === "masu" && (x.de.startsWith("kak") || x.de === "kaita" ? q.de === "kaku" : q.de === "aru"));
        return { enun: R`<p>A fonte dá a forma simples <i>${x.de}</i> ("${x.pt}"). Qual é a forma polida?</p>`, fig: Z.cartao(x.de, x.pt, D),
          passos: [R`<p>(i) Ache a forma polida do não passado afirmativo do mesmo verbo: <i>${base.de}</i> → <i>${base.para}</i>.</p>`,
            R`<p>(ii) <i>${x.de}</i> é ${x.t === "masen" ? "negativo, não passado" : x.t === "mashita" ? "afirmativo, passado" : "negativo, passado"}.</p>`,
            R`<p>(iii) Troque o <i>masu</i> por <i>${x.t === "masen" ? "masen" : x.t === "mashita" ? "mashita" : "masen deshita"}</i>: <b><i>${x.para}</i></b>.</p>`,
            R`<p>(iv) É o par que a fonte escreve.</p>`], resp: x.para }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const x = pg(godT, p, 2), c = ft(x.f); return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 1. Qual é o passado simples que a tabela da fonte dá?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), ...altF(x, "ta", p), resp: c,
        dicas: [R`<p>Primeiro a forma continuativa (coluna do i); depois a tabela das mudanças de som.</p>`, R`<p>${onDe(x)}.</p>`], sol: R`<p><b>${c}.</b> ${Z.paTaRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const x = pg(ichT, p, 1), c = ft(x.f); return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 2. Qual é o passado simples?</p>`, fig: Z.casas([x.k.slice(0, -1), "る"], D, { marca: [1] }), ...altF(x, "ta", p), resp: c,
        dicas: [R`<p>No grupo 2, o último kana é sempre ${jp("る")}.</p>`, R`<p>Tire o ${jp("る")} e junte ${jp("た")}.</p>`], sol: R`<p><b>${c}.</b> ${Z.paTaRegra(x).passos.join("; ")}. É o que a tabela da fonte escreve.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(godT, p, 4), c = onDe(x), i = Z.vbKana(x.k.slice(-1), "i"); return { enun: R`<p>No passado de ${vh(x)}, a forma continuativa termina em ${jp(i.h)}. O que a tabela das mudanças de som manda fazer?</p>`, fig: Z.casas([x.k.slice(0, -1), i.h, "+ た"], D, { marca: [1] }), ...Z.alts(c, ON_TXT, p), resp: c,
        dicas: [R`<p>A tabela tem quatro linhas; ${jp("し")} não está em nenhuma.</p>`, R`<p>Procure ${jp(i.h)} na primeira coluna.</p>`], sol: R`<p><b>${c}.</b> Resultado: ${fh(x.f)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const x = pg(godN, p, 3), c = ft(x.f); return { enun: R`<p>${vh(x)}, "${x.pt}", é do grupo 1. Qual é o negativo simples (-nai)?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), ...altF(x, "nai", p), resp: c,
        dicas: [R`<p>${N.ng_regra.pt}</p>`, R`<p>Grupo 1: o último kana vai para a coluna do a (${jp("う")} vira ${jp("わ")}).</p>`], sol: R`<p><b>${c}.</b> ${Z.paNaiRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const c = `${aru.f.k} (${aru.f.r})`; return { enun: R`<p>Pela regra, o negativo de ${jp("有る")} (<i>aru</i>, "${aru.pt}") seria ${jp("有らない")} (<i>aranai</i>). Que forma a tabela da fonte dá primeiro, com a glosa?</p>`, fig: Z.cartao("有る", "aru", D), ...Z.alts(c, ["有らない (aranai)", "有りない (arinai)", "有ない (anai)", "有るない (arunai)"], p), resp: c,
        dicas: [R`<p>A fonte avisa que a forma regular quase não se usa.</p>`, R`<p>${N.ng_aru.pt}</p>`], sol: R`<p><b>${c}.</b> ${N.ng_aru.pt} A tabela traz ${jp("有らない")} só como outra forma da mesma linha.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(godN.concat(ichN), p, 1), k = Z.paNakatta(x.f.k, x.f.r), c = `${k.k} (${k.r})`; return { enun: R`<p>O negativo simples é ${fh(x.f)}. Qual é o passado negativo?</p>`, fig: Z.cartao(x.f.k, x.f.r, D),
        ...Z.alts(c, [`${x.f.k}た (${x.f.r}ta)`, `${x.f.k.slice(0, -2)}なった (${x.f.r.slice(0, -3)}natta)`, `${x.f.k}でした (${x.f.r} deshita)`, `${x.f.k.slice(0, -1)}った (${x.f.r.slice(0, -1)}tta)`], p), resp: c,
        dicas: [R`<p>${N.pf_nakatta.pt}</p>`, R`<p>Troque o ${jp("い")} final de ${jp("ない")} por ${jp("かった")}.</p>`], sol: R`<p><b>${c}.</b> ${N.pf_nakatta.pt}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const x = pg(polS, p, 3), c = x.para; return { enun: R`<p>Qual é a forma polida que a fonte dá para <i>${x.de}</i> ("${x.pt}")?</p>`, fig: Z.cartao(x.de, x.pt, D), ...Z.alts(c, um(POL.map((q) => q.para)), p), resp: c,
        dicas: [R`<p>Decida duas coisas: afirmativo ou negativo? passado ou não passado?</p>`, R`<p>-masu, -masen, -mashita, -masen deshita.</p>`], sol: R`<p><b>${c}.</b> ${N["po_" + x.t].pt}</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const forma = p ? "ta" : esc(["ta", "nai"]), L = forma === "ta" ? irrT : irrN, x = pg(L, p, 1), c = ft(x.f);
        const er = x.k === "する" ? (forma === "ta" ? ["すった (sutta)", "すた (suta)", "しった (shitta)", "せた (seta)"] : ["さない (sanai)", "すらない (suranai)", "すない (sunai)", "せない (senai)"]) : (forma === "ta" ? ["来った (kutta)", "来いた (kuita)", "来た (kuta)", "来んだ (kunda)"] : ["来らない (kuranai)", "来なかった (konakatta)", "来ない (kunai)", "来かない (kukanai)"]);
        return { enun: R`<p>Qual é o ${forma === "ta" ? "passado simples" : "negativo simples"} de ${vh(x)}, "${x.pt}", na tabela da fonte?</p>`, fig: Z.cartao(x.k, x.r, D), ...Z.alts(c, er, p), resp: c,
          dicas: [R`<p>Irregular: a regra não serve; vale a tabela.</p>`, R`<p>${x.k === "する" ? "A forma continuativa de する é し." : forma === "ta" ? "A forma continuativa de 来る é 来 (ki)." : N.ng_kuru.pt}</p>`], sol: R`<p><b>${c}.</b>${x.k === "来る" && forma === "nai" ? " " + N.ng_kuru.pt : ""}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const f = pg(FRT.filter((y) => y.fnpt !== "tempo passado"), p, 2), c = f.fnpt; return { enun: R`<p>${Z.paFraseHtml(f, 20)}<br><i>${f.ro}</i><br>"${f.pt}"<br>Segundo a fonte, que função tem a forma marcada?</p>`, fig: Z.cartao(f.bjp[0], f.bro[0], D), ...Z.alts(c, FNT, p), resp: c,
        dicas: [R`<p>${N.pf_tempo.pt}</p>`, R`<p>A tradução fala de passado?</p>`], sol: R`<p><b>${c}.</b> <small lang="en">Na fonte: "${f.en}"</small></p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const c = "kakimasu"; return { enun: R`<p>Segundo a fonte, qual destas formas é a preferível para dizer <i>kaku</i> ("escreve") com polidez?</p>`, fig: Z.cartao("書く", "kaku", D), ...Z.alts(c, ["kaku desu", "kakimashita", "kakimasen", "kaita desu"], p), resp: c,
        dicas: [R`<p>Com adjetivo, juntar <i>desu</i> é comum. E com verbo?</p>`, R`<p>${N.po_desu.pt}</p>`], sol: R`<p><b>${c}.</b> ${N.po_desu.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const L = godT.concat(ichT).filter((x) => /^[a-z]+$/.test(x.f.r)), x = pg(L, p, 7); return { enun: R`<p>Escreva, em letras latinas, o passado simples de ${vh(x)}, "${x.pt}" (${GC[x.grupo]}).</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), txt: { v: x.f.rs, rot: "passado simples" }, resp: x.f.r,
        dicas: [R`<p>${x.grupo === "godan" ? onDe(x) : "Grupo 2: tire o ru e junte ta."}.</p>`, R`<p>Depois da mudança, junte <i>ta</i> (ou <i>da</i>, quando a tabela diz que o t fica sonoro).</p>`], sol: R`<p><b>${x.f.r}</b>, em japonês ${jp(x.f.k)}. ${Z.paTaRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const L = godN.concat(ichN).filter((x) => /^[a-z]+$/.test(x.f.r)), x = pg(L, p, 5); return { enun: R`<p>Escreva, em letras latinas, o negativo simples de ${vh(x)}, "${x.pt}" (${GC[x.grupo]}).</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D), txt: { v: x.f.rs, rot: "negativo simples" }, resp: x.f.r,
        dicas: [R`<p>${x.grupo === "godan" ? "Grupo 1: a última sílaba vai para a coluna do a." : "Grupo 2: tire o ru."}</p>`, R`<p>Depois, junte <i>nai</i>.</p>`], sol: R`<p><b>${x.f.r}</b>, em japonês ${jp(x.f.k)}. ${Z.paNaiRegra(x).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const x = pg(uta, p, 2), g = Z.paTaRegra(x), c = ft(x.f); return { enun: R`<p>A regra do site dá ${jp(g.k)} (<i>${g.r}</i>) como passado de ${vh(x)}, "${x.pt}". Que forma a tabela da fonte dá primeiro, com a glosa?</p>`, fig: Z.cartao(x.k, x.rs.join(" / "), D),
        ...Z.alts(c, [ft({ k: g.k, r: g.r }), ft({ k: x.k.slice(0, -1) + "んだ", r: g.r.replace(/tta$/, "nda") }), ft({ k: x.k.slice(0, -1) + "いた", r: g.r.replace(/tta$/, "ita") }), ft({ k: x.k + "た", r: x.r + "ta" })], p), resp: c,
        dicas: [R`<p>Este é um dos verbos em -う em que a tabela põe outra forma na frente.</p>`, R`<p>A forma da frente termina em ${jp("うた")}.</p>`], sol: R`<p><b>${c}.</b> A tabela traz ${jp(g.k)} na mesma linha, mas como segunda forma. Dos ${pt.total} verbos regulares, ${uta.length} são assim: ${uta.map((y) => jp(y.k)).join("、")}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = ft(iku.f); return { enun: R`<p>Pela tabela das mudanças de som, ${jp("行く")} (<i>iku</i>, "ir"), cuja continuativa é ${jp("行き")}, daria ${jp("行いた")}. Que forma a tabela do perfectivo dá com a glosa?</p>`, fig: Z.casas(["行", "き", "+ た"], D, { marca: [1] }),
        ...Z.alts(c, ["行いた (iita)", "行んだ (inda)", "行きた (ikita)", "行いだ (iida)"], p), resp: c,
        dicas: [R`<p>${jp("行く")} é a exceção que a fonte aponta.</p>`, R`<p>${N.on_iku.pt}</p>`], sol: R`<p><b>${c}.</b> ${N.on_iku.pt} A tabela traz ${jp("行いた")} (<i>yuita/iita</i>) só como outra forma da linha. Sem a exceção, a regra do site acertaria a forma da frente em ${pt0.pri} de ${pt0.total}; com ela, em ${pt.pri}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const par = pg(MESMO, p, 0), r = par[0].f.r, c = `${par[0].k} e ${par[1].k}`; const outros = um(TA.filter((x) => !par.includes(x) && x.f.r !== r).map((x) => x.k)), oa = pg(outros, p, 3), ob = pg(outros.filter((k) => k !== oa), p, 5);
        return { enun: R`<p>Você lê <i>${r}</i> numa frase. Na tabela do perfectivo, de que verbos esse passado pode vir?</p>`, fig: Z.cartao(r, "passado", D, { lat: true }),
          ...Z.alts(c, [`só ${par[0].k}`, `só ${par[1].k}`, `${par[0].k} e ${oa}`, `${ob} e ${par[1].k}`], p), resp: c,
          dicas: [R`<p>A mudança de som apaga a diferença entre alguns finais.</p>`, R`<p>Veja a tabela: que verbos terminam em ${jp(par[0].f.k.slice(-2))}?</p>`], sol: R`<p><b>${c}.</b> ${fh(par[0].f)} e ${fh(par[1].f)}. O negativo separa os dois: ${par.map((x) => { const n = xa(NAI, x.k) || { f: Z.paNaiRegra(x) }; return `${jp(n.f.k)} (<i>${n.f.r}</i>)`; }).join(" e ")}${par.some((x) => !xa(NAI, x.k)) ? " (o que não está na tabela do negativo foi montado pela regra)" : ""}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const v = pg(comMasu.filter((y) => y.k !== "書く"), p, 4), m = v.f.masu, c = `${m.k.slice(0, -2)}ませんでした (${m.r.slice(0, -4)}masen deshita)`;
        return { enun: R`<p>A fonte dá a forma polida ${fh(m)} de ${jp(v.k)}, "${v.pt}", mas não o passado negativo polido. Pela regra do site, qual é?</p>`, fig: Z.cartao(m.k, m.r, D),
          ...Z.alts(c, [`${m.k.slice(0, -2)}ませんだった (${m.r.slice(0, -4)}masen datta)`, `${m.k.slice(0, -2)}ました (${m.r.slice(0, -4)}mashita)`, `${m.k.slice(0, -2)}ません (${m.r.slice(0, -4)}masen)`, `${m.k}でした (${m.r} deshita)`], p), resp: c,
          dicas: [R`<p>${N.po_masendeshita.pt}</p>`, R`<p>Troque <i>masu</i> por <i>masen deshita</i>.</p>`], sol: R`<p><b>${c}</b>, pela regra do site (a fonte não escreve esta forma deste verbo). A troca ${jp("ます")} → ${jp("ませんでした")} bate com os pares da fonte (${pp.bate} de ${pp.total}). ${N.pf_tokyo.pt}</p>` }; } }),
    ];

    const [yomu, yobu] = MESMO[0], [katsu, karu] = MESMO[1], [iu, ik] = MESMO[2];
    const nyomu = xa(NAI, "読む"), nyobu = xa(NAI, "呼ぶ"), nkatsu = xa(NAI, "勝つ"), nkaru = xa(NAI, "狩る"), niu = xa(NAI, "言う"), nik = Z.paNaiRegra(ik);
    const chefao = F.chefao({ titulo: "Passados iguais",
      enun: R`<p>Na tabela do perfectivo, ${jp("読む")} e ${jp("呼ぶ")} dão o mesmo passado; ${jp("勝つ")} e ${jp("狩る")} também; ${jp("言う")} e ${jp("行く")} também.</p><p>(a) Escreva os três passados e diga que mudança de som produz cada um. (b) Por que ${jp("行く")} não segue a tabela das mudanças? (c) Escreva o negativo simples dos seis verbos e mostre que ele separa os pares. (d) Monte o passado negativo de ${jp("読む")} e de ${jp("呼ぶ")}. (e) Uma frase da fonte usa ${jp("死んだ")}: de que verbo vem, e por que a mesma terminação ${jp("んだ")} aparece em verbos de finais diferentes?</p>`,
      fig: Z.casas(["読む", "呼ぶ", "勝つ", "狩る", "言う", "行く"], D, { leit: ["yomu", "yobu", "katsu", "karu", "yū", "iku"] }),
      dicas: [R`<p>Em (a), faça a continuativa (coluna do i) e procure na tabela: み e び estão na mesma linha; ち e り também.</p>`, R`<p>Em (c), o negativo usa a coluna do a, que guarda o último kana.</p>`],
      sol: R`<p><b>(a)</b> ${fh(yomu.f)} = ${fh(yobu.f)}: み e び ${ONB[1].pt}. ${fh(katsu.f)} = ${fh(karu.f)}: ち e り ${ONB[0].pt}. ${fh(iu.f)}: い ${ONB[0].pt}; ${fh(ik.f)}: exceção.</p>
        <p><b>(b)</b> ${N.on_iku.pt} Pela tabela das mudanças, a continuativa 行き daria 行いた, que a tabela do perfectivo traz só como outra forma.</p>
        <p><b>(c)</b> ${fh(nyomu.f)} × ${fh(nyobu.f)}; ${fh(nkatsu.f)} × ${fh(nkaru.f)}; ${fh(niu.f)} × ${jp(nik.k)} (<i>${nik.r}</i>, pela regra: ${jp("行く")} não está na tabela do negativo). Na coluna do a cada verbo mostra o próprio kana: ま × ば, た × ら, わ × か.</p>
        <p><b>(d)</b> ${jp(Z.paNakatta(nyomu.f.k, nyomu.f.r).k)} (<i>${Z.paNakatta(nyomu.f.k, nyomu.f.r).r}</i>) e ${jp(Z.paNakatta(nyobu.f.k, nyobu.f.r).k)} (<i>${Z.paNakatta(nyobu.f.k, nyobu.f.r).r}</i>), trocando o い final de ない por かった.</p>
        <p><b>(e)</b> De ${jp("死ぬ")} (<i>shinu</i>, "morrer"): ${fh(xa(TA, "死ぬ").f)}. A tabela junta に, み e び na mesma linha (${ONB[1].pt}); por isso ${jp("死ぬ")}, ${jp("読む")} e ${jp("呼ぶ")} terminam todos em ${jp("んだ")}. O passado sozinho não diz qual era o último kana: é preciso o contexto, o kanji ou outra forma do verbo.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "書く", sub: "kaku, escrever", ramos: [
      { nome: "simples", sub: "não passado", folhas: [{ rot: "afirm.", forma: "書く" }, { rot: "neg.", forma: "書かない" }] },
      { nome: "simples", sub: "passado", folhas: [{ rot: "afirm.", forma: "書いた" }, { rot: "neg.", forma: "書かなかった" }] },
      { nome: "polido", sub: "não passado", folhas: [{ rot: "afirm.", forma: "書きます" }, { rot: "neg.", forma: "書きません" }] },
      { nome: "polido", sub: "passado", folhas: [{ rot: "afirm.", forma: "書きました" }, { rot: "neg.", forma: "書きませんでした" }] }] }, Array(40).fill(true)).svg;
    const ck = casas(kaku);

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Passado e negativo</div>
        <div class="q">${jp("読む")} (yomu, "ler") vira ${jp("読んだ")} (yonda) no passado. ${jp("呼ぶ")} (yobu, "chamar") vira… ${jp("呼んだ")} (yonda) também. E ${jp("書く")} (kaku) vira ${jp("書いた")} (kaita). De onde vêm o ん, o い e esse d no lugar do t?</div></div>
        <p>O JG09 mostrou que o verbo japonês marca dois tempos (passado e não passado) e não muda com a pessoa. Neste tema entram as outras duas chaves: <b>afirmativo ou negativo</b> e <b>simples ou polido</b>. Com as três chaves, cada verbo tem oito formas; todas saem de três peças: o passado <i>-ta</i>, o negativo <i>-nai</i> e a troca de <i>-masu</i>.</p>
        ${F.chute({ q: "死ぬ (shinu, \"morrer\") é do grupo 1. Qual é o passado?", ops: ["死った (shitta)", "死んだ (shinda)", "死いた (shiita)"], certa: 1, exp: "A continuativa é 死に; に está na mesma linha de み e び na tabela das mudanças de som: vira ん, e o t fica sonoro. 死んだ é o que a tabela da fonte escreve." })}`),

      F.secao("oito", "Três chaves, oito formas", R`
        ${F.formula(R`\underbrace{\{\text{simples},\ \text{polido}\}}_{2} \times \underbrace{\{\text{afirmativo},\ \text{negativo}\}}_{2} \times \underbrace{\{\text{não passado},\ \text{passado}\}}_{2} = 8`, "As formas de um verbo neste tema")}
        <p>As oito de ${jp("書く")}, todas escritas pelas fontes: ${Z.PA_CASAS.map((c) => `${jp(ck[c[0]].k)} (<i>${ck[c[0]].r}</i>)`).join(", ")}.</p>
        <div id="lab-grade"></div>
        <p>Nos outros verbos, as fontes escrevem só algumas casas; o laboratório completa o resto pela regra do site e marca cada casa: "fonte" ou "montada pelo site".</p>`),

      F.secao("ta", "O passado: forma continuativa + mudança de som + た", R`
        ${nota("pf_regra")}
        <p>"Base onbinkei" quer dizer a forma continuativa (a do JG09, coluna do i) <b>depois</b> das mudanças de som. A tabela delas é a mesma do JG09:</p>${tabOn}
        ${F.formula(R`\text{書}\underline{\text{き}} \to \text{書}\underline{\text{い}} + \text{た} = \text{書いた}\ (kaita) \qquad \text{読}\underline{\text{み}} \to \text{読}\underline{\text{ん}} + \text{だ} = \text{読んだ}\ (yonda)`, "A mudança de som acontece antes do た; quando o t fica sonoro, た vira だ")}
        <p>${jp("し")} (dos verbos em ${jp("す")}) não está na tabela: fica como está, ${fh(xa(TA, "貸す").f)}. No grupo 2, nada muda: tira-se o ${jp("る")} e junta-se ${jp("た")}, ${fh(xa(TA, "見る").f)}. E ${jp("行く")} é a exceção:</p>${nota("on_iku")}
        <div id="lab-regra"></div>
        ${F.demo("A regra do -ta, medida na tabela do perfectivo", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${vh(xa(TA, "書く"))}: continuativa ${jp("書き")}; き está na linha "${ONB[2].pt}"; ${jp("書い")} + ${jp("た")} = ${fh(xa(TA, "書く").f)}.</p>
          <p>(ii) <b>A regra do site.</b> Grupo 1: continuativa, mudança de som pela tabela, ${jp("た")} ou ${jp("だ")}; ${jp("行く")} → ${jp("行った")}. Grupo 2: tira o ${jp("る")} e junta ${jp("た")}.</p>
          <p>(iii) <b>A medida.</b> Nos ${pt.total} verbos regulares da tabela, a regra dá a forma que a tabela escreve com a glosa em ${pt.pri}; nos outros ${pt.var}, dá uma forma que a tabela traz na mesma linha, como segunda: ${pt.varLista.map((k) => jp(k)).join("、")}. Não erra nenhuma (${pt.nao.length}).</p>
          <p>(iv) <b>Sem a exceção.</b> Tirando a exceção de ${jp("行く")}, a forma da frente cai para ${pt0.pri} de ${pt0.total}: a exceção é necessária.</p>
          <p>(v) <b>Os irregulares.</b> ${irrT.map((x) => `${jp(x.k)} → ${fh(x.f)}`).join("; ")}: vêm da tabela, sem regra.</p>`)}
        <p>A tabela inteira, com o que a regra do site dá:</p>${tabT(TA, "ta")}
        ${F.caixa("pegadinha", R`<p><b>${uta.length} verbos em -う com outra forma na frente.</b> Em ${uta.map((x) => jp(x.k)).join("、")}, a tabela põe primeiro a forma em ${jp("うた")} (${fh(uta[0].f)}) e só depois a que a regra dá (${jp(uta[0].var[0].k)}). A tabela os agrupa com "verbos <i>godan</i> e pseudo-<i>yodan</i>" e não explica a escolha em nenhuma frase que o site tenha baixado; o site mostra as duas formas e não decide qual é "a certa".</p>`)}`),

      F.secao("nai", "O negativo: forma irrealis + ない", R`
        ${nota("ng_regra")}
        <p>A forma irrealis é a da coluna do a (JG09): ${jp("書く")} → ${jp("書か")} → ${fh(xa(NAI, "書く").f)}. Os verbos em ${jp("う")} vão para ${jp("わ")}: ${fh(xa(NAI, "結う").f)}. Grupo 2: tira o ${jp("る")}, ${fh(xa(NAI, "見る").f)}.</p>
        ${F.formula(R`\text{書}\underline{\text{く}} \to \text{書}\underline{\text{か}} + \text{ない} = \text{書かない}\ (kakanai)`, "Negativo simples")}
        <p>Na tabela do negativo, a regra do site dá a forma com glosa em ${pn.pri} de ${pn.total} verbos regulares. O que fica de fora é ${jp("有る")}:</p>${nota("ng_aru")}
        <p>A tabela dá ${fh(aru.f)}, "${aru.f.en}", na frente, e ${jp("有らない")} só como outra forma. Os irregulares: ${irrN.map((x) => `${jp(x.k)} → ${fh(x.f)}`).join("; ")}.</p>${nota("ng_kuru")}
        ${tabT(NAI, "nai")}
        <p>Ficaram fora deste tema, com o motivo: ${Object.entries(PS.fora).map(([k, m]) => `${jp(k)} (${m})`).join("; ")}.</p>`),

      F.secao("nakatta", "O passado do negativo: -nakatta", R`
        ${nota("pf_nakatta")}
        ${F.formula(R`\text{書かな}\underline{\text{い}} \to \text{書かな}\underline{\text{かった}}\ (kakanakatta)`, "ない se comporta como um adjetivo: o い final vira かった")}
        <p>O site aplica essa troca às formas que as fontes escrevem com <i>-nakatta</i> (a tabela de conjugação do JG09 e o par ${jp(PS.nakatta.k)} → ${jp(PS.nakatta.f.k)} da tabela do perfectivo): bate em ${pk.bate} de ${pk.total}. Os adjetivos em ${jp("い")} fazem o passado do mesmo jeito; eles são o assunto do ${F.href("JG11", "japones")}.</p>`),

      F.secao("polido", "As quatro formas polidas", R`
        ${nota("po_geral")}${nota("po_masu")}${nota("po_masen")}${nota("po_mashita")}${nota("po_masendeshita")}
        <p>Os pares de verbo que a fonte escreve:</p>${tabPol}
        ${F.formula(R`\text{書き}\underline{\text{ます}} \;\to\; \text{書き}\underline{\text{ません}},\quad \text{書き}\underline{\text{ました}},\quad \text{書き}\underline{\text{ませんでした}}`, "Polido: só a terminação -masu muda")}
        <p>Trocando a terminação da forma polida (${jp("ます")} → ${jp("ません")}, ${jp("ました")}, ${jp("ませんでした")}), o site refaz ${pp.bate} dos ${pp.total} pares da fonte. Repare em <i>nai</i> → <i>arimasen</i>: o polido de ${jp("無い")} sai de ${jp("有る")}.</p>
        ${nota("ng_masu")}${nota("pf_tokyo")}
        <p>"Das formas acima" se refere a uma lista de variantes regionais do passado negativo polido que a fonte dá logo antes; o site fica com as duas aceitas em Tóquio.</p>
        ${nota("po_desu")}
        <div id="lab-polido"></div>`),

      F.secao("naoepassado", "O -ta nem sempre é passado", R`
        ${nota("pf_tempo")}
        <p>Frases de exemplo da própria fonte, com a função que ela dá:</p>
        ${FRT.filter((f) => f.fnpt !== "tempo passado").slice(0, 5).map(frHtml).join("")}
        <p>E do lado do negativo, um fato passado negado com a forma de não passado:</p>${Z.paFrases("nai").filter((f) => f.fnpt === "fato passado negado na forma de não passado").map(frHtml).join("")}
        <div id="lab-frase"></div>`),

      F.secao("treino", "Treino", R`<div id="lab-quiz"></div><div id="lab-escreve"></div>
        ${F.caixa("fisico", R`<p>Pense no passado como uma <b>função que perde informação</b>: ${jp("読む")} e ${jp("呼ぶ")} caem no mesmo ${jp("読んだ")}/${jp("呼んだ")} (<i>yonda</i>). Ouvindo só <i>yonda</i>, não dá para voltar com certeza. O negativo é injetivo nesses pares (${jp("読まない")} × ${jp("呼ばない")}): quando a volta for ambígua, procure outra forma do mesmo verbo.</p>`, "Pense como físico")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança neste ponto: dado o verbo e o grupo, escrever o passado e o negativo; dada uma forma em <i>-ta</i> ou <i>-nai</i>, voltar ao dicionário (aqui as mudanças de som confundem); e passar do simples ao polido. Num texto, não traduza todo <i>-ta</i> como passado: a fonte mostra usos de ação concluída e de estado que se acabou de perceber.</p>`)}
        ${F.caixa("ponte", R`<p>A fonte chama o <i>-ta</i> de "perfectivo" e diz que às vezes ele tem mais a ver com o aspecto perfeito (ação concluída) do que com o tempo passado. Tempo e aspecto são duas coisas diferentes nas descrições de línguas; no russo do site, o aspecto tem um tema inteiro (RG13).</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Passado simples: continuativa + mudança de som + ${jp("た")}/${jp("だ")}: ${fh(xa(TA, "書く").f)}, ${fh(xa(TA, "読む").f)}, ${fh(xa(TA, "勝つ").f)}, ${fh(xa(TA, "貸す").f)}; grupo 2: ${fh(xa(TA, "見る").f)}.</li>
        <li>${jp("行く")} → ${jp("行った")}: a exceção.</li>
        <li>Negativo simples: coluna do a + ${jp("ない")} (${jp("う")} → ${jp("わ")}); ${jp("有る")} → ${jp("無い")}; ${jp("する")} → ${jp("しない")}; ${jp("来る")} → ${jp("来ない")} (<i>konai</i>).</li>
        <li>Passado negativo: ${jp("ない")} → ${jp("なかった")}.</li>
        <li>Polido: ${jp("ます")}, ${jp("ません")}, ${jp("ました")}, ${jp("ませんでした")}.</li>
        <li>O <i>-ta</i> também marca ação concluída e estado recém-percebido, não só passado.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-grade"); e.outerHTML = F.lab("As oito formas de um verbo", "lab-grade"); SIM.jaPaGrade(document.getElementById("lab-grade"), F);
    e = document.getElementById("lab-regra"); e.outerHTML = F.lab("O passado e o negativo pela regra, contra a tabela da fonte", "lab-regra"); SIM.jaPaRegra(document.getElementById("lab-regra"), F);
    e = document.getElementById("lab-polido"); e.outerHTML = F.lab("Do simples ao polido", "lab-polido"); SIM.jaPaPolido(document.getElementById("lab-polido"), F);
    e = document.getElementById("lab-frase"); e.outerHTML = F.lab("Ache a forma na frase da fonte", "lab-frase"); SIM.jaPaFrase(document.getElementById("lab-frase"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Qual é a forma? Passado e negativo", "lab-quiz"); SIM.jaPaQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-escreve"); SIM.jaVbEscreve(document.getElementById("lab-escreve"), F, { formas: ["ta", "nai", "nakatta"] });
  },
});
