/* Alemão DG09 · Presente e verbos irregulares.
   Nada de memória. As frases sobre pessoa e número, a forma de citação (infinitivo em -(e)n), "tira-se o -(e)n e põem-se as terminações",
   os três ajustes (radical em -t, radical em sibilante, radical em -el ou -er), a troca de vogal na 2ª e na 3ª do singular com os três
   padrões (e → ie, e → i, a → ä), as duas frases sobre os modais, o uso do presente e o presente com sentido de futuro vêm da Wikipedia em
   inglês, "German conjugation". As seis formas do presente de cada verbo vêm da tabela "Conjugation of …" do verbete do Wiktionary em
   inglês (90 verbos, lista V_PT do gerador); as frases são exemplos dos verbetes e da página.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.VERB e SIM.DE.VERBS (GERADOS). O gerador só grava se: a 3ª do singular do
   cabeçalho de cada verbete for a da tabela; os verbos-modelo da Wikipedia tiverem, no dicionário, o mesmo presente; e, em cada frase, o
   verbo marcado for mesmo, pela tabela, o presente do verbo dito na pessoa dita.
   Medido na hora (números do dia da escrita no PROGRESSO.md), sempre contra as tabelas do dicionário, nos verbos não separáveis do banco:
   "radical + terminação" só com as terminações, com os três ajustes da fonte e com o -e- que a fonte não cita (ajuste do site, dito na tela);
   quantos verbos trocam a vogal e em que padrão; em quantos deles, trocada a vogal, o resto é a regra; wir = sie em todo verbo e tempo.
   A fonte NÃO diz quais verbos trocam a vogal: isso vem do dicionário, verbo a verbo, e o tema diz.
   Fora do tema: verbos separáveis (DG10); passado (DG11); modais em uso (DG13; aqui só as formas e as duas frases da fonte); a ordem das
   palavras na frase (DG16); o imperativo e os dois Konjunktiv.
   node tests/tlabsDE.js DG09 refaz as contas por outro caminho. */
