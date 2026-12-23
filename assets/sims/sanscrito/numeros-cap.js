/* Sânscrito · capítulo dos números de 1 a 100 (aba "Números", #/sanscrito-numeros; pedido do autor, 23/12/2026).
   A tela é o motor comum (assets/numeros-motor.js, window.NUMMOTOR). Nada é escrito de memória:
     - TODOS os números de 1 a 100 (e as formas a mais de alguns, como as três do 19) vêm do "Module:number list/data/sa"
       do Wiktionary em inglês, a tabela que monta a caixa de números de cada verbete (SIM.SAN, gerado por
       tools/sanscrito/gera-numeros.py, que confere o algarismo devanágari de cada número). As formas são de TEMA, como a
       fonte escreve; a forma declinada muda com o caso (SG14);
     - a leitura em IAST embaixo é do transliterador medido do site (SIM.sa.iast);
     - a tela cruza, na hora, a tabela do Wiktionary com a da Wikipedia que o SG14 já usava (SIM.SA.NUM) e mostra onde
       as duas divergem (82, 83), sem escolher; o treino aceita as duas;
     - a "regra ingênua" (unidade + dezena, só coladas) é do site e é medida na tela, número por número;
     - o pedaço da unidade dentro de um composto (dvā- em dvāviṃśati) é achado pela conta: o que sobra quando se tira a
       dezena do fim. Quando a dezena não aparece inteira no fim (as vogais se fundem: 80), o site não corta.
   A fonte não explica a diferença entre as três formas do 19, do 29…: a tela mostra as três e não explica.
   Voz: só uma voz de sânscrito do navegador (língua "sa"), que quase nenhum tem; sem ela, aviso. */
