/* Russo · capítulo dos números de 1 a 100 (aba "Números", #/russo-numeros; pedido do autor, 23/12/2026).
   A tela é o motor comum (assets/numeros-motor.js, window.NUMMOTOR). Aqui fica só o que é do russo, e nada é escrito de memória:
     - de 1 a 20, as dezenas e o 100: palavra e acento do verbete do Wiktionary (SIM.RU.NUM, do RG16);
     - de 21 a 99: montados pelo site com a regra do RG16 (SIM.ruNumNome: as palavras em fila, sem "e"), que é comparada
       com os exemplos das fontes (SIM.ruPlacarNum().nome, calculado na hora e mostrado na tela);
     - as terminações destacadas nos cartões (11 a 19, dezenas) são o pedaço comum das próprias palavras da fonte, achado
       pela conta (fim comum mais comprido), e a "regra ingênua" de 11 a 19 e das dezenas é a do RG16 (SIM.ruFormaRegra),
       medida contra o dicionário: o que foge aparece com a marca "foge";
     - as formas de feminino e neutro do 1 e do 2 são as do verbete (campos f e nt).
   Este arquivo não traz palavra russa nenhuma escrita à mão. Voz: a russa do navegador (SIM.ruFala); sem ela, aviso. */
(function () {
  "use strict";
  const AC = "\u0301";
  const R = () => SIM.RU, N = (n) => R().NUM.find((x) => x.n === n);
  const sem = (s) => String(s).split(AC).join("");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const base = (n) => n <= 20 || (n % 10 === 0 && n <= 100);
  /* fim comum mais comprido (sem acento) de um grupo de palavras da fonte */
  const fimComum = (ns) => { const ws = ns.map((n) => sem(N(n).w)); let f = ws[0]; ws.forEach((w) => { while (f && !w.endsWith(f)) f = f.slice(1); }); return f; };
  let FIM = null;
  const fins = () => { if (!FIM) FIM = { teen: fimComum([11, 13, 15, 16, 17, 18, 19]), dz1: fimComum([20, 30]), dz2: fimComum([50, 60, 70, 80]) }; return FIM; };
  const fimDe = (n) => { const f = fins(); return n >= 11 && n <= 19 ? f.teen : n === 20 || n === 30 ? f.dz1 : n >= 50 && n <= 80 && n % 10 === 0 ? f.dz2 : ""; };
  /* destaca as últimas k letras (contando só as letras, o acento vai junto com a letra dele) */
  const realca = (ac, k) => { if (!k) return esc(ac); const cs = [...ac]; let letras = 0, i = cs.length; while (i > 0 && letras < k) { i--; if (cs[i] !== AC) letras++; } return esc(cs.slice(0, i).join("")) + `<span class="nm-hl">${esc(cs.slice(i).join(""))}</span>`; };
  const nome = (n, g) => SIM.ruNumNome(n, g || "m");
  const placar = () => SIM.ruPlacarNum();
  const linhaRegra = (ns) => { let ok = 0; const linhas = ns.map((n) => { const r = SIM.ruFormaRegra(n), d = N(n).ac, b = r === sem(d); if (b) ok++; return `<tr><td><b>${n}</b></td><td>${esc(r)}</td><td>${esc(d)}</td><td class="${b ? "nm-ok" : "nm-no"}">${b ? "✓" : "✗ foge"}</td></tr>`; });
    return { ok, n: ns.length, tab: `<table><tr><th></th><th>regra ingênua</th><th>dicionário</th><th></th></tr>${linhas.join("")}</table>`, fogem: ns.filter((n) => SIM.ruFormaRegra(n) !== sem(N(n).ac)) }; };

  const L = {
    pre: "rus", global: "RUNUM", nome: "russo", lang: "ru", cor: "--mR",
    titulo: "Números de 1 a 100 em russo",
    subtitulo: "Dez tijolos, um jeito de fazer de 11 a 19, as dezenas, e depois é só juntar. Clique em tudo: cada número fala.",
    pronto: () => !!(window.SIM && SIM.RU && SIM.RU.NUM && SIM.ruNumNome && SIM.ruFormaRegra && SIM.ruPlacarNum),
    flutua: ["1", "7", "10", "21", "33", "40", "47", "58", "64", "72", "85", "90", "99", "100"],
    palavra: (n) => { const ac = nome(n), u = n % 10, r = n % 100, ac2 = [ac];
      if (n <= 100 && (u === 1 || u === 2) && !(r >= 11 && r <= 19)) { ac2.push(nome(n, "f")); if (u === 1) ac2.push(nome(n, "n")); }
      return { html: esc(ac), sub: "", voz: ac, txt: sem(ac), aceita: [...new Set(ac2)] }; },
    realce: (n) => realca(N(n).ac, fimDe(n).length),
    foge: (n) => (n >= 11 && n <= 19 || (n % 10 === 0 && n >= 20 && n <= 90)) && SIM.ruFormaRegra(n) !== sem(N(n).ac),
    blocos: (n) => { if (base(n)) return [{ v: n, html: esc(N(n).ac) }]; const d = Math.floor(n / 10) * 10, u = n % 10; return [{ v: d, html: esc(N(d).ac) }, { op: "+" }, { v: u, html: esc(N(u).ac) }]; },
    deTxt: (n) => base(n) ? "Palavra e acento do dicionário (verbete do Wiktionary)." : `Montado pelo site: as duas palavras da fonte em fila, sem “e”. A regra acerta ${placar().nome.ok} de ${placar().nome.n} exemplos das fontes.`,
    extra: (n) => { const u = n % 10, r = n % 100; if (!((u === 1 || u === 2) && !(r >= 11 && r <= 19))) return "";
      return `Com palavra feminina: <b>${esc(nome(n, "f"))}</b>${u === 1 ? `; com palavra neutra: <b>${esc(nome(n, "n"))}</b>` : ""}. (Formas do verbete; quando o 1 e o 2 estão no fim, eles concordam com o gênero da palavra contada.)`; },
    fala: (t) => SIM.ruFala(t), temVoz: () => !!(SIM.ruVoz && SIM.ruVoz()),
    avisoSemVoz: "Este navegador não tem voz russa instalada: sem áudio aqui. O site não traz gravações; ele usa a voz do sistema.",
    subNoTreino: false,
    escrever: { pede: "Escreva este número por extenso, em russo (o acento não precisa).", ph: "em cirílico",
      norm: (s) => String(s || "").normalize("NFD").replace(/\u0301/g, "").normalize("NFC").toLowerCase().replace(/[-\s]+/g, " ").trim(),
      teclado: { html: (F) => F.tecladoRu(), liga: (box, inp, F) => F.ligaTecladoRu(box, inp) } },
    creditos: "Palavras e acentos: Wiktionary em inglês (CC BY-SA 4.0). Regra dos números compostos: Wikipedia em inglês, “Russian declension” (CC BY-SA 4.0), medida na tela. Montagens e textos em português: do site.",
    textos: {
      tijolos: `<p>Tudo começa aqui: <b>de 1 a 10</b>, dez palavras para decorar. Clique em cada cartão para ouvir e ver a ficha. Essas são as peças com que o russo monta os outros números até 100.</p>`,
      teen: `<p>De <b>11 a 19</b>, o russo usa a unidade e um mesmo final, destacado em cada cartão (é o pedaço que as palavras da fonte têm em comum). Mas nem tudo segue o molde: o quadro mostra a regra “ingênua” comparada com o dicionário.</p>`,
      dezenas: `<p>As <b>dezenas</b>: 20 e 30 têm um final, de 50 a 80 têm outro, e 40, 90 e 100 são palavras à parte. Os cartões marcados com “foge” são os que a regra ingênua erra.</p>`,
      juntar: `<p>De <b>21 a 99</b>, nada de novo para decorar: é a dezena e a unidade, uma depois da outra, sem “e” no meio. Escolha a dezena e a unidade e veja o número se montar.</p>`,
      tabuleiro: `<p>O <b>tabuleiro de 1 a 100</b>. Clique em qualquer número para ouvir e ver como ele se monta. A cor fica mais forte a cada dezena.</p>`,
      treino: `<p>Hora de treinar. Quatro modos e o <b>chefão</b>: 10 acertos seguidos, misturando os modos, de 1 a 100. Errou, volta ao zero. O placar é só desta sessão.</p>`,
    },
    regras: {
      teen: () => { const x = linhaRegra([11, 12, 13, 14, 15, 16, 17, 18, 19]); return `<b>Regra ingênua do site:</b> a unidade (sem o sinal mole do fim) + <span class="nm-hl">${esc(fins().teen)}</span>. Ela acerta <b>${x.ok} de ${x.n}</b>; fogem ${x.fogem.join(" e ")}, que mudam um pouco o começo. ${x.tab}`; },
      dezenas: () => { const x = linhaRegra([20, 30, 40, 50, 60, 70, 80, 90]); return `<b>Regra ingênua do site:</b> 20 e 30 = unidade + <span class="nm-hl">${esc(fins().dz1)}</span>; de 50 a 80 = unidade + <span class="nm-hl">${esc(fins().dz2)}</span>. Ela acerta <b>${x.ok} de ${x.n}</b>; fogem ${x.fogem.join(" e ")}, palavras próprias. O 100 é <b>${esc(N(100).ac)}</b>. ${x.tab}`; },
      juntar: () => { const p = placar().nome; return `<b>A regra dos compostos</b> (Wikipedia, “Russian declension”): as palavras vão em fila, da maior para a menor, sem conjunção. O site compara essa regra com os exemplos de número das fontes: acerta <b>${p.ok} de ${p.n}</b>. Os números de 21 a 99 desta página saem dela; os de 1 a 20, as dezenas e o 100 vêm direto do dicionário.`; },
    },
  };
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.numerosRu = window.NUMMOTOR(L);
  SIM.ruNumCap = L;
})();
