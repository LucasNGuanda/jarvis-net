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
})();
