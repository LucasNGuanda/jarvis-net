// JG17: querer, poder e dever. Formas esperadas escritas aqui, à parte dos dados gerados; as medidas são provadas com a regra estragada de propósito.
module.exports = async (p, ok) => {
  const POT = { '結う': '結える', '言う': '言える', '勝つ': '勝てる', '狩る': '狩れる', '貸す': '貸せる', '愛す': '愛せる', '達す': '達せる', '書く': '書ける', '嗅ぐ': '嗅げる', '呼ぶ': '呼べる', '読む': '読める', '死ぬ': '死ねる',
    '見る': '見(ら)れる', '達しる': '達し(ら)れる', '察しる': '察し(ら)れる', '信じる': '信じ(ら)れる', '進ぜる': '進ぜ(ら)れる', '出る': '出(ら)れる' };
  const TAI = { 'かく': 'かきたい', 'およぐ': 'およぎたい', 'はなす': 'はなしたい', 'まつ': 'まちたい', 'しぬ': 'しにたい', 'よぶ': 'よびたい', 'よむ': 'よみたい', 'つくる': 'つくりたい', 'かう': 'かいたい', 'みる': 'みたい', 'あける': 'あけたい' };
  const KAKU = { pot: '書ける', tai: '書きたい', taku: '書きたくない', nakereba: '書かなければならない', neba: '書かねばならぬ', tewa: '書いてはいけない', ba: '書けばいい' };
  const MIRU = { tai: '見たい', nakereba: '見なければならない', tewa: '見てはいけない', ba: '見ればいい' };
  const a = await p.evaluate(([POT, TAI, KAKU, MIRU]) => { const Z = SIM.ja, D = SIM.JA.DEVER, ruins = [];
    Z.dvPot().forEach((x) => { if (x.sec === 'irreg') return; const g = Z.dvPotRegra(x); if (!g || g.k !== POT[x.k]) ruins.push('potencial ' + x.k + ' ' + (g && g.k)); if (!x.pt || !x.pot.length) ruins.push('linha ' + x.k); });
    Z.dvTaiDemo().forEach((d) => { if (d.grupo === 'irregular') return; const g = Z.dvTaiRegra(d); if (!g || g.kana !== TAI[d.kana]) ruins.push('tai ' + d.kana + ' ' + (g && g.kana)); });
    const irr = Z.dvTaiDemo().filter((d) => d.grupo === 'irregular').map((d) => Z.dvTaiRegra(d).r).join();
    const kaku = Z.vb('書く'), miru = Z.vb('見る');
    for (const c in KAKU) { const g = Z.dvMonta(kaku, c); if (!g || g.k !== KAKU[c]) ruins.push('montador 書く ' + c + ' ' + (g && g.k)); }
    for (const c in MIRU) { const g = Z.dvMonta(miru, c); if (!g || g.k !== MIRU[c]) ruins.push('montador 見る ' + c + ' ' + (g && g.k)); }
    if (Z.dvMonta(Z.vbs().find((v) => v.grupo === 'suru'), 'neba') !== null) ruins.push('neba de する deveria ficar de fora');
    if (Z.dvExpande('来(ら)れる').join() !== '来られる,来れる' || Z.dvExpande('ko(ra)reru').join() !== 'korareru,koreru') ruins.push('expande');
    // o verbo de cada frase de dever passa pela estratégia de três passos do JG09 com o mesmo grupo
    Object.values(Z.DV_PROT).forEach((m) => { if (m[2] === 'godan' || m[2] === 'ichidan') { const g = Z.vbIngenua({ k: m[0], r: m[1] }); if (g.grupo !== m[2]) ruins.push('grupo ' + m[0]); } });
    const IT = Z.dvItens(); IT.forEach((x) => { if (!x.neg.every((n) => x.jp.includes(n))) ruins.push('destaque fora da frase ' + x.jp); if (!x.pt) ruins.push('sem tradução ' + x.jp); });
    return { ruins, irr, pp: Z.placarDvPot(), pR: Z.placarDvPot({ estraga: true }), pb: Z.dvPotBanco().filter((x) => x.bate).length, pbR: Z.dvPotBanco({ estraga: true }).filter((x) => x.bate).length,
      pt: Z.placarDvTai(), ptR: Z.placarDvTai({ estraga: true }), pa: Z.placarDvTaiAdj(), pr: Z.placarDvProt(), it: IT.length, cs: [...new Set(IT.map((x) => x.c))].length, med: D.medida }; }, [POT, TAI, KAKU, MIRU]);
  ok(a.ruins.length === 0 && a.irr === 'kitai,shitai', `potencial de 18 verbos, -tai de 11 + 2 irregulares e o montador (11 formas) conferidos contra a lista do teste; ${a.it} frases com o destaque dentro da frase`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.pp.godan.bate === 12 && a.pp.ichidan.bate === 6 && a.pb === 10 && a.pt.regra.bate === 11 && a.pt.irreg.bate === 2 && a.pa.bate === 2 && a.pr.bate === 11 && a.pr.total === 11 && a.it === 22 && a.cs === 6 && a.med.pot === 26,
    `medidas: potencial ${a.pp.godan.bate}/12 e ${a.pp.ichidan.bate}/6 na tabela, ${a.pb}/10 no banco; -tai ${a.pt.regra.bate}/11 + ${a.pt.irreg.bate}/2; adjetivo ${a.pa.bate}/2; começos ${a.pr.bate}/${a.pr.total}`, JSON.stringify(a));
  ok(a.pR.godan.bate === 0 && a.pR.ichidan.bate === 0 && a.pbR === 1 && a.ptR.regra.bate === 2, `com a regra estragada de propósito as medidas caem: potencial ${a.pR.godan.bate} e ${a.pR.ichidan.bate}, banco ${a.pbR} (só o da tabela), -tai ${a.ptR.regra.bate} (os do grupo 2)`, JSON.stringify([a.pR, a.pbR, a.ptR]));

  const b = await p.evaluate(() => { const ruins = [];
    const po = SIM.jaDvPot._ult; document.querySelector('#lab-pot [data-s=irreg]').click(); const p1 = po.est(); document.querySelector('#lab-pot [data-s=ichidan]').click(); document.querySelector('#lab-pot [data-a=rn]').click(); const p2 = po.est();
    const p2t = document.querySelector('#lab-pot [data-v=pal]').textContent.includes('見れる');
    const ta = SIM.jaDvTai._ult; document.querySelectorAll('#lab-tai [data-i]')[4].click(); const t1 = ta.est();
    const ob = SIM.jaDvObr._ult; document.querySelector('#lab-obr [data-m=proib]').click(); const o1 = ob.est(); document.querySelector('#lab-obr [data-m=formas]').click(); const o2 = ob.est();
    const mo = SIM.jaDvMonta._ult; mo.poe('読む'); document.querySelector('#lab-monta [data-c=neba]').click(); const m1 = mo.est(); document.querySelector('#lab-monta [data-c=tewa]').click(); const m2 = mo.est();
    const run = (nome, sel) => { const q = SIM[nome]._ult; q.semente(7); let qc = 0; for (let i = 0; i < 30; i++) { const e = q.est(); if (e.ops.length < 2 || e.ops.filter((o) => o === e.certa).length !== 1) ruins.push(nome + ' ' + e.id);
        const j = e.ops.indexOf(e.certa), bts = document.querySelectorAll(sel + ' [data-o]'); bts[i % 2 ? j : (j + 1) % e.ops.length].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push(nome + ' placar'); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); } return a1.join() === a2.join(); };
    const sem = [run('jaDvPotQuiz', '#lab-potquiz'), run('jaDvQual', '#lab-qual')].every(Boolean);
    // o treino do potencial nunca oferece como errada uma forma que a tabela também escreve
    const q = SIM.jaDvPotQuiz._ult; for (let i = 0; i < 40; i++) { const e = q.est(), x = SIM.ja.dvPot().find((y) => y.k === e.id); e.ops.forEach((o) => { if (o !== e.certa && x.pot.some((pp) => pp.k === o)) ruins.push('outra forma como errada ' + o); }); q.nova(); }
    return { ruins, p1: p1.linhas, p2: [p2.linhas, p2.ranuki, p2t], t1: [t1.k, t1.tai, t1.bate, t1.formas.neg.k], o1: o1.linhas, o2: o2.linhas, m1: m1.res, m2: m2.res, sem }; });
  ok(b.ruins.length === 0 && b.p1 === 8 && b.p2.join() === '6,true,true' && b.t1.join() === '死ぬ,しにたい,true,しにたくない' && b.o1 === 3 && b.o2 === 4 && b.m1 === '読まねばならぬ' && b.m2 === '読んではいけない',
    `laboratórios por clique: ${b.p1} irregulares; grupo 2 com e sem o ら; -tai de 死ぬ ${b.t1[1]} → ${b.t1[3]}; ${b.o1} proibições, ${b.o2} combinações; montador ${b.m1}, ${b.m2}`, JSON.stringify(b));
  ok(b.sem, 'dois questionários com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b));
};
