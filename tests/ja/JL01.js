// JL01: frases só em kana. Números esperados escritos aqui (dia da escrita) e conferidos pelo teste comum.
module.exports = async (p, ok) => {
  await require('../leitura-ja')(p, ok, 'JL01', { n: 30, letras: 168, banco: 168, fora: 0, on: 0, kun: 0, nem: 0, soKana: true });
  const a = await p.evaluate(() => { const Z = SIM.ja, L = Z.ltJa('JL01');
    const semKanji = L.every((f) => !/[\u4e00-\u9fff]/.test(f.jp)), so = L.filter((f) => !/[\u30a0-\u30ff]/.test(f.jp)).length;
    const r = (id) => Z.lxRomaji(L.find((f) => f.id === id)), c = (id) => Z.ltPecas(L.find((f) => f.id === id)).map((t) => t.t).join('|');
    return { semKanji, so, r1: r(9026117), r2: r(201726), c1: c(9026117), amb: document.querySelector('#metodo').textContent.includes('O leitor mostra todas e não escolhe') };
  });
  ok(a.semKanji && a.so === 19, `nenhuma frase tem kanji; ${a.so} só em hiragana`, JSON.stringify(a));
  ok(a.c1 === 'トム|は|トイレ|だ|よ' && a.r1 === 'tomu wa toire da yo' && a.r2 === 'toire wa doko desu ka' && a.amb, `corte e romaji: ${a.c1} → "${a.r1}"; "${a.r2}"`, JSON.stringify(a));
};
