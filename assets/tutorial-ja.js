/* α 8.6 (pedido do autor, para os amigos que só têm o japonês): toda vez que a pessoa ENTRA no Japonês (vinda de fora dele, ou abrindo
   o site direto numa página do Japonês), aparece no canto da tela:
     "Você quer ver o tutorial de como mexer na aba Japonês?"  [Sim] [Não] [Nunca mais mostrar isso]
   - Sim: abre o tutorial agora; na próxima entrada o aviso aparece de novo.
   - Não: não abre; na próxima entrada o aviso aparece de novo.
   - Nunca mais mostrar isso: não abre e não aparece nunca mais (jap:tutorial = "nunca", de cada perfil).
   Trocar de aba DENTRO do Japonês não conta como entrar de novo. Só aparece para quem pode abrir o Japonês.
   O aviso não cobre a tela (é um cartão no canto, sem fundo escuro).
   O tutorial (refeito em 22/12/2026, pedido do autor: "no tutorial você vai indo nos lugares automaticamente e mostrando como é cada
   lugar; vá no 1º módulo e explique como fazer um exercício, o modo foco, o modo simulado etc.") ANDA SOZINHO pelo site: cada passo tem
   uma rota e um alvo; o tutorial abre a página, rola até o alvo, desliza um ponteiro até ele, acende o lugar (o resto da tela escurece)
   e põe o cartão do passo ao lado. Ele não clica em nada por você: não mexe no progresso. Enquanto ele está aberto, sair do Japonês
   (o último passo vai à tela inicial) não fecha o tutorial nem faz o aviso aparecer de novo.
   Tudo o que o tutorial diz foi conferido no código do site (rótulos dos botões e regras). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const CHAVE = "jap:tutorial";
  const ehJa = (h) => /^#\/japones(\/|-|$)/.test(h || "");
  const pode = () => !!(window.ACESSO && window.ACESSO.materia("japones"));
  const nunca = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) === "nunca"; } catch (e) { return false; } };
  const calmo = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* passos: t = título, rota = para onde ir (sem rota, fica onde está), sel = o que acender, h = texto */
  const PASSOS = [
    { t: "As abas do Japonês", rota: "#/japones-kana", sel: ".topo .abas", h: `No topo ficam as quatro abas: <b>Kana</b>, <b>Kanji</b>, <b>Gramática</b> e <b>Leitura e tradução</b>. A casinha à esquerda volta para a tela inicial. Vou passear com você por elas: é só ir apertando <b>Próximo</b> (ou a seta →).` },
    { t: "Kana: a tabela", rota: "#/japones-kana", sel: ".kjx > div:first-child", h: `A tabela do hiragana e do katakana: a linha dá a consoante e a coluna dá a vogal. O botão em cima troca entre hiragana e katakana. <b>Clique numa letra</b> para abrir a ficha dela.` },
    { t: "Kana: a ficha da letra", rota: "#/japones-kana", sel: ".kj-fi", h: `Aqui aparece a ficha da letra escolhida: a leitura, a pronúncia, a mesma letra na outra escrita e as observações. O botão de ouvir usa a voz japonesa do navegador, se o computador tiver uma.` },
    { t: "Kana: o treino", rota: "#/japones-kana", sel: ".kj-tre", h: `O treino pergunta letra → leitura, leitura → letra ou hiragana ↔ katakana. Dá para escolher só algumas linhas. O placar vale só para a sessão.` },
    { t: "Kanji", rota: "#/japones-kanji", sel: ".kz-cx", h: `Os 80 kanji do primeiro ano: clique num kanji para ver o sentido, as leituras on e kun e o número de traços.` },
    { t: "Kanji: o treino", rota: "#/japones-kanji", sel: ".kz-tre", h: `E aqui o treino dos kanji, do mesmo jeito do treino do kana.` },
    { t: "Gramática", rota: "#/japones", sel: ".modc", h: `A aba Gramática tem 20 lições (JG01 a JG20), das letras até os níveis de polidez. Agora vou abrir a primeira lição para mostrar como ela funciona.` },
    { t: "Uma lição: a pergunta", rota: "#/japones/JG01", sel: "#abertura", h: `Toda lição começa com uma <b>pergunta</b> para você pensar antes de estudar.` },
    { t: "Chuta antes de ver", rota: "#/japones/JG01", sel: ".chute", h: `O <b>“chuta antes de ver”</b>: escolha um palpite antes de ler a explicação. Errar aqui não conta nada; é só para você ver o que já sabia.` },
    { t: "Laboratório", rota: "#/japones/JG01", sel: ".lab", h: `Os <b>laboratórios</b> são para mexer: clicar, trocar e ver o que acontece. Depois deles vêm a teoria e os exemplos resolvidos.` },
    { t: "Exercício: responder", rota: "#/japones/JG01", sel: ".ex .alts", h: `Nos <b>exercícios</b>, clique na alternativa que você acha certa. O site diz na hora se acertou; se errar, pode tentar de novo.` },
    { t: "Exercício: a sua certeza", rota: "#/japones/JG01", sel: ".ex .certeza", h: `Antes ou depois de responder, marque a sua certeza:
        <div class="tj-demo"><span class="tj-bt">●</span> certeza <span class="tj-bt">X</span> dúvida <span class="tj-bt">/</span> chutei</div>
        Com isso a página do perfil monta o seu mapa de erros (errar com ● é o erro mais importante de rever).` },
    { t: "Exercício: as dicas", rota: "#/japones/JG01", sel: ".ex .rev-bts", h: `Travou? Abra a <b>Dica 1</b>; se ainda não sair, a <b>Dica 2</b>; e só no fim a <b>resposta e resolução</b>. Tente sozinho antes. Em muitos exercícios há também <b>Me dá um parecido</b>, que sorteia outro do mesmo tipo.` },
    { t: "O chefão", rota: "#/japones/JG01", sel: ".chefao", h: `No fim da lição fica o <b>chefão</b>, o desafio mais difícil. Ele destrava quando todos os exercícios estiverem marcados com ●, X ou /.` },
    { t: "Favoritar, Notas e Marca-texto", rota: "#/japones/JG01", sel: ".est-barra", h: `No alto de cada lição fica esta barra. <b>Favoritar</b> guarda a lição; <b>Notas</b> abre um bloco de anotações que se salva sozinho; <b>Marca-texto</b> grifa: ligue o modo e selecione um trecho (clicar numa marca a tira).` },
    { t: "Modo foco", rota: "#/japones/JG01", sel: '.est-barra [data-e="foco"]', h: `O <b>Modo foco</b> esconde o menu e o topo para você estudar sem distração, e liga um relógio de 25 ou 50 minutos. O tempo estudado entra no calendário da barra Bônus. Esc sai do foco.` },
    { t: "Modo simulado", rota: "#/japones/JG01", sel: '.est-barra [data-e="sim"]', h: `O <b>Modo simulado</b> transforma os exercícios da lição numa prova: relógio, sem dicas, sem resolução e sem correção até você terminar. No fim aparece o cartão no formato <b>1C● 2AX 3D/</b>, com o tempo e a correção. Só aparece nas lições com exercícios corrigidos pelo site.` },
    { t: "Leitura e tradução", rota: "#/japones-leitura", sel: ".modc", h: `A aba Leitura tem 8 lições (JL01 a JL08), com frases de verdade e um <b>leitor</b> que mostra a frase palavra por palavra, com a leitura de cada kanji.` },
    { t: "Na tela inicial", rota: "#/home", sel: ".jv-bonus", h: `Na tela inicial, a <b>barra Bônus</b>, à esquerda: calendário dos dias estudados, continuar de onde parou, refazer os erros com ●, foco rápido, bloco de notas e folha de simulado. A <b>busca do Jarvis</b> acha qualquer lição (Ctrl K em qualquer página) e a <b>engrenagem</b> personaliza a tela.` },
    { t: "Pronto", rota: "#/home", h: `É isso! O aviso do tutorial aparece toda vez que você entra no Japonês; se não quiser mais vê-lo, escolha <b>Nunca mais mostrar isso</b>. がんばって!` },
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
  /* espera o alvo existir e ter tamanho (a página pode estar sendo desenhada) */
  const acha = (sel, ate) => new Promise((ok) => { const t0 = performance.now(); (function v() { const e = sel && document.querySelector(sel), r = e && e.getBoundingClientRect();
    if (e && r.width && r.height) return ok(e); if (!sel || performance.now() - t0 > ate) return ok(null); setTimeout(v, 80); })(); });
  /* espera a rolagem parar */
  const parou = () => new Promise((ok) => { let y = -1, n = 0; const t0 = performance.now(); (function v() { const a = scrollY; n = a === y ? n + 1 : 0; y = a; if (n >= 3 || performance.now() - t0 > 1500) return ok(); requestAnimationFrame(v); })(); });
  function abreTutorial() {
    fechaTutorial(); let i = 0, vez = 0, alvo = null; const volta = document.activeElement;
    tut = document.createElement("div"); tut.className = "tj-fundo";
    tut.innerHTML = `<div class="tj-sombra"></div><div class="tj-anel" hidden></div><div class="tj-dedo" hidden aria-hidden="true"></div><div class="tj-jan" role="dialog" aria-modal="false" aria-labelledby="tj-t"><div class="tj-cab"><span class="tj-n"></span><button type="button" class="tj-x" aria-label="Fechar o tutorial">×</button></div>
      <h3 id="tj-t"></h3><div class="tj-txt"></div><div class="tj-pts" aria-hidden="true">${PASSOS.map(() => "<i></i>").join("")}</div>
      <div class="tj-bts"><button type="button" class="bt" data-n="-1">Voltar</button><button type="button" class="bt" data-n="1">Próximo</button></div></div>`;
    const jan = tut.querySelector(".tj-jan"), anel = tut.querySelector(".tj-anel"), dedo = tut.querySelector(".tj-dedo"), sombra = tut.querySelector(".tj-sombra");
    /* põe o anel no alvo e o cartão ao lado (direita, esquerda, embaixo ou em cima: onde couber) */
    const encaixa = () => {
      if (!tut) return; const W = innerWidth, H = innerHeight, jw = jan.offsetWidth, jh = jan.offsetHeight, m = 14;
      const r = alvo && document.body.contains(alvo) && alvo.getBoundingClientRect();
      if (!r || !r.width) { anel.hidden = true; dedo.hidden = true; sombra.hidden = false; Object.assign(jan.style, { left: (W - jw) / 2 + "px", top: (H - jh) / 2 + "px" }); return; }
      sombra.hidden = true; anel.hidden = false; const a = { l: Math.max(4, r.left - 6), t: Math.max(4, r.top - 6) }; a.r = Math.min(W - 4, r.right + 6); a.b = Math.min(H - 4, r.bottom + 6);
      Object.assign(anel.style, { left: a.l + "px", top: a.t + "px", width: a.r - a.l + "px", height: a.b - a.t + "px" });
      let x, y; const cy = Math.min(Math.max(m, (a.t + a.b) / 2 - jh / 2), H - jh - m);
      /* sem espaço para o cartão inteiro ao lado, ele estreita (até 290 px) para caber à direita ou à esquerda do lugar */
      const ld = W - a.r - 2 * m, le = a.l - 2 * m, cabe = Math.max(ld, le);
      if (cabe < jw && cabe >= 290) { jan.style.width = Math.floor(cabe) + "px"; return encaixa(); }
      if (W - a.r >= jw + 2 * m) { x = a.r + m; y = cy; } else if (a.l >= jw + 2 * m) { x = a.l - jw - m; y = cy; }
      else if (H - a.b >= jh + 2 * m) { y = a.b + m; x = Math.min(Math.max(m, (a.l + a.r) / 2 - jw / 2), W - jw - m); }
      else if (a.t >= jh + 2 * m) { y = a.t - jh - m; x = Math.min(Math.max(m, (a.l + a.r) / 2 - jw / 2), W - jw - m); }
      else { x = W - jw - m; y = H - jh - m; } /* alvo enorme: o cartão vai para o canto, por cima */
      Object.assign(jan.style, { left: x + "px", top: y + "px" });
      dedo.hidden = false; Object.assign(dedo.style, { left: Math.min(a.r - 18, a.l + Math.min(46, (a.r - a.l) / 2)) + "px", top: Math.min(a.b - 18, a.t + Math.min(40, (a.b - a.t) / 2)) + "px" });
    };
    const poe = async (k) => {
      i = Math.max(0, Math.min(PASSOS.length - 1, k)); const P = PASSOS[i], minha = ++vez;
      tut.querySelector(".tj-n").textContent = `${i + 1} de ${PASSOS.length}`; tut.querySelector("#tj-t").textContent = P.t; tut.querySelector(".tj-txt").innerHTML = P.h;
      tut.querySelectorAll(".tj-pts i").forEach((x, j) => x.classList.toggle("on", j === i));
      tut.querySelector("[data-n='-1']").disabled = i === 0; tut.querySelector("[data-n='1']").textContent = i === PASSOS.length - 1 ? "Terminar" : "Próximo";
      if (!calmo()) { jan.classList.remove("troca"); void jan.offsetWidth; jan.classList.add("troca"); }
      tut.classList.add("indo");
      if (P.rota && location.hash !== P.rota) location.hash = P.rota;
      const e = await acha(P.sel, 5000); if (minha !== vez || !tut) return;
      alvo = e;
      if (e) { const r = e.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 20) { e.scrollIntoView({ block: r.height > innerHeight * 0.7 ? "start" : "center", behavior: calmo() ? "auto" : "smooth" }); await parou(); if (minha !== vez || !tut) return; } }
      tut.classList.remove("indo"); jan.style.width = ""; encaixa();
    };
    const re = () => { if (tut && !tut.classList.contains("indo")) { jan.style.width = ""; encaixa(); } };
    addEventListener("scroll", re, { passive: true }); addEventListener("resize", re);
    tut._tira = () => { removeEventListener("scroll", re); removeEventListener("resize", re); };
    tut.addEventListener("click", (e) => { const n = e.target.closest("[data-n]"); if (n) { if (+n.dataset.n > 0 && i === PASSOS.length - 1) return fechaTutorial(); return poe(i + +n.dataset.n); } if (e.target.closest(".tj-x")) fechaTutorial(); });
    document.addEventListener("keydown", tut._tecla = (e) => { if (!tut) return; if (e.key === "Escape") { e.stopPropagation(); fechaTutorial(); }
      else if (e.target.closest && e.target.closest("input, textarea, [contenteditable=true]")) return;
      else if (e.key === "ArrowRight" && jan.contains(document.activeElement)) poe(i + 1); else if (e.key === "ArrowLeft" && jan.contains(document.activeElement)) poe(i - 1); }, true);
    document.body.appendChild(tut); tut._volta = volta; poe(0);
    tut.querySelector("[data-n='1']").focus({ preventScroll: true });
    J._tutorialJa = { passo: () => i, poe, total: PASSOS.length, alvo: () => alvo, pronto: () => !!tut && !tut.classList.contains("indo") };
  }
  function fechaTutorial() { if (!tut) return; const v = tut._volta; tut._tira(); document.removeEventListener("keydown", tut._tecla, true); tut.remove(); tut = null; if (v && document.body.contains(v) && v.focus) v.focus({ preventScroll: true }); }
  let espera = 0;
  function rota() {
    const agora = ehJa(location.hash);
    if (tut) { estava = agora; return; } /* o tutorial está andando pelo site: não fecha nem chama o aviso */
    if (!agora) { tiraAviso(); fechaTutorial(); }
    else if (!estava) { clearTimeout(espera); espera = setTimeout(mostraAviso, 600); } /* espera a página do Japonês ser desenhada */
    estava = agora;
  }
  window.addEventListener("hashchange", rota);
  document.addEventListener("DOMContentLoaded", rota);
  J.tutorialJa = { PASSOS, CHAVE, mostraAviso, abreTutorial, fecha: () => { tiraAviso(); fechaTutorial(); }, aviso: () => !!aviso, aberto: () => !!tut };
})();
