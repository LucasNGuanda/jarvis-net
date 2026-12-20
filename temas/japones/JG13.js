/* Japonês JG13 · Forma de dicionário e fala informal.
   Nada de memória. Fontes (Wikipedia em inglês): "Japanese conjugation (imperfective form)" (frases im_*, tabela de frases de
   exemplo com a função de cada uma), "Honorific speech in Japanese" (níveis ho_*, as cinco formas de これは本だ), "Japanese
   conjugation", seção Politeness stylization (pares simples → polido, só em letras latinas; nota po_desu) e "Japanese grammar"
   (tabela das contrações da fala, gr_contr). Tudo em SIM.JA.INFO (GERADO); os verbos são os do banco do JG09.
   Do site, ditos na tela: a tradução; o nome em português de cada nível e de cada grupo de pares; a escolha dos 30 pares (das
   categorias mais simples; as com gozaimasu e deshō ficam fora); a regra "do -masu à forma de dicionário", medida no banco
   (a forma certa está entre as candidatas em 28 de 28 verbos; uma candidata só em 10, duas em 18, e nas 18 o banco decide).
   Fora: as formas com gozaimasu e deshō, a fala de respeito e de humildade (sonkeigo, kenjōgo), a cópula da além do que a
   tabela dos níveis mostra. Conferência à parte: tests/ja/JG13.js. */
