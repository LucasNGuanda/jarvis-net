/* Ábaco, capítulo 1: confere o núcleo SIM.abl (assets/sims/abaco/nucleo.js) com contas feitas de outro jeito, dentro da página.
   - regras: cada linha da tabela da fonte é aplicada CONTA POR CONTA por um simulador escrito aqui (sem usar o núcleo): o núcleo tem
     de escolher a linha certa, e a linha tem de dar a conta certa sem tirar conta que não está lá;
   - somas e subtrações em massa: o resultado lido nas hastes = a conta; cada passo mexe só em uma haste;
   - divisão, multiplicação e raiz: refazem os estados das tabelas da fonte (SIM.ABL.TAB) e acertam em massa.
   Com ESTRAGA=1 no ambiente, estraga a regra de propósito (podePor sempre verdadeiro) e o teste tem de acusar. */
module.exports = async (p, ok) => {
  const r = await p.evaluate((estraga) => {
    const Z = SIM.abl, AB = SIM.ABL, out = {};
    if (estraga) Z.podePor = () => true;
    const cu = (x) => ({ c: x >= 5 ? 1 : 0, u: x % 5 });
    const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
    const simula = (a, linha) => { let { c, u } = cu(a), vai = 0;
      for (const [v, n] of linha.acoes) {
        if (v === "lower") { if (c) return null; c = 1; }
        else if (v === "forward") vai++;
        else if (v === "cancel" && n === 10) vai--;
        else if (v === "cancel") { const k = cu(n); if (k.c > c || k.u > u) return null; c -= k.c; u -= k.u; }
        else { const k = cu(n); if (c + k.c > 1 || u + k.u > 4) return null; c += k.c; u += k.u; } }
      return [5 * c + u, vai]; };
    let certas = 0, erradas = [], usadas = new Set();
    for (const op of "+-") for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) {
      const q = Z.regra(a, d, op), alvo = op === "+" ? [(a + d) % 10, a + d >= 10 ? 1 : 0] : [(a - d + 10) % 10, a < d ? -1 : 0];
      // trivial "de verdade": dá para pôr ou tirar as contas de d direto, sem passar de haste
      const cA = cu(a), cD = cu(d), triv = op === "+" ? a + d <= 9 && cA.c + cD.c <= 1 && cA.u + cD.u <= 4 : a >= d && cD.c <= cA.c && cD.u <= cA.u;
      if (triv) { if (q.tipo === "trivial") certas++; else erradas.push(`${a}${op}${d}: devia ser trivial`); continue; }
      if (!q.linha) { erradas.push(`${a}${op}${d}: sem linha`); continue; }
      if (NUM[q.linha.en.split(/[;\s]/)[0].toLowerCase()] !== d) erradas.push(`${a}${op}${d}: linha de outro algarismo`);
      const s = simula(a, q.linha); usadas.add(q.linha.en + op);
      if (s && s[0] === alvo[0] && s[1] === alvo[1]) certas++; else erradas.push(`${a}${op}${d}: ${q.linha.en} dá ${JSON.stringify(s)}`);
    }
    out.regras = { certas, erradas: erradas.slice(0, 5), usadas: usadas.size, linhas: AB.REGRAS.length };
    // somas e subtrações em massa
    let R = Z.gera(77), mal = [], n = 0;
    for (let t = 0; t < 6000; t++) { const x = Math.floor(R() * 1e7), y = Math.floor(R() * 1e7), op = R() < 0.5 ? "+" : "-"; if (op === "-" && y > x) continue;
      const c = Z.conta(Z.estadoDe(x, 12), y, 12, op); n++;
      const v = Z.valor(c.estado, 12), alvo = op === "+" ? x + y : x - y;
      const umaHaste = c.passos.every((q, i) => { const ant = i ? c.passos[i - 1].estado : Z.estadoDe(x, 12); return q.estado.filter((z, k) => z !== ant[k]).length === 1; });
      if (!c.ok || v !== alvo || !umaHaste) mal.push(`${x}${op}${y}`); }
    out.massa = { n, mal: mal.slice(0, 3), nmal: mal.length };
    // 123456789 nove vezes e de volta
    let st = Z.vazio(13); for (let i = 0; i < 9; i++) st = Z.conta(st, "123456789", 12, "+").estado; const ida = Z.valor(st, 12);
    for (let i = 0; i < 9; i++) st = Z.conta(st, "123456789", 12, "-").estado; out.ex123 = [ida, Z.valor(st, 12)];
    // tabelas da fonte
    const le = (s) => { const a = Z.vazio(13); [...s].forEach((ch, i) => { if (i < 13) a[i] = /\d/.test(ch) ? +ch : 0; }); return a; };
    const sub = (tab, ests, min, ate) => { let linhas = AB.TAB[tab]; if (ate) linhas = linhas.slice(0, linhas.findIndex((x) => x.nota === ate)); linhas = linhas.map((x) => x.abaco).filter((s) => !/[+\-]|etc/.test(s) && s.length >= min); let i = 0, achou = 0;
      for (const l of linhas) { const a = le(l); while (i < ests.length && !Z.igual(ests[i], a)) i++; if (i === ests.length) return [achou, linhas.length, l]; achou++; } return [achou, linhas.length]; };
    out.tab = { d4727: sub("div4727", Z.divide(4727, 72).passos.map((q) => q.estado), 6, "Reverting by multiplication"), d1225: sub("div1225", Z.divide(1225, 35).passos.map((q) => q.estado), 6), raiz: sub("raiz3", Z.raiz("456.7890123", 3).passos.map((q) => q.estado), 10) };
    const i0 = AB.TAB.div4727.findIndex((x) => x.nota === "Reverting by multiplication"), v0 = le(AB.TAB.div4727[i0].abaco), mv = Z.multiplica([4, 5], 72, 13, v0).passos.map((q) => q.estado);
    out.tab.volta = (() => { let i = 0, a = 0; const ls = AB.TAB.div4727.slice(i0).map((x) => x.abaco).filter((s) => !/[+\-]/.test(s)); for (const l of ls) { const e = le(l); while (i < mv.length && !Z.igual(mv[i], e)) i++; if (i === mv.length) return [a, ls.length, l]; a++; } return [a, ls.length]; })();
    // em massa
    R = Z.gera(5); let dm = 0, mm = 0, rm = 0, dn = 0, mn = 0, rn = 0;
    for (let t = 0; t < 3000; t++) { const b = 2 + Math.floor(R() * 98), a = b + Math.floor(R() * (b < 10 ? 999998 : 99998)); const c = Z.divide(a, b); dn++; if (c.q !== Math.floor(a / b) || c.r !== a % b) dm++; }
    for (let t = 0; t < 3000; t++) { const x = 1 + Math.floor(R() * 999), y = 1 + Math.floor(R() * 99), c = Z.multiplica(x, y); mn++; if (c.produto !== x * y) mm++; }
    for (let x = 1; x < 10000; x += 7) { const c = Z.raiz(String(x), 4), ng = Math.ceil(String(x).length / 2), y = Math.floor(Math.sqrt(x * Math.pow(100, 4 - ng)) + 1e-9); rn++; if (c.y !== y || c.dobro !== 2 * y) rm++; }
    out.massa2 = { dn, dm, mn, mm, rn, rm };
    return out;
  }, process.env.ESTRAGA === '1');
  ok(r.regras.erradas.length === 0 && r.regras.certas === 180, `núcleo: as 180 situações (algarismo × algarismo × somar/tirar) escolhem a regra certa e a linha da fonte dá a conta certa, conta por conta (${r.regras.certas})`, JSON.stringify(r.regras.erradas));
  ok(r.regras.usadas === r.regras.linhas, `núcleo: as ${r.regras.linhas} linhas da tabela da fonte são todas usadas (${r.regras.usadas})`);
  ok(r.massa.nmal === 0, `núcleo: ${r.massa.n} somas e subtrações sorteadas dão a conta certa, um passo por haste`, JSON.stringify(r.massa.mal));
  ok(r.ex123[0] === 1111111101 && r.ex123[1] === 0, 'núcleo: 123456789 nove vezes dá 1111111101 e volta a 0 (o exercício da fonte)', JSON.stringify(r.ex123));
  for (const k of Object.keys(r.tab)) ok(r.tab[k][0] === r.tab[k][1] && r.tab[k][1] > 0, `núcleo: o método do site refaz os ${r.tab[k][1]} estados da tabela da fonte (${k})`, JSON.stringify(r.tab[k]));
  ok(r.massa2.dm === 0 && r.massa2.mm === 0 && r.massa2.rm === 0, `núcleo: em massa, ${r.massa2.dn} divisões, ${r.massa2.mn} multiplicações e ${r.massa2.rn} raízes certas`, JSON.stringify(r.massa2));
};
