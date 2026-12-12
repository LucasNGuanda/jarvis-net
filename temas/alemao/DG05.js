/* Alemão DG05 · Dativo.
   Nada de memória. O que o dativo faz vem da Wikipedia em inglês, "Dative case", seção German: objeto indireto ("Ich gab der Frau den Stift
   zurück"), a ordem dativo antes de acusativo e a ordem contrária, o -e antigo ("dem Mann(e)": a frase mostrada no site vai sem ele, e o texto
   diz isso), os masculinos fracos e Herz, as preposições que pedem dativo, as de dois casos (lugar: dativo; direção: acusativo; "auf dem Tisch"
   × "auf den Tisch"), a tabela dos artigos no dativo, os verbos que pedem dativo ("Meine Freunde helfen mir") e o dativo com verbo reflexivo.
   Também: "Grammatical case" (as linhas de exemplo do dativo com Seemann, Frau e Buch) e "German nouns" (o -n do dativo plural). A tabela dos
   pronomes é a do verbete "ich" do Wiktionary em inglês; as outras frases são exemplos de verbetes do Wiktionary. Tudo passa por
   tools/alemao/dadosD.json e chega por SIM.DE.CASOS (GERADO). O papel de cada pedaço das frases foi marcado pelo site e o gerador só grava se
   cada marca bater com as tabelas; nas marcas de preposição ele confere que a preposição vem logo antes e está na lista certa da fonte, e nas
   de verbo de dativo, que o verbo está na lista da fonte. O gerador cruza ainda a tabela de artigos da página com as do dicionário e a marca
   "[with dative]" dos verbetes das preposições. A tradução para o português é do site.
   Medido na hora, contra as tabelas do dicionário (números do dia da escrita no PROGRESSO.md): terminações -em, -er, -em, -en nas palavras do
   tipo de der e de ein; quantos substantivos mudam no dativo singular; a regra do -n do dativo plural; quantos pronomes mudam.
   Artigo + substantivo fora das frases da fonte é combinação MONTADA PELO SITE com as duas tabelas, e o texto diz isso.
   As contrações (zum, zur, vom, im) aparecem em frases da fonte e NÃO são marcadas: ficam para o tema das preposições (DG14).
   node tests/tlabsDE.js DG05 refaz as contas por outro caminho. */
