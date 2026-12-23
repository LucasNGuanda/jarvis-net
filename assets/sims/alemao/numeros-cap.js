/* Alemão · capítulo dos números de 1 a 100 (aba "Números", #/alemao-numeros; pedido do autor, 23/12/2026: "faz alemão e sânscrito").
   A tela é o motor comum (assets/numeros-motor.js, window.NUMMOTOR). Aqui fica só o que é do alemão, e nada é escrito de memória:
     - de 1 a 20, as dezenas e o 100: a palavra da caixa "German numbers" do verbete do Wiktionary (SIM.DE.NUMS.card, do DG21);
     - de 21 a 99: a regra do DG21 (SIM.de.nmNome: unidade + "und" + dezena, com ein no lugar de eins), medida na tela
       contra os compostos que as fontes escrevem (SIM.de.placarNmComp);
     - o pedaço destacado nos cartões (zehn, zig, ßig) é o fim comum das próprias palavras da fonte, achado pela conta;
       a "regra ingênua" de 13 a 19 e das dezenas é a do DG21 (nmTeenRegra, nmDezRegra) e o que ela erra leva a marca "foge";
     - "as unidades vêm antes das dezenas" é o que diz a Wikipedia "German grammar" (nota nm_unid, citada em inglês na tela).
   Este arquivo não traz palavra alemã nenhuma escrita à mão. Voz: a alemã do navegador (SIM.deFala); sem ela, aviso. */
