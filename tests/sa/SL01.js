// SL01: o leitor contra formas e cortes escritos AQUI à mão; a cobertura da página; o laboratório "da forma ao verbete" com digitação real.
module.exports = async (p, ok) => {
  await require('../leitura-sa')(p, ok, { cod: 'SL01', n: 8,
    formas: [['hataḥ', '', 'hata', 'nominativo singular masculino'], ['sthitaḥ', '', 'sthita', 'nominativo singular masculino'], ['kṛtaṃ', 'k', 'kṛta', 'singular neutro'], ['mām', 'k', 'aham', 'acusativo singular'], ['na', 'm', 'na', 'negação'], ['phaleṣu', '', 'phala', 'locativo plural'], ['devo', 'g', 'deva', 'nominativo singular'], ['tvaṃ', 'n', 'tvam', 'nominativo singular']],
    cortes: [['naiva', 'na+eva'], ['caiva', 'ca+eva'], ['tvevāhaṃ', 'tv+eva+ahaṃ']], semLeitura: ['xyzzy', 'kaścid'] });
  const a = await p.evaluate(() => { const d = SIM.saDicForma._ult, o = {}; o.ini = d.est().lemas; d.poe({ texto: 'phaleṣu' }); o.f = d.est().lemas + '|' + d.est().n; d.poe({ texto: 'naiva' }); o.c = d.est().cortes; d.poe({ texto: 'xyzzy' }); o.z = d.est().n; d.poe({ texto: '' }); o.v = d.est().n; return o; });
  ok(a.ini.split(',').includes('hata') && a.f === 'phala|1' && a.c.split('|').includes('na+eva') && a.z === 0 && a.v === 0, 'da forma ao verbete: hataḥ → hata (e, com os verbos da Leitura, também hanti); phaleṣu → phala; naiva → na + eva; forma inventada e campo vazio ficam sem leitura ' + JSON.stringify(a));
  await p.fill('#lab-dic input', 'devasya'); const t = await p.evaluate(() => ({ e: SIM.saDicForma._ult.est().lemas, st: document.querySelector('#lab-dic [data-v=st]').textContent }));
  ok(t.e === 'deva' && /genitivo singular/.test(t.st) && /procurar deva/.test(t.st), 'digitação real: "devasya" → genitivo singular de deva, procurar deva');
};
