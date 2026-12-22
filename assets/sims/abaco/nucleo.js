/* Ábaco, capítulo 1 (lições U01 a U12): o núcleo SIM.abl (SIM.ab é das Contas rápidas, em assets/abaco-ferramentas.js: não misturar).
   As regras de mexer as contas e os métodos de multiplicar, dividir e tirar a raiz quadrada são os da fonte (SIM.ABL, GERADO por
   tools/abaco/gera-abaco.py a partir da Wikipedia em inglês, "Soroban", e do Wikibooks em inglês, "Traditional Abacus and Bead
   Arithmetic"; CC BY-SA 4.0). O gerador reescreve os mesmos métodos em Python e só grava se eles refizerem, estado por estado, as
   tabelas da fonte; o teste (tests/tlabsAB.js) confere que estas funções dão o mesmo que as de lá.
   Escolhas do site (ditas nas lições): o arranjo da multiplicação sem resto (o da fonte, tirado da volta 65 × 72 + 47); a haste do
   quociente quando o divisor cabe nos primeiros algarismos (a fonte só mostra o caso em que não cabe; a conta de valor posicional
   está no U10); e, na raiz, o radicando uma haste à direita quando o primeiro algarismo da raiz passa de 4 (a fonte só mostra um 2).
   Estado do ábaco = lista de algarismos, um por haste, da esquerda (A) para a direita. */
