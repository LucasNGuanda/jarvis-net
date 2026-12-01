/* Sânscrito SG09 · Verbos: o presente e as dez classes.
   Nada de memória. Formas: tabelas "Present" dos verbetes do Wiktionary em inglês (SIM.SA.VERB), com a raiz, a classe e o tipo (P, A, U) do cabeçalho do verbete.
   O que se diz sobre o verbo vem da Wikipedia em inglês, "Sanskrit verbs" (frases em SIM.SA.NOTAS.vb_*; tabela das dez classes em SIM.SA.CLASSES; terminações
   em SIM.SA.TERM_WP; conjugação-modelo de bhū em SIM.SA.MODELO_WP): raiz, tema e terminação; cinco dimensões; terminações primárias; duas vozes
   (parasmaipada, "palavra para outro"; ātmanepada, "palavra para si"); dez classes, quatro temáticas (1, 4, 6, 10) e seis atemáticas; nas temáticas o tema
   não muda e as terminações são as mesmas; nas atemáticas, tema forte no singular e fraco no resto.
   O gerador confere: a conjugação de bhū da Wikipedia é a do dicionário (72 de 72 formas) e a classe dos verbos-modelo bate nas duas fontes.
   Regra MEDIDA na hora (SIM.sa.placarConj): tema + terminações de bhavati, nos verbos temáticos que não são o modelo. As tabelas do dicionário são a
   referência da medida; não é conferência em textos, e o tema diz isso.
   A tradução do nome do tratamento de cada classe é do site (o original em inglês aparece ao lado). Pares sujeito + verbo: montados pelo site.
   Exemplos, exercícios e chefão saem da base comum SIM.saTemaVerbo (assets/sims/sanscrito/verbos2.js). */
