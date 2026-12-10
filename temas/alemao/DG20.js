/* Alemão DG20 · Konjunktiv I e discurso indireto.
   Nada de memória. As regras vêm da Wikipedia em inglês: "Subjunctive mood" (seção German: onde o Konjunktiv I aparece, a formação, a
   troca pelo indicativo e pelo Konjunktiv II, os tempos) e "Indirect speech" (seção German: a oração dependente, dass / ob / palavra
   interrogativa, a ordem sem dass, os trechos longos, a regra de substituição, os tempos). As frases vêm dessas duas páginas e de
   exemplos dos verbetes do Wiktionary em inglês (Spiel, ankündigen, Gott sei Dank); as definições das expressões fixas, dos verbetes.
   As tabelas do Konjunktiv I de cada verbo vêm do dicionário (campo sub1, desde o DG09).
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.KONJ1 (GERADO). Cada frase é marcada à mão no gerador (lista FRK_PT), que
   só grava se a frase estiver na fonte e cada forma marcada estiver na tabela do verbo, no modo e na pessoa ditos. A POSIÇÃO do verbo
   não é exigida: é medida na hora (números do dia da escrita no PROGRESSO.md).
   Medido aqui: a regra de formação da fonte contra o dicionário; em que pessoas o Konjunktiv I é igual ao indicativo; o que a regra de
   substituição da fonte manda usar em cada casa; a posição do verbo nas frases.
   O que é do site e é dito na tela: a frase da fonte com o verbo em outro modo (refaz 8 de 8 frases que a Wikipedia escreve), o discurso
   indireto montado com frases simples do DG16 (só 3ª pessoa: o site não troca pronomes), as traduções.
   Divergência mostrada: a linha "Konjunktiv I" de handeln na Wikipedia (handlen) × o dicionário (handeln).
   O que as fontes NÃO dão e o tema não inventa: como os pronomes mudam da fala direta para a indireta; a lista dos verbos de dizer;
   quando o Konjunktiv II no lugar do I "soa" como dúvida (a fonte diz que os gramáticos divergem). Fora do tema: imperativo indireto com
   sollen e mögen, citações de livros que os verbetes trazem.
   node tests/tlabsDE.js DG20 refaz as contas por outro caminho. */