(function () {
  "use strict";
  const Z = () => SIM.de, N = () => SIM.DE.NUMS;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const card = (n) => Z().nmDe(n);
  const base = (n) => n <= 20 || n % 10 === 0;
  const nome = (n) => n === 100 ? card(100).w : Z().nmNome(n);
  const fimComum = (ns) => { const ws = ns.map((n) => card(n).w); let f = ws[0]; ws.forEach((w) => { while (f && !w.endsWith(f)) f = f.slice(1); }); return f; };
  let FIM = null;
  const fins = () => { if (!FIM) FIM = { teen: fimComum([13, 14, 15, 16, 17, 18, 19]), dz: fimComum([20, 40, 50, 60, 70, 80, 90]) }; return FIM; };
  /* o fim de uma dezena: o comum das outras ou, se ela não termina nele, o que sobra depois da unidade (30) */
  const fimDz = (n) => { const w = card(n).w, u = card(n / 10).w; return w.endsWith(fins().dz) ? fins().dz : w.startsWith(u) ? w.slice(u.length) : ""; };
  const fimDe = (n) => { const f = fins(); if (n >= 13 && n <= 19) return f.teen; if (n % 10 === 0 && n >= 20 && n <= 90) return fimDz(n); return ""; };
  const realca = (w, k) => k ? esc(w.slice(0, w.length - k)) + `<span class="nm-hl">${esc(w.slice(w.length - k))}</span>` : esc(w);
  const ok = (r, w) => r === w;
  const linhas = (ns, regra) => { let a = 0; const t = ns.map((n) => { const r = regra(n), d = card(n).w, b = ok(r, d); if (b) a++; return `<tr><td><b>${n}</b></td><td>${esc(r)}</td><td>${esc(d)}</td><td class="${b ? "nm-ok" : "nm-no"}">${b ? "✓" : "✗ foge"}</td></tr>`; });
    return { ok: a, n: ns.length, fogem: ns.filter((n) => !ok(regra(n), card(n).w)), tab: `<table><tr><th></th><th>regra ingênua</th><th>dicionário</th><th></th></tr>${t.join("")}</table>` }; };
  const nota = (k) => { const x = (SIM.DE.NOTAS || {})[k]; return x ? `<span style="color:var(--ink3)">(Wikipedia: “${esc(String(x.en || x).slice(0, 170))}…”)</span>` : ""; };
  const norm = (s) => { const f = SIM.deConvNorm || ((t) => String(t || "").toLowerCase()); return f(String(s || "").replace(/-/g, " ")).replace(/\s+/g, ""); };

  const L = {
    pre: "ale", global: "DENUM", nome: "alemão", lang: "de", cor: "--mDE",
    titulo: "Números de 1 a 100 em alemão",
    get subtitulo() { return `Dez palavras, mais ${esc(card(11).w)} e ${esc(card(12).w)}, e um truque: de 21 a 99 a unidade vem primeiro. 47 é “sete e quarenta”. Clique em tudo: cada número fala.`; },
    pronto: () => !!(window.SIM && SIM.DE && SIM.DE.NUMS && SIM.de && SIM.de.nmNome && SIM.de.placarNmComp),
    flutua: ["1", "3", "7", "11", "12", "21", "30", "47", "58", "64", "77", "90", "99", "100"],
    palavra: (n) => { const w = nome(n), ac = [w];
      if (n === 100) (card(100).alt || []).forEach((a) => ac.push(a));
      if (n === 1) ac.push(N().ein);
      return { html: esc(w), sub: "", voz: w, txt: w, aceita: [...new Set(ac)] }; },
    realce: (n) => realca(card(n).w, fimDe(n).length),
    foge: (n) => (n >= 13 && n <= 19 && Z().nmTeenRegra(n) !== card(n).w) || (n % 10 === 0 && n >= 20 && n <= 90 && Z().nmDezRegra(n) !== card(n).w),
    blocos: (n) => { if (base(n) || n === 100) return [{ v: n, html: esc(card(n).w) }];
      const u = n % 10, d = n - u, p = Z().nmPartes(n);
      return [{ v: u, html: esc(p[0]), sub: u === 1 ? `não ${esc(card(1).w)}` : "" }, { op: "+ " + p[1] + " +" }, { v: d, html: esc(p[2]) }]; },
    deTxt: (n) => base(n) || n === 100 ? "Palavra da caixa “German numbers” do verbete do Wiktionary." : (() => { const p = Z().placarNmComp(); return `Montado pelo site: unidade + ${esc(Z().nmPartes(21)[1])} + dezena, tudo junto. A regra refaz ${p.ok} de ${p.n} compostos que as fontes escrevem.`; })(),
    extra: (n) => { const h = [];
      if (n === 100 && (card(100).alt || []).length) h.push(`A caixa do verbete dá também <b>${esc(card(100).alt.join(", "))}</b> (o treino aceita as duas).`);
      if (n === 1) h.push(`Sozinho é <b>${esc(card(1).w)}</b>; antes de um substantivo e dentro dos números compostos, <b>${esc(N().ein)}</b>.`);
      if (n > 20 && n % 10 === 1) h.push(`Repare: o 1 aqui é <b>${esc(N().ein)}</b>, não ${esc(card(1).w)}.`);
      return h.join(" "); },
    fala: (t) => SIM.deFala(t), temVoz: () => { try { return !!(SIM.deVoz && SIM.deVoz()); } catch (e) { return false; } },
    avisoSemVoz: "Este navegador não tem voz alemã instalada: sem áudio aqui. O site nunca lê alemão com voz de outra língua.",
    subNoTreino: false,
    escrever: { pede: "Escreva este número por extenso, em alemão (tudo junto; ae, oe, ue e ss também valem).", get ph() { return "ex.: " + nome(47); }, norm,
      teclado: { html: (F) => F.tecladoDe(), liga: (box, inp, F) => F.ligaTecladoRu(box, inp) } },
    creditos: "Palavras: caixa “German numbers” do Wiktionary em inglês (CC BY-SA 4.0). Regra da ordem das unidades: Wikipedia em inglês, “German grammar” (CC BY-SA 4.0). Montagens e textos em português: do site.",
    textos: {
      get tijolos() { return `<p>De <b>1 a 10</b>: dez palavras para decorar. Clique em cada cartão para ouvir e ver a ficha. Com elas, e mais <b>${esc(card(11).w)}</b> e <b>${esc(card(12).w)}</b>, se monta tudo até 99.</p>`; },
      get teen() { return `<p><b>${esc(card(11).w)}</b> (11) e <b>${esc(card(12).w)}</b> (12) são palavras à parte. De <b>13 a 19</b>, é a unidade + <span class="nm-hl">${esc(fins().teen)}</span> (dez). Quase sempre a unidade fica inteira; o quadro mostra onde não.</p>`; },
      get dezenas() { return `<p>As <b>dezenas</b> terminam em <span class="nm-hl">${esc(fins().dz)}</span> (o 30 em <span class="nm-hl">${esc(fimDz(30))}</span>). Os cartões com “foge” mudam um pouco o começo. E o 100 é <b>${esc(card(100).w)}</b>.</p>`; },
      get juntar() { return `<p>De <b>21 a 99</b> o alemão diz a <b>unidade primeiro</b>, depois “${esc(Z().nmPartes(21)[1])}” (e) e a dezena, tudo numa palavra só: 47 = sete + e + quarenta. ${nota("nm_unid")} Escolha a dezena e a unidade e veja os blocos se encaixarem.</p>`; },
      tabuleiro: `<p>O <b>tabuleiro de 1 a 100</b>. Clique em qualquer número para ouvir e ver como ele se monta. A cor fica mais forte a cada dezena.</p>`,
      get treino() { return `<p>Hora de treinar. Quatro modos e o <b>chefão</b>: 10 acertos seguidos, misturando os modos, de 1 a 100. Errou, volta ao zero. O placar é só desta sessão. Para escrever, vale com ou sem trema e com ß ou ss: ${esc(card(5).w)}, ${esc(SIM.de.semEspeciais ? SIM.de.semEspeciais(card(5).w) : card(5).w)} e ${esc(SIM.de.semEspeciais ? SIM.de.semEspeciais(card(5).w).replace("ue", "u") : card(5).w)} valem o mesmo.</p>`; },
    },
    regras: {
      teen: () => { const x = linhas([13, 14, 15, 16, 17, 18, 19], Z().nmTeenRegra); return `<b>Regra ingênua do DG21:</b> unidade + <span class="nm-hl">${esc(fins().teen)}</span>. Ela acerta <b>${x.ok} de ${x.n}</b>; fogem ${x.fogem.join(" e ")}, que encurtam a unidade. ${x.tab}`; },
      dezenas: () => { const x = linhas([20, 30, 40, 50, 60, 70, 80, 90], Z().nmDezRegra); return `<b>Regra ingênua do DG21:</b> unidade + zig. Ela acerta <b>${x.ok} de ${x.n}</b>; fogem ${x.fogem.join(", ")}. ${x.tab}`; },
      juntar: () => { const p = Z().placarNmComp(), q = Z().placarNmComp(true); return `<b>Como o site monta:</b> unidade + ${esc(Z().nmPartes(21)[1])} + dezena (regra do DG21). Comparada com os compostos que as fontes escrevem (caixas dos verbetes, tabela das horas, frase do rádio), ela acerta <b>${p.ok} de ${p.n}</b>. Sem trocar ${esc(card(1).w)} por ${esc(N().ein)}, acertaria ${q.ok} de ${q.n}: é por isso que o 1 muda.`; },
    },
  };
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.numerosDe = window.NUMMOTOR(L);
  SIM.deNumCap = L;
})();
