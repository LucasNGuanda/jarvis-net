/* Tutorial da Maisa (22/12/2026, pedido do autor: "coloque minha avó no app ... ela gosta de mexer no ábaco e estudar alemão:
   ensine ela a mexer nas 2 coisas ... tutorial todo interativo, bem elaborado e indo para os lugares; no fim pergunta 'você quer ver
   esse tutorial novamente?' ... se sim, toda vez que alguém com usuário maisa entrar no site mostre o tutorial; se não, nunca mais
   mostre; também ensine ela a personalizar o Jarvis e trocar o estilo").
   - Só para o perfil "maisa" (o nome vem do campo tutorial: "maisa" em PERFIS, assets/perfil.js).
   - Abre ao entrar no perfil e toda vez que o site é aberto com o perfil dela (uma vez por visita: sessionStorage), até ela responder
     "Não" na pergunta do fim. Fechar no × no meio do caminho não conta como resposta: na próxima visita ele volta.
   - Resposta guardada em jarvis:tutorial-maisa ("sempre" ou "nunca"); não é chave de progresso, então não muda ao trocar de perfil.
   - Usa o motor comum (assets/tour.js): anda sozinho pelo site; nos passos com espera(), o Próximo só acende quando ela fizer o que o
     passo pede (ligar o interruptor do ábaco, pôr um número, abrir a engrenagem), e há sempre "Fazer por mim".
   - Tudo o que o texto diz foi conferido no código (rótulos dos botões e regras). */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const CHAVE = "jarvis:tutorial-maisa", VISTO = "jarvis:tutorial-maisa-visita", NOME = "maisa";
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { return null; } };
  const ehEla = () => { const n = J.perfil && J.perfil.atual && J.perfil.atual(); return !!n && n.toLocaleLowerCase("pt-BR") === NOME; };
  const ab = (sel) => { const c = document.querySelector(sel); return c && c._abaco; };
  const gear = () => document.querySelector(".jv-engrenagem");
  const fechaPainel = () => { const c = document.querySelector(".jv-painel [data-p=fim]"); if (c) c.click(); };
  const abrePainel = () => { if (!document.querySelector(".jv-painel") && gear()) gear().click(); };
  const PASSOS = [
    { t: "Olá, Maisa!", rota: "#/home", h: `Bem-vinda ao <b>Jarvis</b>! Este tutorial vai passear com você pelo site e mostrar como mexer no <b>ábaco</b>, como estudar <b>alemão</b> e como deixar o site do seu jeito.<br><br>É só ir apertando <b>Próximo</b>. Quando um passo pedir para você fazer alguma coisa, o lugar fica aceso e, se preferir, há o botão <b>Fazer por mim</b>. Para sair a qualquer momento, aperte o × ou a tecla Esc.` },
    { t: "O seu perfil", rota: "#/home", sel: ".jv-pf-bt", h: `Este botão é o seu perfil. Clicando nele você troca o <b>desenho</b> e a <b>cor</b> do perfil, vê o seu progresso e, quando quiser, <b>sai</b>. Ao sair, o site se fecha de novo: para voltar, clique aqui e entre com o seu nome e a sua senha.` },
    { t: "As matérias", rota: "#/home", sel: ".jv-materias", h: `Aqui ficam os cartões das matérias. Passe o mouse em cima de um cartão para ver o desenho se mexer; clique para entrar. O <b>ábaco</b> mora dentro da <b>Matemática</b> e o <b>alemão</b> dentro de <b>Línguas</b>. Vamos primeiro ao ábaco.` },
    /* ---------- ábaco ---------- */
    { t: "Ligar o ábaco", rota: "#/matematica", sel: ".ab-sw", espera: () => J.abacoLigado && J.abacoLigado(), faz: () => { if (!J.abacoLigado()) J.abacoGrava({ ligado: true }); }, pede: "Clique no interruptor para ligar o ábaco.",
      h: `Ao lado do título da Matemática fica o <b>interruptor do ábaco</b>. Ele começa desligado. <b>Clique nele para ligar.</b> Ligado uma vez, ele fica ligado.` },
    { t: "Onde abrir o ábaco", rota: "#/home", sel: ".jv-bonus", h: `Com o interruptor ligado, o ábaco abre pela <b>barra Bônus</b>, à esquerda da tela inicial: abra a seção <b>Ferramentas especiais</b> e clique em <b>Ábaco</b>. (A barra abre e fecha pela aba vertical dela.)` },
    { t: "Os três capítulos", rota: "#/abaco", sel: ".topo .abas", h: `O ábaco tem três capítulos, nas abas do topo: <b>Como usar o ábaco</b> (as 12 lições), <b>Contas rápidas</b> e <b>Livre e personalizar</b>. A casinha à esquerda volta para a tela inicial.` },
    { t: "Mexer nas contas", rota: "#/abaco-livre", sel: "#ab-livre canvas.ab3", espera: () => { const a = ab("#ab-livre canvas.ab3"); return !!a && a.valor() === 7; }, faz: () => { const a = ab("#ab-livre canvas.ab3"); if (a) { a.zera(); a.poe(7, true); } }, pede: "Ponha o número 7 no ábaco.",
      h: `Cada conta vale quando <b>encosta na barra do meio</b>: a de cima vale <b>5</b> e cada uma de baixo vale <b>1</b>. Clique numa conta (ou arraste) para levá-la até a barra.<br><br><b>Experimente: ponha o número 7</b> na haste marcada “unid.” (a de cima e mais duas de baixo). O valor aparece em cima do ábaco.` },
    { t: "Os pontinhos pretos", rota: "#/abaco-livre", sel: "#ab-livre canvas.ab3", h: `Os <b>pontinhos pretos</b> na barra marcam as casas: a haste das <b>unidades</b> fica num ponto, e a cada três hastes para a esquerda vem outro ponto (milhares, milhões…). Os números embaixo de cada haste mostram o que ela vale agora.<br><br>Pelo teclado também dá: as setas escolhem a haste, ↑ e ↓ somam e tiram 1, e Delete zera a haste.` },
    { t: "Deixar o ábaco do seu jeito", rota: "#/abaco-livre", sel: ".abo-painel", h: `Embaixo do ábaco você escolhe a <b>moldura</b>, a cor das <b>contas</b>, o <b>pano</b> embaixo, as <b>hastes</b>, a <b>barra do meio</b>, quantas hastes, o ângulo de vista, o movimento e o som das contas. Cada escolha fica salva sozinha.` },
    { t: "Meus visuais", rota: "#/abaco-livre", sel: ".abo-vis", h: `Gostou de um jeito? Escreva um nome e aperte <b>Salvar visual</b>: tudo fica guardado de uma vez. Depois é só clicar no nome para voltar a ele (e o × apaga). Cabem até 12.` },
    { t: "Contas rápidas", rota: "#/abaco-contas", sel: ".abn", h: `Em <b>Contas rápidas</b> você escolhe a dificuldade: <b>Fácil</b> (somas e subtrações simples), <b>Médio</b>, <b>Difícil</b> e o <b>Chefão final</b>. Cada rodada tem 10 contas, contra o relógio.` },
    { t: "Fazer uma conta", rota: "#/abaco-contas", sel: "#ab-rodada canvas.ab3", h: `A conta aparece em cima do ábaco. Mostre a resposta nas contas (a última haste, à direita, é a das <b>unidades</b>) e aperte <b>Conferir</b> ou a tecla Enter. Também dá para digitar: os algarismos entram pela direita, como numa calculadora.<br><br>Embaixo ficam <b>Zerar o ábaco</b>, <b>Mostrar a resposta</b> e <b>Nova rodada</b>.` },
    /* ---------- alemão ---------- */
    { t: "Agora, o alemão", rota: "#/home", sel: ".jv-mat-idioma", h: `O alemão fica no cartão <b>Línguas</b>: passe o mouse em cima (ou clique) e aparece o menu com os idiomas; escolha <b>Alemão</b>.` },
    { t: "As abas do alemão", rota: "#/alemao", sel: ".topo .abas", h: `O alemão tem quatro abas: <b>Gramática</b> (21 lições, do alfabeto ao discurso indireto), <b>Números</b> (de 1 a 100, com um treino e um chefão), <b>Leitura e tradução</b> (8 lições, com frases e textos de verdade) e <b>Conversação</b> (conversas com o Jarvis, que vem já já).` },
    { t: "A lista de lições", rota: "#/alemao", sel: ".modc", h: `Aqui ficam as lições, em ordem. É bom começar pela primeira, a <b>DG01</b> (alfabeto e pronúncia). Vou abrir ela para você ver como é uma lição.` },
    { t: "Uma lição: a pergunta", rota: "#/alemao/DG01", sel: "#abertura", h: `Toda lição começa com uma <b>pergunta</b> para você pensar antes de estudar.` },
    { t: "Chuta antes de ver", rota: "#/alemao/DG01", sel: ".chute", h: `O <b>“chuta antes de ver”</b>: escolha um palpite antes de ler a explicação. Errar aqui não conta nada.` },
    { t: "Laboratório e “ouvir”", rota: "#/alemao/DG01", sel: ".lab", h: `Os <b>laboratórios</b> são para mexer: clicar, trocar e ver o que acontece. Onde houver o botão <b>ouvir</b>, o site fala a palavra com a voz alemã do computador (se o computador não tiver uma voz alemã, aparece um aviso em vez do som).` },
    { t: "Exercício: responder", rota: "#/alemao/DG01", sel: ".ex .alts", h: `Nos <b>exercícios</b>, clique na alternativa que você acha certa. O site diz na hora se acertou; se errar, pode tentar de novo. Nos de escrever, aparece um tecladinho com <b>ä ö ü ß</b>.` },
    { t: "Exercício: a sua certeza", rota: "#/alemao/DG01", sel: ".ex .certeza", h: `Marque também a sua certeza: <b>●</b> certeza, <b>X</b> dúvida, <b>/</b> chutei. Assim a página do perfil mostra onde vale a pena rever.` },
    { t: "Exercício: as dicas", rota: "#/alemao/DG01", sel: ".ex .rev-bts", h: `Travou? Abra a <b>Dica 1</b>; se ainda não sair, a <b>Dica 2</b>; e só no fim a <b>resposta e resolução</b>.` },
    { t: "Notas, marca-texto e foco", rota: "#/alemao/DG01", sel: ".est-barra", h: `No alto de cada lição fica esta barra: <b>Favoritar</b> guarda a lição, <b>Notas</b> abre um bloco de anotações que se salva sozinho, <b>Marca-texto</b> grifa um trecho e o <b>Modo foco</b> esconde o resto da tela e liga um relógio de estudo.` },
    { t: "Leitura e tradução", rota: "#/alemao-leitura", sel: ".modc", h: `Na aba <b>Leitura e tradução</b> ficam frases e textos com um <b>leitor</b>: clique numa palavra e ele mostra o que ela é; o botão <b>mostrar tradução</b> mostra a frase em português.` },
    /* Conversação em alemão (22/12/2026, pedido do autor: "lembra de adicionar no tutorial de alemão da Maisa a parte de
       conversação"): o primeiro passo espera ela escolher uma conversa ("Fazer por mim" abre a da padaria); os seguintes abrem
       a da padaria para mostrar a tela (abrir e começar não marca nada). */
    { t: "Conversar em alemão", rota: "#/alemao-conversa", sel: ".cv-cartao", pede: "Clique numa das três conversas.",
      espera: () => !!(window.DECONV && DECONV.estado().tela !== "escolha"), faz: () => { if (window.DECONV) DECONV.abre("baeckerei"); },
      h: `Na aba <b>Conversação</b>, o Jarvis vira um personagem e conversa com você em alemão. São três conversas: <b>na padaria</b>, <b>a caminho da estação</b> e <b>um colega novo</b>; o desenho muda a cada vez. <b>Clique numa delas</b> (esta é a primeira; as outras estão ao lado).` },
    { t: "Conversação: o nível", rota: "#/alemao-conversa", sel: ".cv-niveis", precisa: ".cv", antes: () => { if (window.DECONV && DECONV.estado().tela === "escolha") DECONV.abre("baeckerei"); },
      h: `Antes de começar, escolha o nível: <b>Fácil</b> (aparece a tradução em português), <b>Médio</b> (só o alemão) ou <b>Difícil</b> (só a voz). Para começar, é bom o <b>Fácil</b>. O botão <b>voz</b>, em cima, liga e desliga o som.` },
    { t: "Conversação: a ordem", rota: "#/alemao-conversa", sel: ".cv-ordem", precisa: ".cv", antes: () => { if (!window.DECONV) return; if (DECONV.estado().tela === "escolha") DECONV.abre("baeckerei"); if (DECONV.estado().tela === "intro") DECONV.comeca(); },
      h: `Começou: a pessoa do balcão fala, e aqui embaixo aparece a <b>ordem</b>, sempre em alemão (no Fácil, com a tradução embaixo). Faça o que ela manda: se a ordem pede um pretzel, peça um pretzel. Uma resposta que contraria a ordem dá <b>“ordem não cumprida”</b>.` },
    { t: "Conversação: responder", rota: "#/alemao-conversa", sel: ".cv-resp", precisa: ".cv", antes: () => { if (!window.DECONV) return; if (DECONV.estado().tela === "escolha") DECONV.abre("baeckerei"); if (DECONV.estado().tela === "intro") DECONV.comeca(); },
      h: `Responda em alemão: digite e aperte <b>Responder</b> (ou Enter), ou aperte o <b>microfone</b> e fale. O botão <b>ä ö ü ß</b> abre as letras com trema, mas também vale escrever sem elas (Brotchen ou Broetchen). No Fácil, o botão <b>dica</b> mostra uma resposta possível (quando a fonte tem uma). No fim vêm perguntas sobre o que o personagem disse, e a conversa fica marcada como concluída.` },
    /* ---------- personalizar ---------- */
    { t: "Personalizar o Jarvis", rota: "#/home", sel: ".jv-engrenagem", espera: () => !!document.querySelector(".jv-painel"), faz: abrePainel, pede: "Clique na engrenagem.",
      h: `Agora, deixar o site do seu jeito. Ao lado do campo de busca fica a <b>engrenagem</b>. <b>Clique nela</b> para abrir o painel <b>Personalizar</b>.` },
    { t: "A figura do meio", rota: "#/home", sel: ".jv-painel-fig", precisa: ".jv-engrenagem", antes: abrePainel, h: `Em <b>Figura central</b> você escolhe o desenho do meio da tela inicial (planeta com anel, galáxia, DNA, pêndulo, torii…), a cor dele e a velocidade.` },
    { t: "Trocar o estilo do site", rota: "#/home", sel: ".ap-sec", precisa: ".jv-engrenagem", antes: () => { abrePainel(); const d = document.querySelector(".ap-sec"); if (d) d.open = true; },
      h: `Em <b>Aparência do site</b> você troca o estilo do site inteiro: a <b>paleta</b> de cores, a <b>fonte</b> das letras, o <b>tamanho do texto</b> das lições (até 125 %, bom para ler sem esforço), o cursor e os sons de clique. Clique e veja na hora.` },
    { t: "Adesivos", rota: "#/home", sel: ".jv-painel-secao", precisa: ".jv-engrenagem", antes: abrePainel, h: `Mais embaixo no painel ficam os <b>adesivos</b>: arraste um para a tela inicial (ou clique nele) e depois mova, gire ou aumente. Quando terminar, aperte <b>Concluir</b>, no alto do painel.` },
    { t: "A cor do título", rota: "#/home", sel: ".jv-cor", antes: fechaPainel, precisa: ".jv-cor", h: `Este controle muda a <b>cor do título “Jarvis”</b>: arraste para escolher.` },
    { t: "Claro ou escuro", rota: "#/alemao", sel: "#bt-config", h: `Dentro das matérias, a engrenagem do canto de cima abre as <b>Configurações</b>: lá você troca o site para <b>Claro</b> ou <b>Escuro</b>.` },
    { t: "Achar qualquer coisa", rota: "#/home", sel: ".jv-pergunta", antes: fechaPainel, h: `Por fim, a <b>busca do Jarvis</b>: escreva o que procura (por exemplo, “dativo” ou “ábaco”) e ele leva você até a lição. Em qualquer página, Ctrl K abre a busca.` },
    { t: "Pronto!", rota: "#/home", antes: fechaPainel, h: `É isso, Maisa! Bons estudos. Viel Erfolg!<br><br><b>Você quer ver este tutorial novamente?</b> Se escolher <b>Sim</b>, ele aparece toda vez que você entrar no site; se escolher <b>Não</b>, ele não aparece mais.`,
      escolha: [{ rot: "Sim", v: "sempre" }, { rot: "Não", v: "nunca" }] },
  ];
  function abre() {
    if (J.tour.aberto()) return;
    if (J.tutorialJa && J.tutorialJa.fecha) J.tutorialJa.fecha(); /* um tutorial por vez */
    J._tutorialMaisa = J.tour.abre(PASSOS, { nome: "maisa", aoEscolher: (v) => { try { localStorage.setItem(CHAVE, JSON.stringify(v)); } catch (e) {} } });
  }
  /* toda vez que ela entra no site (uma vez por visita), até responder Não */
  function talvez() {
    if (!ehEla() || ler() === "nunca" || !J.tour) return;
    try { if (sessionStorage.getItem(VISTO)) return; sessionStorage.setItem(VISTO, "1"); } catch (e) {}
    setTimeout(abre, 700); /* espera a página ser desenhada */
  }
  window.addEventListener("jarvis-perfil", (e) => { if (e.detail && String(e.detail.nome).toLocaleLowerCase("pt-BR") === NOME) { try { sessionStorage.removeItem(VISTO); } catch (x) {} talvez(); } });
  document.addEventListener("DOMContentLoaded", talvez);
  J.tutorialMaisa = { PASSOS, CHAVE, abre, resposta: ler, aberto: () => J.tour.aberto() };
})();
