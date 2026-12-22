/* nome: perguntas e respostas do modo Ultimate · o autor edita este arquivo
   COMO O JARVIS ENTENDE UMA PERGUNTA (sem IA: só palavras-chave)
   - O texto vira minúsculas, sem acento e sem pontuação ("Vai chover amanhã?" → "vai chover amanha").
   - Cada item de "perguntas" tem "palavras": uma lista de GRUPOS. A pergunta casa quando tem pelo menos uma
     palavra de CADA grupo, e nenhuma da lista "nao".
   - Palavra que termina em * casa com o começo: "chov*" serve para chove, chover, chovendo.
     Sem *, casa só a palavra inteira. Pode ser uma expressão: "guarda chuva", "onde parei".
   - Se mais de um item casar, ganha o que casou mais palavras; empate: o que vem primeiro na lista.
   - "faz" diz qual conta o site faz (lista no fim deste arquivo). Pergunta nova = item novo com um "faz" que exista.
   - Escreva as palavras SEM acento.
   COMO O JARVIS RESPONDE
   - Em "respostas", cada caso tem várias frases; o Jarvis sorteia uma (sem repetir a última).
   - Entre chaves vão os dados de verdade: {nome} (como ele te chama), {Nome} (com maiúscula) e os do caso.
     Frase que usa um dado que o caso não tem é pulada.
   - Nada aqui pode ser número inventado: os números vêm sempre das contas do site, da previsão da Open-Meteo ou do seu estudo.
   PERGUNTAS QUE ELE NÃO ENTENDEU ficam guardadas no painel "⚙ voz, clima e música" (as últimas 30), para você ver
   que palavra-chave falta ensinar. */
