// U02: escolher a haste das unidades (valor conferido por outra conta: posição a posição)
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => {
    const el = document.getElementById('lab-uni'), u = el._ult, o = { ruins: [] };
    for (let s = 1; s <= 30; s++) { u.semente(s); const dig = u.digitos(), alvo = u.alvo(); let achou = -1;
      for (let i = 0; i < 13; i++) { let v = 0; dig.forEach((d, k) => { v += d * Math.pow(10, i - k); }); if (Math.abs(v - alvo) < 1e-9 * Math.max(1, alvo)) { achou = i; break; } }
      if (achou < 0) o.ruins.push(s); else { u.escolhe(achou); if (!/Certo/.test(el.querySelector('.abu-res').textContent)) o.ruins.push('nao aceitou ' + s); } }
    o.plac = u.placar(); u.semente(3); u.escolhe(0); o.err = el.querySelector('.abu-res').textContent; o.uni3d = u.abaco.unidade();
    return o;
  });
  ok(r.ruins.length === 0 && r.plac[0] === 30, 'U02: em 30 desafios sorteados, existe uma haste que dá o valor pedido, e ela é aceita', JSON.stringify(r));
  ok(r.err === '' && r.uni3d === 0, 'U02: escolher a haste errada não dá "certo", e o ábaco 3D marca a haste escolhida', JSON.stringify(r));
};
