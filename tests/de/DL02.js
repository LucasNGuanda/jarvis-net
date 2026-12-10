// DL02: textos nível A2. Conferência comum (tests/leitura-de.js); aqui ficam os números esperados e as leituras escritas à mão.
module.exports = async (p, ok) => { await require('../leitura-de.js')(p, ok, { cod: 'DL02', niv: 'A2', n: 30, min: 5, max: 7, cob: '179/179', textos: 5, montaveis: 28, conto: null,
  medidas: { mai: 32, maiSub: 31, maiFora: 'Sie', perg: 4, pergV: 0, virg: 3 },
  formas: [
    ['Er hat ein kleines Auto gekauft.', 'gekauft', 'kaufen', 'verbo', ''], ['Er hat ein kleines Auto gekauft.', 'kleines', 'klein', 'adjetivo', ''],
    ['Wo hat er seine Katze gefunden?', 'gefunden', 'finden', 'verbo', ''], ['Das Mädchen hat die Tür aufgemacht.', 'aufgemacht', 'aufmachen', 'verbo', ''],
    ['Ich konnte die Aufgabe leicht lösen.', 'konnte', 'können', 'verbo', ''], ['Sie sagte, sie sei zu Hause.', 'sei', 'sein', 'verbo', ''],
    ['Wenn das doch nur möglich wäre!', 'wäre', 'sein', 'verbo', ''], ['Wem hat sie diesen Brief geschrieben?', 'Wem', 'wer', 'pronome interrogativo', 'dativo'],
    ['Ich möchte ihnen die Stadt zeigen.', 'ihnen', 'sie', 'pronome pessoal', 'dativo'], ['Am Montag habe ich Zeit dafür.', 'Am', 'am', 'contração', ''],
    ['Nimm dir ein Buch und lies!', 'lies', 'lesen', 'verbo', ''], ['Er sucht immer die besten Lösungen.', 'besten', 'gut', 'adjetivo', ''],
  ],
  semSep: [['Es liegen Briefe auf dem Tisch.', 'liegen', 'aufliegen'], ['Bring die Katze in mein Zimmer.', 'Bring', 'einbringen']],
  comSep: [['Warum schreibst du das nicht auf?', 'schreibst', 'aufschreiben'], ['Warum schreibst du das nicht auf?', 'auf', 'aufschreiben']] });
  const n = await p.evaluate(() => { const t = document.body.innerText, m = t.match(/Das (\d+) frases, (\d+) terminam numa palavra que o site reconhece como forma de verbo: em (\d+) ela pode ser um particípio.*?em (\d+) pode ser um infinitivo/s); const Z = SIM.de, L = Z.ltFrases('A2'); let v = 0; L.forEach((f) => { const w = Z.lePalavras(f.de).pop(); if ((Z.leIndice().get(w) || []).some((a) => a.cl === 'verbo')) v++; }); return { m: m ? m.slice(1).join('/') : '', v }; });
  ok(n.m.split('/')[1] === String(n.v) && n.m === '30/14/5/6', `DL02: a página escreve quantas frases terminam em forma de verbo (${n.m}), e a conta refeita no teste dá ${n.v}`); };
