/* Alemão DG01 · Alfabeto, pronúncia e ortografia (umlauts e ß).
   Nada de memória: letras, nomes, tabelas de sons e frases de regra vêm da Wikipedia em inglês (German orthography; Help:IPA/Standard German);
   pronúncia, classe, gênero e sentido das palavras vêm dos verbetes do Wiktionary em inglês. Tudo passa por tools/alemao/dadosD.json
   (valor e trecho) e chega aqui por SIM.DE (assets/sims/alemao/dados.js, GERADO por tools/alemao/gera-alemao.py). A tradução para o português é do site.
   Regras de leitura = modelo medido contra o dicionário (SIM.de.placar); no dia da escrita, 05/12/2026: 180 de 184 aplicações em 129 palavras
   (fogem: Chef, Pferd, Mond, Möglichkeit; Museum fica fora das regras de vogal porque a escrita e a transcrição não alinham).
   Contas dos exercícios (letras especiais, sílabas, ordem de dicionário, substantivos numa lista) são feitas em código a partir de SIM.DE;
   node tests/tlabsDE.js DG01 confere as mesmas contas por outro caminho.
   Sem comparação com sons do português (não há fonte baixada para isso): as aproximações em inglês são as da própria fonte, citadas como estão. */
F.registrar("alemao/DG01", {
  retoma: [],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, A = DE.ALF, P = DE.PAL, N = DE.NOTAS, TODAS = Z.todas();
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const ipa = (w) => P[w].ipa, wi = (w) => `${de(w)} ${ipa(w)}`, wip = (w) => `${de(w)} ${ipa(w)} (${P[w].pt})`;
    const letra = (m) => A.find((x) => x.m === m), som = (g, ctxEn) => DE.CONS.find((c) => c.g === g && (ctxEn === undefined || c.en === ctxEn)).som;
    const vog = (tipo) => DE.VOG.filter((v) => v.tipo === tipo);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const ESP = TODAS.filter(Z.temEspecial), NOMES = TODAS.filter((w) => P[w].cl === "substantivo");
    const al1 = (w) => Z.alinha(w)[0], dur = (w) => Z.duracao(al1(w));
    const comRegra = (id) => Z.placar(id).certas, foge = (id) => Z.placar(id).falhas;
    const LC = TODAS.filter((w) => Z.alinha(w) && w.length <= 9);
    const descreve = (w) => Z.alinha(w).map((x) => `${de(x.g + (x.h && x.g !== "ieh" ? "h" : ""), 16)} → [${x.n.v}${x.n.longa ? "ː" : ""}] (${x.n.silabica ? "consoante que faz a sílaba" : Z.duracao(x)})`).join("; ");
    const regrasTxt = (w) => Z.regrasDe(w).map((x) => `${x.r.nome} (${x.res.ok ? "confere" : "esta palavra foge"})`).join("; ") || "nenhuma das regras medidas";
    const SONS5 = ["[v]", "[f]", "[ts]", "[z]", "[ʃ]"];
    const CONSQ = [["w", "w", "[v]"], ["v", "v", "[f]"], ["z", "z", "[ts]"], ["s", "s", "[z]"], ["sch", "sch", "[ʃ]"]].map(([id, g, s]) => ({ id, g, s, ws: comRegra(id).filter((w) => w.toLowerCase().startsWith(g)) })).filter((x) => x.ws.length);
    const DIGS = [["ei", "ei", "[aɪ]"], ["ie", "ie", "[iː]"], ["eu", "eu", "[ɔʏ]"], ["au", "au", "[aʊ]"], ["eu", "äu", "[ɔʏ]"]];
    const comDig = TODAS.filter((w) => Z.alinha(w) && w.length <= 8).map((w) => ({ w, x: Z.alinha(w).find((g) => ["ei", "ie", "eu", "au", "äu"].includes(g.g)) })).filter((k) => k.x);
    const lacuna = (w, i, n) => w.slice(0, i) + "_".repeat(Math.max(n, 1)) + w.slice(i + n);
    const SS = TODAS.filter((w) => /ss/.test(w) && Z.alinha(w)), SZ = TODAS.filter((w) => /ß/.test(w) && Z.alinha(w));
    const antesS = (w) => Z.alinha(w).find((x) => /^(ß|ss)/.test(x.depois));
    const nEsp = (w) => [...w].filter((c) => "äöüÄÖÜß".includes(c)).length;

    const figEsp = D.svg(560, 150, A.filter((x) => x.esp).map((x, i) => `<rect x="${70 + i * 110}" y="14" width="92" height="84" rx="12" style="fill:color-mix(in srgb,var(--warn) 14%,var(--card2));stroke:var(--warn);stroke-width:1.6"/><text x="${116 + i * 110}" y="68" text-anchor="middle" style="font:700 34px Inter,system-ui,sans-serif;fill:var(--ink)">${x.M} ${x.m}</text><text x="${116 + i * 110}" y="120" text-anchor="middle" style="font:500 12.5px Inter,system-ui,sans-serif;fill:var(--ink2)">${x.ipa.split(" ")[0]}</text>`).join("") + D.txt(280, 142, "as quatro letras especiais e a pronúncia do nome de cada uma", "tx2", "middle"), "figura");
    const figSS = D.svg(560, 150, [["Straße", "var(--ok)", "vogal longa"], ["Masse", "var(--warn)", "vogal curta"]].map(([w, cor, rot], i) => `<rect x="${40 + i * 250}" y="12" width="230" height="92" rx="12" style="fill:var(--card2);stroke:${cor};stroke-width:1.6"/><text x="${155 + i * 250}" y="56" text-anchor="middle" style="font:700 34px Inter,system-ui,sans-serif;fill:var(--ink)">${w}</text><text x="${155 + i * 250}" y="86" text-anchor="middle" style="font:500 15px Inter,system-ui,sans-serif;fill:var(--ink2)">${ipa(w)}</text><text x="${155 + i * 250}" y="126" text-anchor="middle" style="font:600 13px Inter,system-ui,sans-serif;fill:${cor}">${rot}</text>`).join(""), "figura");
    const figCh = D.svg(560, 150, [["Buch", "var(--mod)", "depois de a, o, u"], ["ich", "var(--warn)", "nos outros casos"]].map(([w, cor, rot], i) => `<rect x="${40 + i * 250}" y="12" width="230" height="92" rx="12" style="fill:var(--card2);stroke:${cor};stroke-width:1.6"/><text x="${155 + i * 250}" y="56" text-anchor="middle" style="font:700 34px Inter,system-ui,sans-serif;fill:var(--ink)">${w}</text><text x="${155 + i * 250}" y="86" text-anchor="middle" style="font:500 15px Inter,system-ui,sans-serif;fill:var(--ink2)">${ipa(w)}</text><text x="${155 + i * 250}" y="126" text-anchor="middle" style="font:600 13px Inter,system-ui,sans-serif;fill:${cor}">${rot}</text>`).join(""), "figura");
    const tabVog = (lista) => `<table class="tb"><thead><tr><th>escrita</th><th>som</th><th>exemplo da fonte</th></tr></thead><tbody>${lista.map((v) => `<tr><td>${v.gs.join(", ")}</td><td>${v.som}${v.som2 ? " ou " + v.som2 : ""}</td><td>${de(v.w, 16)} (${v.pt})</td></tr>`).join("")}</tbody></table>`;
    const tabCons = (gs) => `<table class="tb"><thead><tr><th>escrita</th><th>quando</th><th>som</th></tr></thead><tbody>${DE.CONS.filter((c) => gs.includes(c.g)).map((c) => `<tr><td>${c.g}</td><td>${c.ctx || "sempre"}</td><td>${c.som}</td></tr>`).join("")}</tbody></table>`;
    const mapa = SIM.ruMapaSvg({ centro: "Alfabeto", sub: "26 + 4 letras", ramos: [
      { nome: "letras especiais", sub: "", folhas: [{ rot: "trema", forma: "ä ö ü" }, { rot: "Eszett", forma: "ß" }, { rot: "sem elas", forma: "ae oe ue ss" }] },
      { nome: "vogal longa", sub: "", folhas: [{ rot: "ie", forma: "Liebe" }, { rot: "vogal + h", forma: "Jahr" }, { rot: "aa ee oo", forma: "Meer" }, { rot: "antes de ß", forma: "Straße" }] },
      { nome: "vogal curta", sub: "", folhas: [{ rot: "dobrada", forma: "Wasser" }, { rot: "ck, tz", forma: "Katze" }] },
      { nome: "ditongos", sub: "", folhas: [{ rot: "ei, ai", forma: "[aɪ]" }, { rot: "eu, äu", forma: "[ɔʏ]" }, { rot: "au", forma: "[aʊ]" }] },
      { nome: "letras que enganam", sub: "", folhas: [{ rot: "w", forma: "[v]" }, { rot: "v", forma: "[f]" }, { rot: "z", forma: "[ts]" }, { rot: "sch", forma: "[ʃ]" }, { rot: "sp, st", forma: "[ʃp] [ʃt]" }] },
      { nome: "ch", sub: "", folhas: [{ rot: "a, o, u", forma: "[x] Buch" }, { rot: "outros", forma: "[ç] ich" }] },
      { nome: "fim da palavra", sub: "", folhas: [{ rot: "b d g", forma: "[p] [t] [k]" }, { rot: "-er", forma: "[ɐ]" }] },
    ] }, Array(40).fill(true)).svg;

    const exemplos = F.exemplo({
      titulo: "Do escrito ao som, regra por regra",
      casos: [
        { nome: "Fácil: uma palavra curta", gerar: (p) => { const w = p ? "Wasser" : F.escolha(LC.filter((k) => Z.regrasDe(k).length >= 2 && Z.regrasDe(k).every((x) => x.res.ok))), x = P[w];
          return { enun: R`<p>Leia a palavra abaixo em voz alta antes de olhar a transcrição. Que regras deste tema se aplicam a ela?</p>`, fig: cart(w, x.cl + (x.g ? ", " + Z.GEN[x.g] : "")),
            passos: [R`<p>(i) Separe os grupos de vogal: ${Z.grupos(w).map((g) => de(g.g + (g.h && g.g !== "ieh" ? "h" : ""), 16)).join(", ")}. Cada grupo é o centro de uma sílaba.</p>`, R`<p>(ii) Regras que se aplicam: ${regrasTxt(w)}.</p>`, R`<p>(iii) Vogal por vogal, pela transcrição do dicionário: ${descreve(w)}.</p>`, R`<p>(iv) Pronúncia: <b>${x.ipa}</b>. Quer dizer: <b>${x.pt}</b>.</p>`], resp: `${x.ipa} = ${x.pt}` }; } },
        { nome: "Médio: ß ou ss?", gerar: (p) => { const w = p ? "Straße" : F.escolha(SZ.concat(SS)), x = P[w], a = antesS(w), tem = /ß/.test(w);
          return { enun: R`<p>No meio (ou no fim) da palavra abaixo há um som de [s] escrito com ${tem ? "ß" : "ss"}. Por que não com ${tem ? "ss" : "ß"}?</p>`, fig: cart(w, x.pt),
            passos: [R`<p>(i) A regra da fonte: ${fonte("eszett_longa")} Ou seja, o ß só aparece depois de vogal longa ou de ditongo.</p>`, R`<p>(ii) Ache a vogal que vem logo antes: ${de(a.g + (a.h ? "h" : ""), 16)}.</p>`, R`<p>(iii) Pela transcrição ${x.ipa}, essa vogal é [${a.n.v}${a.n.longa ? "ː" : ""}]: <b>${Z.duracao(a)}</b>.</p>`, R`<p>(iv) ${tem ? "Vogal longa ou ditongo: o som de [s] se escreve <b>ß</b>." : "Vogal curta: o ß não pode aparecer, e o som de [s] se escreve <b>ss</b> (consoante dobrada depois de vogal curta)."}</p>`], resp: `${Z.duracao(a)}: ${tem ? "ß" : "ss"}` }; } },
        { nome: "Difícil: uma palavra comprida", gerar: (p) => { const w = p ? "Geschwindigkeit" : F.escolha(TODAS.filter((k) => k.length >= 10 && Z.alinha(k))), x = P[w];
          return { enun: R`<p>Palavra comprida não se lê de uma vez: corta-se em sílabas e aplica-se uma regra por pedaço. Leia a palavra abaixo.</p>`, fig: cart(w, w.length + " letras"),
            passos: [R`<p>(i) Grupos de vogal: ${Z.grupos(w).map((g) => de(g.g + (g.h && g.g !== "ieh" ? "h" : ""), 16)).join(", ")}. São ${Z.grupos(w).length} sílabas.</p>`, R`<p>(ii) Regras de consoante e de vogal que se aplicam: ${regrasTxt(w)}.</p>`, R`<p>(iii) Vogal por vogal: ${descreve(w)}.</p>`, R`<p>(iv) Pronúncia do dicionário: <b>${x.ipa}</b> (o sinal ˈ vem antes da sílaba forte). Quer dizer: <b>${x.pt}</b>.</p>`], resp: `${x.ipa} = ${x.pt}` }; } },
      ],
    });

    const NOMEADAS = A.filter((x) => !"aeiouäöü".includes(x.m)), nome1 = (x) => x.nome.split(",")[0];
    const FINAL = comRegra("final"), ACH = comRegra("ach"), ICH = comRegra("ich");
    const DUAS = comRegra("duas").concat(foge("duas"));
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const l = SIM.pega(NOMEADAS, p, 20), a5 = SIM.alt5(l.M + " " + l.m, NOMEADAS.filter((x) => x.m !== l.m).map((x) => x.M + " " + x.m), p);
        return { enun: R`<p>Ao soletrar em alemão, qual letra se chama <b>${nome1(l)}</b>? (O nome se pronuncia ${l.ipa.split(" ")[0]}.)</p>`, fig: cart("«" + nome1(l) + "»", "nome de uma letra"), ...a5, resp: l.M, dicas: [R`<p>O nome de uma consoante alemã é a consoante apoiada numa vogal. Atenção às que enganam: o nome diz o som alemão da letra, não o do português.</p>`, R`<p>A pronúncia do nome começa (ou termina) pelo som da letra: ${l.ipa.split(" ")[0]}.</p>`], sol: R`<p>${de(nome1(l))} é o nome da letra <b>${l.M}</b>. Para soletrar, a fonte dá: ${l.sol}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const w = SIM.pega(ESP, p, 0), v = Z.semEspeciais(w);
        return { enun: R`<p>O teclado não tem ä, ö, ü nem ß. Reescreva a palavra abaixo do jeito que a regra manda nesse caso. As maiúsculas contam.</p>`, fig: cart(w, P[w].pt), txt: { v, teclado: "de", caixa: true, rot: "sem as letras especiais" }, resp: v, dicas: [R`<p>Cada vogal com trema vira a vogal seguida de e; o ß vira ss.</p>`], sol: R`<p>Trocas: ä → ae, ö → oe, ü → ue, ß → ss. Então ${de(w)} → <b>${v}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = SIM.pega(LC, p, 4), x = al1(w), d = dur(w), n = x.g.length + (x.h && x.g !== "ieh" ? 1 : 0);
        return { enun: R`<p>Na palavra abaixo (${P[w].pt}), a primeira vogal é longa, curta ou ditongo?</p>`, fig: cart(w, "olhe o que vem depois da primeira vogal"), alts: ["Longa.", "Curta.", "Ditongo."], certa: "ABC"[["longa", "curta", "ditongo"].indexOf(d)], resp: d, dicas: [R`<p>Pistas de vogal longa: ie, vogal + h, vogal dobrada, ß em seguida. Pista de vogal curta: consoante dobrada, ck ou tz em seguida. Ditongos: ei, ai, eu, äu, au.</p>`, R`<p>O grupo é ${de(w.substr(x.i, n), 16)}, seguido de "${x.depois.slice(0, 2) || "nada"}".</p>`], sol: R`<p>Pela transcrição do dicionário, ${wi(w)}: a primeira vogal é [${x.n.v}${x.n.longa ? "ː" : ""}], <b>${d}</b>. Regras deste tema que se aplicam à palavra: ${regrasTxt(w)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const c = SIM.pega(CONSQ, p, 0), w = SIM.pega(c.ws, p, 1);
        return { enun: R`<p>Que som têm as letras <b>${c.g}</b> do começo da palavra abaixo (${P[w].pt})?</p>`, fig: cart(w, "comece pelo começo: " + c.g), alts: SONS5.map((s) => s + "."), certa: "ABCDE"[SONS5.indexOf(c.s)], resp: c.s, dicas: [R`<p>Cinco escritas que enganam quem lê com olhos de português: w, v, z, s antes de vogal e sch.</p>`], sol: R`<p>${Z.regra(c.id).nome}. No dicionário: ${wi(w)}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const ach = p ? true : Math.random() < 0.5, w = SIM.pega(ach ? ACH : ICH, p, 2);
        return { enun: R`<p>O <b>ch</b> da palavra abaixo (${P[w].pt}) se pronuncia [x] ou [ç]?</p>`, fig: cart(w, "que letra vem antes do ch?"), alts: ["[x], o som de trás da boca.", "[ç], o som da frente da boca."], certa: ach ? "A" : "B", resp: ach ? "[x]" : "[ç]", dicas: [R`<p>Depois de a, o, u (e au): [x]. Depois das outras vogais ou de consoante: [ç].</p>`], sol: R`<p>${ach ? "O ch vem depois de a, o ou u" : "O ch não vem depois de a, o, u"}: <b>${ach ? "[x]" : "[ç]"}</b>. No dicionário: ${wi(w)}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const w = SIM.pega(NOMES.filter((k) => k.length <= 7), p, 9), a5 = SIM.alt5(w + ".", NOMES.filter((k) => k !== w && k[0] !== w[0] && k.length <= 8 && P[k].pt !== P[w].pt).map((k) => k + "."), p);
        return { enun: R`<p>Qual destas palavras quer dizer <b>${P[w].pt}</b>? A pronúncia dela é ${ipa(w)}.</p>`, fig: cart("? = " + P[w].pt, "escolha a grafia alemã"), ...a5, resp: w, dicas: [R`<p>Converta a transcrição em letras: o primeiro som já elimina várias alternativas (lembre que [v] se escreve w, [f] pode ser v, [ts] é z, [ʃ] é sch ou o s de sp, st).</p>`], sol: R`<p><b>${de(Z.comArtigo(w))}</b> ${ipa(w)} = ${P[w].pt}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Máximo", gerar: (p) => { let q4 = p ? ["Übung", "Uhr", "Tür", "Zug"] : []; while (q4.length < 4) { const w = F.escolha(q4.length < 2 ? ESP : TODAS); if (!q4.includes(w)) q4.push(w); } if (!p) q4 = Z.emb(q4, Math.random); const ord = Z.ordena(q4);
        return { enun: R`<p>Num dicionário de alemão, qual destas quatro palavras aparece <b>primeiro</b>?</p>`, fig: cart(q4.join("  ·  "), "ordem de dicionário"), alts: q4.map((w) => w + "."), certa: "ABCD"[q4.indexOf(ord[0])], resp: ord[0], dicas: [R`<p>Nos dicionários, a vogal com trema fica junto da vogal sem trema, como se o trema não existisse; o ß conta como ss.</p>`, R`<p>Leia as quatro assim: ${q4.map((w) => Z.chaveOrdem(w)).join(", ")}.</p>`], sol: R`<p>Sem os tremas e com ß = ss: ${q4.map((w) => `${w} → ${Z.chaveOrdem(w)}`).join("; ")}. Em ordem: ${ord.map((w) => de(w, 16)).join(", ")}. Primeira: <b>${ord[0]}</b>.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const w = SIM.pega(FINAL, p, 3), c = w[w.length - 1], s = { b: "[p]", d: "[t]", g: "[k]" }[c], alts = ["[p].", "[t].", "[k].", "O mesmo som que a letra tem no começo de uma palavra."];
        return { enun: R`<p>Como soa a última letra da palavra abaixo (${P[w].pt})?</p>`, fig: cart(w, "a última letra é " + c), alts, certa: "ABC"[["[p]", "[t]", "[k]"].indexOf(s)], resp: s, dicas: [R`<p>No fim da sílaba, b, d e g perdem a voz.</p>`], sol: R`<p>${Z.regra("final").nome}. A letra ${c} no fim soa <b>${s}</b>: ${wi(w)}.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const w = SIM.pega(ESP.filter((k) => k.length >= 5), p, 5), v = nEsp(w);
        return { enun: R`<p>A palavra abaixo vai ser escrita sem letras especiais (ä → ae, ö → oe, ü → ue, ß → ss). Quantas letras a <b>mais</b> ela vai ter?</p>`, fig: cart(w, w.length + " letras"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>Cada letra especial vira duas letras.</p>`], sol: R`<p>Letras especiais de ${de(w)}: ${[...w].filter((c) => "äöüÄÖÜß".includes(c)).join(", ")}. Cada uma vira duas, então a palavra ganha <b>${v}</b> ${v === 1 ? "letra" : "letras"}: ${Z.semEspeciais(w)} (${Z.semEspeciais(w).length} letras).</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const tem = p ? true : Math.random() < 0.5, w = SIM.pega(tem ? SZ : SS, p, 1), a = antesS(w), i = w.search(/ß|ss/), n = tem ? 1 : 2;
        return { enun: R`<p>Na palavra abaixo (${P[w].pt}) falta a escrita de um som de [s]. A pronúncia é ${ipa(w)}. O que vai no lugar do traço?</p>`, fig: cart(lacuna(w, i, n).replace(/_+/, "_"), "ß ou ss?"), alts: ["ß.", "ss."], certa: tem ? "A" : "B", resp: tem ? "ß" : "ss", dicas: [R`<p>Olhe a vogal que vem antes do [s] na transcrição: tem o sinal ː, ou é ditongo?</p>`], sol: R`<p>A vogal anterior é [${a.n.v}${a.n.longa ? "ː" : ""}], ${Z.duracao(a)}. ${tem ? "Depois de vogal longa ou ditongo, <b>ß</b>" : "Depois de vogal curta, <b>ss</b>"}: ${de(w)}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const w = SIM.pega(NOMES.filter((k) => k.length <= 6 && Z.temEspecial(k)), p, 2);
        return { enun: R`<p>Escreva em alemão a palavra que quer dizer <b>${P[w].pt}</b> e se pronuncia ${ipa(w)}. É um substantivo ${Z.GEN[P[w].g]}. As maiúsculas contam.</p>`, fig: cart(ipa(w), "pronúncia do dicionário", "var(--warn)"), txt: { v: w, teclado: "de", caixa: true, rot: "em alemão" }, resp: w, dicas: [R`<p>Substantivo: começa com maiúscula. A palavra tem uma letra especial (ä, ö, ü ou ß).</p>`, R`<p>Tem ${w.length} letras e começa por ${w[0]}.</p>`], sol: R`<p><b>${de(Z.comArtigo(w))}</b> ${ipa(w)} = ${P[w].pt}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const w = SIM.pega(TODAS.filter((k) => Z.alinha(k) && k.length >= 7), p, 6), v = Z.grupos(w).length;
        return { enun: R`<p>Quantas sílabas tem a palavra abaixo? Conte os grupos de vogal (um ditongo, ou uma vogal com seu h mudo, conta uma vez só).</p>`, fig: cart(w, w.length + " letras"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>Grupos que contam uma vez: ie, ei, ai, eu, äu, au, aa, ee, oo.</p>`], sol: R`<p>Grupos de vogal de ${de(w)}: ${Z.grupos(w).map((g) => g.g + (g.h && g.g !== "ieh" ? "h" : "")).join(", ")}. Total: <b>${v}</b>. A transcrição do dicionário, ${ipa(w)}, tem o mesmo número de sílabas.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const k = SIM.pega(comDig, p, 3), g = k.x.g, alts = ["ei.", "ie.", "eu.", "au.", "äu."];
        return { enun: R`<p>Faltam duas letras na palavra abaixo, que quer dizer <b>${P[k.w].pt}</b> e se pronuncia ${ipa(k.w)}. Quais são?</p>`, fig: cart(lacuna(k.w, k.x.i, 2), "duas letras de vogal"), alts, certa: "ABCDE"[alts.indexOf(g + ".")], resp: g, dicas: [R`<p>Ache na transcrição a vogal da sílaba que falta: [aɪ], [iː], [ɔʏ] ou [aʊ].</p>`, R`<p>ei é [aɪ] e ie é [iː]: o par mais trocado. Para [ɔʏ] há duas escritas, eu e äu.</p>`], sol: R`<p>A sílaba que falta soa [${k.x.n.v}${k.x.n.longa ? "ː" : ""}], que se escreve <b>${g}</b>: ${de(k.w)}.${g === "äu" || g === "eu" ? " (Entre eu e äu o som não decide: é preciso conhecer a palavra.)" : ""}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const w = SIM.pega(ESP.filter((k) => k.length <= 8), p, 7);
        return { enun: R`<p>A palavra abaixo chegou escrita sem letras especiais. Ela quer dizer <b>${P[w].pt}</b>. Escreva-a como ela é. As maiúsculas contam.</p>`, fig: cart(Z.semEspeciais(w), "sem ä, ö, ü, ß", "var(--warn)"), txt: { v: w, teclado: "de", caixa: true, rot: "com as letras especiais" }, resp: w, dicas: [R`<p>Procure ae, oe, ue e ss. Nem todo ss volta a ser ß: depende da vogal de antes.</p>`, R`<p>A pronúncia é ${ipa(w)}.</p>`], sol: R`<p>${Z.semEspeciais(w)} → <b>${de(w)}</b> ${ipa(w)}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = p ? "Mond" : F.escolha(DUAS), x = al1(w), curta = !x.n.longa && !x.n.dit;
        return { enun: R`<p>"Antes de duas consoantes diferentes, a vogal é curta" vale em geral, mas não sempre. Vale para a palavra abaixo? A pronúncia é ${ipa(w)}.</p>`, fig: cart(w, P[w].pt), alts: ["Vale: a vogal é curta.", "Não vale: a vogal é longa."], certa: curta ? "A" : "B", resp: curta ? "vale" : "não vale", dicas: [R`<p>Procure o sinal ː depois da primeira vogal da transcrição.</p>`], sol: R`<p>Em ${ipa(w)} a primeira vogal é [${x.n.v}${x.n.longa ? "ː" : ""}]: <b>${curta ? "curta, a regra vale" : "longa, a palavra foge da regra"}</b>. No banco deste tema a regra acerta ${Z.placar("duas").ok} de ${Z.placar("duas").n}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Físico", gerar: (p) => { let q5 = p ? ["Haus", "schön", "gehen", "Zeit", "heute"] : []; while (q5.length < 5) { const w = F.escolha(TODAS); if (!q5.includes(w)) q5.push(w); } const v = q5.filter((w) => P[w].cl === "substantivo").length;
        return { enun: R`<p>As cinco palavras abaixo estão escritas como aparecem no meio de uma frase. Quantas são <b>substantivos</b>?</p>`, fig: cart(q5.join("  ·  "), "olhe a primeira letra de cada uma"), num: { v, tol: 0.001, un: "" }, py: `${v}`, resp: String(v), dicas: [R`<p>Em alemão, todo substantivo se escreve com inicial maiúscula, em qualquer lugar da frase.</p>`], sol: R`<p>Com maiúscula, e portanto substantivos: ${q5.filter((w) => P[w].cl === "substantivo").map((w) => `${de(w, 16)} (${P[w].pt})`).join(", ") || "nenhuma"}. Total: <b>${v}</b>. As outras: ${q5.filter((w) => P[w].cl !== "substantivo").map((w) => `${de(w, 16)} (${P[w].cl})`).join(", ") || "nenhuma"}.</p>` }; } }),
    ];

    const TEL = ["Straße", "Mädchen", "Fuß", "Größe", "Schüler", "Masse"].filter((w) => P[w]), telOrd = Z.ordena(TEL);
    const chefao = F.chefao({
      titulo: "A lista que chegou sem trema",
      enun: R`<p>Uma lista de seis palavras alemãs foi copiada por um sistema antigo, que escreve tudo em maiúsculas e não tem letras especiais: <b>${TEL.map((w) => Z.semEspeciais(w).toUpperCase()).join(", ")}</b>. (a) Reescreva as seis como elas são, com maiúscula só na inicial. (b) Em cada SS, diga se é ß ou ss, e por quê, usando a pronúncia. (c) Dê a pronúncia e o sentido de cada uma. (d) Um programa que trocasse todo AE, OE, UE por ä, ö, ü e todo SS por ß acertaria sempre? Dê um exemplo de cada erro. (e) Ponha as seis na ordem do dicionário. (f) Em quais delas há uma vogal longa antes do som de [s]? (g) Quantas letras tem a lista original, e quantas tem a lista sem letras especiais?</p>`,
      fig: cart(TEL.map((w) => Z.semEspeciais(w).toUpperCase()).join("  "), "seis palavras, sem letras especiais e em maiúsculas", "var(--warn)"),
      dicas: [R`<p>(a) Procure AE, OE, UE: neste banco, cada um deles é uma vogal com trema. Depois decida cada SS.</p>`, R`<p>(b) ß só depois de vogal longa ou ditongo. Compare ${ipa("Straße")} com ${ipa("Masse")}.</p>`, R`<p>(d) Pense em ${de("neue")} (a fonte dá este exemplo) e num par de palavras que só difere por ß e ss.</p>`],
      sol: R`<p><b>(a), (b) e (c)</b> ${TEL.map((w) => { const a = antesS(w); return `${Z.semEspeciais(w).toUpperCase()} → ${de(w)} ${ipa(w)}, ${P[w].pt}${a ? ` (antes do [s], vogal ${Z.duracao(a)}: ${/ß/.test(w) ? "ß" : "ss"})` : ""}`; }).join("; ")}.</p>
        <p><b>(d)</b> Não. A fonte dá o exemplo de ${de("neue")}: ${fonte("umlaut_neue")} E dá um par que só a letra distingue: ${fonte("eszett_massen")} Nesta lista, MASSE não pode virar "Maße".</p>
        <p><b>(e)</b> ${telOrd.map((w) => de(w, 16)).join(", ")} (trema = vogal de base; ß = ss).</p>
        <p><b>(f)</b> ${TEL.filter((w) => antesS(w) && antesS(w).n.longa).map((w) => de(w, 16)).join(", ")}: são exatamente as que levam ß.</p>
        <p><b>(g)</b> Original: ${TEL.join("").length} letras. Sem letras especiais: ${TEL.map(Z.semEspeciais).join("").length}, porque cada uma das ${TEL.map(nEsp).reduce((a, b) => a + b, 0)} letras especiais vira duas.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <div class="q">${de("Straße", 22)} e ${de("Masse", 22)} têm o mesmo som de [s] no meio. Por que uma se escreve com ß e a outra com ss?</div>
        <p>Porque a letra de antes manda. Em ${wi("Straße")} (${P["Straße"].pt}) o a é longo; em ${wi("Masse")} (${P["Masse"].pt}) o a é curto. O ß só aparece depois de vogal longa ou de ditongo, e por isso ele também funciona como aviso de leitura. A ortografia alemã é quase toda assim: o que vem <b>depois</b> da vogal diz como ela soa. Este tema serve para você ler em voz alta qualquer palavra alemã comum, mesmo sem saber o que ela quer dizer.</p></div>
        ${F.chute({ q: "quantas letras tem o alfabeto alemão?", ops: ["26", "27", "30", "depende de como se conta"], certa: 3, exp: "A fonte registra a disputa: são as 26 letras do alfabeto latino básico e mais quatro especiais (ä, ö, ü, ß), e a contagem vai de 26 (as especiais como variantes de a, o, u, s) a 30 (as quatro contadas à parte)." })}`),

      F.secao("laboratorio", "Laboratório: as 30 letras", R`<p>Clique em cada letra para ver o nome, a pronúncia do nome, a palavra usada para soletrar e os sons que ela faz. As quatro de borda diferente são as letras especiais.</p><div id="lab-alfabeto"></div>
        <p><b>Ouvir.</b> Os botões "ouvir" do alemão usam só a voz <b>alemã</b> do seu navegador. Se ele não tiver uma, o botão avisa e fica mudo: o site nunca lê alemão com voz de outra língua. Aqui você escolhe a voz e a velocidade.</p><div id="lab-voz"></div>`),

      F.secao("alfabeto", "26 letras e mais quatro", R`
        <p>O alemão usa o alfabeto latino. A fonte diz: ${fonte("alf_26_4")} As quatro especiais são três vogais com <b>trema</b> (em alemão, Umlaut), ä, ö e ü, e o <b>ß</b>, que se chama Eszett ou scharfes S.</p>
        ${F.fig(figEsp, "As quatro letras especiais. Embaixo, a pronúncia do nome (tabela \"Special letters\" da fonte).")}
        ${F.formula(R`30 = 26\ \text{letras do alfabeto latino} + 4\ \text{especiais}\ (\text{ä},\ \text{ö},\ \text{ü},\ \text{ß})`, "A conta do alfabeto alemão, contando as especiais à parte")}
        <p>O nome de cada vogal é a própria vogal, longa: ${A.filter((x) => "aeiou".includes(x.m)).map((x) => `${x.M} ${x.ipa}`).join(", ")}. O nome de cada consoante é a consoante apoiada numa vogal: ${["b", "f", "h", "k"].map((m) => `${letra(m).M} = ${letra(m).nome} ${letra(m).ipa}`).join(", ")}. Quatro nomes merecem atenção, porque já ensinam o som da letra: ${["j", "v", "w", "z"].map((m) => `${letra(m).M} = ${letra(m).nome.split(",")[0]} ${letra(m).ipa.split(" ")[0]}`).join(", ")}.</p>
        <p>O ß maiúsculo é recente: ${fonte("eszett_maiusculo")}</p>
        ${F.caixa("pegadinha", R`<p>O nome do V é ${letra("v").nome}, com som de f, e o nome do W é ${letra("w").nome}, com som de v. Quem soletra de ouvido troca os dois. E o Y não se chama "i grego": chama-se ${letra("y").nome}.</p>`)}
        ${F.caixa("fisico", R`<p>Quase tudo aqui você já sabe: 26 das 30 letras são as do alfabeto latino básico, o mesmo do português, e a maioria das consoantes tem o som que a letra sugere. Gaste a memória só com o que muda: as quatro letras especiais, cinco ou seis letras que enganam (w, v, z, s, j, ch) e o jeito de marcar vogal longa e curta. O resto vem de graça.</p>`, "Pense como quem decifra")}`),

      F.secao("umlaut", "Trema: ä, ö, ü", R`
        <p>O trema muda a vogal: ${fonte("umlaut_o_que")} Ou seja, as vogais de trás da boca (a, o, u) passam a ser ditas na frente. São outras vogais, não enfeite. No banco de palavras deste tema, é o trema que distingue o plural do singular em: ${["Vater", "Hand", "Buch", "Haus"].filter((w) => P[w] && P[w].pl).map((w) => `${de(w, 16)} → ${de(P[w].pl[0], 16)}`).join(", ")}.</p>
        ${tabVog(DE.VOG.filter((v) => v.gs.some((g) => /[äöü]/.test(g))))}
        <p>A fonte dá, em inglês, sons parecidos para as vogais ö e ü: ${DE.SONS.filter((s) => ["øː", "œ", "ʏ", "yː"].includes(s.ipa)).map((s) => `[${s.ipa}] (${s.ex.split(",")[0]}): <q lang="en">${s.en}</q>`).join("; ")}. São só aproximações; o ouvido se acerta com a voz do laboratório.</p>
        <p><b>Sem trema no teclado.</b> ${fonte("umlaut_ae")} Na prática: ä → ae, ö → oe, ü → ue. A fonte dá o exemplo dos passaportes: ${fonte("passaporte")}.</p>
        ${F.formula(R`\text{ä} \to \text{ae} \qquad \text{ö} \to \text{oe} \qquad \text{ü} \to \text{ue} \qquad \text{ß} \to \text{ss}`, "Quando as letras especiais não estão disponíveis")}
        ${F.caixa("pegadinha", R`<p>A troca só funciona num sentido. A fonte avisa: ${fonte("umlaut_neue")} Em ${de("neue")}, o e e o u pertencem a sílabas diferentes: aquilo nunca foi um ü.</p>`)}
        <div id="lab-semtrema"></div>`),

      F.secao("eszett", "O ß e a dupla ss", R`
        <p>${fonte("eszett_uso")} E a regra de quando usar: ${fonte("eszett_longa")}</p>
        ${F.fig(figSS, "O mesmo som de [s], duas escritas. A transcrição é a do dicionário; o sinal ː marca a vogal longa.")}
        ${F.demo("Regra 1: o ß avisa que a vogal anterior é longa", R`<p><b>Afirmação.</b> Antes de ß, a vogal é longa ou é um ditongo; antes de ss, a vogal é curta.</p>
          <p><b>Como conferir, com números primeiro.</b> (i) No banco de palavras deste tema, o ß aparece em ${SZ.length}: ${SZ.map(wi).join(", ")}. Em todas, a transcrição traz ː (ou um ditongo) antes do [s]. (ii) O ss aparece em ${SS.length}: ${SS.map(wi).join(", ")}. Em nenhuma há ː antes do [s]. (iii) O laboratório "As regras de leitura contra o dicionário" refaz essa conta na hora: ${Z.placar("eszett").ok} de ${Z.placar("eszett").n} para o ß.</p>
          <p><b>Em geral.</b> A fonte enuncia a regra para toda a ortografia atual: ${fonte("eszett_vogal")}</p>`)}
        <p>Duas coisas a saber. Primeira: ${fonte("eszett_suica")} Lá se escreve sempre ss. Segunda: sem a letra no teclado, a troca é ß → ss, e isso às vezes cria dúvida: ${fonte("eszett_massen")}</p>`),

      F.secao("vogais", "Vogal longa, vogal curta e ditongo", R`
        <p>Cada vogal alemã tem uma versão <b>curta</b> e uma <b>longa</b>, e a diferença muda a palavra. A fonte avisa que a escrita não marca isso sempre do mesmo jeito: ${fonte("longa_nao_regular")} Mas há pistas, e quase todas estão <b>depois</b> da vogal.</p>
        <p><b>Curtas</b> (tabela da fonte):</p>${tabVog(vog("curta"))}
        <p><b>Longas:</b></p>${tabVog(vog("longa"))}
        <p><b>Ditongos:</b></p>${tabVog(vog("ditongo"))}
        ${F.demo("Regra 2: as pistas de vogal longa e de vogal curta", R`<p><b>Pistas de longa.</b> (i) ${de("ie", 16)}: ${fonte("longa_ie")} (ii) Vogal + h mudo: ${fonte("longa_h")} (iii) Vogal dobrada: ${fonte("longa_dobrada")} (iv) ß em seguida (regra 1).</p>
          <p><b>Pista de curta.</b> ${fonte("curta_dupla")} Duas consoantes não se dobram do jeito comum: ${fonte("curta_ck_tz")} E a consoante dobrada não se pronuncia duas vezes: ${fonte("dupla_som")}</p>
          <p><b>Medindo no banco.</b> ${["ie", "h", "dobrada", "dupla"].map((id) => `${Z.regra(id).nome}: ${Z.placar(id).ok} de ${Z.placar(id).n}`).join("; ")}. Exemplos: ${[comRegra("ie")[0], comRegra("h")[0], comRegra("dobrada")[0], comRegra("dupla")[0]].filter(Boolean).map(wi).join(", ")}.</p>
          <p><b>Onde a pista é só "em geral".</b> Vogal tônica seguida de uma só consoante costuma ser longa (${Z.placar("uma").ok} de ${Z.placar("uma").n} no banco; foge ${foge("uma").map(wi).join(", ") || "nenhuma"}); seguida de duas consoantes diferentes costuma ser curta (${Z.placar("duas").ok} de ${Z.placar("duas").n}; fogem ${foge("duas").map(wi).join(", ") || "nenhuma"}). A fonte cita justamente ${de("Mond", 16)} como palavra de vogal longa antes de duas consoantes.</p>`)}
        ${F.caixa("pegadinha", R`<p>${de("ei", 16)} e ${de("ie", 16)} são o par mais trocado por quem começa. ${de("ei", 16)} é o ditongo [aɪ]: ${wi(comRegra("ei")[0])}. ${de("ie", 16)} é um i longo, [iː]: ${wi(comRegra("ie")[0])}. E ${de("eu", 16)} não soa "eu": é [ɔʏ], como em ${wi(comRegra("eu")[0])}; ${de("äu", 16)} tem o mesmo som.</p>`)}
        <p>Palavrinhas muito comuns fogem das pistas, e a fonte lista algumas: ${fonte("monossilabo")}</p>
        <div id="lab-longa"></div>`),

      F.secao("consoantes", "As consoantes que enganam", R`
        <p>Na tabela de consoantes da fonte, a maior parte das letras tem o som que o próprio símbolo fonético mostra: ${["f", "k", "l", "m", "n", "p", "t"].map((g) => `${g} ${som(g)}`).join(", ")}. As que surpreendem cabem numa tabela (linhas da mesma tabela):</p>
        ${tabCons(["w", "v", "z", "tz", "s", "sch", "ss", "ß", "j", "qu", "ch", "h", "ph"])}
        <p>Em palavras: ${fonte("t_w")} ${fonte("t_z")} ${fonte("t_v")} ${fonte("t_st_sp")}</p>
        ${F.fig(figCh, "Os dois sons do ch. O que decide é a letra de antes.")}
        <p>O <b>ch</b> tem dois sons. ${fonte("ich_ach")} Depois de a, o, u (e au) é ${som("ch", "after ⟨a, o, u⟩")}, velar (feito no véu do palato, atrás); a fonte compara, em inglês, com <q lang="en">${(DE.SONS.find((s) => s.ipa === "x") || { en: "" }).en}</q>. Nos outros casos é ${som("ch", "after other vowels or consonants")}, palatal (feito mais à frente, no palato duro). No banco: ${ACH.slice(0, 4).map(wi).join(", ")} de um lado; ${ICH.slice(0, 4).map(wi).join(", ")} do outro. ${fonte("chen")} Exemplo: ${wi("Mädchen")}.</p>
        ${F.demo("Regra 3: no fim da palavra, b, d, g soam p, t, k", R`<p><b>Afirmação.</b> As letras b, d e g, no fim da sílaba, pronunciam-se sem voz: ${som("b", "syllable final")}, ${som("d", "syllable final")}, ${som("g", "syllable final")} (três linhas da tabela da fonte, com o contexto <q lang="en">syllable final</q>).</p>
          <p><b>Com números primeiro.</b> No banco há ${Z.placar("final").n} palavras que terminam em b, d ou g (fora -ng e -ig): ${FINAL.map(wi).join(", ")}. A transcrição termina em [p], [t] ou [k] em ${Z.placar("final").ok} delas.</p>
          <p><b>O que isso muda.</b> A letra continua a mesma na escrita. Pela mesma tabela, fora do fim da sílaba ela tem o som comum (${som("g", "otherwise")}): é o caso do g no plural ${de(P["Tag"].pl[0], 16)}, em que ele abre a segunda sílaba. E a fonte avisa que isso não vale em toda parte: ${fonte("final_sul")}. Dois casos à parte na mesma tabela: o final ${de("-ig", 16)} soa ${som("g", "when part of word-final -⟨ig⟩")}, e ${de("ng", 16)} é um som só, ${som("ng", "usually")}.</p>`)}
        <p><b>r e as terminações fracas.</b> A tabela da fonte dá para o r do alemão padrão: ${som("r", "Standard German")}. Por isso ${wi("Uhr")} e ${wi("Bier")} terminam numa vogal, e a terminação ${de("-er", 16)} soa [ɐ]: ${wi("Vater")}, ${wi("Wasser")}. O e final átono é [ə]: ${wi("Schule")}.</p>
        <p><b>Letras raras.</b> ${fonte("t_c")} ${fonte("t_qu")} é a única sequência com q: ${wi("Quelle")}. E em termos técnicos a grafia estrangeira fica: ${fonte("t_ph_y")} (${wi("Physik")}).</p>
        ${F.caixa("olimpiada", R`<p>Num texto de física em alemão, as palavras são compridas, mas se leem pelas mesmas regras: ${["Geschwindigkeit", "Gleichung", "Wissenschaft", "Kraft"].filter((w) => P[w]).map(wip).join("; ")}. Meta deste tema: ler essas em voz alta, sem tropeçar no sch, no w e no ei. A cobrança é indireta: quem ainda soletra gasta com a leitura o tempo que devia gastar com o problema.</p>`)}`),

      F.secao("laboratorio2", "Laboratório: as regras contra o dicionário", R`<p>Uma regra de leitura só vale o quanto acerta. Aqui cada regra deste tema é comparada, palavra por palavra, com a pronúncia que o dicionário dá. O placar é calculado agora, no seu navegador; clique numa linha para ver quais palavras confirmam a regra e quais fogem dela.</p><div id="lab-regras"></div>
        <p>Agora ao contrário: uma palavra por vez. Leia em voz alta, decida onde há vogal longa e só então peça a pronúncia.</p><div id="lab-leitura"></div>`),

      F.secao("maiusculas", "Maiúsculas, palavras coladas e ordem alfabética", R`
        <p><b>Maiúsculas.</b> ${fonte("maiuscula")} No meio da frase, ${de("das Haus")} leva maiúscula e ${de("schön")} não. O próximo tema ${F.ret("alemao/DG02")} volta a isso.</p>
        <p><b>Palavras coladas.</b> ${fonte("compostos")} Lê-se cada parte pelas regras de sempre, como se fossem palavras separadas.</p>
        <p><b>Ordem alfabética.</b> Há mais de um jeito; o dos dicionários, segundo a fonte, é tratar a vogal com trema como a vogal de base: ${fonte("ordem_dic")} E o ß: ${fonte("ordem_eszett")}</p>
        ${F.caixa("ponte", R`<p>Na fonologia, [ç] e [x] são tratados como duas realizações de um fonema só. A fonte: ${fonte("ich_ach_dist")} E diz onde cada uma aparece: ${fonte("ich_ach_onde")}). Como as duas nunca disputam o mesmo lugar, a escrita usa o mesmo ch para ambas. O ensurdecimento de b, d, g no fim da sílaba é do mesmo tipo: a escrita guarda a forma da palavra, e a pronúncia segue a posição.</p>`)}`),

      F.secao("treino", "Treino: escrever e parear", R`
        <p>Reconhecer é diferente de <b>produzir</b>. No primeiro treino você escreve: comece em "copiar a palavra" (para achar ä, ö, ü e ß), passe para "a partir do sentido" e, se o navegador tiver voz alemã, termine em "a partir do som". As maiúsculas contam.</p><div id="lab-digita"></div>
        <p>No segundo, ligue seis palavras aos sentidos. Os substantivos aparecem com o artigo (der, die, das), para o gênero ir entrando junto.</p><div id="lab-pares"></div>
        ${F.caixa("fisico", R`<p>Alguns minutos por dia, e meça: o placar de cada treino é a sua medida. Compare só com você mesmo, de um dia para o outro. O placar é só da sessão; vocabulário para guardar vai para o Anki.</p>`, "Pense como quem treina")}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O tema em ramos. Os exemplos são palavras do banco; os sons entre colchetes são os das tabelas da fonte.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-alfabeto"); e.outerHTML = F.lab("As 30 letras: clique e conheça", "lab-alfabeto"); SIM.deAlfabeto(document.getElementById("lab-alfabeto"), F);
    e = document.getElementById("lab-voz"); e.outerHTML = F.lab("Voz alemã: escolha e ajuste", "lab-voz"); SIM.deVozLab(document.getElementById("lab-voz"), F);
    e = document.getElementById("lab-semtrema"); e.outerHTML = F.lab("Sem trema e sem ß: ae, oe, ue, ss", "lab-semtrema"); SIM.deSemTrema(document.getElementById("lab-semtrema"), F);
    e = document.getElementById("lab-longa"); e.outerHTML = F.lab("Vogal longa ou curta?", "lab-longa"); SIM.deLongaCurta(document.getElementById("lab-longa"), F);
    e = document.getElementById("lab-regras"); e.outerHTML = F.lab("As regras de leitura contra o dicionário", "lab-regras"); SIM.deRegras(document.getElementById("lab-regras"), F);
    e = document.getElementById("lab-leitura"); e.outerHTML = F.lab("Do escrito ao som: leia antes de ver", "lab-leitura"); SIM.deLeitura(document.getElementById("lab-leitura"), F);
    e = document.getElementById("lab-digita"); e.outerHTML = F.lab("Escreva em alemão", "lab-digita"); SIM.deDigita(document.getElementById("lab-digita"), F);
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Jogo de pares: palavra e sentido", "lab-pares"); SIM.dePares(document.getElementById("lab-pares"), F);
  },
});