F.registrar("alemao/DG09", {
  retoma: ["DG01", "DG04", "DG08"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, VS = DE.VERBS, V = (w) => Z.verbo(w);
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const PES = Z.PESV, PR = Z.PRONV, FINS = Z.V_FINS, pt = (w) => Z.vPt(w), Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const pb = Z.placarPres("base"), pf = Z.placarPres("fonte"), ps = Z.placarPres("site"), pv = Z.placarVogal(), cl = Z.placarClasses(), ig = Z.placarIguais();
    const FRS = Z.verbFrases(), IT = Z.verbItens(), fr = (t) => FRS.find((x) => x.f === t), fm = (f, t, so, lac) => `<span lang="de" style="font-size:${t || 18}px;font-weight:600">${Z.verbFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, so, lac)}</span>`;
    const vg = (s) => (s.match(/[aeiouäöü]+/g) || [])[0];
    const MOD = Z.verbos().filter(Z.vModal), semFim = MOD.filter((w) => Z.vPres(w, 0) === Z.vPres(w, 2)), vogSg = MOD.filter((w) => vg(Z.vPres(w, 0)) !== vg(w));
    const pesNome = (i) => PES[i][0], pron = (i) => PR[i], com = (w, i) => PR[i] + " " + Z.vPres(w, i);
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 400 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const lista = (ws, t = 15) => ws.map((w) => de(w, t)).join(", ");
    const trocaDe = (w) => Z.vogalTroca(w), restoDe = (w) => pv.resto.find((x) => x.w === w);

    /* ---- tabelas ---- */
    const tabPes = `<table class="tb" style="text-align:center"><thead><tr><th>pessoa</th><th>pronome</th><th>terminação</th><th>${de("machen", 15)}</th><th>${de("lernen", 15)}</th></tr></thead><tbody>${PES.map((x, i) => `<tr><th style="text-align:left">${["1ª do singular", "2ª do singular", "3ª do singular", "1ª do plural", "2ª do plural", "3ª do plural e cortesia"][i]}</th><td lang="de">${x[0]}</td><td lang="de" style="font-weight:700;color:var(--materia)">-${FINS[i]}</td><td lang="de" style="font-size:17px">${Z.vPres("machen", i)}</td><td lang="de" style="font-size:17px">${Z.vPres("lernen", i)}</td></tr>`).join("")}</tbody></table>`;
    const tabVerbos = (ws, nivel) => `<table class="tb" style="text-align:center"><thead><tr><th></th>${ws.map((w) => `<th>${de(w, 15)}<br><small>${pt(w)}</small></th>`).join("")}</tr></thead><tbody>${[0, 1, 2, 3, 4, 5].map((i) => `<tr><th style="text-align:left" lang="de">${PR[i]}</th>${ws.map((w) => { const f = Z.vPres(w, i), reg = nivel ? Z.presRegra(w, nivel)[i] : f; return `<td lang="de" style="font-size:17px;${f !== reg ? "color:var(--warn);font-weight:700" : ""}">${f}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
    const tabNiveis = `<table class="tb" style="text-align:center"><thead><tr><th>regra</th><th>casas certas</th><th>verbos inteiros certos</th></tr></thead><tbody>${[["só as seis terminações", pb], ["com os três ajustes da fonte", pf], ["mais o -e- que a fonte não cita (ajuste do site)", ps]].map(([r, p]) => `<tr><th style="text-align:left">${r}</th><td>${p.ok} de ${p.n}</td><td>${p.inteiros.length} de ${p.verbos}</td></tr>`).join("")}</tbody></table>`;
    const tabVogal = `<table class="tb" style="text-align:center"><thead><tr><th>padrão</th><th>infinitivo</th><th>ich</th><th>du</th><th>er, sie, es</th><th>trocada a vogal, o resto é a regra?</th></tr></thead><tbody>${pv.padroes.flatMap((pd) => pv.por[pd].map((w, k) => { const r = restoDe(w); return `<tr>${k ? "" : `<th rowspan="${pv.por[pd].length}" lang="de" style="font-size:16px">${pd}${VS.padroes.includes(pd) ? "" : "<br><small>fora dos três da fonte</small>"}</th>`}<td lang="de" style="text-align:left">${w} <small style="color:var(--ink2)">${pt(w)}</small></td><td lang="de">${Z.vPres(w, 0)}</td><td lang="de" style="font-weight:700">${Z.vPres(w, 1)}</td><td lang="de" style="font-weight:700">${Z.vPres(w, 2)}</td><td>${r.ok ? "sim" : `<span style="color:var(--warn)">não: daria <span lang="de">${r.du}, ${r.er}</span></span>`}</td></tr>`; })).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "Presente", sub: "radical + final", ramos: [
      { nome: "singular", sub: "", folhas: [{ rot: "ich", forma: "-e" }, { rot: "du", forma: "-st" }, { rot: "er", forma: "-t" }] },
      { nome: "plural", sub: "", folhas: [{ rot: "wir", forma: "-en" }, { rot: "ihr", forma: "-t" }, { rot: "sie", forma: "-en" }] },
      { nome: "ajustes", sub: "da fonte", folhas: [{ rot: "-t", forma: Z.vPres("arbeiten", 1) }, { rot: "s ß z", forma: "du " + Z.vPres("reisen", 1) }, { rot: "-el", forma: "wir " + Z.vPres("sammeln", 3) }] },
      { nome: "vogal", sub: "du e er", folhas: [{ rot: "e → i", forma: Z.vPres("geben", 2) }, { rot: "e → ie", forma: Z.vPres("sehen", 2) }, { rot: "a → ä", forma: Z.vPres("fahren", 2) }] },
      { nome: "sein", sub: "", folhas: [{ rot: "sg.", forma: [0, 1, 2].map((i) => Z.vPres("sein", i)).join(" ") }, { rot: "pl.", forma: [3, 4].map((i) => Z.vPres("sein", i)).join(" ") }] },
      { nome: "haben", sub: "", folhas: [{ rot: "du", forma: Z.vPres("haben", 1) }, { rot: "er", forma: Z.vPres("haben", 2) }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- listas para sorteio ---- */
    const sib = (w) => Z.vSibilante(Z.vRadical(w).st), comE = (w) => Z.vPedeE(Z.vRadical(w).st, "fonte");
    const REG = cl.regular.filter((w) => !/ieren$/.test(w) || true), SIMPLES = REG.filter((w) => !sib(w) && !comE(w) && Z.vRadical(w).fim === "en");
    const COM_T = REG.filter(comE), COM_S = REG.filter(sib), COM_EL = REG.filter((w) => Z.vRadical(w).fim === "n" && /e[lr]n$/.test(w));
    const VOG = pv.com, TRES = ["sein", "haben", "werden"], RADS = ["machen", "sammeln", "wandern", "arbeiten", "reisen", "lernen", "handeln"].filter(V);
    const F_ALT = ["-e.", "-st.", "-t.", "-en."], Q_ALT = ["ich.", "du.", "er, sie, es ou ihr.", "wir ou sie (plural)."], fimIdx = (i) => [0, 1, 2, 3, 2, 3][i];
    const P_ALT = VS.padroes.map((x) => x + ".").concat(["Nenhum: a vogal fica."]);
    const porqueReg = (w, i) => { const { st } = Z.vRadical(w), l = Z.presPassos(w, i, "fonte"); return R`<p>Radical: ${de(st + "-", 16)} (o infinitivo ${de(w, 15)} sem o final). Terminação de ${de(PR[i], 15)}: -${FINS[i]}.${l.length ? " Ajuste: " + l.join("; ") + "." : ""} Forma: <b>${de(Z.vPres(w, i), 17)}</b>, como na tabela do dicionário.</p>`; };
    const capIgual = (modelo, s) => (/^[A-Z\u00c4\u00d6\u00dc]/.test(modelo) ? Mai(s) : s);

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Do infinitivo à forma, passo a passo",
      casos: [
        { nome: "Fácil: radical mais terminação", gerar: (p) => { const w = p ? "lernen" : F.escolha(SIMPLES), i = p ? 4 : Math.floor(Math.random() * 6), { st } = Z.vRadical(w);
          return { enun: R`<p>Conjugue ${de(w, 18)} (${pt(w)}) no presente, para o sujeito ${de(PR[i], 18)} (${PES[i][1]}).</p>`, fig: cart(PR[i] + " ____", w + " · presente"),
            passos: [R`<p>(i) A fonte: ${fonte("vb_citacao")} O infinitivo é ${de(w, 16)}.</p>`, R`<p>(ii) ${fonte("vb_troca")} Sem o final ${de("-en", 15)}, sobra o radical ${de(st + "-", 16)}.</p>`, R`<p>(iii) A terminação de ${de(PR[i], 15)} é -${FINS[i]}.</p>`, R`<p>(iv) Resposta: <b>${de(com(w, i))}</b>, igual à tabela do dicionário.</p>`], resp: com(w, i) }; } },
        { nome: "Médio: um dos três ajustes", gerar: (p) => { const w = p ? "arbeiten" : F.escolha(COM_T.concat(COM_S, COM_EL)), i = p ? 1 : sib(w) ? 1 : Z.vRadical(w).fim === "n" ? F.escolha([3, 5]) : F.escolha([1, 2, 4]), { st } = Z.vRadical(w), base = Z.presRegra(w, "base")[i], l = Z.presPassos(w, i, "fonte");
          return { enun: R`<p>Conjugue ${de(w, 18)} (${pt(w)}) no presente, para ${de(PR[i], 18)}. Cuidado: o radical pede um ajuste.</p>`, fig: cart(PR[i] + " ____", w + " · presente"),
            passos: [R`<p>(i) O radical: ${de(st + "-", 16)}.</p>`, R`<p>(ii) Só com a terminação de ${de(PR[i], 15)}, sairia ${de(base, 16)}.</p>`, R`<p>(iii) O ajuste: ${l.join("; ")}. A fonte: ${fonte(comE(w) ? "vb_t" : sib(w) ? "vb_sibilante" : "vb_el_er")}</p>`, R`<p>(iv) Resposta: <b>${de(com(w, i))}</b>, igual à tabela do dicionário.</p>`], resp: com(w, i) }; } },
        { nome: "Difícil: a vogal que troca", gerar: (p) => { const w = p ? "geben" : F.escolha(VOG), i = p ? 2 : F.escolha([1, 2]), t = trocaDe(w), r = restoDe(w), reg = Z.presRegra(w, "fonte")[i], cand = i === 1 ? r.du : r.er;
          return { enun: R`<p>Conjugue ${de(w, 18)} (${pt(w)}) no presente, para ${de(PR[i], 18)}. O dicionário dá ${de("ich " + Z.vPres(w, 0), 17)} e ${de("wir " + Z.vPres(w, 3), 17)}.</p>`, fig: cart(PR[i] + " ____", w + " · troca de vogal"),
            passos: [R`<p>(i) Sem troca, a regra daria ${de(reg, 16)}.</p>`, R`<p>(ii) A fonte: ${fonte("vb_vogal")} Este verbo é um deles (quem diz é o dicionário, verbo a verbo): ${de(t.padrao, 16)}${VS.padroes.includes(t.padrao) ? ", um dos três padrões da fonte" : ", fora dos três padrões da fonte"}.</p>`, R`<p>(iii) Com a vogal trocada: ${de(cand, 16)}. ${r.ok ? "É a forma do dicionário." : `O dicionário dá outra coisa: ${de(Z.vPres(w, i), 16)}. Neste verbo, além da vogal, a escrita do radical ou da terminação também muda, e só a tabela resolve.`}</p>`, R`<p>(iv) Resposta: <b>${de(com(w, i))}</b>. No plural nada troca: ${de(com(w, 4), 16)}.</p>`], resp: com(w, i) }; } },
      ],
    });

    /* ---- exercícios ---- */
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const i = p ? 1 : Math.floor(Math.random() * 6), k = fimIdx(i);
        return { enun: R`<p>No presente de um verbo regular, qual é a terminação para o sujeito ${de(PR[i], 18)} (${PES[i][1]})?</p>`, fig: cart(PR[i] + " mach____", "machen · presente"), alts: F_ALT, certa: "ABCD"[k], resp: F_ALT[k], dicas: [R`<p>São seis pessoas e quatro terminações diferentes.</p>`, R`<p>Tabela "Seis pessoas, seis terminações": ${PR.map((x, j) => `${x} -${FINS[j]}`).join(", ")}.</p>`], sol: R`<p>${de(PR[i], 16)} leva <b>-${FINS[i]}</b>: ${de(com("machen", i), 17)}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const w = p ? "wohnen" : F.escolha(SIMPLES), i = p ? 2 : Math.floor(Math.random() * 6);
        return { enun: R`<p>Escreva o presente de ${de(w, 18)} (${pt(w)}) para ${de(PR[i], 18)}. Só o verbo, sem o pronome.</p>`, fig: cart(PR[i] + " ____", w), txt: { v: Z.vPresTodas(w, i), teclado: "de", rot: "o verbo" }, resp: Z.vPres(w, i), dicas: [R`<p>Tire o ${de("-en", 15)} do infinitivo e ponha a terminação da pessoa.</p>`, R`<p>A terminação de ${de(PR[i], 15)} é -${FINS[i]}.</p>`], sol: porqueReg(w, i) }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = p ? "sammeln" : F.escolha(RADS), st = Z.vRadical(w).st, a5 = SIM.alt5(st + "-", [w.slice(0, -1) + "-", w.slice(0, -2) + "-", w.slice(0, -3) + "-", w + "-", w.slice(0, -4) + "-"], p);
        return { enun: R`<p>Qual é o radical de ${de(w, 18)} (${pt(w)}), isto é, o que sobra quando se tira o final do infinitivo?</p>`, fig: cart(w, "radical = ?"), ...a5, resp: st + "-", dicas: [R`<p>A fonte diz que o infinitivo é a forma nua do verbo mais -(e)n: o final pode ser -en ou só -n.</p>`, R`<p>Depois de -el e de -er, o final é só -n.</p>`], sol: R`<p>${/e[lr]n$/.test(w) ? `${fonte("vb_el_er")} O final é só -n` : `O final é -en`}: o radical é <b>${de(st + "-", 17)}</b>. Confira: ${de("ich " + Z.vPres(w, 0), 16)}, ${de("wir " + Z.vPres(w, 3), 16)}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const w = p ? "machen" : F.escolha(Z.verbos()), L = Z.vLinha(w), prim = L.map((f, i) => (L.indexOf(f) === i ? 1 : 0)), v = prim.filter(Boolean).length;
        return { enun: R`<p>As seis formas do presente de ${de(w, 17)} (${pt(w)}), na ordem ${PR.join(", ")}: ${L.map((f) => de(f, 16)).join(", ")}. Quantas formas <b>diferentes</b> há aí?</p>`, fig: cart(w, "seis pessoas, quantas formas?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(prim)} if x == 1])`, dicas: [R`<p>Conte cada forma uma vez só.</p>`, R`<p>${de("wir", 15)} e ${de("sie", 15)} (plural) têm sempre a mesma forma.</p>`], sol: R`<p>Formas diferentes: ${Z.vDistintas(w).map((f) => de(f, 15)).join(", ")}. São ${v}. A fonte: ${fonte("vb_iguais")}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const k = p ? IT.findIndex((x) => FRS[x.fi].f === "Ich lerne Spanisch.") : Math.floor(Math.random() * IT.length), f = FRS[IT[k].fi], x = f.p[IT[k].pi], ops = Z.vDistintas(x.v).map((y) => capIgual(x.t, y) + "."), a5 = SIM.alt5(x.t + ".", ops, p);
        return { enun: R`<p>Frase da fonte, com o verbo ${de(x.v, 16)} (${pt(x.v)}) escondido: ${fm(f, 19, IT[k].pi, true)} (${f.pt}) Que forma completa a frase?</p>`, fig: cart(x.v, "que forma?"), ...a5, resp: x.t, dicas: [R`<p>Ache o sujeito: é ele que escolhe a terminação.</p>`, R`<p>O sujeito pede a pessoa de ${de(x.pessoas.map((i) => PR[i]).join(", "), 15)}.</p>`], sol: R`<p>${fm(f, 17, IT[k].pi)} ${Mai(Z.verbPorque(x))}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const w = p ? "spielen" : F.escolha(SIMPLES), i = p ? 5 : Math.floor(Math.random() * 6), k = fimIdx(i), f = Z.vPres(w, i);
        return { enun: R`<p>A forma ${de(f, 19)} é do presente de ${de(w, 16)} (${pt(w)}). Com que sujeito ela combina?</p>`, fig: cart("____ " + f, "quem fala?"), alts: Q_ALT, certa: "ABCD"[k], resp: Q_ALT[k], dicas: [R`<p>Olhe o fim da palavra.</p>`, R`<p>-e: ich; -st: du; -t: er e ihr; -en: wir e sie.</p>`], sol: R`<p>${de(f, 16)} termina em -${FINS[i]}: combina com ${Z.vQuem(w, f).map((j) => de(PR[j], 15)).join(" e ")}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const w = p ? "arbeiten" : F.escolha(COM_T), i = p ? 2 : F.escolha([1, 2, 4]);
        return { enun: R`<p>Escreva o presente de ${de(w, 18)} (${pt(w)}) para ${de(PR[i], 18)}. Só o verbo.</p>`, fig: cart(PR[i] + " ____", w + " · radical em -t"), txt: { v: Z.vPresTodas(w, i), teclado: "de", rot: "o verbo" }, resp: Z.vPres(w, i), dicas: [R`<p>O radical termina em -t: tente dizer o radical colado na terminação.</p>`, R`<p>Entra um -e- entre o radical e a terminação.</p>`], sol: R`<p>${fonte("vb_t")}</p>${porqueReg(w, i)}` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const w = p ? "heißen" : F.escolha(COM_S), reg = Z.presRegra(w, "base")[1];
        return { enun: R`<p>Escreva o presente de ${de(w, 18)} (${pt(w)}) para ${de("du", 18)}. Só o verbo.</p>`, fig: cart("du ____", w + " · radical em sibilante"), txt: { v: Z.vPresTodas(w, 1), teclado: "de", rot: "o verbo" }, resp: Z.vPres(w, 1), dicas: [R`<p>O radical termina em s, ß, z ou x.</p>`, R`<p>Depois desses sons, a terminação -st perde o s.</p>`], sol: R`<p>${fonte("vb_sibilante")} Só com a terminação sairia ${de(reg, 15)}; a forma do dicionário é <b>${de(Z.vPres(w, 1), 17)}</b>, igual à de ${de("er", 15)} (${de(Z.vPres(w, 2), 15)}).</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const w = p ? "fahren" : F.escolha(pv.dentro.concat(amostra(SIMPLES, 6))), t = trocaDe(w), k = t ? VS.padroes.indexOf(t.padrao) : 3;
        return { enun: R`<p>O dicionário dá, para ${de(w, 17)} (${pt(w)}): ${de("ich " + Z.vPres(w, 0), 17)}, ${de("du " + Z.vPres(w, 1), 17)}, ${de("er " + Z.vPres(w, 2), 17)}. Qual dos três padrões de troca de vogal da fonte é este?</p>`, fig: cart(Z.vPres(w, 0) + "  ·  " + Z.vPres(w, 2), "ich · er"), alts: P_ALT, certa: "ABCD"[k], resp: P_ALT[k], dicas: [R`<p>Compare a vogal de ${de("ich", 15)} com a de ${de("er", 15)}.</p>`, R`<p>Se as duas são iguais, não há troca.</p>`], sol: R`<p>${t ? `A vogal de ${de(Z.vPres(w, 0), 15)} é ${de(t.de, 15)} e a de ${de(Z.vPres(w, 2), 15)} é ${de(t.para, 15)}: <b>${t.padrao}</b>.` : `A vogal é a mesma nas três formas: não há troca.`} A fonte: ${fonte("vb_vogal")}</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const w = p ? "sehen" : F.escolha(VOG), i = p ? 2 : F.escolha([1, 2]), t = trocaDe(w);
        return { enun: R`<p>${de(w, 18)} (${pt(w)}) troca a vogal: ${de(t.padrao, 17)}. O dicionário dá ${de("ich " + Z.vPres(w, 0), 16)}. Escreva a forma de ${de(PR[i], 18)}. Só o verbo.</p>`, fig: cart(PR[i] + " ____", w + " · " + t.padrao), txt: { v: Z.vPresTodas(w, i), teclado: "de", rot: "o verbo" }, resp: Z.vPres(w, i), dicas: [R`<p>A troca só acontece com ${de("du", 15)} e com ${de("er, sie, es", 15)}.</p>`, R`<p>Troque a vogal do radical e ponha a terminação. Se o radical termina em sibilante ou em -t, confira na tabela "Verbos que trocam a vogal".</p>`], sol: R`<p>Na tabela do dicionário: <b>${de(com(w, i), 17)}</b>. ${restoDe(w).ok ? "Vogal trocada, e o resto é a regra." : `Neste verbo, trocar a vogal e seguir a regra daria ${de(i === 1 ? restoDe(w).du : restoDe(w).er, 15)}: a escrita muda mais do que a vogal.`}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const ws = p ? ["geben", "kommen", "schlafen", "machen", "lesen"] : amostra(VOG.concat(amostra(cl.regular, 12)), 5), fl = ws.map((w) => (trocaDe(w) ? 1 : 0)), v = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco verbos, com as formas de ${de("ich", 15)} e de ${de("er", 15)} copiadas do dicionário: ${ws.map((w) => `${de(Z.vPres(w, 0), 16)} / ${de(Z.vPres(w, 2), 16)}`).join("; ")}. Em quantos deles a vogal do radical troca?</p>`, fig: cart(ws.map((w) => Z.vPres(w, 2)).join("  ·  "), "em quantos a vogal troca?"), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Compare, par a par, a vogal das duas formas.</p>`, R`<p>Um -e- a mais antes da terminação (radical em -t) não é troca de vogal.</p>`], sol: R`<p>Trocam: ${ws.filter(trocaDe).map((w) => `${de(w, 15)} (${trocaDe(w).padrao})`).join(", ") || "nenhum"}. São ${v}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const w = p ? "sein" : F.escolha(TRES), i = p ? 4 : Math.floor(Math.random() * 6);
        return { enun: R`<p>Escreva o presente de ${de(w, 18)} (${pt(w)}) para ${de(PR[i], 18)} (${PES[i][1]}). Só o verbo.</p>`, fig: cart(PR[i] + " ____", w), txt: { v: Z.vPresTodas(w, i), teclado: "de", rot: "o verbo" }, resp: Z.vPres(w, i), dicas: [R`<p>Este é um dos três verbos que não saem da regra nem da troca de vogal.</p>`, R`<p>Tabela da seção "sein, haben, werden".</p>`], sol: R`<p>${de(w, 16)}: ${Z.vLinha(w).map((f, j) => (j === i ? `<b>${de(PR[j] + " " + f, 16)}</b>` : de(PR[j] + " " + f, 15))).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const certa = "Porque a bola é terceira pessoa do singular, como es: o que conta é a pessoa e o número do sujeito.", a = Z.emb([certa, "Porque ist é a única forma de sein no singular.", "Porque Ball é masculino, e o masculino pede ist.", "Porque depois de artigo o verbo fica sempre no infinitivo."], p ? Z.rng(3) : Math.random);
        return { enun: R`<p>A fonte compara ${de("Der Ball ist rund.", 17)} e ${de("Es ist rund.", 17)} ("A bola é redonda." e "Ela é redonda."). Por que o verbo é o mesmo nas duas?</p>`, fig: cart("Der Ball ist rund.", "ist = ?"), alts: a, certa: "ABCD"[a.indexOf(certa)], resp: certa, dicas: [R`<p>O sujeito não precisa ser um pronome.</p>`, R`<p>Troque o substantivo pelo pronome (${F.ret("alemao/DG08")}) e veja em que linha da tabela ele cai.</p>`], sol: R`<p>${fonte("vb_sujeito")} ${fonte("vb_ball")}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const w = p ? "nehmen" : F.escolha(cl.vogal.concat(cl.e, cl.outro, amostra(cl.regular, 4))), c = Z.presConfere(w, "fonte"), fl = c.ok.map((x) => (x ? 1 : 0));
        return { enun: R`<p>Para ${de(w, 17)} (${pt(w)}), "radical + terminação", com os três ajustes da fonte, dá: ${c.r.map((f) => de(f, 16)).join(", ")}. O dicionário dá: ${Z.vLinha(w).map((f) => de(f, 16)).join(", ")}. Em quantas das seis casas a regra acerta?</p>`, fig: cart(w, "regra × dicionário"), num: { v: c.n, tol: 0.001, un: "" }, resp: String(c.n), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Compare casa a casa, na ordem ${PR.join(", ")}.</p>`, R`<p>Quando há troca de vogal, as casas que fogem são as de ${de("du", 15)} e de ${de("er", 15)}.</p>`], sol: R`<p>A regra acerta em ${c.n}. ${c.n === 6 ? "Verbo regular." : `Foge em: ${c.ok.map((x, j) => (x ? null : `${de(PR[j], 15)} (${de(c.r[j], 15)} em vez de ${de(Z.vPres(w, j), 15)})`)).filter(Boolean).join(", ")}.`}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = p ? "können" : F.escolha(MOD), f = Z.vPres(w, 2), a5 = SIM.alt5(f + ".", Z.vDistintas(w).concat([Z.presRegra(w, "base")[2], f + "t", f + "e"]).map((y) => y + "."), p);
        return { enun: R`<p>${de(w, 18)} (${pt(w)}) é um dos verbos de que a fonte diz: a vogal muda no singular, e a 1ª e a 3ª pessoa ficam sem terminação. O dicionário dá ${de("ich " + Z.vPres(w, 0), 17)}. Qual é a forma de ${de("er", 17)}?</p>`, fig: cart("er ____", w), ...a5, resp: f, dicas: [R`<p>A 3ª pessoa do singular fica sem terminação, como a 1ª.</p>`, R`<p>Então ${de("er", 15)} tem a mesma forma de ${de("ich", 15)}.</p>`], sol: R`<p>${fonte("vb_modal_fim")} ${de("ich " + Z.vPres(w, 0), 16)}, <b>${de("er " + f, 17)}</b>. Com a regra comum sairia ${de(Z.presRegra(w, "base")[2], 15)}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const k = p ? IT.findIndex((x) => FRS[x.fi].f === "Er sieht nicht gut.") : Math.floor(Math.random() * IT.length), f = FRS[IT[k].fi], x = f.p[IT[k].pi];
        return { enun: R`<p>Frase da fonte, com o verbo ${de(x.v, 16)} (${pt(x.v)}) escondido: ${fm(f, 19, IT[k].pi, true)} (${f.pt}) Escreva o verbo.</p>`, fig: cart(x.v, "escreva a forma"), txt: { v: [x.t], teclado: "de", rot: "o verbo" }, resp: x.t, dicas: [R`<p>Ache o sujeito e a pessoa dele.</p>`, R`<p>A pessoa é a de ${de(x.pessoas.map((i) => PR[i]).join(", "), 15)}; confira se o verbo troca a vogal ou é um dos três irregulares.</p>`], sol: R`<p>${fm(f, 17, IT[k].pi)} ${Mai(Z.verbPorque(x))}.</p>` }; } }),
    ];

    const cN = Z.presConfere("nehmen", "fonte"), rH = restoDe("halten"), f1 = fr("Ich weiß, wo du bist."), f2 = fr("Ich denke, also bin ich.");
    const chefao = F.chefao({
      titulo: "Seis casas, três jeitos de errar",
      enun: R`<p>(a) Escreva o radical de ${de("nehmen", 16)} e as seis formas que "radical + terminação" daria. (b) Compare com o dicionário: em quantas casas a regra acerta, e que padrão de troca aparece nas outras? (c) Faça o mesmo com ${de("halten", 16)}: troque a vogal, aplique os ajustes da fonte e compare com o dicionário. O que sobra de diferença? (d) Escreva as seis formas de ${de("sein", 16)} e diga quantas delas a regra acerta. (e) Nos verbos não separáveis do banco do site, quantos saem inteiros só com as terminações, com os três ajustes da fonte e com o ajuste a mais do site? (f) Que verbo do banco troca a vogal fora dos três padrões da fonte? (g) A fonte diz que ${de("wir", 15)} e ${de("sie", 15)} têm sempre a mesma forma. Em quantas linhas das tabelas do banco isso foi conferido? E em que verbo essa forma do presente não é igual ao infinitivo? (h) Nas frases da fonte ${de("Ich weiß, wo du bist.", 16)} e ${de("Ich denke, also bin ich.", 16)}, ache os verbos, diga o infinitivo e a pessoa de cada um.</p>`,
      fig: cart("nimmt  ·  hält  ·  ist", "regra, vogal, tabela"),
      dicas: [R`<p>(a) a (c): a tabela "Verbos que trocam a vogal" e o laboratório de montar.</p>`, R`<p>(d) a (g): as três medidas do tema; elas são recalculadas quando a página abre.</p>`, R`<p>(h): o laboratório das frases da fonte; ${de("weiß", 15)} é de um verbo sem terminação na 1ª e na 3ª pessoa.</p>`],
      sol: R`<p><b>(a)</b> Radical ${de(Z.vRadical("nehmen").st + "-", 15)}; a regra daria ${cN.r.map((f) => de(f, 15)).join(", ")}.</p>
        <p><b>(b)</b> O dicionário: ${Z.vLinha("nehmen").map((f) => de(f, 15)).join(", ")}. A regra acerta em ${cN.n} das 6; nas de ${de("du", 14)} e de ${de("er", 14)} a vogal troca (${trocaDe("nehmen").padrao}), e a escrita do radical também muda: só trocar a vogal daria ${de(restoDe("nehmen").du, 15)} e ${de(restoDe("nehmen").er, 15)}.</p>
        <p><b>(c)</b> ${de("halten", 15)}: padrão ${trocaDe("halten").padrao}. Vogal trocada e ajustes da fonte: ${de(rH.du, 15)} e ${de(rH.er, 15)}. O dicionário: ${de(Z.vPres("halten", 1), 15)} e ${de(Z.vPres("halten", 2), 15)}. Sobra o -e- do radical em -t, que nestas duas casas não entra; no plural ele entra: ${de("ihr " + Z.vPres("halten", 4), 15)}.</p>
        <p><b>(d)</b> ${Z.vLinha("sein").map((f, i) => de(PR[i] + " " + f, 15)).join(", ")}. A regra acerta ${Z.presConfere("sein", "fonte").n} das 6.</p>
        <p><b>(e)</b> De ${pb.verbos} verbos: ${pb.inteiros.length} só com as terminações, ${pf.inteiros.length} com os três ajustes da fonte e ${ps.inteiros.length} com o ajuste a mais do site (em casas: ${pb.ok}, ${pf.ok} e ${ps.ok} de ${pb.n}).</p>
        <p><b>(f)</b> ${pv.fora.map((x) => de(x, 15)).join(", ")}.</p>
        <p><b>(g)</b> Em ${ig.ok} de ${ig.n} linhas (${ig.verbos} verbos, quatro tempos cada um). No presente, a forma de ${de("wir", 14)} só não é igual ao infinitivo em: ${lista(ig.naoInf)}.</p>
        <p><b>(h)</b> ${[f1, f2].map((f) => f.p.map((x) => `${de(x.t, 15)}: ${de(x.v, 14)}, pessoa de ${x.pessoas.map((i) => PR[i]).join(" ou ")}`).join("; ")).join("; ")}.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Presente e verbos irregulares</h2>
        <p>${de("ich fahre", 20)} é "eu vou (de carro)". Com ${de("wir", 18)}, é ${de("wir fahren", 20)}. E com ${de("er", 18)}? Não é o que a regra manda. O presente alemão tem seis pessoas, quatro terminações e três jeitos de fugir da regra, e todos cabem neste tema.</p></div>
        ${F.chute({ q: "O dicionário dá \"ich fahre\" e \"wir fahren\". Qual é a forma de \"er\" (ele)?", ops: ["er fahrt", "er fährt", "er fahret", "er fahren"], certa: 1, exp: "A terminação de er é -t, mas fahren é um dos verbos que trocam a vogal com du e com er: a vira ä. No dicionário: du fährst, er fährt. No plural a vogal volta: ihr fahrt." })}`),

      F.secao("laboratorio", "Laboratório: a tabela do presente", R`<p>Escolha um verbo do banco e veja as seis formas, copiadas da tabela do dicionário. O botão de esconder deixa você tentar lembrar antes.</p><div id="lab-verbtabela"></div>`),

      F.secao("ideia", "Seis pessoas, seis terminações", R`
        <p>Em português o verbo muda com a pessoa: eu falo, tu falas, ele fala. Em alemão também. A fonte: ${fonte("vb_pessoa")}</p>
        <p>O ponto de partida é o infinitivo, a forma que está no dicionário. ${fonte("vb_citacao")} E a receita: ${fonte("vb_troca")} Com números primeiro: ${de("machen", 17)} (${pt("machen")}) sem o ${de("-en", 15)} é ${de("mach-", 17)}; para ${de("ich", 15)}, entra -e: ${de("ich " + Z.vPres("machen", 0), 17)}.</p>
        ${tabPes}
        ${F.formula(R`\underbrace{\text{mach}}_{\text{radical}}\mathbf{en} \;\to\; \text{mach} + \{\mathbf{e},\ \mathbf{st},\ \mathbf{t},\ \mathbf{en},\ \mathbf{t},\ \mathbf{en}\}`, "Tira-se o final do infinitivo e põe-se a terminação da pessoa")}
        <p>Repare: seis pessoas, mas só quatro terminações. ${de("er", 15)} e ${de("ihr", 15)} levam -t; ${de("wir", 15)} e ${de("sie", 15)} levam -en. Monte você mesmo, peça por peça:</p>
        <div id="lab-verbmonta"></div>
        <p>O sujeito não precisa ser um pronome. ${fonte("vb_sujeito")} ${fonte("vb_ball")} É a conta do tema dos pronomes (${F.ret("alemao/DG08")}) ao contrário: troque o substantivo pelo pronome e você sabe a linha da tabela.</p>
        ${F.demo("Fato medido: wir e sie, sempre iguais", R`<p><b>Afirmação (da fonte).</b> ${fonte("vb_iguais")}</p>
          <p><b>Com números primeiro.</b> ${de("wir machen", 16)}, ${de("sie machen", 16)}; ${de("wir " + Z.vPres("sein", 3), 16)}, ${de("sie " + Z.vPres("sein", 5), 16)}.</p>
          <p><b>Medida.</b> O site comparou a forma de ${de("wir", 15)} com a de ${de("sie", 15)} (plural) em todas as tabelas do banco: ${ig.verbos} verbos, quatro tempos cada um (presente, passado e os dois Konjunktiv). Iguais em <b>${ig.ok} de ${ig.n}</b> linhas.</p>
          <p><b>De quebra.</b> No presente, essa forma é o próprio infinitivo em ${ig.simples - ig.naoInf.length} dos ${ig.simples} verbos não separáveis. Só não é em: ${lista(ig.naoInf)} (${de("wir " + Z.vPres("sein", 3), 15)}).</p>`)}
        ${F.caixa("fisico", R`<p>Para conjugar, três perguntas, nesta ordem: (1) quem é o sujeito, e que pronome ficaria no lugar dele? (2) qual é o radical do verbo? (3) o verbo é dos que fogem da regra? As duas primeiras são mecânicas. A terceira é o resto deste tema, e a resposta honesta é: o dicionário diz.</p>`, "Pense como quem aprende língua")}`),

      F.secao("ajustes", "Três ajustes que a fonte dá", R`
        <p>Colar a terminação no radical às vezes dá uma palavra difícil de dizer. A fonte lista três consertos.</p>
        <p><b>Radical em -t.</b> ${fonte("vb_t")} ${de("arbeiten", 16)} (${pt("arbeiten")}): radical ${de("arbeit-", 16)}; em vez de ${de(Z.presRegra("arbeiten", "base")[1], 15)}, ${de("du " + Z.vPres("arbeiten", 1), 17)}, ${de("er " + Z.vPres("arbeiten", 2), 17)}, ${de("ihr " + Z.vPres("arbeiten", 4), 17)}.</p>
        <p><b>Radical em sibilante.</b> ${fonte("vb_sibilante")} ${de("reisen", 16)} (${pt("reisen")}): ${de("du " + Z.vPres("reisen", 1), 17)}, e não ${de(Z.presRegra("reisen", "base")[1], 15)}. A forma de ${de("du", 15)} fica igual à de ${de("er", 15)}.</p>
        <p><b>Radical em -el ou -er.</b> ${fonte("vb_el_er")} ${de("sammeln", 16)} (${pt("sammeln")}): ${de("wir " + Z.vPres("sammeln", 3), 17)}, ${de("sie " + Z.vPres("sammeln", 5), 17)}.</p>
        ${tabVerbos(["machen", "arbeiten", "reisen", "sammeln"].filter(V), "base")}
        <p style="color:var(--ink2);font-size:13px">Em cor: as casas em que só as seis terminações não dão a forma do dicionário.</p>
        ${F.formula(R`\text{arbeit} + \mathbf{e} + \text{st} \qquad\quad \text{reis} + \cancel{\text{s}}\text{t} \qquad\quad \text{sammel} + \cancel{\text{e}}\text{n}`, "Os três ajustes: um -e- a mais, um s a menos, um e a menos")}
        ${F.demo("Regra medida: quanto os ajustes resolvem", R`<p><b>Pergunta.</b> Partindo só do infinitivo, quantas formas do presente a regra acerta?</p>
          <p><b>Medida.</b> Nos ${pb.verbos} verbos não separáveis do banco (${pb.n} casas), contra as tabelas do dicionário:</p>${tabNiveis}
          <p><b>O que os números dizem.</b> Os três ajustes da fonte consertam ${pf.ok - pb.ok} casas. Sobra um grupo que a fonte não cita: ${lista(cl.e)}. Neles também entra um -e- (${de("du " + Z.vPres("finden", 1), 15)}, ${de("er " + Z.vPres("öffnen", 2), 15)}), depois de -d e de consoante seguida de m ou n. Essa terceira linha é um <b>ajuste do site</b>, tirado das tabelas, e não uma frase da fonte.</p>
          <p><b>E o que nenhuma regra resolve.</b> ${ps.erram.length} verbos continuam fugindo: é o assunto das duas próximas seções.</p>`)}
        <p>Veja verbo por verbo onde a regra acerta e onde erra:</p><div id="lab-verbregra"></div>
        ${F.caixa("pegadinha", R`<p>A fonte fala de radical em -t; ${de("finden", 15)} tem radical em -d e leva o -e- do mesmo jeito (${de(Z.vPres("finden", 1), 15)}). Quem aplica a frase da fonte ao pé da letra erra ${cl.e.length} verbos do banco. E o contrário também engana: ${de("halten", 15)} tem radical em -t, mas com ${de("du", 15)} e ${de("er", 15)} o dicionário dá ${de(Z.vPres("halten", 1), 15)} e ${de(Z.vPres("halten", 2), 15)}, sem -e-. Motivo na próxima seção.</p>`)}`),

      F.secao("vogal", "A vogal que troca: du e er", R`
        <p>A fonte: ${fonte("vb_vogal")} ${fonte("vb_tres")} ${VS.padroes.map((x) => de(x, 16)).join(", ")}.</p>
        <p>Com números primeiro: ${de("geben", 16)} (${pt("geben")}) dá ${de("ich " + Z.vPres("geben", 0), 16)}, mas ${de("du " + Z.vPres("geben", 1), 17)}, ${de("er " + Z.vPres("geben", 2), 17)}; no plural a vogal volta: ${de("wir " + Z.vPres("geben", 3), 16)}, ${de("ihr " + Z.vPres("geben", 4), 16)}.</p>
        ${F.formula(R`\text{g}\mathbf{e}\text{ben}:\ \text{ich g}\mathbf{e}\text{be} \;\to\; \text{du g}\mathbf{i}\text{bst},\ \text{er g}\mathbf{i}\text{bt} \qquad \text{f}\mathbf{a}\text{hren}:\ \text{ich f}\mathbf{a}\text{hre} \;\to\; \text{du f}\mathbf{\ddot{a}}\text{hrst},\ \text{er f}\mathbf{\ddot{a}}\text{hrt}`, "A troca só acontece na 2ª e na 3ª pessoa do singular")}
        ${F.demo("Fato medido: quem troca, e como", R`<p><b>Medida.</b> O site comparou, em cada verbo não separável do banco, a vogal de ${de("ich", 15)} com a de ${de("er", 15)} nas tabelas do dicionário (os modais ficam à parte). Trocam <b>${pv.com.length} de ${pv.n}</b>:</p>${tabVogal}
          <p><b>Os três padrões da fonte</b> cobrem ${pv.dentro.length} dos ${pv.com.length}. Fora deles: ${pv.fora.map((x) => de(x, 15)).join(", ")}. A fonte diz "usually", e o banco mostra por quê.</p>
          <p><b>E depois da troca?</b> Em ${pv.restoOk.length} dos ${pv.com.length}, basta trocar a vogal e seguir a regra com os ajustes. Em ${pv.restoErra.length} não basta: ${lista(pv.restoErra)}. Neles a escrita do radical ou da terminação também muda (${de("er " + Z.vPres("nehmen", 2), 15)}, ${de("er " + Z.vPres("halten", 2), 15)}).</p>`)}
        <p>Treine a troca:</p><div id="lab-verbvogal"></div>
        ${F.caixa("pegadinha", R`<p>A fonte diz que "certos verbos" trocam a vogal, mas <b>não diz quais</b>. Não há como adivinhar pelo infinitivo: ${de("geben", 15)} troca (${de(Z.vPres("geben", 2), 15)}) e ${de("leben", 15)} não (${de(Z.vPres("leben", 2), 15)}); ${de("fahren", 15)} troca (${de(Z.vPres("fahren", 2), 15)}) e ${de("fragen", 15)} não (${de(Z.vPres("fragen", 2), 15)}). É o dicionário que diz, verbo a verbo. Por isso o verbete traz a 3ª do singular logo no cabeçalho.</p>`)}`),

      F.secao("tres", "sein, haben, werden e os modais", R`
        <p>Três verbos aparecem em toda página e não saem nem da regra nem da troca de vogal. A fonte, sobre os irregulares em geral: ${fonte("vb_irregular")}</p>
        ${tabVerbos(TRES, "fonte")}
        <p style="color:var(--ink2);font-size:13px">Em cor: as casas em que "radical + terminação", com os ajustes da fonte, não dá a forma do dicionário. ${TRES.map((w) => `${de(w, 14)}: ${6 - Z.presConfere(w, "fonte").n} de 6`).join("; ")}.</p>
        <p>${de("sein", 16)} foge em tudo. ${de("haben", 16)} só perde o b em duas casas (${de(Z.vPres("haben", 1), 15)}, ${de(Z.vPres("haben", 2), 15)}). ${de("werden", 16)} troca a vogal como ${de("geben", 15)}, e ainda encurta: ${de(Z.vPres("werden", 1), 15)}, ${de(Z.vPres("werden", 2), 15)}. Nas frases da fonte: ${fm("Es ist Freitag.", 16)} (${fr("Es ist Freitag.").pt}) ${fm("Ich habe ein Auto.", 16)} (${fr("Ich habe ein Auto.").pt}) ${fm("Es wird heißer.", 16)} (${fr("Es wird heißer.").pt})</p>
        <p><b>Os modais.</b> Um grupo pequeno tem o presente com outra cara. A fonte: ${fonte("vb_modal")} ${fonte("vb_modal_fim")}</p>
        ${tabVerbos(MOD)}
        ${F.demo("Fato medido: as duas frases sobre os modais", R`<p><b>Sem terminação na 1ª e na 3ª.</b> Nos ${MOD.length} verbos do banco que o dicionário põe nesse grupo (os seis modais e ${de("wissen", 15)}, ${pt("wissen")}), a forma de ${de("ich", 15)} é igual à de ${de("er", 15)} em <b>${semFim.length} de ${MOD.length}</b>.</p>
          <p><b>Vogal diferente no singular.</b> A vogal de ${de("ich", 15)} é diferente da do infinitivo em <b>${vogSg.length} de ${MOD.length}</b>${vogSg.length < MOD.length ? `. Não muda em: ${lista(MOD.filter((w) => !vogSg.includes(w)))} (${de("ich " + Z.vPres(MOD.filter((w) => !vogSg.includes(w))[0], 0), 15)}). A frase da fonte diz "todos", e a tabela do dicionário mostra a exceção` : ""}.</p>
          <p>O uso dos modais na frase, com o segundo verbo no fim, fica para ${F.ret("alemao/DG13")}. Aqui, só as formas.</p>`)}`),

      F.secao("uso", "Para que serve o presente", R`
        <p>O alemão tem um presente só para duas coisas que o português separa. A fonte: ${fonte("vb_presente_uso")} Na prática: ${fm("Ich esse einen Apfel.", 17)} serve para "eu como uma maçã" e para "eu estou comendo uma maçã". As traduções das frases deste tema escolhem uma das duas, conforme a tradução inglesa da fonte.</p>
        <p>E serve também para o futuro. ${fonte("vb_futuro_coloquial")} ${fm("Morgen kaufe ich Lebensmittel.", 17)} (${fr("Morgen kaufe ich Lebensmittel.").pt}) O português faz igual: "amanhã eu compro".</p>
        <p>Um detalhe de registro: ${fonte("vb_e_ich")}</p>
        ${F.caixa("pegadinha", R`<p>Repare na ordem de ${de("Morgen kaufe ich", 16)}: o verbo vem antes do sujeito. A posição do verbo na frase é assunto de ${F.ret("alemao/DG16")}; aqui, o que importa é que a terminação continua sendo a de ${de("ich", 15)}, esteja ele onde estiver. Nas perguntas é a mesma coisa: ${fm("Liebst du mich?", 16)} (${fr("Liebst du mich?").pt})</p>`)}`),

      F.secao("treino", "Treino: reconhecer, completar, escrever", R`<p>Primeiro, da forma para a pessoa: quem pode ser o sujeito?</p><div id="lab-verbquem"></div>
        <p>Agora nas frases da fonte, com o verbo escondido:</p><div id="lab-verbfrase"></div>
        <p>E, por fim, escrevendo (o teclado da tela tem ä, ö, ü e ß):</p><div id="lab-verbescreve"></div>
        ${F.caixa("olimpiada", R`<p>Num enunciado, o sujeito quase nunca é "eu": é uma coisa, e a fonte lembra que coisa é terceira pessoa (${de("Der Ball ist rund.", 15)}). Então as formas que você mais vai ler são a de ${de("er, sie, es", 15)} e a do plural, e é justamente na 3ª do singular que a vogal troca: ${["fallen", "halten", "tragen", "geben"].filter(V).map((w) => `${de(w, 15)} → ${de(Z.vPres(w, 2), 15)}`).join("; ")}. Quem procura ${de(Z.vPres("fallen", 2), 15)} no dicionário não acha: o verbete é o infinitivo.</p>`)}
        ${F.caixa("ponte", R`<p>O russo também conjuga o presente por pessoa e também tem verbos em que o radical muda (${F.ret("russo/RG11")}). O sânscrito tem três pessoas, três números e dez classes de presente (${F.ret("sanscrito/SG09")}). E o português troca vogal sem a gente notar: eu durmo, ele dorme.</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O presente: as terminações, os três ajustes da fonte, a troca de vogal e os verbos sein e haben.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-verbtabela"); e.outerHTML = F.lab("A tabela do presente", "lab-verbtabela"); SIM.deVerbTabela(document.getElementById("lab-verbtabela"), F);
    e = document.getElementById("lab-verbmonta"); e.outerHTML = F.lab("Monte o presente: radical mais terminação", "lab-verbmonta"); SIM.deVerbMonta(document.getElementById("lab-verbmonta"), F);
    e = document.getElementById("lab-verbregra"); e.outerHTML = F.lab("A regra do presente contra o dicionário", "lab-verbregra"); SIM.deVerbRegra(document.getElementById("lab-verbregra"), F);
    e = document.getElementById("lab-verbvogal"); e.outerHTML = F.lab("Troca de vogal: du e er", "lab-verbvogal"); SIM.deVerbVogal(document.getElementById("lab-verbvogal"), F);
    e = document.getElementById("lab-verbquem"); e.outerHTML = F.lab("Quem fala? Da forma para a pessoa", "lab-verbquem"); SIM.deVerbQuem(document.getElementById("lab-verbquem"), F);
    e = document.getElementById("lab-verbfrase"); e.outerHTML = F.lab("Nas frases da fonte: complete o verbo", "lab-verbfrase"); SIM.deVerbFrase(document.getElementById("lab-verbfrase"), F);
    e = document.getElementById("lab-verbescreve"); e.outerHTML = F.lab("Escreva a forma do presente", "lab-verbescreve"); SIM.deVerbEscreve(document.getElementById("lab-verbescreve"), F);
  },
});
