/* α 8.6 (pedido do autor, para os amigos que só têm o japonês): toda vez que a pessoa ENTRA no Japonês (vinda de fora dele, ou abrindo
   o site direto numa página do Japonês), aparece no canto da tela:
     "Você quer ver o tutorial de como mexer na aba Japonês?"  [Sim] [Não] [Nunca mais mostrar isso]
   - Sim: abre o tutorial agora; na próxima entrada o aviso aparece de novo.
   - Não: não abre; na próxima entrada o aviso aparece de novo.
   - Nunca mais mostrar isso: não abre e não aparece nunca mais (jap:tutorial = "nunca", de cada perfil).
   Trocar de aba DENTRO do Japonês não conta como entrar de novo. Só aparece para quem pode abrir o Japonês.
   O aviso não cobre a tela (é um cartão no canto, sem fundo escuro); o tutorial é uma janela com passos, que marca na tela o que
   já está visível (as abas do topo). Tudo o que o tutorial diz foi conferido no código do site (rótulos dos botões e regras). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const CHAVE = "jap:tutorial";
  const ehJa = (h) => /^#\/japones(\/|-|$)/.test(h || "");
  const pode = () => !!(window.ACESSO && window.ACESSO.materia("japones"));
  const nunca = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) === "nunca"; } catch (e) { return false; } };
  const calmo = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PASSOS = [
    { t: "As abas do Japonês", sel: ".topo .abas", h: `No topo ficam as quatro abas: <b>Kana</b>, <b>Kanji</b>, <b>Gramática</b> e <b>Leitura e tradução</b>. A casinha à esquerda volta para a tela inicial.` },
    { t: "Kana", sel: '.topo .aba[data-area="japkana"]', h: `A tabela do hiragana e do katakana. Clique numa letra para ver a ficha dela (leitura, pronúncia e a mesma letra na outra escrita). Tem também um treino com placar. O botão de ouvir usa a voz japonesa do navegador, se o computador tiver uma.` },
    { t: "Kanji", sel: '.topo .aba[data-area="japkanji"]', h: `Os 80 kanji do primeiro ano: o sentido, as leituras on e kun e o número de traços, com treino.` },
    { t: "Gramática e Leitura", sel: '.topo .aba[data-area="jap"]', h: `<b>Gramática</b>: 20 lições (JG01 a JG20), das letras até os níveis de polidez. <b>Leitura e tradução</b>: 8 lições (JL01 a JL08), com frases de verdade e um leitor que mostra a frase palavra por palavra.` },
    { t: "Como é uma lição", h: `Toda lição começa com uma pergunta e um <b>“chuta antes de ver”</b>. Depois vêm os laboratórios (para mexer), a teoria, exemplos resolvidos e os exercícios. No fim fica o <b>chefão</b>, que destrava quando todos os exercícios estiverem marcados com ● X ou /.` },
    { t: "Exercícios", h: `Cada exercício tem <b>Dica 1</b>, <b>Dica 2</b> e só depois a resolução: tente sozinho antes. Ao responder, marque a sua certeza:
        <div class="tj-demo"><span class="tj-bt">●</span> certeza <span class="tj-bt">X</span> dúvida <span class="tj-bt">/</span> chutei</div>
        O site guarda isso e, na página do perfil, monta o seu mapa de erros (errar com ● é o erro mais importante de rever).` },
    { t: "Favoritar, Notas e Marca-texto", h: `No alto de cada lição há uma barra: <b>Favoritar</b> guarda a lição, <b>Notas</b> abre um bloco de anotações que se salva sozinho e <b>Marca-texto</b> grifa: ligue o modo e selecione um trecho; clicar numa marca a tira.` },
    { t: "Modo foco", h: `Na mesma barra, o <b>Modo foco</b> esconde o menu e o topo e liga um relógio de 25 ou 50 minutos. O tempo estudado entra no calendário da barra Bônus. Esc sai do foco.` },
    { t: "Modo simulado", h: `Nas lições com exercícios corrigidos pelo site, o <b>Modo simulado</b> transforma os exercícios numa prova: relógio, sem dicas, sem resolução e sem correção até você terminar. No fim aparece o cartão no formato <b>1C● 2AX 3D/</b>, com o tempo e a correção.` },
    { t: "Na tela inicial", h: `A <b>barra Bônus</b>, à esquerda: calendário dos dias estudados, continuar de onde parou, refazer os erros com ●, foco rápido, bloco de notas e folha de simulado. A <b>busca do Jarvis</b> acha qualquer lição (Ctrl K em qualquer página). A <b>engrenagem</b> personaliza a tela e o site. O <b>botão do perfil</b>, no canto de cima, leva à página com o seu progresso.` },
    { t: "Pronto", h: `É isso. Este aviso aparece toda vez que você entra no Japonês; se não quiser mais vê-lo, escolha <b>Nunca mais mostrar isso</b>. がんばって!` },
  ];
  let aviso = null, tut = null, estava = false;
  const tiraAviso = () => { if (aviso) { aviso.remove(); aviso = null; } };
  function mostraAviso() {
    tiraAviso(); if (tut || !pode() || nunca() || !ehJa(location.hash)) return;
    aviso = document.createElement("div"); aviso.className = "tj-aviso"; aviso.setAttribute("role", "dialog"); aviso.setAttribute("aria-labelledby", "tj-av-t");
    aviso.innerHTML = `<p id="tj-av-t">Você quer ver o tutorial de como mexer na aba Japonês?</p><div class="tj-bts"><button type="button" class="bt" data-r="sim">Sim</button><button type="button" class="bt" data-r="nao">Não</button><button type="button" class="bt peq tj-nunca" data-r="nunca">Nunca mais mostrar isso</button></div>`;
    aviso.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; const r = b.dataset.r; tiraAviso();
      if (r === "nunca") { try { localStorage.setItem(CHAVE, JSON.stringify("nunca")); } catch (x) {} }
      if (r === "sim") abreTutorial(); });
    aviso.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); tiraAviso(); } });
    document.body.appendChild(aviso);
    const sim = aviso.querySelector("[data-r=sim]"); if (sim) sim.focus({ preventScroll: true });
  }
  function abreTutorial() {
    fechaTutorial(); let i = 0; const volta = document.activeElement;
    tut = document.createElement("div"); tut.className = "tj-fundo";
    tut.innerHTML = `<div class="tj-anel" hidden></div><div class="tj-jan" role="dialog" aria-modal="true" aria-labelledby="tj-t"><div class="tj-cab"><span class="tj-n"></span><button type="button" class="tj-x" aria-label="Fechar o tutorial">×</button></div>
      <h3 id="tj-t"></h3><div class="tj-txt"></div><div class="tj-pts" aria-hidden="true">${PASSOS.map(() => "<i></i>").join("")}</div>
      <div class="tj-bts"><button type="button" class="bt" data-n="-1">Voltar</button><button type="button" class="bt" data-n="1">Próximo</button></div></div>`;
    const jan = tut.querySelector(".tj-jan"), anel = tut.querySelector(".tj-anel");
    const poe = (k) => {
      i = Math.max(0, Math.min(PASSOS.length - 1, k)); const P = PASSOS[i];
      tut.querySelector(".tj-n").textContent = `${i + 1} de ${PASSOS.length}`; tut.querySelector("#tj-t").textContent = P.t; tut.querySelector(".tj-txt").innerHTML = P.h;
      tut.querySelectorAll(".tj-pts i").forEach((x, j) => x.classList.toggle("on", j === i));
      tut.querySelector("[data-n='-1']").disabled = i === 0; tut.querySelector("[data-n='1']").textContent = i === PASSOS.length - 1 ? "Terminar" : "Próximo";
      const alvo = P.sel && document.querySelector(P.sel), r = alvo && alvo.getBoundingClientRect();
      if (r && r.width && r.height) { anel.hidden = false; Object.assign(anel.style, { left: r.left - 6 + "px", top: r.top - 6 + "px", width: r.width + 12 + "px", height: r.height + 12 + "px" }); }
      else anel.hidden = true;
      if (!calmo()) { jan.classList.remove("troca"); void jan.offsetWidth; jan.classList.add("troca"); }
    };
    tut.addEventListener("click", (e) => { const n = e.target.closest("[data-n]"); if (n) { if (+n.dataset.n > 0 && i === PASSOS.length - 1) return fechaTutorial(); return poe(i + +n.dataset.n); } if (e.target.closest(".tj-x") || e.target === tut) fechaTutorial(); });
    tut.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); fechaTutorial(); } else if (e.key === "ArrowRight") poe(i + 1); else if (e.key === "ArrowLeft") poe(i - 1);
      else if (e.key === "Tab") { const f = [...jan.querySelectorAll("button:not(:disabled)")]; if (!f.length) return; const a = f.indexOf(document.activeElement); if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
    document.body.appendChild(tut); tut._volta = volta; poe(0);
    tut.querySelector("[data-n='1']").focus({ preventScroll: true });
    J._tutorialJa = { passo: () => i, poe, total: PASSOS.length };
  }
  function fechaTutorial() { if (!tut) return; const v = tut._volta; tut.remove(); tut = null; if (v && document.body.contains(v) && v.focus) v.focus({ preventScroll: true }); }
  let espera = 0;
  function rota() {
    const agora = ehJa(location.hash);
    if (!agora) { tiraAviso(); fechaTutorial(); }
    else if (!estava) { clearTimeout(espera); espera = setTimeout(mostraAviso, 600); } /* espera a página do Japonês ser desenhada */
    estava = agora;
  }
  window.addEventListener("hashchange", rota);
  document.addEventListener("DOMContentLoaded", rota);
  J.tutorialJa = { PASSOS, CHAVE, mostraAviso, abreTutorial, fecha: () => { tiraAviso(); fechaTutorial(); }, aviso: () => !!aviso, aberto: () => !!tut };
})();
