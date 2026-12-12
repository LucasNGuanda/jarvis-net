/* Alemão DG21 · Numerais, horas e datas.
   Nada de memória. A Wikipedia em inglês não tem página de numerais alemães; as fontes são:
   - a caixa "German numbers" de cada verbete de numeral do Wiktionary em inglês (cardinal, ordinal, -mal, -fach, fração): 34 numerais;
   - os verbetes dos ordinais (erste a zehnte, zwanzigste), que confirmam as caixas, e os dos dias, meses e palavras de tempo;
   - uma frase da Wikipedia "German grammar" (a unidade vem antes da dezena);
   - a seção "Austria, Germany, Switzerland" da Wikipedia "Date and time notation in Europe": data em algarismos, abreviações de
     dias e meses, relógio de 24 e de 12 horas, a tabela das horas de 14:00 a 15:00 e a frase do rádio;
   - exemplos dos verbetes (54 frases), com cada número, hora, dia, mês e ordinal marcado à mão no gerador (lista FRZ_PT) e conferido.
   Tudo passa por tools/alemao/dadosD.json e chega por SIM.DE.NUMS (GERADO).
   Medido aqui (números do dia da escrita no PROGRESSO.md): as regras ingênuas de 13 a 19 e das dezenas; a regra de 21 a 99 nos
   compostos que as fontes escrevem; ordinal, -mal, -fach e fração contra as caixas; as três regras do relógio contra as linhas da
   tabela; as abreviações; a palavra antes do dia, do mês e da hora nas frases.
   O que é do site e é dito na tela: os nomes de 23 a 99 que as fontes não escrevem, as horas fora da tabela, a data numa frase
   (molde: "Es ist der 30. (dreißigste) April.", do dicionário), as traduções.
   Divergência mostrada: o dicionário escreve "Viertel nach sechs", a Wikipedia "viertel nach zwei".
   O que as fontes NÃO dão e o tema não inventa: como se lê o ano; os números de 101 em diante por extenso; a declinação dos
   ordinais (é a dos adjetivos, DG07, mas nenhuma fonte baixada diz isso com essas palavras); vírgula decimal e contas além dos
   exemplos dos verbetes.
   node tests/tlabsDE.js DG21 refaz as contas por outro caminho. */
