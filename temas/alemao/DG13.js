/* Alemão DG13 · Verbos modais.
   Nada de memória. Da Wikipedia em inglês, "German verbs": a lista dos seis modais com glosa (dürfen, können, mögen, müssen, sollen, wollen);
   a frase sobre a flexão irregular (no presente, as terminações do pretérito dos fortes; no passado, as dos fracos; a vogal que muda no
   singular); a tabela de presente e passado dos seis (já usada no DG11); "o verbo principal vai para o fim" com três frases de exemplo; a
   seção "Infinitives with modal verbs" (a definição, a segunda lista, com brauchen e lassen, os infinitivos compostos, e o aviso sobre
   must × müssen e "ich darf nicht"); e a frase sobre o particípio dos modais, com os dois exemplos de dürfen. De "German conjugation": as duas
   frases sobre a vogal e a terminação que falta (já usadas no DG09). Do Wiktionary em inglês: as tabelas de cada modal, as definições
   (de onde saem os sentidos e o que o verbete diz do particípio) e as frases de exemplo.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.MODS, SIM.DE.PASS.modais e as tabelas dos verbos (GERADOS). O gerador só grava
   se os seis estiverem no banco como "preterite-present", se cada sentido estiver numa definição do verbete e se cada frase marcada
   trouxer, pelas tabelas, a forma do modal da pessoa e do tempo ditos, o infinitivo no fim (ou nenhum), ou o Perfekt descrito.
   Medido na hora (números do dia da escrita no PROGRESSO.md): ich = er no presente, nos seis e no banco; a vogal no singular; du = ich + st;
   o passado com as terminações dos fracos e sem trema; o Konjunktiv II com o trema de volta; a posição do modal e do infinitivo nas frases;
   o que a tabela e as definições trazem sobre o particípio; as duas listas da página.
   O que é do site e é dito na tela: os rótulos em português dos sentidos e as traduções; a troca do modal numa frase da fonte; as frases
   de negação para as pessoas além de ich; a escolha das frases do treino "que modal?" (só as em que a tradução inglesa aponta um modal só).
   O que as fontes NÃO dão e o tema não inventa: regra para escolher entre modais de sentido vizinho (können × dürfen, müssen × sollen)
   além das definições; frequência de uso. As fontes se contradizem num ponto (modal "nunca sozinho" × exemplos do dicionário): o tema mostra.
   Fora do tema: lassen e brauchen (só citados), a ordem das palavras em geral (DG16), o Konjunktiv I (DG20).
   node tests/tlabsDE.js DG13 refaz as contas por outro caminho. */