(function () {
  "use strict";
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S = () => SIM.SAN.nums;
  const fs = (n) => S()[n - 1].f;
  const w = (n) => fs(n)[0];
  const I = (t) => { try { return SIM.sa.iast(t); } catch (e) { return ""; } };
  const dv = (t) => `<span class="nm-dv" lang="sa">${esc(t)}</span>`;
  const base = (n) => n <= 20 || n % 10 === 0;
  /* Wikipedia (SG14): forma sem o acento das vogais e sem o -m final do nominativo de 11 a 19 */
  const limpa = (s) => String(s).normalize("NFD").replace(/([aeiouAEIOU\u0304]|r\u0323)[\u0301\u0300]/g, "$1").normalize("NFC").replace(/m$/, "").replace(/^\(d\)/, "");
  const wpDe = (n) => { const N = SIM.SA.NUM; if (!N) return null;
    if (n <= 10) { const c = N.card.find((x) => x.n === n); return c ? c.temas : null; }
    const x = [...N.onze, ...N.dezenas, ...N.juntos].find((y) => y.n === n); return x ? [limpa(x.forma)] : null; };
  let CRUZ = null;
  const cruz = () => { if (CRUZ) return CRUZ; const r = { ok: 0, n: 0, dif: [] };
    for (let n = 1; n <= 100; n++) { const wp = wpDe(n); if (!wp) continue; r.n++; const ls = fs(n).map(I); if (wp.some((x) => ls.includes(x))) r.ok++; else r.dif.push({ n, wp: wp[0] }); }
    return (CRUZ = r); };
  const difDe = (n) => cruz().dif.find((x) => x.n === n) || null;
  /* fim comum das próprias palavras da fonte, letra por letra do devanágari */
  const fimComum = (ns) => { let f = w(ns[0]); ns.forEach((n) => { while (f && !w(n).endsWith(f)) f = f.slice(1); }); return f; };
  let FT = null; const fimTeen = () => FT || (FT = fimComum([11, 12, 13, 14, 15, 16, 17, 18, 19]));
  const realca = (t, k) => k ? esc(t.slice(0, t.length - k)) + `<span class="nm-hl">${esc(t.slice(t.length - k))}</span>` : esc(t);
  /* o pedaço da unidade num composto: o que sobra tirando a dezena inteira do fim (ou null) */
  const pedaco = (n) => { const d = w(n - (n % 10)), x = w(n); return x.endsWith(d) && x.length > d.length ? x.slice(0, x.length - d.length) : null; };
  const ingenua = (n) => w(n % 10) + w(n - (n % 10));
  const naive = (a, b) => { let ok = 0; const fogem = []; for (let n = a; n <= b; n++) { if (n % 10 === 0) continue; const r = n < 20 ? w(n - 10) + w(10) : ingenua(n); if (fs(n).includes(r)) ok++; else fogem.push(n); } return { ok, n: ok + fogem.length, fogem }; };
  const norm = (s) => { const f = SIM.saConvNorm || ((t) => String(t || "").toLowerCase()); return f(String(s || "")); };
  const vozSa = () => { try { return (window.speechSynthesis ? speechSynthesis.getVoices() : []).find((v) => /^sa(\b|[-_])/i.test(v.lang || "")) || null; } catch (e) { return null; } };
  const fala = (t) => { const v = vozSa(); if (!v) return false; try { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; } catch (e) { return false; } };

  const L = {
    pre: "san", global: "SANUM", nome: "sânscrito", lang: "sa", cor: "--mSA",
    titulo: "Números de 1 a 100 em sânscrito",
    subtitulo: "Dez palavras de base e uma ideia: juntar unidade e dezena numa palavra só. No caminho, as letras se fundem. Cada número vem em devanágari, com a leitura em IAST embaixo.",
    pronto: () => !!(window.SIM && SIM.SAN && SIM.sa && SIM.sa.iast),
    get flutua() { return [1, 3, 7, 11, 12, 21, 30, 47, 58, 64, 77, 90, 99, 100].map((n) => S()[n - 1].alg); },
    palavra: (n) => { const ac = [...fs(n), ...fs(n).map(I)]; const d = difDe(n); if (d) ac.push(d.wp);
      return { html: dv(w(n)), sub: esc(I(w(n))), voz: w(n), txt: I(w(n)), aceita: [...new Set(ac)] }; },
    opHtml: (n) => `${dv(w(n))}<small style="display:block;opacity:.75;font-size:.8em">${esc(I(w(n)))}</small>`,
    realce: (n) => n >= 11 && n <= 19 ? realca(w(n), w(n).endsWith(w(10)) ? w(10).length : fimTeen().length) : esc(w(n)),
    foge: (n) => n >= 11 && n <= 19 && !fs(n).includes(w(n - 10) + w(10)),
    blocos: (n) => { if (base(n)) return [{ v: n, html: dv(w(n)), sub: esc(I(w(n))) }];
      const u = n % 10, d = n - u, p = pedaco(n);
      return [{ v: u, html: dv(p || w(u)), sub: p && p !== w(u) ? `de ${esc(I(w(u)))}` : esc(I(p || w(u))) }, { op: "+" }, { v: d, html: dv(w(d)), sub: esc(I(w(d))) }]; },
    deTxt: () => "Forma da tabela de números do Wiktionary (a mesma da caixa de cada verbete), em tema; leitura em IAST pelo transliterador do site.",
    extra: (n) => { const h = [`Algarismo devanágari: <b class="nm-dv">${esc(S()[n - 1].alg)}</b>.`];
      if (fs(n).length > 1) h.push(`A fonte dá também ${fs(n).slice(1).map((x) => `<b>${dv(x)}</b> (${esc(I(x))})`).join(" e ")}. Ela não explica a diferença, e o site também não.`);
      const d = difDe(n); if (d) h.push(`A Wikipedia (tabela do SG14) escreve <b>${esc(d.wp)}</b>: as duas fontes divergem, e o treino aceita as duas.`);
      if (!base(n)) { const p = pedaco(n); h.push(p ? `Dentro do composto, a unidade aparece como <b>${dv(p)}</b> (${esc(I(p))}): é o que sobra tirando a dezena do fim.` : `Aqui a dezena não aparece inteira no fim: as letras se fundem na junção, e o site não corta.`); }
      return h.join(" "); },
    fala, temVoz: () => !!vozSa(),
    avisoSemVoz: "Este navegador não tem voz de sânscrito (quase nenhum tem): sem áudio aqui. O site nunca lê sânscrito com voz de outra língua. A leitura em IAST está embaixo de cada número.",
    subNoTreino: true,
    escrever: { pede: "Escreva este número em sânscrito: em devanágari, em IAST ou em letras simples (sem os sinais).", get ph() { return "ex.: " + I(w(7)); }, norm,
      teclado: { html: () => `<div class="nm-tecsa"></div>`, liga: (box, inp) => { if (SIM.sa && SIM.sa.teclado) SIM.sa.teclado(inp, box.querySelector(".nm-tecsa")); } },
      aoDigitar: (v, box) => { v = String(v || "").trim(); if (!v) { box.textContent = ""; return; } try { box.textContent = /[\u0900-\u097f]/.test(v) ? "em IAST: " + I(v) : SIM.sa && SIM.sa.deva ? "em devanágari (lendo como IAST): " + SIM.sa.deva(v) : ""; } catch (e) { box.textContent = ""; } } },
    creditos: "Números: “Module:number list/data/sa” do Wiktionary em inglês (CC BY-SA 4.0), cruzado com a tabela de “Sanskrit nominals” da Wikipedia em inglês (CC BY-SA 4.0). Leitura em IAST, medidas e textos em português: do site.",
    textos: {
      tijolos: `<p>De <b>1 a 10</b>: as dez palavras de base, em devanágari, com a leitura embaixo. São formas de <b>tema</b>, como a fonte escreve: na frase, elas mudam com o caso (tema SG14). Clique em cada cartão para ver a ficha.</p>`,
      get teen() { return `<p>De <b>11 a 19</b>, quase sempre é a unidade + <span class="nm-hl">${dv(w(10))}</span> (${esc(I(w(10)))}, dez). Só o 16 não termina em ${dv(w(10))} inteiro: lá o fim comum é ${dv(fimTeen())}. Mas a unidade muitas vezes muda ao entrar: o quadro mostra onde.</p>`; },
      get juntar() { const x = naive(21, 99); return `<p>De <b>21 a 99</b>: unidade + dezena, numa palavra só. Na junção, a unidade às vezes muda (o 2 vira ${dv(pedaco(22))}, ${esc(I(pedaco(22)))}) e as letras se fundem. Colando sem mudar nada, o site acerta <b>${x.ok} de ${x.n}</b> números. Escolha a dezena e a unidade e veja.</p>`; },
      tabuleiro: `<p>O <b>tabuleiro de 1 a 100</b>. Clique em qualquer número para ver a forma, a leitura, o algarismo devanágari e as outras formas que a fonte dá. A cor fica mais forte a cada dezena.</p>`,
      treino: `<p>Hora de treinar. Os modos e o <b>chefão</b>: 10 acertos seguidos, misturando os modos, de 1 a 100. Errou, volta ao zero. Para escrever, vale devanágari, IAST ou letras simples (sh no lugar de ś). O placar é só desta sessão.</p>`,
    },
    regras: {
      teen: () => { const x = naive(11, 19); return `<b>Regra ingênua do site:</b> unidade + ${dv(w(10))}, só coladas. Ela acerta <b>${x.ok} de ${x.n}</b>; fogem ${x.fogem.join(", ")}, em que a unidade muda ao entrar (${x.fogem.map((n) => `${n}: ${esc(I(w(n)))}`).join("; ")}).`; },
      dezenas: () => { const c = cruz(); return `<b>Duas fontes, cruzadas na hora:</b> a tabela do Wiktionary e a da Wikipedia (usada no SG14) batem em <b>${c.ok} de ${c.n}</b> números que as duas trazem. ${c.dif.length ? `Divergem: ${c.dif.map((d) => `${d.n} (Wiktionary ${esc(I(w(d.n)))}, Wikipedia ${esc(d.wp)})`).join("; ")}.` : ""}`; },
      juntar: () => { const x = naive(21, 99); const comPed = []; for (let n = 21; n < 100; n++) if (n % 10 && pedaco(n)) comPed.push(n);
        return `<b>Medida:</b> “unidade + dezena, só coladas” acerta <b>${x.ok} de ${x.n}</b>. Nos outros, a unidade muda ou as letras se fundem. Em <b>${comPed.length}</b> números a dezena aparece inteira no fim, e o site mostra o pedaço da unidade; nos outros (como os 80), a junção funde as letras e o site não corta. As regras dessas junções são o sandhi (SG02 e SG03).`; },
    },
  };
  Object.defineProperty(L.textos, "dezenas", { get() { return `<p>As <b>dezenas</b> são palavras próprias, e não “unidade + dez”: ${[20, 30, 40].map((n) => `${dv(w(n))} (${esc(I(w(n)))})`).join(", ")}… E o 100 é ${dv(w(100))} (${esc(I(w(100)))}).</p>`; }, enumerable: true });
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.numerosSa = window.NUMMOTOR(L);
  SIM.saNumCap = L;
})();
