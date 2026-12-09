/* Alemão DG16 · Ordem das palavras e a posição do verbo (orações principais).
   Nada de memória. As regras vêm da Wikipedia em inglês, "German sentence structure", seção "Independent clauses": afirmação com o verbo
   conjugado em segundo lugar depois de UM campo só (campo inicial, Vorfeld); conjunções coordenativas e elementos destacados fora da conta;
   partes não conjugadas do verbo e partículas separáveis no fim; meio de ordem muito variável; inversão; perguntas de sim ou não e ordens
   com o verbo em primeiro lugar; perguntas com palavra de pergunta. As frases são as dessa página e exemplos dos verbetes do Wiktionary.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.ORDEM (GERADO). A divisão de cada frase em campos é marcada à mão no gerador
   (lista FRO_PT), que só grava se: a frase estiver na fonte; o verbo conjugado for, nas tabelas, forma finita do verbo dito e da pessoa do
   sujeito; o fim for particípio, infinitivo ou partícula separável do verbo dito; a ordem dos campos for a que a fonte descreve para o tipo.
   Medido na hora (números do dia da escrita no PROGRESSO.md): em que palavra cai o verbo, o que ocupa o campo inicial, onde fica o sujeito
   quando não é ele, o que fecha a oração; e, como conferência independente, a posição do verbo nas frases do DG09, que não foram divididas
   em campos.
   O que é do site e é dito na tela: a divisão em campos e os nomes em português dos campos; as traduções; as frases montadas com os campos
   de uma frase da fonte (outra parte na frente, pergunta de sim ou não, afirmação a partir da pergunta).
   O que as fontes NÃO dão e o tema não inventa: regra para a ordem do meio (a fonte diz que é muito variável e traz uma lista marcada
   "citation needed", que o tema não usa); a posição de nicht; a ordem entre pronome e sujeito depois do verbo.
   Fora do tema: orações subordinadas, com o verbo no fim (DG17), e relativas (DG18).
   node tests/tlabsDE.js DG16 refaz as contas por outro caminho. */
