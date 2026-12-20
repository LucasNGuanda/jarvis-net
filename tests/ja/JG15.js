// JG15: horas, datas e tempo. Leituras esperadas escritas aqui, à parte dos dados gerados; as medidas são provadas com a regra estragada.
module.exports = async (p, ok) => {
  const MES = ['ichigatsu', 'nigatsu', 'sangatsu', 'shigatsu', 'gogatsu', 'rokugatsu', 'shichigatsu', 'hachigatsu', 'kugatsu', 'jūgatsu', 'jūichigatsu', 'jūnigatsu'];
  const DIA = { 1: 'tsuitachi', 2: 'futsuka', 3: 'mikka', 4: 'yokka', 5: 'itsuka', 6: 'muika', 7: 'nanoka', 8: 'yōka', 9: 'kokonoka', 10: 'tōka', 11: 'jūichinichi', 14: 'jūyokka', 17: 'jūshichinichi', 20: 'hatsuka', 24: 'nijūyokka', 31: 'sanjūichinichi' };
  const SEM = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const a = await p.evaluate(([MES, DIA, SEM]) => { const Z = SIM.ja, C = SIM.JA.CAL, ruins = [], s = (r) => r.replace(/[-\s]/g, '');
    C.meses.forEach((m, i) => { if (m.r !== MES[i] || m.n !== i + 1) ruins.push('mês ' + m.k + ' ' + m.r); if (Z.calMesRegra(m.n, { alt: true }) !== MES[i]) ruins.push('regra alt ' + m.k); });
    for (const d in DIA) { const x = Z.calDiaN(+d); if (!x || s(x.r[0]) !== DIA[d]) ruins.push('dia ' + d + ' ' + (x && x.r)); }
    C.semana.forEach((w, i) => { if (w.pt !== SEM[i]) ruins.push('semana ' + w.k); });
    if (C.dias.length !== 31 || C.cont.length !== 12 || C.jun.length !== 3 || !C.avisoSemana) ruins.push('tamanhos');
    const hs = { 1: 'ichiji', 4: 'yoji', 7: 'shichiji', 9: 'kuji', 12: 'jūniji' }; for (const h in hs) if (Z.calHora(+h).r !== hs[h]) ruins.push('hora ' + h + ' ' + Z.calHora(+h).r);
    const ms = { 1: 'ippun', 3: 'sanpun', 5: 'gofun', 6: 'roppun', 10: 'jippun' }; for (const m in ms) if (!Z.calMin(+m).r.includes(ms[m])) ruins.push('min ' + m + ' ' + Z.calMin(+m).r);
    if (Z.calMin(11) !== null || Z.calMin(0) !== null) ruins.push('minutos fora da faixa');
    let nOps = 0; Z.calItens().forEach((it) => { const ok = it.todas || [it.r]; Z.calErradas(it).forEach((e) => { nOps++; if (ok.includes(e)) ruins.push('errada aceita ' + it.kj + ' ' + e); }); });
    const pm = Z.placarMes(), pma = Z.placarMes({ alt: true }), pd = Z.placarDia(), ph = Z.placarHora();
    // prova: regra do dia estragada (leitura kun do 7) e regra do mês sem o gatsu
    const D0 = Z.calDiaRegra; Z.calDiaRegra = (d) => (d > 10 ? Z.calNum(d) + 'nichi' : null); const pdR = Z.placarDia(); Z.calDiaRegra = D0;
    const M0 = Z.calMesRegra; Z.calMesRegra = (m, o) => Z.calNum(m, o && o.alt) + 'getsu'; const pmR = Z.placarMes({ alt: true }); Z.calMesRegra = M0;
    return { ruins, nOps, pm: pm.bate, pma: pma.bate, pd, ph: [ph.bate, ph.total], pdR: pdR.pri, pmR: pmR.bate, cruz: C.cruz }; }, [MES, DIA, SEM]);
  ok(a.ruins.length === 0, `12 meses, 16 dias, 7 dias da semana, 5 horas e 5 minutos conferidos contra a lista do teste; ${a.nOps} opções erradas, nenhuma aceita`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.pm === 9 && a.pma === 12 && a.pd.pri === 18 && a.pd.alguma === 20 && a.pd.total === 21 && a.pd.foge.join() === '二十日' && a.ph[0] === 0 && a.ph[1] === 7 && a.cruz.dias === 15 && a.cruz.meses === 3,
    `medidas: mês ${a.pm} de 12 (com as alternativas ${a.pma}); dias 11 a 31: primeira forma ${a.pd.pri}, alguma ${a.pd.alguma} de ${a.pd.total}; horas da tabela ${a.ph[0]} de ${a.ph[1]}; cruzamento das duas páginas ${a.cruz.dias} dias e ${a.cruz.meses} meses`, JSON.stringify(a));
  ok(a.pdR < 18 && a.pmR === 0, `as medidas acusam regra estragada: dias com nana ${a.pdR}, meses com getsu ${a.pmR}`, JSON.stringify([a.pdR, a.pmR]));

  const b = await p.evaluate(() => { const ruins = [];
    const me = SIM.jaCalMes._ult; me.poe(4, false); const m1 = me.est(); document.querySelector('#lab-mes [data-a=alt]').click(); const m2 = me.est();
    document.querySelector('#lab-mes [data-m="7"]').click(); const m3 = me.est();
    const di = SIM.jaCalDias._ult; document.querySelector('#lab-dias [data-d="20"]').click(); const d1 = di.est(); document.querySelector('#lab-dias [data-d="17"]').click(); const d2 = di.est();
    if (document.querySelectorAll('#lab-dias [data-d]').length !== 31) ruins.push('grade dos dias');
    const ho = SIM.jaCalHora._ult; document.querySelector('#lab-hora [data-h="9"]').click(); document.querySelector('#lab-hora [data-m="3"]').click(); const h1 = ho.est();
    document.querySelector('#lab-hora [data-h="2"]').click(); const h2 = ho.est();
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length < 4 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % e.ops.length].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); } return a1.join() === a2.join(); };
    const sem = [run('jaCalSemana', '#lab-semana'), run('jaCalQuiz', '#lab-calquiz')].every(Boolean);
    return { ruins, m1: m1.regra, m2: m2.regra, m3: [m3.n, m3.regra], d1: [d1.irreg, d1.regra], d2: [d2.irreg, d2.regra], h1: [h1.hora, h1.min.join()], h2: [h2.hora, h2.horaDe], sem }; });
  ok(b.ruins.length === 0 && b.m1 === 'yongatsu' && b.m2 === 'shigatsu' && b.m3[1] === 'shichigatsu' && b.d1[0] && b.d1[1] === 'nijūnichi' && !b.d2[0] && b.d2[1] === 'jūshichinichi'
    && b.h1[0] === 'kuji' && b.h1[1] === 'sanpun' && b.h2[0] === 'niji' && /montagem/.test(b.h2[1]),
    `laboratórios por clique: abril ${b.m1} → ${b.m2} com a alternativa; dia 20 irregular, 17 regular; 9h03 = ${b.h1.join(' ')}; 2 horas = ${b.h2[0]}, marcada como montagem do site`, JSON.stringify(b));
  ok(b.sem, 'dois questionários com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b));
};
