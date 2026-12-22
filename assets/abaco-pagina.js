/* Ábaco (α 8.7): o que liga a matéria ao resto do site.
   - Interruptor (pedido do autor: "eu quero que o ábaco seja ativado igual à tabela periódica: só libera depois que ativar o interruptor
     lá na aba"): fica ao lado do título da Matemática, nas páginas iniciais das abas da Matemática, do mesmo jeito que o da tabela
     periódica fica ao lado do título da Química. Desligado, o Ábaco não abre (a rota mostra como ligar) e some da barra Bônus.
   - Configuração salva em jarvis:abaco = { ligado, op } (op = aparência do ábaco: madeira, contas, pano, ângulo…; vale em todas as
     páginas do Ábaco). Não é progresso: é a mesma para todos os perfis do navegador.
   - O desenho animado da aba (F.ANIM.abaco). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {}), CH = "jarvis:abaco";
  /* jarvis:abaco = { ligado, nivel, op, visuais: [{ n: nome, op }] } (visuais = "Meus visuais" da oficina, até 12) */
  const VIS_MAX = 12, NOME_MAX = 20;
  J.abacoCfg = () => { let o = null; try { o = JSON.parse(localStorage.getItem(CH)); } catch (e) {} if (!o || typeof o !== "object") o = {};
    const vis = Array.isArray(o.visuais) ? o.visuais.filter((v) => v && typeof v.n === "string" && v.n.trim() && v.op && typeof v.op === "object").slice(0, VIS_MAX).map((v) => ({ n: v.n.trim().slice(0, NOME_MAX), op: v.op })) : [];
    return { ligado: !!o.ligado, nivel: typeof o.nivel === "string" ? o.nivel : undefined, op: o.op && typeof o.op === "object" ? o.op : {}, visuais: vis }; };
  J.abacoGrava = (patch) => { const c = J.abacoCfg(); const n = Object.assign(c, patch); if (n.nivel === undefined) delete n.nivel; try { localStorage.setItem(CH, JSON.stringify(n)); } catch (e) {} sincroniza(); return n; };
  J.abacoPode = () => !!(window.ACESSO ? window.ACESSO.materia("abaco") : true);
  J.abacoLigado = () => J.abacoPode() && J.abacoCfg().ligado;
  /* opções do ábaco válidas (dado estragado volta ao padrão) */
  J.abacoValida = (s) => { const A = window.ABACO, o = Object.assign({}, A ? A.PADRAO : {}); s = s && typeof s === "object" ? s : {};
    if (A) { if (A.MADEIRAS[s.madeira]) o.madeira = s.madeira; if (A.CONTAS[s.contas]) o.contas = s.contas; if (A.HASTES[s.haste]) o.haste = s.haste; if (A.BARRAS[s.barra]) o.barra = s.barra; if (A.PANOS[s.pano]) o.pano = s.pano; }
    if ([13, 17, 21, 23].includes(s.hastes)) o.hastes = s.hastes; if (typeof s.angulo === "number" && s.angulo >= 0 && s.angulo <= 25) o.angulo = s.angulo;
    ["algarismos", "som"].forEach((k) => { if (typeof s[k] === "boolean") o[k] = s[k]; }); if (s.mola === "suave" || s.mola === "rapida") o.mola = s.mola;
    return o; };
  J.abacoOp = (extra) => Object.assign(J.abacoValida(J.abacoCfg().op), extra || {});
  /* "Meus visuais": guarda TODAS as escolhas de aparência de uma vez, com um nome; mesmo nome (sem diferença de maiúsculas) substitui */
  J.ABACO_VIS = ["madeira", "contas", "haste", "barra", "pano", "hastes", "angulo", "mola", "algarismos", "som"];
  J.abacoVisuais = () => J.abacoCfg().visuais;
  J.abacoSalvaVisual = (nome, op) => { nome = String(nome || "").trim().slice(0, NOME_MAX); const c = J.abacoCfg(), l = c.visuais;
    if (!nome) { let k = l.length + 1; while (l.some((v) => v.n.toLowerCase() === ("visual " + k))) k++; nome = "Visual " + k; }
    const v = J.abacoValida(op), so = {}; J.ABACO_VIS.forEach((k) => (so[k] = v[k]));
    const i = l.findIndex((x) => x.n.toLowerCase() === nome.toLowerCase());
    if (i >= 0) l[i] = { n: nome, op: so }; else { if (l.length >= VIS_MAX) return { ok: false, motivo: "cheio" }; l.push({ n: nome, op: so }); }
    J.abacoGrava({ visuais: l }); return { ok: true, nome, troca: i >= 0 }; };
  J.abacoApagaVisual = (i) => { const l = J.abacoCfg().visuais; if (i < 0 || i >= l.length) return false; l.splice(i, 1); J.abacoGrava({ visuais: l }); return true; };
  J.abacoIgualVisual = (op, vis) => { const a = J.abacoValida(op), b = J.abacoValida(vis); return J.ABACO_VIS.every((k) => a[k] === b[k]); };
  /* trava: o roteador (assets/app.js) pergunta antes de desenhar qualquer página de uma matéria */
  J.trava = (mat, pag) => {
    if (mat !== "abaco" || J.abacoLigado()) return false;
    pag.innerHTML = `<div class="jv jv-so ab-trava"><span class="jv-ic grande" style="color:var(--mAB)">${(window.AREAS || []).find((a) => a.id === "abaco").icone}</span><h1>Ábaco</h1>
      <p>O ábaco está desligado. Para ligar, abra a Matemática e use o interruptor ao lado do título, como o da tabela periódica na Química.</p>
      <p class="jv-volta"><a href="#/matematica">Ir para a Matemática</a> · <a href="#/home">voltar para a tela inicial</a></p></div>`;
    return true;
  };
  /* interruptor ao lado do título da Matemática */
  function novoSw() { const b = document.createElement("button"); b.className = "interruptor ab-sw"; b.type = "button"; b.setAttribute("role", "switch"); b.innerHTML = "<span></span>"; b.addEventListener("click", () => J.abacoGrava({ ligado: !J.abacoCfg().ligado })); return b; }
  function sincroniza() {
    const on = J.abacoLigado();
    document.querySelectorAll(".ab-sw").forEach((b) => { b.setAttribute("aria-checked", String(on)); const t = on ? "desligar o ábaco" : "ligar o ábaco (abre pela barra Bônus, em Ferramentas especiais)"; b.title = t; b.setAttribute("aria-label", t); });
    document.querySelectorAll(".ab-sw-dica").forEach((d) => { d.textContent = on ? "ábaco ligado" : "ábaco"; });
  }
  J.abacoSincroniza = sincroniza;
  function titulo() {
    const h = document.querySelector(".hero2 h1"); if (!h || h.querySelector(".ab-sw") || !window.F || !F.materia || F.materia() !== "matematica" || !J.abacoPode()) return;
    const cx = document.createElement("span"); cx.className = "ab-sw-cx"; cx.appendChild(novoSw()); const d = document.createElement("span"); d.className = "ab-sw-dica"; cx.appendChild(d); h.appendChild(cx); sincroniza();
  }
  document.addEventListener("DOMContentLoaded", () => {
    const alvo = document.getElementById("pagina") || document.body; new MutationObserver(() => titulo()).observe(alvo, { childList: true, subtree: true });
    window.addEventListener("hashchange", () => setTimeout(titulo, 0)); titulo();
  });
  /* desenho da aba: um sorobanzinho com as contas indo e voltando */
  if (window.F && F.ANIM) F.ANIM.abaco = (el) => {
    const hs = [0, 1, 2, 3, 4], x = (i) => -120 + i * 60;
    const contas = hs.map((i) => `<g class="abA-h" style="--i:${i}"><line x1="${x(i)}" y1="-95" x2="${x(i)}" y2="95" class="abA-haste"/>
      <path class="abA-c abA-5" d="M${x(i) - 24} -56 L${x(i)} -70 L${x(i) + 24} -56 L${x(i)} -42 Z"/>
      ${[0, 1, 2, 3].map((j) => `<path class="abA-c abA-1 j${j}" d="M${x(i) - 24} ${12 + j * 22} L${x(i)} ${0 + j * 22} L${x(i) + 24} ${12 + j * 22} L${x(i)} ${24 + j * 22} Z"/>`).join("")}</g>`).join("");
    el.innerHTML = `<svg viewBox="-170 -120 340 240" aria-label="ábaco com as contas se mexendo"><rect x="-160" y="-108" width="320" height="216" rx="12" class="abA-mold"/><rect x="-146" y="-95" width="292" height="190" rx="4" class="abA-fundo"/>${contas}<rect x="-146" y="-30" width="292" height="8" class="abA-barra"/></svg>`;
  };
})();
