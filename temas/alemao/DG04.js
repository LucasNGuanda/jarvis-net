/* Alemão DG04 · Nominativo e acusativo.
   Nada de memória. O que cada caso faz vem da Wikipedia em inglês: "Nominative case" (sujeito; predicativo nas frases com verbo de ligação),
   "Accusative case", seção German (objeto direto; só o masculino muda, e termina em -en; "Ich habe einen Hund"; preposições; expressão de tempo),
   "Grammatical case" (tabela dos casos e as doze linhas de exemplo em alemão com Seemann, Frau e Buch), "German declension" (a ordem solta:
   "Ein Mann isst einen Apfel" / "Einen Apfel isst ein Mann"; "Den sehe ich"), "German nouns" (o que acontece com o substantivo: femininos não
   mudam; masculinos fracos ganham -(e)n) e "German pronouns" ("Ich rufe den Hund" / "Ich rufe ihn"). A tabela de pronomes pessoais é a do verbete
   "ich" do Wiktionary em inglês; as outras frases são exemplos de verbetes do Wiktionary. Tudo passa por tools/alemao/dadosD.json e chega por
   SIM.DE.CASOS (GERADO). O papel de cada pedaço das 29 frases foi marcado pelo site e o gerador só grava se cada marca bater com as tabelas
   (artigo, pronome, substantivo). A tradução para o português é do site.
   Medido na hora, contra as tabelas do dicionário (no dia da escrita, 05/12/2026): as 12 palavras do tipo de der e de ein só mudam, do nominativo
   para o acusativo, na coluna do masculino, e todas terminam em -en; dos 340 substantivos com tabela, mudam no acusativo singular 19 de 135
   masculinos, 0 de 102 femininos e 0 de 103 neutros; a regra de letras "masculino em -e, -and, -ant, -ent, -ist muda" acerta 122 de 135
   (avisa 14 dos 19 que mudam e dá 8 alarmes falsos); nos pronomes pessoais, 5 das 9 colunas mudam no acusativo.
   Artigo + substantivo fora das frases da fonte é combinação MONTADA PELO SITE com as duas tabelas; as frases do chefão montadas sobre o molde
   "… isst …" também, e o texto diz isso. O dativo e o genitivo ficam para DG05 e DG06; as preposições, para DG14.
   node tests/tlabsDE.js DG04 refaz as contas por outro caminho. */
