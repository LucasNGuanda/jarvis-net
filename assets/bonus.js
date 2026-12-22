/* Barra "Bônus" da tela inicial (α 8.5, pedido do autor: "adicione essa barra lateral, que será o conteúdo bônus ... coloca o calendário,
   o resto falo depois"). Fica à esquerda, embaixo do botão do perfil; abre e fecha (salvo em jarvis:bonus). Em tela com menos de 1520 px ela começa fechada
   (aberta, ficaria por cima dos cartões) e fecha com clique fora ou Esc. Hoje traz só o calendário.
   - Calendário dos dias estudados (ideia 19 da lista): SÓ a marcação, sem pontos, sem sequência, sem XP (o autor não quer sistema de XP).
     O site marca sozinho o dia em que um tema é aberto (J.marcaDia, chamado no pgTema do motor); clicar num dia passado ou de hoje
     põe ou tira uma marca "feita por você" (estudo fora do site: Anki, livro, caderno).
   - Guardado em jarvis:dias = { "AAAA-MM-DD": { a: temas abertos no dia, m: 1 se marcado à mão } }; entra no exportar/importar (prefixo jarvis:).
     Data local do computador, não UTC. Guarda no máximo 1500 dias (os mais antigos saem).
   - Com "reduzir movimento" do sistema, nada desliza. */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const K_DIAS = "jarvis:dias", K_BONUS = "jarvis:bonus", MAX_DIAS = 1500;
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const por = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const dois = (n) => String(n).padStart(2, "0");
  const chaveDia = (d) => d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate());
  const dias = () => { try { const o = JSON.parse(ler(K_DIAS)); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const grava = (o) => { const ks = Object.keys(o).filter((k) => /^\d{4}-\d\d-\d\d$/.test(k)).sort(); const n = {}; ks.slice(-MAX_DIAS).forEach((k) => { n[k] = o[k]; }); por(K_DIAS, JSON.stringify(n)); };
  J.hojeChave = () => chaveDia(new Date());
  /* o motor chama ao abrir um tema */
  J.marcaDia = () => { const o = dias(), k = chaveDia(new Date()), d = o[k] || {}; d.a = (d.a || 0) + 1; o[k] = d; grava(o); };
  J.diasEstudados = () => dias();
  const estudou = (d) => !!d && ((d.a || 0) > 0 || d.m === 1 || (d.f || 0) >= 60); /* α 8.5: 1 minuto ou mais no modo foco (assets/estudo.js) também conta */

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];
  const SEMANA_LONGA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const estado = () => { try { const o = JSON.parse(ler(K_BONUS)); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };

  function calendario(caixa) {
    const hoje = new Date(); let ano = hoje.getFullYear(), mes = hoje.getMonth();
    caixa.innerHTML = `<div class="bn-cal"><div class="bn-cal-cab"><button type="button" class="bn-seta" data-d="-1" aria-label="mês anterior">‹</button><b class="bn-mes" aria-live="polite"></b><button type="button" class="bn-seta" data-d="1" aria-label="próximo mês">›</button></div>
      <div class="bn-sem">${SEMANA.map((s, i) => `<span title="${SEMANA_LONGA[i]}">${s}</span>`).join("")}</div><div class="bn-grade" role="grid"></div>
      <p class="bn-conta"></p><p class="bn-leg"><span class="bn-pt auto"></span> abriu um tema <span class="bn-pt mao"></span> marcado por você</p></div>`;
    const grade = caixa.querySelector(".bn-grade");
    function pinta(dir) {
      const o = dias(), ini = new Date(ano, mes, 1), n = new Date(ano, mes + 1, 0).getDate(), hk = chaveDia(hoje);
      caixa.querySelector(".bn-mes").textContent = MESES[mes] + " " + ano;
      let h = ""; for (let i = 0; i < ini.getDay(); i++) h += `<span class="bn-dia vazio"></span>`;
      let conta = 0;
      for (let d = 1; d <= n; d++) {
        const k = ano + "-" + dois(mes + 1) + "-" + dois(d), x = o[k], fut = k > hk, cl = ["bn-dia"];
        if (x && (x.a > 0 || (x.f || 0) >= 60)) cl.push("auto"); if (x && x.m === 1) cl.push("mao"); if (k === hk) cl.push("hoje"); if (fut) cl.push("futuro"); if (estudou(x)) conta++;
        const dica = (d + "/" + dois(mes + 1)) + (x && x.a > 0 ? ` · ${x.a} ${x.a === 1 ? "tema aberto" : "temas abertos"}` : "") + (x && (x.f || 0) >= 60 ? ` · ${Math.round(x.f / 60)} min de foco` : "") + (x && x.m === 1 ? " · marcado por você" : "") + (fut ? "" : " · clique para marcar ou desmarcar");
        h += `<button type="button" class="${cl.join(" ")}" data-k="${k}" style="--i:${d}" title="${dica}" aria-label="${dica}" aria-pressed="${estudou(x)}"${fut ? " disabled" : ""}>${d}</button>`;
      }
      grade.innerHTML = h; grade.classList.remove("vai-esq", "vai-dir"); void grade.offsetWidth; if (dir) grade.classList.add(dir > 0 ? "vai-esq" : "vai-dir");
      caixa.querySelector(".bn-conta").textContent = conta === 1 ? "1 dia estudado neste mês" : conta + " dias estudados neste mês";
    }
    caixa.querySelectorAll(".bn-seta").forEach((b) => b.addEventListener("click", () => { mes += +b.dataset.d; if (mes < 0) { mes = 11; ano--; } if (mes > 11) { mes = 0; ano++; } pinta(+b.dataset.d); }));
    grade.addEventListener("click", (e) => { const b = e.target.closest(".bn-dia[data-k]"); if (!b || b.disabled) return;
      const o = dias(), d = o[b.dataset.k] || {}; if (d.m === 1) delete d.m; else d.m = 1; if (!d.a && !d.m) delete o[b.dataset.k]; else o[b.dataset.k] = d; grava(o); pinta(0);
      const nb = grade.querySelector(`[data-k="${b.dataset.k}"]`); if (nb) { nb.classList.add("pulou"); nb.focus(); } });
    pinta(0);
    return { pinta, vai: (a, m) => { ano = a; mes = m; pinta(0); } };
  }

  J.bonus = (onde) => {
    if (!onde) return;
    const LARGA = 1520; /* abaixo disso a barra aberta fica por cima dos cartões: começa fechada e fecha com clique fora */
    const st = estado(), aberto = window.innerWidth < LARGA ? false : st.aberto === undefined ? true : !!st.aberto;
    const b = document.createElement("aside"); b.className = "jv-bonus" + (aberto ? " aberto" : ""); b.setAttribute("aria-label", "Bônus");
    b.innerHTML = `<button type="button" class="bn-aba" aria-expanded="${aberto}" aria-controls="bn-corpo" title="Bônus"><span class="bn-aba-txt">Bônus</span><span class="bn-aba-seta" aria-hidden="true">‹</span></button>
      <div class="bn-corpo" id="bn-corpo"><h2 class="bn-tit">Bônus</h2><section class="bn-sec"><h3>Calendário</h3><div class="bn-cal-lugar"></div></section></div>`;
    onde.appendChild(b);
    const cal = calendario(b.querySelector(".bn-cal-lugar"));
    b.querySelector(".bn-aba").addEventListener("click", () => { const v = !b.classList.contains("aberto"); b.classList.toggle("aberto", v); b.querySelector(".bn-aba").setAttribute("aria-expanded", String(v)); por(K_BONUS, JSON.stringify(Object.assign(estado(), { aberto: v }))); });
    const fecha = () => { b.classList.remove("aberto"); b.querySelector(".bn-aba").setAttribute("aria-expanded", "false"); };
    const fora = (e) => { if (!document.body.contains(b)) { document.removeEventListener("pointerdown", fora); return; } if (window.innerWidth < LARGA && b.classList.contains("aberto") && !b.contains(e.target)) fecha(); };
    document.addEventListener("pointerdown", fora);
    b.addEventListener("keydown", (e) => { if (e.key === "Escape" && b.classList.contains("aberto")) { fecha(); b.querySelector(".bn-aba").focus(); } });
    J._bonusCal = cal;
  };
})();