F.registrar("alemao/DG05", {
  retoma: ["DG03", "DG04"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, C = DE.CASOS, P = (w) => Z.pal(w);
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const dd = (w, t = 16) => de(Z.derDieDas(w), t), GN = Z.GEN, CN = Z.casoNome, COLN = Z.COLS.map((c) => c[1]), Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const sg = (id, w, caso, num) => Z.sintagma(id, w, caso, num || "sg");
    const FR = C.frasesDat, fr = (t) => FR.find((x) => x.f === t), fm = (f, t) => Z.fraseMarcada(typeof f === "string" ? fr(f) : f, t || 18);
    const ped = (f, papel) => f.p.find((x) => x.papel === papel);
    const NC = Z.nomesCaso(), um = (w, k, num) => Z.formaCaso(w, k, num || "sg").todas.length === 1;
    /* substantivos em que o dativo singular é igual ao nominativo (a forma antiga em -e, quando o dicionário a traz, fica como variante aceita) */
    const FIXOS = NC.filter((w) => um(w, "nom") && !Z.mudaNome(w, "dat", "sg")), porG = (g) => FIXOS.filter((w) => P(w).g === g);
    const pm = Z.placarMuda("dat", "sg"), pdd = Z.placarDetDat(), ppl = Z.placarDatPl(), T = Z.pronTab(), mudaP = Z.pronMuda("dat"), NP = T.cols.map((c, i) => i);
    const difAD = NP.filter((i) => T.acc[i] !== T.dat[i]), igAD = NP.filter((i) => T.acc[i] === T.dat[i]);
    const mudamSg = pm.m.mudam.concat(pm.n.mudam, pm.f.mudam);
    const GANHA = ppl.ganha.filter((w) => um(w, "nom", "pl") && um(w, "dat", "pl")), NAO_GANHA = ppl.jaN.concat(ppl.emS).filter((w) => um(w, "nom", "pl") && um(w, "dat", "pl"));
    const pronG = { m: 2, f: 3, n: 4 };
    const PD = C.prepDat, P2 = C.prepDuasDat, VD = C.verbosDat;

    /* tabela desenhada do artigo: quatro casos por quatro colunas; marca = casas destacadas */
    const figTab = (t, titulo, marca) => { const X = [150, 250, 350, 450], Y = [62, 92, 122, 152];
      return D.svg(560, 180, `<text x="280" y="22" text-anchor="middle" style="font:700 15px Inter,system-ui,sans-serif;fill:var(--ink)">${titulo}</text>` +
        COLN.map((c, i) => `<text x="${X[i]}" y="42" text-anchor="middle" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${c}</text>`).join("") +
        Z.CASOS.map(([k, nome], j) => `<text x="88" y="${Y[j] + 5}" text-anchor="end" style="font:600 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${nome}</text>` + [0, 1, 2, 3].map((i) => { const f = t[k][i], m = marca && marca(k, i, f), apag = k === "gen";
          return `<rect x="${X[i] - 44}" y="${Y[j] - 13}" width="88" height="26" rx="6" style="fill:var(--card2);stroke:${m ? "var(--materia)" : "var(--line)"};stroke-width:${m ? 1.8 : 1}"/><text x="${X[i]}" y="${Y[j] + 6}" text-anchor="middle" style="font:700 16px Inter,system-ui,sans-serif;fill:${f === null || apag ? "var(--ink3)" : m ? "var(--materia)" : "var(--ink)"}">${f === null ? "—" : f}</text>`; }).join("")).join("")); };
    const figDer = figTab(DE.DET.der.t, "der: a linha do dativo", (k) => k === "dat");
    const figEin = figTab(DE.DET.ein.t, "ein: as mesmas terminações, e sem plural", (k, i, f) => k === "dat" && f !== null);
    /* frase desenhada com os pedaços sublinhados e o papel escrito embaixo */
    const ROT_CURTO = { prepd: "depois de preposição", prepa: "depois de preposição", vdat: "objeto do verbo" };
    const ESTREITO = { ind: "indireto", vdat: "do verbo" };
    const figFrase = (f) => { const ws = Z.palavrasDe(f), n = [...f.f].length, tam = n > 44 ? 17 : n > 34 ? 20 : 24, cw = (c) => ("mwMW".includes(c) ? 0.92 : "iljI.,!".includes(c) ? 0.32 : "tfr".includes(c) ? 0.42 : c !== c.toLowerCase() ? 0.72 : 0.61), lw = (s) => [...s].reduce((t, c) => t + cw(c), 0) * tam + 14; let x = 0; const pos = ws.map((w) => { const a = x; x += lw(w.t); return a; }), tot = x, x0 = (720 - tot) / 2;
      const grupos = f.p.map((p, pi) => { const ks = ws.map((w, k) => (w.pi === pi ? k : -1)).filter((k) => k >= 0), a = x0 + pos[ks[0]], b = x0 + pos[ks[ks.length - 1]] + lw(ws[ks[ks.length - 1]].t) - 14; return `<line x1="${a}" x2="${b}" y1="58" y2="58" style="stroke:${Z.COR_PAPEL[p.papel]};stroke-width:3"/><text x="${(a + b) / 2}" y="80" text-anchor="middle" style="font:600 12px Inter,system-ui,sans-serif;fill:${Z.COR_PAPEL[p.papel]}">${(b - a < 70 && ESTREITO[p.papel]) || ROT_CURTO[p.papel] || Z.PAPEL[p.papel][0]}</text><text x="${(a + b) / 2}" y="97" text-anchor="middle" style="font:500 12px Inter,system-ui,sans-serif;fill:var(--ink3)">${CN(p.caso)}</text>`; }).join("");
      return D.svg(720, 108, ws.map((w, k) => `<text x="${x0 + pos[k]}" y="46" style="font:700 ${tam}px Inter,system-ui,sans-serif;fill:var(--ink)">${w.t.replace(/&/g, "&amp;")}</text>`).join("") + grupos); };
    const exLinha = (lema) => C.ex.filter((e) => e.lema === lema && e.caso === "dat");
    const tabEx = `<table class="tb"><thead><tr><th>forma</th><th>papel (fonte)</th><th>frase da fonte</th><th>tradução do site</th></tr></thead><tbody>${["Seemann", "Frau", "Buch"].flatMap(exLinha).map((e) => `<tr><td>${de(e.art + " " + e.nome, 16)}</td><td lang="en">${e.papel}</td><td>${de(e.f, 16)}</td><td>${e.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabNomes = (pl) => `<table class="tb" style="text-align:center"><thead><tr><th>nominativo</th><th>acusativo</th><th>dativo</th><th>genitivo</th></tr></thead><tbody>${C.nomes.filter((e) => (e.num === "pl") === pl).map((e) => `<tr>${["nom", "acc", "dat", "gen"].map((k) => `<td lang="de" style="${k === "dat" ? (e.dat[1] !== e.nom[1] ? "color:var(--materia);font-weight:700" : "font-weight:700") : k === "gen" ? "color:var(--ink3)" : ""}">${e[k][0]} ${e[k][1]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabPron = `<table class="tb" style="text-align:center"><thead><tr><th></th>${T.cols.map((c) => `<th style="font-weight:500;font-size:12px">${c[1]}</th>`).join("")}</tr></thead><tbody>${["nom", "acc", "dat"].map((k) => `<tr><th style="text-align:left">${CN(k)}</th>${T.cols.map((c, i) => `<td lang="de" style="${k === "dat" ? "color:var(--materia);font-weight:700" : ""}">${T[k][i]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabDets = `<table class="tb" style="text-align:center"><thead><tr><th>palavra</th>${COLN.map((c, i) => `<th>${c} (-${Z.DAT_FINS[i]})</th>`).join("")}</tr></thead><tbody>${pdd.ids.map((id) => `<tr><td>${de(id, 16)}</td>${[0, 1, 2, 3].map((i) => `<td lang="de">${Z.detForma(id, "dat", i) === null ? "—" : Z.detForma(id, "dat", i)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const tabPrep = (l) => `<table class="tb"><thead><tr><th>preposição</th><th>glosa da fonte</th><th>tradução do site</th></tr></thead><tbody>${l.map((p) => `<tr><td>${de(p[0], 16)}</td><td lang="en">${p[1]}</td><td>${p[2]}</td></tr>`).join("")}</tbody></table>`;
    const tabVerbos = `<table class="tb"><thead><tr><th>verbo</th><th>glosa da fonte</th><th>tradução do site</th></tr></thead><tbody>${VD.map((p) => `<tr><td>${de(p[0], 16)}</td><td lang="en">${p[1]}</td><td>${p[2]}</td></tr>`).join("")}</tbody></table>`;

    const mapa = SIM.ruMapaSvg({ centro: "Dativo", sub: "a quem · onde · com quem", ramos: [
      { nome: "papel", sub: "", folhas: [{ rot: "principal", forma: "objeto indireto" }, { rot: "pergunta", forma: "a quem?" }, { rot: "ordem", forma: "dativo primeiro" }] },
      { nome: "artigo", sub: "todos mudam", folhas: [{ rot: "masculino", forma: "der → dem" }, { rot: "feminino", forma: "die → der" }, { rot: "neutro", forma: "das → dem" }, { rot: "plural", forma: "die → den" }] },
      { nome: "ein", sub: "-em -er -em", folhas: [{ rot: "masculino", forma: "einem" }, { rot: "feminino", forma: "einer" }, { rot: "neutro", forma: "einem" }, { rot: "nenhum, pl.", forma: "keinen" }] },
      { nome: "pronomes", sub: "", folhas: [{ rot: "eu", forma: "mir" }, { rot: "tu", forma: "dir" }, { rot: "ele", forma: "ihm" }, { rot: "ela", forma: "ihr" }, { rot: "eles", forma: "ihnen" }] },
      { nome: "plural", sub: "ganha -n", folhas: [{ rot: "crianças", forma: "den Kindern" }, { rot: "amigos", forma: "den Freunden" }, { rot: "já em -n", forma: "den Frauen" }, { rot: "em -s", forma: "den Autos" }] },
      { nome: "preposições", sub: "", folhas: [{ rot: "sempre", forma: "mit, zu, von…" }, { rot: "lugar", forma: "auf dem Tisch" }, { rot: "direção: ac.", forma: "auf den Tisch" }, { rot: "verbos", forma: "helfen, danken" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const TRES = FR.filter((f) => ped(f, "suj") && ped(f, "ind") && ped(f, "obj")), IND = FR.filter((f) => ped(f, "ind")), PREPF = FR.filter((f) => f.p.some((x) => x.prep));
    const passoPed = (x) => `${de(x.t, 16)}: ${Z.pedacoTxt(x)}`;
    const exemplos = F.exemplo({
      titulo: "Do papel à forma, passo a passo",
      casos: [
        { nome: "Fácil: quem dá, o quê e a quem", gerar: (p) => { const f = p ? fr("Ich gab der Frau den Stift zurück.") : F.escolha(TRES), s = ped(f, "suj"), i = ped(f, "ind"), o = ped(f, "obj");
          return { enun: R`<p>Na frase ${de(f.f, 17)} (frase da fonte), ache o sujeito, o objeto direto e o objeto indireto.</p>`, fig: cart(f.f, "quem? o quê? a quem?"),
            passos: [R`<p>(i) Olhe a forma de cada pedaço nas tabelas.</p>`, R`<p>(ii) ${Mai(passoPed(s))}. Nominativo: é o <b>sujeito</b>.</p>`, R`<p>(iii) ${Mai(passoPed(i))}. Dativo: é o <b>objeto indireto</b> (a quem).</p>`, R`<p>(iv) ${Mai(passoPed(o))}. Acusativo: é o <b>objeto direto</b> (o quê).</p>`, R`<p>(v) A frase marcada: ${fm(f)}. Tradução do site: ${f.pt}</p>`], resp: `sujeito: ${s.t}; objeto indireto: ${i.t}; objeto direto: ${o.t}` }; } },
        { nome: "Médio: pôr um substantivo no dativo", gerar: (p) => { const w = p ? "Frau" : F.escolha(FIXOS), id = p ? "der" : F.escolha(["der", "ein", "kein", "mein"]), a = sg(id, w, "nom"), b = sg(id, w, "dat"), g = P(w).g, i = "mfn".indexOf(g);
          return { enun: R`<p>${de(a.txt, 17)} (${P(w).pt}) está no nominativo. Como fica como objeto indireto, em ${de("Ich gab … ein Geschenk", 16)} ("eu dei um presente a …")? A combinação é montada pelo site com as tabelas.</p>`, fig: cart("Ich gab … ein Geschenk", "nominativo: " + a.txt),
            passos: [R`<p>(i) Objeto indireto pede o <b>dativo</b>.</p>`, R`<p>(ii) O gênero: ${dd(w)} é <b>${GN[g]}</b>.</p>`, R`<p>(iii) No dativo ${GN[g]} a palavra da frente termina em -${Z.DAT_FINS[i]}: ${de(a.det, 16)} → <b>${de(b.det, 17)}</b>.</p>`, R`<p>(iv) O substantivo, na tabela do dicionário, fica ${de(b.nome, 16)} (igual ao nominativo). Resposta: <b>${de("Ich gab " + b.txt + " ein Geschenk")}</b>.</p>`], resp: b.txt }; } },
        { nome: "Difícil: o dativo plural", gerar: (p) => { const w = p ? "Kind" : F.escolha(GANHA), a = sg("der", w, "nom", "pl"), b = sg("der", w, "dat", "pl");
          return { enun: R`<p>${de(a.txt, 17)} é o plural de ${dd(w)} (${P(w).pt}). Como fica no dativo, depois de ${de("mit", 16)} ("com")? A combinação é montada pelo site com as tabelas.</p>`, fig: cart("mit … " + a.nome, "nominativo plural: " + a.txt),
            passos: [R`<p>(i) ${de("mit", 16)} está na lista das preposições que pedem sempre o dativo.</p>`, R`<p>(ii) O artigo do plural no dativo: ${de("die", 16)} → <b>${de(b.det, 17)}</b>.</p>`, R`<p>(iii) O substantivo: o plural ${de(a.nome, 16)} não termina em -n nem em -s, então ganha -n: <b>${de(b.nome, 17)}</b>. A fonte: ${fonte("cs_nn_pl")}</p>`, R`<p>(iv) Resposta: <b>${de("mit " + b.txt)}</b> (a forma ${de(b.nome, 15)} é a da tabela do dicionário).</p>`], resp: "mit " + b.txt }; } },
      ],
    });

    /* ---- exercícios ---- */
    const limpaT = (t) => t.replace(/[.,?!]$/, "");
    const altsPed = (f, papel, p) => { const certa = ped(f, papel).t, ws = Z.palavrasDe(f), outras = f.p.filter((x) => x.papel !== papel).map((x) => x.t).concat(ws.filter((w) => w.pi < 0).map((w) => limpaT(w.t)));
      const o = [...new Set(outras)].filter((x) => x.toLowerCase() !== certa.toLowerCase()).slice(0, 4), a = Z.emb([certa].concat(o), p ? Z.rng(certa.length + f.f.length) : Math.random); return { alts: a, certa: "ABCDE"[a.indexOf(certa)], resp: certa }; };
    const altsLac = (x, p) => { const op = Z.opcoesLacuna(x), a = Z.emb(op.ops, p ? Z.rng(op.certa.length + 3) : Math.random); return { alts: a, certa: "ABCDE"[a.indexOf(op.certa)], resp: op.certa }; };
    const comLac = (f, x) => f.f.slice(0, x.i) + "____" + f.f.slice(x.i + x.t.split(" ")[0].length);
    const PAPEL_ALT = ["Nominativo: é o sujeito.", "Acusativo: é o objeto direto.", "Dativo: é o objeto indireto.", "Dativo: vem depois de uma preposição.", "Acusativo: vem depois de uma preposição."], PAPEL_I = { suj: 0, obj: 1, ind: 2, prepd: 3, prepa: 4 };
    const COM_PAPEL = FR.filter((f) => f.p.some((x) => x.papel in PAPEL_I));
    const IND_DET = FR.filter((f) => ped(f, "ind") && ped(f, "ind").tipo === "det"), DUAS = FR.filter((f) => f.p.some((x) => x.duas && x.tipo === "det")), VDAT = FR.filter((f) => ped(f, "vdat"));
    const amostra = (pool, n, fixo, p) => { if (p) return fixo.slice(); const o = []; while (o.length < n) { const w = F.escolha(pool); if (!o.includes(w)) o.push(w); } return o; };
    const TODAS_PREP = PD.map((x) => x[0]).concat(C.prepAcc, P2.map((x) => x[0])), sempreD = (x) => PD.some((y) => y[0] === x);
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const f = p ? fr("Ich gab dem Seemann ein Geschenk") : F.escolha(IND), a = altsPed(f, "ind", p);
        return { enun: R`<p>Na frase ${de(f.f, 17)}, qual é o <b>objeto indireto</b>?</p>`, fig: cart(f.f, "a quem?"), ...a, dicas: [R`<p>O objeto indireto está no dativo.</p>`, R`<p>Procure uma forma que só o dativo tem: dem, einem, mir, dir, ihm… (der também serve, diante de um feminino).</p>`], sol: R`<p>${fm(f)}. ${Mai(passoPed(ped(f, "ind")))}. Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = p ? fr("Das Buch liegt auf dem Tisch") : F.escolha(COM_PAPEL), x = p ? f.p[1] : F.escolha(f.p.filter((y) => y.papel in PAPEL_I));
        return { enun: R`<p>Na frase ${de(f.f, 17)}, em que caso está ${de(x.t, 17)}, e por quê?</p>`, fig: cart(f.f, "o pedaço: " + x.t), alts: PAPEL_ALT, certa: "ABCDE"[PAPEL_I[x.papel]], resp: PAPEL_ALT[PAPEL_I[x.papel]], dicas: [R`<p>Há uma preposição logo antes do pedaço? Então é ela que manda no caso.</p>`, R`<p>Olhe a forma: ${Z.pedacoTxt(x)}.</p>`], sol: R`<p>${fm(f)}. ${Mai(passoPed(x))}. ${Mai(Z.PAPEL[x.papel][0])}: ${Z.pedacoPorque(x)}. Tradução do site: ${f.pt}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = p ? "Tisch" : F.escolha(porG("m").concat(porG("n"))), s = sg("der", w, "dat");
        return { enun: R`<p>Escreva ${dd(w)} (${P(w).pt}) no <b>dativo</b> singular, com o artigo definido. As maiúsculas contam.</p>`, fig: cart(Z.derDieDas(w), GN[P(w).g] + " · nominativo"), txt: { v: s.aceitas, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>No dativo, masculino e neutro têm o mesmo artigo.</p>`, R`<p>Termina em -em.</p>`], sol: R`<p>Dativo ${GN[P(w).g]} do artigo definido: ${de("dem", 16)}. O substantivo, pelo dicionário, não muda. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const w = p ? "Lampe" : F.escolha(FIXOS), id = p ? "ein" : F.escolha(["ein", "kein", "mein"]), a = sg(id, w, "nom"), s = sg(id, w, "dat"), g = P(w).g;
        return { enun: R`<p>${de(a.txt, 17)} (${P(w).pt}; ${dd(w)}) está no nominativo. Escreva as duas palavras no <b>dativo</b>. As maiúsculas contam.</p>`, fig: cart(a.txt, GN[g] + " · nominativo"), txt: { v: s.aceitas, teclado: "de", caixa: true, rot: "duas palavras" }, resp: s.txt, dicas: [R`<p>Primeiro o gênero: é ${GN[g]}.</p>`, R`<p>Terminações do dativo: masculino -em, feminino -er, neutro -em.</p>`], sol: R`<p>${Mai(GN[g])}: a palavra da frente termina em -${Z.DAT_FINS["mfn".indexOf(g)]}, ${de(s.det, 16)}. Fica <b>${de(s.txt)}</b>.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const ws = amostra(FIXOS, 6, ["Tisch", "Lampe", "Buch", "Hund", "Frau", "Kind"], p), v = ws.filter((w) => P(w).g !== "f").length;
        return { enun: R`<p>Seis substantivos com o artigo definido, no nominativo: ${ws.map((w) => dd(w)).join(", ")}. Em quantos deles o artigo, no dativo singular, é ${de("dem", 17)}?</p>`, fig: cart(ws.join(" · "), "quantos levam dem no dativo?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(ws.map((w) => P(w).g))} if x != "f"])`, dicas: [R`<p>Olhe a linha do dativo na tabela do artigo definido.</p>`, R`<p>dem serve ao masculino e ao neutro; o feminino leva der.</p>`], sol: R`<p>${ws.map((w) => de(sg("der", w, "dat").txt, 15)).join(", ")}. Levam dem os masculinos e os neutros: ${v}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const i = p ? 2 : F.escolha(mudaP), certa = T.dat[i], a5 = SIM.alt5(certa + ".", [T.nom[i], T.acc[i], ...NP.map((j) => T.dat[j]), ...NP.map((j) => T.acc[j])].filter((x) => x !== certa).map((x) => x + "."), p);
        return { enun: R`<p>Qual é o dativo do pronome ${de(T.nom[i], 17)} (${T.cols[i][1]})?</p>`, fig: cart(T.nom[i] + "  →  ?", "pronome pessoal · dativo"), ...a5, resp: certa, dicas: [R`<p>É a forma de "a mim", "a ti", "a ele"…</p>`, R`<p>A linha do dativo: ${T.dat.join(", ")}.</p>`], sol: R`<p>Na tabela do dicionário, ${de(T.nom[i], 16)} → acusativo ${de(T.acc[i], 16)} → dativo <b>${de(certa)}</b>.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const i = p ? igAD[0] : F.escolha(igAD), rot = (j) => `${T.nom[j]} (${T.cols[j][1]}).`, a5 = SIM.alt5(rot(i), difAD.map(rot), p);
        return { enun: R`<p>Em qual destes pronomes o <b>acusativo e o dativo</b> têm a mesma forma?</p>`, fig: cart("acusativo = dativo?", "pronomes pessoais"), ...a5, resp: rot(i), dicas: [R`<p>Escreva as duas formas de cada um.</p>`, R`<p>Nas formas de "nós" e de "vocês", as duas coincidem.</p>`], sol: R`<p>${de(T.nom[i], 16)}: acusativo ${de(T.acc[i], 16)}, dativo ${de(T.dat[i], 16)}. Iguais só em ${igAD.map((j) => `${T.nom[j]} (${T.acc[j]})`).join(" e ")}. Nos outros: ${difAD.map((j) => `${T.acc[j]} / ${T.dat[j]}`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const w = p ? "Kind" : F.escolha(GANHA), a = sg("der", w, "nom", "pl"), s = sg("der", w, "dat", "pl");
        return { enun: R`<p>${de(a.txt, 17)} é o nominativo plural de ${dd(w)} (${P(w).pt}). Escreva o <b>dativo plural</b>, com o artigo definido. As maiúsculas contam.</p>`, fig: cart(a.txt + "  →  dativo", "plural: o artigo muda, e o substantivo?"), txt: { v: s.txt, teclado: "de", caixa: true, rot: "artigo e substantivo" }, resp: s.txt, dicas: [R`<p>O artigo do plural no dativo é den.</p>`, R`<p>O plural não termina em -n nem em -s: ganha -n.</p>`], sol: R`<p>${de("die", 16)} → ${de("den", 16)}, e ${de(a.nome, 16)} → ${de(s.nome, 16)}. Fica <b>${de(s.txt)}</b>. A fonte: ${fonte("cs_nn_pl")} No banco, ${ppl.ganha.length} dos ${ppl.n} plurais ganham esse -n.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const c = p ? "Frau" : F.escolha(NAO_GANHA), os = p ? ["Kind", "Tisch", "Freund", "Haus"].filter((w) => GANHA.includes(w)) : amostra(GANHA, 4, [], false), rot = (w) => `${sg("der", w, "nom", "pl").txt}.`, a5 = SIM.alt5(rot(c), os.map(rot), p);
        return { enun: R`<p>Cinco plurais no nominativo. Qual deles <b>não</b> ganha -n no dativo plural?</p>`, fig: cart("den …n ?", "dativo plural"), ...a5, resp: rot(c), dicas: [R`<p>A regra da fonte tem duas exceções, as duas pela última letra do plural.</p>`, R`<p>Quem já termina em -n ou em -s fica como está.</p>`], sol: R`<p>${de(sg("der", c, "nom", "pl").txt, 16)} já termina em -${sg("der", c, "nom", "pl").nome.slice(-1)}: no dativo fica ${de(sg("der", c, "dat", "pl").txt, 16)}. Os outros ganham -n: ${os.map((w) => de(sg("der", w, "dat", "pl").txt, 15)).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const f = p ? fr("Ich gab dem Buch einen Titel") : F.escolha(IND_DET), x = ped(f, "ind"), a = altsLac(x, p);
        return { enun: R`<p>Complete a frase da fonte: ${de(comLac(f, x), 17)} (${f.pt}) O substantivo é ${dd(x.lema)}.</p>`, fig: cart(comLac(f, x), "que forma entra?"), ...a, dicas: [R`<p>O pedaço que falta diz a quem: é o objeto indireto.</p>`, R`<p>Dativo ${GN[x.g]}: termina em -${Z.DAT_FINS["mfn".indexOf(x.g)]}.</p>`], sol: R`<p>Objeto indireto: dativo. ${fm(f)}. ${Mai(passoPed(x))}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const q5 = amostra(TODAS_PREP, 5, ["mit", "für", "auf", "zu", "von"], p), v = q5.filter(sempreD).length;
        return { enun: R`<p>A fonte lista as preposições que pedem <b>sempre</b> o dativo: ${PD.map((x) => de(x[0], 16)).join(", ")}. Quantas destas cinco estão nessa lista? ${q5.map((x) => de(x, 17)).join(", ")}.</p>`, fig: cart(q5.join("  ·  "), "sempre dativo?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(q5.map((x) => (sempreD(x) ? 1 : 0)))} if x == 1])`, dicas: [R`<p>Compare cada uma com a lista do enunciado.</p>`, R`<p>A lista tem ${PD.length} preposições.</p>`], sol: R`<p>Sempre dativo: ${q5.filter(sempreD).map((x) => de(x, 16)).join(", ") || "nenhuma"}. As outras: ${q5.filter((x) => !sempreD(x)).map((x) => `${de(x, 16)} (${C.prepAcc.includes(x) ? "sempre acusativo" : "dativo ou acusativo"})`).join(", ") || "nenhuma"}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Das Buch liegt auf dem Tisch") : F.escolha(DUAS), x = f.p.find((y) => y.duas && y.tipo === "det"), a = altsLac(x, p);
        return { enun: R`<p>${de(x.prep, 17)} é das preposições que aceitam dativo ou acusativo. Complete a frase da fonte: ${de(comLac(f, x), 17)} (${f.pt}) O substantivo é ${dd(x.lema)}.</p>`, fig: cart(comLac(f, x), "lugar ou direção?"), ...a, dicas: [R`<p>A coisa já <b>está</b> no lugar, ou está <b>indo</b> para lá?</p>`, R`<p>Lugar onde algo está: dativo. Direção: acusativo.</p>`], sol: R`<p>${x.caso === "dat" ? "A frase diz onde algo está: <b>dativo</b>." : "A frase diz para onde algo vai: <b>acusativo</b>."} ${fm(f)}. ${Mai(passoPed(x))}. A fonte: ${fonte("cs_dat_duas")}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Meine Freunde helfen mir.") : F.escolha(VDAT), x = ped(f, "vdat"), a = altsLac(x, p);
        return { enun: R`<p>Complete a frase da fonte: ${de(comLac(f, x), 17)} (${f.pt})</p>`, fig: cart(comLac(f, x), "o verbo é " + x.verbo), ...a, dicas: [R`<p>Em português, "ajudar alguém" tem objeto direto. E em alemão?</p>`, R`<p>${de(x.verbo, 16)} está na lista dos verbos que pedem dativo.</p>`], sol: R`<p>${fonte("cs_dat_verbos")} ${de(x.verbo, 16)} é um deles: o pronome vai para o dativo, <b>${de(x.t)}</b>, e não para o acusativo (${de(T.acc[x.cols[0]], 16)}). ${fm(f)}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Físico", gerar: (p) => { const q5 = amostra(NP, 5, [0, 1, 2, 5, 6], p), v = q5.filter((i) => T.acc[i] !== T.dat[i]).length;
        return { enun: R`<p>Cinco pronomes pessoais no nominativo: ${q5.map((i) => `${de(T.nom[i], 17)} (${T.cols[i][1]})`).join(", ")}. Em quantos deles o dativo é <b>diferente</b> do acusativo?</p>`, fig: cart(q5.map((i) => T.nom[i]).join("  ·  "), "dativo ≠ acusativo em quantos?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(q5.map((i) => (T.acc[i] !== T.dat[i] ? 1 : 0)))} if x == 1])`, dicas: [R`<p>Escreva as duas formas de cada um.</p>`, R`<p>uns e euch servem aos dois casos.</p>`], sol: R`<p>${q5.map((i) => `${de(T.nom[i], 15)}: ${T.acc[i]} / ${T.dat[i]}`).join("; ")}. Diferentes em ${v}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = p ? "Frau" : F.escolha(FIXOS), g = P(w).g, s = sg("der", w, "dat"), v = T.dat[pronG[g]];
        return { enun: R`<p>${de("Ich gab " + s.txt + " ein Geschenk", 17)} ("eu dei um presente a …": ${P(w).pt.split(/[,;(]/)[0].trim()}; frase montada pelo site sobre o molde da fonte, ${de("Ich gab … ein Geschenk", 15)}). Troque ${de(s.txt, 16)} pelo pronome pessoal: ${de("Ich gab ____ ein Geschenk", 17)}. Escreva só o pronome, em minúsculas.</p>`, fig: cart("Ich gab " + s.txt + " …", "troque o substantivo por um pronome"), txt: { v, teclado: "de", caixa: true, rot: "pronome" }, resp: v, dicas: [R`<p>O pronome segue o gênero do substantivo: ${dd(w)} é ${GN[g]}.</p>`, R`<p>Nominativo ${T.nom[pronG[g]]}; e o dativo?</p>`], sol: R`<p>${dd(w)} é ${GN[g]}: o pronome é ${de(T.nom[pronG[g]], 16)}, e no dativo <b>${de(v)}</b>. Repare: o dativo de ${de("er", 15)} e o de ${de("es", 15)} são iguais (${de(T.dat[2], 15)}), como ${de("dem", 15)} serve ao masculino e ao neutro.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const f = fr("Ich schickte das Buch dem Mann."), certa = "Pela forma: dem só pode ser dativo diante de um masculino.", a = Z.emb([certa, "Pela ordem: o objeto indireto vem sempre por último.", "Pela ordem: o objeto indireto vem sempre antes do direto.", "Pelo substantivo: Mann muda de forma no dativo."], p ? Z.rng(5) : Math.random);
        return { enun: R`<p>A fonte dá ${de("Ich schickte dem Mann das Buch.", 17)} e também ${de(f.f, 17)}, com os dois objetos trocados de lugar. Na segunda, o que <b>mostra</b> que ${de("dem Mann", 17)} é o objeto indireto?</p>`, fig: cart(f.f, "de onde vem a certeza?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>As duas ordens existem: a ordem não pode ser a resposta.</p>`, R`<p>Em que casas da tabela de ${de("der", 15)} aparece ${de("dem", 15)}?</p>`], sol: R`<p>${de("dem", 16)} só aparece na linha do dativo (masculino e neutro). ${fonte("cs_dat_ordem")} ${fonte("cs_dat_depois")} (A fonte escreve ${de("Mann(e)", 15)}: o -e é uma terminação antiga, que o site não mostra na frase.)</p>` }; } }),
    ];

    const K = (id, w, caso, num) => sg(id, w, caso, num).txt;
    const chefao = F.chefao({
      titulo: "Quem dá o quê a quem",
      enun: R`<p>A fonte dá a frase ${de("Ich gab dem Seemann ein Geschenk", 17)}. (a) Marque os três pedaços e diga o caso de cada um. (b) Usando só as tabelas, troque o marinheiro por ${de("die Frau", 16)}, por ${de("das Kind", 16)} e pelo plural ${de(K("der", "Kind", "nom", "pl"), 16)}: como fica o pedaço em cada caso? (c) Troque ${de("dem Seemann", 16)} por um pronome pessoal. (d) Troque o marinheiro por ${dd("Junge")} (${P("Junge").pt}): o que acontece de novo? (e) A fonte tem o par ${de("Das Buch liegt auf dem Tisch", 16)} e ${de("Ich lege das Buch auf den Tisch", 16)}: a preposição é a mesma, o caso não. Por quê? (f) Em ${de("Meine Freunde helfen mir.", 16)}, por que ${de("mir", 16)} e não ${de("mich", 16)}? (g) Dê os números: em quantas das palavras do tipo de der e de ein as terminações do dativo são -em, -er, -em, -en; quantos substantivos mudam no dativo singular; e quanto acerta a regra do -n no plural.</p>`,
      fig: cart("Ich gab dem Seemann ein Geschenk", "quem? o quê? a quem?"),
      dicas: [R`<p>(a) a (c): a tabela do artigo e a dos pronomes, linha do dativo.</p>`, R`<p>(d): ${de("Junge", 15)} é um dos masculinos que mudam fora do nominativo. (e): lugar ou direção?</p>`, R`<p>(f) e (g): a lista dos verbos de dativo e os laboratórios deste tema.</p>`],
      sol: R`<p><b>(a)</b> ${fm("Ich gab dem Seemann ein Geschenk")}: ${de("Ich", 16)} nominativo (sujeito), ${de("dem Seemann", 16)} dativo (objeto indireto), ${de("ein Geschenk", 16)} acusativo (objeto direto).</p>
        <p><b>(b)</b> ${de(K("der", "Frau", "dat"), 17)}, ${de(K("der", "Kind", "dat"), 17)} e ${de(K("der", "Kind", "dat", "pl"), 17)} (montados pelo site com as tabelas). No plural mudam o artigo e o substantivo, que ganha -n.</p>
        <p><b>(c)</b> ${dd("Seemann")} é masculino: ${de("er", 16)}, no dativo ${de(T.dat[2], 16)}. Fica ${de("Ich gab " + T.dat[2] + " ein Geschenk", 17)} (montada pelo site).</p>
        <p><b>(d)</b> ${de(K("der", "Junge", "dat"), 17)}: além do artigo, o <b>substantivo</b> muda (${de("Junge", 15)} → ${de(sg("der", "Junge", "dat").nome, 15)}). A fonte: ${fonte("cs_dat_fracos")}</p>
        <p><b>(e)</b> ${de("auf", 16)} está na lista das preposições de dois casos. Na primeira frase o livro <b>está</b> na mesa (lugar): dativo, ${de("dem Tisch", 16)}. Na segunda ele <b>vai</b> para a mesa (direção): acusativo, ${de("den Tisch", 16)}. A fonte: ${fonte("cs_dat_duas")}</p>
        <p><b>(f)</b> ${fonte("cs_dat_verbos")} ${de("helfen", 16)} está na lista da fonte: quem recebe a ajuda vai para o dativo.</p>
        <p><b>(g)</b> Contado nas tabelas do dicionário: as terminações -em, -er, -em, -en valem em ${pdd.fins.length} das ${pdd.n} palavras, e em ${pdd.todasMudam.length} das ${pdd.n} todas as colunas mudam do nominativo para o dativo. No dativo singular mudam ${pm.m.mudam.length} de ${pm.m.n} masculinos, ${pm.f.mudam.length} de ${pm.f.n} femininos e ${pm.n.mudam.length} de ${pm.n.n} neutros. A regra do -n dá a forma do dicionário em ${ppl.ok.length} dos ${ppl.n} plurais${ppl.erra.length ? ` (erra em ${ppl.erra.map((w) => de(w, 15)).join(", ")})` : ""}.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <div class="q">Em ${de("Ich gab der Frau den Stift zurück", 22)}, quem recebeu a caneta?</div>
        <p>A frase tem três pedaços com papel: quem deu (${de("Ich", 16)}), o que foi dado (${de("den Stift", 16)}) e a quem (${de("der Frau", 16)}). O terceiro papel tem um caso só dele, o <b>dativo</b>. E aqui há uma surpresa para quem acabou de aprender o artigo: ${de("der", 16)} diante de ${de("Frau", 16)}, que é feminino. Não é erro: ${de("der", 16)} é também o dativo feminino.</p></div>
        ${F.chute({ q: "\"A criança\" é das Kind. Em \"Eu entrego um presente à criança\" (Ich überreiche ... Kind ein Geschenk), o artigo fica...", ops: ["das", "den", "dem", "der"], certa: 2, exp: "A criança é quem recebe o presente: objeto indireto, e objeto indireto pede dativo. Kind é neutro, e o dativo neutro do artigo definido é dem (o mesmo do masculino). A frase é da fonte." })}`),

      F.secao("laboratorio", "Laboratório: quem faz, o quê e a quem", R`<p>Frases copiadas das fontes, agora com dativo. O laboratório pede um papel; clique numa palavra do pedaço que cumpre esse papel.</p><div id="lab-casofrase"></div>`),

      F.secao("indireto", "O objeto indireto", R`
        <p>${fonte("cs_dat_ind")} Os três exemplos da fonte, um de cada gênero:</p>
        ${F.fig(figFrase(fr("Ich schickte dem Mann das Buch.")), "Masculino: dem Mann.")}
        ${F.fig(figFrase(fr("Ich gab der Frau den Stift zurück.")), "Feminino: der Frau. O objeto direto, masculino, está no acusativo: den Stift.")}
        ${F.fig(figFrase(fr("Ich überreiche dem Kind ein Geschenk.")), "Neutro: dem Kind.")}
        <p>As linhas do dativo na outra página da fonte, com as mesmas três palavras do tema anterior (${F.ret("alemao/DG04")}):</p>${tabEx}
        ${F.formula(R`\underbrace{\text{Ich}}_{\text{nominativo}} \;\text{gab}\; \underbrace{\text{dem Seemann}}_{\text{dativo: a quem}} \; \underbrace{\text{ein Geschenk}}_{\text{acusativo: o quê}}`, "Três papéis, três casos")}
        <p><b>A ordem.</b> ${fonte("cs_dat_ordem")} ${fonte("cs_dat_depois")}</p>
        ${F.fig(figFrase(fr("Ich schickte das Buch dem Mann.")), "A ordem contrária, também da fonte: quem diz o papel é a forma dem, não a posição.")}
        ${F.caixa("pegadinha", R`<p>A fonte escreve ${de("dem Mann(e)", 16)} e ${de("dem Kind(e)", 16)}. ${fonte("cs_dat_e")} ${fonte("cs_dat_e2")} Nas frases deste tema o site mostra a forma sem esse -e; quando o dicionário traz a forma antiga na tabela, ela é aceita como variante nas respostas escritas.</p>`, "O -e entre parênteses")}`),

      F.secao("artigos", "O artigo no dativo", R`
        <p>${fonte("cs_dat_artigos")} No acusativo só o masculino mudava; aqui muda tudo.</p>
        ${F.fig(figDer, "A tabela do artigo definido (tema DG03), com a linha do dativo em destaque.")}
        ${F.fig(figEin, "O artigo indefinido: einem, einer, einem.")}
        ${F.formula(R`\text{masculino: -em} \qquad \text{feminino: -er} \qquad \text{neutro: -em} \qquad \text{plural: -en}`, "As terminações do dativo na palavra da frente")}
        ${F.demo("Fato medido: -em, -er, -em, -en", R`<p><b>Afirmação.</b> No dativo, as palavras do tipo de der e de ein terminam em -em (masculino), -er (feminino), -em (neutro) e -en (plural), e todas as colunas diferem do nominativo.</p>
          <p><b>Com exemplos primeiro.</b> (i) ${de("der Hund", 16)} → ${de(K("der", "Hund", "dat"), 16)}. (ii) ${de("eine Frau", 16)} → ${de(K("ein", "Frau", "dat"), 16)}. (iii) ${de("das Buch", 16)} → ${de(K("der", "Buch", "dat"), 16)}. (iv) ${de(K("der", "Kind", "nom", "pl"), 16)} → ${de(K("der", "Kind", "dat", "pl"), 16)}.</p>
          <p><b>Medindo.</b> A linha do dativo das ${pdd.n} palavras com tabela:</p>${tabDets}
          <p><b>Resultado.</b> As quatro terminações valem em ${pdd.fins.length} das ${pdd.n} palavras, e em ${pdd.todasMudam.length} das ${pdd.n} todas as colunas mudam do nominativo para o dativo. Contado agora nas tabelas do dicionário. O gerador também comparou a tabela de artigos da página da fonte com as do dicionário, casa por casa.</p>`)}
        <div id="lab-dattroca"></div>
        ${F.caixa("pegadinha", R`<p>Duas formas do dativo já existiam com outro serviço. ${de("der", 16)} é nominativo masculino e também dativo feminino: ${de("der Mann", 16)} (sujeito), mas ${de("der Frau", 16)} (a quem). E ${de("den", 16)} é acusativo masculino e também dativo plural: ${de("den Tisch", 16)}, mas ${de(K("der", "Kind", "dat", "pl"), 16)}. O que desfaz a dúvida é o gênero e o número do substantivo que vem depois.</p>`, "der e den têm dois empregos")}`),

      F.secao("substantivo", "E o substantivo?", R`
        <p><b>No singular</b>, quase nada. As regras da fonte: ${fonte("cs_nn_fem")} ${fonte("cs_nn_n")} E, na página do dativo: ${fonte("cs_dat_fracos")} ${fonte("cs_dat_fracos2")}</p>
        <p>Os exemplos que a fonte escreve por extenso, no singular (dativo em negrito; colorido quando difere do nominativo):</p>${tabNomes(false)}
        <p>Contado nas tabelas do dicionário: no dativo singular mudam de forma <b>${pm.m.mudam.length}</b> de ${pm.m.n} masculinos, <b>${pm.f.mudam.length}</b> de ${pm.f.n} femininos e <b>${pm.n.mudam.length}</b> de ${pm.n.n} neutros${pm.n.mudam.length ? ` (${pm.n.mudam.map((w) => `${de(w, 15)} → ${de(Z.formaCaso(w, "dat", "sg").f, 15)}`).join(", ")})` : ""}. Os masculinos são os mesmos que mudavam no acusativo (${F.ret("alemao/DG04")}). ${Z.primDifere("dat").length ? `E há ${Z.primDifere("dat").length === 1 ? "uma palavra" : Z.primDifere("dat").length + " palavras"} em que o dicionário dá primeiro a forma diferente e aceita também a igual: ${Z.primDifere("dat").map((w) => `${dd(w, 15)} → ${Z.formaCaso(w, "dat", "sg").todas.map((x) => de(x, 15)).join(" ou ")}`).join("; ")}.` : ""}</p>
        <p><b>No plural</b>, há uma regra de verdade. ${fonte("cs_nn_pl")} Os exemplos da fonte no plural:</p>${tabNomes(true)}
        ${F.formula(R`\text{die Kinder} \to \text{den Kinder}\mathbf{n} \qquad \text{die Freunde} \to \text{den Freunde}\mathbf{n} \qquad \text{die Frauen} \to \text{den Frauen} \qquad \text{die Autos} \to \text{den Autos}`, "Dativo plural: -n, a não ser que o plural já termine em -n ou em -s")}
        ${F.demo("A regra do -n, medida", R`<p><b>Regra (da fonte).</b> No dativo plural, o substantivo que ainda não termina em -n ou em -s ganha -n.</p>
          <p><b>Com exemplos primeiro.</b> ${["Kind", "Freund", "Frau", "Auto"].filter((w) => Z.formaCaso(w, "dat", "pl")).map((w) => `${de(K("der", w, "nom", "pl"), 15)} → ${de(K("der", w, "dat", "pl"), 15)}`).join("; ")}.</p>
          <p><b>Medindo.</b> O site parte do nominativo plural do dicionário, aplica a regra e compara com o dativo plural do dicionário, nos ${ppl.n} substantivos do banco que têm plural.</p>
          <p><b>Resultado.</b> A regra dá a forma do dicionário em <b>${ppl.ok.length}</b> dos ${ppl.n}: ${ppl.ganha.length} ganham -n, ${ppl.jaN.length} já terminam em -n e ${ppl.emS.length} terminam em -s. ${ppl.erra.length ? `Erra em ${ppl.erra.length}: ${ppl.erra.map((w) => `${de(w, 15)} (plural ${Z.formaCaso(w, "nom", "pl").f}; dativo plural no dicionário: ${Z.formaCaso(w, "dat", "pl").todas.join(" ou ")})`).join(", ")}. Olhando as letras: ${ppl.erra.filter((w) => /a$/.test(Z.formaCaso(w, "nom", "pl").f)).length} deles têm o plural terminado em -a, e a fonte não fala desse caso.` : "Não erra em nenhum."} Contado agora.</p>`)}
        <div id="lab-datplural"></div>`),

      F.secao("pronomes", "Os pronomes pessoais", R`
        <p>A tabela é a do dicionário (verbete ${de("ich", 16)}), agora com três linhas:</p>${tabPron}
        <p>No dativo, ${mudaP.length} das ${T.cols.length} colunas têm forma diferente da do nominativo. Comparando com o acusativo: só ${igAD.map((i) => `${de(T.nom[i], 16)} (${de(T.acc[i], 16)})`).join(" e ")} têm a mesma forma nos dois casos; nos outros, ${difAD.map((i) => `${de(T.acc[i], 15)} / ${de(T.dat[i], 15)}`).join(", ")}.</p>
        ${F.fig(figFrase(fr("Ich gebe dir mein Wort, dass ich pünktlich da bin.")), "Frase de um verbete: dir é o dativo de du.")}
        ${F.caixa("fisico", R`<p>As formas do pronome repetem as terminações do artigo, e isso economiza memória: ${de("dem", 16)} e ${de(T.dat[2], 16)} (masculino e neutro, em -m), ${de("der", 16)} e ${de(T.dat[3], 16)} (feminino, em -r), ${de("den", 16)} e ${de(T.dat[7], 16)} (plural, em -n). É uma comparação de letras feita pelo site nas duas tabelas, não uma regra da fonte.</p>`, "Pense como quem aprende língua")}
        <div id="lab-prondat"></div>`),

      F.secao("preposicoes", "Depois de preposição", R`
        <p>Nem todo dativo é objeto indireto. ${fonte("cs_dat_prep")}</p>${tabPrep(PD)}
        ${F.fig(figFrase(fr("Ich fahre mit dem Bus.")), "mit pede sempre o dativo.")}
        <p>${fonte("cs_dat_prepfunc")} Ou seja: depois de preposição, não se pergunta pelo papel do pedaço na frase; quem manda no caso é a preposição.</p>
        <p><b>As de dois casos.</b> ${fonte("cs_dat_duas")}</p>${tabPrep(P2)}
        <p>O par da fonte: ${fonte("cs_dat_tisch")}</p>
        ${F.fig(figFrase(fr("Das Buch liegt auf dem Tisch")), "O livro está na mesa: lugar, dativo.")}
        ${F.fig(figFrase(fr("Ich lege das Buch auf den Tisch")), "O livro vai para a mesa: direção, acusativo.")}
        ${F.formula(R`\text{lugar (onde está?)} \to \text{dativo} \qquad\qquad \text{direção (para onde vai?)} \to \text{acusativo}`, "As preposições de dois casos: an, auf, hinter, in, neben, über, unter, vor, zwischen (e entlang, na lista da fonte)")}
        <p>O gerador comparou as listas com o dicionário: o verbete de cada preposição baixada traz a marca do caso (${Object.keys(C.prepDic).slice(0, 6).map((p) => `${de(p, 15)}: <span lang="en">${C.prepDic[p].join("; ")}</span>`).join(" · ")}).</p>
        <div id="lab-prepcaso"></div>
        ${F.caixa("pegadinha", R`<p>Em várias frases das fontes a preposição vem colada no artigo: ${de("zur Arbeit", 16)}, ${de("vom Tisch", 16)}. A fonte explica uma delas: ${fonte("cs_dat_zum")} As contrações têm lugar no tema das preposições (${F.ret("alemao/DG14")}); neste tema elas aparecem nas frases sem marca.</p>`, "zum, zur, vom")}
        ${F.caixa("olimpiada", R`<p>Em enunciado de física e de matemática, a diferença entre lugar e direção é a diferença entre um dado e um movimento: "o corpo está <i>sobre a</i> mesa" (dativo) e "o corpo é posto <i>sobre a</i> mesa" (acusativo) usam a mesma preposição. Ler o caso do artigo depois de ${P2.slice(0, 4).map((x) => de(x[0], 15)).join(", ")}… diz qual das duas situações o texto descreve.</p>`)}`),

      F.secao("verbos", "Verbos que pedem dativo", R`
        <p>${fonte("cs_dat_verbos")} ${fonte("cs_dat_verbos_lista")} ${fonte("cs_dat_verbos2")}</p>${tabVerbos}
        <p>O gerador procurou a palavra <span lang="en">dative</span> no verbete de cada um desses verbos no dicionário: achou em ${Object.keys(C.verboDic).filter((v) => C.verboDic[v]).length} dos ${Object.keys(C.verboDic).length}${Object.keys(C.verboDic).filter((v) => !C.verboDic[v]).length ? ` (não achou em ${Object.keys(C.verboDic).filter((v) => !C.verboDic[v]).map((v) => de(v, 15)).join(", ")}, cujo verbete só diz que o verbo é intransitivo)` : ""}.</p>
        ${F.fig(figFrase(fr("Meine Freunde helfen mir.")), "A frase da fonte: quem recebe a ajuda está no dativo.")}
        <p>E um uso com verbo reflexivo. ${fonte("cs_dat_refl")} O par da fonte: ${fonte("cs_dat_wasche1")} ${fonte("cs_dat_wasche2")} Os verbos reflexivos têm tema próprio (${F.ret("alemao/DG15")}).</p>
        ${F.caixa("ponte", R`<p>O russo também tem dativo, com o mesmo papel principal de objeto indireto (${F.ret("russo/RG06")}), e o sânscrito também (${F.ret("sanscrito/SG04")}). O que é do alemão: o caso aparece quase só na palavra da frente, e uma parte grande dos dativos de um texto vem de preposição, não de "a quem".</p>`)}`),

      F.secao("treino", "Treino: completar e escrever", R`<p>Frases das fontes com uma lacuna. As opções são as formas da mesma palavra em outros casos.</p><div id="lab-casolacuna"></div>
        <p>Agora escrevendo artigo e substantivo, no nominativo, no acusativo e no dativo:</p><div id="lab-artescreve"></div>`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O dativo: papel, formas e de onde ele vem.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-casofrase"); e.outerHTML = F.lab("Quem faz e quem recebe", "lab-casofrase"); SIM.deCasoFrase(document.getElementById("lab-casofrase"), F, { banco: "frasesDat" });
    e = document.getElementById("lab-dattroca"); e.outerHTML = F.lab("Do nominativo ao dativo: o que muda", "lab-dattroca"); SIM.deDatTroca(document.getElementById("lab-dattroca"), F);
    e = document.getElementById("lab-datplural"); e.outerHTML = F.lab("O -n do dativo plural: a regra contra o dicionário", "lab-datplural"); SIM.deDatPlural(document.getElementById("lab-datplural"), F);
    e = document.getElementById("lab-prondat"); e.outerHTML = F.lab("Pronomes pessoais: nominativo, acusativo e dativo", "lab-prondat"); SIM.dePronDat(document.getElementById("lab-prondat"), F);
    e = document.getElementById("lab-prepcaso"); e.outerHTML = F.lab("Depois da preposição: dativo, acusativo ou os dois?", "lab-prepcaso"); SIM.dePrepCaso(document.getElementById("lab-prepcaso"), F);
    e = document.getElementById("lab-casolacuna"); e.outerHTML = F.lab("Complete a frase: que forma entra?", "lab-casolacuna"); SIM.deCasoLacuna(document.getElementById("lab-casolacuna"), F, { banco: "frasesDat" });
    e = document.getElementById("lab-artescreve"); e.outerHTML = F.lab("Escreva o artigo e o substantivo", "lab-artescreve"); SIM.deArtEscreve(document.getElementById("lab-artescreve"), F, { casos: ["nom", "acc", "dat"] });
  },
});
