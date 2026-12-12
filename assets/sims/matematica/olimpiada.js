/* Matemática · aba Olimpíada e demonstrações: núcleo comum e laboratórios do módulo DM (técnicas de demonstração).
   SIM.ol: tema (fábrica de problemas fixos, com dica 1, dica 2 e resolução; guarda o gabarito em SIM.ol.GAB para o conferidor),
   linhas (cartão com várias linhas de texto), tab (tabuleiro), grafo (pontos e ligações), primo, PROPS (propriedades de inteiros) e ALEG (afirmações para testar).
   Usa SIM.mb (cartao, fat) e SIM.al (vis, T) e SIM.ar (sl, fichas).
   Laboratórios: SIM.olContra (caçador de contraexemplos) e SIM.olImplica (afirmação, recíproca e contrapositiva).
   Gabaritos conferidos por força bruta em Python (tools/matematica/confere-olim.py). */
(function () {
  const SIM = (window.SIM = window.SIM || {}), M = SIM.mb, A = SIM.al, Z = SIM.ar, O = (SIM.ol = {}), { vis, T } = A, sl = Z.sl;
  const svg = (W, H, s, D) => (D ? D.svg(W, H, s, "figura") : `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin:0 auto">${s}</svg>`);
  O.svg = svg;
  O.GAB = {};
  /* fábrica de problemas de um tema: P(n, nivel, { enun, fig, alts, certa, num, un, d1, d2, resp, sol }).
     Sem alts e sem num o problema é de demonstração: não tem correção automática, só as dicas e a resolução. */
  O.tema = (cod, F) => { O.GAB[cod] = {}; return (n, nivel, o) => { const d = { n, nivel, enun: o.enun, fig: o.fig, dicas: [o.d1, o.d2], resp: o.resp, sol: o.sol };
    if (o.alts) { d.alts = o.alts; d.certa = o.certa; O.GAB[cod][n] = o.certa; } else if (o.num !== undefined) { d.num = { v: o.num, tol: 0.001, un: o.un || "", abs: 0.001 }; O.GAB[cod][n] = o.num; } else O.GAB[cod][n] = "prova";
    return F.exercicio(d); }; };
  /* cartão com várias linhas de texto (a letra encolhe pela linha mais comprida). o = { tit, dest: [índices em destaque], h } */
  O.linhas = (ls, D, o = {}) => { const W = 560, n = ls.length, maior = Math.max(...ls.map((l) => String(l).replace(/<[^>]*>/g, "").length), 10), f = Math.max(10, Math.min(15, Math.floor(820 / maior))), dy = f + 9, y0 = o.tit ? 44 : 26, H = y0 + n * dy + 6;
    let s = `<rect x="16" y="6" width="528" height="${H - 12}" rx="12" style="fill:var(--card2);stroke:var(--line)"/>` + (o.tit ? T(W / 2, 26, o.tit, { f: 12, c: "var(--ink2)", w: 600 }) : "");
    ls.forEach((l, i) => { s += T(34, y0 + i * dy + f * 0.4, l, { f, a: "start", w: (o.dest || []).includes(i) ? 700 : 500, c: (o.dest || []).includes(i) ? "var(--mod)" : "var(--ink)" }); });
    return svg(W, H, s, D); };
  /* tabuleiro L × C. o = { c (lado da casa), cor(i, j) → cor ou null, txt(i, j) → texto ou "", xadrez, leg } */
  O.tab = (L, C, D, o = {}) => { const W = 560, c = o.c || Math.min(40, 420 / C, 220 / L), x0 = (W - C * c) / 2, y0 = 10, H = y0 + L * c + (o.leg ? 30 : 12); let s = "";
    for (let i = 0; i < L; i++) for (let j = 0; j < C; j++) { const cor = o.cor ? o.cor(i, j) : null, esc = o.xadrez && (i + j) % 2 === 1;
      s += `<rect x="${(x0 + j * c).toFixed(1)}" y="${(y0 + i * c).toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" style="fill:${cor || (esc ? "var(--ink3)" : "var(--card2)")};fill-opacity:${cor ? 0.6 : esc ? 0.45 : 1};stroke:var(--line2);stroke-width:1"/>`;
      const t = o.txt ? o.txt(i, j) : ""; if (t !== "" && t !== null && t !== undefined) s += T(x0 + (j + 0.5) * c, y0 + (i + 0.5) * c + c * 0.14, t, { f: Math.max(9, Math.min(15, c * 0.42)), w: 600 }); }
    if (o.leg) s += T(W / 2, y0 + L * c + 20, o.leg, { f: 12, c: "var(--ink2)" });
    return svg(W, H, s, D); };
  /* grafo: V = [[x, y, rótulo, cor]] em coordenadas 0..100 (x) e 0..100 (y); E = [[i, j, cor, tracejado]]. o = { h, r, leg } */
  O.grafo = (V, E, D, o = {}) => { const W = 560, H = o.h || 200, r = o.r || 13, X = (x) => 70 + (x / 100) * 420, Y = (y) => 22 + (y / 100) * (H - (o.leg ? 62 : 44)); let s = "";
    E.forEach(([i, j, cor, tr]) => { s += `<line x1="${X(V[i][0]).toFixed(1)}" y1="${Y(V[i][1]).toFixed(1)}" x2="${X(V[j][0]).toFixed(1)}" y2="${Y(V[j][1]).toFixed(1)}" style="stroke:${cor || "var(--ink2)"};stroke-width:2${tr ? ";stroke-dasharray:5 4" : ""}"/>`; });
    V.forEach(([x, y, t, cor]) => { s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${r}" style="fill:${cor || "var(--card2)"};stroke:var(--mod);stroke-width:2"/>` + (t !== undefined && t !== "" ? T(X(x), Y(y) + 4.5, t, { f: 12, w: 700 }) : ""); });
    if (o.leg) s += T(W / 2, H - 10, o.leg, { f: 12, c: "var(--ink2)" });
    return svg(W, H, s, D); };
  /* pontos em roda (polígono regular): devolve V para O.grafo */
  O.roda = (n, rot) => Array.from({ length: n }, (_, k) => [50 + 46 * Math.sin((2 * Math.PI * k) / n), 50 - 50 * Math.cos((2 * Math.PI * k) / n), rot ? rot(k) : k + 1]);
  O.primo = (n) => { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  const menorFator = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };

  /* afirmações sobre inteiros, para o caçador de contraexemplos. vale(n) diz se a afirmação vale em n; por(n) explica o contraexemplo; prova = por que vale sempre (quando vale) */
  O.ALEG = [
    { id: "trinomio", nome: "n² + n + 41 é primo", ini: 1, vale: (n) => O.primo(n * n + n + 41), por: (n) => { const v = n * n + n + 41, d = menorFator(v); return `${n}² + ${n} + 41 = ${v} = ${d} × ${v / d}, que não é primo`; } },
    { id: "par", nome: "se n² é par, então n é par", ini: 1, vale: (n) => (n * n) % 2 === 1 || n % 2 === 0, prova: "pela contrapositiva: se n é ímpar, n = 2k + 1 e n² = 2(2k² + 2k) + 1 é ímpar" },
    { id: "mersenne", nome: "se n é primo, então 2ⁿ − 1 é primo", ini: 1, vale: (n) => !O.primo(n) || n > 30 || O.primo(2 ** n - 1), por: (n) => { const v = 2 ** n - 1, d = menorFator(v); return `${n} é primo, mas 2^${n} − 1 = ${v} = ${d} × ${v / d}`; } },
    { id: "gemeos", nome: "se n e n + 2 são primos e n > 3, então n + 1 é múltiplo de 6", ini: 1, vale: (n) => !(n > 3 && O.primo(n) && O.primo(n + 2)) || (n + 1) % 6 === 0, prova: "n e n + 2 são ímpares, logo n + 1 é par; e dos três consecutivos n, n + 1, n + 2 um é múltiplo de 3, que só pode ser n + 1, pois os outros dois são primos maiores que 3" },
    { id: "dobro", nome: "todo ímpar n > 1 é primo ou é um primo mais o dobro de um quadrado", ini: 1, vale: (n) => { if (n % 2 === 0 || n === 1 || O.primo(n)) return true; for (let k = 1; 2 * k * k < n; k++) if (O.primo(n - 2 * k * k)) return true; return false; }, por: (n) => `${n} = ${menorFator(n)} × ${n / menorFator(n)} não é primo, e nenhum dos números ${n} − 2k² é primo` },
  ];
  O.contra = (id, N) => { const a = O.ALEG.find((x) => x.id === id) || O.ALEG[0]; for (let n = a.ini; n <= N; n++) if (!a.vale(n)) return n; return null; };

  /* nome: "Caçador de contraexemplos: testar não é provar" · matéria: Matemática · tema: DM01 */
  SIM.olContra = (el, F) => { let id = "trinomio", N = 30;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts escolha">${O.ALEG.map((a) => `<button class="bt peq" data-a="${a.id}" aria-pressed="${a.id === id}">${a.nome}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("N", "testar n de 1 até", 5, 6000, N, 300)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const a = O.ALEG.find((x) => x.id === id), c = O.contra(id, N); return { id, N, contra: c, testados: c === null ? N : c, sempre: !!a.prova }; };
    const poe = (o) => { ({ id, N } = { id, N, ...o }); if (!O.ALEG.some((x) => x.id === id)) id = "trinomio"; N = Math.max(5, Math.min(6000, Math.round(+N))); desenha(); };
    const desenha = () => { const a = O.ALEG.find((x) => x.id === id), e = est(), W = 560, x0 = 30, L = 500, fr = e.contra === null ? 1 : e.contra / N; q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = N; el.querySelectorAll("[data-a]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.a === id));
      let s = `<rect x="${x0}" y="24" width="${L}" height="22" rx="6" style="fill:var(--card2);stroke:var(--line)"/><rect x="${x0}" y="24" width="${(L * fr).toFixed(1)}" height="22" rx="6" style="fill:var(--ok);fill-opacity:.55"/>` + T(x0, 16, "n = 1", { f: 11, a: "start", c: "var(--ink2)" }) + T(x0 + L, 16, "n = " + N, { f: 11, a: "end", c: "var(--ink2)" });
      if (e.contra !== null) s += `<rect x="${(x0 + L * fr - 3).toFixed(1)}" y="20" width="6" height="30" rx="2" style="fill:var(--bad)"/>` + T(Math.max(x0 + 60, Math.min(x0 + L - 60, x0 + L * fr)), 66, "falha em n = " + e.contra, { f: 12, w: 700, c: "var(--bad)" });
      else s += T(W / 2, 66, "nenhuma falha de 1 a " + N, { f: 12, w: 700, c: "var(--ok)" });
      q("[data-v=pal]").innerHTML = svg(W, 76, s);
      q("[data-v=lt]").innerHTML = vis("valores testados", e.testados) + vis("contraexemplo", e.contra === null ? "nenhum" : "n = " + e.contra) + vis("a afirmação", e.contra !== null ? "é falsa" : a.prova ? "resistiu (e tem prova)" : "resistiu até aqui");
      q("[data-v=st]").innerHTML = e.contra !== null ? `A afirmação "${a.nome}" passou em ${e.contra - 1} ${e.contra - 1 === 1 ? "teste" : "testes"} seguidos e caiu no seguinte: ${a.por(e.contra)}. <b>Um contraexemplo basta para derrubar uma afirmação</b>, por mais testes que ela tenha passado antes.`
        : a.prova ? `Nenhum contraexemplo de 1 a ${N}. Isso, sozinho, <b>não prova nada</b>: o que garante a afirmação para todos os inteiros é a demonstração (${a.prova}).`
        : `Nenhum contraexemplo de 1 a ${N}. Parece verdade, mas <b>testar não é provar</b>: aumente o limite e veja se a afirmação continua de pé.`; };
    q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value })); el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => poe({ id: b.dataset.a })));
    SIM.olContra._ult = { poe, est }; desenha(); };

  /* propriedades de um inteiro positivo, para montar implicações "se P, então Q" */
  O.PROPS = [
    { id: "m6", nome: "múltiplo de 6", f: (n) => n % 6 === 0 }, { id: "m4", nome: "múltiplo de 4", f: (n) => n % 4 === 0 }, { id: "par", nome: "par", f: (n) => n % 2 === 0 }, { id: "m3", nome: "múltiplo de 3", f: (n) => n % 3 === 0 },
    { id: "quad", nome: "quadrado perfeito", f: (n) => Math.round(Math.sqrt(n)) ** 2 === n }, { id: "r01", nome: "resto 0 ou 1 por 4", f: (n) => n % 4 < 2 }, { id: "primo3", nome: "primo maior que 3", f: (n) => n > 3 && O.primo(n) }, { id: "v6", nome: "vizinho de múltiplo de 6", f: (n) => n % 6 === 1 || n % 6 === 5 },
  ];
  O.implica = (p, q, N) => { const P = O.PROPS.find((x) => x.id === p).f, Q = O.PROPS.find((x) => x.id === q).f, r = { pq: 0, pnq: 0, npq: 0, nn: 0, furaDireta: [], furaRec: [] };
    for (let n = 1; n <= N; n++) { const a = P(n), b = Q(n); if (a && b) r.pq++; else if (a) { r.pnq++; r.furaDireta.push(n); } else if (b) { r.npq++; r.furaRec.push(n); } else r.nn++; }
    r.direta = r.pnq === 0; r.contrapositiva = r.pnq === 0; r.reciproca = r.npq === 0; r.inversa = r.npq === 0; return r; };

  /* nome: "Afirmação, recíproca e contrapositiva: quem acompanha quem" · matéria: Matemática · tema: DM01 */
  SIM.olImplica = (el, F) => { let p = "m4", qq = "par", N = 60;
    const bts = (k, v) => O.PROPS.map((x) => `<button class="bt peq" data-${k}="${x.id}" aria-pressed="${x.id === v}">${x.nome}</button>`).join("");
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts escolha"><span style="font-size:13px;color:var(--ink2)">P: n é </span>${bts("p", p)}</div><div class="bts escolha" style="margin-top:8px"><span style="font-size:13px;color:var(--ink2)">Q: n é </span>${bts("q", qq)}</div><div class="bts" style="margin-top:8px">${sl("N", "números de 1 até", 12, 120, N, 220)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), nome = (id) => O.PROPS.find((x) => x.id === id).nome;
    const est = () => ({ p, q: qq, N, ...O.implica(p, qq, N) });
    const poe = (o) => { ({ p, q: qq, N } = { p, q: qq, N, ...o }); if (!O.PROPS.some((x) => x.id === p)) p = "m4"; if (!O.PROPS.some((x) => x.id === qq)) qq = "par"; N = Math.max(12, Math.min(120, Math.round(+N))); desenha(); };
    const desenha = () => { const e = est(), P = O.PROPS.find((x) => x.id === p).f, Q = O.PROPS.find((x) => x.id === qq).f, C = 20, c = 26, h = 22, x0 = 20, L = Math.ceil(N / C); q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = N;
      el.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.p === p)); el.querySelectorAll("[data-q]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.q === qq));
      let s = ""; for (let n = 1; n <= N; n++) { const i = Math.floor((n - 1) / C), j = (n - 1) % C, a = P(n), b = Q(n), cor = a && b ? "var(--ok)" : a ? "var(--bad)" : b ? "var(--warn)" : "var(--card2)";
        s += `<rect data-n="${n}" data-k="${a && b ? "pq" : a ? "pnq" : b ? "npq" : "nn"}" x="${x0 + j * c}" y="${6 + i * h}" width="${c - 2}" height="${h - 2}" rx="4" style="fill:${cor};fill-opacity:${a || b ? 0.6 : 1};stroke:var(--line)"/>` + T(x0 + j * c + c / 2 - 1, 6 + i * h + 14.5, n, { f: 10.5, w: 600 }); }
      const yl = 6 + L * h + 16; s += [["var(--ok)", "P e Q"], ["var(--bad)", "P sem Q (fura a afirmação)"], ["var(--warn)", "Q sem P (fura a recíproca)"]].map(([cor, t], k) => `<rect x="${x0 + [0, 90, 290][k]}" y="${yl - 10}" width="12" height="12" rx="3" style="fill:${cor};fill-opacity:.6"/>` + T(x0 + [0, 90, 290][k] + 18, yl, t, { f: 11.5, a: "start", c: "var(--ink2)" })).join("");
      q("[data-v=pal]").innerHTML = svg(560, yl + 10, s);
      const vf = (b) => (b ? "sem furo" : "furada"), lista = (v) => v.slice(0, 6).join(", ") + (v.length > 6 ? ", …" : "");
      q("[data-v=lt]").innerHTML = vis("se P, então Q", vf(e.direta)) + vis("contrapositiva: se não Q, então não P", vf(e.contrapositiva)) + vis("recíproca: se Q, então P", vf(e.reciproca)) + vis("inversa: se não P, então não Q", vf(e.inversa));
      q("[data-v=st]").innerHTML = `De 1 a ${N}: ${e.pq} ${e.pq === 1 ? "número tem" : "números têm"} P e Q, ${e.pnq} ${e.pnq === 1 ? "tem" : "têm"} P sem Q e ${e.npq} ${e.npq === 1 ? "tem" : "têm"} Q sem P. ` + (e.direta ? `Nenhum número é "${nome(p)}" sem ser "${nome(qq)}": a afirmação não tem furo neste trecho (isso é um teste, não uma demonstração). ` : `A afirmação "se n é ${nome(p)}, então n é ${nome(qq)}" é <b>falsa</b>: fura em ${lista(e.furaDireta)}. `) + (e.reciproca ? `A recíproca também passa sem furo. ` : `A recíproca fura em ${lista(e.furaRec)}. `) + `Repare: a contrapositiva sempre acompanha a afirmação (as duas são furadas pelos <b>mesmos</b> números, os vermelhos), e a inversa sempre acompanha a recíproca (os amarelos). Já afirmação e recíproca são independentes.`; };
    q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value })); el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => poe({ p: b.dataset.p }))); el.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => poe({ q: b.dataset.q })));
    SIM.olImplica._ult = { poe, est }; desenha(); };
  /* ---------- DM02: absurdo ---------- */
  /* para cada denominador q de 1 a Q: o inteiro p mais próximo de q·√n e a sobra d = p² − n·q² (zero só se √n = p/q) */
  O.sobras = (n, Q) => { const r = []; for (let q = 1; q <= Q; q++) { const m = n * q * q; let a = Math.floor(Math.sqrt(m)); while ((a + 1) * (a + 1) <= m) a++; while (a * a > m) a--; /* a = parte inteira de q·√n, acertada com inteiros */ const p = 4 * m <= (2 * a + 1) * (2 * a + 1) ? a : a + 1; r.push({ q, p, d: p * p - m }); } return r; };
  /* rede de pontos de coordenadas inteiras (0..nx, 0..ny) com um polígono por cima. pol = [[x, y], …]; o = { rot: [textos dos vértices], leg } */
  O.rede = (nx, ny, pol, D, o = {}) => { const W = 560, c = Math.min(34, 400 / nx, 180 / ny), x0 = (W - nx * c) / 2, H = ny * c + (o.leg ? 52 : 30), X = (x) => x0 + x * c, Y = (y) => 14 + (ny - y) * c; let s = "";
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(j).toFixed(1)}" r="2.2" style="fill:var(--ink3)"/>`;
    if (pol && pol.length) { s += `<polygon points="${pol.map(([x, y]) => X(x).toFixed(1) + "," + Y(y).toFixed(1)).join(" ")}" style="fill:var(--mod);fill-opacity:.18;stroke:var(--mod);stroke-width:2"/>`; pol.forEach(([x, y], i) => { s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" style="fill:var(--mod)"/>` + (o.rot && o.rot[i] ? T(X(x) + 9, Y(y) - 7, o.rot[i], { f: 12, w: 700, a: "start" }) : ""); }); }
    if (o.leg) s += T(W / 2, H - 10, o.leg, { f: 12, c: "var(--ink2)" });
    return svg(W, H, s, D); };
  O.PRIMOS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41];
  O.fatora = (n) => { const f = []; let d = 2; while (d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d += d === 2 ? 1 : 2; } if (n > 1) f.push(n); return f; };

  /* nome: "A fração que nunca chega: p² − n·q² para a raiz de n" · matéria: Matemática · tema: DM02 */
  SIM.olRaiz = (el, F) => { let n = 2, Q = 12;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "raiz de n, com n =", 2, 30, n, 150)}${sl("Q", "denominadores de 1 até", 1, 500, Q, 170)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const v = O.sobras(n, Q), zero = v.find((x) => x.d === 0) || null, menor = v.reduce((a, b) => (Math.abs(b.d) <= Math.abs(a.d) ? b : a)), perto = v.reduce((a, b) => (Math.abs(b.p / b.q - Math.sqrt(n)) < Math.abs(a.p / a.q - Math.sqrt(n)) ? b : a)); return { n, Q, zero, menor, perto, quadrado: Math.round(Math.sqrt(n)) ** 2 === n, lista: v }; };
    const poe = (o) => { ({ n, Q } = { n, Q, ...o }); n = Math.max(2, Math.min(30, Math.round(+n))); Q = Math.max(1, Math.min(500, Math.round(+Q))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-v=Q]").value = String(Q); q("[data-r=Q]").textContent = Q;
      const m = e.lista.slice(0, 12), w = 38, x0 = (560 - m.length * w) / 2; let s = T(x0 - 6, 22, "q", { f: 11, a: "end", c: "var(--ink2)" }) + T(x0 - 6, 48, "p", { f: 11, a: "end", c: "var(--ink2)" }) + T(x0 - 6, 76, "sobra", { f: 11, a: "end", c: "var(--ink2)" });
      m.forEach((x, i) => { s += `<rect x="${x0 + i * w + 2}" y="60" width="${w - 4}" height="24" rx="5" style="fill:${x.d === 0 ? "var(--ok)" : "var(--card2)"};fill-opacity:${x.d === 0 ? 0.6 : 1};stroke:var(--line)"/>` + T(x0 + i * w + w / 2, 22, x.q, { f: 12, c: "var(--ink2)" }) + T(x0 + i * w + w / 2, 48, x.p, { f: 12 }) + T(x0 + i * w + w / 2, 77, String(x.d).replace("-", "−"), { f: 12, w: 700, c: x.d === 0 ? "var(--ink)" : "var(--mod)" }); });
      q("[data-v=pal]").innerHTML = svg(560, 92, s);
      q("[data-v=lt]").innerHTML = vis("fração mais próxima", `${e.perto.p}/${e.perto.q}`) + vis("(p/q)²", ((e.perto.p / e.perto.q) ** 2).toFixed(8).replace(".", ",")) + vis("menor sobra |p² − n·q²|", Math.abs(e.menor.d)) + vis("sobra zero?", e.zero ? `sim: ${e.zero.p}/${e.zero.q}` : "nunca");
      q("[data-v=st]").innerHTML = e.zero ? `${n} é um quadrado perfeito: a sobra p² − ${n}·q² zera logo em ${e.zero.p}/${e.zero.q}, e a raiz é o inteiro ${e.zero.p / e.zero.q}.`
        : `Para cada denominador q de 1 a ${Q}, o site pegou o inteiro p mais próximo de q·√${n} e calculou a sobra p² − ${n}·q². Se alguma fração p/q fosse igual a √${n}, a sobra seria <b>zero</b>. Ela chega a ${Math.abs(e.menor.d)} (em ${e.menor.p}/${e.menor.q}), mas nunca a zero. A busca só cobre os denominadores testados; quem garante que a sobra não zera para <b>nenhum</b> denominador é a demonstração por absurdo.`; };
    ["n", "Q"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olRaiz._ult = { poe, est }; desenha(); };

  /* nome: "O produto dos primos mais um: sempre aparece primo novo" · matéria: Matemática · tema: DM02 */
  SIM.olEuclides = (el, F) => { let k = 4;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("k", "usar os primeiros k primos, k =", 1, 13, k, 220)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const lista = O.PRIMOS.slice(0, k), N = lista.reduce((a, b) => a * b, 1) + 1, fat = O.fatora(N); return { k, lista, N, fat, primo: fat.length === 1, novos: fat.filter((p) => !lista.includes(p)), restos: lista.map((p) => N % p) }; };
    const poe = (o) => { ({ k } = { k, ...o }); k = Math.max(1, Math.min(13, Math.round(+k))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=k]").value = String(k); q("[data-r=k]").textContent = k;
      q("[data-v=pal]").innerHTML = Z.fichas(e.lista, null, { larg: 34 });
      q("[data-v=lt]").innerHTML = vis("N = produto + 1", e.N.toLocaleString("pt-BR")) + vis("N é primo?", e.primo ? "sim" : "não") + vis("fatores primos de N", e.fat.map((p) => p.toLocaleString("pt-BR")).join(" × ")) + vis("resto de N por cada primo da lista", [...new Set(e.restos)].join(", "));
      q("[data-v=st]").innerHTML = `N deixa resto 1 na divisão por cada primo da lista; logo nenhum deles divide N. ` + (e.primo ? `Aqui o próprio N é primo, e não está na lista.` : `Aqui N <b>não</b> é primo (cuidado: o argumento não diz que N é primo!), mas os seus fatores primos, ${e.fat.map((p) => p.toLocaleString("pt-BR")).join(" e ")}, estão todos fora da lista.`) + ` De um jeito ou de outro, apareceu primo novo: nenhuma lista finita contém todos os primos.`; };
    q("[data-v=k]").addEventListener("input", (ev) => poe({ k: ev.target.value }));
    SIM.olEuclides._ult = { poe, est }; desenha(); };
  /* ---------- DM03: indução ---------- */
  /* cobre o tabuleiro 2ⁿ × 2ⁿ, menos a casa (fi, fj), com triminós em L. Devolve a grade com o número da peça em cada casa (0 na casa que falta) */
  O.triminos = (n, fi, fj) => { const N = 2 ** n, g = Array.from({ length: N }, () => Array(N).fill(-1)); let id = 0; g[fi][fj] = 0;
    const rec = (t, l, sz, hi, hj) => { if (sz === 1) return; const h = sz / 2, me = ++id, qs = [[t, l, t + h - 1, l + h - 1], [t, l + h, t + h - 1, l + h], [t + h, l, t + h, l + h - 1], [t + h, l + h, t + h, l + h]];
      qs.forEach(([qt, ql, ci, cj]) => { const dentro = hi >= qt && hi < qt + h && hj >= ql && hj < ql + h; if (dentro) rec(qt, ql, h, hi, hj); else { g[ci][cj] = me; rec(qt, ql, h, ci, cj); } }); };
    rec(0, 0, N, fi, fj); return g; };
  O.selos = (a, b, n) => { for (let y = 0; b * y <= n; y++) if ((n - b * y) % a === 0) return [(n - b * y) / a, y]; return null; };

  /* nome: "Triminós em L: o tabuleiro 2ⁿ × 2ⁿ sem uma casa" · matéria: Matemática · tema: DM03 */
  SIM.olTrimino = (el, F) => { let n = 3, fi = 2, fj = 5;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "n (lado 2ⁿ) =", 1, 5, n, 110)}${sl("i", "linha da casa que falta", 1, 32, fi + 1, 130)}${sl("j", "coluna", 1, 32, fj + 1, 130)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const N = 2 ** n, g = O.triminos(n, fi, fj); return { n, lado: N, falta: [fi, fj], pecas: (N * N - 1) / 3, grade: g }; };
    const poe = (o) => { if (o.i !== undefined) o.fi = o.i - 1; if (o.j !== undefined) o.fj = o.j - 1; ({ n, fi, fj } = { n, fi, fj, ...o }); n = Math.max(1, Math.min(5, Math.round(+n))); const N = 2 ** n; fi = Math.max(0, Math.min(N - 1, Math.round(+fi))); fj = Math.max(0, Math.min(N - 1, Math.round(+fj))); desenha(); };
    const CS = ["var(--mod)", "var(--ok)", "var(--warn)", "var(--mC)", "var(--mK3)", "var(--mK5)"];
    const desenha = () => { const e = est(), N = e.lado, g = e.grade, c = Math.min(40, 288 / N), x0 = (560 - N * c) / 2, y0 = 6; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; [["i", fi], ["j", fj]].forEach(([k, v]) => { const sld = q(`[data-v=${k}]`); sld.max = N; sld.value = String(v + 1); q(`[data-r=${k}]`).textContent = v + 1; });
      let s = ""; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) s += `<rect data-c="${i},${j}" x="${(x0 + j * c).toFixed(2)}" y="${(y0 + i * c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" style="fill:${g[i][j] === 0 ? "var(--ink)" : CS[(g[i][j] * 7 + (g[i][j] >> 2)) % CS.length]};fill-opacity:${g[i][j] === 0 ? 0.9 : 0.5};cursor:pointer"/>`;
      /* contorno das peças: risco onde a casa vizinha é de outra peça */
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if (j + 1 < N && g[i][j] !== g[i][j + 1]) s += `<line x1="${(x0 + (j + 1) * c).toFixed(2)}" y1="${(y0 + i * c).toFixed(2)}" x2="${(x0 + (j + 1) * c).toFixed(2)}" y2="${(y0 + (i + 1) * c).toFixed(2)}" style="stroke:var(--bg);stroke-width:2"/>`; if (i + 1 < N && g[i][j] !== g[i + 1][j]) s += `<line x1="${(x0 + j * c).toFixed(2)}" y1="${(y0 + (i + 1) * c).toFixed(2)}" x2="${(x0 + (j + 1) * c).toFixed(2)}" y2="${(y0 + (i + 1) * c).toFixed(2)}" style="stroke:var(--bg);stroke-width:2"/>`; }
      s += `<rect x="${x0}" y="${y0}" width="${N * c}" height="${N * c}" style="fill:none;stroke:var(--line2);stroke-width:1.5"/>` + (n > 1 ? `<line x1="${x0 + (N * c) / 2}" y1="${y0}" x2="${x0 + (N * c) / 2}" y2="${y0 + N * c}" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:5 4"/><line x1="${x0}" y1="${y0 + (N * c) / 2}" x2="${x0 + N * c}" y2="${y0 + (N * c) / 2}" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:5 4"/>` : "");
      q("[data-v=pal]").innerHTML = svg(560, y0 + N * c + 8, s);
      q("[data-v=pal]").querySelectorAll("[data-c]").forEach((r) => r.addEventListener("click", () => { const [i, j] = r.dataset.c.split(",").map(Number); poe({ fi: i, fj: j }); }));
      q("[data-v=lt]").innerHTML = vis("tabuleiro", `${N} × ${N}`) + vis("casas a cobrir", N * N - 1) + vis("triminós usados", e.pecas) + vis("casa que falta", `linha ${fi + 1}, coluna ${fj + 1}`);
      q("[data-v=st]").innerHTML = n === 1 ? `Base: num tabuleiro 2 × 2 sem uma casa, as três casas restantes formam exatamente um triminó em L.` : `Passo: corte o tabuleiro ${N} × ${N} nos quatro quadrantes (linhas tracejadas). Um deles tem a casa que falta. Um triminó posto bem no centro tira uma casa de cada um dos outros três. Agora os quatro quadrantes são tabuleiros ${N / 2} × ${N / 2} <b>sem uma casa</b>, e a hipótese de indução cobre cada um. Clique numa casa para mudar a que falta: o método funciona para qualquer uma.`; };
    ["n", "i", "j"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: +ev.target.value })));
    SIM.olTrimino._ult = { poe, est }; desenha(); };

  O.PARES_SELO = [[3, 5], [4, 7], [5, 8], [3, 7], [5, 6]];
  /* nome: "Selos de dois valores: a indução forte em ação" · matéria: Matemática · tema: DM03 */
  SIM.olSelos = (el, F) => { let a = 3, b = 5, n = 23;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts escolha">${O.PARES_SELO.map(([x, y]) => `<button class="bt peq" data-s="${x},${y}" aria-pressed="${x === a && y === b}">selos de ${x} e ${y}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("n", "valor n =", 1, 60, n, 300)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const M = a * b - a - b, r = O.selos(a, b, n), imp = []; for (let k = 1; k <= 60; k++) if (!O.selos(a, b, k)) imp.push(k); const cadeia = []; if (r) { let k = n; cadeia.push(k); while (k - a > M) { k -= a; cadeia.push(k); } } return { a, b, n, pode: !!r, x: r ? r[0] : null, y: r ? r[1] : null, maior: M, impossiveis: imp, cadeia, bases: Array.from({ length: a }, (_, i) => M + 1 + i) }; };
    const poe = (o) => { ({ a, b, n } = { a, b, n, ...o }); if (!O.PARES_SELO.some(([x, y]) => x === a && y === b)) { a = 3; b = 5; } n = Math.max(1, Math.min(60, Math.round(+n))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; el.querySelectorAll("[data-s]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.s === a + "," + b));
      const C = 20, c = 26, h = 22, x0 = 20; let s = ""; for (let k = 1; k <= 60; k++) { const i = Math.floor((k - 1) / C), j = (k - 1) % C, pode = !e.impossiveis.includes(k), base = e.bases.includes(k), cad = e.cadeia.includes(k);
        s += `<rect data-k="${k}" data-p="${pode ? 1 : 0}" x="${x0 + j * c}" y="${6 + i * h}" width="${c - 2}" height="${h - 2}" rx="4" style="fill:${!pode ? "var(--bad)" : base ? "var(--warn)" : "var(--ok)"};fill-opacity:${cad ? 0.85 : 0.35};stroke:${k === n ? "var(--ink)" : "var(--line)"};stroke-width:${k === n ? 2 : 1}"/>` + T(x0 + j * c + c / 2 - 1, 6 + i * h + 14.5, k, { f: 10.5, w: 600 }); }
      s += [["var(--bad)", "impossível"], ["var(--warn)", "bases da indução"], ["var(--ok)", "possível"]].map(([cor, t], k) => `<rect x="${x0 + k * 150}" y="${80}" width="12" height="12" rx="3" style="fill:${cor};fill-opacity:.6"/>` + T(x0 + k * 150 + 18, 90, t, { f: 11.5, a: "start", c: "var(--ink2)" })).join("");
      q("[data-v=pal]").innerHTML = svg(560, 100, s);
      q("[data-v=lt]").innerHTML = vis(`${n} com selos de ${a} e ${b}`, e.pode ? `${e.x} × ${a} + ${e.y} × ${b}` : "impossível") + vis("maior valor impossível", e.maior) + vis("quantos impossíveis", e.impossiveis.length) + vis("bases da indução", e.bases.join(", "));
      q("[data-v=st]").innerHTML = !e.pode ? `${n} não pode ser formado com selos de ${a} e ${b} (teste todas as quantidades do selo de ${b}: nenhuma deixa um múltiplo de ${a}). O maior valor impossível é ${e.maior}.`
        : n > e.maior + a ? `Indução forte: para formar ${n}, tire um selo de ${a} e use o que já se sabe para ${n - a}. A descida ${e.cadeia.join(" → ")} termina numa das <b>${a} bases</b> (${e.bases.join(", ")}), que são conferidas uma a uma. É por isso que são precisas ${a} bases seguidas: o passo volta ${a} casas.`
        : n > e.maior ? `${n} é uma das ${a} bases da indução (${e.bases.join(", ")}): confere-se na mão, ${n} = ${e.x} × ${a} + ${e.y} × ${b}. A partir delas, somando selos de ${a}, chega-se a todo valor maior.` : `${n} pode ser formado (${e.x} × ${a} + ${e.y} × ${b}), mas está abaixo do maior impossível, ${e.maior}: nessa região os valores possíveis e impossíveis se misturam, e a indução ainda não começou.`; };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value })); el.querySelectorAll("[data-s]").forEach((x) => x.addEventListener("click", () => { const [u, v] = x.dataset.s.split(",").map(Number); poe({ a: u, b: v }); }));
    SIM.olSelos._ult = { poe, est }; desenha(); };
  /* ---------- DM04: contagem dupla ---------- */
  /* tabela L × C de zeros e uns sorteada (semente fixa → mesma tabela) */
  O.tabela01 = (L, C, dens, sem) => { const g = Z.gera(sem * 7919 + L * 31 + C), m = []; for (let i = 0; i < L; i++) { m.push([]); for (let j = 0; j < C; j++) m[i].push(g() * 100 < dens ? 1 : 0); } return m; };
  /* m apertos de mão sorteados entre n pessoas: lista de pares [i, j], sem repetir */
  O.apertos = (n, m, sem) => { const g = Z.gera(sem * 104729 + n), ps = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) ps.push([i, j]); for (let k = ps.length - 1; k > 0; k--) { const r = Math.floor(g() * (k + 1)); [ps[k], ps[r]] = [ps[r], ps[k]]; } return ps.slice(0, Math.max(0, Math.min(m, ps.length))); };

  /* nome: "Alunos e clubes: somar por linhas ou por colunas" · matéria: Matemática · tema: DM04 */
  SIM.olIncid = (el, F) => { let L = 5, C = 6, dens = 45, sem = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("L", "alunos", 2, 8, L, 110)}${sl("C", "clubes", 2, 10, C, 110)}${sl("dens", "chance de marca (%)", 10, 90, dens, 120)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="novo">sortear outra tabela</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const m = O.tabela01(L, C, dens, sem), somaL = m.map((l) => l.reduce((a, b) => a + b, 0)), somaC = Array.from({ length: C }, (_, j) => m.reduce((a, l) => a + l[j], 0)); return { L, C, dens, sem, mat: m, somaL, somaC, totalL: somaL.reduce((a, b) => a + b, 0), totalC: somaC.reduce((a, b) => a + b, 0) }; };
    const poe = (o) => { ({ L, C, dens, sem } = { L, C, dens, sem, ...o }); L = Math.max(2, Math.min(8, Math.round(+L))); C = Math.max(2, Math.min(10, Math.round(+C))); dens = Math.max(10, Math.min(90, Math.round(+dens))); sem = Math.max(1, Math.round(+sem) || 1); desenha(); };
    const desenha = () => { const e = est(), c = 30, x0 = (560 - (C + 1) * c) / 2 + 20, y0 = 26; [["L", L], ["C", C], ["dens", dens]].forEach(([k, v]) => { q(`[data-v=${k}]`).value = String(v); q(`[data-r=${k}]`).textContent = v; });
      let s = ""; for (let j = 0; j < C; j++) s += T(x0 + (j + 0.5) * c, 16, "C" + (j + 1), { f: 10.5, c: "var(--ink2)" });
      for (let i = 0; i < L; i++) { s += T(x0 - 8, y0 + (i + 0.5) * c + 4, "A" + (i + 1), { f: 10.5, c: "var(--ink2)", a: "end" }); for (let j = 0; j < C; j++) s += `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c}" height="${c}" style="fill:var(--card2);stroke:var(--line2)"/>` + (e.mat[i][j] ? `<circle data-m="1" cx="${x0 + (j + 0.5) * c}" cy="${y0 + (i + 0.5) * c}" r="7" style="fill:var(--mod)"/>` : ""); s += T(x0 + C * c + 18, y0 + (i + 0.5) * c + 4.5, e.somaL[i], { f: 13, w: 700, c: "var(--ok)" }); }
      for (let j = 0; j < C; j++) s += T(x0 + (j + 0.5) * c, y0 + L * c + 19, e.somaC[j], { f: 13, w: 700, c: "var(--warn)" });
      q("[data-v=pal]").innerHTML = svg(560, y0 + L * c + 30, s);
      q("[data-v=lt]").innerHTML = vis("soma das linhas (por aluno)", e.somaL.join(" + ") + " = " + e.totalL) + vis("soma das colunas (por clube)", e.somaC.join(" + ") + " = " + e.totalC);
      q("[data-v=st]").innerHTML = `Cada bolinha é uma inscrição: um par (aluno, clube). Contando <b>por aluno</b> (verde, à direita) dá ${e.totalL}; contando <b>por clube</b> (amarelo, embaixo) dá ${e.totalC}. Tem de dar o mesmo, porque é a mesma coleção de bolinhas contada em duas ordens. Toda contagem dupla é isto: achar a "tabela" escondida no problema e somá-la dos dois jeitos.`; };
    ["L", "C", "dens"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value }))); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1 }));
    SIM.olIncid._ult = { poe, est, semente: (n) => poe({ sem: n }) }; desenha(); };

  /* nome: "Apertos de mão: a soma dos graus é o dobro dos apertos" · matéria: Matemática · tema: DM04 */
  SIM.olApertos = (el, F) => { let n = 7, m = 9, sem = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "pessoas", 3, 12, n, 130)}${sl("m", "apertos de mão", 0, 66, m, 180)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="novo">sortear outros apertos</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const max = (n * (n - 1)) / 2, mm = Math.min(m, max), ar = O.apertos(n, mm, sem), graus = Array(n).fill(0); ar.forEach(([i, j]) => { graus[i]++; graus[j]++; }); return { n, m: mm, sem, arestas: ar, graus, soma: graus.reduce((a, b) => a + b, 0), impares: graus.filter((g) => g % 2).length }; };
    const poe = (o) => { ({ n, m, sem } = { n, m, sem, ...o }); n = Math.max(3, Math.min(12, Math.round(+n))); m = Math.max(0, Math.min((n * (n - 1)) / 2, Math.round(+m))); sem = Math.max(1, Math.round(+sem) || 1); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; const sm = q("[data-v=m]"); sm.max = (n * (n - 1)) / 2; sm.value = String(e.m); q("[data-r=m]").textContent = e.m;
      q("[data-v=pal]").innerHTML = O.grafo(O.roda(n, (k) => e.graus[k]).map((v, k) => v.concat([e.graus[k] % 2 ? "var(--warn)" : "var(--card2)"])), e.arestas, null, { h: 250, r: 14, leg: "o número em cada pessoa é quantas mãos ela apertou; em amarelo, as de número ímpar" });
      q("[data-v=lt]").innerHTML = vis("apertos", e.m) + vis("soma dos números das pessoas", e.graus.join(" + ") + " = " + e.soma) + vis("pessoas com número ímpar", e.impares);
      q("[data-v=st]").innerHTML = `Cada aperto de mão é contado duas vezes na soma, uma por cada pessoa que participa dele: por isso a soma (${e.soma}) é o dobro do número de apertos (${e.m}). Uma soma par não pode ter uma quantidade ímpar de parcelas ímpares: há ${e.impares} ${e.impares === 1 ? "pessoa" : "pessoas"} com número ímpar, e esse número é sempre <b>par</b>. Sorteie de novo e tente achar uma festa em que ele seja ímpar.`; };
    ["n", "m"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value }))); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1 }));
    SIM.olApertos._ult = { poe, est, semente: (k) => poe({ sem: k }) }; desenha(); };
  /* ---------- DM05: casa dos pombos ---------- */
  /* distribui n pombos em k casas: modo "sorte" (semente) ou "espalha" (o mais parelho possível) */
  O.pombos = (n, k, modo, sem) => { const c = Array(k).fill(0); if (modo === "espalha") for (let i = 0; i < n; i++) c[i % k]++; else { const g = Z.gera(sem * 6151 + n * 13 + k); for (let i = 0; i < n; i++) c[Math.floor(g() * k)]++; } return c; };
  O.sorteiaInts = (q, sem, max) => { const g = Z.gera(sem * 3571 + q), v = []; while (v.length < q) { const x = 1 + Math.floor(g() * (max || 99)); if (!v.includes(x)) v.push(x); } return v; };

  /* nome: "Pombos e casas: a casa mais cheia" · matéria: Matemática · tema: DM05 */
  SIM.olPombos = (el, F) => { let n = 14, k = 4, modo = "espalha", sem = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "pombos", 1, 60, n, 200)}${sl("k", "casas", 1, 12, k, 130)}</div><div class="bts escolha" style="margin-top:8px"><button class="bt peq" data-m="espalha" aria-pressed="true">espalhar o máximo possível</button><button class="bt peq" data-m="sorte" aria-pressed="false">soltar ao acaso</button><button class="bt peq" data-b="novo">sortear de novo</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const casas = O.pombos(n, k, modo, sem); return { n, k, modo, sem, casas, max: Math.max(...casas), teto: Math.ceil(n / k) }; };
    const poe = (o) => { ({ n, k, modo, sem } = { n, k, modo, sem, ...o }); n = Math.max(1, Math.min(60, Math.round(+n))); k = Math.max(1, Math.min(12, Math.round(+k))); if (modo !== "sorte") modo = "espalha"; sem = Math.max(1, Math.round(+sem) || 1); desenha(); };
    const desenha = () => { const e = est(), w = Math.min(60, 520 / k), x0 = (560 - k * w) / 2, alt = Math.max(e.max, e.teto, 3), h = Math.min(16, 150 / alt), H = alt * h + 36; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-v=k]").value = String(k); q("[data-r=k]").textContent = k; el.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === modo));
      let s = ""; e.casas.forEach((c, i) => { s += `<rect x="${x0 + i * w + 3}" y="6" width="${w - 6}" height="${alt * h + 6}" rx="6" style="fill:var(--card2);stroke:${c === e.max ? "var(--warn)" : "var(--line)"};stroke-width:${c === e.max ? 2 : 1}"/>`; for (let j = 0; j < c; j++) s += `<circle data-p="1" cx="${x0 + (i + 0.5) * w}" cy="${6 + alt * h + 3 - (j + 0.5) * h}" r="${Math.min(6, h / 2 - 1)}" style="fill:${j >= e.teto - 1 && c >= e.teto ? "var(--warn)" : "var(--mod)"}"/>`; s += T(x0 + (i + 0.5) * w, H - 6, c, { f: 12, w: 700, c: c === e.max ? "var(--warn)" : "var(--ink2)" }); });
      s += `<line x1="${x0}" y1="${6 + alt * h + 3 - e.teto * h + h}" x2="${x0 + k * w}" y2="${6 + alt * h + 3 - e.teto * h + h}" style="stroke:var(--warn);stroke-width:1;stroke-dasharray:4 4"/>`;
      q("[data-v=pal]").innerHTML = svg(560, H, s);
      q("[data-v=lt]").innerHTML = vis("pombos ÷ casas", `${n} ÷ ${k} = ${(n / k).toFixed(2).replace(".", ",")}`) + vis("garantido em alguma casa", "pelo menos " + e.teto) + vis("casa mais cheia agora", e.max);
      q("[data-v=st]").innerHTML = (modo === "espalha" ? `Espalhando o máximo possível, a casa mais cheia fica com ${e.max}: não dá para fazer melhor. ` : `Soltos ao acaso, a casa mais cheia ficou com ${e.max}. `) + `Se toda casa tivesse no máximo ${e.teto - 1} ${e.teto - 1 === 1 ? "pombo" : "pombos"}, caberiam no máximo ${k} × ${e.teto - 1} = ${k * (e.teto - 1)}, menos que ${n}. Por isso <b>alguma casa tem pelo menos ${e.teto}</b> (o teto de ${n}/${k}), em qualquer distribuição. A linha tracejada marca esse nível; o princípio não diz <b>qual</b> casa, só que ela existe.`; };
    ["n", "k"].forEach((x) => q(`[data-v=${x}]`).addEventListener("input", (ev) => poe({ [x]: ev.target.value }))); el.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => poe({ modo: b.dataset.m }))); q("[data-b=novo]").addEventListener("click", () => poe({ modo: "sorte", sem: sem + 1 }));
    SIM.olPombos._ult = { poe, est, semente: (x) => poe({ sem: x }) }; desenha(); };

  /* nome: "Restos como casas: dois números com diferença múltipla de m" · matéria: Matemática · tema: DM05 */
  SIM.olRestos = (el, F) => { let m = 7, qt = 8, sem = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("m", "módulo m", 2, 12, m, 150)}${sl("qt", "quantos números sortear", 2, 13, qt, 150)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="novo">sortear outros números</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const nums = O.sorteiaInts(qt, sem, 99), casas = Array.from({ length: m }, () => []); nums.forEach((x) => casas[x % m].push(x)); const cheia = casas.find((c) => c.length >= 2) || null; return { m, qt, sem, nums, casas, par: cheia ? [cheia[0], cheia[1]] : null, garantido: qt > m }; };
    const poe = (o) => { ({ m, qt, sem } = { m, qt, sem, ...o }); m = Math.max(2, Math.min(12, Math.round(+m))); qt = Math.max(2, Math.min(13, Math.round(+qt))); sem = Math.max(1, Math.round(+sem) || 1); desenha(); };
    const desenha = () => { const e = est(), w = Math.min(60, 520 / m), x0 = (560 - m * w) / 2, alt = Math.max(3, ...e.casas.map((c) => c.length)), h = 22, H = alt * h + 44; q("[data-v=m]").value = String(m); q("[data-r=m]").textContent = m; q("[data-v=qt]").value = String(qt); q("[data-r=qt]").textContent = qt;
      let s = ""; e.casas.forEach((c, i) => { const ch = e.par && c.includes(e.par[0]); s += `<rect x="${x0 + i * w + 3}" y="6" width="${w - 6}" height="${alt * h + 6}" rx="6" style="fill:var(--card2);stroke:${ch ? "var(--warn)" : "var(--line)"};stroke-width:${ch ? 2 : 1}"/>` + T(x0 + (i + 0.5) * w, H - 10, "resto " + i, { f: w < 50 ? 9.5 : 11, c: "var(--ink2)" }); c.forEach((x, j) => { s += T(x0 + (i + 0.5) * w, 6 + alt * h - j * h, x, { f: 13, w: 700, c: ch && j < 2 ? "var(--warn)" : "var(--ink)" }); }); });
      q("[data-v=pal]").innerHTML = svg(560, H, s);
      q("[data-v=lt]").innerHTML = vis("números sorteados", e.nums.join(", ")) + vis("mesma casa", e.par ? `${e.par[0]} e ${e.par[1]}` : "ninguém") + vis("diferença", e.par ? `${Math.abs(e.par[0] - e.par[1])} = ${m} × ${Math.abs(e.par[0] - e.par[1]) / m}` : "—");
      q("[data-v=st]").innerHTML = e.garantido ? `São ${qt} números e só ${m} restos possíveis na divisão por ${m}: dois números caem <b>com certeza</b> na mesma casa. Aqui, ${e.par[0]} e ${e.par[1]} deixam o mesmo resto, e a diferença deles, ${Math.abs(e.par[0] - e.par[1])}, é múltipla de ${m}.` : `Com ${qt} números e ${m} casas, o princípio <b>não garante</b> nada (seria preciso sortear pelo menos ${m + 1}). ` + (e.par ? `Desta vez houve coincidência (${e.par[0]} e ${e.par[1]}), mas por sorte.` : `Desta vez cada número ficou sozinho na sua casa.`); };
    ["m", "qt"].forEach((x) => q(`[data-v=${x}]`).addEventListener("input", (ev) => poe({ [x]: ev.target.value }))); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1 }));
    SIM.olRestos._ult = { poe, est, semente: (x) => poe({ sem: x }) }; desenha(); };
  /* ---------- DM06: princípio extremal ---------- */
  /* torneio sorteado: w[i][j] = true se i venceu j */
  O.torneio = (n, sem) => { const g = Z.gera(sem * 4801 + n * 7), w = Array.from({ length: n }, () => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (g() < 0.5) w[i][j] = true; else w[j][i] = true; } return w; };
  /* para o jogador r: via[j] = -1 (ele mesmo), -2 (venceu direto), k (venceu k, que venceu j) ou null (não alcança em até dois passos) */
  O.alcanca = (w, r) => w.map((_, j) => { if (j === r) return -1; if (w[r][j]) return -2; const k = w.findIndex((_, t) => w[r][t] && w[t][j]); return k < 0 ? null : k; });
  const cruzam = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
  O.cruzam = cruzam;
  O.pontosRB = (n, sem) => { const g = Z.gera(sem * 9173 + n * 31), P = []; while (P.length < 2 * n) { const q = [6 + g() * 88, 6 + g() * 88]; if (P.every((t) => Math.hypot(t[0] - q[0], t[1] - q[1]) > 9)) P.push(q); } return { R: P.slice(0, n), B: P.slice(n) }; };

  /* nome: "Torneio: quem mais venceu alcança todos em até dois passos" · matéria: Matemática · tema: DM06 */
  SIM.olRei = (el, F) => { let n = 6, sem = 1, foco = null;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "jogadores", 3, 9, n, 150)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="novo">sortear outro torneio</button><button class="bt peq" data-b="camp">olhar o campeão</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const w = O.torneio(n, sem), wins = w.map((l) => l.filter(Boolean).length), mx = Math.max(...wins), camp = wins.indexOf(mx), r = foco === null ? camp : foco, via = O.alcanca(w, r), reis = w.map((_, i) => i).filter((i) => O.alcanca(w, i).every((v) => v !== null)); return { n, sem, w, wins, camp, foco: r, via, reis, alcancaTodos: via.every((v) => v !== null) }; };
    const poe = (o) => { ({ n, sem, foco } = { n, sem, foco, ...o }); n = Math.max(3, Math.min(9, Math.round(+n))); sem = Math.max(1, Math.round(+sem) || 1); if (foco !== null) { foco = Math.round(+foco); if (!(foco >= 0 && foco < n)) foco = null; } desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 300, cx = W / 2, cy = H / 2, rr = 118, L = "ABCDEFGHI", pos = (i) => [cx + rr * Math.sin(2 * Math.PI * i / n), cy - rr * Math.cos(2 * Math.PI * i / n)]; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = `<defs><marker id="olseta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:context-stroke"/></marker></defs>`;
      const seta = (i, j, cor, lw, op) => { const a = pos(i), b = pos(j), d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return `<line data-a="${i}-${j}" x1="${a[0] + u[0] * 17}" y1="${a[1] + u[1] * 17}" x2="${b[0] - u[0] * 19}" y2="${b[1] - u[1] * 19}" marker-end="url(#olseta)" style="stroke:${cor};stroke-width:${lw};opacity:${op}"/>`; };
      const forte = new Set(); e.via.forEach((v, j) => { if (v === -2) forte.add(e.foco + "-" + j); else if (v !== null && v >= 0) forte.add(v + "-" + j + "*"); });
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (e.w[i][j]) { const k = i + "-" + j; if (forte.has(k)) s += seta(i, j, "var(--mod)", 2.2, 1); else if (forte.has(k + "*")) s += seta(i, j, "var(--warn)", 2.2, 1); else s += seta(i, j, "var(--ink2)", 0.8, 0.28); }
      for (let i = 0; i < n; i++) { const [x, y] = pos(i), v = e.via[i]; s += `<g data-j="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" style="fill:var(--card2);stroke:${i === e.foco ? "var(--ok)" : v === -2 ? "var(--mod)" : v === null ? "var(--bad)" : "var(--warn)"};stroke-width:${i === e.foco ? 3 : 2}"/>` + T(x, y - 1, L[i], { f: 13, w: 700 }) + T(x, y + 11, e.wins[i] + "v", { f: 8.5, c: "var(--ink2)" }) + `</g>`; }
      q("[data-v=pal]").innerHTML = svg(W, H, s); q("[data-v=pal]").querySelectorAll("[data-j]").forEach((g) => g.addEventListener("click", () => poe({ foco: +g.dataset.j })));
      const dir = e.via.filter((v) => v === -2).length, ind = e.via.filter((v) => v !== null && v >= 0).length, fora = e.via.filter((v) => v === null).length, ehCamp = e.wins[e.foco] === e.wins[e.camp];
      q("[data-v=lt]").innerHTML = vis("jogador em foco", `${L[e.foco]} (${e.wins[e.foco]} ${e.wins[e.foco] === 1 ? "vitória" : "vitórias"})`) + vis("venceu direto", dir) + vis("por um intermediário", ind) + vis("não alcança", fora);
      q("[data-v=st]").innerHTML = (ehCamp ? `<b>${L[e.foco]}</b> tem o maior número de vitórias do torneio (${e.wins[e.foco]}). Azul: quem ele venceu. Amarelo: quem o venceu, mas perdeu para alguém que ele venceu. <b>Ninguém fica de fora</b>: se alguém vencesse ${L[e.foco]} e também todos os que ${L[e.foco]} venceu, teria mais vitórias que ele. ` : `<b>${L[e.foco]}</b> não é o que mais venceu. ` + (fora ? `Ele não alcança ${fora} ${fora === 1 ? "jogador" : "jogadores"} (contorno vermelho) nem com um intermediário: a garantia vale para o campeão, não para qualquer um. ` : `Mesmo assim alcança todos em até dois passos: o teorema garante isso para o campeão, mas não proíbe que outros também consigam. `)) + `Clique num jogador para pôr o foco nele. Jogadores que alcançam todos neste torneio: ${e.reis.map((i) => L[i]).join(", ")}.`; };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value, foco: null })); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1, foco: null })); q("[data-b=camp]").addEventListener("click", () => poe({ foco: null }));
    SIM.olRei._ult = { poe, est, semente: (x) => poe({ sem: x, foco: null }) }; desenha(); };

  /* nome: "Segmentos que se cruzam: cada troca encurta o total" · matéria: Matemática · tema: DM06 */
  SIM.olCruza = (el, F) => { let n = 5, sem = 1, par = null, passos = 0, hist = [];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "pares de pontos", 2, 7, n, 150)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="passo">desfazer um cruzamento</button><button class="bt peq" data-b="zera">recomeçar</button><button class="bt peq" data-b="novo">sortear outros pontos</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const pts = () => O.pontosRB(n, sem);
    const total = (P, pr) => pr.reduce((t, b, i) => t + Math.hypot(P.R[i][0] - P.B[b][0], P.R[i][1] - P.B[b][1]), 0);
    const cruzs = (P, pr) => { const c = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (cruzam(P.R[i], P.B[pr[i]], P.R[j], P.B[pr[j]])) c.push([i, j]); return c; };
    const est = () => { const P = pts(), c = cruzs(P, par); return { n, sem, R: P.R, B: P.B, par: par.slice(), cruz: c.length, pares: c, total: total(P, par), passos, hist: hist.slice() }; };
    const zera = () => { par = Array.from({ length: n }, (_, i) => i); passos = 0; hist = [total(pts(), par)]; };
    const poe = (o) => { const n0 = n, s0 = sem; ({ n, sem } = { n, sem, ...o }); n = Math.max(2, Math.min(7, Math.round(+n))); sem = Math.max(1, Math.round(+sem) || 1); if (n !== n0 || sem !== s0 || o.zera || !par) zera(); desenha(); };
    const passo = () => { const P = pts(), c = cruzs(P, par); if (!c.length) return false; const [i, j] = c[0], t = par[i]; par[i] = par[j]; par[j] = t; passos++; hist.push(total(P, par)); desenha(); return true; };
    const desenha = () => { const e = est(), W = 560, H = 300, X = (p) => 30 + p[0] * 5, Y = (p) => 12 + p[1] * 2.76; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; const emX = new Set(); e.pares.forEach(([i, j]) => { emX.add(i); emX.add(j); });
      let s = ""; e.par.forEach((b, i) => { s += `<line data-s="${i}" x1="${X(e.R[i])}" y1="${Y(e.R[i])}" x2="${X(e.B[b])}" y2="${Y(e.B[b])}" style="stroke:${emX.has(i) ? "var(--warn)" : "var(--ink2)"};stroke-width:${emX.has(i) ? 2.2 : 1.6}"/>`; });
      e.R.forEach((p) => { s += `<circle cx="${X(p)}" cy="${Y(p)}" r="6" style="fill:var(--bad)"/>`; }); e.B.forEach((p) => { s += `<circle cx="${X(p)}" cy="${Y(p)}" r="6" style="fill:var(--mod)"/>`; });
      q("[data-v=pal]").innerHTML = svg(W, H, s); const nf = (x) => x.toFixed(1).replace(".", ",");
      q("[data-v=lt]").innerHTML = vis("cruzamentos", e.cruz) + vis("comprimento total", nf(e.total)) + vis("trocas feitas", e.passos) + vis("totais até aqui", e.hist.map(nf).join(" → "));
      q("[data-v=st]").innerHTML = e.cruz ? `Há ${e.cruz} ${e.cruz === 1 ? "cruzamento" : "cruzamentos"} (em amarelo). Desfazer um deles troca as pontas de dois segmentos que se cruzam: os dois novos são, juntos, <b>mais curtos</b> (desigualdade triangular). A troca pode até criar cruzamentos novos, mas o comprimento total sempre cai.` : `<b>Nenhum cruzamento.</b> ` + (e.passos ? `Foram ${e.passos} ${e.passos === 1 ? "troca" : "trocas"}, e o total só diminuiu. ` : `Esta ligação inicial já não tinha cruzamentos. `) + `Como só existe um número finito de jeitos de ligar os pontos, o total não pode cair para sempre: a ligação de <b>menor comprimento total</b> existe e não tem cruzamento nenhum.`;
      q("[data-b=passo]").disabled = !e.cruz; };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value })); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1 })); q("[data-b=zera]").addEventListener("click", () => poe({ zera: true })); q("[data-b=passo]").addEventListener("click", passo);
    SIM.olCruza._ult = { poe, est, passo, semente: (x) => poe({ sem: x }) }; poe({}); };
  /* ---------- DM07: invariantes e monovariantes ---------- */
  /* cobertura por dominós de um tabuleiro n × n sem as casas de rem (lista de [i, j]); devolve a lista de dominós ou null (emparelhamento por caminhos aumentantes) */
  O.dominos = (n, rem) => { const fora = new Set(rem.map(([i, j]) => i * n + j)), viz = (c) => { const i = Math.floor(c / n), j = c % n, v = []; if (i > 0) v.push(c - n); if (i < n - 1) v.push(c + n); if (j > 0) v.push(c - 1); if (j < n - 1) v.push(c + 1); return v.filter((x) => !fora.has(x)); };
    const pretas = [], par = {}; for (let c = 0; c < n * n; c++) if (!fora.has(c) && (Math.floor(c / n) + (c % n)) % 2 === 0) pretas.push(c);
    const tenta = (c, visto) => { for (const v of viz(c)) { if (visto.has(v)) continue; visto.add(v); if (par[v] === undefined || tenta(par[v], visto)) { par[v] = c; return true; } } return false; };
    let k = 0; for (const c of pretas) if (tenta(c, new Set())) k++; if (2 * k !== n * n - fora.size) return null; return Object.keys(par).map((v) => [par[v], +v]); };

  /* nome: "Quadro das diferenças: a paridade da soma não muda" · matéria: Matemática · tema: DM07 */
  SIM.olQuadro = (el, F) => { let n = 8, nums = [], sel = null, passos = 0, sem = 1, tiros = 0;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "números de 1 até", 3, 14, n, 170)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="acaso">jogada ao acaso</button><button class="bt peq" data-b="zera">recomeçar</button></div></div></div><div class="palco" data-v="pal" style="padding:10px 0;text-align:center"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ n, nums: nums.slice(), soma: nums.reduce((a, b) => a + b, 0), passos, sel, previsto: (n * (n + 1) / 2) % 2 });
    const zera = () => { nums = Array.from({ length: n }, (_, i) => i + 1); sel = null; passos = 0; };
    const poe = (o) => { ({ n, sem } = { n, sem, ...o }); n = Math.max(3, Math.min(14, Math.round(+n))); sem = Math.max(1, Math.round(+sem) || 1); tiros = 0; zera(); desenha(); };
    const joga = (i, j) => { if (i === j || !(i >= 0 && j >= 0 && i < nums.length && j < nums.length)) return false; const d = Math.abs(nums[i] - nums[j]); nums = nums.filter((_, k) => k !== i && k !== j); nums.push(d); sel = null; passos++; desenha(); return true; };
    const acaso = () => { if (nums.length < 2) return false; const g = Z.gera(sem * 7919 + (tiros++) * 104729 + n), i = Math.floor(g() * nums.length); let j = Math.floor(g() * (nums.length - 1)); if (j >= i) j++; return joga(i, j); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      q("[data-v=pal]").innerHTML = nums.map((x, i) => `<button class="bt" data-k="${i}" aria-pressed="${sel === i}" style="min-width:44px;margin:3px;font-weight:700">${x}</button>`).join(""); q("[data-v=pal]").querySelectorAll("[data-k]").forEach((b) => b.addEventListener("click", () => { const k = +b.dataset.k; if (sel === null) { sel = k; desenha(); } else if (sel === k) { sel = null; desenha(); } else joga(sel, k); }));
      q("[data-v=lt]").innerHTML = vis("números no quadro", nums.length) + vis("soma", e.soma) + vis("a soma é", e.soma % 2 ? "ímpar" : "par") + vis("jogadas", passos);
      q("[data-v=st]").innerHTML = nums.length > 1 ? `Clique em dois números: eles são apagados e entra a diferença deles. Trocar a e b por a − b muda a soma em 2b, um número par: a soma continua <b>${e.soma % 2 ? "ímpar" : "par"}</b>, como no começo (1 + 2 + … + ${n} = ${n * (n + 1) / 2}). Previsão, antes de você jogar: o último número será <b>${e.previsto ? "ímpar" : "par"}</b>.` : `Sobrou o <b>${nums[0]}</b>, que é ${nums[0] % 2 ? "ímpar" : "par"}, como previsto: a soma inicial, ${n * (n + 1) / 2}, era ${e.previsto ? "ímpar" : "par"}, e a paridade da soma nunca mudou. O valor exato depende das suas escolhas; a paridade, não.`;
      q("[data-b=acaso]").disabled = nums.length < 2; };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value })); q("[data-b=acaso]").addEventListener("click", acaso); q("[data-b=zera]").addEventListener("click", () => poe({}));
    SIM.olQuadro._ult = { poe, est, joga, acaso, semente: (x) => poe({ sem: x }) }; poe({}); };

  /* nome: "Tabuleiro sem duas casas: as cores decidem se os dominós cobrem" · matéria: Matemática · tema: DM07 */
  SIM.olMutilado = (el, F) => { const N = 8; let rem = [[0, 0], [7, 7]], sem = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-b="op">tirar dois cantos opostos</button><button class="bt peq" data-b="viz">tirar dois cantos vizinhos</button><button class="bt peq" data-b="novo">sortear duas casas</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), cor = (i, j) => (i + j) % 2;
    const est = () => { const d = O.dominos(N, rem); let p = 0, b = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (!rem.some(([a, c]) => a === i && c === j)) { if (cor(i, j) === 0) p++; else b++; } return { rem: rem.map((x) => x.slice()), escuras: p, claras: b, cobre: !!d, dominos: d || [], mesmaCor: cor(...rem[0]) === cor(...rem[1]), sem }; };
    const poe = (o) => { if (o.rem && o.rem.length === 2 && o.rem.every(([i, j]) => i >= 0 && j >= 0 && i < N && j < N) && (o.rem[0][0] !== o.rem[1][0] || o.rem[0][1] !== o.rem[1][1])) rem = o.rem.map((x) => [x[0], x[1]]); if (o.sem) { sem = Math.max(1, Math.round(+o.sem) || 1); const g = Z.gera(sem * 2741), a = Math.floor(g() * 64); let b = Math.floor(g() * 63); if (b >= a) b++; rem = [[Math.floor(a / 8), a % 8], [Math.floor(b / 8), b % 8]]; } desenha(); };
    const desenha = () => { const e = est(), c = 34, x0 = (560 - N * c) / 2, y0 = 6; let s = "";
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const fora = rem.some(([a, b]) => a === i && b === j); s += `<rect data-c="${i}-${j}" x="${x0 + j * c}" y="${y0 + i * c}" width="${c}" height="${c}" style="cursor:pointer;fill:${fora ? "var(--bg)" : cor(i, j) === 0 ? "var(--card2)" : "var(--line)"};stroke:var(--line);stroke-width:1"/>` + (fora ? `<path d="M${x0 + j * c + 9},${y0 + i * c + 9} l${c - 18},${c - 18} m0,${-(c - 18)} l${-(c - 18)},${c - 18}" style="stroke:var(--bad);stroke-width:2.5;fill:none;pointer-events:none"/>` : ""); }
      e.dominos.forEach(([a, b]) => { const i1 = Math.floor(a / N), j1 = a % N, i2 = Math.floor(b / N), j2 = b % N, x = x0 + Math.min(j1, j2) * c + 4, y = y0 + Math.min(i1, i2) * c + 4, w = (Math.abs(j1 - j2) + 1) * c - 8, h = (Math.abs(i1 - i2) + 1) * c - 8; s += `<rect data-d="1" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" style="fill:var(--mod);opacity:.5;stroke:var(--mod);stroke-width:1.5;pointer-events:none"/>`; });
      q("[data-v=pal]").innerHTML = svg(560, N * c + 12, s); q("[data-v=pal]").querySelectorAll("[data-c]").forEach((r) => r.addEventListener("click", () => { const [i, j] = r.dataset.c.split("-").map(Number); if (rem.some(([a, b]) => a === i && b === j)) return; poe({ rem: [rem[1], [i, j]] }); }));
      q("[data-v=lt]").innerHTML = vis("casas escuras", e.escuras) + vis("casas claras", e.claras) + vis("dominós necessários", 31) + vis("cobertura", e.cobre ? "existe" : "impossível");
      q("[data-v=st]").innerHTML = e.mesmaCor ? `As duas casas tiradas têm a <b>mesma cor</b>: sobram ${e.escuras} escuras e ${e.claras} claras. Cada dominó cobre uma escura e uma clara, então 31 dominós cobririam 31 de cada cor. <b>Impossível</b>, sem precisar testar nenhuma arrumação.` : (e.cobre ? `As duas casas tiradas têm <b>cores diferentes</b>: sobram 31 escuras e 31 claras. O invariante não proíbe, e isso ainda não prova nada: é preciso <b>mostrar</b> uma cobertura. O laboratório achou uma, com 31 dominós.` : `As cores empatam, mas não há cobertura.`) + ` Clique numa casa para trocar a casa tirada.`; };
    q("[data-b=op]").addEventListener("click", () => poe({ rem: [[0, 0], [7, 7]] })); q("[data-b=viz]").addEventListener("click", () => poe({ rem: [[0, 0], [0, 7]] })); q("[data-b=novo]").addEventListener("click", () => poe({ sem: sem + 1 }));
    SIM.olMutilado._ult = { poe, est, semente: (x) => poe({ sem: x }) }; desenha(); };
})();
