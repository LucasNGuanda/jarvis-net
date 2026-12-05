// DG02: o gênero pela terminação e os plurais contra o dicionário (contas refeitas aqui por outro caminho), os compostos,
// as maiúsculas e os laboratórios.
module.exports = async (p, ok) => {
  const n = await p.evaluate(() => { const Z = SIM.de, D = SIM.DE, ws = Z.nomes(), V = /[aeiouäöüy]/, DIT = ['au', 'eu', 'äu', 'ei', 'ai', 'ie', 'aa', 'ee', 'oo'];
    // gênero pela terminação, refeito sem o cortador de grupos de vogal do site: sobra vogal antes, e a terminação não parte um dígrafo
    const sufs = []; for (const g of ['m', 'f', 'n']) for (const s of D.GENERO.suf[g]) sufs.push({ s: s.replace(/^-/, ''), g }); sufs.sort((a, b) => b.s.length - a.s.length || a.s.localeCompare(b.s));
    const meu = (w) => { const lw = w.toLowerCase(); for (const x of sufs) { if (!lw.endsWith(x.s) || lw.length < x.s.length + 2) continue; const i = lw.length - x.s.length; if (!V.test(lw.slice(0, i))) continue; if (DIT.includes(lw[i - 1] + x.s[0])) continue; return x; } return null; };
    let gn = 0, gok = 0; const dif = []; ws.forEach((w) => { const a = meu(w), b = Z.generoSufixo(w); if ((a || {}).s !== (b || {}).s) dif.push(w); if (a) { gn++; if (a.g === Z.pal(w).g) gok++; } });
    const pg = Z.placarGenero();
    // prova de que a medida serve: com os gêneros da tabela trocados, o placar tem de despencar
    const suf = D.GENERO.suf, guarda = { m: suf.m, f: suf.f, n: suf.n }; suf.m = guarda.f; suf.f = guarda.n; suf.n = guarda.m; const ruim = Z.placarGenero(); suf.m = guarda.m; suf.f = guarda.f; suf.n = guarda.n; const volta = Z.placarGenero();
    // plural, refeito por expressão regular
    const st = (s) => s.replace(/[äÄ]/g, 'a').replace(/[öÖ]/g, 'o').replace(/[üÜ]/g, 'u').toLowerCase(), cp = Z.comPlural(), fam = { zero: 0, e: 0, er: 0, n: 0, s: 0, outro: 0 }; let trema = 0;
    cp.forEach((w) => { const pl = Z.pal(w).pl[0]; if (!st(pl).startsWith(st(w))) { fam.outro++; return; } const t = pl.slice(w.length); if (pl.slice(0, w.length) !== w) trema++; fam[t === '' ? 'zero' : /^(e|se)$/.test(t) ? 'e' : t === 'er' ? 'er' : /^(n|en|nen)$/.test(t) ? 'n' : t === 's' ? 's' : 'outro']++; });
    const pp = Z.placarPlural(), famSite = {}; Object.keys(pp.fam).forEach((k) => (famSite[k] = pp.fam[k].length));
    // compostos: o gênero da última parte, contado direto nos dados
    const cs = Object.keys(D.COMP).filter((w) => Z.nome(w) && Z.nome(D.COMP[w].ult)), cok = cs.filter((w) => Z.pal(w).g === Z.pal(D.COMP[w].ult).g).length, pc = Z.placarComposto();
    const colam = cs.filter((w) => w.toLowerCase().endsWith(D.COMP[w].ult.toLowerCase())).length;
    const t = (w) => { const x = Z.pluralTipo(w); return x.fam + (x.u ? '+' : ''); }, gs = (w) => (Z.generoSufixo(w) || { s: '-' }).s;
    const fr = Z.frasesMaius(), frRuim = fr.filter((f) => f.ps.length !== f.mai.length || !f.mai[0] || f.ps.join(' ') !== f.de.replace(/\s+/g, ' '));
    const pal = Z.placarPalpite(), ind = Z.INDIC.map((r) => { const q = Z.placarIndic(r.id); return [r.id, q.ok, q.n, q.certas.length + q.falhas.length]; });
    return { dif, gn, gok, pg: [pg.n, pg.ok, pg.total], ruim: [ruim.n, ruim.ok], volta: [volta.n, volta.ok], fam, famSite, trema, tremaSite: pp.trema, nPl: cp.length, cs: cs.length, cok, pc: [pc.n, pc.ok], colam,
      tipos: ['Buch', 'Apfel', 'Frau', 'Tisch', 'Auto', 'Lehrer', 'Haus', 'Lehrerin', 'Museum'].filter((w) => Z.pal(w) && (Z.pal(w).pl || []).length).map((w) => w + ':' + t(w)).join(' '),
      sufx: ['Haus', 'Sprung', 'Kuchen', 'Zeitung', 'Freiheit', 'Mädchen', 'Museum', 'Studium', 'Irrtum'].filter((w) => Z.pal(w)).map((w) => w + ':' + gs(w)).join(' '),
      art: ['Mädchen', 'Zeitung', 'Tisch'].map(Z.derDieDas).join(', '), nFr: fr.length, frRuim: frRuim.length, pal: [pal.total, pal.n, pal.ok], ind, total: ws.length,
      semG: ws.filter((w) => !'mfn'.includes(Z.pal(w).g) || !Z.pal(w).pt), sent: D.GENERO.sent.length, sentSemPt: D.GENERO.sent.filter((s) => !s.pt).length }; });
  ok(n.dif.length === 0 && n.gn === n.pg[0] && n.gok === n.pg[1] && n.pg[0] >= 60 && n.ruim[0] === n.pg[0] && n.ruim[1] <= n.pg[1] * 0.25 && n.volta.join() === n.pg.slice(0, 2).join() && n.semG.length === 0,
    `gênero pela terminação: das ${n.total} palavras do banco, ${n.pg[0]} têm terminação da tabela da fonte e ${n.pg[1]} batem com o dicionário (refeito aqui por outro caminho: ${n.gok} de ${n.gn}; nenhuma palavra classificada diferente); com os gêneros da tabela trocados de propósito o placar cai para ${n.ruim[1]}, e volta ao desfazer ` + JSON.stringify([n.dif, n.semG]));
  ok(JSON.stringify(n.fam) === JSON.stringify(Object.fromEntries(Object.keys(n.fam).map((k) => [k, n.famSite[k]]))) && n.trema === n.tremaSite && n.nPl >= 250 && Object.values(n.fam).reduce((a, b) => a + b, 0) === n.nPl,
    `plural: os ${n.nPl} substantivos com plural no dicionário caem nos mesmos tipos pela conta daqui e pela do site (${JSON.stringify(n.fam)}; com trema: ${n.trema})`);
  ok(n.tipos === 'Buch:er+ Apfel:zero+ Frau:n Tisch:e Auto:s Lehrer:zero Haus:er+ Lehrerin:n Museum:outro' && /Haus:- Sprung:- Kuchen:chen Zeitung:ung Freiheit:heit Mädchen:chen/.test(n.sufx) && /Studium:um Irrtum:tum/.test(n.sufx) && !/Museum:um/.test(n.sufx) && n.art === 'das Mädchen, die Zeitung, der Tisch',
    'casos fixos: Bücher (-er com trema), Äpfel (só trema), Frauen, Tische, Autos, Lehrer (igual), Häuser, Lehrerinnen, Museen (troca o fim); Haus não termina em "-us" e Sprung não termina em "-ung"; Kuchen coincide com "-chen" (dito no tema) ' + JSON.stringify([n.tipos, n.sufx, n.art]));
  ok(n.cs === n.pc[0] && n.cok === n.pc[1] && n.cs >= 20 && n.colam === n.cs && n.nFr >= 60 && n.frRuim === 0 && n.pal[1] >= n.pg[0] && n.pal[2] <= n.pal[1] && n.ind.every((x) => x[2] === x[3] && x[1] <= x[2]) && n.sent >= 20 && n.sentSemPt === 0,
    `compostos: ${n.cs} com a última parte no banco, gênero igual ao dela em ${n.cok} (contado direto nos dados), e todos terminam com a última parte escrita; ${n.nFr} frases para o treino das maiúsculas, todas começando com maiúscula; palpite de gênero em ${n.pal[1]} das ${n.pal[0]}, certo em ${n.pal[2]}; ${n.sent} grupos de sentido traduzidos ` + JSON.stringify(n.ind));
  // ---- laboratórios ----
  const l = await p.evaluate(() => { const Z = SIM.de, out = {}, q = (id, s) => document.querySelector('#' + id + ' ' + s), tx = (id) => document.getElementById(id).textContent;
    out.ids = ['lab-genero', 'lab-genregras', 'lab-composto', 'lab-plural', 'lab-plescreve', 'lab-maiuscula', 'lab-pares'].filter((id) => !document.getElementById(id) || document.getElementById(id).textContent.length < 60);
    // regras: clique na terminação
    const R = SIM.deGeneroRegras._ult; [...document.querySelectorAll('#lab-genregras [data-s]')].find((b) => b.dataset.s === 'heit').click(); out.regSel = R.est().sel; out.regTxt = /-heit: a fonte diz feminino/.test(tx('lab-genregras')); out.regBts = document.querySelectorAll('#lab-genregras [data-s]').length; out.regN = Z.sufixos().length;
    const pg = Z.placarGenero(); out.regSt = new RegExp(`${pg.n}</b> têm uma terminação.*<b>${pg.ok}</b>`).test(q('lab-genregras', '[data-v=st]').innerHTML);
    // der, die ou das
    const Q = SIM.deGeneroQuiz._ult; Q.semente(5); const a = Q.est().w; Q.semente(5); out.qSem = a === Q.est().w; Q.poe('Zeitung'); q('lab-genero', '[data-o=m]').click(); let e = Q.est(); out.qErr = [e.res, e.certos, e.feitos].join(); out.qMot = /Terminação -ung/.test(tx('lab-genero')) && /Ainda não|✗|Não/.test(tx('lab-genero')) || /die Zeitung/.test(tx('lab-genero'));
    Q.poe('Mädchen'); q('lab-genero', '[data-o=n]').click(); e = Q.est(); out.qOk = [e.res, e.certos, e.feitos].join(); q('lab-genero', '[data-o=f]').click(); out.qTrava = SIM.deGeneroQuiz._ult.est().feitos;
    Q.modo('regra'); Q.semente(3); const vis = []; for (let i = 0; i < 40; i++) { vis.push(Q.est().w); q('lab-genero', '[data-v=prox]').click(); } out.qRegra = vis.every((w) => { const pp = Z.generoPalpite(w); return pp && pp.por !== 'indicação'; });
    // composto
    const C = SIM.deCompostoLab._ult, cw = Z.compostos()[0]; C.poe(cw); out.cAntes = !new RegExp('(der|die|das) ' + cw + '</span> =').test(document.getElementById('lab-composto').innerHTML); q('lab-composto', `[data-o=${Z.pal(cw).g}]`).click(); out.cOk = C.est().certos === 1 && /O gênero é o da última parte/.test(tx('lab-composto')); out.cw = cw + '←' + C.est().ult;
    // plural lado a lado
    const P = SIM.dePluralLab._ult; P.poe('Buch'); out.pTxt = /das Buch/.test(tx('lab-plural')) && /die Bücher/.test(tx('lab-plural')) && /-er com trema/.test(tx('lab-plural')); P.esconde(true); P.poe('Buch'); out.pEsc = !/Bücher/.test(q('lab-plural', '[data-v=lt]').textContent); q('lab-plural', '[data-v=ver]').click(); out.pVer = /Bücher/.test(q('lab-plural', '[data-v=lt]').textContent); P.esconde(false);
    P.familia('s'); P.semente(2); const fs = []; for (let i = 0; i < 15; i++) { fs.push(P.est().tipo.fam); q('lab-plural', '[data-v=prox]').click(); } out.pFam = fs.every((f) => f === 's'); P.familia('todas');
    // escrever o plural
    const E = SIM.dePluralEscreve._ult; E.semente(4); E.poe('Haus'); E.responde('häuser'); out.eMin = E.est().res; E.poe('Haus'); E.responde('die Häuser'); out.eOk = E.est().res; E.modo('sg'); E.poe('Haus'); out.eSgTxt = /die Häuser/.test(q('lab-plescreve', '[data-v=lt]').textContent); E.responde('Haus'); out.eSg = E.est().res; out.eTecl = document.querySelectorAll('#lab-plescreve .tecl-de [data-tecla]').length; E.modo('pl');
    // maiúsculas
    const M = SIM.deMaiuscula._ult; M.semente(6); let m = M.est(); out.mMin = [...document.querySelectorAll('#lab-maiuscula [data-p]')].every((b) => b.textContent === b.textContent.toLowerCase()); document.querySelector('#lab-maiuscula [data-p="0"]').click(); out.mClique = M.est().marc[0] === true; q('lab-maiuscula', '[data-v=conf]').click(); const er = M.est(); out.mErr = er.mai.filter(Boolean).length > 1 ? er.res === false : er.res === true;
    M.semente(6); m = M.est(); M.marca(m.mai.map((v, i) => (v ? i : -1)).filter((i) => i >= 0)); M.confere(); out.mOk = M.est().res === true && M.est().certos === 1 && tx('lab-maiuscula').includes(m.de); out.mN = m.n;
    out.pares = document.querySelectorAll('#lab-pares button').length; return out; });
  ok(l.ids.length === 0 && l.regSel === 'heit' && l.regTxt && l.regBts === l.regN && l.regSt && l.qSem && l.qErr === 'm,0,1' && l.qMot && l.qOk === 'n,1,2' && l.qTrava === 2 && l.qRegra && l.cAntes && l.cOk,
    'laboratórios do gênero: os sete laboratórios montam; a tabela de terminações tem um botão por terminação da fonte e o placar da tela é o do núcleo; no "der, die ou das?" a mesma semente repete a palavra, errar não conta acerto, a explicação cita a terminação, a segunda resposta não conta, e o modo "só as que a terminação decide" só traz palavras decididas por composto ou terminação; no dos compostos a resposta fica escondida até o clique ' + JSON.stringify(l));
  ok(l.pTxt && l.pEsc && l.pVer && l.pFam && l.eMin === false && l.eOk === true && l.eSgTxt && l.eSg === true && l.eTecl === 9,
    'laboratórios do plural: Buch aparece com "die Bücher" e "-er com trema"; "esconder e lembrar" esconde e "mostrar" devolve; o filtro "-s" só traz plurais em -s; ao escrever, "häuser" em minúscula é recusado, "die Häuser" é aceito, e do plural ao singular aceita "Haus"; o teclado ä ö ü ß está na tela ' + JSON.stringify([l.eMin, l.eOk, l.eSg, l.eTecl]));
  ok(l.mMin && l.mClique && l.mErr && l.mOk && l.mN >= 60 && l.pares >= 6,
    `laboratório das maiúsculas: a frase aparece toda em minúsculas, o clique marca a palavra, marcar só a primeira é recusado quando há substantivo no meio, e marcar exatamente as maiúsculas da fonte é aceito (${l.mN} frases); o jogo de pares monta ` + JSON.stringify([l.mMin, l.mClique, l.mErr, l.mOk, l.pares]));
  // ---- exercícios: contas refeitas no texto da figura ----
  const g = await p.evaluate(() => { const Z = SIM.de, exs = [...document.querySelectorAll('.ex')], d = (k) => exs[k - 1]._d, fig = (k) => exs[k - 1].querySelector('svg').textContent, out = {};
    out.v3 = d(3).txt.v; out.v4 = d(4).txt.v; out.v10 = d(10).txt.v; out.v15 = d(15).txt.v; out.v5 = d(5).num.v; out.v8 = d(8).num.v; out.v13 = d(13).num.v;
    out.f5 = fig(5); out.f8 = fig(8); out.f13 = fig(13); out.c = [1, 6, 9, 14, 16].map((k) => d(k).certa).join('');
    const e3 = exs[2], inp = e3.querySelector('.ex-txt input'), bt = e3.querySelector('.ex-txt button'); inp.value = 'bücher'; bt.click(); out.min = e3.querySelector('.ex-fb').textContent; inp.value = 'Bücher'; bt.click(); out.certo = e3.querySelector('.ex-fb').textContent;
    out.pl = { Buch: Z.pal('Buch').pl[0], Tisch: Z.pal('Tisch').pl[0], Lehrerin: Z.pal('Lehrerin').pl[0] };
    out.fem8 = fig(8).split('·').map((s) => s.trim().split(/\s/)[0].replace(/cinco.*/, '')).slice(0, 5).map((w) => (Z.pal(w) || {}).g).join('');
    out.u13 = ['Buch', 'Tür', 'Mädchen', 'Hand', 'Vater'].map((w) => (Z.pluralTipo(w).u ? 1 : 0)).join(''); return out; });
  const frase5 = require('fs').readFileSync(require('path').resolve(__dirname, '../../assets/sims/alemao/dados.js'), 'utf8').includes('Das Kind überquerte die Straße.');
  ok(/Ainda não/.test(g.min) && /Certo/.test(g.certo) && g.v3 === g.pl.Buch && g.v3 === 'Bücher' && g.v4 === 'das Haus' && g.v10 === g.pl.Lehrerin && g.v15 === 'die ' + g.pl.Tisch && frase5 && g.v5 === 3 && g.v8 === (g.fem8.match(/f/g) || []).length && g.v13 === (g.u13.match(/1/g) || []).length,
    `exercícios: "bücher" é recusado e "Bücher" aceito; os plurais pedidos são os do dicionário (Bücher, Lehrerinnen, die Tische); a frase do exercício 5 existe na fonte com 3 maiúsculas (Das, Kind, Straße); dos cinco substantivos do exercício 8, ${g.v8} são femininos pelo dicionário; dos cinco plurais do 13, ${g.v13} ganharam trema (os outros já tinham no singular) ` + JSON.stringify([g.fem8, g.u13, g.c]));
};
