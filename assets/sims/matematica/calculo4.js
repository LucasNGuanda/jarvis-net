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
})();
