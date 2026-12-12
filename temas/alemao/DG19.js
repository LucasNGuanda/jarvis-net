/* Alemão DG19 · Voz passiva.
   Nada de memória. As regras vêm da Wikipedia em inglês: "German conjugation" (a passiva em qualquer tempo, as frases do gramado, a
   construção com man), "German verbs" (os dois tipos de passiva, o infinitivo da passiva, o Perfekt com sein, o objeto no dativo),
   "Passive voice" (processo × estado, os nomes alemães, os verbos que quase só formam a passiva de estado) e "Impersonal passive voice"
   (a passiva sem sujeito). As definições de werden (auxiliar, particípio worden), de von (agente) e de durch e a maior parte das frases
   vêm dos verbetes do Wiktionary em inglês.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.PASSV (GERADO). Cada frase é marcada à mão no gerador (lista FRPV_PT), que
   só grava se: a frase estiver na fonte; o particípio estiver na tabela do verbo; o auxiliar estiver na tabela de werden, de sein ou do
   modal, na pessoa dita; worden / werden estiverem na frase quando o tipo pede e fora dela quando não pede. A POSIÇÃO de cada peça não é
   exigida: é medida na hora (números do dia da escrita no PROGRESSO.md).
   Divergência mostrada sem esconder: a página "German conjugation" escreve "Der Rasen ist gemäht geworden."; o dicionário diz que, como
   auxiliar, o particípio de werden é worden, e a nota de rodapé de "Passive voice" escreve "der Rasen ist gemäht worden". O site segue
   o dicionário nas frases que monta, e geworden nunca é cobrado como erro.
   O que é do site e é dito na tela: a mesma frase em outro tempo (auxiliar da tabela, worden ou werden no fim; refaz 4 de 4 frases do
   gramado), as traduções.
   O que as fontes NÃO dão e o tema não inventa: quando usar von e quando durch; quando preferir man à passiva; a lista dos verbos que
   aceitam passiva. Fora do tema: passiva com bekommen, sein + zu + infinitivo, o particípio declinado como adjetivo.
   node tests/tlabsDE.js DG19 refaz as contas por outro caminho. */
