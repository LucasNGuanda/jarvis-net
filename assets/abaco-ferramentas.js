/* Ábaco (α 8.7): as páginas dos capítulos 2 (Contas rápidas, #/abaco-contas) e 3 (Mexer livremente e personalizar, #/abaco-livre).
   São abas-ferramenta (window.PAGINAS.abacoContas e abacoLivre), não laboratórios de tema. O ábaco em si é o de
   assets/abaco3d.js (ABACO.cria); a aparência escolhida na oficina fica em jarvis:abaco.op e vale nas duas páginas.
   Contas rápidas: rodadas de 10 contas; a pessoa faz a conta NO ÁBACO e aperta "Conferir": o site lê o valor que está nas hastes.
   Níveis, como o autor descreveu:
     fácil   = somas e subtrações simples;
     médio   = somas e subtrações difíceis, multiplicação e divisão simples;
     difícil = as quatro operações difíceis;
     chefão  = as quatro difíceis, mais potências e raízes quadradas.
   Os tamanhos dos números de cada nível (abaixo, em SIM.ab.NIVEIS) são escolha do site. Toda divisão é exata e toda raiz é de um
   quadrado perfeito, porque a resposta é lida nas hastes como número inteiro. Placar só da rodada: nada de pontos guardados. */
(function () {
  "use strict";
  window.SIM = window.SIM || {};
  const AB = (SIM.ab = SIM.ab || {});
  const gera = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ent = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  AB.gera = gera;
  AB.NIVEIS = {
    facil: { nome: "Fácil", ops: ["+", "−"], tam: { "+": [[1, 9, 1, 9], [10, 99, 1, 9], [10, 50, 10, 49]], "−": [[2, 9, 1, 9], [10, 99, 1, 9], [20, 99, 10, 19]] } },
    medio: { nome: "Médio", ops: ["+", "−", "×", "÷"], tam: { "+": [[100, 999, 100, 999]], "−": [[100, 999, 100, 999]], "×": [[11, 99, 2, 9]], "÷": [[2, 9, 2, 30]] } },
    dificil: { nome: "Difícil", ops: ["+", "−", "×", "÷"], tam: { "+": [[1000, 99999, 1000, 99999]], "−": [[1000, 99999, 1000, 99999]], "×": [[100, 999, 11, 99]], "÷": [[11, 99, 100, 999]] } },
    chefao: { nome: "Chefão final", ops: ["+", "−", "×", "÷", "^", "√"], tam: { "+": [[10000, 999999, 10000, 999999]], "−": [[10000, 999999, 10000, 999999]], "×": [[100, 999, 100, 999]], "÷": [[100, 999, 100, 999]] } },
  };
  /* uma conta: { t: texto, tex: TeX, r: resposta inteira, op } */
  AB.conta = (nivel, R) => {
    const N = AB.NIVEIS[nivel] || AB.NIVEIS.facil, op = N.ops[Math.floor(R() * N.ops.length)];
    if (op === "^") { const tipo = R(); let b, e; if (tipo < 0.4) { b = 2; e = ent(R, 8, 20); } else if (tipo < 0.7) { b = ent(R, 3, 9); e = ent(R, 3, Math.floor(9 / Math.log10(b))); while (Math.pow(b, e) > 1e9) e--; } else { b = ent(R, 11, 99); e = ent(R, 2, 3); } const r = Math.pow(b, e); return { t: `${b}^${e}`, tex: `${b}^{${e}}`, r, op }; }
    if (op === "√") { const x = ent(R, 11, 999); return { t: `√${fmt(x * x)}`, tex: `\\sqrt{${fmt(x * x).replace(/\./g, "{.}")}}`, r: x, op }; }
    const fx = N.tam[op][Math.floor(R() * N.tam[op].length)];
    if (op === "÷") { const d = ent(R, fx[0], fx[1]), q = ent(R, fx[2], fx[3]); return { t: `${fmt(d * q)} ÷ ${fmt(d)}`, tex: `${fmt(d * q)} \\div ${fmt(d)}`.replace(/\./g, "{.}"), r: q, op }; }
    let a = ent(R, fx[0], fx[1]), b = ent(R, fx[2], fx[3]);
    if (op === "−" && b > a) [a, b] = [b, a]; if (op === "−" && a === b) a += 1;
    const r = op === "+" ? a + b : op === "−" ? a - b : a * b, s = op === "×" ? "\\times" : op === "−" ? "-" : "+";
    return { t: `${fmt(a)} ${op} ${fmt(b)}`, tex: `${fmt(a)} ${s} ${fmt(b)}`.replace(/\./g, "{.}"), r, op };
  };
  const tex = (s) => (window.katex ? katex.renderToString(s, { throwOnError: false }) : s);
  const mmss = (ms) => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const caixaAbaco = (el, extra) => { const d = document.createElement("div"); d.className = "ab-palco"; el.appendChild(d); const a = ABACO.cria(d, JARVIS.abacoOp(extra)); return a; };

  AB.contas = (el, F, opc) => {
    const nivel = (opc && opc.nivel) || "facil", N = AB.NIVEIS[nivel], TOTAL = 10;
    el.innerHTML = `<div class="abq"><div class="abq-topo"><div class="abq-pts" aria-hidden="true">${Array.from({ length: TOTAL }, () => "<i></i>").join("")}</div><div class="abq-rel" aria-live="off">0:00</div></div>
      <div class="abq-conta" aria-live="polite"></div><div class="abq-vez"></div></div>`;
    const ab = caixaAbaco(el, { pontosNaUnidade: true }); ab.unidadeEm(ab.hastes() - 1);
    const baixo = document.createElement("div"); baixo.className = "abq-baixo";
    baixo.innerHTML = `<div class="abq-valor">no ábaco: <b>0</b></div><div class="bts"><button type="button" class="bt" data-a="confere">Conferir (Enter)</button><button type="button" class="bt peq" data-a="zera">Zerar o ábaco</button><button type="button" class="bt peq" data-a="mostra">Mostrar a resposta</button><button type="button" class="bt peq" data-a="nova">Nova rodada</button></div>
      <p class="abq-fb" aria-live="polite"></p><div class="abq-fim" hidden></div>
      <p class="nota-fonte">A resposta é lida nas hastes, com a haste das unidades na última haste da direita. Os tamanhos dos números de cada nível são escolha do site; toda divisão é exata e toda raiz é de um quadrado perfeito.</p>`;
    el.appendChild(baixo);
    const st = { R: gera(Date.now() % 1e6), i: 0, certas: 0, q: null, ini: 0, t0: 0, tick: 0, fim: false, errou: false, tempos: [] };
    const $ = (s) => el.querySelector(s);
    const pts = () => el.querySelectorAll(".abq-pts i");
    function nova() { st.i = 0; st.certas = 0; st.fim = false; st.tempos = []; pts().forEach((p) => (p.className = "")); $(".abq-fim").hidden = true; st.ini = performance.now(); clearInterval(st.tick); st.tick = setInterval(rel, 250); ab.zera(true); prox(); }
    function prox() { st.q = AB.conta(nivel, st.R); st.errou = false; st.t0 = performance.now(); $(".abq-conta").innerHTML = tex(st.q.tex + " = \\;?"); $(".abq-vez").textContent = `conta ${st.i + 1} de ${TOTAL} · nível ${N.nome.toLowerCase()}`; $(".abq-fb").textContent = ""; $(".abq-fb").className = "abq-fb"; pts()[st.i].className = "agora"; }
    function rel() { if (!st.fim) $(".abq-rel").textContent = mmss(performance.now() - st.ini); }
    function confere() {
      if (st.fim || !st.q) return; const v = ab.valor(), fb = $(".abq-fb");
      if (v === st.q.r) { const t = performance.now() - st.t0; st.tempos.push(t); if (!st.errou) st.certas++; pts()[st.i].className = st.errou ? "errou" : "certo"; fb.textContent = st.errou ? `Agora sim: ${fmt(st.q.r)}.` : `Certo! ${fmt(st.q.r)} em ${mmss(t)}.`; fb.className = "abq-fb certo";
        st.i++; if (st.i >= TOTAL) return acaba(); setTimeout(() => { if (!st.fim) { ab.zera(true); prox(); } }, 650); }
      else { st.errou = true; pts()[st.i].className = "errou"; fb.textContent = `Ainda não: no ábaco está ${fmt(v)}. Tente de novo, ou peça para ver a resposta.`; fb.className = "abq-fb errado"; }
    }
    function acaba() {
      st.fim = true; clearInterval(st.tick); const tot = performance.now() - st.ini, f = $(".abq-fim"); f.hidden = false;
      const venceu = st.certas === TOTAL;
      f.innerHTML = `<h4>${nivel === "chefao" ? (venceu ? "Chefão vencido!" : "O chefão ainda está de pé") : "Rodada terminada"}</h4><p><b>${st.certas} de ${TOTAL}</b> certas de primeira · tempo total <b>${mmss(tot)}</b> · em média <b>${mmss(tot / TOTAL)}</b> por conta.</p><p class="bn-mini">${nivel === "chefao" ? "Para vencer o chefão, as 10 têm de sair certas de primeira." : "Errou alguma? A bolinha dela ficou vermelha."} O placar vale só para esta rodada.</p>`;
      if (venceu && window.JARVIS && JARVIS.confete) { const r = f.getBoundingClientRect(); JARVIS.confete(r.left + r.width / 2, r.top); }
    }
    baixo.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
      if (a === "confere") confere(); if (a === "zera") ab.zera(true); if (a === "nova") nova();
      /* depois de um botão (menos Conferir), o foco volta ao ábaco: o Enter seguinte confere, em vez de apertar o botão de novo */
      if (a !== "confere") { const cv = el.querySelector("canvas.ab3"); if (cv) cv.focus({ preventScroll: true }); }
      if (a === "mostra" && st.q && !st.fim) { st.errou = true; pts()[st.i].className = "errou"; const antes = ab.digitos(), depois = ab.digitosDe(st.q.r); ab.poe(st.q.r, true);
        const dif = antes.map((d, i) => (d !== depois[i] ? i : -1)).filter((i) => i >= 0); $(".abq-fb").textContent = `A resposta é ${fmt(st.q.r)}: veja como ficam as contas. Aperte Conferir para seguir.`; $(".abq-fb").className = "abq-fb"; void dif; } });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.target.closest("button")) { e.preventDefault(); confere(); } });
    ab.onMuda((v) => { $(".abq-valor b").textContent = ABACO.fmt(v, 0); });
    
    nova(); ab.intro();
    el._ult = { ab, est: () => ({ i: st.i, certas: st.certas, q: st.q && Object.assign({}, st.q), fim: st.fim, nivel }), semente: (n) => { st.R = gera(n); nova(); }, confere, sai: () => clearInterval(st.tick) };
    return el._ult;
  };

  AB.oficina = (el, F) => {
    const A = ABACO;
    el.innerHTML = `<div class="abo-leitura">valor no ábaco: <b class="abo-valor">0</b></div>`;
    const ab = caixaAbaco(el, {});
    const pn = document.createElement("div"); pn.className = "abo-painel"; el.appendChild(pn);
    const grupo = (k, tit, lista, cor) => `<div class="abo-g"><h5>${tit}</h5><div class="abo-ops" role="radiogroup" aria-label="${tit}">${Object.entries(lista).map(([id, o]) => `<button type="button" class="abo-op" data-k="${k}" data-v="${id}" role="radio" aria-checked="false">${cor ? `<i style="background:${cor(o)}"></i>` : ""}<span>${o.nome}</span></button>`).join("")}</div></div>`;
    const cc = (c) => (c ? `rgb(${c.join(",")})` : "transparent"), gd = (a, b) => `linear-gradient(135deg,rgb(${a.join(",")}),rgb(${b.join(",")}))`;
    pn.innerHTML = `<div class="abo-g abo-vis"><h5>Meus visuais</h5><div class="abo-vis-salva"><input type="text" class="abo-vis-nome" maxlength="20" placeholder="nome do visual (opcional)" aria-label="nome do visual"><button type="button" class="bt" data-a="salva">Salvar visual</button><span class="abo-vis-msg" aria-live="polite"></span></div><div class="abo-ops abo-vis-lista"></div><p class="nota-fonte">Salvar visual guarda tudo de uma vez: moldura, contas, pano, hastes, barra, número de hastes, ângulo, movimento, algarismos e som. Clique num visual para voltar a ele. Fica salvo neste navegador (até 12).</p></div>
      <div class="abo-acoes bts"><button type="button" class="bt" data-a="zera">Zerar (com onda)</button><button type="button" class="bt peq" data-a="sorteia">Sortear um número</button><button type="button" class="bt peq" data-a="padrao">Voltar ao padrão</button>
        <label class="bn-mini">haste das unidades <select class="abo-uni"></select></label></div>
      ${grupo("madeira", "Moldura", A.MADEIRAS, (o) => gd(o.a, o.b))}
      ${grupo("contas", "Contas", A.CONTAS, (o) => gd(o.base, o.escuro))}
      ${grupo("pano", "Pano embaixo do ábaco", A.PANOS, (o) => (o.c ? cc(o.c) : "repeating-linear-gradient(45deg,transparent 0 3px,rgba(128,128,128,.4) 3px 5px)"))}
      ${grupo("haste", "Hastes", A.HASTES, (o) => cc(o.c))}
      ${grupo("barra", "Barra do meio", A.BARRAS, (o) => (o.c ? cc(o.c) : "linear-gradient(135deg,#5c3a22,#2c1a10)"))}
      <div class="abo-g abo-linha"><h5>Número de hastes</h5><div class="abo-ops" role="radiogroup" aria-label="Número de hastes">${[13, 17, 21, 23].map((n) => `<button type="button" class="abo-op" data-k="hastes" data-v="${n}" role="radio" aria-checked="false"><span>${n}</span></button>`).join("")}</div></div>
      <div class="abo-g abo-linha"><h5>Ângulo de vista</h5><label class="abo-ang"><input type="range" min="0" max="25" step="1" aria-label="ângulo de vista, em graus"><span></span></label></div>
      <div class="abo-g abo-linha"><h5>Movimento</h5><div class="abo-ops" role="radiogroup" aria-label="Movimento das contas"><button type="button" class="abo-op" data-k="mola" data-v="suave" role="radio"><span>Suave</span></button><button type="button" class="abo-op" data-k="mola" data-v="rapida" role="radio"><span>Rápido</span></button></div></div>
      <div class="abo-g abo-linha"><h5>Mostrar</h5><div class="abo-ops"><button type="button" class="abo-op" data-k="algarismos" data-v="b" role="switch"><span>Algarismos embaixo</span></button><button type="button" class="abo-op" data-k="som" data-v="b" role="switch"><span>Som das contas</span></button></div></div>
      <p class="nota-fonte">Como se lê o soroban (conta de 5 em cima, quatro de 1 embaixo, valem quando encostam na barra; um ponto a cada três hastes; 13 hastes no modelo padrão; a haste das unidades é escolha de quem usa): Wikipedia em inglês, “Soroban” (CC BY-SA 4.0), em tradução do site. As cores, os panos, as outras quantidades de hastes e o lugar dos pontos (a cada três hastes a partir da do meio) são escolhas do site. O som nunca foi ouvido por quem fez o site: se soar estranho, desligue.</p>`;
    const grava = (patch) => { const op = Object.assign({}, JARVIS.abacoCfg().op, patch); JARVIS.abacoGrava({ op }); };
    function pinta() {
      const o = ab.op();
      pn.querySelectorAll(".abo-op[data-k]").forEach((b) => { const k = b.dataset.k, v = b.dataset.v, on = v === "b" ? !!o[k] : String(o[k]) === v; b.setAttribute("aria-checked", String(on)); });
      const r = pn.querySelector(".abo-ang input"); r.value = o.angulo; pn.querySelector(".abo-ang span").textContent = o.angulo + "°";
      const vl = pn.querySelector(".abo-vis-lista"), vs = JARVIS.abacoVisuais(); vl.textContent = "";
      if (!vs.length) { const p0 = document.createElement("span"); p0.className = "abo-vis-vazio"; p0.textContent = "Nenhum visual salvo ainda."; vl.appendChild(p0); }
      vs.forEach((v, i) => { const w = document.createElement("span"); w.className = "abo-vis-item"; const bt = document.createElement("button"); bt.type = "button"; bt.className = "abo-op abo-vis-bt"; bt.dataset.vis = String(i);
        bt.setAttribute("aria-pressed", String(JARVIS.abacoIgualVisual(o, v.op))); const A = ABACO, vo = JARVIS.abacoValida(v.op), ma = A.MADEIRAS[vo.madeira], ct = A.CONTAS[vo.contas];
        const i0 = document.createElement("i"); i0.style.background = `linear-gradient(135deg,rgb(${ma.a.join(",")}) 0 50%,rgb(${ct.base.join(",")}) 50%)`; const sp = document.createElement("span"); sp.textContent = v.n; bt.append(i0, sp);
        const x = document.createElement("button"); x.type = "button"; x.className = "abo-vis-x"; x.dataset.apaga = String(i); x.setAttribute("aria-label", "apagar o visual " + v.n); x.textContent = "×"; w.append(bt, x); vl.appendChild(w); });
      const s = pn.querySelector(".abo-uni"), n = ab.hastes(); s.innerHTML = Array.from({ length: n }, (_, i) => `<option value="${i}">${i === n - 1 ? "a última (sem decimais)" : `a ${i + 1}ª da esquerda (${n - 1 - i} ${n - 1 - i === 1 ? "casa decimal" : "casas decimais"})`}${ab.pontos().includes(i) ? " ·" : ""}</option>`).join(""); s.value = String(ab.unidade());
    }
    pn.addEventListener("click", (e) => {
      const b = e.target.closest(".abo-op"), a = e.target.closest("[data-a]");
      const vb = e.target.closest("[data-vis]"), vx = e.target.closest("[data-apaga]"), msg = pn.querySelector(".abo-vis-msg");
      if (vx) { const l = JARVIS.abacoVisuais(), i = +vx.dataset.apaga, nome = l[i] && l[i].n; JARVIS.abacoApagaVisual(i); msg.textContent = nome ? `“${nome}” apagado.` : ""; pinta(); return; }
      if (vb) { const v = JARVIS.abacoVisuais()[+vb.dataset.vis]; if (!v) return; const op = JARVIS.abacoValida(v.op), so = {}; JARVIS.ABACO_VIS.forEach((k) => (so[k] = op[k])); ab.opcoes(so); grava(so); msg.textContent = `Visual “${v.n}” aplicado.`; pinta(); return; }
      if (b && b.dataset.k) { const k = b.dataset.k, v = b.dataset.v, o = ab.op(); const novo = v === "b" ? !o[k] : k === "hastes" ? +v : v; ab.opcoes({ [k]: novo }); grava({ [k]: novo }); pinta(); return; }
      if (!a) return;
      if (a.dataset.a === "salva") { const inp = pn.querySelector(".abo-vis-nome"), msg = pn.querySelector(".abo-vis-msg"), r = JARVIS.abacoSalvaVisual(inp.value, ab.op());
        msg.textContent = r.ok ? (r.troca ? `Visual “${r.nome}” atualizado.` : `Visual “${r.nome}” salvo.`) : "Já há 12 visuais: apague um antes de salvar outro."; if (r.ok) inp.value = ""; pinta(); return; }
      if (a.dataset.a === "zera") ab.zera(true);
      if (a.dataset.a === "sorteia") { const n = ab.hastes(), R = Math.random, d = Array.from({ length: n }, (_, i) => (i < 2 ? 0 : Math.floor(R() * 10))); ab.poe(d, true); }
      if (a.dataset.a === "padrao") { JARVIS.abacoGrava({ op: {} }); ab.opcoes(Object.assign({}, A.PADRAO)); pinta(); }
    });
    pn.querySelector(".abo-ang input").addEventListener("input", (e) => { const v = +e.target.value; pn.querySelector(".abo-ang span").textContent = v + "°"; clearTimeout(pn._t); pn._t = setTimeout(() => { ab.opcoes({ angulo: v }); grava({ angulo: v }); }, 120); });
    pn.querySelector(".abo-uni").addEventListener("change", (e) => ab.unidadeEm(+e.target.value));
    ab.onMuda((v) => { el.querySelector(".abo-valor").textContent = ABACO.fmt(v, ab.decs()); });
    pinta(); ab.intro();
    el._ult = { ab, pinta };
    return el._ult;
  };

  /* ---------- as duas páginas ---------- */
  const cabeca = (tit, txt) => `<div class="kj-cab ab-cab"><h1>${tit}</h1><p>${txt}</p></div>`;
  window.PAGINAS = window.PAGINAS || {};
  window.PAGINAS.abacoContas = (el, F) => {
    document.body.classList.add("pg-ferramenta"); F.aoSair(() => document.body.classList.remove("pg-ferramenta"));
    const DESC = { facil: "Somas e subtrações simples.", medio: "Somas e subtrações difíceis, multiplicação e divisão simples.", dificil: "As quatro operações, difíceis.", chefao: "As quatro difíceis, mais potências e raízes. Só vence com 10 de 10." };
    const salvo = JARVIS.abacoCfg().nivel, nivel0 = AB.NIVEIS[salvo] ? salvo : "facil";
    el.innerHTML = cabeca("Contas rápidas", "Escolha a dificuldade e faça as 10 contas no ábaco, contra o relógio. Quando o ábaco mostrar a resposta, aperte Conferir (ou Enter).") +
      `<div class="abn" role="radiogroup" aria-label="Dificuldade">${Object.entries(AB.NIVEIS).map(([id, N]) => `<button type="button" class="abn-bt${id === "chefao" ? " abn-boss" : ""}" data-n="${id}" role="radio" aria-checked="false"><b>${N.nome}</b><span>${DESC[id]}</span></button>`).join("")}</div>
      <section class="lab ab-lab"><div class="ab-rodada" id="ab-rodada"></div></section>
      <ul class="ab-ajuda"><li>Mexa nas contas com o mouse (clique ou arraste) ou pelo teclado: clique no ábaco, use as setas para escolher a haste e os algarismos para escrever.</li><li>Errou? Tente de novo, ou peça para ver a resposta: o ábaco se arruma sozinho e mostra como ficam as contas.</li><li>O placar vale só para a rodada.</li></ul>`;
    let atual = null;
    const escolhe = (n) => { el.querySelectorAll(".abn-bt").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.n === n))); JARVIS.abacoGrava({ nivel: n });
      const box = el.querySelector("#ab-rodada"); if (atual && atual.sai) atual.sai(); if (atual && atual.ab) atual.ab.destroi(); box.innerHTML = ""; atual = AB.contas(box, F, { nivel: n }); el._ult = atual; };
    el.querySelectorAll(".abn-bt").forEach((b) => b.addEventListener("click", () => escolhe(b.dataset.n)));
    escolhe(nivel0);
    F.aoSair(() => { if (atual && atual.sai) atual.sai(); });
  };
  window.PAGINAS.abacoLivre = (el, F) => {
    document.body.classList.add("pg-ferramenta"); F.aoSair(() => document.body.classList.remove("pg-ferramenta"));
    el.innerHTML = cabeca("Mexer livremente e personalizar", "O ábaco é seu: clique numa conta ou arraste com o mouse ou o dedo (as contas empurram umas às outras, como no ábaco de verdade). Pelo teclado: setas escolhem a haste, ↑ ↓ somam e tiram 1, os algarismos escrevem e Delete zera a haste. Embaixo, deixe o ábaco do seu jeito: fica salvo neste navegador.") + `<section class="lab ab-lab"><div id="ab-livre"></div></section>`;
    el._ult = AB.oficina(el.querySelector("#ab-livre"), F);
  };
})();
