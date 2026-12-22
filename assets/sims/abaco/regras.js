/* Ábaco, capítulo 1: laboratórios de regras (tabela das regras e "qual regra?") (núcleo SIM.abl; ábaco 3D, ABACO.cria). Todo sorteio aceita semente (el._ult.semente(n)); placar só da sessão. */
(function () {
  "use strict";
  const Z = SIM.abl;
  const caixa = (el, extra) => { const d = document.createElement("div"); d.className = "ab-palco"; el.appendChild(d); const op = window.JARVIS && JARVIS.abacoOp ? JARVIS.abacoOp(Object.assign({ hastes: 13 }, extra || {})) : Object.assign({ hastes: 13 }, extra || {}); return ABACO.cria(d, op); };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sorteio = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  /* nome: "Tabela das regras: algarismo da haste × algarismo somado" · matéria: Ábaco · tema: U04, U05, U08 */
  SIM.abRegras = (el, F, o = {}) => {
    let op = o.op || "+";
    const COR = { trivial: "var(--card2)", cinco: "color-mix(in srgb,var(--mod) 28%,var(--card2))", dez: "color-mix(in srgb,var(--acc) 26%,var(--card2))", "dez+cinco": "color-mix(in srgb,var(--ok, #3a9) 30%,var(--card2))" };
    el.insertAdjacentHTML("beforeend", `<div class="vis"><div class="bts" role="group" aria-label="operação"><button type="button" data-o="+" aria-pressed="${op === "+"}">somar</button><button type="button" data-o="-" aria-pressed="${op === "-"}">tirar</button></div>
      <div class="abr-leg" style="display:flex;gap:12px;flex-wrap:wrap;font-size:.88em;margin:6px 0">${Object.keys(COR).map((t) => `<span><i style="display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;background:${COR[t]};border:1px solid var(--line)"></i> ${Z.NOME_TIPO[t]}</span>`).join("")}</div>
      <div class="abr-tab" style="overflow-x:auto"></div><div class="abr-info" aria-live="polite"></div></div>`);
    const tab = el.querySelector(".abr-tab"), info = el.querySelector(".abr-info");
    const desenha = () => {
      let h = `<table class="tb abr" style="text-align:center"><tr><th>na haste ↓ · ${op === "+" ? "somar" : "tirar"} →</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<th>${d}</th>`).join("")}</tr>`;
      for (let a = 0; a <= 9; a++) { h += `<tr><th>${a}</th>`; for (let d = 1; d <= 9; d++) { const r = Z.regra(a, d, op), f = (o.tipos && !o.tipos.includes(r.tipo)) ? 0.35 : 1; h += `<td><button type="button" class="abr-c" data-a="${a}" data-d="${d}" style="width:100%;border:0;border-radius:4px;padding:4px 0;background:${COR[r.tipo]};opacity:${f};color:var(--ink);cursor:pointer" aria-label="${a} ${op === "+" ? "mais" : "menos"} ${d}: ${Z.NOME_TIPO[r.tipo]}">${op === "+" ? (a + d) % 10 : (a - d + 10) % 10}${(op === "+" ? a + d >= 10 : a < d) ? "*" : ""}</button></td>`; } h += "</tr>"; }
      tab.innerHTML = h + `</table><p style="font-size:.85em;color:var(--ink2)">Cada casa mostra o algarismo que fica na haste; * = mexe também na haste da esquerda (${op === "+" ? "vai-um" : "empresta-um"}).</p>`;
      tab.querySelectorAll(".abr-c").forEach((b) => b.addEventListener("click", () => mostra(+b.dataset.a, +b.dataset.d)));
    };
    const mostra = (a, d) => {
      const r = Z.regra(a, d, op), st0 = [0, a], p = []; const st = st0.slice(); Z.aplicaDig(st, 1, d, op, p, 0);
      const ant = op === "-" && a < d ? [1, a] : st0, dep = op === "-" && a < d ? [0, st[1]] : st;
      info.innerHTML = `<p><b>${a} ${op === "+" ? "+" : "−"} ${d}</b> · regra ${Z.NOME_TIPO[r.tipo]}: ${r.linha ? `<b>${esc(r.linha.pt)}</b>.<br><small lang="en" style="color:var(--ink3)">Na tabela da fonte: "${esc(r.linha.en)}"</small>` : `${esc(Z.trivialPt(a, d, op))}.`}</p>${Z.figPar(ant, dep, { letras: true, digitos: true })}`;
      el._ult.ultima = { a, d, op, tipo: r.tipo, linha: r.linha && r.linha.en };
    };
    el.querySelectorAll("[data-o]").forEach((b) => b.addEventListener("click", () => { op = b.dataset.o; el.querySelectorAll("[data-o]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); info.innerHTML = ""; desenha(); }));
    el._ult = { mostra, op: (x) => el.querySelector(`[data-o="${x}"]`).click() };
    desenha();
  };

  /* nome: "Qual regra usar?" · matéria: Ábaco · tema: U04, U05, U06, U08 */
  SIM.abQualRegra = (el, F, o = {}) => {
    let R = Z.gera(o.semente || 5), cur = null, certos = 0, total = 0;
    const ops = o.ops || ["+"], tipos = o.tipos || ["trivial", "cinco", "dez", "dez+cinco"];
    el.insertAdjacentHTML("beforeend", `<div class="vis"><p class="abq-ped" aria-live="polite"></p><div class="abq-fig"></div><div class="abq-alts" role="group" aria-label="regras"></div><p class="abq-res" aria-live="polite"></p><div class="bts"><button type="button" class="abq-novo">outra</button></div><p class="abq-plac" style="color:var(--ink2)"></p></div>`);
    const casos = []; ops.forEach((op) => { for (let a = 0; a <= 9; a++) for (let d = 1; d <= 9; d++) { const r = Z.regra(a, d, op); if (tipos.includes(r.tipo)) casos.push({ a, d, op, r }); } });
    const texto = (c) => (c.r.linha ? c.r.linha.pt : Z.trivialPt(c.a, c.d, c.op));
    const novo = () => {
      cur = casos[Math.floor(R() * casos.length)];
      const certo = texto(cur), outros = [...new Set(casos.filter((c) => c.d === cur.d || c.r.tipo !== cur.r.tipo).map(texto))].filter((t) => t !== certo);
      const op = [certo]; while (op.length < 4 && outros.length) op.push(outros.splice(Math.floor(R() * outros.length), 1)[0]);
      for (let i = op.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [op[i], op[j]] = [op[j], op[i]]; }
      el.querySelector(".abq-ped").innerHTML = `A haste B tem <b>${cur.a}</b>${cur.op === "-" && cur.a < cur.d ? " (e a haste A tem 1)" : ""}. Para ${cur.op === "+" ? "somar" : "tirar"} <b>${cur.d}</b> nela, o que fazer?`;
      el.querySelector(".abq-fig").innerHTML = Z.fig(cur.op === "-" && cur.a < cur.d ? [1, cur.a] : [0, cur.a], { letras: true, digitos: true, larg: 200 });
      const box = el.querySelector(".abq-alts"); box.innerHTML = op.map((t, i) => `<button type="button" class="abq-alt" data-i="${i}" style="display:block;width:100%;text-align:left;margin:4px 0">${esc(t)}</button>`).join("");
      el.querySelector(".abq-res").textContent = "";
      box.querySelectorAll(".abq-alt").forEach((b) => b.addEventListener("click", () => { const ok = op[+b.dataset.i] === certo; total++; if (ok) certos++; el.querySelector(".abq-res").innerHTML = ok ? "Certo." : `Não. ${esc(certo)}.`; el.querySelector(".abq-plac").textContent = `Nesta sessão: ${certos} de ${total}.`; box.querySelectorAll("button").forEach((x) => { x.disabled = true; }); }));
      el._ult.certo = certo; el._ult.ops = op;
    };
    el.querySelector(".abq-novo").addEventListener("click", novo);
    el._ult = { semente: (s) => { R = Z.gera(s); novo(); }, caso: () => cur, casos: () => casos.length };
    novo();
  };

})();
