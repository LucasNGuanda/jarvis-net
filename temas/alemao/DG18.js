/* Alemão DG18 · Orações relativas.
   Nada de memória. As regras vêm da Wikipedia em inglês: "German sentence structure", seção "Relative clauses" (as duas variedades, de
   onde vêm o gênero, o número e o caso do pronome, o was depois de alles, etwas, nichts, a vírgula, o particípio no lugar da relativa) e
   "German pronouns", seção "Relative pronouns" (a tabela, welcher mais formal, o pronome que nunca se omite, o verbo no fim). A tabela
   do pronome, os sentidos relativos de was, wo e welcher (com os rótulos colloquial, informal, dialectal, literary) e as notas de uso de
   dessen e deren vêm dos verbetes do Wiktionary em inglês.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.REL (GERADO). Cada frase é marcada à mão no gerador (lista FRL_PT), que só
   grava se: a frase estiver na fonte; o antecedente for forma do substantivo no número dito; o pronome estiver na casa da tabela (caso
   dito × gênero e número do antecedente); depois de preposição, o dicionário der aquele caso a ela; no nominativo, o verbo estiver na
   3ª pessoa do número do antecedente; o verbo for forma conjugada do verbo dito. A POSIÇÃO do verbo, a vírgula e a distância até o
   antecedente não são exigidas: são medidas na hora (números do dia da escrita no PROGRESSO.md).
   O que é do site e é dito na tela: as frases montadas ("Das ist / Das sind" + substantivo de pessoa do banco + pronome da tabela + o
   resto de uma oração relativa da fonte), as traduções, a função dita em palavras (sujeito, objeto direto, objeto no dativo, dono).
   O que as fontes NÃO dão e o tema não inventa: quando preferir welcher; quando wo pode substituir preposição + pronome; a diferença
   entre relativa que restringe e relativa que só comenta; regra para was além da lista alles, etwas, nichts e do que o verbete diz.
   Fora do tema: o pronome demonstrativo der (DG08), a declinação do particípio usado como adjetivo, wer e was sem antecedente.
   Uma frase ficou fora do banco porque o gênero do antecedente não tem tabela para conferir (jeder, jemand, der erste).
   node tests/tlabsDE.js DG18 refaz as contas por outro caminho. */
