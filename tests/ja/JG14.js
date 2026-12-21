// JG14: numerais e contadores. Leituras esperadas escritas aqui, à parte dos dados gerados; o leitor é refeito por outro caminho
// (uma tabela de leituras escrita no teste, sem a tabela da fonte) e as medidas são provadas com a regra estragada.
module.exports = async (p, ok) => {
  const ESP = { 11: 'jūichi', 151: 'hyakugojūichi', 302: 'sanbyakuni', 469: 'yonhyakurokujūkyū', 2025: 'nisennijūgo', 600: 'roppyaku', 3000: 'sanzen', 8000: 'hassen', 10000: 'ichiman', 10000000: 'issenman', 123456789: 'ichiokunisensanbyakuyonjūgomanrokusennanahyakuhachijūkyū' };
  const a = await p.evaluate((ESP) => { const Z = SIM.ja, NU = SIM.JA.NUMS, ruins = [], s = (r) => r.replace(/[-\s]/g, '');
    for (const n in ESP) { const l = Z.nmLe(+n); if (!l || s(l.r) !== ESP[n]) ruins.push('nm ' + n + ' ' + (l && l.r)); }
    // por outro caminho: tabela própria
    const D = ['', 'ichi', 'ni', 'san', 'yon', 'go', 'roku', 'nana', 'hachi', 'kyū'], H = ['', 'hyaku', 'nihyaku', 'sanbyaku', 'yonhyaku', 'gohyaku', 'roppyaku', 'nanahyaku', 'happyaku', 'kyūhyaku'], T = ['', 'sen', 'nisen', 'sanzen', 'yonsen', 'gosen', 'rokusen', 'nanasen', 'hassen', 'kyūsen'];
    const g4 = (g, antes) => { const t = Math.floor(g / 1000), h = Math.floor(g / 100) % 10, d = Math.floor(g / 10) % 10, u = g % 10; return (t === 1 && antes && !h && !d && !u ? 'issen' : T[t]) + H[h] + (d === 1 ? 'jū' : d ? D[d] + 'jū' : '') + D[u]; };
    const le = (n) => { const o = Math.floor(n / 1e8), m = Math.floor(n / 1e4) % 1e4, u = n % 1e4; return (o ? g4(o, true) + 'oku' : '') + (m ? g4(m, true) + 'man' : '') + (u ? g4(u, false) : ''); };
    let iguais = 0; const amostra = []; for (let i = 0; i < 400; i++) amostra.push(Math.floor(((i * 7919) % 1000003) * 997 + i * 31) % 999999999 + 1);
    amostra.concat([1, 10, 100, 1000, 10000, 100000, 1000000, 100000000, 110000, 1010]).forEach((n) => { if (s(Z.nmLe(n).r) === le(n)) iguais++; else ruins.push('outro caminho ' + n + ' ' + Z.nmLe(n).r + ' x ' + le(n)); });
    const pn = Z.placarNm(), pn0 = Z.placarNm({ soRegra: true }), pc = Z.placarCt(), pc0 = Z.placarCt({ semTabela: true });
    const L = Z.ctLe; Z.ctLe = (n, c) => L(n, c, { semTabela: true }); const pcR = Z.placarCt(); Z.ctLe = L;
    const ct = [[1, 'hon', 'ippon'], [3, 'hon', 'sanbon'], [6, 'hiki', 'roppiki'], [1, 'kai', 'ikkai'], [8, 'satsu', 'hassatsu'], [10, 'kai', 'jikkai'], [5, 'mai', 'gomai'], [4, 'fun', 'yonpun']];
    ct.forEach(([n, r, e]) => { const k = { hon: 'ほん', hiki: 'ひき', kai: 'かい', satsu: 'さつ', mai: 'まい', fun: 'ふん' }[r], f = Z.ctLe(n, { k, r }); if (!f.some((x) => x.r === e)) ruins.push('ct ' + n + r + ' ' + f.map((x) => x.r)); if (f.some((x) => Z.romaji(x.k) !== x.r)) ruins.push('kana ' + f.map((x) => x.k + '/' + x.r)); });
    let nOps = 0; Z.ctItens().forEach((it) => { const ok = Z.ctItemAceitas(it); Z.ctErradas(it).forEach((e) => { nOps++; if (ok.includes(e)) ruins.push('errada aceita ' + it.kj + ' ' + e); }); if (Z.ctErradas(it).length < 3) ruins.push('poucas erradas ' + it.kj); });
    Z.nmFonte().forEach((x) => { if (x.n > 10 && Z.nmErradas(x.n).some((e) => x.r.includes(e))) ruins.push('errada de número aceita ' + x.n); });
    return { ruins, iguais, pn, pn0, pc, pc0, pcR: pcR.bate, nOps, nC: NU.cont.length, nT: NU.trad.length, nX: Z.ctItens().length }; }, ESP);
  ok(a.ruins.length === 0 && a.iguais === 410, `11 leituras esperadas; leitor refeito por outro caminho em ${a.iguais} de 410 números; 8 combinações número + contador com o kana relido; ${a.nOps} opções erradas, nenhuma aceita`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.pn.bate === 48 && a.pn.total === 48 && a.pn0.bate === 47 && a.pc.bate === 32 && a.pc.total === 36 && a.pc0.bate === 11 && a.nC === 20 && a.nT === 10 && a.nX === 31,
    `medidas: leitor ${a.pn.bate} de ${a.pn.total} (só regra: ${a.pn0.bate}); número + contador ${a.pc.bate} de ${a.pc.total} (sem tabela: ${a.pc0.bate}); erra ${a.pc.foge.join(', ')}`, JSON.stringify([a.pn, a.pc]));
  ok(a.pcR < 32, `a medida acusa regra estragada (sem a tabela das mudanças): ${a.pcR}`, String(a.pcR));

  const b = await p.evaluate(() => { const Z = SIM.ja, ruins = [];
    const lt = SIM.jaNmLeitor._ult; [302, 3000, 15000000].forEach((n) => { document.querySelector(`#lab-leitor [data-n="${n}"]`).click(); const e = lt.est(); if (e.n !== n || e.kj !== Z.nmLe(n).kj) ruins.push('leitor ' + n); });
    const inp = document.querySelector('#lab-leitor [data-v=in]'); inp.value = '<b>99</b>'; document.querySelector('#lab-leitor [data-a=ler]').click(); const e1 = lt.est(); if (e1.n !== 99 || document.querySelector('#lab-leitor b b')) ruins.push('entrada');
    inp.value = '3000'; document.querySelector('#lab-leitor [data-a=ler]').click(); document.querySelector('#lab-leitor [data-a=regra]').click(); const reg = lt.est().r;
    const so = SIM.jaCtSom._ult; so.poe(6, '匹'); const s1 = so.est(); so.poe(3, '階'); const s2 = so.est(); const t = document.querySelector('#lab-som').textContent;
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length !== 4 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % 4].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); } return a1.join() === a2.join(); };
    const sem = [run('jaNmQuiz', '#lab-nmquiz'), run('jaCtQual', '#lab-qual'), run('jaCtQuiz', '#lab-ctquiz')].every(Boolean);
    return { ruins, reg, s1: s1.r.join(), s2: s2.r.join(), t: t.includes('sangai') && t.includes('não dá essa forma'), sem }; });
  ok(b.ruins.length === 0 && b.reg === 'sansen' && b.s1 === 'roppiki' && b.s2 === 'sankai' && b.t, `leitor por clique e por texto (marcação digitada não vira HTML); só pela regra, 3000 = ${b.reg}; 六匹 = ${b.s1}; 三階 pela regra ${b.s2}, e a tela avisa que a fonte escreve sangai`, JSON.stringify(b));
  ok(b.sem, 'três questionários com 4 opções e uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b));
};
