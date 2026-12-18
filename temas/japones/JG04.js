/* Japonês JG04 · Kanji: o que são, leituras on e kun, okurigana e furigana.
   Nada de memória. Os kanji, o sentido e as leituras em letras latinas: tabela "First grade" da Wikipedia em inglês, "Kyōiku kanji";
   o kana de cada leitura: verbete do Wiktionary em inglês (só entra quando, lido pela regra do site, dá a leitura da Wikipedia).
   Frases de regra: Wikipedia "Kanji", "On'yomi", "Kun'yomi", "Okurigana" e "Furigana" (SIM.JA.NOTAS, com o inglês ao lado).
   Palavras com leitura: só as que essas páginas escrevem (SIM.JA.KJW) e o exemplo de furigana (SIM.JA.FURI).
   Contas do site, ditas na tela como do site: o "palpite pela forma" (medido nas leituras com kana) e a montagem da leitura
   de uma palavra com as leituras de cada kanji (Z.compoe). Todos os números do texto são contados na hora em SIM.JA.
   Conferência à parte: tests/ja/JG04.js. A tradução é do site. O som do botão "ouvir" nunca foi conferido por quem escreveu. */
F.registrar("japones/JG04", {
  retoma: [],
  html(F) {
    const R = String.raw, JA = SIM.JA, Z = SIM.ja, N = JA.NOTAS, esc = F.escolha, jp = Z.jp;
    const pg = (arr, p, i = 0) => (p ? arr[i % arr.length] : esc(arr));
    const KS = JA.KANJI, LT = Z.kjTodas(true), ON = LT.filter((x) => x.tipo === "on"), KUN = LT.filter((x) => x.tipo === "kun"), PAL = Z.kjPalavras(), OKU = Z.kjComOku(), W = JA.KJW, NUM = JA.KJN, FU = JA.FURI;
    const po = Z.placarOnForma("on"), pk = Z.placarOnForma("kun"), pp = Z.placarPalpite(), pok = Z.placarOku(), pt = Z.placarTem();
    const nota = (k) => R`<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${N[k].pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${N[k].en}"</small></blockquote>`;
    const cart = (t, s, o) => Z.cartao(t, s, D, o), mil = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
    const rb = (w, tam) => Z.kjRuby(w, tam || 26), K = (k) => Z.kj(k), lei = (k) => Z.kjLeituras(K(k));
    const um = (arr) => [...new Set(arr)];
    const linhaK = (k) => { const L = lei(k); return `<tr><td>${jp(k, "1.6em")}</td><td>${K(k).pt}</td><td>${L.filter((x) => x.tipo === "on").map((x) => `<b>${x.r}</b>${x.kana ? ` ${jp(x.kana, "0.95em")}` : ""}`).join(", ")}</td><td>${L.filter((x) => x.tipo === "kun").map((x) => `<b>${x.r}</b>${x.kana ? ` ${jp(x.kana, "0.95em")}` : ""}`).join(", ")}</td></tr>`; };
    const tabK = (ks) => `<table class="tb"><tr><th>kanji</th><th>sentido</th><th>on'yomi</th><th>kun'yomi</th></tr>${ks.map(linhaK).join("")}</table>`;
    const tabOku = (ws) => `<table class="tb"><tr><th>em kana</th><th>leitura na tabela</th><th>o kanji lê</th><th>okurigana</th><th>escreve-se</th></tr>${ws.map((w) => `<tr><td>${jp(w.kana)}</td><td><b>${w.rh}</b></td><td>${jp(w.kb)}</td><td>${w.ko ? jp(w.ko) : "—"}</td><td>${rb(w, 24)}</td></tr>`).join("")}</table>`;
    const tabW = (ws) => `<table class="tb"><tr><th>palavra</th><th>leitura</th><th>sentido</th><th>a fonte diz que é</th></tr>${ws.map((w) => Z.kjw(w).l.map((l) => `<tr><td>${jp(w, "1.4em")}</td><td><b>${l.r}</b></td><td>${l.pt}</td><td>${l.fonte ? Z.FONTE_DIZ[l.fonte] : "a frase não diz"}</td></tr>`).join("")).join("")}</table>`;
    const semOku = PAL.filter((w) => !w.ko), soUma = semOku.filter((w) => semOku.filter((y) => y.k === w.k).length === 1 && K(w.k).on.some((l) => l.kana));
    const kunUnica = KUN.filter((x) => !x.oku && LT.filter((y) => y.lida === x.lida).length === 1);
    const onCabe = ON.filter((x) => Z.onForma(x).cabe), kunNao = KUN.filter((x) => !x.oku && Z.onForma(x).n >= 2 && !Z.onForma(x).cabe), kunEngana = pp.erradas.filter((x) => x.tipo === "kun");
    const temOn = KS.filter((k) => k.on.length && k.kun.length);
    const outrasLeit = (k, n = 8) => um(LT.filter((x) => x.k !== k.k && !Z.kjLeituras(k).some((y) => y.base === x.base)).map((x) => x.base)).slice(0, 60);
    const escrita = PAL.filter((w) => !/[āīūēō']/.test(w.r) && Z.kjAceitas(w.forma).every((r) => !/[āīūēō']/.test(r)));
    const mk = Z.kj("生"), sei = Z.kjw("先生"), ashita = Z.kjw("明日");

    const exemplos = F.exemplo({ titulo: "Do kanji à leitura, passo a passo", casos: [
      { nome: "Uma palavra com okurigana", gerar: (p) => { const w = pg(OKU, p, 9), L = lei(w.k);
        return { enun: R`<p>Como se lê ${jp(w.forma, "1.5em")}, e que leitura do kanji ela usa?</p>`, fig: Z.casas([w.k].concat([...w.ko]), D, { leit: ["kanji"].concat([...w.ko].map(() => "kana")), marca: [0] }),
          passos: [R`<p>(i) Separe: um kanji, ${jp(w.k)}, e depois hiragana, ${jp(w.ko)}. Esse hiragana colado no kanji é o <b>okurigana</b>.</p>`,
            R`<p>(ii) A fonte diz que kanji sozinho seguido de okurigana indica <b>sempre</b> kun'yomi. Então nem olhe as leituras on (${L.filter((x) => x.tipo === "on").map((x) => x.r).join(", ")}).</p>`,
            R`<p>(iii) Nas leituras kun de ${jp(w.k)} na tabela (${L.filter((x) => x.tipo === "kun").map((x) => x.r).join(", ")}), procure a que tem depois do hífen o mesmo que sobrou em kana: ${jp(w.ko)} = <i>${Z.romaji(w.ko) || w.rh.split("-").slice(1).join("")}</i>. É <b>${w.rh}</b>.</p>`,
            R`<p>(iv) O kanji lê ${jp(w.kb)} e o okurigana completa: ${rb(w, 30)} = <b>${w.r}</b>. O sentido do kanji na tabela é "${w.pt}".</p>`], resp: `${w.r} (kun'yomi)` }; } },
      { nome: "Sozinho ou em composto", gerar: (p) => { const sozinho = p ? true : esc([true, false]);
        return { enun: sozinho ? R`<p>${jp("北", "1.5em")} aparece sozinho numa frase. Como a fonte diz que ele é lido? E em ${jp("北東", "1.5em")}?</p>` : R`<p>${jp("先生", "1.5em")} lê-se <i>sensei</i>. Que leitura de cada kanji a palavra usa?</p>`, fig: sozinho ? Z.casas(["北", "東", "北東"], D, { leit: ["norte", "leste", "nordeste"] }) : Z.casas(["先", "生", "先生"], D, { leit: ["?", "?", "sensei"], marca: [2] }),
          passos: sozinho ? [R`<p>(i) A regra geral da fonte: kanji isolado se lê tipicamente com o <b>kun'yomi</b>; compostos de kanji usam em geral o <b>on'yomi</b>.</p>`,
            R`<p>(ii) Sozinhos: ${jp("北")} = <b>kita</b> e ${jp("東")} = <b>higashi</b>, os dois kun.</p>`, R`<p>(iii) Juntos, formam um composto, e a leitura muda inteira: ${jp("北東")} = <b>hokutō</b>, on.</p>`,
            R`<p>(iv) Repare que <i>hokutō</i> não tem nada de <i>kita</i> nem de <i>higashi</i>: são as palavras chinesas emprestadas, não as japonesas. A fonte avisa que a regra é "em geral, mas não sempre".</p>`]
            : [R`<p>(i) Dois kanji juntos, sem okurigana: é um composto. A fonte diz que compostos usam em geral o on'yomi. Vamos testar.</p>`,
              R`<p>(ii) Leituras na tabela: ${jp("先")} tem ${lei("先").map((x) => `${x.r} (${x.tipo})`).join(", ")}; ${jp("生")} tem ${lei("生").map((x) => `${x.r} (${x.tipo})`).join(", ")}.</p>`,
              R`<p>(iii) <i>sensei</i> = <i>sen</i> + <i>sei</i>: as duas são on. Nenhuma combinação com kun fecha a palavra.</p>`,
              R`<p>(iv) A fonte confirma, e mostra a armadilha: em ${jp("一生")} (<i>isshō</i>) o mesmo ${jp("生")} usa o outro on, <i>shō</i>.</p>`], resp: sozinho ? "kita (kun); em 北東, hokutō (on)" : "sen + sei, as duas on'yomi" }; } },
      { nome: "Pôr o furigana", gerar: (p) => { const w = pg(PAL, p, 3), ms = Z.moras(w.kb);
        return { enun: R`<p>Escreva ${jp(w.forma, "1.5em")} com furigana, para quem ainda não conhece o kanji. A leitura é <i>${w.rh}</i>.</p>`, fig: Z.casas([w.k].concat([...w.ko]), D, { leit: ["?"].concat([...w.ko].map(() => "")), marca: [0] }),
          passos: [R`<p>(i) O furigana é kana pequeno em cima do kanji, com a pronúncia. Só o kanji precisa: ${w.ko ? `o okurigana ${jp(w.ko)} já está em kana` : "aqui não há okurigana"}.</p>`,
            R`<p>(ii) O que o kanji lê é a parte ${w.ko ? "antes do hífen" : "inteira"} da leitura: <i>${w.rh.split("-")[0]}</i>.</p>`,
            R`<p>(iii) Passe para hiragana, como no JG01 e no JG02: ${ms.map((m) => jp(m)).join(" · ")} (${ms.length} ${ms.length === 1 ? "mora" : "moras"}).</p>`,
            R`<p>(iv) Em cima do kanji: ${rb(w, 34)}.</p>`], resp: R`${jp(w.kb)} em cima de ${jp(w.k)}` }; } }] });

    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const k = pg(temOn, p, 4), c = pg(k.on, p, 0).r; return { enun: R`<p>O kanji ${jp(k.k)} quer dizer "${k.pt}". Qual destas é uma leitura <b>on</b> dele na tabela da fonte?</p>`, fig: cart(k.k, k.pt), ...Z.alts(c, k.kun.map((l) => l.r).concat(outrasLeit(k)), p), resp: c,
        dicas: [R`<p>Leitura on: a que veio do chinês. Costuma ser curta, de uma ou duas moras, e nunca tem hífen de okurigana.</p>`, R`<p>As leituras kun de ${jp(k.k)} são ${k.kun.map((l) => l.r).join(", ")}: essas não.</p>`], sol: R`<p>${jp(k.k)}: on <b>${k.on.map((l) => l.r).join(", ")}</b>; kun ${k.kun.map((l) => l.r).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const k = pg(temOn, p, 22), c = pg(k.kun, p, 0).r; return { enun: R`<p>O kanji ${jp(k.k)} quer dizer "${k.pt}". Qual destas é uma leitura <b>kun</b> dele na tabela da fonte?</p>`, fig: cart(k.k, k.pt), ...Z.alts(c, k.on.map((l) => l.r).concat(outrasLeit(k)), p), resp: c,
        dicas: [R`<p>Leitura kun: a palavra japonesa nativa que tinha o sentido do caractere.</p>`, R`<p>As leituras on de ${jp(k.k)} são ${k.on.map((l) => l.r).join(", ")}: essas não.</p>`], sol: R`<p>${jp(k.k)}: kun <b>${k.kun.map((l) => l.r).join(", ")}</b>; on ${k.on.map((l) => l.r).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const x = pg(kunUnica, p, 11), o = um(KS.filter((k) => k.k !== x.k).map((k) => k.k)); return { enun: R`<p>Qual destes kanji tem a leitura kun <b>${x.r}</b> (${jp(x.kana)})?</p>`, fig: Z.casas(["?"], D, { leit: [x.r] }), ...Z.alts(jp(x.k), o.map((c) => jp(c)), p), resp: jp(x.k),
        dicas: [R`<p>A leitura kun é a palavra japonesa para o sentido do kanji. Use a aba Kanji para lembrar o sentido de cada um.</p>`, R`<p>O sentido deste kanji na tabela é "${x.pt}".</p>`], sol: R`<p><b>${x.r}</b> é leitura kun de ${jp(x.k)} (${x.pt}).</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const w = pg(OKU, p, 10); return { enun: R`<p>A tabela dá para ${jp(w.k)} a leitura kun <b>${w.rh}</b>. Em kana a palavra é ${jp(w.kana)}. Como ela se escreve com o kanji?</p>`, fig: Z.casas([...w.kana], D, { leit: [...w.kana].map(() => "") }), ...Z.alts(jp(w.forma), Z.kjCortes(w.k, w.kana).concat([w.k + w.kana, w.kana + w.k]).map((t) => jp(t)), p), resp: jp(w.forma),
        dicas: [R`<p>O hífen da leitura marca onde o kanji acaba: o que vem antes, o kanji lê; o que vem depois fica em hiragana.</p>`, R`<p>Antes do hífen: <i>${w.rh.split("-")[0]}</i> = ${jp(w.kb)}. Isso some dentro do kanji.</p>`], sol: R`<p>${jp(w.kb)} vira ${jp(w.k)} e ${jp(w.ko)} fica: ${rb(w)}.</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const w = pg(OKU, p, 13), cs = [...w.kana], pref = cs.map((_, i) => cs.slice(0, i + 1).join("")); return { enun: R`<p>${jp(w.forma, "1.4em")} lê-se ${jp(w.kana)}. Que parte dessa leitura é do <b>kanji</b>?</p>`, fig: Z.casas([w.k].concat([...w.ko]), D, { marca: [0] }), ...Z.alts(jp(w.kb), pref.concat([w.ko, cs[cs.length - 1], cs.slice(1).join("")], OKU.filter((y) => y.k !== w.k && y.kb !== w.kb).map((y) => y.kb)).filter(Boolean).map((t) => jp(t)), p), resp: jp(w.kb),
        dicas: [R`<p>Tire da leitura o que já está escrito em hiragana depois do kanji.</p>`, R`<p>O okurigana é ${jp(w.ko)}. O resto é do kanji.</p>`], sol: R`<p>${jp(w.kana)} menos o okurigana ${jp(w.ko)} = <b>${jp(w.kb)}</b> (<i>${w.rh.split("-")[0]}</i>). Em furigana: ${rb(w)}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const w = pg(["赤い", "見る", "食べる", "食う", "見た"], p, 0), l = Z.kjw(w).l[0]; return { enun: R`<p>A fonte escreve ${jp(w, "1.4em")} (<i>${l.r}</i>, "${l.pt}"): um kanji seguido de hiragana. Sem conhecer o kanji, o que já dá para afirmar sobre a leitura dele?</p>`, fig: Z.casas([...w], D, { leit: [...w].map((c, i) => (i ? "kana" : "kanji")), marca: [0] }), ...Z.alts("É kun'yomi.", ["É on'yomi.", "É on'yomi do tipo kan-on.", "Não tem leitura: quem lê é o hiragana.", "É uma leitura emprestada, e devia estar em katakana.", "Tem exatamente duas moras."], p), resp: "É kun'yomi.",
        dicas: [R`<p>O hiragana colado depois do kanji tem nome: okurigana.</p>`, R`<p>${N.kj_oku_sempre.pt}</p>`], sol: R`<p>Kanji sozinho + okurigana indica <b>sempre kun'yomi</b>, diz a fonte. Na tabela do primeiro ano dá para ver: das ${pok.on[1]} leituras on, ${pok.on[0]} têm hífen; das ${pok.kun[1]} kun, ${pok.kun[0]}.</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const w = pg(soUma, p, 7), k = K(w.k); return { enun: R`<p>${jp(w.k, "1.4em")} sozinho é uma palavra (sentido do kanji: "${w.pt}"). Num livro para crianças ele vem com furigana, e a leitura é a <b>kun</b>. Que furigana é esse?</p>`, fig: Z.casas([w.k], D, { leit: ["?"], marca: [0] }), ...Z.alts(jp(w.kb), k.on.filter((l) => l.kana).map((l) => l.kana).concat(semOku.filter((y) => y.k !== w.k).map((y) => y.kb).slice(w.k.charCodeAt(0) % 30, w.k.charCodeAt(0) % 30 + 7)).map((t) => jp(t)), p), resp: jp(w.kb),
        dicas: [R`<p>Na tabela: on ${k.on.map((l) => l.r).join(", ")}; kun ${k.kun.map((l) => l.r).join(", ")}.</p>`, R`<p>Passe a leitura kun para hiragana.</p>`], sol: R`<p>Kun de ${jp(w.k)}: <b>${w.rh}</b> = ${jp(w.kb)}. Com furigana: ${rb(w, 30)}. As on (${k.on.map((l) => l.r).join(", ")}) ficam para os compostos.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Físico", gerar: (p) => { const q = pg([["Quantos são os kyōiku kanji, os que as crianças japonesas aprendem do primeiro ao sexto ano?", NUM.kyoiku, "kj_kyoiku"], ["Quantos são os jōyō kanji, os de uso regular?", NUM.joyo, "kj_joyo"], ["Quantos kanji os jōyō têm além dos kyōiku?", NUM.mais, "kj_joyo"], ["Quantos kanji tem a lista do primeiro ano, a da aba Kanji?", NUM.ano1, "kj_lista"]], p, 0); return { enun: R`<p>${q[0]}</p>`, fig: cart("漢字", "kanji"), ...Z.alts(mil(q[1]), [NUM.ano1, NUM.kyoiku, NUM.mais, NUM.joyo, 46, 109].map(mil), p), resp: mil(q[1]),
        dicas: [R`<p>São três listas, uma dentro da outra: primeiro ano, kyōiku, jōyō.</p>`, R`<p>${mil(NUM.kyoiku)} + ${mil(NUM.mais)} = ${mil(NUM.joyo)}.</p>`], sol: R`<p><b>${mil(q[1])}</b>. ${N[q[2]].pt}</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Físico", gerar: (p) => { const x = pg(onCabe, p, 5), f = Z.onForma(x), er = um(kunNao.map((y) => y.base)).filter((b) => !ON.some((o) => o.base === b)); return { enun: R`<p>A fonte descreve a forma da maioria dos on'yomi: duas moras, e a segunda é um alongamento, a vogal <i>i</i>, <i>ku</i>, <i>ki</i>, <i>tsu</i>, <i>chi</i> ou <i>n</i>. Só uma destas leituras, todas tiradas da tabela do primeiro ano, tem essa forma. Qual?</p>`, fig: Z.casas(["1ª mora", "2ª mora"], D, { leit: ["qualquer", "da lista"] }), ...Z.alts(x.base, er, p), resp: x.base,
        dicas: [R`<p>Corte cada leitura em moras e olhe só a segunda.</p>`, R`<p>Vogal longa (ō, ū) conta como alongamento: a segunda mora é ${jp("う")}.</p>`], sol: R`<p><b>${x.base}</b> = ${jp(x.kb)}: duas moras, a segunda é ${jp(f.m2)}. É leitura on de ${jp(x.k)}. As outras são kun de duas ou três moras que não terminam assim.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Físico", gerar: (p) => { const v = p ? 0 : esc([0, 1]), Ls = lei("生"); return v === 0
        ? { enun: R`<p>${jp("先生", "1.4em")} lê-se <i>sensei</i> ("professor"). Na tabela, ${jp("先")} tem ${lei("先").map((x) => x.r).join(", ")} e ${jp("生")} tem ${Ls.map((x) => x.r).join(", ")}. Que leituras a palavra usa?</p>`, fig: Z.casas(["先", "生"], D, { leit: ["?", "?"] }), ...Z.alts("on + on", ["kun + kun", "on + kun", "kun + on", "nenhuma leitura da tabela: é uma leitura especial"], p), resp: "on + on",
          dicas: [R`<p>Corte <i>sensei</i> em dois pedaços e procure cada um na lista do kanji.</p>`, R`<p><i>sen</i> + <i>sei</i>.</p>`], sol: R`<p><i>sen</i> é on de ${jp("先")} e <i>sei</i> é on de ${jp("生")}: <b>on + on</b>, como a fonte diz ("os dois on'yomi").</p>` }
        : { enun: R`<p>A fonte compara ${jp("先生", "1.4em")} (<i>sensei</i>) com ${jp("一生", "1.4em")} (<i>isshō</i>). Que leitura de ${jp("生")} aparece em ${jp("一生")}?</p>`, fig: Z.casas(["一", "生"], D, { leit: ["", "?"], marca: [1] }), ...Z.alts("shō", ["sei", "nama", "i", "u", "is"], p), resp: "shō",
          dicas: [R`<p>${jp("生")} tem dois on na tabela: ${mk.on.map((l) => l.r).join(" e ")}.</p>`, R`<p>Olhe o fim de <i>isshō</i>.</p>`], sol: R`<p><i>isshō</i> termina em <b>shō</b>, o outro on de ${jp("生")}. ${N.kj_sensei.pt}</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Físico", gerar: (p) => { const v = pg([["北", "norte", "kita", ["hokutō", "higashi", "tō", "kin", "ten"]], ["東", "leste", "higashi", ["hokutō", "kita", "tō", "kane", "ai"]]], p, 0); return { enun: R`<p>${jp(v[0], "1.4em")} ("${v[1]}") aparece <b>sozinho</b> numa frase. Segundo a fonte, como ele é lido?</p>`, fig: cart(v[0], v[1]), ...Z.alts(v[2], v[3], p), resp: v[2],
        dicas: [R`<p>${N.kj_sozinho.pt}</p>`, R`<p>${jp("北東")} (nordeste) é que se lê <i>hokutō</i>.</p>`], sol: R`<p>Sozinho: <b>${v[2]}</b>, kun. ${N.kj_norte.pt}</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const q = pg([["quantas são <b>on</b>", "2"], ["quantas são <b>kun</b>, contando os verbos aparentados em separado", "10"], ["quantas são as leituras <b>básicas</b>, sem contar os verbos aparentados em separado", "8"]], p, 0); return { enun: R`<p>A fonte lista as leituras de ${jp("生", "1.4em")}: <i>sei, shō, nama, ki, o-u, i-kiru, i-kasu, i-keru, u-mu, u-mareru, ha-eru, ha-yasu</i>, e diz que as duas primeiras são on e o resto é kun. Dessas, ${q[0]}?</p>`, fig: cart("生", "vivo, nascimento, cru"), ...Z.alts(q[1], ["1", "2", "4", "8", "10", "12"], p), resp: q[1],
        dicas: [R`<p>Conte na lista: são 12 ao todo.</p>`, R`<p>${N.kj_sei.pt}</p>`], sol: R`<p><b>${q[1]}</b>. São 12 leituras: 2 on (sei, shō) e 10 kun; a fonte conta 8 "básicas" quando junta os verbos aparentados. A tabela do primeiro ano traz só ${Z.kjLeituras(mk).length} delas: ${Z.kjLeituras(mk).map((x) => x.r).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const x = pg(kunEngana, p, 1), er = um(kunNao.map((y) => y.base)); return { enun: R`<p>O "palpite pela forma" do site diz <b>on</b> quando a leitura tem duas moras e a segunda é ${[...Z.ON_2A].map((c) => jp(c)).join(" ")}. Todas as leituras abaixo são <b>kun</b> na tabela. Em qual delas o palpite erra?</p>`, fig: Z.casas(["kun", "→", "on ?"], D, { marca: [2] }), ...Z.alts(x.base, er, p), resp: x.base,
        dicas: [R`<p>Procure a leitura kun que, por acaso, tem cara de on.</p>`, R`<p>Passe para kana e olhe a segunda mora.</p>`], sol: R`<p><b>${x.base}</b> = ${jp(x.kb)} (kun de ${jp(x.k)}, ${x.pt}): duas moras, a segunda é ${jp(Z.onForma(x).m2)}. O palpite diz on e erra. Na medida do site isso acontece em ${pp.erradas.length} das ${pp.decididas} leituras que ele decide: ${pp.erradas.map((y) => `${y.base} (${y.tipo})`).join(", ")}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const l = pg(ashita.l, p, 2), reg = l.pt.match(/\((.*)\)/)[1]; return { enun: R`<p>${jp("明日", "1.4em")} quer dizer "amanhã" e tem três leituras, segundo a fonte. Qual é a leitura <b>${reg}</b>?</p>`, fig: cart("明日", "amanhã"), ...Z.alts(l.r, ashita.l.map((y) => y.r).concat(["kyō", "konnichi", "nichi"]), p), resp: l.r,
        dicas: [R`<p>${N.kj_ashita.pt}</p>`, R`<p>A mais comprida, com cara de leitura on, é a formal.</p>`], sol: R`<p><b>${l.r}</b>. As três: ${ashita.l.map((y) => `${y.r} (${y.pt.match(/\((.*)\)/)[1]})`).join(", ")}. Mesma escrita, mesmo sentido, três pronúncias: só o contexto (ou o furigana) diz qual.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const w = pg(OKU, p, 14), a = Z.moras(w.kb).length, b = Z.moras(w.ko).length, s = (x, y) => `${x} no kanji e ${y} no okurigana`; return { enun: R`<p>${jp(w.forma, "1.4em")} lê-se <i>${w.r}</i> (na tabela: ${w.rh}). Quantas moras o kanji lê, e quantas ficam no okurigana?</p>`, fig: Z.casas([w.k].concat([...w.ko]), D, { marca: [0] }), ...Z.alts(s(a, b), [s(b, a), s(a + 1, b), s(a, b + 1), s(a + b, 0), s(1, a + b - 1), s(a + 1, b - 1), s(a - 1, b + 1)].filter((t) => !/-1|^0 no kanji/.test(t)), p), resp: s(a, b),
        dicas: [R`<p>O hífen separa as duas partes. Conte moras, não letras latinas: vogal longa vale duas.</p>`, R`<p>Em kana: ${jp(w.kb)} | ${jp(w.ko)}.</p>`], sol: R`<p>${Z.moras(w.kb).map((m) => jp(m)).join(" · ")} | ${Z.moras(w.ko).map((m) => jp(m)).join(" · ")}: <b>${s(a, b)}</b>.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const w = pg(escrita, p, 6), ac = Z.kjAceitas(w.forma); return { enun: R`<p>Escreva em letras latinas a leitura de ${jp(w.forma, "1.5em")} (sentido do kanji: "${w.pt}"). Sem hífen.${ac.length > 1 ? " O kanji tem mais de uma leitura kun sozinho: qualquer uma vale." : ""}</p>`, fig: cart(w.forma, w.pt), txt: { v: ac, rot: "leitura" }, resp: ac[0],
        dicas: [R`<p>${w.ko ? "Tem okurigana: a leitura do kanji é kun." : "Kanji sozinho: a leitura típica é a kun."}</p>`, R`<p>Em kana: ${jp(w.kana)}.</p>`], sol: R`<p>${rb(w, 28)}: <b>${ac.join("</b> ou <b>")}</b>.</p>` }; } }),
    ];

    const cw = [Z.kjPalavras().find((w) => w.forma === "大きい"), Z.kjPalavras().find((w) => w.forma === "見る")].filter(Boolean);
    const chefao = F.chefao({ titulo: "Um kanji, muitas vidas",
      enun: R`<p>O kanji ${jp("生", "1.6em")} na tabela do primeiro ano: on ${mk.on.map((l) => `<i>${l.r}</i>`).join(", ")}; kun ${mk.kun.map((l) => `<i>${l.r}</i>`).join(", ")}. E as palavras da fonte: ${jp("先生")} <i>sensei</i>, ${jp("一生")} <i>isshō</i>.</p>
        <p>(a) Escreva com kanji e okurigana cada leitura kun da tabela que tem hífen. (b) Aplique o "palpite pela forma" às leituras <i>sei</i>, <i>shō</i> e <i>nama</i>: o que ele diz, e acerta? (c) Tente montar <i>isshō</i> com as leituras de ${jp("一")} (${lei("一").map((x) => x.r).join(", ")}) e de ${jp("生")}. Fecha? O que sobra sem explicação? (d) Um livro escreve só ${jp("生")}, sem furigana e sem okurigana. Por que a fonte diz que aí "só o contexto" resolve?</p>`,
      fig: Z.casas(["生", "先生", "一生"], D, { leit: ["?", "sensei", "isshō"] }),
      dicas: [R`<p>Em (a), o que vem depois do hífen fica em hiragana. Em (b): duas moras e a segunda da lista → on; senão → kun.</p>`, R`<p>Em (c), compare <i>isshō</i> com <i>ichi</i> + <i>shō</i> e com <i>itsu</i> + <i>shō</i>, e lembre do ${jp("っ")} pequeno do JG02.</p>`],
      sol: R`<p><b>(a)</b> ${Z.kjLeituras(mk).filter((x) => x.oku && x.forma).map((x) => `<i>${x.r}</i> → ${jp(x.forma)}`).join("; ")}.</p>
        <p><b>(b)</b> ${Z.kjLeituras(mk).filter((x) => ["sei", "shō", "nama"].includes(x.r)).map((x) => { const q = Z.palpiteOnKun(x); return `<i>${x.r}</i> = ${jp(x.kb)}: ${q.por}; palpite <b>${q.p}</b>, e a tabela diz ${x.tipo} (${q.p === x.tipo ? "acerta" : "erra"})`; }).join(". ")}.</p>
        <p><b>(c)</b> Não fecha: nenhuma leitura de ${jp("一")} na tabela, seguida de <i>shō</i>, dá <i>isshō</i> (o site tenta todas e responde "${Z.compoe("一生", "isshō").ok ? "fecha" : "nenhuma combinação"}"). Sobra a consoante dobrada, <i>ss</i>. As fontes deste tema dizem só que as duas leituras são on; como o fim da primeira se funde com o começo da segunda, elas não explicam aqui, e o site não inventa a regra.</p>
        <p><b>(d)</b> Porque sem okurigana não dá para saber qual kun é, e sem vizinhos não dá para saber se é on. ${N.kj_kin.pt} O furigana existe para isso: ${N.fu_uso.pt}</p>` });

    const mapa = SIM.ruMapaSvg({ centro: "kanji", sub: "sentido + leituras", ramos: [
      { nome: "on'yomi", sub: "veio do chinês", folhas: [{ rot: "curta", forma: "sei" }, { rot: "compostos", forma: "先生" }, { rot: "sem hífen", forma: "kin" }] },
      { nome: "kun'yomi", sub: "nativa", folhas: [{ rot: "sozinho", forma: "北 kita" }, { rot: "verbos", forma: "見る" }, { rot: "adjetivos", forma: "赤い" }] },
      { nome: "okurigana", sub: "kana depois", folhas: [{ rot: "flexiona", forma: "見る 見た" }, { rot: "sempre", forma: "kun" }] },
      { nome: "furigana", sub: "kana em cima", folhas: [{ rot: "exemplo", forma: FU.kana }, { rot: "tamanho", forma: "2 por kanji" }] },
      { nome: "listas", sub: "quantos", folhas: [{ rot: "1º ano", forma: String(NUM.ano1) }, { rot: "kyōiku", forma: mil(NUM.kyoiku) }, { rot: "jōyō", forma: mil(NUM.joyo) }] }] }, Array(40).fill(true)).svg;

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Japonês · A terceira escrita</div>
        <div class="q">${jp("生", "1.3em")} lê-se <i>sei</i> em ${jp("先生")}, <i>shō</i> em ${jp("一生")}, <i>i</i> em ${jp("生きる")} e <i>nama</i> sozinho. Como alguém sabe qual leitura usar?</div></div>
        <p>Com o hiragana e o katakana, cada letra tem um som e pronto. O kanji é outra coisa: cada caractere tem um <b>sentido</b> e, quase sempre, <b>mais de uma leitura</b>. Este tema não ensina os kanji um por um (isso é a aba Kanji, com os ${NUM.ano1} do primeiro ano): ensina como eles funcionam dentro das palavras, para que a tabela de leituras faça sentido.</p>
        ${F.chute({ q: "見る (miru) é \"ver\" e 見た (mita) é \"viu\". O que mudou na escrita?", ops: ["O kanji: cada tempo do verbo tem o seu.", "Só o hiragana depois do kanji; o kanji ficou igual.", "Nada: a diferença só existe na fala."], certa: 1, exp: "O kanji 見 guarda o radical, e o hiragana depois dele (o okurigana) é que muda com a flexão: る no presente, た no passado. É o exemplo da própria fonte." })}`),

      F.secao("oque", "O que é um kanji", R`
        ${nota("kj_def")}${nota("kj_com_kana")}
        <p>Uma frase japonesa mistura as três escritas. A divisão do trabalho, pelo que as fontes deste tema e dos anteriores dizem: kanji no radical das palavras; hiragana no okurigana (e, como você viu no JG01, nas palavras que não têm kanji); katakana nas palavras que vieram de fora (JG03).</p>
        <p><b>Quantos são.</b> Ninguém aprende "todos". Há listas oficiais, uma dentro da outra:</p>
        ${nota("kj_kyoiku")}${nota("kj_joyo")}
        ${F.formula(R`\underbrace{${NUM.ano1}}_{\text{1º ano}} \;\subset\; \underbrace{${mil(NUM.kyoiku)}}_{\text{kyōiku}} \;\subset\; \underbrace{${mil(NUM.joyo)}}_{\text{jōyō}} \qquad ${mil(NUM.kyoiku)} + ${mil(NUM.mais)} = ${mil(NUM.joyo)}`, "As listas de kanji")}
        <p>O site tem os ${NUM.ano1} do primeiro ano, na ${`<a href="#/japones-kanji">aba Kanji</a>`}. Tudo o que este tema mede é medido neles.</p>`),

      F.secao("leituras", "Duas famílias de leitura: on e kun", R`
        ${nota("kj_leituras")}${nota("kj_categ")}
        <p>Pense assim. Quando os caracteres chegaram da China, cada um trazia um sentido e um som chinês. O japonês ficou com os dois: guardou uma imitação do som chinês (<b>on'yomi</b>) e, além disso, passou a ler o caractere com a palavra japonesa que já existia para aquele sentido (<b>kun'yomi</b>).</p>
        ${nota("kun_leste")}
        <p>Números primeiro. Alguns kanji da tabela:</p>${tabK(["山", "水", "火", "大", "生", "下"].filter((k) => K(k)))}
        <p>Na lista do primeiro ano, ${pt.ambas} dos ${pt.n} kanji têm as duas famílias${pt.soOn.length + pt.soKun.length === 0 ? " (nenhum fica só com uma)" : `; só on: ${pt.soOn.map((k) => jp(k)).join(" ")}; só kun: ${pt.soKun.map((k) => jp(k)).join(" ")}`}. O que tem mais leituras na tabela é ${jp(pt.maxK)}, com ${pt.max}. A fonte avisa que fora dessa lista a coisa varia:</p>
        ${nota("kj_ambas")}${nota("on_varias")}${nota("kun_sem")}
        <div id="lab-leit"></div>`),

      F.secao("forma", "Que cara tem cada leitura", R`
        <p>Dá para adivinhar a família só de olhar a leitura? Em parte. A fonte descreve a forma típica de cada uma:</p>
        ${nota("on_forma")}${nota("kun_tam")}
        ${F.demo("Medindo as duas frases na tabela do primeiro ano", R`
          <p>(i) <b>As leituras com kana conferido.</b> São ${LT.length}: ${ON.length} on e ${KUN.length} kun. Só nelas dá para contar moras com segurança (pelo kana, como no JG02).</p>
          <p>(ii) <b>On.</b> ${po.uma} têm uma mora, ${po.duas} têm duas e ${po.mais} têm três ou mais. Das ${po.duas} de duas moras, ${po.cabem} têm a segunda mora na lista da fonte (${[...Z.ON_2A].map((c) => jp(c)).join(" ")})${po.fora.length ? `; ${po.fora.length === 1 ? "foge" : "fogem"} ${po.fora.map((x) => `<i>${x.r}</i> de ${jp(x.k)}`).join(", ")}` : ""}.</p>
          <p>(iii) <b>Kun</b> (só a parte que o kanji lê, sem o okurigana). ${pk.uma} têm uma mora, ${pk.duas} têm duas e ${pk.mais} têm três ou mais. Das de duas moras, só ${pk.cabem} terminam como um on.</p>
          <p>(iv) <b>Okurigana.</b> Na tabela inteira: das ${pok.on[1]} leituras on, ${pok.on[0]} têm hífen; das ${pok.kun[1]} kun, ${pok.kun[0]}.</p>
          <p>(v) <b>Conclusão.</b> As frases da fonte se confirmam nestes ${pt.n} kanji, e delas sai um palpite: okurigana → kun; duas moras com a segunda da lista → on; o resto → kun; uma mora só → não dá para dizer. Esse palpite é <b>regra do site</b>, não da fonte. Medido: decide ${pp.decididas} das ${pp.total} leituras e acerta ${pp.certas}. Erra em ${pp.erradas.map((x) => `<i>${x.base}</i> (${x.tipo} de ${jp(x.k)})`).join(", ")}.</p>`)}
        ${F.formula(R`\text{on típico} \;=\; \underbrace{\text{mora}}_{\text{qualquer}} + \underbrace{\text{mora}}_{\text{う, い, く, き, つ, ち, ん}} \qquad\quad \text{kanji} + \text{okurigana} \;\Rightarrow\; \text{kun}`, "A forma das leituras (frases da fonte)")}
        <div id="lab-onkun"></div>
        ${F.caixa("pegadinha", R`<p>(1) <b>Achar que cada kanji tem "a" leitura.</b> Tem várias, e a palavra é que escolhe. (2) <b>Confiar no palpite pela forma.</b> <i>kuchi</i>, <i>tsuki</i> e <i>saki</i> têm cara de on e são kun; e com uma mora só (${jp("木")} <i>ki</i>, ${jp("手")} <i>te</i>, ${jp("火")} <i>ka</i>) a forma não diz nada. (3) <b>Ler o hífen.</b> Ele não se pronuncia nem se escreve em japonês: é só a marca, na tabela, de onde acaba o kanji.</p>`, "Três tropeços")}`),

      F.secao("okurigana", "Okurigana: o hiragana que acompanha", R`
        ${nota("oku_def")}${nota("oku_dois")}${nota("oku_ex")}
        <p>Com números da tabela. Estas palavras estão escritas primeiro em kana, depois com o kanji:</p>${tabOku(OKU.filter((w) => ["大きい", "小さい", "見る", "休む", "生きる", "早い"].includes(w.forma)))}
        <p>O kanji engole o começo da palavra e deixa o fim de fora. Quanto fica de fora não se adivinha: é o que a tabela marca com o hífen (<i>ō-kii</i>, não <i>ōki-i</i>).</p>
        ${nota("kj_oku_sempre")}${nota("kun_oku")}${nota("oku_hira")}
        <p>O okurigana também separa leituras do mesmo kanji. Na tabela, ${jp("入")} tem <i>hai-ru</i> e <i>i-ru</i>${Z.kjPalavras().filter((w) => w.forma === "入る").length > 1 ? `, e as duas se escrevem ${jp("入る")}: aí nem o okurigana decide` : ""}. A fonte dá um caso de cada:</p>
        ${nota("kj_taberu")}
        <div id="lab-oku"></div>
        ${F.caixa("fisico", R`<p>Diante de uma palavra com kanji, faça as perguntas nesta ordem. <b>Tem hiragana colado depois de um kanji sozinho?</b> Então é kun, e o hiragana diz qual. <b>São dois ou mais kanji juntos?</b> Tente primeiro as leituras on. <b>É um kanji isolado, sem nada?</b> Tente primeiro a kun. As três respostas são "em geral", e a fonte repete isso; mas começar por elas poupa a maior parte das tentativas.</p>`, "Pense como quem lê")}`),

      F.secao("compostos", "Sozinho, com okurigana ou em composto", R`
        ${nota("on_uso")}${nota("kun_uso")}${nota("on_jukugo")}
        ${nota("kj_sozinho")}${nota("kj_norte")}${nota("kj_comp")}
        <p>As palavras que a fonte usa para mostrar isso (as leituras são as que ela escreve):</p>${tabW(["北", "東", "北東", "先生", "一生", "牛肉", "豚肉", "手紙"].filter((w) => Z.kjw(w)))}
        ${nota("kj_niku")}${nota("kj_kunkomp")}${nota("kj_sensei")}
        <p>E há palavras em que a mesma escrita aceita mais de uma leitura:</p>${tabW(["金", "上手", "明日", "今日"].filter((w) => Z.kjw(w)))}
        ${nota("kj_kin")}${nota("kj_ashita")}${nota("kj_kyo")}
        <p>No laboratório, a última coluna é conta do site: ele tenta fechar a leitura de cada palavra com as leituras da tabela do primeiro ano. Fecha em poucas (os outros kanji estão fora da lista, ou a leitura não é a soma das partes), e ele diz qual é o caso.</p>
        <div id="lab-fonte"></div>
        ${F.caixa("olimpiada", R`<p>O estilo de cobrança de uma prova de leitura: uma palavra com kanji e pede-se a leitura; ou a mesma palavra em dois contextos, com leituras diferentes; ou a leitura em kana e pede-se a escrita com kanji e okurigana no lugar certo. Num enunciado japonês de física ou de matemática, os termos técnicos são quase todos compostos de kanji, o território das leituras on.</p>`, "Nível olimpíada")}`),

      F.secao("furigana", "Furigana: a leitura escrita em cima", R`
        ${nota("fu_def")}${nota("fu_uso")}
        <p style="text-align:center">${Z.ruby(FU.w, FU.kana, 44)}</p>
        ${nota("fu_ex")}${nota("fu_onde")}${nota("fu_hira")}${nota("fu_tam")}${nota("kj_furi")}
        <p>O furigana é a resposta prática à pergunta da abertura: quando a leitura não é óbvia, alguém a escreve em cima. Para quem está aprendendo, é o que permite ler um texto com kanji que ainda não conhece, desde que saiba o kana (JG01 a JG03). Aqui, as ${PAL.length} leituras kun da tabela que o site sabe escrever com o kanji e o furigana:</p>
        <div id="lab-furi"></div>
        ${F.caixa("ponte", R`<p>A fonte chama o kanji de escrita <b>logográfica</b> (o sinal representa uma palavra ou um pedaço de palavra com sentido) e o kana de <b>silábica</b> ou fonográfica (o sinal representa um som). Como os sistemas de escrita se classificam e se misturam é assunto da <b>linguística</b>, no estudo dos sistemas de escrita.</p>`, "Ponte para a universidade")}`),

      F.secao("treino", "Treino: ler palavras com kanji", R`<p>Palavras de um kanji do primeiro ano, sozinho ou com okurigana, sem furigana. Escreva a leitura.</p><div id="lab-esc"></div>`),

      F.secao("lembrar", "Para lembrar", R`
        <ul><li>Kanji = caractere com <b>sentido</b> e, quase sempre, várias <b>leituras</b>. Listas: ${NUM.ano1} no primeiro ano, ${mil(NUM.kyoiku)} kyōiku, ${mil(NUM.joyo)} jōyō.</li>
        <li><b>On'yomi</b>: imitação do som chinês; curta (quase sempre uma ou duas moras); em geral nos compostos.</li>
        <li><b>Kun'yomi</b>: a palavra japonesa nativa; em geral no kanji sozinho e nos verbos e adjetivos.</li>
        <li><b>Okurigana</b>: hiragana depois do kanji, que flexiona a palavra. Kanji sozinho + okurigana = sempre kun.</li>
        <li><b>Furigana</b>: kana pequeno em cima do kanji, com a leitura daquele contexto.</li>
        <li>Tudo isso é "em geral": ${jp("先生")} <i>sensei</i> e ${jp("一生")} <i>isshō</i>; ${jp("明日")} com três leituras.</li></ul>${mapa}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-leit"); e.outerHTML = F.lab("As leituras de um kanji: on e kun", "lab-leit"); SIM.jaKjLeituras(document.getElementById("lab-leit"), F);
    e = document.getElementById("lab-onkun"); e.outerHTML = F.lab("On ou kun? Decida pela leitura", "lab-onkun"); SIM.jaOnKun(document.getElementById("lab-onkun"), F);
    e = document.getElementById("lab-oku"); e.outerHTML = F.lab("Okurigana: onde acaba o kanji", "lab-oku"); SIM.jaOkuri(document.getElementById("lab-oku"), F);
    e = document.getElementById("lab-fonte"); e.outerHTML = F.lab("Um kanji, várias leituras: as palavras da fonte", "lab-fonte"); SIM.jaKjFonte(document.getElementById("lab-fonte"), F);
    e = document.getElementById("lab-furi"); e.outerHTML = F.lab("Furigana: a leitura em cima do kanji", "lab-furi"); SIM.jaFurigana(document.getElementById("lab-furi"), F);
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a leitura da palavra com kanji", "lab-esc"); SIM.jaKjEscreve(document.getElementById("lab-esc"), F);
  },
});