(function () {
  "use strict";
  window.SIM = window.SIM || {};
  const Z = (SIM.abl = SIM.abl || {});
  Z.N = 13;
  Z.LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  Z.cu = (x) => [x >= 5 ? 1 : 0, x % 5];
  /* regra trivial: dá para ligar (pôr) ou desligar (tirar) as contas de n direto? */
  Z.podePor = (a, n) => { const [c, u] = Z.cu(a), [cn, un] = Z.cu(n); return c + cn <= 1 && u + un <= 4; };
  Z.podeTirar = (a, n) => { const [c, u] = Z.cu(a), [cn, un] = Z.cu(n); return cn <= c && un <= u; };
  /* que linha da tabela da fonte vale para somar (op "+") ou tirar ("-") d numa haste com a; null = regra trivial */
  Z.tipoRegra = (a, d, op) => {
    if (op === "+") { if (a + d <= 9) return Z.podePor(a, d) ? null : "cinco"; return Z.podeTirar(a, 10 - d) ? "dez" : "dez+cinco"; }
    if (a >= d) return Z.podeTirar(a, d) ? null : "cinco";
    return Z.podePor(a, 10 - d) ? "dez" : "dez+cinco";
  };
  Z.linha = (d, op, tipo) => SIM.ABL.REGRAS.find((r) => r.op === op && r.d === d && r.tipo === tipo) || null;
  Z.regra = (a, d, op) => { const t = Z.tipoRegra(a, d, op); return { tipo: t || "trivial", linha: t ? Z.linha(d, op, t) : null }; };
  Z.NOME_TIPO = { trivial: "direta (regra trivial)", cinco: "com a conta de 5", dez: "com a haste da esquerda", "dez+cinco": "com a haste da esquerda e a conta de 5" };
  /* as contas que mudam, em português (o mesmo texto do ábaco 3D) */
  Z.mexe = (a, b) => (window.ABACO && ABACO.mexe ? ABACO.mexe(a, b) : []);
  /* texto de uma regra trivial: "suba 2 contas de 1" etc. */
  Z.trivialPt = (a, d, op) => Z.mexe(a, op === "+" ? a + d : a - d).join(" e ");

  /* ---------- números e estados ---------- */
  Z.vazio = (N) => Array(N || Z.N).fill(0);
  Z.numDe = (st, a, b) => { let n = 0; for (let i = a; i <= b; i++) n = n * 10 + (st[i] || 0); return n; };
  /* número inteiro com as unidades na haste uni */
  Z.estadoDe = (n, uni, N) => { const st = Z.vazio(N); let k = uni == null ? (N || Z.N) - 1 : uni; n = Math.round(n); while (n > 0 && k >= 0) { st[k] = n % 10; n = Math.floor(n / 10); k--; } return st; };
  /* número com vírgula: dec = quantos algarismos depois da haste das unidades */
  Z.estadoDec = (txt, uni, N) => { const [i, d = ""] = String(txt).replace(",", ".").split("."); const st = Z.vazio(N); [...i].reverse().forEach((c, j) => { if (uni - j >= 0) st[uni - j] = +c; }); [...d].forEach((c, j) => { if (uni + 1 + j < st.length) st[uni + 1 + j] = +c; }); return st; };
  Z.valor = (st, uni) => { let v = 0; st.forEach((x, i) => { v += x * Math.pow(10, uni - i); }); return Math.round(v * 1e9) / 1e9; };
  Z.igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  /* soma v ao número das hastes lo … k; false (sem mexer) se ficaria negativo ou passaria da haste lo */
  Z.somaEm = (st, k, v, lo) => { let n = Z.numDe(st, lo, k) + v; if (n < 0 || n >= Math.pow(10, k + 1 - lo)) return false; for (let i = k; i >= lo; i--) { st[i] = n % 10; n = Math.floor(n / 10); } return true; };
  Z.par = (k) => Z.LET[k - 1] + Z.LET[k];  /* "FG" = as hastes de um número de dois algarismos com as unidades em k */

  /* ---------- somar e tirar, algarismo por algarismo, com as regras da fonte ---------- */
  /* aplica d na haste k; o vai-um (ou o empresta-um) é um passo novo na haste da esquerda, com a regra dela */
  Z.aplicaDig = (st, k, d, op, passos, lo = 0) => {
    const a = st[k], r = Z.regra(a, d, op), b = op === "+" ? (a + d) % 10 : (a - d + 10) % 10, vai = op === "+" ? a + d >= 10 : a < d;
    if (vai && k - 1 < lo) return false;
    st[k] = b; passos.push({ k, op, d, a, b, tipo: r.tipo, linha: r.linha, vai, estado: st.slice() });
    return vai ? Z.aplicaDig(st, k - 1, 1, op, passos, lo) : true;
  };
  /* soma (ou tira) o número n, com as unidades na haste uni, da esquerda para a direita (como a fonte recomenda) */
  Z.conta = (st0, n, uni, op, dec) => {
    const st = st0.slice(), passos = [], t = String(n).replace(",", "."), [ip, dp = ""] = t.split("."), ds = (ip + dp).split("").map(Number), fim = uni + dp.length;
    for (let j = 0; j < ds.length; j++) { const k = fim - (ds.length - 1 - j); if (!ds[j]) continue; if (k < 0 || !Z.aplicaDig(st, k, ds[j], op, passos, 0)) return { ok: false, passos, estado: st }; }
    return { ok: true, passos, estado: st };
  };
  Z.textoPasso = (p) => {
    const h = Z.LET[p.k];
    if (p.tipo === "trivial") return `haste ${h}: ${p.op === "+" ? "somar" : "tirar"} ${p.d} de ${p.a}: ${Z.trivialPt(p.a, p.d, p.op)}`;
    return `haste ${h}: ${p.op === "+" ? "somar" : "tirar"} ${p.d} de ${p.a}: ${p.linha.pt}`;
  };

  /* ---------- divisão moderna (fonte: 4727 ÷ 72 e 1225 ÷ 35) ---------- */
  /* divisor em A…, dividendo a partir da haste (algarismos do divisor) + 3; devolve os passos com o estado e um comentário */
  Z.divide = (dvd, dvs, N) => {
    N = N || Z.N; const st = Z.vazio(N), D = String(dvs), V = String(dvd), m = D.length, dd = [...D].map(Number), ini = m + 3, fim = ini + V.length - 1, passos = [];
    [...D].forEach((c, i) => { st[i] = +c; }); [...V].forEach((c, i) => { st[ini + i] = +c; });
    const poe = (nota, k, tipo) => passos.push({ estado: st.slice(), nota, k, tipo });
    poe(`divisor ${dvs} em ${Z.LET.slice(0, m)}; dividendo ${dvd} em ${Z.LET[ini]}–${Z.LET[fim]}`, null, "ini");
    let k = null;
    for (;;) {
      let L = null; for (let i = k === null ? ini : k + 1; i < N; i++) if (st[i]) { L = i; break; }
      if (L === null) break;
      const cabe = Z.numDe(st, L, L + m - 1) >= dvs, kk = cabe ? L - 2 : L - 1;
      if (kk + 1 + m > fim) break;
      k = kk;
      const dois = Z.numDe(st, k + 1, k + 2);
      let q = Math.max(1, dd[0] ? Math.min(9, Math.floor(dois / dd[0])) : 9);
      st[k] = q; poe(`${dois} ÷ ${dd[0]} ≈ ${q}: tente ${q} como algarismo provisório, na haste ${Z.LET[k]}${cabe ? " (o divisor cabe nos primeiros algarismos: o quociente fica duas hastes à esquerda)" : ""}`, k, "q");
      let j = 0;
      while (j < m) {
        if (!Z.somaEm(st, k + 2 + j, -q * dd[j], k + 1)) {
          q--; st[k] = q; poe(`não dá para tirar ${q + 1} × ${dd[j]}: baixe o algarismo provisório para ${q}`, k, "baixa");
          for (let jj = 0; jj < j; jj++) { Z.somaEm(st, k + 2 + jj, dd[jj], k + 1); poe(`devolva o que foi tirado a mais: 1 × ${dd[jj]} em ${Z.par(k + 2 + jj)}`, k + 2 + jj, "volta"); }
          continue;
        }
        poe(`tire ${q} × ${dd[j]} = ${q * dd[j]} de ${Z.par(k + 2 + j)}`, k + 2 + j, "sub"); j++;
      }
      while (Z.numDe(st, k + 1, k + 1 + m) >= dvs) {
        q++; st[k] = q; poe(`o que sobrou ainda dá para tirar ${dvs}: suba o algarismo para ${q}`, k, "sobe");
        for (let jj = 0; jj < m; jj++) { Z.somaEm(st, k + 2 + jj, -dd[jj], k + 1); poe(`tire 1 × ${dd[jj]} de ${Z.par(k + 2 + jj)}`, k + 2 + jj, "sub"); }
      }
    }
    const q = Z.numDe(st, m, fim - m - 1), r = Z.numDe(st, fim - m, fim);
    poe(`fim: quociente ${q} (até a haste ${Z.LET[fim - m - 1]}) e resto ${r} (em ${Z.LET[fim - m]}–${Z.LET[fim]})`, null, "fim");
    return { passos, q, r, m, ini, fim };
  };

  /* ---------- multiplicação (fonte: a volta 65 × 72 + 47) ---------- */
  /* multiplicador em A…, multiplicando a partir da haste (algarismos do multiplicador) + 2; cada algarismo do multiplicando, da
     direita para a esquerda: some algarismo × cada algarismo do multiplicador (dois algarismos, unidades na haste p + 2 + j) e zere o algarismo */
  Z.multiplica = (x, y, N, st0) => {
    N = N || Z.N; const Y = String(y), m = Y.length, dd = [...Y].map(Number), X = String(x), st = st0 ? st0.slice() : Z.vazio(N), passos = [];
    let pos;
    if (!st0) { [...Y].forEach((c, i) => { st[i] = +c; }); pos = [...X].map((c, i) => { st[m + 2 + i] = +c; return m + 2 + i; }); }
    else pos = x; /* com estado pronto, x é a lista das hastes do multiplicando */
    const poe = (nota, k, tipo) => passos.push({ estado: st.slice(), nota, k, tipo });
    poe(`multiplicador ${y} em ${Z.LET.slice(0, m)}; multiplicando nas hastes ${pos.map((p) => Z.LET[p]).join("")}`, null, "ini");
    for (const p of pos.slice().sort((a, b) => b - a)) {
      const a = st[p];
      dd.forEach((b, j) => { Z.somaEm(st, p + 2 + j, a * b, p + 1); poe(`some ${a} × ${b} = ${String(a * b).padStart(2, "0")} em ${Z.par(p + 2 + j)}`, p + 2 + j, "soma"); });
      st[p] = 0; poe(`zere a haste ${Z.LET[p]}: o ${a} já foi usado`, p, "zera");
    }
    const ult = pos[pos.length - 1] + m + 1;
    return { passos, ult, produto: Z.numDe(st, pos[0] + 1, ult), estado: st };
  };

  /* ---------- raiz quadrada (fonte: os três primeiros algarismos de √456,7890123, "preparando o divisor") ---------- */
  Z.raiz = (xTxt, nAlg, N) => {
    N = N || Z.N; nAlg = nAlg || 4; const t = String(xTxt).replace(",", "."), inteiro = t.split(".")[0], dig = t.replace(".", ""), pre = inteiro.length % 2 ? 1 : 0;
    const g1 = +dig.slice(0, 2 - pre); let y = 0; for (let b = 0; b <= 9; b++) if (b * b <= g1) y = b;
    const g = y >= 5 ? 1 : 0, st = Z.vazio(N), passos = [];
    [...dig].forEach((c, i) => { if (2 + g + pre + i < N) st[2 + g + pre + i] = +c; });
    const poe = (nota, k, tipo) => passos.push({ estado: st.slice(), nota, k, tipo });
    poe(`radicando com o primeiro grupo em ${Z.LET[2 + g]}${Z.LET[3 + g]}${g ? " (uma haste à direita: escolha do site para o primeiro algarismo da raiz maior que 4)" : ""}`, null, "ini");
    st[1] = y; poe(`maior quadrado que cabe em ${g1}: ${y}² = ${y * y}; primeiro algarismo da raiz em B`, 1, "q");
    Z.somaEm(st, 3 + g, -y * y, 2 + g); poe(`tire ${y}² = ${y * y} do primeiro grupo`, 3 + g, "sub");
    Z.somaEm(st, 1, y, 0); poe(`dobre o algarismo de B: as hastes da raiz passam a guardar o dobro, ${2 * y}`, 1, "dobra");
    let yy = y;
    for (let i = 2; i <= nAlg; i++) {
      const resto = Z.numDe(st, i + 1, 2 * i + 1 + g);
      let b = Math.min(9, Math.floor(resto / (20 * yy)));
      const b0 = b; while ((20 * yy + b) * b > resto) b--;
      st[i] = b; poe(`${resto} ÷ ${20 * yy} ≈ ${b0}${b0 !== b ? `, mas ${(20 * yy + b0) * b0} passa de ${resto}: fica ${b}` : ""}; algarismo novo ${b} na haste ${Z.LET[i]}`, i, "q");
      for (let r = 0; r <= i; r++) { const v = st[r]; if (!v) continue; Z.somaEm(st, i + 1 + g + r, -b * v, i + 1); poe(`tire ${b} × ${v} = ${String(b * v).padStart(2, "0")} de ${Z.par(i + 1 + g + r)}`, i + 1 + g + r, "sub"); }
      Z.somaEm(st, i, b, 0); poe(`dobre o ${b} da haste ${Z.LET[i]}`, i, "dobra");
      yy = 10 * yy + b;
    }
    return { passos, y: yy, dobro: Z.numDe(st, 0, nAlg), g, estado: st };
  };

  /* ---------- desenho do soroban (figura própria do site, em SVG) ---------- */
  /* o = { D, uni (haste das unidades: ponto nela e a cada 3), pontos: [hastes com ponto fixo, no lugar dos de uni], unidade: haste marcada
          com um triângulo embaixo (a escolhida como unidades), marca: [hastes], antes: estado (contas que mudaram ganham um anel),
          letras: true, digitos: true, rot: {haste: texto embaixo}, larg } */
  Z.fig = (st, o = {}) => {
    const N = st.length, W = o.larg || 560, passo = Math.min(42, (W - 40) / N), x0 = (W - passo * (N - 1)) / 2, topo = o.letras ? 20 : 6;
    const yB = topo + 52, H = topo + 150 + (o.digitos || o.rot || o.unidade != null ? 22 : 0), bw = Math.min(34, passo - 6), bh = 13;
    const conta = (x, y, ativa, anel) => { const p = `M${x - bw / 2},${y} L${x - bw / 2 + 5},${y - bh / 2} L${x + bw / 2 - 5},${y - bh / 2} L${x + bw / 2},${y} L${x + bw / 2 - 5},${y + bh / 2} L${x - bw / 2 + 5},${y + bh / 2} Z`;
      return `<path d="${p}" style="fill:${ativa ? "var(--mod)" : "color-mix(in srgb,var(--mod) 22%,var(--card2))"};stroke:${anel ? "var(--acc)" : "color-mix(in srgb,var(--mod) 60%,var(--ink3))"};stroke-width:${anel ? 2.6 : 1}"/>`; };
    let s = `<rect x="${x0 - passo / 2 - 6}" y="${topo}" width="${passo * (N - 1) + passo + 12}" height="138" rx="8" style="fill:color-mix(in srgb,var(--card2) 70%,transparent);stroke:var(--ink3);stroke-width:2"/>`;
    for (let i = 0; i < N; i++) {
      const x = x0 + i * passo;
      if ((o.marca || []).includes(i)) s += `<rect x="${x - passo / 2 + 1}" y="${topo + 2}" width="${passo - 2}" height="134" rx="5" style="fill:color-mix(in srgb,var(--acc) 16%,transparent)"/>`;
      s += `<line x1="${x}" x2="${x}" y1="${topo + 4}" y2="${topo + 134}" style="stroke:var(--ink3);stroke-width:1.4"/>`;
    }
    s += `<rect x="${x0 - passo / 2 - 6}" y="${yB - 4}" width="${passo * (N - 1) + passo + 12}" height="8" style="fill:var(--ink3)"/>`;
    const pts = o.pontos || (o.uni != null ? Array.from({ length: Math.floor(o.uni / 3) + 1 }, (_, k) => o.uni - 3 * k) : []);
    pts.forEach((i) => { s += `<circle cx="${x0 + i * passo}" cy="${yB}" r="2.6" style="fill:var(--bg)"/>`; });
    if (o.unidade != null) { const x = x0 + o.unidade * passo; s += `<path d="M${x - 6},${topo + 147} L${x + 6},${topo + 147} L${x},${topo + 140} Z" style="fill:var(--acc)"/>`; }
    for (let i = 0; i < N; i++) {
      const x = x0 + i * passo, [c, u] = Z.cu(st[i]), [c0, u0] = o.antes ? Z.cu(o.antes[i]) : [c, u];
      s += conta(x, c ? yB - 4 - bh / 2 - 1 : topo + 4 + bh / 2 + 1, c, c !== c0);
      for (let j = 0; j < 4; j++) {
        const on = j < u, y = on ? yB + 5 + bh / 2 + j * bh : topo + 134 - bh / 2 - (3 - j) * bh;
        const mudou = o.antes && (j < u) !== (j < u0);
        s += conta(x, y, on, mudou);
      }
      if (o.letras) s += `<text x="${x}" y="${topo - 6}" text-anchor="middle" style="font:600 11px Inter,system-ui,sans-serif;fill:var(--ink2)">${Z.LET[i]}</text>`;
      const rot = o.rot && o.rot[i] != null ? o.rot[i] : o.digitos ? st[i] : null;
      if (rot != null) s += `<text x="${x}" y="${topo + 156}" text-anchor="middle" style="font:700 13px Inter,system-ui,sans-serif;fill:var(--ink)">${rot}</text>`;
    }
    return o.D ? o.D.svg(W, H, s, "figura") : `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin:0 auto" role="img" aria-label="soroban">${s}</svg>`;
  };
  /* duas figuras lado a lado (antes → depois), hastes de poucas contas */
  Z.figPar = (a, b, o = {}) => { const s1 = Z.fig(a, Object.assign({}, o, { larg: 270, D: null })), s2 = Z.fig(b, Object.assign({}, o, { larg: 270, D: null, antes: a })); return `<div style="display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap"><div style="flex:1;min-width:220px">${s1}<p style="text-align:center;margin:2px 0;color:var(--ink2);font-size:.9em">antes</p></div><div style="font-size:1.4em;color:var(--ink2)">→</div><div style="flex:1;min-width:220px">${s2}<p style="text-align:center;margin:2px 0;color:var(--ink2);font-size:.9em">depois (as contas que mexeram têm borda)</p></div></div>`; };
  Z.alts = (certo, erradas, p) => SIM.alt5(certo, [...new Set(erradas.map(String))].filter((e) => e !== String(certo)), p);
  Z.fmt = (v) => (window.ABACO && ABACO.fmt ? ABACO.fmt(v, 6) : String(v));
  /* gerador com semente (mulberry32), para os laboratórios e os testes */
  Z.gera = (s) => { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  Z.nota = (k) => { const n = SIM.ABL.NOTAS[k]; return `<blockquote style="margin:8px 0;padding:6px 12px;border-left:3px solid var(--mod);color:var(--ink2)">${n.pt}<br><small lang="en" style="color:var(--ink3)">Na fonte: "${n.en}"</small></blockquote>`; };
})();
