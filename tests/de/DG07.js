// DG07: adjetivos. As 2352 formas do banco são refeitas aqui com uma tabela de terminações e uma lista de radicais ESCRITAS NO TESTE
// (à parte dos dados gerados); as frases da fonte são conferidas de novo, pedaço por pedaço, com tabelas do teste; as medidas
// (predicativo + terminação, fraca, mista, forte, comparação) são refeitas por outro caminho e provadas (estragando uma forma de
// propósito, a medida tem de acusar); e os sete laboratórios.
module.exports = async (p, ok) => {
  const n = await p.evaluate(() => { const Z = SIM.de, D = SIM.DE, A = D.ADJS, out = {}, K4 = ['nom', 'acc', 'dat', 'gen'];
    const TE = { forte: { nom: ['er', 'e', 'es', 'e'], acc: ['en', 'e', 'es', 'e'], dat: ['em', 'er', 'em', 'en'], gen: ['en', 'er', 'en', 'er'] },
      fraca: { nom: ['e', 'e', 'e', 'en'], acc: ['en', 'e', 'e', 'en'], dat: ['en', 'en', 'en', 'en'], gen: ['en', 'en', 'en', 'en'] },
      mista: { nom: ['er', 'e', 'es', 'en'], acc: ['en', 'e', 'es', 'en'], dat: ['en', 'en', 'en', 'en'], gen: ['en', 'en', 'en', 'en'] } };
    const RAIZ = { dunkel: 'dunkl', edel: 'edl', hoch: 'hoh', 'müde': 'müd', teuer: 'teur' }, raiz = (a) => RAIZ[a] || a;
    const DEF = { nom: ['der', 'die', 'das', 'die'], acc: ['den', 'die', 'das', 'die'], dat: ['dem', 'der', 'dem', 'den'], gen: ['des', 'der', 'des', 'der'] }, TEIN = { nom: ['', 'e', '', 'e'], acc: ['en', 'e', '', 'e'], dat: ['em', 'er', 'em', 'en'], gen: ['es', 'er', 'es', 'er'] };
    const as = Object.keys(D.ADJ); let formas = 0, ruins = [];
    for (const a of as) for (const t of ['forte', 'fraca', 'mista']) for (const k of K4) for (let i = 0; i < 4; i++) { formas++; if (D.ADJ[a].t[t][k][i] !== raiz(a) + TE[t][k][i]) ruins.push(a + ' ' + t + ' ' + k + ' ' + i + ': ' + D.ADJ[a].t[t][k][i]); }
    out.n = as.length; out.formas = formas; out.ruins = ruins; out.semPt = as.filter((a) => !D.ADJ[a].pt || !D.ADJ[a].en).length;
    // a tabela de uma letra por casa, comparada com a tabela do teste
    out.letras = ['forte', 'fraca', 'mista'].every((t) => K4.every((k) => [0, 1, 2, 3].every((i) => TE[t][k][i].slice(-1) === A.fins[t][k][i])));
    out.letrasEin = K4.map((k) => A.fins.ein[k].join('')).join(' '); out.letrasDer = K4.map((k) => A.fins.der[k].join('')).join(' ');
    // frases: cada pedaço de novo
    const pal = (w) => D.PAL[w] || D.NOM[w] || D.NOM2[w] || D.NOM3[w] || D.NOM4[w] || D.NOM5[w];
    const bruto = (w, k, pl) => (pal(w).decl[k][pl ? 1 : 0] || '').split(',').map((s) => s.trim().replace(/\d+$/, '')).filter(Boolean).flatMap((s) => { const m = s.match(/^(.*)\((\w+)\)(.*)$/); return m ? [m[1] + m[3], m[1] + m[2] + m[3]] : [s]; });
    const frenteOk = (id, k, col, f) => (id === 'der' ? DEF[k][col] === f : id + TEIN[k][col] === f);
    const fr = [], cont = { forte: 0, fraca: 0, mista: 0 };
    for (const f of A.frases) for (const x of f.p) { cont[x.tipo]++; const ps = x.t.split(' '), nome = ps[ps.length - 1], forma = ps[ps.length - 2], low = (s) => s[0].toLowerCase() + s.slice(1), w = pal(x.lema), col = x.num === 'pl' ? 3 : 'mfn'.indexOf(w.g), fd = x.frente || (ps.length === 3 ? ps[0] : null);
      if (f.f.substr(x.i, x.t.length) !== x.t) fr.push(f.f + ' (posição)');
      if (w.g !== x.g || col !== x.col || !bruto(x.lema, x.caso, x.num === 'pl').includes(nome)) fr.push(f.f + ' (substantivo)');
      if (low(forma) !== raiz(x.adj) + TE[x.tipo][x.caso][col] || low(forma) !== x.forma) fr.push(f.f + ' (adjetivo)');
      if ((fd === null) !== (x.tipo === 'forte') || (fd !== null && !frenteOk(x.det, x.caso, col, low(fd)))) fr.push(f.f + ' (palavra da frente)');
      if (fd !== null && (x.tipo === 'fraca') !== (x.det === 'der' || x.det === 'dieser')) fr.push(f.f + ' (tipo)');
      const casos = K4.filter((k) => bruto(x.lema, k, x.num === 'pl').includes(nome) && raiz(x.adj) + TE[x.tipo][k][col] === x.forma && (fd === null || frenteOk(x.det, k, col, low(fd))));
      if (casos.join() !== x.casos.join() || !casos.includes(x.caso)) fr.push(f.f + ' (casos: ' + casos + ' × ' + x.casos + ')'); }
    out.frases = A.frases.length; out.fr = fr; out.cont = cont; out.frSem = A.frases.filter((f) => !f.pt || !f.fonte || !f.url).length;
    // exemplos por extenso da Wikipedia
    out.ex = A.ex.map((e) => e.tipo + ':' + e.p.map((x) => x.t).join('|')).join(' ; ');
    // listas e casos do laboratório "forte, fraca ou mista?"
    const MEU = { forte: ['(sem artigo)', 'etwas', 'mehr', 'wenig-', 'viel-', 'mehrer-', 'einig-', 'ein paar', 'ein bisschen'], mista: ['ein-', 'kein-', 'mein-', 'dein-', 'sein-', 'ihr-'], fraca: ['der', 'die', 'das', 'derselb-', 'dies-', 'jen-', 'jed-', 'manch-', 'solch-', 'welch-', 'alle', 'beide'] };
    out.quando = A.quando.length; out.quandoOk = A.quando.every((q) => MEU[q[1]].includes(q[0]) && q[2] && q[3]) && Object.keys(MEU).every((t) => A.quando.filter((q) => q[1] === t).length === MEU[t].length);
    out.listas = ['forte', 'mista', 'fraca', 'sem'].map((k) => A.listas[k].length).join(); out.listasPt = Object.values(A.listas).every((l) => l.every((x) => x[0] && x[1]));
    // medidas
    const pa = Z.placarAdj(); let okMeu = 0; const erraMeu = [];
    for (const a of as) { let c = 0; for (const t of ['forte', 'fraca', 'mista']) for (const k of K4) for (let i = 0; i < 4; i++) if (a + TE[t][k][i] === D.ADJ[a].t[t][k][i]) c++; okMeu += c; if (c < 48) erraMeu.push(a); }
    out.pa = [pa.n, pa.porAdj, pa.casas, pa.ok, pa.okRaiz, pa.certos.length, pa.erra.join()]; out.paMeu = [okMeu, erraMeu.join()];
    out.tres = [Z.placarFraca().ok.length, Z.placarMista().ok.length, Z.placarForte().ok.length, Z.einSemFim().map((c) => c.caso + c.col).join(), Z.forteDifere('neu').map((c) => c.caso + c.col).join()];
    // prova: estragando uma forma, as medidas acusam
    const g = D.ADJ.neu.t.fraca.nom[0]; D.ADJ.neu.t.fraca.nom[0] = 'neuen'; out.ruim1 = [Z.placarAdj().ok, Z.placarAdj().okRaiz, Z.placarFraca().ok.length, Z.placarMista().ok.length]; D.ADJ.neu.t.fraca.nom[0] = g;
    const g2 = D.ADJ.neu.t.forte.gen[0]; D.ADJ.neu.t.forte.gen[0] = 'neues'; out.ruim2 = [Z.placarForte().ok.length, Z.placarAdj().okRaiz]; D.ADJ.neu.t.forte.gen[0] = g2;
    const g3 = D.ADJ.neu.t.mista.nom[2]; D.ADJ.neu.t.mista.nom[2] = 'neue'; out.ruim3 = Z.placarMista().ok.length; D.ADJ.neu.t.mista.nom[2] = g3; out.volta = [Z.placarAdj().ok, Z.placarFraca().ok.length, Z.placarMista().ok.length, Z.placarForte().ok.length];
    // comparação, por outro caminho
    const pc = Z.placarComp(); let c1 = 0, s1 = 0; const trema = [], tem = (s) => /[äöü]/.test(s);
    for (const a of as) { const x = D.ADJ[a]; if (x.comp.indexOf(a + 'er') >= 0) c1++; else if (x.comp.some((c) => tem(c) && !tem(a) && c.length === a.length + 2)) trema.push(a); if (x.sup.indexOf('am ' + a + 'sten') >= 0) s1++; }
    out.pc = [pc.n, pc.cOk.length, pc.cTrema.length, pc.cOutro.join(), pc.sOk.length, pc.sEst.length, pc.sOutro.join()]; out.pcMeu = [c1, trema.length, s1, trema.join() === pc.cTrema.join()];
    const gc = D.ADJ.klein.comp; D.ADJ.klein.comp = ['kleinr']; out.pcRuim = Z.placarComp().cOk.length; D.ADJ.klein.comp = gc;
    out.schon = [D.ADJ['schön'].comp.join(), D.ADJ['schön'].sup.join(), A.comp.length];
    // sintagmas
    const s = (id, a, w, k, num) => { const c = Z.adjSintagma(id, a, w, k, num || 'sg'); return c ? c.txt + '/' + c.tipo + '/' + c.fim : null; };
    out.sint = [s('der', 'neu', 'Tisch', 'acc'), s('ein', 'gut', 'Kind', 'nom'), s(null, 'kalt', 'Wasser', 'dat'), s('ein', 'gut', 'Kind', 'nom', 'pl'), s('kein', 'gut', 'Kind', 'nom', 'pl'), s('der', 'dunkel', 'Zimmer', 'nom'), s(null, 'kalt', 'Wasser', 'gen'), s('mein', 'alt', 'Freund', 'dat', 'pl')];
    return out; });
  ok(n.n === 49 && n.formas === 2352 && n.ruins.length === 0 && n.semPt === 0, `banco: ${n.n} adjetivos; as ${n.formas} formas das três declinações são radical + terminação, com a tabela de terminações e os cinco radicais escritos no teste (diferentes: ${n.ruins.slice(0, 3).join('; ') || 'nenhuma'}); todos com tradução e definição da fonte`);
  ok(n.letras && n.letrasEin === 'XeXe neXe mrmn srsr' && n.letrasDer === 'rese nese mrmn srsr', `a tabela de uma letra por casa da fonte é a do teste nas três declinações; linhas das palavras da frente: ein ${n.letrasEin}; der ${n.letrasDer}`);
  ok(n.frases === 38 && n.fr.length === 0 && n.frSem === 0 && n.cont.forte === 8 && n.cont.fraca === 6 && n.cont.mista === 24, `${n.frases} frases da fonte (${n.cont.forte} fortes, ${n.cont.fraca} fracas, ${n.cont.mista} mistas): em cada uma, posição, substantivo, adjetivo, palavra da frente, declinação e lista de casos possíveis refeitos com as tabelas do teste (problemas: ${n.fr.slice(0, 3).join('; ') || 'nenhum'})`);
  ok(n.ex === 'forte:Guter Mann|gutes Kind|gute Frau|gute Menschen ; mista:ein guter Mann|ein gutes Kind|eine gute Frau|keine guten Menschen ; fraca:Der gute Mann|das gute Kind|die gute Frau|die guten Menschen ; pred:', `os quatro exemplos por extenso da Wikipedia, com os doze pedaços conferidos pelo gerador`);
  ok(n.quando === 27 && n.quandoOk && n.listas === '6,2,6,3' && n.listasPt, `${n.quando} palavras da frente para o laboratório, cada uma na declinação da lista do teste; listas da fonte com ${n.listas} linhas, todas com tradução`);
  ok(n.pa.join('|') === '49|48|2352|2112|2352|44|dunkel,edel,hoch,müde,teuer' && n.paMeu.join('|') === '2112|dunkel,edel,hoch,müde,teuer', `regra "predicativo + terminação": ${n.pa[3]} de ${n.pa[2]} casas, ${n.pa[5]} adjetivos inteiros, erra em ${n.pa[6]}; com o radical do dicionário, ${n.pa[4]}; a conta refeita no teste dá ${n.paMeu[0]} e os mesmos cinco`);
  ok(n.tres.join('|') === '49|49|49|nom0,nom2,acc2|gen0,gen2', `as três frases da fonte valem nos 49: fraca (cinco -e), mista (igual à forte em seis casas), forte (igual a dieser menos em ${n.tres[4]}); ein fica sem terminação em ${n.tres[3]}`);
  ok(n.ruim1.join() === '2111,2351,48,49' && n.ruim2.join() === '48,2351' && n.ruim3 === 48 && n.volta.join() === '2112,49,49,49', `PROVA: trocando "der neue" por "der neuen", os placares caem para ${n.ruim1.slice(0, 3).join(', ')}; trocando o genitivo forte por "neues", a medida da forte cai para ${n.ruim2[0]}; trocando "ein neues" por "ein neue", a da mista cai para ${n.ruim3}; desfeito, tudo volta`);
  ok(n.pc.join('|') === '49|29|14|dunkel,edel,gut,hoch,müde,teuer|25|22|gut,nah' && n.pcMeu.join() === '29,14,25,true' && n.pcRuim === 28 && n.schon.join('|') === 'schöner|am schönsten|8', `comparação: comparativo certo em ${n.pc[1]}, com trema em ${n.pc[2]}, outro radical em ${n.pc[3]}; superlativo certo em ${n.pc[4]}, -esten ou trema em ${n.pc[5]}, outro em ${n.pc[6]}; refeito no teste; estragando o comparativo de klein, cai para ${n.pcRuim}; schön bate com a fonte`);
  ok(n.sint[0] === 'den neuen Tisch/fraca/en' && n.sint[1] === 'ein gutes Kind/mista/es' && n.sint[2] === 'kaltem Wasser/forte/em' && n.sint[3] === null && n.sint[4] === 'keine guten Kinder/mista/en' && n.sint[5] === 'das dunkle Zimmer/fraca/e' && n.sint[6] === 'kalten Wassers/forte/en' && n.sint[7] === 'meinen alten Freunden/mista/en', 'as oito combinações de controle saem como o esperado, uma a uma');

  // ---------- laboratórios ----------
  const ids = ['lab-adjtabela', 'lab-adjtipo', 'lab-adjfrase', 'lab-adjregra', 'lab-adjcomp', 'lab-adjquiz', 'lab-adjescreve'];
  const tem = await p.evaluate((ids) => ids.map((id) => !!document.getElementById(id) && document.getElementById(id).textContent.length > 40), ids);
  ok(tem.every(Boolean), `os ${ids.length} laboratórios estão na página, com conteúdo`);
  // tabela: clicando de verdade
  await p.click('#lab-adjtabela [data-t=mista]'); await p.click('#lab-adjtabela [data-a=gut]');
  const t = await p.evaluate(() => { const U = SIM.deAdjTabela._ult, e = U.est(), el = document.getElementById('lab-adjtabela'), out = { w: e.w, tipo: e.tipo, cel: e.celulas.map((l) => l.join(',')).join(' / '), cor: [...el.querySelectorAll('td b')].filter((b) => /materia/.test(b.getAttribute('style'))).length };
    U.poe('hoch', 'fraca'); out.hoch = U.est().celulas[0].join(','); out.raiz = U.est().raiz; out.st = /radical nas formas declinadas: hoh-/.test(el.textContent); U.poe('neu', 'forte'); out.forte = U.est().celulas[3].join(','); U.semente(4); el.querySelector('[data-a="?"]').click(); out.outro = U.est().w; return out; });
  ok(t.w === 'gut' && t.tipo === 'mista' && t.cel === 'ein guter,eine gute,ein gutes,keine guten / einen guten,eine gute,ein gutes,keine guten / einem guten,einer guten,einem guten,keinen guten / eines guten,einer guten,eines guten,keiner guten' && t.cor === 3, `"A tabela do adjetivo": clicando em mista e em gut, as 16 casas são as da fonte (${t.cel.split(' / ')[0]}…), com ${t.cor} terminações em cor (as que não são -e nem -en: as três casas em que ein fica sem terminação)`);
  ok(t.hoch === 'der hohe,die hohe,das hohe,die hohen' && t.raiz === 'hoh' && t.st && t.forte === 'neuen,neuer,neuen,neuer' && t.outro !== 'neu', `na fraca, hoch aparece com o radical hoh- (${t.hoch}); na forte de neu, o genitivo é ${t.forte}; o botão "outro" troca o adjetivo (${t.outro})`);
  // forte, fraca ou mista
  const q = await p.evaluate(() => { const U = SIM.deAdjTipo._ult, Q = SIM.DE.ADJS.quando, el = document.getElementById('lab-adjtipo'); let certos = 0; const out = {};
    for (let i = 0; i < U.n(); i++) { U.poe(i); U.responde(Q[i][1]); if (/Certo/.test(el.textContent) && el.textContent.includes(Q[i][3])) certos++; }
    out.certos = certos; out.n = U.n(); U.poe(Q.findIndex((x) => x[0] === 'kein-')); U.responde('fraca'); out.errado = /Ainda não/.test(el.textContent) && /declinação mista/.test(el.textContent); out.est = U.est();
    U.semente(3); const vistos = new Set(); for (let i = 0; i < 200; i++) { vistos.add(U.est().pal); el.querySelector('[data-v=prox]').click(); } out.vistos = vistos.size; return out; });
  ok(q.certos === 27 && q.n === 27 && q.errado && q.est.feitos === 28 && q.vistos === 27, `"Forte, fraca ou mista?": as ${q.n} palavras, respondidas com a declinação da lista, dão "Certo" e mostram a linha da fonte; "fraca" para kein- dá "Ainda não" e mostra mista; em 200 sorteios aparecem as ${q.vistos}`);
  // frases
  const f = await p.evaluate(() => { const U = SIM.deAdjFrase._ult, FS = SIM.DE.ADJS.frases, el = document.getElementById('lab-adjfrase'); let certos = 0, cor = 0; const out = {};
    for (let i = 0; i < U.n(); i++) { U.poe(i); if (el.querySelector('b[style*="materia"]').textContent === FS[i].p[0].t) cor++; U.responde(FS[i].p[0].tipo); if (/Certo/.test(el.textContent) && el.textContent.includes(FS[i].pt)) certos++; }
    out.certos = certos; out.cor = cor; out.n = U.n(); U.poe(FS.findIndex((x) => x.f === 'Ich lebe in einem großen Haus.')); out.antes = !/dativo/.test(el.textContent); return out; });
  await p.click('#lab-adjfrase [data-o=mista]');
  const f2 = await p.evaluate(() => document.getElementById('lab-adjfrase').textContent);
  ok(f.certos === 38 && f.cor === 38 && f.antes && /Certo/.test(f2) && /vem depois de einem/.test(f2) && /dativo neutro \(Haus\)/.test(f2) && /Eu moro numa casa grande/.test(f2), `"Nas frases da fonte": nas ${f.n} frases o pedaço em cor é o conferido e a declinação certa é aceita; em "Ich lebe in einem großen Haus." a explicação só aparece depois da resposta (clique de verdade em mista): depois de einem, dativo neutro`);
  // regra
  await p.click('#lab-adjregra [data-m=certos]');
  const r = await p.evaluate(() => { const U = SIM.deAdjRegra._ult, el = document.getElementById('lab-adjregra'), out = { modo: U.est().modo, linhas: el.querySelectorAll('tbody tr').length, todos48: [...el.querySelectorAll('tbody tr')].every((tr) => /48 de 48/.test(tr.textContent)) };
    U.modo('erra'); out.erra = U.est().lista.join(); out.txt = /der dunkele/.test(el.textContent) && /der dunkle/.test(el.textContent) && /dunkl-/.test(el.textContent); out.st = /<b>44<\/b>/.test(el.innerHTML) && /<b>2112<\/b> de 2352/.test(el.innerHTML) && /<b>2352<\/b> de 2352/.test(el.innerHTML); out.menos = [...el.querySelectorAll('tbody tr')].every((tr) => !/48 de 48/.test(tr.textContent)); return out; });
  ok(r.modo === 'certos' && r.linhas === 8 && r.todos48 && r.erra === 'dunkel,edel,hoch,müde,teuer' && r.txt && r.st && r.menos, `"Predicativo mais terminação": o botão "acerta" (clique de verdade) mostra 8 adjetivos com 48 de 48; "erra" mostra ${r.erra}, com "der dunkele" × "der dunkle" e o radical; a tela diz 44, 2112 de 2352 e 2352 de 2352`);
  // comparação
  await p.click('#lab-adjcomp [data-m=cTrema]');
  const c = await p.evaluate(() => { const U = SIM.deAdjComp._ult, el = document.getElementById('lab-adjcomp'), out = { modo: U.est().modo, lista: U.est().lista.length, alt: U.est().lista.includes('alt') ? /älter/.test(el.textContent) : true, st: /certo em <b>29<\/b>/.test(el.innerHTML) && /em 14 o dicionário/.test(el.textContent) && /certo em <b>25<\/b>/.test(el.innerHTML) };
    U.modo('cOutro'); out.outro = U.est().lista.join(); out.besser = /besser/.test(el.textContent) && /am besten/.test(el.textContent); U.modo('sEst'); out.est = U.est().lista.every((w) => SIM.DE.ADJ[w].sup.indexOf('am ' + w + 'sten') < 0); return out; });
  ok(c.modo === 'cTrema' && c.lista === 8 && c.alt && c.st && c.outro === 'dunkel,edel,gut,hoch,müde,teuer' && c.besser && c.est, `"Comparativo e superlativo": "com trema" (clique de verdade) mostra 8 por vez; a tela diz 29, 14 e 25; "outro radical" mostra ${c.outro}, com besser e am besten; em "-esten" nenhum superlativo é o da regra`);
  // quiz da terminação
  const z = await p.evaluate(() => { const U = SIM.deAdjQuiz._ult, el = document.getElementById('lab-adjquiz'), out = {}, Z = SIM.de;
    U.poe('der', 'neu', 'Tisch', 'acc', 'sg'); out.lac = /den neu___ Tisch/.test(el.textContent); out.semResp = !/den neuen Tisch/.test(el.textContent); U.responde('e'); out.errado = /Ainda não/.test(el.textContent) && /den neuen Tisch/.test(el.textContent);
    U.poe('ein', 'gut', 'Kind', 'nom', 'sg'); U.responde('es'); out.certo = /Certo/.test(el.textContent) && /Declinação mista/.test(el.textContent); out.est = U.est();
    const tipos = {}, fins = {}; let ruins = 0, eis = 0; for (const m of ['fraca', 'mista', 'forte', 'todos']) { U.modo(m); U.semente(7); for (let i = 0; i < 150; i++) { const e = U.est(); tipos[m] = tipos[m] || new Set(); tipos[m].add(e.tipo); fins[e.fim] = 1; if (!Z.ADJ_FINS.includes(e.fim) || !e.txt) ruins++; if (e.w === 'Eis' && e.caso === 'gen') eis++; el.querySelector('[data-v=prox]').click(); } }
    out.tipos = Object.keys(tipos).map((m) => m + ':' + [...tipos[m]].sort().join('+')).join(' '); out.fins = Object.keys(fins).sort().join(); out.ruins = ruins; out.eis = eis; U.modo('fraca'); return out; });
  ok(z.lac && z.semResp && z.errado && z.certo && z.est.certos === 1 && z.est.feitos === 2, `"Qual é a terminação do adjetivo?": "den neu___ Tisch" não mostra a resposta antes; -e dá "Ainda não" e mostra den neuen Tisch; em "ein gut___ Kind", -es dá "Certo" e explica a mista`);
  ok(z.tipos === 'fraca:fraca mista:mista forte:forte todos:forte+fraca+mista' && z.fins === 'e,em,en,er,es' && z.ruins === 0 && z.eis === 0, `em 600 sorteios (com semente), cada modo sorteia só a sua declinação e o misturado sorteia as três; as terminações são sempre uma das cinco (${z.fins}); Eis nunca aparece no genitivo`);
  await p.evaluate(() => SIM.deAdjQuiz._ult.poe('der', 'klein', 'Hund', 'nom', 'sg')); await p.click('#lab-adjquiz [data-o=e]');
  const z2 = await p.evaluate(() => document.getElementById('lab-adjquiz').textContent);
  ok(/Certo/.test(z2) && /der kleine Hund/.test(z2), 'clicando de verdade em -e para "der klein___ Hund", o laboratório aceita e mostra der kleine Hund');
  // escrever
  const e0 = await p.evaluate(() => { const U = SIM.deAdjEscreve._ult; U.poe('der', 'dunkel', 'Zimmer', 'nom', 'sg'); U.responde('dunkele'); const a = U.est().res; U.poe('der', 'dunkel', 'Zimmer', 'nom', 'sg'); U.responde('dunkle'); const b = U.est().res; U.poe('ein', 'groß', 'Haus', 'dat', 'sg'); return [a, b, U.est().adj, !!document.querySelector('#lab-adjescreve .tecl, #lab-adjescreve [data-tecla], #lab-adjescreve button[data-k]')]; });
  await p.fill('#lab-adjescreve [data-v=in]', 'großen'); await p.click('#lab-adjescreve [data-v=conf]');
  const e1 = await p.evaluate(() => ({ res: SIM.deAdjEscreve._ult.est().res, t: document.getElementById('lab-adjescreve').textContent }));
  ok(e0[0] === false && e0[1] === true && e0[2] === 'großen' && e1.res === true && /Certo/.test(e1.t) && /einem großen Haus/.test(e1.t), `"Escreva o adjetivo com a terminação": para das … Zimmer, "dunkele" (a regra ingênua) é recusado e "dunkle" é aceito; digitando "großen" no campo e clicando em conferir, "einem großen Haus" é aceito e explicado`);
};
