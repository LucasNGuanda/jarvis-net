// JG16: aru e iru. Formas esperadas escritas aqui, à parte dos dados gerados; as medidas são provadas com o grupo trocado de propósito.
module.exports = async (p, ok) => {
  const ARU = { masu: 'あります', ta: 'あった', te: 'あって', nai: 'あらない' }, IRU = { masu: 'います', nai: 'いない', ta: 'いた', te: 'いて' };
  const CONTR = { '朝ご飯を食べていますか？': '朝ご飯を食べてますか？', '子供が遊んでいる。': '子供が遊んでる。', '壁には絵がかかっている。': '壁には絵がかかってる。', '豚が肥えている。': '豚が肥えてる。' };
  const a = await p.evaluate(([ARU, IRU, CONTR]) => { const Z = SIM.ja, E = SIM.JA.EXIS, ruins = [];
    for (const f in ARU) if (Z.exRegra('aru', f).k !== ARU[f]) ruins.push('regra aru ' + f + ' ' + Z.exRegra('aru', f).k);
    for (const f in IRU) if (Z.exRegra('iru', f).k !== IRU[f]) ruins.push('regra iru ' + f + ' ' + Z.exRegra('iru', f).k);
    if (E.conj.nai.tabela[0].k !== '無い' || E.conj.nai.fonte.length) ruins.push('negativa da tabela');
    Z.exExemplos().forEach((e) => { if (!e.jp.includes(e.alvo)) ruins.push('alvo fora da frase ' + e.jp); if (!e.pt || !e.en || !e.kana) ruins.push('exemplo incompleto ' + e.jp); });
    const AI = Z.exAruIruItens(); AI.forEach((e) => { const o = Z.exOutra(e.alvo); if (!o || o === e.alvo) ruins.push('par ' + e.alvo); if ((e.v === 'aru') !== /^あ|^な/.test(e.alvo)) ruins.push('verbo × forma ' + e.jp); });
    const TE = Z.exTeItens(), CT = Z.exContrItens();
    CT.forEach((e) => { if (Z.exContrai(e.jp) !== CONTR[e.jp]) ruins.push('contração ' + e.jp + ' ' + Z.exContrai(e.jp)); });
    const p0 = Z.placarEx(); const g0 = [Z.EX_VB.aru.grupo, Z.EX_VB.iru.grupo]; Z.EX_VB.aru.grupo = 'ichidan'; Z.EX_VB.iru.grupo = 'godan'; const pR = Z.placarEx(); Z.EX_VB.aru.grupo = g0[0]; Z.EX_VB.iru.grupo = g0[1];
    return { ruins, ai: AI.length, xc: Z.exExcecoes().length, te: TE.length, dois: TE.filter((e) => e.outros.length).map((e) => e.jp), ct: CT.length, p0, pR, med: E.medida, aux: E.aux.length, hon: E.hon.map((h) => h.resp && h.resp.k) }; }, [ARU, IRU, CONTR]);
  ok(a.ruins.length === 0, `formas de ある e いる conferidas contra a lista do teste; ${a.med.exemplos} exemplos em ${a.med.sentidos} sentidos com o pedaço marcado dentro da frase; 4 contrações`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.p0.aru.bate === 3 && a.p0.aru.nao.join() === 'nai' && a.p0.iru.frase === 3 && a.p0.iru.sem.join() === 'te' && a.ai === 16 && a.xc === 3 && a.te === 6 && a.dois.join() === '朝ご飯を食べていますか？' && a.ct === 4 && a.aux === 3 && a.hon[0] === null && a.hon[1] === 'いらっしゃる',
    `medidas: ある ${a.p0.aru.bate} de 4 na tabela (foge ${a.p0.aru.nao}); いる ${a.p0.iru.frase} de 4 nos exemplos (falta ${a.p0.iru.sem}); treino com ${a.ai} frases, ${a.xc} fora; ${a.te} frases de -te, uma em dois sentidos`, JSON.stringify(a));
  ok(a.pR.aru.bate === 0 && a.pR.iru.frase === 0, `com os grupos trocados de propósito as medidas caem: ある ${a.pR.aru.bate}, いる ${a.pR.iru.frase}`, JSON.stringify(a.pR));

  const b = await p.evaluate(() => { const ruins = [];
    const se = SIM.jaExSentidos._ult; document.querySelector('#lab-sent [data-v2=iru]').click(); document.querySelectorAll('#lab-sent [data-i]')[2].click(); const s1 = se.est();
    const fo = SIM.jaExFormas._ult; document.querySelector('#lab-formas [data-v2=iru]').click(); const f1 = fo.est(); document.querySelector('#lab-formas [data-v2=aru]').click(); const f2 = fo.est();
    const te = SIM.jaExTe._ult; document.querySelector('#lab-te [data-m=iru]').click(); const t1 = te.est(); document.querySelector('#lab-te [data-m=tab]').click(); const t2 = te.est();
    const co = SIM.jaExContr._ult; document.querySelectorAll('#lab-contr [data-i]')[1].click(); const c1 = co.est();
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length < 2 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % e.ops.length].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); } return a1.join() === a2.join(); };
    const sem = [run('jaExAruIru', '#lab-aruiru'), run('jaExTeQuiz', '#lab-tequiz')].every(Boolean);
    // o treino de -te nunca oferece como errada o outro sentido em que o dicionário põe a mesma frase
    const q = SIM.jaExTeQuiz._ult; for (let i = 0; i < 40; i++) { const e = q.est(); if (e.id === '朝ご飯を食べていますか？' && e.ops.length !== 2) ruins.push('朝ご飯 com o outro sentido como errado'); q.nova(); }
    return { ruins, s1: [s1.v, s1.grupo], f1: f1.linhas.map((l) => l.bate).join(), f2: f2.linhas.map((l) => l.bate).join(), t1: t1.linhas, t2: t2.linhas, c1: c1.para, sem }; });
  ok(b.ruins.length === 0 && b.s1[0] === 'iru' && b.s1[1] === 'teaux' && b.f1 === 'frase,frase,frase,frase,sem' && b.f2 === 'tabela,tabela,nao,tabela,tabela' && b.t1 === 5 && b.t2 === 3 && b.c1 === '子供が遊んでる。',
    `laboratórios por clique: sentido 3 de いる = auxiliar; formas de いる ${b.f1}; de ある ${b.f2}; ${b.t1} exemplos de -te iru e ${b.t2} linhas da tabela; contração ${b.c1}`, JSON.stringify(b));
  ok(b.sem, 'dois questionários com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b));
};
