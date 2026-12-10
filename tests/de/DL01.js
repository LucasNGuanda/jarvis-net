// DL01: textos nível A1. A conferência é a comum dos temas de textos (tests/leitura-de.js); aqui ficam os números esperados
// e as leituras escritas à mão (frase, palavra, forma do dicionário, classe, pedaço da casa da tabela).
module.exports = async (p, ok) => require('../leitura-de.js')(p, ok, { cod: 'DL01', niv: 'A1', n: 32, min: 2, max: 4, cob: '117/117', textos: 6, montaveis: 30, conto: null,
  medidas: { mai: 30, maiSub: 29, maiFora: 'Sie', perg: 5, pergV: 2, virg: 0 },
  formas: [
    ['Ich muss Montag arbeiten.', 'muss', 'müssen', 'verbo', ''], ['Ich muss Montag arbeiten.', 'Montag', 'Montag', 'substantivo', ''],
    ['Er läuft zur Arbeit.', 'läuft', 'laufen', 'verbo', ''], ['Er läuft zur Arbeit.', 'zur', 'zur', 'contração', ''],
    ['Ich habe Brot bestellt.', 'bestellt', 'bestellen', 'verbo', ''], ['Gib mir die Bücher!', 'Bücher', 'Buch', 'substantivo', 'plural'],
    ['Gib mir die Bücher!', 'mir', 'ich', 'pronome pessoal', 'dativo'], ['Gib mir die Bücher!', 'Gib', 'geben', 'verbo', ''],
    ['Du warst zu Hause.', 'warst', 'sein', 'verbo', ''], ['Sie hat zwei Häuser.', 'Häuser', 'Haus', 'substantivo', 'plural'],
    ['Sein Haus ist groß.', 'Sein', 'sein', 'verbo', ''], ['Sein Haus ist groß.', 'ist', 'sein', 'verbo', ''], ['Kinder lieben Hunde.', 'Hunde', 'Hund', 'substantivo', 'plural'],
  ],
  semSep: [['Wir kauften ein Auto.', 'kauften', 'einkaufen'], ['Er läuft zur Arbeit.', 'läuft', 'anlaufen']],
  comSep: [['Schlag das Buch auf!', 'Schlag', 'aufschlagen'], ['Schlag das Buch auf!', 'auf', 'aufschlagen'], ['Schlag das Buch auf!', 'auf', 'auf']] });
