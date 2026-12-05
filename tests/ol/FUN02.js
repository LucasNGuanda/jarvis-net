// FUN02: a escada é refeita somando de um em um (com inteiros, sem divisão); cada variante e cada troca são reescritas aqui, à parte.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olCauchyEscada._ult, ruins = []; let n = 0, fora = 0;
    const mdc = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    for (let c = -5; c <= 5; c++) for (let pp = -12; pp <= 12; pp++) for (let q = 1; q <= 12; q++) { u.poe({ c, p: pp, q }); const s = u.est(); n++;
      // à parte: f(|p|) somando de um em um; depois o sinal; depois a fração num/den tem de cumprir q · (num/den) = f(p), em inteiros
      let fp = 0; for (let i = 0; i < Math.abs(pp); i++) fp += c; if (pp < 0) fp = -fp;
      if (s.fp !== fp || q * s.num !== fp * s.den || s.den < 1 || mdc(s.num, s.den) !== 1 || Math.abs(s.val - (c * pp) / q) > 1e-12) ruins.push(`valor ${c},${pp},${q}`);
      const alvo = document.querySelector('#lab-escada [data-alvo]'); if ((Math.abs(s.val) <= 60) !== !!alvo) ruins.push(`alvo ${c},${pp},${q}`); if (!alvo) fora++; }
    // os pontinhos do gráfico estão todos na reta y = c·x (lidos da tela, pela posição)
    u.poe({ c: 3, p: 5, q: 4 }); const pts = [...document.querySelectorAll('#lab-escada [data-pt]')].map((e) => [+e.getAttribute('cx'), +e.getAttribute('cy')]); let alinh = true; const A = pts[0], B = pts[pts.length - 1]; pts.forEach((P) => { if (Math.abs((P[0] - A[0]) * (B[1] - A[1]) - (P[1] - A[1]) * (B[0] - A[0])) > 0.25 * Math.hypot(B[0] - A[0], B[1] - A[1])) alinh = false; });
    const e = u.est(), pal = document.querySelector('#lab-escada .palco').textContent, lt = document.querySelector('#lab-escada .leitor').textContent;
    u.poe({ c: -2, p: -6, q: 4 }); const e2 = u.est(), pal2 = document.querySelector('#lab-escada .palco').textContent; u.poe({ c: 3, p: 7, q: 1 }); const pal3 = document.querySelector('#lab-escada .palco').textContent;
    u.poe({ c: 3, p: 5, q: 2 }); const sq = document.querySelector('#lab-escada [data-v=q]'); sq.value = '3'; sq.dispatchEvent(new Event('input', { bubbles: true })); const dsl = u.est(); u.poe({ c: 3, p: 5, q: 2 });
    return { ruins, n, fora, npts: pts.length, alinh, e: [e.num, e.den, e.xTxt], pal, lt, e2: [e2.num, e2.den, e2.xTxt, e2.fp], pal2, pal3, dsl: [dsl.q, dsl.num, dsl.den] }; });
  // c = 3, p = 5, q = 4: f(5) = 15, f(5/4) = 15/4. c = −2, p = −6, q = 4: f(−6) = 12, x = −3/2, f = 3. Pontos no quadro com c = 3, q = 4: |3k/4| ≤ 60 e |k| ≤ 48 → 97
  ok(r.ruins.length === 0 && r.n === 3300 && r.npts === 97 && r.alinh && r.e.join() === '15,4,5/4' && /4 · f\(5\/4\) = f\(5\) = 15/.test(r.pal) && /f\(5\/4\) = 15\/4 = 3,750/.test(r.pal) && /15\/4/.test(r.lt) && r.e2.join() === '3,1,−3/2,12' && /f\(−6\) = −f\(6\) = 12/.test(r.pal2) && /não é preciso, q = 1/.test(r.pal3) && r.dsl.join() === '3,5,1',
    `laboratório da escada: nas ${r.n} combinações de f(1), p e q, o valor de f(p) é o da soma feita de um em um, à parte, e a fração mostrada é irredutível e cumpre q · f(p/q) = f(p) em inteiros; os ${r.npts} pontinhos do gráfico estão sobre uma reta (lidos da tela); o ponto verde some quando sai do quadro (${r.fora} casos); os degraus desnecessários aparecem como tal; o controle deslizante muda a conta` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 5).join('; ') : ''));
  const t = await p.evaluate(() => { const u = SIM.olCauchyVariantes._ult, ruins = []; let n = 0;
    const perto = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
    // à parte: [família f, lados da variante, troca g]
    const V = [
      [(k) => (x) => 2 ** (k * x), (f, x, y) => [f(x + y), f(x) * f(y)], (f) => (s) => Math.log(f(s))],
      [(k) => (x) => k * Math.log(x), (f, x, y) => [f(x * y), f(x) + f(y)], (f) => (s) => f(Math.exp(s))],
      [(k) => (x) => x ** k, (f, x, y) => [f(x * y), f(x) * f(y)], (f) => (s) => Math.log(f(Math.exp(s)))],
      [(k) => (x) => k * x + 3, (f, x, y) => [f((x + y) / 2), (f(x) + f(y)) / 2], (f) => (s) => f(s) - f(0)],
      [(k) => (x) => k * x + 3, (f, x, y) => [f(x + y), f(x) + f(y) - 3], (f) => (s) => f(s) - 3],
      [(k) => (x) => x * x + k * x, (f, x, y) => [f(x + y), f(x) + f(y) + 2 * x * y], (f) => (s) => f(s) - s * s]];
    const g1esp = [(k) => k * Math.log(2), (k) => k, (k) => k, (k) => k, (k) => k, (k) => k];
    for (let v = 0; v < 6; v++) for (let k = -3; k <= 3; k++) for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++) { u.poe({ v, k, x, y }); const s = u.est(), f = V[v][0](k), [a, b] = V[v][1](f, x, y), g = V[v][2](f); n++;
      if (!perto(s.esq, a) || !perto(s.dir, b) || !s.vale || !perto(a, b)) ruins.push(`variante ${v},${k},${x},${y}`);
      if (!perto(s.gxy, g(x + y)) || !perto(s.gsoma, g(x) + g(y)) || !s.aditiva || !perto(g(x + y), g(x) + g(y)) || !perto(s.g1, g1esp[v](k)) || !perto(s.gxy, g1esp[v](k) * (x + y))) ruins.push(`troca ${v},${k},${x},${y}`); }
    const cl = (s) => document.querySelector('#lab-variantes ' + s).dispatchEvent(new MouseEvent('click', { bubbles: true })); cl('[data-c="5"]'); const a = u.est(), pr = document.querySelector('#lab-variantes [data-c="5"]').getAttribute('aria-pressed') + document.querySelector('#lab-variantes [data-c="0"]').getAttribute('aria-pressed');
    u.poe({ k: -2, x: 2, y: 3 }); const b = u.est(), pal = document.querySelector('#lab-variantes .palco').textContent; cl('[data-c="0"]'); const st = document.querySelector('#lab-variantes .status').textContent, c0 = u.est();
    const sk = document.querySelector('#lab-variantes [data-v=k]'); sk.value = '3'; sk.dispatchEvent(new Event('input', { bubbles: true })); const dsl = u.est(); u.poe({ v: 0, k: 2, x: 2, y: 3 });
    return { ruins, n, a: a.id, pr, b: [b.esq, b.dir, b.gxy, b.gsoma], pal, st, c0: c0.esq, dsl: [dsl.k, dsl.esq] }; });
  // quad, k = −2, x = 2, y = 3: f(5) = 25 − 10 = 15; f(2) + f(3) + 12 = 0 + 3 + 12 = 15; g(5) = −10. exp, k = −2: 2^(−10) = 0,00097…; k = 3: 2^15 = 32768
  ok(t.ruins.length === 0 && t.n === 1512 && t.a === 'quad' && t.pr === 'truefalse' && t.b.join() === '15,15,-10,-10' && /x² \+ −2x|x² − 2x/.test(t.pal) && /g\(x \+ y\) = −10/.test(t.pal) && /logaritmo/.test(t.st) && Math.abs(t.c0 - 2 ** -10) < 1e-15 && t.dsl[0] === 3 && t.dsl[1] === 32768,
    `laboratório das variantes: nas ${t.n} combinações de variante, constante, x e y, os dois lados mostrados são os da variante reescrita à parte e coincidem; depois da troca, g(x + y) = g(x) + g(y) e g(x) = g(1) · x, com g(1) conferido à parte; os botões trocam a variante; nas duas com logaritmo a tela avisa que f tem de ser positiva; o controle deslizante muda a conta` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 5).join('; ') : ''));
};