F.registrar("alemao/DG16", {
  retoma: ["DG09", "DG10", "DG11"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, O = DE.ORDEM;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`;
    const Mai = (s) => s[0].toUpperCase() + s.slice(1), nPal = (t) => t.split(" ").length;
    const FS = Z.orFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.orFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 800 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const P = Z.placarOr(), B = Z.placarOrBanco(), C = Z.orTodas(), cl = (f) => Z.orClausulas(f)[0];
    const UMA = FS.filter((f) => Z.orClausulas(f).length === 1 && !f.p.some((s) => s.c === "conj" || s.c === "top"));
    const DECL = UMA.filter((f) => f.tipo === "decl"), INV = DECL.filter((f) => cl(f).pre.x !== "suj"), SN = UMA.filter((f) => f.tipo === "sn"), WH = UMA.filter((f) => f.tipo === "wh");
    const FRENTE = FS.filter((f) => Z.orPodeFrente(f).length >= 2), PERG = FS.filter((f) => Z.orPergunta(f) && cl(f).pre.x === "suj"), COMFIM = UMA.filter((f) => cl(f).fim);
    const semPonto = (f) => f.f.replace(/[.!?]$/, ""), cor = Z.orCor;
    const T_ALT = ["Afirmação.", "Pergunta de sim ou não.", "Pergunta com palavra de pergunta.", "Ordem."], T_K = ["decl", "sn", "wh", "imp"];
    const P_ALT = ["O sujeito.", "Um objeto (ou a palavra que o retoma).", "Uma indicação de tempo, lugar ou modo.", "O predicativo.", "O particípio."], P_K = ["suj", "obj", "adv", "pred", "part"];
    const F_ALT = ["Um particípio.", "Um infinitivo.", "Uma partícula separável.", "Nenhuma parte do verbo: a oração termina em outra coisa."], F_K = ["part", "inf", "sep"];
    const sols = (f) => Z.orClausulas(f).map((c) => Mai(Z.orPorque(c)) + ".").join(" ");

    /* ---- tabelas ---- */
    const tabPares = `<table class="tb"><thead><tr><th>frase da fonte</th><th>a mesma, com outra parte na frente (da fonte)</th><th>o que mudou de lugar</th></tr></thead><tbody>${O.pares.slice(0, 5).map(([a, b]) => `<tr><td>${fm(a, 16)}</td><td>${fm(b, 16)}</td><td>${de(cl(fr(b)).pre.t, 15)}: ${Z.OR_PRE[cl(fr(b)).pre.x]}</td></tr>`).join("")}</tbody></table>`;
    const tabFim = `<table class="tb"><thead><tr><th>frase da fonte</th><th>verbo conjugado</th><th>no fim</th><th>tradução do site</th></tr></thead><tbody>${["Der König ist an der Burg angekommen.", "Der König kam an der Burg an.", "Der König wird an der Burg ankommen."].map(fr).map((f) => `<tr><td>${fm(f, 16, { so: ["v", "fim"] })}</td><td lang="de" style="font-weight:700;color:${cor("v")}">${cl(f).v.t}</td><td><span lang="de" style="font-weight:700;color:${cor("fim")}">${cl(f).fim.t}</span>: ${Z.OR_FIM[cl(f).fim.x]}</td><td>${f.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabTipos = `<table class="tb"><thead><tr><th>tipo</th><th>lugar do verbo conjugado</th><th>exemplo da fonte</th><th>tradução do site</th></tr></thead><tbody>${[["decl", "segundo: depois de um campo só", "Ich sehe den Baum."], ["wh", "segundo: depois da palavra de pergunta", "Was machst du jetzt?"], ["sn", "primeiro: não há campo inicial", "Siehst du den Baum?"], ["imp", "primeiro, no imperativo", "Reich mir das Salz!"]].map(([t, l, e]) => `<tr><th>${Z.OR_TIPOS[t]}</th><td>${l}</td><td>${fm(e, 16)}</td><td>${fr(e).pt}</td></tr>`).join("")}</tbody></table>`;
    const tabConj = `<table class="tb" style="text-align:center"><thead><tr><th>conjunção</th>${O.conj.map((c) => `<th lang="de" style="font-size:17px">${c.w}</th>`).join("")}</tr></thead><tbody><tr><th>glosa da fonte</th>${O.conj.map((c) => `<td lang="en">${c.en}</td>`).join("")}</tr><tr><th>tradução do site</th>${O.conj.map((c) => `<td>${c.pt}</td>`).join("")}</tr></tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "o verbo", sub: "onde ele fica", ramos: [
      { nome: "afirmação", sub: "2º lugar", folhas: [{ rot: "", forma: "Ich gehe jetzt." }, { rot: "", forma: "Jetzt gehe ich." }] },
      { nome: "com w-", sub: "w- + verbo", folhas: [{ rot: "", forma: "Was machst du …" }, { rot: "", forma: "Wer geht …" }] },
      { nome: "sim ou não", sub: "1º lugar", folhas: [{ rot: "", forma: "Liebst du mich?" }, { rot: "", forma: "Darf ich gehen?" }] },
      { nome: "ordem", sub: "1º lugar", folhas: [{ rot: "", forma: "Hör mir zu." }, { rot: "", forma: "Mach mir auf!" }] },
      { nome: "o fim", sub: "resto do verbo", folhas: [{ rot: "part.", forma: "… gegangen" }, { rot: "inf.", forma: "… gehen" }, { rot: "", forma: "kam … an" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Achar os campos e mexer neles",
      casos: [
        { nome: "Fácil: dividir uma afirmação em campos", gerar: (p) => { const f = p ? fr("Gestern habe ich zwei Euro gefunden.") : F.escolha(DECL), c = cl(f);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Ache o verbo conjugado, o que vem antes dele, o sujeito e o que fecha a oração.</p>`, fig: cart("? · verbo · … · ?", "os campos"),
            passos: [R`<p>(i) O verbo conjugado: ${de(c.v.t, 16)}, forma de ${de(c.v.x, 15)} nas tabelas. É a ${c.vPal}ª palavra.</p>`, R`<p>(ii) Antes dele há um campo só: ${de(c.pre.t, 16)} (${Z.OR_PRE[c.pre.x]}).</p>`, R`<p>(iii) O sujeito: ${de(c.suj.t, 16)}${c.suj.c === "suj" ? ", logo depois do verbo, porque o campo inicial já está ocupado" : ", no próprio campo inicial"}.</p>`, R`<p>(iv) ${c.fim ? `No fim: ${de(c.fim.t, 16)}, ${Z.OR_FIM[c.fim.x]} de ${de(c.fim.lema, 15)}.` : "Esta oração não tem parte do verbo no fim."} Com as cores: ${fm(f, 17)} Tradução: ${f.pt}</p>`], resp: `${c.pre.t} | ${c.v.t} | ${c.nuc.slice(2).map((s) => s.t).join(" | ")}` }; } },
        { nome: "Médio: levar outra parte para a frente", gerar: (p) => { const f = p ? fr("Ich bin ins Kino gegangen.") : F.escolha(FRENTE), c = cl(f), js = Z.orPodeFrente(f).filter((j) => f.p[j] !== c.pre), j = p ? js[0] : F.escolha(js), n = Z.orFrente(f, j);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Reescreva a afirmação começando por ${de(f.p[j].t, 18)}.</p>`, fig: cart(Mai(f.p[j].t) + " …", "outra parte na frente"),
            passos: [R`<p>(i) Os campos da frase da fonte: ${fm(f, 17)}</p>`, R`<p>(ii) ${de(Mai(f.p[j].t), 16)} passa a ser o campo inicial. O verbo ${de(c.v.t, 16)} continua em segundo lugar.</p>`, R`<p>(iii) ${f.p[j] === c.suj ? "O sujeito está na frente; o que estava na frente vai para o meio." : `O sujeito ${de(c.suj.t, 16)} sai da frente e vai para logo depois do verbo.`}${c.fim || n.campos.includes("fim") ? " O fim continua no fim." : ""}</p>`, R`<p>(iv) Resultado: ${de(n.txt, 18)} Frase montada pelo site com os campos da frase da fonte.</p>`], resp: n.txt }; } },
        { nome: "Difícil: da afirmação à pergunta de sim ou não", gerar: (p) => { const pool = PERG.filter((f) => cl(f).fim), f = p ? fr("Ihr Zug fährt um fünf Uhr ab.") : F.escolha(pool), c = cl(f), q = Z.orPergunta(f);
          return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Transforme-a em pergunta de sim ou não, com as mesmas palavras.</p>`, fig: cart("? … ?", "verbo em primeiro"),
            passos: [R`<p>(i) Os campos: ${fm(f, 17)}</p>`, R`<p>(ii) Na pergunta de sim ou não não há campo inicial: o verbo conjugado ${de(c.v.t, 16)} abre a oração.</p>`, R`<p>(iii) O sujeito ${de(c.suj.t, 16)} vem logo depois; o meio fica na mesma ordem.</p>`, R`<p>(iv) ${de(c.fim.t, 16)} (${Z.OR_FIM[c.fim.x]}) continua fechando a oração: ${de(q.txt, 18)} Pergunta montada pelo site.</p>`], resp: q.txt }; } },
      ],
    });

    /* ---- exercícios ---- */
    const contagem = (n, enun, pool, teste, fig, dicas, rot, fixas) => F.exercicio({ n, nivel: n < 8 ? "Físico" : "Máximo", gerar: (p) => { const sim = pool.filter(teste), nao = pool.filter((f) => !teste(f)), fs = p ? fixas.map(fr) : amostra(amostra(sim, 4).concat(amostra(nao, 4)), 5), fl = fs.map((f) => (teste(f) ? 1 : 0)), v = fl.filter(Boolean).length;
      return { enun: R`<p>Cinco frases das fontes: ${fs.map((f) => de(f.f, 16)).join(" ")} ${enun}</p>`, fig: cart(fig[0], fig[1]), num: { v, tol: 0.001, un: "" }, resp: String(v), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas, sol: R`<p>${fs.map((f) => `${fm(f, 15, { so: rot })}: ${teste(f) ? "sim" : "não"}`).join("; ")}. Total: ${v}.</p>` }; } });
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const pool = UMA.filter((f) => f.f.split(" ").length >= 4), f = p ? fr("Wir werden morgen abfahren.") : F.escolha(pool), c = cl(f), T = Z.sepTokens(f).map((t) => t.limpo), outros = amostra(T.filter((t) => t !== c.v.t), 3), alts = Z.emb([c.v.t].concat(outros), p ? Z.rng(2) : Math.random), k = alts.indexOf(c.v.t);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Qual é o verbo conjugado (o que concorda com o sujeito)?</p>`, fig: cart("verbo conjugado?", "um por oração"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: c.v.t, dicas: [R`<p>Particípio e infinitivo não são verbo conjugado: eles ficam no fim.</p>`, R`<p>Nesta frase, ele é a ${c.vPal}ª palavra.</p>`], sol: R`<p>${fm(f, 17)} ${sols(f)}</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const f = p ? fr("Lebt dein Uropa noch?") : F.escolha(UMA), k = T_K.indexOf(f.tipo);
        return { enun: R`<p>Uma frase da fonte, sem o ponto final: ${de(semPonto(f), 20)} Pela posição do verbo, que tipo de frase é?</p>`, fig: cart("que tipo?", "olhe o verbo"), alts: T_ALT, certa: "ABCD"[k], resp: T_ALT[k], dicas: [R`<p>Ache o verbo conjugado. Ele é a primeira palavra, ou vem depois de um campo?</p>`, R`<p>Se o verbo abre a oração: há sujeito logo depois (pergunta) ou é um imperativo sem sujeito (ordem)?</p>`], sol: R`<p>${fm(f, 17)} ${sols(f)}</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const f = p ? fr("Die Waschmaschine steht im Bad.") : F.escolha(DECL), c = cl(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Contando as palavras a partir de 1, em que palavra está o verbo conjugado?</p>`, fig: cart("1ª, 2ª, 3ª …?", "conte as palavras"), num: { v: c.vPal, tol: 0.001, un: "ª palavra" }, resp: String(c.vPal), py: `${nPal(c.pre.t)} + 1`, dicas: [R`<p>Antes do verbo há um campo só, mas o campo pode ter mais de uma palavra.</p>`, R`<p>O campo inicial desta frase tem ${nPal(c.pre.t)} palavra${nPal(c.pre.t) > 1 ? "s" : ""}.</p>`], sol: R`<p>${fm(f, 17)} O campo inicial ${de(c.pre.t, 15)} tem ${nPal(c.pre.t)} palavra${nPal(c.pre.t) > 1 ? "s" : ""}; o verbo ${de(c.v.t, 15)} vem em seguida. É o segundo campo, e a palavra de número ${c.vPal}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const f = p ? fr("Morgen gehe ich zur Schule.") : F.escolha(DECL), c = cl(f), k = P_K.indexOf(c.pre.x);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} (${f.pt}) O que ocupa o campo inicial, antes do verbo?</p>`, fig: cart("? + verbo", "o campo inicial"), alts: P_ALT, certa: "ABCDE"[k], resp: P_ALT[k], dicas: [R`<p>O campo inicial é ${de(c.pre.t, 14)}.</p>`, R`<p>Quem faz a ação do verbo ${de(c.v.t, 14)}? Se não é essa parte, o sujeito está depois do verbo.</p>`], sol: R`<p>${fm(f, 17)} ${sols(f)}</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const f = p ? fr("Sie kauft ein Auto.") : F.escolha(PERG.filter((x) => !cl(x).fim)), q = Z.orPergunta(f), c = cl(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Escreva a pergunta de sim ou não com as mesmas palavras (as maiúsculas contam).</p>`, fig: cart("… ?", "sim ou não"), txt: { v: [q.txt, q.txt.replace(/\?$/, "")], teclado: "de", caixa: true, rot: "a pergunta" }, resp: q.txt, dicas: [R`<p>Na pergunta de sim ou não o verbo conjugado abre a oração.</p>`, R`<p>Depois do verbo vem o sujeito, ${de(Z.OR_PRON.includes(c.suj.t.toLowerCase()) ? c.suj.t.toLowerCase() : c.suj.t, 14)}; o resto não muda.</p>`], sol: R`<p><b>${de(q.txt, 17)}</b> ${fonte("or_sn")} Pergunta montada pelo site com os campos da frase da fonte.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const f = p ? fr("Du siehst müde aus.") : F.escolha(amostra(COMFIM, 3).concat(amostra(UMA.filter((x) => !cl(x).fim), 1))), c = cl(f), k = c.fim ? F_K.indexOf(c.fim.x) : 3;
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} O que é a última palavra da oração?</p>`, fig: cart("… ?", "o que fecha a oração"), alts: F_ALT, certa: "ABCD"[k], resp: F_ALT[k], dicas: [R`<p>${fonte("or_fim")}</p>`, R`<p>O verbo conjugado é ${de(c.v.t, 14)}, de ${de(c.v.x, 14)}.</p>`], sol: R`<p>${fm(f, 17, { so: ["v", "fim"] })} ${c.fim ? `${de(c.fim.t, 15)} é ${Z.OR_FIM[c.fim.x]} de ${de(c.fim.lema, 15)}${c.fim.x === "sep" ? `: com o verbo conjugado, ${de(c.v.t.toLowerCase() + " " + c.fim.t, 15)}` : ""}.` : "A oração não tem parte do verbo no fim: o verbo inteiro é a forma conjugada."}</p>` }; } }),
      contagem(7, "Em quantas delas o campo inicial é o sujeito?", DECL, (f) => cl(f).pre.x === "suj", ["sujeito na frente?", "cinco afirmações"], [R`<p>Em cada frase, ache o verbo conjugado e veja com quem ele concorda.</p>`, R`<p>Se a parte que concorda com o verbo vem depois dele, o campo inicial é outra coisa.</p>`], ["pre", "v", "suj"], ["Ich gehe jetzt.", "Morgen gehe ich zur Schule.", "Sie kauft ein Auto.", "Das rätst du nie.", "Du siehst müde aus."]),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Wir gehen am Donnerstag ins Kino.") : F.escolha(FRENTE), c = cl(f), js = Z.orPodeFrente(f).filter((j) => f.p[j] !== c.pre), j = p ? js[0] : F.escolha(js), n = Z.orFrente(f, j);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Reescreva a afirmação começando por ${de(Mai(f.p[j].t), 18)}, com as mesmas palavras (as maiúsculas contam).</p>`, fig: cart(Mai(f.p[j].t) + " …", "outra parte na frente"), txt: { v: [n.txt, n.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: n.txt, dicas: [R`<p>O verbo conjugado ${de(c.v.t, 14)} não sai do segundo lugar.</p>`, R`<p>${f.p[j] === c.suj ? "O que estava na frente vai para depois do verbo." : `O sujeito ${de(c.suj.t, 14)} vai para logo depois do verbo.`}${c.fim ? " O fim continua no fim." : ""}</p>`], sol: R`<p><b>${de(n.txt, 17)}</b> ${fonte("or_inv2")} Frase montada pelo site com os campos da frase da fonte.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Bald ist der Urlaub vorbei.") : F.escolha(INV.filter((x) => cl(x).nuc.length >= 4)), c = cl(f), resto = c.nuc.filter((s) => s !== c.pre && s !== c.v && s !== c.suj), J = (l) => l.map((s, i) => (i === 0 ? Mai(s.t) : s.t)).join(" ") + ".";
        const erradas = [J([c.pre, c.suj, c.v].concat(resto)), J([c.pre, c.suj].concat(resto, [c.v])), J([c.pre].concat(resto, [c.v, c.suj]))], alts = Z.emb([semPonto(f) + "."].concat(erradas), p ? Z.rng(4) : Math.random), k = alts.indexOf(semPonto(f) + ".");
        return { enun: R`<p>As mesmas palavras em quatro ordens. Só uma é a afirmação da fonte (${f.pt}); nas outras três o verbo conjugado não está em segundo lugar. Qual é a da fonte?</p>`, fig: cart("verbo em 2º", "quatro ordens"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: semPonto(f) + ".", dicas: [R`<p>O verbo conjugado é ${de(c.v.t, 14)}. Conte os campos (não as palavras) antes dele.</p>`, R`<p>${de(c.pre.t, 14)} é um campo; ${de(c.suj.t, 14)} é outro. Os dois não cabem juntos antes do verbo.</p>`], sol: R`<p>${fm(f, 17)} ${fonte("or_v2")} As outras três ordens são montadas pelo site só para errar a regra: têm dois campos antes do verbo, ou o verbo no fim.</p>` }; } }),
      contagem(10, "Em quantas delas o verbo conjugado é a primeira palavra?", UMA, (f) => cl(f).vPal === 1, ["verbo em 1º?", "cinco frases"], [R`<p>Verbo na frente: pergunta de sim ou não, ou ordem.</p>`, R`<p>Pergunta com palavra de pergunta não conta: nela o verbo vem depois da palavra de pergunta.</p>`], ["v"], ["Liebst du mich?", "Wann geht dein Zug?", "Hör mir zu.", "Ich wohne in Berlin.", "Wie geht es dir?"]),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = p ? "aber" : F.escolha(O.conj.map((x) => x.w)), advs = [...new Set(DECL.filter((f) => cl(f).pre.x === "adv" && nPal(cl(f).pre.t) === 1).map((f) => cl(f).pre.t.toLowerCase()))], a5 = SIM.alt5(c, amostra(advs, 4), p);
        return { enun: R`<p>Uma destas palavras, quando abre a oração, <b>não</b> ocupa o campo inicial: depois dela ainda vem um campo e só então o verbo (ou, numa pergunta de sim ou não, o verbo direto). Qual?</p>`, fig: cart("? + campo + verbo", "fora da conta"), alts: a5.alts.map((a) => `<span lang="de">${a}</span>`), certa: a5.certa, resp: c, dicas: [R`<p>As outras quatro aparecem nas frases das fontes sozinhas no campo inicial, com o verbo logo depois.</p>`, R`<p>É uma conjunção coordenativa: liga duas orações iguais.</p>`], sol: R`<p><b>${de(c, 17)}</b> (${O.conj.find((x) => x.w === c).pt}). ${fonte("or_iguais")} Exemplo da fonte: ${fm("Aber hast du den Baum gesehen?", 16)}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Wer hat meinen Hut genommen?") : F.escolha(WH.filter((x) => cl(x).nuc.length >= 3 && cl(x).nuc.length <= 4)), c = cl(f), segs = c.nuc.map((s) => s.t), alts = Z.emb(segs, p ? Z.rng(6) : Math.random), k = alts.indexOf(c.suj.t);
        return { enun: R`<p>Pergunta da fonte: ${de(f.f, 20)} (${f.pt}) Qual destas partes é o sujeito?</p>`, fig: cart("w- + verbo + ?", "quem é o sujeito"), alts: alts.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: c.suj.t, dicas: [R`<p>${fonte("or_wh")}</p>`, R`<p>"Se houver": quando a palavra de pergunta é ${de("wer", 14)}, ela mesma é o sujeito.</p>`], sol: R`<p>${fm(f, 17)} ${sols(f)}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const pool = INV.filter((x) => Z.orFrente(x, x.p.indexOf(cl(x).suj))), f = p ? fr("Das habe ich nicht gesagt.") : F.escolha(pool), c = cl(f), n = Z.orFrente(f, f.p.indexOf(c.suj));
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Ela não começa pelo sujeito. Reescreva-a começando pelo sujeito, com as mesmas palavras (as maiúsculas contam).</p>`, fig: cart(Mai(c.suj.t) + " …", "sujeito na frente"), txt: { v: [n.txt, n.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: n.txt, dicas: [R`<p>O sujeito é ${de(c.suj.t, 14)}: é com ele que ${de(c.v.t, 14)} concorda.</p>`, R`<p>Sujeito, verbo conjugado, e a parte que estava na frente (${de(c.pre.t, 14)}) vai para depois do verbo${c.fim ? "; o fim continua no fim" : ""}.</p>`], sol: R`<p><b>${de(n.txt, 17)}</b> Na fonte: ${fm(f, 16)} O campo inicial era ${Z.OR_PRE[c.pre.x]}. Frase montada pelo site com os campos da frase da fonte.</p>` }; } }),
      contagem(14, "Em quantas delas uma parte do verbo (particípio, infinitivo ou partícula) fecha a oração?", UMA, (f) => !!cl(f).fim, ["… + ?", "cinco frases"], [R`<p>Procure verbos de duas partes: auxiliar ou modal + outra forma, ou verbo separável.</p>`, R`<p>Se o verbo conjugado é a única forma verbal da oração, não há nada do verbo no fim.</p>`], ["v", "fim"], ["Er kann nicht lesen.", "Ich wohne in Berlin.", "Mach mir auf!", "Wen hast du gefragt?", "Er ist alt geworden."]),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const pool = FS.filter((f) => Z.orClausulas(f).length === 1), f = p ? fr("Aber hast du den Baum gesehen?") : F.escolha(amostra(pool.filter((x) => cl(x).iv === 0), 2).concat(amostra(pool.filter((x) => cl(x).iv === 1), 2))), c = cl(f);
        return { enun: R`<p>Frase da fonte: ${de(f.f, 20)} Quantos campos vêm antes do verbo conjugado? (Conjunção coordenativa e elemento destacado antes da vírgula não contam.)</p>`, fig: cart("0 ou 1?", "campos antes do verbo"), num: { v: c.iv, tol: 0.001, un: "" }, resp: String(c.iv), py: `${c.iv}`, dicas: [R`<p>Afirmação e pergunta com palavra de pergunta: um campo. Pergunta de sim ou não e ordem: nenhum.</p>`, R`<p>${fonte("or_sn2")}</p>`], sol: R`<p>${fm(f, 17)} ${sols(f)}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const pool = FS.filter((f) => Z.orAfirma(f)), f = p ? fr("Hast du ihr das Buch gegeben?") : F.escolha(pool), c = cl(f), a = Z.orAfirma(f);
        return { enun: R`<p>Pergunta da fonte: ${de(f.f, 20)} Escreva a afirmação correspondente, começando pelo sujeito, com as mesmas palavras (as maiúsculas contam).</p>`, fig: cart("? → .", "da pergunta à afirmação"), txt: { v: [a.txt, a.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a afirmação" }, resp: a.txt, dicas: [R`<p>Na afirmação o verbo conjugado vai para o segundo lugar.</p>`, R`<p>O sujeito ${de(c.suj.t, 14)} ocupa o campo inicial${c.fim ? `, e ${de(c.fim.t, 14)} continua no fim` : ""}.</p>`], sol: R`<p><b>${de(a.txt, 17)}</b> Na fonte: ${fm(f, 16)} Afirmação montada pelo site com os campos da pergunta da fonte.</p>` }; } }),
    ];

    const chefao = F.chefao({
      titulo: "Segundo lugar não é segunda palavra",
      enun: R`<p>Com as ${P.frases} frases do tema (${P.clausulas} orações): (a) em quantas das afirmações o verbo conjugado vem depois de um campo só, e em quantas ele é a segunda palavra? (b) Em quantas afirmações o campo inicial é o sujeito, e o que ocupa o lugar nas outras? (c) Quando o sujeito não está na frente, onde ele fica? (d) Quantas orações têm uma parte do verbo no fim, e de que tipo? (e) Nas perguntas de sim ou não e nas ordens, onde está o verbo? (f) O que a conferência no banco do DG09 mostra, e por que ela vale mais que as contas anteriores?</p>`,
      fig: cart("2º campo ≠ 2ª palavra", "seis contas"),
      dicas: [R`<p>(a) a (e): o laboratório "A posição do verbo em números", botões 1 a 3.</p>`, R`<p>(f): o último botão. Pense em quem dividiu as frases em campos.</p>`, R`<p>Nas frases do tema, a divisão em campos foi feita pelo site já com a regra na cabeça; nas do DG09 só o verbo estava marcado, para outro fim.</p>`],
      sol: R`<p><b>(a)</b> Depois de um campo só: ${P.decl.umCampo} de ${P.decl.n}. Segunda palavra: ${P.decl.v2pal}; nas outras ${P.decl.n - P.decl.v2pal} o campo inicial tem mais de uma palavra (${P.decl.preLongo.slice(0, 5).map((x) => de(x, 14)).join(", ")}…).</p>
        <p><b>(b)</b> Sujeito: ${P.decl.preSuj} de ${P.decl.n}. Nas outras ${P.decl.preOutro}: ${Object.keys(P.decl.porPre).filter((x) => x !== "suj").map((x) => `${Z.OR_PRE[x]}, ${P.decl.porPre[x]}`).join("; ")}.</p>
        <p><b>(c)</b> Logo depois do verbo, em ${P.inv.colado} de ${P.inv.n} orações (afirmações e perguntas com palavra de pergunta).</p>
        <p><b>(d)</b> ${P.fim.n}: particípio ${P.fim.part}, infinitivo ${P.fim.inf}, partícula separável ${P.fim.sep}. Em ${P.fim.ultimo} delas é o último campo.</p>
        <p><b>(e)</b> Na primeira palavra da oração, em ${P.v1.primeiro} de ${P.v1.n} (${P.v1.sn} perguntas, ${P.v1.imp} ordens; nenhuma ordem tem sujeito marcado).</p>
        <p><b>(f)</b> Das ${B.n} frases do DG09, ${B.pron} começam por pronome sujeito sem ser pergunta: o verbo é a segunda palavra em ${B.pron2}. Das ${B.perg} perguntas, ${B.perg1} têm o verbo na primeira palavra e ${B.pergW} têm palavra de pergunta antes dele. Vale mais porque ali ninguém dividiu a frase em campos pensando na regra: só o verbo estava marcado.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Ordem das palavras e a posição do verbo</h2>
        <p>Duas frases da mesma página da Wikipedia, com as mesmas palavras e o mesmo sentido: ${fm("Ich sehe den Baum.", 20)} e ${fm("Den Baum sehe ich.", 20)} (${fr("Ich sehe den Baum.").pt}) O sujeito mudou de lugar, o objeto mudou de lugar. O que ficou parado?</p>
        ${F.chute({ q: "\"Morgen ___ ___ zur Schule.\" Com gehe e ich, como a frase da fonte continua?", ops: ["Morgen ich gehe zur Schule.", "Morgen gehe ich zur Schule.", "Morgen zur Schule ich gehe.", "As duas primeiras servem."], certa: 1, exp: "Na afirmação o verbo conjugado é o segundo campo. Morgen já ocupou o campo inicial; então vem gehe, e o sujeito ich passa para depois do verbo." })}`),

      F.secao("laboratorio", "Laboratório: os campos da frase", R`<p>Escolha o tipo e a frase. As cores marcam o <span style="color:${cor("pre")};font-weight:700">campo inicial</span>, o <span style="color:${cor("v")};font-weight:700">verbo conjugado</span>, o <span style="color:${cor("suj")};font-weight:700">sujeito</span> (quando não está na frente) e o <span style="color:${cor("fim")};font-weight:700">fim</span>.</p><div id="lab-orcampos"></div>`),

      F.secao("v2", "Afirmação: o verbo em segundo lugar", R`
        <p>${fonte("or_intro")}</p>
        <p>${fonte("or_v2")}</p>
        ${F.formula(R`\underbrace{\text{Den Baum}}_{\text{campo inicial}} \;\; \underbrace{\mathbf{sehe}}_{\text{verbo conjugado}} \;\; \underbrace{\text{ich}}_{\text{sujeito}} \qquad\qquad \underbrace{\text{Ich}}_{\text{campo inicial}} \;\; \underbrace{\mathbf{sehe}}_{\text{verbo conjugado}} \;\; \underbrace{\text{den Baum}}_{\text{meio}}`, "Um campo, e só um, antes do verbo conjugado; não precisa ser o sujeito")}
        <p>${fonte("or_enfase")}</p>
        ${F.demo("Fato medido: segundo campo, não segunda palavra", R`<p><b>Afirmação.</b> Nas afirmações das fontes, o verbo conjugado vem depois de um campo só; esse campo pode ter mais de uma palavra.</p>
          <p><b>Com números primeiro.</b> ${fm("Ich gehe jetzt.", 16)}: o verbo é a 2ª palavra. ${fm("Die Waschmaschine steht im Bad.", 16)}: é a 3ª. ${fm("Am Donnerstag gehen wir ins Kino.", 16)}: também a 3ª. Nas três, há um campo só antes dele.</p>
          <p><b>Medida.</b> Das ${P.decl.n} afirmações do tema, o verbo é a segunda palavra em ${P.decl.v2pal}; nas outras ${P.decl.n - P.decl.v2pal}, o campo inicial tem duas palavras ou mais. O campo inicial é o sujeito em ${P.decl.preSuj} e outra coisa em ${P.decl.preOutro}.</p>
          <p><b>Limite desta conta.</b> A divisão em campos é do site: quem marcou já conhecia a regra. O que o gerador confere por fora é o verbo (forma finita, da pessoa do sujeito) e o que está no fim.</p>
          <p><b>Conferência independente.</b> Nas ${B.n} frases do DG09 (${F.ret("alemao/DG09")}) só o verbo estava marcado. ${B.pron} delas começam por pronome sujeito e não são perguntas: o verbo é a segunda palavra em <b>${B.pron2} de ${B.pron}</b>.</p>`)}
        <div id="lab-orregra"></div>
        <p>Treine o olho: em cada frase, ache o verbo conjugado.</p><div id="lab-orverbo"></div>
        ${F.caixa("pegadinha", R`<p>Traduzir palavra por palavra do português põe duas coisas antes do verbo: "Amanhã eu vou à escola" vira, errado, <i>Morgen ich gehe…</i> A frase da fonte é ${fm("Morgen gehe ich zur Schule.", 17)}: se ${de("Morgen", 15)} abre a frase, o sujeito espera a vez dele depois do verbo.</p>`)}`),

      F.secao("inversao", "Outra parte na frente: a inversão", R`
        <p>${fonte("or_inv")} ${fonte("or_inv2")}</p>
        ${tabPares}
        <p>Quando o sujeito não está no campo inicial (${P.inv.n} orações do tema), ele vem logo depois do verbo em ${P.inv.colado}.</p>
        <div id="lab-orfrente"></div>
        <p>E o meio? ${fonte("or_meio")} A fonte só arrisca duas tendências. A primeira: ${fonte("or_import")} A segunda: ${fonte("or_pron")} O exemplo dela: ${fm("Maria gibt mir morgen das Hemd.", 16)} e ${fm("Maria gibt es mir morgen.", 16)} (${fr("Maria gibt es mir morgen.").pt})</p>
        <p>Agora monte você:</p><div id="lab-ormonta"></div>
        ${F.caixa("fisico", R`<p>Pense no verbo conjugado como um ponto fixo, e no resto como peças que deslizam em volta dele. Trocar a peça da frente não muda o que a frase diz, só o que ela destaca: é como escolher a origem do sistema de coordenadas. A física é a mesma; muda o que fica mais fácil de ver.</p>`, "Pense como físico")}`),

      F.secao("fim", "O fim da oração: o resto do verbo", R`
        <p>${fonte("or_fim")}</p>
        ${tabFim}
        ${F.formula(R`\underbrace{\text{Der König}}_{\text{campo inicial}} \;\; \underbrace{\mathbf{ist}}_{\text{verbo conjugado}} \;\; \underbrace{\text{an der Burg}}_{\text{meio}} \;\; \underbrace{\mathbf{angekommen}}_{\text{fim}}`, "O verbo abraça a oração: a forma conjugada no começo, o resto no fim")}
        <p>É o que já apareceu, tema por tema: a partícula dos separáveis (${F.ret("alemao/DG10")}), o particípio do Perfekt (${F.ret("alemao/DG11")}), o infinitivo do futuro (${F.ret("alemao/DG12")}) e o infinitivo depois do modal (${F.ret("alemao/DG13")}). Nas ${P.fim.n} orações do tema que têm uma parte do verbo no fim: ${P.fim.part} particípios, ${P.fim.inf} infinitivos e ${P.fim.sep} partículas.</p>
        <div id="lab-orfim"></div>`),

      F.secao("perguntas", "Perguntas e ordens", R`
        <p>${fonte("or_perg")}</p>
        ${tabTipos}
        <p><b>Sim ou não.</b> ${fonte("or_sn")}</p>
        <p><b>Com palavra de pergunta.</b> ${fonte("or_wh")} Na pergunta ${fm("Wer geht ins Kino?", 16)}, a palavra de pergunta é o próprio sujeito.</p>
        <p><b>Ordens.</b> ${fonte("or_imp")} ${fonte("or_imp_e")} Exemplos dos verbetes: ${fm("Hör mir zu.", 16)} ${fm("Mach mir auf!", 16)} (a partícula do verbo separável continua no fim).</p>
        <p>Nas ${P.v1.n} perguntas de sim ou não e ordens do tema, o verbo é a primeira palavra da oração em ${P.v1.primeiro}.</p>
        <div id="lab-ortipo"></div>
        <p>Da afirmação à pergunta:</p><div id="lab-orpergunta"></div>`),

      F.secao("conj", "O que não conta como campo inicial", R`
        <p>${fonte("or_conj")}. ${fonte("or_iguais")}</p>
        ${tabConj}
        <p>Exemplo da fonte, com duas orações iguais e o verbo em segundo lugar em cada uma: ${fm("Du siehst den Fluss, und ich sehe den Baum.", 17)} (${fr("Du siehst den Fluss, und ich sehe den Baum.").pt})</p>
        <p>${fonte("or_sn2")} ${fm("Aber hast du den Baum gesehen?", 16)} (${fr("Aber hast du den Baum gesehen?").pt}) ${fm("Den Baum, hast du den gesehen?", 16)} (${fr("Den Baum, hast du den gesehen?").pt})</p>
        ${F.caixa("olimpiada", R`<p>Para ler um enunciado comprido em alemão, a ordem de ataque é a deste tema: primeiro o verbo conjugado (segundo campo da oração principal), depois o fim da oração, onde está o resto do verbo, e só então o recheio. Quem lê da esquerda para a direita esperando o verbo inteiro fica sem saber o que a frase faz até a última palavra.</p>`)}
        ${F.caixa("ponte", R`<p>Tudo aqui vale para a oração principal. Na subordinada a conta é outra: ${fonte("or_dep")} E uma das sete conjunções da tabela tem uma irmã que muda tudo: ${fonte("or_denn")} É o assunto de ${F.ret("alemao/DG17")}.</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "Onde fica o verbo conjugado em cada tipo de oração principal, e o que vai para o fim.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-orcampos"); e.outerHTML = F.lab("Os campos da frase: antes do verbo, verbo, meio e fim", "lab-orcampos"); SIM.deOrCampos(document.getElementById("lab-orcampos"), F);
    e = document.getElementById("lab-orregra"); e.outerHTML = F.lab("A posição do verbo em números", "lab-orregra"); SIM.deOrRegra(document.getElementById("lab-orregra"), F);
    e = document.getElementById("lab-orverbo"); e.outerHTML = F.lab("Clique no verbo conjugado", "lab-orverbo"); SIM.deOrVerbo(document.getElementById("lab-orverbo"), F);
    e = document.getElementById("lab-orfrente"); e.outerHTML = F.lab("Ponha outra parte na frente: o verbo não sai do lugar", "lab-orfrente"); SIM.deOrFrente(document.getElementById("lab-orfrente"), F);
    e = document.getElementById("lab-ormonta"); e.outerHTML = F.lab("Monte a frase: ponha as partes em ordem", "lab-ormonta"); SIM.deOrMonta(document.getElementById("lab-ormonta"), F);
    e = document.getElementById("lab-orfim"); e.outerHTML = F.lab("O que fecha a oração: particípio, infinitivo ou partícula?", "lab-orfim"); SIM.deOrFim(document.getElementById("lab-orfim"), F);
    e = document.getElementById("lab-ortipo"); e.outerHTML = F.lab("Que tipo de frase é? Olhe a posição do verbo", "lab-ortipo"); SIM.deOrTipo(document.getElementById("lab-ortipo"), F);
    e = document.getElementById("lab-orpergunta"); e.outerHTML = F.lab("Da afirmação à pergunta de sim ou não", "lab-orpergunta"); SIM.deOrPergunta(document.getElementById("lab-orpergunta"), F);
  },
});
