// Japonês, aba Conversação (#/japones-conversa). Rodar: node tests/tconversaja.js
// Mesmo jeito do tests/tconversa.js (russo): voz e reconhecimento de voz FALSOS; as respostas certas são montadas AQUI, a
// partir das palavras-chave da ordem sorteada, e as erradas trocam a palavra pela da ordem contrária. Confere também a
// furigana, a resposta digitada em rōmaji, a normalização igual à do gerador (SIM.JAC.normTeste) e a entrada pelo Ultimate.
// Prova no fim: com a leitura das respostas estragada de propósito (aceitar tudo), o teste acusa (--estraga).
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const ESTRAGA = process.argv.includes('--estraga');
(async () => {
  const b = await chromium.launch(), erros = []; let falhas = 0;
  const ok = (c, m, d) => { console.log((c ? 'ok ' : 'FALHA ') + m + (c || !d ? '' : ' → ' + d)); if (!c) falhas++; };
  const base = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const nova = async (opc) => { opc = opc || {}; const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => erros.push(e.message));
    await p.addInitScript((semJa) => {
      window.__fala = []; window.__rec = [];
      const voz = (name, lang) => ({ name, lang, localService: true, default: false, voiceURI: name });
      const vs = [voz('Português falso', 'pt-BR'), voz('English fake', 'en-US'), voz('Russa falsa', 'ru-RU')]; if (!semJa) vs.unshift(voz('Japonesa falsa', 'ja-JP'));
      const ss = { getVoices: () => vs, speak: (u) => { window.__fala.push({ t: u.text, lang: u.lang || (u.voice && u.voice.lang) }); }, cancel() {}, addEventListener() {}, removeEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      window.SpeechRecognition = window.webkitSpeechRecognition = function () { const r = this; window.__rec.push(r); r.start = () => { r.ligado = true; }; r.stop = () => { r.ligado = false; r.onend && r.onend(); }; r.abort = r.stop; };
    }, !!opc.semJa);
    if (opc.chaves) await p.addInitScript((ch) => document.addEventListener('readystatechange', () => { if (document.readyState === 'interactive' && !sessionStorage.getItem('semeado')) { sessionStorage.setItem('semeado', '1'); localStorage.clear(); localStorage.setItem('jarvis:perfil-convite', '1'); localStorage.setItem('jap:tutorial', JSON.stringify('nunca')); localStorage.setItem('jarvis:acesso', JSON.stringify({ chaves: ch })); } }, { once: true }), opc.chaves);
    else await require('./adm')(p);
    return p; };
  let p = await nova();
  if (ESTRAGA) await p.addInitScript(() => { setInterval(() => { if (window.SIM && SIM.jaConvAvalia) SIM.jaConvAvalia = () => 'ok'; }, 5); });
  await p.goto(base + '#/japones-conversa'); await p.waitForSelector('.cv-cartao'); await p.waitForTimeout(300);
  const t0 = await p.evaluate(() => ({ n: document.querySelectorAll('.cv-cartao').length, jv: document.querySelector('.cv-jv p').textContent, fala: window.__fala.slice(), abas: [...document.querySelectorAll('.topo a, .abas a, nav a')].map((x) => x.textContent).join('|'), w: document.documentElement.scrollWidth, sub: document.querySelector('.cv-cab p').textContent }));
  ok(t0.n === 3 && /conversa 1, 2 ou 3/.test(t0.jv) && /japonês/.test(t0.sub), 'a tela começa com o Jarvis perguntando "conversa 1, 2 ou 3", três cartões e "você responde em japonês"', JSON.stringify(t0));
  ok(t0.fala.some((f) => /^pt/.test(f.lang) && /conversa 1, 2 ou 3/.test(f.t)), 'a pergunta do Jarvis é falada com a voz em PORTUGUÊS', JSON.stringify(t0.fala));
  ok(/Conversação/.test(t0.abas) && t0.w <= 1280, 'a aba Conversação aparece no topo do Japonês e a página cabe em 1280 px', JSON.stringify(t0));

  // dados: toda fala é frase do Tatoeba com autor, licença, furigana e tradução; os arquivos da tela não trazem japonês
  const d = await p.evaluate(() => { const D = SIM.JAC, ids = new Set(); const poe = (pt) => (typeof pt === 'string' ? ids.add(pt) : Object.values(pt.v).forEach((i) => ids.add(i))); D.cenas.forEach((c) => { c.passos.forEach((x) => x.fala.forEach(poe)); c.fim.forEach(poe); }); D.naoEntendi.forEach((i) => ids.add(i));
    return { faltam: [...ids].filter((i) => { const f = D.frases[i]; return !f || !f.autor || !/CC/.test(f.lic) || !f.pt || !Array.isArray(f.seg) || f.seg.map((s) => s[0]).join('') !== f.jp; }), n: ids.size, furi: [...ids].filter((i) => D.frases[i].seg.some((s) => s[1])).length }; });
  ok(d.faltam.length === 0 && d.n > 15 && d.furi > 10, `as ${d.n} falas usadas são frases do Tatoeba com autor, licença, tradução do site e furigana que refaz a frase (${d.furi} com kanji)`, JSON.stringify(d));
  const JAP = /[\u3040-\u30ff\u4e00-\u9fff]/;
  for (const f of ['assets/sims/japones/conversa.js', 'assets/conversa-motor.js', 'assets/sims/japones/conversa-cenas.js']) {
    const src = fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8');
    ok(!JAP.test(src.replace(/\/\*[\s\S]*?\*\//g, '')) && !/[\u0400-\u04ff]/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), f + ': o arquivo não traz palavra japonesa nem russa (tudo vem dos dados gerados)');
    ok(!/\beval\s*\(|new Function/.test(src), f + ': sem eval e sem new Function');
  }
  // normalização igual à do gerador
  const nt = await p.evaluate(() => SIM.JAC.normTeste.filter(([a, n]) => SIM.jaConvNorm(a) !== n).map(([a, n]) => [a, n, SIM.jaConvNorm(a)]));
  ok(nt.length === 0, 'a normalização do site dá o mesmo que a do gerador nos ' + 29 + ' exemplos (rōmaji, katakana, vogal longa)', JSON.stringify(nt));

  // leitura das respostas, direto na função
  const av = await p.evaluate(() => { const D = SIM.JAC, o = D.cenas[0].passos[2].ordem.v.cartao, A = SIM.jaConvAvalia, kata = o.aceita[0][0], gen = o.contra[0][0], genR = o.contra[0][1];
    return [A(o, kata + 'で'), A(o, 'kaado de onegai shimasu'), A(o, 'KAADO'), A(o, gen + 'で'), A(o, 'genkin'), A(o, kata + genR), A(o, '???'), A(o, ''), A(D.cenas[1].passos[0].ordem, 'eki wa doko desu ka')].join(','); });
  ok(av === 'ok,ok,ok,contra,contra,contra,nada,nada,ok', 'leitura das respostas: em katakana, em rōmaji, em maiúsculas, contraria (kanji e rōmaji), as duas coisas juntas, nada a ver, vazio, pergunta inteira em rōmaji', av);

  // história 1, com semente fixa: café, nível médio
  const certa = async () => p.evaluate(() => JACONV.estado().ordem.aceita.map((g) => g[0]).join(''));
  const errada = async () => p.evaluate(() => { const o = JACONV.estado().ordem; return o.contra.length ? o.contra[0][0] : null; });
  await p.click('.cv-cartao[data-cena=cafe]'); await p.waitForSelector('[data-o=comeca]');
  const intro = await p.evaluate(() => ({ jv: document.querySelector('.cv-jv p').textContent, fundo: document.querySelector('.cv').dataset.fundo, palco: !!document.querySelector('.cv-palco svg'), fala: window.__fala.slice(-1)[0], niv: [...document.querySelectorAll('.cv-niv span')].map((x) => x.textContent).join('|') }));
  ok(/atendente/.test(intro.jv) && /^kissa[123]$/.test(intro.fundo) && intro.palco && /^pt/.test(intro.fala.lang) && /em japonês e em português/.test(intro.niv), 'escolher a história 1: o Jarvis explica em português que é o atendente, o cenário vira um café e os níveis falam de japonês', JSON.stringify(intro));
  await p.evaluate(() => { localStorage.setItem('jap:conversa', JSON.stringify({ nivel: 'medio', furi: true })); JACONV.abre('cafe', 7); }); await p.click('[data-o=comeca]'); await p.waitForSelector('.cv-ordem');
  let e = await p.evaluate(() => ({ ord: document.querySelector('.cv-ord').textContent, ordRt: document.querySelectorAll('.cv-ord rt').length, pt: document.querySelector('.cv-ordpt').hidden, npc: [...document.querySelectorAll('.cv-m.npc span')].map((x) => [...x.childNodes].map((n) => n.nodeName === 'RUBY' ? n.firstChild.textContent : n.textContent).join('')), rt: document.querySelectorAll('.cv-m.npc rt').length, fala: window.__fala.slice(-1)[0], st: JACONV.estado() }));
  ok(/[\u3040-\u30ff]/.test(e.ord) && e.ordRt >= 1 && e.pt === true && e.npc.length >= 2, 'nível médio: a ordem aparece EM JAPONÊS, com furigana nos kanji e sem tradução; o atendente cumprimenta e pergunta', JSON.stringify(e));
  ok(e.rt >= 1, 'as falas do atendente têm furigana', JSON.stringify(e.rt));
  ok(e.fala && /^ja/.test(e.fala.lang) && e.npc.every((t) => e.fala.t.includes(t)), 'a fala do atendente vai para a voz JAPONESA, com o texto da frase (sem a furigana)', JSON.stringify(e.fala));
  // furigana: o botão esconde e mostra, e fica guardado
  await p.click('[data-o=furi]');
  e = await p.evaluate(() => ({ sem: document.querySelector('.cv').classList.contains('sem-furi'), vis: getComputedStyle(document.querySelector('.cv-m.npc rt') || document.querySelector('.cv-ord rt')).visibility, cfg: JSON.parse(localStorage.getItem('jap:conversa')).furi, bt: document.querySelector('[data-o=furi]').textContent }));
  ok(e.sem && e.vis === 'hidden' && e.cfg === false && /desligada/.test(e.bt), 'o botão "furigana" esconde a leitura em cima dos kanji e guarda a escolha', JSON.stringify(e));
  await p.click('[data-o=furi]');
  // resposta que contraria a ordem
  const er = await errada(); await p.fill('.cv-resp input', er + 'をください'); await p.click('[data-o=manda]'); await p.waitForTimeout(100);
  e = await p.evaluate(() => ({ st: JACONV.estado(), av: [...document.querySelectorAll('.cv-aviso')].map((x) => x.textContent).pop() }));
  ok(e.st.passo === 0 && e.st.conta.contra === 1 && /Ordem não cumprida/.test(e.av), 'responder o contrário da ordem não anda a cena e avisa "ordem não cumprida"', JSON.stringify(e));
  // resposta sem nada a ver: guarda
  await p.fill('.cv-resp input', 'サッカー'); await p.click('[data-o=manda]'); await p.waitForTimeout(100);
  e = await p.evaluate(() => ({ st: JACONV.estado(), ult: [...document.querySelectorAll('.cv-m.npc')].pop().dataset.f, nao: SIM.JAC.naoEntendi, guard: JSON.parse(localStorage.getItem('jap:conversa-naoentendi')), n: document.querySelector('.cv-nn').textContent, rus: localStorage.getItem('rus:conversa-naoentendi') }));
  ok(e.st.passo === 0 && e.st.conta.nada === 1 && e.nao.includes(e.ult) && e.guard.length === 1 && e.guard[0].t === 'サッカー' && /[\u3040-\u30ff]/.test(e.guard[0].ordem) && e.n === '1' && !e.rus, 'resposta sem nada a ver: o atendente pede para repetir e a resposta fica guardada (na lista do japonês, não na do russo)', JSON.stringify(e));
  // injeção
  await p.fill('.cv-resp input', '<img src=x onerror="window.__inj=1">'); await p.click('[data-o=manda]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !window.__inj && !document.querySelector('.cv img')), 'texto digitado entra na página como texto (uma tag não roda)');
  // rōmaji: aparece embaixo em kana
  await p.fill('.cv-resp input', 'koohii'); await p.dispatchEvent('.cv-resp input', 'input');
  e = await p.evaluate(() => document.querySelector('.cv-romaji').textContent);
  ok(/em kana: \u3053\u304a\u3072\u3044/.test(e), 'digitando em rōmaji, embaixo aparece como ficou em kana', e);
  await p.fill('.cv-resp input', '');
  // microfone em japonês
  const c1 = await certa(); await p.click('[data-o=mic]');
  const lig = await p.evaluate(() => { const r = window.__rec.slice(-1)[0]; return { lang: r.lang, ligado: r.ligado, t: document.querySelector('[data-o=mic]').textContent }; });
  ok(lig.lang === 'ja-JP' && lig.ligado && /japonês/.test(lig.t + ' japonês'), 'o microfone ouve em japonês (ja-JP)', JSON.stringify(lig));
  await p.evaluate((t) => { const r = window.__rec.slice(-1)[0]; r.onresult({ results: [[{ transcript: t }]] }); r.onend(); }, c1 + 'をください');
  e = await p.evaluate(() => JACONV.estado());
  ok(e.passo === 1, 'a resposta certa falada no microfone anda a cena', JSON.stringify(e));
  for (let k = 0; k < 6; k++) { const s = await p.evaluate(() => JACONV.estado()); if (!s.ordem) break; await p.fill('.cv-resp input', await certa()); await p.click('[data-o=manda]'); await p.waitForTimeout(60); }
  e = await p.evaluate(() => ({ st: JACONV.estado(), fim: document.querySelector('.cv-fim') && document.querySelector('.cv-fim').textContent, qs: document.querySelectorAll('.cv-q').length }));
  ok(e.st.tela === 'perguntas' && /Conversa concluída/.test(e.fim) && e.qs === 2, 'cumprindo as ordens, a conversa termina e vêm 2 perguntas de compreensão', JSON.stringify(e));
  const comp = await p.evaluate(() => { const D = SIM.JAC, npc = [...document.querySelectorAll('.cv-m.npc')].map((m) => D.frases[m.dataset.f].en.toLowerCase()).join(' | '), st = JACONV.estado(); return { npc, dia: st.certas[0], am: st.certas[1] }; });
  ok((comp.dia === 'frio' ? /cold/ : /hot/).test(comp.npc) && (comp.am === 'sol' ? /sunny tomorrow/ : /rain tomorrow/).test(comp.npc), 'a resposta certa das perguntas é o que o atendente disse (conferido pela tradução da fonte)', JSON.stringify(comp));
  await p.evaluate(() => { const st = JACONV.estado(), c = SIM.JAC.cenas[0]; JACONV.pergunta(0, c.perguntas[0].ops.find((o) => o[0] !== st.certas[0])[0]); JACONV.pergunta(1, st.certas[1]); });
  e = await p.evaluate(() => ({ st: JACONV.estado(), res: document.querySelector('.cv-res').textContent, f: JSON.parse(localStorage.getItem('jap:conversa-feitas')), r: localStorage.getItem('rus:conversa-feitas') }));
  ok(e.st.tela === 'fim' && /1 de 2/.test(e.res) && e.f.cafe.medio.a === 1 && e.f.cafe.medio.t === 2 && /Tatoeba/.test(e.res) && !e.r, 'no fim: 1 de 2, conversa marcada como concluída no nível médio (na marca do japonês), com as frases do Tatoeba usadas', JSON.stringify(e));

  // as três histórias de ponta a ponta, em muitos sorteios
  const todas = await p.evaluate(() => { const D = SIM.JAC, ruins = []; let n = 0; const combos = new Set();
    for (const c of D.cenas) for (let s = 1; s < 60; s++) { JACONV.abre(c.id, s); combos.add(c.id + JSON.stringify(JACONV.estado().vars)); JACONV.comeca(); let g = 0;
      while (JACONV.estado().ordem && g++ < 12) { const o = JACONV.estado().ordem; const r = JACONV.responde(o.aceita.map((x) => x[0]).join('')); if (r !== 'ok') { ruins.push(c.id + ' ' + o.ja + ' ' + r); break; } }
      if (JACONV.estado().ordem) ruins.push(c.id + ' não terminou'); n++; }
    return { n, ruins: ruins.slice(0, 5), combos: combos.size }; });
  ok(todas.ruins.length === 0 && todas.combos >= 15, `as três histórias terminam com as respostas certas em ${todas.n} sorteios (${todas.combos} combinações diferentes)`, JSON.stringify(todas));
  // as respostas-modelo (dica) cumprem a ordem
  const dicas = await p.evaluate(() => { const D = SIM.JAC, r = []; D.cenas.forEach((c) => c.passos.forEach((x) => { const os = x.ordem.vars ? Object.values(x.ordem.v) : [x.ordem]; os.forEach((o) => { if (o.dica) r.push([o.ja, SIM.jaConvAvalia(o, D.frases[o.dica].jp)]); }); })); return r.filter((x) => x[1] !== 'ok'); });
  ok(dicas.length === 0, 'cada resposta-modelo do Tatoeba (botão "dica") cumpre a própria ordem', JSON.stringify(dicas));
  // na estação: a pessoa diz um caminho e a ordem pede esse caminho
  const est = await p.evaluate(() => { const r = []; for (const s of [1, 2, 3, 4, 5, 6, 8, 9, 11]) { JACONV.abre('estacao', s); JACONV.comeca(); JACONV.responde('eki wa doko desu ka'); const npc = [...document.querySelectorAll('.cv-m.npc')].slice(-2).map((m) => SIM.JAC.frases[m.dataset.f].jp).join(''), o = JACONV.estado().ordem; r.push([JACONV.estado().vars.dir, npc, o.aceita[0][0]]); } return r; });
  ok(est.every(([dd, npc, a]) => npc.includes(a)) && new Set(est.map((x) => x[0])).size === 3, 'na estação, a pessoa diz um caminho e a ordem pede exatamente esse caminho (as três direções aparecem)', JSON.stringify(est));

  // cenários: as três versões de cada conversa aparecem, desenham e não repetem ids
  const cen = await p.evaluate(() => { const vistos = {}; for (const c of SIM.JAC.cenas) for (let s = 1; s < 40; s++) { JACONV.abre(c.id, s); (vistos[c.id] = vistos[c.id] || new Set()).add(JACONV.estado().cenario); }
    const r = {}; Object.keys(vistos).forEach((k) => { r[k] = [...vistos[k]].sort(); });
    const C = SIM.jaConvCenas, svgs = Object.values(C.VARIANTES).flat().map((n) => C[n](SIM.JAC.placas)), ids = svgs.map((s) => (s.match(/id="[^"]+"/g) || []));
    return { r, ok: svgs.every((s) => /^<svg viewBox="0 0 900 260"/.test(s) && s.length > 1500), placa: svgs.some((s) => s.includes(SIM.JAC.placas.eki)), dup: ids.some((l) => new Set(l).size !== l.length) }; });
  ok(JSON.stringify(cen.r) === JSON.stringify({ cafe: ['kissa1', 'kissa2', 'kissa3'], estacao: ['eki1', 'eki2', 'eki3'], colega: ['gakko1', 'gakko2', 'gakko3'] }) && cen.ok && cen.placa && !cen.dup, 'cada conversa sorteia entre três cenários, todos desenham, com o letreiro da estação e sem id repetido', JSON.stringify(cen));
  await p.evaluate(() => { JACONV.abre('colega', 2); }); await p.waitForTimeout(200);
  const pal = await p.evaluate(() => { const ids = [...document.querySelectorAll('.cv [id]')].map((x) => x.id); return { dup: ids.length !== new Set(ids).size, fundo: document.querySelector('.cv').dataset.fundo }; });
  ok(!pal.dup && /^gakko/.test(pal.fundo), 'na página, os desenhos não repetem ids', JSON.stringify(pal));

  // níveis
  const niv = await p.evaluate(() => { const r = {};
    for (const n of ['facil', 'medio', 'dificil']) { localStorage.setItem('jap:conversa', JSON.stringify({ nivel: n, voz: true, furi: true })); JACONV.abre('colega', 3); JACONV.comeca();
      const m = document.querySelector('.cv-m.npc'); r[n] = { tr: !!m.querySelector('.cv-tr'), so: !!m.querySelector('.cv-so'), rt: m.querySelectorAll('rt').length, ordpt: document.querySelector('.cv-ordpt').hidden, dica: !!document.querySelector('[data-o=dica]') }; }
    return r; });
  ok(niv.facil.tr && !niv.facil.ordpt && niv.facil.dica && !niv.medio.tr && niv.medio.ordpt && !niv.medio.dica && niv.dificil.so && !niv.dificil.tr, 'fácil mostra a tradução e a dica; médio, só o japonês; difícil, só a voz', JSON.stringify(niv));
  // sem voz japonesa: nada vai para outra voz
  const p2 = await nova({ semJa: true });
  await p2.goto(base + '#/japones-conversa'); await p2.waitForSelector('.cv-cartao');
  await p2.evaluate(() => { localStorage.setItem('jap:conversa', JSON.stringify({ nivel: 'dificil', voz: true })); JACONV.abre('cafe', 4); JACONV.comeca(); }); await p2.waitForTimeout(200);
  const sv = await p2.evaluate(() => ({ jp: window.__fala.filter((f) => /[\u3040-\u30ff\u4e00-\u9fff]/.test(f.t)), av: [...document.querySelectorAll('.cv-aviso')].map((x) => x.textContent).join(), so: !!document.querySelector('.cv-so'), texto: document.querySelector('.cv-m.npc span').textContent }));
  ok(sv.jp.length === 0 && /não tem voz japonesa/.test(sv.av) && !sv.so && /[\u3040-\u30ff]/.test(sv.texto), 'sem voz japonesa no navegador, nada é lido com voz de outra língua; no difícil a fala aparece escrita, com aviso', JSON.stringify(sv));

  // modo Ultimate: "modo conversação" → "japonês" entra
  await p.goto(base + '#/home'); await p.waitForTimeout(400);
  const ul = await p.evaluate(() => { window.JARVIS._ultVar = 0; const U = window.JARVIS.ultimate; return [U.comando('modo conversação', { digitado: true }), U.comando('japonês', { digitado: true })]; });
  ok(ul[0].acao === 'conversa:pergunta' && ul[1].acao === 'conversa:japones' && /japonês/.test(ul[1].r), 'no Ultimate, "modo conversação" e depois "japonês" entram na conversação em japonês', JSON.stringify(ul));
  await p.waitForFunction(() => location.hash === '#/japones-conversa', null, { timeout: 4000 }).catch(() => {}); await p.waitForSelector('.cv-jv', { timeout: 4000 }).catch(() => {});
  const ent = await p.evaluate(() => ({ h: location.hash, jv: document.querySelector('.cv-jv p') && document.querySelector('.cv-jv p').textContent }));
  ok(ent.h === '#/japones-conversa' && /Modo conversação em japonês/.test(ent.jv || ''), 'o site vai para a Conversação do japonês, que abre dizendo "Modo conversação em japonês"', JSON.stringify(ent));

  // acesso: visitante não abre; quem tem só o código do japonês (os amigos) abre; quem tem só o russo não abre
  const p3 = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p3.goto(base + '#/japones-conversa'); await p3.waitForTimeout(500);
  ok(await p3.evaluate(() => !document.querySelector('.cv') && !window.JACONV), 'o visitante não abre a Conversação do japonês');
  const p4 = await nova({ chaves: ['japones'] }); await p4.goto(base + '#/japones-conversa'); await p4.waitForTimeout(700);
  ok(await p4.evaluate(() => !!document.querySelector('.cv-cartao') && !!window.JACONV), 'quem tem só o código do japonês abre a Conversação');
  // bug achado pelo autor (22/12/2026): o nome digitado no Ultimate (configuração do navegador) aparecia para o perfil de um amigo
  await p4.evaluate(() => { localStorage.setItem('jarvis:ultimate-cfg', JSON.stringify({ nome: 'ADM' })); localStorage.setItem('jarvis:perfil', 'beijocas'); });
  await p4.goto(base + '#/home'); await p4.goto(base + '#/japones-conversa'); await p4.waitForSelector('.cv-jv p');
  const nm = await p4.evaluate(() => document.querySelector('.cv-jv p').textContent);
  ok(!/ADM/.test(nm) && /^Beijocas, você quer escolher a conversa 1, 2 ou 3/.test(nm), 'no perfil de um amigo, o Jarvis chama pelo nome do perfil, nunca pelo nome que o ADM pôs no Ultimate', nm);
  await p.evaluate(() => localStorage.setItem('jarvis:ultimate-cfg', JSON.stringify({ nome: 'Chefinho' }))); await p.goto(base + '#/home'); await p.goto(base + '#/japones-conversa'); await p.waitForSelector('.cv-jv p');
  const nmA = await p.evaluate(() => document.querySelector('.cv-jv p').textContent);
  ok(/^Chefinho, você quer/.test(nmA), 'no ADM, continua o nome posto no Ultimate', nmA);
  const p5 = await nova({ chaves: ['idiomas'] }); await p5.goto(base + '#/japones-conversa'); await p5.waitForTimeout(700);
  ok(await p5.evaluate(() => !document.querySelector('.cv') && !window.JACONV), 'quem tem só o código do russo (idiomas) não abre a do japonês');
  ok(erros.length === 0, 'sem erro de JavaScript', erros.join(' | '));
  await b.close();
  console.log(falhas ? `\nFALHAS (${falhas})` : '\nTUDO OK'); process.exit(falhas ? 1 : 0);
})();
