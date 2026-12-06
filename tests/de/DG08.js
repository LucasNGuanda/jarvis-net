// DG08: pronomes. As tabelas (pessoais, possessivos, reflexivos, pronome der, wer e was) são comparadas com tabelas ESCRITAS NO TESTE,
// à parte dos dados gerados; as 42 frases da fonte são conferidas de novo, pronome por pronome; as medidas (possessivo + terminação de
// ein, reflexivo × pessoal, pronome der × artigo der) são refeitas por outro caminho e provadas (estragando uma forma de propósito,
// a medida tem de acusar); e os oito laboratórios, com cliques e digitação de verdade.
module.exports = async (p, ok) => {
  const n = await p.evaluate(() => { const Z = SIM.de, D = SIM.DE, P = D.PRONS, out = {}, K4 = ['nom', 'acc', 'dat', 'gen'];
    const PES = { nom: ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie', 'Sie'], acc: ['mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie', 'Sie'], dat: ['mir', 'dir', 'ihm', 'ihr', 'ihm', 'uns', 'euch', 'ihnen', 'Ihnen'], gen: ['meiner', 'deiner', 'seiner', 'ihrer', 'seiner', 'unser', 'euer', 'ihrer', 'Ihrer'] };
    const DONO = ['mein', 'dein', 'sein', 'ihr', 'sein', 'unser', 'euer', 'ihr', 'Ihr'];
    const TEIN = { nom: ['', 'e', '', 'e'], acc: ['en', 'e', '', 'e'], dat: ['em', 'er', 'em', 'en'], gen: ['es', 'er', 'es', 'er'] };
    const meu = (id, k, i) => (id === 'euer' && TEIN[k][i] ? 'eur' : id) + TEIN[k][i];
    const REFL = { acc: ['mich', 'dich', 'sich', 'sich', 'sich', 'uns', 'euch', 'sich', null], dat: ['mir', 'dir', 'sich', 'sich', 'sich', 'uns', 'euch', 'sich', null] };
    const DER = { nom: ['der', 'die', 'das', 'die'], acc: ['den', 'die', 'das', 'die'], dat: ['dem', 'der', 'dem', 'den'], gen: ['des', 'der', 'des', 'der'] };
    const DEM = { nom: ['der', 'die', 'das', 'die'], acc: ['den', 'die', 'das', 'die'], dat: ['dem', 'der', 'dem', 'denen'], gen: ['dessen', 'deren', 'dessen', 'deren'] };
    const T = Z.pronTab();
    out.pes = K4.every((k) => T[k].join() === PES[k].join()); out.dono = P.poss.map((x) => x.poss).join() === DONO.join() && P.poss.every((x, i) => x.col === i && x.dono === PES.nom[i] && x.pt && x.en);
    const ids = [...new Set(DONO)]; let formas = 0; const ruins = [];
    for (const id of ids) for (const k of K4) for (let i = 0; i < 4; i++) { formas++; if (Z.possForma(id, k, i) !== meu(id, k, i)) ruins.push(id + ' ' + k + i + ': ' + Z.possForma(id, k, i)); }
    out.ids = ids.join(); out.formas = formas; out.ruins = ruins; out.ihrFora = !D.DET.Ihr && !!D.DET.ihr && P.ihr.t.nom[0] === 'Ihr';
    out.refl = ['acc', 'dat'].every((k) => P.refl[k].map(String).join() === REFL[k].map(String).join()); out.dem = K4.every((k) => P.dem.t[k].join() === DEM[k].join()) && (P.dem.var['gen.p'] || []).join() === 'derer';
    out.int = [P.int.wer.nom, P.int.wer.acc, P.int.wer.dat, P.int.wer.gen, P.int.was.nom, String(P.int.was.acc), String(P.int.was.dat), P.int.was.gen].join(); out.ind = P.ind.map((x) => x.w).join(); out.indOk = P.ind.every((x) => x.pt && x.en);
    out.grupos = P.grupos.map((g) => g[0]).join(); out.gruposOk = P.grupos.every((g) => g[1] && g[2]) && P.grupos.filter((g) => !g[3]).map((g) => g[0]).join() === 'dem,det';
    // frases: cada pronome de novo
    const low = (s) => s[0].toLowerCase() + s.slice(1), fr = [], cont = {}; let marcas = 0;
    const WELCH = ['welcher', 'welche', 'welches', 'welchen', 'welchem'], INDS = ['man', 'jemand', 'niemand', 'etwas', 'nichts', 'alles'];
    for (const f of P.frases) { let ant = -1; for (const x of f.p) { marcas++; cont[x.tipo] = (cont[x.tipo] || 0) + 1; const ini = x.i === 0 || /[.!?] $/.test(f.f.slice(0, x.i)), t = x.t, tl = ini ? low(t) : t;
      if (f.f.substr(x.i, t.length) !== t || x.i <= ant || /[A-Za-zäöüß]/.test(f.f[x.i - 1] || ' ') || /[A-Za-zäöüß]/.test(f.f[x.i + t.length] || ' ')) fr.push(f.f + ' (posição de ' + t + ')'); ant = x.i;
      if (x.tipo === 'pes' && !(PES[x.caso][x.col] === t || (ini && PES[x.caso][x.col] === tl))) fr.push(f.f + ' (pessoal ' + t + ')');
      if (x.tipo === 'refl' && REFL[x.caso][x.col] !== tl) fr.push(f.f + ' (reflexivo ' + t + ')');
      if (x.tipo === 'poss' && !(DONO.includes(x.id) && K4.some((k) => [0, 1, 2, 3].some((i) => meu(x.id, k, i) === t || (ini && x.id !== 'Ihr' && meu(x.id, k, i) === tl))))) fr.push(f.f + ' (possessivo ' + t + ')');
      if (x.tipo === 'dem' && !K4.some((k) => DEM[k].includes(tl))) fr.push(f.f + ' (demonstrativo ' + t + ')');
      if (x.tipo === 'int' && !(x.id === 'welcher' ? WELCH.includes(tl) : ['nom', 'acc', 'dat', 'gen'].some((k) => P.int[x.id] && P.int[x.id][k] === tl))) fr.push(f.f + ' (interrogativo ' + t + ')');
      if (x.tipo === 'ind' && !INDS.includes(tl)) fr.push(f.f + ' (indefinido ' + t + ')');
      if (!Z.pronPorque(x) || /undefined|null/.test(Z.pronPorque(x))) fr.push(f.f + ' (explicação de ' + t + ')'); } }
    out.frases = P.frases.length; out.marcas = marcas; out.cont = ['pes', 'poss', 'dem', 'int', 'ind', 'refl'].map((t) => cont[t]).join(); out.fr = fr; out.frSem = P.frases.filter((f) => !f.pt || !f.fonte || !f.url).length; out.itens = Z.pronItens().length;
    // medidas
    const pp = Z.placarPoss(); let okMeu = 0; const erraMeu = [];
    for (const id of ids) { let c = 0; for (const k of K4) for (let i = 0; i < 4; i++) if (id + TEIN[k][i] === Z.possForma(id, k, i)) c++; okMeu += c; if (c < 16) erraMeu.push(id + ':' + c); }
    out.pp = [pp.n, pp.ok, pp.comVar, pp.inteiros.join(), pp.erram.join()]; out.ppMeu = [okMeu, erraMeu.join()];
    const pr = Z.placarRefl(); let ig = 0, si = 0; for (const k of ['acc', 'dat']) for (let i = 0; i < 9; i++) if (REFL[k][i]) { if (REFL[k][i] === PES[k][i]) ig++; if (REFL[k][i] === 'sich') si++; }
    out.pr = [pr.n, pr.iguais, pr.sich, pr.semFonte, pr.dic, pr.lista.join()]; out.prMeu = [ig, si];
    const dd = Z.demDifere(), ddMeu = []; for (const k of K4) for (let i = 0; i < 4; i++) if (DEM[k][i] !== DER[k][i]) ddMeu.push(k + i + ':' + DER[k][i] + '>' + DEM[k][i]);
    out.dd = dd.map((d) => d.caso + d.col + ':' + d.art + '>' + d.pron).join(); out.ddMeu = ddMeu.join();
    const pg = Z.possGen(); out.pg = [pg.filter((x) => x.semEr).length, pg.filter((x) => x.igual).map((x) => x.poss).join()];
    // prova: estragando uma forma, as medidas acusam
    const g = D.DET.mein.t.dat[0]; D.DET.mein.t.dat[0] = 'meinen'; out.ruim1 = [Z.placarPoss().ok, Z.placarPoss().erram.join()]; D.DET.mein.t.dat[0] = g;
    const g2 = P.refl.acc[2]; P.refl.acc[2] = 'ihn'; out.ruim2 = [Z.placarRefl().iguais, Z.placarRefl().sich]; P.refl.acc[2] = g2;
    const g3 = P.dem.t.dat[3]; P.dem.t.dat[3] = 'den'; out.ruim3 = Z.demDifere().length; P.dem.t.dat[3] = g3; out.volta = [Z.placarPoss().ok, Z.placarRefl().iguais, Z.demDifere().length];
    // combinações de controle
    const s = (d, w, k, num) => { const c = Z.possSintagma(d, w, k, num || 'sg'); return c ? c.txt : null; }, t3 = (w, k, num) => { const c = Z.pronDe(w, k, num || 'sg'); return c ? c.sint + '>' + c.f : null; };
    out.sint = [s(0, 'Hund', 'acc'), s(5, 'Haus', 'dat'), s(6, 'Katze', 'nom'), s(8, 'Buch', 'nom'), s(3, 'Freund', 'dat', 'pl'), s(2, 'Schwester', 'gen'), t3('Hund', 'acc'), t3('Katze', 'dat'), t3('Haus', 'nom'), t3('Hund', 'dat', 'pl')];
    return out; });
  ok(n.pes && n.dono, 'os pronomes pessoais nos quatro casos (9 colunas) e o possessivo de cada pessoa são os das tabelas escritas no teste; todo possessivo tem tradução e a glosa da fonte');
  ok(n.ids === 'mein,dein,sein,ihr,unser,euer,Ihr' && n.formas === 112 && n.ruins.length === 0 && n.ihrFora, `os 7 possessivos (${n.ids}): as ${n.formas} casas são possessivo + terminação de ein, com euer → eur- antes de terminação, tabela escrita no teste (diferentes: ${n.ruins.slice(0, 3).join('; ') || 'nenhuma'}); o Ihr de cortesia fica fora do banco de determinantes do DG03`);
  ok(n.refl && n.dem && n.int === 'wer,wen,wem,wessen,was,null,null,wessen' && n.ind === 'man,jemand,niemand,etwas,nichts,alles' && n.indOk && n.grupos === 'pes,poss,dem,det,refl,rel,int,ind' && n.gruposOk, `reflexivos, pronome der (com a variante derer), wer e was (${n.int}) e os seis indefinidos iguais às tabelas do teste; os 8 grupos da fonte (${n.grupos}) com nome; dois deles (dem, det) a fonte só nomeia, sem descrição`);
  ok(n.frases === 42 && n.marcas === 81 && n.itens === 81 && n.cont === '46,14,7,5,5,4' && n.fr.length === 0 && n.frSem === 0, `${n.frases} frases das fontes com ${n.marcas} pronomes marcados (pessoais, possessivos, demonstrativos, interrogativos, indefinidos, reflexivos: ${n.cont}): posição, forma e grupo de cada um refeitos com as tabelas do teste, e todos com explicação (problemas: ${n.fr.slice(0, 3).join('; ') || 'nenhum'})`);
  ok(n.pp.join('|') === '112|99|112|mein,dein,sein,ihr,unser,Ihr|euer' && n.ppMeu.join('|') === '99|euer:3', `regra "possessivo + terminação de ein": ${n.pp[1]} de ${n.pp[0]} casas, inteiros ${n.pp[3]}, erra em ${n.pp[4]}; com as variantes do dicionário, ${n.pp[2]}; a conta refeita no teste dá ${n.ppMeu[0]} (${n.ppMeu[1]})`);
  ok(n.pr.join('|') === '16|8|8|2|15|mir' && n.prMeu.join() === '8,8', `reflexivos: ${n.pr[0]} casas, ${n.pr[1]} iguais ao pessoal e ${n.pr[2]} sich (refeito no teste: ${n.prMeu.join(' e ')}); ${n.pr[3]} sem fonte (Sie); o dicionário marca "reflexive" em ${n.pr[4]} (falta ${n.pr[5]})`);
  ok(n.dd === n.ddMeu && n.dd === 'dat3:den>denen,gen0:des>dessen,gen1:der>deren,gen2:des>dessen,gen3:der>deren' && n.pg.join('|') === '7|unser,euer', `o pronome der difere do artigo em 5 casas (${n.dd}), igual à comparação das duas tabelas do teste; o possessivo é o genitivo do pessoal sem -er em ${n.pg[0]} de 9 e igual em ${n.pg[1]}`);
  ok(n.ruim1.join('|') === '98|mein,euer' && n.ruim2.join() === '9,7' && n.ruim3 === 4 && n.volta.join() === '99,8,5', `PROVA: trocando meinem por "meinen", a medida dos possessivos cai para ${n.ruim1[0]} e acusa mein; trocando o sich de er por "ihn", a dos reflexivos vira ${n.ruim2.join(' e ')}; trocando denen por "den", a do pronome der cai para ${n.ruim3}; desfeito, tudo volta`);
  ok(n.sint.join('|') === 'meinen Hund|unserem Haus|eure Katze|Ihr Buch|ihren Freunden|seiner Schwester|den Hund>ihn|der Katze>ihr|das Haus>es|den Hunden>ihnen', `as dez combinações de controle saem como o esperado (${n.sint.slice(0, 4).join(', ')}…)`);

  // ---------- laboratórios ----------
  const ids = ['lab-prontroca', 'lab-prongen', 'lab-possmonta', 'lab-refl', 'lab-dem', 'lab-pronfrase', 'lab-possquiz', 'lab-pronescreve'];
  const tem = await p.evaluate((ids) => ids.map((id) => !!document.getElementById(id) && document.getElementById(id).textContent.length > 40), ids);
  ok(tem.every(Boolean), `os ${ids.length} laboratórios estão na página, com conteúdo`);
  // trocar o substantivo pelo pronome
  const a = await p.evaluate(() => { const U = SIM.dePronTroca._ult, el = document.getElementById('lab-prontroca'), out = {};
    U.poe('Tisch', 'acc', 'sg'); out.antes = /den Tisch/.test(el.textContent) && !/→/.test(el.textContent); out.ops = [...el.querySelectorAll('[data-o]')].map((b) => b.dataset.o).sort().join(); U.responde('es'); out.errado = /Ainda não/.test(el.textContent) && /den Tisch → ihn/.test(el.textContent);
    U.semente(5); let ruins = 0; const cols = new Set(), casos = new Set(); for (let i = 0; i < 200; i++) { const e = U.est(), w = SIM.de.pal(e.w), col = e.num === 'pl' ? 7 : [2, 3, 4]['mfn'.indexOf(w.g)]; cols.add(col); casos.add(e.caso); if (e.col !== col || e.f !== SIM.de.pronTab()[e.caso][col] || !e.sint) ruins++; el.querySelector('[data-v=prox]').click(); }
    out.ruins = ruins; out.cols = [...cols].sort().join(); out.casos = [...casos].sort().join(); U.poe('Katze', 'dat', 'sg'); return out; });
  await p.click('#lab-prontroca [data-o=ihr]');
  const a2 = await p.evaluate(() => document.getElementById('lab-prontroca').textContent);
  ok(a.antes && a.ops === 'er,es,ihm,ihn,ihnen,ihr,sie' && a.errado && a.ruins === 0 && a.cols === '2,3,4,7' && a.casos === 'acc,dat,nom' && /Certo/.test(a2) && /der Katze → ihr/.test(a2), `"Troque o substantivo pelo pronome": para "den Tisch" a resposta não aparece antes; "es" dá "Ainda não" e mostra ihn; em 200 sorteios (com semente) o pronome é sempre o da coluna do gênero e do caso, e saem as quatro colunas e os três casos; clique de verdade em ihr para "der Katze" dá "Certo"`);
  // montar o possessivo
  const b = await p.evaluate(() => { const U = SIM.dePossMonta._ult, el = document.getElementById('lab-possmonta'), out = {}; let ruins = 0, n = 0;
    for (let d = 0; d < 9; d++) for (const w of U.nomes) for (const k of ['nom', 'acc', 'dat', 'gen']) for (const num of ['sg', 'pl']) { U.poe(d, w, k, num); const e = U.est(); if (!e.txt) continue; n++; if (!el.textContent.replace(/\s+/g, ' ').includes(e.txt)) ruins++; }
    out.n = n; out.ruins = ruins; U.poe(6, 'Katze', 'nom', 'sg'); out.eure = U.est().txt; U.poe(8, 'Buch', 'nom', 'sg'); out.Ihr = U.est().txt; out.st = /99 de 112/.test(el.textContent) && /erra em euer/.test(el.textContent) && /112/.test(el.textContent.split('variantes')[1] || ''); return out; });
  ok(b.n >= 400 && b.ruins === 0 && b.eure === 'eure Katze' && b.Ihr === 'Ihr Buch' && b.st, `"Monte o possessivo": nas ${b.n} combinações de dono, substantivo, caso e número a tela mostra o sintagma das tabelas (eure Katze, Ihr Buch); o placar da tela diz 99 de 112, erra em euer, e 112 com as variantes`);
  // reflexivos
  const r = await p.evaluate(() => { const U = SIM.deReflLab._ult, el = document.getElementById('lab-refl'), T = SIM.de.pronTab(), out = {}; let certos = 0;
    for (const k of ['acc', 'dat']) for (let i = 0; i < 8; i++) { U.poe(i, k); const esc = [...el.querySelectorAll('td')].filter((td) => td.textContent === '?').length; U.responde(SIM.DE.PRONS.refl[k][i]); if (/Certo/.test(el.textContent) && esc === 1) certos++; }
    out.certos = certos; U.poe(2, 'acc'); U.responde('ihn'); out.errado = /Ainda não/.test(el.textContent) && /er → sich/.test(el.textContent) && /Terceira pessoa/.test(el.textContent); out.sie = /a fonte não diz/.test(el.textContent); out.st = /Das 16 casas da tabela, 8 são iguais ao pronome pessoal e 8 são sich/.test(el.textContent);
    U.semente(2); const v = new Set(); for (let i = 0; i < 200; i++) { const e = U.est(); v.add(e.caso + e.col); if (e.col > 7 || !e.f) out.ruim = true; el.querySelector('[data-v=prox]').click(); } out.v = v.size; U.poe(0, 'dat'); return out; });
  await p.click('#lab-refl [data-o=mir]');
  const r2 = await p.evaluate(() => document.getElementById('lab-refl').textContent);
  ok(r.certos === 16 && r.errado && r.sie && r.st && r.v === 16 && !r.ruim && /Certo/.test(r2) && /ich → mir/.test(r2) && /Primeira ou segunda pessoa/.test(r2), `"O reflexivo de cada pessoa": nas 16 casas a casa pedida fica escondida ("?") e a forma da tabela dá "Certo"; "ihn" para er dá "Ainda não" e mostra sich; a coluna do Sie diz "a fonte não diz"; em 200 sorteios saem as 16 casas e nunca o Sie; clique de verdade em mir para ich, dativo`);
  // artigo × pronome; wer e was
  const d0 = await p.evaluate(() => { const el = document.getElementById('lab-dem'); return { modo: SIM.deDemTabela._ult.est().modo, t: el.textContent, tabs: el.querySelectorAll('table').length }; });
  await p.click('#lab-dem [data-m=wer]');
  const d1 = await p.evaluate(() => { const el = document.getElementById('lab-dem'); return { modo: SIM.deDemTabela._ult.est().modo, t: el.textContent, sem: [...el.querySelectorAll('td')].filter((td) => /sem verbete/.test(td.textContent)).length }; });
  ok(d0.modo === 'der' && d0.tabs === 2 && /difere do artigo em 5/.test(d0.t) && /den → denen/.test(d0.t) && /des → dessen/.test(d0.t) && /der → deren/.test(d0.t) && d1.modo === 'wer' && /wessen/.test(d1.t) && /wen/.test(d1.t) && /wem/.test(d1.t) && d1.sem === 2, `"O artigo der e o pronome der": duas tabelas e a tela diz 5 casas diferentes (den → denen, des → dessen, der → deren); clicando de verdade em "wer e was", aparecem wer, wen, wem, wessen e duas casas "sem verbete" (acusativo e dativo de was)`);
  // frases
  const f = await p.evaluate(() => { const U = SIM.dePronFrase._ult, P = SIM.DE.PRONS, IT = SIM.de.pronItens(), el = document.getElementById('lab-pronfrase'); let certos = 0, cor = 0; const out = {};
    for (let i = 0; i < U.n(); i++) { U.poe(i); const x = P.frases[IT[i].fi], pc = x.p[IT[i].pi]; const sp = el.querySelectorAll('span[style*="border-bottom"]'); if (sp.length === 1 && sp[0].textContent === pc.t) cor++; const antes = !el.textContent.includes(x.pt); U.responde(pc.tipo); if (antes && /Certo/.test(el.textContent) && el.textContent.includes(x.pt)) certos++; }
    out.certos = certos; out.cor = cor; out.n = U.n(); const k = IT.findIndex((it) => P.frases[it.fi].f === 'Ich frage mich warum.' && P.frases[it.fi].p[it.pi].tipo === 'refl'); U.poe(k); U.responde('pes'); out.errado = /Ainda não/.test(el.textContent) && /reflexivo de ich/.test(el.textContent);
    U.semente(3); const tipos = {}; for (let i = 0; i < 300; i++) { tipos[U.est().tipo] = (tipos[U.est().tipo] || 0) + 1; el.querySelector('[data-v=prox]').click(); } out.tipos = Object.keys(tipos).length; out.min = Math.min(...Object.values(tipos)); U.poe(IT.findIndex((it) => P.frases[it.fi].f === 'Wo ist Ihr Wagen, Frau Wagner?')); return out; });
  await p.click('#lab-pronfrase [data-o=poss]');
  const f2 = await p.evaluate(() => document.getElementById('lab-pronfrase').textContent);
  ok(f.certos === 81 && f.cor === 81 && f.n === 81 && f.errado && f.tipos === 6 && f.min >= 25 && /Certo/.test(f2) && /possessivo Ihr/.test(f2), `"Que pronome é este?": nos ${f.n} pronomes marcados só o pedido fica em cor, a tradução só aparece depois da resposta e o grupo certo é aceito; "pessoal" para o mich de "Ich frage mich warum." dá "Ainda não" e explica o reflexivo; em 300 sorteios os 6 grupos aparecem (o mais raro, ${f.min} vezes); clique de verdade em possessivo para "Ihr Wagen"`);
  // quiz do possessivo
  const z = await p.evaluate(() => { const U = SIM.dePossQuiz._ult, el = document.getElementById('lab-possquiz'), Z = SIM.de, out = {};
    U.poe(0, 'Hund', 'acc', 'sg'); out.lac = /____ Hund/.test(el.textContent) && !/meinen Hund/.test(el.textContent); out.ops = [...el.querySelectorAll('[data-o]')].map((x) => x.dataset.o).sort().join(); U.responde('mein'); out.errado = /Ainda não/.test(el.textContent) && /meinen Hund/.test(el.textContent);
    U.semente(9); let ruins = 0, eis = 0; const donos = new Set(); for (let i = 0; i < 300; i++) { const e = U.est(), w = Z.pal(e.w), col = e.num === 'pl' ? 3 : 'mfn'.indexOf(w.g); donos.add(e.dono); if (e.poss !== Z.possForma(e.id, e.caso, col) || !e.ops.includes(e.poss) || e.id !== SIM.DE.PRONS.poss[e.dono].poss) ruins++; if (e.w === 'Eis' && e.caso === 'gen') eis++; el.querySelector('[data-v=prox]').click(); }
    out.ruins = ruins; out.donos = donos.size; out.eis = eis; U.poe(5, 'Haus', 'dat', 'sg'); return out; });
  await p.click('#lab-possquiz [data-o=unserem]');
  const z2 = await p.evaluate(() => document.getElementById('lab-possquiz').textContent);
  ok(z.lac && z.ops === 'mein,meine,meinem,meinen,meiner,meines' && z.errado && z.ruins === 0 && z.donos === 9 && z.eis === 0 && /Certo/.test(z2) && /unserem Haus/.test(z2), `"Qual é a forma do possessivo?": "____ Hund" não mostra a resposta antes e oferece as 6 formas de mein; "mein" no acusativo dá "Ainda não" e mostra meinen Hund; em 300 sorteios a forma certa é a da tabela e está entre as opções, e saem os 9 donos; clique de verdade em unserem para "____ Haus" no dativo`);
  // escrever
  const e0 = await p.evaluate(() => { const U = SIM.dePronEscreve._ult, out = {}; U.modo('pes'); U.poe({ col: 8, caso: 'dat' }); U.responde('ihnen'); out.min = U.est().res; U.poe({ col: 8, caso: 'dat' }); U.responde('Ihnen'); out.mai = U.est().res;
    U.modo('refl'); U.poe({ col: 3, caso: 'dat' }); U.responde('ihr'); out.r1 = U.est().res; U.poe({ col: 3, caso: 'dat' }); U.responde('sich'); out.r2 = U.est().res;
    U.modo('poss'); U.poe({ dono: 6, w: 'Hund', caso: 'acc', num: 'sg' }); U.responde('eueren'); out.v = U.est().res; out.certa = U.est().certa.join();
    U.semente(4); let semSie = true; U.modo('refl'); for (let i = 0; i < 100; i++) { if (U.est().col > 7 || !U.est().certa[0]) semSie = false; document.querySelector('#lab-pronescreve [data-v=prox]').click(); } out.semSie = semSie;
    U.modo('poss'); U.poe({ dono: 2, w: 'Schwester', caso: 'dat', num: 'sg' }); out.tecl = document.querySelectorAll('#lab-pronescreve button').length; return out; });
  await p.fill('#lab-pronescreve [data-v=in]', 'seiner'); await p.click('#lab-pronescreve [data-v=conf]');
  const e1 = await p.evaluate(() => ({ res: SIM.dePronEscreve._ult.est().res, t: document.getElementById('lab-pronescreve').textContent }));
  ok(e0.min === false && e0.mai === true && e0.r1 === false && e0.r2 === true && e0.v === true && /^euren,/.test(e0.certa) && e0.semSie && e0.tecl >= 9 && e1.res === true && /Certo/.test(e1.t) && /seiner Schwester/.test(e1.t), `"Escreva o pronome": para o dativo de Sie, "ihnen" é recusado e "Ihnen" aceito (a maiúscula conta); o reflexivo de sie no dativo é sich, não ihr; para euer no acusativo masculino, a variante "eueren" do dicionário é aceita (${e0.certa}); o modo reflexivo nunca pede o Sie; digitando "seiner" e clicando em conferir, "seiner Schwester" é aceito`);
};
