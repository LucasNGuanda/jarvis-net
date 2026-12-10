// DL05: vocabulário de matemática. Conferência comum (tests/vocab-de.js); aqui ficam os números esperados e os cortes escritos à mão.
module.exports = async (p, ok) => { await require('../vocab-de.js')(p, ok, { cod: 'DL05', chave: 'VOCM', n: 76, subs: 61, gen: '22/30/9', verbos: 10, rot: 39, partes: 19, decide: 11, ok: 11, ung: 4, grupos: 5,
  cortes: [['Dreieck', 'drei+Ecke'], ['Viereck', 'vier+Ecke'], ['Zähler', 'zählen+-er'], ['Nenner', 'nennen+-er'], ['Flächeninhalt', 'Fläche+-n-+Inhalt'], ['Grenzwert', 'Grenze+Wert'], ['Primzahl', 'prim-+Zahl']],
  semCorte: ['Zahl', 'Bruch', 'Kreis', 'rechnen'] });
  const n = await p.evaluate(() => { const L = SIM.DE.VOCM, W = (w) => L.find((x) => x.w === w), v = ['addieren', 'subtrahieren', 'multiplizieren', 'dividieren']; return { p2: v.map((w) => W(w).part2[0]).join(','), ge: v.some((w) => W(w).part2[0].startsWith('ge')), radius: W('Radius').en, rad: W('Radius').rot }; });
  ok(n.p2 === 'addiert,subtrahiert,multipliziert,dividiert' && !n.ge, `DL05: os quatro verbos em -ieren têm o particípio sem ge-, como o texto diz (${n.p2})`);
  ok(/line segment/.test(n.radius) && n.rad === 'geometry', `DL05: Radius usa a definição de geometria do verbete, não a de anatomia ("${n.radius}")`); };
