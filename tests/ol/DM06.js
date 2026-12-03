// DM06: o campeão do torneio; segmentos que se descruzam.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olRei._ult, ruins = []; let n0 = 0, naoReis = 0;
    for (let n = 3; n <= 9; n++) for (let sem = 1; sem <= 40; sem++) { u.poe({ n, sem, foco: null }); const e = u.est(); n0++; const w = e.w;
      let valido = w.length === n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i === j ? w[i][j] : w[i][j] === w[j][i]) valido = false;
      const v = w.map((l) => l.filter((x) => x).length), mx = Math.max.apply(null, v);
      const alc = (a) => { for (let b = 0; b < n; b++) { if (b === a || w[a][b]) continue; let achou = false; for (let c = 0; c < n; c++) if (w[a][c] && w[c][b]) achou = true; if (!achou) return false; } return true; };
      const reis = []; for (let i = 0; i < n; i++) if (alc(i)) reis.push(i);
      const linhas = document.querySelectorAll('#lab-rei svg line').length, bolas = document.querySelectorAll('#lab-rei svg [data-j]').length;
      if (!valido || v.join() !== e.wins.join() || v[e.camp] !== mx || !alc(e.camp) || !e.alcancaTodos || reis.join() !== e.reis.join() || linhas !== n * (n - 1) / 2 || bolas !== n) ruins.push(n + ',' + sem);
      const fora = []; for (let i = 0; i < n; i++) if (!reis.includes(i)) fora.push(i);
      if (fora.length) { naoReis++; u.poe({ foco: fora[0] }); const f = u.est(); if (f.foco !== fora[0] || f.alcancaTodos || !/não alcança/.test(document.querySelector('#lab-rei .status').textContent)) ruins.push('foco ' + n + ',' + sem); } }
    u.poe({ n: 6, sem: 1, foco: null }); const a = JSON.stringify(u.est().w); u.semente(2); const d = JSON.stringify(u.est().w); u.semente(1); const b = JSON.stringify(u.est().w); document.querySelector('#lab-rei [data-b=novo]').click(); const c = u.est().sem;
    document.querySelector('#lab-rei svg [data-j="2"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); const cl = u.est().foco;
    return { ruins, n0, naoReis, igual: a === b, muda: a !== d, c, cl }; });
  ok(r.ruins.length === 0 && r.igual && r.muda && r.c === 2 && r.cl === 2 && r.naoReis > 100, `laboratório do torneio: em ${r.n0} torneios sorteados cada par tem exatamente um vencedor, as vitórias mostradas são as contadas à parte, o campeão alcança todos em até dois passos e a lista dos que alcançam todos é a refeita à parte; em ${r.naoReis} torneios, o foco num jogador que não alcança todos é dito na tela; clique no jogador muda o foco; há uma seta por jogo` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const a = await p.evaluate(() => { const u = SIM.olCruza._ult, ruins = []; let n0 = 0, comTroca = 0, maxP = 0, criou = 0;
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])), X = (a, b, c, d) => o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
    const conta = (e) => { let k = 0; for (let i = 0; i < e.n; i++) for (let j = i + 1; j < e.n; j++) if (X(e.R[i], e.B[e.par[i]], e.R[j], e.B[e.par[j]])) k++; return k; };
    for (let n = 2; n <= 7; n++) for (let sem = 1; sem <= 30; sem++) { u.poe({ n, sem, zera: true }); let e = u.est(); n0++; if (e.passos !== 0 || e.par.join() !== [...Array(n).keys()].join() || conta(e) !== e.cruz) ruins.push('início ' + n + ',' + sem);
      let seg = 0, ant = e.total, antC = e.cruz; while (u.passo() && seg < 300) { seg++; e = u.est(); if (!(e.total < ant - 1e-9)) ruins.push('não diminuiu ' + n + ',' + sem); if (e.cruz > antC - 1) criou++; ant = e.total; antC = e.cruz; if (conta(e) !== e.cruz || [...e.par].sort().join() !== [...Array(n).keys()].join()) ruins.push('estado ' + n + ',' + sem); }
      e = u.est(); if (conta(e) !== 0 || e.cruz !== 0 || e.passos !== seg || e.hist.length !== seg + 1 || document.querySelectorAll('#lab-cruza svg line').length !== n || document.querySelectorAll('#lab-cruza svg circle').length !== 2 * n || !document.querySelector('#lab-cruza [data-b=passo]').disabled) ruins.push('fim ' + n + ',' + sem); if (seg) comTroca++; maxP = Math.max(maxP, seg); }
    u.poe({ n: 5, sem: 1, zera: true }); const t0 = u.est(); document.querySelector('#lab-cruza [data-b=passo]').click(); const t1 = u.est(); document.querySelector('#lab-cruza [data-b=zera]').click(); const t2 = u.est();
    return { ruins, n0, comTroca, maxP, criou, bt: t0.cruz > 0 ? t1.passos === 1 && t2.passos === 0 && t2.total === t0.total : true, c0: t0.cruz }; });
  ok(a.ruins.length === 0 && a.comTroca > 60 && a.bt && a.maxP < 300, `laboratório dos segmentos: em ${a.n0} sorteios (${a.comTroca} com cruzamento no início) cada troca diminui o comprimento total, a ligação continua sendo um vermelho para cada azul, a contagem de cruzamentos é a refeita à parte e o processo termina sem cruzamentos (no máximo ${a.maxP} trocas); os botões de trocar e de recomeçar funcionam` + (a.ruins.length ? ' → ' + a.ruins.slice(0, 4).join('; ') : ''));
};
