/* Página "Linha do tempo das versões" (#/versoes), da comemoração da α 10.0 (pedido do autor, 23/12/2026).
   Aberta a todos, inclusive ao visitante, como a de créditos: ela não mostra conteúdo de matéria, só o histórico do projeto.
   Dados: assets/versoes-dados.js (window.VERSOES), GERADO por tools/gera-versoes.py a partir das mensagens de commit do Git.
   Marcos = contas sobre a lista (a 1ª, a 100ª no total, a 1ª da alfa, a 200ª, a última): nada escrito à mão.
   Os contadores sobem animados; com "reduzir movimento", aparecem prontos e nada desliza. */
(function () {
  const J = (window.JARVIS = window.JARVIS || {});
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const reduz = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dataTxt = (d) => d.split("-").reverse().join("/");

  J.versoesMarcos = () => {
    const v = window.VERSOES; if (!v) return {}; const L = v.lista, m = {};
    const poe = (i, rot) => { if (L[i]) (m[L[i].v] = m[L[i].v] || []).push(rot); };
    poe(0, "a primeira versão"); poe(99, "a centésima versão no total");
    const a1 = L.findIndex((x) => x.v.startsWith("α")); if (a1 >= 0) { poe(a1 - 1, "a última da beta"); poe(a1, "a primeira da alfa"); }
    poe(199, "a 200ª versão"); const a100 = L.filter((x) => x.v.startsWith("α"))[99]; if (a100) poe(L.indexOf(a100), "a centésima versão da alfa");
    poe(L.length - 1, "a mais recente");
    return m;
  };

  J.versoes = (pag) => {
    const v = window.VERSOES;
    if (!v) { pag.innerHTML = `<div class="vs"><p class="vs-vazio">Os dados da linha do tempo não carregaram. Recarregue a página.</p><p><a href="#/home">← tela inicial</a></p></div>`; return; }
    const R = J.versoesResumo ? J.versoesResumo() : null, M = J.versoesMarcos(), L = v.lista;
    const porDia = []; L.forEach((x, i) => { const u = porDia[porDia.length - 1]; if (!u || u.d !== x.d) porDia.push({ d: x.d, itens: [] }); porDia[porDia.length - 1].itens.push({ ...x, n: i + 1 }); });
    pag.innerHTML = `<div class="vs">
      <p class="vs-volta"><a href="#/home">← tela inicial</a></p>
      <header class="vs-cab"><p class="vs-sobre">Jarvis</p><h1>Linha do tempo das versões</h1>
        <p class="vs-intro">Cada entrada no site somou 0,1 na versão. A beta foi da β 0.1 à β ${esc(L.filter((x) => x.v.startsWith("β")).slice(-1)[0].v.slice(2))}; a alfa começou na α 0.1.</p>
        <div class="vs-nums">
          <div><b data-alvo="${v.total}">${v.total}</b><span>versões</span></div>
          <div><b data-alvo="${v.beta}">${v.beta}</b><span>da beta</span></div>
          <div><b data-alvo="${v.alfa}">${v.alfa}</b><span>da alfa</span></div>
          ${R ? `<div><b data-alvo="${R.dias}">${R.dias}</b><span>dias desde ${esc(R.primeiraTxt)}</span></div>` : ""}
        </div></header>
      <div class="vs-filtros" role="group" aria-label="Filtrar versões">
        <div class="bts"><button type="button" class="bt peq" data-f="todas" aria-pressed="true">Todas</button><button type="button" class="bt peq" data-f="β" aria-pressed="false">Beta</button><button type="button" class="bt peq" data-f="α" aria-pressed="false">Alfa</button><button type="button" class="bt peq" data-f="marcos" aria-pressed="false">Marcos</button></div>
        <label class="vs-busca"><span>Procurar</span><input type="search" placeholder="ex.: química, russo, ábaco" autocomplete="off"></label>
        <p class="vs-conta" aria-live="polite"></p></div>
      <ol class="vs-estrada">${porDia.map((g) => `<li class="vs-dia" data-d="${g.d}"><h2 class="vs-data">${dataTxt(g.d)} <small>${g.itens.length === 1 ? "1 versão" : g.itens.length + " versões"}</small></h2>
        <ol class="vs-lista">${g.itens.map((x) => `<li class="vs-item${M[x.v] ? " marco" : ""}${x.v.startsWith("α") ? " alfa" : " beta"}" data-v="${esc(x.v)}" data-t="${esc((x.v + " " + x.t).toLowerCase())}">
          <span class="vs-no" aria-hidden="true"></span><span class="vs-v">${esc(x.v)}</span><span class="vs-n">#${x.n}</span>
          ${M[x.v] ? `<span class="vs-marco">${M[x.v].map(esc).join(" · ")}</span>` : ""}<p class="vs-t">${esc(x.t)}</p></li>`).join("")}</ol></li>`).join("")}</ol>
      <p class="vs-fonte">Os textos são as mensagens dos commits do histórico do Git, limpas por regras fixas (tools/gera-versoes.py). A β 0.1 não tem o número em nenhum commit: é o primeiro commit depois do inicial, o piloto.</p>
    </div>`;
    const raiz = pag.querySelector(".vs"), inp = raiz.querySelector(".vs-busca input"), conta = raiz.querySelector(".vs-conta"); let filtro = "todas";
    const aplica = () => { const q = inp.value.trim().toLowerCase(); let n = 0;
      raiz.querySelectorAll(".vs-item").forEach((li) => { const okF = filtro === "todas" || (filtro === "marcos" ? li.classList.contains("marco") : li.dataset.v.startsWith(filtro)); const ok = okF && (!q || li.dataset.t.includes(q)); li.hidden = !ok; if (ok) { n++; if (filtro !== "todas" || q) li.classList.add("visto"); } });
      raiz.querySelectorAll(".vs-dia").forEach((d) => { d.hidden = !d.querySelector(".vs-item:not([hidden])"); });
      conta.textContent = n === L.length ? "" : n === 0 ? "Nenhuma versão com isso." : n === 1 ? "1 versão" : n + " versões"; };
    raiz.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { filtro = b.dataset.f; raiz.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); aplica(); }));
    inp.addEventListener("input", aplica);
    if (!reduz()) {
      raiz.querySelectorAll(".vs-nums b").forEach((b) => { const alvo = +b.dataset.alvo, t0 = performance.now(), D = 1400; b.textContent = "0";
        (function q(t) { if (!document.body.contains(b)) return; const k = Math.min(1, (t - t0) / D); b.textContent = String(Math.round(alvo * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(q); })(t0); });
      if ("IntersectionObserver" in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
        raiz.querySelectorAll(".vs-item").forEach((li) => { li.classList.add("entra"); io.observe(li); }); }
    }
  };
})();
