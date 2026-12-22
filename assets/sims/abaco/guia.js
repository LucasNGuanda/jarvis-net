/* Ábaco, capítulo 1: laboratórios de conta guiada (e os geradores de conta) (núcleo SIM.abl; ábaco 3D, ABACO.cria). Todo sorteio aceita semente (el._ult.semente(n)); placar só da sessão. */
(function () {
  "use strict";
  const Z = SIM.abl;
  const caixa = (el, extra) => { const d = document.createElement("div"); d.className = "ab-palco"; el.appendChild(d); const op = window.JARVIS && JARVIS.abacoOp ? JARVIS.abacoOp(Object.assign({ hastes: 13 }, extra || {})) : Object.assign({ hastes: 13 }, extra || {}); return ABACO.cria(d, op); };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sorteio = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  /* Conta guiada: o.gera(R) → { titulo, passos: [{ estado, nota }], uni } (o primeiro estado é o de partida). A pessoa mexe nas contas;
     quando o ábaco fica igual a um estado mais à frente na lista, o laboratório anda até ele (pode pular passos, mas não errar o caminho). */
  /* nome: "Conta guiada no ábaco" · matéria: Ábaco · tema: U03, U04, U05, U06, U07, U08, U09, U10, U11, U12 */
  SIM.abGuia = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 3), conta = null, i = 0, dicas = 0;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="abg-tit" aria-live="polite" style="font-weight:600"></p><div class="abg-ab"></div>
      <div class="bts"><button type="button" class="abg-dica">dica</button><button type="button" class="abg-faz">fazer este passo</button><button type="button" class="abg-rec">recomeçar</button><button type="button" class="abg-novo">outra conta</button></div>
      <p class="abg-msg" aria-live="polite"></p><ol class="abg-lista" style="font-size:.92em"></ol></div>`);
    const a = caixa(el.querySelector(".abg-ab")), tit = el.querySelector(".abg-tit"), msg = el.querySelector(".abg-msg"), lista = el.querySelector(".abg-lista");
    const desenhaLista = () => { lista.innerHTML = conta.passos.slice(1).map((p, j) => `<li style="${j + 1 <= i ? "color:var(--ink2)" : j + 1 === i + 1 ? "font-weight:600" : "opacity:.35"}">${j + 1 <= i ? "✓ " + esc(p.nota) : j + 1 === i + 1 ? "agora: o próximo passo" : "…"}</li>`).join(""); };
    const anda = () => {
      const d = a.digitos();
      for (let j = conta.passos.length - 1; j > i; j--) if (Z.igual(d, conta.passos[j].estado)) { i = j; break; }
      desenhaLista();
      if (i === conta.passos.length - 1) { msg.innerHTML = `<b>Pronto.</b> ${esc(conta.fim || "")}${dicas ? ` (com ${dicas} ${dicas === 1 ? "dica" : "dicas"})` : ""}`; el._ult.feito = true; }
    };
    const nova = () => { conta = o.gera(R); i = 0; dicas = 0; el._ult.feito = false; a.unidadeEm(conta.uni == null ? 12 : conta.uni); a.poe(conta.passos[0].estado); tit.innerHTML = conta.titulo; msg.textContent = "Mexa nas contas do ábaco; o próximo passo aparece quando você chegar nele."; desenhaLista(); };
    a.onMuda(() => { if (conta) anda(); });
    el.querySelector(".abg-dica").addEventListener("click", () => { if (i < conta.passos.length - 1) { dicas++; msg.textContent = "Próximo passo: " + conta.passos[i + 1].nota + "."; } });
    el.querySelector(".abg-faz").addEventListener("click", () => { if (i < conta.passos.length - 1) { a.poe(conta.passos[i + 1].estado, true); anda(); } });
    el.querySelector(".abg-rec").addEventListener("click", () => { a.poe(conta.passos[0].estado); i = 0; desenhaLista(); msg.textContent = ""; });
    el.querySelector(".abg-novo").addEventListener("click", nova);
    el._ult = { semente: (s) => { R = Z.gera(s); nova(); }, conta: () => conta, passo: () => i, abaco: a, feito: false };
    nova();
  };
  /* geradores de conta guiada (somar e tirar com um tipo de regra, multiplicar, dividir, raiz) */
  SIM.abGeraConta = {
    /* soma ou subtração em que TODAS as regras usadas estão em tipos (e pelo menos uma é a do tema) */
    soma: (o) => (R) => {
      for (let t = 0; t < 4000; t++) {
        const nd = o.alg || 3, x = sorteio(R, Math.pow(10, nd - 1), Math.pow(10, nd) - 1), y = sorteio(R, Math.pow(10, (o.alg2 || nd) - 1), Math.pow(10, o.alg2 || nd) - 1), op = o.op || "+";
        if (op === "-" && y > x) continue;
        const c = Z.conta(Z.estadoDe(x, 12), y, 12, op);
        if (!c.ok || !c.passos.every((p) => o.tipos.includes(p.tipo)) || (o.precisa && !c.passos.some((p) => p.tipo === o.precisa))) continue;
        const ps = [{ estado: Z.estadoDe(x, 12), nota: "partida" }].concat(c.passos.map((p) => ({ estado: p.estado, nota: Z.textoPasso(p) })));
        return { titulo: `${x} ${op === "+" ? "+" : "−"} ${y}`, passos: ps, uni: 12, fim: `${x} ${op === "+" ? "+" : "−"} ${y} = ${op === "+" ? x + y : x - y}.` };
      }
      return null;
    },
    /* soma ou subtração com vírgula: unidades na haste J (com ponto), duas casas decimais no máximo */
    dec: (o) => (R) => {
      const tx = (v) => (v / 100).toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
      for (let t = 0; t < 2000; t++) {
        const op = o.op || "+", x = sorteio(R, o.x0 || 101, o.x1 || 99999), y = sorteio(R, o.y0 || 11, o.y1 || 9999); if (op === "-" && y > x) continue;
        const X = tx(x), Y = tx(y), c = Z.conta(Z.estadoDec(X, 9), Y, 9, op); if (!c.ok) continue;
        const ps = [{ estado: Z.estadoDec(X, 9), nota: "partida" }].concat(c.passos.map((p) => ({ estado: p.estado, nota: Z.textoPasso(p) })));
        return { titulo: `${X} ${op === "+" ? "+" : "−"} ${Y}`, passos: ps, uni: 9, fim: `${X} ${op === "+" ? "+" : "−"} ${Y} = ${tx(op === "+" ? x + y : x - y)}.`, x: x / 100, y: y / 100, op };
      }
      return null;
    },
    mul: (o) => (R) => { const x = sorteio(R, o.x0 || 12, o.x1 || 99), y = sorteio(R, o.y0 || 2, o.y1 || 9), c = Z.multiplica(x, y); return { titulo: `${x} × ${y}`, passos: c.passos, uni: c.ult, fim: `${x} × ${y} = ${x * y}.` }; },
    div: (o) => (R) => { const y = sorteio(R, o.y0 || 2, o.y1 || 9), q = sorteio(R, o.q0 || 11, o.q1 || 99), r = o.resto ? sorteio(R, 0, y - 1) : 0, x = q * y + r, c = Z.divide(x, y); return { titulo: `${x} ÷ ${y}`, passos: c.passos, uni: 12, fim: `${x} ÷ ${y}: quociente ${c.q}, resto ${c.r}.` }; },
    raiz: (o) => (R) => { const y = sorteio(R, o.y0 || 11, o.y1 || 49), x = y * y, c = Z.raiz(String(x), String(y).length); return { titulo: `√${x}`, passos: c.passos, uni: 12, fim: `As hastes da raiz guardam o dobro, ${c.dobro}: a raiz é ${c.dobro / 2}.` }; },
  };

  /* nome: "Dá para somar direto?" · matéria: Ábaco · tema: U03 */
  SIM.ablDireto = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 31), cur = null, certos = 0, total = 0; const op = o.op || "+";
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="abd-ped" aria-live="polite"></p><div class="abd-fig"></div>
      <div class="bts"><button type="button" data-r="sim">dá direto</button><button type="button" data-r="nao">não dá direto</button><button type="button" class="abd-novo">outra</button></div>
      <p class="abd-res" aria-live="polite"></p><p class="abd-plac" style="color:var(--ink2)"></p></div>`);
    const novo = () => { let a, d; do { a = Math.floor(R() * 10); d = 1 + Math.floor(R() * 9); } while (op === "-" && d > a && R() < 0.7);
      cur = { a, d, direto: Z.tipoRegra(a, d, op) === null };
      el.querySelector(".abd-ped").innerHTML = `A haste tem <b>${a}</b>. Dá para ${op === "+" ? "somar" : "tirar"} <b>${d}</b> só mexendo nas contas desta haste, sem regra nenhuma?`;
      el.querySelector(".abd-fig").innerHTML = Z.fig([a], { larg: 120 }); el.querySelector(".abd-res").textContent = ""; };
    el.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => { if (!cur) return; const ok = (b.dataset.r === "sim") === cur.direto; total++; if (ok) certos++;
      const [c, u] = Z.cu(cur.a), [cd, ud] = Z.cu(cur.d);
      el.querySelector(".abd-res").textContent = (ok ? "Certo. " : "Não. ") + (cur.direto ? `Dá: ${Z.trivialPt(cur.a, cur.d, op)}.` : op === "+" ? `Não dá: ${c + cd > 1 ? "a conta de 5 já está encostada" : cur.a + cur.d > 9 ? "passa de 9" : "faltam contas de 1 livres (" + (4 - u) + " livres, precisa de " + ud + ")"}.` : `Não dá: ${cd > c ? "não há conta de 5 encostada para tirar" : cur.d > cur.a ? "o algarismo é menor que " + cur.d : "faltam contas de 1 encostadas (" + u + " encostadas, precisa de " + ud + ")"}.`);
      el.querySelector(".abd-plac").textContent = `Nesta sessão: ${certos} de ${total}.`; cur = null; }));
    el.querySelector(".abd-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, caso: () => cur, placar: () => [certos, total] };
    novo();
  };

  /* O exercício 123456789 da fonte: somar nove vezes (e, com o.tirar, tirar nove vezes). Anda quando o ábaco mostra o próximo total;
     conta, pelas regras do site (Z.conta), os passos de cada tipo e as linhas da tabela já usadas. */
  /* nome: "O exercício 123456789" · matéria: Ábaco · tema: U06, U08 */
  SIM.ab123 = (el, F, o = {}) => {
    const NUM = 123456789, alvos = []; let st = Z.vazio(13), i = 0; const usos = {}, linhas = new Set(), pares = new Set();
    const ops = o.tirar ? ["+", "-"] : ["+"];
    ops.forEach((op) => { for (let k = 0; k < 9; k++) { const c = Z.conta(st, NUM, 12, op); alvos.push({ op, estado: c.estado, passos: c.passos, v: Z.valor(c.estado, 12) }); st = c.estado; } });
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="a123-ped" aria-live="polite" style="font-weight:600"></p><div class="a123-ab"></div>
      <div class="bts"><button type="button" class="a123-faz">fazer esta conta</button><button type="button" class="a123-rec">recomeçar</button></div>
      <p class="a123-msg" aria-live="polite"></p><div class="a123-tab"></div></div>`);
    const a = caixa(el.querySelector(".a123-ab")), ped = el.querySelector(".a123-ped"), msg = el.querySelector(".a123-msg"), tab = el.querySelector(".a123-tab");
    const NT = { trivial: "direta", cinco: "conta de 5", dez: "vai-um ou empresta-um", "dez+cinco": "as duas trocas" };
    const total = SIM.ABL.REGRAS.filter((r) => r.tipo !== "trivial").length;
    const desenha = () => {
      if (i < alvos.length) { const al = alvos[i], ant = i ? alvos[i - 1].v : 0; ped.textContent = `${i + 1}ª conta de ${alvos.length}: ${al.op === "+" ? "some" : "tire"} 123456789 (de ${Z.fmt(ant)} para ${Z.fmt(al.v)})`; }
      else ped.textContent = o.tirar ? "Pronto: o ábaco voltou a zero. Se não voltasse, haveria um erro no caminho." : "Pronto: nove somas, 1.111.111.101.";
      tab.innerHTML = `<table class="tb"><tr><th>regra</th><th>somar</th>${o.tirar ? "<th>tirar</th>" : ""}</tr>${Object.keys(NT).map((t) => `<tr><td>${NT[t]}</td><td>${usos["+" + t] || 0}</td>${o.tirar ? `<td>${usos["-" + t] || 0}</td>` : ""}</tr>`).join("")}</table>
        <p style="color:var(--ink2)">Linhas da tabela da fonte usadas até aqui: ${linhas.size} de ${o.tirar ? total : total / 2}. Pares (algarismo, algarismo) diferentes: ${pares.size}.</p>`;
    };
    const conta = (al) => al.passos.forEach((q) => { usos[q.op + q.tipo] = (usos[q.op + q.tipo] || 0) + 1; if (q.linha) linhas.add(q.op + q.linha.en); pares.add(q.op + q.a + "," + q.d); });
    const anda = () => { if (i < alvos.length && Z.igual(a.digitos(), alvos[i].estado)) { conta(alvos[i]); i++; msg.textContent = i < alvos.length ? "Certo. Próxima conta." : ""; desenha(); } };
    const rec = () => { i = 0; for (const k in usos) delete usos[k]; linhas.clear(); pares.clear(); a.unidadeEm(12); a.poe(Z.vazio(13)); msg.textContent = ""; desenha(); };
    a.onMuda(anda);
    el.querySelector(".a123-faz").addEventListener("click", () => { if (i < alvos.length) { a.poe(alvos[i].estado, true); anda(); } });
    el.querySelector(".a123-rec").addEventListener("click", rec);
    el._ult = { alvos: () => alvos, passo: () => i, usos: () => Object.assign({}, usos), linhas: () => linhas.size, pares: () => pares.size, abaco: a, recomeca: rec };
    rec();
  };

  /* nome: "Dá para tirar direto?" · matéria: Ábaco · tema: U07 */
  SIM.ablDiretoMenos = (el, F, o = {}) => SIM.ablDireto(el, F, Object.assign({ op: "-", semente: 71 }, o));

  /* Produtos parciais: a tabela algarismo × algarismo (com o valor de cada casa) e a soma deles, que é o produto. */
  /* nome: "Os produtos parciais" · matéria: Ábaco · tema: U09 */
  SIM.ablParciais = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 91), x = 0, y = 0, certos = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="apc-ped" style="font-weight:600"></p><div class="apc-tab"></div>
      <div class="bts"><input class="apc-in" inputmode="numeric" aria-label="produto" style="width:9em"><button type="button" class="apc-ok">conferir</button><button type="button" class="apc-mostra">mostrar a soma</button><button type="button" class="apc-novo">outro</button></div>
      <p class="apc-res" aria-live="polite"></p></div>`);
    const tab = el.querySelector(".apc-tab"), res = el.querySelector(".apc-res"), inp = el.querySelector(".apc-in");
    const parciais = () => { const X = String(x), Y = String(y), v = []; [...X].forEach((a, i) => [...Y].forEach((b, j) => v.push({ a: +a, b: +b, e: (X.length - 1 - i) + (Y.length - 1 - j) }))); return v; };
    const desenha = (comSoma) => { const X = String(x), Y = String(y), P = parciais();
      el.querySelector(".apc-ped").textContent = `${x} × ${y}: ${P.length} produtos parciais`;
      tab.innerHTML = `<table class="tb"><tr><th>×</th>${[...Y].map((b, j) => `<th>${b}${"0".repeat(Y.length - 1 - j)}</th>`).join("")}</tr>${[...X].map((a, i) => `<tr><th>${a}${"0".repeat(X.length - 1 - i)}</th>${[...Y].map((b, j) => { const v = a * b * Math.pow(10, X.length - 1 - i + Y.length - 1 - j); return `<td>${Z.fmt(v)}</td>`; }).join("")}</tr>`).join("")}</table>` +
        (comSoma ? `<p>Soma: ${P.map((q) => Z.fmt(q.a * q.b * Math.pow(10, q.e))).join(" + ")} = <b>${Z.fmt(x * y)}</b></p>` : ""); };
    const novo = () => { x = 10 + Math.floor(R() * 990); y = 10 + Math.floor(R() * 90); inp.value = ""; res.textContent = ""; desenha(false); };
    el.querySelector(".apc-ok").addEventListener("click", () => { const v = Number(String(inp.value).replace(/\D/g, "")); total++; const ok = v === x * y; if (ok) certos++; res.textContent = (ok ? "Certo." : "Ainda não.") + ` (Nesta sessão: ${certos} de ${total}.)`; });
    el.querySelector(".apc-mostra").addEventListener("click", () => desenha(true));
    el.querySelector(".apc-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, par: () => [x, y], parciais, confere: (v) => { inp.value = String(v); el.querySelector(".apc-ok").click(); return /^Certo/.test(res.textContent); } };
    novo();
  };

  /* Dividir tirando o divisor de novo e de novo (a ideia da tabela "1225 ÷ 35" da fonte, com um contador). */
  /* nome: "Dividir tirando de novo e de novo" · matéria: Ábaco · tema: U10 */
  SIM.ablSubRep = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 101), x = 0, y = 0, resto = 0, cont = 0;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="asr-ped" style="font-weight:600"></p><div class="asr-fig"></div>
      <div class="bts"><button type="button" class="asr-tira">tirar o divisor</button><button type="button" class="asr-novo">outra</button></div>
      <p class="asr-res" aria-live="polite"></p></div>`);
    const fig = el.querySelector(".asr-fig"), res = el.querySelector(".asr-res");
    const desenha = () => { const st = Z.vazio(13); String(y).split("").forEach((c, i) => { st[i] = +c; }); String(cont).split("").reverse().forEach((c, i) => { st[5 - i] = +c; }); String(resto).split("").reverse().forEach((c, i) => { st[12 - i] = +c; });
      fig.innerHTML = Z.fig(st, { letras: true, digitos: true }) + `<p style="color:var(--ink2);font-size:.9em">Divisor em A, contador terminando em F, o que sobra terminando em M.</p>`;
      el.querySelector(".asr-ped").textContent = `${x} ÷ ${y}: o contador diz quantas vezes ${y} já foi tirado.`; };
    const novo = () => { y = 2 + Math.floor(R() * 8); x = y * (2 + Math.floor(R() * 9)) + Math.floor(R() * y); resto = x; cont = 0; res.textContent = ""; desenha(); };
    const tira = () => { if (resto < y) { res.textContent = `Não dá mais: o que sobrou (${resto}) é menor que ${y}. Quociente ${cont}, resto ${resto}.`; return false; } resto -= y; cont++; res.textContent = `Tirou ${y}: sobra ${resto}; contador ${cont}.`; desenha(); return true; };
    el.querySelector(".asr-tira").addEventListener("click", tira);
    el.querySelector(".asr-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, par: () => [x, y], tira, estado: () => ({ resto, cont }) };
    novo();
  };

  /* Multiplicar com vírgula: o produto dos números sem vírgula fica no ábaco; a pessoa escolhe a haste das unidades. */
  /* nome: "Onde fica a vírgula do produto?" · matéria: Ábaco · tema: U11 */
  SIM.ablVirgula = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 111), x = 0, y = 0, px = 0, py = 0, dig = [], uni = 12, certos = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="avg-ped" aria-live="polite" style="font-weight:600"></p><div class="avg-ab"></div>
      <div class="bts" role="group" aria-label="haste das unidades">${Z.LET.split("").map((c, i) => `<button type="button" data-u="${i}" aria-pressed="${i === 12}">${c}</button>`).join("")}</div>
      <p class="avg-val" aria-live="polite" style="font-size:1.1em;font-weight:600"></p><div class="bts"><button type="button" class="avg-novo">outro</button></div><p class="avg-res" aria-live="polite"></p></div>`);
    const a = caixa(el.querySelector(".avg-ab")), txt = (v, c) => v.toFixed(c).replace(".", ",");
    const mostra = () => { el.querySelectorAll("[data-u]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.u === uni))); a.unidadeEm(uni); const v = Z.valor(dig, uni); el.querySelector(".avg-val").textContent = `Unidades na haste ${Z.LET[uni]}: o ábaco vale ${Z.fmt(v)}`; return v; };
    const novo = () => { px = 1 + Math.floor(R() * 2); py = Math.floor(R() * 2); const X = 11 + Math.floor(R() * 989), Y = 2 + Math.floor(R() * 97); x = X / Math.pow(10, px); y = Y / Math.pow(10, py);
      dig = Z.estadoDe(X * Y, 12); a.poe(dig); uni = 12; el.querySelector(".avg-ped").textContent = `${txt(x, px)} × ${txt(y, py)}: o ábaco mostra ${X} × ${Y} = ${X * Y} (sem vírgula). Escolha a haste das unidades para ele valer o produto com vírgula.`; el.querySelector(".avg-res").textContent = ""; mostra(); };
    const alvo = () => Math.round(x * y * 1e6) / 1e6;
    el.querySelectorAll("[data-u]").forEach((b) => b.addEventListener("click", () => { uni = +b.dataset.u; const v = mostra(); total++; const ok = Math.abs(v - alvo()) < 1e-9; if (ok) certos++;
      el.querySelector(".avg-res").textContent = (ok ? `Certo: ${px + py} ${px + py === 1 ? "casa" : "casas"} depois da vírgula (${px} de um, ${py} do outro).` : "Ainda não.") + ` Nesta sessão: ${certos} de ${total}.`; }));
    el.querySelector(".avg-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, caso: () => ({ x, y, px, py }), alvo, escolhe: (i) => el.querySelector(`[data-u="${i}"]`).click(), valor: () => Z.valor(dig, uni), abaco: a };
    novo();
  };

  /* Raiz quadrada: achar o próximo algarismo b, o maior com (20y + b)·b ≤ resto (a regra da fonte). */
  /* nome: "Achar o próximo algarismo da raiz" · matéria: Ábaco · tema: U12 */
  SIM.ablAchaB = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 121), y = 0, resto = 0, certos = 0, total = 0;
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="aab-ped" aria-live="polite" style="font-weight:600"></p>
      <div class="bts" role="group" aria-label="algarismo b">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((b) => `<button type="button" data-b="${b}">${b}</button>`).join("")}</div>
      <p class="aab-res" aria-live="polite"></p><div class="bts"><button type="button" class="aab-novo">outro</button></div></div>`);
    const melhor = () => { let b = 0; while (b < 9 && (20 * y + b + 1) * (b + 1) <= resto) b++; return b; };
    const novo = () => { y = 1 + Math.floor(R() * 40); const b = Math.floor(R() * 10); resto = (20 * y + b) * b + Math.floor(R() * (20 * y + 2 * b + 1)); if (resto > (20 * y + 9) * 9 + 20 * y + 18) resto = (20 * y + 9) * 9;
      el.querySelector(".aab-ped").textContent = `Raiz até aqui: y = ${y}. Resto com o próximo grupo colado: ${resto}. Qual é o maior algarismo b com (20 × ${y} + b) × b ≤ ${resto}? (Estimativa: ${resto} ÷ ${20 * y} ≈ ${Math.min(9, Math.floor(resto / (20 * y)))}.)`; el.querySelector(".aab-res").textContent = ""; };
    el.querySelectorAll("[data-b]").forEach((bt) => bt.addEventListener("click", () => { const b = +bt.dataset.b, v = (20 * y + b) * b, m = melhor(); total++; const ok = b === m; if (ok) certos++;
      el.querySelector(".aab-res").textContent = `(20 × ${y} + ${b}) × ${b} = ${v} ${v <= resto ? "≤" : ">"} ${resto}. ` + (ok ? "Certo: é o maior." : v > resto ? "Passou: baixe." : "Cabe, mas há um maior.") + ` Nesta sessão: ${certos} de ${total}.`; }));
    el.querySelector(".aab-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, caso: () => ({ y, resto }), escolhe: (b) => { el.querySelector(`[data-b="${b}"]`).click(); return /Certo/.test(el.querySelector(".aab-res").textContent); } };
    novo();
  };
})();
