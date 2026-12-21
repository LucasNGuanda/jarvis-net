// JG19: juntar orações. Conectores, substantivos explicados e だ/な esperados escritos aqui, à parte dos dados gerados;
// as medidas são provadas com a regra estragada de propósito.
module.exports = async (p, ok) => {
  const CON = { '肉を食べないから、ラーメンはだめだ。': 'から', '終わってから、来てください。': 'から', 'テストがあるので、行けない。': 'ので', '学校なので、禁煙だ。': 'ので',
    '彼女は変だけどきれいだ。': 'けど', '犬は好きだが、猫は嫌いだ。': 'が', '勉強すると分かる。': 'と', '暑いなら、エアコンを付けて。': 'なら', '勉強してんのに、英語が話せない。': 'のに' };
  const REL = { '僕が知っている': '人', '彼の作った': 'ケーキ', '日の当たっている': '水たまり', '田中という': '人', '海で泳ぐ': 'の', '食べる': 'の', '黒い': '猫', '細い': '道' };
  const NA = { '変': 'だ', 'きれい': 'だ', '好き': 'だ', '大切': 'な', '積極的': 'な', '学校': 'な', '車': 'な', '禁煙': 'だ' };
  const a = await p.evaluate(([CON, REL, NA]) => { const Z = SIM.ja, U = SIM.JA.JUNT, ruins = [];
    // cada frase marcada refaz a frase da fonte; o conector está no lugar marcado
    U.con.forEach((c) => { if (c.antes + c.con + c.depois !== c.jp.replace(/ /g, '')) ruins.push('refaz ' + c.jp); if (CON[c.jp] && CON[c.jp] !== c.con) ruins.push('conector ' + c.jp); });
    Object.keys(CON).forEach((k) => { if (!U.con.some((c) => c.jp === k)) ruins.push('faltou ' + k); });
    U.rel.forEach((r) => { if (r.antes + r.oracao.join('') + r.subst + r.depois !== r.jp.replace(/ /g, '')) ruins.push('refaz ' + r.jp); const o = r.oracao.join(''); if (REL[o] && REL[o] !== r.subst) ruins.push('subst ' + o); });
    Object.keys(REL).forEach((k) => { if (!U.rel.some((r) => r.oracao.join('') === k)) ruins.push('faltou oração ' + k); });
    U.na.forEach((x) => { if (!x.jp.includes(x.w + x.f + x.seg)) ruins.push('na fora ' + x.w); if (NA[x.w] && NA[x.w] !== x.f) ruins.push('na ' + x.w); });
    // a forma polida contada por uma conta escrita aqui
    const fimPol = (t) => /(ます|です)[、。…」]*$/.test(t);
    const pc = U.con.filter((c) => fimPol(c.antes)).length, pr = U.rel.filter((r) => fimPol(r.oracao.join(''))).length;
    // o treino de lacuna nunca oferece como errado um conector da mesma família
    Z.jnLacunaItens().forEach((c) => { const er = Z.jnErradas(c.con); if (er.length < 3 || er.some((k) => (Z.JN_FAMS[k] || []).some((f) => (Z.JN_FAMS[c.con] || []).includes(f)))) ruins.push('família ' + c.con); });
    if (Z.jnErradas('から').includes('ので') || Z.jnErradas('けど').includes('が') || Z.jnErradas('と').includes('なら')) ruins.push('família');
    return { ruins, pol: Z.placarJnPol(), pc, pr, na: Z.placarJnNa(), naR: Z.placarJnNa({ estraga: true }), g: Z.jnNaJG11(), cop: U.copAttr, n: [U.con.length, U.rel.length, U.na.length, Z.jnLacunaItens().length, Z.jnLigaItens().length] };
  }, [CON, REL, NA]);
  ok(a.ruins.length === 0, `frases marcadas refazem a fonte; conectores, substantivos e だ/な conferidos contra a lista do teste (${a.n.join(', ')})`, JSON.stringify(a.ruins.slice(0, 8)));
  ok(a.pol.con.pol.length === a.pc && a.pc === 2 && a.pol.con.pol.join() === 'から,が' && a.pol.rel.pol.length === a.pr && a.pr === 0 && a.na.bate === 13 && a.na.total === 13 && a.g.atrOk === 1 && a.g.presOk === 2 && a.cop.join() === 'である',
    `medidas: ます/です antes do conector ${a.pc}/${a.pol.con.total} (${a.pol.con.pol}), antes do substantivo ${a.pr}/${a.pol.rel.total}; だ/な ${a.na.bate}/${a.na.total}; JG11 ${a.g.atrOk}/${a.g.atr.length} e ${a.g.presOk}/${a.g.pres.length}`, JSON.stringify(a));
  ok(a.naR.bate === 9, `com "sempre だ" a medida de だ/な cai para ${a.naR.bate}`, JSON.stringify(a.naR));

  const b = await p.evaluate(() => { const ruins = [];
    const co = SIM.jaJnCon._ult; document.querySelector('#lab-con [data-i="2"]').click(); const c1 = co.est(); const cTxt = document.querySelector('#lab-con [data-v=pal]').textContent.includes('embora');
    const re = SIM.jaJnRel._ult; document.querySelectorAll('#lab-rel [data-i]')[1].click(); const r1 = re.est(); document.querySelector('#lab-rel [data-a=cor]').click(); const semCor = !document.querySelector('#lab-rel [data-v=pal]').textContent.includes('oração que explica');
    const na = SIM.jaJnNa._ult; document.querySelector('#lab-na [data-a=es]').click(); const n1 = na.est(); document.querySelector('#lab-na [data-a=es]').click(); const n2 = na.est();
    // montar por clique: certo e errado
    const mo = SIM.jaJnMonta._ult; mo.poe(0); let e = mo.est(); const bts = () => [...document.querySelectorAll('#lab-monta [data-j]')];
    e.alvo.forEach((t) => { const j = e.pecas.indexOf(t); bts()[j].click(); }); const m1 = mo.est();
    mo.poe(1); e = mo.est(); [...e.alvo].reverse().forEach((t) => { const j = e.pecas.indexOf(t); bts()[j].click(); }); const m2 = mo.est();
    // questionários: uma certa, placar por clique, mesma semente = mesma sequência
    const qs = {};
    for (const [nome, id] of [['jaJnLacuna', 'lab-lac'], ['jaJnTipo', 'lab-tipo']]) { const q = SIM[nome]._ult; q.semente(5); let qc = 0;
      for (let i = 0; i < 30; i++) { const x = q.est(); if (x.ops.length < 2 || x.ops.filter((o) => o === x.certa).length !== 1) ruins.push(nome + ' ' + x.id);
        const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#' + id + ' [data-o]'); bb[i % 2 ? j : (j + 1) % x.ops.length].click(); if (i % 2) qc++; q.nova(); }
      if (q.est().certas !== qc) ruins.push('placar ' + nome); q.semente(3); const a1 = []; for (let i = 0; i < 5; i++) { a1.push(q.est().id); q.nova(); } q.semente(3); const a2 = []; for (let i = 0; i < 5; i++) { a2.push(q.est().id); q.nova(); }
      qs[nome] = a1.join() === a2.join(); }
    return { ruins, c1: c1.k, cTxt, r1: r1.subst, semCor, n1: n1.placar.bate, n2: n2.placar.bate, m1: [m1.fim, m1.erro, m1.certas, m1.total], m2: [m2.fim, m2.erro, m2.certas, m2.total], qs }; });
  ok(b.ruins.length === 0 && b.c1 === 'のに' && b.cTxt && b.r1 === 'ケーキ' && b.semCor && b.n1 === 9 && b.n2 === 13,
    `laboratórios por clique: のに = embora; ケーキ explicada; destaque some; だ/な ${b.n2} (estragada ${b.n1})`, JSON.stringify(b));
  ok(b.m1.join() === 'true,false,1,1' && b.m2.join() === 'true,true,1,2', 'montar: na ordem certa conta acerto, na ordem do português conta erro', JSON.stringify(b));
  ok(b.qs.jaJnLacuna && b.qs.jaJnTipo, 'questionários com uma certa, placar por clique, mesma semente = mesma sequência', JSON.stringify(b.qs));
};
