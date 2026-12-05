/* Matemática · aba Olimpíada e demonstrações: laboratórios do módulo TNO (teoria dos números olímpica).
   Acrescenta ao núcleo SIM.ol: mdc, inv (inverso módulo m), linear (soluções de ax ≡ b mod m), crt2 (sistema de duas congruências, moduli quaisquer).
   Laboratórios: SIM.olLinear (a congruência linear, casa a casa) e SIM.olChines (a tabela dos pares de restos).
   Contas conferidas em Python (tools/matematica/confere-olim.py) e nos testes (tests/ol/TNO01.js). */
(function () {
  const SIM = window.SIM, A = SIM.al, Z = SIM.ar, O = SIM.ol, { vis, T } = A, sl = Z.sl, svg = O.svg;
  O.mdc = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  O.inv = (a, m) => { a = ((a % m) + m) % m; for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return m === 1 ? 0 : null; };
  O.linear = (a, b, m) => { const s = []; for (let x = 0; x < m; x++) if ((((a * x - b) % m) + m) % m === 0) s.push(x); return s; };
  O.crt2 = (r, m, s, n) => { const d = O.mdc(m, n), L = (m * n) / d; for (let x = 0; x < L; x++) if (x % m === ((r % m) + m) % m && x % n === ((s % n) + n) % n) return { x, L, d }; return { x: null, L, d }; };

  /* nome: "A congruência ax ≡ b (mod m), casa a casa" · matéria: Matemática · tema: TNO01 */
  SIM.olLinear = (el, F) => { let a = 14, b = 10, m = 18;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", 1, 24, a, 150)}${sl("b", "b", 0, 23, b, 150)}${sl("m", "módulo m", 2, 24, m, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const d = O.mdc(a, m), sols = O.linear(a, b, m); return { a, b, m, d, sols, tem: b % d === 0, valores: Array.from({ length: m }, (_, x) => (a * x) % m) }; };
    const poe = (o) => { ({ a, b, m } = { a, b, m, ...o }); m = Math.max(2, Math.min(24, Math.round(+m))); a = Math.max(1, Math.min(24, Math.round(+a))); b = Math.max(0, Math.min(m - 1, Math.round(+b))); desenha(); };
    const desenha = () => { const e = est(), w = Math.min(34, 536 / m), x0 = (560 - m * w) / 2; ["a", "b", "m"].forEach((k) => { q(`[data-v=${k}]`).value = String({ a, b, m }[k]); q(`[data-r=${k}]`).textContent = { a, b, m }[k]; });
      let s = T(x0 - 4, 22, "x", { f: 11, c: "var(--ink2)", a: "end" }) + T(x0 - 4, 56, "ax", { f: 11, c: "var(--ink2)", a: "end" });
      e.valores.forEach((v, x) => { const ok = v === b; s += T(x0 + (x + 0.5) * w, 22, x, { f: w < 26 ? 10 : 12, c: ok ? "var(--ok)" : "var(--ink2)", w: ok ? 700 : 400 }) + `<rect data-x="${x}" x="${x0 + x * w + 1.5}" y="36" width="${w - 3}" height="30" rx="5" style="fill:var(--card2);stroke:${ok ? "var(--ok)" : "var(--line)"};stroke-width:${ok ? 2.2 : 1}"/>` + T(x0 + (x + 0.5) * w, 56, v, { f: w < 26 ? 10.5 : 13, w: 700, c: ok ? "var(--ok)" : "var(--ink)" }); });
      q("[data-v=pal]").innerHTML = svg(600, 78, `<g transform="translate(30 0)">${s}</g>`);
      const dist = new Set(e.valores).size;
      q("[data-v=lt]").innerHTML = vis("congruência", `${a}x ≡ ${b} (mod ${m})`) + vis("d = mdc(a, m)", e.d) + vis("d divide b?", e.tem ? "sim" : "não") + vis("soluções de 0 a m − 1", e.sols.length ? e.sols.join(", ") : "nenhuma");
      q("[data-v=st]").innerHTML = `A linha de baixo mostra ${a}x reduzido módulo ${m}, para x de 0 a ${m - 1}. Aparecem ${dist} valores diferentes (${m} ÷ ${e.d}), todos múltiplos de ${e.d}, e cada um aparece ${e.d} ${e.d === 1 ? "vez" : "vezes"}. ` + (e.tem ? (e.d === 1 ? `Como mdc(${a}, ${m}) = 1, cada resto aparece exatamente uma vez: a congruência tem <b>uma solução</b>, x ≡ ${e.sols[0]} (mod ${m}).` : `Como ${e.d} divide ${b}, há <b>${e.d} soluções</b> módulo ${m}; elas andam de ${m / e.d} em ${m / e.d}: uma solução só módulo ${m / e.d}.`) : `Como ${e.d} não divide ${b}, o valor ${b} <b>nunca aparece</b>: a congruência não tem solução.`); };
    ["a", "b", "m"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olLinear._ult = { poe, est }; desenha(); };

  /* nome: "Teorema chinês dos restos: a tabela dos pares de restos" · matéria: Matemática · tema: TNO01 */
  SIM.olChines = (el, F) => { let m = 3, n = 5, r = 2, s = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("m", "módulo m (linhas)", 2, 9, m, 150)}${sl("n", "módulo n (colunas)", 2, 9, n, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x);
    const est = () => { const c = O.crt2(r, m, s, n), grade = Array.from({ length: m }, () => Array(n).fill(null)); for (let k = 0; k < c.L; k++) grade[k % m][k % n] = k; return { m, n, r, s, d: c.d, L: c.L, x: c.x, grade, cheias: grade.flat().filter((v) => v !== null).length }; };
    const poe = (o) => { ({ m, n, r, s } = { m, n, r, s, ...o }); m = Math.max(2, Math.min(9, Math.round(+m))); n = Math.max(2, Math.min(9, Math.round(+n))); r = Math.max(0, Math.min(m - 1, Math.round(+r))); s = Math.max(0, Math.min(n - 1, Math.round(+s))); desenha(); };
    const desenha = () => { const e = est(), c = Math.min(40, 250 / m, 420 / n), x0 = (560 - n * c) / 2 + 20, y0 = 30; ["m", "n"].forEach((k) => { q(`[data-v=${k}]`).value = String({ m, n }[k]); q(`[data-r=${k}]`).textContent = { m, n }[k]; });
      let g = T(x0 + (n * c) / 2, 10, "resto por " + n, { f: 10.5, c: "var(--ink2)" }) + `<text x="${x0 - 30}" y="${y0 + (m * c) / 2}" transform="rotate(-90 ${x0 - 30} ${y0 + (m * c) / 2})" text-anchor="middle" style="font-size:10.5px;fill:var(--ink2)">resto por ${m}</text>`;
      for (let j = 0; j < n; j++) g += T(x0 + (j + 0.5) * c, y0 - 6, j, { f: 10.5, c: j === s ? "var(--ok)" : "var(--ink2)" });
      for (let i = 0; i < m; i++) { g += T(x0 - 10, y0 + (i + 0.5) * c + 4, i, { f: 10.5, c: i === r ? "var(--ok)" : "var(--ink2)" }); for (let j = 0; j < n; j++) { const v = e.grade[i][j], alvo = i === r && j === s; g += `<rect data-c="${i}-${j}" x="${x0 + j * c + 1.5}" y="${y0 + i * c + 1.5}" width="${c - 3}" height="${c - 3}" rx="5" style="cursor:pointer;fill:${v === null ? "transparent" : "var(--card2)"};stroke:${alvo ? "var(--ok)" : "var(--line)"};stroke-width:${alvo ? 2.4 : 1}${v === null ? ";stroke-dasharray:3 3" : ""}"/>` + (v === null ? "" : T(x0 + (j + 0.5) * c, y0 + (i + 0.5) * c + 4.5, v, { f: c < 30 ? 10 : 12.5, w: 700, c: alvo ? "var(--ok)" : "var(--ink)" }).replace("<text", '<text pointer-events="none"')); } }
      q("[data-v=pal]").innerHTML = svg(600, y0 + m * c + 8, g); q("[data-v=pal]").querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => { const [i, j] = b.dataset.c.split("-").map(Number); poe({ r: i, s: j }); }));
      q("[data-v=lt]").innerHTML = vis("sistema", `x ≡ ${r} (mod ${m}), x ≡ ${s} (mod ${n})`) + vis("mdc(m, n)", e.d) + vis("casas ocupadas", `${e.cheias} de ${m * n}`) + vis("solução", e.x === null ? "não existe" : `x ≡ ${e.x} (mod ${e.L})`);
      q("[data-v=st]").innerHTML = `Cada número k, de 0 a ${e.L - 1}, foi posto na casa (resto de k por ${m}, resto de k por ${n}). ` + (e.d === 1 ? `Como mdc(${m}, ${n}) = 1, os ${m * n} números caíram em casas <b>diferentes</b> e encheram a tabela: todo par de restos acontece exatamente uma vez a cada ${e.L} números. ` : `Como mdc(${m}, ${n}) = ${e.d}, os restos se repetem a cada mmc = ${e.L} números, e só ${e.cheias} das ${m * n} casas são ocupadas: aquelas em que os dois restos têm a mesma sobra na divisão por ${e.d}. `) + (e.x === null ? `A casa escolhida está <b>vazia</b>: ${r} e ${s} não deixam o mesmo resto por ${e.d}, e o sistema não tem solução.` : `Na casa escolhida está o <b>${e.x}</b>: as soluções do sistema são ${e.x}, ${e.x + e.L}, ${e.x + 2 * e.L}, …`) + ` Clique numa casa para escolher os restos.`; };
    ["m", "n"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olChines._ult = { poe, est }; desenha(); };
  /* ---------- TNO02: pequeno teorema de Fermat ---------- */
  O.potmod = (a, k, m) => { let r = 1 % m, b = ((a % m) + m) % m; while (k > 0) { if (k & 1) r = (r * b) % m; b = (b * b) % m; k = Math.floor(k / 2); } return r; };
  /* classes de rotação das filas de n contas com a cores: devolve a lista de classes (cada uma, a lista das suas filas) */
  O.colares = (n, a) => { const visto = new Set(), cls = [], tot = Math.pow(a, n); for (let c = 0; c < tot; c++) { const f = c.toString(a).padStart(n, "0"); if (visto.has(f)) continue; const o = []; let g = f; do { o.push(g); visto.add(g); g = g.slice(1) + g[0]; } while (g !== f); cls.push(o); } return cls; };

  /* nome: "Potências módulo m: o que acontece no expoente m − 1" · matéria: Matemática · tema: TNO02 */
  SIM.olFermat = (el, F) => { let a = 3, m = 7;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("m", "módulo m", 2, 40, m, 190)}${sl("a", "base a", 1, 39, a, 190)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const pot = Array.from({ length: m - 1 }, (_, i) => O.potmod(a, i + 1, m)); return { a, m, primo: O.primo(m), mdc: O.mdc(a, m), pot, ultimo: pot[m - 2] }; };
    const poe = (o) => { ({ a, m } = { a, m, ...o }); m = Math.max(2, Math.min(40, Math.round(+m))); a = Math.max(1, Math.min(m - 1, Math.round(+a))); desenha(); };
    const desenha = () => { const e = est(), porL = Math.min(m - 1, 20), w = Math.min(30, 540 / porL), x0 = (560 - porL * w) / 2, linhas = Math.ceil((m - 1) / porL); q("[data-v=m]").value = String(m); q("[data-r=m]").textContent = m; q("[data-v=a]").value = String(a); q("[data-r=a]").textContent = a;
      let s = ""; e.pot.forEach((v, i) => { const lin = Math.floor(i / porL), col = i % porL, um = v === 1, fim = i === m - 2, y = 4 + lin * 62; s += T(x0 + (col + 0.5) * w, y + 12, i + 1, { f: 9.5, c: fim ? "var(--warn)" : "var(--ink2)", w: fim ? 700 : 400 }) + `<rect data-k="${i + 1}" x="${x0 + col * w + 1.5}" y="${y + 18}" width="${w - 3}" height="28" rx="5" style="fill:var(--card2);stroke:${fim ? "var(--warn)" : um ? "var(--ok)" : "var(--line)"};stroke-width:${fim || um ? 2.2 : 1}"/>` + T(x0 + (col + 0.5) * w, y + 37, v, { f: w < 26 ? 10 : 12, w: 700, c: um ? "var(--ok)" : "var(--ink)" }); });
      q("[data-v=pal]").innerHTML = svg(560, linhas * 62, s);
      q("[data-v=lt]").innerHTML = vis("m", `${m} (${e.primo ? "primo" : "não é primo"})`) + vis("mdc(a, m)", e.mdc) + vis(`resto de ${a}^${m - 1} por ${m}`, e.ultimo);
      q("[data-v=st]").innerHTML = `Em cima, o expoente k; embaixo, o resto de ${a}<sup>k</sup> por ${m}. A última casa (contorno amarelo) é o expoente m − 1 = ${m - 1}. ` + (e.primo ? `Como ${m} é <b>primo</b> e não divide ${a}, o teorema garante: a última casa vale <b>1</b>. Mude a base: a última casa não sai do 1.` + (e.pot.indexOf(1) < m - 2 ? ` (O 1 já tinha aparecido antes, no expoente ${e.pot.indexOf(1) + 1}: o teorema não diz que m − 1 é o primeiro expoente que funciona.)` : ``) : (e.ultimo === 1 ? (a === 1 ? `Com base 1 tudo vale 1: não é teste de nada.` : `<b>Cuidado:</b> ${m} não é primo e mesmo assim a última casa vale 1. A recíproca do teorema é falsa: passar nessa conta, para uma base, não prova que o número é primo.`) : `${m} <b>não é primo</b>, e a última casa vale ${e.ultimo}, não 1. Isso sozinho já <b>prova</b> que ${m} não é primo, sem achar nenhum divisor.`)); };
    ["a", "m"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olFermat._ult = { poe, est }; desenha(); };

  /* nome: "Colares: as filas de contas agrupadas por rotação" · matéria: Matemática · tema: TNO02 */
  SIM.olColar = (el, F) => { let n = 5, a = 2, idx = 2; const CORES = ["var(--mod)", "var(--warn)", "var(--ok)"];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "contas por fila", 2, 8, n, 150)}${sl("a", "cores", 2, 3, a, 90)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="prox">mostrar outra classe</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const cls = O.colares(n, a), tam = {}; cls.forEach((c) => { tam[c.length] = (tam[c.length] || 0) + 1; }); const tot = Math.pow(a, n); return { n, a, total: tot, classes: cls.length, tam, resto: (tot - a) % n, primo: O.primo(n), idx: idx % cls.length, classe: cls[idx % cls.length] }; };
    const poe = (o) => { ({ n, a, idx } = { n, a, idx, ...o }); n = Math.max(2, Math.min(8, Math.round(+n))); a = Math.max(2, Math.min(3, Math.round(+a))); idx = Math.max(0, Math.round(+idx) || 0); desenha(); };
    const desenha = () => { const e = est(), c = e.classe, h = 24, x0 = 280 - (n * 26) / 2; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-v=a]").value = String(a); q("[data-r=a]").textContent = a;
      let s = ""; c.forEach((f, i) => { for (let j = 0; j < n; j++) s += `<circle data-f="${i}" cx="${x0 + j * 26 + 13}" cy="${12 + i * h}" r="9" style="fill:${CORES[+f[j]]}"/>`; });
      q("[data-v=pal]").innerHTML = svg(560, c.length * h + 4, s); const ts = Object.keys(e.tam).map(Number).sort((x, y) => x - y);
      q("[data-v=lt]").innerHTML = vis("filas", `${a}^${n} = ${e.total}`) + vis("classes por tamanho", ts.map((t) => `${e.tam[t]} de ${t}`).join(" · ")) + vis(`resto de ${a}^${n} − ${a} por ${n}`, e.resto);
      q("[data-v=st]").innerHTML = `Duas filas estão na mesma classe quando uma é a outra girada (a primeira conta vai para o fim). Acima, a classe ${e.idx + 1} de ${e.classes}, com ${c.length} ${c.length === 1 ? "fila" : "filas"}. ` + (e.primo ? `Como ${n} é <b>primo</b>, só há dois tamanhos de classe: 1 (as ${a} filas de uma cor só) e ${n}. Então as outras ${e.total} − ${a} = ${e.total - a} filas se dividem em grupos de ${n}: <b>${n} divide ${a}<sup>${n}</sup> − ${a}</b>. É o pequeno teorema de Fermat, provado por contagem.` : `Como ${n} <b>não é primo</b>, aparecem classes de tamanhos intermediários (filas com um padrão que se repete), e a conta não fecha em grupos de ${n}: ${e.resto === 0 ? `aqui, por coincidência, ${a}^${n} − ${a} ainda é múltiplo de ${n}` : `${a}^${n} − ${a} = ${e.total - a} deixa resto ${e.resto} por ${n}`}.`); };
    ["n", "a"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value, idx: 2 }))); q("[data-b=prox]").addEventListener("click", () => poe({ idx: idx + 1 }));
    SIM.olColar._ult = { poe, est }; desenha(); };
  /* ---------- TNO03: função totiente e teorema de Euler ---------- */
  O.fatores = (n) => { const r = []; for (let d = 2; d * d <= n; d++) if (n % d === 0) { let e = 0; while (n % d === 0) { n /= d; e++; } r.push([d, e]); } if (n > 1) r.push([n, 1]); return r; };
  O.phi = (n) => O.fatores(n).reduce((s, [p]) => (s / p) * (p - 1), n);

  /* nome: "Função φ: os números de 1 a n sem fator comum com n" · matéria: Matemática · tema: TNO03 */
  SIM.olTotiente = (el, F) => { let n = 12;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "número n", 2, 60, n, 260)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), sup = (e) => String(e).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("");
    const est = () => { const cop = []; for (let k = 1; k <= n; k++) if (O.mdc(k, n) === 1) cop.push(k); const fat = O.fatores(n); return { n, cop, phi: cop.length, formula: O.phi(n), fat, primos: fat.map((f) => f[0]) }; };
    const poe = (o) => { ({ n } = { n, ...o }); n = Math.max(2, Math.min(60, Math.round(+n))); desenha(); };
    const desenha = () => { const e = est(), porL = 15, w = 34, x0 = (560 - porL * w) / 2, linhas = Math.ceil(n / porL); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = ""; for (let k = 1; k <= n; k++) { const lin = Math.floor((k - 1) / porL), col = (k - 1) % porL, c = O.mdc(k, n) === 1; s += `<rect data-k="${k}" data-c="${c ? 1 : 0}" x="${x0 + col * w + 2}" y="${4 + lin * 34}" width="${w - 4}" height="28" rx="5" style="fill:var(--card2);stroke:${c ? "var(--ok)" : "var(--line)"};stroke-width:${c ? 2.2 : 1}"/>` + T(x0 + (col + 0.5) * w, 23 + lin * 34, k, { f: 12, w: c ? 700 : 400, c: c ? "var(--ok)" : "var(--ink2)" }); }
      q("[data-v=pal]").innerHTML = svg(560, linhas * 34 + 6, s);
      const ft = e.fat.map(([p, x]) => p + (x > 1 ? sup(x) : "")).join(" · "), conta = `${n}` + e.primos.map((p) => ` · ${p - 1}/${p}`).join("");
      q("[data-v=lt]").innerHTML = vis("n", `${n} = ${ft}`) + vis("φ(n), contando", e.phi) + vis("pela fórmula", `${conta} = ${e.formula}`);
      q("[data-v=st]").innerHTML = `Em verde, os números de 1 a ${n} que <b>não têm fator comum</b> com ${n}: são ${e.phi}, e esse número é φ(${n}). ` + (e.fat.length === 1 && e.fat[0][1] === 1 ? `Como ${n} é primo, só ele mesmo fica de fora: φ(${n}) = ${n} − 1.` : e.fat.length === 1 ? `Como ${n} é potência do primo ${e.primos[0]}, ficam de fora exatamente os múltiplos de ${e.primos[0]}: um em cada ${e.primos[0]}.` : `Ficam de fora os múltiplos de ${e.primos.join(", de ").replace(/, de ([^,]*)$/, " e de $1")}. A fórmula tira, para cada primo p que divide n, a fração 1/p do que sobrou.`); };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olTotiente._ult = { poe, est }; desenha(); };

  /* nome: "Euler: as potências de a módulo n e o expoente φ(n)" · matéria: Matemática · tema: TNO03 */
  SIM.olEuler = (el, F) => { let a = 3, n = 10;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "módulo n", 2, 40, n, 190)}${sl("a", "base a", 1, 39, a, 190)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const phi = O.phi(n), pot = Array.from({ length: phi }, (_, i) => O.potmod(a, i + 1, n)); return { a, n, phi, mdc: O.mdc(a, n), pot, ultimo: pot[phi - 1], primeiro: pot.indexOf(1) + 1 }; };
    const poe = (o) => { ({ a, n } = { a, n, ...o }); n = Math.max(2, Math.min(40, Math.round(+n))); a = Math.max(1, Math.min(n - 1, Math.round(+a))); desenha(); };
    const desenha = () => { const e = est(), porL = Math.min(e.phi, 20), w = Math.min(30, 540 / porL), x0 = (560 - porL * w) / 2, linhas = Math.ceil(e.phi / porL); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-v=a]").value = String(a); q("[data-r=a]").textContent = a;
      let s = ""; e.pot.forEach((v, i) => { const lin = Math.floor(i / porL), col = i % porL, um = v === 1, fim = i === e.phi - 1, y = 4 + lin * 62; s += T(x0 + (col + 0.5) * w, y + 12, i + 1, { f: 9.5, c: fim ? "var(--warn)" : "var(--ink2)", w: fim ? 700 : 400 }) + `<rect data-k="${i + 1}" x="${x0 + col * w + 1.5}" y="${y + 18}" width="${w - 3}" height="28" rx="5" style="fill:var(--card2);stroke:${fim ? "var(--warn)" : um ? "var(--ok)" : "var(--line)"};stroke-width:${fim || um ? 2.2 : 1}"/>` + T(x0 + (col + 0.5) * w, y + 37, v, { f: w < 26 ? 10 : 12, w: 700, c: um ? "var(--ok)" : "var(--ink)" }); });
      q("[data-v=pal]").innerHTML = svg(560, linhas * 62, s);
      q("[data-v=lt]").innerHTML = vis("φ(n)", e.phi) + vis("mdc(a, n)", e.mdc) + vis(`resto de ${a}^${e.phi} por ${n}`, e.ultimo);
      q("[data-v=st]").innerHTML = `Em cima, o expoente k, de 1 até φ(${n}) = ${e.phi}; embaixo, o resto de ${a}<sup>k</sup> por ${n}. ` + (e.mdc === 1 ? `Como mdc(${a}, ${n}) = 1, o teorema de Euler garante: a última casa vale <b>1</b>.` + (e.primeiro < e.phi ? ` (O 1 apareceu antes, no expoente ${e.primeiro}, que é um divisor de ${e.phi}: φ(n) é um expoente que funciona sempre, não o menor.)` : ``) : `Aqui mdc(${a}, ${n}) = ${e.mdc}, <b>diferente de 1</b>: o teorema não se aplica, e nenhuma potência de ${a} deixa resto 1 por ${n} (toda potência tem fator comum com ${n}).`); };
    ["a", "n"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olEuler._ult = { poe, est }; desenha(); };
  /* ---------- TNO04: teorema de Wilson ---------- */
  O.fatmod = (k, n) => { let r = 1 % n; for (let i = 2; i <= k; i++) r = (r * i) % n; return r; };

  /* nome: "Wilson: os pares de inversos dentro de (n − 1)!" · matéria: Matemática · tema: TNO04 */
  SIM.olWilson = (el, F) => { let n = 11;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "módulo n", 2, 31, n, 260)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const pares = [], sozinhos = [], sem = []; for (let k = 1; k < n; k++) { if (O.mdc(k, n) !== 1) { sem.push(k); continue; } const v = O.inv(k, n); if (v === k) sozinhos.push(k); else if (k < v) pares.push([k, v]); } return { n, primo: O.primo(n), resto: O.fatmod(n - 1, n), pares, sozinhos, sem }; };
    const poe = (o) => { ({ n } = { n, ...o }); n = Math.max(2, Math.min(31, Math.round(+n))); desenha(); };
    const desenha = () => { const e = est(), m = n - 1, w = Math.min(34, 540 / m), x0 = (560 - m * w) / 2, cx = (k) => x0 + (k - 0.5) * w, yb = 96; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = ""; e.pares.forEach(([a, b]) => { const r = (cx(b) - cx(a)) / 2, alt = Math.min(84, 18 + r * 0.42); s += `<path data-p="${a}-${b}" d="M ${cx(a).toFixed(1)} ${yb} Q ${((cx(a) + cx(b)) / 2).toFixed(1)} ${(yb - 2 * alt).toFixed(1)} ${cx(b).toFixed(1)} ${yb}" style="fill:none;stroke:var(--ok);stroke-width:1.6;opacity:.85"/>`; });
      for (let k = 1; k < n; k++) { const so = e.sozinhos.includes(k), se = e.sem.includes(k), cor = so ? "var(--warn)" : se ? "var(--bad)" : "var(--ok)"; s += `<rect data-k="${k}" data-t="${so ? "s" : se ? "x" : "p"}" x="${(cx(k) - w / 2 + 1.5).toFixed(1)}" y="${yb}" width="${(w - 3).toFixed(1)}" height="26" rx="5" style="fill:var(--card2);stroke:${cor};stroke-width:${so || se ? 2.2 : 1.4}"/>` + T(cx(k), yb + 18, k, { f: w < 24 ? 9.5 : 12, w: 700, c: se ? "var(--ink2)" : "var(--ink)" }); }
      q("[data-v=pal]").innerHTML = svg(560, yb + 32, s);
      q("[data-v=lt]").innerHTML = vis("n", `${n} (${e.primo ? "primo" : "não é primo"})`) + vis("pares de inversos", e.pares.length) + vis(`resto de ${n - 1}! por ${n}`, e.resto);
      q("[data-v=st]").innerHTML = `Os números de 1 a ${n - 1}. Um arco verde liga dois números cujo produto deixa resto 1 por ${n}; em amarelo, os que são inversos de si mesmos` + (e.sem.length ? `; em vermelho, os que têm fator comum com ${n} e não têm inverso` : ``) + `. ` + (e.primo ? (n === 2 ? `Com n = 2 só há o número 1, e 1! = 1 deixa resto 1 = 2 − 1.` : `Como ${n} é <b>primo</b>, todos têm inverso e só 1 e ${n - 1} ficam sozinhos. No produto ${n - 1}!, cada par vale 1 e sobra 1 · ${n - 1}: o resto é <b>${n - 1}</b>, isto é, −1. É o teorema de Wilson.`) : `Como ${n} <b>não é primo</b>, há fatores de ${n} dentro do produto ${n - 1}!, e o resto é ${e.resto}` + (e.resto === 0 ? `: o fatorial é múltiplo de ${n}.` : ` (o 4 é o único composto em que o resto não é zero).`) + ` Nunca dá ${n - 1}.`); };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olWilson._ult = { poe, est }; desenha(); };

  /* nome: "Tabela de Wilson: o resto de (n − 1)! por n" · matéria: Matemática · tema: TNO04 */
  SIM.olWilsonTab = (el, F) => { let N = 20;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("N", "até n =", 10, 40, N, 240)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const linhas = [], marcados = [], zeros = []; for (let n = 2; n <= N; n++) { const r = O.fatmod(n - 1, n); linhas.push({ n, r }); if (r === n - 1) marcados.push(n); if (r === 0) zeros.push(n); } return { N, linhas, marcados, zeros }; };
    const poe = (o) => { ({ N } = { N, ...o }); N = Math.max(10, Math.min(40, Math.round(+N))); desenha(); };
    const desenha = () => { const e = est(), porL = 13, w = 42, x0 = (560 - porL * w) / 2, linhas = Math.ceil(e.linhas.length / porL); q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = N;
      let s = ""; e.linhas.forEach((l, i) => { const lin = Math.floor(i / porL), col = i % porL, m = l.r === l.n - 1, y = 4 + lin * 60; s += T(x0 + (col + 0.5) * w, y + 12, "n = " + l.n, { f: 9.5, c: m ? "var(--ok)" : "var(--ink2)", w: m ? 700 : 400 }) + `<rect data-n="${l.n}" data-m="${m ? 1 : 0}" x="${x0 + col * w + 2}" y="${y + 18}" width="${w - 4}" height="28" rx="5" style="fill:var(--card2);stroke:${m ? "var(--ok)" : "var(--line)"};stroke-width:${m ? 2.2 : 1}"/>` + T(x0 + (col + 0.5) * w, y + 37, l.r, { f: 12, w: 700, c: m ? "var(--ok)" : l.r === 0 ? "var(--ink2)" : "var(--ink)" }); });
      q("[data-v=pal]").innerHTML = svg(560, linhas * 60 + 2, s);
      q("[data-v=lt]").innerHTML = vis("resto igual a n − 1", e.marcados.length + " vezes") + vis("resto zero", e.zeros.length + " vezes");
      q("[data-v=st]").innerHTML = `Em cada casa, o resto de (n − 1)! na divisão por n. Em verde, as casas em que o resto é n − 1 (ou seja, −1): n = ${e.marcados.join(", ")}. São <b>exatamente os primos</b> até ${N}. Nos compostos o resto é 0, com a única exceção do 4 (resto 2).`; };
    q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value }));
    SIM.olWilsonTab._ult = { poe, est }; desenha(); };
  /* ---------- TNO05: ordem e raízes primitivas ---------- */
  O.ordem = (a, n) => { if (O.mdc(a, n) !== 1) return null; let k = 1, x = ((a % n) + n) % n; while (x !== 1 % n) { x = (x * a) % n; k++; } return k; };

  /* nome: "Ordem: o ciclo das potências de a módulo n" · matéria: Matemática · tema: TNO05 */
  SIM.olOrdem = (el, F) => { let a = 2, n = 7;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "módulo n", 2, 31, n, 190)}${sl("a", "base a", 1, 30, a, 190)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const ord = O.ordem(a, n), phi = O.phi(n), ciclo = []; if (ord) for (let k = 1; k <= ord; k++) ciclo.push(O.potmod(a, k, n)); return { a, n, mdc: O.mdc(a, n), ord, phi, ciclo, prim: ord === phi }; };
    const poe = (o) => { ({ a, n } = { a, n, ...o }); n = Math.max(2, Math.min(31, Math.round(+n))); a = Math.max(1, Math.min(n - 1, Math.round(+a))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-v=a]").value = String(a); q("[data-r=a]").textContent = a; let s = "", H = 60;
      if (e.ord) { const m = e.ord, R0 = Math.max(56, Math.min(92, 26 + m * 4.4)), cx = 280, cy = R0 + 26; H = 2 * R0 + 52; const pos = (i) => [cx + R0 * Math.sin((2 * Math.PI * i) / m), cy - R0 * Math.cos((2 * Math.PI * i) / m)];
        s += `<circle cx="${cx}" cy="${cy}" r="${R0}" style="fill:none;stroke:var(--line);stroke-width:1.4;stroke-dasharray:3 4"/>`;
        e.ciclo.forEach((v, i) => { const [x, y] = pos(i + 1), um = v === 1, r = m > 20 ? 10 : 12.5; s += `<circle data-k="${i + 1}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" style="fill:var(--card2);stroke:${um ? "var(--ok)" : "var(--mod)"};stroke-width:${um ? 2.4 : 1.5}"/>` + T(x, y + 4, v, { f: m > 20 ? 9.5 : 11.5, w: 700, c: um ? "var(--ok)" : "var(--ink)" }); });
        s += T(cx, cy - 2, `ordem ${m}`, { f: 13, w: 700, c: "var(--ink)" }) + T(cx, cy + 14, `× ${a} a cada passo`, { f: 10, c: "var(--ink2)" }); }
      else s += T(280, 34, `mdc(${a}, ${n}) = ${e.mdc}: nenhuma potência de ${a} deixa resto 1`, { f: 12.5, c: "var(--bad)", w: 700 });
      q("[data-v=pal]").innerHTML = svg(560, H, s);
      q("[data-v=lt]").innerHTML = vis(`ordem de ${a} módulo ${n}`, e.ord || "não existe") + vis("φ(n)", e.phi) + vis("raiz primitiva?", e.ord ? (e.prim ? "sim" : "não") : "—");
      q("[data-v=st]").innerHTML = e.ord ? `As potências ${a}<sup>1</sup>, ${a}<sup>2</sup>, … módulo ${n}, no sentido horário, até o primeiro 1 (em verde, no alto). A volta tem <b>${e.ord}</b> casas: é a ordem de ${a} módulo ${n}. Depois do 1 tudo se repete. A ordem ${e.ord} divide φ(${n}) = ${e.phi}` + (e.prim ? ` e é igual a ele: as potências de ${a} passam por <b>todos</b> os restos primos com ${n}. Por isso ${a} é uma <b>raiz primitiva</b> módulo ${n}.` : `, mas é menor: as potências de ${a} só alcançam ${e.ord} dos ${e.phi} restos primos com ${n}.`) : `A ordem só existe quando a base não tem fator comum com o módulo.`; };
    ["a", "n"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olOrdem._ult = { poe, est }; desenha(); };

  /* nome: "Raízes primitivas: a ordem de cada resto módulo p" · matéria: Matemática · tema: TNO05 */
  SIM.olPrimitivas = (el, F) => { const PS = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]; let i = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("i", "primo p", 0, PS.length - 1, i, 220)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const p = PS[i], ords = [], prims = [], cont = {}; for (let a = 1; a < p; a++) { const o = O.ordem(a, p); ords.push(o); cont[o] = (cont[o] || 0) + 1; if (o === p - 1) prims.push(a); } return { p, ords, prims, cont, phi: O.phi(p - 1) }; };
    const poe = (o) => { if (o.p !== undefined) o = { i: PS.indexOf(+o.p) }; ({ i } = { i, ...o }); i = Math.max(0, Math.min(PS.length - 1, Math.round(+i))); desenha(); };
    const desenha = () => { const e = est(), m = e.p - 1, porL = Math.min(m, 15), w = Math.min(36, 540 / porL), x0 = (560 - porL * w) / 2, linhas = Math.ceil(m / porL); q("[data-v=i]").value = String(i); q("[data-r=i]").textContent = e.p;
      let s = ""; e.ords.forEach((o, k) => { const lin = Math.floor(k / porL), col = k % porL, pr = o === m, y = 4 + lin * 60; s += T(x0 + (col + 0.5) * w, y + 12, "a = " + (k + 1), { f: 9.5, c: pr ? "var(--ok)" : "var(--ink2)", w: pr ? 700 : 400 }) + `<rect data-a="${k + 1}" data-p="${pr ? 1 : 0}" x="${x0 + col * w + 2}" y="${y + 18}" width="${w - 4}" height="28" rx="5" style="fill:var(--card2);stroke:${pr ? "var(--ok)" : "var(--line)"};stroke-width:${pr ? 2.2 : 1}"/>` + T(x0 + (col + 0.5) * w, y + 37, o, { f: 12, w: 700, c: pr ? "var(--ok)" : "var(--ink)" }); });
      q("[data-v=pal]").innerHTML = svg(560, linhas * 60 + 2, s); const ds = Object.keys(e.cont).map(Number).sort((x, y) => x - y);
      q("[data-v=lt]").innerHTML = vis("raízes primitivas", e.prims.length) + vis(`φ(${m})`, e.phi) + vis("quantos de cada ordem", ds.map((d) => `${e.cont[d]} de ordem ${d}`).join(" · "));
      q("[data-v=st]").innerHTML = `Em cada casa, a ordem de a módulo ${e.p}. Toda ordem é um divisor de ${m}. Em verde, os de ordem máxima ${m}: são as <b>raízes primitivas</b> módulo ${e.p} (${e.prims.join(", ")}). São ${e.prims.length} = φ(${m}); e, para cada divisor d de ${m}, há exatamente φ(d) restos de ordem d.`; };
    q("[data-v=i]").addEventListener("input", (ev) => poe({ i: ev.target.value }));
    SIM.olPrimitivas._ult = { poe, est, PS }; desenha(); };
  /* ---------- TNO06: equações diofantinas ---------- */
  /* solução de ax + by = c: devolve null ou { d, x0, y0, px, py } com x = x0 + px·t, y = y0 − py·t */
  O.diofLin = (a, b, c) => { const d = O.mdc(Math.abs(a), Math.abs(b)); if (d === 0 || c % d !== 0) return null; const px = b / d, py = a / d; for (let x = 0; x < Math.abs(px) || x === 0; x++) { if ((c - a * x) % b === 0) return { d, x0: x, y0: (c - a * x) / b, px, py }; } return null; };

  /* nome: "Reta diofantina: as soluções inteiras de ax + by = c" · matéria: Matemática · tema: TNO06 */
  SIM.olDiofLin = (el, F) => { let a = 3, b = 5, c = 7; const J = 10;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", 1, 9, a, 120)}${sl("b", "b", 1, 9, b, 120)}${sl("c", "c", -20, 20, c, 170)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const s = O.diofLin(a, b, c), sols = []; for (let x = -J; x <= J; x++) for (let y = -J; y <= J; y++) if (a * x + b * y === c) sols.push([x, y]); return { a, b, c, d: O.mdc(a, b), tem: !!s, geral: s, sols }; };
    const poe = (o) => { ({ a, b, c } = { a, b, c, ...o }); a = Math.max(1, Math.min(9, Math.round(+a))); b = Math.max(1, Math.min(9, Math.round(+b))); c = Math.max(-20, Math.min(20, Math.round(+c))); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 300, u = 13, cx = W / 2, cy = H / 2, X = (x) => cx + x * u, Y = (y) => cy - y * u; ["a", "b", "c"].forEach((k) => { q(`[data-v=${k}]`).value = String({ a, b, c }[k]); q(`[data-r=${k}]`).textContent = { a, b, c }[k]; });
      let s = ""; for (let x = -J; x <= J; x++) for (let y = -J; y <= J; y++) s += `<circle cx="${X(x)}" cy="${Y(y)}" r="1.3" style="fill:var(--ink2);opacity:.45"/>`;
      s += `<line x1="${X(-J - 0.6)}" y1="${cy}" x2="${X(J + 0.6)}" y2="${cy}" style="stroke:var(--line);stroke-width:1.2"/><line x1="${cx}" y1="${Y(-J - 0.6)}" x2="${cx}" y2="${Y(J + 0.6)}" style="stroke:var(--line);stroke-width:1.2"/>` + T(X(J + 1.2), cy + 4, "x", { f: 11, c: "var(--ink2)" }) + T(cx, Y(J + 0.9), "y", { f: 11, c: "var(--ink2)" });
      const yDe = (x) => (c - a * x) / b; let x1 = -J - 0.5, x2 = J + 0.5; const corta = (x) => Math.max(-J - 0.5, Math.min(J + 0.5, yDe(x)));
      if (yDe(x1) > J + 0.5) x1 = (c - b * (J + 0.5)) / a; if (yDe(x1) < -J - 0.5) x1 = (c + b * (J + 0.5)) / a; if (yDe(x2) < -J - 0.5) x2 = (c + b * (J + 0.5)) / a; if (yDe(x2) > J + 0.5) x2 = (c - b * (J + 0.5)) / a;
      if (x1 < x2) s += `<line data-reta="1" x1="${X(x1).toFixed(1)}" y1="${Y(corta(x1)).toFixed(1)}" x2="${X(x2).toFixed(1)}" y2="${Y(corta(x2)).toFixed(1)}" style="stroke:${e.tem ? "var(--mod)" : "var(--bad)"};stroke-width:1.8"/>`;
      e.sols.forEach(([x, y]) => { s += `<circle data-s="${x},${y}" cx="${X(x)}" cy="${Y(y)}" r="5" style="fill:var(--ok);stroke:var(--bg);stroke-width:1.5"/>`; });
      q("[data-v=pal]").innerHTML = svg(W, H, s); const g = e.geral, sn = (v) => (v < 0 ? `− ${-v}` : `+ ${v}`);
      q("[data-v=lt]").innerHTML = vis("equação", `${a}x + ${b}y = ${c}`) + vis("mdc(a, b)", e.d) + vis("soluções na janela", e.sols.length);
      q("[data-v=st]").innerHTML = e.tem ? `Como mdc(${a}, ${b}) = ${e.d} divide ${c}, a reta passa por pontos de coordenadas inteiras (em verde). Uma solução: (${g.x0}, ${g.y0}). <b>Todas:</b> x = ${g.x0} ${sn(g.px)}t, y = ${g.y0} ${sn(-g.py)}t, com t inteiro. De um ponto verde ao seguinte, anda-se ${g.px} para a direita e ${g.py} para baixo.` : `Como mdc(${a}, ${b}) = ${e.d} <b>não divide</b> ${c}, a reta não passa por <b>nenhum</b> ponto de coordenadas inteiras: o lado esquerdo é sempre múltiplo de ${e.d}, e ${c} não é.`; };
    ["a", "b", "c"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olDiofLin._ult = { poe, est }; desenha(); };

  /* nome: "Ternos pitagóricos: de m e n aos três lados" · matéria: Matemática · tema: TNO06 */
  SIM.olTerno = (el, F) => { let m = 2, n = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("m", "m", 2, 9, m, 170)}${sl("n", "n", 1, 8, n, 170)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const A = m * m - n * n, B = 2 * m * n, C = m * m + n * n, g = O.mdc(O.mdc(A, B), C); return { m, n, a: A, b: B, c: C, mdc: g, primitivo: g === 1, cond: O.mdc(m, n) === 1 && (m - n) % 2 === 1 }; };
    const poe = (o) => { ({ m, n } = { m, n, ...o }); m = Math.max(2, Math.min(9, Math.round(+m))); n = Math.max(1, Math.min(m - 1, Math.round(+n))); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 210, k = Math.min(400 / e.b, 150 / e.a), bx = e.b * k, ay = e.a * k, x0 = (W - bx) / 2, y0 = 180; q("[data-v=m]").value = String(m); q("[data-r=m]").textContent = m; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = `<polygon data-tri="1" points="${x0},${y0} ${x0 + bx},${y0} ${x0},${y0 - ay}" style="fill:var(--mod);fill-opacity:.14;stroke:var(--mod);stroke-width:2"/><rect x="${x0}" y="${y0 - 10}" width="10" height="10" style="fill:none;stroke:var(--ink2);stroke-width:1"/>`;
      s += T(x0 + bx / 2, y0 + 16, `2mn = ${e.b}`, { f: 12, w: 700, c: "var(--ink)" }) + T(x0 - 8, y0 - ay / 2 + 4, `m² − n² = ${e.a}`, { f: 12, w: 700, c: "var(--ink)", a: "end" }) + T(x0 + bx / 2 + 10, y0 - ay / 2 - 8, `m² + n² = ${e.c}`, { f: 12, w: 700, c: "var(--ink)", a: "start" });
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis("terno", `(${e.a}, ${e.b}, ${e.c})`) + vis("conferindo", `${e.a * e.a} + ${e.b * e.b} = ${e.c * e.c}`) + vis("mdc dos três", e.mdc);
      q("[data-v=st]").innerHTML = `Com m = ${m} e n = ${n}: (m² − n²)² + (2mn)² = (m² + n²)² é uma identidade, então o terno sempre funciona. ` + (e.primitivo ? `Aqui m e n não têm fator comum e um é par e o outro ímpar: o terno é <b>primitivo</b> (os três lados não têm fator comum).` : `Aqui o terno <b>não é primitivo</b>: os três lados são múltiplos de ${e.mdc}, porque ` + (O.mdc(m, n) > 1 ? `m e n têm o fator comum ${O.mdc(m, n)}.` : `m e n são os dois ímpares (e aí os três lados saem pares).`)); };
    ["m", "n"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olTerno._ult = { poe, est }; desenha(); };
  /* ---------- DES01: as médias ---------- */
  O.medias = (v) => { const n = v.length, s = v.reduce((a, b) => a + b, 0); return { mh: n / v.reduce((a, b) => a + 1 / b, 0), mg: Math.exp(v.reduce((a, b) => a + Math.log(b), 0) / n), ma: s / n, mq: Math.sqrt(v.reduce((a, b) => a + b * b, 0) / n) }; };
  const dec = (x, c = 2) => x.toFixed(c).replace(".", ",");

  /* nome: "Quatro médias na reta: harmônica, geométrica, aritmética e quadrática" · matéria: Matemática · tema: DES01 */
  SIM.olMedias = (el, F) => { let v = [2, 8, 8, 14];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${[0, 1, 2, 3].map((i) => sl("v" + i, "x" + "₁₂₃₄"[i], 1, 20, v[i], 110)).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="ig">igualar todos</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ v: v.slice(), ...O.medias(v), iguais: v.every((x) => x === v[0]) });
    const poe = (o) => { if (o.v) v = o.v.map((x) => Math.max(1, Math.min(20, Math.round(+x)))); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 170, x0 = 30, u = 25, X = (x) => x0 + x * u, yb = 118; v.forEach((x, i) => { q(`[data-v=v${i}]`).value = String(x); q(`[data-r=v${i}]`).textContent = x; });
      let s = `<line x1="${X(0)}" y1="${yb}" x2="${X(20)}" y2="${yb}" style="stroke:var(--line);stroke-width:1.5"/>`; for (let k = 0; k <= 20; k += 2) s += `<line x1="${X(k)}" y1="${yb - 3}" x2="${X(k)}" y2="${yb + 3}" style="stroke:var(--line)"/>` + T(X(k), yb + 18, k, { f: 10, c: "var(--ink2)" });
      const cont = {}; v.forEach((x) => { cont[x] = (cont[x] || 0) + 1; s += `<circle data-x="${x}" cx="${X(x)}" cy="${yb - 8 - (cont[x] - 1) * 11}" r="4.5" style="fill:var(--ink2)"/>`; });
      [["MH", e.mh, "var(--ink)", 22], ["MG", e.mg, "var(--warn)", 42], ["MA", e.ma, "var(--ok)", 62], ["MQ", e.mq, "var(--bad)", 82]].forEach(([nome, val, cor, y]) => { s += `<line data-m="${nome}" x1="${X(val).toFixed(1)}" y1="${y + 4}" x2="${X(val).toFixed(1)}" y2="${yb}" style="stroke:${cor};stroke-width:2"/>` + T(X(val), y, `${nome} ${dec(val)}`, { f: 11, w: 700, c: cor }); });
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis("harmônica", dec(e.mh, 3)) + vis("geométrica", dec(e.mg, 3)) + vis("aritmética", dec(e.ma, 3)) + vis("quadrática", dec(e.mq, 3));
      q("[data-v=st]").innerHTML = `Os pontos cinza são os quatro números; os traços, as quatro médias. ` + (e.iguais ? `Com os quatro números <b>iguais</b>, as quatro médias coincidem: é o único caso de igualdade.` : `A ordem é sempre a mesma: <b>MH &lt; MG &lt; MA &lt; MQ</b>. Aproxime os números uns dos outros e as médias se aproximam; elas só se encontram quando os quatro números são iguais.`); };
    [0, 1, 2, 3].forEach((i) => q(`[data-v=v${i}]`).addEventListener("input", (ev) => { const w = v.slice(); w[i] = ev.target.value; poe({ v: w }); })); q("[data-b=ig]").addEventListener("click", () => poe({ v: [v[0], v[0], v[0], v[0]] }));
    SIM.olMedias._ult = { poe, est }; desenha(); };

  /* nome: "x + k/x: a soma de dois termos de produto fixo" · matéria: Matemática · tema: DES01 */
  SIM.olSomaInv = (el, F) => { let k = 9, x = 1.5;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("k", "k", 1, 16, k, 150)}<label style="font-size:13px;color:var(--ink2)">x <input type="range" data-v="x" min="0.5" max="8" step="0.1" value="${x}" style="vertical-align:middle;width:220px"> <b data-r="x" style="color:var(--ink);display:inline-block;width:34px"></b></label></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ k, x, a: x, b: k / x, f: x + k / x, min: 2 * Math.sqrt(k), xmin: Math.sqrt(k) });
    const poe = (o) => { ({ k, x } = { k, x, ...o }); k = Math.max(1, Math.min(16, Math.round(+k))); x = Math.max(0.5, Math.min(8, Math.round(+x * 10) / 10)); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 230, x0 = 46, y0 = 200, ux = 60, uy = 9.5, X = (t) => x0 + t * ux, Y = (t) => y0 - t * uy; q("[data-v=k]").value = String(k); q("[data-r=k]").textContent = k; q("[data-v=x]").value = String(x); q("[data-r=x]").textContent = dec(x, 1);
      let s = `<line x1="${X(0)}" y1="${y0}" x2="${X(8.2)}" y2="${y0}" style="stroke:var(--line);stroke-width:1.3"/><line x1="${X(0)}" y1="${y0}" x2="${X(0)}" y2="${Y(20)}" style="stroke:var(--line);stroke-width:1.3"/>`;
      for (let t = 1; t <= 8; t++) s += T(X(t), y0 + 15, t, { f: 10, c: "var(--ink2)" }); for (let t = 5; t <= 20; t += 5) s += T(X(0) - 8, Y(t) + 4, t, { f: 10, c: "var(--ink2)", a: "end" });
      let d = ""; for (let t = 0.5; t <= 8.001; t += 0.05) { const y = t + k / t; if (y <= 20) d += (d ? " L " : "M ") + X(t).toFixed(1) + " " + Y(y).toFixed(1); }
      s += `<line data-min="1" x1="${X(0)}" y1="${Y(e.min).toFixed(1)}" x2="${X(8.2)}" y2="${Y(e.min).toFixed(1)}" style="stroke:var(--ok);stroke-width:1.4;stroke-dasharray:5 4"/>` + T(X(8.2), Y(e.min) - 5, `2√k = ${dec(e.min)}`, { f: 10.5, c: "var(--ok)", a: "end", w: 700 }) + `<path d="${d}" style="fill:none;stroke:var(--mod);stroke-width:2"/>`;
      if (e.f <= 20) s += `<line x1="${X(x).toFixed(1)}" y1="${y0}" x2="${X(x).toFixed(1)}" y2="${Y(e.f).toFixed(1)}" style="stroke:var(--ink2);stroke-dasharray:2 3"/><circle data-p="1" cx="${X(x).toFixed(1)}" cy="${Y(e.f).toFixed(1)}" r="5.5" style="fill:var(--warn);stroke:var(--bg);stroke-width:1.5"/>`;
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis("os dois termos", `${dec(e.a)} e ${dec(e.b)}`) + vis("produto", k) + vis("soma x + k/x", dec(e.f, 3)) + vis("piso 2√k", dec(e.min, 3));
      q("[data-v=st]").innerHTML = `Os termos x e ${k}/x têm produto sempre igual a ${k}. Pela desigualdade das médias, a soma nunca fica abaixo de 2√${k} = ${dec(e.min)} (linha tracejada). ` + (Math.abs(e.a - e.b) < 0.06 ? `Agora os dois termos estão (quase) <b>iguais</b>, e a soma encosta no piso: o mínimo acontece em x = √${k} = ${dec(e.xmin)}.` : `Os termos estão diferentes (${dec(e.a)} e ${dec(e.b)}), e a soma está ${dec(e.f - e.min)} acima do piso. Mova x até os dois termos ficarem iguais.`); };
    q("[data-v=k]").addEventListener("input", (ev) => poe({ k: ev.target.value })); q("[data-v=x]").addEventListener("input", (ev) => poe({ x: ev.target.value }));
    SIM.olSomaInv._ult = { poe, est }; desenha(); };
  /* ---------- DES02: Cauchy-Schwarz ---------- */
  /* nome: "Cauchy-Schwarz no plano: dois vetores, o produto escalar e a sobra" · matéria: Matemática · tema: DES02 */
  SIM.olCauchy = (el, F) => { let a = 4, b = 1, c = 2, d = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", -6, 6, a, 100)}${sl("b", "b", -6, 6, b, 100)}${sl("c", "c", -6, 6, c, 100)}${sl("d", "d", -6, 6, d, 100)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const esq = (a * a + b * b) * (c * c + d * d), dot = a * c + b * d, det = a * d - b * c; return { a, b, c, d, esq, dot, dir: dot * dot, det, sobra: esq - dot * dot, igual: det === 0 }; };
    const poe = (o) => { ({ a, b, c, d } = { a, b, c, d, ...o }); [a, b, c, d] = [a, b, c, d].map((x) => Math.max(-6, Math.min(6, Math.round(+x)))); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 250, u = 17, cx = W / 2, cy = H / 2, X = (x) => cx + x * u, Y = (y) => cy - y * u; ["a", "b", "c", "d"].forEach((k) => { const v = { a, b, c, d }[k]; q(`[data-v=${k}]`).value = String(v); q(`[data-r=${k}]`).textContent = String(v).replace("-", "−"); });
      let s = ""; for (let x = -7; x <= 7; x++) for (let y = -7; y <= 7; y++) s += `<circle cx="${X(x)}" cy="${Y(y)}" r="1.1" style="fill:var(--ink2);opacity:.35"/>`;
      s += `<line x1="${X(-7.5)}" y1="${cy}" x2="${X(7.5)}" y2="${cy}" style="stroke:var(--line)"/><line x1="${cx}" y1="${Y(-7.2)}" x2="${cx}" y2="${Y(7.2)}" style="stroke:var(--line)"/>`;
      s += `<polygon data-par="1" points="${X(0)},${Y(0)} ${X(a)},${Y(b)} ${X(a + c)},${Y(b + d)} ${X(c)},${Y(d)}" style="fill:var(--warn);fill-opacity:.16;stroke:var(--warn);stroke-opacity:.5;stroke-dasharray:4 3"/>`;
      const seta = (x, y, cor, nome) => `<line x1="${cx}" y1="${cy}" x2="${X(x)}" y2="${Y(y)}" style="stroke:${cor};stroke-width:2.6"/><circle cx="${X(x)}" cy="${Y(y)}" r="4.5" style="fill:${cor}"/>` + T(X(x) + (x >= 0 ? 12 : -12), Y(y) - 7, nome, { f: 12, w: 700, c: cor });
      s += seta(a, b, "var(--mod)", "u") + seta(c, d, "var(--ok)", "v");
      q("[data-v=pal]").innerHTML = svg(W, H, s); const m = (x) => String(x).replace("-", "−");
      q("[data-v=lt]").innerHTML = vis("(a² + b²)(c² + d²)", e.esq) + vis("(ac + bd)²", `${m(e.dot)}² = ${e.dir}`) + vis("sobra: (ad − bc)²", `${m(e.det)}² = ${e.sobra}`);
      q("[data-v=st]").innerHTML = `Os vetores u = (${m(a)}, ${m(b)}) e v = (${m(c)}, ${m(d)}). A identidade (a² + b²)(c² + d²) = (ac + bd)² + (ad − bc)² diz que o lado esquerdo passa do direito por um quadrado: ${e.esq} = ${e.dir} + ${e.sobra}. ` + (e.igual ? `Aqui a sobra é <b>zero</b>: os vetores estão na mesma reta (são proporcionais) e o paralelogramo amarelo achatou. É o caso de igualdade.` : `A sobra é o quadrado da área do paralelogramo amarelo (${Math.abs(e.det)}). Ela só some quando u e v ficam na mesma reta.`); };
    ["a", "b", "c", "d"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olCauchy._ult = { poe, est }; desenha(); };

  /* nome: "Reta e origem: o menor valor de x² + y² sobre ax + by = c" · matéria: Matemática · tema: DES02 */
  SIM.olRetaOrigem = (el, F) => { let a = 3, b = 4, c = 10, t = 2.5;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", 1, 5, a, 90)}${sl("b", "b", 1, 5, b, 90)}${sl("c", "c", 1, 10, c, 110)}<label style="font-size:13px;color:var(--ink2)">ponto <input type="range" data-v="t" min="-6" max="6" step="0.1" value="${t}" style="vertical-align:middle;width:200px"> <b data-r="t" style="color:var(--ink);display:inline-block;width:34px"></b></label></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const n2 = a * a + b * b, n = Math.sqrt(n2), px = (a * c) / n2, py = (b * c) / n2, x = px - (b / n) * t, y = py + (a / n) * t; return { a, b, c, t, x, y, q: x * x + y * y, min: (c * c) / n2, pe: [px, py], naReta: a * x + b * y }; };
    const poe = (o) => { ({ a, b, c, t } = { a, b, c, t, ...o }); a = Math.max(1, Math.min(5, Math.round(+a))); b = Math.max(1, Math.min(5, Math.round(+b))); c = Math.max(1, Math.min(10, Math.round(+c))); t = Math.max(-6, Math.min(6, Math.round(+t * 10) / 10)); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 270, u = 14, cx = W / 2, cy = H / 2 + 20, X = (x) => cx + x * u, Y = (y) => cy - y * u, n = Math.sqrt(a * a + b * b); ["a", "b", "c"].forEach((k) => { q(`[data-v=${k}]`).value = String({ a, b, c }[k]); q(`[data-r=${k}]`).textContent = { a, b, c }[k]; }); q("[data-v=t]").value = String(t); q("[data-r=t]").textContent = dec(t, 1).replace("-", "−");
      let s = `<line x1="${X(-12)}" y1="${cy}" x2="${X(12)}" y2="${cy}" style="stroke:var(--line)"/><line x1="${cx}" y1="${Y(-7)}" x2="${cx}" y2="${Y(10.5)}" style="stroke:var(--line)"/>`;
      const A = [e.pe[0] - (b / n) * 9, e.pe[1] + (a / n) * 9], B = [e.pe[0] + (b / n) * 9, e.pe[1] - (a / n) * 9];
      s += `<circle data-c="1" cx="${cx}" cy="${cy}" r="${(Math.sqrt(e.q) * u).toFixed(1)}" style="fill:none;stroke:var(--warn);stroke-width:1.3;stroke-dasharray:4 4;opacity:.8"/><line data-reta="1" x1="${X(A[0]).toFixed(1)}" y1="${Y(A[1]).toFixed(1)}" x2="${X(B[0]).toFixed(1)}" y2="${Y(B[1]).toFixed(1)}" style="stroke:var(--mod);stroke-width:2"/>`;
      s += `<line x1="${cx}" y1="${cy}" x2="${X(e.pe[0]).toFixed(1)}" y2="${Y(e.pe[1]).toFixed(1)}" style="stroke:var(--ok);stroke-width:1.6;stroke-dasharray:3 3"/><circle cx="${X(e.pe[0]).toFixed(1)}" cy="${Y(e.pe[1]).toFixed(1)}" r="4" style="fill:var(--ok)"/>`;
      s += `<line x1="${cx}" y1="${cy}" x2="${X(e.x).toFixed(1)}" y2="${Y(e.y).toFixed(1)}" style="stroke:var(--warn);stroke-width:2"/><circle data-p="1" cx="${X(e.x).toFixed(1)}" cy="${Y(e.y).toFixed(1)}" r="5.5" style="fill:var(--warn);stroke:var(--bg);stroke-width:1.5"/><circle cx="${cx}" cy="${cy}" r="3" style="fill:var(--ink)"/>` + T(cx - 9, cy + 14, "O", { f: 11, c: "var(--ink2)" });
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis("ponto (x, y)", `(${dec(e.x)}; ${dec(e.y)})`.replace(/-/g, "−")) + vis("x² + y²", dec(e.q, 3)) + vis("piso: c²/(a² + b²)", dec(e.min, 3));
      q("[data-v=st]").innerHTML = `O ponto amarelo anda sobre a reta ${a}x + ${b}y = ${c}; x² + y² é o quadrado da distância dele à origem. Por Cauchy-Schwarz, (${a}² + ${b}²)(x² + y²) ≥ (${a}x + ${b}y)² = ${c * c}, logo x² + y² ≥ ${c * c}/${a * a + b * b} = ${dec(e.min, 3)}. ` + (Math.abs(t) < 0.05 ? `O ponto está no <b>pé da perpendicular</b> (verde): aqui (x, y) é proporcional a (${a}, ${b}) e o piso é atingido.` : `Agora o valor é ${dec(e.q, 3)}, acima do piso. Leve o ponto até a marca verde.`); };
    ["a", "b", "c", "t"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olRetaOrigem._ult = { poe, est }; desenha(); };
  /* ---------- DES03: Rearranjo e Chebyshev ---------- */
  O.perms = (n) => { const r = [], go = (p, resto) => { if (!resto.length) return r.push(p); resto.forEach((x, i) => go(p.concat(x), resto.slice(0, i).concat(resto.slice(i + 1)))); }; go([], Array.from({ length: n }, (_, i) => i)); return r; };
  O.somaPerm = (a, b, p) => a.reduce((s, x, i) => s + x * b[p[i]], 0);
  const LISTAS = [{ a: [1, 2, 3, 4], b: [1, 2, 3, 4] }, { a: [2, 3, 5, 7], b: [1, 4, 6, 9] }, { a: [-3, 0, 2, 5], b: [-2, 1, 4, 6] }];
  const mn = (x) => String(x).replace("-", "−");
  /* nome: "Casar duas listas: a soma dos produtos em cada arrumação" · matéria: Matemática · tema: DES03 */
  SIM.olRearranjo = (el, F) => { let set = 0, p = [2, 0, 3, 1], sel = -1, sem = 7;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${LISTAS.map((l, i) => `<button class="bt peq" data-c="${i}">a = (${l.a.map(mn).join(", ")}), b = (${l.b.map(mn).join(", ")})</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="mesma">mesma ordem</button><button class="bt peq" data-b="oposta">ordem oposta</button><button class="bt peq" data-b="emb">embaralhar</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const { a, b } = LISTAS[set], todas = O.perms(4).map((w) => O.somaPerm(a, b, w)); return { set, a: a.slice(), b: b.slice(), p: p.slice(), linha: p.map((i) => b[i]), soma: O.somaPerm(a, b, p), max: Math.max(...todas), min: Math.min(...todas), todas, distintas: [...new Set(todas)].sort((x, y) => x - y) }; };
    const poe = (o) => { if (o.set != null) set = Math.max(0, Math.min(2, +o.set)); if (o.p) p = o.p.slice(); sel = -1; desenha(); };
    const troca = (i, j) => { const w = p.slice(); [w[i], w[j]] = [w[j], w[i]]; p = w; };
    const desenha = () => { const e = est(), W = 560, H = 250, cx = (i) => 130 + i * 100; el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c === set)));
      let s = T(40, 44, "a", { f: 13, w: 700, c: "var(--ink2)" }) + T(40, 124, "b", { f: 13, w: 700, c: "var(--ink2)" }) + T(40, 172, "produto", { f: 11, c: "var(--ink2)" });
      e.a.forEach((x, i) => { const y = e.linha[i]; s += `<line x1="${cx(i)}" y1="62" x2="${cx(i)}" y2="98" style="stroke:var(--line);stroke-width:1.5"/><rect x="${cx(i) - 30}" y="22" width="60" height="40" rx="8" style="fill:var(--card2);stroke:var(--mod);stroke-width:1.5"/>` + T(cx(i), 48, mn(x), { f: 17, w: 700 }) + `<rect data-k="${i}" x="${cx(i) - 30}" y="98" width="60" height="40" rx="8" style="fill:var(--card2);stroke:${sel === i ? "var(--warn)" : "var(--ok)"};stroke-width:${sel === i ? 3 : 1.5};cursor:pointer"/>` + T(cx(i), 124, mn(y), { f: 17, w: 700 }) + T(cx(i), 172, mn(x * y), { f: 13, c: "var(--ink2)" }); });
      const x0 = 60, x1 = 500, yl = 218, X = (v) => (e.max === e.min ? x0 : x0 + ((v - e.min) / (e.max - e.min)) * (x1 - x0)); s += `<line x1="${x0}" y1="${yl}" x2="${x1}" y2="${yl}" style="stroke:var(--line);stroke-width:1.5"/>`;
      e.distintas.forEach((v) => { s += `<line data-t="${v}" x1="${X(v).toFixed(1)}" y1="${yl - 5}" x2="${X(v).toFixed(1)}" y2="${yl + 5}" style="stroke:var(--ink2);stroke-width:1.5"/>`; });
      s += T(x0, yl + 22, "mín " + mn(e.min), { f: 11, c: "var(--ink2)" }) + T(x1, yl + 22, "máx " + mn(e.max), { f: 11, c: "var(--ink2)" }) + `<circle data-at="1" cx="${X(e.soma).toFixed(1)}" cy="${yl}" r="6" style="fill:var(--warn);stroke:var(--bg);stroke-width:1.5"/>`;
      q("[data-v=pal]").innerHTML = svg(W, H, s); el.querySelectorAll("rect[data-k]").forEach((r) => r.addEventListener("click", () => { const k = +r.dataset.k; if (sel < 0) sel = k; else { if (sel !== k) troca(sel, k); sel = -1; } desenha(); }));
      q("[data-v=lt]").innerHTML = vis("soma dos produtos", mn(e.soma)) + vis("menor possível", mn(e.min)) + vis("maior possível", mn(e.max));
      const cres = e.linha.every((x, i) => i === 0 || e.linha[i - 1] <= x), dec2 = e.linha.every((x, i) => i === 0 || e.linha[i - 1] >= x);
      q("[data-v=st]").innerHTML = `Clique em duas casas verdes para trocá-las de lugar. A linha de baixo mostra as ${e.distintas.length} somas diferentes que as 24 arrumações produzem; a bolinha é a soma de agora (${mn(e.soma)}). ` + (cres ? `As duas listas estão na <b>mesma ordem</b>: é a maior soma possível.` : dec2 ? `As listas estão em <b>ordens opostas</b>: é a menor soma possível.` : `Nem a maior nem a menor. Procure duas casas verdes fora de ordem (a maior à esquerda) e troque: a soma não diminui.`); };
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ set: +b.dataset.c })));
    q("[data-b=mesma]").addEventListener("click", () => poe({ p: [0, 1, 2, 3] })); q("[data-b=oposta]").addEventListener("click", () => poe({ p: [3, 2, 1, 0] }));
    const rnd = () => { sem = (sem * 1103515245 + 12345) % 2147483648; return sem / 2147483648; };
    q("[data-b=emb]").addEventListener("click", () => { const w = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; } poe({ p: w }); });
    SIM.olRearranjo._ult = { poe, est, semente: (n) => { sem = n; } }; desenha(); };

  /* nome: "Chebyshev: n vezes a soma dos produtos contra o produto das somas" · matéria: Matemática · tema: DES03 */
  SIM.olChebyshev = (el, F) => { let a = [1, 2, 6], b = [2, 3, 4];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${[0, 1, 2].map((i) => sl("a" + i, "a" + "₁₂₃"[i], 0, 9, a[i], 64)).join("")}</div><div class="bts" style="margin-top:8px">${[0, 1, 2].map((i) => sl("b" + i, "b" + "₁₂₃"[i], 0, 9, b[i], 64)).join("")}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const pares = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => (a[i] - a[j]) * (b[i] - b[j])), esq = 3 * (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), dir = (a[0] + a[1] + a[2]) * (b[0] + b[1] + b[2]); return { a: a.slice(), b: b.slice(), esq, dir, dif: esq - dir, pares, tipo: pares.every((x) => x >= 0) ? "mesma" : pares.every((x) => x <= 0) ? "oposta" : "mista" }; };
    const poe = (o) => { const lim = (x) => Math.max(0, Math.min(9, Math.round(+x))); if (o.a) a = o.a.map(lim); if (o.b) b = o.b.map(lim); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 210, u = 9, yb1 = 100, yb2 = 100; [0, 1, 2].forEach((i) => { q(`[data-v=a${i}]`).value = String(a[i]); q(`[data-r=a${i}]`).textContent = a[i]; q(`[data-v=b${i}]`).value = String(b[i]); q(`[data-r=b${i}]`).textContent = b[i]; });
      let s = ""; [0, 1, 2].forEach((i) => { const x = 60 + i * 70; s += `<rect x="${x}" y="${yb1 - a[i] * u}" width="22" height="${a[i] * u + 1}" style="fill:var(--mod)"/><rect x="${x + 26}" y="${yb2 - b[i] * u}" width="22" height="${b[i] * u + 1}" style="fill:var(--ok)"/>` + T(x + 11, yb1 + 16, "a" + "₁₂₃"[i], { f: 11, c: "var(--ink2)" }) + T(x + 37, yb1 + 16, "b" + "₁₂₃"[i], { f: 11, c: "var(--ink2)" }); });
      s += T(410, 26, "pares (i, j): (aᵢ − aⱼ)(bᵢ − bⱼ)", { f: 11, c: "var(--ink2)" }); [[0, 1], [0, 2], [1, 2]].forEach(([i, j], k) => { const v = e.pares[k]; s += T(330, 56 + k * 26, `(${i + 1}, ${j + 1})`, { f: 12, c: "var(--ink2)" }) + T(430, 56 + k * 26, `(${mn(a[i] - a[j])}) · (${mn(b[i] - b[j])})`, { f: 12 }) + `<text data-par="${k}" x="520" y="${56 + k * 26}" text-anchor="middle" style="font:700 13px Inter,system-ui,sans-serif;fill:${v > 0 ? "var(--ok)" : v < 0 ? "var(--bad)" : "var(--ink2)"}">${mn(v)}</text>`; });
      s += `<line x1="300" y1="126" x2="545" y2="126" style="stroke:var(--line)"/>` + T(430, 146, "soma dos três", { f: 12, c: "var(--ink2)" }) + T(520, 146, mn(e.pares[0] + e.pares[1] + e.pares[2]), { f: 13, w: 700 });
      q("[data-v=pal]").innerHTML = svg(W, H - 40, s);
      q("[data-v=lt]").innerHTML = vis("3 · (a₁b₁ + a₂b₂ + a₃b₃)", e.esq) + vis("(a₁ + a₂ + a₃)(b₁ + b₂ + b₃)", e.dir) + vis("diferença", mn(e.dif));
      q("[data-v=st]").innerHTML = `A diferença entre os dois lados é sempre a soma dos três produtos da tabela: ${mn(e.dif)}. ` + (e.tipo === "mesma" ? `As listas estão na <b>mesma ordem</b> (nenhum produto negativo): o lado esquerdo é maior ou igual. É a desigualdade de Chebyshev.` : e.tipo === "oposta" ? `As listas estão em <b>ordens opostas</b> (nenhum produto positivo): o lado esquerdo é menor ou igual.` : `As listas estão <b>misturadas</b> (há produto positivo e produto negativo): Chebyshev não garante nada, e o sinal da diferença depende dos números.`); };
    [0, 1, 2].forEach((i) => { q(`[data-v=a${i}]`).addEventListener("input", (ev) => { const w = a.slice(); w[i] = ev.target.value; poe({ a: w }); }); q(`[data-v=b${i}]`).addEventListener("input", (ev) => { const w = b.slice(); w[i] = ev.target.value; poe({ b: w }); }); });
    SIM.olChebyshev._ult = { poe, est }; desenha(); };
  /* ---------- DES04: Jensen e convexidade ---------- */
  const rad = (g) => (g * Math.PI) / 180;
  O.FCONV = [{ id: "quad", nome: "x²", f: (x) => x * x, lo: -4, hi: 4, tipo: "convexa" }, { id: "inv", nome: "1/x", f: (x) => 1 / x, lo: 0.5, hi: 6, tipo: "convexa" }, { id: "raiz", nome: "√x", f: (x) => Math.sqrt(x), lo: 0, hi: 9, tipo: "côncava" }, { id: "sen", nome: "sen x (x em graus)", f: (x) => Math.sin(rad(x)), lo: 0, hi: 180, tipo: "côncava" }, { id: "cubo", nome: "x³", f: (x) => x * x * x, lo: -2, hi: 2, tipo: "nenhuma" }];
  /* nome: "Corda e curva: a função no ponto médio contra a média da função" · matéria: Matemática · tema: DES04 */
  SIM.olConvexa = (el, F) => { let k = 0, p = 15, q = 90, t = 50;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${O.FCONV.map((g, i) => `<button class="bt peq" data-c="${i}">${g.nome}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("p", "ponto 1", 0, 100, p, 110)}${sl("q", "ponto 2", 0, 100, q, 110)}${sl("t", "peso do ponto 1 (%)", 0, 100, t, 110)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const qs = (s) => el.querySelector(s);
    const est = () => { const g = O.FCONV[k], x1 = g.lo + ((g.hi - g.lo) * p) / 100, x2 = g.lo + ((g.hi - g.lo) * q) / 100, w = t / 100, xm = w * x1 + (1 - w) * x2, corda = w * g.f(x1) + (1 - w) * g.f(x2), curva = g.f(xm); return { id: g.id, tipo: g.tipo, x1, x2, w, xm, corda, curva, folga: corda - curva }; };
    const poe = (o) => { if (o.k != null) k = Math.max(0, Math.min(O.FCONV.length - 1, +o.k)); const lim = (x) => Math.max(0, Math.min(100, Math.round(+x))); if (o.p != null) p = lim(o.p); if (o.q != null) q = lim(o.q); if (o.t != null) t = lim(o.t); desenha(); };
    const desenha = () => { const e = est(), g = O.FCONV[k], W = 560, H = 250, x0 = 50, x1 = 520, y0 = 22, y1 = 220; el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c === k))); [["p", p], ["q", q], ["t", t]].forEach(([n, v]) => { qs(`[data-v=${n}]`).value = String(v); qs(`[data-r=${n}]`).textContent = v; });
      const N = 160, ys = []; for (let i = 0; i <= N; i++) ys.push(g.f(g.lo + ((g.hi - g.lo) * i) / N)); const ymin = Math.min(...ys), ymax = Math.max(...ys), X = (x) => x0 + ((x - g.lo) / (g.hi - g.lo)) * (x1 - x0), Y = (y) => y1 - ((y - ymin) / (ymax - ymin)) * (y1 - y0);
      let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" style="fill:none;stroke:var(--line)"/><polyline data-curva="1" points="${ys.map((y, i) => `${X(g.lo + ((g.hi - g.lo) * i) / N).toFixed(1)},${Y(y).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--mod);stroke-width:2.2"/>`;
      s += `<line data-corda="1" x1="${X(e.x1).toFixed(1)}" y1="${Y(g.f(e.x1)).toFixed(1)}" x2="${X(e.x2).toFixed(1)}" y2="${Y(g.f(e.x2)).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.6"/><line x1="${X(e.xm).toFixed(1)}" y1="${Y(e.corda).toFixed(1)}" x2="${X(e.xm).toFixed(1)}" y2="${Y(e.curva).toFixed(1)}" style="stroke:var(--warn);stroke-width:2;stroke-dasharray:3 3"/>`;
      s += `<circle cx="${X(e.x1).toFixed(1)}" cy="${Y(g.f(e.x1)).toFixed(1)}" r="4.5" style="fill:var(--ink)"/><circle cx="${X(e.x2).toFixed(1)}" cy="${Y(g.f(e.x2)).toFixed(1)}" r="4.5" style="fill:var(--ink)"/><circle data-pc="1" cx="${X(e.xm).toFixed(1)}" cy="${Y(e.corda).toFixed(1)}" r="5" style="fill:var(--warn)"/><circle data-pf="1" cx="${X(e.xm).toFixed(1)}" cy="${Y(e.curva).toFixed(1)}" r="5" style="fill:var(--ok)"/>`;
      s += T(x0, y1 + 16, dec(g.lo, 1).replace("-", "−"), { f: 10, c: "var(--ink2)" }) + T(x1, y1 + 16, dec(g.hi, 1), { f: 10, c: "var(--ink2)" });
      qs("[data-v=pal]").innerHTML = svg(W, H, s); const m = (x) => dec(x, 3).replace("-", "−");
      qs("[data-v=lt]").innerHTML = vis("ponto médio (com peso)", m(e.xm)) + vis("na corda: média dos f", m(e.corda)) + vis("na curva: f da média", m(e.curva));
      const f = e.folga, zero = Math.abs(f) < 5e-7;
      qs("[data-v=st]").innerHTML = `Bolinha amarela: a média (com peso) dos valores da função, sobre a corda. Bolinha verde: a função calculada na média. ` + (g.tipo === "convexa" ? `Esta função é <b>convexa</b> no trecho: a corda nunca fica abaixo da curva` : g.tipo === "côncava" ? `Esta função é <b>côncava</b> no trecho: a corda nunca fica acima da curva` : `Esta função <b>não é convexa nem côncava</b> no trecho todo: a corda pode ficar acima ou abaixo, conforme os pontos`) + (zero ? `. Agora as duas bolinhas coincidem (pontos iguais ou peso na ponta).` : `. Agora a corda está ${m(Math.abs(f))} ${f > 0 ? "acima" : "abaixo"} da curva.`); };
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ k: +b.dataset.c }))); ["p", "q", "t"].forEach((n) => qs(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olConvexa._ult = { poe, est }; desenha(); };

  /* nome: "Triângulo: a soma dos senos dos três ângulos" · matéria: Matemática · tema: DES04 */
  SIM.olTriSenos = (el, F) => { let A = 40, B = 110;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("A", "ângulo A (°)", 1, 178, A, 150)}${sl("B", "ângulo B (°)", 1, 178, B, 150)}<button class="bt peq" data-b="eq">equilátero</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const C = 180 - A - B, soma = Math.sin(rad(A)) + Math.sin(rad(B)) + Math.sin(rad(C)); return { A, B, C, soma, teto: 3 * Math.sin(rad(60)), media: soma / 3, eq: A === 60 && B === 60 }; };
    const poe = (o) => { let a = o.A != null ? Math.round(+o.A) : A, b = o.B != null ? Math.round(+o.B) : B; a = Math.max(1, Math.min(178, a)); b = Math.max(1, Math.min(178, b)); if (a + b > 179) { if (o.B != null && o.A == null) a = 179 - b; else b = 179 - a; } A = a; B = b; desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 230; q("[data-v=A]").value = String(A); q("[data-r=A]").textContent = A; q("[data-v=B]").value = String(B); q("[data-r=B]").textContent = B;
      // triângulo com base fixa: A à esquerda, B à direita
      const bx = 30, by = 190, bw = 190, ta = Math.tan(rad(A)), tb = Math.tan(rad(B)); let px, py; { const sa = Math.sin(rad(A)), sb = Math.sin(rad(B)), sc = Math.sin(rad(e.C)), lado = sb / sc; px = lado * Math.cos(rad(A)); py = lado * Math.sin(rad(A)); }
      const xs = [0, 1, px], esc = Math.min(bw / (Math.max(...xs) - Math.min(...xs)), 150 / py), ox = bx - Math.min(...xs) * esc + (bw - (Math.max(...xs) - Math.min(...xs)) * esc) / 2, PX = (x) => ox + x * esc, PY = (y) => by - y * esc;
      let s = `<polygon data-tri="1" points="${PX(0).toFixed(1)},${PY(0).toFixed(1)} ${PX(1).toFixed(1)},${PY(0).toFixed(1)} ${PX(px).toFixed(1)},${PY(py).toFixed(1)}" style="fill:var(--mod);fill-opacity:.14;stroke:var(--mod);stroke-width:2"/>` + T(PX(0) - 4, by + 16, "A", { f: 12, w: 700 }) + T(PX(1) + 4, by + 16, "B", { f: 12, w: 700 }) + T(PX(px), PY(py) - 8, "C", { f: 12, w: 700 });
      // curva do seno
      const x0 = 300, x1 = 540, y0 = 40, y1 = 180, X = (g) => x0 + (g / 180) * (x1 - x0), Y = (v) => y1 - v * (y1 - y0); let pts = ""; for (let g = 0; g <= 180; g += 3) pts += `${X(g).toFixed(1)},${Y(Math.sin(rad(g))).toFixed(1)} `;
      s += `<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" style="stroke:var(--line)"/><polyline points="${pts}" style="fill:none;stroke:var(--ink2);stroke-width:1.6"/>` + T(x0, y1 + 16, "0°", { f: 10, c: "var(--ink2)" }) + T(x1, y1 + 16, "180°", { f: 10, c: "var(--ink2)" }) + T(X(60), y1 + 16, "60°", { f: 10, c: "var(--ink2)" });
      [["A", A], ["B", B], ["C", e.C]].forEach(([n, g]) => { s += `<circle data-ang="${n}" cx="${X(g).toFixed(1)}" cy="${Y(Math.sin(rad(g))).toFixed(1)}" r="4.5" style="fill:var(--mod)"/>` + T(X(g), Y(Math.sin(rad(g))) - 9, n, { f: 11, w: 700 }); });
      s += `<line x1="${X(60)}" y1="${Y(Math.sin(rad(60))).toFixed(1)}" x2="${X(60)}" y2="${Y(e.media).toFixed(1)}" style="stroke:var(--warn);stroke-width:2;stroke-dasharray:3 3"/><circle data-med="1" cx="${X(60)}" cy="${Y(e.media).toFixed(1)}" r="5" style="fill:var(--warn)"/><circle cx="${X(60)}" cy="${Y(Math.sin(rad(60))).toFixed(1)}" r="5" style="fill:var(--ok)"/>`;
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis("A, B, C", `${A}°, ${B}°, ${e.C}°`) + vis("sen A + sen B + sen C", dec(e.soma, 4)) + vis("teto: 3 · sen 60°", dec(e.teto, 4));
      q("[data-v=st]").innerHTML = `Os três ângulos somam 180°, então a média deles é sempre 60°. À direita: os três pontos sobre a curva do seno, a média das três alturas (amarelo) e o seno da média (verde). Como o seno é côncavo de 0° a 180°, o amarelo nunca passa do verde: a soma dos senos é no máximo 3 · sen 60° ≈ 2,5981. ` + (e.eq ? `No triângulo <b>equilátero</b> os dois coincidem: é o máximo.` : `Agora faltam ${dec(e.teto - e.soma, 4)} para o teto.`); };
    q("[data-v=A]").addEventListener("input", (ev) => poe({ A: ev.target.value })); q("[data-v=B]").addEventListener("input", (ev) => poe({ B: ev.target.value })); q("[data-b=eq]").addEventListener("click", () => poe({ A: 60, B: 60 }));
    SIM.olTriSenos._ult = { poe, est }; desenha(); };
  /* ---------- CBO01: Bijeções ---------- */
  O.binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  /* grade m × n (m passos para a direita, n para cima) com o caminho da palavra (letras D e C). o = { leg, u, diag } */
  O.caminho = (m, n, pal, D, o = {}) => { const W = 560, u = o.u || Math.min(44, 300 / m, 150 / n), x0 = (W - m * u) / 2, y0 = 14, H = y0 + n * u + (o.leg ? 34 : 16), X = (x) => x0 + x * u, Y = (y) => y0 + (n - y) * u; let s = "";
    for (let i = 0; i <= m; i++) s += `<line x1="${X(i).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(i).toFixed(1)}" y2="${Y(n).toFixed(1)}" style="stroke:var(--line2);stroke-width:1"/>`;
    for (let j = 0; j <= n; j++) s += `<line x1="${X(0).toFixed(1)}" y1="${Y(j).toFixed(1)}" x2="${X(m).toFixed(1)}" y2="${Y(j).toFixed(1)}" style="stroke:var(--line2);stroke-width:1"/>`;
    if (o.diag) s += `<line x1="${X(0).toFixed(1)}" y1="${Y(0).toFixed(1)}" x2="${X(Math.min(m, n)).toFixed(1)}" y2="${Y(Math.min(m, n)).toFixed(1)}" style="stroke:var(--warn);stroke-width:1.5;stroke-dasharray:5 4"/>`;
    let x = 0, y = 0, pts = `${X(0).toFixed(1)},${Y(0).toFixed(1)}`; for (const c of pal || "") { if (c === "D") x++; else y++; pts += ` ${X(x).toFixed(1)},${Y(y).toFixed(1)}`; }
    if (pal) s += `<polyline data-cam="1" points="${pts}" style="fill:none;stroke:var(--mod);stroke-width:3.2;stroke-linejoin:round;stroke-linecap:round"/><circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" style="fill:var(--mod)"/>`;
    s += `<circle cx="${X(0).toFixed(1)}" cy="${Y(0).toFixed(1)}" r="4" style="fill:var(--ink)"/><circle cx="${X(m).toFixed(1)}" cy="${Y(n).toFixed(1)}" r="4" style="fill:var(--ok)"/>`;
    if (o.leg) s += T(W / 2, H - 10, o.leg, { f: 12, c: "var(--ink2)" });
    return svg(W, H, s, D); };
  /* nome: "Caminho, palavra e subconjunto: três jeitos de escrever a mesma coisa" · matéria: Matemática · tema: CBO01 */
  SIM.olBijCaminho = (el, F) => { let m = 3, n = 2, pal = "DCD";
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("m", "passos para a direita", 1, 5, m, 90)}${sl("n", "passos para cima", 1, 4, n, 90)}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="D">→ direita (D)</button><button class="bt peq" data-b="C">↑ cima (C)</button><button class="bt peq" data-b="ap">apagar o último</button><button class="bt peq" data-b="li">limpar</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const conta = (c) => pal.split("").filter((x) => x === c).length;
    const est = () => ({ m, n, pal, nD: conta("D"), nC: conta("C"), completo: pal.length === m + n, sub: pal.split("").map((c, i) => (c === "C" ? i + 1 : 0)).filter(Boolean), total: O.binom(m + n, n) });
    const cabe = (w) => w.split("").filter((x) => x === "D").length <= m && w.split("").filter((x) => x === "C").length <= n && /^[DC]*$/.test(w);
    const poe = (o) => { if (o.m != null) m = Math.max(1, Math.min(5, Math.round(+o.m))); if (o.n != null) n = Math.max(1, Math.min(4, Math.round(+o.n))); if (o.pal != null && cabe(o.pal)) pal = o.pal; while (!cabe(pal)) pal = pal.slice(0, -1); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=m]").value = String(m); q("[data-r=m]").textContent = m; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; q("[data-b=D]").disabled = e.nD >= m; q("[data-b=C]").disabled = e.nC >= n; q("[data-b=ap]").disabled = !pal.length;
      q("[data-v=pal]").innerHTML = O.caminho(m, n, pal, null, { u: Math.min(46, 300 / m, 170 / n) });
      q("[data-v=lt]").innerHTML = vis("palavra", pal || "(vazia)") + vis("posições das letras C", e.completo ? `{${e.sub.join(", ")}}` : "…") + vis(`caminhos ao todo: C(${m + n}, ${n})`, e.total);
      q("[data-v=st]").innerHTML = e.completo ? `Caminho completo. A palavra <b>${pal}</b> tem ${m + n} letras, ${n} delas C; as posições dos C formam o subconjunto {${e.sub.join(", ")}} de {1, …, ${m + n}}. Cada caminho dá um subconjunto de ${n} posições e cada subconjunto dá um caminho: por isso os caminhos são C(${m + n}, ${n}) = ${e.total}.` : `Monte um caminho do ponto branco ao verde com os botões: faltam ${m - e.nD} passo(s) para a direita e ${n - e.nC} para cima. Cada passo é uma letra da palavra.`; };
    q("[data-v=m]").addEventListener("input", (ev) => poe({ m: ev.target.value })); q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    q("[data-b=D]").addEventListener("click", () => poe({ pal: pal + "D" })); q("[data-b=C]").addEventListener("click", () => poe({ pal: pal + "C" })); q("[data-b=ap]").addEventListener("click", () => poe({ pal: pal.slice(0, -1) })); q("[data-b=li]").addEventListener("click", () => poe({ pal: "" }));
    SIM.olBijCaminho._ult = { poe, est }; desenha(); };

  /* nome: "Pares e ímpares: casando os subconjuntos pelo elemento 1" · matéria: Matemática · tema: CBO01 */
  SIM.olBijParImpar = (el, F) => { let n = 4, sel = 5;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "n", 1, 5, n, 90)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const tam = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }, nome = (x) => { const v = []; for (let i = 0; i < n; i++) if (x & (1 << i)) v.push(i + 1); return v.length ? `{${v.join(", ")}}` : "∅"; };
    const est = () => { const pares = []; for (let x = 0; x < 1 << n; x++) if (tam(x) % 2 === 0) pares.push([x, x ^ 1]); return { n, pares, nPar: pares.length, nImpar: (1 << n) - pares.length, sel, parceiro: sel ^ 1, nomeSel: nome(sel), nomePar: nome(sel ^ 1) }; };
    const poe = (o) => { if (o.n != null) n = Math.max(1, Math.min(5, Math.round(+o.n))); if (o.sel != null) sel = +o.sel; sel = Math.max(0, Math.min((1 << n) - 1, sel)); desenha(); };
    const desenha = () => { const e = est(), lin = e.pares.length, cols = lin > 8 ? 2 : 1, porCol = Math.ceil(lin / cols), dy = 24, W = 560, H = 40 + porCol * dy; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = ""; for (let c = 0; c < cols; c++) { const xb = cols === 1 ? 140 : 20 + c * 275; s += T(xb + 60, 18, "tamanho par", { f: 11, c: "var(--ink2)", w: 600 }) + T(xb + 200, 18, "tamanho ímpar", { f: 11, c: "var(--ink2)", w: 600 }); }
      e.pares.forEach(([a, b], i) => { const c = Math.floor(i / porCol), k = i % porCol, xb = cols === 1 ? 140 : 20 + c * 275, y = 42 + k * dy, at = sel === a || sel === b; const caixa = (x, v) => `<g data-s="${v}" style="cursor:pointer"><rect x="${x - 54}" y="${y - 15}" width="108" height="20" rx="6" style="fill:var(--card2);stroke:${sel === v ? "var(--warn)" : at ? "var(--ok)" : "var(--line)"};stroke-width:${at ? 2 : 1}"/>${T(x, y, nome(v), { f: 11.5, w: at ? 700 : 500 })}</g>`;
        s += `<line x1="${xb + 114}" y1="${y - 5}" x2="${xb + 146}" y2="${y - 5}" style="stroke:${at ? "var(--ok)" : "var(--line)"};stroke-width:${at ? 2 : 1}"/>` + caixa(xb + 60, a) + caixa(xb + 200, b); });
      q("[data-v=pal]").innerHTML = svg(W, H, s); el.querySelectorAll("g[data-s]").forEach((g) => g.addEventListener("click", () => poe({ sel: +g.dataset.s })));
      q("[data-v=lt]").innerHTML = vis("subconjuntos de tamanho par", e.nPar) + vis("de tamanho ímpar", e.nImpar) + vis("ao todo: 2ⁿ", 1 << n);
      q("[data-v=st]").innerHTML = `A regra do casamento: <b>se o 1 está no subconjunto, tire; se não está, ponha</b>. O tamanho muda de exatamente um, então par vira ímpar e ímpar vira par. Escolhido: ${e.nomeSel}, que casa com ${e.nomePar}; aplicar a regra de novo volta ao primeiro. Cada linha é um casal, ninguém fica sozinho: há ${e.nPar} de cada lado, metade de ${1 << n}.`; };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olBijParImpar._ult = { poe, est }; desenha(); };
  /* ---------- CBO02: Recorrências ---------- */
  O.ladrilhos = (n) => (n === 0 ? [[]] : n < 0 ? [] : O.ladrilhos(n - 1).map((w) => [1].concat(w)).concat(O.ladrilhos(n - 2).map((w) => [2].concat(w))));
  O.recLin = (p, q, a0, a1, N) => { const t = [a0, a1]; for (let i = 2; i < N; i++) t.push(p * t[i - 1] + q * t[i - 2]); return t.slice(0, N); };
  /* faixa 1 × n ladrilhada: w = lista de 1 e 2. Devolve o trecho de SVG (sem a moldura). */
  O.faixa = (w, x, y, u, h) => { let s = "", k = 0; w.forEach((t) => { s += `<rect x="${(x + k * u + 1).toFixed(1)}" y="${y}" width="${(t * u - 2).toFixed(1)}" height="${h}" rx="3" style="fill:${t === 1 ? "var(--mod)" : "var(--ok)"};fill-opacity:${t === 1 ? 0.75 : 0.55};stroke:var(--bg);stroke-width:.6"/>`; k += t; }); return s; };
  /* nome: "Ladrilhar a faixa 1 × n: separar pelo primeiro ladrilho" · matéria: Matemática · tema: CBO02 */
  SIM.olRecLadrilho = (el, F) => { let n = 5;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "comprimento n", 1, 7, n, 130)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const lista = O.ladrilhos(n), com1 = lista.filter((w) => w[0] === 1), com2 = lista.filter((w) => w[0] === 2); return { n, lista, total: lista.length, com1: com1.length, com2: com2.length, ant1: O.ladrilhos(n - 1).length, ant2: n >= 2 ? O.ladrilhos(n - 2).length : 0 }; };
    const poe = (o) => { if (o.n != null) n = Math.max(1, Math.min(7, Math.round(+o.n))); desenha(); };
    const desenha = () => { const e = est(), W = 560, u = 22, dy = 19, g1 = e.lista.filter((w) => w[0] === 1), g2 = e.lista.filter((w) => w[0] === 2), H = 44 + Math.max(g1.length, g2.length, 1) * dy; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = T(140, 18, `começam com quadrado: ${g1.length}`, { f: 11.5, c: "var(--ink2)", w: 600 }) + T(420, 18, `começam com dominó: ${g2.length}`, { f: 11.5, c: "var(--ink2)", w: 600 });
      g1.forEach((w, i) => { s += `<g data-l="1">${O.faixa(w, 140 - (n * u) / 2, 30 + i * dy, u, 14)}</g>`; }); g2.forEach((w, i) => { s += `<g data-l="2">${O.faixa(w, 420 - (n * u) / 2, 30 + i * dy, u, 14)}</g>`; });
      if (!g2.length) s += T(420, 44, "nenhum (a faixa é curta demais)", { f: 11, c: "var(--ink2)" });
      q("[data-v=pal]").innerHTML = svg(W, H, s);
      q("[data-v=lt]").innerHTML = vis(`faixa 1 × ${n}: total`, e.total) + vis(`faixa 1 × ${n - 1}`, e.ant1) + vis(`faixa 1 × ${n - 2 < 0 ? "…" : n - 2}`, n >= 2 ? e.ant2 : "sem");
      q("[data-v=st]").innerHTML = `Ladrilho curto = quadrado (1 × 1); ladrilho comprido = dominó (1 × 2). Tirando o <b>primeiro</b> ladrilho de cada linha, sobra um ladrilhamento menor: à esquerda, todos os da faixa 1 × ${n - 1} (${e.ant1}); à direita, todos os da faixa 1 × ${n - 2} (${n >= 2 ? e.ant2 : 0}).` + (n >= 2 ? ` Por isso ${e.total} = ${e.ant1} + ${e.ant2}: cada termo é a soma dos dois anteriores.` : ``); };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olRecLadrilho._ult = { poe, est }; desenha(); };

  /* nome: "Recorrência linear de 2ª ordem: os termos e a fórmula fechada" · matéria: Matemática · tema: CBO02 */
  SIM.olRecLinear = (el, F) => { let p = 1, qq = 1, a0 = 1, a1 = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("p", "p", -4, 5, p, 90)}${sl("q", "q", -6, 6, qq, 90)}</div><div class="bts" style="margin-top:8px">${sl("a0", "a₀", -3, 5, a0, 90)}${sl("a1", "a₁", -3, 5, a1, 90)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), N = 10;
    const est = () => { const t = O.recLin(p, qq, a0, a1, N), disc = p * p + 4 * qq; let tipo, r1 = null, r2 = null, A = null, B = null, fecha = null;
      if (disc > 0) { tipo = "duas"; r1 = (p + Math.sqrt(disc)) / 2; r2 = (p - Math.sqrt(disc)) / 2; B = (a1 - a0 * r1) / (r2 - r1); A = a0 - B; fecha = t.map((_, i) => A * Math.pow(r1, i) + B * Math.pow(r2, i)); }
      else if (disc === 0) { tipo = "dupla"; r1 = r2 = p / 2; A = a0; B = r1 === 0 ? 0 : a1 / r1 - a0; fecha = r1 === 0 ? null : t.map((_, i) => (A + B * i) * Math.pow(r1, i)); }
      else tipo = "complexas";
      return { p, q: qq, a0, a1, t, disc, tipo, r1, r2, A, B, fecha, erro: fecha ? Math.max(...fecha.map((x, i) => Math.abs(x - t[i]))) : null }; };
    const poe = (o) => { const lim = (x, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+x))); if (o.p != null) p = lim(o.p, -4, 5); if (o.q != null) qq = lim(o.q, -6, 6); if (o.a0 != null) a0 = lim(o.a0, -3, 5); if (o.a1 != null) a1 = lim(o.a1, -3, 5); desenha(); };
    const desenha = () => { const e = est(), W = 560, H = 96, cw = 50; [["p", p], ["q", qq], ["a0", a0], ["a1", a1]].forEach(([k, v]) => { q(`[data-v=${k}]`).value = String(v); q(`[data-r=${k}]`).textContent = mn(v); });
      let s = T(34, 34, "n", { f: 12, c: "var(--ink2)", w: 600 }) + T(34, 68, "aₙ", { f: 12, c: "var(--ink2)", w: 600 }) + `<line x1="14" y1="45" x2="546" y2="45" style="stroke:var(--line)"/>`;
      e.t.forEach((v, i) => { const tx = mn(v); s += T(60 + cw * i + cw / 2, 34, i, { f: 12, c: "var(--ink2)" }) + `<text data-t="${i}" x="${60 + cw * i + cw / 2}" y="68" text-anchor="middle" style="font:700 ${tx.length > 6 ? 9.5 : tx.length > 4 ? 11 : 13}px Inter,system-ui,sans-serif;fill:var(--ink)">${tx}</text>`; });
      q("[data-v=pal]").innerHTML = svg(W, H, s); const cf = (ts) => { let o = ""; ts.forEach(([c, v]) => { if (!c) return; const m = Math.abs(c), corpo = v ? (m === 1 ? "" : m + "·") + v : String(m); o += o ? (c < 0 ? " − " : " + ") + corpo : (c < 0 ? "−" : "") + corpo; }); return o || "0"; }, d3 = (x) => dec(x, 3).replace("-", "−");
      q("[data-v=lt]").innerHTML = vis("recorrência", `aₙ = ${cf([[p, "aₙ₋₁"], [qq, "aₙ₋₂"]])}`) + vis("equação característica", `r² = ${cf([[p, "r"], [qq, ""]])}`) + vis("raízes", e.tipo === "complexas" ? "não reais" : e.tipo === "dupla" ? d3(e.r1) + " (dupla)" : `${d3(e.r1)} e ${d3(e.r2)}`);
      q("[data-v=st]").innerHTML = e.tipo === "duas" ? `Duas raízes reais diferentes: a fórmula fechada é aₙ = A·r₁ⁿ + B·r₂ⁿ, com A = ${d3(e.A)} e B = ${d3(e.B)} tirados de a₀ e a₁. Conferência: nos ${N} termos da tabela, a maior diferença entre a fórmula e a recorrência é ${e.erro < 1e-6 ? "menor que 0,000001" : d3(e.erro)}.` : e.tipo === "dupla" ? (e.fecha ? `Raiz dupla r = ${d3(e.r1)}: a fórmula fechada é aₙ = (A + B·n)·rⁿ, com A = ${d3(e.A)} e B = ${d3(e.B)}. Conferência nos ${N} termos: maior diferença ${e.erro < 1e-6 ? "menor que 0,000001" : d3(e.erro)}.` : `Aqui p = 0 e q = 0: todos os termos a partir de a₂ são zero.`) : `O discriminante p² + 4q = ${mn(e.disc)} é negativo: as raízes não são reais. A recorrência continua valendo (a tabela está certa), mas a fórmula fechada usa números complexos e fica fora deste laboratório.`; };
    ["p", "q", "a0", "a1"].forEach((k) => q(`[data-v=${k}]`).addEventListener("input", (ev) => poe({ [k]: ev.target.value })));
    SIM.olRecLinear._ult = { poe, est }; desenha(); };
  /* ---------- CBO03: funções geradoras ---------- */
  /* polinômios como listas de coeficientes (índice = expoente) */
  O.pmul = (a, b) => { const o = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => { if (x) b.forEach((y, j) => (o[i + j] += x * y)); }); return o; };
  O.ppow = (a, k) => { let o = [1]; for (let i = 0; i < k; i++) o = O.pmul(o, a); return o; };
  /* coeficientes de 1/((1 − x^c1)(1 − x^c2)…) até x^N: modos de pagar cada valor com as moedas dadas */
  O.troco = (moedas, N) => { const o = Array(N + 1).fill(0); o[0] = 1; moedas.forEach((c) => { for (let v = c; v <= N; v++) o[v] += o[v - c]; }); return o; };
  O.trocoLista = (moedas, n) => { const ms = [...moedas].sort((a, b) => b - a), out = []; const go = (i, resta, at) => { if (i === ms.length) { if (resta === 0) out.push(at.slice()); return; } for (let q = Math.floor(resta / ms[i]); q >= 0; q--) { at.push(q); go(i + 1, resta - q * ms[i], at); at.pop(); } }; go(0, n, []); return { ms, out }; };
  const barras = (coef, lo, hi, sel, W, H, rot) => { const mx = Math.max(1, ...coef.slice(lo, hi + 1)), n = hi - lo + 1, bw = Math.min(34, (W - 40) / n), x0 = W / 2 - (n * bw) / 2, base = H - 26; let s = `<line x1="${x0 - 6}" y1="${base}" x2="${x0 + n * bw + 6}" y2="${base}" style="stroke:var(--line2)"/>`;
    for (let v = lo; v <= hi; v++) { const c = coef[v] || 0, h = (c / mx) * (base - 26), x = x0 + (v - lo) * bw, on = v === sel; s += `<rect data-c="${v}" x="${(x + 2).toFixed(1)}" y="${(base - h).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${h.toFixed(1)}" rx="2" style="fill:${on ? "var(--warn)" : "var(--mod)"};fill-opacity:${on ? 0.95 : 0.6}"/>`;
      if (bw >= 15 || on) s += `<text data-k="${v}" x="${(x + bw / 2).toFixed(1)}" y="${(base - h - 4).toFixed(1)}" text-anchor="middle" style="font:${on ? 700 : 500} ${bw >= 22 ? 11 : 9.5}px Inter,system-ui,sans-serif;fill:${on ? "var(--warn)" : "var(--ink2)"}">${c}</text>`;
      if (bw >= 15 || (v - lo) % 5 === 0 || on) s += T(x + bw / 2, base + 14, v, { f: bw >= 22 ? 11 : 9.5, c: on ? "var(--warn)" : "var(--ink2)", w: on ? 700 : 400 }); }
    return s + T(W / 2, H - 1, rot, { f: 10.5, c: "var(--ink2)" }); };

  /* nome: "Multiplicar polinômios é contar: a soma de vários dados" · matéria: Matemática · tema: CBO03 */
  SIM.olGerDados = (el, F) => { let k = 2, f = 6, s = 7;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("k", "dados", 1, 4, k, 80)}${sl("f", "faces", 2, 8, f, 80)}${sl("s", "soma", 1, 32, s, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x);
    const est = () => { const um = Array(f + 1).fill(1); um[0] = 0; const coef = O.ppow(um, k), mx = Math.max(...coef), modas = []; coef.forEach((c, i) => { if (c === mx) modas.push(i); }); return { k, f, s, coef, modos: coef[s] || 0, total: Math.pow(f, k), modas }; };
    const poe = (o) => { const lim = (x, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+x))); if (o.k != null) k = lim(o.k, 1, 4); if (o.f != null) f = lim(o.f, 2, 8); if (o.s != null) s = +o.s; s = lim(s, k, k * f); desenha(); };
    const desenha = () => { const e = est(), ss = q("[data-v=s]"); ss.min = String(k); ss.max = String(k * f); [["k", k], ["f", f], ["s", s]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = v; });
      q("[data-v=pal]").innerHTML = svg(560, 190, barras(e.coef, k, k * f, s, 560, 186, "expoente = soma dos dados; altura = coeficiente = número de modos"));
      const fator = f === 2 ? "x + x²" : f === 3 ? "x + x² + x³" : `x + x² + … + x${SIM.mb.sup(f)}`;
      q("[data-v=lt]").innerHTML = vis("polinômio", k === 1 ? fator : `(${fator})${SIM.mb.sup(k)}`) + vis(`coeficiente de x${SIM.mb.sup(s)}`, e.modos) + vis("soma dos coeficientes", e.total);
      q("[data-v=st]").innerHTML = `Cada dado é o polinômio ${fator}: um termo para cada face. Multiplicar os ${k === 1 ? "" : k + " "}polinômios é escolher uma face de cada dado, e os expoentes se somam. Por isso o coeficiente de x${SIM.mb.sup(s)} é o número de modos de a soma dar ${s}: ${e.modos} de ${e.total}. ${e.modas.length === 1 ? "A soma com mais modos é " + e.modas[0] : "As somas com mais modos são " + e.modas.join(" e ")}.`; };
    ["k", "f", "s"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olGerDados._ult = { poe, est }; desenha(); };

  /* nome: "Trocos: o coeficiente de xⁿ conta os modos de pagar n" · matéria: Matemática · tema: CBO03 */
  SIM.olGerTroco = (el, F) => { const TODAS = [1, 2, 5, 10]; let usa = [1, 2, 5], n = 10; const N = 30;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${TODAS.map((c) => `<button class="bt peq" data-b="${c}">moeda de ${c}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("n", "valor n", 0, N, n, 260)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x);
    const est = () => { const coef = O.troco(usa, N), L = O.trocoLista(usa, n); return { moedas: usa.slice(), n, coef, modos: coef[n], lista: L.out, ordem: L.ms }; };
    const poe = (o) => { if (o.moedas) { const m = TODAS.filter((c) => o.moedas.includes(c)); if (m.length) usa = m; } if (o.n != null) n = Math.max(0, Math.min(N, Math.round(+o.n))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; TODAS.forEach((c) => q(`[data-b="${c}"]`).setAttribute("aria-pressed", usa.includes(c) ? "true" : "false"));
      q("[data-v=pal]").innerHTML = svg(560, 190, barras(e.coef, 0, N, n, 560, 186, "expoente = valor a pagar; altura = coeficiente = número de modos"));
      const den = usa.map((c) => `(1 − x${c === 1 ? "" : SIM.mb.sup(c)})`).join("");
      q("[data-v=lt]").innerHTML = vis("função geradora", `1 / ${den}`) + vis(`modos de pagar ${n}`, e.modos);
      const mostra = e.lista.slice(0, 6).map((w) => w.map((qt, i) => (qt ? `${qt} de ${e.ordem[i]}` : "")).filter(Boolean).join(" + ") || "nenhuma moeda").join("; ");
      q("[data-v=st]").innerHTML = `Cada moeda de valor c entra com o fator 1 + x<sup>c</sup> + x<sup>2c</sup> + … = 1/(1 − x<sup>c</sup>): usar zero, uma, duas… moedas daquele valor. O coeficiente de x<sup>${n}</sup> no produto é o número de modos de pagar ${n}: <b>${e.modos}</b>.` + (e.modos ? ` ${e.modos <= 6 ? "São eles" : "Alguns deles"}: ${mostra}${e.modos > 6 ? "; …" : "."}` : ` Com essas moedas não dá para pagar ${n}.`); };
    TODAS.forEach((c) => q(`[data-b="${c}"]`).addEventListener("click", () => { const m = usa.includes(c) ? usa.filter((x) => x !== c) : usa.concat(c); if (m.length) poe({ moedas: m }); }));
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olGerTroco._ult = { poe, est }; desenha(); };
  /* ---------- CBO04: grafos ---------- */
  /* grafo = n vértices (0 … n − 1) e lista E de pares [i, j]; arestas repetidas são permitidas (multigrafo) */
  O.gGraus = (n, E) => { const g = Array(n).fill(0); E.forEach(([i, j]) => { g[i]++; g[j]++; }); return g; };
  O.gComps = (n, E) => { const c = Array(n).fill(-1); let k = 0; for (let s = 0; s < n; s++) { if (c[s] >= 0) continue; const pilha = [s]; c[s] = k; while (pilha.length) { const v = pilha.pop(); E.forEach(([i, j]) => { const w = i === v ? j : j === v ? i : -1; if (w >= 0 && c[w] < 0) { c[w] = k; pilha.push(w); } }); } k++; } return { de: c, n: k }; };
  /* "circuito" (todos os graus pares), "caminho" (exatamente dois ímpares) ou "nenhum"; as arestas têm de estar num pedaço só */
  O.gEuler = (n, E) => { if (!E.length) return "nenhum"; const g = O.gGraus(n, E), c = O.gComps(n, E), com = new Set(); g.forEach((d, v) => { if (d) com.add(c.de[v]); }); if (com.size !== 1) return "nenhum"; const imp = g.filter((d) => d % 2).length; return imp === 0 ? "circuito" : imp === 2 ? "caminho" : "nenhum"; };

  /* nome: "Monte um grafo: graus, arestas e pedaços" · matéria: Matemática · tema: CBO04 */
  SIM.olGrafoGraus = (el, F) => { let n = 6, E = [[0, 1], [1, 2], [2, 0], [2, 3]], sel = -1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("n", "vértices", 3, 8, n, 70)}<button class="bt peq" data-b="li">limpar</button><button class="bt peq" data-b="ci">ciclo</button><button class="bt peq" data-b="co">completo</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x), chave = ([i, j]) => (i < j ? i + "-" + j : j + "-" + i), norm = (L) => { const v = new Set(), o = []; L.forEach(([a, b]) => { a = +a; b = +b; if (a === b || a < 0 || b < 0 || a >= n || b >= n) return; const p = a < b ? [a, b] : [b, a]; if (!v.has(chave(p))) { v.add(chave(p)); o.push(p); } }); return o.sort((x, y) => x[0] - y[0] || x[1] - y[1]); };
    const est = () => { const graus = O.gGraus(n, E), c = O.gComps(n, E), A = E.length; return { n, E: E.map((e) => e.slice()), A, graus, soma: graus.reduce((a, b) => a + b, 0), impares: graus.filter((d) => d % 2).length, comps: c.n, temCiclo: A > n - c.n, arvore: c.n === 1 && A === n - 1, euler: O.gEuler(n, E), sel }; };
    const poe = (o) => { if (o.n != null) { n = Math.max(3, Math.min(8, Math.round(+o.n))); E = norm(E); sel = -1; } if (o.E) E = norm(o.E); if (o.sel != null) sel = o.sel; desenha(); };
    const troca = (a, b) => { const k = chave([a, b]); E = E.some((e) => chave(e) === k) ? E.filter((e) => chave(e) !== k) : norm(E.concat([[a, b]])); };
    const desenha = () => { const e = est(), W = 560, H = 250, cx = 280, cy = 122, R = 96, P = (k) => [cx + R * Math.sin((2 * Math.PI * k) / n), cy - R * Math.cos((2 * Math.PI * k) / n)]; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n;
      let s = ""; E.forEach(([i, j]) => { const a = P(i), b = P(j); s += `<line data-e="${i}-${j}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" style="stroke:var(--ink2);stroke-width:2.2"/>`; });
      for (let k = 0; k < n; k++) { const p = P(k), imp = e.graus[k] % 2; s += `<g data-p="${k}" style="cursor:pointer"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="16" style="fill:${k === sel ? "var(--mod)" : "var(--card2)"};stroke:${imp ? "var(--warn)" : "var(--mod)"};stroke-width:2.4"/>${T(p[0], p[1] + 4.5, e.graus[k], { f: 13, w: 700, c: k === sel ? "var(--bg)" : "var(--ink)" })}</g>`; }
      q("[data-v=pal]").innerHTML = svg(W, H, s + T(cx, H - 6, "o número em cada vértice é o grau; contorno laranja = grau ímpar", { f: 11, c: "var(--ink2)" }));
      q("[data-v=lt]").innerHTML = vis("arestas", e.A) + vis("soma dos graus", e.soma) + vis("graus ímpares", e.impares) + vis("pedaços", e.comps);
      q("[data-v=st]").innerHTML = (sel >= 0 ? `Vértice escolhido. Clique em outro para ligar ou desligar os dois. ` : `Clique em dois vértices para ligar (ou desligar) os dois. `) + `A soma dos graus é sempre o dobro do número de arestas (${e.soma} = 2 · ${e.A}), e por isso o número de vértices de grau ímpar é par (${e.impares}). ` + (e.arvore ? `Este grafo é uma <b>árvore</b>: um pedaço só, sem ciclo, com ${n} − 1 = ${e.A} arestas.` : e.temCiclo ? `Há ciclo: são ${e.A} arestas, mais que vértices menos pedaços (${n} − ${e.comps} = ${n - e.comps}).` : `Não há ciclo: cada pedaço é uma árvore, e as arestas são vértices menos pedaços (${n} − ${e.comps} = ${e.A}).`);
      el.querySelectorAll("[data-p]").forEach((g) => g.addEventListener("click", () => { const k = +g.dataset.p; if (sel < 0) sel = k; else if (sel === k) sel = -1; else { troca(sel, k); sel = -1; } desenha(); })); };
    q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    q("[data-b=li]").addEventListener("click", () => poe({ E: [], sel: -1 })); q("[data-b=ci]").addEventListener("click", () => poe({ E: Array.from({ length: n }, (_, k) => [k, (k + 1) % n]), sel: -1 }));
    q("[data-b=co]").addEventListener("click", () => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); poe({ E: L, sel: -1 }); });
    SIM.olGrafoGraus._ult = { poe, est }; desenha(); };

  /* figuras para o passeio de Euler: V em 0…100, E com arestas repetidas quando há duas pontes */
  O.EULER = [
    { id: "casa", nome: "casinha", V: [[22, 96], [78, 96], [78, 44], [22, 44], [50, 4]], E: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [3, 4], [2, 4]] },
    { id: "envelope", nome: "quadrado com diagonais", V: [[22, 92], [78, 92], [78, 12], [22, 12]], E: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]] },
    { id: "pontes", nome: "sete pontes", V: [[45, 6], [45, 94], [30, 50], [84, 50]], E: [[0, 2], [0, 2], [1, 2], [1, 2], [0, 3], [1, 3], [2, 3]] },
    { id: "estrela", nome: "estrela no pentágono", V: [0, 1, 2, 3, 4].map((k) => [50 + 40 * Math.sin((2 * Math.PI * k) / 5), 52 - 48 * Math.cos((2 * Math.PI * k) / 5)]), E: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [2, 4], [4, 1], [1, 3], [3, 0]] },
    { id: "grade", nome: "grade 3 × 3", V: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => [22 + 28 * (k % 3), 10 + 40 * Math.floor(k / 3)]), E: [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8]] },
  ];
  /* nome: "Desenhar sem tirar o lápis: o passeio de Euler" · matéria: Matemática · tema: CBO04 */
  SIM.olEulerPasseio = (el, F) => { let gi = 0, passos = [], usadas = [];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${O.EULER.map((g, i) => `<button class="bt peq" data-g="${i}">${g.nome}</button>`).join("")}</div><div class="bts" style="margin-top:8px"><button class="bt peq" data-b="de">desfazer</button><button class="bt peq" data-b="re">recomeçar</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x), G = () => O.EULER[gi];
    const livre = (a, b) => G().E.findIndex(([i, j], k) => !usadas.includes(k) && ((i === a && j === b) || (i === b && j === a)));
    const anda = (v) => { if (v < 0 || v >= G().V.length) return false; if (!passos.length) { passos = [v]; return true; } const k = livre(passos[passos.length - 1], v); if (k < 0) return false; usadas.push(k); passos.push(v); return true; };
    const est = () => { const g = G(), n = g.V.length, graus = O.gGraus(n, g.E), pos = passos.length ? passos[passos.length - 1] : -1, restam = g.E.length - usadas.length, saidas = pos < 0 ? -1 : g.E.filter(([i, j], k) => !usadas.includes(k) && (i === pos || j === pos)).length;
      return { g: g.id, n, A: g.E.length, graus, impares: graus.filter((d) => d % 2).length, tipo: O.gEuler(n, g.E), passos: passos.slice(), usadas: usadas.slice(), pos, restam, completo: restam === 0, preso: pos >= 0 && restam > 0 && saidas === 0, fechado: restam === 0 && passos.length > 1 && passos[0] === pos }; };
    const poe = (o) => { if (o.g != null) { const i = typeof o.g === "number" ? o.g : O.EULER.findIndex((x) => x.id === o.g); if (i >= 0 && i < O.EULER.length) { gi = i; passos = []; usadas = []; } } if (o.passos) { passos = []; usadas = []; for (const v of o.passos) if (!anda(+v)) break; } desenha(); };
    const desenha = () => { const e = est(), g = G(), W = 560, H = 250, X = (x) => 150 + (x / 100) * 260, Y = (y) => 14 + (y / 100) * 200; let s = ""; const vistos = {};
      O.EULER.forEach((x, i) => q(`[data-g="${i}"]`).setAttribute("aria-pressed", i === gi ? "true" : "false"));
      g.E.forEach(([i, j], k) => { const ch = i + "-" + j, rep = g.E.filter(([a, b]) => a === i && b === j).length, ord = (vistos[ch] = (vistos[ch] || 0) + 1), x1 = X(g.V[i][0]), y1 = Y(g.V[i][1]), x2 = X(g.V[j][0]), y2 = Y(g.V[j][1]), u = usadas.includes(k), st = `fill:none;stroke:${u ? "var(--ok)" : "var(--ink2)"};stroke-width:${u ? 4 : 2.2}`;
        if (rep === 1) s += `<line data-e="${k}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
        else { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), sg = ord === 1 ? 1 : -1; s += `<path data-e="${k}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${(mx - (sg * 24 * dy) / L).toFixed(1)} ${(my + (sg * 24 * dx) / L).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" style="${st}"/>`; } });
      g.V.forEach(([x, y], k) => { const imp = e.graus[k] % 2; s += `<g data-p="${k}" style="cursor:pointer"><circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="14" style="fill:${k === e.pos ? "var(--mod)" : "var(--card2)"};stroke:${imp ? "var(--warn)" : "var(--mod)"};stroke-width:2.4"/>${T(X(x), Y(y) + 4.5, e.graus[k], { f: 12, w: 700, c: k === e.pos ? "var(--bg)" : "var(--ink)" })}</g>`; });
      q("[data-v=pal]").innerHTML = svg(W, H, s + T(W / 2, H - 6, "o número em cada vértice é o grau; contorno laranja = grau ímpar", { f: 11, c: "var(--ink2)" }));
      q("[data-v=lt]").innerHTML = vis("linhas", e.A) + vis("já desenhadas", e.usadas.length) + vis("vértices de grau ímpar", e.impares);
      const prev = e.tipo === "circuito" ? `Todos os graus são pares: dá para desenhar tudo sem tirar o lápis, começando em qualquer vértice e terminando onde começou.` : e.tipo === "caminho" ? `Há exatamente dois vértices de grau ímpar: dá para desenhar tudo sem tirar o lápis, mas só começando num deles e terminando no outro.` : `Há ${e.impares} vértices de grau ímpar: é impossível desenhar tudo sem tirar o lápis (seriam precisos no máximo dois).`;
      q("[data-v=st]").innerHTML = (e.pos < 0 ? `Clique num vértice para pôr o lápis; depois clique nos vizinhos, um por vez. ` : e.completo ? `<b>Desenho completo${e.fechado ? ", e o lápis voltou ao começo" : ""}.</b> ` : e.preso ? `<b>Preso:</b> não sobra linha saindo daqui, e ainda faltam ${e.restam}. ` : `Faltam ${e.restam} linhas. `) + prev;
      el.querySelectorAll("[data-p]").forEach((n) => n.addEventListener("click", () => { anda(+n.dataset.p); desenha(); })); };
    O.EULER.forEach((x, i) => q(`[data-g="${i}"]`).addEventListener("click", () => poe({ g: i })));
    q("[data-b=re]").addEventListener("click", () => poe({ passos: [] })); q("[data-b=de]").addEventListener("click", () => { if (passos.length > 1) { passos.pop(); usadas.pop(); } else passos = []; desenha(); });
    SIM.olEulerPasseio._ult = { poe, est }; desenha(); };

  /* ---------- FUN01: equações funcionais, substituição ---------- */
  /* Equações de teste: esq e dir recebem a função candidata e os números x, y. "uma" = só a variável x aparece; "semZero" = x = 0 fica de fora. */
  O.FEQ = [
    { id: "aditiva", txt: "f(x + y) = f(x) + f(y)", esq: (f, x, y) => f(x + y), dir: (f, x, y) => f(x) + f(y) },
    { id: "quadrado", txt: "f(x + y) = f(x) + f(y) + 2xy", esq: (f, x, y) => f(x + y), dir: (f, x, y) => f(x) + f(y) + 2 * x * y },
    { id: "produto", txt: "f(x) · f(y) = f(x + y) + xy", esq: (f, x, y) => f(x) * f(y), dir: (f, x, y) => f(x + y) + x * y },
    { id: "multiplicativa", txt: "f(xy) = f(x) · f(y)", esq: (f, x, y) => f(x * y), dir: (f, x, y) => f(x) * f(y) },
    { id: "soma-diferenca", txt: "f(x + y) + f(x − y) = 2x² + 2y²", esq: (f, x, y) => f(x + y) + f(x - y), dir: (f, x, y) => 2 * x * x + 2 * y * y },
    { id: "inverso", txt: "f(x) + 2 · f(1/x) = 3x  (x ≠ 0)", uma: true, semZero: true, esq: (f, x) => f(x) + 2 * f(1 / x), dir: (f, x) => 3 * x },
  ];
  O.FCAND = [
    { id: "zero", txt: "f(x) = 0", f: (x) => 0 }, { id: "x", txt: "f(x) = x", f: (x) => x }, { id: "3x", txt: "f(x) = 3x", f: (x) => 3 * x }, { id: "x+1", txt: "f(x) = x + 1", f: (x) => x + 1 },
    { id: "1-x", txt: "f(x) = 1 − x", f: (x) => 1 - x }, { id: "x2", txt: "f(x) = x²", f: (x) => x * x }, { id: "x2+x", txt: "f(x) = x² + x", f: (x) => x * x + x }, { id: "2/x-x", txt: "f(x) = 2/x − x", f: (x) => 2 / x - x },
  ];
  /* Testa a candidata em todos os pares inteiros de −N a N. Devolve quantos pares têm valor, quantos falham e o primeiro contraexemplo (o de menor |x| + |y|). */
  O.fTesta = (eq, cand, N = 5) => { let total = 0, falhas = 0, contra = null, m = 1e9; for (let x = -N; x <= N; x++) for (let y = eq.uma ? 0 : -N; y <= (eq.uma ? 0 : N); y++) { if (eq.semZero && x === 0) continue; const a = eq.esq(cand.f, x, y), b = eq.dir(cand.f, x, y); if (!isFinite(a) || !isFinite(b)) continue; total++; if (Math.abs(a - b) > 1e-9) { falhas++; const p = Math.abs(x) + Math.abs(y) + (x < 0 ? 0.1 : 0) + (y < 0 ? 0.05 : 0); if (p < m) { m = p; contra = [x, y]; } } } return { total, falhas, contra }; };
  /* a·f(x) + b·f(1 − x) = x. Trocando x por 1 − x vem a segunda equação; o sistema tem solução única quando a² ≠ b². */
  O.fSistema = (a, b, x) => { const det = a * a - b * b; if (det === 0) return { det, tipo: "nenhuma" }; return { det, tipo: "uma", fx: (a * x - b * (1 - x)) / det, f1x: (a * (1 - x) - b * x) / det }; };

  /* nome: "Testador de candidatas: esta função satisfaz a equação?" · matéria: Matemática · tema: FUN01 */
  SIM.olFuncTesta = (el, F) => { let e = 0, c = 1, x = 2, y = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${O.FEQ.map((g, i) => `<button class="bt peq" data-e="${i}">${g.txt}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${O.FCAND.map((g, i) => `<button class="bt peq" data-c="${i}">${g.txt}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("x", "x", -5, 5, x, 150)}${sl("y", "y", -5, 5, y, 150)}<button class="bt peq" data-b="contra">ir para um contraexemplo</button></div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), m = (v) => (isFinite(v) ? dec(v, Number.isInteger(v) ? 0 : 3).replace("-", "−") : "sem valor");
    const est = () => { const eq = O.FEQ[e], cd = O.FCAND[c], semX = eq.semZero && x === 0, esq = semX ? NaN : eq.esq(cd.f, x, y), dir = semX ? NaN : eq.dir(cd.f, x, y), tem = isFinite(esq) && isFinite(dir), t = O.fTesta(eq, cd); return { e, c, eq: eq.id, cand: cd.id, x, y, esq, dir, tem, igual: tem && Math.abs(esq - dir) < 1e-9, total: t.total, falhas: t.falhas, contra: t.contra, uma: !!eq.uma }; };
    const poe = (o) => { const lim = (v) => Math.max(-5, Math.min(5, Math.round(+v))); if (o.e != null) e = Math.max(0, Math.min(O.FEQ.length - 1, +o.e)); if (o.c != null) c = Math.max(0, Math.min(O.FCAND.length - 1, +o.c)); if (o.x != null) x = lim(o.x); if (o.y != null) y = lim(o.y); desenha(); };
    const desenha = () => { const s = est(), eq = O.FEQ[e], cd = O.FCAND[c]; el.querySelectorAll("[data-e]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.e === e))); el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c === c))); [["x", x], ["y", y]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = String(v).replace("-", "−"); });
      q("[data-b=contra]").disabled = !s.contra; const W = 560, H = 128, cor = !s.tem ? "var(--ink3)" : s.igual ? "var(--ok)" : "var(--bad, #e5484d)";
      let g = `<rect x="20" y="10" width="520" height="108" rx="10" style="fill:var(--bg2, transparent);stroke:${cor};stroke-width:1.6"/>` + T(280, 34, "equação: " + eq.txt, { f: 13, c: "var(--ink)" }) + T(280, 56, "candidata: " + cd.txt + (eq.uma ? ";  testando em x = " + String(x).replace("-", "−") : ";  testando em x = " + String(x).replace("-", "−") + ", y = " + String(y).replace("-", "−")), { f: 12, c: "var(--ink2)" });
      g += T(150, 92, "lado esquerdo: " + m(s.esq), { f: 15, c: "var(--ink)" }) + T(410, 92, "lado direito: " + m(s.dir), { f: 15, c: "var(--ink)" }) + T(280, 93, !s.tem ? "?" : s.igual ? "=" : "≠", { f: 20, c: cor });
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("neste ponto", !s.tem ? "sem valor" : s.igual ? "vale" : "falha") + vis(eq.uma ? "valores de x testados" : "pares (x, y) testados", String(s.total)) + vis("falhas", String(s.falhas));
      q("[data-v=st]").innerHTML = (eq.uma ? `Esta equação só tem a variável x (o y não aparece). ` : ``) + (s.falhas ? `A candidata <b>não</b> é solução: falha em ${s.falhas} de ${s.total} ${eq.uma ? "valores" : "pares"} inteiros de −5 a 5. Um único contraexemplo já basta para descartar` + (s.contra ? ` (por exemplo, x = ${String(s.contra[0]).replace("-", "−")}${eq.uma ? "" : ", y = " + String(s.contra[1]).replace("-", "−")}).` : `.`) : `A candidata passou em todos os ${s.total} ${eq.uma ? "valores" : "pares"} inteiros de −5 a 5. <b>Isso não é demonstração</b>: testar pontos nunca prova que vale para todos os reais. A prova é a conta com letras, que está no texto.`); };
    el.querySelectorAll("[data-e]").forEach((b) => b.addEventListener("click", () => poe({ e: +b.dataset.e }))); el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ c: +b.dataset.c }))); ["x", "y"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    q("[data-b=contra]").addEventListener("click", () => { const s = est(); if (s.contra) poe({ x: s.contra[0], y: s.contra[1] }); });
    SIM.olFuncTesta._ult = { poe, est }; desenha(); };

  /* nome: "Trocar x por 1 − x: o sistema que entrega f(x)" · matéria: Matemática · tema: FUN01 */
  SIM.olFuncSistema = (el, F) => { let a = 2, b = 1, x = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", -4, 4, a, 150)}${sl("b", "b", -4, 4, b, 150)}${sl("x", "x", -4, 5, x, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), mn = (v) => String(v).replace("-", "−"), m = (v) => dec(v, Number.isInteger(v) ? 0 : 3).replace("-", "−");
    const est = () => Object.assign({ a, b, x, x2: 1 - x }, O.fSistema(a, b, x));
    const poe = (o) => { const lim = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v))); if (o.a != null) a = lim(o.a, -4, 4); if (o.b != null) b = lim(o.b, -4, 4); if (o.x != null) x = lim(o.x, -4, 5); desenha(); };
    const termo = (k, s, pri) => (k === 0 ? "" : (pri ? (k < 0 ? "−" : "") : k < 0 ? " − " : " + ") + (Math.abs(k) === 1 ? "" : Math.abs(k) + " · ") + s);
    const lado = (k1, s1, k2, s2) => { const t1 = termo(k1, s1, true), t2 = termo(k2, s2, !t1); return t1 + t2 || "0"; };
    const desenha = () => { const s = est(); [["a", a], ["b", b], ["x", x]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = mn(v); });
      const W = 560, H = 150, A1 = `f(${mn(x)})`, A2 = `f(${mn(1 - x)})`; let g = `<rect x="20" y="10" width="520" height="130" rx="10" style="fill:none;stroke:var(--line)"/>` + T(280, 32, "equação: " + lado(a, "f(x)", b, "f(1 − x)") + " = x", { f: 13, c: "var(--ink)" });
      g += T(280, 62, "em x = " + mn(x) + ":   " + lado(a, A1, b, A2) + " = " + mn(x), { f: 14, c: "var(--ink)" }) + T(280, 86, "em x = " + mn(1 - x) + ":   " + lado(b, A1, a, A2) + " = " + mn(1 - x), { f: 14, c: "var(--warn)" });
      g += T(280, 120, s.tipo === "uma" ? A1 + " = " + m(s.fx) + "   e   " + A2 + " = " + m(s.f1x) : "as duas linhas se contradizem: não existe função", { f: 15, c: s.tipo === "uma" ? "var(--ok)" : "var(--bad, #e5484d)" });
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("a² − b²", mn(s.det)) + vis("f(x)", s.tipo === "uma" ? m(s.fx) : "—") + vis("f(1 − x)", s.tipo === "uma" ? m(s.f1x) : "—");
      q("[data-v=st]").innerHTML = `A equação vale para todo x, então vale também com 1 − x no lugar de x (segunda linha, em amarelo). As duas linhas formam um sistema com duas incógnitas, f(x) e f(1 − x). ` + (s.tipo === "uma" ? `Como a² ≠ b², o sistema tem solução única: (a² − b²) · f(x) = a · x − b · (1 − x). Vale para todo x, e é a única função possível.` : a === 0 && b === 0 ? `Com a = b = 0, a equação vira 0 = x, falsa para quase todo x: nenhuma função serve.` : a === b ? `Com a = b, os lados esquerdos das duas linhas são iguais, mas os direitos (x e 1 − x) só coincidem em x = 1/2: nenhuma função serve.` : `Com a = −b, somando as duas linhas o lado esquerdo dá 0 e o direito dá 1: nenhuma função serve.`); };
    ["a", "b", "x"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olFuncSistema._ult = { poe, est }; desenha(); };

  /* ---------- FUN02: Cauchy e variantes ---------- */
  /* Fração p/q reduzida, com o sinal no numerador. */
  O.fracRed = (p, q) => { if (q < 0) { p = -p; q = -q; } const d = O.mdc(p, q) || 1; return [p / d, q / d]; };
  O.fracTxt = (p, q) => { const [a, b] = O.fracRed(p, q); return (a < 0 ? "−" : "") + Math.abs(a) + (b === 1 ? "" : "/" + b); };
  /* Função aditiva com f(1) = c: valor em p/q, pelos degraus (inteiro positivo, negativo, fração). */
  O.cauchy = (c, p, q) => { const fp = c * p, [n, d] = O.fracRed(fp, q); return { fp, num: n, den: d, val: fp / q }; };
  /* Variantes: f(k) é a família de soluções; g(f) é a troca que deixa a equação aditiva; esq e dir são os dois lados da variante. x, y > 0 em todas. */
  const cfx = (k) => (k === 1 ? "x" : k === -1 ? "−x" : String(k).replace("-", "−") + "x");
  O.FVAR = [
    { id: "exp", txt: "f(x + y) = f(x) · f(y),  f > 0", troca: "g(x) = ln f(x)", fam: (k) => (k === 0 ? "f(x) = 1" : `f(x) = 2^(${cfx(k)})`), f: (k) => (x) => Math.pow(2, k * x), g: (f) => (t) => Math.log(f(t)), esq: (f, x, y) => f(x + y), dir: (f, x, y) => f(x) * f(y) },
    { id: "log", txt: "f(xy) = f(x) + f(y),  x, y > 0", troca: "g(t) = f(eᵗ)", fam: (k) => (k === 0 ? "f(x) = 0" : k === 1 ? "f(x) = ln x" : `f(x) = ${String(k).replace("-", "−")} · ln x`), f: (k) => (x) => k * Math.log(x), g: (f) => (t) => f(Math.exp(t)), esq: (f, x, y) => f(x * y), dir: (f, x, y) => f(x) + f(y) },
    { id: "pot", txt: "f(xy) = f(x) · f(y),  x, y > 0,  f > 0", troca: "g(t) = ln f(eᵗ)", fam: (k) => (k === 0 ? "f(x) = 1" : k === 1 ? "f(x) = x" : `f(x) = x^(${String(k).replace("-", "−")})`), f: (k) => (x) => Math.pow(x, k), g: (f) => (t) => Math.log(f(Math.exp(t))), esq: (f, x, y) => f(x * y), dir: (f, x, y) => f(x) * f(y) },
    { id: "jensen", txt: "f((x + y)/2) = (f(x) + f(y))/2", troca: "g(x) = f(x) − f(0)", fam: (k) => (k === 0 ? "f(x) = 3" : `f(x) = ${cfx(k)} + 3`), f: (k) => (x) => k * x + 3, g: (f) => (t) => f(t) - f(0), esq: (f, x, y) => f((x + y) / 2), dir: (f, x, y) => (f(x) + f(y)) / 2 },
    { id: "const", txt: "f(x + y) = f(x) + f(y) − 3", troca: "g(x) = f(x) − 3", fam: (k) => (k === 0 ? "f(x) = 3" : `f(x) = ${cfx(k)} + 3`), f: (k) => (x) => k * x + 3, g: (f) => (t) => f(t) - 3, esq: (f, x, y) => f(x + y), dir: (f, x, y) => f(x) + f(y) - 3 },
    { id: "quad", txt: "f(x + y) = f(x) + f(y) + 2xy", troca: "g(x) = f(x) − x²", fam: (k) => (k === 0 ? "f(x) = x²" : `f(x) = x² ${k < 0 ? "−" : "+"} ${cfx(Math.abs(k))}`), f: (k) => (x) => x * x + k * x, g: (f) => (t) => f(t) - t * t, esq: (f, x, y) => f(x + y), dir: (f, x, y) => f(x) + f(y) + 2 * x * y },
  ];

  /* nome: "Escada de Cauchy: de f(1) até qualquer racional" · matéria: Matemática · tema: FUN02 */
  SIM.olCauchyEscada = (el, F) => { let c = 3, p = 5, qq = 2;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("c", "f(1)", -5, 5, c, 140)}${sl("p", "numerador p", -12, 12, p, 140)}${sl("q", "denominador q", 1, 12, qq, 140)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), mn = (v) => String(v).replace("-", "−");
    const est = () => Object.assign({ c, p, q: qq, x: p / qq, xTxt: O.fracTxt(p, qq) }, O.cauchy(c, p, qq));
    const poe = (o) => { const lim = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v))); if (o.c != null) c = lim(o.c, -5, 5); if (o.p != null) p = lim(o.p, -12, 12); if (o.q != null) qq = lim(o.q, 1, 12); desenha(); };
    const desenha = () => { const s = est(); [["c", c], ["p", p], ["q", qq]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = mn(v); });
      const W = 560, H = 300, x0 = 40, x1 = 520, y0 = 112, y1 = 286, X = (x) => x0 + ((x + 12) / 24) * (x1 - x0), Y = (y) => (y0 + y1) / 2 - (y / 60) * ((y1 - y0) / 2), vt = O.fracTxt(s.num, s.den);
      let g = `<rect x="20" y="8" width="520" height="92" rx="10" style="fill:none;stroke:var(--line)"/>` + T(280, 28, "degrau 1 (somar):  f(" + Math.abs(p) + ") = " + Math.abs(p) + " · f(1) = " + mn(c * Math.abs(p)), { f: 13, c: "var(--ink)" });
      g += T(280, 48, p < 0 ? "degrau 2 (sinal):  f(" + mn(p) + ") = −f(" + -p + ") = " + mn(s.fp) : "degrau 2 (sinal):  não é preciso, p não é negativo", { f: 13, c: p < 0 ? "var(--ink)" : "var(--ink3)" });
      g += T(280, 68, qq > 1 ? "degrau 3 (dividir):  " + qq + " · f(" + O.fracTxt(p, qq) + ") = f(" + mn(p) + ") = " + mn(s.fp) : "degrau 3 (dividir):  não é preciso, q = 1", { f: 13, c: qq > 1 ? "var(--ink)" : "var(--ink3)" });
      g += T(280, 90, "f(" + s.xTxt + ") = " + vt + (s.den === 1 ? "" : " = " + dec(s.val, 3).replace("-", "−")), { f: 15, c: "var(--ok)" });
      g += `<line x1="${x0}" y1="${Y(0)}" x2="${x1}" y2="${Y(0)}" style="stroke:var(--line)"/><line x1="${X(0)}" y1="${y0}" x2="${X(0)}" y2="${y1}" style="stroke:var(--line)"/>`;
      for (let k = -12 * qq; k <= 12 * qq; k++) { const x = k / qq, y = c * x; if (Math.abs(y) > 60.001) continue; g += `<circle data-pt="1" cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${qq > 6 ? 1.3 : 2}" style="fill:var(--ink3)"/>`; }
      g += `<circle cx="${X(1).toFixed(1)}" cy="${Y(c).toFixed(1)}" r="5" style="fill:var(--warn)"/>` + (Math.abs(s.val) <= 60 ? `<circle data-alvo="1" cx="${X(s.x).toFixed(1)}" cy="${Y(s.val).toFixed(1)}" r="6" style="fill:var(--ok)"/>` : ``) + T(x1, Y(0) + 14, "12", { f: 10, c: "var(--ink2)" }) + T(x0, Y(0) + 14, "−12", { f: 10, c: "var(--ink2)" }) + T(X(0) + 12, y0 + 10, "60", { f: 10, c: "var(--ink2)" });
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("x = p/q", s.xTxt) + vis("f(p)", mn(s.fp)) + vis("f(p/q)", vt) + vis("f(1) · x", dec(c * s.x, 3).replace("-", "−"));
      q("[data-v=st]").innerHTML = `Só com a equação f(x + y) = f(x) + f(y) e o valor de f(1), os três degraus obrigam f(p/q) = f(1) · p/q. No gráfico: bolinha amarela = f(1); bolinha verde = o racional escolhido; pontinhos = todos os racionais de denominador ${qq} entre −12 e 12. Estão todos sobre a mesma reta pela origem` + (Math.abs(s.val) > 60 ? ` (o ponto escolhido saiu do quadro).` : `.`) + ` Para os irracionais a equação sozinha não diz nada: é aí que entra a hipótese extra.`; };
    ["c", "p", "q"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olCauchyEscada._ult = { poe, est }; desenha(); };

  /* nome: "Variantes de Cauchy: a troca que leva à equação aditiva" · matéria: Matemática · tema: FUN02 */
  SIM.olCauchyVariantes = (el, F) => { let v = 0, k = 2, x = 2, y = 3;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${O.FVAR.map((g, i) => `<button class="bt peq" data-c="${i}">${g.txt}</button>`).join("")}</div><div class="bts" style="margin-top:8px">${sl("k", "constante k", -3, 3, k, 130)}${sl("x", "x", 1, 6, x, 130)}${sl("y", "y", 1, 6, y, 130)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), mn = (w) => String(w).replace("-", "−"), m = (w) => (Math.abs(w) >= 1e5 ? w.toExponential(3).replace(".", ",").replace("e+", " · 10^").replace("-", "−") : dec(w, Number.isInteger(w) ? 0 : 4).replace("-", "−")), igual = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
    const est = () => { const V = O.FVAR[v], f = V.f(k), g = V.g(f), esq = V.esq(f, x, y), dir = V.dir(f, x, y), gxy = g(x + y), gs = g(x) + g(y); return { v, id: V.id, k, x, y, esq, dir, vale: igual(esq, dir), gx: g(x), gy: g(y), gxy, gsoma: gs, aditiva: igual(gxy, gs), g1: g(1) }; };
    const poe = (o) => { const lim = (w, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+w))); if (o.v != null) v = lim(o.v, 0, O.FVAR.length - 1); if (o.k != null) k = lim(o.k, -3, 3); if (o.x != null) x = lim(o.x, 1, 6); if (o.y != null) y = lim(o.y, 1, 6); desenha(); };
    const desenha = () => { const s = est(), V = O.FVAR[v]; el.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c === v))); [["k", k], ["x", x], ["y", y]].forEach(([n, w]) => { q(`[data-v=${n}]`).value = String(w); q(`[data-r=${n}]`).textContent = mn(w); });
      const W = 560, H = 176; let g = `<rect x="20" y="8" width="520" height="160" rx="10" style="fill:none;stroke:var(--line)"/>` + T(280, 28, "variante: " + V.txt, { f: 13, c: "var(--ink)" }) + T(280, 48, "uma solução: " + V.fam(k).replace(/-/g, "−") + ";  em x = " + x + ", y = " + y, { f: 12, c: "var(--ink2)" });
      g += T(150, 76, "lado esquerdo: " + m(s.esq), { f: 14, c: "var(--ink)" }) + T(410, 76, "lado direito: " + m(s.dir), { f: 14, c: "var(--ink)" }) + T(280, 77, s.vale ? "=" : "≠", { f: 18, c: s.vale ? "var(--ok)" : "var(--bad, #e5484d)" });
      g += `<line x1="40" y1="94" x2="520" y2="94" style="stroke:var(--line)"/>` + T(280, 114, "a troca: " + V.troca, { f: 13, c: "var(--warn)" });
      g += T(150, 144, "g(x + y) = " + m(s.gxy), { f: 14, c: "var(--ink)" }) + T(410, 144, "g(x) + g(y) = " + m(s.gsoma), { f: 14, c: "var(--ink)" }) + T(280, 145, s.aditiva ? "=" : "≠", { f: 18, c: s.aditiva ? "var(--ok)" : "var(--bad, #e5484d)" });
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("g(x)", m(s.gx)) + vis("g(y)", m(s.gy)) + vis("g(1)", m(s.g1)) + vis("g(1) · (x + y)", m(s.g1 * (x + y)));
      q("[data-v=st]").innerHTML = `Em cima: a função da família cumpre a variante neste par (x, y). Embaixo: depois da troca, a função g cumpre a equação de Cauchy, g(x + y) = g(x) + g(y), e por isso g(x) = g(1) · x (com a hipótese extra de sempre). Desfazendo a troca sai a família de soluções da variante; a constante k é o que sobra livre.` + (V.id === "exp" || V.id === "pot" ? ` Nesta variante a troca usa o logaritmo, e por isso f tem de ser positiva.` : ``); };
    el.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => poe({ v: +b.dataset.c }))); ["k", "x", "y"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olCauchyVariantes._ult = { poe, est }; desenha(); };

  /* ---------- FUN03: injetora, sobrejetora, f(f(x)) ---------- */
  /* f = lista dos valores f(1), …, f(n), cada um entre 1 e n. */
  O.setas = (f) => { const n = f.length, img = new Set(f), ff = f.map((v) => f[v - 1]); return { inj: img.size === n, sobre: img.size === n, imagem: [...img].sort((a, b) => a - b), ff, fixos: f.map((v, i) => (v === i + 1 ? i + 1 : 0)).filter(Boolean), invol: ff.every((v, i) => v === i + 1), idem: ff.every((v, i) => v === f[i]) }; };
  /* Funções afins f(x) = mx + n com f(f(x)) = ax + b: m² = a e n(m + 1) = b. */
  O.afimDupla = (a, b) => { if (a < 0) return { tipo: "nenhuma", sols: [] }; if (a === 0) return { tipo: "uma", sols: [{ m: 0, n: b }] }; if (a === 1) return b === 0 ? { tipo: "infinitas", sols: [{ m: 1, n: 0 }], familia: true } : { tipo: "uma", sols: [{ m: 1, n: b / 2 }] }; const r = Math.sqrt(a); return { tipo: "duas", sols: [{ m: r, n: b / (r + 1) }, { m: -r, n: b / (1 - r) }] }; };

  /* nome: "Setas: injetora, sobrejetora, pontos fixos e f(f(x))" · matéria: Matemática · tema: FUN03 */
  SIM.olSetas = (el, F) => { let f = [2, 1, 4, 3, 5]; const PRE = { id: [1, 2, 3, 4, 5], troca: [2, 1, 4, 3, 5], ciclo: [2, 3, 4, 5, 1], cte: [3, 3, 3, 3, 3], idem: [1, 1, 3, 3, 5] };
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-b="id">identidade</button><button class="bt peq" data-b="troca">duas trocas</button><button class="bt peq" data-b="ciclo">ciclo</button><button class="bt peq" data-b="cte">constante</button><button class="bt peq" data-b="idem">f(f(x)) = f(x)</button></div><div class="bts" style="margin-top:8px">${[1, 2, 3, 4, 5].map((i) => sl("f" + i, "f(" + i + ")", 1, 5, f[i - 1], 70)).join("")}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => Object.assign({ f: f.slice() }, O.setas(f));
    const poe = (o) => { if (o.f) f = o.f.map((v) => Math.max(1, Math.min(5, Math.round(+v)))).slice(0, 5); desenha(); };
    const desenha = () => { const s = est(); f.forEach((v, i) => { q(`[data-v=f${i + 1}]`).value = String(v); q(`[data-r=f${i + 1}]`).textContent = String(v); });
      const W = 560, H = 230, xa = 120, xb = 280, xc = 440, Y = (i) => 44 + (i - 1) * 38; let g = `<defs><marker id="olst" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--mod)"/></marker><marker id="olst2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--warn)"/></marker></defs>`;
      g += T(xa, 18, "x", { f: 12, c: "var(--ink2)" }) + T(xb, 18, "f(x)", { f: 12, c: "var(--ink2)" }) + T(xc, 18, "f(f(x))", { f: 12, c: "var(--ink2)" });
      for (let i = 1; i <= 5; i++) { const fixo = f[i - 1] === i, usado = s.imagem.includes(i), usado2 = s.ff.includes(i);
        g += `<line data-s1="${i}" x1="${xa + 14}" y1="${Y(i)}" x2="${xb - 16}" y2="${Y(f[i - 1])}" style="stroke:var(--mod);stroke-width:1.5" marker-end="url(#olst)"/><line data-s2="${i}" x1="${xb + 14}" y1="${Y(i)}" x2="${xc - 16}" y2="${Y(f[i - 1])}" style="stroke:var(--warn);stroke-width:1.2;opacity:${usado ? 1 : 0.18}" marker-end="url(#olst2)"/>`;
        g += `<circle cx="${xa}" cy="${Y(i)}" r="12" style="fill:none;stroke:${fixo ? "var(--ok)" : "var(--ink2)"};stroke-width:${fixo ? 2.4 : 1.2}"/>` + T(xa, Y(i) + 4, String(i), { f: 13, c: "var(--ink)" }) + `<circle cx="${xb}" cy="${Y(i)}" r="12" style="fill:none;stroke:var(--ink2);stroke-width:1.2;opacity:${usado ? 1 : 0.3}"/>` + T(xb, Y(i) + 4, String(i), { f: 13, c: usado ? "var(--ink)" : "var(--ink3)" }) + `<circle cx="${xc}" cy="${Y(i)}" r="12" style="fill:none;stroke:var(--ink2);stroke-width:1.2;opacity:${usado2 ? 1 : 0.3}"/>` + T(xc, Y(i) + 4, String(i), { f: 13, c: usado2 ? "var(--ink)" : "var(--ink3)" }); }
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("injetora?", s.inj ? "sim" : "não") + vis("sobrejetora?", s.sobre ? "sim" : "não") + vis("pontos fixos", s.fixos.length ? s.fixos.join(", ") : "nenhum") + vis("f(f(x)), de 1 a 5", s.ff.join(", "));
      q("[data-v=st]").innerHTML = (s.inj ? `Cada número da coluna do meio recebe exatamente uma seta: a função é injetora e sobrejetora. Num conjunto <b>finito</b>, de um conjunto nele mesmo, as duas coisas andam sempre juntas (casas dos pombos); nos reais, não.` : `Há número da coluna do meio que recebe duas setas (não é injetora) e número que não recebe nenhuma (não é sobrejetora): os apagados. Repare que f(f(x)) também não alcança todos.`) + (s.invol ? ` Aqui f(f(x)) = x para todo x: a função desfaz a si mesma (involução).` : s.idem ? ` Aqui f(f(x)) = f(x) para todo x: todo valor da função é ponto fixo.` : ``) + ` Pontos fixos (f(x) = x) têm o contorno verde.`; };
    Object.keys(PRE).forEach((k) => q(`[data-b=${k}]`).addEventListener("click", () => poe({ f: PRE[k] }))); [1, 2, 3, 4, 5].forEach((i) => q(`[data-v=f${i}]`).addEventListener("input", (ev) => { const g = f.slice(); g[i - 1] = +ev.target.value; poe({ f: g }); }));
    SIM.olSetas._ult = { poe, est }; desenha(); };

  /* nome: "f(f(x)) = ax + b: quais funções afins servem?" · matéria: Matemática · tema: FUN03 */
  SIM.olAfimDupla = (el, F) => { let a = 4, b = 9, x = 2;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("a", "a", -4, 9, a, 150)}${sl("b", "b", -8, 9, b, 150)}${sl("x", "x", -5, 5, x, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), mn = (v) => String(v).replace("-", "−"), m3 = (v) => dec(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 3).replace("-", "−");
    const afim = (m, n) => { const cm = Math.abs(m) < 1e-12 ? "" : Math.abs(m - 1) < 1e-12 ? "x" : Math.abs(m + 1) < 1e-12 ? "−x" : m3(m) + "x"; if (!cm) return m3(n); return Math.abs(n) < 1e-12 ? cm : cm + (n < 0 ? " − " : " + ") + m3(Math.abs(n)); };
    const est = () => { const s = O.afimDupla(a, b); return { a, b, x, tipo: s.tipo, familia: !!s.familia, sols: s.sols, alvo: a * x + b, vals: s.sols.map(({ m, n }) => m * (m * x + n) + n) }; };
    const poe = (o) => { const lim = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v))); if (o.a != null) a = lim(o.a, -4, 9); if (o.b != null) b = lim(o.b, -8, 9); if (o.x != null) x = lim(o.x, -5, 5); desenha(); };
    const desenha = () => { const s = est(); [["a", a], ["b", b], ["x", x]].forEach(([n, v]) => { q(`[data-v=${n}]`).value = String(v); q(`[data-r=${n}]`).textContent = mn(v); });
      const W = 560, H = 150; let g = `<rect x="20" y="8" width="520" height="134" rx="10" style="fill:none;stroke:var(--line)"/>` + T(280, 30, "queremos f(f(x)) = " + afim(a, b) + ", com f(x) = mx + n", { f: 13, c: "var(--ink)" }) + T(280, 50, "condições: m² = " + mn(a) + "   e   n · (m + 1) = " + mn(b), { f: 12, c: "var(--ink2)" });
      if (!s.sols.length) g += T(280, 96, "m² = " + mn(a) + " não tem solução real: nenhuma função afim", { f: 14, c: "var(--bad, #e5484d)" });
      s.sols.forEach(({ m, n }, i) => { const yy = (s.sols.length === 1 && !s.familia ? 94 : 80) + i * 26; g += T(280, yy, "f(x) = " + afim(m, n) + ";   em x = " + mn(x) + ":  f(f(x)) = " + m3(s.vals[i]), { f: 14, c: "var(--ok)" }); });
      if (s.familia) g += T(280, 106, "e também f(x) = −x + n, com n qualquer", { f: 14, c: "var(--ok)" });
      g += T(280, 132, "ax + b neste x: " + mn(s.alvo), { f: 12, c: "var(--ink2)" });
      q("[data-v=pal]").innerHTML = svg(W, H, g);
      q("[data-v=lt]").innerHTML = vis("funções afins que servem", s.tipo) + vis("ax + b", mn(s.alvo)) + vis("f(f(x)) da primeira", s.vals.length ? m3(s.vals[0]) : "—");
      q("[data-v=st]").innerHTML = `Se f(x) = mx + n, então f(f(x)) = m²x + n(m + 1). Comparando com ax + b: m² = a e n(m + 1) = b. ` + (s.tipo === "nenhuma" ? `Com a negativo não há m real. Mais que isso: nenhuma função monótona serve, porque f(f(x)) de uma função monótona é sempre não decrescente, e ax + b com a negativo é decrescente.` : s.tipo === "duas" ? `Há dois valores de m (a raiz positiva e a negativa), e cada um dá um n.` : s.tipo === "infinitas" ? `Com a = 1 e b = 0, f(f(x)) = x: serve a identidade (m = 1, n = 0) e, com m = −1, a condição vira 0 = 0 e n fica livre.` : a === 0 ? `Com a = 0, m = 0: a função é a constante b.` : `Com a = 1 e b ≠ 0: m = 1 dá n = b/2; m = −1 pediria 0 = b, impossível.`) + ` Atenção: isto lista só as soluções <b>afins</b>; podem existir outras, que não são retas.`; };
    ["a", "b", "x"].forEach((n) => q(`[data-v=${n}]`).addEventListener("input", (ev) => poe({ [n]: ev.target.value })));
    SIM.olAfimDupla._ult = { poe, est }; desenha(); };

  /* ---------- módulo PRI (projeto números primos) ---------- */
  // crivo: menor[n] = menor fator primo de n (0 para n < 2); primos = lista até N
  O.crivo = (N) => { const menor = new Array(N + 1).fill(0), primos = []; for (let i = 2; i <= N; i++) { if (!menor[i]) { menor[i] = i; primos.push(i); } for (const p of primos) { if (p > menor[i] || i * p > N) break; menor[i * p] = p; } } return { menor, primos }; };
  O.piX = (x) => O.crivo(Math.floor(x)).primos.length;
  O.lacunaMax = (N) => { const ps = O.crivo(N).primos; let g = 0, p = 2; for (let i = 0; i + 1 < ps.length; i++) if (ps[i + 1] - ps[i] > g) { g = ps[i + 1] - ps[i]; p = ps[i]; } return { g, p, q: p + g }; };
  O.classes = (N, m) => { const c = new Array(m).fill(0); O.crivo(N).primos.forEach((p) => c[p % m]++); return c; };
  const milhar = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  /* nome: "Crivo de Eratóstenes, etapa por etapa" · matéria: Matemática · tema: PRI01 */
  SIM.olCrivo = (el, F) => { let N = 100, k = 0; const CORES = ["var(--mod)", "var(--warn)", "var(--bad)", "var(--ink3)", "var(--mod)", "var(--warn)"];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("N", "até N", 30, 200, N, 170)}${sl("k", "etapas feitas", 0, 6, k, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const c = O.crivo(N), usados = c.primos.filter((p) => p * p <= N), kk = Math.min(k, usados.length), feitos = usados.slice(0, kk); let riscados = 0; const vivo = [];
      for (let n = 2; n <= N; n++) { if (c.menor[n] !== n && feitos.includes(c.menor[n])) riscados++; else vivo.push(n); }
      return { N, k: kk, kmax: usados.length, usados, feitos, riscados, vivos: vivo, restam: vivo.length, completo: kk === usados.length, pi: c.primos.length, menor: c.menor }; };
    const poe = (o) => { if (o.N != null) N = Math.max(30, Math.min(200, Math.round(+o.N))); if (o.k != null) k = Math.max(0, Math.min(6, Math.round(+o.k))); desenha(); };
    const desenha = () => { const e = est(); k = e.k; q("[data-v=N]").value = String(N); q("[data-r=N]").textContent = N; q("[data-v=k]").value = String(k); q("[data-r=k]").textContent = k;
      const col = 20, w = 27, x0 = 10, lin = Math.ceil(N / col); let g = "";
      for (let n = 1; n <= N; n++) { const i = Math.floor((n - 1) / col), j = (n - 1) % col, x = x0 + j * w, y = 6 + i * 24, m = e.menor[n], idx = e.feitos.indexOf(m), risc = n > 1 && m !== n && idx >= 0, chefe = e.feitos.includes(n), primo = n > 1 && m === n && (e.completo || chefe);
        g += `<rect data-n="${n}" data-e="${n === 1 ? "um" : risc ? "risc" : primo ? "primo" : "vivo"}" x="${x + 1}" y="${y + 1}" width="${w - 2}" height="22" rx="4" style="fill:${primo ? "var(--card2)" : "transparent"};stroke:${primo ? "var(--ok)" : risc ? "transparent" : "var(--line)"};stroke-width:${primo ? 1.6 : 1}"/>` + T(x + w / 2, y + 16, n, { f: 10.5, c: n === 1 ? "var(--ink3)" : risc ? CORES[idx] : primo ? "var(--ok)" : "var(--ink)", w: primo ? 700 : 400 });
        if (risc) g += `<line x1="${x + 5}" y1="${y + 18}" x2="${x + w - 5}" y2="${y + 5}" style="stroke:${CORES[idx]};stroke-width:1;opacity:.75"/>`; }
      q("[data-v=pal]").innerHTML = svg(560, 12 + lin * 24, g);
      q("[data-v=lt]").innerHTML = vis("primos usados para riscar", e.feitos.length ? e.feitos.join(", ") : "nenhum ainda") + vis("riscados", e.riscados) + vis("ainda de pé (de 2 a N)", e.restam) + vis("π(N)", e.completo ? e.pi : "falta riscar");
      const prox = e.usados[e.k];
      q("[data-v=st]").innerHTML = e.completo ? `Crivo terminado: os ${e.pi} números de pé são <b>todos os primos até ${N}</b>. Bastou riscar os múltiplos de ${e.usados.join(", ")}, que são os primos até √${N} ≈ ${dec(Math.sqrt(N), 1)}: um número composto até ${N} tem um fator primo que não passa dessa raiz. O número 1 fica de fora: não é primo nem composto.` : `Etapa ${e.k} de ${e.kmax}. Próximo passo: o menor número de pé ainda não usado é <b>${prox}</b>; ele é primo (nenhum primo menor o riscou), e riscam-se os seus múltiplos a partir de ${prox}² = ${prox * prox} (os menores já foram riscados por primos menores). Os números de pé ainda <b>não</b> são todos primos: falta riscar.`; };
    q("[data-v=N]").addEventListener("input", (ev) => poe({ N: ev.target.value })); q("[data-v=k]").addEventListener("input", (ev) => poe({ k: ev.target.value }));
    SIM.olCrivo._ult = { poe, est }; desenha(); };

  /* nome: "Quantos primos até x? A escada π(x) e a curva x / ln x" · matéria: Matemática · tema: PRI01 */
  SIM.olContaPrimos = (el, F) => { let c = 10, m = 4;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("c", "x (em centenas)", 1, 100, c, 190)}${sl("m", "classes módulo m", 3, 12, m, 150)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const X = 100 * c, pi = O.piX(X), aprox = X / Math.log(X), cl = O.classes(X, m), lac = O.lacunaMax(X), cop = []; for (let r = 1; r < m; r++) if (O.mdc(r, m) === 1) cop.push(r);
      return { X, m, pi, aprox, razao: pi / aprox, classes: cl, coprimos: cop, lac, foraCop: cl.reduce((s, v, r) => s + (O.mdc(r, m) === 1 ? 0 : v), 0) }; };
    const poe = (o) => { if (o.c != null) c = Math.max(1, Math.min(100, Math.round(+o.c))); if (o.X != null) c = Math.max(1, Math.min(100, Math.round(+o.X / 100))); if (o.m != null) m = Math.max(3, Math.min(12, Math.round(+o.m))); desenha(); };
    const desenha = () => { const e = est(), X = e.X; q("[data-v=c]").value = String(c); q("[data-r=c]").textContent = milhar(X); q("[data-v=m]").value = String(m); q("[data-r=m]").textContent = m;
      // gráfico: escada π(t) e curva t / ln t, de 2 a X
      const gx = 44, gy = 14, gw = 300, gh = 170, ymax = Math.max(e.pi, e.aprox) * 1.08, px = (t) => gx + (t / X) * gw, py = (v) => gy + gh - (v / ymax) * gh, ps = O.crivo(X).primos;
      let esc = `M${px(0).toFixed(1)} ${py(0).toFixed(1)}`, n = 0; const passo = Math.max(1, Math.floor(ps.length / 400)); ps.forEach((p, i) => { if (i % passo === 0 || i === ps.length - 1) { esc += ` H${px(p).toFixed(1)} V${py(i + 1).toFixed(1)}`; n = i + 1; } }); esc += ` H${px(X).toFixed(1)}`;
      let cur = ""; for (let i = 0; i <= 120; i++) { const t = 2 + ((X - 2) * i) / 120; cur += (i ? " L" : "M") + px(t).toFixed(1) + " " + py(t / Math.log(t)).toFixed(1); }
      let g = `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" style="fill:none;stroke:var(--line)"/><path data-g="esc" d="${esc}" style="fill:none;stroke:var(--ok);stroke-width:1.8"/><path data-g="cur" d="${cur}" style="fill:none;stroke:var(--warn);stroke-width:1.6;stroke-dasharray:5 4"/>` + T(gx - 6, gy + gh + 4, "0", { f: 10, c: "var(--ink2)", a: "end" }) + T(gx + gw, gy + gh + 14, milhar(X), { f: 10, c: "var(--ink2)", a: "end" }) + T(gx - 6, py(e.pi) + 4, e.pi, { f: 10, c: "var(--ok)", a: "end" }) + T(gx + 8, gy + 14, "π(x): escada", { f: 10.5, c: "var(--ok)", a: "start" }) + T(gx + 8, gy + 28, "x / ln x: tracejada", { f: 10.5, c: "var(--warn)", a: "start" });
      // barras das classes
      const bx = 380, bw = 170, mx = Math.max(1, ...e.classes), w = bw / m; g += T(bx + bw / 2, gy + 6, "primos até x, pelo resto por " + m, { f: 10.5, c: "var(--ink2)" });
      e.classes.forEach((v, r) => { const h = (v / mx) * (gh - 40), cop = O.mdc(r, m) === 1; g += `<rect data-r="${r}" x="${(bx + r * w + 2).toFixed(1)}" y="${(gy + gh - 14 - h).toFixed(1)}" width="${(w - 4).toFixed(1)}" height="${Math.max(h, 0.8).toFixed(1)}" rx="2" style="fill:${cop ? "var(--mod)" : "var(--ink3)"}"/>` + T(bx + (r + 0.5) * w, gy + gh, r, { f: 9.5, c: "var(--ink2)" }) + T(bx + (r + 0.5) * w, gy + gh - 18 - h, v, { f: m > 9 ? 8 : 9.5, c: cop ? "var(--ink)" : "var(--ink3)" }); });
      q("[data-v=pal]").innerHTML = svg(570, gy + gh + 22, g);
      q("[data-v=lt]").innerHTML = vis("π(x)", e.pi) + vis("x / ln x", dec(e.aprox, 1)) + vis("π(x) ÷ (x / ln x)", dec(e.razao, 3)) + vis("maior lacuna até x", `${e.lac.g} (de ${milhar(e.lac.p)} a ${milhar(e.lac.q)})`);
      q("[data-v=st]").innerHTML = `Até ${milhar(X)} há <b>${e.pi}</b> primos; a conta x / ln x dá ${dec(e.aprox, 1)}. O teorema dos números primos (enunciado no texto, não demonstrado aqui) diz que a razão entre as duas tende a 1; nesta faixa ela ainda está em ${dec(e.razao, 3)}: a aproximação é lenta. À direita: nas classes de resto <b>sem fator comum</b> com ${m} (${e.coprimos.join(", ")}) os primos se repartem quase por igual; nas outras cabem, ao todo, só ${e.foraCop} ${e.foraCop === 1 ? "primo" : "primos"} (os que dividem ${m}).`; };
    q("[data-v=c]").addEventListener("input", (ev) => poe({ c: ev.target.value })); q("[data-v=m]").addEventListener("input", (ev) => poe({ m: ev.target.value }));
    SIM.olContaPrimos._ult = { poe, est }; desenha(); };

  /* ---------- PRI02: fórmulas clássicas ---------- */
  // n² + bn + c: valores de n = 0 a K − 1, quantos são primos, a fila inicial de primos e a primeira falha
  O.polTxt2 = (b, c) => "n²" + (b === 0 ? "" : (b < 0 ? " − " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "n") + (c === 0 ? "" : (c < 0 ? " − " : " + ") + Math.abs(c));
  O.polPrimos = (b, c, K) => { const vals = [], ehP = []; for (let n = 0; n < K; n++) { const v = n * n + b * n + c; vals.push(v); ehP.push(O.primo(v)); } const i = ehP.indexOf(false); return { vals, ehP, primos: ehP.filter(Boolean).length, fila: i < 0 ? K : i, falha: i < 0 ? null : { n: i, v: vals[i], fat: vals[i] > 1 ? O.fatora(vals[i]) : [] } }; };
  O.potDois = (n, s) => { const v = Math.pow(2, n) + s, fat = v > 1 ? O.fatora(v) : []; return { n, s, v, fat, primo: fat.length === 1 }; };
  const fatTxt = (f) => { const m = []; f.forEach((p) => { const u = m[m.length - 1]; if (u && u[0] === p) u[1]++; else m.push([p, 1]); }); return m.map(([p, e]) => milhar(p) + (e > 1 ? sup(e) : "")).join(" · "); };
  const sup = (n) => String(n).split("").map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(+d)).join("");
  const mn2 = (v) => String(v).replace("-", "−");

  /* nome: "Polinômio caça-primos: n² + bn + c" · matéria: Matemática · tema: PRI02 */
  SIM.olCacaPrimos = (el, F) => { let b = 1, c = 41; const K = 60, PRE = [["41", 1, 41], ["17", 1, 17], ["11", 1, 11], ["n² + 1", 0, 1], ["n² − n + 41", -1, 41]];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${PRE.map(([r, pb, pc], i) => `<button class="bt peq" data-b="${i}" aria-pressed="false">${i < 3 ? "n² + n + " + r : r}</button>`).join("")}</div><div class="bts">${sl("b", "b", -9, 9, b, 150)}${sl("c", "c", 1, 60, c, 190)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => { const r = O.polPrimos(b, c, K); return { b, c, K, txt: O.polTxt2(b, c), ...r }; };
    const poe = (o) => { if (o.b != null) b = Math.max(-9, Math.min(9, Math.round(+o.b))); if (o.c != null) c = Math.max(1, Math.min(60, Math.round(+o.c))); desenha(); };
    const desenha = () => { const e = est(); q("[data-v=b]").value = String(b); q("[data-r=b]").textContent = mn2(b); q("[data-v=c]").value = String(c); q("[data-r=c]").textContent = c;
      el.querySelectorAll("[data-b]").forEach((bt) => { const [, pb, pc] = PRE[+bt.dataset.b]; bt.setAttribute("aria-pressed", String(pb === b && pc === c)); });
      const col = 10, w = 54, h = 30, x0 = 10; let g = "";
      e.vals.forEach((v, n) => { const i = Math.floor(n / col), j = n % col, x = x0 + j * w, y = 4 + i * h, pr = e.ehP[n], prim = e.falha && n === e.falha.n;
        g += `<rect data-n="${n}" data-p="${pr ? 1 : 0}" x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" rx="5" style="fill:${pr ? "var(--card2)" : "transparent"};stroke:${prim ? "var(--bad)" : pr ? "var(--ok)" : "var(--line)"};stroke-width:${prim ? 2.2 : pr ? 1.4 : 1}"/>` + T(x + 5, y + 11, n, { f: 8, c: "var(--ink3)", a: "start" }) + T(x + w / 2, y + 22, mn2(v), { f: 11.5, c: pr ? "var(--ok)" : prim ? "var(--bad)" : "var(--ink2)", w: pr ? 700 : 400 }); });
      q("[data-v=pal]").innerHTML = svg(560, 8 + (K / col) * h, g);
      const f = e.falha, oque = !f ? "" : f.v <= 1 ? `${mn2(f.v)} (não é primo)` : `${f.v} = ${fatTxt(f.fat)}`;
      q("[data-v=lt]").innerHTML = vis("polinômio", e.txt) + vis("primos entre os 60 valores", e.primos) + vis("fila inicial de primos", e.fila) + vis("primeira falha", f ? `n = ${f.n}: ${oque}` : "nenhuma até 59");
      const sempreP = [0, 1, 2, 3].every((n) => (n * n + b * n + c) % 2 === 0);
      q("[data-v=st]").innerHTML = `Cada casa mostra n (pequeno) e o valor de ${e.txt}; em verde, os valores primos. ` + (f ? `Os ${e.fila === 0 ? "valores já começam falhando" : e.fila + " primeiros valores são primos"}${e.fila === 0 ? "" : ", e a fila quebra"} em n = ${f.n}. ` : `Nenhuma falha até n = 59, mas isso não prova nada sobre os seguintes. `) + (sempreP ? `Aqui todo valor é par (b ímpar e c par dão sempre n² + bn par): depois do 2 não sobra primo. ` : "") + `Nenhum polinômio desses escapa: quando o valor em n = 0 é c, o valor em n = c é c² + bc + c, múltiplo de c (demonstração geral no texto).`; };
    el.querySelectorAll("[data-b]").forEach((bt) => bt.addEventListener("click", () => { const [, pb, pc] = PRE[+bt.dataset.b]; poe({ b: pb, c: pc }); }));
    q("[data-v=b]").addEventListener("input", (ev) => poe({ b: ev.target.value })); q("[data-v=c]").addEventListener("input", (ev) => poe({ c: ev.target.value }));
    SIM.olCacaPrimos._ult = { poe, est }; desenha(); };

  /* nome: "2ⁿ − 1 e 2ⁿ + 1: quando dá primo?" · matéria: Matemática · tema: PRI02 */
  SIM.olPotDois = (el, F) => { let n = 11, s = -1; const NM = 40;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts"><button class="bt peq" data-s="-1" aria-pressed="true">2ⁿ − 1</button><button class="bt peq" data-s="1" aria-pressed="false">2ⁿ + 1</button>${sl("n", "n", 1, NM, n, 230)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x);
    const est = () => { const r = O.potDois(n, s), lista = []; for (let k = 1; k <= NM; k++) if (O.potDois(k, s).primo) lista.push(k); const fn = O.fatora(n), pot2 = (n & (n - 1)) === 0; return { ...r, lista, nPrimo: O.primo(n), nPot2: pot2, fn }; };
    const poe = (o) => { if (o.n != null) n = Math.max(1, Math.min(NM, Math.round(+o.n))); if (o.s != null) s = +o.s < 0 ? -1 : 1; desenha(); };
    const desenha = () => { const e = est(), sg = s < 0 ? "−" : "+"; q("[data-v=n]").value = String(n); q("[data-r=n]").textContent = n; el.querySelectorAll("[data-s]").forEach((bt) => bt.setAttribute("aria-pressed", String(+bt.dataset.s === s)));
      const w = 13.4, x0 = 12; let g = T(280, 16, `expoentes n de 1 a ${NM}: em verde, os que dão 2ⁿ ${sg} 1 primo`, { f: 11, c: "var(--ink2)" });
      for (let k = 1; k <= NM; k++) { const pr = e.lista.includes(k), at = k === n, x = x0 + (k - 1) * w; g += `<rect data-k="${k}" data-p="${pr ? 1 : 0}" x="${(x + 1).toFixed(1)}" y="26" width="${(w - 2).toFixed(1)}" height="22" rx="3" style="cursor:pointer;fill:${pr ? "var(--card2)" : "transparent"};stroke:${at ? "var(--warn)" : pr ? "var(--ok)" : "var(--line)"};stroke-width:${at ? 2.2 : 1}"/>` + T(x + w / 2, 41, k, { f: 8.5, c: pr ? "var(--ok)" : "var(--ink2)", w: pr ? 700 : 400 }); }
      g += T(280, 78, `2${sup(n)} ${sg} 1 = ${milhar(e.v)}`, { f: 16, c: "var(--ink)", w: 700 }) + T(280, 102, e.v <= 1 ? "o número um não é primo nem composto" : e.primo ? "primo" : "= " + fatTxt(e.fat), { f: 14, c: e.primo ? "var(--ok)" : "var(--ink2)" });
      q("[data-v=pal]").innerHTML = svg(560, 114, g); q("[data-v=pal]").querySelectorAll("[data-k]").forEach((r) => r.addEventListener("click", () => poe({ n: +r.dataset.k })));
      q("[data-v=lt]").innerHTML = vis("n", n + (e.nPrimo ? " (primo)" : n === 1 ? "" : " = " + fatTxt(e.fn))) + vis(`2ⁿ ${sg} 1`, milhar(e.v)) + vis("é primo?", e.primo ? "sim" : "não") + vis(`expoentes até ${NM} que dão primo`, e.lista.join(", "));
      q("[data-v=st]").innerHTML = s < 0 ? (e.nPrimo ? (e.primo ? `n = ${n} é primo e 2ⁿ − 1 também: é um primo de Mersenne.` : `n = ${n} é primo, mas 2ⁿ − 1 <b>não</b> é: a condição "n primo" é necessária, não suficiente.`) : n === 1 ? `Com n = 1 o valor é 1, que não é primo.` : `n = ${n} é composto, então 2ⁿ − 1 é composto: se d divide n, 2ᵈ − 1 divide 2ⁿ − 1. Veja os fatores ${O.fatora(n).filter((p, i, a) => a.indexOf(p) === i).map((p) => `2${sup(p)} − 1 = ${Math.pow(2, p) - 1}`).join(" e ")} dentro da fatoração.`) + ` Na faixa de cima, todos os expoentes verdes são primos; nem todo primo é verde.` : (e.nPot2 ? (e.primo ? `n = ${n} é potência de 2 e 2ⁿ + 1 é primo: é um número de Fermat primo.` : `n = ${n} é potência de 2, mas 2ⁿ + 1 <b>não</b> é primo: 2³² + 1 = 641 · 6.700.417. A condição "n potência de 2" é necessária, não suficiente.`) : `n = ${n} tem um fator ímpar maior que um, então 2ⁿ + 1 é composto: se n = k · m com m ímpar, 2ᵏ + 1 divide 2ⁿ + 1.`) + ` Na faixa de cima, os expoentes verdes são 1, 2, 4, 8, 16: potências de 2.`; };
    el.querySelectorAll("[data-s]").forEach((bt) => bt.addEventListener("click", () => poe({ s: +bt.dataset.s }))); q("[data-v=n]").addEventListener("input", (ev) => poe({ n: ev.target.value }));
    SIM.olPotDois._ult = { poe, est }; desenha(); };

  /* ---------- PRI03: caderno de investigação ---------- */
  // testa uma fórmula em n (texto) nos inteiros n0, …, n0 + K − 1. Usa o leitor da aba Gráficos (window.GRAF): sem eval.
  O.GRANDE = 1e12;
  O.testaFormula = (txt, n0, K) => { const G = window.GRAF, o = { txt, n0, K, erro: null, vals: [], tipos: [], primos: 0, distintos: 0, fila: 0, falha: null, suspeitas: [] };
    if (!G) { o.erro = "O leitor de fórmulas não carregou."; return o; }
    if (/=/.test(txt)) { o.erro = "Escreva só a expressão em n, sem o sinal de igual."; return o; }
    let f; try { f = G.funcao(G.le("a(n)=" + txt)); } catch (e) { o.erro = (e && e.message) || "Não entendi a fórmula."; return o; }
    const vistos = new Set(); let naFila = true;
    for (let i = 0; i < K; i++) { const n = n0 + i; let v; try { v = f(n, {}); } catch (e) { v = NaN; }
      let t; if (!Number.isFinite(v)) t = "sem valor"; else if (Math.abs(v - Math.round(v)) > 1e-9) t = "não inteiro"; else { v = Math.round(v); t = Math.abs(v) > O.GRANDE ? "grande" : O.primo(v) ? "primo" : "não primo"; }
      o.vals.push(v); o.tipos.push(t);
      if (t === "primo") { o.primos++; vistos.add(v); if (naFila) o.fila++; } else if (naFila) { naFila = false; o.falha = { n, v, tipo: t, fat: t === "não primo" && v > 1 ? O.fatora(v) : [] }; } }
    o.distintos = vistos.size;
    // arma dos restos: classe n ≡ r (mod m) em que todos os valores testáveis (pelo menos 3) são múltiplos de um primo q, sem ser o próprio q
    const testavel = (i) => o.tipos[i] === "primo" || o.tipos[i] === "não primo";
    for (const q of [2, 3, 5, 7, 11, 13]) for (let m = 1; m <= 12; m++) for (let r = 0; r < m; r++) { const idx = []; let limpo = true; for (let i = 0; i < K; i++) if ((n0 + i) % m === r) { if (testavel(i)) idx.push(i); else if (o.tipos[i] !== "grande") limpo = false; }
      if (!limpo || idx.length < 3 || !idx.every((i) => o.vals[i] % q === 0) || !idx.some((i) => Math.abs(o.vals[i]) !== q)) continue;
      if (o.suspeitas.some((s) => s.q === q && m % s.m === 0 && r % s.m === s.r)) continue;
      o.suspeitas.push({ q, m, r }); }
    return o; };
  // espiral: N ímpar, começa em s no centro; devolve as casas {x, y, v}
  O.espiral = (N, s) => { const cs = [{ x: 0, y: 0, v: s }]; let x = 0, y = 0, v = s, passo = 1, d = 0; const D4 = [[1, 0], [0, -1], [-1, 0], [0, 1]];
    while (cs.length < N * N) { for (let rep = 0; rep < 2 && cs.length < N * N; rep++) { for (let k = 0; k < passo && cs.length < N * N; k++) { x += D4[d][0]; y += D4[d][1]; v++; cs.push({ x, y, v }); } d = (d + 1) % 4; } passo++; }
    return cs; };
  const ESTILO_CAMPO = "flex:none;width:350px;max-width:60vw;box-sizing:border-box;padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--card2);color:var(--ink);font:inherit";

  /* nome: "Bancada de testes: a sua fórmula contra os primos" · matéria: Matemática · tema: PRI03 */
  SIM.olBancada = (el, F) => { let txt = "n^2 + n + 41", n0 = 0; const K = 60, PRE = ["n^2 + n + 41", "n^2 - 79n + 1601", "6n + 1", "2^n + 3", "n^4 + 4", "n^2 + n + 7"];
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts" style="align-items:center"><span style="color:var(--ink2)">f(n) =</span><input type="text" data-v="txt" spellcheck="false" autocomplete="off" maxlength="120" style="${ESTILO_CAMPO}"><button class="bt peq" data-v="vai">testar</button></div><div class="bts">${PRE.map((t, i) => `<button class="bt peq" data-b="${i}" aria-pressed="false">${t.replace(/\^(\d)/g, (m, d) => sup(d)).replace("2^n", "2ⁿ").replace(/-/g, "−")}</button>`).join("")}</div><div class="bts">${sl("n0", "começar em n =", 0, 40, n0, 170)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s), campo = q("[data-v=txt]");
    const est = () => O.testaFormula(txt, n0, K);
    const poe = (o) => { if (o.txt != null) txt = String(o.txt).slice(0, 120); if (o.n0 != null) n0 = Math.max(0, Math.min(40, Math.round(+o.n0))); desenha(); };
    const desenha = () => { const e = est(); if (campo.value !== txt) campo.value = txt; q("[data-v=n0]").value = String(n0); q("[data-r=n0]").textContent = n0; el.querySelectorAll("[data-b]").forEach((bt) => bt.setAttribute("aria-pressed", String(PRE[+bt.dataset.b] === txt)));
      if (e.erro) { q("[data-v=pal]").innerHTML = svg(560, 60, T(280, 34, "não deu para ler a fórmula", { f: 14, c: "var(--bad)" })); q("[data-v=lt]").innerHTML = vis("fórmula", "—"); q("[data-v=st]").textContent = e.erro + " Exemplos de escrita: n^2 + n + 41; 6n + 1; 2^n − 1; (n^3 − n)/6."; return; }
      const col = 10, w = 54, h = 30, x0 = 10; let g = "";
      e.vals.forEach((v, i) => { const y = 4 + Math.floor(i / col) * h, x = x0 + (i % col) * w, t = e.tipos[i], pr = t === "primo", prim = e.falha && n0 + i === e.falha.n, s = t === "sem valor" ? "—" : t === "não inteiro" ? dec(v, 2).replace("-", "−") : t === "grande" ? "grande" : mn2(v);
        g += `<rect data-i="${i}" data-t="${t}" x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}" rx="5" style="fill:${pr ? "var(--card2)" : "transparent"};stroke:${prim ? "var(--bad)" : pr ? "var(--ok)" : "var(--line)"};stroke-width:${prim ? 2.2 : pr ? 1.4 : 1}"/>` + T(x + 5, y + 11, n0 + i, { f: 8, c: "var(--ink3)", a: "start" }) + T(x + w / 2, y + 22, s, { f: s.length > 7 ? 8 : s.length > 5 ? 9.5 : 11.5, c: pr ? "var(--ok)" : prim ? "var(--bad)" : "var(--ink2)", w: pr ? 700 : 400 }); });
      q("[data-v=pal]").innerHTML = svg(560, 8 + (K / col) * h, g);
      const f = e.falha, oque = !f ? "" : f.tipo === "não primo" ? (f.v > 1 ? `${milhar(f.v)} = ${fatTxt(f.fat)}` : `${mn2(f.v)} (não é primo)`) : f.tipo === "grande" ? "valor grande demais para testar aqui" : f.tipo;
      q("[data-v=lt]").innerHTML = vis("primos nos 60 valores", e.primos) + vis("primos diferentes", e.distintos) + vis("fila inicial de primos", e.fila) + vis("primeira falha", f ? `n = ${f.n}: ${oque}` : "nenhuma nesta faixa");
      const sus = e.suspeitas.slice(0, 3).map((s) => (s.m === 1 ? `todo n testado` : `n ≡ ${s.r} (mod ${s.m})`) + ` dá múltiplo de ${s.q}`), grandes = e.tipos.filter((t) => t === "grande").length, frac = e.tipos.filter((t) => t === "não inteiro" || t === "sem valor").length;
      q("[data-v=st]").innerHTML = `Testados n de ${n0} a ${n0 + K - 1}. ` + (e.primos === K ? `Todos os ${K} valores são primos <b>nesta faixa</b>: isso é um bom sinal e não é uma demonstração. ` : `${e.primos} de ${K} valores são primos. `) + (e.distintos < e.primos ? `<b>Atenção:</b> só ${e.distintos} são primos diferentes (há valores repetidos). ` : "") + (sus.length ? `<b>Arma dos restos:</b> nos valores testados, ${sus.join("; ")}. Quando a fórmula é um polinômio de coeficientes inteiros e o módulo da classe é o próprio primo, isso vale para sempre (tema PRI02) e a fórmula falha infinitas vezes; nos outros casos é um padrão que ainda pede demonstração. ` : `A arma dos restos (primos até 13, classes de n com módulo até 12) não achou uma classe que dê sempre múltiplo. `) + (grandes ? `${grandes} ${grandes === 1 ? "valor passou" : "valores passaram"} de um trilhão e não ${grandes === 1 ? "foi testado" : "foram testados"}. ` : "") + (frac ? `${frac} ${frac === 1 ? "valor não é inteiro" : "valores não são inteiros"}. ` : "") + `As contas usam números de máquina: acima de 9 · 10¹⁵ perdem exatidão, por isso o corte em um trilhão.`; };
    const vai = () => poe({ txt: campo.value }); q("[data-v=vai]").addEventListener("click", vai); campo.addEventListener("keydown", (ev) => { if (ev.key === "Enter") vai(); });
    el.querySelectorAll("[data-b]").forEach((bt) => bt.addEventListener("click", () => poe({ txt: PRE[+bt.dataset.b] }))); q("[data-v=n0]").addEventListener("input", (ev) => poe({ n0: ev.target.value }));
    SIM.olBancada._ult = { poe, est }; desenha(); };

  /* nome: "Espiral dos primos: mude o número do centro" · matéria: Matemática · tema: PRI03 */
  SIM.olEspiral = (el, F) => { let N = 21, s = 1;
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts">${sl("N", "lado (casas)", 5, 20, (N - 1) / 2, 170)}${sl("s", "número do centro", 1, 60, s, 190)}</div></div></div><div class="palco" data-v="pal" style="padding:6px 0"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (x) => el.querySelector(x);
    const est = () => { const cs = O.espiral(N, s), d1 = cs.filter((c) => c.x === c.y), d2 = cs.filter((c) => c.x === -c.y), cont = (l) => l.filter((c) => O.primo(c.v)).length; return { N, s, casas: cs, total: cs.length, primos: cont(cs), d1: { n: d1.length, primos: cont(d1), vals: d1.map((c) => c.v).sort((a, b) => a - b) }, d2: { n: d2.length, primos: cont(d2), vals: d2.map((c) => c.v).sort((a, b) => a - b) } }; };
    const poe = (o) => { if (o.h != null) N = 2 * Math.max(5, Math.min(20, Math.round(+o.h))) + 1; if (o.N != null) N = 2 * Math.max(5, Math.min(20, Math.round((+o.N - 1) / 2))) + 1; if (o.s != null) s = Math.max(1, Math.min(60, Math.round(+o.s))); desenha(); };
    const desenha = () => { const e = est(), c = Math.min(22, 330 / N), x0 = 280 - (N * c) / 2, h = (N - 1) / 2, melhor = e.d1.primos >= e.d2.primos ? 1 : 2; q("[data-v=N]").value = String(h); q("[data-r=N]").textContent = N; q("[data-v=s]").value = String(s); q("[data-r=s]").textContent = s;
      let g = ""; e.casas.forEach((k) => { const pr = O.primo(k.v), dg = melhor === 1 ? k.x === k.y : k.x === -k.y, x = x0 + (k.x + h) * c, y = 4 + (k.y + h) * c;
        g += `<rect data-c="${k.v}" data-p="${pr ? 1 : 0}" x="${(x + 0.5).toFixed(1)}" y="${(y + 0.5).toFixed(1)}" width="${(c - 1).toFixed(1)}" height="${(c - 1).toFixed(1)}" rx="${c > 12 ? 3 : 1.5}" style="fill:${pr ? "var(--ok)" : "transparent"};opacity:${pr ? (dg ? 1 : 0.55) : 1};stroke:${dg ? "var(--warn)" : "var(--line)"};stroke-width:${dg ? 1.3 : 0.5}"/>` + (N <= 13 ? T(x + c / 2, y + c / 2 + 3.5, k.v, { f: 8.5, c: pr ? "var(--bg)" : "var(--ink3)", w: pr ? 700 : 400 }) : ""); });
      q("[data-v=pal]").innerHTML = svg(560, 8 + N * c, g);
      const dm = melhor === 1 ? e.d1 : e.d2;
      q("[data-v=lt]").innerHTML = vis("casas", `${N} × ${N} = ${e.total}`) + vis("primos na espiral", e.primos) + vis("diagonal destacada", `${dm.primos} primos em ${dm.n}`) + vis("a outra diagonal", `${(melhor === 1 ? e.d2 : e.d1).primos} em ${dm.n}`);
      q("[data-v=st]").innerHTML = `Os números de ${s} a ${s + e.total - 1} foram escritos em espiral a partir do centro; em verde, os primos. Ao longo de uma diagonal, os números seguem um polinômio do 2º grau em relação à distância ao centro: diagonais ricas em primos são polinômios ricos em primos. Na diagonal destacada (contorno amarelo) estão ${dm.vals.slice(0, 6).join(", ")}${dm.vals.length > 6 ? ", …" : ""}: <b>${dm.primos} de ${dm.n}</b> são primos` + (dm.primos === dm.n ? ` (todos nesta janela; não é demonstração de que continue assim, e o tema PRI02 prova que não continua).` : `.`) + ` Experimente o centro 41 e o centro 17.`; };
    q("[data-v=N]").addEventListener("input", (ev) => poe({ h: ev.target.value })); q("[data-v=s]").addEventListener("input", (ev) => poe({ s: ev.target.value }));
    SIM.olEspiral._ult = { poe, est }; desenha(); };

  /* nome: "Caderno de conjecturas (fica salvo neste navegador)" · matéria: Matemática · tema: PRI03 */
  SIM.olCaderno = (el, F) => { const CH = "mat:caderno-primos", EST = ["em teste", "derrubada", "demonstrada"], MAX = 60; let itens = [];
    const le = () => { try { const v = JSON.parse(localStorage.getItem(CH) || "[]"); return Array.isArray(v) ? v.filter((x) => x && typeof x.t === "string").slice(0, MAX).map((x) => ({ t: x.t.slice(0, 400), s: EST.includes(x.s) ? x.s : EST[0], o: typeof x.o === "string" ? x.o.slice(0, 400) : "" })) : []; } catch (e) { return []; } };
    const grava = () => { try { localStorage.setItem(CH, JSON.stringify(itens)); return true; } catch (e) { return false; } };
    el.insertAdjacentHTML("beforeend", `<div class="ctrls"><div><div class="bts" style="align-items:center"><input type="text" data-v="nova" maxlength="400" placeholder="Escreva a conjectura, com o para todo ou o para infinitos" spellcheck="false" autocomplete="off" style="${ESTILO_CAMPO}"><button class="bt peq" data-v="add">anotar</button></div></div></div><div data-v="lista" style="padding:4px 14px 8px"></div><div class="leitor" data-v="lt"></div><div class="status" data-v="st"></div>`);
    const q = (s) => el.querySelector(s);
    const est = () => ({ itens: itens.map((x) => ({ ...x })), n: itens.length, cont: EST.map((s) => itens.filter((x) => x.s === s).length), chave: CH });
    const COR = { "em teste": "var(--warn)", derrubada: "var(--bad)", demonstrada: "var(--ok)" };
    const desenha = () => { const L = q("[data-v=lista]"); L.textContent = "";
      if (!itens.length) { const p = document.createElement("p"); p.style.color = "var(--ink2)"; p.textContent = "O caderno está vazio. Anote a primeira conjectura no campo acima."; L.appendChild(p); }
      itens.forEach((it, i) => { const d = document.createElement("div"); d.dataset.item = String(i); d.style.cssText = "border:1px solid var(--line);border-left:4px solid " + COR[it.s] + ";border-radius:8px;padding:8px 10px;margin:6px 0";
        const t = document.createElement("div"); t.style.fontWeight = "600"; t.textContent = (i + 1) + ". " + it.t; d.appendChild(t);
        const ob = document.createElement("input"); ob.type = "text"; ob.maxLength = 400; ob.value = it.o; ob.placeholder = "observação: contraexemplo, até onde testei, ideia de demonstração…"; ob.dataset.obs = String(i); ob.spellcheck = false; ob.style.cssText = ESTILO_CAMPO + ";width:100%;max-width:100%;margin:6px 0;font-size:.92em"; ob.addEventListener("change", () => { itens[i].o = ob.value.slice(0, 400); grava(); }); d.appendChild(ob);
        const b = document.createElement("div"); b.className = "bts";
        EST.forEach((s) => { const bt = document.createElement("button"); bt.className = "bt peq"; bt.textContent = s; bt.dataset.est = s; bt.setAttribute("aria-pressed", String(it.s === s)); bt.addEventListener("click", () => { itens[i].s = s; grava(); desenha(); }); b.appendChild(bt); });
        const ap = document.createElement("button"); ap.className = "bt peq"; ap.textContent = "apagar"; ap.dataset.apaga = String(i); ap.addEventListener("click", () => { if (ap.dataset.certeza) { itens.splice(i, 1); grava(); desenha(); } else { ap.dataset.certeza = "1"; ap.textContent = "apagar mesmo?"; } }); b.appendChild(ap);
        d.appendChild(b); L.appendChild(d); });
      const c = est().cont;
      q("[data-v=lt]").innerHTML = vis("anotações", itens.length) + vis("em teste", c[0]) + vis("derrubadas", c[1]) + vis("demonstradas", c[2]);
      q("[data-v=st]").textContent = `As anotações ficam guardadas só neste navegador (entram no exportar e importar do site, junto com o progresso). Limite: ${MAX} anotações. "Demonstrada" quer dizer que você tem a demonstração escrita, não que os testes passaram.`; };
    const poe = (o) => { if (o.limpa) itens = []; if (o.add) { const t = String(o.add).trim().slice(0, 400); if (t && itens.length < MAX) itens.push({ t, s: EST.includes(o.s) ? o.s : EST[0], o: "" }); } grava(); desenha(); };
    const add = () => { const c = q("[data-v=nova]"); if (c.value.trim()) { poe({ add: c.value }); c.value = ""; } }; q("[data-v=add]").addEventListener("click", add); q("[data-v=nova]").addEventListener("keydown", (ev) => { if (ev.key === "Enter") add(); });
    itens = le(); SIM.olCaderno._ult = { poe, est, recarrega: () => { itens = le(); desenha(); } }; desenha(); };
})();
