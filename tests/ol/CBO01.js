// CBO01: caminho ↔ palavra ↔ subconjunto, e o casamento par/ímpar.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const u = SIM.olBijCaminho._ult, ruins = []; let n0 = 0; const totais = [];
    for (let m = 1; m <= 5; m++) for (let n = 1; n <= 4; n++) { const pals = []; const go = (w, d, c) => { if (d === m && c === n) return pals.push(w); if (d < m) go(w + 'D', d + 1, c); if (c < n) go(w + 'C', d, c + 1); }; go('', 0, 0);
      const vistos = new Set(); pals.forEach((w) => { u.poe({ m, n, pal: w }); const e = u.est(); n0++; const sub = []; for (let i = 0; i < w.length; i++) if (w[i] === 'C') sub.push(i + 1);
        if (!e.completo || e.pal !== w || e.sub.join() !== sub.join() || e.sub.length !== n || e.total !== pals.length) ruins.push(m + 'x' + n + ':' + w); vistos.add(e.sub.join()); });
      if (vistos.size !== pals.length) ruins.push('subconjuntos repetidos em ' + m + 'x' + n); totais.push(pals.length); }
    u.poe({ m: 3, n: 2, pal: '' }); const cl = (b) => document.querySelector(`#lab-caminho [data-b=${b}]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); cl('D'); cl('C'); cl('C'); const e1 = u.est(), des = document.querySelector('#lab-caminho [data-b=C]').disabled; cl('C'); const e2 = u.est(); cl('ap'); const e3 = u.est(); cl('D'); cl('D'); cl('D'); const e4 = u.est(), st = document.querySelector('#lab-caminho .status').textContent;
    u.poe({ pal: 'DDDDDD' }); const e5 = u.est(); u.poe({ m: 1, n: 1 }); const e6 = u.est(); cl('li'); const e7 = u.est(), cam = !!document.querySelector('#lab-caminho svg');
    return { ruins, n0, totais: totais.join(), p1: e1.pal, des, p2: e2.pal, p3: e3.pal, p4: e4.pal, c4: e4.completo, s4: e4.sub.join(), st, p5: e5.pal, p6: e6.pal, p7: e7.pal, cam }; });
  ok(r.ruins.length === 0 && r.totais === '2,3,4,5,3,6,10,15,4,10,20,35,5,15,35,70,6,21,56,126' && r.p1 === 'DCC' && r.des && r.p2 === 'DCC' && r.p3 === 'DC' && r.p4 === 'DCDD' && !r.c4 && r.p5 === 'DCDD' && r.p6.length <= 2 && r.p7 === '' && r.cam, `laboratório do caminho: nas ${r.n0} palavras (todas as grades de 1 × 1 a 5 × 4, geradas à parte), cada caminho dá um subconjunto de posições diferente e o total mostrado é o número de palavras; os botões respeitam o limite de passos, apagam e limpam; palavra que não cabe é recusada` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 4).join('; ') : ''));
  const t = await p.evaluate(() => { const u = SIM.olBijParImpar._ult, ruins = []; const cont = [];
    for (let n = 1; n <= 5; n++) { u.poe({ n, sel: 0 }); const e = u.est(), tam = (x) => x.toString(2).split('1').length - 1, esq = new Set(), dir = new Set();
      e.pares.forEach(([a, b]) => { if (tam(a) % 2 !== 0 || tam(b) % 2 !== 1 || (a ^ b) !== 1) ruins.push(n + ':' + a + ',' + b); esq.add(a); dir.add(b); });
      if (esq.size !== 1 << (n - 1) || dir.size !== 1 << (n - 1) || e.nPar !== e.nImpar || e.nPar + e.nImpar !== 1 << n || [...esq].some((x) => dir.has(x))) ruins.push('casamento de n=' + n); cont.push(e.nPar);
      if (document.querySelectorAll('#lab-parimpar g[data-s]').length !== 1 << n) ruins.push('caixas de n=' + n); }
    u.poe({ n: 4, sel: 0 }); document.querySelector('#lab-parimpar g[data-s="6"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); const e = u.est(), st = document.querySelector('#lab-parimpar .status').textContent;
    const s = document.querySelector('#lab-parimpar [data-v=n]'); s.value = '2'; s.dispatchEvent(new Event('input', { bubbles: true })); const e2 = u.est();
    return { ruins, cont: cont.join(), sel: e.sel, par: e.parceiro, ns: e.nomeSel, np: e.nomePar, st, n2: e2.n, sel2: e2.sel }; });
  ok(t.ruins.length === 0 && t.cont === '1,2,4,8,16' && t.sel === 6 && t.par === 7 && t.ns === '{2, 3}' && t.np === '{1, 2, 3}' && /\{2, 3\}, que casa com \{1, 2, 3\}/.test(t.st) && t.n2 === 2 && t.sel2 <= 3, `laboratório par/ímpar: para n de 1 a 5, cada linha casa um subconjunto de tamanho par com um de tamanho ímpar que só difere no elemento 1, ninguém aparece duas vezes e os dois lados têm 2ⁿ⁻¹ (${t.cont}); clicar num subconjunto mostra o parceiro` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 4).join('; ') : ''));
};
