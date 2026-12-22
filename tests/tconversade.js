// Alemão, aba Conversação (#/alemao-conversa). Rodar: node tests/tconversade.js (prova: --estraga tem de acusar)
require('./conversa-comum')({
  rota: 'alemao-conversa', global: 'DECONV', avalia: 'deConvAvalia', norm: 'deConvNorm', dados: 'DEC', campo: 'de', campoOrdem: 'de', pre: 'ale',
  nome: 'alemão', vozNome: 'alemã', vozLang: 'de-DE', sr: 'de-DE', chave: 'alemao', dizIdioma: 'alemão', idUlt: 'alemao',
  semSentido: 'xyz abc', letras: /[\u00e4\u00f6\u00fc\u00df\u00c4\u00d6\u00dc]/, letrasOrdem: /\bSagen Sie\b|\bFragen Sie\b/, letrasFala: '[A-Za-z\u00e4\u00f6\u00fc\u00df]', teclaSel: '.cv-tec [data-tecla]',
  arquivos: ['assets/sims/alemao/conversa.js', 'assets/sims/alemao/conversa-cenas.js', 'assets/conversa-motor.js'],
  casosAvalia: (A) => { A = SIM[A]; const c = SIM.DEC.cenas, o = c[0].passos[2].ordem.v.karte, o2 = c[0].passos[0].ordem.v.broetchen, o3 = c[1].passos[0].ordem;
    const got = [A(o, 'Mit Karte, bitte.'), A(o, 'mit KARTE'), A(o, 'Ich zahle bar.'), A(o, 'bar und Karte'), A(o, '???'), A(o, ''), A(o2, 'Ich möchte ein Broetchen'), A(o2, 'brotchen'), A(o2, 'Eine Brezel'), A(o3, 'Wo ist der Bahnhof?'), A(o3, 'Bahnhof')].join(',');
    return { got, esperado: 'ok,ok,contra,contra,nada,nada,ok,ok,contra,ok,nada', desc: 'cartão (normal e em maiúsculas), dinheiro contraria, as duas coisas juntas, nada a ver, vazio, "Broetchen" e "brotchen" sem trema, pretzel contraria, a pergunta inteira e só "Bahnhof" (falta o wo)' }; },
});
