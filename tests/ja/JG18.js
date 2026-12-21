// JG18: perguntas. Séries e leituras esperadas escritas aqui, à parte dos dados gerados; as medidas são provadas com a regra estragada de propósito.
module.exports = async (p, ok) => {
  const SERIE = { 'これ': 'どれ', 'この': 'どの', 'こんな': 'どんな', 'ここ': 'どこ', 'こちら': 'どちら', 'こっち': 'どっち', 'こう': 'どう', 'こいつ': 'どいつ' };
  const NANI = { '何 不自由 なく': 'なに', '何 泣いてんの？': 'なに', '何かちょうだい。': 'なに', '彼、私のこと何か言ってました？': 'なに', 'あそこには何もありません。': 'なに', 'この広告を何回も見た': 'なん' };
  const NAN = { '何分': 'nanpun', '何月': 'nangatsu', '何歳': 'nansai', '何時': 'nanji', '何度': 'nando', '何日': 'nannichi' };
  const a = await p.evaluate(([SERIE, NANI, NAN]) => { const Z = SIM.ja, PG = SIM.JA.PERG, ruins = [];
    Z.pgSerie().forEach((x) => { if (SERIE[x.ko] && SERIE[x.ko] !== x.d) ruins.push('série ' + x.ko + ' ' + x.d); if (!SERIE[x.ko]) ruins.push('série fora da lista ' + x.ko); });
    const NC = Z.pgNaniCasos(); NC.forEach((c) => { const g = Z.pgNaniRegra(c.depoisJp, c.depoisKana); if (NANI[c.jp] && g.leitura !== NANI[c.jp]) ruins.push('nani ' + c.jp + ' ' + g.leitura);
      if (!NANI[c.jp] && g.leitura !== 'as duas') ruins.push('caso fora da lista ' + c.jp); if (c.leitura !== (NANI[c.jp] || 'なん')) ruins.push('leitura da fonte ' + c.jp); });
    Z.pgNanFormas().forEach((x) => { if (NAN[x.k] && (!x.regra || !x.regra.includes(NAN[x.k]))) ruins.push('contador ' + x.k); });
    Z.pgExemplos().forEach((e) => { if (!e.neg.every((n) => e.jp.includes(n))) ruins.push('destaque fora ' + e.jp); if (!e.pt) ruins.push('sem tradução ' + e.jp); });
    // o treino de lacuna nunca oferece como errada uma palavra da mesma família
    Z.pgLacunaItens().forEach((e) => { const er = Z.pgErradas(e.w); if (er.some((k) => Z.pgFam(e.w).includes(k)) || er.length < 3) ruins.push('família ' + e.w); });
    if (Z.pgErradas('どれ').includes('何') || Z.pgErradas('なぜ').includes('どうして')) ruins.push('família');
    return { ruins, ps: Z.placarPgSerie(), psR: Z.placarPgSerie({ estraga: true }), pn: Z.placarPgNani(), pnc: Z.placarPgNan(), lac: Z.pgLacunaItens().length, ind: Z.pgIndef().filter((x) => x.def).map((x) => x.k).join(), pal: PG.palavras.length, ka: PG.ka.length }; }, [SERIE, NANI, NAN]);
  ok(a.ruins.length === 0, `série do-, leitura de 何 e 何 + contador conferidas contra a lista do teste; ${a.pal} palavras, ${a.lac} frases de lacuna sem opção errada da mesma família`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.ps.bate === 10 && a.ps.total === 10 && a.pn.bate === 6 && a.pn.duas === 5 && a.pn.total === 11 && a.pnc.bate === 6 && a.pnc.total === 7 && a.pnc.foge.join() === '何階' && a.ind === '何か,何も,何でも,誰か,誰も,どこか,いつか,いつも' && a.ka === 11,
    `medidas: série ${a.ps.bate}/${a.ps.total}; なに/なん ${a.pn.bate} + ${a.pn.duas} antes de で; 何 + contador ${a.pnc.bate}/${a.pnc.total} (foge ${a.pnc.foge}); ${a.ka} usos de か e の`, JSON.stringify(a));
  ok(a.psR.bate === 0, `com こ trocado por あ a medida da série cai para ${a.psR.bate}`, JSON.stringify(a.psR));

  const b = await p.evaluate(() => { const ruins = [];
    const pa = SIM.jaPgPalavras._ult; pa.poe('どこ'); const p1 = pa.est();
    const se = SIM.jaPgSerie._ult; document.querySelector('#lab-serie [data-a=es]').click(); const s1 = se.est(); document.querySelector('#lab-serie [data-a=es]').click(); const s2 = se.est();
    const ka = SIM.jaPgKa._ult; document.querySelectorAll('#lab-ka [data-i]')[0].click(); const k1 = ka.est();
    const ni = SIM.jaPgNani._ult; document.querySelector('#lab-nani [data-m=nan]').click(); const n1 = ni.est();
    const nanTxt = document.querySelector('#lab-nani [data-v=pal]').textContent.includes('nangai');
    const id = SIM.jaPgIndef._ult; const bt = document.querySelector('#lab-indef [data-k="誰も"]'); bt.click(); const i1 = id.est(); const iTxt = document.querySelector('#lab-indef [data-v=det]').textContent.includes('ninguém');
    const q = SIM.jaPgQuiz._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length < 2 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push('quiz ' + e.id);
      const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll('#lab-quiz [data-o]'); bts[i % 2 ? j : (j + 1) % e.ops.length].click(); if (i % 2) qc++; q.nova(); }
    if (q.est().certas !== qc) ruins.push('placar'); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); }
    return { ruins, p1: [p1.k, p1.ex], s1: s1.bate, s2: s2.bate, k1: k1.part, n1: n1.modo, nanTxt, i1: i1.sel, iTxt, sem: a1.join() === a2.join() }; });
  ok(b.ruins.length === 0 && b.p1[0] === 'どこ' && b.p1[1] === 4 && b.s1 === 0 && b.s2 === 10 && b.k1 === 'か' && b.nanTxt && b.i1 === '誰も' && b.iTxt,
    `laboratórios por clique: どこ com ${b.p1[1]} exemplos; série ${b.s2} (estragada ${b.s1}); 何階 nangai na tabela; 誰も = ninguém`, JSON.stringify(b));
  ok(b.sem, 'questionário com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b));
};
