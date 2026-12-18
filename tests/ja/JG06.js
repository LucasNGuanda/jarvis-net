// JG06: partículas wa, ga, o, no, mo. O teste comum está em tests/particulas-ja.js; aqui, o que é só deste tema.
module.exports = async (p, ok) => {
  await require('../particulas-ja')(p, ok, 'JG06', { n: 5, ex: 19, rot: 12, contr: 4, foge: 'wa', frases: 17, grupos: 'elefante:2:はが/のは:4 querer:2:が/を:2' });
  const m = await p.evaluate(() => { const JA = SIM.JA, FR = JA.FRASES.filter((f) => f.temas.includes('JG06') && !f.ro.some((r) => /\s/.test(r)));
    const lim = (s) => s.replace(/[。、？！?!「」（）()….]/g, ''), ix = (f, k, r) => f.jp.findIndex((w, i) => lim(w) === k && lim(f.ro[i]).toLowerCase() === r);
    const ambos = FR.filter((f) => ix(f, 'は', 'wa') >= 0 && ix(f, 'が', 'ga') >= 0), antes = ambos.filter((f) => ix(f, 'は', 'wa') < ix(f, 'が', 'ga')).length;
    const t = document.querySelector('#pagina').textContent, N = JA.NOTAS;
    return { ambos: ambos.length, antes, diz: t.includes(`vem antes de が: primeiro`) || new RegExp(`Em ${antes} dessas ${ambos.length}`).test(t), enguia: N.pa_enguia.en.includes('僕はウナギだ') && N.pa_enguia.en.includes('My order is eel'), verbos: ['出来る', 'ほしい', '好きだ', '嫌いだ'].every((v) => N.pa_objga2.en.includes(v)) && N.pa_wakaru.en.includes('分かる'), mo: JA.PUSOS.mo.info.includes('always replaces wa and ga'), ast: JA.FRASES.find((f) => f.id === 'g046').jp[0].startsWith('＊') && JA.FRASES.find((f) => f.id === 'g046').temas.length === 0 }; });
  ok(m.ambos >= 3 && m.antes === m.ambos && m.diz && m.enguia && m.verbos && m.mo && m.ast, `só deste tema: は e が juntas em ${m.ambos} frases, は antes em ${m.antes} (conta refeita no teste e igual à da página); a enguia, os verbos do が e "mo substitui wa e ga" estão nas notas da fonte; a frase com asterisco não entra em nenhum sorteio`, JSON.stringify(m));
};