F.registrar("alemao/DG13", {
  retoma: ["DG09", "DG11", "DG12"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, M = DE.MODS, V = (w) => Z.fv(w), SEIS = Z.mdSeis();
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const PR = Z.PRONV, Mai = (s) => s[0].toUpperCase() + s.slice(1), gl = (w) => Z.mdGlosa(w).pt;
    const FS = Z.mdFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, lac) => Z.mdFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, lac);
    const lista = (ws, t = 15) => ws.map((w) => de(w, t)).join(", ");
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 400 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const fo = (w, t, i) => Z.mdForma(w, t, i), tn = Z.mdTempoNome;
    const INF = Z.mdFrases(["inf"]), SO = Z.mdFrases(["so"]), PERF = Z.mdFrases(["perf"]), PART = Z.mdFrases(["part"]), QUIZ = Z.mdQuiz(), TROC = Z.mdTrocaveis();
    const pp = Z.placarMdPres(), pv = Z.placarMdVogal(), pt = Z.placarMdPret(), pl = Z.placarMdListas(), pf = Z.placarMdFim(), pa = Z.placarMdPart();
    const entre = (f) => { const a = Z.sepAlvo(f); return a[a.length - 1] - a[0] - 1; };
    const lac1 = (f) => { const p = f.p[0]; return `<span lang="de" style="font-size:19px;font-weight:600">${f.f.slice(0, p.i)}<span style="color:var(--materia)">____</span>${f.f.slice(p.i + p.t.length)}</span>`; };
    const lacU = (f) => { const p = f.p[f.p.length - 1]; return `<span lang="de" style="font-size:19px;font-weight:600">${f.f.slice(0, p.i)}<span style="color:var(--materia)">____</span>${f.f.slice(p.i + p.t.length)}</span>`; };
    const ge = (w) => V(w).part2.find((x) => /^ge/.test(x));

    /* ---- tabelas ---- */
    const tabGlosas = `<table class="tb"><thead><tr><th>modal</th><th>glosa da Wikipedia</th><th>tradução do site</th><th>ich (presente)</th></tr></thead><tbody>${Object.keys(M.glosas).map((w) => `<tr><th lang="de" style="font-size:17px">${w}</th><td lang="en">${M.glosas[w].en}</td><td>${M.glosas[w].pt}</td><td lang="de" style="font-weight:700">${fo(w, "pres", 0)}</td></tr>`).join("")}</tbody></table>`;
    const tabTempo = (t) => `<table class="tb" style="text-align:center"><thead><tr><th></th>${SEIS.map((w) => `<th lang="de">${w}</th>`).join("")}</tr></thead><tbody>${PR.map((p, i) => `<tr><th lang="de" style="text-align:left">${Z.PESV[i][0]}</th>${SEIS.map((w) => `<td lang="de" style="${i < 3 && t === "pres" ? "font-weight:700" : ""}">${V(w)[t][i].join(" ou ")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const linhaF = (f) => `<tr><td>${fm(f, 16)}</td><td>${f.pt}</td><td style="color:var(--ink2)">${f.fonte.replace(" (en)", "")}</td></tr>`;
    const tabFrases = (fs) => `<table class="tb"><thead><tr><th>frase da fonte</th><th>tradução do site</th><th>fonte</th></tr></thead><tbody>${fs.map(linhaF).join("")}</tbody></table>`;
    const tabSent = `<table class="tb"><thead><tr><th>modal</th><th>sentido (rótulo do site)</th><th>definição do verbete, em inglês</th></tr></thead><tbody>${SEIS.map((w) => Z.mdSent(w).map((s, j) => `<tr>${j === 0 ? `<th lang="de" rowspan="${Z.mdSent(w).length}" style="font-size:17px">${w}</th>` : ""}<td>${s.pt}</td><td lang="en" style="color:var(--ink2)">${s.en.length > 120 ? s.en.slice(0, s.en.lastIndexOf(" ", 120)) + " …" : s.en}</td></tr>`).join("")).join("")}</tbody></table>`;
    const tabNeg = `<table class="tb" style="text-align:center"><thead><tr><th>na fonte</th><th>inglês da fonte</th><th>tradução do site</th></tr></thead><tbody>${M.neg.map((x) => `<tr><td lang="de" style="font-size:17px;font-weight:700">${x.de}</td><td lang="en">${x.en}</td><td>${x.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabPart = `<table class="tb"><thead><tr><th>modal</th><th>particípio na tabela do verbete</th><th>o que a definição do verbete diz</th></tr></thead><tbody>${SEIS.map((w) => `<tr><th lang="de">${w}</th><td lang="de" style="font-weight:700">${V(w).part2.join(" ou ")}</td><td lang="en" style="color:var(--ink2)">${M.partDef[w].length ? M.partDef[w][0].match(/^\([^)]*\)/)[0] : "<span lang=\"pt\">(o verbete não fala do particípio)</span>"}</td></tr>`).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "modais", sub: "seis verbos", ramos: [
      { nome: "presente", sub: "ich = er", folhas: [{ rot: "", forma: "kann, kannst" }, { rot: "", forma: "muss, musst" }, { rot: "", forma: "will, willst" }, { rot: "", forma: "soll, sollen" }] },
      { nome: "frase", sub: "infinitivo no fim", folhas: [{ rot: "", forma: "kann … fahren" }, { rot: "", forma: "Darf ich …?" }] },
      { nome: "passado", sub: "-te, sem trema", folhas: [{ rot: "", forma: "konnte" }, { rot: "", forma: "musste" }, { rot: "K II:", forma: "könnte" }] },
      { nome: "negação", sub: "livre × proibido", folhas: [{ rot: "", forma: "muss nicht" }, { rot: "", forma: "darf nicht" }] },
      { nome: "Perfekt", sub: "duas formas", folhas: [{ rot: "", forma: "gehen dürfen" }, { rot: "só:", forma: "gedurft" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const PARES = ["dürfen", "müssen", "können"].map((w) => ({ w, a: PERF.find((f) => f.m === w && f.fonte.startsWith("Wiktionary")), b: PART.find((f) => f.m === w && f.fonte.startsWith("Wiktionary")) }));
    const exemplos = F.exemplo({
      titulo: "Da tabela à frase, e da frase ao dicionário",
      casos: [
        { nome: "Fácil: o presente de um modal", gerar: (p) => { const w = p ? "können" : F.escolha(SEIS), vg = Z.mdVogal(w);
          return { enun: R`<p>Conjugue no presente o modal ${de(w, 18)} (${gl(w)}) e diga o que ele tem de diferente de um verbo comum como ${de("machen", 16)}.</p>`, fig: cart("ich ____ · er ____", w + " · presente"),
            passos: [R`<p>(i) Singular, da tabela do verbete: ${[0, 1, 2].map((i) => de(PR[i] + " " + fo(w, "pres", i), 16)).join(", ")}.</p>`, R`<p>(ii) Plural: ${[3, 4, 5].map((i) => de(PR[i] + " " + fo(w, "pres", i), 16)).join(", ")}.</p>`, R`<p>(iii) ${de("ich", 14)} e ${de("er", 14)} têm a mesma forma, sem -e e sem -t (em ${de("machen", 14)}: ${de("ich mache", 14)}, ${de("er macht", 14)}). ${fonte("md_pres")}</p>`, R`<p>(iv) ${vg.muda ? R`A vogal do singular (${vg.sg}) não é a do plural e do infinitivo (${vg.pl}).` : R`Neste modal a vogal é a mesma em tudo (${vg.sg}): é a exceção entre os seis.`} ${fonte("md_vogal")}</p>`], resp: [0, 1, 2, 3, 4, 5].map((i) => fo(w, "pres", i)).join(", ") }; } },
        { nome: "Médio: da frase ao dicionário", gerar: (p) => { const f = p ? fr("Ich konnte der Handlung des Films nicht folgen.") : F.escolha(INF.filter((x) => x.tempo !== "sub2")), X = V(f.m);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 19)} Ache o modal, diga o tempo e a pessoa, ache o verbo que ele comanda e traduza.</p>`, fig: cart(f.p[0].t + " … ?", "quem é o outro verbo?"),
            passos: [R`<p>(i) A forma conjugada é ${de(f.p[0].t, 16)}. Na tabela de ${de(f.m, 15)}, ela é a casa de ${de(PR[f.pes], 15)} no ${tn(f.tempo)}${X[f.tempo][0][0] === X[f.tempo][2][0] && (f.pes === 0 || f.pes === 2) ? R` (a mesma de ${de(PR[2 - f.pes], 14)}: quem decide é o sujeito da frase)` : ""}.</p>`, R`<p>(ii) ${fonte("md_fim")} Então o outro verbo é a última palavra: ${de(f.v, 16)} (${Z.fvPt(f.v)}), no infinitivo.</p>`, R`<p>(iii) Entre os dois ficam ${entre(f)} palavra(s). No dicionário procura-se ${de(f.m, 15)} (${gl(f.m)}) e ${de(f.v, 15)}.</p>`, R`<p>(iv) Tradução do site: ${f.pt}</p>`], resp: `${f.p[0].t} (${f.m}) … ${f.v}` }; } },
        { nome: "Difícil: o Perfekt de um modal, com e sem outro verbo", gerar: (p) => { const P = p ? PARES[0] : F.escolha(PARES);
          return { enun: R`<p>Duas frases do mesmo verbete, as duas no Perfekt de ${de(P.w, 17)}: ${de(P.a.f, 18)} e ${de(P.b.f, 18)} Por que numa o modal aparece como ${de(P.w, 16)} e na outra como ${de(ge(P.w), 16)}?</p>`, fig: cart(P.w + " · " + ge(P.w), "qual no Perfekt?"),
            passos: [R`<p>(i) As duas têm o auxiliar ${de("haben", 15)}: ${de(P.a.p[0].t, 15)} e ${de(P.b.p[0].t, 15)}. É o auxiliar que o dicionário dá aos seis modais.</p>`, R`<p>(ii) Na primeira há outro verbo, ${de(P.a.v, 16)}, no infinitivo, e o modal vem depois dele, também no infinitivo: ${de(P.a.v + " " + P.w, 16)}. Tradução: ${P.a.pt}</p>`, R`<p>(iii) Na segunda o modal está sozinho, e leva o particípio regular, com ge-: ${de(ge(P.w), 16)}. Tradução: ${P.b.pt}</p>`, R`<p>(iv) É o que a fonte diz: ${fonte("md_part")}</p>`], resp: `com outro infinitivo: ${P.w}; sozinho: ${ge(P.w)}` }; } },
      ],
    });

    /* ---- exercícios ---- */
    const TIPO_ALT = ["Modal conjugado e infinitivo no fim.", "Modal sem outro verbo na frase.", "Perfekt: haben, um infinitivo e o modal no infinitivo.", "Perfekt: haben e o particípio do modal, com ge-."], tIdx = (f) => ["inf", "so", "perf", "part"].indexOf(f.tipo);
    const NEG_ALT = (i) => ["müssen", "dürfen", "können", "wollen"].map((w) => `${PR[i]} ${fo(w, "pres", i)} nicht`);
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const w = p ? "dürfen" : F.escolha(SEIS), a5 = SIM.alt5(w, SEIS.filter((x) => x !== w).slice(0, 4), p);
        return { enun: R`<p>A Wikipedia dá a um dos seis modais a glosa <q lang="en">${M.glosas[w].en}</q> (${gl(w)}). Qual é ele?</p>`, fig: cart("?", "que modal?"), ...a5, resp: w, dicas: [R`<p>Os seis: ${lista(SEIS, 14)}.</p>`, R`<p>Na 1ª pessoa do presente, este modal é ${de(fo(w, "pres", 0), 14)}.</p>`], sol: R`<p>É ${de(w, 17)}. As seis glosas da página: ${Object.keys(M.glosas).map((x) => `${de(x, 14)} <q lang="en">${M.glosas[x].en}</q>`).join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const w = p ? "können" : F.escolha(SEIS), i = p ? 2 : Math.floor(Math.random() * 6);
        return { enun: R`<p>Escreva o presente de ${de(w, 18)} (${gl(w)}) para ${de(PR[i], 18)}. Só o verbo.</p>`, fig: cart(PR[i] + " ____", w + " · presente"), txt: { v: V(w).pres[i], teclado: "de", rot: "o verbo" }, resp: fo(w, "pres", i), dicas: [R`<p>${de("ich", 14)} e ${de("er", 14)} têm a mesma forma, sem terminação; ${de("wir", 14)} e ${de("sie", 14)} são iguais ao infinitivo.</p>`, R`<p>A forma de ${de("ich", 14)} é ${de(fo(w, "pres", 0), 14)}.</p>`], sol: R`<p>Na tabela do verbete: ${PR.map((x, j) => de(x + " " + fo(w, "pres", j), 15)).join(", ")}. Para ${de(PR[i], 15)}: <b>${de(fo(w, "pres", i), 17)}</b>.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const f = p ? fr("Er muss der Mutter danken.") : F.escolha(INF), a = Z.sepAlvo(f), v = entre(f);
        return { enun: R`<p>Frase da fonte: ${fm(f, 19)} (${f.pt}) Quantas palavras ficam entre o modal e o infinitivo?</p>`, fig: cart(f.p[0].t + " … " + f.p[1].t, "quantas palavras no meio?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `${a[1] + 1} - ${a[0] + 1} - 1`, dicas: [R`<p>Numere as palavras e ache as duas marcadas.</p>`, R`<p>Subtraia as posições e tire 1.</p>`], sol: R`<p>${de(f.p[0].t, 15)} é a palavra ${a[0] + 1} e ${de(f.p[1].t, 15)} é a palavra ${a[1] + 1}, a última. No meio ficam ${v}. ${fonte("md_fim")}</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const f = p ? fr("Ich mag keinen Käse.") : F.escolha(amostra(INF, 2).concat(amostra(SO, 2), amostra(PERF, 2), amostra(PART, 2))), k = tIdx(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 19)} (${f.pt}) Como o modal ${de(f.m, 16)} aparece nela?</p>`, fig: cart(f.m, "como ele aparece?"), alts: TIPO_ALT, certa: "ABCD"[k], resp: TIPO_ALT[k], dicas: [R`<p>Procure primeiro uma forma de ${de("haben", 14)}: se houver, é Perfekt.</p>`, R`<p>Depois olhe a última palavra: é um infinitivo de outro verbo, o próprio modal, um particípio com ge-, ou nada disso?</p>`], sol: R`<p>${Mai(Z.mdPorque(f))}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const w = p ? "müssen" : F.escolha(SEIS), i = p ? 0 : Math.floor(Math.random() * 6);
        return { enun: R`<p>Escreva o Präteritum de ${de(w, 18)} (${gl(w)}) para ${de(PR[i], 18)}. Só o verbo.</p>`, fig: cart(PR[i] + " ____", w + " · Präteritum"), txt: { v: V(w).pret[i], teclado: "de", rot: "o verbo" }, resp: fo(w, "pret", i), dicas: [R`<p>${fonte("pa_modais")}</p>`, R`<p>No passado nenhum modal tem trema. A forma de ${de("ich", 14)} é ${de(fo(w, "pret", 0), 14)}.</p>`], sol: R`<p>Na tabela do verbete: ${PR.map((x, j) => de(x + " " + fo(w, "pret", j), 15)).join(", ")}. Para ${de(PR[i], 15)}: <b>${de(fo(w, "pret", i), 17)}</b>.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const ws = p ? ["können", "sollen", "wollen", "müssen"] : amostra(SEIS, 4), fl = ws.map((w) => (Z.mdVogal(w).muda ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Quatro modais, com as formas de ${de("ich", 15)} e de ${de("wir", 15)} no presente: ${ws.map((w) => `${de(fo(w, "pres", 0), 16)} e ${de(fo(w, "pres", 3), 16)}`).join("; ")}. Em quantos deles a vogal do singular é diferente da do plural?</p>`, fig: cart("ich · wir", "a vogal muda?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Compare só a primeira vogal de cada par (o trema conta como vogal diferente).</p>`, R`<p>Dos seis, só um não troca a vogal.</p>`], sol: R`<p>${ws.map((w) => `${de(w, 15)}: ${Z.mdVogal(w).sg} e ${Z.mdVogal(w).pl}, ${Z.mdVogal(w).muda ? "muda" : "não muda"}`).join("; ")}. São ${v}. ${fonte("md_vogal")}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const f = p ? fr("Darf ich gehen?") : F.escolha(QUIZ), certa = f.p[0].t, baixa = certa[0] !== certa[0].toLowerCase(), outras = SEIS.filter((w) => w !== f.m).map((w) => (baixa ? Mai(fo(w, f.tempo, f.pes)) : fo(w, f.tempo, f.pes))), a5 = SIM.alt5(certa, outras.slice(0, 4), p);
        return { enun: R`<p>Frase da fonte, com o modal escondido: ${lac1(f)} O dicionário a traduz por <q lang="en">${f.en}</q> Qual forma a fonte usa?</p>`, fig: cart("____ … " + f.v, "que modal?"), ...a5, resp: certa, dicas: [R`<p>Ache na tradução inglesa a palavra do modal (can, must, may, should, want).</p>`, R`<p>As glosas da Wikipedia: ${Object.keys(M.glosas).map((x) => `${de(x, 13)} <q lang="en">${M.glosas[x].en}</q>`).join("; ")}.</p>`], sol: R`<p>${fm(f, 17)} ${Mai(Z.mdPorque(f))}. Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const w = p ? "können" : F.escolha(pt.comTrema), i = p ? 5 : Math.floor(Math.random() * 6);
        return { enun: R`<p>O Präteritum de ${de(w, 18)} para ${de(PR[i], 16)} é ${de(fo(w, "pret", i), 17)}. Escreva o Konjunktiv II, a forma dos pedidos educados (${de("Könnten Sie …?", 15)}), para ${de(PR[i], 18)}. Só o verbo.</p>`, fig: cart(fo(w, "pret", i) + "  →  ?", w + " · Konjunktiv II"), txt: { v: V(w).sub2[i], teclado: "de", rot: "o verbo" }, resp: fo(w, "sub2", i), dicas: [R`<p>A terminação já é a do Präteritum.</p>`, R`<p>Falta devolver à vogal o trema do infinitivo.</p>`], sol: R`<p>${de(fo(w, "pret", i), 16)} com o trema de ${de(w, 15)}: <b>${de(fo(w, "sub2", i), 17)}</b>. Vale nos ${pt.comTrema.length} modais que têm trema no infinitivo (${lista(pt.comTrema, 14)}); em ${lista(pt.iguais, 14)} o Konjunktiv II é igual ao Präteritum.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const i = p ? 0 : Math.floor(Math.random() * 6), q = p ? "darf" : F.escolha(["muss", "darf"]), alts = NEG_ALT(i), k = q === "muss" ? 0 : 1, ord = p ? [2, 1, 0, 3] : F.embaralha ? F.embaralha([0, 1, 2, 3]) : [1, 3, 0, 2], al = ord.map((j) => alts[j]);
        return { enun: R`<p>Com o sujeito ${de(PR[i], 17)}, como se diz que algo <b>${q === "muss" ? "não é obrigatório (a pessoa não precisa)" : "é proibido (a pessoa não pode)"}</b>?</p>`, fig: cart(PR[i] + " ____ nicht", q === "muss" ? "não precisa" : "é proibido"), alts: al.map((x) => `<span lang="de">${x}</span>`), certa: "ABCD"[ord.indexOf(k)], resp: alts[k], dicas: [R`<p>${fonte("md_must")}</p>`, R`<p>Na fonte: ${M.neg.slice(1).map((x) => `${de(x.de, 14)} = <q lang="en">${x.en}</q>`).join("; ")}.</p>`], sol: R`<p><b>${de(alts[k], 17)}</b>. ${fonte("md_darf")} As frases das alternativas são montadas pelo site (pronome, forma da tabela e ${de("nicht", 14)}); as outras duas dizem "não consegue" (${de("können", 13)}) e "não quer" (${de("wollen", 13)}).</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Ich kann das Auto fahren.") : F.escolha(TROC), w2 = p ? "müssen" : F.escolha(SEIS.filter((x) => x !== f.m)), nova = fo(w2, f.tempo, f.pes), cs = V(w2)[f.tempo][f.pes].concat(V(w2)[f.tempo][f.pes].map(Mai));
        return { enun: R`<p>Frase da fonte: ${fm(f, 19)} (${f.pt}) Troque o modal por ${de(w2, 17)} (${gl(w2)}), sem mexer no resto. Escreva só a forma nova do modal.</p>`, fig: cart(f.p[0].t + "  →  ?", "trocar por " + w2), txt: { v: cs, teclado: "de", rot: "o modal" }, resp: nova, dicas: [R`<p>A pessoa e o tempo continuam os mesmos: ${de(PR[f.pes], 14)}, ${tn(f.tempo)}.</p>`, R`<p>No presente de ${de(w2, 14)}: ${[0, 1, 2].map((j) => de(PR[j] + " " + fo(w2, "pres", j), 14)).join(", ")}…</p>`], sol: R`<p>${de(w2, 15)}, ${de(PR[f.pes], 15)}, ${tn(f.tempo)}: <b>${de(nova, 17)}</b>. A frase fica ${de(Z.mdTroca(f, w2), 16)} (montada pelo site; a da fonte usa ${de(f.p[0].t, 14)}). O infinitivo ${de(f.v, 14)} continua no fim.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Ich habe gehen dürfen.") : F.escolha(PERF.concat(PART)), ops = [f.m, ge(f.m), fo(f.m, "pret", 0), fo(f.m, "pres", 0)], k = f.tipo === "perf" ? 0 : 1, ord = p ? [1, 0, 3, 2] : [3, 1, 0, 2], al = ord.map((j) => ops[j]);
        return { enun: R`<p>Frase da fonte no Perfekt, com a forma do modal ${de(f.m, 16)} escondida: ${lacU(f)} (${f.pt}) O que vai na lacuna?</p>`, fig: cart("habe … ____", f.m + " · Perfekt"), alts: al.map((x) => `<span lang="de">${x}</span>`), certa: "ABCD"[ord.indexOf(k)], resp: ops[k], dicas: [R`<p>Há outro verbo no infinitivo antes da lacuna?</p>`, R`<p>${fonte("md_part")}</p>`], sol: R`<p>${fm(f, 17)} ${Mai(Z.mdPorque(f))}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const fs = p ? ["Ich will gehen.", "Ich mag keinen Käse.", "Ja, du darfst.", "Er kann nicht lesen.", "Ich möchte Käse."].map(fr) : amostra(amostra(INF, 4).concat(amostra(SO, 4)), 5), fl = fs.map((f) => (f.tipo === "so" ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco frases das fontes: ${fs.map((f) => de(f.f, 16)).join(" ")} Em quantas o modal está sem outro verbo?</p>`, fig: cart("sozinho?", "cinco frases"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Olhe a última palavra de cada frase: é um infinitivo?</p>`, R`<p>${de("mögen", 14)} com um substantivo (gostar de algo) não pede outro verbo.</p>`], sol: R`<p>Sem outro verbo: ${fs.filter((f) => f.tipo === "so").map((f) => de(f.f, 15)).join(" ") || "nenhuma"} São ${v}. Com infinitivo no fim: ${fs.filter((f) => f.tipo === "inf").map((f) => `${de(f.p[0].t + " … " + f.v, 15)}`).join(", ") || "nenhuma"}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const f = fr("Es soll da viele Leute geben."), certa = "Dizem que há muita gente lá.", a = Z.emb([certa, "Tem de haver muita gente lá.", "Quer haver muita gente lá.", "É permitido haver muita gente lá."], p ? Z.rng(7) : Math.random);
        return { enun: R`<p>Frase da fonte: ${fm(f, 19)} O dicionário a traduz por <q lang="en">${f.en}</q> Qual é o sentido de ${de("soll", 16)} aqui?</p>`, fig: cart("soll … geben", "que sentido?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>Uma das definições do verbete de ${de("sollen", 14)}: <q lang="en">${Z.mdSent("sollen")[2].en.slice(0, 80)}…</q></p>`, R`<p>Quem fala não garante o que diz: só repassa.</p>`], sol: R`<p>${de("sollen", 15)} tem, no verbete, o sentido "dizem que": quem fala repassa o que ouviu. ${de("es gibt", 14)} é "há"; com o modal, ${de("geben", 14)} vai para o fim. As outras alternativas seriam os sentidos de ${de("müssen", 13)}, ${de("wollen", 13)} e ${de("dürfen", 13)}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const f = fr("Der Zug dürfte in ein paar Minuten ankommen."), certa = "Uma suposição com leve dúvida: é provável que o trem chegue.", a = Z.emb([certa, "Uma permissão: o trem pode chegar.", "Uma proibição: o trem não pode chegar.", "Um passado: o trem pôde chegar."], p ? Z.rng(3) : Math.random);
        return { enun: R`<p>Frase da fonte: ${fm(f, 19)} O que ${de("dürfte", 16)} exprime aqui?</p>`, fig: cart("dürfte … ankommen", "que sentido?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>${de("dürfte", 14)} não é o Präteritum (que é ${de(fo("dürfen", "pret", 2), 14)}): é o Konjunktiv II.</p>`, R`<p>O verbete tem uma definição só para o Konjunktiv II deste modal.</p>`], sol: R`<p>Definição do verbete: <q lang="en">${Z.mdSent("dürfen")[1].en}</q> A tradução da fonte é <q lang="en">${f.en}</q> O trema distingue ${de("dürfte", 15)} (Konjunktiv II) de ${de(fo("dürfen", "pret", 2), 15)} (Präteritum, "tinha permissão").</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Du musst auf deine Eltern hören.") : F.escolha(INF), v = f.p[0].t + " " + f.p[1].t;
        return { enun: R`<p>Frase da fonte com o modal ${de(f.m, 16)} (${gl(f.m)}, ${tn(f.tempo)}) e o verbo ${de(f.v, 16)} (${Z.fvPt(f.v)}) escondidos: ${fm(f, 19, true)} (${f.pt}) Escreva as duas palavras que faltam, na ordem em que aparecem, separadas por um espaço.</p>`, fig: cart(f.m + " + " + f.v, "duas lacunas"), txt: { v: [v], teclado: "de", rot: "duas palavras" }, resp: v, dicas: [R`<p>A primeira lacuna é o modal conjugado para o sujeito da frase${f.p[0].i === 0 ? " (a frase começa por ele: letra maiúscula)" : ""}; a segunda, o infinitivo.</p>`, R`<p>${de(f.m, 14)}, ${de(PR[f.pes], 14)}, ${tn(f.tempo)}: ${de(fo(f.m, f.tempo, f.pes), 14)}.</p>`], sol: R`<p>${fm(f, 17)} ${Mai(Z.mdPorque(f))}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const ws = p ? ["können", "machen", "wissen", "gehen", "sollen"] : amostra(amostra(pp.banco, 3).concat(amostra(Z.fvTodos().filter((w) => !Z.fv(w).sep && !pp.banco.includes(w)), 4)), 5), fl = ws.map((w) => (Z.mdIchEr(w) ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco verbos, com as formas de ${de("ich", 15)} e de ${de("er", 15)} no presente, copiadas do dicionário: ${ws.map((w) => `${de(w, 16)}: ${de(V(w).pres[0][0], 16)}, ${de(V(w).pres[2][0], 16)}`).join("; ")}. Em quantos as duas formas são iguais?</p>`, fig: cart("ich = er?", "cinco verbos"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Num verbo comum, ${de("ich", 14)} termina em -e e ${de("er", 14)} em -t.</p>`, R`<p>No banco, só os seis modais e mais um verbo têm as duas iguais.</p>`], sol: R`<p>Iguais: ${ws.filter((w, j) => fl[j]).map((w) => `${de(V(w).pres[0][0], 15)} (${w})`).join(", ") || "nenhum"}. São ${v}. No banco de ${pp.total} verbos isso acontece em ${pp.banco.length}: os seis modais e ${lista(pp.fora, 14)}.</p>` }; } }),
    ];

    const chefao = F.chefao({
      titulo: "As contas dos modais",
      enun: R`<p>(a) No banco de ${pp.total} verbos, em quantos ${de("ich", 14)} e ${de("er", 14)} têm a mesma forma no presente, e qual deles não é um dos seis modais? (b) A fonte diz que "a maioria" dos modais troca a vogal no singular. Quantos trocam, e qual não troca? (c) "${de("du", 14)} = forma de ${de("ich", 14)} + st" vale para quantos dos seis? Qual foge, e o que a tabela dá para ele? (d) A mesma página traz duas listas de modais. Quem está numa e não na outra? (e) Nas frases das fontes com modal + infinitivo: em quantas o infinitivo é a última palavra? Em quantas o modal é a primeira palavra, e o que essas têm em comum? (f) A fonte diz que os modais <q lang="en">are never found alone</q>. O que as frases do dicionário mostram? (g) No Perfekt: o que a tabela de cada verbete dá como particípio dos seis, e o que as frases mostram?</p>`,
      fig: cart("kann · muss · darf · soll · will · mag", "seis verbos, sete contas"),
      dicas: [R`<p>(a) a (c): o laboratório "As regras dos modais contra o dicionário" tem as três tabelas.</p>`, R`<p>(d): o quarto botão do mesmo laboratório. (e): a medida da seção sobre a frase.</p>`, R`<p>(f) e (g): conte as frases com o modal sozinho e olhe a tabela do particípio.</p>`],
      sol: R`<p><b>(a)</b> ${pp.banco.length}: os seis modais e ${lista(pp.fora)} (${de("ich weiß", 14)}, ${de("er weiß", 14)}). São os ${pp.classe.length} que o dicionário chama de "preterite-present".</p>
        <p><b>(b)</b> ${pv.mudam.length} de ${pv.n}; não troca ${lista(pv.nao)}.</p>
        <p><b>(c)</b> ${pp.duSt.length} de 6. Foge ${lista(pp.duNao)}: a tabela dá ${de(fo("müssen", "pres", 1), 15)}, com um s a menos do que a soma daria.</p>
        <p><b>(d)</b> Só na lista das glosas: ${lista(pl.soSeis)}. Só na lista da seção dos infinitivos: ${lista(pl.soSete)}. Nas duas: ${pl.comuns.length}.</p>
        <p><b>(e)</b> O infinitivo é a última palavra em ${pf.fim} de ${pf.n}. O modal é a primeira palavra em ${pf.prim.length}, e as ${pf.primPerg} são perguntas; é a segunda em ${pf.seg.length} e vem mais adiante em ${pf.outro.length}.</p>
        <p><b>(f)</b> Entre as frases copiadas para este tema há ${SO.length} com o modal sem outro verbo (${de("Ja, ich muss.", 14)} ${de("Ich mag keinen Käse.", 14)}) e ${PART.length} no Perfekt com o particípio do modal. As duas fontes não dizem a mesma coisa; o tema mostra as duas.</p>
        <p><b>(g)</b> A tabela dá o particípio com ge- para os ${pa.ge} (${SEIS.map((w) => de(ge(w), 14)).join(", ")}) e, só em ${lista(pa.infNaTabela)}, também o infinitivo. As definições de ${lista(pa.comDef)} dizem que o infinitivo fica no lugar do particípio quando há outro verbo. Nas frases: ${pa.perfFim} de ${pa.perf} com outro infinitivo terminam no modal no infinitivo; ${pa.partFim} de ${pa.part} sem outro verbo terminam no particípio com ge-.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Verbos modais</h2>
        <p>Uma frase da fonte: ${fm("Ich kann das Auto fahren.", 19)} (${fr("Ich kann das Auto fahren.").pt}) Dois verbos, e só o primeiro conjugado. Trocando ${de("kann", 17)} por ${de("muss", 17)}, ${de("darf", 17)}, ${de("soll", 17)}, ${de("will", 17)} ou ${de("mag", 17)}, o resto da frase fica igual e o sentido muda de "sei" para "tenho de", "tenho permissão", "é para eu", "quero". São seis verbos, com uma conjugação só deles e uma armadilha famosa na negação.</p></div>
        ${F.chute({ q: "\"Ich muss nicht\" quer dizer:", ops: ["Eu não posso (é proibido).", "Eu não preciso (não sou obrigado).", "Eu não quero.", "Eu não consigo."], certa: 1, exp: "A fonte: Ich muss nicht é \"I don't have to\". O \"must not\" do inglês, a proibição, se diz com dürfen: ich darf nicht." })}`),

      F.secao("laboratorio", "Laboratório: os seis modais", R`<p>Escolha um modal e veja as três tabelas que este tema usa e os sentidos que o verbete do dicionário lista.</p><div id="lab-mdtabela"></div>`),

      F.secao("seis", "Quem são", R`
        <p>A fonte: ${fonte("md_def")} E a lista dela, com as glosas:</p>
        ${tabGlosas}
        <p>O dicionário põe os seis numa classe própria, "preterite-present", junto com ${lista(pp.fora)}. A mesma página da Wikipedia traz, em outra seção, uma segunda lista: ${fonte("md_lista")} Nela faltam ${lista(pl.soSeis)} e entram ${lista(pl.soSete)}, que o dicionário classifica como verbos comuns. Este tema fica com os seis da primeira lista.</p>
        ${F.caixa("pegadinha", R`<p>${de("will", 16)} não é o futuro do inglês: é "quero", de ${de("wollen", 15)}. E ${de("mag", 16)}, sozinho, é "gosto de"; para pedir algo usa-se o Konjunktiv II do mesmo verbo, ${de("möchte", 16)} ("queria, gostaria"): ${fm("Ich möchte bitte bezahlen.", 16)}</p>`)}`),

      F.secao("formas", "As formas: presente, passado, Konjunktiv II", R`
        <p>A fonte resume em três frases: ${fonte("md_irreg")} ${fonte("md_pres")} ${fonte("pa_modais")} ${fonte("md_vogal")} E a outra página: ${fonte("vb_modal_fim")}</p>
        <p><b>Presente</b> (em negrito, o singular):</p>${tabTempo("pres")}
        ${F.formula(R`\text{ich } \mathbf{kann} \quad \text{du } \mathbf{kann}\text{st} \quad \text{er } \mathbf{kann} \qquad \text{wir k}\mathbf{ö}\text{nnen} \quad \text{ihr k}\mathbf{ö}\text{nnt} \quad \text{sie k}\mathbf{ö}\text{nnen}`, "Presente de um modal: ich e er iguais e sem terminação; a vogal do singular não é a do plural")}
        ${F.demo("Fato medido: ich = er, e a vogal do singular", R`<p><b>Afirmação (da fonte).</b> ${fonte("md_pres")} No pretérito dos fortes de ${F.ret("alemao/DG11")}, ${de("ich", 14)} e ${de("er", 14)} não têm terminação (${de("ich ging", 14)}, ${de("er ging", 14)}). É isso que os modais fazem no presente.</p>
          <p><b>Com números primeiro.</b> ${de("ich kann", 15)}, ${de("er kann", 15)}; ${de("ich muss", 15)}, ${de("er muss", 15)}. Num verbo comum: ${de("ich mache", 15)}, ${de("er macht", 15)}.</p>
          <p><b>Medida.</b> Nos seis: ${pp.ichEr} de ${pp.n}. No banco inteiro (${pp.total} verbos), ${de("ich", 14)} = ${de("er", 14)} no presente em ${pp.banco.length}: os seis e ${lista(pp.fora, 14)}.</p>
          <p><b>A vogal.</b> Troca no singular em ${pv.mudam.length} de ${pv.n}; não troca em ${lista(pv.nao, 14)}. Uma das páginas diz "most"; a outra diz, sem ressalva, que nos modais a vogal muda, e ${de("sollen", 14)} mostra que a primeira é a certa.</p>
          <p><b>du.</b> "Forma de ${de("ich", 14)} + st" em ${pp.duSt.length} de 6; em ${lista(pp.duNao, 14)} a tabela dá ${de(fo("müssen", "pres", 1), 15)}.</p>`)}
        <p><b>Präteritum:</b></p>${tabTempo("pret")}
        <p><b>Konjunktiv II</b> (os pedidos educados e as suposições de ${F.ret("alemao/DG12")}):</p>${tabTempo("sub2")}
        ${F.formula(R`\text{k}\mathbf{ö}\text{nnen} \;\to\; \text{ich k}\mathbf{o}\text{nn}\mathbf{te} \;\to\; \text{ich k}\mathbf{ö}\text{nnte} \qquad\qquad \text{sollen} \;\to\; \text{ich soll}\mathbf{te} \;\to\; \text{ich sollte}`, "Passado: -te e sem trema. Konjunktiv II: o trema volta, onde o infinitivo tem trema")}
        ${F.demo("Fato medido: o passado perde o trema, o Konjunktiv II o recupera", R`<p><b>Com números primeiro.</b> ${de("können", 14)}: ${de("konnte", 15)}, ${de("könnte", 15)}. ${de("müssen", 14)}: ${de("musste", 15)}, ${de("müsste", 15)}.</p>
          <p><b>Medida.</b> As seis formas do Präteritum são a de ${de("ich", 14)} com as terminações dos fracos em ${pt.fins} de ${pt.n} modais. Nenhuma tem trema: ${pt.semTrema} de ${pt.n}. Dos ${pt.comTrema.length} modais com trema no infinitivo, o Konjunktiv II é o Präteritum com o trema de volta em ${pt.voltam.length}. Em ${lista(pt.iguais, 14)} não há trema a devolver, e as duas tabelas são iguais.</p>
          <p><b>Consequência.</b> Um trema separa "pude" de "poderia": ${de("ich konnte", 15)} e ${de("ich könnte", 15)}. Em ${de("sollte", 15)} e ${de("wollte", 15)}, é a frase que decide.</p>`)}
        <p>As quatro contas, na tela:</p><div id="lab-mdregra"></div>`),

      F.secao("frase", "Na frase: o outro verbo vai para o fim", R`
        <p>A fonte: ${fonte("md_fim")} Os três exemplos dela:</p>
        ${tabFrases(INF.slice(0, 3))}
        ${F.formula(R`\text{Ich } \underbrace{\mathbf{kann}}_{\text{modal, conjugado}} \text{ das Auto } \underbrace{\mathbf{fahren}}_{\text{infinitivo, no fim}} \qquad\qquad \underbrace{\mathbf{Darf}}_{\text{modal}} \text{ ich } \underbrace{\mathbf{gehen}}_{\text{infinitivo}}\text{?}`, "O modal fica no lugar do verbo; o infinitivo fecha a frase. Na pergunta, o modal abre")}
        <p>É a mesma moldura do futuro com ${de("werden", 14)} (${F.ret("alemao/DG12")}) e do Perfekt (${F.ret("alemao/DG11")}): um verbo conjugado na frente, outro parado no fim. Sem ${de("zu", 14)} entre eles.</p>
        ${F.demo("Fato medido: onde ficam o modal e o infinitivo", R`<p><b>Medida.</b> Nas ${pf.n} frases das fontes com modal + infinitivo, o infinitivo é a última palavra em <b>${pf.fim} de ${pf.n}</b>.</p>
          <p><b>O modal.</b> É a segunda palavra em ${pf.seg.length}; a primeira em ${pf.prim.length}, e essas ${pf.primPerg} são todas perguntas (${de("Darf ich gehen?", 14)}); vem mais adiante em ${pf.outro.length}, quando a frase abre com um trecho de várias palavras (${de("Im Sommer wollen wir …", 14)}).</p>
          <p><b>Cuidado com o alcance.</b> São frases de uma oração só, escolhidas pelo site entre os exemplos das fontes; as que tinham o infinitivo fora do fim (uma comparação depois dele, por exemplo) ficaram de fora e são assunto de ${F.ret("alemao/DG16")}.</p>`)}
        <p>Mais frases das fontes:</p>${tabFrases(INF.slice(3, 12))}
        <p>Troque o modal e veja a frase mudar de sentido sem mudar de forma:</p><div id="lab-mdtroca"></div>
        <p>E clique nas duas pontas:</p><div id="lab-mdfrase"></div>
        ${F.caixa("fisico", R`<p>A fonte diz que os modais <q lang="en">are never found alone</q>. O dicionário mostra outra coisa: ${SO.slice(0, 4).map((f) => fm(f, 15)).join(" ")} Em ${SO.length} das frases copiadas para este tema o modal está sem outro verbo: ou o verbo fica subentendido (ir, fazer), ou o modal tem objeto próprio (${de("mögen", 14)} + coisa = gostar de). Quando duas fontes não dizem a mesma coisa, o tema mostra as duas e fica com o que se pode contar.</p>`, "Pense como quem aprende língua")}`),

      F.secao("sentidos", "Os sentidos, e a negação", R`
        <p>As glosas da Wikipedia cabem numa linha; os verbetes do dicionário abrem cada modal em vários sentidos. Uma seleção feita pelo site (o rótulo em português é do site; a definição é a do verbete):</p>
        ${tabSent}
        <p>Três deles pegam quem lê:</p>
        <ul><li>${de("sollen", 15)} como "dizem que": ${fm("Es soll da viele Leute geben.", 16)} (${fr("Es soll da viele Leute geben.").pt})</li>
        <li>${de("dürfte", 15)}, o Konjunktiv II de ${de("dürfen", 14)}, como suposição: ${fm("Der Zug dürfte in ein paar Minuten ankommen.", 16)} (${fr("Der Zug dürfte in ein paar Minuten ankommen.").pt})</li>
        <li>${de("können", 15)} como "saber fazer": ${fm("Er kann nicht lesen.", 16)} (${fr("Er kann nicht lesen.").pt})</li></ul>
        <p><b>A negação.</b> ${fonte("md_must")} ${fonte("md_darf")}</p>
        ${tabNeg}
        ${F.caixa("pegadinha", R`<p>${de("muss nicht", 16)} tira a obrigação; não proíbe. Para proibir, ${de("darf nicht", 16)}: ${fm("Man darf nicht während des Unterrichts essen.", 16)} (${fr("Man darf nicht während des Unterrichts essen.").pt}) O dicionário traduz esta frase por <q lang="en">${fr("Man darf nicht während des Unterrichts essen.").en}</q></p>`)}
        <p>Treine a negação:</p><div id="lab-mdnao"></div>
        <p>E o modal que falta, com a tradução do dicionário como pista:</p><div id="lab-mdque"></div>
        <p>As fontes não dão regra para escolher entre modais de sentido vizinho (${de("können", 14)} e ${de("dürfen", 14)} para "poder"; ${de("müssen", 14)} e ${de("sollen", 14)} para "dever") além das definições acima. O tema não inventa uma: no treino só entram frases em que a tradução da fonte aponta um modal só.</p>`),

      F.secao("perfekt", "No Perfekt: dois particípios", R`
        <p>A fonte: ${fonte("md_part")} Os exemplos dela e os do dicionário:</p>
        ${tabFrases(PERF.concat(PART))}
        ${F.formula(R`\text{Ich habe } \underbrace{\mathbf{gehen}}_{\text{infinitivo}}\ \underbrace{\mathbf{dürfen}}_{\text{modal, no infinitivo}} \qquad\qquad \text{Ich habe es } \underbrace{\mathbf{gedurft}}_{\text{particípio com ge-}}`, "Com outro verbo, o modal fica no infinitivo, no fim; sozinho, leva o particípio com ge-")}
        <p>O que as tabelas e as definições dos verbetes trazem:</p>
        ${tabPart}
        <p>A tabela de conjugação dá o particípio com ge- para os ${pa.ge}; o infinitivo aparece nela só em ${lista(pa.infNaTabela, 14)}, e nas definições de ${lista(pa.comDef, 14)}. Para os outros três o verbete não comenta, e a regra geral é a frase da Wikipedia. O auxiliar é sempre ${de("haben", 14)}. Um dos exemplos da fonte vem marcado como <q lang="en">unusual</q> (${de("Ich habe zum Chef gedurft", 14)}); a fonte não diz por quê. O passado simples dos seis está na tabela de cima (${de("ich durfte", 14)}, ${de("ich musste", 14)}).</p>
        <div id="lab-mdpart"></div>
        <p>O infinitivo composto, que os dicionários usam para citar a construção: ${M.infs.map((x) => `${de(x.de, 16)} (<q lang="en">${x.en}</q>: ${x.pt})`).join("; ")}. ${fonte("md_uso")}</p>`),

      F.secao("treino", "Treino: escrever", R`<p>As formas dos seis, nos três tempos (o teclado da tela tem ä, ö, ü e ß):</p><div id="lab-mdescreve"></div>
        ${F.caixa("olimpiada", R`<p>Em enunciado de problema, o modal diz o que é dado e o que é pedido. Pelos sentidos do dicionário: ${de("soll", 15)} marca o que se quer que aconteça ("deve ficar", "é para dar"); ${de("muss", 15)}, o que é necessário; ${de("kann", 15)}, o que é possível; ${de("darf nicht", 15)}, o que é proibido; e ${de("muss nicht", 15)} só diz que não é obrigatório. Confundir os dois últimos troca uma restrição por uma liberdade. E sempre que aparecer um modal, o verbo que diz o que fazer está no fim da oração.</p>`)}
        ${F.caixa("ponte", R`<p>A fonte compara com o inglês: os exemplos dela são <q lang="en">"may", "must", "should", "want", or "can"</q>. A semelhança engana em dois pontos que a própria fonte aponta: ${de("will", 15)} é "quero", e ${de("muss nicht", 15)} é "não preciso".</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "Os seis modais: o presente com ich = er, a frase com o infinitivo no fim, o passado sem trema e o Konjunktiv II com trema, a negação e os dois particípios do Perfekt.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-mdtabela"); e.outerHTML = F.lab("Os seis modais: formas e sentidos", "lab-mdtabela"); SIM.deMdTabela(document.getElementById("lab-mdtabela"), F);
    e = document.getElementById("lab-mdregra"); e.outerHTML = F.lab("As regras dos modais contra o dicionário", "lab-mdregra"); SIM.deMdRegra(document.getElementById("lab-mdregra"), F);
    e = document.getElementById("lab-mdtroca"); e.outerHTML = F.lab("Troque o modal: a mesma frase, outro sentido", "lab-mdtroca"); SIM.deMdTroca(document.getElementById("lab-mdtroca"), F);
    e = document.getElementById("lab-mdfrase"); e.outerHTML = F.lab("Nas frases da fonte: clique no modal e no infinitivo", "lab-mdfrase"); SIM.deMdFrase(document.getElementById("lab-mdfrase"), F);
    e = document.getElementById("lab-mdnao"); e.outerHTML = F.lab("muss nicht ou darf nicht?", "lab-mdnao"); SIM.deMdNao(document.getElementById("lab-mdnao"), F);
    e = document.getElementById("lab-mdque"); e.outerHTML = F.lab("Que modal falta nesta frase?", "lab-mdque"); SIM.deMdQue(document.getElementById("lab-mdque"), F);
    e = document.getElementById("lab-mdpart"); e.outerHTML = F.lab("No Perfekt: o modal no infinitivo ou no particípio?", "lab-mdpart"); SIM.deMdPart(document.getElementById("lab-mdpart"), F);
    e = document.getElementById("lab-mdescreve"); e.outerHTML = F.lab("Escreva a forma do modal", "lab-mdescreve"); SIM.deMdEscreve(document.getElementById("lab-mdescreve"), F);
  },
});
