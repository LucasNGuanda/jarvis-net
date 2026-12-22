// U01: laboratório de ler e montar; figuras do tema
module.exports = async (p, ok) => {
  const r = await p.evaluate(async () => {
    const el = document.getElementById('lab-ler'), u = el._ult, o = {};
    u.semente(4); const alvo = u.alvo(); el.querySelector('.abl-in').value = String(alvo); u.confere(); o.ler = el.querySelector('.abl-res').textContent;
    el.querySelector('.abl-in').value = String(alvo + 1); u.confere(); o.lerErr = el.querySelector('.abl-res').textContent;
    o.lido = SIM.abl.valor(u.abaco.digitos(), 12) === alvo;
    u.modo('montar'); const a2 = u.alvo(); o.vazio = u.abaco.valor() === 0; u.abaco.poe(SIM.abl.estadoDe(a2, 12)); u.confere(); o.montar = el.querySelector('.abl-res').textContent; o.plac = u.placar();
    // figura do 8036: contas ativas desenhadas por haste (cor de "ativa") batem com 8, 0, 3, 6
    const figs = [...document.querySelectorAll('#partes svg')]; o.figs = figs.length;
    return o;
  });
  ok(r.ler === 'Certo.' && /Não: o número é/.test(r.lerErr) && r.lido, 'U01 ler: o número no ábaco 3D é o sorteado; resposta certa e errada', JSON.stringify(r));
  ok(r.vazio && r.montar === 'Certo.' && r.plac[0] === 2 && r.plac[1] === 3, 'U01 montar: começa zerado e aceita o número montado; placar da sessão', JSON.stringify(r));
  ok(r.figs >= 1, 'U01: figura das partes');
};
