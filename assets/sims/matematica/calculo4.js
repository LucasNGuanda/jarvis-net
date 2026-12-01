/* Matemática · módulo MK4 (Cálculo 4): núcleo SIM.c4 (séries, séries de Fourier, equações diferenciais) e os laboratórios do CIV01 em diante.
   Os laboratórios são gráficos (plano cartesiano de SIM.al) com controles deslizantes e botões; tudo o que aparece como número é calculado na hora.
   Contas conferidas em Python (tools/matematica/confere-c34.py). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), A = SIM.al, G = SIM.ge, { vis } = A, nt = G.nt, C4 = (SIM.c4 = SIM.c4 || {});

  /* ---------- montagem comum: botões, deslizantes, palco, leitor e status ---------- */
  C4.sl = (n, rot, lo, hi, v, st) => `<label style="font-size:13px;color:var(--ink2)">${rot} <input type="range" data-v="${n}" min="${lo}" max="${hi}" step="${st}" value="${v}" style="vertical-align:middle;width:170px"> <b data-r="${n}" style="color:var(--ink);display:inline-block;min-width:44px"></b></label>`;
  C4.bts = (attr, nomes, at) => nomes.map((c, i) => `<button class="bt peq" aria-pressed="${i === at}" data-${attr}="${i}">${c}</button>`).join("");
  C4.monta = (el, ctrls) => { el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div>${ctrls}</div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`); return (s) => el.querySelector(s); };
  C4.marca = (el, attr, i) => el.querySelectorAll(`[data-${attr}]`).forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset[attr] === i)));
  /* faixa vertical de um gráfico a partir dos valores, com folga e passo de marcação */
  C4.faixa = (vs, o = {}) => { let lo = Math.min(0, ...vs), hi = Math.max(0, ...vs); if (o.max !== undefined) hi = Math.min(hi, o.max); if (o.min !== undefined) lo = Math.max(lo, o.min); const d = Math.max(hi - lo, 1e-9), p = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find((q) => d / q <= 8) || 200; return { y: [Math.floor(lo / p - 0.5) * p, Math.ceil(hi / p + 0.5) * p], py: p }; };

  /* ---------- CIV01: convergência de séries ---------- */
  const fat = (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
  /* séries do laboratório: termo a(n, par), primeiro índice, soma conhecida (ou null), se converge, e o que diz o critério */
  C4.SERIES = [
    { id: "harmônica", tx: "Σ 1/n", n0: 1, a: (n) => 1 / n, soma: () => null, conv: () => false, crit: () => "o termo vai a zero, mas devagar demais: é a série-p com p = 1, que diverge (critério da integral)" },
    { id: "série-p", tx: "Σ 1/n^p", n0: 1, par: { rot: "p", lo: 0.5, hi: 3, v: 2, st: 0.25 }, a: (n, p) => 1 / n ** p, soma: (p) => (p === 2 ? Math.PI ** 2 / 6 : null), conv: (p) => p > 1, crit: (p) => (p > 1 ? "critério da integral: converge porque p > 1" : "critério da integral: diverge porque p ≤ 1") },
    { id: "geométrica", tx: "Σ rⁿ", n0: 0, par: { rot: "r", lo: -0.9, hi: 1.1, v: 0.5, st: 0.1 }, a: (n, r) => r ** n, soma: (r) => (Math.abs(r) < 1 ? 1 / (1 - r) : null), conv: (r) => Math.abs(r) < 1, crit: (r) => (Math.abs(r) < 1 ? "série geométrica com |r| < 1: converge para 1/(1 − r)" : "série geométrica com |r| ≥ 1: o termo não vai a zero, diverge") },
    { id: "harmônica alternada", tx: "Σ (−1)ⁿ⁺¹/n", n0: 1, a: (n) => (n % 2 ? 1 : -1) / n, soma: () => Math.LN2, conv: () => true, crit: () => "critério de Leibniz: sinais alternados e termos decrescendo para zero; converge (só condicionalmente)" },
    { id: "dos fatoriais", tx: "Σ 1/n!", n0: 0, a: (n) => 1 / fat(n), soma: () => Math.E, conv: () => true, crit: () => "critério da razão: a razão 1/(n + 1) vai a zero; converge muito depressa" },
    { id: "n sobre 2ⁿ", tx: "Σ n/2ⁿ", n0: 1, a: (n) => n / 2 ** n, soma: () => 2, conv: () => true, crit: () => "critério da razão: a razão vai a 1/2 < 1; converge" },
  ];
  /* somas parciais S_k, k = n0 … n0 + N − 1 (N termos) */
  C4.parciais = (s, par, N) => { const r = []; let t = 0; for (let k = 0; k < N; k++) { t += s.a(s.n0 + k, par); r.push(t); } return r; };

  /* nome: "Somas parciais: a série converge ou não?" · matéria: Matemática · tema: CIV01 */
  SIM.c4Series = (el, F) => { const S = C4.SERIES; let is = 0, N = 20, par = [null, 2, 0.5, null, null, null];
    const q = C4.monta(el, `<div class="bts">série: ${C4.bts("s", S.map((s) => s.tx), 0)}</div><div class="bts">${C4.sl("N", "número de termos N", 2, 60, 20, 1)}<span data-v="pw">${C4.sl("par", "parâmetro", 0, 1, 0, 0.1)}</span></div>`);
    const est = () => { const s = S[is], p = par[is], ps = C4.parciais(s, p, N), nN = s.n0 + N - 1, aN = s.a(nN, p), lim = s.soma(p); return { serie: s.id, N, par: p, parciais: ps, S: ps[N - 1], termo: aN, razao: s.a(nN + 1, p) / aN, soma: lim, conv: s.conv(p), erro: lim === null ? null : Math.abs(lim - ps[N - 1]) }; };
    const desenha = () => { const s = S[is], e = est(), fx = C4.faixa(e.parciais.concat(e.soma === null ? [] : [e.soma]), { max: 12, min: -12 });
      q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = String(N); const pw = q("[data-v=pw]"); pw.style.display = s.par ? "" : "none"; if (s.par) { const i = q("[data-v=par]"); i.min = s.par.lo; i.max = s.par.hi; i.step = s.par.st; i.value = String(par[is]); q("[data-r=par]").textContent = `${s.par.rot} = ${nt(par[is], 2)}`; }
      q("[data-v=pal]").innerHTML = A.plano({ x: [0, 62], y: fx.y, h: 290, px: 10, py: fx.py, segs: e.soma === null ? [] : [{ x1: 0, y1: e.soma, x2: 62, y2: e.soma, cor: "var(--ok)" }], pts: e.parciais.map((v, k) => ({ x: k + 1, y: v, r: 3 })).filter((pt) => pt.y >= fx.y[0] && pt.y <= fx.y[1]) });
      q("[data-v=lt]").innerHTML = vis("série", s.tx) + vis(`soma dos ${N} primeiros termos`, nt(e.S, 5)) + vis("último termo somado", nt(e.termo, 6)) + vis("razão entre o próximo termo e o último", nt(e.razao, 4)) + vis("soma da série", e.soma === null ? (e.conv ? "existe (sem fórmula simples)" : "não existe") : nt(e.soma, 5)) + (e.erro === null ? "" : vis("o que falta", nt(e.erro, 6)));
      q("[data-v=st]").innerHTML = `Cada ponto é uma <b>soma parcial</b>: a soma dos primeiros termos, um a mais a cada passo. A série <b>converge</b> quando esses pontos se aproximam de um número (a linha verde); se eles crescem sem parar ou ficam pulando, a série <b>diverge</b>. Aqui: ${s.crit(par[is])}. ${e.conv ? (e.erro === null ? "" : `Com ${N} termos, falta ${nt(e.erro, 6)} para a soma.`) : "Aumente N: os pontos não se acomodam em nenhum valor."} Repare que o último termo somado (${nt(e.termo, 6)}) ir a zero <b>não basta</b> para convergir: compare a harmônica com a série-p de p = 2.`; };
    const poe = (o) => { if (o.serie !== undefined) is = typeof o.serie === "number" ? o.serie : S.findIndex((s) => s.id === o.serie); if (o.N !== undefined) N = Math.max(2, Math.min(60, Math.round(+o.N))); if (o.par !== undefined && S[is].par) { const pr = S[is].par; par[is] = Math.max(pr.lo, Math.min(pr.hi, Math.round(+o.par / pr.st) * pr.st)); par[is] = +par[is].toFixed(4); } C4.marca(el, "s", is); desenha(); };
    el.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => poe({ serie: +b.dataset.s })));
    q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value })); q("[data-v=par]").addEventListener("input", (ev) => poe({ par: ev.target.value }));
    SIM.c4Series._ult = { poe, est }; desenha(); };
})();
