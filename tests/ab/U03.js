// U03: "dá direto?" e a conta guiada (passo a passo no ábaco 3D)
module.exports = async (p, ok) => {
  const r = await p.evaluate(async () => {
    const o = {}, d = document.getElementById('lab-dir'), u = d._ult; let ruins = 0;
    for (let s = 1; s <= 60; s++) { u.semente(s); const c = u.caso(), cu = (x) => [Math.floor(x / 5), x % 5], [a5, a1] = cu(c.a), [d5, d1] = cu(c.d), direto = a5 + d5 <= 1 && a1 + d1 <= 4;
      d.querySelector(`[data-r="${direto ? 'sim' : 'nao'}"]`).click(); if (!/^Certo/.test(d.querySelector('.abd-res').textContent)) ruins++; }
    o.dir = [ruins, d._ult.placar()];
    const g = document.getElementById('lab-guia'), G = g._ult; const espera = () => new Promise((res) => setTimeout(res, 60));
    G.semente(7); const c = G.conta(); o.tit = c.titulo;
    o.todosTriv = c.passos.length > 1;
    // caminho errado não anda
    G.abaco.poe(SIM.abl.estadoDe(1, 12)); await espera(); o.naoAnda = G.passo() === 0;
    G.abaco.poe(c.passos[0].estado); await espera();
    for (let i = 1; i < c.passos.length; i++) { G.abaco.poe(c.passos[i].estado); await espera(); }
    o.feito = G.feito && G.passo() === c.passos.length - 1;
    const [x, y] = c.titulo.split(' + ').map(Number); o.final = SIM.abl.valor(G.abaco.digitos(), 12) === x + y;
    // pular direto ao fim também conta
    G.semente(9); const c2 = G.conta(); G.abaco.poe(c2.passos[c2.passos.length - 1].estado); await espera(); o.pula = G.feito;
    return o;
  });
  ok(r.dir[0] === 0 && r.dir[1][0] === 60, 'U03 "dá direto?": 60 casos sorteados conferidos por outra conta', JSON.stringify(r.dir));
  ok(r.naoAnda && r.feito && r.final, 'U03 conta guiada: estado errado não anda; passo a passo chega ao fim com a soma certa (' + r.tit + ')', JSON.stringify(r));
  ok(r.pula, 'U03 conta guiada: chegar direto ao resultado também termina');
};