F.registrar("alemao/DG21", {
  retoma: ["DG02", "DG07", "DG14"],
  html(F) {
    const R = String.raw, DE = SIM.DE, Z = SIM.de, N = DE.NOTAS, K = DE.NUMS;
    const de = (w, t = 19) => `<span lang="de" style="font-size:${t}px;font-weight:600">${w}</span>`;
    const cart = (txt, sub, cor) => Z.cartao(D, txt, sub, cor);
    const fonte = (k) => `<q lang="en">${N[k]}</q>`, lin = (t) => `<q lang="de">${t}</q>`;
    const d2 = (n) => (n < 10 ? "0" : "") + n, hm = (h, m) => h + ":" + d2(m);
    const nome = (n) => Z.nmNome(n), C = (n) => Z.nmDe(n);
    const FS = Z.nmFrases(), fr = (t) => FS.find((x) => x.f === t), fm = (f, t, o) => Z.nmFraseHtml(typeof f === "string" ? fr(f) : f, t || 18, o);
    const pT = Z.placarNmTeen(), pD = Z.placarNmDez(), pC = Z.placarNmComp(), pC2 = Z.placarNmComp(true), pO = Z.placarNmDeriv("ord"), pM = Z.placarNmDeriv("adv"), pF = Z.placarNmDeriv("mult"), pFr = Z.placarNmDeriv("frac");
    const pH = Z.placarNmHoras(), pAd = Z.placarNmAbr("dias"), pAm = Z.placarNmAbr("meses"), pG = Z.placarNmGenero(), pTg = Z.placarNmTag(), pDt = Z.placarNmData(), pP = Z.placarNmPrep(), PI = Z.nmPrepItens();
    const DIAS = K.dias, MESES = K.meses, tempo = (w) => K.tempo.find((x) => x.w === w);
    const fora = (p) => p.fora.map((f) => `${de(f.real, 15)} (e não "${f.regra}")`).join(", ");
    const comps = Array.from({ length: 79 }, (_, i) => i + 21).filter((n) => n % 10);
    const redondos = Z.nmHorarios().filter((x) => x.m);

    /* ---- tabelas ---- */
    const tabNum = (ns) => `<table class="tb"><thead><tr><th>número</th><th>cardinal</th><th>ordinal</th><th>quantas vezes</th><th>múltiplo</th><th>fração</th></tr></thead><tbody>${ns.map((n) => { const x = C(n); return `<tr><th>${n}</th><td lang="de" style="font-weight:700">${x.w}</td><td lang="de">${x.ord}</td><td lang="de">${x.adv || "—"}</td><td lang="de">${x.mult || "—"}</td><td lang="de">${x.frac || "—"}</td></tr>`; }).join("")}</tbody></table>`;
    const tabDezenas = `<table class="tb"><thead><tr><th>unidade</th><th>13 a 19 (dicionário)</th><th>unidade + zehn daria</th><th>dezena (dicionário)</th><th>unidade + zig daria</th></tr></thead><tbody>${[2, 3, 4, 5, 6, 7, 8, 9].map((u) => `<tr><th lang="de">${C(u).w}</th><td lang="de" style="font-weight:700">${u >= 3 ? C(10 + u).w : "—"}</td><td lang="de">${u >= 3 ? (Z.nmTeenRegra(10 + u) === C(10 + u).w ? "igual" : Z.nmTeenRegra(10 + u)) : "—"}</td><td lang="de" style="font-weight:700">${C(10 * u).w}</td><td lang="de">${Z.nmDezRegra(10 * u) === C(10 * u).w ? "igual" : Z.nmDezRegra(10 * u)}</td></tr>`).join("")}</tbody></table>`;
    const tabComp = `<table class="tb"><thead><tr><th>número</th><th>como a fonte escreve</th><th>onde</th><th>unidade + und + dezena</th></tr></thead><tbody>${K.comp.map(([n, w, o]) => `<tr><th>${n}</th><td lang="de" style="font-weight:700">${w}</td><td>${o}</td><td lang="de">${Z.nmPartes(n).join(" + ")}</td></tr>`).join("")}</tbody></table>`;
    const tabHoras = `<table class="tb"><thead><tr><th>horário</th><th>24 horas</th><th>relativa (12 horas)</th><th>absoluta (12 horas)</th></tr></thead><tbody>${K.horas.map((x) => `<tr><th>${x.h}</th><td lang="de">${x.h24.join(" / ")}</td><td lang="de" style="font-weight:700">${x.rel.join(" / ")}</td><td lang="de">${x.abs.join(" / ") || "—"}</td></tr>`).join("")}</tbody></table>`;
    const tabCal = (T, n) => `<table class="tb"><thead><tr><th>nº</th><th>nome</th><th>abreviação (fonte)</th><th>${n} primeiras letras</th><th>gênero</th><th>em português</th></tr></thead><tbody>${T.map((x, i) => `<tr><th>${i + 1}</th><td lang="de" style="font-weight:700">${x.w}</td><td lang="de">${x.abr}</td><td>${x.w.slice(0, n) === x.abr ? "igual" : `<span lang="de">${x.w.slice(0, n)}</span>: não bate`}</td><td>${{ m: "der", f: "die", n: "das" }[x.g]}</td><td>${x.pt}</td></tr>`).join("")}</tbody></table>`;
    const tabPrep = `<table class="tb"><thead><tr><th>o que vem depois</th><th>trechos nas frases</th><th>com am</th><th>com im</th><th>com um</th><th>exemplo da fonte</th></tr></thead><tbody><tr><th>dia da semana</th><td>${pP.d.n}</td><td><b>${pP.d.am}</b></td><td>${pP.d.im}</td><td>${pP.d.um}</td><td>${fm("Der Wettbewerb findet am Mittwoch statt.", 15)}</td></tr><tr><th>mês</th><td>${pP.ms.n}</td><td>${pP.ms.am}</td><td><b>${pP.ms.im}</b></td><td>${pP.ms.um}</td><td>${fm("Diese Spielzeuge verkaufen sich im Dezember gut.", 15)}</td></tr><tr><th>hora</th><td>${pP.h.n}</td><td>${pP.h.am}</td><td>${pP.h.im}</td><td><b>${pP.h.um}</b></td><td>${fm("Ihr Zug fährt um fünf Uhr ab.", 15)}</td></tr></tbody></table>`;
    const tabTempo = `<table class="tb"><thead><tr><th>palavra</th><th>definição do dicionário</th><th>tradução do site</th></tr></thead><tbody>${K.tempo.map((x) => `<tr><th lang="de">${x.g ? { m: "der ", f: "die ", n: "das " }[x.g] : ""}${x.w}</th><td><span lang="en">${x.en}</span></td><td>${x.pt}</td></tr>`).join("")}</tbody></table>`;

    /* ---- mapa mental ---- */
    const mapa = SIM.ruMapaSvg({ centro: "Zahlen", sub: "números", ramos: [
      { nome: "0 a 99", sub: "unidade antes", folhas: [{ rot: "16", forma: "sechzehn" }, { rot: "", forma: "einundzwanzig" }, { rot: "70", forma: "siebzig" }] },
      { nome: "ordinal", sub: "-te, -ste", folhas: [{ rot: "1.", forma: "erste" }, { rot: "3.", forma: "dritte" }, { rot: "20.", forma: "zwanzigste" }] },
      { nome: "hora", sub: "Uhr", folhas: [{ rot: "", forma: "vier Uhr zwölf" }, { rot: "", forma: "halb drei" }, { rot: "", forma: "zehn vor drei" }] },
      { nome: "quando", sub: "am, im, um", folhas: [{ rot: "am", forma: "Mittwoch" }, { rot: "im", forma: "Dezember" }, { rot: "um", forma: "fünf Uhr" }] },
      { nome: "data", sub: "dia.mês.ano", folhas: [{ rot: "", forma: "15.04.1974" }, { rot: "der", forma: "30. April" }] },
    ] }, Array(40).fill(true)).svg;

    /* ---- exemplos ---- */
    const exemplos = F.exemplo({
      titulo: "Escrever um número, dizer a hora e escrever a data",
      casos: [
        { nome: "Fácil: um número de 21 a 99 por extenso", gerar: (p) => { const n = p ? 47 : F.escolha(comps), u = n % 10, d = n - u, P = Z.nmPartes(n), o = Z.nmOrd(n);
          return { enun: R`<p>Escreva ${n} em alemão, por extenso, e depois o ordinal ("${n}º").</p>`, fig: cart(String(n), "unidade + und + dezena"),
            passos: [R`<p>(i) Separe a unidade e a dezena: ${n} = ${u} + ${d}.</p>`, R`<p>(ii) Unidade: ${de(P[0], 16)}${u === 1 ? ` (dentro do composto o 1 é ${de(K.ein, 15)}, sem o -s de ${de("eins", 15)})` : ""}. Dezena: ${de(P[2], 16)}.</p>`, R`<p>(iii) A unidade vem ANTES, ligada por ${de("und", 16)}, tudo numa palavra só: ${de(P.join(""), 18)}.</p>`, R`<p>(iv) Ordinal: de 20 em diante, cardinal + ${de("-ste", 15)}: ${de(o.w, 17)}. Em algarismos, o ordinal leva um ponto: ${n}.</p>`], resp: `${P.join("")}; ${o.w}` }; } },
        { nome: "Médio: a mesma hora de três jeitos", gerar: (p) => { const x = p ? { h: 2, m: 45 } : F.escolha(redondos.filter((y) => [15, 30, 45].includes(y.m) && y.h <= 11)), h = x.h, m = x.m, t = h + 12, rel = Z.nmRel(h, m), abs = Z.nmAbs(h, m);
          return { enun: R`<p>São ${hm(t, m)}. Diga a hora em alemão de três jeitos: no relógio de 24 horas, na forma relativa e na forma absoluta do relógio de 12 horas.</p>`, fig: cart(hm(t, m), "três jeitos"),
            passos: [R`<p>(i) 24 horas: hora + ${de("Uhr", 15)} + minutos: ${de(Z.nmH24(t, m), 17)}.</p>`, R`<p>(ii) No relógio de 12 horas, ${t} vira ${h}; a hora seguinte é ${h % 12 + 1}.</p>`, R`<p>(iii) Relativa: ${m === 15 ? `um quarto DEPOIS das ${h}` : m === 30 ? `metade do caminho PARA as ${h % 12 + 1}` : `um quarto ANTES das ${h % 12 + 1}`}: ${de(rel[0], 17)}.</p>`, R`<p>(iv) Absoluta: diz que fração da hora ${h % 12 + 1} já passou (${m === 15 ? "um quarto" : m === 30 ? "metade" : "três quartos"}): ${de(abs, 17)}.</p>`, R`<p>(v) ${Z.nmLinha(t, m) ? `É uma linha da tabela da fonte: ela escreve ${de(Z.nmLinha(t, m).rel.join(" / "), 15)} e ${de(Z.nmLinha(t, m).abs.join(" / "), 15)}.` : "Fora da tabela da fonte (14:00 a 15:00): as três frases são montagem do site, com as regras medidas nela."}</p>`], resp: `${Z.nmH24(t, m)}; ${rel[0]}; ${abs}` }; } },
        { nome: "Difícil: a data inteira", gerar: (p) => { const d = p ? 15 : F.escolha([2, 4, 5, 6, 9, 10, 11, 12, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 28]), m = p ? 4 : F.escolha([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), a = p ? 1974 : 1950 + Math.floor(Math.random() * 90), D2 = Z.nmData(d, m, a), fa = Z.nmDataFala(d, m);
          return { enun: R`<p>Dia ${d}, mês ${m}, ano ${a}. Escreva a data em algarismos como a fonte descreve, depois com o mês abreviado, e diga o dia como ordinal numa frase.</p>`, fig: cart(`${d} / ${m} / ${a}`, "dia.mês.ano"),
            passos: [R`<p>(i) Ordem dia.mês.ano, com ponto: ${de(D2.longa, 17)} (forma curta do exemplo da fonte: ${de(D2.curta, 15)}).</p>`, R`<p>(ii) O mês ${m} é ${de(fa.mes.w, 16)}; abreviação da fonte: ${de(fa.mes.abr, 15)}. Com o mês abreviado: ${de(`${d}. ${fa.mes.abr} ${a}`, 16)}.</p>`, R`<p>(iii) O dia é um ordinal: ${d} → ${de(fa.ord.w, 16)} (${fa.ord.origem === "caixa" ? "da caixa do dicionário" : "pela regra cardinal + -ste"}). Em algarismos, o ponto depois do ${d} é que marca o ordinal.</p>`, R`<p>(iv) No molde do exemplo do dicionário ${lin("Es ist der 30. (dreißigste) April.")}: ${de(fa.escrita, 17)}, que se lê ${de(fa.txt, 17)} (montagem do site).</p>`], resp: `${D2.longa}; ${d}. ${fa.mes.abr} ${a}; ${fa.txt}` }; } },
      ],
    });

    /* ---- exercícios ---- */
    const alt4 = (certa, erradas, p, s) => { const er = erradas.filter((x, i, a) => x && x !== certa && a.indexOf(x) === i).slice(0, 3), ops = Z.emb([certa].concat(er), p ? Z.rng(s) : Math.random); return { ops, letra: "ABCD"[ops.indexOf(certa)] }; };
    const L = (a) => `<span lang="de">${a}</span>`;
    const PYM = { 5: "5", 10: "10", 15: "60 / 4", 20: "30 - 10", 25: "30 - 5", 30: "60 / 2", 35: "30 + 5", 40: "60 - 20", 45: "60 - 15", 50: "60 - 10", 55: "60 - 5" };
    const exs = [
      F.exercicio({ n: 1, nivel: "Físico", gerar: (p) => { const u = p ? 7 : F.escolha([3, 4, 5, 6, 7, 8, 9]), dez = p ? false : Math.random() < 0.5, n = dez ? 10 * u : 10 + u, c = C(n).w, o = alt4(c, [C(dez ? 10 + u : 10 * u).w, C(u).w, C(dez ? (u < 9 ? 10 * (u + 1) : 80) : (u < 9 ? 11 + u : 18)).w], p, 2);
        return { enun: R`<p>Como se escreve o número <b>${n}</b> em alemão?</p>`, fig: cart(String(n), "qual é o nome?"), alts: o.ops.map(L), certa: o.letra, resp: c, dicas: [R`<p>A unidade é ${de(C(u).w, 14)}.</p>`, R`<p>De 13 a 19 o número termina em ${de("-zehn", 14)}; as dezenas terminam em ${de("-zig", 14)} (${de("dreißig", 14)} é a única com ß).</p>`], sol: R`<p>${n} = ${de(c, 16)}. Não confunda: ${10 + u} = ${de(C(10 + u).w, 15)} e ${10 * u} = ${de(C(10 * u).w, 15)}.</p>` }; } }),
      F.exercicio({ n: 2, nivel: "Físico", gerar: (p) => { const n = p ? 74 : F.escolha(comps), u = n % 10, d = n - u;
        return { enun: R`<p>Que número é ${de(nome(n), 21)}? Responda em algarismos.</p>`, fig: cart(nome(n), "que número?", null, nome(n).length > 18 ? 26 : undefined), num: { v: n, tol: 0.001, un: "" }, resp: String(n), py: `${u} + ${d}`, dicas: [R`<p>Corte a palavra em ${de("und", 14)}: ${Z.nmPartes(n).map((x) => de(x, 14)).join(" · ")}.</p>`, R`<p>A primeira parte é a UNIDADE (${u}); a última, a dezena (${d}).</p>`], sol: R`<p>${Z.nmPartes(n).map((x) => de(x, 15)).join(" + ")} = ${u} + ${d}, que dá o número pedido: a unidade é dita antes da dezena.</p>` }; } }),
      F.exercicio({ n: 3, nivel: "Físico", gerar: (p) => { const n = p ? 36 : F.escolha(comps);
        return { enun: R`<p>Escreva <b>${n}</b> em alemão, por extenso (uma palavra só).</p>`, fig: cart(String(n), "por extenso"), txt: { v: [nome(n)], teclado: "de", rot: "o número" }, resp: nome(n), dicas: [R`<p>Unidade primeiro: ${de(Z.nmPartes(n)[0], 14)}.</p>`, R`<p>Depois ${de("und", 14)} e a dezena ${de(Z.nmPartes(n)[2], 14)}, tudo junto.</p>`], sol: R`<p>${de(nome(n), 17)} = ${Z.nmPartes(n).map((x) => de(x, 15)).join(" + ")}.</p>` }; } }),
      F.exercicio({ n: 4, nivel: "Físico", gerar: (p) => { const n = p ? 3 : F.escolha([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20]), x = C(n), o = alt4(x.ord, [x.adv, x.mult, x.frac, C(n === 20 ? 12 : n + 1).ord], p, 3);
        return { enun: R`<p>Qual destas palavras é o <b>ordinal</b> de ${de(x.w, 19)} (${n}), como em "o ${n}º"?</p>`, fig: cart(n + ".", "o ordinal"), alts: o.ops.map(L), certa: o.letra, resp: x.ord, dicas: [R`<p>O ordinal termina em ${de("-te", 14)} (até 19) ou ${de("-ste", 14)} (de 20 em diante).</p>`, R`<p>${de("-mal", 14)} conta vezes, ${de("-fach", 14)} é o múltiplo, e a fração leva maiúscula.</p>`], sol: R`<p>${de(x.ord, 16)}. As outras, da mesma caixa do dicionário: ${de(x.adv, 15)} (${n} ${n === 1 ? "vez" : "vezes"}), ${de(x.mult, 15)} (múltiplo), ${de(x.frac, 15)} (fração).</p>` }; } }),
      F.exercicio({ n: 5, nivel: "Físico", gerar: (p) => { const h = p ? 14 : 13 + Math.floor(Math.random() * 11), m = p ? 25 : 5 * (1 + Math.floor(Math.random() * 11)), c = hm(h, m), o = alt4(c, [hm(h - 12, m), hm(h, m < 30 ? m + 30 : m - 30), hm(h + 1 > 23 ? h - 1 : h + 1, m), hm(m < 24 ? m : h - 1, h)], p, 4);
        return { enun: R`<p>Que horas são? ${de(Z.nmH24(h, m), 21)}</p>`, fig: cart(Z.nmH24(h, m), "24 horas", null, 26), alts: o.ops, certa: o.letra, resp: c, dicas: [R`<p>O formato é hora + ${de("Uhr", 14)} + minutos.</p>`, R`<p>A hora é ${de(nome(h), 14)}; os minutos, ${de(nome(m), 14)} (unidade antes da dezena).</p>`], sol: R`<p>${de(nome(h), 15)} = ${h}; ${de(nome(m), 15)} = ${m}. São ${c}.</p>` }; } }),
      F.exercicio({ n: 6, nivel: "Físico", gerar: (p) => { const x = p ? { h: 2, m: 25 } : F.escolha(redondos), fr2 = p ? Z.nmRel(2, 25)[0] : F.escolha(Z.nmRel(x.h, x.m));
        return { enun: R`<p>Alguém diz: ${de(fr2, 21)} A hora está entre ${x.h} e ${x.h % 12 + 1}. Quantos minutos depois das ${x.h} são?</p>`, fig: cart(fr2, "quantos minutos?", null, fr2.length > 16 ? 30 : undefined), num: { v: x.m, tol: 0.001, un: "min" }, resp: String(x.m), py: PYM[x.m], dicas: [R`<p>${de("nach", 14)} = depois; ${de("vor", 14)} = antes; ${de("halb", 14)} = meia hora antes da hora dita; ${de("viertel", 14)} = um quarto de hora.</p>`, R`<p>Conta: ${PYM[x.m]}.</p>`], sol: R`<p>${x.m} minutos: são ${hm(x.h, x.m)}. Conta: ${PYM[x.m]}. ${/halb/.test(fr2) ? `${de("halb " + Z.nmH12(x.h + 1), 15)} é ${hm(x.h, 30)}: meia hora ANTES das ${x.h % 12 + 1}.` : ""}</p>` }; } }),
      F.exercicio({ n: 7, nivel: "Físico", gerar: (p) => { const dia = p ? true : Math.random() < 0.5, T = dia ? DIAS : MESES, i = p ? 3 : Math.floor(Math.random() * T.length), x = T[i], o = alt4(x.pt, [T[(i + 1) % T.length].pt, T[(i + T.length - 1) % T.length].pt, T[(i + 2) % T.length].pt], p, 5);
        return { enun: R`<p>Num calendário alemão aparece a abreviação ${de(x.abr, 22)} (${dia ? "dia da semana" : "mês"}). O que é?</p>`, fig: cart(x.abr, dia ? "dia da semana" : "mês"), alts: o.ops, certa: o.letra, resp: x.pt, dicas: [R`<p>${dia ? "Dias: duas letras." : "Meses: três letras."} A abreviação é o começo do nome${dia ? "" : " (menos em março)"}.</p>`, R`<p>O nome inteiro é ${de(x.w, 14)}.</p>`], sol: R`<p>${de(x.abr, 15)} = ${de(x.w, 16)} = ${x.pt}.</p>` }; } }),
      F.exercicio({ n: 8, nivel: "Máximo", gerar: (p) => { const h = p ? 16 : 13 + Math.floor(Math.random() * 11), m = p ? 35 : 5 * (1 + Math.floor(Math.random() * 11)), c = Z.nmH24(h, m);
        return { enun: R`<p>Escreva por extenso, no relógio de <b>24 horas</b>: ${hm(h, m)}.</p>`, fig: cart(hm(h, m), "hora + Uhr + minutos"), txt: { v: [c], teclado: "de", rot: "a hora" }, resp: c, dicas: [R`<p>Três palavras: a hora, ${de("Uhr", 14)}, os minutos.</p>`, R`<p>Hora: ${de(nome(h), 14)}. Minutos: ${de(nome(m), 14)}.</p>`], sol: R`<p>${de(c, 17)}. A fonte: o formato "(hora) Uhr (minutos)" é exclusivo do relógio de 24 horas.</p>` }; } }),
      F.exercicio({ n: 9, nivel: "Máximo", gerar: (p) => { const x = p ? { h: 2, m: 40 } : F.escolha(redondos), c = p ? Z.nmRel(2, 40)[0] : F.escolha(Z.nmRel(x.h, x.m)), ok = Z.nmRel(x.h, x.m), tr = c.replace(/ nach /, " # ").replace(/ vor /, " nach ").replace(/ # /, " vor "), cand = [tr, Z.nmRel(x.h % 12 + 1, x.m)[0], Z.nmRel((x.h + 10) % 12 + 1, x.m)[0], Z.nmRel(x.h, (x.m + 30) % 60 || 30)[0], Z.nmRel(x.h, 60 - x.m)[0], Z.nmRel(x.h, 15)[0], Z.nmRel(x.h, 45)[0]].filter((y) => y && !ok.includes(y)), o = alt4(c, cand, p, 6);
        return { enun: R`<p>São ${hm(x.h, x.m)} (ou ${hm(x.h + 12, x.m)}). Qual destas frases diz essa hora na forma relativa?</p>`, fig: F.fig(`<div style="display:flex;justify-content:center">${Z.nmRelogioSvg(x.h, x.m, 120)}</div>`, `O relógio marca ${hm(x.h, x.m)}.`), alts: o.ops.map(L), certa: o.letra, resp: c, dicas: [R`<p>Até 20 minutos conta-se DEPOIS (${de("nach", 14)}) da hora; de 40 em diante, ANTES (${de("vor", 14)}) da seguinte; perto da meia hora, em volta de ${de("halb", 14)} + a hora seguinte.</p>`, R`<p>A hora seguinte é ${de(Z.nmH12(x.h + 1), 14)}.</p>`], sol: R`<p>${de(c, 16)}. ${ok.length > 1 ? `Também vale ${de(ok.filter((y) => y !== c).join(" / "), 15)}.` : ""} Em 24 horas, de manhã: ${de(Z.nmH24(x.h, x.m), 15)}.</p>` }; } }),
      F.exercicio({ n: 10, nivel: "Máximo", gerar: (p) => { const i = p ? 9 : Math.floor(Math.random() * 12), x = MESES[i], lista = MESES.slice(0, i + 1).map((y) => y.w);
        return { enun: R`<p>Uma data está escrita como ${de(`3. ${x.abr} 2005`, 20)}. Na forma só de algarismos (dia.mês.ano), que número vai no lugar do mês?</p>`, fig: cart(`03.__.2005`, x.abr), num: { v: i + 1, tol: 0.001, un: "" }, resp: String(i + 1), py: `len(${JSON.stringify(lista)})`, dicas: [R`<p>${de(x.abr, 14)} abrevia ${de(x.w, 14)}.</p>`, R`<p>Conte os meses desde ${de("Januar", 14)}.</p>`], sol: R`<p>${de(x.w, 15)} (${x.pt}) ocupa essa posição no ano: ${de(Z.nmData(3, i + 1, 2005).longa, 16)}.</p>` }; } }),
      F.exercicio({ n: 11, nivel: "Máximo", gerar: (p) => { const it = p ? PI.find((x) => x.f.f === "Der CEO erklärte am Freitag seinen Rücktritt.") : F.escolha(PI), ops = ["am", "im", "um", "an"], k = ops.indexOf(it.antes);
        return { enun: R`<p>Frase da fonte, sem uma palavra: ${fm(it.f, 19, { lacuna: it.i, semCor: true })} Tradução do site: "${it.f.pt}" Que palavra falta?</p>`, fig: cart("____ " + it.mk.t, Z.NM_TIPO[it.mk.tipo]), alts: ops.map(L), certa: "ABCD"[k], resp: it.antes, dicas: [R`<p>O que vem depois da lacuna é ${Z.NM_PREP[it.antes]}.</p>`, R`<p>Nas frases das fontes: ${de("am", 14)} + dia, ${de("im", 14)} + mês, ${de("um", 14)} + hora.</p>`], sol: R`<p>${fm(it.f, 16)} ${de(it.antes, 15)} antes de ${Z.NM_PREP[it.antes]}.</p>` }; } }),
      F.exercicio({ n: 12, nivel: "Máximo", gerar: (p) => { const a = p ? 7 : 2 + Math.floor(Math.random() * 11), b = p ? 5 : 2 + Math.floor(Math.random() * 11);
        return { enun: R`<p>No molde do exemplo do dicionário ${lin("Sieben plus fünf macht zwölf.")}: quanto dá ${de(`${nome(a)} plus ${nome(b)}`, 20)}? Responda em algarismos.</p>`, fig: cart(`${nome(a)} plus ${nome(b)}`, "macht …", null, 28), num: { v: a + b, tol: 0.001, un: "" }, resp: String(a + b), py: `${a} + ${b}`, dicas: [R`<p>${de(nome(a), 14)} = ${a}.</p>`, R`<p>${de(nome(b), 14)} = ${b}; ${de("plus", 14)} = mais; ${de("macht", 14)} = dá.</p>`], sol: R`<p>A soma ${a} + ${b} dá ${de(nome(a + b), 16)}.${p ? "" : " A conta é montagem do site, no molde da frase do dicionário."}</p>` }; } }),
      F.exercicio({ n: 13, nivel: "Máximo", gerar: (p) => { const d = p ? 3 : 1 + Math.floor(Math.random() * 28), i = p ? 6 : Math.floor(Math.random() * 12), a = p ? 2005 : 1950 + Math.floor(Math.random() * 90), x = MESES[i], D2 = Z.nmData(d, i + 1, a);
        return { enun: R`<p>Escreva só com algarismos, na ordem que a fonte chama de tradicional (com pontos; dia e mês com dois algarismos, ano com quatro): ${de(`${d}. ${x.w} ${a}`, 20)}</p>`, fig: cart(`${d}. ${x.w} ${a}`, "dia.mês.ano", null, 30), txt: { v: [D2.longa, D2.longa + "."], rot: "a data" }, resp: D2.longa, dicas: [R`<p>${de(x.w, 14)} é o mês ${i + 1}.</p>`, R`<p>Formato do exemplo da fonte: 15.04.1974.</p>`], sol: R`<p>${de(D2.longa, 17)}. Forma curta, como no outro exemplo da fonte: ${de(D2.curta, 15)}.</p>` }; } }),
      F.exercicio({ n: 14, nivel: "Máximo", gerar: (p) => { const n = p ? 3 : F.escolha([2, 3, 4, 5, 6, 10, 12, 20, 100]), x = C(n), campo = p ? "adv" : F.escolha(["adv", "mult", "frac"]), per = { adv: `"${n} vezes" (quantas vezes algo acontece)`, mult: `"${n} vezes maior" (o múltiplo: duplo, triplo…)`, frac: `a fração "um sobre ${n}"` }, o = alt4(x[campo], [x.ord, x.adv, x.mult, x.frac], p, 7);
        return { enun: R`<p>Do numeral ${de(x.w, 19)} (${n}): qual destas palavras quer dizer ${per[campo]}?</p>`, fig: cart(x.w + " → ?", "da mesma caixa"), alts: o.ops.map(L), certa: o.letra, resp: x[campo], dicas: [R`<p>${de("mal", 14)} aparece no exemplo do dicionário ${lin("Null mal null ist null.")} (vezes).</p>`, R`<p>A fração é um substantivo: leva maiúscula e termina em ${de("-tel", 14)} ou ${de("-stel", 14)}.</p>`], sol: R`<p>${de(x[campo], 16)}. A caixa inteira: ordinal ${de(x.ord, 15)}, vezes ${de(x.adv, 15)}, múltiplo ${de(x.mult, 15)}, fração ${de(x.frac, 15)}.</p>` }; } }),
      F.exercicio({ n: 15, nivel: "Máximo", gerar: (p) => { const pool = K.card.filter((x) => x.n >= 1 && x.n <= 100).map((x) => x.n), ns = p ? [1, 3, 4, 7, 20] : Z.emb(pool, Math.random).slice(0, 5).sort((a, b) => a - b), fl = ns.map((n) => (Z.nmOrdRegra(n) === C(n).ord ? 1 : 0)), k = fl.filter(Boolean).length;
        return { enun: R`<p>A regra "cardinal + ${de("-te", 15)} até 19, + ${de("-ste", 15)} de 20 em diante" daria: ${ns.map((n) => `${n}: "${Z.nmOrdRegra(n)}"`).join("; ")}. O dicionário dá: ${ns.map((n) => de(C(n).ord, 15)).join(", ")}. Em quantos dos cinco a regra acerta?</p>`, fig: cart("regra × caixa", "cinco ordinais"), num: { v: k, tol: 0.001, un: "ordinais" }, resp: String(k), py: `len([x for x in ${JSON.stringify(fl)} if x == 1])`, dicas: [R`<p>Compare letra por letra.</p>`, R`<p>Os irregulares da caixa: ${pO.fora.map((f) => de(f.real, 14)).join(", ")}.</p>`], sol: R`<p>Acerta em ${k} dos cinco. Em todos os numerais de 0 a 1000 do site: ${pO.ok} de ${pO.n}; fogem ${fora(pO)}.</p>` }; } }),
      F.exercicio({ n: 16, nivel: "Máximo", gerar: (p) => { const d = p ? 30 : F.escolha([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20, 21, 22, 30]), i = p ? 3 : Math.floor(Math.random() * 12), x = C(d), fa = Z.nmDataFala(d, i + 1), o = alt4(x.ord, [x.w, x.adv, x.frac, x.mult], p, 8);
        return { enun: R`<p>${p ? "Frase do dicionário, sem a parte entre parênteses" : "No molde de uma frase do dicionário"}: ${de(fa.escrita, 20)} Como se lê o "${d}."?</p>`, fig: cart(`der ${d}. ${fa.mes.w}`, "como se lê o número?", null, 30), alts: o.ops.map(L), certa: o.letra, resp: x.ord, dicas: [R`<p>O ponto depois do número marca um ordinal.</p>`, R`<p>O cardinal é ${de(x.w, 14)}; o ordinal termina em ${de(d < 20 ? "-te" : "-ste", 14)}${[1, 3, 7, 8].includes(d) ? ", mas este é irregular" : ""}.</p>`], sol: R`<p>${de(fa.txt, 17)} O dicionário escreve ${lin("Es ist der 30. (dreißigste) April.")}${p ? "" : "; a frase daqui é montagem do site nesse molde"}.</p>` }; } }),
    ];

    const chefao = F.chefao({
      titulo: "Os números do tema, contados",
      enun: R`<p>Com os ${K.card.length} numerais do dicionário, as ${K.horas.length} linhas da tabela das horas e as ${K.frases.length} frases do tema: (a) quantos números de 13 a 19 e quantas dezenas a montagem ingênua (unidade + ${de("zehn", 15)}, unidade + ${de("-zig", 15)}) acerta, e quais fogem? (b) A regra de 21 a 99 refaz os compostos das fontes? E com ${de("eins", 15)} no lugar de ${de("ein", 15)}? (c) Em quantos numerais a regra do ordinal acerta? (d) E as de ${de("-mal", 15)}, ${de("-fach", 15)} e da fração? (e) Quantas linhas da tabela das horas as três regras do relógio refazem, e que formas só a fonte tem? (f) Quantas abreviações são o começo do nome? (g) Quantos dias e meses são masculinos? (h) Nas frases, que palavra vem antes do dia, do mês e da hora?</p>`,
      fig: cart("21 = ein + und + zwanzig", "oito contas", null, 28),
      dicas: [R`<p>(a) a (d): laboratório "Numerais, horas e datas: as contas do tema", dois primeiros botões.</p>`, R`<p>(e): terceiro botão.</p>`, R`<p>(f) a (h): os dois últimos.</p>`],
      sol: R`<p><b>(a)</b> De 13 a 19: ${pT.ok} de ${pT.n}; fogem ${fora(pT)}. Dezenas: ${pD.ok} de ${pD.n}; fogem ${fora(pD)}.</p>
        <p><b>(b)</b> Com ${de("ein", 14)}: ${pC.ok} de ${pC.n}. Com ${de("eins", 14)}: ${pC2.ok} de ${pC2.n} (erraria ${pC2.fora.map((f) => f.x).join(" e ")}).</p>
        <p><b>(c)</b> ${pO.ok} de ${pO.n}; fogem ${fora(pO)}.</p>
        <p><b>(d)</b> ${de("-mal", 14)}: ${pM.ok} de ${pM.n} (foge ${fora(pM)}). ${de("-fach", 14)}: ${pF.ok} de ${pF.n} (foge ${fora(pF)}). Fração: ${pFr.ok} de ${pFr.n}; fogem ${fora(pFr)}.</p>
        <p><b>(e)</b> 24 horas: ${pH.h24} de ${pH.n}. Relativa: ${pH.rel} de ${pH.n}. Absoluta: ${pH.abs[0]} de ${pH.abs[1]}. Só na fonte: ${pH.soFonte.map((x) => de(x, 14)).join(", ")} (variantes) e ${pH.h24Alt.map((x) => de(x, 14)).join(", ")} (24 horas sem Uhr).</p>
        <p><b>(f)</b> Dias: ${pAd.ok} de ${pAd.n}. Meses: ${pAm.ok} de ${pAm.n}; foge ${pAm.fora.map((f) => `${de(f.real, 14)} (${de(f.x, 14)})`).join(", ")}.</p>
        <p><b>(g)</b> ${pG.m} de ${pG.n}.</p>
        <p><b>(h)</b> Dia: ${de("am", 14)} em ${pP.d.am} de ${pP.d.n} trechos (nunca im nem um). Mês: ${de("im", 14)} em ${pP.ms.im} de ${pP.ms.n}. Hora: ${de("um", 14)} em ${pP.h.um} de ${pP.h.n}. Os outros trechos vêm sem preposição ou com outra (bis, von, auf, vor).</p>`,
    });

    return [
      F.secao("abertura", "Pergunta", R`<div class="abertura"><div class="det">Gramática alemã</div>
        <h2>Numerais, horas e datas</h2>
        <p>A Wikipedia traz uma tabela das horas faladas em alemão. Na linha das 14:30 está escrito ${de("halb drei", 20)}: "meio três". E na das 14:25, ${de("fünf vor halb drei", 20)}: "cinco antes de meio três". Enquanto isso, 21 se escreve ${de("einundzwanzig", 20)}: "um e vinte". Por que tudo parece dito de trás para a frente, e qual é a regra?</p>
        ${F.chute({ q: "Alguém marca um encontro para \"halb drei\". A que horas você chega?", ops: ["2:30", "3:30", "3:00", "2:15"], certa: 0, exp: "halb conta a metade do caminho PARA a hora dita: halb drei é meia hora antes das três, 2:30. A tabela da fonte põe \"halb drei\" na linha das 14:30, e o dicionário define halb como \"a half-hour before\"." })}</div>`),

      F.secao("laboratorio", "Laboratório: os numerais do dicionário", R`<p>Cada verbete de numeral do dicionário tem uma caixa com cinco formas. Passeie pelos quatro grupos e repare onde o ordinal não é "cardinal + -te".</p><div id="lab-nmtabela"></div>`),

      F.secao("nomes", "De 0 a 99: a unidade vem antes da dezena", R`
        <p>Os doze primeiros são palavras soltas, que só se decoram:</p>
        ${tabNum([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])}
        <p>A caixa de ${de("eins", 16)} avisa: antes de substantivo, a forma é ${de(K.ein, 16)} (é o artigo indefinido de ${F.ret("alemao/DG03")}). Exemplos dos verbetes: ${fm("Die Sitzung geht bis ein Uhr.", 16)} mas ${fm("Zwei ist größer als eins.", 16)}</p>
        <p><b>De 13 a 19 e as dezenas.</b> Dá vontade de montar "unidade + ${de("zehn", 15)}" e "unidade + ${de("-zig", 15)}". Medindo contra o dicionário:</p>
        ${tabDezenas}
        ${F.demo("Regra medida: as duas montagens ingênuas", R`<p><b>Com números primeiro.</b> ${de("vier", 15)} + ${de("zehn", 15)} = ${de("vierzehn", 15)}: certo. ${de("sechs", 15)} + ${de("zehn", 15)} daria "sechszehn"; o dicionário dá ${de("sechzehn", 15)}, sem o s.</p>
          <p><b>Medida.</b> De 13 a 19: <b>${pT.ok} de ${pT.n}</b>; fogem ${fora(pT)}. Dezenas: <b>${pD.ok} de ${pD.n}</b>; fogem ${fora(pD)}.</p>
          <p><b>O que fica.</b> ${de("sechs", 15)} perde o s e ${de("sieben", 15)} perde o -en nas duas séries; ${de("zwanzig", 15)} e ${de("dreißig", 15)} (com ß, e não z) são formas próprias. É pouco para chamar de regra: decore 16, 17, 20, 30, 60 e 70.</p>`)}
        <p><b>De 21 a 99.</b> A fonte: ${fonte("nm_unid")}</p>
        ${F.formula(R`\underbrace{\text{sieben}}_{\text{unidade}} \;+\; \text{und} \;+\; \underbrace{\text{vierzig}}_{\text{dezena}} \;\;\Rightarrow\;\; \text{siebenundvierzig} \;=\; 47`, "A unidade é dita antes da dezena, numa palavra só")}
        ${tabComp}
        ${F.demo("Regra medida: unidade + und + dezena", R`<p><b>Afirmação.</b> De 21 a 99 (fora as dezenas), o número é unidade + ${de("und", 15)} + dezena, com ${de("ein", 15)} quando a unidade é 1.</p>
          <p><b>Medida.</b> As fontes escrevem ${pC.n} compostos (as caixas de 21 e 22, os minutos da tabela das horas e a frase do rádio); a regra refaz <b>${pC.ok} de ${pC.n}</b>.</p>
          <p><b>A medida serve?</b> Trocando ${de("ein", 15)} por ${de("eins", 15)}, ela cai para ${pC2.ok} de ${pC2.n}: erra justamente ${pC2.fora.map((f) => de(f.real, 14)).join(" e ")}.</p>
          <p><b>O que a conta não diz.</b> São só ${pC.n} casos conferidos. Os outros números de 23 a 99 que o site escreve saem da mesma regra, e a tela avisa "montado pela regra".</p>`)}
        <div id="lab-nmmonta"></div>
        <p>Agora escrevendo:</p><div id="lab-nmescreve"></div>
        <p><b>Os grandes.</b> O dicionário dá ${de(C(100).w, 15)} (ou ${de(C(100).alt.join(", "), 15)}), ${de(C(1000).w, 15)} (ou ${de(C(1000).alt.join(", "), 15)}), e dois substantivos femininos: ${de("eine Million", 15)} e ${de("eine Milliarde", 15)}. Cuidado com o falso amigo: o verbete define ${de("Milliarde", 15)} como <q lang="en">${C(1000000000).en}</q>, ou seja, mil milhões (o nosso bilhão). Exemplo do dicionário: ${fm("Eichen können über tausend Jahre alt werden.", 16)} Como se escrevem por extenso os números de 101 em diante não está nas fontes baixadas, e o site não monta.</p>`),

      F.secao("derivados", "Ordinal, vezes, múltiplo e fração", R`
        <p>Da mesma caixa saem quatro famílias. Medindo "cardinal + terminação" contra o dicionário, de 0 a 1000:</p>
        <table class="tb"><thead><tr><th>forma</th><th>terminação</th><th>exemplo</th><th>a regra acerta</th><th>fogem</th></tr></thead><tbody>
          <tr><th>ordinal (o 4º)</th><td lang="de">-te até 19, -ste de 20 em diante</td><td lang="de">vierte, zwanzigste</td><td>${pO.ok} de ${pO.n}</td><td>${fora(pO)}</td></tr>
          <tr><th>quantas vezes</th><td lang="de">-mal</td><td lang="de">viermal</td><td>${pM.ok} de ${pM.n}</td><td>${fora(pM)}</td></tr>
          <tr><th>múltiplo</th><td lang="de">-fach</td><td lang="de">vierfach</td><td>${pF.ok} de ${pF.n}</td><td>${fora(pF)}</td></tr>
          <tr><th>fração</th><td lang="de">-tel até 19, -stel de 20 em diante</td><td lang="de">Viertel, Zwanzigstel</td><td>${pFr.ok} de ${pFr.n}</td><td>${fora(pFr)}</td></tr></tbody></table>
        ${F.formula(R`\text{vier} + \text{te} = \text{vierte} \qquad \text{zwanzig} + \text{ste} = \text{zwanzigste} \qquad \text{vier} + \text{tel} = \text{Viertel}`, "Ordinal e fração: até 19 sem s, de 20 em diante com s")}
        ${F.caixa("pegadinha", R`<p><b>Os que fogem são os que mais aparecem.</b> ${pO.fora.map((f) => `${f.x}: ${de(f.real, 15)}`).join("; ")}. E nas frações: ${pFr.fora.map((f) => `${f.x}: ${de(f.real, 15)}`).join("; ")}. Exemplos dos verbetes: ${fm("Das erste Getränk geht aufs Haus.", 16)} ${fm("jede zweite Woche", 16)} A fração é um substantivo (maiúscula): ${de("Viertel", 15)} é o mesmo "quarto" que aparece no relógio.</p>`)}
        <p>Nos exemplos, o ordinal muda de terminação como um adjetivo (${de("die zweite Aufgabe", 15)}, ${de("der dreißigste April", 15)}; ${F.ret("alemao/DG07")}). O site mostra a forma em -e, que é a da caixa.</p>`),

      F.secao("horas", "As horas: 24 horas, relativa e absoluta", R`
        <p>Duas palavras para "hora", pelo dicionário: ${de("die Uhr", 16)} é <q lang="en">${tempo("Uhr").en}</q> (a hora do relógio); ${de("die Stunde", 16)} é <q lang="en">${tempo("Stunde").en}</q> (a duração). Compare: ${fm("Es ist vier Uhr.", 16)} e ${fm("Der Film dauert drei Stunden.", 16)}</p>
        <p><b>Relógio de 24 horas.</b> ${fonte("nm_24")} Exemplos dos verbetes: ${fm("Es ist vier Uhr zwölf.", 16)} ${fm("Das Geschäft schließt um 18.00 Uhr.", 16)}</p>
        <p><b>Relógio de 12 horas.</b> ${fonte("nm_12")} ${fonte("nm_radio")}</p>
        <p>${fonte("nm_abs")} ${fonte("nm_rel")}</p>
        ${tabHoras}
        ${F.formula(R`\text{halb drei} \;=\; 3{:}00 - 30\ \text{min} \;=\; 2{:}30 \qquad\qquad \text{fünf vor halb drei} \;=\; 2{:}30 - 5\ \text{min} \;=\; 2{:}25`, "halb conta para a hora seguinte; perto da meia hora, conta-se a partir de halb")}
        ${F.demo("Regra medida: as três regras do relógio contra a tabela", R`<p><b>As regras do site.</b> (1) 24 horas = hora + ${de("Uhr", 15)} + minutos. (2) Relativa: até 20 minutos, minutos + ${de("nach", 15)} + a hora; de 40 em diante, o que falta + ${de("vor", 15)} + a hora seguinte; aos 25, 30 e 35 (e também aos 20 e 40), em volta de ${de("halb", 15)} + a hora seguinte; aos 15 e 45, ${de("viertel", 15)}. (3) Absoluta: ${de("viertel", 15)}, ${de("halb", 15)}, ${de("dreiviertel", 15)} + a hora seguinte.</p>
          <p><b>Medida.</b> Nas ${pH.n} linhas da tabela da fonte: 24 horas, <b>${pH.h24} de ${pH.n}</b>; relativa (toda forma do site está na linha), <b>${pH.rel} de ${pH.n}</b>; absoluta, <b>${pH.abs[0]} de ${pH.abs[1]}</b>.</p>
          <p><b>O que o site não monta.</b> A fonte escreve ${pH.formasFonte} formas relativas e o site, ${pH.formasSite}: ficam só na fonte ${pH.soFonte.map((x) => de(x, 14)).join(" e ")}, e a variante ${pH.h24Alt.map((x) => de(x, 14)).join(", ")} (24 horas sem Uhr).</p>
          <p><b>O que a conta não diz.</b> A tabela cobre uma hora só (14:00 a 15:00). As outras horas do laboratório são montagem com as mesmas regras.</p>`)}
        ${F.caixa("pegadinha", R`<p><b>halb drei NÃO é três e meia.</b> O dicionário define ${de("halb", 15)}, na hora, como <q lang="en">${tempo("halb").en}</q>. Exemplo dele: ${fm("Wir treffen uns um halb zwei.", 16)} (${fr("Wir treffen uns um halb zwei.").pt}). E mais: ${fonte("nm_excl")} Ou seja, não se mistura: ou ${de("vierzehn Uhr dreißig", 15)}, ou ${de("halb drei", 15)}. A fonte acrescenta: ${fonte("nm_omite")}</p>`)}
        <p><b>Quem fala como.</b> ${fonte("nm_regiao")} ${fonte("nm_meia")}</p>
        <p>Uma divergência de grafia, mostrada sem escolher: a tabela da Wikipedia escreve ${de("viertel nach zwei", 15)}, com minúscula; o exemplo do dicionário (verbete nach) escreve ${fm("Viertel nach sechs", 16)}, com maiúscula. E a própria Wikipedia cita as duas: "viertel/Viertel vor/auf drei".</p>
        <div id="lab-nmrelogio"></div>
        <p>Do som ao relógio:</p><div id="lab-nmhoraquiz"></div>`),

      F.secao("calendario", "Dias da semana e meses", R`
        <p>${fonte("nm_abrev")}</p>
        ${tabCal(DIAS, 2)}
        ${tabCal(MESES, 3)}
        <p>Contando: as abreviações dos dias são as 2 primeiras letras em <b>${pAd.ok} de ${pAd.n}</b>; as dos meses são as 3 primeiras em <b>${pAm.ok} de ${pAm.n}</b> (foge ${pAm.fora.map((f) => `${de(f.real, 14)}, de ${de(f.x, 14)}`).join(", ")}: o trema some). Os dias terminam em ${de("-tag", 15)} (de ${de("der Tag", 15)}, o dia) em ${pTg.tag} de ${pTg.n}; foge ${pTg.fora.map((x) => de(x, 14)).join(", ")}. E, no dicionário, os ${pG.n} são masculinos (${pG.m} de ${pG.n}). Sobre a semana: ${fonte("nm_semana")}</p>
        <div id="lab-nmcalendario"></div>
        <p><b>am, im, um.</b> Nas frases dos verbetes, a palavra que vem logo antes do dia, do mês e da hora:</p>
        ${tabPrep}
        <p>${de("am", 15)} e ${de("im", 15)} são as contrações de ${de("an dem", 15)} e ${de("in dem", 15)} (${F.ret("alemao/DG14")}); o dicionário chega a escrever ${lin("Wir treffen uns am (an dem) Dienstag.")} Isto é o que as frases mostram (${PI.length} trechos), não uma regra enunciada por uma fonte; e muitos trechos vêm sem preposição: ${fm("Es ist Freitag.", 15)} ${fm("Ich war von Montag bis Freitag krank.", 15)}</p>
        <div id="lab-nmprep"></div>
        <p><b>Palavras de tempo</b>, com a definição do dicionário:</p>
        ${tabTempo}
        <p>${fm("Heute ist Montag", 16)} ${fm("Meine Schwester kommt morgen.", 16)} ${fm("Gestern habe ich zwei Euro gefunden.", 16)}</p>`),

      F.secao("datas", "A data", R`
        <p>${fonte("nm_data")} ${fonte("nm_ano2")}</p>
        <p>${fonte("nm_iso")} ${fonte("nm_volta")}</p>
        <p>${fonte("nm_ext")} O exemplo da própria fonte é "31. Dezember 1991": o ponto depois do 31 faz dele um ordinal. O dicionário mostra como se lê: ${fm("Es ist der 30. (dreißigste) April.", 18)}</p>
        <div id="lab-nmdata"></div>
        ${F.caixa("fisico", R`<p>Num caderno de laboratório, data e hora são dados: têm de ser lidos sem dúvida por outra pessoa. O relógio de 24 horas não precisa de "da manhã" ou "da tarde" (${de("halb drei", 15)} serve para 2:30 e para 14:30). E a ordem ano-mês-dia, que a fonte diz ter entrado na norma alemã, tem uma propriedade que as outras não têm: ordenar as datas como texto já as ordena no tempo. Ao ler um horário de trem ou o rótulo de um experimento em alemão, espere 24 horas e pontos na data; ao ouvir alguém, espere ${de("halb", 15)} e ${de("viertel", 15)}.</p>`, "Pense como físico")}
        ${F.caixa("olimpiada", R`<p>Em enunciado, os números vêm quase sempre em algarismos. O que costuma exigir leitura são as palavras em volta deles: ${de("-mal", 15)} (vezes: ${de("dreimal", 15)}), ${de("-fach", 15)} (múltiplo: ${de("dreifach", 15)}), as frações (${de("Hälfte", 15)}, ${de("Drittel", 15)}, ${de("Viertel", 15)}), ${de("halb", 15)}, e os ordinais com ponto (o dicionário escreve ${lin("am Morgen des 6. Dezember 2000")}, "na manhã de 6 de dezembro de 2000"). Tática: ao ver um número seguido de ponto no meio da frase, leia como ordinal antes de achar que a frase acabou.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>A forma ano-mês-dia (1991-12-31) que a fonte cita é a da norma ISO 8601. Sobre onde ela aparece, a fonte: ${fonte("nm_ti")} E sobre as semanas numeradas: ${fonte("nm_kw")} Vale conhecer as duas coisas ao ler documentação técnica alemã.</p>`, "Ponte para a universidade")}`),

      F.secao("frases", "Nas frases das fontes", R`
        <p>As ${K.frases.length} frases do tema são exemplos dos verbetes. Em cada uma, o gerador conferiu o que está marcado: o número contra a caixa do numeral, a hora contra as regras do relógio, o dia e o mês contra as listas.</p>
        <div id="lab-nmfrase"></div>
        <p>Algumas contas, como o dicionário as escreve: ${fm("Sieben plus fünf macht zwölf.", 16)} ${fm("Null mal null ist null.", 16)} ${fm("fünf hoch vier", 16)} (${fr("fünf hoch vier").pt}).</p>
        <p>E todas as medidas do tema, num lugar só:</p><div id="lab-nmregra"></div>`),

      F.secao("mapa", "Mapa mental do tema", R`${F.fig(mapa, "Numerais, horas e datas: os nomes de 0 a 99, os ordinais, as horas, as palavras am, im e um, e a data.")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("desafios", "Exercícios", exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-nmtabela"); e.outerHTML = F.lab("Os numerais do dicionário: cardinal, ordinal, vezes, múltiplo e fração", "lab-nmtabela"); SIM.deNmTabela(document.getElementById("lab-nmtabela"), F);
    e = document.getElementById("lab-nmmonta"); e.outerHTML = F.lab("Monte o número: unidade + und + dezena", "lab-nmmonta"); SIM.deNmMonta(document.getElementById("lab-nmmonta"), F);
    e = document.getElementById("lab-nmescreve"); e.outerHTML = F.lab("Escreva o número por extenso", "lab-nmescreve"); SIM.deNmEscreve(document.getElementById("lab-nmescreve"), F);
    e = document.getElementById("lab-nmrelogio"); e.outerHTML = F.lab("O relógio alemão: 24 horas, relativa e absoluta", "lab-nmrelogio"); SIM.deNmRelogio(document.getElementById("lab-nmrelogio"), F);
    e = document.getElementById("lab-nmhoraquiz"); e.outerHTML = F.lab("Que horas são? Da frase ao relógio", "lab-nmhoraquiz"); SIM.deNmHoraQuiz(document.getElementById("lab-nmhoraquiz"), F);
    e = document.getElementById("lab-nmcalendario"); e.outerHTML = F.lab("Dias da semana e meses: nome, abreviação e gênero", "lab-nmcalendario"); SIM.deNmCalendario(document.getElementById("lab-nmcalendario"), F);
    e = document.getElementById("lab-nmprep"); e.outerHTML = F.lab("am, im ou um? A palavra antes do dia, do mês e da hora", "lab-nmprep"); SIM.deNmPrep(document.getElementById("lab-nmprep"), F);
    e = document.getElementById("lab-nmdata"); e.outerHTML = F.lab("A data em alemão: algarismos, abreviação e ordinal", "lab-nmdata"); SIM.deNmData(document.getElementById("lab-nmdata"), F);
    e = document.getElementById("lab-nmfrase"); e.outerHTML = F.lab("Frases das fontes: números, horas, dias e meses marcados", "lab-nmfrase"); SIM.deNmFrase(document.getElementById("lab-nmfrase"), F);
    e = document.getElementById("lab-nmregra"); e.outerHTML = F.lab("Numerais, horas e datas: as contas do tema", "lab-nmregra"); SIM.deNmRegra(document.getElementById("lab-nmregra"), F);
  },
});