F.registrar("japones/JG13", {
  retoma: ["JG09", "JG12"],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, I = JA.INFO, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const nota = (k, pre) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${pre || ""}${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const GC = Z.VB_CURTO, V = Z.infVerbos(), pv = Z.placarVolta(), pv0 = Z.placarVolta({ semIrreg: true }), FR = Z.infFrases(), FN = Z.infFuncoes();
    const PQ = Z.infParesQuiz(), PA = Z.infPares(), C = Z.infContr(), NV = I.niveis;
    const vb = (k, r) => Z.vb(k, r), ms = (v) => Z.infMasu(v), vol = (v) => { const m = ms(v); return Z.infVolta(m.k, m.r); };
    const vh = (v) => `${jp(v.k)} (<i>${v.r}</i>)`, vt = (v) => `${v.k} (${v.r})`, mh = (m) => `${jp(m.k)} (<i>${m.r}</i>)`;
    const uni = V.filter((v) => { const g = vol(v); return g.cands.length === 1 && g.tipo !== "irreg" && ms(v).fonte; });
    const duas = V.filter((v) => vol(v).cands.length === 2 && ms(v).fonte), okiru = vb("起きる");
    const ct = (de) => C.find((c) => c.de.k === de);
    const frh = (f) => R`<p>${Z.infFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt} <small>(tradução do site)</small><br><small>Função, segundo a fonte: <b>${f.fnpt}</b>.</small></p>`;
    const fr = (k) => FR.find((f) => f.jp === k);
    const tabN = `<table class="tb"><tr><th>nível (nome do site)</th><th>forma da fonte</th><th>leitura</th></tr>${NV.map((n) => `<tr><td>${n.nome}</td><td>${jp(n.jp)}</td><td><i>${n.ro}</i></td></tr>`).join("")}</table>`;
    const tabP = `<table class="tb"><tr><th>grupo (nome do site)</th><th>simples</th><th>mais polido</th><th>sentido</th></tr>${PA.map((p) => `<tr><td><small>${p.cat}</small></td><td><i>${p.de}</i></td><td><i>${p.para}</i>${Z.infMenosPref(p) ? " <small>(a fonte avisa: menos preferível)</small>" : ""}</td><td>${p.pt} <small lang="en">"${p.en}"</small></td></tr>`).join("")}</table>`;
    const tabC = `<table class="tb"><tr><th>forma inteira</th><th>contraída</th><th>exemplo da fonte</th><th>sentido</th></tr>${C.map((c) => `<tr><td>${jp(c.de.k.replace(" or ", " / "))}<br><i>${c.de.r.replace(" or ", " / ")}</i></td><td>${jp(c.para.k)}<br><i>${c.para.r}</i></td><td>${jp(c.ex.de)} → ${jp(c.ex.para)}<br><small><i>${c.ex.deR} → ${c.ex.paraR}</i></small></td><td>${c.pt}</td></tr>`).join("")}</table>`;
    const altV = (v, p) => { const g = vol(v), certo = vt(v), err = []; const poe = (s) => { if (s !== certo && !err.includes(s)) err.push(s); };
      g.cands.forEach((c) => poe(`${c.k} (${c.r})`)); const m = ms(v); poe(`${m.k.slice(0, -2)}う (${m.r.slice(0, -4)}u)`); poe(`${m.k.slice(0, -2)}る (${m.r.slice(0, -4)}ru)`);
      poe(`${m.k.slice(0, -1)} (${m.r.slice(0, -1)})`); poe(`${m.k.slice(0, -2)}た (${m.r.slice(0, -4)}ta)`); poe(`${m.k.slice(0, -2)}ない (${m.r.slice(0, -4)}nai)`); return Z.alts(certo, err, p); };

    const exemplos = F.exemplo({ titulo: "Voltando do -masu", casos: [
      { nome: "Uma candidata só", gerar: (p) => { const v = pg(uni, p, 1), m = ms(v), g = vol(v);
        return { enun: R`<p>Num texto polido aparece ${mh(m)}. Qual é a forma de dicionário?</p>`, fig: Z.casas([m.k.slice(0, -2), "ます"], D, { marca: [1] }),
          passos: [R`<p>(i) Tire ${jp("ます")}: sobra ${jp(g.base)} (<i>${g.br}</i>).</p>`, R`<p>(ii) ${g.passos[1]}.</p>`,
            R`<p>(iii) ${g.passos[2]}.</p>`, R`<p>(iv) Confere com o banco: ${vh(v)}, ${GC[v.grupo]}, "${v.pt}".</p>`], resp: vt(v) }; } },
      { nome: "Duas candidatas", gerar: (p) => { const v = pg(duas, p, 2), m = ms(v), g = vol(v);
        return { enun: R`<p>E ${mh(m)}?</p>`, fig: Z.casas([g.base.slice(0, -1), g.ult, "ます"], D, { marca: [1] }),
          passos: [R`<p>(i) Tire ${jp("ます")}: sobra ${jp(g.base)} (<i>${g.br}</i>).</p>`, R`<p>(ii) ${g.passos[1]}.</p>`,
            R`<p>(iii) Candidatas: ${g.cands.map((c) => `${jp(c.k)} (<i>${c.r}</i>, ${c.porque})`).join(" ou ")}.</p>`,
            R`<p>(iv) Pelas letras não se decide. O banco tem ${vh(v)} (${GC[v.grupo]}); ${g.cands.filter((c) => !Z.infNoBanco(c)).map((c) => jp(c.k)).join(", ")} não está nele.</p>`], resp: vt(v) }; } },
      { nome: "Do simples ao polido", gerar: (p) => { const q = pg(PQ.filter((x) => /^-mas/.test(x.cat)), p, 1);
        return { enun: R`<p>Na lista da fonte, qual é a forma mais polida de <i>${q.de}</i> ("${q.pt}")?</p>`, fig: Z.cartao(q.de, q.pt, D),
          passos: [R`<p>(i) Veja o tempo e o sentido: "${q.pt}".</p>`, R`<p>(ii) A fonte põe este par no grupo "${q.cat}".</p>`,
            R`<p>(iii) Mais polida: <b><i>${q.para}</i></b> (na fonte, "${q.en}").</p>`, R`<p>(iv) ${N.ho_uso.pt}</p>`], resp: q.para }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const v = pg(uni, p, 0), m = ms(v); return { enun: R`<p>Qual é a forma de dicionário de ${mh(m)}?</p>`, fig: Z.cartao(m.k, m.r, D), ...altV(v, p), resp: vt(v),
        dicas: [R`<p>Tire ${jp("ます")} e olhe a última letra.</p>`, R`<p>Coluna do e ou kanji: só o grupo 2.</p>`], sol: R`<p><b>${vt(v)}.</b> ${vol(v).passos.join("; ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const v = pg(duas, p, 1), m = ms(v), g = vol(v), c = g.cands.map((x) => x.k).join(" ou ");
        const a = g.cands[0], b = g.cands[1];
        return { enun: R`<p>Pela regra do site, ${mh(m)} dá quais candidatas a forma de dicionário?</p>`, fig: Z.casas([g.base.slice(0, -1), g.ult, "ます"], D, { marca: [1] }),
          ...Z.alts(c, [a.k, b.k, `${g.base}う`, `${g.base.slice(0, -1)}る`], p), resp: c,
          dicas: [R`<p>${jp(g.ult)} é da coluna do i.</p>`, R`<p>Grupo 1: mesma linha, coluna do u. Grupo 2: junta る.</p>`], sol: R`<p><b>${c}.</b> ${g.passos.join("; ")}. Quem decide é o dicionário: no banco está ${vh(v)}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const c = "起く ou 起きる: só o dicionário decide"; return { enun: R`<p>${jp("起きます")} (<i>okimasu</i>) vem de qual forma de dicionário, olhando só as letras?</p>`, fig: Z.casas(["起", "き", "ます"], D, { marca: [1] }),
        ...Z.alts(c, ["só 起く (grupo 1)", "só 起きる (grupo 2)", "起きう ou 起きる", "só 起る"], p), resp: c,
        dicas: [R`<p>き é da coluna do i.</p>`, R`<p>Lembre da armadilha do JG09: verbo em -iru que é do grupo 2.</p>`], sol: R`<p><b>${c}.</b> Pela regra: ${vol(okiru).passos.slice(1).join("; ")}. O banco tem ${vh(okiru)}, ${GC[okiru.grupo]}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const q = pg(PQ.filter((x) => /^-mas/.test(x.cat)), p, 2), certas = Z.infParaDe(q.de);
        return { enun: R`<p>Na lista da fonte, qual é a forma mais polida de <i>${q.de}</i> ("${q.pt}")?</p>`, fig: Z.cartao(q.de, q.pt, D),
          ...Z.alts(q.para, [...new Set(PA.map((x) => x.para))].filter((x) => !certas.includes(x)), p), resp: q.para,
          dicas: [R`<p>Afirmativo ou negativo? Passado ou não?</p>`, R`<p>Grupo da fonte: "${q.cat}".</p>`], sol: R`<p><b>${q.para}.</b> Na fonte: ${q.de} → ${q.para} ("${q.en}").</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const n = pg([2, 0, 4], p, 0), x = NV[n];
        return { enun: R`<p>Na tabela da fonte, qual destas é a forma do nível <b>${x.nome}</b> (nome do site) de "isto é um livro"?</p>`, fig: Z.cartao("これは本…", "kore wa hon…", D),
          ...Z.alts(`${x.jp} (${x.ro})`, NV.filter((y) => y !== x).map((y) => `${y.jp} (${y.ro})`), p), resp: x.jp,
          dicas: [R`<p>${N.ho_niveis.pt}</p>`, R`<p>Quanto mais comprida, mais polida.</p>`], sol: R`<p><b>${x.jp}</b> (<i>${x.ro}</i>).</p>${tabN}` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const c = "o simples (informal)"; return { enun: R`<p>Segundo a fonte, qual estilo se usa entre amigos?</p>`, fig: Z.casas(["本だ", "本です"], D),
        ...Z.alts(c, ["o polido (distante)", "o formal", "o polido formal, sempre", "nenhum: entre amigos não se usa verbo"], p), resp: c,
        dicas: [R`<p>Pense em quem fala com quem.</p>`, R`<p>O polido é para quem está acima ou para desconhecidos.</p>`], sol: R`<p><b>${c}.</b> ${N.ho_uso.pt}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const f = pg(FR.filter((x) => ["hábito", "ação futura"].includes(x.fnpt)), p, 2), c = f.fnpt;
        return { enun: R`<p>${Z.infFraseHtml(f, 20)}<br><i>${f.ro}</i><br>${f.pt}</p><p>Que função a fonte dá à forma marcada?</p>`, fig: Z.cartao(f.bjp[0], f.bro[0], D),
          ...Z.alts(c, FN.filter((n) => n !== c), p), resp: c, dicas: [R`<p>${N.im_conc.pt}.</p>`, R`<p>Procure palavras de tempo: ${jp("明日")}, ${jp("大抵")}…</p>`], sol: R`<p><b>${c}.</b> Na fonte: "${f.fn}".</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const c = "a forma de dicionário (imperfectiva)"; return { enun: R`<p>Em japonês, qual forma do verbo é usada como verbete nos dicionários?</p>`, fig: Z.casas(["書く", "書きます"], D, { marca: [0] }),
        ...Z.alts(c, ["a forma em -masu", "a forma -te", "o passado em -ta", "a forma negativa em -nai"], p), resp: c,
        dicas: [R`<p>O nome já diz.</p>`, R`<p>É a forma de não passado sem -masu.</p>`], sol: R`<p><b>${c}.</b> ${N.im_def.pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const c = ct("〜ては"), certo = `${c.ex.para} (${c.ex.paraR})`;
        return { enun: R`<p>Na fala, como fica ${jp(c.ex.de)} (<i>${c.ex.deR}</i>, "${c.pt}"), segundo a tabela da fonte?</p>`, fig: Z.cartao(c.ex.de, c.ex.deR, D),
          ...Z.alts(certo, ["食べじゃ いけない (tabeja ikenai)", "食べてる いけない (tabeteru ikenai)", "食べとく いけない (tabetoku ikenai)", "食べちゃう いけない (tabechau ikenai)"], p), resp: c.ex.para,
          dicas: [R`<p>${jp("ては")} encolhe.</p>`, R`<p>${jp("ては")} → ${jp("ちゃ")}; ${jp("では")} → ${jp("じゃ")}.</p>`], sol: R`<p><b>${certo}.</b> ${jp(c.de.k)} → ${jp(c.para.k)}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const c = ct("〜ている"), certo = `${c.ex.para} (${c.ex.paraR})`;
        return { enun: R`<p>${jp(c.ex.de)} (<i>${c.ex.deR}</i>, "${c.pt}") contraído, na fala, fica…</p>`, fig: Z.cartao(c.ex.de, c.ex.deR, D),
          ...Z.alts(certo, ["寝とく (netoku)", "寝ちゃう (nechau)", "寝たげる (netageru)", "寝てく (neteku)"], p), resp: c.ex.para,
          dicas: [R`<p>O い de いる some.</p>`, R`<p>${jp("ている")} → ${jp("てる")}.</p>`], sol: R`<p><b>${certo}.</b> ${N.gr_contr.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const c = ct("〜てしまう"), certo = "てしまう (te shimau)";
        return { enun: R`<p>Na tabela da fonte, ${jp("負けちゃう")} (<i>makechau</i>) é a contração de qual combinação?</p>`, fig: Z.cartao("負けちゃう", "makechau", D),
          ...Z.alts(certo, ["ては (te wa)", "ている (te iru)", "ておく (te oku)", "てあげる (te ageru)"], p), resp: certo,
          dicas: [R`<p>É um auxiliar do JG12.</p>`, R`<p>"Fazer algo por completo".</p>`], sol: R`<p><b>${certo}.</b> ${jp(c.ex.de)} → ${jp(c.ex.para)} ("${c.pt}").</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const c = "é menos preferível que kakimasu"; return { enun: R`<p>A lista da fonte traz <i>kaku → kaku desu</i>. O que ela diz de <i>kaku desu</i>?</p>`, fig: Z.casas(["書く", "です"], D),
        ...Z.alts(c, ["é a forma mais polida de kaku", "é igual a kakimasu em tudo", "é errada e não existe", "é a forma do passado"], p), resp: c,
        dicas: [R`<p>Compare com <i>akai desu</i>.</p>`, R`<p>Com verbo, o polido usual é com -masu.</p>`], sol: R`<p><b>${c}.</b> ${N.po_desu.pt}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const c = "yū (nunca iu)"; return { enun: R`<p>Segundo a fonte, como se lê ${jp("言う")} ("dizer")?</p>`, fig: Z.cartao("言う", "?", D),
        ...Z.alts(c, ["iu (nunca yū)", "iu ou yū, à vontade", "ii", "iwu"], p), resp: c,
        dicas: [R`<p>É uma exceção que a fonte cita.</p>`, R`<p>As duas vogais se fundem.</p>`], sol: R`<p><b>${c}.</b> ${N.im_iu.pt}</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const c = "する (suru)"; return { enun: R`<p>Qual é a forma de dicionário de ${jp("します")} (<i>shimasu</i>)?</p>`, fig: Z.cartao("します", "shimasu", D),
        ...Z.alts(c, ["す (su)", "しる (shiru)", "しう (shiu)", "さる (saru)"], p), resp: c,
        dicas: [R`<p>É um dos dois irregulares.</p>`, R`<p>Pela regra, し daria す ou しる: nenhuma serve.</p>`], sol: R`<p><b>${c}.</b> Irregular: a forma vem da tabela do JG09. Sem a lista dos irregulares, a regra listaria ${Z.infVolta("します", "shimasu", { semIrreg: true }).cands.map((x) => jp(x.k)).join(" ou ")}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const c = ct("〜るの"), certo = "何 している の (nani shite iru no)";
        return { enun: R`<p>${jp(c.ex.para)} (<i>${c.ex.paraR}</i>, "${c.pt}") é a forma contraída de qual frase da tabela da fonte?</p>`, fig: Z.cartao(c.ex.para, c.ex.paraR, D),
          ...Z.alts(certo, ["何 して ない の (nani shite nai no)", "何 しておく の (nani shite oku no)", "何 してしまう の (nani shite shimau no)", "何 して いい の (nani shite ii no)"], p), resp: certo,
          dicas: [R`<p>Duas contrações de uma vez.</p>`, R`<p>${jp("ている")} → ${jp("てる")}, e ${jp("るの")} → ${jp("んの")}.</p>`], sol: R`<p><b>${certo}.</b> A fonte escreve ${jp(c.ex.de)} → ${jp(c.ex.para)}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const v = pg(uni.concat(duas).filter((x) => !/[āīūēō]/.test(x.r)), p, 3), m = ms(v);
        return { enun: R`<p>${mh(m)} é de um verbo do ${GC[v.grupo]}. Escreva, em letras latinas, a forma de dicionário.</p>`, fig: Z.cartao(m.k, m.r, D), txt: { v: [v.r], rot: "leitura" }, resp: v.r,
          dicas: [R`<p>Tire -masu.</p>`, R`<p>${v.grupo === "godan" ? "Grupo 1: troque a última sílaba (coluna do i) pela da coluna do u." : "Grupo 2: junte -ru."}</p>`], sol: R`<p><b>${v.r}</b>: ${vh(v)}.</p>` }; } }),
    ];

    const kaeru = vb("帰る"), kaeru2 = vb("変える"), kak = vb("書く"), mi = vb("見る");
    const chefao = F.chefao({ titulo: "Desmontando o polido",
      enun: R`<p>(a) Para ${jp("書きます")}, ${jp("見ます")}, ${jp("帰ります")}, ${jp("変えます")} e ${jp("起きます")}, liste as candidatas a forma de dicionário e diga quais as letras decidem sozinhas. (b) ${jp("帰ります")} e ${jp("変えます")} vêm de verbos que se leem os dois <i>kaeru</i>: como as formas em -masu os separam? (c) Ponha as cinco formas de "isto é um livro" da tabela da fonte em ordem, da mais simples à mais polida, e diga onde se usa cada estilo. (d) Contraia, como a tabela da fonte, ${jp("負けて しまう")} e ${jp("寝て いる")}.</p>`,
      fig: Z.casas(["書きます", "見ます", "帰ります", "変えます", "起きます"], D, { leit: ["kakimasu", "mimasu", "kaerimasu", "kaemasu", "okimasu"] }),
      dicas: [R`<p>Em (a), a última letra antes de ${jp("ます")}: coluna do i, coluna do e ou kanji.</p>`, R`<p>Em (b), compare ${jp("り")} e ${jp("え")}.</p>`],
      sol: R`<p><b>(a)</b> ${[kak, mi, kaeru, kaeru2, okiru].map((v) => { const g = vol(v); return `${jp(ms(v).k)}: ${g.cands.map((c) => jp(c.k)).join(" ou ")}${g.cands.length === 1 ? " (decidido pelas letras)" : ""}`; }).join("; ")}. No banco: ${[kak, mi, kaeru, kaeru2, okiru].map(vh).join(", ")}.</p>
        <p><b>(b)</b> ${vh(kaeru)} é do ${GC[kaeru.grupo]}: o る vira り, ${mh(ms(kaeru))}. ${vh(kaeru2)} é do ${GC[kaeru2.grupo]}: o る só cai, ${mh(ms(kaeru2))}. No polido a diferença aparece; na forma de dicionário, não.</p>
        <p><b>(c)</b> ${NV.map((n) => `${jp(n.jp)} (${n.nome})`).join(" → ")}. ${N.ho_uso.pt}</p>
        <p><b>(d)</b> ${jp(ct("〜てしまう").ex.para)} e ${jp(ct("〜ている").ex.para)}. ${N.gr_contr.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "書く", sub: "forma de dicionário", ramos: [
      { nome: "polido", sub: "-masu", folhas: [{ rot: "não passado", forma: "書きます" }, { rot: "negativo", forma: "書きません" }] },
      { nome: "volta", sub: "do -masu", folhas: [{ rot: "col. do i", forma: "2 candidatas" }, { rot: "col. do e", forma: "+る" }] },
      { nome: "níveis", sub: "本だ…", folhas: [{ rot: "simples", forma: "本だ" }, { rot: "polido", forma: "本です" }] },
      { nome: "fala", sub: "contrações", folhas: [{ rot: "ている", forma: "てる" }, { rot: "てしまう", forma: "ちゃう" }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · Forma de dicionário e fala informal</div>
        <div class="q">Até aqui, quase todo verbo apareceu de dois jeitos: ${jp("書く")} (<i>kaku</i>) e ${jp("書きます")} (<i>kakimasu</i>). Os dois querem dizer "escrever". Qual é a diferença, e qual deles você procura no dicionário?</div></div>
        <p>A forma de dicionário é a forma simples, de não passado: a que os amigos usam entre si e a que serve de verbete. A forma em -masu é a polida. Neste tema: o que a forma de dicionário faz numa frase, os níveis de polidez, como voltar do polido para o dicionário (e onde as letras não bastam) e as contrações da fala.</p>
        ${F.chute({ q: "Num dicionário japonês, você procura 書きます ou 書く?", ops: ["書きます", "書く", "tanto faz: os dois são verbetes"], certa: 1, exp: "書く. A fonte diz que a forma imperfectiva é usada como verbete, e por isso se chama forma de dicionário." })}`),

      F.secao("dicionario", "A forma de dicionário", R`
        ${nota("im_def")}${nota("im_conc")}
        ${F.formula(R`\text{書きます}\ (kakimasu) \;\xrightarrow{\text{simples}}\; \text{書く}\ (kaku)`, "A mesma forma, sem -masu: não passado simples")}
        <p>Frases da fonte, com a função que ela dá a cada uma:</p>
        ${["人は誰でも必ず死ぬ", "私にはあの夏の苦い思い出がある", "夏は大抵海水浴に行く", "明日朝一番で大阪に行く"].map((k) => frh(fr(k))).join("")}
        ${F.caixa("fisico", R`<p>A mesma forma ${jp("行く")} aparece como hábito e como ação futura. Não há uma terminação de futuro: quem diz quando é o resto da frase (${jp("大抵")} "em geral", ${jp("明日")} "amanhã"). Repare também que a fonte marca adjetivos (${jp("黒い")}, ${jp("赤い")}) na mesma tabela: eles também têm forma de não passado.</p>`)}
        ${nota("im_iu")}
        <div id="lab-uso"></div>`),

      F.secao("niveis", "Simples e polido", R`
        ${nota("ho_niveis")}
        <p>A fonte mostra a mesma frase, "isto é um livro", em cinco formas (os nomes em português são do site):</p>${tabN}
        ${nota("ho_uso")}
        <p>A seção de polidez da "Japanese conjugation" dá os pares da forma simples para a mais polida, só em letras latinas. O site escolheu ${PA.length}, dos grupos mais simples:</p>${tabP}
        ${nota("po_desu")}
        <div id="lab-pares"></div>`),

      F.secao("volta", "Do -masu de volta ao dicionário", R`
        <p>No texto polido você vê ${jp("書きます")}; no dicionário, procura ${jp("書く")}. O caminho de volta é o do JG09 ao contrário: tirar ${jp("ます")} e desfazer o que o grupo fez.</p>
        ${F.formula(R`\text{書}\underline{\text{き}}\text{ます} \to \text{書}\underline{\text{く}}\ (\text{grupo 1: coluna do i} \to \text{coluna do u}) \qquad \text{食べ}\text{ます} \to \text{食べ}\underline{\text{る}}\ (\text{grupo 2: junta る})`, "A volta, se você sabe o grupo")}
        ${F.demo("E se você não sabe o grupo? A regra do site, medida no banco", R`
          <p>(i) <b>Com números primeiro.</b> ${jp("食べます")}: sobra ${jp("食べ")}; ${jp("べ")} é da coluna do e. No grupo 1, a letra antes de ${jp("ます")} é sempre da coluna do i (JG09), então só pode ser grupo 2: ${jp("食べる")}.</p>
          <p>(ii) ${jp("見ます")}: sobra ${jp("見")}, um kanji. No grupo 1 haveria uma letra da coluna do i escrita depois do kanji; não há, então ${jp("見る")}.</p>
          <p>(iii) ${jp("書きます")}: sobra ${jp("書き")}; ${jp("き")} é da coluna do i. Pode ser grupo 1 (${jp("書く")}) ou grupo 2 (${jp("書きる")}). As letras não decidem.</p>
          <p>(iv) <b>A regra em geral.</b> Tire ${jp("ます")}. Se a última letra for kanji ou da coluna do e: uma candidata, com ${jp("る")}. Se for da coluna do i: duas candidatas. ${jp("します")} e ${jp("来ます")} são os irregulares e vêm da tabela.</p>
          <p>(v) <b>A medida.</b> Nos ${pv.total} verbos do banco (a forma em -masu é a da fonte em ${pv.fonte}; nos outros, a da regra do JG09): a forma certa está entre as candidatas em ${pv.contem} de ${pv.total}. Uma candidata só em ${pv.uma} (${pv.porTipo.kanji} por kanji, ${pv.porTipo.e} pela coluna do e, ${pv.porTipo.irreg} irregulares); duas em ${pv.duas}. Nessas ${pv.duas}, o banco decide (só uma das duas é verbo dele) em ${pv.banco1}.</p>`)}
        <div id="lab-volta"></div>
        ${F.caixa("pegadinha", R`<p><b>${jp("起きます")}.</b> A regra lista ${vol(okiru).cands.map((c) => jp(c.k)).join(" e ")}. O verbo é ${vh(okiru)}, do ${GC[okiru.grupo]}: a mesma armadilha do JG09 (verbo em -iru que não é do grupo 1), agora no caminho de volta. Na dúvida, o dicionário.</p>`)}`),

      F.secao("contracoes", "As contrações da fala", R`
        ${nota("gr_contr")}${tabC}
        <div id="lab-contr"></div><div id="lab-contrquiz"></div>`),

      F.secao("treino", "Treino", R`<div id="lab-escreve"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança: reconhecer o mesmo verbo nas duas formas (${jp("書く")} e ${jp("書きます")}), voltar do polido para o dicionário e ler a fala informal, em que as contrações (${jp("てる")}, ${jp("ちゃう")}, ${jp("ちゃ")}) escondem auxiliares do JG12.</p>`)}
        ${F.caixa("ponte", R`<p>Saber voltar à forma de dicionário é o que permite usar um dicionário: no ${F.href("JG09", "japones")} o grupo decide a forma em -masu; aqui, a forma em -masu nem sempre decide o grupo. É o mesmo problema de procurar um verbo conjugado em qualquer língua.</p>`)}`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Forma de dicionário = não passado simples: fato, estado, hábito, futuro.</li>
        <li>Níveis: ${NV.map((n) => jp(n.jp)).join(" → ")}.</li>
        <li>Volta do -masu: kanji ou coluna do e → ${jp("る")}; coluna do i → duas candidatas; ${jp("します")} → ${jp("する")}, ${jp("来ます")} → ${jp("来る")}.</li>
        <li>Contrações: ${["〜てしまう", "〜ては", "〜ている", "〜ておく"].map((k) => `${jp(ct(k).de.k)} → ${jp(ct(k).para.k)}`).join("; ")}.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-uso"); e.outerHTML = F.lab("Para que serve a forma de dicionário nesta frase?", "lab-uso"); SIM.jaInfUso(document.getElementById("lab-uso"), F);
    e = document.getElementById("lab-pares"); e.outerHTML = F.lab("Qual é a forma mais polida?", "lab-pares"); SIM.jaInfParesQuiz(document.getElementById("lab-pares"), F);
    e = document.getElementById("lab-volta"); e.outerHTML = F.lab("Do -masu de volta à forma de dicionário", "lab-volta"); SIM.jaInfVolta(document.getElementById("lab-volta"), F);
    e = document.getElementById("lab-contr"); e.outerHTML = F.lab("As contrações da fala", "lab-contr"); SIM.jaInfContr(document.getElementById("lab-contr"), F);
    e = document.getElementById("lab-contrquiz"); e.outerHTML = F.lab("Qual é a forma contraída?", "lab-contrquiz"); SIM.jaInfContrQuiz(document.getElementById("lab-contrquiz"), F);
    e = document.getElementById("lab-escreve"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-escreve"); SIM.jaVbEscreve(document.getElementById("lab-escreve"), F, { formas: ["masu", "nai", "ta", "te"] });
  },
});
