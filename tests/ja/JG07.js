// JG07: partículas ni, e, de, to, kara, made, ya. O teste comum está em tests/particulas-ja.js; aqui, o que é só deste tema.
module.exports = async (p, ok) => {
  await require('../particulas-ja')(p, ok, 'JG07', { n: 7, ex: 22, rot: 21, contr: 9, foge: 'e', frases: 19, grupos: 'lugar:3:に/に/で:3 direcao:4:に/に/をに/ににへ:7 tempo:2:に/はに:3' });
  const m = await p.evaluate(() => { const JA = SIM.JA, N = JA.NOTAS, t = document.querySelector('#pagina').textContent;
    // a conta do critério に × で, refeita aqui com uma lista de verbos escrita no teste
    const V = ['iru', 'aru', 'imasu', 'sunde'], tem = (r) => r.toLowerCase().split(/[ \-.]+/).some((w) => V.includes(w));
    const C = JA.PCONTR.filter((c) => c.grupo === 'lugar'), fr = (id) => JA.FRASES.find((f) => f.id === id).ro.join(' ');
    const ni = [JA.PUSOS.ni.usos[0].ro].concat(C.filter((c) => c.marcas[0][2] === 'ni').map((c) => c.ro), [fr('g065'), fr('p091')]), de = [JA.PUSOS.de.usos[1].ro].concat(C.filter((c) => c.marcas[0][2] === 'de').map((c) => c.ro), [fr('g060'), fr('g061')]);
    const a = ni.filter(tem).length, b = de.filter(tem).length;
    return { ni: ni.length, a, de: de.length, b, diz: t.includes(`Em ${a} de ${ni.length} aparece`) && t.includes(`${b} de ${de.length}.`), fonte: ['iru', 'aru', 'sumu'].every((v) => N.pc_ni.en.includes(v)) && N.pc_de.en.includes('action verbs'), yato: N.pc_yato.en.includes('incomplete') && JA.PUSOS.ya.info.includes('incomplete lists'), dia: N.pc_dia.en.includes('日曜日に京都にいきます'), neru: N.pc_neru.en.includes('not usually used'), g73: JA.FRASES.find((f) => f.id === 'g073').temas.length === 0 }; });
  ok(m.a === m.ni && m.b === 0 && m.ni >= 4 && m.de >= 3 && m.diz && m.fonte && m.yato && m.dia && m.neru && m.g73, `só deste tema: lugar com に, ${m.a} de ${m.ni} exemplos com iru, aru ou sumu; lugar com で, ${m.b} de ${m.de} (conta refeita no teste e igual à da página); o critério, a lista incompleta do や, a frase do domingo e "não é usada em geral" estão nas notas da fonte`, JSON.stringify(m));
};
