// Teste comum da conta guiada (SIM.abGuia): estado errado não anda; passo a passo chega ao fim; o valor final é o resultado
// calculado por outro caminho (a conta escrita no título, refeita aqui); as regras pedidas aparecem nas notas dos passos.
module.exports = async (p, ok, id, cod, o = {}) => {
  const r = await p.evaluate(async ({ id, o }) => {
    const g = document.getElementById(id), G = g._ult, espera = () => new Promise((res) => setTimeout(res, 50)), res = { ruins: [], vistos: 0 };
    for (let s = 1; s <= (o.n || 6); s++) {
      G.semente(s); const c = G.conta(); if (!c) { res.ruins.push('sem conta ' + s); continue; }
      G.abaco.poe(c.passos[0].estado.map((d) => (d + 3) % 10)); await espera(); if (G.passo() !== 0) res.ruins.push('andou errado ' + s);
      G.abaco.poe(c.passos[0].estado); await espera();
      for (let i = 1; i < c.passos.length; i++) { G.abaco.poe(c.passos[i].estado); await espera(); }
      if (!G.feito) res.ruins.push('não terminou ' + c.titulo);
      const m = c.titulo.match(/^(\d+) ([+−×÷]) (\d+)$/), dg = G.abaco.digitos(), un = c.uni == null ? 12 : c.uni;
      const v = m && m[2] === '×' ? SIM.abl.numDe(dg, m[3].length, un) : SIM.abl.valor(dg, un); /* no ×, o multiplicador fica em A…: lê só a parte do produto */
      if (m && m[2] === '÷') { const md = m[3].length, fim = md + 3 + m[1].length - 1, q = SIM.abl.numDe(dg, md, fim - md - 1), rr = SIM.abl.numDe(dg, fim - md + 1, fim);
        if (q !== Math.floor(+m[1] / +m[3]) || rr !== +m[1] % +m[3]) res.ruins.push(c.titulo + ' deu q ' + q + ' r ' + rr); }
      else if (m) { const e = m[2] === '+' ? +m[1] + +m[3] : m[2] === '−' ? +m[1] - +m[3] : +m[1] * +m[3]; if (v !== e) res.ruins.push(c.titulo + ' deu ' + v); }
      if (c.x != null && Math.abs(SIM.abl.valor(dg, un) - (c.op === '-' ? c.x - c.y : c.x + c.y)) > 1e-9) res.ruins.push(c.titulo + ' deu ' + SIM.abl.valor(dg, un));
      if (o.notaSrc && c.passos.some((q) => new RegExp(o.notaSrc).test(q.nota))) res.vistos++;
    }
    return res;
  }, { id, o: { n: o.n, nota: null, notaSrc: o.nota ? o.nota.source : null } }).catch((e) => ({ ruins: [String(e)] }));
  ok(r.ruins.length === 0, `${cod} conta guiada (${id}): estado errado não anda; passo a passo termina com o resultado certo`, JSON.stringify(r.ruins.slice(0, 4)));
  if (o.nota) ok(r.vistos === (o.n || 6), `${cod} conta guiada: toda conta sorteada usa a regra do tema`, String(r.vistos));
};