F.registrar("sanscrito/SG09", {
  retoma: ["SG03", "SG08"],
  html(F) {
    const R = String.raw, SA = SIM.SA, Z = SIM.sa, dv = Z.dv, NUM = Z.NUM, N = SA.NOTAS;
    const B = SIM.saTemaVerbo(F, D, { tempos: ["pres"] }), { f1, fm } = B, V = Z.verbo, bh = V("bhavati"), med = B.MED[0], asti = V("asti");
    const pl = Z.placarConj(["pres"]), pl2 = Z.placarConj(["pres"], { vozes: ["act", "mid"] }), nTem = B.TEM.length, nAt = B.ATEM.length;
    const TRAT = { 1: "raiz com o acento e em grau guṇa, mais a vogal -a-", 6: "nada (acento na terminação), mais a vogal -a-", 4: "sufixo -ya-", 10: "sufixo -aya-", 2: "nada: terminação direto na raiz", 3: "reduplicação", 5: "sufixo -no-", 8: "sufixo -o-", 9: "sufixo -nā-", 7: "infixo nasal" };
    const doBanco = (n) => SA.VERB.filter((x) => x.classe === n), amostra = (c) => SA.VERB.find((x) => x.classe === c.n && x.raiz.iast === c.raiz) || doBanco(c.n)[0];
    const linhaCl = (c) => { const v = amostra(c), vz = v ? Z.vozes(v)[0] : null; return `<tr><th>${c.n}ª</th><td>√${c.raiz}</td><td>${TRAT[c.n]} <small style="color:var(--ink3)">("${c.trat}")</small></td><td>${v ? `${dv(v.d)} <b>${v.iast}</b>` : "sem verbo no banco"}</td><td>${v ? `<i>${Z.vf(v, "pres", vz, "3", 2)[0].iast}</i>` : ""}</td><td>${doBanco(c.n).map((x) => x.iast).join(", ")}</td></tr>`; };
    const tem = SA.CLASSES.filter((c) => c.tematica), atem = SA.CLASSES.filter((c) => !c.tematica);
    const longa = ["1"].every((pe) => [0, 1, 2].every((k) => /ā(mi|vaḥ|maḥ)$/.test(f1(bh, "pres", pe, k).iast)));
    const prim = SA.TERM_WP.slice(0, 3).map((l) => l.replace(/^\| Primary /, "").split("|").map((x) => x.trim()).filter(Boolean)), termTab = `<div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>pessoa</th><th>singular</th><th>dual</th><th>plural</th><th>singular</th><th>dual</th><th>plural</th></tr><tr><th></th><th colspan="3">voz ativa</th><th colspan="3">voz média</th></tr>${prim.map((c) => `<tr><th>${c[0]}ª</th>${c.slice(1, 7).map((x) => `<td><i>${x}</i></td>`).join("")}</tr>`).join("")}</table></div>`;
    const dim = ["var_num", "var_pes", "var_voz", "var_modo", "var_tempo"].map((k) => N["vb_" + k]).filter(Boolean).map((l) => l.split("|").map((x) => x.trim()).filter(Boolean));
    const DIM_PT = { "3 numbers": "3 números", "3 persons": "3 pessoas", "3 voices": "3 vozes", "4 moods": "4 modos", "6 tenses": "6 tempos" };
    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Sânscrito · O verbo</div>
        <div class="q">${dv(bh.d)} <i>bhavati</i> quer dizer "ele se torna, ele é". "Eu me torno" é ${fm(bh, "pres", "1", 0)}; "nós dois nos tornamos" é ${fm(bh, "pres", "1", 1)}; "eles se tornam" é ${fm(bh, "pres", "3", 2)}. O sujeito vai embutido no fim da palavra. Quantas formas tem um verbo só no presente, e dá para tirar todas de uma?</div>
        <p>Dá, na maior parte dos verbos. O dicionário cita o verbo pela 3ª pessoa do singular do presente; tirando dela a terminação, sobra o <b>tema</b>, e as terminações são as mesmas de verbo para verbo. Este tema mostra a tabela do presente, as duas vozes e as dez classes em que os gramáticos arrumaram as raízes, quatro fáceis e seis trabalhosas. A regra das fáceis é medida aqui contra as tabelas do dicionário.</p></div>
        ${F.chute({ q: "Numa só voz, quantas casas tem a tabela do presente de um verbo sânscrito?", ops: ["6: três pessoas, singular e plural.", "9: três pessoas, cada uma no singular, no dual e no plural.", "24: como a tabela de um substantivo."], certa: 1, exp: "Nove. São três pessoas e três números (o dual, para dois, também existe no verbo). Com a voz média, que tem terminações próprias, são mais nove. A fonte fala em cinco \"dimensões\": número, pessoa, voz, modo e tempo." })}`),

      F.secao("laboratorio", "Laboratório: a tabela de um verbo", R`<p>Os ${SA.VERB.length} verbos do banco, com a tabela do presente do dicionário. Clique numa casa para ver a forma grande, o sujeito que combina e a classe.</p><div id="lab-tab"></div>`),

      F.secao("pecas", "Raiz, tema, terminação", R`
        <p>Com um exemplo primeiro. ${dv(V("gacchati").d)} <i>gacchati</i> ("vai") o dicionário dá como forma da raiz ${dv(V("gacchati").raiz.d)} <i>${V("gacchati").raiz.iast}</i>. Entre a raiz e a palavra pronta há uma etapa: o tema <i>${Z.temaPres("gacchati")}-</i>, ao qual se cola a terminação <i>-ti</i>.</p>
        ${F.demo("Regra 1: raiz + sufixo = tema; tema + terminação = palavra", R`<p><b>Regra.</b> A fonte: o ponto de partida da análise do verbo é a <b>raiz</b>, que se escreve com o sinal √ (√bhū é "a raiz bhū"). Antes das terminações, que marcam número, pessoa etc., a raiz pode receber outros elementos; com ou sem eles, o que resulta é o <b>tema</b>, e é nele que entram as terminações.</p>
          <p><b>Com bhū.</b> √${bh.raiz.iast} → tema <i>${Z.temaPres(bh)}-</i> → ${fm(bh, "pres", "3", 0)}. A raiz mudou (ū → av) e ganhou a vogal <i>-a-</i>: é o que a fonte chama de raiz em grau guṇa com vogal temática.</p>
          <p><b>As cinco dimensões.</b> A fonte diz que a conjugação combina cinco variáveis:</p><ul>${dim.map((c) => `<li><b>${DIM_PT[c[1]] || c[1]}</b>: <span style="color:var(--ink2)">${c.slice(2).join(" ")}</span></li>`).join("")}</ul>
          <p>Este tema fica numa combinação só: tempo presente, modo indicativo. Os outros tempos e modos estão no ${F.ret("sanscrito/SG10")} e no ${F.ret("sanscrito/SG11")}.</p>`)}
        ${F.formula(R`\underbrace{\text{raiz} + \text{sufixo}}_{\text{tema}} + \text{terminação} = \text{palavra}`, "Como se monta um verbo")}`),

      F.secao("presente", "O presente: nove casas", R`
        <p>Com a tabela primeiro. O presente de <i>bhavati</i>, como o dicionário o dá, voz ativa:</p>${B.tabela("bhavati", "pres", "act")}
        ${F.demo("Regra 2: as terminações do presente", R`<p><b>Regra.</b> A fonte: as terminações indicam pessoa, número e voz; as do presente do indicativo chamam-se <b>primárias</b>. Na forma teórica (com os acentos, e com <i>-s</i> onde a tabela do dicionário tem <i>-ḥ</i>, que é o mesmo final antes de pausa):</p>${termTab}
          <p><b>O que observar em bhavati.</b> (1) As duas fontes listam a 3ª pessoa primeiro; as tabelas deste site seguem essa ordem. (2) ${longa ? "Antes de <i>-mi</i>, <i>-vaḥ</i> e <i>-maḥ</i> a vogal do tema fica longa" : "Veja a vogal do tema antes de -mi, -vaḥ, -maḥ"}: ${fm(bh, "pres", "1", 0)}, ${fm(bh, "pres", "1", 1)}, ${fm(bh, "pres", "1", 2)}. (3) Na 3ª do plural a vogal do tema some dentro da terminação: ${fm(bh, "pres", "3", 2)}, e não "bhavaanti". (4) O dual tem formas próprias nas três pessoas.</p>`)}
        ${F.demo("Regra 3: nas classes temáticas, um verbo dá todos", R`<p><b>Regra.</b> A fonte: todas as classes temáticas têm tema que não muda e as mesmas terminações. Então basta tirar o <i>-ti</i> da forma do dicionário e pôr, no lugar de <i>bhav-</i>, a raiz do tema do outro verbo.</p>
          <p><b>Com gacchati.</b> Tema <i>${Z.temaPres("gacchati")}-</i>: ${fm("gacchati", "pres", "1", 0)}, ${fm("gacchati", "pres", "2", 0)}, ${fm("gacchati", "pres", "3", 0)}; ${fm("gacchati", "pres", "1", 2)}, ${fm("gacchati", "pres", "2", 2)}, ${fm("gacchati", "pres", "3", 2)}.</p>
          <p><b>Quanto a regra vale.</b> Aplicada aos ${pl.verbos} verbos temáticos do banco que não são o modelo, na voz que o dicionário dá a cada um, a regra acerta <b>${pl.ok} de ${pl.n}</b> casas do presente; contando as duas vozes da tabela, <b>${pl2.ok} de ${pl2.n}</b>. Um aviso honesto: a medida compara a regra com as tabelas do dicionário, que são a referência deste site; não é uma conferência em textos.</p>`)}
        ${F.formula(R`\text{-ti}\ \ \text{-taḥ}\ \ \text{-anti} \qquad \text{-si}\ \ \text{-thaḥ}\ \ \text{-tha} \qquad \text{-āmi}\ \ \text{-āvaḥ}\ \ \text{-āmaḥ}`, "Presente ativo, verbo temático (3ª, 2ª, 1ª pessoa)")}
        <div class="figura">${B.mapa("bhavati")}</div>`),

      F.secao("vozes", "Duas vozes: para outro, para si", R`
        <p>Com exemplos primeiro. ${med ? `${dv(med.d)} <i>${med.iast}</i> ("${med.pt}") não termina em <i>-ti</i>: termina em <i>-te</i>. "Eu" é ${fm(med, "pres", "1", 0)}; "eles" é ${fm(med, "pres", "3", 2)}.` : ""} É outra série de terminações, a da <b>voz média</b>.</p>
        ${F.demo("Regra 4: ativa e média", R`<p><b>Regra.</b> A fonte: no presente o sânscrito tem duas séries de terminações, uma para a voz <b>ativa</b> e outra para a voz <b>média</b>; só alguns verbos se conjugam nas duas, e a maioria mostra só uma. Na origem, a ativa indicava ação feita para outra pessoa e a média, ação feita para si; no sânscrito clássico essa diferença se apagou e em muitos casos sumiu. Os nomes tradicionais dizem isso: <i>parasmaipada</i>, "palavra para outro", e <i>ātmanepada</i>, "palavra para si" (traduções da fonte: "word for another", "word for self").</p>
          ${med ? `<p><b>A tabela de ${med.iast}</b> (voz média):</p>${B.tabela(med.iast, "pres", "mid")}` : ""}
          <p><b>No dicionário.</b> O cabeçalho de cada verbete traz o tipo: <b>P</b> ("active"), <b>A</b> ("middle") ou <b>U</b> ("both"). No banco deste site: ${["P", "A", "U"].map((t) => `${t}: ${SA.VERB.filter((x) => x.tipo === t).map((x) => `<i>${x.iast}</i>`).join(", ") || "nenhum"}`).join(". ")}. A tabela do verbete traz sempre as duas vozes, mesmo quando o cabeçalho marca uma só; o laboratório avisa quando a voz na tela não é a do verbo.</p>`)}
        ${F.formula(R`\text{-te}\ \ \text{-ete}\ \ \text{-ante} \qquad \text{-se}\ \ \text{-ethe}\ \ \text{-adhve} \qquad \text{-e}\ \ \text{-āvahe}\ \ \text{-āmahe}`, "Presente médio, verbo temático (3ª, 2ª, 1ª pessoa)")}
        ${F.caixa("pegadinha", R`<p>Três tropeços. (1) <b>Ler a 1ª do singular da voz média como outra coisa</b>: ${fm(bh, "pres", "1", 0, "mid")} é "eu" na voz média, e tem a mesma cara de um locativo de tema em -a (${F.ret("sanscrito/SG05")}). (2) <b>Confundir a 2ª do plural com a 3ª do dual</b>: ${fm(bh, "pres", "2", 2)} (vós) e ${fm(bh, "pres", "3", 1)} (eles dois) diferem só no final. (3) <b>Achar que a forma do dicionário é o infinitivo</b>: ${dv(bh.d)} <i>bhavati</i> é "ele se torna", 3ª pessoa; o verbo é citado assim, e no dicionário de raízes se procura ${dv(bh.raiz.d)} <i>${bh.raiz.iast}</i>.</p>`)}`),

      F.secao("classes", "As dez classes", R`
        <p>Com exemplos primeiro. Três verbos, três jeitos de fazer o tema: ${fm("bhavati", "pres", "3", 0)} (raiz <i>bhū</i>), ${fm("dīvyati", "pres", "3", 0)} (raiz <i>div</i>, com <i>-ya-</i>), ${fm("sunoti", "pres", "3", 0)} (raiz <i>su</i>, com <i>-no-</i>).</p>
        ${F.demo("Regra 5: quatro classes temáticas, seis atemáticas", R`<p><b>Regra.</b> A fonte: os gramáticos antigos arrumaram as raízes em dez classes (<i>gaṇa</i>), conforme o modo de formar o tema do presente, e cada classe leva o nome de um verbo típico; não se achou princípio na ordem das dez. Para ficar mais claro, a fonte as separa em <b>temáticas</b> (com a vogal <i>-a-</i> antes da terminação) e <b>atemáticas</b>. A tradução do "tratamento" é do site; o original está entre aspas.</p>
          <p><b>Temáticas</b></p><div style="overflow:auto"><table class="tb"><tr><th>classe</th><th>raiz-modelo</th><th>o que se faz com a raiz</th><th>3ª do singular</th><th>3ª do plural</th><th>no banco</th></tr>${tem.map(linhaCl).join("")}</table></div>
          <p><b>Atemáticas</b></p><div style="overflow:auto"><table class="tb"><tr><th>classe</th><th>raiz-modelo</th><th>o que se faz com a raiz</th><th>3ª do singular</th><th>3ª do plural</th><th>no banco</th></tr>${atem.map(linhaCl).join("")}</table></div>
          <p><b>O que observar.</b> A fonte diz que a 1ª classe é a mais comum de todas, com quase metade das raízes da língua, e que a 10ª serve em geral para formar causativos e não é bem uma classe. O banco tem ${nTem} verbos temáticos e ${nAt} atemáticos.</p>`)}
        ${F.demo("Regra 6: nas atemáticas, o tema muda dentro da tabela", R`<p><b>Regra.</b> A fonte: nas classes atemáticas o presente usa o tema <b>forte</b> no singular e o <b>fraco</b> no resto (a regra geral dela: o tema tem o acento e o grau guṇa nas três pessoas do singular da voz ativa; no dual e no plural da ativa e em toda a média, o acento cai na terminação e o tema fica fraco).</p>
          <div style="overflow:auto"><table class="tb" style="width:auto"><tr><th>verbo</th><th>classe</th><th>3ª singular</th><th>3ª dual</th><th>3ª plural</th><th>1ª singular</th></tr>${B.ATEM.filter((x) => Z.vozes(x).includes("act")).map((x) => `<tr><th>${dv(x.d)} ${x.iast} <small style="color:var(--ink3)">${x.pt}</small></th><td>${x.classe}ª</td>${[["3", 0], ["3", 1], ["3", 2], ["1", 0]].map(([pe, k]) => `<td><i>${Z.vf(x, "pres", "act", pe, k).map((f) => f.iast).join(" / ")}</i></td>`).join("")}</tr>`).join("")}</table></div>
          <p><b>Como ler.</b> Em cada linha, compare a 3ª do singular com a do dual: o que muda no meio da palavra é a troca de tema forte por fraco. Para estes verbos não há regra de um verbo só neste site: cada um se aprende pela tabela (todas estão no laboratório).${asti ? ` Um dos mais curtos é ${dv(asti.d)} <i>asti</i> ("${asti.pt}"): ${fm(asti, "pres", "3", 0)}, ${fm(asti, "pres", "3", 1)}, ${fm(asti, "pres", "3", 2)}; ${fm(asti, "pres", "1", 0)}.` : ""}</p>`)}
        ${F.caixa("fisico", R`<p>Diante de um verbo novo no dicionário: "classe 1, 4, 6 ou 10?" → tire o <i>-ti</i> e conjugue como <i>bhavati</i>. "Outra classe?" → não tente adivinhar: abra a tabela, e repare primeiro na 3ª do singular, na 3ª do dual e na 3ª do plural, que mostram os dois temas. Diante de uma forma num texto: olhe o fim (<i>-mi, -si, -ti</i>; <i>-vaḥ, -thaḥ, -taḥ</i>; <i>-maḥ, -tha, -anti</i>) para saber quem é o sujeito, e só depois vá atrás da raiz.</p>`, "Pense como linguista")}`),

      F.secao("laboratorio2", "Laboratório: monte a forma", R`<p>Só os verbos temáticos: raiz do tema mais a terminação de <i>bhavati</i>, comparada com o dicionário.</p><div id="lab-mon"></div>`),

      F.secao("treino", "Treino", R`<p>Reconhecer, escrever e casar com o sujeito.</p><div id="lab-que"></div><div id="lab-esc"></div><div id="lab-suj"></div>
        ${F.caixa("olimpiada", R`<p>O que se cobra do presente: dar uma forma (pessoa e número), reconhecer uma forma, e achar o verbo no dicionário. O treino que rende é conjugar <i>bhavati</i> em voz alta nas nove casas, depois trocar o tema (<i>gaccha-</i>, <i>paśya-</i>, <i>vada-</i>) sem olhar, e só então decorar, um por vez, os atemáticos mais comuns: <i>asti</i>, <i>karoti</i>, <i>jānāti</i>.</p>`, "Como treinar")}
        ${F.caixa("ponte", R`<p>O presente é a porta de um sistema inteiro. A fonte chama de <b>sistema do presente</b> o conjunto feito com o mesmo tema: o presente, o imperfeito e os modos optativo e imperativo. Quem sabe o tema do presente de um verbo já tem meio caminho para o imperfeito (${F.ret("sanscrito/SG10")}) e para o imperativo e o optativo (${F.ret("sanscrito/SG11")}). O sujeito em pronome (${F.ret("sanscrito/SG08")}) é opcional: a terminação já diz quem é.</p>`)}`),

      F.secao("exemplos", "Exemplos resolvidos", B.exemplos),
      F.secao("desafios", "Exercícios", B.exs.join("") + B.chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-tab"); e.outerHTML = F.lab("A tabela de um verbo: três pessoas, três números", "lab-tab"); SIM.saVerbTabela(document.getElementById("lab-tab"), F, { tempos: ["pres"] });
    e = document.getElementById("lab-mon"); e.outerHTML = F.lab("Tema + terminação: monte a forma do verbo", "lab-mon"); SIM.saVerbMonta(document.getElementById("lab-mon"), F, { tempos: ["pres"] });
    e = document.getElementById("lab-que"); e.outerHTML = F.lab("Que pessoa e que número? Reconheça a forma", "lab-que"); SIM.saVerbQue(document.getElementById("lab-que"), F, { tempos: ["pres"] });
    e = document.getElementById("lab-esc"); e.outerHTML = F.lab("Escreva a forma do verbo", "lab-esc"); SIM.saVerbEscreve(document.getElementById("lab-esc"), F, { tempos: ["pres"] });
    e = document.getElementById("lab-suj"); e.outerHTML = F.lab("Sujeito e verbo: quem faz a ação?", "lab-suj"); SIM.saVerbSujeito(document.getElementById("lab-suj"), F, { tempos: ["pres"] });
  },
});
