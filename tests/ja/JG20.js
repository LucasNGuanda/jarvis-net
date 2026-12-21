// JG20: keigo. Formas esperadas escritas aqui, à parte dos dados gerados; as medidas são refeitas com contas escritas aqui
// e provadas com a regra estragada de propósito.
module.exports = async (p, ok) => {
  const TAB = { 'do': ['する', 'します', 'なさる', '致す'], 'see / look / watch': ['見る', '見ます', 'ご覧になる', '拝見する'], 'say': ['言う', '言います', 'おっしゃる', '申し上げる'],
    'eat / drink': ['食べる', '食べます', '召し上がる', 'いただく'], 'meet': ['会う', '会います', 'お会いになる', 'お目に掛かる'], 'sleep': ['寝る', '寝ます', 'お休みになる', null] };
  const a = await p.evaluate((TAB) => { const Z = SIM.ja, K = SIM.JA.KEIGO, ruins = [];
    Object.keys(TAB).forEach((en) => { const v = Z.kgLinha(en); if (!v) { ruins.push('linha ' + en); return; } const t = TAB[en];
      ['dic', 'pol', 'resp', 'hum'].forEach((c, i) => { if (t[i] === null ? v[c].length : !v[c].some((f) => f.k === t[i])) ruins.push(en + ' ' + c); }); });
    // a regra お〜になる / お〜する refeita aqui, pela base da forma polida da tabela
    const conta = (col, semO) => { let tot = 0, bate = 0, quais = []; K.verbos.forEach((v) => { if (!v[col].length) return; v.pol.forEach((pp) => { if (!/ます$/.test(pp.k)) return; tot++;
      const g = (semO ? '' : 'お') + pp.k.slice(0, -2) + (col === 'resp' ? 'になる' : 'する'); if (v[col].some((f) => f.k === g)) { bate++; quais.push(g); } }); }); return { tot, bate, quais }; };
    const cr = conta('resp'), ch = conta('hum'), crs = conta('resp', true);
    // treinos: nenhuma errada é forma certa do mesmo item
    Z.kgQuizItens().forEach((it) => { const er = Z.kgErradas(it); if (er.length < 4) ruins.push('poucas ' + it.v.en + it.col); if (er.some((k) => it.certas.includes(k))) ruins.push('certa como errada ' + it.v.en); });
    const eat = Z.kgQuizItens().find((x) => x.v.en === 'receive' && x.col === 'hum');
    // formas que servem a mais de um verbo, contadas aqui
    const M = {}; K.verbos.forEach((v) => ['resp', 'hum'].forEach((c) => v[c].forEach((f) => { M[c + f.k] = (M[c + f.k] || 0) + 1; })));
    const muitos = Object.keys(M).filter((k) => M[k] > 1).map((k) => k.replace(/^(resp|hum)/, '')).sort();
    return { ruins, pm: Z.placarKgMasu(), pr: Z.placarKgRegra('resp'), ph: Z.placarKgRegra('hum'), prs: Z.placarKgRegra('resp', { semO: true }), cr, ch, crs,
      muitos, zmuitos: Z.kgMuitos().map((x) => x.k).sort(), n: [K.verbos.length, K.pedidos.length, K.titulos.length, K.matsu.length, Z.kgTipoItens().length, Z.kgQuizItens().length],
      ped: K.pedidos.map((x) => x.jp), tit: K.titulos.map((x) => x.r), eatEr: eat ? Z.kgErradas(eat) : null }; }, TAB);
  ok(a.ruins.length === 0 && a.n[0] === 17 && a.n[3] === 3, `tabela da fonte conferida linha a linha contra a lista do teste (${a.n.join(', ')})`, JSON.stringify(a.ruins));
  ok(a.pm.bate === a.pm.total && a.pm.total === 9 && a.pr.bate === a.cr.bate && a.pr.total === a.cr.tot && a.pr.bate === 1 && a.pr.total === 14 && a.pr.quais.join() === '会う' && a.ph.bate === a.ch.bate && a.ph.total === a.ch.tot && a.ph.bate === 0 && a.ph.total === 16,
    `medidas: polida = -masu ${a.pm.bate}/${a.pm.total}; お〜になる ${a.pr.bate}/${a.pr.total} (${a.pr.quais}); お〜する ${a.ph.bate}/${a.ph.total}`, JSON.stringify(a));
  ok(a.prs.bate === 0 && a.crs.bate === 0, `sem o お a regra respeitosa cai para ${a.prs.bate}`, JSON.stringify(a.prs));
  ok(a.muitos.join() === a.zmuitos.join() && a.zmuitos.join() === ['いらっしゃる', '伺う', 'いただく'].sort().join(), `formas de mais de um verbo: ${a.zmuitos}`, JSON.stringify(a));
  ok(a.ped.join() === 'よろしく頼む,よろしく頼みます,よろしくお願いします,よろしくお願い致します,よろしくお願い申し上げます' && a.tit.join() === 'san,sama,kun,chan,tan,senpai,sensei', 'escada de よろしく e títulos na ordem da fonte', JSON.stringify(a));

  const b = await p.evaluate(() => { const ruins = [];
    const t = SIM.jaKgTabela._ult; document.querySelectorAll('#lab-tab [data-i]')[1].click(); const t1 = t.est(); document.querySelector('#lab-tab [data-a=esc]').click();
    const esc = document.querySelectorAll('#lab-tab [data-v2]').length; document.querySelector('#lab-tab [data-v2]').click(); const t2 = t.est();
    const detTxt = document.querySelector('#lab-tab [data-v=det]').textContent;
    const e = SIM.jaKgEscada._ult; e.semente(4); let x = e.est(); x.pecas.forEach((_, i) => e.clica(x.pecas.indexOf(i))); const e1 = e.est();
    e.nova(); x = e.est(); [...x.pecas].reverse().forEach((_, i) => { const bts = [...document.querySelectorAll('#lab-esc [data-j]')]; bts[x.pecas.indexOf(4 - i)].click(); }); const e2 = e.est();
    e.semente(9); const s1 = e.est().pecas.join(); e.semente(9); const s2 = e.est().pecas.join();
    const qs = {};
    for (const [nome, id] of [['jaKgQuiz', 'lab-quiz'], ['jaKgTipo', 'lab-tipo'], ['jaKgTitulos', 'lab-tit']]) { const q = SIM[nome]._ult; q.semente(5); let qc = 0;
      for (let i = 0; i < 30; i++) { const y = q.est(); if (y.ops.length < 2 || y.ops.filter((o) => o === y.certa).length !== 1) ruins.push(nome + ' ' + y.id);
        const j = y.ops.indexOf(y.certa), bb = document.querySelectorAll('#' + id + ' [data-o]'); bb[i % 2 ? j : (j + 1) % y.ops.length].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push('placar ' + nome); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); }
      qs[nome] = a1.join() === a2.join(); }
    return { ruins, t1: t1.linha, esc, t2: t2.vistos, det: detTxt.includes('お会いになる') && detTxt.includes('a tabela escreve esta'), e1: [e1.fim, e1.certas, e1.total], e2: [e2.fim, e2.certas, e2.total], sem: s1 === s2, qs }; });
  ok(b.ruins.length === 0 && b.t1 === 'meet' && b.esc > 10 && b.t2 === 1 && b.det, `tabela por clique: linha "meet", お会いになる = tabela; esconder ${b.esc} casas, mostrar 1`, JSON.stringify(b));
  ok(b.e1.join() === 'true,1,1' && b.e2.join() === 'true,1,2' && b.sem, 'escada: ordem certa conta acerto, invertida conta erro; mesma semente, mesma ordem', JSON.stringify(b));
  ok(b.qs.jaKgQuiz && b.qs.jaKgTipo && b.qs.jaKgTitulos, 'questionários com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b.qs));
};
