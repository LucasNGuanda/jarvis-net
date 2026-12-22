// Sânscrito, aba Conversação (#/sanscrito-conversa). Rodar: node tests/tconversasa.js (prova: --estraga tem de acusar)
require('./conversa-comum')({
  rota: 'sanscrito-conversa', global: 'SACONV', avalia: 'saConvAvalia', norm: 'saConvNorm', dados: 'SAC', campo: 'sa', campoOrdem: 'sa', pre: 'san',
  nome: 'sânscrito', vozNome: 'de sânscrito', vozLang: 'sa-IN', sr: 'sa-IN', chave: 'sanscrito', dizIdioma: 'sânscrito', idUlt: 'sanscrito',
  semSentido: 'xyz qqq', letras: /[\u0900-\u097f]/, letrasOrdem: /[\u0900-\u097f]/, letrasFala: '[\u0900-\u097f]', teclaSel: '.cv-tecsa [data-k]:not([data-k=apaga])',
  arquivos: ['assets/sims/sanscrito/conversa.js', 'assets/sims/sanscrito/conversa-cenas.js', 'assets/conversa-motor.js'],
  casosAvalia: (A) => { A = SIM[A]; const c = SIM.SAC.cenas, o = c[0].passos[0].ordem.v.jala, o2 = c[1].passos[1].ordem, o3 = c[0].passos[1].ordem;
    const got = [A(o, 'अहं जलम् इच्छामि'), A(o, 'jalam icchāmi'), A(o, 'JALAM'), A(o, 'फलम्'), A(o, 'jalam phalam ca'), A(o, '???'), A(o, ''), A(o2, 'शिष्यस्तेऽहं'), A(o2, "shishyo 'smi"), A(o3, 'अश्वान् पश्यामि'), A(o3, 'asvan')].join(',');
    return { got, esperado: 'ok,ok,ok,contra,contra,nada,nada,ok,ok,ok,nada', desc: 'água em devanágari, em IAST, em maiúsculas; fruta contraria; as duas juntas; nada a ver; vazio; o verso da Gita em devanágari e "shishyo \'smi" em letras simples; cavalos com o verbo, e sem o verbo (falta)' }; },
  extraTela: async (p, ok) => {
    const a = await p.evaluate(() => ({ iast: document.querySelectorAll('.cv-m.npc .cv-iast, .cv-ord .cv-iast').length, vis: getComputedStyle(document.querySelector('.cv-ord .cv-iast')).display }));
    await p.click('[data-o=furi]');
    const b = await p.evaluate(() => ({ vis: getComputedStyle(document.querySelector('.cv-ord .cv-iast')).display, bt: document.querySelector('[data-o=furi]').textContent }));
    await p.click('[data-o=furi]');
    ok(a.iast >= 2 && a.vis !== 'none' && b.vis === 'none' && /IAST desligado/.test(b.bt), 'a fala e a ordem aparecem em devanágari com a leitura em IAST embaixo, e o botão "IAST" esconde a leitura', JSON.stringify([a, b]));
    const inp = p.locator('.cv-resp input'); await inp.fill(''); await inp.type('जलम्');
    const v1 = await p.evaluate(() => document.querySelector('.cv-romaji').textContent); await inp.fill(''); await inp.type('jalam');
    const v2 = await p.evaluate(() => document.querySelector('.cv-romaji').textContent); await inp.fill('');
    ok(/IAST: jalam/.test(v1) && /devanágari.*जलम्/.test(v2), 'ao digitar, aparece a leitura: devanágari → IAST, letras latinas → devanágari', JSON.stringify([v1, v2]));
  },
});