F.registrar("alemao/DG04", {
  retoma: ["DG03"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, C = DE.CASOS, P = (w) => Z.pal(w);
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const dd = (w, t = 16) => de(Z.derDieDas(w), t), GN = Z.GEN, CN = Z.casoNome, COLN = Z.COLS.map((c) => c[1]), Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const sg = (id, w, caso, num) => Z.sintagma(id, w, caso, num || "sg");
    const FR = C.frases, fr = (t) => FR.find((x) => x.f === t), fm = (f, t) => Z.fraseMarcada(typeof f === "string" ? fr(f) : f, t || 18);
    const ped = (f, papel) => f.p.find((x) => x.papel === papel);
    const NC = Z.nomesCaso(), um = (w, k) => Z.formaCaso(w, k, "sg").todas.length === 1;
    const LIMPOS = NC.filter((w) => um(w, "nom") && um(w, "acc")), porG = (g) => LIMPOS.filter((w) => P(w).g === g), FIXOS = LIMPOS.filter((w) => !Z.mudaNome(w, "acc", "sg"));
    const pm = Z.placarMuda("acc", "sg"), pf = Z.placarFraco(), pda = Z.placarDetAcc(), T = Z.pronTab(), mudaP = Z.pronMuda("acc"), igualP = T.cols.map((c, i) => i).filter((i) => !mudaP.includes(i));
    const FRACOS = pf.mudam.filter((w) => um(w, "acc") && Z.formaCaso(w, "acc", "sg").f.startsWith(w));
    const pronG = { m: 2, f: 3, n: 4 };

    /* tabela desenhada do artigo: quatro casos por quatro colunas; marca = casas destacadas */
    const figTab = (t, titulo, marca) => { const X = [150, 250, 350, 450], Y = [62, 92, 122, 152];
      return D.svg(560, 180, `<text x="280" y="22" text-anchor="middle" style="font:700 15px Inter,system-ui,sans-serif;fill:var(--ink)">${titulo}</text>` +
        COLN.map((c, i) => `<text x="${X[i]}" y="42" text-anchor="middle" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${c}</text>`).join("") +
        Z.CASOS.map(([k, nome], j) => `<text x="88" y="${Y[j] + 5}" text-anchor="end" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${nome}</text>` + [0, 1, 2, 3].map((i) => { const f = t[k][i], m = marca && marca(k, i, f), apag = k === "dat" || k === "gen";
          return `<rect x="${X[i] - 44}" y="${Y[j] - 13}" width="88" height="26" rx="6" style="fill:var(--card2);stroke:${m ? "var(--warn)" : "var(--line)"};stroke-width:${m ? 1.8 : 1}"/><text x="${X[i]}" y="${Y[j] + 6}" text-anchor="middle" style="font:700 16px Inter,system-ui,sans-serif;fill:${f === null || apag ? "var(--ink3)" : m ? "var(--warn)" : "var(--ink)"}">${f === null ? "—" : f}</text>`; }).join("")).join("")); };
    const figDer = figTab(DE.DET.der.t, "der: do nominativo ao acusativo só muda uma casa", (k, i) => k === "acc" && i === 0);
    const figEin = figTab(DE.DET.ein.t, "ein: a mesma casa", (k, i) => k === "acc" && i === 0);
    /* frase desenhada com os pedaços sublinhados e o papel escrito embaixo */
    const figFrase = (f) => { const ws = Z.palavrasDe(f), tam = 24, cw = (c) => ("mwMW".includes(c) ? 0.92 : "iljI.,!".includes(c) ? 0.32 : "tfr".includes(c) ? 0.42 : c !== c.toLowerCase() ? 0.72 : 0.61), lw = (s) => [...s].reduce((t, c) => t + cw(c), 0) * tam + 14; let x = 0; const pos = ws.map((w) => { const a = x; x += lw(w.t); return a; }), tot = x, x0 = (720 - tot) / 2;
      const grupos = f.p.map((p, pi) => { const ks = ws.map((w, k) => (w.pi === pi ? k : -1)).filter((k) => k >= 0), a = x0 + pos[ks[0]], b = x0 + pos[ks[ks.length - 1]] + lw(ws[ks[ks.length - 1]].t) - 14; return `<line x1="${a}" x2="${b}" y1="58" y2="58" style="stroke:${Z.COR_PAPEL[p.papel]};stroke-width:3"/><text x="${(a + b) / 2}" y="80" text-anchor="middle" style="font:600 13px Inter,system-ui,sans-serif;fill:${Z.COR_PAPEL[p.papel]}">${Z.PAPEL[p.papel][0]}</text><text x="${(a + b) / 2}" y="97" text-anchor="middle" style="font:500 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${CN(p.caso)}</text>`; }).join("");
      return D.svg(720, 108, ws.map((w, k) => `<text x="${x0 + pos[k]}" y="46" style="font:700 ${tam}px Inter,system-ui,sans-serif;fill:var(--ink)">${w.t.replace(/&/g, "&amp;")}</text>`).join("") + grupos); };
    const tabPapeis = `<table class="tb"><thead><tr><th>caso</th><th>o que indica (fonte)</th><th>em português</th><th>pergunta (fonte)</th><th>em português</th></tr></thead><tbody>${Z.CASOS.map(([k, nome]) => `<tr><th style="text-align:left">${nome}</th><td lang="en">${C.papeis[k].en}</td><td>${C.papeis[k].pt}</td><td lang="en">${C.papeis[k].perguntaEn}</td><td>${C.papeis[k].perguntaPt}</td></tr>`).join("")}</tbody></table>`;
    const exLinha = (lema) => C.ex.filter((e) => e.lema === lema && (e.caso === "nom" || e.caso === "acc"));
    const tabEx = `<table class="tb"><thead><tr><th>forma</th><th>caso</th><th>papel (fonte)</th><th>frase da fonte</th><th>tradução do site</th></tr></thead><tbody>${["Seemann", "Frau", "Buch"].flatMap(exLinha).map((e) => `<tr><td>${de(e.art + " " + e.nome, 16)}</td><td>${CN(e.caso)}</td><td lang="en">${e.papel}</td><td>${de(e.f, 16)}</td><td>${e.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabNomes = `<table class="tb" style="text-align:center"><thead><tr><th>nominativo</th><th>acusativo</th><th>dativo</th><th>genitivo</th></tr></thead><tbody>${C.nomes.filter((e) => e.num === "sg").map((e) => `<tr>${["nom", "acc", "dat", "gen"].map((k) => `<td lang="de" style="${k === "acc" && e.acc[1] !== e.nom[1] ? "color:var(--warn);font-weight:700" : k === "dat" || k === "gen" ? "color:var(--ink3)" : ""}">${e[k][0]} ${e[k][1]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabPron = `<table class="tb" style="text-align:center"><thead><tr><th></th>${T.cols.map((c) => `<th style="font-weight:500;font-size:12px">${c[1]}</th>`).join("")}</tr></thead><tbody>${["nom", "acc"].map((k) => `<tr><th style="text-align:left">${CN(k)}</th>${T.cols.map((c, i) => `<td lang="de" style="${k === "acc" && mudaP.includes(i) ? "color:var(--warn);font-weight:700" : ""}">${T[k][i]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabDets = `<table class="tb" style="text-align:center"><thead><tr><th>palavra</th><th>nominativo masculino</th><th>acusativo masculino</th><th>colunas que mudam</th></tr></thead><tbody>${pda.ids.map((id) => `<tr><td>${de(id, 16)}</td><td lang="de">${Z.detForma(id, "nom", 0)}</td><td lang="de" style="color:var(--warn);font-weight:700">${Z.detForma(id, "acc", 0)}</td><td>${Z.detMuda(id, "acc").map((i) => COLN[i]).join(", ")}</td></tr>`).join("")}</tbody></table>`;

    const mapa = SIM.ruMapaSvg({ centro: "Nom. e acus.", sub: "quem faz · quem recebe", ramos: [
      { nome: "nominativo", sub: "", folhas: [{ rot: "papel", forma: "sujeito" }, { rot: "depois de sein", forma: "predicativo" }, { rot: "dicionário", forma: "forma citada" }] },
      { nome: "acusativo", sub: "", folhas: [{ rot: "papel", forma: "objeto direto" }, { rot: "tempo", forma: "diesen Abend" }, { rot: "sempre", forma: "für, ohne, um…" }] },
      { nome: "masculino", sub: "muda", folhas: [{ rot: "o", forma: "der → den" }, { rot: "um", forma: "ein → einen" }, { rot: "nenhum", forma: "kein → keinen" }, { rot: "este", forma: "dieser → diesen" }] },
      { nome: "f., n., plural", sub: "não mudam", folhas: [{ rot: "feminino", forma: "die = die" }, { rot: "neutro", forma: "das = das" }, { rot: "plural", forma: "die = die" }, { rot: "uma", forma: "eine = eine" }] },
      { nome: "pronomes", sub: "", folhas: [{ rot: "eu", forma: "ich → mich" }, { rot: "tu", forma: "du → dich" }, { rot: "ele", forma: "er → ihn" }, { rot: "nós", forma: "wir → uns" }, { rot: "vocês", forma: "ihr → euch" }] },
      { nome: "substantivo", sub: "poucos mudam", folhas: [{ rot: "menino", forma: "Junge → Jungen" }, { rot: "leão", forma: "Löwe → Löwen" }, { rot: "senhor", forma: "Herr → Herrn" }, { rot: "nome", forma: "Name → Namen" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const DOIS = FR.filter((f) => ped(f, "suj") && ped(f, "obj")), INV = FR.filter((f) => f.p[0].papel !== "suj");
    const passoPed = (x) => `${de(x.t, 16)}: ${Z.pedacoTxt(x)}`;
    const exemplos = F.exemplo({
      titulo: "Do caso ao papel, passo a passo",
      casos: [
        { nome: "Fácil: achar o sujeito e o objeto", gerar: (p) => { const f = p ? fr("Die Polizei erwischte den Taschendieb auf frischer Tat.") : F.escolha(DOIS), s = ped(f, "suj"), o = ped(f, "obj");
          return { enun: R`<p>Na frase ${de(f.f, 17)} (frase da fonte), quem é o sujeito e quem é o objeto direto?</p>`, fig: cart(f.f, "quem faz? quem recebe?"),
            passos: [R`<p>(i) Procure os pedaços com artigo ou pronome e olhe a forma de cada um nas tabelas.</p>`, R`<p>(ii) ${Mai(passoPed(s))}. Nominativo: é o <b>sujeito</b>.</p>`, R`<p>(iii) ${Mai(passoPed(o))}. Acusativo: é o <b>objeto direto</b>.</p>`, R`<p>(iv) A frase marcada: ${fm(f)}. Tradução do site: ${f.pt}</p>`], resp: `sujeito: ${s.t}; objeto direto: ${o.t}` }; } },
        { nome: "Médio: pôr um substantivo no acusativo", gerar: (p) => { const w = p ? "Hund" : F.escolha(FIXOS), id = p ? "ein" : F.escolha(["ein", "kein", "der", "mein"]), a = sg(id, w, "nom"), b = sg(id, w, "acc"), g = P(w).g;
          return { enun: R`<p>${de(a.txt, 17)} (${P(w).pt}) está no nominativo. Como fica como objeto direto, depois de ${de("Ich habe", 16)} ("eu tenho")? A combinação é montada pelo site com as tabelas.</p>`, fig: cart("Ich habe … " + w, "nominativo: " + a.txt),
            passos: [R`<p>(i) Objeto direto pede o <b>acusativo</b>.</p>`, R`<p>(ii) O gênero: ${dd(w)} é <b>${GN[g]}</b>.</p>`, g === "m" ? R`<p>(iii) No masculino a palavra da frente muda e termina em -en: ${de(a.det, 16)} → <b>${de(b.det, 17)}</b>.</p>` : R`<p>(iii) No ${GN[g]} a palavra da frente <b>não muda</b>: continua ${de(b.det, 17)}. A fonte: ${fonte("cs_acc_nao_muda")}</p>`, R`<p>(iv) O substantivo, na tabela do dicionário, fica ${de(b.nome, 16)} (igual ao nominativo). Resposta: <b>${de("Ich habe " + b.txt)}</b>.</p>`], resp: b.txt }; } },
        { nome: "Difícil: a frase que começa pelo que não é sujeito", gerar: (p) => { const f = p ? fr("Einen Apfel isst ein Mann") : F.escolha(INV), a = f.p[0], s = ped(f, "suj");
          return { enun: R`<p>A frase ${de(f.f, 17)} (frase da fonte) não começa pelo sujeito. Como se descobre quem faz a ação?</p>`, fig: cart(f.f, "o primeiro pedaço é o sujeito?"),
            passos: [R`<p>(i) Não confie na ordem. A fonte: ${fonte("cs_ordem_livre")}</p>`, R`<p>(ii) O primeiro pedaço: ${passoPed(a)}. É acusativo, então <b>não</b> é o sujeito: é ${a.papel === "tempo" ? "uma expressão de tempo" : "o objeto direto"}.</p>`, R`<p>(iii) O pedaço no nominativo: ${passoPed(s)}. É o <b>sujeito</b>.</p>`, R`<p>(iv) A frase marcada: ${fm(f)}. Tradução do site: ${f.pt}</p>`], resp: `sujeito: ${s.t}` }; } },
      ],
    });

    /* ---- exercícios ---- */
    const limpaT = (t) => t.replace(/[.,?!]$/, "");
    /* alternativas = os pedaços marcados e as outras palavras da frase */
    const altsPed = (f, papel, p) => { const certa = ped(f, papel).t, ws = Z.palavrasDe(f), outras = f.p.filter((x) => x.papel !== papel).map((x) => x.t).concat(ws.filter((w) => w.pi < 0).map((w) => limpaT(w.t)));
      const o = [...new Set(outras)].filter((x) => x.toLowerCase() !== certa.toLowerCase()).slice(0, 4), a = Z.emb([certa].concat(o), p ? Z.rng(certa.length + f.f.length) : Math.random); return { alts: a, certa: "ABCDE"[a.indexOf(certa)], resp: certa }; };
    const altsLac = (x, p) => { const op = Z.opcoesLacuna(x), a = Z.emb(op.ops, p ? Z.rng(op.certa.length + 3) : Math.random); return { alts: a, certa: "ABCDE"[a.indexOf(op.certa)], resp: op.certa }; };
    const comLac = (f, x) => f.f.slice(0, x.i) + "____" + f.f.slice(x.i + x.t.split(" ")[0].length);
    const OBJ = FR.filter((f) => ped(f, "obj")), PRED_M = FR.filter((f) => ped(f, "pred") && ped(f, "pred").g === "m"), OBJ_M = FR.filter((f) => ped(f, "obj") && ped(f, "obj").tipo === "det" && ped(f, "obj").g === "m");
    const PRON_FN = FR.filter((f) => ped(f, "suj") && ped(f, "suj").tipo === "pron" && ped(f, "suj").cols.every((i) => mudaP.includes(i)) && ped(f, "obj") && ped(f, "obj").tipo === "det" && ped(f, "obj").g !== "m");
    const PAPEL_ALT = ["Nominativo: é o sujeito.", "Nominativo: é predicativo, depois do verbo sein.", "Acusativo: é o objeto direto.", "Acusativo: é uma expressão de tempo."], PAPEL_I = { suj: 0, pred: 1, obj: 2, tempo: 3 };
    const amostra = (pool, n, fixo, p) => { if (p) return fixo.slice(); const o = []; while (o.length < n) { const w = F.escolha(pool); if (!o.includes(w)) o.push(w); } return o; };
    const PREPS = C.prepAcc.concat(C.prepDuas);
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const f = p ? fr("Ich habe einen Hund.") : F.escolha(OBJ), a = altsPed(f, "obj", p);
        return { enun: R`<p>Na frase ${de(f.f, 17)}, qual é o <b>objeto direto</b>?</p>`, fig: cart(f.f, "quem ou o que recebe a ação?"), ...a, dicas: [R`<p>O objeto direto está no acusativo.</p>`, R`<p>Procure a forma que só o acusativo tem (den, einen, keinen, ihn…) ou, se não houver, descarte o pedaço que está no nominativo.</p>`], sol: R`<p>${fm(f)}. ${Mai(passoPed(ped(f, "obj")))}. Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = p ? fr("Das ist kein Bett.") : F.escolha(FR), x = p ? f.p[1] : F.escolha(f.p);
        return { enun: R`<p>Na frase ${de(f.f, 17)}, em que caso está ${de(x.t, 17)}, e por quê?</p>`, fig: cart(f.f, "o pedaço: " + x.t), alts: PAPEL_ALT, certa: "ABCD"[PAPEL_I[x.papel]], resp: PAPEL_ALT[PAPEL_I[x.papel]], dicas: [R`<p>Qual é o verbo? Depois de sein ("ser"), o que se diz do sujeito fica no mesmo caso que ele.</p>`, R`<p>Olhe a forma: ${Z.pedacoTxt(x)}.</p>`], sol: R`<p>${fm(f)}. ${Mai(passoPed(x))}. É o ${Z.PAPEL[x.papel][0]} (${Z.PAPEL[x.papel][1]}). Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = p ? "Tisch" : F.escolha(porG("m").filter((x) => FIXOS.includes(x))), s = sg("der", w, "acc");
        return { enun: R`<p>Escreva ${dd(w)} (${P(w).pt}) no <b>acusativo</b> singular, com o artigo definido. As maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w), "masculino · nominativo"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>No masculino, o artigo muda no acusativo.</p>`, R`<p>Termina em -en.</p>`], sol: R`<p>Acusativo masculino do artigo definido: ${de("den", 16)}. O substantivo, pelo dicionário, não muda. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const w = p ? "Lampe" : F.escolha(FIXOS), id = p ? "ein" : F.escolha(["ein", "kein", "mein"]), a = sg(id, w, "nom"), s = sg(id, w, "acc"), g = P(w).g;
        return { enun: R`<p>${de(a.txt, 17)} (${P(w).pt}; ${dd(w)}) está no nominativo. Escreva as duas palavras no <b>acusativo</b>. As maiúsculas contam.</p>`, fig: cart(a.txt, GN[g] + " · nominativo"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "duas palavras" }, resp: s.txt, dicas: [R`<p>Primeiro o gênero: é ${GN[g]}.</p>`, R`<p>Só o masculino muda no acusativo.</p>`], sol: R`<p>${Mai(GN[g])}: ${g === "m" ? `a palavra da frente ganha -en, ${de(s.det, 16)}` : `nada muda (${fonte("cs_acc_nao_muda")})`}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const ws = amostra(FIXOS, 6, ["Tisch", "Lampe", "Buch", "Hund", "Frau", "Kind"], p), v = ws.filter((w) => P(w).g === "m").length;
        return { enun: R`<p>Seis substantivos com o artigo definido, no nominativo: ${ws.map((w) => dd(w)).join(", ")}. Em quantos deles o <b>artigo</b> fica diferente no acusativo singular?</p>`, fig: cart(ws.join(" · "), "em quantos o artigo muda?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(ws.map((w) => P(w).g))} if x == "m"])`, dicas: [R`<p>Compare a linha do nominativo com a do acusativo na tabela do artigo.</p>`, R`<p>Só a coluna do masculino muda: conte os que levam der.</p>`], sol: R`<p>Muda só nos masculinos: ${ws.filter((w) => P(w).g === "m").map((w) => de(sg("der", w, "acc").txt, 16)).join(", ") || "nenhum desta lista"}. Nos outros o artigo fica igual.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const i = p ? 0 : F.escolha(mudaP), certa = T.acc[i], a5 = SIM.alt5(certa + ".", [T.nom[i], T.dat[i], ...mudaP.map((j) => T.acc[j]), ...mudaP.map((j) => T.dat[j])].filter((x) => x !== certa).map((x) => x + "."), p);
        return { enun: R`<p>Qual é o acusativo do pronome ${de(T.nom[i], 17)} (${T.cols[i][1]})?</p>`, fig: cart(T.nom[i] + "  →  ?", "pronome pessoal · acusativo"), ...a5, resp: certa, dicas: [R`<p>É a forma que aparece como objeto direto: "ele vê …".</p>`, R`<p>A linha do acusativo: ${T.acc.join(", ")}.</p>`], sol: R`<p>Na tabela do dicionário, ${de(T.nom[i], 16)} → <b>${de(certa)}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const i = p ? 4 : F.escolha([3, 4]), rot = (j) => `${T.nom[j]} (${T.cols[j][1]}).`, a5 = SIM.alt5(rot(i), mudaP.map(rot), p);
        return { enun: R`<p>Qual destes pronomes tem <b>a mesma forma</b> no nominativo e no acusativo?</p>`, fig: cart("nominativo = acusativo?", "pronomes pessoais"), ...a5, resp: rot(i), dicas: [R`<p>Pense nos artigos: em que gêneros o artigo também não muda?</p>`, R`<p>Feminino, neutro e plural.</p>`], sol: R`<p>${de(T.nom[i], 16)} fica ${de(T.acc[i], 16)}. Mudam: ${mudaP.map((j) => `${T.nom[j]} → ${T.acc[j]}`).join(", ")}. Não mudam: ${igualP.map((j) => `${T.nom[j]} (${T.cols[j][1]})`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const w = p ? "Junge" : F.escolha(FRACOS), s = sg("der", w, "acc"), fim = s.nome.slice(w.length);
        return { enun: R`<p>${dd(w)} (${P(w).pt}) é um dos poucos masculinos em que o <b>substantivo</b> também muda: a tabela do dicionário acrescenta -${fim} fora do nominativo singular. Escreva o acusativo singular com o artigo definido. As maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w) + "  →  acusativo", "o artigo muda, e o substantivo também"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>Duas mudanças: o artigo e o fim do substantivo.</p>`, R`<p>O artigo é den.</p>`], sol: R`<p>${de("der", 16)} → ${de("den", 16)}, e ${de(w, 16)} → ${de(s.nome, 16)}. Fica <b>${de(s.txt)}</b>. No banco, ${pm.m.mudam.length} de ${pm.m.n} masculinos mudam assim; nenhum feminino e nenhum neutro.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Er ist ein heller Kopf.") : F.escolha(PRED_M), x = ped(f, "pred"), a = altsLac(x, p);
        return { enun: R`<p>Complete a frase da fonte: ${de(comLac(f, x), 17)} (${f.pt}) O substantivo é ${dd(x.lema)}, masculino.</p>`, fig: cart(comLac(f, x), "o verbo é sein"), ...a, dicas: [R`<p>O verbo é uma forma de sein ("ser"). O pedaço que falta diz o que o sujeito é.</p>`, R`<p>Depois de sein não há objeto direto: o caso é o mesmo do sujeito.</p>`], sol: R`<p>${fonte("cs_nom_copula")} O predicativo fica no <b>nominativo</b>: ${de(x.t.split(" ")[0], 16)}, sem -en. ${fm(f)}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const f = p ? fr("Einen Apfel isst ein Mann") : F.escolha(INV), a = altsPed(f, "suj", p);
        return { enun: R`<p>Na frase ${de(f.f, 17)}, qual é o <b>sujeito</b>?</p>`, fig: cart(f.f, "o primeiro pedaço é o sujeito?"), ...a, dicas: [R`<p>A ordem não decide: olhe a forma de cada pedaço.</p>`, R`<p>O primeiro pedaço está no acusativo.</p>`], sol: R`<p>${fm(f)}. ${Mai(passoPed(ped(f, "suj")))}. O primeiro pedaço é acusativo: ${passoPed(f.p[0])}. Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const q5 = amostra(PREPS, 5, ["für", "in", "ohne", "auf", "durch"], p), v = q5.filter((x) => C.prepAcc.includes(x)).length;
        return { enun: R`<p>A fonte lista as preposições que pedem <b>sempre</b> o acusativo: ${C.prepAcc.map((x) => de(x, 16)).join(", ")}. As outras da frase dela (${C.prepDuas.map((x) => de(x, 15)).join(", ")}) pedem acusativo ou dativo. Quantas destas cinco são das que pedem sempre o acusativo? ${q5.map((x) => de(x, 17)).join(", ")}.</p>`, fig: cart(q5.join("  ·  "), "sempre acusativo?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(q5.map((x) => (C.prepAcc.includes(x) ? 1 : 0)))} if x == 1])`, dicas: [R`<p>Compare cada uma com a primeira lista do enunciado.</p>`, R`<p>A primeira lista tem ${C.prepAcc.length} preposições.</p>`], sol: R`<p>Sempre acusativo: ${q5.filter((x) => C.prepAcc.includes(x)).map((x) => de(x, 16)).join(", ") || "nenhuma"}. Das duas possibilidades: ${q5.filter((x) => !C.prepAcc.includes(x)).map((x) => de(x, 16)).join(", ") || "nenhuma"}. As preposições têm tema próprio (${F.ret("alemao/DG14")}).</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Físico", gerar: (p) => { const f = p ? fr("Die Schüssel hat einen Sprung.") : F.escolha(OBJ_M), x = ped(f, "obj"), a = altsLac(x, p);
        return { enun: R`<p>Complete a frase da fonte: ${de(comLac(f, x), 17)} (${f.pt}) O substantivo é ${dd(x.lema)}.</p>`, fig: cart(comLac(f, x), "que forma entra?"), ...a, dicas: [R`<p>O pedaço que falta é o objeto direto.</p>`, R`<p>Acusativo masculino: termina em -en.</p>`], sol: R`<p>Objeto direto, masculino: acusativo. ${fm(f)}. ${Mai(passoPed(x))}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Ich sah die Frau") : F.escolha(PRON_FN), s = ped(f, "suj"), o = ped(f, "obj"), certa = `Pelo pronome: ${s.t} só existe no nominativo; então é o sujeito, e ${o.t} é o objeto.`;
          const a = Z.emb([certa, `Pelo artigo: a forma de ${o.t} só existe no acusativo.`, "Pela ordem: em alemão o objeto vem sempre por último.", "Pelo substantivo, que muda de forma no acusativo."], p ? Z.rng(11) : Math.random);
        return { enun: R`<p>Na frase ${de(f.f, 17)}, o objeto direto é ${de(o.t, 17)}, e ${dd(o.lema)} é ${GN[o.g]}. O que, na frase, <b>mostra</b> isso?</p>`, fig: cart(f.f, "de onde vem a certeza?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>No ${GN[o.g]}, nominativo e acusativo têm a mesma forma.</p>`, R`<p>Olhe o outro pedaço: ele tem forma só de nominativo?</p>`], sol: R`<p>${de(o.t, 16)} serve aos dois casos (no ${GN[o.g]} nada muda). Quem decide é ${de(s.t, 16)}: o acusativo dele seria ${de(T.acc[s.cols[0]], 16)}. Como o sujeito já está achado, o outro pedaço é o objeto. A ordem não é garantia: ${fonte("cs_objeto_frente")}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Físico", gerar: (p) => { const q5 = amostra(T.cols.map((c, i) => i), 5, [0, 3, 4, 5, 2], p), v = q5.filter((i) => mudaP.includes(i)).length;
        return { enun: R`<p>Cinco pronomes pessoais no nominativo: ${q5.map((i) => `${de(T.nom[i], 17)} (${T.cols[i][1]})`).join(", ")}. Quantos deles têm, no acusativo, uma forma <b>diferente</b>?</p>`, fig: cart(q5.map((i) => T.nom[i]).join("  ·  "), "quantos mudam no acusativo?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(q5.map((i) => (mudaP.includes(i) ? 1 : 0)))} if x == 1])`, dicas: [R`<p>Escreva o acusativo de cada um.</p>`, R`<p>sie, es e Sie não mudam.</p>`], sol: R`<p>${q5.map((i) => `${de(T.nom[i], 15)} → ${de(T.acc[i], 15)}`).join("; ")}. Mudam ${v}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = p ? "Tisch" : F.escolha(FIXOS), g = P(w).g, s = sg("der", w, "acc"), v = T.acc[pronG[g]];
        return { enun: R`<p>${de("Ich sah " + s.txt, 17)} ("eu vi ${P(w).pt.split(/[,;(]/)[0].trim()}"; frase montada pelo site sobre o molde da fonte, ${de("Ich sah …", 15)}). Troque ${de(s.txt, 16)} pelo pronome pessoal: ${de("Ich sah ____", 17)}. Escreva só o pronome, em minúsculas.</p>`, fig: cart("Ich sah " + s.txt, "troque o substantivo por um pronome"), txt: { v, teclado: "de", caixa: true, rot: "pronome" }, resp: v, dicas: [R`<p>O pronome segue o gênero do substantivo, não o sentido: ${dd(w)} é ${GN[g]}.</p>`, R`<p>Nominativo ${T.nom[pronG[g]]}; e o acusativo?</p>`], sol: R`<p>${dd(w)} é ${GN[g]}: o pronome é ${de(T.nom[pronG[g]], 16)}, e no acusativo <b>${de(v)}</b>. A fonte dá o caso do masculino: ${fonte("cs_pron_hund")} ${fonte("cs_pron_genero")}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const f = fr("Diesen Abend bleibe ich daheim"), certa = "É acusativo sem ser objeto direto: é uma expressão de tempo.", a = Z.emb([certa, "É o sujeito, porque vem primeiro.", "É o objeto direto do verbo.", "É nominativo, porque Abend é masculino."], p ? Z.rng(7) : Math.random);
        return { enun: R`<p>Na frase da fonte ${de(f.f, 17)} (${f.pt}), o que é ${de("diesen Abend", 17)}?</p>`, fig: cart(f.f, "diesen Abend: que papel?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>${de("diesen", 16)} é que forma de ${de("dieser", 16)}?</p>`, R`<p>O sujeito é ${de("ich", 16)}, que só existe no nominativo.</p>`], sol: R`<p>${de("diesen", 16)} é o acusativo masculino de ${de("dieser", 16)}; o sujeito é ${de("ich", 16)}. A fonte: ${fonte("cs_acc_tempo")}</p>` }; } }),
    ];

    const MA = sg("ein", "Mann", "acc"), AN = sg("ein", "Apfel", "nom"), AF = sg("ein", "Affe", "nom"), AFA = sg("ein", "Affe", "acc");
    const chefao = F.chefao({
      titulo: "Quem come quem",
      enun: R`<p>A fonte dá a frase ${de("Ein Mann isst einen Apfel", 17)} e a mesma com outra ordem, ${de("Einen Apfel isst ein Mann", 17)}. (a) Marque sujeito e objeto nas duas e diga por que o sentido não muda. (b) Usando só as tabelas, escreva a frase em que a maçã é quem come e o homem é quem é comido (o verbo fica igual). (c) Troque, na frase original, os dois substantivos por pronomes pessoais. (d) Troque ${de("Mann", 16)} por ${de("Affe", 16)} (${P("Affe").pt}): escreva a frase em que o macaco come a maçã e depois a expressão "um macaco" como objeto direto. O que acontece de novo? (e) Agora pense em ${de(sg("ein", "Frau", "nom").txt, 16)} e ${de(sg("ein", "Kind", "nom").txt, 16)} no lugar dos dois: as formas ainda dizem quem é o sujeito? (f) Quantos dos masculinos do banco se comportam como ${de("Affe", 16)}, e quanto acerta a regra das letras?</p>`,
      fig: cart("Ein Mann isst einen Apfel", "e se a ordem mudar? e se os papéis mudarem?"),
      dicas: [R`<p>(a) e (b): o que diz o papel é a forma (ein ou einen), não a posição.</p>`, R`<p>(c): os dois substantivos são masculinos; use a tabela dos pronomes.</p>`, R`<p>(d) e (f): use o laboratório "O substantivo muda? A regra das letras contra o dicionário".</p>`],
      sol: R`<p><b>(a)</b> ${fm("Ein Mann isst einen Apfel")} e ${fm("Einen Apfel isst ein Mann")}. Nas duas, ${de("ein Mann", 16)} é nominativo (sujeito) e ${de("einen Apfel", 16)} é acusativo (objeto). A fonte: ${fonte("cs_apfel")}</p>
        <p><b>(b)</b> Trocam-se os casos, não a ordem: ${de(Mai(MA.txt) + " isst " + AN.txt, 17)} (ou ${de(Mai(AN.txt) + " isst " + MA.txt, 17)}). Frase montada pelo site com as tabelas: ${de(AN.txt, 16)} no nominativo, ${de(MA.txt, 16)} no acusativo.</p>
        <p><b>(c)</b> ${de("Mann", 16)} e ${de("Apfel", 16)} são masculinos: sujeito ${de(T.nom[2], 16)}, objeto ${de(T.acc[2], 16)}. Fica ${de(Mai(T.nom[2]) + " isst " + T.acc[2] + ".", 17)} (montada pelo site). O pronome segue o gênero da palavra: ${fonte("cs_pron_genero")}</p>
        <p><b>(d)</b> ${de(Mai(AF.txt) + " isst einen Apfel", 17)} (montada pelo site). Como objeto direto: ${de(AFA.txt, 17)}. O novo: além da palavra da frente (${de("ein", 15)} → ${de("einen", 15)}), o <b>substantivo</b> muda (${de("Affe", 15)} → ${de(AFA.nome, 15)}). A fonte: ${fonte("cs_nn_n")}</p>
        <p><b>(e)</b> Não. No feminino e no neutro, nominativo e acusativo são iguais: ${de(sg("ein", "Frau", "acc").txt, 16)} e ${de(sg("ein", "Kind", "acc").txt, 16)} têm a mesma forma nos dois casos. Só pelas formas, a frase não diria quem faz a ação. As fontes deste tema não explicam como a frase se resolve aí, e o tema não inventa uma regra.</p>
        <p><b>(f)</b> Contado nas tabelas do dicionário: ${pm.m.mudam.length} de ${pm.m.n} masculinos mudam no acusativo singular (${pf.mudam.map((w) => de(w, 15)).join(", ")}). A regra das letras acerta ${pf.ok} de ${pf.n}: avisa ${pf.simMuda.length} dos que mudam, deixa escapar ${pf.naoMuda.length} (${pf.naoMuda.map((w) => de(w, 15)).join(", ")}) e dá ${pf.simNao.length} alarmes falsos (${pf.simNao.map((w) => de(w, 15)).join(", ")}).</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <div class="q">Em ${de("Einen Apfel isst ein Mann", 22)}, quem come quem?</div>
        <p>A maçã vem primeiro, mas quem come é o homem. Em alemão, o que diz quem faz e quem recebe a ação é a <b>forma</b> das palavras, não a ordem: ${de("ein Mann", 16)} está no nominativo (o caso do sujeito) e ${de("einen Apfel", 16)}, no acusativo (o caso do objeto direto). A diferença entre os dois casos é pequena, e é isso que a torna traiçoeira: no artigo, só uma coluna da tabela muda.</p></div>
        ${F.chute({ q: "\"O cachorro\" é der Hund. Em \"Eu chamo o cachorro\" (Ich rufe ... Hund), o artigo fica...", ops: ["der", "den", "dem", "des"], certa: 1, exp: "O cachorro recebe a ação: é objeto direto, e objeto direto pede acusativo. Hund é masculino, e o acusativo masculino do artigo definido é den. A fonte dá exatamente esta frase: Ich rufe den Hund." })}`),

      F.secao("laboratorio", "Laboratório: quem faz e quem recebe", R`<p>Frases copiadas das fontes. O laboratório pede um papel; clique numa palavra do pedaço que cumpre esse papel. Depois da resposta, ele mostra a frase marcada e por que cada pedaço está no caso em que está.</p><div id="lab-casofrase"></div>`),

      F.secao("papeis", "Para que servem os casos", R`
        <p>${fonte("cs_ordem")} E a consequência: ${fonte("cs_ordem_livre")}</p>
        <p>O exemplo da fonte são as duas frases da abertura: ${fonte("cs_apfel")}</p>
        ${F.fig(figFrase(fr("Ein Mann isst einen Apfel")), "A frase da fonte na ordem comum.")}
        ${F.fig(figFrase(fr("Einen Apfel isst ein Mann")), "A mesma frase com o objeto na frente: as formas não mudaram, e os papéis também não.")}
        <p>A tabela geral dos casos, como a fonte a dá (ela é sobre os casos em geral, não só sobre o alemão):</p>${tabPapeis}
        <p>E o que sobrou disso no alemão: ${fonte("cs_de_artigos")} Por isso o tema anterior (${F.ret("alemao/DG03")}) veio antes: quase sempre é o artigo que mostra o caso.</p>
        ${F.caixa("ideia", R`<p>Este tema cuida das duas primeiras linhas da tabela: <b>nominativo</b> (quem faz, ou de quem se fala) e <b>acusativo</b> (quem ou o que recebe a ação). O dativo fica para ${F.ret("alemao/DG05")} e o genitivo, para ${F.ret("alemao/DG06")}.</p>`, "O que este tema faz e o que deixa para depois")}`),

      F.secao("nominativo", "Nominativo: o sujeito (e o que vem depois de sein)", R`
        <p>${fonte("cs_nom_sujeito")} ${fonte("cs_nom_agente")} É também a forma que se procura no dicionário: ${fonte("cs_nom_dicionario")}</p>
        <p>As linhas de exemplo da fonte para o nominativo e o acusativo, com as três palavras que ela usa (uma de cada gênero):</p>${tabEx}
        ${F.formula(R`\text{der Seemann} \;\cdot\; \text{die Frau} \;\cdot\; \text{das Buch} \qquad\longrightarrow\qquad \text{den Seemann} \;\cdot\; \text{die Frau} \;\cdot\; \text{das Buch}`, "Do nominativo (sujeito) ao acusativo (objeto direto): só o masculino muda")}
        <p>Há um segundo lugar em que o nominativo aparece. ${fonte("cs_nom_copula")} Três frases das fontes com o verbo ${de("sein", 16)} ("ser"):</p>
        <ul><li>${fm("Das ist ein Auto.")}: ${fr("Das ist ein Auto.").pt}</li><li>${fm("Er ist ein heller Kopf.")}: ${fr("Er ist ein heller Kopf.").pt}</li><li>${fm("Sie ist ein ganz toller Mensch.")}: ${fr("Sie ist ein ganz toller Mensch.").pt}</li></ul>
        ${F.caixa("pegadinha", R`<p>Depois de ${de("sein", 16)} não há objeto direto: o que vem depois diz o que o sujeito <b>é</b>, e fica no nominativo. Por isso ${de("Er ist ein heller Kopf", 16)}, com ${de("ein", 16)}, e não ${de("einen", 16)}, embora ${dd("Kopf")} seja masculino e venha depois do verbo. Compare com ${fm("Ich habe einen Hund.", 16)}, em que o cachorro é objeto direto de "ter".</p>`)}`),

      F.secao("acusativo", "Acusativo: o objeto direto", R`
        <p>${fonte("cs_acc_objeto")} ${fonte("cs_acc_en")} ${fonte("cs_acc_nao_muda")}</p>
        ${F.fig(figDer, "A tabela do artigo definido (tema DG03). Em destaque, a única casa em que o acusativo difere do nominativo.")}
        ${F.fig(figEin, "No artigo indefinido é a mesma casa: ein → einen.")}
        <p>O exemplo da fonte: ${fonte("cs_acc_hund")} ${fonte("cs_acc_hund2")}</p>
        ${F.fig(figFrase(fr("Ich habe einen Hund.")), "O sujeito é o pronome ich; o cachorro, masculino, vai para o acusativo.")}
        ${F.formula(R`\text{der} \to \text{den} \qquad \text{ein} \to \text{einen} \qquad \text{kein} \to \text{keinen} \qquad \text{mein} \to \text{meinen} \qquad \text{dieser} \to \text{diesen}`, "Acusativo masculino: a palavra da frente termina em -en. Feminino, neutro e plural: igual ao nominativo")}
        ${F.demo("Fato medido: só o masculino muda, e sempre para -en", R`<p><b>Afirmação (da fonte).</b> Do nominativo para o acusativo, só as formas do masculino mudam, e todas terminam em -en.</p>
          <p><b>Com exemplos primeiro.</b> (i) ${de("der Hund", 16)} → ${de(sg("der", "Hund", "acc").txt, 16)}. (ii) ${de("eine Frau", 16)} → ${de(sg("ein", "Frau", "acc").txt, 16)}: nada muda. (iii) ${de("das Buch", 16)} → ${de(sg("der", "Buch", "acc").txt, 16)}: nada muda. (iv) ${de(sg("der", "Kind", "nom", "pl").txt, 16)} → ${de(sg("der", "Kind", "acc", "pl").txt, 16)}: nada muda.</p>
          <p><b>Medindo.</b> O site compara, nas ${pda.n} palavras com tabela (${pda.ids.join(", ")}), a linha do nominativo com a do acusativo, coluna por coluna:</p>${tabDets}
          <p><b>Resultado.</b> Em ${pda.soMasc} das ${pda.n} a única coluna que muda é a do masculino, e em ${pda.emEn} das ${pda.n} a forma do acusativo masculino termina em -en. Contado agora nas tabelas do dicionário.</p>`)}
        <div id="lab-casotroca"></div>
        ${F.caixa("fisico", R`<p>Lendo uma frase, comece pelo que é barato: procure ${de("den", 16)}, ${de("einen", 16)}, ${de("keinen", 16)}, ${de("ihn", 16)}. Achou um desses diante de um substantivo masculino no singular? Esse pedaço não é o sujeito. (Cuidado só com ${de("den", 16)}: ele também é o dativo plural, assunto do ${F.ret("alemao/DG05")}.) Se não houver nenhum, procure o que só pode ser nominativo: ${de("der", 16)} diante de masculino, ${de("ich", 16)}, ${de("du", 16)}, ${de("er", 16)}, ${de("wir", 16)}.</p>`, "Pense como quem aprende língua")}`),

      F.secao("substantivo", "E o substantivo, muda?", R`
        <p>Quase nunca. As regras da fonte para o singular: ${fonte("cs_nn_fem")} ${fonte("cs_nn_s")} Até aí, o acusativo é igual ao nominativo. A exceção: ${fonte("cs_nn_n")} E um grupo pequeno: ${fonte("cs_nn_ns")}</p>
        <p>Os exemplos que a fonte escreve por extenso (em destaque, o acusativo que difere do nominativo; o gerador conferiu cada forma com a tabela do dicionário):</p>${tabNomes}
        ${F.demo("Quantos mudam, e quanto vale a regra das letras", R`<p><b>Contando.</b> Nos ${NC.length} substantivos do banco com tabela de declinação, mudam de forma no acusativo singular: <b>${pm.m.mudam.length}</b> de ${pm.m.n} masculinos, <b>${pm.f.mudam.length}</b> de ${pm.f.n} femininos e <b>${pm.n.mudam.length}</b> de ${pm.n.n} neutros.</p>
          <p><b>Os que mudam.</b> ${pf.mudam.map((w) => `${de(w, 15)} → ${de(Z.formaCaso(w, "acc", "sg").todas.join(" ou "), 15)}`).join("; ")}.</p>
          <p><b>Uma regra de letras.</b> A frase da fonte fala de masculinos terminados em -e que nomeiam pessoas e animais, e dos terminados em -and, -ant, -ent, -ist. Tirando o sentido e ficando só com as letras ("masculino terminado em ${Z.FRACO_FINS.map((x) => "-" + x).join(", ")} muda"), a regra acerta ${pf.ok} de ${pf.n} masculinos.</p>
          <p><b>Onde erra.</b> Alarmes falsos (${pf.simNao.length}): ${pf.simNao.map((w) => de(w, 15)).join(", ")}, que terminam assim e não mudam (não são pessoas nem animais). Escapam (${pf.naoMuda.length}): ${pf.naoMuda.map((w) => de(w, 15)).join(", ")}, que são do "e alguns outros" da fonte. Conclusão: a forma certa é a do dicionário.</p>`)}
        <div id="lab-nomefraco"></div>
        ${F.caixa("pegadinha", R`<p>${dd("Herr")} (${P("Herr").pt}) é o caso mais visto: no acusativo singular o dicionário dá ${Z.formaCaso("Herr", "acc", "sg").todas.map((x) => de(x, 16)).join(" ou ")}. E ${dd("Mensch")} (${P("Mensch").pt}) vira ${de(sg("der", "Mensch", "acc").txt, 16)}: em ${fm("Sie ist ein ganz toller Mensch.", 16)} ele está sem -en porque ali é predicativo, no nominativo.</p>`)}`),

      F.secao("pronomes", "Os pronomes pessoais", R`
        <p>${fonte("cs_acc_pron")} A tabela é a do dicionário (verbete ${de("ich", 16)}); em destaque, as formas que mudam:</p>${tabPron}
        <p>Mudam ${mudaP.length} das ${T.cols.length} colunas: ${mudaP.map((i) => `${de(T.nom[i], 16)} → ${de(T.acc[i], 16)}`).join(", ")}. Ficam iguais ${igualP.map((i) => `${de(T.nom[i], 16)} (${T.cols[i][1]})`).join(", ")}: os mesmos lugares em que o artigo também não muda (feminino, neutro, plural).</p>
        <p>O exemplo da fonte: ${fonte("cs_pron_hund")} ${fonte("cs_pron_genero")} O pronome copia o gênero da palavra, não o sentido: o cachorro é ${de("er", 16)} e, como objeto, ${de("ihn", 16)}.</p>
        ${F.fig(figFrase(fr("Ich rufe ihn.")), "Dois pronomes, dois casos.")}
        <div id="lab-proncasos"></div>`),

      F.secao("ordem", "A ordem pode mudar", R`
        <p>${fonte("cs_objeto_frente")} ${fonte("cs_den_sehe")}</p>
        ${F.fig(figFrase(fr("Den sehe ich")), "O objeto na frente: den sozinho, usado como pronome.")}
        <p>Nas perguntas das fontes o sujeito também não vem primeiro: ${fm("Hast du einen Freund?")} (${fr("Hast du einen Freund?").pt}) e ${fm("Kennst du den Weg nach Schönebeck?")} (${fr("Kennst du den Weg nach Schönebeck?").pt}). A posição do verbo tem tema próprio (${F.ret("alemao/DG16")}); aqui basta não usar a ordem para achar o sujeito.</p>
        ${F.caixa("olimpiada", R`<p>Em enunciado de problema e em texto de ciências, as frases compridas costumam começar por outra coisa que não o sujeito (uma condição, um dado, uma expressão de tempo). O hábito que rende: achar o verbo conjugado, depois o nominativo, e só então o resto. Quando feminino, neutro ou plural estão nos dois lados, as formas não decidem, e o que as fontes deste tema dão para isso é pouco: fica para os temas de ordem das palavras.</p>`)}`),

      F.secao("outros", "Outros dois usos do acusativo", R`
        <p><b>Depois de certas preposições.</b> ${fonte("cs_acc_prep")} ${fonte("cs_acc_prep_lista")} As preposições têm tema próprio (${F.ret("alemao/DG14")}); aqui fica só o aviso de que um acusativo depois de ${C.prepAcc.map((x) => de(x, 15)).join(", ")} não é objeto direto.</p>
        <p><b>Expressões de tempo.</b> ${fonte("cs_acc_tempo")}</p>
        ${F.fig(figFrase(fr("Diesen Abend bleibe ich daheim")), "Acusativo que não é objeto direto: diz quando.")}
        ${F.caixa("ponte", R`<p>A fonte chama isso de marcar o papel "pela forma da palavra, e não pela ordem ou por preposições". É a mesma ideia dos casos do russo (${F.ret("russo/RG04")}) e do sânscrito (${F.ret("sanscrito/SG04")}), com uma diferença que a fonte aponta: no alemão o caso ficou quase todo no artigo, e o substantivo perdeu a maior parte das terminações.</p>`)}`),

      F.secao("treino", "Treino: completar e escrever", R`<p>Frases das fontes com uma lacuna. As opções são as formas da mesma palavra em outros casos.</p><div id="lab-casolacuna"></div>
        <p>Agora escrevendo artigo e substantivo, só no nominativo e no acusativo (o mesmo laboratório do tema dos artigos, com os casos restritos):</p><div id="lab-artescreve"></div>`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "Os dois casos, o que muda e o que não muda.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-casofrase"); e.outerHTML = F.lab("Quem faz e quem recebe", "lab-casofrase"); SIM.deCasoFrase(document.getElementById("lab-casofrase"), F);
    e = document.getElementById("lab-casotroca"); e.outerHTML = F.lab("Do nominativo ao acusativo: o que muda", "lab-casotroca"); SIM.deCasoTroca(document.getElementById("lab-casotroca"), F);
    e = document.getElementById("lab-nomefraco"); e.outerHTML = F.lab("O substantivo muda? A regra das letras contra o dicionário", "lab-nomefraco"); SIM.deNomeFraco(document.getElementById("lab-nomefraco"), F);
    e = document.getElementById("lab-proncasos"); e.outerHTML = F.lab("Pronomes pessoais: do nominativo ao acusativo", "lab-proncasos"); SIM.dePronCasos(document.getElementById("lab-proncasos"), F);
    e = document.getElementById("lab-casolacuna"); e.outerHTML = F.lab("Complete a frase: que forma entra?", "lab-casolacuna"); SIM.deCasoLacuna(document.getElementById("lab-casolacuna"), F);
    e = document.getElementById("lab-artescreve"); e.outerHTML = F.lab("Escreva o artigo e o substantivo", "lab-artescreve"); SIM.deArtEscreve(document.getElementById("lab-artescreve"), F, { casos: ["nom", "acc"] });
  },
});
