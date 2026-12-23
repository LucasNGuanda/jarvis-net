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
   Tudo o que o tutorial diz foi conferido no código do site (rótulos dos botões e regras).
   Os passos da Conversação abrem a conversa do café para mostrar a tela; abrir e começar uma conversa não marca nada. */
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
    { t: "As abas do Japonês", rota: "#/japones-kana", sel: ".topo .abas", h: `No topo ficam as seis abas: <b>Kana</b>, <b>Kanji</b>, <b>Números</b>, <b>Gramática</b>, <b>Leitura e tradução</b> e <b>Conversação</b>. A casinha à esquerda volta para a tela inicial. Vou passear com você por elas: é só ir apertando <b>Próximo</b> (ou a seta →).` },
    { t: "Kana: a tabela", rota: "#/japones-kana", sel: ".kjx > div:first-child", h: `A tabela do hiragana e do katakana: a linha dá a consoante e a coluna dá a vogal. O botão em cima troca entre hiragana e katakana. <b>Clique numa letra</b> para abrir a ficha dela.` },
    { t: "Kana: a ficha da letra", rota: "#/japones-kana", sel: ".kj-fi", h: `Aqui aparece a ficha da letra escolhida: a leitura, a pronúncia, a mesma letra na outra escrita e as observações. O botão de ouvir usa a voz japonesa do navegador, se o computador tiver uma.` },
    { t: "Kana: o treino", rota: "#/japones-kana", sel: ".kj-tre", h: `O treino pergunta letra → leitura, leitura → letra ou hiragana ↔ katakana. Dá para escolher só algumas linhas. O placar vale só para a sessão.` },
    { t: "Kanji", rota: "#/japones-kanji", sel: ".kz-cx", h: `Os 80 kanji do primeiro ano: clique num kanji para ver o sentido, as leituras on e kun e o número de traços.` },
    { t: "Kanji: o treino", rota: "#/japones-kanji", sel: ".kz-tre", h: `E aqui o treino dos kanji, do mesmo jeito do treino do kana.` },
    { t: "Números", rota: "#/japones-numeros", sel: ".nm-passos", h: `A aba <b>Números</b> ensina de 1 a 100 em seis etapas: os dez kanji, de 11 a 19, as dezenas, o montador (四 × 十 + 七 = 四十七), o tabuleiro de 1 a 100 e o treino, com um chefão de 10 acertos seguidos. Clique em qualquer número para ouvir.` },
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
    /* Conversação (22/12/2026, pedido do autor: "já inclui no tutorial para ensinar a entrar lá"): o primeiro passo espera a
       pessoa escolher uma conversa ("Fazer por mim" abre a do café); os dois seguintes abrem a do café para mostrar a tela
       (abrir e começar uma conversa não marca nada: a marca de concluída só vem no fim das perguntas). */
    { t: "Conversação: como entrar", rota: "#/japones-conversa", sel: ".cv-cartao",
      get h() { const ult = !!(J.ultimate && J.ultimate.pode && J.ultimate.pode()); return `A aba <b>Conversação</b>, no topo: o Jarvis vira um personagem e conversa com você em japonês. São três conversas, <b>no café</b>, <b>na estação</b> e <b>um colega novo</b> na escola, e o cenário muda a cada vez. <b>Clique numa delas</b> (esta é a primeira; as outras estão ao lado) para entrar.${ult ? ` No <b>modo Ultimate</b> também dá para entrar falando ou digitando <b>“modo conversação”</b> e depois <b>“japonês”</b>.` : ""}`; },
      pede: "Clique numa das três conversas.", espera: () => !!(window.JACONV && JACONV.estado().tela !== "escolha"), faz: () => { if (window.JACONV) JACONV.abre("cafe"); } },
    { t: "Conversação: o nível", rota: "#/japones-conversa", sel: ".cv-niveis", precisa: ".cv", antes: () => { if (window.JACONV && JACONV.estado().tela === "escolha") JACONV.abre("cafe"); },
      h: `Antes de começar, escolha o nível: <b>Fácil</b> (aparece a tradução em português), <b>Médio</b> (só o japonês) ou <b>Difícil</b> (só a voz: se vira nos 30). Em cima ficam os botões <b>voz</b> e <b>furigana</b> (a leitura em cima dos kanji).` },
    { t: "Conversação: a ordem", rota: "#/japones-conversa", sel: ".cv-ordem", precisa: ".cv", antes: () => { if (!window.JACONV) return; if (JACONV.estado().tela === "escolha") JACONV.abre("cafe"); if (JACONV.estado().tela === "intro") JACONV.comeca(); },
      h: `Começou: o personagem fala e aqui embaixo aparece a <b>ordem</b>, sempre em japonês. Faça o que ela manda. Resposta que contraria a ordem dá <b>“ordem não cumprida”</b>.` },
    { t: "Conversação: responder", rota: "#/japones-conversa", sel: ".cv-resp", precisa: ".cv", antes: () => { if (!window.JACONV) return; if (JACONV.estado().tela === "escolha") JACONV.abre("cafe"); if (JACONV.estado().tela === "intro") JACONV.comeca(); },
      h: `Responda em japonês pelo <b>microfone</b> ou digitando em kana, kanji ou rōmaji (o site passa o rōmaji para kana). No fim vêm perguntas sobre o que o personagem disse, e a conversa fica marcada como concluída.` },
    { t: "Na tela inicial", rota: "#/home", sel: ".jv-bonus", h: `Na tela inicial, a <b>barra Bônus</b>, à esquerda: calendário dos dias estudados, continuar de onde parou, refazer os erros com ●, foco rápido, bloco de notas e folha de simulado. A <b>busca do Jarvis</b> acha qualquer lição (Ctrl K em qualquer página) e a <b>engrenagem</b> personaliza a tela.` },
    { t: "Pronto", rota: "#/home", h: `É isso! O aviso do tutorial aparece toda vez que você entra no Japonês; se não quiser mais vê-lo, escolha <b>Nunca mais mostrar isso</b>. がんばって!` },
  ];
  let aviso = null, estava = false;
  const tiraAviso = () => { if (aviso) { aviso.remove(); aviso = null; } };
  function mostraAviso() {
    tiraAviso(); if (J.tour.aberto() || !pode() || nunca() || !ehJa(location.hash)) return;
    aviso = document.createElement("div"); aviso.className = "tj-aviso"; aviso.setAttribute("role", "dialog"); aviso.setAttribute("aria-labelledby", "tj-av-t");
    aviso.innerHTML = `<p id="tj-av-t">Você quer ver o tutorial de como mexer na aba Japonês?</p><div class="tj-bts"><button type="button" class="bt" data-r="sim">Sim</button><button type="button" class="bt" data-r="nao">Não</button><button type="button" class="bt peq tj-nunca" data-r="nunca">Nunca mais mostrar isso</button></div>`;
    aviso.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; const r = b.dataset.r; tiraAviso();
      if (r === "nunca") { try { localStorage.setItem(CHAVE, JSON.stringify("nunca")); } catch (x) {} }
      if (r === "sim") abreTutorial(); });
    aviso.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); tiraAviso(); } });
    document.body.appendChild(aviso);
    const sim = aviso.querySelector("[data-r=sim]"); if (sim) sim.focus({ preventScroll: true });
  }
  /* o tutorial em si usa o motor comum (assets/tour.js) */
  function abreTutorial() { tiraAviso(); const c = J.tour.abre(PASSOS, { nome: "ja" }); J._tutorialJa = c; }
  function fechaTutorial() { if (J.tour.aberto()) J.tour.fecha(); }
  let espera = 0;
  function rota() {
    const agora = ehJa(location.hash);
    if (J.tour.aberto()) { estava = agora; return; } /* um tutorial está andando pelo site: não fecha nem chama o aviso */
    if (!agora) { tiraAviso(); fechaTutorial(); }
    else if (!estava) { clearTimeout(espera); espera = setTimeout(mostraAviso, 600); } /* espera a página do Japonês ser desenhada */
    estava = agora;
  }
  window.addEventListener("hashchange", rota);
  document.addEventListener("DOMContentLoaded", rota);
  J.tutorialJa = { PASSOS, CHAVE, mostraAviso, abreTutorial, fecha: () => { tiraAviso(); fechaTutorial(); }, aviso: () => !!aviso, aberto: () => J.tour.aberto() };
})();