window.ULT_RESP = {
  perguntas: [
    /* clima (a previsão vai até 7 dias: "hoje", "amanhã", "depois de amanhã" ou o dia da semana) */
    { faz: "chuva", palavras: [["chov*", "chuva*", "guarda chuva", "guardachuva", "molhar", "tempestade*", "temporal", "garoa*", "garoar"]] },
    { faz: "clima", palavras: [["clima", "temperatura*", "graus", "grau", "calor", "frio", "quente", "gelad*", "previsao", "maxima", "minima", "esquent*", "esfri*", "casaco", "blusa", "agasalho", "tempo la fora", "como esta o tempo", "como vai estar o tempo", "como vai ser o tempo", "como vai ficar o tempo", "como fica o tempo", "o tempo amanha", "o tempo hoje", "que tempo", "tempo vai fazer", "tempo vai estar", "o tempo vai", "tempo esta", "tempo amanha", "faz sol", "vai fazer sol", "sol"]] },
    { faz: "data", palavras: [["que dia", "dia e hoje", "dia de hoje", "data", "dia da semana", "dia vai ser", "dia sera", "que dia e amanha", "que dia cai"]] },
    /* estudo (sempre com os dados do seu estudo; dá para dizer a matéria: "o que estudar em física") */
    { faz: "maisErrou", palavras: [["mais errei", "errei mais", "mais erro", "mais erros", "mais erro*", "pior tema", "tema mais dificil", "mais dificil", "ponto fraco", "pontos fracos", "onde eu erro", "onde erro"]] },
    { faz: "recomenda", palavras: [["recomend*", "sugere", "sugir*", "sugest*", "indica", "indicaria", "aconselh*", "o que eu estudo", "o que estudar", "o que estudo", "o que eu devo estudar", "o que devo estudar", "o que posso estudar", "o que eu posso estudar", "o que vou estudar", "o que eu vou estudar", "qual materia", "que materia", "por onde comec*", "o que eu faco agora", "o que faco agora", "o que fazer agora", "estudar agora", "estudo agora", "estudar hoje", "estudo hoje", "devo estudar", "vale a pena estudar", "o que revisar", "o que eu reviso", "revisar agora"]] },
    { faz: "continuar", palavras: [["onde parei", "onde eu parei", "onde que eu parei", "continuar", "continua", "ultimo tema", "tema que eu estava", "tema que estava", "o que eu estava estudando", "o que estava estudando", "de onde parei"]] },
    { faz: "acerto", palavras: [["acerto*", "acertei", "porcentagem", "percentual", "aproveitamento", "media de acerto", "quanto eu acerto", "quanto acerto"]] },
    { faz: "erros", palavras: [["erro", "erros", "errei", "errand*", "errad*"]] },
    { faz: "faltam", palavras: [["falta*"], ["tema*", "terminar", "acabar", "completar"]] },
    { faz: "progresso", palavras: [["quantos temas", "temas eu fiz", "temas fiz", "temas feitos", "temas terminei", "meu progresso", "progresso", "como estou indo", "como eu estou indo", "to indo bem", "estou indo bem"]] },
    { faz: "dias", palavras: [["quantos dias", "dias que eu estudei", "dias que estudei", "dias estudados", "estudei hoje", "quanto tempo", "quantos minutos", "quantas horas eu estudei", "tempo de estudo", "quanto eu estudei", "quanto estudei", "estudei", "modo foco"]] },
    /* conversa */
    { faz: "quem", palavras: [["quem e voce", "quem voce e", "voce e uma ia", "voce e ia", "voce e um robo", "inteligencia artificial", "o que voce e", "voce e de verdade", "voce pensa", "chatgpt", "voce e o chatgpt"]] },
    { faz: "comoVai", palavras: [["como voce esta", "como vai voce", "tudo bem com voce", "tudo bem", "como vai", "beleza", "suave", "como estao os sistemas", "status"]], nao: ["tempo", "clima"] }
  ],
  respostas: {
    /* chuva: {quando} = hoje, amanhã, depois de amanhã, no sábado…; {agoraFrase} só existe hoje */
    "chuva.alta": ["A chance de chuva {quando} em {cidade} é de {chuva}%.{agoraFrase} Melhor levar guarda-chuva.", "{Nome}, {quando} tem {chuva}% de chance de chuva em {cidade}. Leve guarda-chuva.", "Previsão para {cidade}: {chuva}% de chance de chuva {quando}. Eu levaria guarda-chuva, {nome}."],
    "chuva.media": ["A chance de chuva {quando} em {cidade} é de {chuva}%.{agoraFrase}", "{Nome}, {quando} a chance de chuva em {cidade} é de {chuva}%. Pode ser bom levar guarda-chuva.", "Em {cidade}, {chuva}% de chance de chuva {quando}."],
    "chuva.baixa": ["A chance de chuva {quando} em {cidade} é de {chuva}%.{agoraFrase}", "{Nome}, {quando} a chance de chuva em {cidade} é só de {chuva}%.", "Pouca chance de chuva {quando} em {cidade}: {chuva}%."],
    "clima.hoje": ["Agora faz {agora} em {cidade}, com máxima de {max} e mínima de {min}{chuvaFrase}.", "{Nome}, agora faz {agora} em {cidade}. Hoje a máxima é de {max} e a mínima de {min}{chuvaFrase}.", "Em {cidade}: {agora} agora, máxima de {max} e mínima de {min} hoje{chuvaFrase}."],
    "clima.dia": ["{Nome}, {quando} a máxima será de {max} e a mínima de {min} em {cidade}{chuvaFrase}.", "Previsão para {quando} em {cidade}: máxima de {max} e mínima de {min}{chuvaFrase}.", "{Quando}, {nome}, {cidade} deve ter máxima de {max} e mínima de {min}{chuvaFrase}."],
    "clima.sem": ["Não tenho o clima agora. Escolha uma cidade no painel de configurações.", "{Nome}, o clima não veio agora. Confira a cidade no painel de configurações."],
    "clima.semDia": ["Não tenho a previsão de {quando} ainda, {nome}. A previsão que eu recebo vai só até {ultimo}.", "A previsão de {quando} ainda não chegou para mim. Ela vai até {ultimo}."],
    /* data */
    "data.hoje": ["Hoje é {data}.", "{Nome}, hoje é {data}."],
    "data.dia": ["{Quando} será {data}.", "{Nome}, {quando} será {data}."],
    /* estudo */
    "recomenda.certeza": ["Pela regra do site, primeiro os erros que você marcou com certeza: {qtd}{ondeMats}. Comece por {tema}, em {mat}.", "{Nome}, eu recomendo começar pelos erros com ●, que são os mais graves: {qtd}{ondeMats}. O primeiro é {tema}, em {mat}.", "Primeiro os erros com certeza ●, {nome}: {qtd}{ondeMats}. Comece por {tema}, de {mat}."],
    "recomenda.maisErros": ["Sem erro com ● pendente. Onde você mais errou foi em {tema}, de {mat}: {qtd}. Recomendo revisar esse tema.", "{Nome}, não há erro com ● pendente. Eu revisaria {tema}, de {mat}: foi onde você mais errou, {qtd}.", "Recomendo {tema}, de {mat}, {nome}. É o tema com mais erros seus: {qtd}."],
    "recomenda.continuar": ["Ainda não há erros registrados. Continue de onde parou: {tema}, em {mat}.", "{Nome}, eu recomendo continuar de onde você parou: {tema}, em {mat}.", "Sem erros registrados ainda. Siga em {tema}, de {mat}, {nome}."],
    "recomenda.menos": ["Ainda não tenho erros nem temas seus para comparar. Comece por {mat}: é onde você tem menos temas feitos ({feitos}).", "{Nome}, eu começaria por {mat}: é onde você tem menos temas feitos, {feitos}."],
    "recomenda.nada": ["Ainda não tenho dados do seu estudo para recomendar algo."],
    "continuar": ["Você parou em {tema}, de {mat}.", "{Nome}, o último tema que você abriu foi {tema}, de {mat}.", "Você estava em {tema}, de {mat}. Quer continuar?"],
    "continuar.nada": ["Não achei nenhum tema aberto por você ainda."],
    "erros": ["Na primeira tentativa: {acertos} e {erros}{certezaFrase}.", "{Nome}, na primeira tentativa você tem {acertos} e {erros}{certezaFrase}."],
    "erros.nada": ["Ainda não há exercícios respondidos para contar."],
    "maisErrou": ["Onde você mais errou foi em {tema}, de {mat}: {qtd}.", "{Nome}, o tema com mais erros seus é {tema}, de {mat}, com {qtd}."],
    "maisErrou.nada": ["Ainda não tenho erros seus registrados, {nome}.", "Nenhum erro registrado ainda."],
    "acerto": ["Na primeira tentativa você acertou {pct}%: {certo} de {total}.", "{Nome}, seu acerto na primeira tentativa é de {pct}%, {certo} de {total}."],
    "acerto.nada": ["Ainda não há exercícios respondidos para contar."],
    "faltam": ["Em {mat} você marcou {feitos} de {total} temas; faltam {faltam}.", "{Nome}, faltam {faltam} temas em {mat}: você marcou {feitos} de {total}."],
    "faltam.todas": ["Você marcou {feitos} de {total} temas nas matérias que abre; faltam {faltam}.", "{Nome}, no total faltam {faltam} temas: você marcou {feitos} de {total}."],
    "progresso": ["Você marcou {temas}{destaque}.", "{Nome}, até agora você marcou {temas}{destaque}."],
    "dias": ["Hoje: {foco} no modo foco e {abertos}. No total, {dias} no calendário.", "{Nome}, hoje foram {foco} no modo foco e {abertos}. No calendário, {dias}."],
    "quem": ["Sou o Jarvis do seu site. Não sou uma inteligência artificial de conversa: respondo com os dados do site, do seu estudo e do clima, e procuro nos temas. O que eu não sei, eu digo.", "Sou o Jarvis, {nome}. Não sou uma IA de conversa: entendo palavras-chave e respondo com os seus dados de verdade."],
    "comoVai": ["Todos os sistemas funcionando, {nome}.", "Tudo pronto por aqui, {nome}. E você?", "Sistemas em ordem, {nome}. Em que posso ajudar?"],
    "naoEntendi": ["Não entendi \"{texto}\". Diga ajuda para ver os comandos."]
  }
};
/* "faz" que existem: chuva, clima, data, recomenda, continuar, erros, maisErrou, acerto, faltam, progresso, dias, quem, comoVai */
