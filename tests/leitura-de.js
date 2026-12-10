// Conferência comum dos temas de textos do alemão (DL01, DL02, DL03), chamada pelos arquivos tests/de/DL0x.js.
// cfg = { cod, niv, n (frases), min, max (palavras por frase), cob "ok/n", textos, montaveis, medidas {mai, maiSub, maiFora, perg, pergV, virg},
//         formas: [[frase, palavra, lema, classe, pedaço de "como" ou ""]], semSep: [[frase, palavra, lema que NÃO pode aparecer]], comSep: [[frase, palavra, lema]],
//         conto: { ok, n } ou null }
// O leitor é conferido por OUTRO caminho: cada leitura de substantivo e de verbo que ele dá é procurada de novo, aqui, direto nas
// tabelas brutas (SIM.DE), sem passar pelo índice dele; e leituras escritas à mão no teste têm de aparecer.
module.exports = async (p, ok, cfg) => {
  const C = cfg.cod;
  const n = await p.evaluate((cfg) => { const Z = SIM.de, K = SIM.DE, out = { ruins: [] }, L = Z.ltFrases(cfg.niv);
    out.n = L.length; out.tam = L.map((f) => Z.lePalavras(f.de).length); out.dist = new Set(L.map((f) => f.de)).size; out.pts = new Set(L.map((f) => f.pt)).size;
    out.semDado = L.filter((f) => !(f.id > 0) || !f.autor || !/^(CC BY 2\.0 FR|CC0 1\.0)$/.test(f.lic) || !f.en || !f.pt || f.niv !== cfg.niv).map((f) => f.de);
    const c = Z.ltCobertura(cfg.niv); out.cob = c.ok + '/' + c.n;
    // outro caminho: tabelas brutas
    const junta = (re) => { const o = {}; Object.keys(K).filter((k) => re.test(k)).forEach((k) => Object.entries(K[k]).forEach(([w, x]) => { o[w] = (o[w] || '') + ' ' + w + ' ' + JSON.stringify(x); })); return o; };
    const nomes = junta(/^(PAL|NOM\d*|NOML)$/), verbos = junta(/^(VERB\d*|VERBL)$/), LT = 'A-Za-zÄÖÜäöüß';
    const dentro = (txt, w) => new RegExp('(^|[^' + LT + '])' + w + '([^' + LT + ']|$)').test(txt);
    let conf = 0; L.forEach((f) => Z.ltPalavras(f.de).forEach((x, i) => x.L.forEach((a) => { const w = x.t, wl = w[0].toLowerCase() + w.slice(1);
      if (a.cl === 'substantivo' && nomes[a.lema]) { conf++; if (!dentro(nomes[a.lema], w)) out.ruins.push(f.de + ': ' + w + ' não está na tabela de ' + a.lema); }
      if (a.cl === 'verbo' && verbos[a.lema]) { conf++; const alvo = a.sep ? null : w; if (alvo && !(dentro(verbos[a.lema], w) || (i === 0 && dentro(verbos[a.lema], wl)))) out.ruins.push(f.de + ': ' + w + ' não está na tabela de ' + a.lema); } })));
    out.conf = conf;
    const acha = (fr, w) => { const ps = Z.ltPalavras(fr), x = ps.find((y) => y.t === w); return x ? x.L : null; };
    cfg.formas.forEach(([fr, w, lema, cl, como]) => { const a = acha(fr, w); if (!a || !a.some((o) => o.lema === lema && o.cl === cl && (!como || o.como.join(';').includes(como)))) out.ruins.push('esperava ' + w + ' = ' + lema + ' (' + cl + ' ' + como + ') em "' + fr + '" → ' + (a ? a.map((o) => o.lema + ':' + o.cl + ':' + o.como.join(',')).join(' / ') : 'palavra não achada')); });
    (cfg.semSep || []).forEach(([fr, w, lema]) => { const a = acha(fr, w); if (!a || a.some((o) => o.lema === lema)) out.ruins.push(w + ' não devia ser lido como ' + lema + ' em "' + fr + '"'); });
    (cfg.comSep || []).forEach(([fr, w, lema]) => { const a = acha(fr, w); if (!a || !a.some((o) => o.lema === lema)) out.ruins.push(w + ' devia ser lido como ' + lema + ' em "' + fr + '"'); });
    // provas: a cobertura acusa palavra inventada; a partícula só conta no fim da oração
    const pv = Z.leCobertura(['Ich xyzzyk Brot.']); out.prova = pv.ok + '/' + pv.n + ':' + Object.keys(pv.fora).join(',');
    out.part = [Z.ltPalavras('Wir kauften ein Auto.')[1].L.map((o) => o.lema).join(','), Z.ltPalavras('Schlag das Buch auf!')[0].L.map((o) => o.lema).sort().join(','), Z.ltPalavras('Schlag auf das Buch!')[0].L.map((o) => o.lema).join(',')].join(' | ');
    const M = Z.ltMedidas(cfg.niv); out.med = { mai: M.mai, maiSub: M.maiSub, maiFora: M.maiFora.join(','), perg: M.perg, pergV: M.pergV, virg: M.virg };
    const T = Z.ltTextos(cfg.niv); out.textos = T.length; out.conto = T.filter((t) => t.conto).map((t) => { const k = Z.leCobertura(t.de); return k.ok + '/' + k.n + ':' + t.de.length + ':' + t.pt.length + ':' + t.en.length; }).join(';');
    out.montaveis = Z.ltMontaveis(L).length; out.lac = L.filter((f) => Z.ltLacunas(f.de).length).length;
    out.pagina = (document.body.innerText.match(/reconhece (\d+) de (\d+) palavras/) || []).slice(1).join('/');
    out.cred = (document.querySelector('.cred-linha') || {}).textContent || ''; out.exs = document.querySelectorAll('.ex').length; out.labs = ['lab-leitor', 'lab-quiz', 'lab-lacuna', 'lab-monta'].filter((i) => document.getElementById(i) && document.getElementById(i).children.length > 1).length;
    out.autores = L.every((f) => document.body.innerText.includes(f.autor));
    return out; }, cfg);
  ok(n.n === cfg.n && n.dist === cfg.n && n.pts === cfg.n && n.semDado.length === 0, `${C}: ${n.n} frases do Tatoeba, todas diferentes, cada uma com número, autor, licença, inglês da fonte e tradução do site` + (n.semDado.length ? ' → ' + n.semDado.join(' | ') : ''));
  ok(Math.min(...n.tam) >= cfg.min && Math.max(...n.tam) <= cfg.max, `${C}: o nível ${cfg.niv} é o tamanho da frase: de ${Math.min(...n.tam)} a ${Math.max(...n.tam)} palavras (esperado ${cfg.min} a ${cfg.max})`);
  ok(n.cob === cfg.cob && n.pagina === cfg.cob, `${C}: cobertura do leitor nas frases = ${n.cob}, e a página escreve ${n.pagina} (esperado ${cfg.cob})`);
  ok(n.ruins.length === 0 && n.conf > cfg.n, `${C}: ${n.conf} leituras de substantivo e de verbo refeitas direto nas tabelas, e ${cfg.formas.length} leituras escritas no teste aparecem` + (n.ruins.length ? ' → ' + n.ruins.slice(0, 6).join(' || ') : ''));
  ok(n.prova === '2/3:xyzzyk', `${C}: prova: palavra inventada fica sem leitura e a cobertura cai (${n.prova})`);
  ok(n.part === 'kaufen | aufschlagen,schlagen | schlagen', `${C}: a partícula só vale no fim da oração (${n.part})`);
  ok(JSON.stringify(n.med) === JSON.stringify(cfg.medidas), `${C}: medidas do nível ${JSON.stringify(n.med)}`);
  ok(n.textos === cfg.textos && n.montaveis === cfg.montaveis && n.lac >= cfg.n - 2, `${C}: ${n.textos} textos no leitor, ${n.montaveis} frases de remontar, ${n.lac} com lacuna possível`);
  if (cfg.conto) ok(n.conto === cfg.conto, `${C}: conto: cobertura e parágrafos (${n.conto})`); else ok(n.conto === '', `${C}: sem conto neste nível`);
  ok(/Tatoeba \(CC BY 2\.0 FR\)/.test(n.cred) && /CC BY-SA 4\.0/.test(n.cred) && n.autores, `${C}: linha de crédito com Tatoeba e os autores das frases na página`);
  ok(n.exs === 16 && n.labs === 4, `${C}: 16 exercícios e 4 laboratórios montados (${n.exs}, ${n.labs})`);

  // leitor: clique de verdade
  await p.evaluate(() => { SIM.deLeitor._ult.poe(0); document.getElementById('lab-leitor').scrollIntoView(); });
  const w0 = await p.evaluate(() => { const s = document.querySelectorAll('#lab-leitor [data-lin="0"] [data-w]'); return { n: s.length, t: [...s].map((x) => x.textContent) }; });
  await p.click('#lab-leitor [data-lin="0"] [data-w="1"]');
  const l1 = await p.evaluate(() => { const e = SIM.deLeitor._ult.est(), x = SIM.de.ltPalavras(SIM.deLeitor._ult.textos()[0].de[0])[1]; return { sel: e.sel, lin: e.lin, st: e.st, lema: x.L[0] ? x.L[0].lema : '', trad: e.trad, pal: e.pal, pt: SIM.deLeitor._ult.textos()[0].pt[0], cob: e.cob, pont: e.pontilhadas.length }; });
  ok(w0.n >= 2 && l1.sel === 1 && l1.lin === 0 && l1.st.includes(w0.t[1] + ':') && l1.st.includes(l1.lema) && !l1.trad && !l1.pal.includes(l1.pt), `${C}: leitor: clicar na 2ª palavra (${w0.t[1]}) mostra de onde ela vem (${l1.lema}); a tradução começa escondida`);
  await p.click('#lab-leitor [data-v=trad]'); const l2 = await p.evaluate(() => { const e = SIM.deLeitor._ult.est(); return e.trad && e.pal.includes(SIM.deLeitor._ult.textos()[0].pt[0]) && /inglês da fonte/.test(e.pal); });
  await p.click('#lab-leitor [data-v=prox]'); const l3 = await p.evaluate(() => { const e = SIM.deLeitor._ult.est(); return e.k === 1 && !e.trad && e.sel === null; });
  ok(l2 && l3, `${C}: leitor: a tradução aparece com o inglês da fonte quando pedida, e some ao trocar de texto`);
  const lt = await p.evaluate(() => { const U = SIM.deLeitor._ult, r = []; let tot = 0, okk = 0; for (let i = 0; i < U.textos().length; i++) { U.poe(i); const e = U.est(), nb = document.querySelectorAll('#lab-leitor [data-w]').length; tot += e.cob.n; okk += e.cob.ok; if (nb !== e.cob.n || e.pontilhadas.length !== e.cob.n - e.cob.ok) r.push(i); } U.poe(0); return { r, tot, okk }; });
  ok(lt.r.length === 0 && (cfg.conto ? lt.tot > +cfg.cob.split('/')[1] : lt.okk + '/' + lt.tot === cfg.cob), `${C}: leitor: em todo texto, uma palavra clicável por palavra e pontilhado só nas sem leitura (${lt.okk} de ${lt.tot})`);
  await p.click('#lab-leitor [data-v=ouvir]'); const semvoz = await p.evaluate(() => document.querySelector('#lab-leitor [data-v=semvoz]').textContent);
  ok(/voz/i.test(semvoz), `${C}: sem voz alemã no navegador de teste, o botão ouvir só avisa ("${semvoz.slice(0, 50)}")`);

  // escolher a tradução
  const q1 = await p.evaluate(() => { const U = SIM.deLeTraduz._ult, a = []; for (const s of [5, 5, 9]) { U.poe(0); U.semente(s); const e = U.est(); a.push(e.de + '|' + e.ops.join('|')); } const e = U.est(); return { a, ok4: e.ops.length === 4 && new Set(e.ops).size === 4 && e.ops.includes(e.certa) }; });
  ok(q1.a[0] === q1.a[1] && q1.a[0] !== q1.a[2] && q1.ok4, `${C}: tradução: mesma semente, mesma frase e mesmas alternativas; quatro alternativas diferentes, uma certa`);
  const certa = await p.evaluate(() => SIM.deLeTraduz._ult.est().certa);
  await p.evaluate((c) => { [...document.querySelectorAll('#lab-quiz [data-o]')].find((b) => b.dataset.o === c).click(); }, certa);
  const q2 = await p.evaluate(() => { const U = SIM.deLeTraduz._ult, e = U.est(), t = document.getElementById('lab-quiz').textContent; U.poe(1); const er = U.est().ops.find((o) => o !== U.est().certa); U.responde(er); const e2 = U.est(); return { a: e.certos + '/' + e.feitos, b: e2.certos + '/' + e2.feitos, t: /Tatoeba nº \d+/.test(t) && /Inglês da fonte/.test(t) }; });
  ok(q2.a === '1/1' && q2.b === '1/2' && q2.t, `${C}: tradução: clicar na certa conta (${q2.a}), na errada não (${q2.b}); depois da resposta aparecem o número e o autor da frase`);

  // lacuna: digitação de verdade; a maiúscula conta
  const lc = await p.evaluate(() => { const U = SIM.deLeLacuna._ult, L = U.frases(); let i = L.findIndex((f) => SIM.de.ltLacunas(f.de).some((k) => /^[A-ZÄÖÜ]/.test(SIM.de.lePalavras(f.de)[k]) && k > 0)); const k = SIM.de.ltLacunas(L[i].de).find((k) => k > 0 && /^[A-ZÄÖÜ]/.test(SIM.de.lePalavras(L[i].de)[k])); U.poe(i, k); const e = U.est(); return { i, k, alvo: e.alvo, some: !e.t.includes(e.alvo) }; });
  await p.fill('#lab-lacuna [data-v=in]', lc.alvo.toLowerCase()); await p.click('#lab-lacuna [data-v=conf]'); const lc1 = await p.evaluate(() => SIM.deLeLacuna._ult.est());
  await p.evaluate(([i, k]) => SIM.deLeLacuna._ult.poe(i, k), [lc.i, lc.k]); await p.click('#lab-lacuna [data-v=in]'); await p.keyboard.type(lc.alvo); await p.keyboard.press('Enter'); const lc2 = await p.evaluate(() => SIM.deLeLacuna._ult.est());
  ok(lc.some && lc1.res === false && lc2.res === true && lc2.certos === 1 && lc2.feitos === 2 && lc2.t.includes(lc.alvo), `${C}: lacuna: a palavra some da frase; "${lc.alvo.toLowerCase()}" (sem maiúscula) é recusada e "${lc.alvo}" digitada é aceita`);
  const lc3 = await p.evaluate(() => { const U = SIM.deLeLacuna._ult, r = []; U.frases().forEach((f, i) => SIM.de.ltLacunas(f.de).forEach((k) => { U.poe(i, k); const e = U.est(); U.responde(e.alvo); if (!U.est().res || e.t.includes(' ' + e.alvo + ' ')) r.push(f.de + ':' + e.alvo); })); return r; });
  ok(lc3.length === 0, `${C}: lacuna: em toda frase e toda lacuna possível, a palavra da fonte é aceita` + (lc3.length ? ' → ' + lc3.slice(0, 4).join(' | ') : ''));

  // remontar: cliques de verdade
  const mt = await p.evaluate(() => { const U = SIM.deLeMonta._ult; U.poe(0); const e = U.est(); return { ordem: e.ordem, certa: e.certa, de: e.de, mesma: e.ordem.join(' ') === e.certa.join(' ') }; });
  for (const w of mt.certa) await p.evaluate((w) => { [...document.querySelectorAll('#lab-monta [data-p]')].find((b) => b.textContent === w && !b.disabled).click(); }, w);
  await p.click('#lab-monta [data-v=conf]'); const mt1 = await p.evaluate(() => SIM.deLeMonta._ult.est());
  const mt2 = await p.evaluate(() => { const U = SIM.deLeMonta._ult; U.poe(1); const e = U.est(); e.ordem.forEach((_, i) => U.clica(i)); U.confere(); const a = U.est(); const r = []; U.frases().forEach((f, i) => { U.poe(i); U.resolve(); U.confere(); const x = U.est(); if (!x.res || x.ordem.join(' ') === x.certa.join(' ') || x.ordem.slice().sort().join(' ') !== x.certa.slice().sort().join(' ')) r.push(f.de); }); return { errada: a.res, r }; });
  ok(!mt.mesma && mt1.res === true && mt2.errada === false && mt2.r.length === 0, `${C}: remontar: as peças vêm embaralhadas; clicar na ordem da fonte é aceito, a ordem embaralhada não; todas as frases se resolvem` + (mt2.r.length ? ' → ' + mt2.r.slice(0, 3).join(' | ') : ''));
};
