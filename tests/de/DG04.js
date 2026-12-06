// DG04: nominativo e acusativo. As marcas das frases são refeitas aqui com tabelas escritas no teste (à parte dos dados gerados);
// as contagens (só o masculino muda; quantos substantivos mudam; a regra das letras) são refeitas por outro caminho e provadas
// (estragando uma tabela de propósito, a medida tem de acusar); e os seis laboratórios.
module.exports = async (p, ok) => {
  const n = await p.evaluate(() => { const Z = SIM.de, D = SIM.DE, C = D.CASOS, out = {};
    // tabelas escritas aqui
    const DEF = { nom: ['der', 'die', 'das', 'die'], acc: ['den', 'die', 'das', 'die'] }, TE = { nom: ['', 'e', '', 'e'], acc: ['en', 'e', '', 'e'] }, TD = { nom: ['er', 'e', 'es', 'e'], acc: ['en', 'e', 'es', 'e'] };
    const PR = { nom: ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie', 'Sie'], acc: ['mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie', 'Sie'] };
    const forma = (id, k, i) => (id === 'der' ? DEF[k][i] : id === 'dieser' ? 'dies' + TD[k][i] : id + TE[k][i]);
    out.pron = ['nom', 'acc'].every((k) => C.pron[k].join() === PR[k].join()); out.pronCols = C.pron.cols.length;
    const pal = (w) => D.PAL[w] || D.NOM[w] || D.NOM2[w], ruins = []; let pedacos = 0, comObj = 0, pred = 0;
    for (const f of C.frases) for (const x of f.p) { pedacos++; const k = x.papel === 'suj' || x.papel === 'pred' ? 'nom' : 'acc'; if (x.papel === 'obj') comObj++; if (x.papel === 'pred') pred++;
      if (x.caso !== k || f.f.substr(x.i, x.t.length) !== x.t) { ruins.push(f.f + ' / ' + x.t + ' (caso ou posição)'); continue; }
      const prim = x.t.split(' ')[0], baixo = prim[0].toLowerCase() + prim.slice(1);
      if (x.tipo === 'pron') { if (!x.cols.every((i) => PR[k][i] === prim || PR[k][i] === baixo)) ruins.push(f.f + ' / ' + x.t + ' (pronome)'); }
      else if (x.tipo === 'dem') { if (!x.cols.every((i) => DEF[k][i] === baixo)) ruins.push(f.f + ' / ' + x.t + ' (demonstrativo)'); }
      else { const w = pal(x.lema), col = 'mfn'.indexOf(w.g), ult = x.t.split(' ').pop(); if (w.g !== x.g || forma(x.det, k, col) !== baixo || !w.decl[k][0].split(',').map((s) => s.trim().replace(/\d+$/, '')).includes(ult)) ruins.push(f.f + ' / ' + x.t + ' (artigo ou substantivo)'); } }
    out.frases = C.frases.length; out.pedacos = pedacos; out.comObj = comObj; out.pred = pred; out.ruins = ruins; out.semPt = C.frases.filter((f) => !f.pt || !f.fonte || !f.url).length;
    out.apfel = C.frases.filter((f) => /Apfel/.test(f.f)).map((f) => f.p.map((x) => x.t + ':' + x.papel).join(',')).join(' | ');
    // contagens refeitas direto nas tabelas brutas
    const bruto = (w, k) => pal(w).decl[k][0].split(',').map((s) => s.trim().replace(/\d+$/, '')), NC = Z.nomesCaso(), cont = { m: [0, 0], f: [0, 0], n: [0, 0] }, mud = [];
    for (const w of NC) { const g = pal(w).g; cont[g][0]++; if (!bruto(w, 'acc').includes(bruto(w, 'nom')[0])) { cont[g][1]++; mud.push(w); } }
    const pm = Z.placarMuda('acc', 'sg'); out.cont = cont; out.pm = { m: [pm.m.n, pm.m.mudam.length], f: [pm.f.n, pm.f.mudam.length], n: [pm.n.n, pm.n.mudam.length] }; out.nc = NC.length;
    const reg = (w) => /(e|and|ant|ent|ist)$/.test(w), M = NC.filter((w) => pal(w).g === 'm'), okF = M.filter((w) => reg(w) === mud.includes(w)).length, pf = Z.placarFraco();
    out.fraco = { meu: okF, site: pf.ok, n: pf.n, sim: pf.simMuda.length, falso: pf.simNao.length, escapa: pf.naoMuda.length, escapam: pf.naoMuda.slice().sort().join(' ') };
    out.fracoSoE = Z.placarFraco(['e']).ok; out.meuSoE = M.filter((w) => /e$/.test(w) === mud.includes(w)).length;
    // prova: estragando a tabela de um masculino que não muda, a contagem sobe 1 e a regra perde 1; desfazendo, volta
    const g0 = D.PAL.Tisch || D.NOM.Tisch, guarda = g0.decl.acc[0]; g0.decl.acc[0] = 'Tischen'; out.ruim = [Z.placarMuda('acc', 'sg').m.mudam.length, Z.placarFraco().ok]; g0.decl.acc[0] = guarda; out.volta = [Z.placarMuda('acc', 'sg').m.mudam.length, Z.placarFraco().ok];
    // artigos: do nominativo ao acusativo
    const pd = Z.placarDetAcc(); let so = 0, en = 0; for (const id of Object.keys(D.DET)) { const t = D.DET[id].t, cols = [0, 1, 2, 3].filter((i) => t.nom[i] !== null && t.acc[i] !== t.nom[i]); if (cols.join() === '0') so++; if (/en$/.test(t.acc[0])) en++; }
    out.det = [pd.n, pd.soMasc, pd.emEn, so, en]; const gd = D.DET.kein.t.acc[1]; D.DET.kein.t.acc[1] = 'keinen'; out.detRuim = Z.placarDetAcc().soMasc; D.DET.kein.t.acc[1] = gd; out.detVolta = Z.placarDetAcc().soMasc;
    out.pronMuda = Z.pronMuda('acc').join(''); out.ex = C.ex.length; out.nomes = C.nomes.map((e) => e.acc.join(' ')).join(', '); out.prep = C.prepAcc.join(' ') + ' | ' + C.prepDuas.length;
    out.papeis = ['nom', 'acc', 'dat', 'gen'].map((k) => C.papeis[k].en).join(' | '); out.nom2 = Object.keys(D.NOM2).length; out.nom = Object.keys(D.NOM).length;
    out.sint = ['der|Hund', 'ein|Frau', 'kein|Saft', 'der|Junge', 'der|Mensch', 'ein|Affe'].map((s) => { const [id, w] = s.split('|'); return Z.sintagma(id, w, 'acc', 'sg').txt; }).join(' ; ');
    return out; });
  ok(n.frases === 29 && n.ruins.length === 0 && n.semPt === 0 && n.pron && n.pronCols === 9 && n.comObj >= 20 && n.pred === 4 && n.apfel === 'Ein Mann:suj,einen Apfel:obj | Einen Apfel:obj,ein Mann:suj',
    `frases: ${n.frases} frases das fontes com ${n.pedacos} pedaços marcados; cada marca bate com as tabelas escritas aqui no teste (artigo, pronome) e com a tabela de declinação do substantivo; a tabela de pronomes é a escrita aqui; nas duas frases da maçã o sujeito é ein Mann ` + JSON.stringify(n.ruins.slice(0, 3)));
  ok(n.det.join() === '12,12,12,12,12' && n.detRuim === 11 && n.detVolta === 12, `artigos: nas ${n.det[0]} palavras com tabela, só a coluna do masculino muda do nominativo para o acusativo (${n.det[1]}; refeito aqui: ${n.det[3]}) e a forma termina em -en (${n.det[2]}; aqui: ${n.det[4]}); com uma casa do feminino trocada de propósito a contagem cai para ${n.detRuim} e volta ao desfazer`);
  ok(JSON.stringify(n.cont) === JSON.stringify(n.pm) && n.pm.m[0] === 135 && n.pm.m[1] === 19 && n.pm.f[1] === 0 && n.pm.n[1] === 0 && n.nc === 340 && n.nom === 222 && n.nom2 === 9,
    `substantivos: dos ${n.nc} com tabela, mudam no acusativo singular ${n.pm.m[1]} de ${n.pm.m[0]} masculinos, ${n.pm.f[1]} de ${n.pm.f[0]} femininos e ${n.pm.n[1]} de ${n.pm.n[0]} neutros (refeito aqui direto nas tabelas brutas); o banco do DG02 continua com ${n.nom} substantivos e os ${n.nom2} novos ficam à parte`);
  ok(n.fraco.meu === n.fraco.site && n.fraco.site === 122 && n.fraco.sim === 14 && n.fraco.falso === 8 && n.fraco.escapa === 5 && n.fraco.escapam === 'Herr Mensch Planet Prinz Satellit' && n.fracoSoE === n.meuSoE && n.fracoSoE !== n.fraco.site && n.ruim[0] === 20 && n.ruim[1] === 121 && n.volta.join() === '19,122',
    `regra das letras (masculino em -e, -and, -ant, -ent, -ist muda): acerta ${n.fraco.site} de ${n.fraco.n} (refeito aqui: ${n.fraco.meu}); avisa ${n.fraco.sim}, dá ${n.fraco.falso} alarmes falsos e deixa escapar ${n.fraco.escapa} (${n.fraco.escapam}); só com "-e" o placar é outro (${n.fracoSoE}); com uma tabela estragada de propósito os dois placares acusam (${n.ruim.join(' e ')}) e voltam ao desfazer`);
  ok(n.pronMuda === '01256' && n.ex === 12 && n.nomes === 'die Frau, den Mann, das Kind, den Drachen, den Prinzen, den Buchstaben, den Glauben, die Kinder, die Frauen' && n.prep === 'bis durch für gegen ohne um | 9' && n.papeis.startsWith('Subject of a finite verb | Direct object of a transitive verb') &&
    n.sint === 'den Hund ; eine Frau ; keinen Saft ; den Jungen ; den Menschen ; einen Affen',
    `núcleo: nos pronomes mudam ich, du, er, wir, ihr; 12 linhas de exemplo de "Grammatical case" e os 9 exemplos por extenso de "German nouns"; 6 preposições de acusativo e 9 de dois casos; artigo + substantivo no acusativo sai das duas tabelas (${n.sint})`);
  // ---- laboratórios ----
  const l = await p.evaluate(() => { const Z = SIM.de, C = SIM.DE.CASOS, out = {}, q = (id, s) => document.querySelector('#' + id + ' ' + s), tx = (id) => document.getElementById(id).textContent;
    out.ids = ['lab-casofrase', 'lab-casotroca', 'lab-nomefraco', 'lab-proncasos', 'lab-casolacuna', 'lab-artescreve'].filter((id) => !document.getElementById(id) || tx(id).length < 60);
    // quem faz e quem recebe: clique real nas palavras
    const U = SIM.deCasoFrase._ult, FR = Z.frasesCaso(), fi = FR.findIndex((f) => f.f === 'Einen Apfel isst ein Mann'); U.semente(5); U.poe(fi, FR[fi].p.findIndex((x) => x.papel === 'suj'));
    const bts = () => [...document.querySelectorAll('#lab-casofrase [data-w]')]; out.palavras = bts().map((b) => b.textContent).join(' '); bts().find((b) => b.textContent === 'Mann').click(); const e1 = U.est();
    out.f1 = [e1.certos, e1.feitos, /Certo/.test(tx('lab-casofrase')), /sujeito, no nominativo/.test(tx('lab-casofrase')), /objeto direto, no acusativo/.test(tx('lab-casofrase')), bts().every((b) => b.disabled)];
    U.poe(fi, FR[fi].p.findIndex((x) => x.papel === 'suj')); bts().find((b) => b.textContent === 'Apfel').click(); const e2 = U.est(); out.f2 = [e2.certos, e2.feitos, /Ainda não/.test(tx('lab-casofrase'))];
    let todas = 0; const papeisVistos = new Set(); for (let a = 0; a < U.n(); a++) for (let b = 0; b < FR[a].p.length; b++) { U.poe(a, b); const e = U.est(), k = e.palavras.findIndex((w) => w.pi === b); if (k < 0) continue; U.clica(k); if (U.est().res === k) todas++; papeisVistos.add(e.papel); }
    out.todas = todas; out.totPed = FR.reduce((s, f) => s + f.p.length, 0); out.papeisVistos = [...papeisVistos].sort().join(' ');
    // do nominativo ao acusativo
    const T = SIM.deCasoTroca._ult, par = (id, col, w) => { T.poe(id, col, w); const e = T.est(); return e.a.txt + '>' + e.b.txt; };
    out.troca = [par('der', 'm', 'Hund'), par('ein', 'f', 'Frau'), par('kein', 'n', 'Buch'), par('ein', 'p', 'Kind'), par('der', 'x', 'Junge'), par('dieser', 'm', 'Abend')].join(' ; ');
    T.poe('der', 'x', 'Junge'); out.trocaTxt = [/O substantivo também muda/.test(tx('lab-casotroca')), /dos 135 masculinos do banco, 19 mudam/.test(tx('lab-casotroca'))]; T.poe('ein', 'f', 'Frau'); out.trocaTxt.push(/A palavra da frente não muda/.test(tx('lab-casotroca')));
    document.querySelector('#lab-casotroca [data-g=x]').click(); out.poolX = T.est().pool; document.querySelector('#lab-casotroca [data-g=m]').click(); out.poolM = T.est().pool;
    // lacunas
    const L = SIM.deCasoLacuna._ult, lr = []; let nl = 0; for (let k = 0; k < L.n(); k++) { L.poe(k); const e = L.est(); nl++; if (!e.ops.includes(e.certa) || e.ops.length < 2 || new Set(e.ops).size !== e.ops.length || !e.f.includes(e.certa)) lr.push(e.f + '/' + e.pedaco); }
    out.lac = [nl, lr]; L.semente(3); const el = L.est(); [...document.querySelectorAll('#lab-casolacuna [data-o]')].find((b) => b.textContent === el.certa).click(); out.lac1 = [L.est().certos, L.est().feitos, /Certo/.test(tx('lab-casolacuna'))];
    L.poe(0); const e0 = L.est(), err = e0.ops.find((x) => x !== e0.certa); L.responde(err); out.lac2 = [L.est().certos, L.est().feitos, /Ainda não/.test(tx('lab-casolacuna'))];
    const kopf = [...Array(L.n()).keys()].find((k) => { L.poe(k); return L.est().f === 'Er ist ein heller Kopf.' && L.est().papel === 'pred'; }); L.poe(kopf); out.kopf = L.est().certa + ':' + L.est().ops.slice().sort().join(',');
    // pronomes
    const R = SIM.dePronCasos._ult; R.esconde(true); out.pEsc = [...document.querySelectorAll('#lab-proncasos [data-k=acc]')].filter((b) => b.textContent === '?').length; document.querySelector('#lab-proncasos [data-k=acc][data-i="0"]').click();
    out.pSel = [document.querySelector('#lab-proncasos [data-k=acc][data-i="0"]').textContent, /acusativo de ich/.test(tx('lab-proncasos')), R.est().vistos]; R.esconde(false); out.pMud = R.est().mudam.join('|'); out.pSt = /5 das 9 colunas/.test(tx('lab-proncasos'));
    // regra das letras
    const W = SIM.deNomeFraco._ult, linhas = () => document.querySelectorAll('#lab-nomefraco tbody tr').length; out.fr = ['simMuda', 'simNao', 'naoMuda'].map((m) => { W.modo(m); return linhas() + '/' + W.est().lista.length; }).join(' '); W.modo('naoMuda'); out.frTxt = [/den Herrn ou den Herren/.test(tx('lab-nomefraco')), /acerta 122/.test(tx('lab-nomefraco'))];
    // escrever artigo e substantivo, só nominativo e acusativo
    const E = SIM.deArtEscreve._ult; E.semente(4); const casos = new Set(); let certas = 0; for (let k = 0; k < 40; k++) { const e = E.est(); casos.add(e.caso); if (k < 3) { E.responde(e.aceitas[0]); if (E.est().res === true) certas++; } document.querySelector('#lab-artescreve [data-v=prox]').click(); }
    out.esc = [[...casos].sort().join(' '), certas]; E.poe('Hund', 'acc', 'sg', 'ein'); E.responde('ein Hund'); out.escErr = E.est().res;
    return out; });
  ok(l.ids.length === 0, 'os seis laboratórios foram montados' + (l.ids.length ? ' → faltam ' + l.ids.join(', ') : ''));
  ok(l.palavras === 'Einen Apfel isst ein Mann' && l.f1.join() === '1,1,true,true,true,true' && l.f2.join() === '1,2,true' && l.todas === l.totPed && l.papeisVistos === 'obj pred suj tempo',
    `"Quem faz e quem recebe": em "Einen Apfel isst ein Mann", clicar em Mann (com o mouse) acerta o sujeito e a frase aparece marcada com os dois casos; clicar em Apfel não acerta; nos ${l.totPed} pedaços das frases, clicar numa palavra do pedaço certo é aceito; aparecem os quatro papéis ` + JSON.stringify([l.f1, l.f2, l.todas]));
  ok(l.troca === 'der Hund>den Hund ; eine Frau>eine Frau ; kein Buch>kein Buch ; keine Kinder>keine Kinder ; der Junge>den Jungen ; dieser Abend>diesen Abend' && l.trocaTxt.every(Boolean) && l.poolX === 19 && l.poolM === 135,
    `"Do nominativo ao acusativo": ${l.troca}; a tela diz quando o substantivo também muda e traz a contagem; o botão "masculinos que mudam" sorteia entre ${l.poolX}`);
  ok(l.lac[0] >= 40 && l.lac[1].length === 0 && l.lac1.join() === '1,1,true' && l.lac2.join() === '1,2,true' && l.kopf === 'ein:ein,einem,einen,eines',
    `"Complete a frase": ${l.lac[0]} lacunas, todas com a forma certa entre as opções e sem opção repetida; clicar na certa conta e na errada não; em "Er ist ein heller Kopf" a certa é ein (nominativo, depois de sein), com einen entre as opções ` + JSON.stringify(l.lac[1].slice(0, 3)));
  ok(l.pEsc === 9 && l.pSel.join() === 'mich,true,1' && l.pMud === '0,1,2,5,6' && l.pSt, `"Pronomes pessoais": com "esconder e lembrar" as 9 casas do acusativo viram "?"; clicar revela mich; a tela conta 5 colunas que mudam`);
  ok(l.fr === '14/14 8/8 5/5' && l.frTxt.every(Boolean), `"A regra das letras contra o dicionário": as três listas têm 14, 8 e 5 palavras; Herr aparece com as duas formas do dicionário; o placar da tela é 122`);
  ok(l.esc[0] === 'acc nom' && l.esc[1] === 3 && l.escErr === false, `"Escreva o artigo e o substantivo" neste tema só sorteia nominativo e acusativo (40 sorteios: ${l.esc[0]}); a resposta do dicionário é aceita e "ein Hund" no acusativo não`);
  // ---- exercícios e seções ----
  const e = await p.evaluate(() => ({ ex: document.querySelectorAll('.ex').length, chefao: !!document.querySelector('.chefao, .ex.chefao, [id*=chefao]'), q: document.querySelectorAll('q[lang=en]').length, figs: document.querySelectorAll('figure svg, .fig svg').length, secoes: [...document.querySelectorAll('section[id], .secao[id]')].map((s) => s.id).join(' '), cred: /CC BY-SA/.test(document.body.textContent) }));
  ok(e.ex >= 16 && e.q >= 20 && e.cred, `tema: ${e.ex} exercícios, ${e.q} frases citadas da fonte em inglês e a linha de crédito no fim`);
};