F.registrar("alemao/DG18", {
  retoma: ["DG17", "DG08", "DG03"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, U = DE.REL;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const FS = Z.rlFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.rlFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 800 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const P = Z.placarRl(), or = (f) => Z.rlOr(f), NC = Z.RL_NC, COLN = Z.RL_COLN, K4 = ["nom", "acc", "dat", "gen"];
    const DER = FS.filter((f) => f.tipo === "der"), DW = FS.filter((f) => f.tipo === "der" || f.tipo === "welcher"), QUIZ = Z.rlQuizItens(), PS = Z.rlPessoas(), dif = Z.rlDifere();
    const M = (w, num, caso) => Z.rlMonta(w, num, caso), sorteiaM = (casos, nums) => M(F.escolha(PS), F.escolha(nums || ["sg", "pl"]), F.escolha(casos));
    const porque = (f) => Mai(Z.rlPorque(f)) + ".";
    const FORMAS = Z.rlFormas(), DD = DW.filter((f) => f.tipo === "der" && f.casos.length > 1).length, WW = DW.filter((f) => f.tipo === "welcher" && f.casos.length > 1);

    /* ---- tabelas ---- */
    const tabRel = `<table class="tb"><thead><tr><th></th>${COLN.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${K4.map((k) => `<tr><th>${NC[k]}</th>${[0, 1, 2, 3].map((j) => { const d = dif.some((x) => x.caso === k && x.col === j); return `<td lang="de" style="font-weight:700;${d ? "color:var(--acc)" : ""}">${Z.rlForma(k, j)}${d ? ` <span style="font-weight:400;font-size:12.5px;color:var(--ink3)">(artigo: ${Z.detForma("der", k, j)})</span>` : ""}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
    const tabTres = `<table class="tb"><thead><tr><th>frase do dicionário</th><th>antecedente</th><th>gênero</th><th>pronome</th><th>tradução do site</th></tr></thead><tbody>${["Ich kenne einen Mann, der das kann.", "Ich kenne eine Frau, die das kann.", "Ich kenne ein Mädchen, das das kann."].map(fr).map((f) => `<tr><td>${fm(f, 16)}</td><td lang="de">${f.ant}</td><td>${COLN[f.col]}</td><td lang="de" style="font-weight:800;color:var(--materia)">${f.rel}</td><td>${f.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabCasos = `<table class="tb"><thead><tr><th>caso do pronome</th><th>por quê</th><th>exemplo da fonte</th><th>frases no tema</th></tr></thead><tbody>${K4.map((k) => { const f = FS.find((x) => x.caso === k); return `<tr><th>${NC[k]}</th><td>${f.prep ? `depois de ${f.prep}, que aqui pede ${NC[k]}` : Z.RL_FUNCAO[k]}</td><td>${fm(f, 15)}<br><span style="font-size:13px;color:var(--ink3)">${f.pt}</span></td><td>${P.porCaso[k]}</td></tr>`; }).join("")}</tbody></table>`;
    const tabGen = `<table class="tb"><thead><tr><th>exemplo das notas de uso do verbete deren</th><th>tradução da fonte (em inglês)</th></tr></thead><tbody>${U.genEx.map(([a, b]) => `<tr><td lang="de" style="font-weight:600">${a}</td><td lang="en">${b}</td></tr>`).join("")}</tbody></table>`;
    const tabOutros = `<table class="tb"><thead><tr><th>palavra</th><th>o que o verbete diz (em inglês)</th><th>exemplo da fonte</th></tr></thead><tbody>${[["was", "Das ist alles, was ich weiß."], ["was", "Sie tanzte gut, was er bewunderte."], ["was", "Siehst du das weiße Haus, was renoviert wird?"], ["wo", "Mein Großvater starb in dem Haus, wo ich geboren wurde."], ["wo", "Das war der Tag, wo wir uns kennen gelernt haben."], ["wo", "Ich bin der, wo das kann."], ["welcher", "Der Mann, welchen sie als ihren Nachbarn erkannte, lag tot auf dem Bürgersteig."]].map(([w, t]) => { const f = fr(t); return `<tr><th lang="de">${w}</th><td lang="en">${f.sent}</td><td>${fm(f, 15)}<br><span style="font-size:13px;color:var(--ink3)">${f.pt}</span></td></tr>`; }).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "relativa", sub: "pronome + verbo no fim", ramos: [
      { nome: "pronome", sub: "quase o artigo", folhas: [{ rot: "", forma: "der, die, das" }, { rot: "gen.", forma: "dessen, deren" }, { rot: "dat. pl.", forma: "denen" }] },
      { nome: "coluna", sub: "o antecedente", folhas: [{ rot: "", forma: "Mann, der" }, { rot: "", forma: "Frau, die" }, { rot: "", forma: "Mädchen, das" }] },
      { nome: "linha", sub: "a função", folhas: [{ rot: "sujeito", forma: "der" }, { rot: "depois de in", forma: "in dem" }, { rot: "dono", forma: "deren" }] },
      { nome: "verbo", sub: "no fim", folhas: [{ rot: "", forma: "…, der das kann" }, { rot: "", forma: "vírgula antes" }] },
      { nome: "outras", sub: "sem tabela", folhas: [{ rot: "", forma: "alles, was" }, { rot: "", forma: "Haus, wo" }, { rot: "literário", forma: "welcher" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Ler a relativa, escolher o pronome e percorrer a tabela",
      casos: [
        { nome: "Fácil: achar o antecedente, o pronome e o caso", gerar: (p) => { const f = p ? fr("Ich kenne ein Mädchen, das das kann.") : F.escolha(DER.filter((x) => !x.frag)), o = or(f);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Ache a oração relativa, o pronome, a palavra que ele retoma e o caso em que ele está.</p>`, fig: cart("… , ? …", "antecedente e pronome"),
            passos: [R`<p>(i) A oração relativa começa depois da vírgula: ${de(f.t, 16)}.</p>`, R`<p>(ii) O pronome relativo é ${de(f.rel, 16)}${f.prep ? `, depois da preposição ${de(f.prep, 16)}` : ", a primeira palavra dela"}.</p>`, R`<p>(iii) Ele retoma ${de(f.ant, 16)}, que é ${COLN[f.col]}${f.col < 3 ? " singular" : ""}: é isso que escolhe a coluna da tabela.</p>`, R`<p>(iv) ${porque(f)} O verbo conjugado ${de(f.v, 16)} é a ${o.iv + 1}ª palavra de ${o.n} da relativa${o.ultimo ? ": a última" : ""}. ${fm(f, 17)}</p>`], resp: `${f.ant} / ${f.rel} / ${NC[f.caso]}` }; } },
        { nome: "Médio: escolher o pronome de uma frase nova", gerar: (p) => { const m = p ? M("Mann", "sg", "dat") : sorteiaM(["acc", "dat", "gen"]);
          return { enun: R`<p>Complete a frase (montada pelo site): ${de(m.ini + " ____ " + m.resto + ".", 20)} Sentido: ${m.pt}.</p>`, fig: cart(m.nome + ", ____", "coluna e linha"),
            passos: [R`<p>(i) O antecedente é ${de(m.nome, 16)}: ${m.num === "pl" ? "plural" : COLN[m.col] + " singular"}. Coluna ${m.num === "pl" ? "do plural" : "do " + COLN[m.col]}.</p>`, R`<p>(ii) O pronome ${Z.RL_FUNCAO[m.caso]}. Linha do ${NC[m.caso]}.</p>`, R`<p>(iii) Na tabela, ${NC[m.caso]} × ${COLN[m.col]}: ${de(m.rel, 17)}.</p>`, R`<p>(iv) Resultado: ${de(m.txt, 18)} O resto da relativa vem de uma frase da fonte: ${de(m.molde.f, 15)}</p>`], resp: m.rel }; } },
        { nome: "Difícil: o mesmo antecedente, quatro funções", gerar: (p) => { const w = p ? "Frau" : F.escolha(PS), num = p ? "sg" : F.escolha(["sg", "pl"]), ms = K4.map((k) => M(w, num, k));
          return { enun: R`<p>Com o antecedente ${de(ms[0].nome, 20)} (${ms[0].num === "pl" ? "plural" : COLN[ms[0].col]}), monte as quatro relativas: o pronome como sujeito, como objeto direto, como objeto no dativo e como dono.</p>`, fig: cart(ms[0].nome + " × 4", "uma coluna, quatro linhas"),
            passos: ms.map((m, i) => R`<p>(${["i", "ii", "iii", "iv"][i]}) ${Mai(NC[m.caso])}: ${de(m.txt, 16)} (${Z.RL_MOLDE_PT[m.caso === "nom" && m.num === "pl" ? "nomPl" : m.caso]})</p>`).concat([R`<p>(v) A coluna não mudou (o antecedente é o mesmo); mudou a linha. ${new Set(ms.map((m) => m.rel)).size < 4 ? `Duas linhas dão a mesma forma (${de(ms[0].rel, 15)}): só a função diz qual é qual.` : "Aqui as quatro formas são diferentes."} Frases montadas pelo site.</p>`]), resp: ms.map((m) => m.rel).join(", ") }; } },
      ],
    });

    /* ---- exercícios ---- */
    const contagem = (n, enun, pool, teste, fig, dicas, fixas) => F.exercicio({ n, nivel: n < 8 ? "Físico" : "Máximo", gerar: (p) => { const sim = pool.filter(teste), nao = pool.filter((f) => !teste(f)), fs = p ? fixas.map(fr) : amostra(amostra(sim, 4).concat(amostra(nao, 4)), 5), fl = fs.map((f) => (teste(f) ? 1 : 0)), v = fl.filter(Boolean).length;
      return { enun: R`<p>Cinco frases das fontes: ${fs.map((f) => de(f.f, 16)).join(" ")} ${enun}</p>`, fig: cart(fig[0], fig[1]), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas, sol: R`<p>${fs.map((f) => `${fm(f, 15)}: ${teste(f) ? "sim" : "não"}`).join("; ")}. Total: ${v}.</p>` }; } });
    const escrevePron = (n, nivel, fixo, casos, nums) => F.exercicio({ n, nivel, gerar: (p) => { const m = p ? M(...fixo) : sorteiaM(casos, nums);
      return { enun: R`<p>Complete com o pronome relativo (frase montada pelo site): ${de(m.ini + " ____ " + m.resto + ".", 20)} Sentido: ${m.pt}. Escreva só o pronome.</p>`, fig: cart(m.nome + ", ____", NC[m.caso]), txt: { v: [m.rel], teclado: "de", rot: "o pronome" }, resp: m.rel, dicas: [R`<p>${de(m.nome, 14)} é ${m.num === "pl" ? "plural" : COLN[m.col]}: essa é a coluna.</p>`, R`<p>O pronome ${Z.RL_FUNCAO[m.caso]}: linha do ${NC[m.caso]}.</p>`], sol: R`<p>${de(m.txt, 17)} ${Z.rlMontaPorque(m)}.</p>` }; } });
    const escreveFrase = (n, fixo, casos, nums) => F.exercicio({ n, nivel: "Máximo", gerar: (p) => { const m = p ? M(...fixo) : sorteiaM(casos, nums);
      return { enun: R`<p>Junte os pedaços numa frase só, com oração relativa (as maiúsculas contam): ${de(m.ini, 19)} + pronome relativo + ${de(m.resto + ".", 19)} Sentido: ${m.pt}.</p>`, fig: cart(m.nome + ", ? …", "a frase inteira"), txt: { v: [m.txt, m.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: m.txt, dicas: [R`<p>Coluna: ${de(m.nome, 14)} é ${m.num === "pl" ? "plural" : COLN[m.col]}. Linha: o pronome ${Z.RL_FUNCAO[m.caso]} (${NC[m.caso]}).</p>`, R`<p>O pronome é ${de(m.rel, 14)}; ele vem logo depois da vírgula, e o resto não muda.</p>`], sol: R`<p>${de(m.txt, 17)} ${Z.rlMontaPorque(m)}. Frase montada pelo site.</p>` }; } });
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const f = p ? fr("Ich kenne eine Frau, die das kann.") : F.escolha(DER), ops = Z.rlOpcoes(f, p ? Z.rng(2) : Math.random), k = ops.indexOf(f.rel);
        return { enun: R`<p>Falta o pronome relativo nesta frase da fonte: ${fm(f, 20, { lacuna: true })} Tradução do site: "${f.pt}" Que palavra falta?</p>`, fig: cart(f.ant + ", ____", "que pronome?"), alts: ops.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: f.rel, dicas: [R`<p>O antecedente é ${de(f.ant, 14)}: ${COLN[f.col]}${f.col < 3 ? " singular" : ""}.</p>`, R`<p>Na relativa, o pronome ${f.prep ? `vem depois de ${de(f.prep, 14)}` : Z.RL_FUNCAO[f.caso]}: ${NC[f.caso]}.</p>`], sol: R`<p>${fm(f, 17)} ${porque(f)}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const pool = FS.filter((f) => f.ant != null && f.tipo !== "welcher" && Z.rlTokens(f).toks.length >= 6), f = p ? fr("Gib mir mal das Buch, das da liegt.") : F.escolha(pool), T = Z.rlTokens(f), outros = amostra(T.toks.map((t) => t.t).filter((w, i) => i !== T.ia && i !== T.ir && w !== f.ant && w.toLowerCase() !== f.rel), 3), alts = Z.emb([f.ant].concat(outros), p ? Z.rng(3) : Math.random), k = alts.indexOf(f.ant);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} A que palavra da frase o relativo ${de(f.rel, 16)} (o que abre a oração ${de(f.t, 15)}) se refere?</p>`, fig: cart("? ← " + f.rel, "o antecedente"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: f.ant, dicas: [R`<p>O antecedente fica antes da vírgula que abre a relativa.</p>`, R`<p>${f.tipo === "der" ? `${de(f.rel, 14)} tem de combinar com ele em gênero e número.` : `Procure a palavra que a relativa explica.`}</p>`], sol: R`<p>${fm(f, 17)} ${porque(f)}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const f = p ? fr("Der Mann, der gerade um die Ecke kommt, ist ein Dieb.") : F.escolha(FS.filter((x) => or(x).n >= 4)), o = or(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Contando só as palavras da oração relativa (${de(f.t, 15)}), em que palavra está o verbo conjugado ${de(f.v, 16)}?</p>`, fig: cart("1ª, 2ª, … ?", "conte na relativa"), num: { v: o.iv + 1, tol: 0.001, un: "ª palavra" }, resp: String(o.iv + 1), py: `len(${JSON.stringify(o.pal)})`, dicas: [R`<p>${fonte("rl_fim")}</p>`, R`<p>A relativa tem ${o.n} palavras.</p>`], sol: R`<p>${fm(f, 17)} A relativa tem ${o.n} palavras e ${de(f.v, 15)} é a última: ${o.iv + 1}ª.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const f = p ? fr("Das sind die Leute, denen ich Geld gebe.") : F.escolha(DW), k = K4.indexOf(f.caso);
        return { enun: R`<p>Frase da fonte: ${fm(f, 20)} Tradução do site: "${f.pt}" Em que caso está o pronome ${de(f.rel, 16)}?</p>`, fig: cart(f.rel + " = ?", "que caso?"), alts: K4.map((x) => Mai(NC[x])), certa: "ABCD"[k], resp: NC[f.caso], dicas: [R`<p>O caso vem do papel do pronome DENTRO da relativa, não do antecedente.</p>`, R`<p>${f.prep ? `Ele vem depois da preposição ${de(f.prep, 14)}.` : `Pergunte: na relativa, quem faz a ação de ${de(f.v, 14)}? Se for outra palavra, o pronome não é o sujeito.`}</p>`], sol: R`<p>${porque(f)}</p>` }; } }),
      escrevePron(5, "Físico", ["Frau", "sg", "nom"], ["nom", "acc"], ["sg"]),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const m = p ? M("Kind", "sg", "dat") : sorteiaM(K4, ["sg"]), alts = Z.emb([m.rel].concat(amostra(FORMAS.filter((w) => w !== m.rel), 3)), p ? Z.rng(4) : Math.random), k = alts.indexOf(m.rel);
        return { enun: R`<p>Frase montada pelo site: ${de(m.ini + " ____ " + m.resto + ".", 20)} Sentido: ${m.pt}. Qual é o pronome?</p>`, fig: cart(m.nome + ", ____", "quatro formas"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: m.rel, dicas: [R`<p>${de(m.nome, 14)} é ${COLN[m.col]}.</p>`, R`<p>O pronome ${Z.RL_FUNCAO[m.caso]}: ${NC[m.caso]}.</p>`], sol: R`<p>${de(m.txt, 17)} ${Z.rlMontaPorque(m)}.</p>` }; } }),
      contagem(7, "Em quantas delas o pronome relativo está no nominativo (é o sujeito da relativa)?", DW.filter((f) => !f.frag), (f) => f.caso === "nom", ["sujeito?", "cinco frases"], [R`<p>Se a relativa tem outro sujeito (ich, sie…), o pronome não está no nominativo.</p>`, R`<p>Se o verbo da relativa combina com o antecedente e não há outro sujeito, o pronome é o sujeito.</p>`], ["Ich kenne einen Mann, der das kann.", "Das sind die Leute, denen ich Geld gebe.", "Gib mir mal das Buch, das da liegt.", "Die junge Frau, die ich gestern zum Kaffee eingeladen habe, ist die Verlobte meines Cousins.", "Das Landhaus, in dem ich auf der Alm wohne, ist alt."]),
      escrevePron(8, "Máximo", ["Lehrerin", "sg", "gen"], ["dat", "gen"], ["sg"]),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const w = p ? "die" : F.escolha(FORMAS), cs = Z.rlCasas(w), lista = K4.flatMap((k) => [0, 1, 2, 3].map((j) => Z.rlForma(k, j)));
        return { enun: R`<p>A tabela do pronome relativo tem 16 casas (4 casos × masculino, feminino, neutro, plural). Em quantas delas a primeira forma é ${de(w, 18)}?</p>`, fig: cart(w + " × ?", "conte na tabela"), num: { v: cs.filter(([k, j]) => Z.rlForma(k, j) === w).length, tol: 0.001, un: "casas" }, resp: String(cs.filter(([k, j]) => Z.rlForma(k, j) === w).length), py: `len([x for x in ${JSON.stringify(lista)} if x == ${JSON.stringify(w)}])`, dicas: [R`<p>Abra o laboratório "O pronome relativo: a tabela e o artigo" e percorra as quatro linhas.</p>`, R`<p>Fora o genitivo e o dativo plural, a tabela é a do artigo definido.</p>`], sol: R`<p>${cs.filter(([k, j]) => Z.rlForma(k, j) === w).map(([k, j]) => `${NC[k]} ${COLN[j]}`).join("; ")}. Por isso a forma sozinha nem sempre diz o caso: quem decide é a função do pronome na relativa.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const pool = QUIZ.filter((f) => f.tipo === "was" || f.tipo === "wo"), f = p ? fr("Das ist alles, was ich weiß.") : F.escolha(pool), ops = Z.rlOpcoes(f, p ? Z.rng(6) : Math.random), k = ops.indexOf(f.rel);
        return { enun: R`<p>Falta a palavra que abre a relativa nesta frase da fonte: ${fm(f, 20, { lacuna: true })} Tradução do site: "${f.pt}" Que palavra falta?</p>`, fig: cart("… , ____ …", "was, wo ou der?"), alts: ops.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: f.rel, dicas: [R`<p>${f.ant != null ? `O antecedente é ${de(f.ant, 14)}: é um substantivo com gênero, um lugar, ou uma palavra como alles e das?` : "A relativa retoma a oração inteira, não uma palavra."}</p>`, R`<p>O verbete diz: <q lang="en">${f.sent}</q></p>`], sol: R`<p>${fm(f, 17)} ${porque(f)}</p>` }; } }),
      escreveFrase(11, ["Bruder", "sg", "acc"], ["nom", "acc"], ["sg"]),
      contagem(12, "Em quantas delas a oração relativa fica no MEIO da frase (depois dela a oração principal continua)?", FS.filter((f) => !f.frag), (f) => or(f).encaixada, ["… , … , …", "cinco frases"], [R`<p>Procure uma segunda vírgula, fechando a relativa.</p>`, R`<p>Se a relativa vai até o ponto final, ela fecha a frase.</p>`], ["Der Mann, der gerade um die Ecke kommt, ist ein Dieb.", "Ich kenne einen Mann, der das kann.", "Alles, was Jakob macht, gelingt ihm.", "Das ist alles, was ich weiß.", "Das Landhaus, in dem ich auf der Alm wohne, ist alt."]),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const m = p ? M("Frau", "sg", "dat") : sorteiaM(K4), certa = `${NC[m.caso]} ${COLN[m.col]}`, todas = K4.flatMap((k) => [0, 1, 2, 3].map((j) => `${NC[k]} ${COLN[j]}`)), ruins = todas.filter((x) => x !== certa), outras = Z.rlCasas(m.rel).map(([k, j]) => `${NC[k]} ${COLN[j]}`).filter((x) => x !== certa);
        const alts = Z.emb([certa].concat(outras.slice(0, 1), amostra(ruins.filter((x) => !outras.includes(x)), 3 - Math.min(1, outras.length))), p ? Z.rng(8) : Math.random), k = alts.indexOf(certa);
        return { enun: R`<p>Frase montada pelo site: ${de(m.txt, 20)} Sentido: ${m.pt}. Nesta frase, o pronome ${de(m.rel, 16)} ocupa qual casa da tabela?</p>`, fig: cart(m.rel + " = ? × ?", "linha e coluna"), alts: alts.map(Mai), certa: "ABCD"[k], resp: certa, dicas: [R`<p>A coluna vem de ${de(m.nome, 14)}.</p>`, R`<p>A linha vem do papel do pronome na relativa: ele ${Z.RL_FUNCAO[m.caso]}.</p>`], sol: R`<p>${Z.rlMontaPorque(m)}. ${outras.length ? `A mesma forma aparece também em: ${outras.join("; ")}. Aqui não vale, porque ${m.caso === "nom" || m.caso === "acc" ? "a função é outra" : "o antecedente é " + (m.num === "pl" ? "plural" : COLN[m.col])}.` : ""}</p>` }; } }),
      escrevePron(14, "Máximo", ["Freund", "pl", "dat"], K4, ["pl"]),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const pool = FS.filter((f) => or(f).n >= 4 && or(f).n <= 7 && !f.prep), f = p ? fr("Ich liebe den neuen Laden, der kürzlich aufgemacht hat.") : F.escolha(pool), o = or(f), mid = o.pal.slice(1, o.n - 1);
        const erradas = [[f.rel, f.v].concat(mid), [f.rel, mid[0], f.v].concat(mid.slice(1)), [f.v, f.rel].concat(mid)].map((l) => l.join(" ")).filter((x, i, l) => x !== f.t && l.indexOf(x) === i), alts = Z.emb([f.t].concat(erradas), p ? Z.rng(4) : Math.random), k = alts.indexOf(f.t);
        return { enun: R`<p>A frase da fonte começa por ${de(f.f.slice(0, f.i).trim(), 18)} e continua com uma oração relativa. As mesmas palavras em várias ordens; só uma é a da fonte. Qual?</p>`, fig: cart(f.rel + " … verbo", "que ordem?"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: f.t, dicas: [R`<p>O pronome relativo abre a oração.</p>`, R`<p>${fonte("rl_fim")}</p>`], sol: R`<p>${fm(f, 17)} O pronome ${de(f.rel, 15)} na frente e o verbo conjugado ${de(f.v, 15)} por último. (${f.pt})</p>` }; } }),
      escreveFrase(16, ["Schüler", "pl", "gen"], ["dat", "gen"], ["sg", "pl"]),
    ];

    const chefao = F.chefao({
      titulo: "A tabela inteira, contada",
      enun: R`<p>Com as ${P.frases} frases e trechos do tema: (a) em quantas relativas o verbo conjugado é a última palavra, e por que essa conta vale? (b) Quantas têm vírgula antes? (c) Em quantas das ${P.conc.n} frases com der ou welcher o pronome está na casa certa da tabela, e de onde o site tira o gênero? (d) Em quantas casas o pronome relativo difere do artigo definido, e quais formas aparecem nelas? (e) Em quantas frases a forma do pronome, na coluna do antecedente, serve a dois casos, e como se decide? (f) Em quais frases o antecedente NÃO é a palavra de antes da vírgula? (g) Quantas frases há em cada caso, e o que o site faz com a falta de dativo e genitivo? (h) Que palavras relativas vêm com rótulo de registro no dicionário?</p>`,
      fig: cart("4 × 4", "oito contas"),
      dicas: [R`<p>(a), (b), (c), (e), (f): o laboratório "Orações relativas: as contas do tema", dois primeiros botões.</p>`, R`<p>(d): o laboratório da tabela, botão "comparar com o artigo".</p>`, R`<p>(g) e (h): os dois últimos botões das contas.</p>`],
      sol: R`<p><b>(a)</b> ${P.fim.ult} de ${P.fim.n}. Vale porque o gerador não exige a posição: ele só confere que a palavra marcada é forma conjugada do verbo dito, e a posição é contada depois, no texto da fonte.</p>
        <p><b>(b)</b> ${P.virg.com} de ${P.virg.n}.</p>
        <p><b>(c)</b> ${P.conc.ok} de ${P.conc.n}. O gênero vem do verbete de cada substantivo (banco do site); a forma, da tabela do verbete der.</p>
        <p><b>(d)</b> Em ${dif.length} de 16: ${dif.map((x) => `${NC[x.caso]} ${COLN[x.col]} (${de(x.rel, 14)}, artigo ${de(x.art, 14)})`).join("; ")}.</p>
        <p><b>(e)</b> Em ${P.duplas} de ${P.conc.n}: ${DD} com ${de("die", 14)} ou ${de("das", 14)}, iguais no nominativo e no acusativo${WW.length ? `, e ${WW.length} com ${de(WW[0].rel, 14)}, igual no acusativo e no genitivo do masculino` : ""}. Decide a função: se a relativa já tem outro sujeito, o pronome é objeto.</p>
        <p><b>(f)</b> ${P.ant.longe.map((x) => `${de(x.f, 14)} (no meio: ${de(x.entre, 14)})`).join("; ")}. Nas outras ${P.ant.colado} de ${P.ant.n}, só a vírgula separa os dois.</p>
        <p><b>(g)</b> ${K4.map((k) => `${NC[k]}: ${P.porCaso[k]}`).join("; ")}. As fontes trazem poucos exemplos de dativo e genitivo; o site monta frases com o resto de uma relativa da fonte para cada caso e ${PS.length} substantivos de pessoa (${Z.rlMontaveis().length} frases), sempre dizendo que a montagem é dele.</p>
        <p><b>(h)</b> ${P.marcas.map((m) => `${de(m.rel, 14)} (${m.marca})`).join("; ")}.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Orações relativas</h2>
        <p>Três frases do dicionário, quase iguais: ${fm("Ich kenne einen Mann, der das kann.", 20)} ${fm("Ich kenne eine Frau, die das kann.", 20)} ${fm("Ich kenne ein Mädchen, das das kann.", 20)} Em português as três usam a mesma palavra: "que sabe fazer isso". Em alemão a palavra muda. O que ela está copiando?</p>
        ${F.chute({ q: "\"Das sind die Leute, ___ ich Geld gebe.\" (Essas são as pessoas a quem eu dou dinheiro.) Que pronome a frase do dicionário usa?", ops: ["die: é o plural de sempre.", "denen: plural, no dativo.", "der: como o artigo no dativo.", "deren: plural, no genitivo."], certa: 1, exp: "O antecedente (Leute) é plural e, dentro da relativa, o pronome é o objeto no dativo de geben. A casa dativo × plural da tabela do pronome relativo é denen, uma das cinco em que ele não é igual ao artigo." })}`),

      F.secao("laboratorio", "Laboratório: a tabela do pronome relativo", R`<p>Clique numa casa para ver a forma e as frases das fontes que a usam. O botão "comparar com o artigo" mostra as duas tabelas juntas; em cor, as casas em que elas diferem.</p><div id="lab-rltabela"></div>`),

      F.secao("tabela", "O pronome: quase o artigo definido", R`
        <p>${fonte("rl_dois")} ${fonte("rl_der")}</p>
        ${tabRel}
        <p>A tabela é a do verbete do dicionário (a da Wikipedia é igual). Das 16 casas, ${16 - dif.length} são iguais às do artigo definido do ${F.ret("alemao/DG03")}; as ${dif.length} diferentes estão em cor. É a mesma tabela do pronome demonstrativo do ${F.ret("alemao/DG08")}.</p>
        ${F.formula(R`\text{pronome relativo} \;=\; \text{artigo definido} \quad \text{menos em:} \quad \underbrace{\text{dessen},\ \text{deren}}_{\text{genitivo}} \qquad \underbrace{\text{denen}}_{\text{dativo plural}}`, "As cinco casas próprias do pronome relativo")}
        ${tabTres}
        <p>${fonte("rl_nunca")} O inglês pode dizer "the woman I invited"; o alemão não: ${fm("Die junge Frau, die ich gestern zum Kaffee eingeladen habe, ist die Verlobte meines Cousins.", 16)}</p>`),

      F.secao("concorda", "Coluna pelo antecedente, linha pela função", R`
        <p>${fonte("rl_flex")} ${fonte("rl_concorda")}</p>
        ${F.formula(R`\underbrace{\text{Das Landhaus}}_{\text{neutro singular}}\;,\;\; \text{in}\;\; \underbrace{\mathbf{dem}}_{\substack{\text{neutro: do antecedente} \\ \text{dativo: depois de in}}} \;\; \text{ich auf der Alm}\;\; \underbrace{\text{wohne}}_{\text{verbo no fim}}\;,\;\; \text{ist alt.}`, "O exemplo da Wikipedia: gênero e número de um lado, caso do outro")}
        <p>${fonte("rl_dem")}</p>
        ${tabCasos}
        ${F.demo("Fato medido: o pronome cai na casa que a regra manda", R`<p><b>Afirmação.</b> Nas frases das fontes, o pronome relativo tem o gênero e o número do antecedente e o caso da sua função na oração relativa.</p>
          <p><b>Com números primeiro.</b> ${fm("Ich kenne einen Mann, der das kann.", 16)}: ${de("Mann", 15)} é masculino; na relativa, ${de("der", 15)} é o sujeito de ${de("kann", 15)}; casa nominativo × masculino: ${de(Z.rlForma("nom", 0), 15)}. ${fm("Das sind die Leute, denen ich Geld gebe.", 16)}: ${de("Leute", 15)} é plural; o sujeito da relativa é ${de("ich", 15)}, e o pronome é o objeto no dativo; casa dativo × plural: ${de(Z.rlForma("dat", 3), 15)}.</p>
          <p><b>Medida.</b> Das ${P.conc.n} frases do tema com der ou welcher, o pronome está na casa prevista em <b>${P.conc.ok}</b>. O gênero é lido no verbete de cada substantivo; a forma, na tabela do pronome; o caso é o que o gerador conferiu (no nominativo, também pela pessoa do verbo; depois de preposição, pela marca de caso do dicionário).</p>
          <p><b>O que a forma não diz.</b> Em ${DD} dessas frases a forma (${de("die", 15)} ou ${de("das", 15)}) serve, na mesma coluna, ao nominativo e ao acusativo${WW.length ? `; em mais ${WW.length}, ${de(WW[0].rel, 15)} serve ao acusativo e ao genitivo do masculino` : ""}. Aí só a função decide: em ${fm("Ich kenne eine Frau, die das kann.", 15)} não há outro sujeito, e ${de("die", 15)} é o sujeito; na frase da moça convidada para o café, o sujeito é ${de("ich", 15)}, e ${de("die", 15)} é o objeto.</p>`)}
        <p>Troque o substantivo e a função, e veja a casa da tabela andar:</p><div id="lab-rlmonta"></div>
        <p>Nas frases das fontes: ache o pronome e a palavra que ele retoma.</p><div id="lab-rlacha"></div>
        <p>E agora só o caso:</p><div id="lab-rlcaso"></div>
        ${F.caixa("pegadinha", R`<p>O erro de quem vem do português é copiar o caso do antecedente. Em ${fm("Ich liebe den neuen Laden, der kürzlich aufgemacht hat.", 16)} o antecedente está no acusativo (${de("den neuen Laden", 15)}), mas o pronome é ${de("der", 15)}, nominativo: dentro da relativa ele é o sujeito de ${de("hat", 15)}. O gênero e o número passam de uma oração para a outra; o caso, não.</p>`)}`),

      F.secao("verbo", "O verbo no fim e a vírgula", R`
        <p>${fonte("rl_fim")} ${fonte("sb_virg")}</p>
        <p>É o mesmo esquema das subordinadas do ${F.ret("alemao/DG17")}, com o pronome no lugar da conjunção. Contado no texto das fontes: o verbo conjugado é a última palavra da relativa em <b>${P.fim.ult} de ${P.fim.n}</b>, e há vírgula antes em <b>${P.virg.com} de ${P.virg.n}</b>. Em ${P.enc.n} frases a relativa fica no meio, entre duas vírgulas, e a principal continua depois: ${fm("Der Mann, der gerade um die Ecke kommt, ist ein Dieb.", 16)}</p>
        <div id="lab-rlregra"></div>
        <p>A oração sem o verbo: onde ele entra?</p><div id="lab-rllugar"></div>
        ${F.caixa("fisico", R`<p>A relativa funciona como um índice preso a uma grandeza: "a força <i>que age sobre o bloco</i>". O pronome carrega duas informações de origens diferentes, como um vetor escrito em duas bases: a coluna (gênero e número) é lida fora da oração, no antecedente; a linha (caso) é lida dentro dela, no papel que o pronome faz. Para decodificar, resolva uma coordenada de cada vez.</p>`, "Pense como físico")}`),

      F.secao("gen", "dessen, deren e denen", R`
        <p>As formas próprias do pronome são as do genitivo e a do dativo plural. No genitivo, o pronome diz de quem é o substantivo que vem logo depois: o trecho do dicionário é ${fm("Kinder, deren Eltern getrennt leben", 17)} (${fr("Kinder, deren Eltern getrennt leben").pt}). A forma segue o DONO (aqui ${de("Kinder", 15)}, plural: ${de("deren", 15)}), e não a coisa possuída.</p>
        ${tabGen}
        <p>As notas de uso dos verbetes: <q lang="en">${U.usoDessen}</q> E: <q lang="en">${U.usoDeren}</q> Sobre ${de("derer", 15)}, a Wikipedia diz: ${fonte("pr_derer")}; nos exemplos da tabela, antes de um substantivo aparece só ${de("deren", 15)} (${de("deren Eltern", 15)}, ${de("in deren Rahmen", 15)}), e as duas formas aparecem lado a lado em dois exemplos em que não há substantivo depois. O tema treina ${de("deren", 15)} antes de substantivo e não dá regra própria para escolher entre as duas.</p>
        <div id="lab-rlescreve"></div>`),

      F.secao("was", "was, wo e welcher", R`
        <p>${fonte("rl_was")} O exemplo da fonte: ${fm("Alles, was Jakob macht, gelingt ihm.", 17)} (${fr("Alles, was Jakob macht, gelingt ihm.").pt})</p>
        ${tabOutros}
        <p><b>welcher.</b> ${fonte("rl_welcher")} A outra página: ${fonte("rl_formal")}. Ele tem tabela própria (no laboratório do começo) e segue a mesma regra de coluna e linha.</p>
        <p>O que o tema não afirma, porque as fontes não dizem: quando ${de("wo", 15)} pode ficar no lugar de preposição + pronome, e quando ${de("welcher", 15)} é preferível. As frases com rótulo de registro (${P.marcas.map((m) => m.marca).join("; ")}) aparecem como a fonte as traz, com o rótulo ao lado.</p>
        <div id="lab-rlquiz"></div>
        ${F.caixa("olimpiada", R`<p>Enunciado em alemão adora relativa no meio da frase: "o corpo, <i>que</i> …, se move". Tática: ao ver vírgula + ${de("der", 15)}, ${de("die", 15)}, ${de("das", 15)}, ${de("dem", 15)}, ${de("dessen", 15)}… (ou preposição + uma delas), marque até a próxima vírgula, ache o verbo no fim desse trecho, e leia primeiro a frase SEM ele. Depois volte: o gênero do pronome diz a que substantivo o trecho se prende; o caso diz o papel dele lá dentro.</p>`)}
        ${F.caixa("ponte", R`<p>${fonte("rl_part")} O exemplo da fonte: <span lang="de" style="font-weight:600">${U.part[0]}</span> <span lang="en">${U.part[1]}</span> Em texto científico alemão esse tipo de construção, com o particípio antes do substantivo, é comum; o particípio volta no ${F.ret("alemao/DG19")}, com a voz passiva.</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O pronome relativo: de onde vem a coluna, de onde vem a linha, onde fica o verbo e as palavras relativas sem tabela.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-rltabela"); e.outerHTML = F.lab("O pronome relativo: a tabela e o artigo", "lab-rltabela"); SIM.deRlTabela(document.getElementById("lab-rltabela"), F);
    e = document.getElementById("lab-rlmonta"); e.outerHTML = F.lab("Monte a oração relativa: gênero do antecedente, caso da função", "lab-rlmonta"); SIM.deRlMonta(document.getElementById("lab-rlmonta"), F);
    e = document.getElementById("lab-rlacha"); e.outerHTML = F.lab("Clique no antecedente e no pronome relativo", "lab-rlacha"); SIM.deRlAcha(document.getElementById("lab-rlacha"), F);
    e = document.getElementById("lab-rlcaso"); e.outerHTML = F.lab("Em que caso está o pronome relativo?", "lab-rlcaso"); SIM.deRlCaso(document.getElementById("lab-rlcaso"), F);
    e = document.getElementById("lab-rlregra"); e.outerHTML = F.lab("Orações relativas: as contas do tema", "lab-rlregra"); SIM.deRlRegra(document.getElementById("lab-rlregra"), F);
    e = document.getElementById("lab-rllugar"); e.outerHTML = F.lab("Onde entra o verbo da oração relativa?", "lab-rllugar"); SIM.deRlLugar(document.getElementById("lab-rllugar"), F);
    e = document.getElementById("lab-rlescreve"); e.outerHTML = F.lab("Escreva o pronome relativo", "lab-rlescreve"); SIM.deRlEscreve(document.getElementById("lab-rlescreve"), F);
    e = document.getElementById("lab-rlquiz"); e.outerHTML = F.lab("Que pronome relativo falta?", "lab-rlquiz"); SIM.deRlQuiz(document.getElementById("lab-rlquiz"), F);
  },
});
