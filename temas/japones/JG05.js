/* Japonês JG05 · A frase japonesa: ordem das palavras, a cópula e o tópico.
   Nada de memória. Todas as frases japonesas deste tema são as que a Wikipedia em inglês escreve, com a transliteração dela, em
   "Japanese grammar" (modelos de frase com glosa) e na seção da cópula; estão em SIM.JA.FRASES e SIM.JA.COP. As frases de regra
   estão em SIM.JA.NOTAS (go_*), com o inglês ao lado. Partículas: as que a fonte glosa com etiqueta e as listas por tipo da
   "Japanese particles" (SIM.JA.PARTS). O site não escreve frase japonesa nova: mostra, corta e reordena as da fonte.
   Contas do site, ditas na tela: a classificação de cada palavra em partícula / cópula / outra (pelas listas e pela tabela) e as
   contagens feitas nas frases. A tradução para o português é do site, feita do inglês da fonte.
   Conferência à parte: tests/ja/JG05.js. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG05", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const FR = Z.frases("JG05"), fr = (id) => Z.frase(id), C = JA.COP, CF = C.formas, PT = JA.PARTS, pl = Z.placarFrase("JG05"), MF = JA.MED_FR;
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const cart = (t, s, o) => Z.cartao(t, s, D, o), um = (a) => [...new Set(a)];
    const rom = (f) => f.ro.join(" "), jap = (f, tam) => f.jp.map((w) => jp(w, tam)).join(" "), limpa = (f) => f.jp.map(Z.frLimpo);
    const figF = (f, o = {}) => Z.casas(f.jp.map(Z.frLimpo), D, { leit: o.semLeit ? f.jp.map(() => "") : f.ro, marca: o.marca });
    const linhaF = (f) => `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.gl ? f.gl.join(" · ") : "—"}</td><td>${f.pt}</td></tr>`;
    const tabF = (ids) => `<table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>glosa da fonte</th><th>tradução do site</th></tr>${ids.map((id) => linhaF(fr(id))).join("")}</table>`;
    const HF = FR.filter((f) => f.sec.startsWith("Word order")), HFn = HF.filter((f) => f.negrito.length === 1), tres = FR.filter((f) => !Z.frAgrupada(f) && f.jp.length === 3);
    const comGl = FR.filter((f) => f.gl && !Z.frAgrupada(f) && f.jp.length >= 5), comKa = FR.filter((f) => Z.frLimpo(f.jp[f.jp.length - 1]) === "か"), cheias = FR.filter((f) => !Z.frAgrupada(f) && Z.frCompleta(f));
    const nPart = (f) => Z.frTok(f).filter((t) => t.tipo === "part").length, perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map((p) => [x].concat(p))));
    const TEMPOS = um(CF.map((f) => f.tempo)), NIVEIS = um(CF.map((f) => f.nivel)), em = (t, n) => CF.find((f) => f.tempo === t && f.nivel === n), rot = Z.copRot;
    const tabCop = `<table class="tb"><tr><th></th>${NIVEIS.map((n) => `<th>${CF.find((x) => x.nivel === n).nivelPt}</th>`).join("")}</tr>${TEMPOS.map((t) => `<tr><th style="text-align:left">${CF.find((x) => x.tempo === t).tempoPt}</th>${NIVEIS.map((n) => { const x = em(t, n); return `<td>${x ? `${jp(x.kana)} <i>${x.r}</i>` : "—"}</td>`; }).join("")}</tr>`).join("")}</table>`;
    const tabTipos = `<table class="tb"><tr><th>tipo (nome do site)</th><th>na fonte</th><th>partículas da lista</th></tr>${PT.tipos.map((t) => `<tr><td>${t.pt}</td><td><small lang="en">${t.en}</small> ${jp(t.ja, "0.95em")}</td><td>${t.itens.map((i) => `${jp(i.k)} <i>${i.r}</i>`).join(", ")}</td></tr>`).join("")}</table>`;
    const foge = PT.tipos.flatMap((t) => t.itens).filter((i) => i.regra !== i.r), fogeU = um(foge.map((i) => i.k)).map((k) => foge.find((i) => i.k === k));
    const contr = C.compostas.filter((c) => c.kana.startsWith("は")).map((c) => ({ c, f: CF.find((f) => f.tempo === c.tempo && f.nivel === c.nivel && f.kana.startsWith("じゃ")) })).filter((x) => x.f);
    const semTraco = CF.filter((f) => !/[āīūēō' ]/.test(f.r));
    const g8 = fr("g008"), g50 = fr("g050"), cao1 = fr("g005"), cao2 = fr("g006"), j1 = fr("g048"), j2 = fr("g049");

    const exemplos = F.exemplo({ titulo: "Lendo uma frase da fonte, passo a passo", casos: [
      { nome: "Achar as partículas e o fim", gerar: (p) => { const f = pg(cheias.filter((x) => x.jp.length >= 4 && x.jp.length <= 6 && nPart(x) >= 2), p, 4), T = Z.frTok(f), ps = T.filter((t) => t.tipo === "part"), u = T[T.length - 1];
        return { enun: R`<p>Leia a frase ${jap(f, "1.4em")} (<i>${rom(f)}</i>).</p>`, fig: figF(f),
          passos: [R`<p>(i) Ache as partículas: as palavrinhas que vêm <b>depois</b> de outra palavra. Aqui: ${ps.map((t) => `${jp(t.limpo)} <i>${t.ro}</i>`).join(", ")}.</p>`,
            R`<p>(ii) Cada partícula fecha um bloco com a palavra de antes: ${ps.map((t) => `[${jp(T[t.i - 1].limpo)} ${jp(t.limpo)}]`).join(" ")}.</p>`,
            R`<p>(iii) Olhe o fim: ${jp(u.limpo)} <i>${Z.frLimpo(u.ro)}</i>. ${u.tipo === "cop" ? "É uma forma da cópula (está na tabela)." : "Não é partícula de caso: é a palavra que diz o que acontece."} A frase japonesa fecha aí.</p>`,
            R`<p>(iv) Junte, do fim para o começo, como o português pede: <b>${f.pt}</b></p>`], resp: f.pt }; } },
      { nome: "Montar um pedaço com o núcleo no fim", gerar: (p) => { const f = pg(HFn.filter((x) => x.jp.length === 3), p, 0), n = f.negrito[0];
        return { enun: R`<p>Como a fonte escreve "${f.pt}" em japonês, e qual é o núcleo?</p>`, fig: Z.casas(f.gl.map(() => "?"), D, { leit: f.gl }),
          passos: [R`<p>(i) Ache o núcleo: a palavra de que o pedaço fala. Em "${f.pt}", é "${f.gl[n]}" (glosa da fonte).</p>`,
            R`<p>(ii) Em japonês o núcleo vai para o <b>fim</b>; tudo o que o modifica vem antes.</p>`,
            R`<p>(iii) O que liga o modificador ao núcleo é uma partícula, colada <b>depois</b> do modificador: ${jp(f.jp[1])} <i>${f.ro[1]}</i> (${f.gl[1]}).</p>`,
            R`<p>(iv) Resultado: ${jap(f, "1.3em")} = <i>${rom(f)}</i>, palavra por palavra "${f.gl.join(" · ")}". O núcleo é <b>${f.ro[n]}</b>.</p>`], resp: R`<i>${rom(f)}</i>; núcleo: ${f.ro[n]}` }; } },
      { nome: "Escolher a forma da cópula", gerar: (p) => { const x = pg(CF.filter((f) => ["nonpast", "past"].includes(f.tempo) && f.nivel !== "respectful"), p, 1), e = C.ex[0];
        return { enun: R`<p>A fonte dá ${jp(e.jp, "1.3em")} (<i>${e.ro}</i>, "${e.pt}"). Que forma da cópula iria no fim para dizer o mesmo no <b>${rot(x)}</b>?</p>`, fig: cart(e.jp, e.ro),
          passos: [R`<p>(i) Ache a cópula na frase: é a última palavra, ${jp(e.negrito[0])} (a fonte a põe em negrito). Na tabela, ${jp("だ")} é o ${rot(Z.copForma("だ"))}.</p>`,
            R`<p>(ii) Procure na tabela a casa do <b>${x.tempoPt}</b>, coluna <b>${x.nivelPt}</b>.</p>`, R`<p>(iii) Lá está ${jp(x.kana)} <i>${x.r}</i>.</p>`,
            R`<p>(iv) A cópula continua sendo a última palavra; o resto da frase não muda. ${x.kana === "です" ? `A própria fonte escreve essa frase: ${jap(fr("g044"))} (<i>${rom(fr("g044"))}</i>).` : "A fonte não escreve a frase inteira nessa forma; a tabela dá só a cópula, e é só ela que este exemplo afirma."}</p>`], resp: R`${jp(x.kana)} ${x.r}` }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const f = pg(HFn, p, 0), n = f.negrito[0]; return { enun: R`<p>${jap(f, "1.4em")} (<i>${rom(f)}</i>) quer dizer "${f.pt}". Qual palavra é o <b>núcleo</b> do pedaço?</p>`, fig: figF(f, { semLeit: true }), ...Z.alts(f.ro[n], f.ro.concat(HF.flatMap((x) => x.ro), ["wa", "ga"]), p), resp: f.ro[n],
        dicas: [R`<p>O núcleo é aquilo de que o pedaço fala; o resto só o modifica.</p>`, R`<p>${N.go_final.pt} Olhe a última palavra.</p>`], sol: R`<p><b>${f.ro[n]}</b> (${f.gl[n]}), a última palavra. A fonte marca o núcleo em negrito em cada um dos quatro exemplos, e ele é sempre o último.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = pg(tres, p, 2), c = rom(f); return { enun: R`<p>"${f.pt}". Em que ordem a fonte escreve as três palavras?</p>`, fig: Z.casas(["?", "?", "?"], D, { leit: f.ro.slice().sort() }), ...Z.alts(c, perms(f.ro).map((x) => x.join(" ")), p), resp: c,
        dicas: [R`<p>A partícula vem logo depois da palavra a que se refere.</p>`, R`<p>O que fecha é o núcleo (num pedaço) ou o verbo (numa frase).</p>`], sol: R`<p>${jap(f)} = <b><i>${c}</i></b>${f.gl ? `, palavra por palavra "${f.gl.join(" · ")}"` : ""}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(PT.glosadas, p, 3), c = `${x.gl[0]}: ${x.pt[0]}`; return { enun: R`<p>Nas frases com glosa da fonte, que etiqueta acompanha a partícula ${jp(x.k, "1.4em")} (<i>${x.r}</i>)?</p>`, fig: cart(x.k, x.r), ...Z.alts(c, PT.glosadas.filter((y) => y.k !== x.k).map((y) => `${y.gl[0]}: ${y.pt[0]}`).concat(["PAST: passado", "COP: cópula"]), p), resp: c,
        dicas: [R`<p>Abra o laboratório das frases e procure uma frase com glosa em que ${jp(x.k)} apareça.</p>`, R`<p>As etiquetas da fonte: ${PT.glosadas.map((y) => y.gl[0]).join(", ")}.</p>`], sol: R`<p>${jp(x.k)} <i>${x.r}</i> leva a etiqueta <b>${x.gl.join(" ou ")}</b>: ${x.pt[0]}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const f = pg([cao2, cao1], p, 0), topo = f === cao2, c = topo ? "O que o cachorro está fazendo?" : "O que está acontecendo?"; return { enun: R`<p>${jap(f, "1.3em")} (<i>${rom(f)}</i>). Segundo a fonte, a que pergunta esta frase responde?</p>`, fig: figF(f, { marca: [1] }), ...Z.alts(c, ["O que o cachorro está fazendo?", "O que está acontecendo?", "Quem fez o sanduíche?", "De quem é o cachorro?", "Onde está o sanduíche?"], p), resp: c,
        dicas: [R`<p>Olhe a partícula depois de ${jp("犬")}: ${jp("は")} marca o tópico; ${jp("が")}, não.</p>`, R`<p>${N.go_cao.pt}</p>`], sol: R`<p>Com ${jp(Z.frLimpo(f.jp[1]))} (<i>${f.ro[1]}</i>), "${f.pt}": responde a <b>"${c}"</b>. ${N.go_cao2.pt}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const x = pg(CF, p, 4), c = `${jp(x.kana)} ${x.r}`; return { enun: R`<p>Na tabela da fonte, qual é a forma da cópula no <b>${rot(x)}</b>?</p>`, fig: Z.casas([x.tempoPt.split(",")[0], x.nivelPt], D), ...Z.alts(c, CF.filter((f) => f !== x && (f.tempo === x.tempo || f.nivel === x.nivel)).concat(CF.filter((f) => f !== x)).map((f) => `${jp(f.kana)} ${f.r}`), p), resp: c,
        dicas: [R`<p>Linha = tempo e afirmação ou negação; coluna = nível.</p>`, R`<p>As formas informais são as mais curtas; as respeitosas trazem <i>gozaimasu</i>.</p>`], sol: R`<p>${rot(x)}: <b>${jp(x.kana)} <i>${x.r}</i></b>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(CF, p, 7); return { enun: R`<p>${jp(x.kana, "1.4em")} (<i>${x.r}</i>) é uma forma da cópula. Qual?</p>`, fig: cart(x.kana, x.r), ...Z.alts(rot(x), CF.filter((f) => f !== x && (f.tempo === x.tempo || f.nivel === x.nivel)).concat(CF.filter((f) => f !== x)).map(rot), p), resp: rot(x),
        dicas: [R`<p>Tem <i>ja</i> na frente? Então é negativa. Termina em <i>-ta</i>? Passado.</p>`, R`<p><i>da</i> é informal, <i>desu</i> é polida, <i>gozaimasu</i> é respeitosa.</p>`], sol: R`<p>${jp(x.kana)} <i>${x.r}</i> = <b>${rot(x)}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const f = pg(comGl, p, 1), u = f.gl[f.gl.length - 1]; return { enun: R`<p>As palavras de uma frase da fonte, na glosa dela (em inglês) e fora de ordem: <b>${f.gl.slice().sort().join(", ")}</b>. Qual delas fica <b>por último</b> na frase japonesa?</p>`, fig: Z.casas(f.gl.map(() => "?"), D, { marca: [f.gl.length - 1] }), ...Z.alts(u, f.gl, p), resp: u,
        dicas: [R`<p>${N.go_verbo.pt}</p>`, R`<p>Procure o verbo.</p>`], sol: R`<p><b>${u}</b>, o verbo: ${jap(f)} (<i>${rom(f)}</i>) = ${f.gl.join(" · ")}. "${f.pt}"</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const x = pg(fogeU, p, 0); return { enun: R`<p>Lida pela tabela do kana (JG01), a letra ${jp(x.k, "1.4em")} é <i>${x.regra}</i>. Como a fonte escreve a leitura dela quando é <b>partícula</b>?</p>`, fig: cart(x.k, "partícula"), ...Z.alts(x.r, [x.regra, "wa", "e", "o", "ha", "he", "wo", "ga"], p), resp: x.r,
        dicas: [R`<p>São as letras de que o JG01 avisou: a leitura muda quando a letra faz papel de partícula.</p>`, R`<p>Veja a frase ${jap(x.k === "は" ? cao2 : fr("g002"))} no laboratório: ${x.k === "は" ? `<i>${rom(cao2)}</i>` : "a lista dos marcadores de caso traz a leitura"}.</p>`], sol: R`<p>Como partícula, ${jp(x.k)} = <b>${x.r}</b>. Das ${PT.todas.length} partículas das listas da fonte, só ${fogeU.map((i) => `${jp(i.k)} (${i.regra} → ${i.r})`).join(" e ")} fogem da leitura da tabela.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const f = pg([fr("g007"), fr("g060")], p, 0), c = "A frase não diz: sai do que já foi dito antes."; return { enun: R`<p>${jap(f, "1.3em")} (<i>${rom(f)}</i>): "${f.pt}". Quem fez isso?</p>`, fig: figF(f), ...Z.alts(c, ["Quem fala, sempre: sem sujeito o japonês subentende \"eu\".", "Uma terceira pessoa: a terminação do verbo diz isso.", "Ninguém: sem sujeito a frase está errada.", `${Z.frLimpo(f.jp[0])}: a primeira palavra é sempre o sujeito.`], p), resp: c,
        dicas: [R`<p>Procure na frase uma palavra seguida de ${jp("が")} ou de ${jp("は")}.</p>`, R`<p>${N.go_omite.pt}</p>`], sol: R`<p><b>${c}</b> ${N.go_omite2.pt} ${f.id === "g007" ? N.go_omite3.pt : "Na tradução da fonte o \"eu\" vem entre parênteses, justamente porque não está na frase."}</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const f = pg(comKa, p, 0); return { enun: R`<p>${jap(f, "1.3em")} (<i>${rom(f)}</i>): "${f.pt}". Que palavra faz desta frase uma <b>pergunta</b>?</p>`, fig: figF(f, { semLeit: true }), ...Z.alts("ka", um(f.ro.map((r) => Z.frLimpo(r))), p), resp: "ka",
        dicas: [R`<p>Não há ponto de interrogação obrigatório nem mudança de ordem.</p>`, R`<p>${N.go_ka.pt}</p>`], sol: R`<p><b>ka</b> (${jp("か")}), a última palavra. Tire o ${jp("か")} e sobra uma afirmação terminada na cópula.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const f = pg(cheias.filter((x) => x.jp.length >= 4), p, 9), n = nPart(f); return { enun: R`<p>Quantas partículas tem a frase ${jap(f, "1.3em")} (<i>${rom(f)}</i>)?</p>`, fig: figF(f, { semLeit: true }), ...Z.alts(String(n), [n - 2, n - 1, n + 1, n + 2, f.jp.length, 0].filter((x) => x >= 0).map(String), p), resp: String(n),
        dicas: [R`<p>Partícula: palavrinha depois de outra palavra, que está em alguma das listas da fonte. A cópula não conta.</p>`, R`<p>A frase tem ${f.jp.length} palavras.</p>`], sol: R`<p><b>${n}</b>: ${Z.frTok(f).filter((t) => t.tipo === "part").map((t) => `${jp(t.limpo)} <i>${Z.frLimpo(t.ro)}</i>`).join(", ")}. "${f.pt}"</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const f = pg([fr("g001"), fr("g008"), fr("g027")], p, 0), c = "Nenhuma: o japonês não tem artigos."; return { enun: R`<p>${jap(f, "1.3em")} (<i>${rom(f)}</i>) se traduz "${f.pt}". Que palavra da frase japonesa corresponde ao artigo (o, a, um, uma) da tradução?</p>`, fig: figF(f, { semLeit: true }), ...Z.alts(c, um(Z.frTok(f).filter((t) => t.tipo === "part").map((t) => `A partícula ${t.limpo.slice(-1)} (${t.limpo.slice(-1) === "の" ? "no" : t.limpo.slice(-1) === "が" ? "ga" : t.limpo.slice(-1) === "を" ? "o" : "ni"}).`)).concat(["A primeira palavra, que já inclui o artigo.", "A última palavra.", "A cópula, subentendida."]), p), resp: c,
        dicas: [R`<p>Compare a glosa palavra por palavra com a tradução: sobra alguma palavra para o artigo?</p>`, R`<p>${N.go_artigo.pt}</p>`], sol: R`<p><b>${c}</b> O artigo aparece só na tradução. ${N.go_artigo.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const x = pg(contr, p, 1), c = `${jp(x.f.kana)} ${x.f.r}`; return { enun: R`<p>Para o <b>${rot(x.f)}</b>, a tabela da fonte dá a forma por extenso ${jp("で")} + ${jp(x.c.kana)} (<i>de ${x.c.r}</i>) e, ao lado, a contraída. Qual é a contraída?</p>`, fig: Z.casas(["では", "→", "?"], D, { leit: ["de wa", "", ""], marca: [2] }), ...Z.alts(c, CF.filter((f) => f !== x.f && f.kana.startsWith("じゃ")).concat(CF.filter((f) => f.tempo === x.f.tempo.replace("negative ", ""))).map((f) => `${jp(f.kana)} ${f.r}`), p), resp: c,
        dicas: [R`<p>${N.go_ja.pt}</p>`, R`<p>Troque ${jp("では")} por ${jp("じゃ")} e mantenha o resto.</p>`], sol: R`<p>${jp("では")} → ${jp("じゃ")}: <b>${jp(x.f.kana)} <i>${x.f.r}</i></b>. Repare que o ${jp("は")} de ${jp("では")} é a partícula, lida <i>wa</i>.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const v = pg([0, 1, 2], p, 0), gs = g8.ro.map((r) => r.split(" ")); const q = [[`Em quantos blocos a fonte corta a frase?`, String(g8.jp.length), ["2", "3", "5", "6", "7"]], [`Que partícula fecha o bloco de "céu" (<i>sora</i>)?`, gs[2][1], ["ga", "no", "o", "wa", "de"]], [`Qual é a palavra de sentido do segundo bloco?`, gs[1][0], [gs[1][1], gs[0][0], gs[2][0], gs[3][0], gs[0][1]]]][v];
        return { enun: R`<p>A fonte escreve ${jap(g8, "1.3em")} com espaços só entre os blocos: <i>${g8.ro.map((r) => r.replace(" ", "-")).join(" ")}</i>, "${g8.pt}". ${q[0]}</p>`, fig: Z.casas(limpa(g8), D), ...Z.alts(q[1], q[2], p), resp: q[1],
          dicas: [R`<p>${N.go_frase.pt}</p>`, R`<p>Os blocos: ${g8.ro.map((r) => `[${r}]`).join(" ")}.</p>`], sol: R`<p><b>${q[1]}</b>. Os ${g8.jp.length} blocos: ${g8.ro.map((r, i) => `[${r}] = ${g8.gl[i]}`).join("; ")}. Cada bloco tem uma palavra de sentido e, colada depois, a partícula; o último é o verbo.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const so = p ? true : esc([true, false]), c = so ? "Jon ga gakusei desu" : "Jon-san wa gakusei desu"; return { enun: so ? R`<p>Num grupo de pessoas, quer-se dizer que <b>é John, e não outro, que é o estudante</b>. Qual destas é a frase que a fonte dá para isso?</p>` : R`<p>Quer-se dizer apenas que <b>John é estudante</b>, sem afirmar que é o único. Qual destas é a frase que a fonte dá para isso?</p>`, fig: Z.casas(["ジョン", "?", "学生", "です"], D, { marca: [1] }), ...Z.alts(c, ["Jon ga gakusei desu", "Jon-san wa gakusei desu", "Jon o gakusei desu", "Jon no gakusei desu", "Jon ni gakusei desu", "gakusei desu Jon ga"], p), resp: c,
        dicas: [R`<p>A diferença está numa partícula só.</p>`, R`<p>As duas frases estão no laboratório "${"は e が: os pares da fonte"}", par 2.</p>`], sol: R`<p><b><i>${c}</i></b>. ${jap(j1)}: "${j1.pt}" ${jap(j2)}: "${j2.pt}"</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const x = pg(semTraco, p, 2); return { enun: R`<p>Escreva em letras latinas a forma da cópula no <b>${rot(x)}</b>.</p>`, fig: Z.casas([x.tempoPt.split(",")[0], x.nivelPt], D), txt: { v: [x.r], rot: "forma" }, resp: x.r,
        dicas: [R`<p>Está na tabela da cópula; tente lembrar antes de olhar.</p>`, R`<p>Em kana: ${jp(x.kana)}.</p>`], sol: R`<p>${rot(x)}: ${jp(x.kana)} = <b>${x.r}</b>.</p>` }; } }),
    ];

    const T50 = Z.frTok(g50), dz = Z.copForma("です"), dp = em("past", "polite");
    const chefao = F.chefao({ titulo: "Uma pergunta inteira",
      enun: R`<p>A fonte escreve: ${jap(g50, "1.6em")}</p><p><i>${rom(g50)}</i></p><p>(a) Quais são as partículas, e em que listas da fonte cada uma aparece? (b) No bloco <i>Jon-san no shigoto</i>, qual é o núcleo? (c) Que forma da cópula é ${jp("です")}, e qual seria, pela tabela, a do passado no mesmo nível? (d) Por que ${jp("は")} aqui se lê <i>wa</i> e não <i>ha</i>? (e) Traduza, e diga o que muda na frase se o ${jp("か")} sair.</p>`,
      fig: figF(g50, { semLeit: true }),
      dicas: [R`<p>Em (a), são três. Em (b), lembre que o núcleo fica no fim do bloco e que ${jp("の")} liga o modificador a ele.</p>`, R`<p>Em (c), procure a linha do passado, coluna polida. Em (e), veja a frase da fonte sobre <i>ka</i>.</p>`],
      sol: R`<p><b>(a)</b> ${T50.filter((t) => t.tipo === "part").map((t) => `${jp(t.limpo)} <i>${Z.frLimpo(t.ro)}</i>: ${Z.partTipos(t.limpo).map((x) => x.pt).join("; ")}`).join(". ")}.</p>
        <p><b>(b)</b> <i>shigoto</i> (${jp("仕事")}): é a última palavra do bloco, e <i>Jon-san no</i> a modifica, como em ${jap(fr("g001"))} (<i>${rom(fr("g001"))}</i>).</p>
        <p><b>(c)</b> ${jp("です")} é o ${rot(dz)}. No ${rot(dp)}, a tabela dá ${jp(dp.kana)} <i>${dp.r}</i>.</p>
        <p><b>(d)</b> Porque é a partícula. As listas da fonte dão a leitura <i>wa</i> para ${jp("は")}; a tabela do kana, <i>ha</i>. Nas frases deste tema, o site leu pela tabela todas as ${MF.kana} palavras escritas só em kana e bateu com a fonte em ${MF.igual}; as ${MF.kana - MF.igual} que não batem são todas este ${jp("は")}.</p>
        <p><b>(e)</b> "${g50.pt}" ${N.go_ka.pt} Sem o ${jp("か")}, a frase termina na cópula, como uma afirmação.</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "a frase", sub: "núcleo no fim", ramos: [
      { nome: "ordem", sub: "modificador antes", folhas: [{ rot: "posse", forma: "猫 の 色" }, { rot: "lugar", forma: "日本 に" }, { rot: "fim", forma: "verbo" }] },
      { nome: "partículas", sub: "depois da palavra", folhas: PT.glosadas.slice(0, 5).map((x) => ({ rot: x.r, forma: x.k })) },
      { nome: "tópico", sub: "は × が", folhas: [{ rot: "tópico", forma: "犬 は" }, { rot: "não tópico", forma: "犬 が" }] },
      { nome: "cópula", sub: "no fim", folhas: [{ rot: "informal", forma: "だ" }, { rot: "polida", forma: "です" }, { rot: "passado", forma: "でした" }, { rot: "negativa", forma: "じゃない" }] },
      { nome: "pergunta", sub: "か no fim", folhas: [{ rot: "ka", forma: "です か" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · A primeira frase</div>
        <div class="q">Em português: "o gato come peixe". A fonte glosa a frase japonesa, palavra por palavra, como "gato · TÓPICO · peixe · OBJETO · comer". Por que o verbo foi parar no fim, e o que são essas duas palavras em maiúsculas?</div></div>
        <p>Até aqui você aprendeu a ler (JG01 a JG04). Agora as letras viram frases. Três ideias seguram a frase japonesa inteira: o <b>núcleo vem no fim</b>, o papel de cada palavra é dito por uma <b>partícula</b> colada depois dela, e a frase gira em torno de um <b>tópico</b>. Todas as frases japonesas deste tema são as que a fonte escreve, com a leitura que ela dá.</p>
        ${F.chute({ q: "猫の色 (neko no iro) quer dizer \"a cor do gato\". Qual das três palavras é \"cor\"?", ops: ["猫 (neko), a primeira.", "の (no), a do meio.", "色 (iro), a última."], certa: 2, exp: "A fonte glosa: cat · GEN · color. A palavra principal do pedaço, \"cor\", fica no fim; \"gato\" vem antes e a modifica; の faz a ligação, como o nosso \"de\", só que depois de \"gato\"." })}`),

      F.secao("ordem", "O núcleo vem no fim", R`
        <p>Números primeiro. Os quatro exemplos em que a fonte marca o núcleo em negrito:</p>${tabF(HF.map((f) => f.id))}
        <p>Nos quatro, o núcleo (${HFn.map((f) => `<i>${f.ro[f.negrito[0]]}</i>`).join(", ")}) é a última palavra. Em português, três deles se montam ao contrário: "a <b>cor</b> do gato", "<b>no</b> Japão", "<b>maior</b> que Y".</p>
        ${nota("go_final")}
        <p>A mesma coisa vale para a frase inteira: o verbo, que é o núcleo dela, fecha a frase.</p>${nota("go_verbo")}
        ${tabF(["g025", "g027", "g028", "g066"])}
        ${F.demo("Conferindo nas frases deste tema", R`
          <p>(i) <b>O material.</b> O tema usa ${FR.length} frases e pedaços da fonte. Em ${pl.n} deles as palavras vêm separadas uma a uma (o outro vem cortado em blocos, e fica para a próxima seção).</p>
          <p>(ii) <b>Quem é partícula.</b> O site chama de partícula a palavra que está numa das listas da fonte e cuja leitura, na frase, é a que a lista dá. São ${pl.partes} nas ${pl.n} frases.</p>
          <p>(iii) <b>Onde elas ficam.</b> Abrindo a frase: ${pl.partInicio}. Depois de outra palavra: ${pl.partDepoisPal}. Nenhuma partícula vem na frente da palavra a que se refere; por isso a gramática as chama de posposições, e não de preposições.</p>
          <p>(iv) <b>Como as frases terminam.</b> Das ${pl.completas} frases completas (as que a fonte pontua), ${pl.fimCop} terminam numa forma da cópula, ${pl.fimFinal} numa partícula de fim de frase (${PT.finais.map((x) => jp(x.k)).join(" ")}) e ${pl.fimOutra} em outra palavra, que nas traduções corresponde ao verbo ou ao adjetivo. Terminando em partícula de caso: ${pl.fimCaso}.</p>
          <p>(v) <b>Conclusão.</b> O que a fonte afirma se vê em todas as frases que ela mesma dá. O site não classifica verbos e adjetivos (isso vem do JG09 em diante): em (iv) ele só garante o que conta, isto é, que nenhuma frase termina num substantivo com partícula de caso.</p>`)}
        ${F.formula(R`\underbrace{\text{modificador}}_{\text{antes}} \;+\; \underbrace{\text{partícula}}_{\text{colada depois}} \;+\; \underbrace{\textbf{núcleo}}_{\text{no fim}} \qquad\quad \text{frase} = \dots\; \dots\; \textbf{verbo}`, "A ordem japonesa: núcleo no fim")}
        <div id="lab-ordem"></div>`),

      F.secao("particulas", "Partículas: a etiqueta vem depois", R`
        ${nota("go_frase")}
        <p>Veja a frase que a fonte corta em blocos:</p>${tabF(["g008"])}
        <p>Quatro blocos: três são "palavra + partícula" e o último é o verbo. A partícula diz o papel do bloco: ${g8.gl.slice(0, 3).map((g, i) => `<i>${g8.ro[i]}</i> = ${g}`).join("; ")}.</p>
        ${nota("go_espaco")}
        <p>Ou seja: os espaços que você vê nas frases deste tema <b>não existem</b> no japonês escrito. A fonte os põe para estudo, e o site os mantém. São as partículas (e a troca entre kanji e kana, que você viu no JG04) que deixam ver onde uma palavra acaba.</p>
        <p>A fonte glosa cinco partículas com etiquetas gramaticais: ${PT.glosadas.map((x) => `${jp(x.k)} <i>${x.r}</i> (${x.gl.join(", ")}: ${x.pt[0]})`).join("; ")}. E a página sobre partículas as separa em oito tipos:</p>${tabTipos}
        <p>São ${PT.todas.length} partículas diferentes nas oito listas (algumas estão em mais de uma). Não é para decorar agora: os temas JG06 e JG07 tratam das principais, uma a uma. Por ora, basta reconhecê-las numa frase.</p>
        <p><b>A leitura.</b> O JG01 avisou que ${jp("は")} e ${jp("へ")} mudam de leitura quando são partículas. Dá para medir: lendo pela tabela do kana cada partícula das oito listas, o site bate com a leitura da fonte em todas menos ${fogeU.map((i) => `${jp(i.k)} (tabela: <i>${i.regra}</i>; fonte: <i>${i.r}</i>)`).join(" e ")}.</p>
        <div id="lab-frase"></div><div id="lab-acha"></div>
        ${F.caixa("pegadinha", R`<p>(1) <b>Procurar a partícula antes da palavra</b>, como uma preposição: ela vem sempre depois. (2) <b>Ler ${jp("は")} como <i>ha</i></b> quando é partícula: é <i>wa</i>. (3) <b>Procurar os espaços</b> num texto japonês de verdade: não há. (4) <b>Procurar o artigo</b>: a fonte diz que o japonês não tem.</p>${nota("go_artigo")}`, "Quatro tropeços")}`),

      F.secao("topico", "O tópico: は e が", R`
        ${nota("go_topico")}${nota("go_duas")}
        <p>O par de frases da fonte, que só diferem numa partícula:</p>${tabF(["g005", "g006"])}
        ${nota("go_cao")}${nota("go_cao2")}${nota("go_ga_wa")}
        <p>Pense numa conversa. Alguém olha pela janela e conta o que vê: há um cachorro, e ele entra na conversa com ${jp("が")}. A partir daí o cachorro é o assunto, e as frases seguintes sobre ele vêm com ${jp("は")}: "quanto ao cachorro, …".</p>
        <p>O segundo par da fonte mostra outro efeito do ${jp("が")}: apontar um só entre vários.</p>${tabF(["g048", "g049"])}
        <div id="lab-topico"></div>
        ${F.caixa("fisico", R`<p>Não traduza ${jp("は")} por "é" nem por "sujeito". Leia ${jp("X は")} como <b>"quanto a X, …"</b> e só depois veja o que a frase diz sobre X. Funciona até em frases estranhas à primeira vista, como a da fonte: ${jap(fr("g052"))} (<i>${rom(fr("g052"))}</i>), que palavra por palavra seria "eu · が · enguia · cópula" e quer dizer "${fr("g052").pt}"</p>`, "Pense como quem lê")}`),

      F.secao("sujeito", "O sujeito que não aparece", R`
        ${nota("go_omite")}
        ${tabF(["g007", "g059", "g060", "g064"])}
        ${nota("go_omite2")}${nota("go_omite3")}
        <p>Em nenhuma das quatro frases há uma palavra com ${jp("が")} ou ${jp("は")}: quem foi, quem vai, quem encontrou o professor, tudo vem do contexto. Na tradução, o site (como a fonte) põe entre parênteses o que a frase japonesa não diz.</p>`),

      F.secao("copula", "A cópula: だ e です", R`
        <p>Falta a frase mais simples de todas, "A é B". Em japonês o "é" tem palavra própria, a <b>cópula</b>, e ela vai, como todo núcleo, no fim:</p>
        <table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>tradução do site</th></tr>${C.ex.slice(0, 1).map((e) => `<tr><td>${jp(e.jp)}</td><td><i>${e.ro}</i></td><td>${e.pt}</td></tr>`).join("")}${["g044", "g018", "g069"].map((id) => { const f = fr(id); return `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.pt}</td></tr>`; }).join("")}</table>
        ${nota("go_copula")}
        <p>A tabela da fonte, só com as formas que ela escreve por inteiro. As colunas são três níveis de polidez (o JG20 volta a isso); as linhas, tempo e negação:</p>${tabCop}
        ${nota("go_ja")}${nota("go_cop_sem")}
        ${F.formula(R`\text{A} \;\; \text{は} \;\; \text{B} \;\; \underbrace{\text{だ} \;/\; \text{です}}_{\text{cópula, no fim}} \qquad\quad \text{pergunta:} \;\; \dots\; \text{です} \;\textbf{か}`, "A frase \"A é B\" e a pergunta")}
        <p><b>A pergunta.</b> Não muda a ordem nem a voz da frase: acrescenta-se uma partícula no fim.</p>${nota("go_ka")}${tabF(comKa.map((f) => f.id))}
        <div id="lab-cop"></div><div id="lab-copq"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança de uma prova de língua neste ponto: uma frase curta e pede-se a tradução; a mesma frase com ${jp("は")} e com ${jp("が")} e pede-se a diferença; uma frase para passar do informal ao polido, ou da afirmação à pergunta. Num enunciado japonês de matemática ou de física, quase toda definição tem a forma "A ${jp("は")} B ${jp("である")}" ou "A ${jp("は")} B ${jp("です")}": ${jp("である")} é a forma que a tabela da fonte chama de atributiva.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A fonte usa os termos da <b>tipologia linguística</b>: língua de núcleo final (head-final) e língua de tópico proeminente. Comparar as línguas do mundo por essas propriedades, em vez de por parentesco, é um ramo inteiro da linguística.</p>`, "Ponte para a universidade")}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li><b>Núcleo no fim</b>: o modificador vem antes (${jap(fr("g001"))}, ${jap(fr("g004"))}) e a frase termina no verbo ou na cópula.</li>
        <li><b>Partícula</b>: palavrinha colada <b>depois</b> da palavra, que diz o papel dela. Sem espaços na escrita de verdade.</li>
        <li>${jp("は")} (lida <i>wa</i>) marca o <b>tópico</b>: "quanto a X". ${jp("が")} apresenta o que ainda não é tópico, ou aponta um só entre vários.</li>
        <li>O <b>sujeito</b> some quando o contexto já o deu. Não há <b>artigos</b>.</li>
        <li><b>Cópula</b>: ${jp("だ")} (informal), ${jp("です")} (polida); passado ${jp("だった")}, ${jp("でした")}; negativa ${jp("じゃない")}, ${jp("じゃありません")}.</li>
        <li><b>Pergunta</b>: a mesma frase + ${jp("か")} no fim.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-ordem"); e.outerHTML = F.lab("Núcleo no fim: monte na ordem da fonte", "lab-ordem"); SIM.jaOrdemFrase(document.getElementById("lab-ordem"), F, { tema: "JG05" });
    e = document.getElementById("lab-frase"); e.outerHTML = F.lab("Frase da fonte, palavra por palavra", "lab-frase"); SIM.jaFrase(document.getElementById("lab-frase"), F, { tema: "JG05" });
    e = document.getElementById("lab-acha"); e.outerHTML = F.lab("Ache as partículas da frase", "lab-acha"); SIM.jaAchaPart(document.getElementById("lab-acha"), F, { tema: "JG05" });
    e = document.getElementById("lab-topico"); e.outerHTML = F.lab("は e が: os pares da fonte", "lab-topico"); SIM.jaTopico(document.getElementById("lab-topico"), F);
    e = document.getElementById("lab-cop"); e.outerHTML = F.lab("A cópula: da, desu e as outras formas", "lab-cop"); SIM.jaCopula(document.getElementById("lab-cop"), F);
    e = document.getElementById("lab-copq"); e.outerHTML = F.lab("Que forma da cópula é esta?", "lab-copq"); SIM.jaCopulaQuiz(document.getElementById("lab-copq"), F);
  },
});