F.registrar("alemao/DG19", {
  retoma: ["DG11", "DG12", "DG17"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, U = DE.PASSV;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`, lin = (t) => `<q lang="de">${t}</q>`;
    const Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const FS = Z.pvFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.pvFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 800 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const P = Z.placarPv(), PM = Z.placarPvMuda(), NT = Z.PV_NT, RC = Z.PV_RECEITA, MV = Z.pvMudaveis(), TM = Z.PV_MUDA, or = (f) => Z.pvOr(f);
    const porque = (f) => Mai(Z.pvPorque(f)) + ".";
    const outro = (f) => F.escolha(TM.filter((t) => t !== f.tipo)), muda = (f, t) => Z.pvMuda(f, t);
    const RAS = fr("Der Rasen wird gemäht.");

    /* ---- tabelas ---- */
    const tabTempos = `<table class="tb"><thead><tr><th>tempo</th><th>receita</th><th>a frase do gramado</th><th>de onde vem</th></tr></thead><tbody>${TM.map((t) => { const m = t === "pres" ? { txt: RAS.f } : muda(RAS, t), na = fr(m.txt); return `<tr><th>${NT[t]}</th><td>${RC[t]}</td><td lang="de" style="font-weight:700">${m.txt}</td><td>${na ? "Wikipedia" : t === "perf" ? "montagem do site; a nota de rodapé da Wikipedia escreve igual" : "montagem do site"}</td></tr>`; }).join("")}<tr><th>${NT.k2}</th><td>${RC.k2}</td><td lang="de" style="font-weight:700">Der Rasen würde gemäht werden.</td><td>Wikipedia</td></tr></tbody></table>`;
    const tabAg = `<table class="tb"><thead><tr><th>frase da fonte</th><th>quem faz a ação</th><th>tradução do site</th></tr></thead><tbody>${FS.filter((f) => f.ag).map((f) => `<tr><td>${fm(f, 15)}</td><td lang="de" style="font-weight:700">${f.ag[0]} ${f.ag[1]}${f.marca ? ` <span lang="en" style="font-weight:400;color:var(--ink3)">(${f.marca})</span>` : ""}</td><td>${f.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabEst = `<table class="tb"><thead><tr><th></th><th>linha da Wikipedia</th><th>no tema</th></tr></thead><tbody><tr><th>processo (werden)</th><td lang="de">${U.din[0]}</td><td>${fm("Der Rasen wird gemäht.", 15)}</td></tr><tr><th>estado (sein)</th><td lang="de">${U.din[1]}</td><td>${fm("Der Rasen ist schon gemäht.", 15)}</td></tr></tbody></table>`;
    const tabSub = `<table class="tb"><thead><tr><th>frase da fonte</th><th>a oração da passiva</th><th>fim da oração</th></tr></thead><tbody>${FS.filter((f) => f.sub).slice(0, 5).map((f) => `<tr><td>${fm(f, 15)}</td><td lang="de">${f.sub}</td><td lang="de" style="font-weight:700">${f.part} ${f.aux}</td></tr>`).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "passiva", sub: "werden + particípio", ramos: [
      { nome: "werden", sub: "o processo", folhas: [{ rot: "", forma: "wird gemäht" }, { rot: "", forma: "wurde gemäht" }] },
      { nome: "o fim", sub: "particípio + …", folhas: [{ rot: "Perfekt", forma: "… worden" }, { rot: "futuro", forma: "… werden" }, { rot: "modal", forma: "… werden" }] },
      { nome: "sein", sub: "o estado", folhas: [{ rot: "", forma: "ist gemäht" }, { rot: "", forma: "ist bedeckt" }] },
      { nome: "quem faz", sub: "se a frase diz", folhas: [{ rot: "", forma: "von der Firma" }, { rot: "", forma: "vom Jubilar" }] },
      { nome: "sem sujeito", sub: "es ou advérbio", folhas: [{ rot: "", forma: "Es wird gespielt" }, { rot: "", forma: "Heute wird …" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Desmontar uma passiva, trocar o tempo e percorrer os cinco tempos",
      casos: [
        { nome: "Fácil: achar as peças e dizer o tempo", gerar: (p) => { const f = p ? fr("Das Hotel wird von der Firma bezahlt.") : F.escolha(FS.filter((x) => !x.sub && x.nf !== "geworden")), o = or(f);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Ache o auxiliar conjugado, o particípio, o que fecha a oração e diga o tempo.</p>`, fig: cart("aux … particípio", "as peças"),
            passos: [R`<p>(i) O auxiliar conjugado é ${de(f.aux, 16)}: ${f.tipo === "modal" ? `forma do modal ${de(f.modal, 16)}` : f.tipo === "perf" || f.tipo === "plus" || f.tipo === "est" ? `forma de ${de("sein", 16)}` : `forma de ${de("werden", 16)}`}.</p>`, R`<p>(ii) O particípio é ${de(f.part, 16)}, do verbo ${de(f.inf, 16)} (${Z.pvV(f.inf).pt}).</p>`, R`<p>(iii) ${f.nf ? `No fim, depois do particípio, vem ${de(f.nf, 16)}.` : "Depois do particípio não vem mais nada da passiva."}${f.ag ? ` Quem faz a ação: ${de(f.ag[0] + " " + f.ag[1], 16)}.` : " A frase não diz quem faz a ação."}</p>`, R`<p>(iv) ${porque(f)} ${fm(f, 17)}</p>`], resp: `${f.aux} / ${f.part}${f.nf ? " / " + f.nf : ""}: ${NT[f.tipo]}` }; } },
        { nome: "Médio: pôr a frase em outro tempo", gerar: (p) => { const f = p ? fr("Der Angeklagte wurde verurteilt.") : F.escolha(MV), t = p ? "perf" : outro(f), m = muda(f, t);
          return { enun: R`<p>Frase da fonte (${NT[f.tipo]}): ${de(f.f, 20)} Escreva a mesma frase no ${NT[t]}.</p>`, fig: cart(NT[f.tipo] + " → " + NT[t], "troca de tempo"),
            passos: [R`<p>(i) Receita do ${NT[t]}: ${RC[t]}.</p>`, R`<p>(ii) A pessoa não muda: o auxiliar ${de(f.aux, 16)} dá lugar a ${de(m.aux, 16)}, no mesmo lugar.</p>`, R`<p>(iii) O particípio ${de(f.part, 16)} fica onde está. ${m.nf ? `Depois dele, no fim, entra ${de(m.nf, 16)}.` : "Nada entra depois dele."}</p>`, R`<p>(iv) Resultado: ${de(m.txt, 18)} (montagem do site, pela mesma troca que refaz as frases do gramado da Wikipedia).</p>`], resp: m.txt }; } },
        { nome: "Difícil: uma frase, cinco tempos", gerar: (p) => { const f = p ? fr("Das Hotel wird von der Firma bezahlt.") : F.escolha(MV), ms = TM.map((t) => (t === f.tipo ? { tempo: t, txt: f.f, aux: f.aux, nf: null } : muda(f, t)));
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Escreva-a nos cinco tempos: presente, Präteritum, Perfekt, Plusquamperfekt e futuro.</p>`, fig: cart("× 5", "um particípio, cinco tempos"),
            passos: ms.map((m, i) => R`<p>(${["i", "ii", "iii", "iv", "v"][i]}) ${Mai(NT[m.tempo])}: ${de(m.txt, 16)}${m.tempo === f.tipo ? " (a frase da fonte)" : ""}</p>`).concat([R`<p>(vi) O particípio ${de(f.part, 16)} é o mesmo nas cinco. Mudam o auxiliar (${ms.map((m) => de(m.aux, 15)).join(", ")}) e o fim: nada, ${de("worden", 15)} ou ${de("werden", 15)}. O presente e o futuro têm o mesmo auxiliar: quem separa os dois é o ${de("werden", 15)} do fim.</p>`]), resp: ms.map((m) => m.txt).join(" ") }; } },
      ],
    });

    /* ---- exercícios ---- */
    const contagem = (n, enun, pool, teste, fig, dicas, fixas) => F.exercicio({ n, nivel: n < 8 ? "Físico" : "Máximo", gerar: (p) => { const sim = pool.filter(teste), nao = pool.filter((f) => !teste(f)), fs = p ? fixas.map(fr) : amostra(amostra(sim, 4).concat(amostra(nao, 4)), 5), fl = fs.map((f) => (teste(f) ? 1 : 0)), v = fl.filter(Boolean).length;
      return { enun: R`<p>Cinco frases das fontes: ${fs.map((f) => de(f.f, 16)).join(" ")} ${enun}</p>`, fig: cart(fig[0], fig[1]), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas, sol: R`<p>${fs.map((f) => `${fm(f, 15)}: ${teste(f) ? "sim" : "não"}`).join("; ")}. Total: ${v}.</p>` }; } });
    const escreveFrase = (n, nivel, fixo, tempos) => F.exercicio({ n, nivel, gerar: (p) => { const f = p ? fr(fixo[0]) : F.escolha(MV.filter((x) => tempos.some((t) => t !== x.tipo))), t = p ? fixo[1] : F.escolha(tempos.filter((x) => x !== f.tipo)), m = muda(f, t);
      return { enun: R`<p>Frase da fonte (${NT[f.tipo]}): ${de(f.f, 20)} Sentido: ${f.pt} Escreva a frase inteira no <b>${NT[t]}</b> (as maiúsculas contam).</p>`, fig: cart("→ " + NT[t], "a frase inteira"), txt: { v: [m.txt, m.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: m.txt, dicas: [R`<p>Receita do ${NT[t]}: ${RC[t]}.</p>`, R`<p>O auxiliar é ${de(m.aux, 14)}, no lugar de ${de(f.aux, 14)}${m.nf ? `; no fim entra ${de(m.nf, 14)}` : "; nada entra no fim"}.</p>`], sol: R`<p>${de(m.txt, 17)} ${Mai(NT[t])}: ${RC[t]}. Frase montada pelo site.</p>` }; } });
    const QT = FS.filter((f) => f.tipo !== "est" && f.nf !== "geworden"), LI = Z.pvLacunaItens();
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const f = p ? fr("Die Verbrecher wurden in Gewahrsam genommen.") : F.escolha(QT), ops = Z.emb([f.tipo].concat(amostra(Z.PV_TIPOS.filter((t) => t !== f.tipo && t !== "est"), 3)), p ? Z.rng(2) : Math.random), k = ops.indexOf(f.tipo);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Tradução do site: "${f.pt}" Em que tempo (ou com que construção) está a passiva?</p>`, fig: cart((f.aux + " … " + f.part).length > 15 ? f.aux + " …" : f.aux + " … " + f.part, "que tempo?"), alts: ops.map((t) => Mai(NT[t])), certa: "ABCD"[k], resp: NT[f.tipo], dicas: [R`<p>Olhe o auxiliar conjugado: ${de(f.aux, 14)}.</p>`, R`<p>Olhe o fim da oração: ${f.nf ? `depois do particípio vem ${de(f.nf, 14)}` : "depois do particípio não vem nada"}.</p>`], sol: R`<p>${fm(f, 17)} ${porque(f)}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = p ? fr("Das Buch wird gerade gelesen.") : F.escolha(LI), L = Z.pvLacuna(f), ops = Z.pvOpcoes(f, p ? Z.rng(3) : Math.random), k = ops.indexOf(L.certa);
        return { enun: R`<p>Falta uma palavra nesta frase da fonte: ${fm(f, 20, { lacuna: L.i, semCor: true })} Tradução do site: "${f.pt}" Que palavra falta?</p>`, fig: cart("____", L.alvo === "nf" ? "o fim da oração" : "o auxiliar"), alts: ops.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: L.certa, dicas: [R`<p>${L.alvo === "nf" ? "Falta a palavra que fecha a oração, depois do particípio." : "Falta o auxiliar conjugado: ele combina com o sujeito."}</p>`, R`<p>${Mai(NT[f.tipo])}: ${RC[f.tipo]}.</p>`], sol: R`<p>${fm(f, 17)} ${porque(f)}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const f = p ? fr("Dachziegel werden im Brennofen gebrannt.") : F.escolha(FS.filter((x) => or(x).n >= 4)), o = or(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Contando as palavras da oração da passiva (${de(o.pal.join(" "), 15)}), em que palavra está o particípio ${de(f.part, 16)}?</p>`, fig: cart("1ª, 2ª, … ?", "conte na oração"), num: { v: o.ip + 1, tol: 0.001, un: "ª palavra" }, resp: String(o.ip + 1), py: `len(${JSON.stringify(o.pal.slice(0, o.ip + 1))})`, dicas: [R`<p>A oração tem ${o.n} palavras.</p>`, R`<p>${f.sub ? "Na subordinada, o particípio vem logo antes do auxiliar, que é a última palavra." : f.nf ? `Aqui a última palavra é ${de(f.nf, 14)}; o particípio vem logo antes.` : "Na oração principal sem worden nem werden, o particípio é a última palavra."}</p>`], sol: R`<p>${fm(f, 17)} A oração tem ${o.n} palavras, e ${de(f.part, 15)} é a ${o.ip + 1}ª.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const pool = FS.filter((f) => !f.sub && f.nf !== "geworden" && ["est", "perf", "plus", "pres", "pret"].includes(f.tipo)), f = p ? fr("Die Erde ist mit Schnee bedeckt.") : F.escolha(Math.random() < 0.5 ? pool.filter((x) => x.tipo === "est" || x.tipo === "perf" || x.tipo === "plus") : pool), est = f.tipo === "est";
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Tradução do site: "${f.pt}" A frase conta um processo (passiva com werden) ou descreve um estado (sein + particípio)?</p>`, fig: cart(f.aux + " … " + f.part, "processo ou estado?"), alts: ["Processo: passiva com werden.", "Estado: sein + particípio.", "Nenhum dos dois: é o futuro."], certa: est ? "B" : "A", resp: est ? "estado" : "processo", dicas: [R`<p>${fonte("pv_aux")}</p>`, R`<p>Se a frase tem ${de("worden", 14)}, o auxiliar ${de("sein", 14)} está formando o Perfekt da passiva com werden.</p>`], sol: R`<p>${porque(f)}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const f = p ? fr("Der Rasen wird gemäht.") : F.escolha(MV), t = p ? "perf" : outro(f), m = muda(f, t);
        return { enun: R`<p>Frase da fonte (${NT[f.tipo]}): ${de(f.f, 20)} Para passá-la ao <b>${NT[t]}</b>, que auxiliar conjugado entra no lugar de ${de(f.aux, 16)}? Escreva só essa palavra.</p>`, fig: cart(f.aux + " → ?", NT[t]), txt: { v: [m.aux], teclado: "de", rot: "o auxiliar" }, resp: m.aux, dicas: [R`<p>Receita do ${NT[t]}: ${RC[t]}.</p>`, R`<p>A pessoa é a mesma da frase da fonte.</p>`], sol: R`<p>${de(m.aux, 16)}. A frase fica: ${de(m.txt, 16)} (montagem do site).</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const f = p ? fr("Das Hotel wird von der Firma bezahlt.") : F.escolha(MV), certa = muda(f, "perf").txt, hat = certa.replace(new RegExp("(^| )" + Z.pvAux("perf", f.pes) + " "), (m0, a) => a + Z.pvV("haben").pres[f.pes][0] + " ").replace(/^./, (c) => c.toUpperCase());
        const alts = Z.emb([certa, muda(f, "plus").txt, muda(f, "fut").txt, hat], p ? Z.rng(5) : Math.random), k = alts.indexOf(certa);
        return { enun: R`<p>Frase da fonte (${NT[f.tipo]}): ${de(f.f, 20)} Qual destas é a mesma frase no <b>Perfekt</b>?</p>`, fig: cart("Perfekt = ?", "quatro frases"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: certa, dicas: [R`<p>${fonte("pv_perfsein")}.</p>`, R`<p>Perfekt: ${RC.perf}.</p>`], sol: R`<p>${de(certa, 17)} As outras: ${de(muda(f, "plus").txt, 15)} é o Plusquamperfekt; ${de(muda(f, "fut").txt, 15)} é o futuro; a que usa ${de("haben", 15)} não existe (a fonte: o auxiliar é ${de("sein", 15)}). Frases montadas pelo site.</p>` }; } }),
      contagem(7, "Em quantas delas a passiva está no Präteritum (auxiliar wurde ou wurden, e mais nada depois do particípio)?", QT, (f) => f.tipo === "pret", ["wurde?", "cinco frases"], [R`<p>Procure ${de("wurde", 14)} ou ${de("wurden", 14)}.</p>`, R`<p>${de("wird", 14)} e ${de("werden", 14)} são presente; ${de("war … worden", 14)} é Plusquamperfekt.</p>`], ["Der Rasen wurde gemäht.", "Das Buch wird gerade gelesen.", "Er war geschlagen worden.", "Sie wurde zur neuen Pressesprecherin bestellt.", "Dachziegel werden im Brennofen gebrannt."]),
      escreveFrase(8, "Máximo", ["Der Rasen wird gemäht.", "pret"], ["pres", "pret"]),
      contagem(9, "Em quantas delas a frase diz quem faz a ação (um agente com von, vom ou durch)?", FS.filter((f) => f.tipo !== "est"), (f) => !!f.ag, ["von …?", "cinco frases"], [R`<p>O verbete de von: <q lang="en">${U.defVon}</q>.</p>`, R`<p>Cuidado: nem todo ${de("durch", 14)} é agente. Em ${de("durch das Sieb", 14)}, a preposição diz por onde o caldo passa.</p>`], ["Das Hotel wird von der Firma bezahlt.", "Als nächstes muss die Brühe durch das Sieb passiert werden.", "Die Schutzbekleidung muss vom Arbeitgeber gestellt werden.", "Der Wal wird nicht zu den Fischen gezählt.", "Der Angeklagte wurde verurteilt."]),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const t = p ? "perf" : F.escolha(Z.PV_TIPOS), alts = Z.emb([t].concat(amostra(Z.PV_TIPOS.filter((x) => x !== t), 3)), p ? Z.rng(7) : Math.random), k = alts.indexOf(t);
        return { enun: R`<p>Qual é a receita da passiva no tipo <b>${NT[t]}</b>?</p>`, fig: cart(NT[t].split(" ")[0], "que receita?"), alts: alts.map((x) => Mai(RC[x]) + "."), certa: "ABCD"[k], resp: RC[t], dicas: [R`<p>${fonte("pv_forma")}</p>`, R`<p>No Perfekt e no Plusquamperfekt o auxiliar é ${de("sein", 14)} e o fim é ${de("worden", 14)}; no futuro, com modal e com ${de("würde", 14)}, o fim é ${de("werden", 14)}.</p>`], sol: R`<p>${Mai(NT[t])}: ${RC[t]}. Exemplo: ${fm(FS.find((f) => f.tipo === t && f.nf !== "geworden"), 16)}</p>` }; } }),
      escreveFrase(11, "Máximo", ["Der Angeklagte wurde verurteilt.", "perf"], ["perf"]),
      contagem(12, "Quantas delas são passiva de estado (sein + particípio, sem worden)?", FS.filter((f) => !f.sub && f.nf !== "geworden"), (f) => f.tipo === "est", ["ist … ?", "cinco frases"], [R`<p>${de("ist … worden", 14)} não é estado: é o Perfekt da passiva com werden.</p>`, R`<p>${fonte("pv_aux")}</p>`], ["Die Erde ist mit Schnee bedeckt.", "Wobei ist er gestört worden?", "Der Rasen ist schon gemäht.", "Er war geschlagen worden.", "Der Rasen wird gemäht."]),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const pool = FS.filter((f) => f.sub && or(f).n >= 4), f = p ? fr("Ich habe dafür gesorgt, dass wir nicht gestört werden.") : F.escolha(pool), o = or(f), ini = o.pal.slice(0, o.n - 2), certa = o.pal.join(" ");
        const erradas = [ini.concat([f.aux, f.part]), [ini[0], f.aux].concat(ini.slice(1), [f.part]), [ini[0], f.part, f.aux].concat(ini.slice(1))].map((l) => l.join(" ")).filter((x, i, l) => x !== certa && l.indexOf(x) === i), alts = Z.emb([certa].concat(erradas), p ? Z.rng(4) : Math.random), k = alts.indexOf(certa);
        return { enun: R`<p>Numa frase da fonte, a passiva está numa oração subordinada. As mesmas palavras em várias ordens; só uma é a da fonte. Qual? (Sentido da frase inteira: ${f.pt})</p>`, fig: cart("… particípio + aux", "que ordem?"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: certa, dicas: [R`<p>Na subordinada, o verbo conjugado vai para o fim (${F.ret("alemao/DG17")}).</p>`, R`<p>O verbo conjugado aqui é o auxiliar ${de(f.aux, 14)}; o particípio vem logo antes dele.</p>`], sol: R`<p>${fm(f, 17)} Fim da oração: ${de(f.part + " " + f.aux, 15)}.</p>` }; } }),
      escreveFrase(14, "Máximo", ["Die Verbrecher wurden in Gewahrsam genommen.", "plus"], ["plus", "fut"]),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const pool = FS.filter((f) => f.tipo !== "est"), f = p ? fr("Als nächstes muss die Brühe durch das Sieb passiert werden.") : F.escolha(Math.random() < 0.5 ? pool.filter((x) => x.ag) : pool), certa = f.ag ? (f.ag[0] === "durch" ? "C" : "B") : "D";
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Tradução do site: "${f.pt}" Quem faz a ação de ${de(f.inf, 16)}?</p>`, fig: cart("quem?", "o agente"), alts: ["O sujeito da frase.", "O que vem depois de von ou vom.", "O que vem depois de durch.", "A frase não diz."], certa, resp: f.ag ? f.ag[0] + " " + f.ag[1] : "a frase não diz", dicas: [R`<p>Na passiva, o sujeito é quem SOFRE a ação.</p>`, R`<p>O verbete de von: <q lang="en">${U.defVon}</q>. Um ${de("durch", 14)} que diz por onde algo passa não é agente.</p>`], sol: R`<p>${fm(f, 17)} ${f.ag ? `Quem faz a ação: ${de(f.ag[0] + " " + f.ag[1], 15)}${f.marca ? ` (a fonte marca a frase: ${f.marca})` : ""}.` : `A frase não diz quem faz a ação${/durch das Sieb/.test(f.f) ? `: ${de("durch das Sieb", 15)} diz por onde o caldo passa` : ""}.`}</p>` }; } }),
      escreveFrase(16, "Máximo", ["Das Hotel wird von der Firma bezahlt.", "fut"], TM),
    ];

    const chefao = F.chefao({
      titulo: "A passiva inteira, contada",
      enun: R`<p>Com as ${P.frases} frases do tema: (a) quantas há de cada tipo? (b) Nas orações principais sem worden nem werden, em quantas o particípio é a última palavra? (c) E nas que têm worden ou werden, como é o fim? (d) Nas subordinadas, quem vem primeiro, o particípio ou o auxiliar? (e) Em quantas frases com werden a fonte diz quem faz a ação, e com que preposição? (f) Quais frases não têm sujeito? (g) A troca de tempo que o site faz bate com a Wikipedia? Onde as fontes divergem? (h) Em quantas afirmações o auxiliar é a segunda palavra, e por que não em todas?</p>`,
      fig: cart("werden + particípio", "oito contas"),
      dicas: [R`<p>(a) a (d) e (h): laboratório "Voz passiva: as contas do tema", dois primeiros botões.</p>`, R`<p>(e) e (f): terceiro botão.</p>`, R`<p>(g): quarto botão.</p>`],
      sol: R`<p><b>(a)</b> ${Z.PV_TIPOS.map((t) => `${NT[t]}: ${P.porTipo[t]}`).join("; ")}.</p>
        <p><b>(b)</b> ${P.simples.ult} de ${P.simples.n}.</p>
        <p><b>(c)</b> Particípio + worden / werden, em ${P.comNf.ok} de ${P.comNf.n}.</p>
        <p><b>(d)</b> O particípio, e o auxiliar fecha a oração: ${P.subs.ok} de ${P.subs.n}. Nas principais é o contrário (auxiliar antes): ${P.ordem.antes} de ${P.ordem.pri}.</p>
        <p><b>(e)</b> Em ${P.agente.com} de ${P.agente.n}: ${P.agente.lista.map((x) => de(x, 14)).join("; ")}. Com von ou vom: ${P.agente.von}; com durch: ${P.agente.durch} (frase que a fonte marca como rara e poética).</p>
        <p><b>(f)</b> ${P.imp.map((x) => de(x, 14)).join(" ")}</p>
        <p><b>(g)</b> Bate em ${PM.ok} de ${PM.n} (${PM.linhas.map((x) => x[0]).join("; ")}). A divergência: a página de conjugação escreve ${de(PM.diverge, 14)}; o dicionário e a nota de rodapé da outra página, ${de("worden", 14)}.</p>
        <p><b>(h)</b> Em ${P.ordem.aux2} de ${P.ordem.decl}. O auxiliar ocupa a segunda POSIÇÃO; ele só é a segunda palavra quando o que vem antes tem uma palavra só (${de("Er", 14)}, ${de("Es", 14)}, ${de("Heute", 14)}), e não quando é ${de("Der Rasen", 14)} ou ${de("Die Hälfte der Abteilungen", 14)}.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Voz passiva</h2>
        <p>Duas frases da Wikipedia sobre o mesmo gramado: ${fm("Der Rasen wird gemäht.", 20)} e ${fm("Der Rasen ist schon gemäht.", 20)} Nas duas há um particípio (${de("gemäht", 17)}, cortado). Numa, alguém está cortando a grama; na outra, ela já está cortada. O que muda de uma para a outra é uma palavra só. E como se diz "a grama FOI cortada"?</p>
        ${F.chute({ q: "\"Der Rasen wird gemäht.\" (A grama está sendo cortada.) Como fica essa frase no Perfekt?", ops: ["Der Rasen hat gemäht worden.", "Der Rasen ist gemäht worden.", "Der Rasen wird gemäht sein.", "Der Rasen ist gemäht."], certa: 1, exp: "O Perfekt da passiva usa sein (a passiva não tem objeto no acusativo), o particípio do verbo e, no fim, worden: o dicionário diz que, como auxiliar da passiva, o particípio de werden é worden. A última opção existe, mas é outra coisa: a passiva de estado (a grama está cortada)." })}`),

      F.secao("laboratorio", "Laboratório: a mesma frase em cinco tempos", R`<p>Escolha uma frase da fonte e troque o tempo. Repare no que muda (o auxiliar e o fim) e no que não muda (o particípio e o resto).</p><div id="lab-pvmuda"></div>`),

      F.secao("forma", "werden + particípio, em qualquer tempo", R`
        <p>${fonte("pv_forma")} O dicionário, no verbete ${de("werden", 16)}: <q lang="en">${U.defWerden}</q></p>
        ${F.formula(R`\underbrace{\text{Das Hotel}}_{\text{quem sofre a ação}} \;\; \underbrace{\mathbf{wird}}_{\text{werden conjugado}} \;\; \underbrace{\text{von der Firma}}_{\text{quem faz (se a frase diz)}} \;\; \underbrace{\mathbf{bezahlt}}_{\text{particípio, no fim}}\,.`, "A passiva no presente: o auxiliar na segunda posição e o particípio fechando a oração")}
        ${tabTempos}
        <p>${fonte("pv_perfsein")}: por isso o Perfekt e o Plusquamperfekt da passiva usam ${de("sein", 16)}, e não ${de("haben", 16)}. Exemplo do dicionário: ${fm("Er war geschlagen worden.", 16)}</p>
        ${F.formula(R`\text{Perfekt da passiva} \;=\; \underbrace{\text{ist}}_{\text{sein}} \;+\; \dots \;+\; \underbrace{\text{gemäht}}_{\text{particípio}} \;+\; \underbrace{\mathbf{worden}}_{\text{e não } \textit{geworden}}`, "O particípio de werden, quando ele é o auxiliar da passiva")}
        ${F.caixa("pegadinha", R`<p><b>As fontes divergem aqui, e o tema mostra.</b> A página de conjugação da Wikipedia escreve ${fm("Der Rasen ist gemäht geworden.", 16)} O dicionário diz que, como auxiliar, o particípio de ${de("werden", 15)} é ${de("worden", 15)}; a nota de rodapé da página da voz passiva escreve ${lin("der Rasen ist gemäht worden")}; e as frases de exemplo dos verbetes usam ${de("worden", 15)} (${P.worden.worden} de ${P.worden.n} frases de Perfekt e Plusquamperfekt do tema). O site segue o dicionário. ${de("geworden", 15)} continua sendo o particípio de ${de("werden", 15)} quando ele quer dizer "tornar-se" (${F.ret("alemao/DG12")}).</p>`)}
        <p>Nas frases das fontes: clique nas peças da passiva.</p><div id="lab-pvacha"></div>
        <p>Agora só o tempo:</p><div id="lab-pvtempo"></div>
        <p>E a palavra que falta:</p><div id="lab-pvlacuna"></div>`),

      F.secao("lugar", "Onde fica cada peça", R`
        <p>O gerador do site não exige posição nenhuma: ele confere as formas nas tabelas, e a posição é contada depois, no texto das fontes.</p>
        ${F.demo("Fato medido: o particípio fecha a oração; o que sobra de werden fica depois dele", R`<p><b>Afirmação.</b> Na oração principal, o auxiliar conjugado vem antes e o particípio vai para o fim; se a passiva tem mais uma peça (${de("worden", 15)}, ${de("werden", 15)}), ela vem depois do particípio. Na subordinada, o auxiliar conjugado é que fecha a oração, logo depois do particípio.</p>
          <p><b>Com números primeiro.</b> ${fm("Dachziegel werden im Brennofen gebrannt.", 16)}: 5 palavras, o particípio é a 5ª. ${fm("Die Schutzbekleidung muss vom Arbeitgeber gestellt werden.", 16)}: 7 palavras, o particípio é a 6ª e ${de("werden", 15)} a 7ª. ${fm("Ich habe dafür gesorgt, dass wir nicht gestört werden.", 16)}: na subordinada, ${de("gestört", 15)} é a 4ª de 5 e o auxiliar ${de("werden", 15)} a 5ª.</p>
          <p><b>Medida.</b> Orações principais sem worden nem werden: particípio por último em <b>${P.simples.ult} de ${P.simples.n}</b>. Com worden ou werden: fim "particípio + worden / werden" em <b>${P.comNf.ok} de ${P.comNf.n}</b>. Subordinadas: fim "particípio + auxiliar" em <b>${P.subs.ok} de ${P.subs.n}</b>. O auxiliar vem antes do particípio em ${P.ordem.antes} de ${P.ordem.pri} principais e depois dele em ${P.ordem.depois} de ${P.ordem.sub} subordinadas.</p>
          <p><b>O que a conta não diz.</b> São ${P.frases} frases escolhidas pelo site entre os exemplos das fontes; a medida mostra que elas seguem o esquema, não que ele não tenha exceção.</p>`)}
        ${tabSub}
        <div id="lab-pvregra"></div>
        <p>A oração sem o particípio: onde ele entra?</p><div id="lab-pvlugar"></div>
        ${F.caixa("pegadinha", R`<p>${de("werden", 15)} tem três trabalhos (${F.ret("alemao/DG12")}): com INFINITIVO é futuro (${lin("Ich werde nach Hause gehen.")}); com PARTICÍPIO é passiva (${fm("Das Buch wird gerade gelesen.", 15)}); sozinho é "tornar-se" (${lin("Es wird heißer.")}). No futuro da passiva ele aparece duas vezes, e a Wikipedia comenta a frase: ${fm("Der Rasen wird gemäht werden.", 15)}</p>`)}`),

      F.secao("agente", "Quem faz a ação, e a passiva sem sujeito", R`
        <p>Na passiva, o sujeito é quem sofre a ação. Quem a faz pode nem aparecer: das ${P.agente.n} frases de passiva com werden do tema, só ${P.agente.com} dizem quem é. O verbete de ${de("von", 16)} traz a definição <q lang="en">${U.defVon}</q>; o de ${de("durch", 16)}, <q lang="en">${U.defDurch}</q>.</p>
        ${tabAg}
        <p>As fontes não dizem quando usar uma e quando a outra, e o tema não inventa regra. E nem todo ${de("durch", 15)} é agente: em ${fm("Als nächstes muss die Brühe durch das Sieb passiert werden.", 15)} a preposição diz por onde o caldo passa.</p>
        <div id="lab-pvagente"></div>
        <p><b>Sem sujeito.</b> ${fonte("pv_imp")}. Da frase ativa ${lin("Die Kinder spielen.")} sai ${fm("Es wird gespielt.", 16)} ${fonte("pv_es")} ${fonte("pv_adv")}: ${fm("Heute wird gespielt.", 16)} ${fm("Dort wird gespielt.", 16)} O auxiliar fica na 3ª pessoa do singular.</p>
        <p><b>Objeto no dativo.</b> ${fonte("pv_acus")} As linhas da fonte: ${lin(U.dativo[0])}; ${lin(U.dativo[1])}; ${lin(U.dativo[2])}. O que estava no dativo continua no dativo; exemplo do dicionário, numa subordinada: ${fm("Er besteht darauf, dass dem Druck nicht nachgegeben wird.", 15)} (${de("dem Druck", 15)} é dativo, e a oração não tem sujeito).</p>
        <p><b>Outra saída: man.</b> ${fonte("pv_man")} A linha da fonte: <q lang="en">${U.man}</q></p>
        ${F.caixa("fisico", R`<p>Relatório de laboratório é o lugar natural da passiva: importa o que foi feito com a amostra, não quem fez. A frase da fonte tem a mesma lógica: ${fm("Dachziegel werden im Brennofen gebrannt.", 15)} (telhas são queimadas no forno). Ao ler, faça a pergunta de sempre: qual é o sistema (o sujeito, que sofre a ação), qual é o processo (o particípio) e, se estiver escrito, qual é o agente externo (${de("von …", 15)}).</p>`, "Pense como físico")}`),

      F.secao("estado", "Processo ou estado: werden ou sein", R`
        <p>${fonte("pv_dois")} ${fonte("pv_aux")} ${fonte("pv_part")}</p>
        <p>A outra página dá os nomes: ${fonte("pv_nomes")}.</p>
        ${tabEst}
        <p>${fonte("pv_estat")} As frases da fonte: ${fm("Die Erde ist mit Schnee bedeckt.", 16)} ${fm("Die Straße ist mit Trümmern bedeckt.", 16)} E a que ela dá como errada: <q lang="de">${U.errada.split(" (")[0].replace("- but not: ", "")}</q></p>
        ${F.caixa("pegadinha", R`<p>${de("ist", 15)} + particípio tem três leituras, e só o resto da frase decide: (1) ${fm("Der Rasen ist schon gemäht.", 15)}: passiva de estado, presente. (2) ${fm("Wobei ist er gestört worden?", 15)}: tem ${de("worden", 15)}, então é o Perfekt da passiva com werden. (3) Verbo que faz o Perfekt com ${de("sein", 15)} (${F.ret("alemao/DG11")}): aí nem é passiva. A Wikipedia registra a semelhança: ${fonte("pv_igual")}</p>`)}
        <div id="lab-pvtipo"></div>`),

      F.secao("modal", "Com modal, e os infinitivos da passiva", R`
        <p>A fonte dá o infinitivo da passiva: ${lin(U.inf[0])}. Com um modal conjugado, é esse infinitivo que vai para o fim: ${fm("Nach drei Tagen kann die Vase gebrannt werden.", 16)} ${fm("Die Schutzbekleidung muss vom Arbeitgeber gestellt werden.", 16)} No tema, ${P.porTipo.modal} frases são assim, todas com o fim "particípio + ${de("werden", 15)}".</p>
        <p>O infinitivo do Perfekt da passiva, na mesma página: ${lin(U.inf[1])}. (A página lista também ${lin(U.inf[2])}; o dicionário só dá ${de("worden", 15)} para o auxiliar.)</p>
        ${F.caixa("olimpiada", R`<p>Enunciado e texto técnico em alemão usam muita passiva, e quase sempre sem agente. Tática de leitura: ache o auxiliar (${de("wird", 15)}, ${de("werden", 15)}, ${de("wurde", 15)}, ou um modal) e vá direto ao FIM da oração buscar o particípio: é lá que está o que acontece. Se o fim for ${de("… werden", 15)} depois de um modal, leia "pode ser / tem de ser + particípio": ${fm("Saatgut und Pollen können dabei über weite Distanzen verschleppt werden.", 15)}</p>`)}
        ${F.caixa("ponte", R`<p>O particípio da passiva também pode ir para a frente do substantivo, no lugar de uma oração relativa (${F.ret("alemao/DG18")}): <span lang="de" style="font-weight:600">${DE.REL.part[0]}</span> <span lang="en">${DE.REL.part[1]}</span> Aqui ${de("von ihr", 15)} é o agente e ${de("gemalten", 15)} é o particípio, declinado como adjetivo. A declinação desse particípio fica fora deste tema.</p>`)}
        <p>Para fechar: escreva a frase inteira em outro tempo.</p><div id="lab-pvescreve"></div>`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "A passiva: o processo com werden, o que fecha a oração, o estado com sein, o agente e a passiva sem sujeito.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-pvmuda"); e.outerHTML = F.lab("A mesma frase em outro tempo", "lab-pvmuda"); SIM.dePvMuda(document.getElementById("lab-pvmuda"), F);
    e = document.getElementById("lab-pvacha"); e.outerHTML = F.lab("Clique no auxiliar e no particípio", "lab-pvacha"); SIM.dePvAcha(document.getElementById("lab-pvacha"), F);
    e = document.getElementById("lab-pvtempo"); e.outerHTML = F.lab("Em que tempo está a passiva?", "lab-pvtempo"); SIM.dePvTempo(document.getElementById("lab-pvtempo"), F);
    e = document.getElementById("lab-pvlacuna"); e.outerHTML = F.lab("Que palavra falta na passiva?", "lab-pvlacuna"); SIM.dePvLacuna(document.getElementById("lab-pvlacuna"), F);
    e = document.getElementById("lab-pvregra"); e.outerHTML = F.lab("Voz passiva: as contas do tema", "lab-pvregra"); SIM.dePvRegra(document.getElementById("lab-pvregra"), F);
    e = document.getElementById("lab-pvlugar"); e.outerHTML = F.lab("Onde entra o particípio?", "lab-pvlugar"); SIM.dePvLugar(document.getElementById("lab-pvlugar"), F);
    e = document.getElementById("lab-pvagente"); e.outerHTML = F.lab("A frase diz quem faz a ação?", "lab-pvagente"); SIM.dePvAgente(document.getElementById("lab-pvagente"), F);
    e = document.getElementById("lab-pvtipo"); e.outerHTML = F.lab("Processo ou estado? werden ou sein", "lab-pvtipo"); SIM.dePvTipo(document.getElementById("lab-pvtipo"), F);
    e = document.getElementById("lab-pvescreve"); e.outerHTML = F.lab("Escreva a passiva em outro tempo", "lab-pvescreve"); SIM.dePvEscreve(document.getElementById("lab-pvescreve"), F);
  },
});
