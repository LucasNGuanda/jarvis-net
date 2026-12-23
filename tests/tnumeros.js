// Idiomas, aba Números (capítulo dos números de 1 a 100): russo, japonês, alemão e sânscrito. Rodar: node tests/tnumeros.js
// Para cada idioma: as seis etapas abrem sem erro e cabem em 1280 px; os 100 números são conferidos contra uma montagem feita
// AQUI, direto das tabelas da fonte (russo: SIM.RU.NUM; japonês: SIM.JA.NUMS.tab; alemão: SIM.DE.NUMS.card, unidade + und + dezena; sânscrito: o JSON bruto da fonte, tools/sanscrito/dadosSN.json,
// unidade, leituras preferidas); o tabuleiro tem 100 casas e cada clique abre a ficha certa e manda a palavra certa para a voz
// do idioma (voz falsa); o treino sorteia com semente, as opções nunca repetem a palavra e sempre trazem a certa; resposta
// escrita (sem acento no russo; kanji, kana, katakana e rōmaji no japonês); o chefão só vence com 10 seguidas e um erro zera;
// sem voz do idioma, o modo "ouvir" fica desligado e nada é falado com voz de outra língua; acesso (só o código de cada língua).
// Prova no fim (--estraga): com a montagem dos números estragada de propósito, o teste acusa.
const { chromium } = require('playwright'); const path = require('path');
const ESTRAGA = process.argv.includes('--estraga');
(async () => {
  const b = await chromium.launch(), erros = []; let falhas = 0;
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const nova = async (opc) => { opc = opc || {}; const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => erros.push(e.message));
    await p.addInitScript((semVoz) => {
      window.__fala = []; window.__conf = 0;
      const voz = (name, lang) => ({ name, lang, localService: true, default: false, voiceURI: name });
      const vs = [voz('Português falso', 'pt-BR'), voz('English fake', 'en-US')]; if (!semVoz) vs.push(voz('Russa falsa', 'ru-RU'), voz('Japonesa falsa', 'ja-JP'), voz('Alemã falsa', 'de-DE'), voz('Sânscrito falso', 'sa-IN'));
      const ss = { getVoices: () => vs, speak: (u) => { window.__fala.push({ t: u.text, lang: u.lang || (u.voice && u.voice.lang) }); }, cancel() {}, addEventListener() {}, removeEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      const vigia = setInterval(() => { if (window.JARVIS && JARVIS.confete && !JARVIS.confete.__t) { const o = JARVIS.confete; JARVIS.confete = function () { window.__conf++; return o.apply(this, arguments); }; JARVIS.confete.__t = 1; clearInterval(vigia); } }, 5);
    }, !!opc.semVoz);
    if (opc.chaves) await p.addInitScript((ch) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !sessionStorage.getItem('semeado')) { sessionStorage.setItem('semeado', '1'); localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jap:tutorial', JSON.stringify('nunca')); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); } }, { once: true }), opc.chaves);
    else await require('./adm')(p);
    if (ESTRAGA) await p.addInitScript(() => { const t = setInterval(() => { if (window.SIM && SIM.ruNumNome && SIM.ja && SIM.ja.nmLe && SIM.de && SIM.de.nmNome && SIM.SAN && !SIM.__estragado) { SIM.__estragado = 1;
      const r = SIM.ruNumNome; SIM.ruNumNome = (n, g) => { const s = r(n, g); return n > 20 && n % 10 ? s.split(' ').reverse().join(' ') : s; };
      const j = SIM.ja.nmLe; SIM.ja.nmLe = (n, o) => { const x = j(n, o); return n === 47 ? Object.assign({}, x, { kj: '七十四' }) : x; };
      const d = SIM.de.nmNome; SIM.de.nmNome = (n, a, c) => n === 47 ? d(74, a, c) : d(n, a, c);
      SIM.SAN.nums[46] = Object.assign({}, SIM.SAN.nums[46], { f: SIM.SAN.nums[73].f }); clearInterval(t); } }, 2); });
    return p; };

  const LINGUAS = [
    { rota: 'russo-numeros', g: 'RUNUM', nome: 'russo',
      esperado: () => { const A = '\u0301', N = (n) => SIM.RU.NUM.find((x) => x.n === n); const o = {};
        for (let n = 1; n <= 100; n++) { const ac = n <= 20 || n % 10 === 0 ? N(n).ac : N(n - n % 10).ac + ' ' + N(n % 10).ac; o[n] = { voz: ac, txt: ac.split(A).join('') }; } return o; },
      escritas: () => { const A = '\u0301', N = (n) => SIM.RU.NUM.find((x) => x.n === n); const s = (x) => x.split(A).join('');
        return [[47, s(N(40).ac) + ' ' + s(N(7).ac), true], [47, s(N(40).ac).toUpperCase() + '   ' + s(N(7).ac), true], [21, s(N(20).ac) + ' ' + s(N(1).f || N(1).ac), true], [47, s(N(7).ac) + ' ' + s(N(40).ac), false], [12, s(N(12).ac).replace('е', 'а'), false]]; } },
    { rota: 'japones-numeros', g: 'JANUM', nome: 'japonês',
      esperado: () => { const T = (n) => SIM.JA.NUMS.tab.find((x) => x.n === n), o = {};
        for (let n = 1; n <= 100; n++) { let kj, k;
          if (n <= 10 || n === 100 || n % 10 === 0) { kj = T(n).k[0]; k = T(n).pref.k; }
          else { const d = Math.floor(n / 10), u = n % 10; kj = (d > 1 ? T(d).k[0] : '') + T(10).k[0] + T(u).k[0]; k = (d > 1 ? T(d).pref.k : '') + T(10).pref.k + T(u).pref.k; }
          o[n] = { voz: k, txt: kj }; } return o; },
      escritas: () => [[47, '四十七', true], [47, 'よんじゅうなな', true], [47, 'ヨンジュウナナ', true], [47, 'yonjuunana', true], [47, 'yon juu nana', true], [17, 'juushichi', true], [47, 'shijuunana', false], [47, '七十四', false]] },
    { rota: 'alemao-numeros', g: 'DENUM', nome: 'alemão',
      esperado: () => { const N = SIM.DE.NUMS, C = (n) => N.card.find((x) => x.n === n).w, o = {};
        const und = C(21).slice(N.ein.length, C(21).length - C(20).length);
        for (let n = 1; n <= 100; n++) { const w = n <= 20 || n % 10 === 0 ? C(n) : (n % 10 === 1 ? N.ein : C(n % 10)) + und + C(n - n % 10); o[n] = { voz: w, txt: w }; } return o; },
      escritas: () => { const N = SIM.DE.NUMS, C = (n) => N.card.find((x) => x.n === n).w, und = C(21).slice(N.ein.length, C(21).length - C(20).length), w47 = C(7) + und + C(40), w55 = C(5) + und + C(50);
        return [[47, w47, true], [47, w47.toUpperCase(), true], [55, w55.replace(/\u00fc/g, 'ue'), true], [55, w55.replace(/\u00fc/g, 'u'), true], [100, (N.card.find((x) => x.n === 100).alt || [C(100)])[0], true], [1, N.ein, true],
          [21, C(1) + und + C(20), false], [47, C(40) + und + C(7), false]]; } },
    { rota: 'sanscrito-numeros', g: 'SANUM', nome: 'sânscrito', bruto: true,
      esperado: (B) => { const o = {}; for (let n = 1; n <= 100; n++) { const f = B[n][0]; o[n] = { voz: f, txt: SIM.sa.iast(f) }; } return o; },
      escritas: (B) => { const I = SIM.sa.iast, sem = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return [[47, B[47][0], true], [47, I(B[47][0]), true], [47, sem(I(B[47][0])), true], [19, B[19][2], true], [82, 'dvāśīti', true],
          [47, B[74][0], false], [16, B[6][0] + B[10][0], false], [47, sem(I(B[74][0])), false]]; } },
  ];
  const BRUTO = {}; for (const x of JSON.parse(require('fs').readFileSync(path.resolve(__dirname, '..', 'tools/sanscrito/dadosSN.json'), 'utf8')).numeros) BRUTO[x.n] = x.cardinal;
  const LANG = { RUNUM: 'ru', JANUM: 'ja', DENUM: 'de', SANUM: 'sa' }, PRE = { RUNUM: 'rus', JANUM: 'jap', DENUM: 'ale', SANUM: 'san' };
  const ESC = { RUNUM: 'sem acento, maiúsculas, espaços a mais, feminino do 1', JANUM: 'kanji, hiragana, katakana, rōmaji, as duas leituras do 17', DENUM: 'maiúsculas, ue ou u no lugar de ü, einhundert, ein', SANUM: 'devanágari, IAST, letras simples, a 3ª forma do 19, a forma da Wikipedia do 82' };

  for (const Lg of LINGUAS) {
    const p = await nova(); const n0 = erros.length;
    await p.goto(base + '#/' + Lg.rota); await p.waitForSelector('.nm-passos'); await p.waitForTimeout(400);
    const t0 = await p.evaluate((g) => ({ passos: document.querySelectorAll('.nm-passos button').length, aba: [...document.querySelectorAll('.topo .aba')].some((a) => /Números/.test(a.textContent) && a.classList.contains('atual')), w: document.documentElement.scrollWidth, api: !!window[g] }), Lg.g);
    ok(t0.passos === 6 && t0.aba && t0.w <= 1280 && t0.api, `${Lg.nome}: a aba Números abre com as 6 etapas, fica marcada no topo e cabe em 1280 px`, JSON.stringify(t0));
    for (const e of ['tijolos', 'teen', 'dezenas', 'juntar', 'tabuleiro', 'treino']) {
      await p.evaluate(([g, e]) => window[g].etapa(e), [Lg.g, e]); await p.waitForTimeout(150);
      const r = await p.evaluate(() => ({ atual: document.querySelector('.nm-passos [aria-current=step]').dataset.etapa, txt: document.querySelector('[data-v=etapa]').innerText.length, w: document.documentElement.scrollWidth, und: /undefined|NaN|\[object/.test(document.querySelector('.nm').innerText) }));
      ok(r.atual === e && r.txt > 80 && r.w <= 1280 && !r.und, `${Lg.nome}: a etapa "${e}" abre, tem conteúdo, cabe na tela e não mostra "undefined"`, JSON.stringify(r));
    }
    // os 100 números contra a montagem feita aqui
    const conf = await p.evaluate(([g, f, B]) => { const esp = (0, eval)('(' + f + ')')(B), ruins = [];
      for (let n = 1; n <= 100; n++) { const x = window[g].palavra(n); if (x.voz !== esp[n].voz || (x.txt.indexOf(esp[n].txt) < 0)) ruins.push(n + ': ' + x.voz + ' × ' + esp[n].voz); } return ruins; }, [Lg.g, Lg.esperado.toString(), BRUTO]);
    ok(conf.length === 0, `${Lg.nome}: os 100 números batem com a montagem feita no teste, direto das tabelas da fonte`, conf.slice(0, 6).join('; '));
    // cartões das primeiras etapas: clique fala e abre a ficha
    await p.evaluate((g) => window[g].etapa('tijolos'), Lg.g); await p.waitForTimeout(200);
    const nc = await p.evaluate(() => document.querySelectorAll('.nm-card').length);
    await p.evaluate(() => { window.__fala = []; }); await p.click('.nm-card[data-n="7"]'); await p.waitForTimeout(150);
    const c7 = await p.evaluate((g) => ({ f: window.__fala.slice(), ficha: document.querySelector('[data-v=ficha]') && document.querySelector('[data-v=ficha]').dataset.n, esp: window[g].palavra(7).voz }), Lg.g);
    ok(nc === 10 && c7.ficha === '7' && c7.f.length === 1 && c7.f[0].t.replace(/\u0301/g, '') === c7.esp.replace(/\u0301/g, '') && new RegExp('^' + LANG[Lg.g]).test(c7.f[0].lang), `${Lg.nome}: 10 cartões de 1 a 10; clicar no 7 abre a ficha do 7 e fala a palavra com a voz do idioma`, JSON.stringify(c7));
    // juntar
    await p.evaluate((g) => window[g].etapa('juntar'), Lg.g); await p.waitForTimeout(150);
    await p.click('[data-dz="60"]'); await p.click('[data-un="8"]'); await p.waitForTimeout(150);
    const j = await p.evaluate((g) => { const m = document.querySelector('[data-v=jmont] .nm-mont'); return { n: m && m.dataset.n, blocos: m ? m.querySelectorAll('.nm-bloco').length : 0, res: m && m.querySelector('.nm-res') && m.querySelector('.nm-res .w').textContent, esp: window[g].palavra(68).txt + '|' + window[g].palavra(68).voz }; }, Lg.g);
    ok(j.n === '68' && j.blocos >= 2 && j.res && j.esp.indexOf(j.res.replace(/\u0301/g, '')) >= 0, `${Lg.nome}: no montador, 60 + 8 monta o 68 em blocos e mostra a palavra certa no fim`, JSON.stringify(j));
    // tabuleiro: 100 casas, cada clique na casa certa
    await p.evaluate((g) => window[g].etapa('tabuleiro'), Lg.g); await p.waitForTimeout(300);
    const nCel = await p.evaluate(() => document.querySelectorAll('.nm-cel').length); let ruimT = [];
    for (const n of [1, 9, 11, 19, 20, 33, 47, 71, 99, 100]) { await p.evaluate(() => { window.__fala = []; }); await p.click(`.nm-cel[data-cel="${n}"]`);
      const r = await p.evaluate(([g, n]) => ({ ficha: document.querySelector('[data-v=ficha]').dataset.n, marc: [...document.querySelectorAll('.nm-cel[aria-pressed=true]')].map((c) => c.dataset.cel).join(), fala: window.__fala.map((f) => f.t).join('|'), esp: window[g].palavra(n).voz }), [Lg.g, n]);
      if (r.ficha !== String(n) || r.marc !== String(n) || r.fala.replace(/\u0301/g, '') !== r.esp.replace(/\u0301/g, '')) ruimT.push(n + ' ' + JSON.stringify(r)); }
    ok(nCel === 100 && ruimT.length === 0, `${Lg.nome}: o tabuleiro tem 100 casas e o clique (10 casas testadas) abre a ficha, marca só a casa e fala o número certo`, ruimT.join('; '));
    // treino: opções
    await p.evaluate((g) => window[g].etapa('treino'), Lg.g); await p.waitForTimeout(200);
    const op = await p.evaluate((g) => { const G = window[g], ruins = []; G.modo('nw'); G.semente(7);
      for (let i = 0; i < 300; i++) { G.nova(); const s = G.estado(), ws = s.q.ops.map((k) => G.palavra(k).txt); if (s.q.ops.length !== 4 || !s.q.ops.includes(s.q.n) || new Set(ws).size !== 4 || s.q.ops.some((k) => k < 1 || k > 100)) ruins.push(JSON.stringify(s.q)); }
      G.semente(5); const a = []; for (let i = 0; i < 8; i++) { G.nova(); a.push(G.estado().q.n); } G.semente(5); const c = []; for (let i = 0; i < 8; i++) { G.nova(); c.push(G.estado().q.n); }
      return { ruins, igual: a.join() === c.join(), a }; }, Lg.g);
    ok(op.ruins.length === 0, `${Lg.nome}: em 300 perguntas, sempre 4 opções de 1 a 100, com a certa e sem palavra repetida`, op.ruins.slice(0, 3).join('; '));
    ok(op.igual, `${Lg.nome}: a mesma semente dá a mesma sequência de perguntas`, op.a.join());
    // clique certo e errado
    const cl = await p.evaluate(async (g) => { const G = window[g]; G.modo('wn'); G.semente(3); const n = G.estado().q.n, ops = G.estado().q.ops;
      document.querySelector(`[data-op="${n}"]`).click(); const s1 = G.estado(), cert = document.querySelector('.nm-ops .certa') && +document.querySelector('.nm-ops .certa').dataset.op;
      document.querySelector('[data-v=prox]').click(); const q2 = G.estado().q, erra = q2.ops.find((k) => k !== q2.n); document.querySelector(`[data-op="${erra}"]`).click(); const s2 = G.estado();
      return { c1: s1.certas, f1: s1.feitas, seq1: s1.seq, cert: cert === n, c2: s2.certas, f2: s2.feitas, seq2: s2.seq, verm: !!document.querySelector('.nm-ops .errada'), fb: document.querySelector('[data-v=fb]').className, mont: !!document.querySelector('[data-v=depois] .nm-mont') }; }, Lg.g);
    ok(cl.c1 === 1 && cl.f1 === 1 && cl.seq1 === 1 && cl.cert && cl.c2 === 1 && cl.f2 === 2 && cl.seq2 === 0 && cl.verm && /no/.test(cl.fb) && cl.mont, `${Lg.nome}: clicar na certa conta acerto; na errada conta erro, zera a sequência, marca as duas opções e mostra a montagem`, JSON.stringify(cl));
    // escrever
    const es = await p.evaluate(([g, casos]) => { const G = window[g], out = []; G.modo('esc');
      for (const [n, t, deve] of casos) { G.semente(1); let tent = 0; while (G.estado().q.n !== n && tent++ < 4000) G.nova(); if (G.estado().q.n !== n) { out.push('não achei ' + n); continue; }
        const r = G.responde(t); if (r !== deve) out.push(n + ' "' + t + '" deu ' + r); } return out; }, [Lg.g, await p.evaluate(([f, B]) => (0, eval)('(' + f + ')')(B), [Lg.escritas.toString(), BRUTO])]);
    ok(es.length === 0, `${Lg.nome}: resposta escrita: aceita as formas certas (${ESC[Lg.g]}) e recusa as erradas`, es.join('; '));
    // chefão
    const ch = await p.evaluate(([g, PRE]) => { const G = window[g]; G.modo('chefao'); G.semente(9); window.__conf = 0;
      for (let i = 0; i < 9; i++) G.responde(G.estado().q.modo === 'esc' ? G.palavra(G.estado().q.n).aceita[0] : G.estado().q.n), G.nova();
      const s9 = G.estado(); const q = G.estado().q; G.responde(q.modo === 'esc' ? 'xxx' : q.ops.find((k) => k !== q.n)); const sErr = G.estado(); G.nova();
      for (let i = 0; i < 10; i++) { const q2 = G.estado().q; G.responde(q2.modo === 'esc' ? G.palavra(q2.n).aceita[0] : q2.n); if (i < 9) G.nova(); }
      const s10 = G.estado(); return { seq9: s9.seq, chef9: s9.chefao, seqErr: sErr.seq, chefErr: sErr.chefao, seq10: s10.seq, chef: s10.chefao, conf: window.__conf, selo: /Chefão vencido/.test(document.querySelector('.nm-q').innerText), salvo: JSON.parse(localStorage.getItem(PRE + ':numeros') || '{}').chefao }; }, [Lg.g, PRE[Lg.g]]);
    ok(ch.seq9 === 9 && !ch.chef9 && ch.seqErr === 0 && !ch.chefErr && ch.seq10 === 10 && !!ch.chef && ch.conf === 1 && ch.selo && ch.salvo === ch.chef, `${Lg.nome}: chefão: 9 seguidas não vencem, um erro zera, 10 seguidas vencem, soltam confete e guardam a data`, JSON.stringify(ch));
    // a etapa fica salva
    await p.evaluate((g) => window[g].etapa('dezenas'), Lg.g); await p.reload(); await p.waitForSelector('.nm-passos'); await p.waitForTimeout(300);
    const salvo = await p.evaluate(() => document.querySelector('.nm-passos [aria-current=step]').dataset.etapa);
    ok(salvo === 'dezenas', `${Lg.nome}: depois de recarregar, a página volta na etapa em que estava`, salvo);
    ok(erros.length === n0, `${Lg.nome}: nenhum erro de JavaScript`, erros.slice(n0).join(' | '));
    await p.close();
  }

  // sem voz do idioma
  for (const Lg of LINGUAS) { const p = await nova({ semVoz: true }); await p.goto(base + '#/' + Lg.rota); await p.waitForSelector('.nm-passos');
    await p.click('.nm-card[data-n="3"]'); await p.waitForTimeout(100);
    await p.evaluate((g) => window[g].etapa('treino'), Lg.g); await p.waitForTimeout(150);
    const r = await p.evaluate(() => ({ fala: window.__fala.length, aviso: document.querySelector('[data-v=semvoz]').textContent, des: document.querySelector('[data-modo=ouvir]').disabled }));
    ok(r.fala === 0 && /voz/.test(r.aviso) && r.des, `${Lg.nome}: sem voz do idioma no navegador, nada é falado com voz de outra língua, aparece o aviso e o modo "ouvir" fica desligado`, JSON.stringify(r));
    await p.close(); }

  // acesso
  const pa = await nova({ chaves: ['idiomas'] }); await pa.goto(base + '#/russo-numeros'); await pa.waitForTimeout(700);
  const a1 = await pa.evaluate(() => !!document.querySelector('.nm-passos')); await pa.goto(base + '#/japones-numeros'); await pa.waitForTimeout(700);
  const a2 = await pa.evaluate(() => !!document.querySelector('.nm-passos'));
  ok(a1 && !a2, 'só com o código do russo: abre os Números do russo e não os do japonês', JSON.stringify({ a1, a2 })); await pa.close();
  const pb = await nova({ chaves: ['japones'] }); await pb.goto(base + '#/japones-numeros'); await pb.waitForTimeout(700);
  const b1 = await pb.evaluate(() => !!document.querySelector('.nm-passos')); await pb.goto(base + '#/russo-numeros'); await pb.waitForTimeout(700);
  const b2 = await pb.evaluate(() => !!document.querySelector('.nm-passos'));
  ok(b1 && !b2, 'só com o código do japonês: abre os Números do japonês e não os do russo', JSON.stringify({ b1, b2 })); await pb.close();
  for (const [cod, sim, nao] of [['alemao', 'alemao-numeros', 'sanscrito-numeros'], ['sanscrito', 'sanscrito-numeros', 'alemao-numeros'], ['idiomas', 'russo-numeros', 'alemao-numeros']]) {
    const px = await nova({ chaves: [cod] }); await px.goto(base + '#/' + sim); await px.waitForTimeout(700); const x1 = await px.evaluate(() => !!document.querySelector('.nm-passos'));
    await px.goto(base + '#/' + nao); await px.waitForTimeout(700); const x2 = await px.evaluate(() => !!document.querySelector('.nm-passos'));
    ok(x1 && !x2, `só com o código "${cod}": abre ${sim} e não ${nao}`, JSON.stringify({ x1, x2 })); await px.close(); }
  const pc = await nova({ chaves: [] }); await pc.goto(base + '#/russo-numeros'); await pc.waitForTimeout(700);
  ok(!(await pc.evaluate(() => !!document.querySelector('.nm-passos'))), 'o visitante não abre a aba Números'); await pc.close();

  await b.close();
  console.log(falhas ? `FALHAS (${falhas})` : 'FALHAS (0)'); process.exit(falhas ? 1 : 0);
})();
