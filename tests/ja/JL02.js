// JL02: os kanji do primeiro ano em frases. Números esperados escritos aqui (dia da escrita) e conferidos pelo teste comum.
module.exports = async (p, ok) => {
  await require('../leitura-ja')(p, ok, 'JL02', { n: 25, letras: 134, banco: 110, fora: 0, on: 25, kun: 24, nem: 6 });
  const a = await p.evaluate(() => { const Z = SIM.ja, L = Z.ltJa('JL02'), K = new Set(SIM.JA.KANJI.map((k) => k.k)), C = Z.ltOnKunCtx(L);
    return { todos: L.every((f) => (f.jp.match(/[\u4e00-\u9fff]/g) || []).every((c) => K.has(c))), C: [C.junto.on, C.junto.kun, C.junto.nem, C.so.on, C.so.kun, C.so.nem], tab: document.querySelectorAll('#metodo table tbody tr').length, rom: Z.lxRomaji(L.find((f) => f.id === 1446302)), rom2: Z.lxRomaji(L.find((f) => f.id === 2560046)) }; });
  ok(a.todos && a.C.join() === '23,9,6,2,15,0' && a.tab === 6, `todo kanji é do primeiro ano; vizinhos on/kun/fora ${a.C.slice(0, 3)}, sozinhos ${a.C.slice(3)}; tabela das ${a.tab} leituras fora da tabela`, JSON.stringify(a));
  ok(a.rom === 'seinengappi wa itsu' && a.rom2 === 'hitori da', `romaji pela furigana, com a consoante dobrada e o grupo de leitura única: "${a.rom}", "${a.rom2}"`);
};
