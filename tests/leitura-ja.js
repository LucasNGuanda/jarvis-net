// Japonês, aba Leitura: teste comum dos temas de frases (JL01, JL02, JL03, JL06, JL07). Chamado por tests/ja/JL0x.js.
// O leitor é conferido por outro caminho: os pedaços refazem a frase; a leitura de cada pedaço refaz a furigana da fonte; on e kun
// são recontados aqui direto na tabela bruta de kanji; e a furigana prova que serve (sem ela, o leitor aceita leituras que a frase desmente).
module.exports = async (p, ok, cod, esp) => {
  const a = await p.evaluate((cod) => { const Z = SIM.ja, J = SIM.JA, L = Z.ltJa(cod), ruins = [];
    L.forEach((f) => { if (!f.pt || !f.en || !f.autor || !/^(CC BY 2\.0 FR|CC0 1\.0)$/.test(f.lic)) ruins.push('campos ' + f.id);
      if (f.seg.map((g) => g[0]).join('') !== f.jp) ruins.push('furigana não refaz ' + f.id);
      const T = Z.lxFrase(f); if (T.map((t) => t.t).join('') !== f.jp) ruins.push('pedaços não refazem ' + f.id);
      // a leitura dos pedaços (quando inteira) refaz a leitura da frase pela furigana
      const kf = f.seg.map((g) => (g[1] == null ? g[0] : g[1])).join(''); if (T.every((t) => t.kana != null) && T.map((t) => t.kana).join('') !== kf) ruins.push('kana ' + f.id);
      // toda entrada de um pedaço das tabelas tem leitura igual à da furigana, ou nenhuma leitura guardada
      T.filter((t) => t.tipo === 'banco').forEach((t) => t.L.forEach((x) => { if (!Z.lxBateLeitura(x, t.kana)) ruins.push('leitura ' + f.id + ' ' + t.t); })); });
    // on e kun recontados direto na tabela de kanji
    let on = 0, kun = 0, nem = 0; const KJ = /[\u4e00-\u9fff]/;
    L.forEach((f) => { f.seg.forEach((g) => { if (g[1] == null || g[0].length !== 1 || !KJ.test(g[0])) return; const K = J.KANJI.find((k) => k.k === g[0]); if (!K) return;
      if (K.on.some((l) => l.kana === g[1])) on++; else if (K.kun.some((l) => l.kana === g[1] || (l.corte || '').split('-')[0] === g[1])) kun++; else nem++; }); });
    // a furigana prova que serve: sem ela, quantas entradas aceitas pelo leitor teriam leitura que a frase desmente
    let desmente = 0; L.forEach((f) => Z.lxCorta(f.jp).forEach((t) => { if (t.tipo !== 'banco') return; const q = Z.lxKanaDe(f, t); if (q.inteiro && q.k && t.L.some((x) => !Z.lxBateLeitura(x, q.k))) desmente++; }));
    const M = Z.ltMedidas(L);
    return { ruins, n: L.length, M, on, kun, nem, desmente, lac: Z.ltLacunas(L).length, ops: Z.ltLacunas(L).map((x) => Z.ltPartOps(x.t)) };
  }, cod);
  ok(a.ruins.length === 0 && a.n === esp.n, `${cod}: ${a.n} frases com licença e autor; pedaços e leituras refazem a frase e a furigana`, JSON.stringify(a.ruins.slice(0, 6)));
  ok(a.on === a.M.on && a.kun === a.M.kun && a.nem === a.M.nem && (esp.on === undefined || (a.on === esp.on && a.kun === esp.kun && a.nem === esp.nem)), `${cod}: on ${a.on}, kun ${a.kun}, fora da tabela ${a.nem} (recontado na tabela bruta)`, JSON.stringify([a.M.on, a.M.kun, a.M.nem]));
  ok(a.M.banco === esp.banco && a.M.letras === esp.letras && a.M.fora === esp.fora, `${cod}: o leitor lê ${a.M.banco} de ${a.M.letras} letras pelas tabelas (${a.M.kjSolto} em kanji soltos, ${a.M.fora} sem leitura)`, JSON.stringify(a.M));
  // frases só em kana (JL01): a furigana é o próprio texto, e não há o que desmentir
  if (esp.soKana) ok(a.desmente === 0 && a.on + a.kun + a.nem === 0, `${cod}: frases só em kana: nenhum kanji, nada a desmentir`);
  else ok(a.desmente > 0, `${cod}: sem a furigana o leitor aceitaria ${a.desmente} pedaço(s) com leitura que a frase desmente (a furigana serve)`);
  ok(a.ops.every((o) => o.length >= 4), `${cod}: ${a.lac} lacunas de partícula, todas com pelo menos 4 opções erradas`, JSON.stringify(a.ops.map((o) => o.length)));

  const b = await p.evaluate(() => { const ruins = [], q = (s) => document.querySelector(s);
    const le = SIM.jaLeitor._ult; le.poe(1); const e0 = le.est(); document.querySelectorAll('#lab-leitor [data-i]')[0].click(); const e1 = le.est(); const st = q('#lab-leitor [data-v=st]').textContent;
    q('#lab-leitor [data-a=furi]').click(); const semRt = !q('#lab-leitor [data-v=pal] rt'); q('#lab-leitor [data-a=rom]').click(); const rom = q('#lab-leitor [data-v=pal]').textContent.includes('romaji'); q('#lab-leitor [data-a=trad]').click(); const trad = q('#lab-leitor [data-v=pal]').textContent.includes('tradução do site');
    q('#lab-leitor [data-a=prox]').click(); const e2 = le.est();
    const qs = {};
    for (const [nome, id] of [['jaLeTraduz', 'lab-quiz'], ['jaLeParticula', 'lab-part']]) { const z = SIM[nome]._ult; z.semente(7); let qc = 0;
      for (let i = 0; i < 30; i++) { const x = z.est(); if (x.ops.length < 2 || x.ops.filter((o) => o === x.certa).length !== 1) ruins.push(nome + ' ' + x.id);
        if (nome === 'jaLeParticula') { const NAO = SIM.ja.PU_NAO, P = SIM.ja.LT_PART; x.ops.forEach((o) => { if (o !== x.certa && (NAO[P[x.certa]] || []).includes(P[o])) ruins.push('partícula proibida ' + o); }); }
        const j = x.ops.indexOf(x.certa), bb = document.querySelectorAll('#' + id + ' [data-o]'); bb[i % 2 ? j : (j + 1) % x.ops.length].click(); if (i % 2) qc++; z.nova(); }
      const fim = z.est(); z.semente(7); const s1 = z.est().id; z.semente(7); const s2 = z.est().id; qs[nome] = { ok: fim.certas === qc && fim.total === 30, mesma: s1 === s2 }; }
    const mo = SIM.jaLeMonta._ult; mo.poe(0); let e = mo.est(); const bts = () => [...document.querySelectorAll('#lab-monta [data-j]')]; const usados = new Set();
    e.alvo.forEach((t) => { const j = e.pecas.findIndex((x, k) => x === t && !usados.has(k)); usados.add(j); bts()[j].click(); }); const m1 = mo.est();
    mo.poe(0); e = mo.est(); const u2 = new Set(); [...e.alvo].reverse().forEach((t) => { const j = e.pecas.findIndex((x, k) => x === t && !u2.has(k)); u2.add(j); bts()[j].click(); }); const m2 = mo.est();
    return { ruins, e0, e1, st, semRt, rom, trad, e2, qs, m1, m2 };
  });
  ok(b.e1.sel === 0 && b.st.length > 10 && b.semRt && b.rom && b.trad && b.e2.k === 2, 'leitor: clicar mostra a leitura do pedaço; furigana, romaji e tradução se ligam e desligam; navega', JSON.stringify([b.e1, b.st.slice(0, 60)]));
  ok(b.ruins.length === 0 && b.qs.jaLeTraduz.ok && b.qs.jaLeParticula.ok && b.qs.jaLeTraduz.mesma && b.qs.jaLeParticula.mesma, 'treinos: uma certa por pergunta, partícula proibida nunca vira opção, placar por clique, mesma semente = mesma pergunta', JSON.stringify([b.ruins.slice(0, 4), b.qs]));
  ok(b.m1.fim && b.m1.certas === 1 && b.m2.fim && b.m2.certas === 1 && b.m2.total === 2, 'remontar: na ordem da fonte dá certo; ao contrário, não', JSON.stringify([b.m1, b.m2]));
};
