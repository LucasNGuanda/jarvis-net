/* Japonês JG09 · Verbos: os grupos e a forma polida.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese grammar" (seções Stem forms e Verbs: frases de regra vb_* e st_*, tabela
   das formas-radical, tabela de conjugação de 書く, 見る, 食べる, する, 来る), "Japanese godan and ichidan verbs" (classificação pelo
   negativo, estratégia ingênua de três passos, heurísticas, pares de mesma leitura, tabela de comparação; notas gi_*) e
   "Japanese conjugation" (seção Verb groups: tabela de 読む, 見る, 止める; notas cj_*). Tudo em SIM.JA.VERBS (GERADO).
   O banco tem os 28 verbos de que as fontes dão o grupo e a forma de dicionário com a leitura; o grupo de cada um é lido da fonte.
   Do site, ditos na tela: a tradução; a regra de montar (trocar o último kana pela linha da tabela do kana, ou tirar o る, e juntar
   a terminação), medida contra as formas que as fontes escrevem (polida: 9 de 9; negativa simples: 9 de 9; os 2 irregulares vêm da
   tabela); a aplicação ao banco da classificação pelo negativo (13 de 13), da estratégia de três passos (23 de 28; o banco tem de
   propósito as armadilhas que a fonte cita) e das heurísticas de escrita (decidem 15 de 21, acertam 14; erra くれる).
   Forma montada só pela regra, sem a forma na fonte, é sempre marcada como tal.
   Fora, por falta de forma escrita nas fontes baixadas: o passado polido (-mashita) fica para o JG10.
   Conferência à parte: tests/ja/JG09.js. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG09", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, VS = JA.VERBS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const um = (a) => [...new Set(a)], V = Z.vbs(), vb = Z.vb, vh = (v) => `${jp(v.k)} (<i>${v.r}</i>)`, vt = Z.vbTxt, G = Z.VB_GRUPO, GC = Z.VB_CURTO;
    const pm = Z.placarVb("masu"), pn = Z.placarVb("nai"), png = Z.placarVbNeg(), pi = Z.placarVbIng(), ph = Z.placarVbHeur(), M = VS.medida;
    const comM = Z.vbCom("masu"), regM = comM.filter((v) => !Z.vbIrreg(v)), godM = regM.filter((v) => v.grupo === "godan"), ichM = regM.filter((v) => v.grupo === "ichidan"), irr = V.filter(Z.vbIrreg);
    const ft = (v, f) => `${v.f[f].k} (${v.f[f].r})`, fh = (v, f) => `${jp(v.f[f].k)} (<i>${v.f[f].r}</i>)`;
    const ult = (v) => v.k.slice(-1), linha = (v) => Z.VB_VOG.map((g) => Z.vbKana(ult(v), g)).filter(Boolean);
    /* opções erradas de forma polida: o último kana trocado pelas outras colunas, o る tirado sem ser grupo 2, ます colado na forma de dicionário */
    const erradasM = (v) => { const c = v.f.masu ? v.f.masu.k : Z.vbRegra(v, "masu").k, o = [v.k + "ます", v.k.slice(0, -1) + "ます"]; ["a", "i", "e", "o"].forEach((g) => { const n = Z.vbKana(ult(v), g); if (n) o.push(v.k.slice(0, -1) + n.h + "ます"); }); return um(o).filter((x) => x !== c && !(v.f.masu && v.f.masu.var.includes(x))); };
    const kanaTxt = (k) => k, NEG = VS.classe.map((c) => ({ k: c.k, r: c.r, grupo: c.grupo })).concat(Z.vbCom("nai").map((v) => ({ k: v.f.nai.k, r: v.f.nai.r, grupo: v.grupo })));
    const negResp = (x) => { const p = Z.vbPeloNeg(x.k, x.r); return x.grupo === "suru" || x.grupo === "kuru" ? "Irregular: é uma das exceções que a fonte avisa." : `${x.grupo === "godan" ? "Grupo 1" : "Grupo 2"}: o som antes de ない rima com -${p.vogal}.`; };
    const NEG_OPS = ["Grupo 1: o som antes de ない rima com -a.", "Grupo 2: o som antes de ない rima com -i.", "Grupo 2: o som antes de ない rima com -e.", "Irregular: é uma das exceções que a fonte avisa.", "Grupo 1: o som antes de ない rima com -o."];
    const ingTxt = (g) => `Para no passo ${g.passo}: ${GC[g.grupo]}.`, ING_OPS = ["Para no passo 1: grupo 1.", "Para no passo 2: grupo 2.", "Para no passo 3: irregular.", "Para no passo 3: grupo 1.", "Para no passo 2: grupo 1."];
    const heurV = V.filter((v) => Z.vbHeur(v)), HEUR_OPS = ["só hiragana", "kanji e 2 sílabas", "kanji, 1 okurigana, 3 sílabas ou mais", "kanji e 2 okurigana"], heurTxt = (h) => `${h.regra}: ${h.grupo ? GC[h.grupo] : "inconclusivo"}`;
    const HEUR_TXT = { "só hiragana": "só hiragana: grupo 1", "kanji e 2 sílabas": "kanji e 2 sílabas: inconclusivo", "kanji, 1 okurigana, 3 sílabas ou mais": "kanji, 1 okurigana, 3 sílabas ou mais: grupo 1", "kanji e 2 okurigana": "kanji e 2 okurigana: grupo 2" };
    const semF = V.filter((v) => !v.f.masu && !Z.vbIrreg(v)), g25 = Z.frase("g025"), g7 = Z.frase("g007");
    const RAD = VS.radicais, COLS = [["1w", "grupo 1"], ["1", "grupo 1"], ["2a", "grupo 2a"], ["2b", "grupo 2b"], ["sa", "sa"], ["ka", "ka"]];
    const tabRad = `<table class="tb"><tr><th>forma-radical<br><small>(nome traduzido pelo site)</small></th>${COLS.map((c) => `<th>${c[1]}</th>`).join("")}</tr>${RAD.map((r) => `<tr><th style="text-align:left">${r.pt}<br><small>${jp(r.ja[0], "0.95em")} <i>${r.ja[1]}</i></small></th>${COLS.map((c) => `<td>${r.cols[c[0]].map((x) => `${jp(x[0])}<br><small><i>${x[1]}</i></small>`).join("<br>")}</td>`).join("")}</tr>`).join("")}</table><p><small>O ponto na leitura é da fonte: separa a raiz do que muda. Nos irregulares (sa, ka) a fonte dá mais de uma forma em algumas casas.</small></p>`;
    const tabGr = (g) => `<table class="tb"><tr><th>verbo</th><th>leitura</th><th>tradução do site</th><th>de onde a fonte tira o grupo</th></tr>${V.filter((v) => (g === "irr" ? Z.vbIrreg(v) : v.grupo === g)).map((v) => `<tr><td>${jp(v.k)}</td><td><i>${v.r}</i></td><td>${v.pt}</td><td><small>${v.onde.join("; ")}</small></td></tr>`).join("")}</table>`;
    const tabM = `<table class="tb"><tr><th>forma de dicionário</th><th>grupo</th><th>forma polida, como a fonte escreve</th><th>pela regra do site</th></tr>${comM.map((v) => { const g = Z.vbRegra(v, "masu"); return `<tr><td>${vh(v)}<br><small>${v.pt}</small></td><td>${GC[v.grupo]}</td><td>${fh(v, "masu")}</td><td>${g ? (Z.vbBate(v, "masu") ? "igual" : `<b>${g.k}</b>`) : "fora da regra"}</td></tr>`; }).join("")}</table>`;
    const tabCl = `<table class="tb"><tr><th>negativo</th><th>som antes de ない</th><th>rima com</th><th>grupo</th></tr>${VS.classe.map((c) => `<tr><td>${jp(c.k)} <i>${c.r}</i><br><small>${c.pt}</small></td><td>${jp(c.ult[0])} <i>${c.ult[1]}</i></td><td>-${Z.vbPeloNeg(c.k, c.r).vogal}</td><td>${GC[c.grupo]}</td></tr>`).join("")}</table>`;
    const tabPar = `<table class="tb"><tr><th>leitura</th><th>grupo 1</th><th>grupo 2</th></tr>${VS.pares.map((p) => `<tr><td><i>${p.r}</i></td><td>${jp(p.godan.k)} ${p.godan.pt}</td><td>${jp(p.ichidan.k)} ${p.ichidan.pt}</td></tr>`).join("")}</table>`;
    const kiG = vb("切る", "kiru"), kiI = vb("着る", "kiru"), kaG = vb("帰る", "kaeru"), kaI = vb("変える", "kaeru"), kaku = vb("書く"), taberu = vb("食べる"), yomu = vb("読む"), suru = vb("する"), kuru = vb("来る");
    const PARV = [[kiG, kiI], [kiI, kiG], [kaG, kaI], [kaI, kaG]];

    const exemplos = F.exemplo({ titulo: "Da forma de dicionário à forma polida", casos: [
      { nome: "Verbo do grupo 1", gerar: (p) => { const v = pg(godM, p, 0), g = Z.vbRegra(v, "masu"), L = linha(v);
        return { enun: R`<p>${vh(v)}, "${v.pt}", é do grupo 1. Monte a forma polida.</p>`, fig: Z.casas(L.map((x) => x.h), D, { leit: L.map((x) => x.r), marca: [1] }),
          passos: [R`<p>(i) Ache o último kana: ${jp(ult(v))}.</p>`,
            R`<p>(ii) Escreva a linha dele na tabela do kana: ${L.map((x) => jp(x.h)).join(" ")}. A forma continuativa usa a coluna do <b>i</b>: ${jp(g.base.entra)}.</p>`,
            R`<p>(iii) Troque: ${jp(v.k)} → ${jp(g.base.k)} (<i>${g.base.r}</i>).</p>`,
            R`<p>(iv) Junte ${jp("ます")}: <b>${jp(g.k)}</b> (<i>${g.r}</i>). A fonte escreve exatamente isso (${v.f.masu.onde.join("; ")}).</p>`], resp: `${g.k} (${g.r})` }; } },
      { nome: "Verbo do grupo 2", gerar: (p) => { const v = pg(ichM, p, 1), g = Z.vbRegra(v, "masu");
        return { enun: R`<p>${vh(v)}, "${v.pt}", é do grupo 2. Monte a forma polida.</p>`, fig: Z.casas([v.k.slice(0, -1), "る"], D, { marca: [1] }),
          passos: [R`<p>(i) O último kana de um verbo do grupo 2 é sempre ${jp("る")}.</p>`,
            R`<p>(ii) Tire o ${jp("る")}: ${jp(v.k)} → ${jp(g.base.k)} (<i>${g.base.r}</i>). Nada mais muda.</p>`,
            R`<p>(iii) Junte ${jp("ます")}: <b>${jp(g.k)}</b> (<i>${g.r}</i>).</p>`,
            R`<p>(iv) Confira: a fonte escreve ${fh(v, "masu")}${v.f.masu.var.length ? `, e também em kana, ${jp(v.f.masu.var[0])}` : ""}.</p>`], resp: `${g.k} (${g.r})` }; } },
      { nome: "Descobrir o grupo pelo negativo", gerar: (p) => { const x = pg(NEG.filter((y) => y.grupo === "godan" || y.grupo === "ichidan"), p, 2), q = Z.vbPeloNeg(x.k, x.r);
        return { enun: R`<p>Você conhece o negativo ${jp(x.k, "1.4em")} (<i>${x.r}</i>). De que grupo é o verbo?</p>`, fig: Z.casas([x.k.slice(0, -2), "ない"], D, { leit: [x.r.slice(0, -3), "nai"], marca: [0] }),
          passos: [R`<p>(i) Separe o ${jp("ない")} (<i>nai</i>) do fim. Sobra <i>${x.r.slice(0, -3)}</i>.</p>`,
            R`<p>(ii) Com que vogal termina o que sobrou? Com <b>-${q.vogal}</b>.</p>`,
            R`<p>(iii) A regra da fonte: rima com -a, grupo 1; rima com -i ou -e, grupo 2.</p>`,
            R`<p>(iv) Então: <b>${GC[q.grupo]}</b>. É o que a fonte diz deste verbo.</p>`], resp: GC[x.grupo] }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const v = pg(V, p, 6), c = G[v.grupo]; return { enun: R`<p>De que grupo é ${jp(v.k, "1.4em")} (<i>${v.r}</i>), "${v.pt}", segundo a fonte?</p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, um(Object.values(G)).concat(["não tem grupo: é um adjetivo"]), p), resp: c,
        dicas: [R`<p>Procure o verbo no laboratório "Os verbos das fontes".</p>`, R`<p>Cuidado com os que rimam com -iru e -eru: a rima não decide.</p>`], sol: R`<p><b>${c}.</b> De onde vem: ${v.onde.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const v = pg(regM, p, 3), c = ft(v, "masu"); return { enun: R`<p>${vh(v)} é do ${GC[v.grupo]}. Qual é a forma polida?</p>`, fig: Z.casas([v.k.slice(0, -1), ult(v)], D, { marca: [1] }), ...Z.alts(v.f.masu.k, erradasM(v), p), resp: c,
        dicas: [R`<p>${v.grupo === "godan" ? "Grupo 1: o último kana vai para a coluna do i." : "Grupo 2: o る sai."}</p>`, R`<p>Depois, junte ${jp("ます")}.</p>`], sol: R`<p><b>${c}.</b> ${Z.vbPassos(v, "masu").join(" ")}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const par = pg(PARV, p, 0), v = par[0], ops = [kiG, kiI, kaG, kaI, kuru, kaku].map((x) => `${x.k}, "${x.pt}" (${GC[x.grupo]})`), c = `${v.k}, "${v.pt}" (${GC[v.grupo]})`; return { enun: R`<p>Você ouve <i>${v.f.masu.r}</i>. Qual é o verbo?</p>`, fig: Z.cartao(v.f.masu.r, "", D, { f: 40 }), ...Z.alts(c, ops, p), resp: c,
        dicas: [R`<p>Tire o <i>masu</i> e veja o que sobra.</p>`, R`<p>Sobrou um <i>ri</i> antes do <i>masu</i>? Então o <i>r</i> é da raiz: grupo 1.</p>`], sol: R`<p><b>${c}.</b> ${fh(v, "masu")}. O outro verbo de mesma leitura daria <i>${par[1].f.masu.r}</i>.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const v = pg(godM, p, 1), L = linha(v), g = Z.vbRegra(v, "masu"), c = `${g.base.entra} (${L[1].r})`; return { enun: R`<p>${vh(v)} é do grupo 1. Para a forma polida, o último kana, ${jp(ult(v))}, é trocado por qual?</p>`, fig: Z.casas([v.k.slice(0, -1), "?", "ます"], D, { marca: [1] }), ...Z.alts(c, L.map((x) => `${x.h} (${x.r})`), p), resp: c,
        dicas: [R`<p>A forma polida é "continuativa + ます".</p>`, R`<p>A continuativa do grupo 1 usa a coluna do i.</p>`], sol: R`<p><b>${c}.</b> ${jp(v.k)} → ${jp(g.base.k)} → ${fh(v, "masu")}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const x = pg(NEG, p, 1), c = negResp(x); return { enun: R`<p>O negativo é ${jp(x.k, "1.4em")} (<i>${x.r}</i>). O que a classificação pelo negativo diz?</p>`, fig: Z.casas([x.k.slice(0, -2), "ない"], D, { leit: [x.r.slice(0, -3), "nai"], marca: [0] }), ...Z.alts(c, NEG_OPS, p), resp: c,
        dicas: [R`<p>Olhe a vogal logo antes de <i>nai</i>.</p>`, R`<p>-a: grupo 1. -i ou -e: grupo 2. E há três exceções que a fonte avisa.</p>`], sol: R`<p><b>${c}</b> ${x.grupo === "suru" || x.grupo === "kuru" ? N.gi_exc.pt : ""}</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const v = pg(V, p, 12), g = Z.vbIngenua(v), c = ingTxt(g); return { enun: R`<p>Aplique a estratégia de três passos a ${jp(v.k, "1.4em")} (<i>${v.r}</i>). Em que passo ela para, e o que diz?</p><p><small>Passo 1: é uma das sete exceções comuns (${VS.excecoes.map((x) => x.k).join("、")})? Passo 2: rima com -iru ou -eru? Passo 3: é する ou 来る?</small></p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, ING_OPS, p), resp: c,
        dicas: [R`<p>Siga os passos na ordem; o primeiro "sim" encerra.</p>`, R`<p>Passo 1 → grupo 1. Passo 2 → grupo 2. Passo 3: "sim" → irregular; "não" → grupo 1.</p>`], sol: R`<p><b>${c}</b> A fonte diz: ${GC[v.grupo]}. ${g.grupo === v.grupo ? "A estratégia acertou." : "A estratégia errou: este é um dos verbos do grupo 1 que rimam com -iru ou -eru e não estão na lista do passo 1."}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const erra = p ? true : esc([true, false]), v = erra ? pg(V.filter((x) => Z.vbIngenua(x).grupo !== x.grupo), p, 0) : pg(V.filter((x) => Z.vbIngenua(x).grupo === x.grupo && /[ie]ru$/.test(x.r)), p, 0), c = erra ? "Erra: o verbo é do grupo 1, embora rime com -iru ou -eru." : `Acerta: ${GC[v.grupo]}.`; return { enun: R`<p>${vh(v)}, "${v.pt}". A estratégia de três passos acerta o grupo deste verbo? (O grupo certo está no laboratório dos verbos.)</p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, ["Erra: o verbo é do grupo 1, embora rime com -iru ou -eru.", "Acerta: grupo 1.", "Acerta: grupo 2.", "Erra: o verbo é irregular.", "Erra: o verbo é do grupo 2, embora não rime com -iru nem -eru."], p), resp: c,
        dicas: [R`<p>${N.gi_erro.pt}</p>`, R`<p>Este verbo está na lista do passo 1? Rima com -iru ou -eru?</p>`], sol: R`<p><b>${c}</b> A estratégia para no passo ${Z.vbIngenua(v).passo} e diz "${GC[Z.vbIngenua(v).grupo]}"; a fonte dá ${GC[v.grupo]} (${v.onde.join("; ")}).</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const v = pg(comM, p, 2), c = "Os dois: a conjugação só separa passado de não passado; o contexto decide."; return { enun: R`<p>${fh(v, "masu")} fala do presente ou do futuro?</p>`, fig: Z.cartao(v.f.masu.k, v.f.masu.r, D), ...Z.alts(c, ["Só do presente: o futuro tem outra terminação.", "Só do futuro: o presente usa a forma de dicionário.", "Só do passado.", "Nenhum: a forma polida não tem tempo."], p), resp: c,
        dicas: [R`<p>Quantos tempos a conjugação japonesa marca, segundo a fonte?</p>`, R`<p>${N.vb_tempos.pt}</p>`], sol: R`<p><b>${c}</b> ${N.vb_tempos.pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const q = p ? 0 : esc([0, 1]), c = q === 0 ? "-masen" : "-masen deshita"; return { enun: R`<p>A terminação polida <i>-masu</i> se conjuga quase como um verbo do grupo 1. Segundo a fonte, qual é a forma negativa dela no ${q === 0 ? "não passado (imperfectivo)" : "passado (perfectivo)"}?</p>`, fig: Z.cartao("ます", "masu", D), ...Z.alts(c, ["-masen", "-masen deshita", "-masanai", "-masunai", "-mashinai", "-masanakatta"], p), resp: c,
        dicas: [R`<p>É justamente a exceção que a fonte aponta.</p>`, R`<p>${N.vb_masu.pt}</p>`], sol: R`<p><b>${c}.</b> ${N.vb_masu.pt}</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const v = pg(ichM, p, 2), c = "Saiu o る, e mais nada mudou."; return { enun: R`<p>${vh(v)} → ${fh(v, "masu")}. O que aconteceu com a forma de dicionário antes de receber ${jp("ます")}?</p>`, fig: Z.casas([v.k.slice(0, -1), "る"], D, { marca: [1] }), ...Z.alts(c, ["O る virou り.", "O る virou れ.", "Nada: ます foi colado na forma de dicionário.", "Saíram os dois últimos kana."], p), resp: c,
        dicas: [R`<p>Este verbo é do grupo 2.</p>`, R`<p>${N.cj_ichi.pt}</p>`], sol: R`<p><b>${c}</b> ${N.cj_ichi.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const v = pg(regM, p, 5); return { enun: R`<p>Escreva, em letras latinas, a forma polida de ${jp(v.k, "1.4em")} (<i>${v.r}</i>), ${GC[v.grupo]}.</p>`, fig: Z.cartao(v.k, v.r, D), txt: { v: [v.f.masu.r], rot: "forma polida" }, resp: v.f.masu.r,
        dicas: [R`<p>${v.grupo === "godan" ? "Grupo 1: a última sílaba vai para a coluna do i." : "Grupo 2: tire o ru."}</p>`, R`<p>Depois, junte <i>masu</i>.</p>`], sol: R`<p><b>${v.f.masu.r}</b>, em japonês ${jp(v.f.masu.k)}. ${Z.vbPassos(v, "masu").join(" ")}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const par = pg(PARV, p, 1), v = par[0], o = par[1], c = `${v.f.masu.r}: sobra "${Z.vbRegra(v, "masu").base.r}" antes de masu.`; return { enun: R`<p>${jp(v.k)} ("${v.pt}", ${GC[v.grupo]}) e ${jp(o.k)} ("${o.pt}", ${GC[o.grupo]}) se leem os dois <i>${v.r}</i>. Qual é a forma polida de ${jp(v.k)}?</p>`, fig: Z.casas([v.k, o.k], D, { leit: [v.r, o.r], marca: [0] }), ...Z.alts(c, [`${o.f.masu.r}: sobra "${Z.vbRegra(o, "masu").base.r}" antes de masu.`, `${v.r}masu: masu é colado na forma de dicionário.`, `${v.r.slice(0, -2)}ramasu: a última sílaba vai para a coluna do a.`, `${v.r.slice(0, -2)}remasu: a última sílaba vai para a coluna do e.`], p), resp: c,
        dicas: [R`<p>${N.gi_amb.pt}</p>`, R`<p>Grupo 1 troca <i>ru</i> por <i>ri</i>; grupo 2 perde o <i>ru</i>.</p>`], sol: R`<p><b>${c}</b> ${fh(v, "masu")}; o outro, ${fh(o, "masu")}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const v = pg(irr, p, 1), c = ft(v, "masu"), er = v.k === "する" ? ["すります (surimasu)", "するます (surumasu)", "せます (semasu)", "さます (samasu)"] : ["来ります (kurimasu)", "来るます (kurumasu)", "来ます (kumasu)", "来ます (komasu)"]; return { enun: R`<p>${vh(v)}, "${v.pt}", é irregular. Qual é a forma polida que a tabela da fonte dá?</p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, er, p), resp: c,
        dicas: [R`<p>Irregular: não adianta aplicar a regra; é preciso lembrar a tabela.</p>`, R`<p>Veja a linha da forma continuativa na tabela das formas-radical, colunas sa e ka.</p>`], sol: R`<p><b>${c}.</b> A continuativa de ${jp(v.k)} é <i>${RAD[1].cols[v.grupo === "suru" ? "sa" : "ka"][0][1]}</i>${v.k === "来る" ? "; a escrita continua 来, mas a leitura muda de <i>ku</i> para <i>ki</i>" : ""}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const v = pg(heurV, p, 4), h = Z.vbHeur(v), c = HEUR_TXT[h.regra]; return { enun: R`<p>${jp(v.k, "1.4em")} (<i>${v.r}</i>) rima com ${/iru$/.test(v.r) ? "-iru" : "-eru"}. Qual das heurísticas de escrita da fonte se aplica a ele, e o que ela diz?</p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, Object.values(HEUR_TXT), p), resp: c,
        dicas: [R`<p>Conte: quantos kanji? Quantos kana depois do kanji (okurigana)? Quantas sílabas na leitura?</p>`, R`<p>Sem kanji: "só hiragana". Com kanji e 2 sílabas: inconclusivo, antes de olhar o resto.</p>`], sol: R`<p><b>${c}.</b> A fonte dá este verbo como ${GC[v.grupo]}: ${!h.grupo ? "a heurística não decide" : h.grupo === v.grupo ? "a heurística acerta" : "aqui a heurística <b>erra</b>"}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const col = p ? "1w" : esc(["1w", "1"]), i = p ? 1 : esc([0, 1, 3]), r = RAD[i], x = r.cols[col][0], c = `${x[0]} (${x[1].replace(".", "")})`, ops = um(RAD.flatMap((y) => y.cols[col].map((z) => `${z[0]} (${z[1].replace(".", "")})`))), d = RAD[2].cols[col][0]; return { enun: R`<p>Na tabela das formas-radical da fonte, qual é a forma <b>${r.pt}</b> de ${jp(d[0])} (<i>${d[1].replace(".", "")}</i>)?</p>`, fig: Z.cartao(d[0], d[1].replace(".", ""), D), ...Z.alts(c, ops, p), resp: c,
        dicas: [R`<p>As formas-radical do grupo 1 seguem as colunas a, i, u, e, o.</p>`, R`<p>Irrealis: -a. Continuativa: -i. Terminal: -u. Hipotética: -e.</p>`], sol: R`<p><b>${c}.</b>${col === "1w" && i === 0 ? " A fonte explica: a raiz é <i>tsukaw-</i>, mas o <i>w</i> só é pronunciado antes de -a." : ""}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const v = pg(semF.filter((x) => x.grupo === "godan" && /[ie]ru$/.test(x.r)), p, 2), g = Z.vbRegra(v, "masu"), c = `${g.k} (${g.r})`; return { enun: R`<p>A fonte dá ${vh(v)}, "${v.pt}", como verbo do <b>grupo 1</b>, e não escreve a forma polida dele. Pela regra do site, qual é?</p>`, fig: Z.cartao(v.k, v.r, D), ...Z.alts(c, [`${v.k.slice(0, -1)}ます (${v.r.slice(0, -2)}masu)`, `${v.k}ます (${v.r}masu)`, `${v.k.slice(0, -1)}らます (${v.r.slice(0, -2)}ramasu)`, `${v.k.slice(0, -1)}れます (${v.r.slice(0, -2)}remasu)`], p), resp: c,
        dicas: [R`<p>Rima com -iru ou -eru, mas é do grupo 1: o る não sai.</p>`, R`<p>Grupo 1: る → り, e depois ${jp("ます")}.</p>`], sol: R`<p><b>${c}</b>, pela regra do site (a fonte não escreve esta forma; a regra bate com as ${pm.bate} de ${pm.total} formas polidas regulares que as fontes escrevem). Tirar o る daria a forma de um verbo do grupo 2, que este não é.</p>` }; } }),
    ];

    const chefao = F.chefao({ titulo: "Os dois kaeru",
      enun: R`<p>${jp("帰る", "1.5em")} e ${jp("変える", "1.5em")} se leem os dois <i>kaeru</i>.</p><p>(a) Aplique a estratégia de três passos a cada um. Em que passo ela para, e o que diz? (b) Que grupo a fonte dá a cada um? A estratégia acertou os dois? (c) Aplique as heurísticas de escrita aos dois. (d) Monte a forma polida e a negativa simples de cada um. (e) Classifique os dois pelo negativo que você montou. (f) Você lê <i>kaemasu</i> num texto. Qual dos dois verbos é, e o que ele quer dizer?</p>`,
      fig: Z.casas(["帰る", "変える"], D, { leit: ["kaeru", "kaeru"] }),
      dicas: [R`<p>Em (a), confira a lista do passo 1. Em (c), conte os kana depois do kanji e as sílabas.</p>`, R`<p>Em (d): grupo 1, る → り (polida) e る → ら (negativa); grupo 2, o る sai.</p>`],
      sol: R`<p><b>(a)</b> ${jp("帰る")}: está na lista das sete exceções; para no passo ${Z.vbIngenua(kaG).passo}, ${GC[Z.vbIngenua(kaG).grupo]}. ${jp("変える")}: não está na lista e rima com -eru; para no passo ${Z.vbIngenua(kaI).passo}, ${GC[Z.vbIngenua(kaI).grupo]}.</p>
        <p><b>(b)</b> ${jp("帰る")}: ${GC[kaG.grupo]}. ${jp("変える")}: ${GC[kaI.grupo]}. Acertou os dois, mas o primeiro só porque estava na lista decorada; no banco inteiro, a estratégia acerta ${pi.bate} de ${pi.total}.</p>
        <p><b>(c)</b> ${jp("帰る")}: ${heurTxt(Z.vbHeur(kaG))}. ${jp("変える")}: ${heurTxt(Z.vbHeur(kaI))}. As duas batem com a fonte.</p>
        <p><b>(d)</b> ${jp("帰る")}: ${fh(kaG, "masu")} e ${fh(kaG, "nai")}. ${jp("変える")}: ${fh(kaI, "masu")} e ${fh(kaI, "nai")}. São as formas que a tabela de comparação da fonte escreve.</p>
        <p><b>(e)</b> <i>kaeranai</i>: antes de <i>nai</i> vem <i>ra</i>, rima com -a, grupo 1. <i>kaenai</i>: antes de <i>nai</i> vem <i>e</i>, rima com -e, grupo 2.</p>
        <p><b>(f)</b> ${jp("変える")}, "${kaI.pt}": sem <i>ri</i> antes de <i>masu</i>, o <i>ru</i> saiu inteiro. O outro seria <i>kaerimasu</i>. ${N.gi_amb.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "verbo", sub: "no fim da frase", ramos: [
      { nome: "grupo 1", sub: "godan", folhas: [{ rot: "dicionário", forma: "書く" }, { rot: "polida", forma: "書きます" }, { rot: "negativa", forma: "書かない" }] },
      { nome: "grupo 2", sub: "ichidan", folhas: [{ rot: "dicionário", forma: "食べる" }, { rot: "polida", forma: "食べます" }, { rot: "negativa", forma: "食べない" }] },
      { nome: "irregulares", sub: "dois", folhas: [{ rot: "fazer", forma: "する" }, { rot: "polida", forma: "します" }, { rot: "vir", forma: "来る" }, { rot: "polida", forma: "来ます" }] },
      { nome: "que grupo?", sub: "pelo negativo", folhas: [{ rot: "-a + nai", forma: "grupo 1" }, { rot: "-i, -e + nai", forma: "grupo 2" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · O verbo</div>
        <div class="q">${jp("切る")} e ${jp("着る")} se leem os dois kiru: "cortar" e "vestir". Na forma polida, um vira kirimasu e o outro kimasu. Se a leitura é a mesma, de onde vem a diferença?</div></div>
        <p>O verbo japonês não muda com a pessoa (não há "eu como, tu comes"): ele muda com o <b>tempo</b>, com a <b>negação</b> e com o <b>nível de polidez</b>. Para conjugar qualquer forma, a primeira pergunta é sempre a mesma: <b>de que grupo é o verbo?</b> Este tema ensina os grupos, três jeitos de descobrir o grupo (um seguro e dois de emergência) e a primeira forma conjugada: a polida, em <i>-masu</i>. O banco do tema tem os ${M.verbos} verbos de que as fontes dão o grupo: ${M.godan} do grupo 1, ${M.ichidan} do grupo 2 e os 2 irregulares.</p>
        ${F.chute({ q: "食べる (taberu, \"comer\") vira 食べます (tabemasu). E 帰る (kaeru, \"voltar\"), que também termina em -eru?", ops: ["帰ます (kaemasu): também perde o る.", "帰ります (kaerimasu): o る vira り.", "帰るます (kaerumasu): ます é colado no fim."], certa: 1, exp: "食べる é do grupo 2 e perde o る. 帰る é do grupo 1, apesar de rimar com -eru: o r é da raiz, e só a vogal muda. A própria fonte usa 帰る como exemplo de verbo que a forma de dicionário não deixa classificar." })}`),

      F.secao("fim", "O verbo fecha a frase e tem dois tempos", R`
        ${nota("vb_fim")}
        <p>${g25.jp.map((w) => jp(w)).join(" ")}<br><i>${g25.ro.join(" ")}</i><br>${g25.pt}</p>
        ${nota("vb_tempos")}
        <p>Então uma forma só, como ${fh(taberu, "masu")}, serve para "como" e para "vou comer".</p>`),

      F.secao("grupos", "Os três grupos", R`
        ${nota("vb_grupos")}${nota("vb_1")}${nota("vb_2a")}${nota("vb_2b")}
        <p>Os grupos 2a e 2b se conjugam do mesmo jeito; daqui em diante o site diz só <b>grupo 2</b>. Fora dos grupos regulares, a fonte dá duas classes de um verbo só:</p>${nota("vb_sa")}${nota("vb_ka")}
        ${nota("cj_grupo")}
        <div id="lab-banco"></div>
        <p><b>Grupo 1 no banco</b> (${M.godan} verbos):</p>${tabGr("godan")}
        <p><b>Grupo 2 no banco</b> (${M.ichidan} verbos):</p>${tabGr("ichidan")}
        <p><b>Irregulares:</b></p>${tabGr("irr")}
        ${F.caixa("pegadinha", R`<p><b>Terminar em -iru ou -eru não faz o verbo ser do grupo 2.</b> No banco, ${V.filter((v) => v.grupo === "godan" && /[ie]ru$/.test(v.r)).length} verbos do grupo 1 rimam com -iru ou -eru: ${V.filter((v) => v.grupo === "godan" && /[ie]ru$/.test(v.r)).map((v) => jp(v.k)).join("、")}. A fonte os cita justamente por isso.</p>`, "Pegadinha")}`),

      F.secao("radical", "A forma de dicionário e as formas-radical", R`
        ${nota("cj_dic")}${nota("st_term")}
        <p>O que muda no fim do verbo depende do grupo:</p>${nota("cj_ichi")}${nota("cj_yomu")}
        <p>"Linha 1" a "linha 5" são as cinco vogais da tabela do kana: <i>ma, mi, mu, me, mo</i>. Daí o nome "cinco linhas" (<i>godan</i>). A tabela das formas-radical da fonte, com um verbo por coluna:</p>${tabRad}
        ${nota("vb_radicais")}${nota("st_cont")}
        ${F.formula(R`\text{書}\underline{\text{く}}\;(kak\underline{u}) \;\longrightarrow\; \text{書}\underline{\text{き}}\;(kak\underline{i}) \qquad\quad \text{食べ}\underline{\text{る}}\;(tabe\underline{ru}) \;\longrightarrow\; \text{食べ}\;(tabe)`, "Forma continuativa: grupo 1 troca a vogal; grupo 2 perde o る")}`),

      F.secao("masu", "A forma polida: continuativa + ます", R`
        <p>A receita, como a tabela de conjugação da fonte a escreve: <span lang="en">"${VS.regraF.masu[0]}"</span>, isto é, forma continuativa + ${jp("ます")}.</p>
        ${F.formula(R`\text{continuativa} \;+\; \text{ます}\;(masu) \;=\; \text{forma polida}`, "Forma polida do não passado")}
        <div id="lab-monta"></div>
        <p>Todas as formas polidas que as fontes escrevem para os verbos do banco:</p>${tabM}
        ${F.demo("A regra de montar, medida nas formas das fontes", R`
          <p>(i) <b>Com um verbo primeiro.</b> ${vh(yomu)}, grupo 1. Último kana: ${jp("む")}. Linha dele: ${linha(yomu).map((x) => jp(x.h)).join(" ")}. Coluna do i: ${jp("み")}. Então ${jp("読み")} + ${jp("ます")} = ${fh(yomu, "masu")}.</p>
          <p>(ii) <b>A regra.</b> Grupo 1: troque o último kana pelo da mesma linha na coluna do i e junte ${jp("ます")}. Grupo 2: tire o ${jp("る")} e junte ${jp("ます")}.</p>
          <p>(iii) <b>A medida.</b> O site aplicou a regra aos ${pm.total} verbos regulares de que as fontes escrevem a forma polida: bate em ${pm.bate}, na escrita e na leitura.</p>
          <p>(iv) <b>Os irregulares.</b> ${irr.map((v) => `${vh(v)} → ${fh(v, "masu")}`).join("; ")}. Estes ${pm.irreg} não passam pela regra: vêm da tabela.</p>
          <p>(v) <b>Conclusão.</b> A regra é do site (a fonte dá a receita "continuativa + ます" e a tabela); nas formas que as fontes escrevem, ela não erra nenhuma. Para os outros ${semF.length} verbos regulares do banco as fontes não escrevem a forma polida: quando o site a monta, avisa que é só pela regra.</p>`)}
        <p>Uma frase da fonte com a forma polida no <b>passado</b>, que é assunto do próximo tema: ${g7.jp.map((w) => jp(w)).join(" ")} (<i>${g7.ro.join(" ")}</i>), "${g7.pt}".</p>
        ${nota("vb_masu")}`),

      F.secao("classificar", "Como descobrir o grupo", R`
        <p><b>1. O jeito seguro: pelo negativo.</b> A fonte ensina a olhar a forma negativa simples (verbo + ${jp("ない")}) e ver com que vogal rima o som logo antes de ${jp("ない")}: com -a, grupo 1; com -i ou -e, grupo 2.</p>${tabCl}${nota("gi_exc")}
        <div id="lab-neg"></div>
        <p>O site aplicou essa classificação aos 4 negativos da tabela e a todos os negativos regulares que as fontes escrevem para os verbos do banco: bate em ${png.bate} de ${png.total}. Os dois irregulares (${png.irreg.map((k) => jp(k)).join(" e ")}) ficam fora, como a fonte manda.</p>
        ${nota("gi_ingenua")}
        <p><b>2. De emergência: a estratégia de três passos.</b> Só com a forma de dicionário, a fonte propõe:</p>
        <ol><li>O verbo é uma das exceções mais comuns? ${VS.excecoes.map((x) => `${jp(x.k)} <i>${x.r}</i> (${x.pt})`).join(", ")}. Se sim: <b>grupo 1</b>.</li><li>O verbo rima com -iru ou -eru? Se sim: <b>grupo 2</b>.</li><li>O verbo é ${jp("する")} ou ${jp("来る")}? Se sim: <b>irregular</b>. Se não: <b>grupo 1</b>.</li></ol>
        ${nota("gi_erro")}
        <p>No banco deste tema, a estratégia acerta ${pi.bate} de ${pi.total}. Erra em: ${pi.foge.join(", ")}. O banco tem de propósito os verbos que a fonte cita como armadilha; na língua inteira a proporção é outra, e a fonte dá os números dela:</p>
        ${nota("gi_mais")}${nota("gi_nao")}${nota("gi_iru")}${nota("gi_eru")}
        <p><b>3. De emergência: olhar a escrita.</b> Para os verbos em -iru e -eru, a fonte dá quatro heurísticas:</p>${nota("gi_hira")}${nota("gi_1oku")}${nota("gi_2oku")}${nota("gi_2sil")}
        <p>Aplicadas aos ${ph.total} verbos em -iru e -eru do banco: decidem ${ph.decide} e acertam ${ph.bate}${ph.foge.length ? ` (erram ${ph.foge.join(", ")}, que é escrito só em hiragana e é do grupo 2)` : ""}; ficam inconclusivos ${ph.indec.length}: ${ph.indec.join(", ")}.</p>`),

      F.secao("pares", "Mesma leitura, grupos diferentes", R`
        ${nota("gi_homo")}${tabPar}${nota("gi_amb")}
        <div id="lab-pares"></div>
        <p>Conjugar nem sempre desfaz o empate. Nas tabelas das fontes, ${fh(kiI, "masu")}, de ${jp("着る")}, e ${fh(kuru, "masu")}, de ${jp("来る")}, têm a mesma leitura: na fala, só o contexto separa "visto" de "venho"; na escrita, o kanji.</p>`),

      F.secao("treino", "Treino", R`<div id="lab-quiz"></div><div id="lab-escreve"></div>
        ${F.caixa("fisico", R`<p>Trate o grupo como uma <b>grandeza escondida</b>: a forma de dicionário é a medida que você tem, e ela nem sempre basta (<i>kiru</i> dá dois resultados). O negativo é o experimento que separa os dois casos: <i>kiranai</i> ou <i>kinai</i>. Sempre que aprender um verbo novo, aprenda junto uma forma conjugada dele; com ela, o grupo fica determinado.</p>`, "Pense como quem lê")}
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança neste ponto: dada a forma de dicionário e o grupo, escrever a forma polida; dada uma forma polida, voltar ao dicionário (aqui mora a armadilha: <i>kirimasu</i> e <i>kimasu</i>); e classificar um verbo a partir do negativo. Em texto de enunciado, a forma em <i>-masu</i> e a de dicionário aparecem conforme o nível de formalidade de quem escreve.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A descrição "raiz terminada em consoante" (grupo 1: <i>kak-</i>, <i>yom-</i>) e "raiz terminada em vogal" (grupo 2: <i>tabe-</i>, <i>mi-</i>) é a que a fonte usa. Ela só aparece quando se escreve em letras latinas: no kana, que escreve sílabas inteiras, a consoante da raiz fica escondida dentro do último kana, e é por isso que a regra escolar fala em "linhas" da tabela.</p>`, "Ponte para a universidade")}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>O verbo fica no fim e tem dois tempos: passado e não passado.</li>
        <li>Grupo 1 (godan): o último kana anda pelas cinco vogais. Grupo 2 (ichidan): o ${jp("る")} sai. Irregulares: ${jp("する")} e ${jp("来る")}.</li>
        <li>Forma polida = continuativa + ${jp("ます")}: ${fh(kaku, "masu")}, ${fh(taberu, "masu")}, ${fh(suru, "masu")}, ${fh(kuru, "masu")}.</li>
        <li>Negativo polido: <i>-masen</i>; no passado, <i>-masen deshita</i>.</li>
        <li>Grupo pelo negativo: -a + <i>nai</i>, grupo 1; -i ou -e + <i>nai</i>, grupo 2.</li>
        <li>-iru e -eru não garantem grupo 2: ${jp("帰る")}, ${jp("切る")}, ${jp("知る")}, ${jp("入る")}, ${jp("走る")}, ${jp("要る")}, ${jp("喋る")} são do grupo 1.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-banco"); e.outerHTML = F.lab("Os verbos das fontes, um por um", "lab-banco"); SIM.jaVbBanco(document.getElementById("lab-banco"), F);
    e = document.getElementById("lab-monta"); e.outerHTML = F.lab("Monte a forma, passo a passo", "lab-monta"); SIM.jaVbMonta(document.getElementById("lab-monta"), F, { formas: ["masu", "nai"] });
    e = document.getElementById("lab-neg"); e.outerHTML = F.lab("Classifique pelo negativo", "lab-neg"); SIM.jaVbNegLab(document.getElementById("lab-neg"), F);
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Mesma leitura, grupos diferentes", "lab-pares"); SIM.jaVbPares(document.getElementById("lab-pares"), F);
    e = document.getElementById("lab-quiz"); e.outerHTML = F.lab("Que grupo? A estratégia de três passos contra a fonte", "lab-quiz"); SIM.jaVbGrupoQuiz(document.getElementById("lab-quiz"), F);
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-escreve"); SIM.jaVbEscreve(document.getElementById("lab-escreve"), F, { formas: ["masu"] });
  },
});