F.registrar("alemao/DG20", {
  retoma: ["DG09", "DG12", "DG17"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, K = DE.KONJ1;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`, lin = (t) => `<q lang="de">${t}</q>`;
    const Mai = (s) => s[0].toUpperCase() + s.slice(1);
    const FS = Z.kjFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.kjFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const amostra = (pool, n) => { const o = []; for (let t = 0; t < 800 && o.length < n; t++) { const x = F.escolha(pool); if (!o.includes(x)) o.push(x); } return o; };
    const PR = Z.KJ_PRON, PS = Z.KJ_PES, MD = Z.KJ_MODO, W = Z.kjTodos(), V = (w) => Z.kjV(w);
    const P = Z.placarKj(), G = Z.placarKjIgual(), E = Z.placarKjEscolha(), Q = Z.placarKjFrases(), T = Z.placarKjTroca(), fins = Z.kjFins();
    const TRES = Z.kjTres(), IT = Z.kjItens(), LI = Z.kjLacunaItens(), DI = Z.kjDiretas(), TV = Z.kjTrocaveis();
    const comuns = ["gehen", "kommen", "haben", "geben", "sehen", "nehmen", "machen", "sagen", "wissen", "können", "müssen", "bleiben", "fahren", "lesen", "arbeiten", "spielen", "kaufen", "wohnen", "schreiben", "finden"].filter((w) => V(w));
    const nIg = (w) => [0, 1, 2, 3, 4, 5].filter((i) => Z.kjIgual(w, i)).length;

    /* ---- tabelas ---- */
    const tabVerbo = (w) => `<table class="tb"><thead><tr><th>${w}</th><th>presente (indicativo)</th><th>Konjunktiv I</th><th>dá para ver?</th></tr></thead><tbody>${[0, 1, 2, 3, 4, 5].map((i) => `<tr><th>${PR[i]}</th><td lang="de">${V(w).pres[i].join(" / ")}</td><td lang="de" style="font-weight:700">${V(w).sub1[i].join(" / ")}</td><td>${Z.kjIgual(w, i) ? "não: igual" : "sim"}</td></tr>`).join("")}</tbody></table>`;
    const tabPessoas = `<table class="tb"><thead><tr><th>pessoa</th><th>Konjunktiv I igual ao presente</th><th>a regra manda: Konjunktiv I</th><th>Konjunktiv II</th><th>würde + infinitivo</th></tr></thead><tbody>${[0, 1, 2, 3, 4, 5].map((i) => `<tr><th>${PR[i]}</th><td>${G.ig[i]} de ${G.n}</td><td>${E.por[i].k1}</td><td>${E.por[i].k2}</td><td>${E.por[i].wurde}</td></tr>`).join("")}</tbody></table>`;
    const tabOrdem = `<table class="tb"><thead><tr><th>frase da fonte</th><th>conector</th><th>onde está o verbo da fala relatada</th></tr></thead><tbody>${["Hans gibt an, dass er täglich Sport treibe.", "Hans gibt an, er treibe täglich Sport.", "Darauf will Michael wissen, welche Sportart er bevorzuge.", "Markus hingegen interessiert sich mehr dafür, ob er dazu ein Fitness-Studio aufsuche.", "Der Personaler sagte mir, beim Gehalt sei noch Spiel nach oben."].map((t) => { const f = fr(t), x = f.formas[0], o = Z.kjOr(x); return `<tr><td>${fm(f, 15)}</td><td lang="de" style="font-weight:700">${x.con || "—"}</td><td>${o.ultima ? "última palavra da oração" : `${o.i + 1}ª palavra da oração`}</td></tr>`; }).join("")}</tbody></table>`;
    const tabModos = `<table class="tb"><thead><tr><th>a frase, como a Wikipedia a escreve</th><th>modo do verbo</th><th>o que a fonte diz</th></tr></thead><tbody><tr><td>${fm("Er sagte, er sei Arzt.", 16)}</td><td>Konjunktiv I</td><td>relato neutro; forma dos textos escritos</td></tr><tr><td>${fm("Er sagte, er wäre Arzt.", 16)}</td><td>Konjunktiv II</td><td>diz o mesmo; comum na fala</td></tr><tr><td>${fm("Er sagte, er ist Arzt.", 16)}</td><td>indicativo</td><td>também comum</td></tr></tbody></table>`;
    const tabExpr = `<table class="tb"><thead><tr><th>expressão</th><th>classe e definição do dicionário</th><th>tradução do site</th><th>a forma</th></tr></thead><tbody>${K.expr.map((x) => `<tr><th lang="de">${x.w}</th><td><span lang="en">${x.classe}: ${x.def}</span></td><td>${x.pt}</td><td lang="de">${x.formas.map((y) => `${y.t} (${y.inf})`).join(", ")}</td></tr>`).join("")}</tbody></table>`;
    const tabTempos = `<table class="tb"><thead><tr><th>fala direta em…</th><th>no discurso indireto</th><th>exemplo da fonte</th></tr></thead><tbody><tr><th>presente</th><td>Konjunktiv I (presente)</td><td>${fm("Er sagte, er sei Arzt.", 15)}</td></tr><tr><th>passado (Perfekt ou Präteritum)</th><td>Perfekt do Konjunktiv I: auxiliar no Konjunktiv I + particípio</td><td lang="de" style="font-weight:600">${K.tempos[0].valor} <span lang="en" style="font-weight:400">(${K.tempos[0].en})</span></td></tr><tr><th>futuro</th><td>werden no Konjunktiv I + infinitivo</td><td lang="de" style="font-weight:600">${K.tempos[1].valor} <span lang="en" style="font-weight:400">(${K.tempos[1].en})</span></td></tr></tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "Konjunktiv I", sub: "radical + -e", ramos: [
      { nome: "formação", sub: "do infinitivo", folhas: [{ rot: "", forma: "er gehe" }, { rot: "", forma: "er habe" }, { rot: "", forma: "er sei" }] },
      { nome: "relato", sub: "fala indireta", folhas: [{ rot: "", forma: "er sei Arzt" }, { rot: "dass", forma: "… treibe" }] },
      { nome: "não se vê?", sub: "igual ao presente", folhas: [{ rot: "K II", forma: "wir kämen" }, { rot: "würde", forma: "… machen" }] },
      { nome: "tempos", sub: "com auxiliar", folhas: [{ rot: "", forma: "sei gewesen" }, { rot: "", forma: "werde sein" }] },
      { nome: "fórmulas", sub: "desejo", folhas: [{ rot: "", forma: "Es lebe …!" }, { rot: "", forma: "Gott sei Dank" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Montar o Konjunktiv I, decidir o que usar e relatar uma fala",
      casos: [
        { nome: "Fácil: as seis formas e quais se veem", gerar: (p) => { const w = p ? "kommen" : F.escolha(comuns.filter((x) => Z.kjConfere(x).every(Boolean))), v = V(w), r = Z.kjRadical(w), RG = Z.kjRegra(w), n = nIg(w);
          return { enun: R`<p>Monte o Konjunktiv I de ${de(w, 20)} (${v.pt}) nas seis pessoas e diga em quais ele é diferente do presente do indicativo.</p>`, fig: cart(w, "radical + terminações"),
            passos: [R`<p>(i) Radical: o infinitivo sem a terminação: ${de(r + "-", 16)}.</p>`, R`<p>(ii) Terminações da fonte: ${fins.map((t) => de("-" + t, 15)).join(", ")}. Formas: ${RG.map((x, i) => de(PR[i] + " " + x, 15)).join(", ")}.</p>`, R`<p>(iii) Presente do indicativo, do dicionário: ${v.pres.map((x, i) => de(PR[i] + " " + x[0], 15)).join(", ")}.</p>`, R`<p>(iv) Comparando casa a casa: ${[0, 1, 2, 3, 4, 5].map((i) => `${PR[i]}: ${Z.kjIgual(w, i) ? "igual" : "<b>diferente</b>"}`).join("; ")}. O Konjunktiv I se vê em ${6 - n} das 6 pessoas.</p>`], resp: `${RG.join(", ")}; diferente em ${6 - n} pessoas` }; } },
        { nome: "Médio: o que usar em cada pessoa", gerar: (p) => { const w = p ? "gehen" : F.escolha(comuns), v = V(w);
          return { enun: R`<p>No discurso indireto, que forma de ${de(w, 20)} (${v.pt}) a regra de substituição da fonte manda usar em cada pessoa?</p>`, fig: cart("I → II → würde", "a regra de substituição"),
            passos: [R`<p>(i) A regra, em ordem: Konjunktiv I, se ele é diferente do presente; senão Konjunktiv II, se ele é diferente do Präteritum; senão ${de("würde", 15)} + infinitivo.</p>`].concat([0, 1, 2, 3, 4, 5].map((i) => R`<p>(${["ii", "iii", "iv", "v", "vi", "vii"][i]}) ${Mai(Z.kjEscolhaPorque(w, i))}.</p>`)), resp: [0, 1, 2, 3, 4, 5].map((i) => PR[i] + " " + Z.kjEscolha(w, i).forma).join(", ") }; } },
        { nome: "Difícil: da fala direta à indireta, sem dass e com dass", gerar: (p) => { const f = p ? DI.find((x) => x.f === "Das Konzert fängt gleich an.") || DI[0] : F.escolha(DI), a = Z.kjIndireta(f, false), b = Z.kjIndireta(f, true);
          return { enun: R`<p>Fala direta (a frase entre aspas é da fonte): ${de(a.direta, 19)} Relate-a no discurso indireto, primeiro sem ${de("dass", 16)} e depois com ${de("dass", 16)}.</p>`, fig: cart("Er sagte, …", "fala relatada"),
            passos: [R`<p>(i) O verbo conjugado da fala é uma forma de ${de(a.lema, 16)}, na ${PS[a.pes]}.</p>`, R`<p>(ii) ${Mai(a.porque)}.</p>`, R`<p>(iii) Sem ${de("dass", 15)}, a oração fica na ordem de oração principal, com o verbo em segundo lugar: ${de(a.txt, 17)}</p>`, R`<p>(iv) Com ${de("dass", 15)}, o verbo conjugado fecha a oração: ${de(b.txt, 17)}</p>`, R`<p>(v) As duas frases são montagem do site, feita com a frase da fonte e a forma da tabela do dicionário. O sujeito já estava na 3ª pessoa: nenhum pronome precisou mudar.</p>`], resp: a.txt + " / " + b.txt }; } },
      ],
    });

    /* ---- exercícios ---- */
    const alt4 = (certa, erradas, p, s) => { const ops = Z.emb([certa].concat(erradas.slice(0, 3)), p ? Z.rng(s) : Math.random); return { ops, letra: "ABCD"[ops.indexOf(certa)] }; };
    const escreve = (n, nivel, fixo, dass) => F.exercicio({ n, nivel, gerar: (p) => { const f = p ? DI.find((x) => x.f === fixo) || DI[0] : F.escolha(DI), m = Z.kjIndireta(f, dass);
      return { enun: R`<p>Fala direta: ${de(m.direta, 19)} (${f.pt}) Escreva o discurso indireto ${dass ? `<b>com</b> ${de("dass", 16)}` : `<b>sem</b> ${de("dass", 16)}`}, começando por ${de("Er sagte,", 16)} e seguindo a regra de substituição da fonte (as maiúsculas contam).</p>`, fig: cart(dass ? "dass … verbo" : "…, er sei …", dass ? "verbo no fim" : "verbo em segundo"), txt: { v: [m.txt, m.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: m.txt,
        dicas: [R`<p>O verbo conjugado é de ${de(m.lema, 14)}, na ${PS[m.pes]}. ${dass ? "Com dass, ele vai para o fim da oração." : "Sem dass, ele fica em segundo lugar, como na fala direta."}</p>`, R`<p>${Mai(m.porque)}.</p>`], sol: R`<p>${de(m.txt, 17)} ${Mai(m.porque)}. Frase montada pelo site.</p>` }; } });
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const w = p ? "geben" : F.escolha(TRES), m = p ? "k1" : F.escolha(["ind", "k1", "k2"]), v = V(w), nomes = { ind: "Indicativo (presente)", k1: "Konjunktiv I", k2: "Konjunktiv II", inf: "Infinitivo" }, o = alt4(nomes[m], Object.keys(nomes).filter((k) => k !== m).map((k) => nomes[k]), p, 2);
        return { enun: R`<p>Do verbo ${de(w, 18)} (${v.pt}): ${de("er " + v[Z.KJ_CAMPO[m]][2][0], 21)} Em que modo está essa forma?</p>`, fig: cart("er " + v[Z.KJ_CAMPO[m]][2][0], "que modo?"), alts: o.ops, certa: o.letra, resp: nomes[m], dicas: [R`<p>Lembre a forma do presente do indicativo desse verbo na 3ª do singular.</p>`, R`<p>O Konjunktiv I é o radical do infinitivo + -e; o Konjunktiv II sai do radical do Präteritum.</p>`], sol: R`<p>Indicativo ${de("er " + v.pres[2][0], 15)}; Konjunktiv I ${de("er " + v.sub1[2][0], 15)}; Konjunktiv II ${de("er " + v.sub2[2][0], 15)}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const w = p ? "haben" : F.escolha(comuns), v = V(w), fl = [0, 1, 2, 3, 4, 5].map((i) => (Z.kjIgual(w, i) ? 1 : 0)), n = fl.filter(Boolean).length;
        return { enun: R`<p>Verbo ${de(w, 18)} (${v.pt}). Presente do indicativo: ${v.pres.map((x, i) => de(PR[i] + " " + x[0], 15)).join(", ")}. Konjunktiv I: ${v.sub1.map((x, i) => de(PR[i] + " " + x[0], 15)).join(", ")}. Em quantas das seis pessoas as duas formas são iguais?</p>`, fig: cart("= ?", "seis pessoas"), num: { v: n, tol: 0.001, un: "pessoas" }, resp: String(n), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Compare casa a casa, letra por letra.</p>`, R`<p>A 3ª do singular nunca é igual; olhe com cuidado ${de("ich", 14)}, ${de("wir", 14)} e ${de("sie", 14)}.</p>`], sol: R`<p>Iguais: ${[0, 1, 2, 3, 4, 5].filter((i) => fl[i]).map((i) => de(PR[i] + " " + v.sub1[i][0], 15)).join(", ") || "nenhuma"}. Total: ${n}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const w = p ? "fahren" : F.escolha(TRES), v = V(w), c = "er " + v.sub1[2][0], o = alt4(c, ["er " + v.pres[2][0], "er " + v.sub2[2][0], "er " + v.pret[2][0]], p, 3);
        return { enun: R`<p>Qual é a 3ª pessoa do singular do Konjunktiv I de ${de(w, 19)} (${v.pt})?</p>`, fig: cart(w, "radical + -e"), alts: o.ops.map((a) => `<span lang="de">${a}</span>`), certa: o.letra, resp: c, dicas: [R`<p>Radical do infinitivo: ${de(Z.kjRadical(w) + "-", 14)}. A vogal não muda.</p>`, R`<p>Terminação da 3ª do singular: ${de("-e", 14)}.</p>`], sol: R`<p>${de(c, 16)}: radical ${de(Z.kjRadical(w) + "-", 15)} + ${de("-e", 15)}. As outras: ${de("er " + v.pres[2][0], 15)} é o presente; ${de("er " + v.pret[2][0], 15)}, o Präteritum; ${de("er " + v.sub2[2][0], 15)}, o Konjunktiv II.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const w = p ? "wissen" : F.escolha(comuns), v = V(w);
        return { enun: R`<p>Escreva a 3ª pessoa do singular do Konjunktiv I de ${de(w, 19)} (${v.pt}): ${de("er …", 17)}</p>`, fig: cart("er …", w), txt: { v: v.sub1[2].concat(v.sub1[2].map((x) => "er " + x)), teclado: "de", rot: "a forma" }, resp: v.sub1[2][0], dicas: [R`<p>Radical do infinitivo: ${de(Z.kjRadical(w) + "-", 14)}.</p>`, R`<p>Some ${de("-e", 14)}. Não é a forma do presente (${de("er " + v.pres[2][0], 14)}).</p>`], sol: R`<p>${de("er " + v.sub1[2].join(" / "), 16)}. No presente do indicativo: ${de("er " + v.pres[2][0], 15)}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const it = p ? LI.find((x) => x.f.f === "Er sagte, er habe keine Zeit.") : F.escolha(LI), ops = Z.kjLacunaOps(it, p ? Z.rng(4) : Math.random), k = ops.indexOf(it.x.t);
        return { enun: R`<p>Frase da fonte, sem um verbo: ${fm(it.f, it.f.f.length > 90 ? 15 : 19, { lacuna: it.b, semCor: true })} Tradução do site: "${it.f.pt}" A fonte escreve aqui o Konjunktiv I de ${de(it.x.inf, 16)}. Qual é a forma?</p>`, fig: cart("____", "Konjunktiv I"), alts: ops.map((a) => `<span lang="de">${a}</span>`), certa: "ABCD"[k], resp: it.x.t, dicas: [R`<p>É a ${PS[it.x.pes]}.</p>`, R`<p>Radical ${de(Z.kjRadical(it.x.inf) + "-", 14)} + terminação ${de("-" + fins[it.x.pes], 14)}${it.x.inf === "sein" ? " (em sein, sem terminação)" : ""}.</p>`], sol: R`<p>${fm(it.f, 16)} ${Mai(Z.kjPorque(it.x))}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const it = p ? IT.find((x) => x.f.f === "Hans gibt an, dass er täglich Sport treibe.") : F.escolha(IT.filter((x) => x.f.tipo === "ind" && x.x.con !== "und")), o = Z.kjOr(it.x);
        return { enun: R`<p>Frase da fonte: ${fm(it.f, it.f.f.length > 90 ? 15 : 19, { semCor: true })} Contando as palavras da oração ${de(o.pal.join(" "), 15)}, em que palavra está o verbo ${de(it.x.t, 16)}?</p>`, fig: cart("1ª, 2ª, … ?", "conte na oração"), num: { v: o.i + 1, tol: 0.001, un: "ª palavra" }, resp: String(o.i + 1), py: `len(${JSON.stringify(o.pal.slice(0, o.i + 1))})`, dicas: [R`<p>A oração tem ${o.n} palavras.</p>`, R`<p>${o.sub ? `Ela começa por ${it.x.con}: o verbo conjugado fecha a oração.` : "Ela não tem conector: fica na ordem de oração principal."}</p>`], sol: R`<p>${fm(it.f, 16)} A oração tem ${o.n} palavras, e ${de(it.x.t, 15)} é a ${o.i + 1}ª.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const w = p ? "machen" : F.escolha(comuns), i = p ? 3 : F.escolha([0, 1, 2, 3, 4, 5]), e = Z.kjEscolha(w, i), v = V(w), nomes = { k1: "Konjunktiv I", k2: "Konjunktiv II", wurde: "würde + infinitivo", ind: "Presente do indicativo" }, o = alt4(nomes[e.modo], Object.keys(nomes).filter((k) => k !== e.modo).map((k) => nomes[k]), p, 5);
        return { enun: R`<p>Verbo ${de(w, 18)} (${v.pt}), ${PS[i]}. Presente: ${de(PR[i] + " " + v.pres[i][0], 15)}; Konjunktiv I: ${de(PR[i] + " " + v.sub1[i][0], 15)}; Präteritum: ${de(PR[i] + " " + v.pret[i][0], 15)}; Konjunktiv II: ${de(PR[i] + " " + v.sub2[i][0], 15)}. Pela regra de substituição da fonte, o que se usa no discurso indireto?</p>`, fig: cart(PR[i] + " …", "o que usar?"), alts: o.ops, certa: o.letra, resp: nomes[e.modo], dicas: [R`<p>Primeiro teste: o Konjunktiv I é diferente do presente?</p>`, R`<p>Se não for: o Konjunktiv II é diferente do Präteritum? Se também não, sobra ${de("würde", 14)} + infinitivo.</p>`], sol: R`<p>${Mai(Z.kjEscolhaPorque(w, i))}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const w = p ? "kommen" : F.escolha(comuns), i = p ? 3 : F.escolha([0, 3, 5]), e = Z.kjEscolha(w, i), v = V(w), ac = e.modo === "wurde" ? [e.forma] : v[Z.KJ_CAMPO[e.modo]][i];
        return { enun: R`<p>Verbo ${de(w, 18)} (${v.pt}), ${PS[i]}. Presente: ${de(PR[i] + " " + v.pres[i][0], 15)}; Konjunktiv I: ${de(PR[i] + " " + v.sub1[i][0], 15)}; Präteritum: ${de(PR[i] + " " + v.pret[i][0], 15)}; Konjunktiv II: ${de(PR[i] + " " + v.sub2[i][0], 15)}. Escreva a forma que a regra de substituição da fonte manda usar no discurso indireto: ${de(PR[i] + " …", 16)}</p>`, fig: cart(PR[i] + " …", "K I, K II ou würde"), txt: { v: ac.concat(ac.map((x) => PR[i] + " " + x)), teclado: "de", rot: "a forma" }, resp: e.forma, dicas: [R`<p>O Konjunktiv I é ${Z.kjIgual(w, i) ? "igual ao" : "diferente do"} presente.</p>`, R`<p>${Z.kjIgual(w, i) ? `O Konjunktiv II é ${Z.kjIgual2(w, i) ? "igual ao" : "diferente do"} Präteritum.` : "Então vale o próprio Konjunktiv I."}</p>`], sol: R`<p>${de(PR[i] + " " + e.forma, 16)}: ${Z.kjEscolhaPorque(w, i)}.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const fixos = [["gehen", 0], ["gehen", 2], ["sein", 3], ["haben", 1], ["machen", 5]], cs = p ? fixos : amostra(comuns, 5).map((w) => [w, F.escolha([0, 1, 2, 3, 4, 5])]), fl = cs.map(([w, i]) => (Z.kjIgual(w, i) ? 1 : 0)), n = fl.filter(Boolean).length;
        return { enun: R`<p>Cinco formas do Konjunktiv I, do dicionário: ${cs.map(([w, i]) => de(PR[i] + " " + V(w).sub1[i][0], 16)).join(", ")}. Quantas delas são iguais à forma do presente do indicativo (e por isso não se veem)?</p>`, fig: cart("5 formas", "quantas não se veem?"), num: { v: n, tol: 0.001, un: "formas" }, resp: String(n), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Lembre o presente de cada verbo na mesma pessoa.</p>`, R`<p>A 3ª do singular e quase todo ${de("du", 14)} se veem; ${de("ich", 14)}, ${de("wir", 14)} e ${de("sie", 14)} (plural) quase nunca.</p>`], sol: R`<p>${cs.map(([w, i], k) => `${de(PR[i] + " " + V(w).sub1[i][0], 15)} × presente ${de(PR[i] + " " + V(w).pres[i][0], 15)}: ${fl[k] ? "igual" : "diferente"}`).join("; ")}. Total: ${n}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const it = p ? IT.find((x) => x.f.f === "Er sagte, er wäre Arzt.") : F.escolha(IT.filter((x) => x.f.tipo === "ind")), nomes = { k1: "Konjunktiv I", k2: "Konjunktiv II", ind: "Indicativo (presente)", imp: "Imperativo" }, o = alt4(nomes[it.x.modo], Object.keys(nomes).filter((k) => k !== it.x.modo).map((k) => nomes[k]), p, 6);
        return { enun: R`<p>Frase da fonte: ${fm(it.f, it.f.f.length > 90 ? 15 : 19, { semCor: true })} Em que modo está ${de(it.x.t, 16)}, forma de ${de(it.x.inf, 16)}?</p>`, fig: cart(it.x.t, "que modo?"), alts: o.ops, certa: o.letra, resp: nomes[it.x.modo], dicas: [R`<p>Presente do indicativo: ${de(PR[it.x.pes] + " " + V(it.x.inf).pres[it.x.pes][0], 14)}.</p>`, R`<p>Konjunktiv I: ${de(PR[it.x.pes] + " " + V(it.x.inf).sub1[it.x.pes][0], 14)}; Konjunktiv II: ${de(PR[it.x.pes] + " " + V(it.x.inf).sub2[it.x.pes][0], 14)}.</p>`], sol: R`<p>${fm(it.f, 16)} ${Mai(Z.kjPorque(it.x))}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const f = p ? fr("Er sagte, er hat keine Zeit.") : F.escolha(TV.filter((x) => x.formas[0].modo !== "k1")), m = Z.kjTroca(f, "k1");
        return { enun: R`<p>A fonte escreve esta frase com o verbo no ${MD[f.formas[0].modo]}: ${de(f.f, 20)} Reescreva a frase inteira com o verbo no <b>Konjunktiv I</b>, como nos textos escritos (as maiúsculas contam).</p>`, fig: cart("→ Konjunktiv I", "a frase inteira"), txt: { v: [m.txt, m.txt.replace(/\.$/, "")], teclado: "de", caixa: true, rot: "a frase" }, resp: m.txt, dicas: [R`<p>Só o verbo ${de(f.formas[0].t, 14)} muda; ele é de ${de(f.formas[0].inf, 14)}, na 3ª do singular.</p>`, R`<p>Konjunktiv I: ${de("er " + V(f.formas[0].inf).sub1[2][0], 14)}.</p>`], sol: R`<p>${de(m.txt, 17)} A própria Wikipedia escreve a frase assim.</p>` }; } }),
      escreve(12, "Máximo", "Er isst gern Schokolade.", false),
      escreve(13, "Máximo", "Die Waschmaschine steht im Bad.", true),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const qs = [["A fala direta é " + lin("Ich war da.") + " (passado). Que forma a fonte dá para o discurso indireto?", "er sei da gewesen", ["er wäre da", "er war da", "er werde da sein"], "A fonte: o Präteritum forma o Konjunktiv II, que tem outro sentido; por isso o discurso indireto passa para o Perfekt, com o auxiliar no Konjunktiv I."], ["A fala direta está no futuro. Que forma a fonte dá para o discurso indireto?", "er werde da sein", ["er sei da gewesen", "er wird da sein", "er würde da sein"], "Futuro: werden no Konjunktiv I + infinitivo."]], qz = p ? qs[0] : F.escolha(qs), o = alt4(qz[1], qz[2], p, 7);
        return { enun: R`<p>${qz[0]}</p>`, fig: cart("que tempo?", "passado ou futuro"), alts: o.ops.map((a) => `<span lang="de">${a}</span>`), certa: o.letra, resp: qz[1], dicas: [R`<p>O Konjunktiv I só tem uma forma simples: a do presente. Os outros tempos pedem auxiliar.</p>`, R`<p>Passado: auxiliar (${de("sei", 14)} ou ${de("habe", 14)}) + particípio. Futuro: ${de("werde", 14)} + infinitivo.</p>`], sol: R`<p>${de(qz[1], 16)}. ${qz[3]}</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const pool = ["sein", "sammeln", "handeln", "gehen", "tun", "wandern", "haben", "arbeiten"].filter((w) => V(w)), w = p ? "sein" : F.escolha(pool), v = V(w), RG = Z.kjRegra(w), c = Z.kjConfere(w), fl = c.map((x) => (x ? 1 : 0)), n = fl.filter(Boolean).length;
        return { enun: R`<p>A regra da fonte (radical do infinitivo + ${fins.map((t) => "-" + t).join(", ")}), aplicada a ${de(w, 18)} com o radical ${de(Z.kjRadical(w) + "-", 15)}, dá: ${RG.map((x, i) => de(PR[i] + " " + x, 15)).join(", ")}. O dicionário dá: ${v.sub1.map((x, i) => de(PR[i] + " " + x.join(" / "), 15)).join(", ")}. Em quantas das seis casas a regra acerta uma forma do dicionário?</p>`, fig: cart("regra × tabela", w), num: { v: n, tol: 0.001, un: "casas" }, resp: String(n), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Onde o dicionário dá duas formas, basta bater com uma.</p>`, R`<p>Compare letra por letra: um "e" a mais ou a menos já conta como diferente.</p>`], sol: R`<p>${[0, 1, 2, 3, 4, 5].map((i) => `${PR[i]}: ${c[i] ? "bate" : "não bate"}`).join("; ")}. Total: ${n}.${w === "sein" ? " A fonte avisa: sein tem o radical sei- e fica sem terminação na 1ª e na 3ª do singular." : ""}</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const X = K.expr.filter((x, i, a) => a.findIndex((y) => y.w === x.w) === i), x = p ? X.find((y) => y.w === "es sei denn") : F.escolha(X), outras = X.filter((y) => y.w !== x.w).map((y) => y.def).concat(["first-person singular present of sein"]), o = alt4(x.def, outras, p, 8);
        return { enun: R`<p>A expressão fixa ${de(x.w, 20)} guarda um Konjunktiv I (${de("sei", 15)}, de ${de("sein", 15)}). Qual é a definição dela no dicionário?</p>`, fig: cart(x.w.length > 15 ? "… sei …" : x.w, "expressão fixa"), alts: o.ops.map((a) => `<span lang="en">${a}</span>`), certa: o.letra, resp: x.def, dicas: [R`<p>Tradução do site: "${x.pt}".</p>`, R`<p>Classe da palavra no dicionário: <span lang="en">${x.classe}</span>.</p>`], sol: R`<p>${de(x.w, 16)}: <span lang="en">${x.def}</span> (${x.pt}).${x.ex && x.ex[0] ? ` Exemplo do verbete: ${lin(x.ex[0])}` : ""}</p>` }; } }),
    ];

    const chefao = F.chefao({
      titulo: "O Konjunktiv I inteiro, contado",
      enun: R`<p>Com os ${G.n} verbos do site e as ${Q.frases} frases do tema: (a) em quantas casas (verbo × pessoa) a regra "radical + terminações" acerta o dicionário, e quem fica fora? (b) Em quantos verbos o Konjunktiv I é igual ao presente, pessoa por pessoa? (c) Em que pessoa ele sempre se vê? (d) O que a regra de substituição manda usar em ${de("wir", 15)}? (e) Nas frases das fontes, quantas formas há de cada modo, e em que pessoa estão as de Konjunktiv I? (f) Onde fica o verbo com e sem conector? (g) A troca de modo que o site faz bate com a Wikipedia? (h) Onde a Wikipedia e o dicionário divergem?</p>`,
      fig: cart("radical + -e", "oito contas"),
      dicas: [R`<p>(a) a (d): laboratório "Konjunktiv I: as contas do tema", três primeiros botões.</p>`, R`<p>(e) e (f): quarto botão.</p>`, R`<p>(g) e (h): quinto botão.</p>`],
      sol: R`<p><b>(a)</b> ${P.ok} de ${P.n} casas; ${P.okV} de ${P.verbos} verbos inteiros. Fora: ${P.fora.map((x) => de(x.w, 14)).join(", ")}.</p>
        <p><b>(b)</b> ${[0, 1, 2, 3, 4, 5].map((i) => `${PR[i]}: ${G.ig[i]}`).join("; ")} (de ${G.n}).</p>
        <p><b>(c)</b> Na 3ª do singular: diferente em ${G.n - G.ig[2]} de ${G.n}.</p>
        <p><b>(d)</b> Konjunktiv I em ${E.por[3].k1} verbos (${G.dif[3].map((x) => de(x, 14)).join(", ")}), Konjunktiv II em ${E.por[3].k2} e würde + infinitivo em ${E.por[3].wurde}.</p>
        <p><b>(e)</b> Konjunktiv I: ${Q.por.k1}; Konjunktiv II: ${Q.por.k2}; indicativo: ${Q.por.ind}. As de Konjunktiv I estão na 3ª do singular em ${Q.k1p3} de ${Q.por.k1}.</p>
        <p><b>(f)</b> Com dass, ob, damit ou palavra interrogativa: última palavra em ${Q.subUlt} de ${Q.subN}. Sem conector: segunda palavra em ${Q.pri2} de ${Q.priN}; a que foge é ${de(Q.priFora.join("; "), 14)}, em que o verbo ocupa a segunda POSIÇÃO depois de um bloco de duas palavras.</p>
        <p><b>(g)</b> Em ${T.ok} de ${T.n}.</p>
        <p><b>(h)</b> Linha "Konjunktiv I" dos verbos-modelo: ${K.cruz.ok} de ${K.cruz.n} casas iguais; diferentes: ${K.cruz.fora.join("; ")}.</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Konjunktiv I e discurso indireto</h2>
        <p>Três frases que a Wikipedia escreve, todas para "ele disse que é médico": ${fm("Er sagte, er sei Arzt.", 20)} ${fm("Er sagte, er wäre Arzt.", 20)} ${fm("Er sagte, er ist Arzt.", 20)} Só o verbo muda. A primeira forma, ${de("sei", 17)}, quase só aparece quando alguém relata o que outro disse: é o Konjunktiv I. Por que jornal escreve assim, e por que ele quase só aparece com ${de("er", 17)} e ${de("sie", 17)}?</p>
        ${F.chute({ q: "Qual é a 3ª pessoa do singular do Konjunktiv I de haben (ter)?", ops: ["er hat", "er habe", "er hätte", "er haben"], certa: 1, exp: "O Konjunktiv I é o radical do infinitivo (hab-) + a terminação -e: er habe. A fonte usa a forma em \"Er sagte, er habe keine Zeit.\" As outras: er hat é o presente do indicativo e er hätte é o Konjunktiv II." })}</div>`),

      F.secao("laboratorio", "Laboratório: Konjunktiv I ao lado do indicativo", R`<p>Escolha um verbo e compare, pessoa por pessoa. Repare em que linhas as duas colunas são iguais.</p><div id="lab-kjtabela"></div>`),

      F.secao("forma", "Como se forma: radical do infinitivo + terminações", R`
        <p>${fonte("kj_forma")}</p>
        <p>A outra página diz o mesmo com outras palavras: ${fonte("ki_reg")}</p>
        ${F.formula(R`\underbrace{\text{geh}}_{\text{radical de gehen}} \;+\; \underbrace{\text{-e, -est, -e, -en, -et, -en}}_{\text{as seis terminações}} \;\;\Rightarrow\;\; \text{ich gehe, du gehest, er gehe, wir gehen, ihr gehet, sie gehen}`, "Konjunktiv I: a vogal do radical não muda")}
        ${tabVerbo("geben")}
        <p>Em ${de("geben", 16)} o presente troca a vogal (${de("du gibst, er gibt", 15)}; ${F.ret("alemao/DG09")}); o Konjunktiv I não: ${de("du gebest, er gebe", 15)}.</p>
        ${F.demo("Regra medida: radical + terminações contra o dicionário", R`<p><b>Afirmação da fonte.</b> O Konjunktiv I é regular em todos os verbos menos ${de("sein", 15)}.</p>
          <p><b>Com números primeiro.</b> ${de("kommen", 15)}: radical ${de("komm-", 15)} → ${Z.kjRegra("kommen").map((x) => de(x, 14)).join(", ")}; o dicionário dá as mesmas seis. ${de("sein", 15)}: a mesma conta daria ${Z.kjRegra("sein").map((x) => de(x, 14)).join(", ")}; o dicionário dá ${V("sein").sub1.map((x) => de(x.join(" / "), 14)).join(", ")}.</p>
          <p><b>Medida.</b> Nos ${P.verbos} verbos do site, a regra acerta <b>${P.ok} de ${P.n}</b> casas e <b>${P.okV} de ${P.verbos}</b> verbos inteiros. Ficam fora ${P.fora.map((x) => de(x.w, 14)).join(", ")}: além de ${de("sein", 14)}, os verbos em -eln e -ern, cujo plural repete o infinitivo (${de("wir sammeln", 14)}, e não "sammelen").</p>
          <p><b>O que a conta não diz.</b> A comparação é com as tabelas do dicionário, não com textos. E a própria Wikipedia, na tabela de ${de("handeln", 14)}, escreve ${de("handlen", 14)} onde o dicionário dá ${de("handeln", 14)}: das ${K.cruz.n} casas da linha "Konjunktiv I" dos verbos-modelo dela, ${K.cruz.ok} batem com o dicionário.</p>`)}
        <div id="lab-kjmonta"></div>
        <p>Três formas parecidas da mesma pessoa: qual é qual?</p><div id="lab-kjmodo"></div>
        <p>Agora escrevendo:</p><div id="lab-kjescreve"></div>`),

      F.secao("igual", "Quando o Konjunktiv I não se vê", R`
        <p>Compare as terminações com as do presente (-e, -st, -t, -en, -t, -en): em ${de("ich", 16)}, ${de("wir", 16)} e ${de("sie", 16)} (plural) elas coincidem. A fonte: ${fonte("ki_igual")} E a outra página: ${fonte("kj_subst")}</p>
        ${tabPessoas}
        ${F.formula(R`\text{Konjunktiv I} \;\xrightarrow{\;\text{igual ao presente?}\;}\; \text{Konjunktiv II} \;\xrightarrow{\;\text{igual ao Präteritum?}\;}\; \text{würde} + \text{infinitivo}`, "A regra de substituição da fonte, na ordem")}
        <p>O segundo passo também vem da fonte: ${fonte("ki_wurde")} Exemplos dela: ${K.ex.slice(0, 3).map((x) => `${lin(x.valor)} (${x.pt})`).join("; ")}.</p>
        ${F.caixa("pegadinha", R`<p><b>A 3ª do singular é a que salva o Konjunktiv I.</b> Nos ${G.n} verbos do site, ${de("er", 15)} tem Konjunktiv I diferente do presente em ${G.n - G.ig[2]} de ${G.n}; ${de("wir", 15)} só em ${G.dif[3].map((x) => de(x, 14)).join(" e ")}. Como relato quase sempre fala de terceiros, é em ${de("er / sie / es", 15)} que a forma aparece: nas frases do tema, ${Q.k1p3} de ${Q.por.k1} formas de Konjunktiv I estão na 3ª do singular. E a fonte avisa que a regra de substituição não é seguida sempre: ${fonte("ki_k2")}</p>`)}
        <div id="lab-kjregra"></div>
        <p>Olhe a forma e decida: dá para ver?</p><div id="lab-kjigual"></div>`),

      F.secao("indireto", "Discurso indireto: relatar o que outro disse", R`
        <p>${fonte("ki_dep")} ${fonte("ki_conj")} ${fonte("ki_modo")}</p>
        <p>O exemplo da fonte, com as três entradas (${de("dass", 15)}, palavra interrogativa, ${de("ob", 15)}): ${fm("Hans gibt an, dass er täglich Sport treibe.", 17)} ${fm("Darauf will Michael wissen, welche Sportart er bevorzuge.", 17)} ${fm("Markus hingegen interessiert sich mehr dafür, ob er dazu ein Fitness-Studio aufsuche.", 17)}</p>
        <p>${fonte("ki_sem")} ${fm("Hans gibt an, er treibe täglich Sport.", 17)}</p>
        ${tabOrdem}
        <p>Contando nas frases do tema (o gerador não exige posição): com conector, o verbo é a última palavra da oração em <b>${Q.subUlt} de ${Q.subN}</b>; sem conector, é a segunda palavra em <b>${Q.pri2} de ${Q.priN}</b> (a que foge, ${de(Q.priFora[0], 15)}, tem um bloco de duas palavras antes do verbo: é a segunda posição, como em ${F.ret("alemao/DG16")}). É a mesma regra das subordinadas de ${F.ret("alemao/DG17")}.</p>
        ${tabModos}
        <p>${fonte("kj_neutro")}</p>
        ${F.caixa("pegadinha", R`<p><b>O Konjunktiv I não é obrigatório, e a fonte diz isso.</b> ${fonte("kj_troca")} ${fonte("kj_k2")} ${fonte("kj_fala")} ${fonte("kj_ind")} ${fonte("kj_escrita")} E: ${fonte("kj_formal")} Na outra página: ${fonte("ki_ind")} ${fm("Hans gibt an, dass er täglich Sport treibt.", 15)} Por isso os laboratórios daqui nunca tratam o indicativo ou o Konjunktiv II como "erro": eles pedem, de propósito, a forma do Konjunktiv I.</p>`)}
        <p>Nas frases das fontes: ache o verbo da fala relatada.</p><div id="lab-kjfrase"></div>
        <p>E complete com a forma do Konjunktiv I:</p><div id="lab-kjlacuna"></div>
        <p><b>Trechos longos.</b> ${fonte("ki_longo")} O texto da fonte: ${lin(K.longo.de.valor)} <span lang="en">(${K.longo.en.valor})</span> Depois da primeira frase não há mais verbo de dizer: é o Konjunktiv I, sozinho, que avisa que a fala continua sendo de Hans.</p>
        <p>Monte você: uma fala direta vira indireta.</p><div id="lab-kjindireta"></div>`),

      F.secao("tempos", "Passado e futuro no discurso indireto", R`
        <p>${fonte("kj_tempos")}</p>
        <p>${fonte("ki_tempo")}</p>
        ${tabTempos}
        <p>${fonte("kj_pret")} O par da fonte: ${lin(K.par.direta.valor)} → ${fm("Er sagte, er sei da gewesen.", 16)} E, no texto de Hans: ${fm("Er habe zuerst mit Dauerlauf begonnen.", 16)}</p>
        <p>A lista da fonte com as quatro formas (${F.ret("alemao/DG12")}): ${DE.FUT.lista.map((x) => `${x.nome} = Konjunktiv ${x.num}, ${lin(x.ex)}`).join("; ")}.</p>
        ${F.caixa("ponte", R`<p>${fonte("ki_plus")} ${lin(K.plus.de.valor)} <span lang="en">${K.plus.en.valor}</span> A própria fonte chama a construção de "otherwise-deprecated": ela aparece aqui só para você reconhecê-la num texto.</p>`)}`),

      F.secao("formulas", "Fora do relato: fórmulas e desejos", R`
        <p>${fonte("kj_uso")} A frase da fonte: ${fm("Es lebe der König!", 18)}</p>
        <p>Algumas expressões fixas do dicionário guardam um Konjunktiv I. O verbete ${de("sei", 15)} diz: <q lang="en">${K.sei[1]}</q>.</p>
        ${tabExpr}
        <p>Exemplos dos verbetes: ${fm("Ich hatte Gott sei Dank einen Regenschirm im Auto.", 16)} ${fm("Du hast bestanden? Na, Gott sei Dank!", 16)}</p>
        ${F.caixa("fisico", R`<p>Num relatório, separar "o que eu medi" de "o que outro afirma" é questão de honestidade, e o alemão escrito tem um modo verbal só para isso. A fonte: o Konjunktiv I é um relato neutro, que não diz se quem escreve acredita ou não. Ao ler um texto em alemão, trate toda frase com ${de("sei", 15)}, ${de("habe", 15)}, ${de("werde", 15)}, ${de("könne", 15)} na 3ª pessoa como uma afirmação de alguém, ainda não conferida, mesmo que o verbo de dizer tenha ficado três frases atrás.</p>`, "Pense como físico")}
        ${F.caixa("olimpiada", R`<p>Em texto de divulgação e em notícia, a pergunta que costuma cair é "quem afirma isto?". Tática: marque os verbos no Konjunktiv I; tudo o que estiver neles pertence a quem foi citado por último. No texto de Hans, da fonte, são ${fr("Er spiele Fußball im Verein SC Oberhügelhausen und trainiere fleißig, damit man ihn bald in die erste Mannschaft aufnehme; darauf habe er gute Chancen.").formas.length} verbos numa frase só: ${fm("Er spiele Fußball im Verein SC Oberhügelhausen und trainiere fleißig, damit man ihn bald in die erste Mannschaft aufnehme; darauf habe er gute Chancen.", 14)}</p>`)}`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "O Konjunktiv I: a formação, o discurso indireto, a substituição quando ele não se vê, os tempos com auxiliar e as fórmulas.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-kjtabela"); e.outerHTML = F.lab("Konjunktiv I ao lado do indicativo", "lab-kjtabela"); SIM.deKjTabela(document.getElementById("lab-kjtabela"), F);
    e = document.getElementById("lab-kjmonta"); e.outerHTML = F.lab("Monte o Konjunktiv I: radical e terminação", "lab-kjmonta"); SIM.deKjMonta(document.getElementById("lab-kjmonta"), F);
    e = document.getElementById("lab-kjmodo"); e.outerHTML = F.lab("Indicativo, Konjunktiv I ou Konjunktiv II?", "lab-kjmodo"); SIM.deKjModo(document.getElementById("lab-kjmodo"), F);
    e = document.getElementById("lab-kjescreve"); e.outerHTML = F.lab("Escreva o Konjunktiv I", "lab-kjescreve"); SIM.deKjEscreve(document.getElementById("lab-kjescreve"), F);
    e = document.getElementById("lab-kjregra"); e.outerHTML = F.lab("Konjunktiv I: as contas do tema", "lab-kjregra"); SIM.deKjRegra(document.getElementById("lab-kjregra"), F);
    e = document.getElementById("lab-kjigual"); e.outerHTML = F.lab("Dá para ver o Konjunktiv I? Igual ou diferente do indicativo", "lab-kjigual"); SIM.deKjIgual(document.getElementById("lab-kjigual"), F);
    e = document.getElementById("lab-kjfrase"); e.outerHTML = F.lab("Clique nos verbos conjugados do discurso indireto", "lab-kjfrase"); SIM.deKjFrase(document.getElementById("lab-kjfrase"), F);
    e = document.getElementById("lab-kjlacuna"); e.outerHTML = F.lab("Complete com o Konjunktiv I", "lab-kjlacuna"); SIM.deKjLacuna(document.getElementById("lab-kjlacuna"), F);
    e = document.getElementById("lab-kjindireta"); e.outerHTML = F.lab("Do discurso direto ao indireto", "lab-kjindireta"); SIM.deKjIndireta(document.getElementById("lab-kjindireta"), F);
  },
});
