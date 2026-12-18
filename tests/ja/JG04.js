// JG04: leituras on e kun, okurigana, furigana e as palavras da fonte.
// As medidas são refeitas aqui direto em SIM.JA.KANJI, com um contador de moras escrito à parte; a montagem das palavras
// é comparada com uma lista escrita no teste.
module.exports = async (p, ok) => {
  const m = await p.evaluate(() => { const Z = SIM.ja, KS = SIM.JA.KANJI, ruins = [];
    const moras = (s) => [...s].filter((c) => !'ゃゅょ'.includes(c)).length, LISTA = 'いうくきつちん';
    const on = { total: 0, uma: 0, duas: 0, cabem: 0, mais: 0 }, kun = { total: 0, uma: 0, duas: 0, cabem: 0, mais: 0 }, oku = { on: [0, 0], kun: [0, 0] }; let ambas = 0, dec = 0, cer = 0, tot = 0;
    for (const K of KS) { if (K.on.length && K.kun.length) ambas++;
      for (const [t, L] of [['on', K.on], ['kun', K.kun]]) for (const l of L) { oku[t][1]++; const temOku = l.r.includes('-'); if (temOku) oku[t][0]++; if (!l.kana) continue;
        let kb = l.kana; if (temOku) { const c = (l.corte || '').split('-'); if (c[0] + c.slice(1).join('').replace(/\./g, '') !== l.kana) { ruins.push('corte ' + K.k + l.r); continue; } kb = c[0]; }
        const o = t === 'on' ? on : kun, n = moras(kb), ult = [...kb].filter((c) => !'ゃゅょ'.includes(c))[1]; o.total++; tot++; const cabe = n === 2 && LISTA.includes(ult);
        if (n === 1) o.uma++; else if (n === 2) { o.duas++; if (cabe) o.cabem++; } else o.mais++;
        const palp = temOku ? 'kun' : n === 1 ? null : cabe ? 'on' : 'kun'; if (palp) { dec++; if (palp === t) cer++; } } }
    const a = Z.placarOnForma('on'), b = Z.placarOnForma('kun'), pp = Z.placarPalpite(), po = Z.placarOku(), pt = Z.placarTem();
    const eq = (x, y) => ['total', 'uma', 'duas', 'cabem', 'mais'].every((k) => x[k] === y[k]);
    const antes = Z.ON_2A; Z.ON_2A = 'いう'; const quebrado = Z.placarPalpite(); Z.ON_2A = antes;
    return { ruins, on: eq(on, a), kun: eq(kun, b), oku: JSON.stringify(oku) === JSON.stringify(po), ambas: ambas === pt.ambas && pt.n === 80, palp: pp.total === tot && pp.decididas === dec && pp.certas === cer, nums: [a.total, a.duas, a.cabem, b.total, pp.certas, pp.decididas, po.on[0], po.kun[0]], prova: quebrado.certas < pp.certas, q: quebrado.certas }; });
  ok(m.ruins.length === 0 && m.on && m.kun && m.oku && m.ambas && m.palp && m.nums[6] === 0 && m.nums[7] > 15 && m.prova, `medidas refeitas à parte (contador de moras do teste): ${m.nums[0]} on com kana, ${m.nums[1]} de duas moras, ${m.nums[2]} com a 2ª mora da lista; ${m.nums[3]} kun; palpite ${m.nums[4]} de ${m.nums[5]}; nenhuma leitura on com okurigana e ${m.nums[7]} kun; com a lista estragada (só い う) o placar do palpite cai para ${m.q}`, m.ruins.join(' ') + JSON.stringify(m));
  const l = await p.evaluate(() => { const u = SIM.jaKjLeituras._ult, Z = SIM.ja, ruins = []; let n = 0;
    for (const K of SIM.JA.KANJI) { document.querySelector(`#lab-leit [data-k="${K.k}"]`).click(); const e = u.est(); if (e.k !== K.k || e.linhas.length !== K.on.length + K.kun.length) ruins.push('linhas ' + K.k);
      e.linhas.forEach((x, i) => { n++; const l = i < K.on.length ? K.on[i] : K.kun[i - K.on.length]; if (x.r !== l.r || x.tipo !== (i < K.on.length ? 'on' : 'kun')) ruins.push('ordem ' + K.k); if (x.forma) { if (!x.forma.startsWith(K.k)) ruins.push('forma ' + x.forma); const rest = x.forma.slice(K.k.length); if (!l.kana.endsWith(rest) || (l.r.includes('-') ? !rest : rest)) ruins.push('okurigana ' + x.forma + ' ' + l.r); if ((Z.romaji(l.kana) || '').replace(/'/g, '') !== l.r.replace(/[-']/g, '')) ruins.push('kana ' + K.k + l.r); } });
      const tela = document.querySelectorAll('#lab-leit table.tb tr').length - 1; if (tela !== e.linhas.length) ruins.push('tela ' + K.k); }
    return { ruins, n, um: (u.poe({ k: '一' }), /1 traço</.test(document.querySelector('#lab-leit [data-v=pal]').innerHTML)) }; });
  ok(l.ruins.length === 0 && l.n === 207 && l.um, `laboratório das leituras: os 80 kanji por clique, ${l.n} linhas na ordem da tabela; cada forma escrita = kanji + o fim do kana, com okurigana só onde a leitura tem hífen; o kana, lido pela regra, dá a leitura`, l.ruins.slice(0, 5).join('; '));
  const q = await p.evaluate(() => { const u = SIM.jaOnKun._ult, KS = SIM.JA.KANJI, ruins = []; u.semente(5); let c = 0; const v = new Set();
    for (let i = 0; i < 200; i++) { const e = u.est(), K = KS.find((x) => x.k === e.kanji), t = K.on.some((x) => x.r === e.leitura) ? 'on' : K.kun.some((x) => x.r === e.leitura) ? 'kun' : '?'; v.add(e.kanji + e.leitura); if (t !== e.certa) ruins.push(e.kanji + e.leitura);
      const certo = i % 3 !== 0; u.responde(certo ? (e.certa === 'on' ? 0 : 1) : (e.certa === 'on' ? 1 : 0)); u.responde(0); u.responde(1); if (certo) c++; const f = u.est(); if (f.total !== i + 1 || f.certas !== c || !f.feito) ruins.push('placar ' + i); u.nova(); }
    u.semente(5); const a = u.est().kanji + u.est().leitura; u.semente(5); const b = u.est().kanji + u.est().leitura; const e = u.est(); document.querySelectorAll('#lab-onkun [data-o]')[e.certa === 'on' ? 0 : 1].click();
    return { ruins, v: v.size, igual: a === b, clique: /Certo/.test(document.querySelector('#lab-onkun [data-v=st]').textContent) && u.est().certas === 1 }; });
  ok(q.ruins.length === 0 && q.v > 80 && q.igual && q.clique, `on ou kun: 200 perguntas com semente (${q.v} leituras diferentes), gabarito = a coluna da tabela; resposta repetida não conta; mesma semente, mesma pergunta; clique de verdade`, q.ruins.slice(0, 5).join(' '));
  const o = await p.evaluate(() => { const u = SIM.jaOkuri._ult, Z = SIM.ja, KS = SIM.JA.KANJI, ruins = []; u.semente(2); let com = 0, sem = 0;
    for (let i = 0; i < 200; i++) { const e = u.est(), K = KS.find((x) => x.k === e.kanji), l = K.kun.find((x) => x.kana === e.kana); if (!l) { ruins.push('fora ' + e.kanji + e.kana); u.nova(); continue; }
      const base = l.r.split('-')[0].replace(/'/g, ''), cs = [...e.kana]; let corte = -1; for (let j = 1; j <= cs.length; j++) { const pre = cs.slice(0, j).join(''); if ((Z.romaji(pre) || '').replace(/'/g, '') === base || (pre.endsWith('っ') && j < cs.length && (Z.romaji(e.kana) || '').replace(/'/g, '') === l.r.replace(/[-']/g, '') && (Z.romaji(cs.slice(0, j - 1).join('')) || '') + l.r.split('-')[1][0] === base)) { corte = j; break; } }
      const esp = corte < 0 ? null : e.kanji + cs.slice(corte).join(''); if (esp !== e.certa) ruins.push(`certa ${e.certa}≠${esp}`); if (new Set(e.ops).size !== e.ops.length || e.ops.filter((t) => t === e.certa).length !== 1 || e.ops.length < 2) ruins.push('ops ' + e.ops.join());
      if (l.r.includes('-')) com++; else sem++; u.responde(e.ops.indexOf(e.certa)); u.nova(); }
    const f = u.est(); u.semente(2); const e = u.est(); [...document.querySelectorAll('#lab-oku [data-o]')][e.ops.indexOf(e.certa)].click();
    return { ruins, com, sem, cer: f.certas, clique: /Certo/.test(document.querySelector('#lab-oku [data-v=st]').textContent), ruby: !!document.querySelector('#lab-oku [data-v=st] ruby rt') }; });
  ok(o.ruins.length === 0 && o.com > 30 && o.sem > 30 && o.cer === 200 && o.clique && o.ruby, `okurigana: 200 perguntas (${o.com} com okurigana, ${o.sem} sem); a forma certa é refeita no teste a partir do hífen da leitura; opções sem repetição e uma só certa; a resposta mostra a palavra com furigana`, o.ruins.slice(0, 5).join('; '));
  const f = await p.evaluate(() => { const u = SIM.jaFurigana._ult, ruins = [], e0 = u.est(); const bs = [...document.querySelectorAll('#lab-furi [data-w]')];
    bs.forEach((b, j) => { const r = b.querySelector('ruby'), rt = r.querySelector('rt').textContent, base = r.textContent.replace(rt, ''), tudo = b.textContent.replace(rt, ''); if ([...base].length !== 1 || !SIM.JA.KANJI.some((K) => K.k === base && K.kun.some((l) => l.kana === rt + tudo.slice(1)))) ruins.push('ruby ' + tudo + ' ' + rt); });
    document.querySelector('#lab-furi [data-a=esc]').click(); const e1 = u.est(); document.querySelectorAll('#lab-furi [data-w]')[7].click(); const e2 = u.est(); document.querySelector('#lab-furi [data-a=esc]').click(); const e3 = u.est();
    return { ruins, n: bs.length, e0: e0.rts, e1: e1.rts, e2: e2.rts, sel: e2.sel, e3: e3.rts, ex: e0.exemplo, ouvir: !!document.querySelector('#lab-furi [data-ouvir]') }; });
  ok(f.ruins.length === 0 && f.n > 60 && f.e0 === f.n && f.e1 === 0 && f.e2 === 1 && f.sel === 7 && f.e3 === f.n && f.ex === '日本語 にほんご' && f.ouvir, `furigana: ${f.n} palavras; em cada uma o furigana fica só em cima do kanji e, junto com o okurigana, dá o kana de uma leitura kun da tabela; esconder apaga todos, o clique revela um, mostrar devolve todos; o exemplo da fonte é 日本語 にほんご`, f.ruins.slice(0, 5).join('; '));
  const w = await p.evaluate(() => { const u = SIM.jaKjFonte._ult, N = SIM.JA.NOTAS, ruins = [], got = {};
    const ESP = { '赤い akai': 'kun', '見る miru': 'kun', '見た mita': 'kun', '金 kin': 'on', '金 kane': 'kun', '先生 sensei': 'on-on', '一生 isshō': 'nao', '上手 jōzu': 'nao', '上手 uwate': 'nao' };
    for (const x of SIM.JA.KJW) { u.poe({ w: x.w }); const e = u.est(); if (e.w !== x.w || e.leituras.length !== x.l.length) ruins.push('est ' + x.w); e.leituras.forEach((l, i) => { got[x.w + ' ' + l.r] = l.ok ? l.tipo : l.motivo; if (!N[x.l[i].nota].en.includes(x.w)) ruins.push('nota ' + x.w); }); }
    for (const k in got) { const esp = ESP[k] || 'fora'; if (got[k] !== esp) ruins.push(`${k}: ${got[k]}≠${esp}`); }
    document.querySelector('#lab-fonte [data-w="明日"]').click(); const e = u.est();
    return { ruins, n: Object.keys(got).length, pal: SIM.JA.KJW.length, clique: e.w === '明日' && e.leituras.length === 3 && document.querySelectorAll('#lab-fonte table.tb tr').length === 4 }; });
  ok(w.ruins.length === 0 && w.n === 30 && w.pal === 24 && w.clique, `palavras da fonte: ${w.pal} palavras, ${w.n} leituras; a montagem com a tabela bate com a lista do teste (fecha em 赤い, 見る, 見た, 金 ×2 e 先生; não fecha em 一生 e 上手; as outras têm kanji de fora); cada palavra está na frase citada; clique de verdade`, w.ruins.slice(0, 6).join('; '));
  const e = await p.evaluate(() => { const u = SIM.jaKjEscreve._ult, st = () => document.querySelector('#lab-esc [data-v=st]'), r = {};
    u.semente(1); u.poe({ forma: '入る', texto: 'IRU ' }); u.confere(); r.a = /Certo/.test(st().textContent); u.poe({ forma: '入る', texto: 'hairu' }); u.confere(); r.b = /Certo/.test(st().textContent);
    u.poe({ forma: '大きい', texto: 'okii' }); u.confere(); r.c = /Ainda não/.test(st().textContent); u.poe({ forma: '大きい', texto: 'ōkii' }); u.confere(); r.d = /Certo/.test(st().textContent);
    u.poe({ forma: '山', texto: '<img src=x onerror="window.__x=1">' }); u.confere(); r.e = !window.__x && !st().querySelector('img') && st().querySelector('[data-v=dig]').textContent.includes('<img'); r.est = u.est(); return r; });
  ok(e.a && e.b && e.c && e.d && e.e && e.est.total === 5 && e.est.certas === 3, 'escrever a leitura: 入る aceita iru e hairu; 大きい exige o traço (okii não, ōkii sim); o texto digitado vai para a tela como texto, não como HTML', JSON.stringify(e));
  const t = await p.evaluate(() => ({ notas: document.querySelectorAll('blockquote small[lang=en]').length, labs: ['lab-leit', 'lab-onkun', 'lab-oku', 'lab-fonte', 'lab-furi', 'lab-esc'].filter((i) => document.getElementById(i) && document.getElementById(i).textContent.length > 40).length, nums: ['1.026', '2.136', '1.110'].every((x) => document.body.textContent.includes(x)), ruby: !!document.querySelector('#furigana ruby rt') }));
  ok(t.notas >= 38 && t.labs === 6 && t.nums && t.ruby, `página: ${t.notas} frases de regra com o inglês da fonte; 6 laboratórios montados; os números das listas vêm das frases`);
};
