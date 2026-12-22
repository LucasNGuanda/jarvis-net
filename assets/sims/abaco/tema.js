/* Ábaco, capítulo 1: ajudantes comuns dos temas U01 a U12 (SIM.abT). Exercícios sorteados de somar e tirar com um tipo de regra,
   de "qual regra", de "quantas contas mexem", tabela de passos e figura de um estado. Tudo sai do núcleo SIM.abl. */
(function () {
  "use strict";
  const Z = SIM.abl, T = (SIM.abT = SIM.abT || {});
  const R = String.raw;
  /* gerador: no primeiro acesso (p) usa semente fixa (n), para o exercício abrir sempre igual; depois, sorteio */
  T.rnd = (p, n) => (p ? Z.gera(1000 + n) : Math.random);
  T.sorteio = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  /* estado em texto, com as letras das hastes: "A B C …" e os algarismos embaixo (zeros à esquerda como espaço) */
  T.estTxt = (st, de = 0, ate) => { ate = ate == null ? st.length - 1 : ate; let ini = de; while (ini < ate && !st[ini]) ini++; return st.slice(de, ate + 1).map((x, i) => (de + i < ini ? "·" : x)).join(" "); };
  /* tabela de passos: (i), (ii)… o que fazer e como fica o ábaco */
  T.ROM = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix", "xx", "xxi", "xxii", "xxiii", "xxiv", "xxv", "xxvi", "xxvii", "xxviii", "xxix", "xxx"];
  T.tabPassos = (passos, o = {}) => {
    const de = o.de || 0, ate = o.ate == null ? passos[0].estado.length - 1 : o.ate;
    return `<table class="tb" style="font-size:.92em"><tr><th></th><th>o que fazer</th><th style="font-family:ui-monospace,monospace;white-space:nowrap">${Z.LET.slice(de, ate + 1).split("").join(" ")}</th></tr>` +
      passos.map((p, i) => `<tr><td>${i ? "(" + T.ROM[i - 1] + ")" : ""}</td><td>${p.nota}</td><td style="font-family:ui-monospace,monospace;white-space:nowrap">${T.estTxt(p.estado, de, ate)}</td></tr>`).join("") + "</table>";
  };
  /* passos de uma soma (ou subtração) no formato da tabela */
  T.passosConta = (x, y, op, uni = 12) => { const c = Z.conta(Z.estadoDe(x, uni), y, uni, op); return [{ estado: Z.estadoDe(x, uni), nota: `${x} no ábaco` }].concat(c.passos.map((p) => ({ estado: p.estado, nota: Z.textoPasso(p) }))); };
  /* sorteia x op y em que todas as regras usadas estão em tipos (e, se precisa, alguma é desse tipo) */
  T.achaConta = (r, o) => {
    for (let t = 0; t < 6000; t++) {
      const a = o.alg || 3, b = o.alg2 || a, x = T.sorteio(r, Math.pow(10, a - 1), Math.pow(10, a) - 1), y = T.sorteio(r, Math.pow(10, b - 1), Math.pow(10, b) - 1), op = o.op || "+";
      if (op === "-" && y > x) continue;
      const c = Z.conta(Z.estadoDe(x, 12), y, 12, op);
      if (!c.ok || !c.passos.every((p) => o.tipos.includes(p.tipo))) continue;
      if (o.precisa && c.passos.filter((p) => p.tipo === o.precisa).length < (o.quantos || 1)) continue;
      return { x, y, op, c, v: op === "+" ? x + y : x - y };
    }
    throw new Error("não achei conta com " + JSON.stringify(o));
  };
  /* contas que mexem para ir do estado a ao b */
  T.contasMexidas = (a, b) => a.reduce((t, x, i) => { const [c0, u0] = Z.cu(x), [c1, u1] = Z.cu(b[i]); return t + Math.abs(c0 - c1) + Math.abs(u0 - u1); }, 0);
  T.figN = (n, D, o = {}) => Z.fig(Z.estadoDe(n, o.uni == null ? 12 : o.uni, o.N), Object.assign({ D, uni: o.uni == null ? 12 : o.uni, letras: true }, o));
  /* exercício "que número fica?" */
  T.exConta = (F, n, nivel, o) => F.exercicio({ n, nivel, gerar: (p) => {
    const r = T.rnd(p, n), k = T.achaConta(r, o), ps = T.passosConta(k.x, k.y, k.op), tipos = [...new Set(k.c.passos.map((q) => q.tipo))];
    const prim = k.c.passos.find((q) => q.tipo === (o.precisa || q.tipo));
    return { enun: R`<p>O ábaco mostra ${k.x} (unidades na haste M). ${k.op === "+" ? "Some" : "Tire"} ${k.y}, da esquerda para a direita, com as regras das contas. Que número fica?</p>`,
      fig: T.figN(k.x, F.D || window.D),
      num: { v: k.v, tol: 0 },
      dicas: [R`<p>Comece pela haste das ${["unidades", "dezenas", "centenas", "milhares", "dezenas de milhar"][String(k.y).length - 1]}: é o primeiro algarismo de ${k.y}.</p>`, R`<p>Um passo que pede regra: ${Z.textoPasso(prim)}.</p>`],
      resp: `${k.v}.`, sol: R`<p>Passo a passo (regras usadas: ${tipos.map((t) => Z.NOME_TIPO[t]).join("; ")}):</p>${T.tabPassos(ps, { de: 7 })}<p>Fica ${k.v}.</p>`, py: `${k.x} ${k.op} ${k.y}` }; } });
  /* exercício "qual regra?" (alternativas com o texto da regra) */
  T.exRegra = (F, n, nivel, o) => F.exercicio({ n, nivel, gerar: (p) => {
    const r = T.rnd(p, n), casos = []; (o.ops || ["+"]).forEach((op) => { for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) { const q = Z.regra(a, d, op); if (o.tipos.includes(q.tipo)) casos.push({ a, d, op, q }); } });
    const c = casos[Math.floor(r() * casos.length)], txt = (x) => (x.q.linha ? x.q.linha.pt : Z.trivialPt(x.a, x.d, x.op)), certo = txt(c);
    const erradas = casos.filter((x) => txt(x) !== certo && (x.d === c.d || x.a === c.a)).map(txt).concat(casos.map(txt));
    const st = c.op === "-" && c.a < c.d ? [1, c.a] : [0, c.a];
    return { enun: R`<p>A haste B tem ${c.a}${c.op === "-" && c.a < c.d ? " e a haste A tem 1" : ""}. Para ${c.op === "+" ? "somar" : "tirar"} ${c.d} na haste B, o que se faz?</p>`,
      fig: Z.fig(st, { D: F.D || window.D, letras: true, digitos: true, larg: 220 }), ...Z.alts(certo, erradas, p),
      dicas: [R`<p>Veja primeiro se dá para ${c.op === "+" ? "pôr" : "tirar"} as contas de ${c.d} direto: quantas contas de 1 e a de 5 estão livres?</p>`, R`<p>Esta situação é a da regra ${Z.NOME_TIPO[c.q.tipo]}.</p>`],
      resp: certo, sol: R`<p>Resolução: ${c.a} ${c.op === "+" ? "+" : "−"} ${c.d}: regra ${Z.NOME_TIPO[c.q.tipo]}. ${c.q.linha ? `Na tabela da fonte: "<span lang="en">${c.q.linha.en}</span>", isto é, ${certo}.` : `Dá direto: ${certo}.`} Na haste fica ${c.op === "+" ? (c.a + c.d) % 10 : (c.a - c.d + 10) % 10}.</p>` }; } });
  /* exercício "quantas contas mexem?" */
  T.exMexe = (F, n, nivel, o) => F.exercicio({ n, nivel, gerar: (p) => {
    const r = T.rnd(p, n), k = T.achaConta(r, o), ps = T.passosConta(k.x, k.y, k.op);
    let tot = 0; for (let i = 1; i < ps.length; i++) tot += T.contasMexidas(ps[i - 1].estado, ps[i].estado);
    const direto = T.contasMexidas(ps[0].estado, ps[ps.length - 1].estado);
    return { enun: R`<p>No ábaco está ${k.x}. Fazendo ${k.x} ${k.op === "+" ? "+" : "−"} ${k.y} com as regras das contas, passo a passo, quantas contas se mexem ao todo? (Uma conta que vai e depois volta conta duas vezes.)</p>`,
      fig: T.figN(k.x, F.D || window.D), num: { v: tot, tol: 0 },
      dicas: [R`<p>Faça a conta passo a passo e, em cada passo, conte as contas que mudam de lugar.</p>`, R`<p>Comparando só o começo e o fim, mudam ${direto} contas; o caminho pelas regras pode mexer mais.</p>`],
      resp: `${tot}.`, sol: R`<p>Resolução: ${ps.slice(1).map((q, i) => `(${T.ROM[i]}) ${q.nota}: ${T.contasMexidas(ps[i].estado, q.estado)}`).join("; ")}. Total: ${tot}.</p>`, py: String(tot) }; } });
})();
