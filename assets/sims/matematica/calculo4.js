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

  /* ---------- CIV02: séries de Fourier ---------- */
  const PI = Math.PI, per = (x) => { let t = (x + PI) % (2 * PI); if (t < 0) t += 2 * PI; return t - PI; };
  /* ondas de período 2π: f em (−π; π), coeficientes exatos a0/2, a_n e b_n, e os trechos contínuos (para desenhar sem ligar os saltos) */
  C4.ONDAS = [
    { id: "quadrada", tx: "onda quadrada", f: (x) => (per(x) > 0 ? 1 : -1), m: 0, a: () => 0, b: (n) => (n % 2 ? 4 / (n * PI) : 0), cortes: [-PI, 0, PI], ftx: "f(x) = 1 para 0 < x < π e −1 para −π < x < 0" },
    { id: "serra", tx: "dente de serra", f: (x) => per(x), m: 0, a: () => 0, b: (n) => (2 * (n % 2 ? 1 : -1)) / n, cortes: [-PI, PI], ftx: "f(x) = x para −π < x < π" },
    { id: "triangular", tx: "onda triangular", f: (x) => Math.abs(per(x)), m: PI / 2, a: (n) => (n % 2 ? -4 / (PI * n * n) : 0), b: () => 0, cortes: [-PI, PI], ftx: "f(x) = |x| para −π < x < π" },
    { id: "parábola", tx: "arcos de parábola", f: (x) => per(x) ** 2, m: PI ** 2 / 3, a: (n) => (4 * (n % 2 ? -1 : 1)) / (n * n), b: () => 0, cortes: [-PI, PI], ftx: "f(x) = x² para −π < x < π" },
    { id: "retificada", tx: "seno retificado", f: (x) => Math.abs(Math.sin(x)), m: 2 / PI, a: (n) => (n % 2 ? 0 : -4 / (PI * (n * n - 1))), b: () => 0, cortes: [-PI, PI], ftx: "f(x) = |sen x|" },
  ];
  /* soma parcial com N harmônicos */
  C4.fourier = (o, N) => (x) => { let s = o.m; for (let n = 1; n <= N; n++) s += o.a(n) * Math.cos(n * x) + o.b(n) * Math.sin(n * x); return s; };
  /* coeficiente numérico (Simpson em cada trecho contínuo): tipo "a" ou "b"; n = 0 em "a" dá a0/2 */
  C4.coef = (o, tipo, n) => { let s = 0; for (let i = 0; i + 1 < o.cortes.length; i++) { const u = o.cortes[i], v = o.cortes[i + 1], e = 1e-12; s += C4.simpson((x) => o.f(Math.min(v - e, Math.max(u + e, x))) * (tipo === "a" ? Math.cos(n * x) : Math.sin(n * x)), u, v, 2000); } return tipo === "a" && n === 0 ? s / (2 * PI) : s / PI; };
  C4.simpson = (f, a, b, n = 400) => { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };

  /* nome: "Série de Fourier: montar uma onda somando senos e cossenos" · matéria: Matemática · tema: CIV02 */
  SIM.c4Fourier = (el, F) => { const O = C4.ONDAS; let io = 0, N = 3;
    const q = C4.monta(el, `<div class="bts">onda: ${C4.bts("o", O.map((o) => o.tx), 0)}</div><div class="bts">${C4.sl("N", "número de harmônicos N", 1, 40, 3, 1)}</div>`);
    const est = () => { const o = O[io], S = C4.fourier(o, N), M = 4000; let e2 = 0, pico = -1e9; for (let i = 0; i < M; i++) { const x = -PI + ((i + 0.5) * 2 * PI) / M, d = S(x) - o.f(x); e2 += d * d; pico = Math.max(pico, S(x)); } const cs = []; for (let n = 1; n <= 5; n++) cs.push([o.a(n), o.b(n)]); return { onda: o.id, N, media: o.m, coefs: cs, erro: Math.sqrt(e2 / M), pico, S }; };
    const desenha = () => { const o = O[io], e = est(), fs = []; for (let k = -1; k <= 1; k++) for (let i = 0; i + 1 < o.cortes.length; i++) fs.push({ f: o.f, dom: [o.cortes[i] + 2 * PI * k + 1e-6, o.cortes[i + 1] + 2 * PI * k - 1e-6], cor: "var(--ink3)" });
      const fx = C4.faixa([o.f(1), o.f(-1), o.f(3.1), o.f(0.01), o.f(-0.01), e.pico]);
      q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = String(N);
      q("[data-v=pal]").innerHTML = A.plano({ x: [-9.6, 9.6], y: fx.y, h: 290, px: 2, py: fx.py, fs: fs.concat([{ f: e.S, n: 600 }]) });
      const ct = (v) => (Math.abs(v) < 5e-10 ? "0" : nt(v, 4));
      q("[data-v=lt]").innerHTML = vis("valor médio a₀/2", ct(e.media)) + e.coefs.slice(0, 4).map((c, i) => vis(`a${"₁₂₃₄"[i]} e b${"₁₂₃₄"[i]}`, `${ct(c[0])} e ${ct(c[1])}`)).join("") + vis("erro médio (raiz da média dos quadrados)", nt(e.erro, 4));
      q("[data-v=st]").innerHTML = `Em cinza, a ${o.tx}: ${o.ftx}, repetida com período 2π. Em cor, a soma do valor médio com os ${N} primeiros <b>harmônicos</b>: senos e cossenos de frequências 1, 2, 3, ... vezes a fundamental, cada um com o seu coeficiente. Aumente N: a soma se molda à onda${o.cortes.length > 2 || o.id === "serra" ? ", menos nos <b>saltos</b>: ali ela passa pelo valor médio dos dois lados, e ao lado do salto sobra um pico que não diminui, só fica mais estreito" : ""}. ${o.b(1) === 0 && o.b(2) === 0 ? "Esta onda é <b>par</b> (simétrica em relação ao eixo y): só tem cossenos, todos os b são zero." : "Esta onda é <b>ímpar</b> (simétrica em relação à origem): só tem senos, todos os a são zero."} Os coeficientes ${o.id === "quadrada" || o.id === "serra" ? "caem como 1/n: convergência lenta, por causa dos saltos" : "caem como 1/n²: convergência rápida, porque a onda não tem saltos"}.`; };
    const poe = (o) => { if (o.onda !== undefined) io = typeof o.onda === "number" ? o.onda : O.findIndex((w) => w.id === o.onda); if (o.N !== undefined) N = Math.max(1, Math.min(40, Math.round(+o.N))); C4.marca(el, "o", io); desenha(); };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => poe({ onda: +b.dataset.o }))); q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value }));
    SIM.c4Fourier._ult = { poe, est }; desenha(); };

  /* ---------- CIV03: EDO lineares de 2ª ordem e ressonância ---------- */
  /* y'' + 2g·y' + w0²·y = F0·cos(w·t), com y(0) = y0 e y'(0) = v0: solução exata (homogênea nos três casos + particular; ressonância pura à parte) */
  C4.oscilador = ({ g, w0, F0, w, y0 = 1, v0 = 0 }) => { const d = g * g - w0 * w0, den = (w0 * w0 - w * w) ** 2 + (2 * g * w) ** 2, pura = F0 !== 0 && den < 1e-12;
    /* particular: A·cos(wt) + B·sen(wt), ou (F0/(2w0))·t·sen(w0·t) na ressonância sem atrito */
    const Ac = pura || F0 === 0 ? 0 : (F0 * (w0 * w0 - w * w)) / den, Bs = pura || F0 === 0 ? 0 : (F0 * 2 * g * w) / den;
    const yp = (t) => (pura ? (F0 / (2 * w0)) * t * Math.sin(w0 * t) : Ac * Math.cos(w * t) + Bs * Math.sin(w * t)), a0 = y0 - yp(0), b0 = v0 - (pura ? 0 : Bs * w);
    let yh, tipo, raizes;
    if (d > 1e-12) { const s = Math.sqrt(d), r1 = -g + s, r2 = -g - s, c1 = (b0 - r2 * a0) / (r1 - r2), c2 = a0 - c1; yh = (t) => c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t); tipo = "superamortecido"; raizes = [r1, r2]; }
    else if (d > -1e-12) { yh = (t) => (a0 + (b0 + g * a0) * t) * Math.exp(-g * t); tipo = "criticamente amortecido"; raizes = [-g, -g]; }
    else { const wd = Math.sqrt(-d); yh = (t) => Math.exp(-g * t) * (a0 * Math.cos(wd * t) + ((b0 + g * a0) / wd) * Math.sin(wd * t)); tipo = g === 0 ? "sem amortecimento" : "subamortecido"; raizes = [-g, wd]; }
    return { y: (t) => yh(t) + yp(t), yp, tipo, raizes, complexas: d < -1e-12, amp: pura ? Infinity : F0 === 0 ? 0 : F0 / Math.sqrt(den), fase: pura || F0 === 0 ? 0 : Math.atan2(2 * g * w, w0 * w0 - w * w), pura }; };

  /* nome: "Oscilador amortecido e forçado: os três regimes e a ressonância" · matéria: Matemática · tema: CIV03 */
  SIM.c4Oscilador = (el, F) => { let g = 0.2, w0 = 2, F0 = 0, w = 2;
    const q = C4.monta(el, `<div class="bts">${C4.sl("g", "amortecimento γ", 0, 3, 0.2, 0.1)}${C4.sl("w0", "frequência natural ω₀", 1, 4, 2, 0.25)}</div><div class="bts">${C4.sl("F0", "força F₀", 0, 3, 0, 0.25)}${C4.sl("w", "frequência da força ω", 0.25, 6, 2, 0.25)}</div>`);
    const est = () => { const o = C4.oscilador({ g, w0, F0, w }); return Object.assign({ g, w0, F0, w }, o); };
    const desenha = () => { const e = est(), T = 40, vs = []; for (let i = 0; i <= 800; i++) vs.push(e.y((T * i) / 800)); const fx = C4.faixa(vs, { max: 14, min: -14 }), env = e.complexas && F0 === 0 && g > 0;
      [["g", g], ["w0", w0], ["F0", F0], ["w", w]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = nt(v, 2); });
      q("[data-v=pal]").innerHTML = A.plano({ x: [0, T], y: fx.y, h: 290, px: 5, py: fx.py, fs: (env ? [{ f: (t) => Math.exp(-g * t), cor: "var(--ink3)" }, { f: (t) => -Math.exp(-g * t), cor: "var(--ink3)" }] : []).concat(F0 > 0 && !e.pura ? [{ f: e.yp, cor: "var(--ok)" }] : [], [{ f: (t) => Math.max(fx.y[0], Math.min(fx.y[1], e.y(t))), n: 900 }]) });
      q("[data-v=lt]").innerHTML = vis("equação", `y″ + ${nt(2 * g, 2)}y′ + ${nt(w0 * w0, 4)}y = ${F0 === 0 ? "0" : nt(F0, 2) + " cos(" + nt(w, 2) + "t)"}`) + vis("regime", e.tipo) + vis("raízes da característica", e.complexas ? `${nt(e.raizes[0], 3)} ± ${nt(e.raizes[1], 3)}i` : `${nt(e.raizes[0], 3)} e ${nt(e.raizes[1], 3)}`) + (F0 > 0 ? vis("amplitude que sobra no fim", e.pura ? "cresce sem limite" : nt(e.amp, 4)) : "");
      q("[data-v=st]").innerHTML = `Solução de y″ + 2γy′ + ω₀²y = F₀ cos(ωt), com y(0) = 1 e y′(0) = 0. ${F0 === 0 ? `Sem força, o destino depende de γ contra ω₀: ${g === 0 ? "sem amortecimento, a oscilação nunca morre" : e.complexas ? "γ < ω₀, <b>subamortecido</b>: oscila dentro de um envelope e^(−γt) (cinza) que encolhe" : e.tipo === "criticamente amortecido" ? "γ = ω₀, <b>amortecimento crítico</b>: volta ao zero o mais depressa possível, sem oscilar" : "γ > ω₀, <b>superamortecido</b>: volta ao zero sem oscilar, mais devagar que no caso crítico"}. Ligue a força para ver a resposta forçada.` : e.pura ? "Força na frequência natural e <b>sem amortecimento</b>: é a <b>ressonância</b> pura. A solução é (F₀/2ω₀)·t·sen(ω₀t), e a amplitude cresce sem limite, proporcional ao tempo." : `Com a força ligada, a solução é a soma de uma parte <b>transitória</b> (a da equação sem força, que ${g === 0 ? "aqui não morre, porque não há amortecimento" : "morre com o tempo"}) com uma parte <b>permanente</b> (verde), que oscila na frequência da força com amplitude ${nt(e.amp, 4)}. Leve ω para perto de ω₀ = ${nt(w0, 2)} e diminua γ: a amplitude dispara. É a <b>ressonância</b>.`}`; };
    const lim = { g: [0, 3, 0.1], w0: [1, 4, 0.25], F0: [0, 3, 0.25], w: [0.25, 6, 0.25] }, aj = (n, v) => { const [lo, hi, st] = lim[n]; return +Math.max(lo, Math.min(hi, Math.round(+v / st) * st)).toFixed(4); };
    const poe = (o) => { if (o.g !== undefined) g = aj("g", o.g); if (o.w0 !== undefined) w0 = aj("w0", o.w0); if (o.F0 !== undefined) F0 = aj("F0", o.F0); if (o.w !== undefined) w = aj("w", o.w); desenha(); };
    ["g", "w0", "F0", "w"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.c4Oscilador._ult = { poe, est }; desenha(); };

  /* ---------- CIV04: sistemas de EDO e plano de fases ---------- */
  const GA4 = SIM.ga, C34 = SIM.c3;
  /* sistema x' = ax + by, y' = cx + dy: traço, determinante, autovalores e tipo do equilíbrio na origem */
  C4.classifica = ([[a, b], [c, d]]) => { const tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det; let tipo, av;
    if (disc >= 0) { const s = Math.sqrt(disc); av = [[(tr + s) / 2, 0], [(tr - s) / 2, 0]]; } else av = [[tr / 2, Math.sqrt(-disc) / 2], [tr / 2, -Math.sqrt(-disc) / 2]];
    if (Math.abs(det) < 1e-12) tipo = "degenerado (determinante zero)"; else if (det < 0) tipo = "sela"; else if (disc >= 0) tipo = tr < 0 ? "nó estável" : "nó instável"; else if (Math.abs(tr) < 1e-12) tipo = "centro"; else tipo = tr < 0 ? "espiral estável" : "espiral instável";
    return { tr, det, disc, av, tipo, estavel: det > 0 && tr < 0 }; };
  /* autovetor (direção) de um autovalor real */
  C4.autovetor = ([[a, b], [c, d]], l) => { const v = Math.abs(b) > 1e-12 ? [b, l - a] : Math.abs(c) > 1e-12 ? [l - d, c] : Math.abs(a - l) < 1e-12 ? [1, 0] : [0, 1], n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; };
  /* órbita por Runge-Kutta de 4ª ordem, de t = 0 a T (T negativo anda para trás); para quando sai da janela R */
  C4.orbita = (M, p, T, n = 400, R = 40) => { const f = ([x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y], h = T / n, ps = [p.slice()]; let q = p.slice();
    for (let i = 0; i < n; i++) { const k1 = f(q), k2 = f([q[0] + (h / 2) * k1[0], q[1] + (h / 2) * k1[1]]), k3 = f([q[0] + (h / 2) * k2[0], q[1] + (h / 2) * k2[1]]), k4 = f([q[0] + h * k3[0], q[1] + h * k3[1]]); q = [q[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), q[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]; ps.push(q); if (Math.hypot(q[0], q[1]) > R) break; } return ps; };
  C4.SISTEMAS = [
    { id: "nó estável", M: [[-2, 1], [1, -2]] }, { id: "nó instável", M: [[2, 1], [1, 2]] }, { id: "sela", M: [[1, 2], [2, 1]] },
    { id: "espiral estável", M: [[-0.5, -2], [2, -0.5]] }, { id: "centro", M: [[0, -2], [0.5, 0]] }, { id: "espiral instável", M: [[0.25, -1.5], [1.5, 0.25]] },
  ];
  /* segmentos de um retrato de fases: campo, autodireções reais e órbitas pelos pontos dados (para a frente e para trás) */
  C4.retrato = (M, vista, pts, o = {}) => { const k = C4.classifica(M), lin = (ps, est) => ps.slice(1).map((q, i) => [ps[i], q, est]); let segs = C34.setas((x, y) => { const f = [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y], n = Math.hypot(f[0], f[1]) || 1; return [f[0] / n, f[1] / n]; }, vista, { passo: o.passo || 1, fol: 0.5, k: 0.55, est: { cor: "#4c8dff", larg: 1 } });
    if (k.disc >= 0 && Math.abs(k.det) > 1e-12) k.av.forEach(([l], i) => { const v = C4.autovetor(M, l), L = Math.min(Math.abs(v[0]) > 1e-9 ? Math.min(-vista[0], vista[1]) / Math.abs(v[0]) : 1e9, Math.abs(v[1]) > 1e-9 ? Math.min(-vista[2], vista[3]) / Math.abs(v[1]) : 1e9); segs.push([[-L * v[0], -L * v[1]], [L * v[0], L * v[1]], { cor: l < 0 ? "#3dd68c" : "#e5484d", larg: 1.6, trac: true }]); });
    const dentro = (q) => q[0] >= vista[0] && q[0] <= vista[1] && q[1] >= vista[2] && q[1] <= vista[3]; (pts || []).forEach((p) => { segs = segs.concat(lin(C4.orbita(M, p, o.T || 8), { cor: "var(--warn)", larg: 2.4 }), lin(C4.orbita(M, p, -(o.T || 8)), { cor: "var(--warn)", larg: 1.2 }).filter((sg) => dentro(sg[0]) && dentro(sg[1]))); }); return segs.filter((sg) => dentro(sg[0]) && dentro(sg[1])); };

  /* nome: "Plano de fases: o destino de um sistema linear" · matéria: Matemática · tema: CIV04 */
  SIM.c4Fases = (el, F) => { const S = C4.SISTEMAS, VIS = [-6, 6, -4.5, 4.5]; let is = 0;
    const mt = (M) => `x′ = ${C4.lin2(M[0])}, y′ = ${C4.lin2(M[1])}`;
    const pa = GA4.palco(el, { vista: VIS, passo: 0, pts: { P: [3, 2] }, rot: { P: "P" },
      ctrls: `<div class="ctrls"><div><div class="bts">sistema: ${C4.bts("s", S.map((s) => s.id), 0)}</div></div></div>`,
      limita: (k, p) => { const q = [Math.max(-5.5, Math.min(5.5, Math.round(p[0] * 4) / 4)), Math.max(-4, Math.min(4, Math.round(p[1] * 4) / 4))]; return Math.hypot(q[0], q[1]) < 0.2 ? [0.25, 0] : q; },
      cena: (P) => { const g = GA4.grade(VIS); return { segs: g.segs.concat(C4.retrato(S[is].M, VIS, [P.P], { T: 10 })), txt: g.txt }; },
      leitor: (P) => { const e = est(P), f = (v) => (v[1] === 0 ? nt(v[0], 3) : `${nt(v[0], 3)} ${v[1] < 0 ? "−" : "+"} ${nt(Math.abs(v[1]), 3)}i`); return vis("sistema", mt(S[is].M)) + vis("traço", nt(e.tr, 3)) + vis("determinante", nt(e.det, 3)) + vis("autovalores", `${f(e.av[0])} e ${f(e.av[1])}`) + vis("tipo do equilíbrio", e.tipo) + vis("distância de P(t) à origem em t = 2", nt(e.d2, 3)); },
      status: (P) => { const e = est(P); return `O ponto P = (${nt(e.p[0])}; ${nt(e.p[1])}) é o estado inicial (arraste). A curva laranja grossa é o caminho que o estado percorre para a frente no tempo; a fina, de onde ele veio. As setinhas azuis dão a direção do movimento em cada ponto. ${e.disc >= 0 ? `Os autovalores são reais: as retas tracejadas são as <b>autodireções</b>, em que o estado anda em linha reta (verde: aproxima-se da origem; vermelha: afasta-se). ${e.tipo === "sela" ? "Um autovalor de cada sinal: quase toda órbita chega perto da origem pela direção verde e escapa pela vermelha. É uma <b>sela</b>, instável." : e.estavel ? "Os dois negativos: toda órbita termina na origem. <b>Nó estável</b>." : "Os dois positivos: toda órbita foge da origem. <b>Nó instável</b>."}` : `Os autovalores são complexos: as órbitas giram em torno da origem. ${e.tipo === "centro" ? "A parte real é zero: voltam ao ponto de partida, em curvas fechadas. <b>Centro</b>." : e.estavel ? "A parte real é negativa: espiralam para dentro. <b>Espiral estável</b>." : "A parte real é positiva: espiralam para fora. <b>Espiral instável</b>."}`} O tipo sai só do traço e do determinante da matriz.`; } });
    el.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { is = +b.dataset.s; C4.marca(el, "s", is); pa.redesenha(); }));
    function est(P) { P = P || pa.P; const k = C4.classifica(S[is].M), o = C4.orbita(S[is].M, P.P, 2, 400, 1e9), f = o[o.length - 1]; return Object.assign({ sistema: S[is].id, p: P.P.slice(), fim2: f, d2: Math.hypot(f[0], f[1]) }, k); }
    SIM.c4Fases._ult = { poe: (o) => { if (o.sistema !== undefined) { is = typeof o.sistema === "number" ? o.sistema : S.findIndex((s) => s.id === o.sistema); C4.marca(el, "s", is); } if (o.p) pa.P.P = o.p.slice(); pa.redesenha(); }, arr: pa.poe, est: () => est() }; };
  /* escrita de ax + by sem "1x" e sem "+ −" */
  C4.lin2 = ([a, b]) => { const t = (k, v, pri) => (k === 0 ? "" : `${k < 0 ? (pri ? "−" : " − ") : pri ? "" : " + "}${Math.abs(k) === 1 ? "" : nt(Math.abs(k), 2)}${v}`), s = t(a, "x", true), u = t(b, "y", s === ""); return s + u || "0"; };

  /* ---------- CIV05: transformada de Laplace ---------- */
  /* funções do laboratório: f(t; a), a transformada exata F(s; a), a escrita de cada uma, e onde a integral existe (s maior que smin) */
  C4.LAPLACE = [
    { id: "constante", tx: "f(t) = 1", Ftx: "1/s", f: () => 1, F: (s) => 1 / s },
    { id: "rampa", tx: "f(t) = t", Ftx: "1/s²", f: (t) => t, F: (s) => 1 / (s * s) },
    { id: "exponencial", tx: "f(t) = e^(−at)", Ftx: "1/(s + a)", par: true, f: (t, a) => Math.exp(-a * t), F: (s, a) => 1 / (s + a) },
    { id: "seno", tx: "f(t) = sen(at)", Ftx: "a/(s² + a²)", par: true, f: (t, a) => Math.sin(a * t), F: (s, a) => a / (s * s + a * a) },
    { id: "cosseno", tx: "f(t) = cos(at)", Ftx: "s/(s² + a²)", par: true, f: (t, a) => Math.cos(a * t), F: (s, a) => s / (s * s + a * a) },
    { id: "rampa amortecida", tx: "f(t) = t·e^(−at)", Ftx: "1/(s + a)²", par: true, f: (t, a) => t * Math.exp(-a * t), F: (s, a) => 1 / (s + a) ** 2 },
    { id: "degrau", tx: "f(t) = 0 antes de t = a e 1 depois", Ftx: "e^(−as)/s", par: true, corte: true, f: (t, a) => (t >= a ? 1 : 0), F: (s, a) => Math.exp(-a * s) / s },
  ];
  /* a integral de f(t)·e^(−st) de 0 até T grande (Simpson; no degrau, a partir do salto) */
  C4.laplaceNum = (o, s, a, n = 8000) => { const T = 50 / s + (o.corte ? a : 0); return C4.simpson((t) => o.f(t, a) * Math.exp(-s * t), o.corte ? a : 0, T, n); };

  /* nome: "Transformada de Laplace: a área de f(t)·e^(−st)" · matéria: Matemática · tema: CIV05 */
  SIM.c4Laplace = (el, F) => { const L = C4.LAPLACE; let il = 2, a = 1, s = 1;
    const q = C4.monta(el, `<div class="bts">função: ${C4.bts("l", L.map((o) => o.tx), 2)}</div><div class="bts">${C4.sl("s", "s", 0.25, 4, 1, 0.25)}<span data-v="pw">${C4.sl("a", "a", 0.5, 4, 1, 0.5)}</span></div>`);
    const est = () => { const o = L[il], nume = C4.laplaceNum(o, s, a), exato = o.F(s, a); return { func: o.id, s, a, num: nume, exato, f1: o.f(1, a) }; };
    const desenha = () => { const o = L[il], e = est(), T = 10, g = (t) => o.f(t, a) * Math.exp(-s * t), vs = []; for (let i = 0; i <= 400; i++) { vs.push(g((T * i) / 400)); vs.push(Math.max(-3, Math.min(3, o.f((T * i) / 400, a)))); } const fx = C4.faixa(vs, { max: 3, min: -3 });
      q("[data-v=s]").value = String(s); q("[data-r=s]").textContent = nt(s, 2); q("[data-v=a]").value = String(a); q("[data-r=a]").textContent = nt(a, 2); q("[data-v=pw]").style.display = o.par ? "" : "none";
      const faixas = []; for (let i = 0; i < 100; i++) { const t = (T * (i + 0.5)) / 100; faixas.push({ x1: t, y1: 0, x2: t, y2: g(t), cor: "var(--warn)", w: 4.4, tr: false }); }
      q("[data-v=pal]").innerHTML = A.plano({ x: [0, T], y: fx.y, h: 290, px: 1, py: fx.py, segs: faixas, fs: [{ f: (t) => Math.max(fx.y[0], Math.min(fx.y[1], o.f(t, a))), cor: "var(--ink3)", n: 600 }, { f: g, n: 600 }] });
      q("[data-v=lt]").innerHTML = vis("função", o.tx) + (o.par ? vis("a", nt(a, 2)) : "") + vis("s", nt(s, 2)) + vis("área (a integral, calculada numericamente)", nt(e.num, 5)) + vis(`fórmula F(s) = ${o.Ftx}`, nt(e.exato, 5));
      q("[data-v=st]").innerHTML = `Em cinza, a função f(t). Em cor, a mesma função multiplicada por <b>e^(−st)</b>, com s = ${nt(s, 2)}: um fator que vale 1 em t = 0 e esmaga tudo o que vem depois, tanto mais depressa quanto maior é s. A <b>transformada de Laplace</b> em s é a área pintada, a integral de f(t)·e^(−st) de 0 até o infinito: ${nt(e.num, 5)}. A fórmula da tabela, ${o.Ftx}, dá ${nt(e.exato, 5)}. Mude s: para cada s há uma área, e a função que leva s nessa área é F(s). Uma função de t virou uma função de s.`; };
    const poe = (o) => { if (o.func !== undefined) il = typeof o.func === "number" ? o.func : L.findIndex((x) => x.id === o.func); if (o.s !== undefined) s = Math.max(0.25, Math.min(4, Math.round(+o.s * 4) / 4)); if (o.a !== undefined) a = Math.max(0.5, Math.min(4, Math.round(+o.a * 2) / 2)); C4.marca(el, "l", il); desenha(); };
    el.querySelectorAll("[data-l]").forEach((b) => b.addEventListener("click", () => poe({ func: +b.dataset.l }))); q("[data-v=s]").addEventListener("input", (ev) => poe({ s: ev.target.value })); q("[data-v=a]").addEventListener("input", (ev) => poe({ a: ev.target.value }));
    SIM.c4Laplace._ult = { poe, est }; desenha(); };

  /* ---------- CIV06: equações diferenciais parciais (calor e onda) ---------- */
  /* perfis iniciais em 0 ≤ x ≤ π, com extremos presos em zero: f e os coeficientes exatos da série de senos, b_n = (2/π)·∫ f·sen(nx) dx */
  C4.PERFIS = [
    { id: "um modo", tx: "f(x) = sen x", f: (x) => Math.sin(x), b: (n) => (n === 1 ? 1 : 0) },
    { id: "dois modos", tx: "f(x) = sen x + 0,5 sen 3x", f: (x) => Math.sin(x) + 0.5 * Math.sin(3 * x), b: (n) => (n === 1 ? 1 : n === 3 ? 0.5 : 0) },
    { id: "triângulo", tx: "triângulo de altura π/2 no meio", f: (x) => (x < PI / 2 ? x : PI - x), b: (n) => (4 / (PI * n * n)) * Math.sin((n * PI) / 2) },
    { id: "patamar", tx: "f(x) = 1 em toda a barra", f: () => 1, b: (n) => (n % 2 ? 4 / (n * PI) : 0) },
  ];
  /* solução por série de senos: calor u_t = k·u_xx e onda u_tt = c²·u_xx (velocidade inicial zero); N termos */
  C4.calor = (pf, k, t, N = 80) => (x) => { let s = 0; for (let n = 1; n <= N; n++) { const b = pf.b(n); if (b) s += b * Math.sin(n * x) * Math.exp(-k * n * n * t); } return s; };
  C4.onda = (pf, c, t, N = 80) => (x) => { let s = 0; for (let n = 1; n <= N; n++) { const b = pf.b(n); if (b) s += b * Math.sin(n * x) * Math.cos(n * c * t); } return s; };

  /* nome: "Calor e onda: o mesmo começo, dois destinos" · matéria: Matemática · tema: CIV06 */
  SIM.c4Edp = (el, F) => { const P = C4.PERFIS; let ip = 2, modo = 0, t = 0.2, k = 1;
    const q = C4.monta(el, `<div class="bts">equação: ${C4.bts("m", ["calor: u_t = k·u_xx", "onda: u_tt = c²·u_xx"], 0)}</div><div class="bts">começo: ${C4.bts("p", P.map((o) => o.id), 2)}</div><div class="bts">${C4.sl("t", "tempo t", 0, 8, 0.2, 0.05)}${C4.sl("k", "k (ou c)", 0.25, 2, 1, 0.25)}</div>`);
    const est = () => { const pf = P[ip], u = modo === 0 ? C4.calor(pf, k, t) : C4.onda(pf, k, t); let mx = 0; for (let i = 0; i <= 400; i++) mx = Math.max(mx, Math.abs(u((PI * i) / 400))); let en = 0; for (let n = 1; n <= 80; n++) { const b = pf.b(n) * (modo === 0 ? Math.exp(-k * n * n * t) : 1); en += b * b; } return { modo: modo === 0 ? "calor" : "onda", perfil: pf.id, t, k, u, meio: u(PI / 2), max: mx, energia: (PI / 2) * en }; };
    const desenha = () => { const pf = P[ip], e = est();
      q("[data-v=t]").value = String(t); q("[data-r=t]").textContent = nt(t, 2); q("[data-v=k]").value = String(k); q("[data-r=k]").textContent = nt(k, 2);
      q("[data-v=pal]").innerHTML = A.plano({ x: [-0.2, 3.4], y: [-2, 2], h: 290, px: 1, py: 0.5, fs: [{ f: pf.f, dom: [0.0001, PI - 0.0001], cor: "var(--ink3)" }, { f: e.u, dom: [0, PI], n: 500 }], pts: [{ x: 0, y: 0, r: 4, cor: "var(--ok)" }, { x: PI, y: 0, r: 4, cor: "var(--ok)" }] });
      q("[data-v=lt]").innerHTML = vis("equação", modo === 0 ? "calor" : "onda") + vis("começo", pf.tx) + vis("valor no meio, u(π/2; t)", nt(e.meio, 4)) + vis("maior valor de |u|", nt(e.max, 4)) + vis(modo === 0 ? "∫ u² dx (vai diminuindo)" : "soma dos quadrados dos modos (não muda)", nt(e.energia, 4));
      q("[data-v=st]").innerHTML = `Em cinza, o começo (${pf.tx}), numa barra ou corda de comprimento π com as pontas presas em zero (verde). Em cor, a solução no instante t = ${nt(t, 2)}. ${modo === 0 ? `<b>Calor:</b> cada modo sen(nx) só encolhe, com o fator e^(−k·n²·t). Os modos de n grande, que fazem os bicos e as quinas, somem quase na hora; sobra o primeiro, arredondado, que morre devagar. O perfil nunca volta atrás e o maior valor só diminui.` : `<b>Onda:</b> cada modo sen(nx) oscila, com o fator cos(n·c·t), sem perder amplitude. As frequências são 1, 2, 3, ... vezes a fundamental, e depois do tempo 2π/c = ${nt((2 * PI) / k, 3)} todos os modos estão de volta juntos: a forma inicial reaparece, para sempre.`} Troque de equação com o mesmo começo e compare.`; };
    const poe = (o) => { if (o.modo !== undefined) modo = o.modo === "onda" || o.modo === 1 ? 1 : 0; if (o.perfil !== undefined) ip = typeof o.perfil === "number" ? o.perfil : P.findIndex((x) => x.id === o.perfil); if (o.t !== undefined) t = Math.max(0, Math.min(8, Math.round(+o.t * 20) / 20)); if (o.k !== undefined) k = Math.max(0.25, Math.min(2, Math.round(+o.k * 4) / 4)); C4.marca(el, "m", modo); C4.marca(el, "p", ip); desenha(); };
    el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => poe({ modo: +b.dataset.m }))); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ perfil: +b.dataset.p })));
    q("[data-v=t]").addEventListener("input", (ev) => poe({ t: ev.target.value })); q("[data-v=k]").addEventListener("input", (ev) => poe({ k: ev.target.value }));
    SIM.c4Edp._ult = { poe, est }; desenha(); };
})();
