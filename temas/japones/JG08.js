/* Japonês JG08 · Substantivos, pronomes e a série ko, so, a, do.
   Nada de memória. Fonte (Wikipedia em inglês): "Japanese grammar", seções Nouns, Pronouns e Demonstratives: as frases de regra
   (notas nn_*, pn_*, dm_*), a tabela dos demonstrativos (só em letras latinas), a tabela "Common pronouns", as formas respeitosas,
   os coletivos citados nas frases de regra e as frases com transliteração (SIM.JA.FRASES). Tudo em SIM.JA.NOMS (GERADO).
   O site não escreve frase japonesa nova.
   Do site, ditos na tela: a tradução para o português; o kana dos demonstrativos (montado a partir da leitura e conferido de volta
   pela regra de leitura do kana; 27 de 28, o ā fica só em letras latinas); o nome curto de cada terminação; a regra de letras
   "série + terminação", medida contra a tabela (26 de 28: fogem asoko e ā, as duas que a fonte marca como irregulares);
   a classificação dos coletivos em três tipos (repetição, -tachi, -ra), feita pelas letras.
   Fora, por falta de frase na fonte: por que a fonte recusa あれ na frase de 一体何ですか (ela só marca com asterisco).
   Conferência à parte: tests/ja/JG08.js. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG08", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, NM = JA.NOMS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const fr = (id) => Z.frase(id), rom = (f) => f.ro.join(" "), jap = (f, tam) => f.jp.map((w) => jp(w, tam)).join(" "), um = (a) => [...new Set(a)];
    const linhaF = (f) => `<tr><td>${jap(f)}</td><td><i>${rom(f)}</i></td><td>${f.pt}</td></tr>`, tabF = (ids) => `<table class="tb"><tr><th>frase</th><th>leitura da fonte</th><th>tradução do site</th></tr>${ids.map((id) => linhaF(fr(id))).join("")}</table>`;
    const figF = (f) => Z.casas(f.jp.map(Z.frLimpo), D, { leit: f.ro });
    const DS = Z.dems(), dh = (d) => Z.demHtml(d), dt = Z.demTxt, serie = (s) => Z.demSerie(s).pt, pd = Z.placarDem(), MD = NM.medida;
    const P = Z.prons(), unicos = P.filter((x) => P.filter((y) => y.k === x.k && y.r === x.r).length === 1), CO = Z.coletivos(), RS = NM.resp;
    const TIPO = { redup: "repetição da palavra", tachi: "sufixo -tachi", ra: "sufixo -ra" };
    const tabDem = `<table class="tb"><tr><th>terminação<br><small>(nome do site)</small></th>${NM.series.map((s) => `<th>${s.s}-<br><small>${s.pt}</small></th>`).join("")}</tr>${NM.dem.map((l) => `<tr><th style="text-align:left">${l.suf}${l.nota ? `<sup>${l.nota}</sup>` : ""}<br><small>${l.sufPt}</small></th>${l.itens.map((it) => `<td>${it.kana ? jp(it.kana) + " " : ""}<i>${it.r}</i>${it.nota ? `<sup>${it.nota}</sup>` : ""}<br><small>${it.pt}</small></td>`).join("")}</tr>`).join("")}</table><p><small>Notas da fonte: ${NM.rodape.map((r, i) => `<sup>${i + 1}</sup> ${r.pt} (<span lang="en">${r.en}</span>)`).join("; ")}. A tabela da fonte só traz letras latinas; o kana é do site (${MD.kana} de ${MD.total} formas), montado a partir da leitura e conferido de volta pela regra de leitura.</small></p>`;
    const tabCol = `<table class="tb"><tr><th>palavra</th><th>coletivo</th><th>como se forma (classificação do site)</th><th>tradução do site</th></tr>${CO.map((c) => `<tr><td>${jp(c.base)} <i>${c.baseR}</i><br><small>${c.basePt}</small></td><td>${jp(c.col)} <i>${c.colR}</i></td><td>${TIPO[c.tipo]}</td><td>${c.colPt}</td></tr>`).join("")}</table>`;
    const tabResp = `<table class="tb"><tr><th>sentido</th><th>forma simples</th><th>forma respeitosa</th></tr>${RS.map((r) => `<tr><td>${r.pt}</td><td>${jp(r.simples[0])} <i>${r.simples[1]}</i></td><td>${r.resp.map((x) => `${jp(x[0])} <i>${x[1]}</i>`).join(", ")}</td></tr>`).join("")}</table>`;
    const respOG = RS.filter((r) => /^(o|go)-/.test(r.resp[0][1])).length, respOutra = RS.filter((r) => r.resp.length > 1).length;
    const tabPron = `<table class="tb"><tr><th></th>${NM.niveis.map((n) => `<th>${n.pt}</th>`).join("")}</tr>${um(P.map((x) => x.pessoa)).map((pe) => `<tr><th style="text-align:left">${P.find((y) => y.pessoa === pe).pessoaPt}</th>${NM.niveis.map((n) => `<td>${P.filter((y) => y.pessoa === pe && y.nivel === n.en).map((y) => `${jp(y.k)} <i>${y.r}</i>${y.notaPt ? ` <small>(${y.notaPt})</small>` : ""}`).join("<br>") || "—"}</td>`).join("")}</tr>`).join("")}</table>`;
    const n1 = P.filter((x) => x.pessoa === "first").length, f1 = um(P.filter((x) => x.pessoa === "first").map((x) => x.r)).length;
    const semTraco = DS.filter((d) => !/[āō]/.test(d.r) && Z.demRegra(d.serie, d.suf) === d.r);
    const g18 = fr("g018"), g9 = fr("g009"), g11 = fr("g011"), g12 = fr("g012"), g19 = fr("g019"), g20 = fr("g020"), g23 = fr("g023"), g24 = fr("g024");
    const sufs = NM.dem.map((l) => `${l.suf}: ${l.sufPt}`), sers = NM.series.map((s) => `${s.s}-: ${s.pt}`);

    const exemplos = F.exemplo({ titulo: "Três leituras, passo a passo", casos: [
      { nome: "Desmontar um demonstrativo", gerar: (p) => { const d = pg(semTraco, p, 13);
        return { enun: R`<p>O que quer dizer ${dh(d)}? Desmonte a palavra antes de responder.</p>`, fig: Z.casas([d.serie, d.suf.replace("-", "")], D, { leit: ["série", "terminação"] }),
          passos: [R`<p>(i) Separe a primeira sílaba: <b>${d.serie}-</b>. É a série: ${serie(d.serie)}.</p>`,
            R`<p>(ii) O que sobra é a terminação: <b>${d.suf}</b>. Na tabela da fonte, a linha ${d.suf} é a de ${d.sufPt} (o nome curto é do site).</p>`,
            R`<p>(iii) Junte as duas informações: ${d.sufPt}, ${serie(d.serie)}.</p>`,
            R`<p>(iv) Confira na tabela: a fonte dá <span lang="en">"${d.en}"</span>; em português, <b>${d.pt}</b>.</p>`], resp: d.pt }; } },
      { nome: "Ler um coletivo", gerar: (p) => { const c = pg(CO, p, 0);
        return { enun: R`<p>A fonte cita ${jp(c.col, "1.4em")} (<i>${c.colR}</i>). De que palavra ele vem, como foi formado e o que quer dizer?</p>`, fig: Z.cartao(c.col, c.colR, D),
          passos: [R`<p>(i) Ache a palavra de base: ${jp(c.base)} (<i>${c.baseR}</i>), "${c.basePt}".</p>`,
            R`<p>(ii) Veja o que foi acrescentado: ${c.tipo === "redup" ? `a própria palavra, repetida (o sinal ${jp("々")} manda repetir o kanji de antes)` : c.tipo === "tachi" ? `${jp("たち")} (<i>-tachi</i>)` : `${jp("ら")} (<i>-ra</i>)`}. Tipo: ${TIPO[c.tipo]}.</p>`,
            R`<p>(iii) Lembre o que a fonte diz: é um <b>coletivo</b>, um grupo, e não um plural que se conta.</p>`,
            R`<p>(iv) Tradução do site, feita da que a fonte dá: <b>${c.colPt}</b>.</p>`], resp: c.colPt }; } },
      { nome: "A quem a palavra 彼 pode se referir", gerar: (p) => { const a = p ? true : esc([true, false]), f = a ? g11 : g12;
        return { enun: R`<p>A fonte escreve ${jap(f, "1.3em")} (<i>${rom(f)}</i>). Nesta frase, ${jp("彼")} (<i>kare</i>, "ele") pode ser o próprio Honda?</p>`, fig: figF(f),
          passos: [R`<p>(i) Ache as duas palavras que falam de alguém: ${jp("本田君")} (<i>Honda-kun</i>) e ${jp("彼")} (<i>kare</i>).</p>`,
            R`<p>(ii) Veja a ordem: aqui ${a ? "o nome vem <b>antes</b>, e 彼 depois" : "彼 vem <b>antes</b>, e o nome depois"}.</p>`,
            R`<p>(iii) A fonte: ${N.pn_ordem.pt}</p>`,
            R`<p>(iv) E ela diz, sobre esta frase: <b>${a ? "pode" : "não pode"}</b> ser Honda. Tradução do site: ${f.pt}</p>`], resp: a ? "Pode: o nome veio antes." : "Não pode: 彼 veio antes do nome." }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const d = pg(DS, p, 0), er = um(DS.filter((x) => x.pt !== d.pt && (x.suf === d.suf || x.serie === d.serie)).map((x) => x.pt)); return { enun: R`<p>O que quer dizer ${dh(d)}?</p>`, fig: Z.cartao(d.kana || d.r, d.kana ? d.r : "", D), ...Z.alts(d.pt, er, p), resp: d.pt,
        dicas: [R`<p>A primeira sílaba, <i>${d.serie}-</i>, diz a série: ${serie(d.serie)}.</p>`, R`<p>A terminação ${d.suf} é a de ${d.sufPt}.</p>`], sol: R`<p><b>${d.pt}.</b> Série ${d.serie}- (${serie(d.serie)}), terminação ${d.suf} (${d.sufPt}). Na fonte: <span lang="en">"${d.en}"</span>.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const d = pg(DS, p, 14), er = DS.filter((x) => x.r !== d.r && (x.suf === d.suf || x.serie === d.serie)).map(dt); return { enun: R`<p>Qual forma da tabela quer dizer "${d.pt}"?</p>`, fig: Z.casas(["série", "terminação"], D, { marca: [0, 1] }), ...Z.alts(dt(d), er, p), resp: dt(d),
        dicas: [R`<p>Primeiro a série: ${serie(d.serie)} é <i>${d.serie}-</i>.</p>`, R`<p>Depois a terminação: ${d.sufPt} é ${d.suf}.</p>`], sol: R`<p><b>${dt(d)}.</b> Série ${d.serie}- com a terminação ${d.suf}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const d = pg(DS, p, 6), c = `${d.serie}-: ${serie(d.serie)}`; return { enun: R`<p>${dh(d)}: de que série é esta forma, e o que a série diz?</p>`, fig: Z.cartao(d.kana || d.r, "", D), ...Z.alts(c, sers.concat(["é uma partícula, sem série"]), p), resp: c,
        dicas: [R`<p>Olhe só a primeira sílaba.</p>`, R`<p>${N.dm_series.pt}</p>`], sol: R`<p><b>${c}.</b> ${N.dm_series.pt}</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const d = pg(DS, p, 17), c = `${d.suf}: ${d.sufPt}`; return { enun: R`<p>${dh(d)}: que terminação é esta, e de que tipo de coisa ela fala?</p>`, fig: Z.casas([d.serie, "?"], D, { marca: [1] }), ...Z.alts(c, sufs, p), resp: c,
        dicas: [R`<p>Tire a primeira sílaba (<i>${d.serie}-</i>) e veja o que sobra.</p>`, R`<p>Procure a linha na tabela ko, so, a, do.</p>`], sol: R`<p><b>${c}.</b> ${dh(d)} = "${d.pt}".</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const k = p ? "こ" : esc(["こ", "そ"]), r = k === "こ" ? "ko" : "so", t = k === "こ" ? "este livro" : "esse livro", c = `${k}の本 (${r}no hon)`; return { enun: R`<p>${jp("本")} (<i>hon</i>) é "livro". Como a fonte escreve "${t}"?</p>`, fig: Z.casas(["?", "本"], D, { marca: [0] }), ...Z.alts(c, [`${k}れ本 (${r}re hon)`, `本${k}の (hon ${r}no)`, `本${k}れ (hon ${r}re)`, `${k}${k}本 (${r}ko hon)`, `${k === "こ" ? "そ" : "こ"}の本 (${k === "こ" ? "so" : "ko"}no hon)`], p), resp: c,
        dicas: [R`<p>O demonstrativo vem antes ou depois do substantivo? ${N.dm_antes.pt}</p>`, R`<p>Das sete terminações, uma é a que se usa antes de um substantivo: -no.</p>`], sol: R`<p><b>${c}.</b> ${N.dm_antes.pt} A forma em -re (<i>${r}re</i>) fica sozinha, no lugar do substantivo.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = pg(unicos, p, 2), c = `${x.pessoaPt}, ${x.nivelPt}`, er = um(P.map((y) => `${y.pessoaPt}, ${y.nivelPt}`)); return { enun: R`<p>Em que casa da tabela "Common pronouns" da fonte está ${jp(x.k, "1.4em")} (<i>${x.r}</i>)?</p>`, fig: Z.cartao(x.k, x.r, D), ...Z.alts(c, er, p), resp: c,
        dicas: [R`<p>A tabela tem três linhas (1ª, 2ª e 3ª pessoa) e três colunas (muito informal, informal, polido).</p>`, R`<p>Abra o laboratório dos pronomes e procure a forma.</p>`], sol: R`<p><b>${c}.</b>${x.notaPt ? ` Observação da fonte: ${x.notaPt}.` : ""} ${N.pn_trad.pt}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = "Qualquer uma delas: gato, gatos, um gato, o gato, alguns gatos; o contexto decide."; return { enun: q === 0 ? R`<p>Segundo a fonte, como se pode traduzir ${jp("猫", "1.4em")} (<i>neko</i>)?</p>` : R`<p>Você encontra ${jp("猫", "1.4em")} (<i>neko</i>) sozinho numa frase. O que a palavra, por si só, diz sobre quantos gatos são?</p>`, fig: Z.cartao("猫", "neko", D), ...Z.alts(c, ["Só \"gato\": para o plural a palavra muda de terminação.", "Só \"o gato\": o artigo definido já vem dentro da palavra.", "Só \"gatos\": o singular pede uma partícula.", "\"Gato\" ou \"gata\": a palavra muda conforme o gênero."], p), resp: c,
        dicas: [R`<p>${N.nn_sem.pt}</p>`, R`<p>A fonte dá uma lista de traduções para <i>neko</i>.</p>`], sol: R`<p><b>${c}</b> ${N.nn_neko.pt}</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = "Não: hitobito é um coletivo (\"muita gente\", \"as pessoas em geral\"), não um plural que se conta."; return { enun: q === 0 ? R`<p>${jp("人々", "1.4em")} (<i>hitobito</i>) vem de ${jp("人")} (<i>hito</i>), "pessoa". Dá para usar <i>hitobito</i> para dizer "duas pessoas"?</p>` : R`<p>Um colega traduz "duas pessoas" usando ${jp("人々", "1.4em")} (<i>hitobito</i>). Pela fonte, ele acertou?</p>`, fig: Z.casas(["人", "々"], D, { leit: ["hito", "bito"] }), ...Z.alts(c, ["Sim: hitobito é o plural de hito e serve para qualquer número acima de um.", "Sim, mas só na fala polida.", "Não: hitobito quer dizer exatamente \"três pessoas ou mais\".", "Não: hitobito é o singular, e hito é o coletivo."], p), resp: c,
        dicas: [R`<p>A fonte separa "plural" de "coletivo".</p>`, R`<p>${N.nn_colet.pt}</p>`], sol: R`<p><b>${c}</b> ${N.nn_colet.pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const c = pg(CO, p, 3), t = `${c.col} (${c.colR})`; return { enun: R`<p>${jp(c.base, "1.4em")} (<i>${c.baseR}</i>) é "${c.basePt}". Qual é o coletivo que a fonte cita para essa palavra?</p>`, fig: Z.cartao(c.base, c.baseR, D), ...Z.alts(t, CO.filter((x) => x.col !== c.col).map((x) => `${x.col} (${x.colR})`), p), resp: t,
        dicas: [R`<p>O coletivo guarda a palavra de base no começo.</p>`, R`<p>Aqui o tipo é: ${TIPO[c.tipo]}.</p>`], sol: R`<p><b>${t}</b>: ${c.colPt}. Tipo (classificação do site): ${TIPO[c.tipo]}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const r = pg(RS, p, 1), t = `${r.resp[0][0]} (${r.resp[0][1]})`; return { enun: R`<p>${jp(r.simples[0], "1.4em")} (<i>${r.simples[1]}</i>) é a forma simples de "${r.pt}". Qual é uma forma respeitosa que a fonte dá?</p>`, fig: Z.cartao(r.simples[0], r.simples[1], D), ...Z.alts(t, RS.filter((x) => x !== r).map((x) => `${x.resp[0][0]} (${x.resp[0][1]})`).concat([`${r.simples[0]}たち (${r.simples[1]}-tachi)`]), p), resp: t,
        dicas: [R`<p>${N.nn_pref.pt}</p>`, R`<p>Procure a forma que tem um prefixo de polidez na frente${r.resp[0][0].includes(r.simples[0]) ? " e guarda o kanji da forma simples" : " (aqui o kanji muda junto)"}.</p>`], sol: R`<p><b>${t}.</b> ${N.nn_pref.pt}${r.resp.length > 1 ? ` A fonte dá ainda ${jp(r.resp[1][0])} (<i>${r.resp[1][1]}</i>).` : ""}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = "O grupo que inclui Taro: Taro e os amigos, ou a família, conforme o contexto."; return { enun: q === 0 ? R`<p>O que quer dizer <i>tarō-tachi</i>, segundo a fonte?</p>` : R`<p>Numa história há um só menino chamado Taro, e o texto diz <i>tarō-tachi</i>. Isso é possível? O que a palavra quer dizer?</p>`, fig: Z.casas(["tarō", "tachi"], D, { marca: [1] }), ...Z.alts(c, ["Várias pessoas chamadas Taro.", "Taro, dito de modo respeitoso.", "Exatamente dois: Taro e mais um.", "\"Do Taro\": o sufixo marca posse."], p), resp: c,
        dicas: [R`<p>${N.nn_tachi.pt}</p>`, R`<p>Coletivizador não é plural: o grupo tem um representante.</p>`], sol: R`<p><b>${c}</b> ${N.nn_taro.pt}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = "A série a-, anafórica: os dois conhecem Sapporo, e a informação é compartilhada."; return { enun: R`<p>A diz: ${jap(g19)} (<i>${rom(g19)}</i>). B responde: ${jap(g20)}. ${q === 0 ? "Sapporo não está à vista de nenhum dos dois. Por que B usa <i>asoko</i> e a fonte marca <i>soko</i> com asterisco?" : "O asterisco é a marca da fonte para a forma que não serve. Que série B usa, e com que papel?"}</p>`, fig: Z.casas(["あそこ", "＊そこ"], D, { leit: ["asoko", "soko"], marca: [0] }), ...Z.alts(c, ["A série a-, de lugar longe: Sapporo fica longe da cidade em que eles estão.", "A série so-, porque Sapporo está mais perto de A, que acabou de voltar.", "A série a-, porque soko só se usa para objetos, nunca para lugares.", "A série ko-, porque o assunto está próximo na conversa."], p), resp: c,
        dicas: [R`<p>Quando a coisa não está à vista, a série não mede mais distância.</p>`, R`<p>${N.dm_anaf.pt}</p>`], sol: R`<p><b>${c}</b> ${N.dm_anaf.pt} ${N.dm_soko.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const d = pg(semTraco, p, 9); return { enun: R`<p>Escreva, em letras latinas, a forma da tabela: série <b>${d.serie}-</b> (${serie(d.serie)}), terminação <b>${d.suf}</b> (${d.sufPt}).</p>`, fig: Z.casas([d.serie, d.suf.replace("-", "")], D, { leit: ["série", "terminação"] }), txt: { v: [d.r], rot: "forma" }, resp: d.r,
        dicas: [R`<p>É só colar a terminação na série.</p>`, R`<p>Esta forma é regular: ${d.serie} + ${d.suf.replace("-", "")}.</p>`], sol: R`<p><b>${d.r}</b>${d.kana ? `, em kana ${jp(d.kana)}` : ""}: "${d.pt}".</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const a = p ? false : esc([true, false]), f = a ? g11 : g12, c = a ? "Pode: o nome Honda vem antes de 彼." : "Não pode: 彼 vem antes do nome Honda."; return { enun: R`<p>${jap(f, "1.3em")}<br><i>${rom(f)}</i></p><p>Nesta frase da fonte, ${jp("彼")} (<i>kare</i>) pode ser Honda?</p>`, fig: figF(f), ...Z.alts(c, ["Pode: o nome Honda vem antes de 彼.", "Não pode: 彼 vem antes do nome Honda.", "Pode sempre: 彼 serve para qualquer homem já citado ou ainda por citar.", "Não pode nunca: 彼 só se refere a quem fala.", "Não pode: 彼 é da 2ª pessoa."], p), resp: c,
        dicas: [R`<p>${N.pn_ordem.pt}</p>`, R`<p>Quem aparece primeiro na frase: o nome ou ${jp("彼")}?</p>`], sol: R`<p><b>${c}</b> Tradução do site, com a observação da fonte: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = q === 0 ? "Eles aceitam modificadores, como em 背の高い彼 (\"ele alto\")." : "Eles não são uma classe fechada: aparecem novos, e os antigos saem de uso ou mudam de nível."; return { enun: R`<p>A fonte diz que o japonês "não tem pronomes de verdade". Qual destes é um argumento que ela dá?</p>`, fig: Z.cartao("代名詞", "daimeishi", D), ...Z.alts(c, ["Eles mudam de terminação conforme o caso.", "Eles só existem na escrita, nunca na fala.", "Eles nunca podem ser o tópico da frase.", "Eles não têm leitura em kana."], p), resp: c,
        dicas: [R`<p>${N.pn_sem.pt}</p>`, R`<p>A fonte dá dois argumentos: o que um pronome "de verdade" não aceita, e que tipo de classe ele forma.</p>`], sol: R`<p><b>${c}</b> ${N.pn_mod.pt} ${N.pn_aberta.pt}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = "小林さん (Kobayashi-san): o nome com -san faz o papel que \"o senhor\" tem na tradução."; return { enun: R`<p>${jap(g9, "1.3em")}<br><i>${rom(g9)}</i></p><p>Quem fala está se dirigindo ao próprio senhor Kobayashi. ${q === 0 ? "Que palavra da frase corresponde ao \"o senhor\" (ou \"você\") da tradução?" : "A frase não tem nenhuma forma da linha da 2ª pessoa da tabela. O que está no lugar dela?"}</p>`, fig: figF(g9), ...Z.alts(c, ["背 (se): é a forma polida de \"você\".", "が (ga): a partícula já diz \"você\".", "ね (ne): no fim da frase, quer dizer \"você\".", "高い (takai): o adjetivo traz a pessoa dentro."], p), resp: c,
        dicas: [R`<p>${N.pn_raro.pt}</p>`, R`<p>Qual palavra da frase é o nome de alguém?</p>`], sol: R`<p><b>${c}</b> ${N.pn_raro.pt} Tradução do site: ${g9.pt}</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "A conversa de Sapporo",
      enun: R`<p>Três frases da fonte:</p><p>${jap(g18, "1.4em")}<br><i>${rom(g18)}</i></p><p>${jap(g19, "1.4em")}<br><i>${rom(g19)}</i></p><p>${jap(g20, "1.4em")}<br><i>${rom(g20)}</i></p>
        <p>(a) Desmonte ${jp("こちら")} e ${jp("あそこ")}: série, terminação, sentido. Qual das duas a regra de letras "série + terminação" não monta? (b) A forma da mesma linha de ${jp("こちら")}, na série so-, aparece em outra tabela deste tema. Qual, e em que casa? (c) Sapporo não está à vista. Que papel tem a série a- na resposta de B, e o que <i>soko</i> daria a entender? (d) As frases de A e de B não têm nenhuma forma da tabela de pronomes. Como a tradução sabe quem visitou Sapporo? (e) Traduza as três.</p>`,
      fig: figF(g18),
      dicas: [R`<p>Em (a), procure as notas de rodapé da tabela. Em (b), olhe a linha da 2ª pessoa.</p>`, R`<p>Em (c), a palavra-chave é "anafórico". Em (d), lembre o que a fonte diz sobre o sujeito das frases japonesas.</p>`],
      sol: R`<p><b>(a)</b> ${dh(Z.dem("kochira"))}: série ko- (${serie("ko")}), terminação -chira (${Z.dem("kochira").sufPt}): "${Z.dem("kochira").pt}"; na frase, apresenta alguém ("este é…"). ${dh(Z.dem("asoko"))}: série a- (${serie("a")}), terminação -ko (${Z.dem("asoko").sufPt}): "${Z.dem("asoko").pt}". A regra daria "ako"; a tabela traz <i>asoko</i>, com a nota "${NM.rodape[0].pt}". Das ${pd.total} formas, a regra monta ${pd.bate}; fogem ${pd.foge.join(" e ")}.</p>
        <p><b>(b)</b> ${jp("そちら")} (<i>sochira</i>): está na tabela "Common pronouns", na 2ª pessoa, coluna do polido. Um demonstrativo de direção ("desse lado") servindo de "você".</p>
        <p><b>(c)</b> ${N.dm_anaf.pt} B conhece Sapporo, e por isso usa a série a-. ${N.dm_soko.pt}</p>
        <p><b>(d)</b> Pelo contexto. ${N.pn_raro.pt}</p>
        <p><b>(e)</b> ${g18.pt} ${g19.pt} ${g20.pt} (Traduções do site, feitas das que a fonte dá em inglês.)</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "nomes", sub: "sem flexão", ramos: [
      { nome: "substantivo", sub: "não muda", folhas: [{ rot: "gato(s)", forma: "猫" }, { rot: "coletivo", forma: "人々" }, { rot: "grupo", forma: "私たち" }, { rot: "respeito", forma: "お金" }] },
      { nome: "série", sub: "1ª sílaba", folhas: [{ rot: "perto de mim", forma: "こ" }, { rot: "perto de você", forma: "そ" }, { rot: "longe", forma: "あ" }, { rot: "pergunta", forma: "ど" }] },
      { nome: "terminação", sub: "o resto", folhas: [{ rot: "coisa", forma: "これ" }, { rot: "antes do nome", forma: "この" }, { rot: "lugar", forma: "ここ" }, { rot: "lado", forma: "こちら" }] },
      { nome: "pessoas", sub: "pouco usados", folhas: [{ rot: "eu", forma: "私" }, { rot: "você", forma: "あなた" }, { rot: "ele", forma: "彼" }, { rot: "ela", forma: "彼女" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Nomes e apontadores</div>
        <div class="q">Em português: "gato", "gatos", "um gato", "o gato". A fonte dá uma palavra só para tudo isso: 猫. E, na tabela dela, "eu" aparece em ${n1} casas, com ${f1} leituras diferentes. Como uma língua vive sem plural e com tantos "eu"?</div></div>
        <p>Nos temas JG05 a JG07 você viu a frase e as partículas. Agora, as palavras que as partículas acompanham: o <b>substantivo</b>, que não muda de forma; as palavras que fazem o papel de <b>pronome</b>, que a fonte diz não serem pronomes de verdade; e a tabela mais regular do japonês, a dos <b>demonstrativos</b>, em que a primeira sílaba (ko, so, a, do) diz perto de quem a coisa está. As frases japonesas deste tema são as que a fonte escreve.</p>
        ${F.chute({ q: "人々 (hitobito) vem de 人 (hito), \"pessoa\". Dá para usar hitobito para dizer \"duas pessoas\"?", ops: ["Sim: é o plural de hito.", "Não: é um coletivo, \"muita gente\".", "Só na fala polida."], certa: 1, exp: "A fonte: as palavras japonesas que se referem a mais de uma coisa são coletivos, não plurais; hitobito nunca se usa para dizer \"duas pessoas\"." })}`),

      F.secao("nome", "O substantivo não muda", R`
        ${nota("nn_sem")}${nota("nn_neko")}
        ${F.formula(R`\text{猫}\;(\textit{neko}) \;=\; \text{gato, gatos, um gato, o gato, alguns gatos}\ldots`, "Uma forma só; o contexto decide")}
        ${nota("nn_massa")}
        <p>Então quem diz o papel da palavra na frase? As partículas, que você já conhece:</p>${nota("nn_caso")}
        <p>É o assunto dos temas <a href="${F.href("JG06", "japones")}">JG06</a> e <a href="${F.href("JG07", "japones")}">JG07</a>.</p>`),

      F.secao("coletivo", "Coletivos: grupo, não plural", R`
        ${nota("nn_redup")}${nota("nn_colet")}${nota("nn_grupo")}${nota("nn_tachi")}${nota("nn_taro")}
        <p>Os coletivos que a fonte cita nesse trecho:</p>${tabCol}
        ${F.caixa("pegadinha", R`<p><b>Coletivo não se conta.</b> <i>Hitobito</i> não serve para "duas pessoas", e <i>tarō-tachi</i> não é "os Taros": é o grupo de que Taro é o representante. Sobre ${jp("車たち")}, a própria fonte avisa que o uso com coisas é coloquial e não é aceito como padrão.</p>`, "Pegadinha")}`),

      F.secao("respeito", "Prefixos de respeito: o- e go-", R`
        ${nota("nn_pref")}${tabResp}
        <p>Nas ${RS.length} linhas que a fonte dá, a primeira forma respeitosa começa por <i>o-</i> ou <i>go-</i> em ${respOG}; em ${respOutra} delas a fonte dá ainda uma segunda forma, com outra palavra.</p>
        ${F.formula(R`\text{お}\;(o\text{-}) \;+\; \text{金}\;(\textit{kane}) \;=\; \text{お金}\;(\textit{o-kane})`, "Prefixo de polidez + substantivo")}`),

      F.secao("pronomes", "As palavras que fazem de pronome", R`
        ${nota("pn_sem")}${nota("pn_mod")}${nota("pn_aberta")}${nota("pn_trad")}
        <div id="lab-pron"></div>
        <p>A tabela "Common pronouns" da fonte, inteira (a tradução dos rótulos é do site):</p>${tabPron}
        <p>A mesma escrita pode estar em duas casas: ${jp("私")} lido <i>watashi</i> aparece como informal e como polido.</p>
        ${nota("pn_raro")}
        <p>A frase que a fonte dá de exemplo, dita ao próprio senhor Kobayashi:</p>${tabF(["g009"])}
        ${nota("pn_ordem")}${tabF(["g011", "g012"])}`),

      F.secao("kosoado", "ko, so, a, do: perto de quem?", R`
        ${nota("dm_series")}
        <div id="lab-koso"></div>
        ${tabDem}
        ${F.formula(R`\underbrace{\text{こ・そ・あ・ど}}_{\text{série: perto de quem}} \;+\; \underbrace{\text{れ・の・こ・ちら}\ldots}_{\text{terminação: que tipo de coisa}}`, "Demonstrativo = série + terminação")}
        ${F.demo("A regra de letras, medida na tabela da fonte", R`
          <p>(i) <b>Com números primeiro.</b> ko + re = <i>kore</i>; so + re = <i>sore</i>; a + re = <i>are</i>; do + re = <i>dore</i>. A linha inteira sai colando a terminação na série.</p>
          <p>(ii) <b>A regra.</b> Forma = série + terminação. Na linha -u, a fonte avisa em nota que escreve -ou como -ō (ko + u = kou, escrito <i>kō</i>).</p>
          <p>(iii) <b>A medida.</b> O site montou as ${pd.total} casas pela regra e comparou com a tabela: bate em ${pd.bate}.</p>
          <p>(iv) <b>As que fogem:</b> ${pd.foge.map((r) => `<i>${r}</i>`).join(" e ")}. São exatamente as casas em que a fonte põe a nota "${NM.rodape[0].pt}".</p>
          <p>(v) <b>Conclusão.</b> Decorar ${NM.series.length} sílabas e ${NM.dem.length} terminações dá a tabela quase inteira; as exceções são as que a própria fonte marca. A regra é de letras, feita pelo site; quem diz o sentido de cada casa é a fonte.</p>`)}
        ${nota("dm_antes")}
        <p>E a forma em -chira serve para apresentar alguém:</p>${tabF(["g018"])}`),

      F.secao("anafora", "Quando a coisa não está à vista", R`
        ${nota("dm_anaf")}${tabF(["g019", "g020"])}
        <p>O asterisco é da fonte: marca a forma que <b>não</b> serve ali.</p>${nota("dm_soko")}
        ${nota("dm_medial")}
        <p>${jap(g23)}<br><i>${rom(g23)}</i><br>${g23.pt}</p>
        <p>A fonte traz ainda esta frase, em que a forma aceita é a da série ko-:</p>${tabF(["g024"])}`),

      F.secao("treino", "Treino", R`<div id="lab-quiz"></div><div id="lab-pquiz"></div><div id="lab-frase"></div><div id="lab-acha"></div>
        ${F.caixa("fisico", R`<p>Pense na tabela ko, so, a, do como um <b>sistema de coordenadas</b>: a série é a origem (quem fala, quem ouve, nenhum dos dois, ou "desconhecida") e a terminação é a grandeza que se mede (coisa, lugar, direção, modo). Duas escolhas independentes dão a palavra. É uma imagem do site para lembrar, não uma regra da fonte.</p>`, "Pense como quem lê")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança neste ponto: dada uma cena (o objeto está na mão de quem fala, de quem ouve, ou longe dos dois), escolher a série; dada uma forma, dizer a terminação; e, em texto, decidir a quem uma palavra como ${jp("彼")} pode se referir. Num enunciado, as formas em -no (${jp("この")}, ${jp("その")}) apontam para algo que o texto acabou de definir.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A divisão em três distâncias (proximal, medial, distal) é a mesma do português "este, esse, aquele" e de "aqui, aí, lá". Os nomes técnicos que a fonte usa, <i>proximal</i>, <i>medial</i>, <i>distal</i> e <i>anafórico</i>, são os da linguística geral: você vai reencontrá-los em qualquer gramática descritiva.</p>`, "Ponte para a universidade")}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>O substantivo não tem gênero, número nem artigo: ${jp("猫")} é "gato", "gatos", "o gato"…</li>
        <li>${jp("人々")}, ${jp("私たち")}, ${jp("僕ら")} são <b>coletivos</b> (grupos), não plurais.</li>
        <li><i>o-</i> e <i>go-</i> na frente do substantivo: polidez.</li>
        <li>As palavras para "eu", "você", "ele" mudam com o nível de polidez e são pouco usadas; nome ou título muitas vezes fazem esse papel.</li>
        <li>Demonstrativo = série (ko, so, a, do) + terminação (-re, -no, -nna, -ko, -chira, -u, -itsu). Irregulares: <i>asoko</i> e <i>ā</i>.</li>
        <li>Sem a coisa à vista: a- para o que os dois conhecem, so- para o que só um conhece.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-pron"); e.outerHTML = F.lab("Os pronomes pessoais da tabela da fonte", "lab-pron"); SIM.jaPronTab(document.getElementById("lab-pron"), F);
    e = document.getElementById("lab-koso"); e.outerHTML = F.lab("A tabela ko, so, a, do", "lab-koso"); SIM.jaKosoado(document.getElementById("lab-koso"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Perto de quem? ko, so, a ou do", "lab-quiz"); SIM.jaKosoadoQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-pquiz"); e.outerHTML = F.lab("Quem fala assim? Pessoa e nível do pronome", "lab-pquiz"); SIM.jaPronQuiz(document.getElementById("lab-pquiz"), F);
    e = document.getElementById("lab-frase"); e.outerHTML = F.lab("Frase da fonte, palavra por palavra", "lab-frase"); SIM.jaFrase(document.getElementById("lab-frase"), F, { tema: "JG08" });
    e = document.getElementById("lab-acha"); e.outerHTML = F.lab("Ache as partículas da frase", "lab-acha"); SIM.jaAchaPart(document.getElementById("lab-acha"), F, { tema: "JG08" });
  },
});
