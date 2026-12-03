/* Matemática DM05 · Princípio da casa dos pombos (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por força bruta (python3 tools/matematica/confere-olim.py):
   P1: 4 cores, um par: 5. P2: 4 cores, três iguais: 9. P4: 400 alunos e 12 meses: teto de 400/12 = 34. P5: de 1 a 20, soma 21: maior conjunto sem o par tem 10; resposta 11 (todos os 2^20 subconjuntos).
   P6: cinco pontos no quadrado de lado 2: os 4 cantos e o centro ficam a pelo menos raiz de 2 uns dos outros (não dá para garantir menos). P7: restos por 9: 10. P9: de 1 a 100 sem diferença 10: no máximo 50; resposta 51.
   P10: com 51 números de 1 a 100, o maior conjunto sem consecutivos, sem soma 101 e sem diferença 50 tem 50; de 50 a 100 são 51 números sem dois de soma 100.
   P11: com 5 pessoas existe festa sem trio (pentágono); com 6, as 2^15 festas têm todas um trio: 6. P14: reis no 8 × 8: 16 (programação dinâmica por linhas). P15: 8 classes de paridade em três coordenadas: 9.
   P16: todos os 77 520 conjuntos de 7 números de 1 a 20 têm dois subconjuntos de mesma soma. Chefão: as 120 ordens de 5 números têm todas 3 em ordem; com 10, amostra de 20 000 ordens; o exemplo de 9 números não tem 4 em ordem.
   Laboratórios (tests/ol/DM05.js): a soma das casas é o número de pombos, espalhando o máximo a casa mais cheia é o teto de n/k e ao acaso nunca fica abaixo; nos restos, cada número está na casa do seu resto e com mais números que casas sempre há um par de diferença múltipla de m. */
F.registrar("matematica/DM05", {
  retoma: ["RLM01", "DM01", "DM04"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("DM05", F);
    const L = (ls, o) => O.linhas(ls, D, o);
    const blocos = (n, leg) => O.tab(n, n, D, { c: n > 4 ? 24 : 56, cor: (i, j) => ((Math.floor(i / 2) + Math.floor(j / 2)) % 2 ? "var(--card2)" : "transparent"), leg });

    const exemplos = F.exemplo({ titulo: "Três usos do princípio, passo a passo", casos: [
      { nome: "Meias no escuro", gerar: () => ({
        enun: R`<p>Uma gaveta tem meias pretas, brancas e cinza, muitas de cada cor. No escuro, quantas meias é preciso tirar, no mínimo, para ter <b>certeza</b> de conseguir duas da mesma cor?</p>`,
        fig: L(["casas: preta, branca, cinza (3 casas)", "pombos: as meias tiradas", "pior caso com 3 meias: uma de cada cor"], { tit: "quem é quem" }),
        passos: [R`<p>(i) <b>Casas e pombos.</b> As casas são as $3$ cores; os pombos são as meias tiradas.</p>`,
          R`<p>(ii) <b>Pior caso.</b> Com $3$ meias pode sair uma de cada cor: $3$ meias <b>não</b> garantem.</p>`,
          R`<p>(iii) <b>Uma a mais.</b> Com $4$ meias em $3$ cores, alguma cor recebe pelo menos $2$ meias: se cada cor tivesse no máximo uma, seriam no máximo $3$ meias.</p>`,
          R`<p>(iv) <b>As duas metades da resposta.</b> "$4$ bastam" (passo iii) e "$3$ não bastam" (passo ii). Sem o passo ii, a resposta "mínimo" não está provada.</p>`],
        resp: R`$4$ meias.` }) },
      { nome: "Diferença múltipla de 5", gerar: () => ({
        enun: R`<p>Prove que, entre quaisquer $6$ números inteiros, há dois cuja diferença é múltipla de $5$.</p>`,
        fig: M.tabela(["resto por 5", "exemplo: 12, 30, 7, 44, 21, 58"], [[0, "30"], [1, "21"], [2, "12, 7"], [3, "58"], [4, "44"]], D, { w: 150 }),
        passos: [R`<p>(i) <b>Teste com números.</b> Em $12, 30, 7, 44, 21, 58$: os restos por $5$ são $2, 0, 2, 4, 1, 3$. O $12$ e o $7$ têm o mesmo resto, e $12 - 7 = 5$.</p>`,
          R`<p>(ii) <b>Casas:</b> os $5$ restos possíveis ($0, 1, 2, 3, 4$). <b>Pombos:</b> os $6$ números.</p>`,
          R`<p>(iii) <b>Princípio:</b> $6$ pombos em $5$ casas: dois números, $a$ e $b$, deixam o mesmo resto $r$.</p>`,
          R`<p>(iv) <b>Conclusão:</b> $a = 5q + r$ e $b = 5s + r$, logo $a - b = 5(q - s)$, múltiplo de $5$.</p>`],
        resp: R`dois dos seis números têm o mesmo resto por $5$; a diferença deles é múltipla de $5$. $\blacksquare$` }) },
      { nome: "Pelo menos três com a mesma nota", gerar: () => ({
        enun: R`<p>Uma prova vale de $0$ a $10$, só notas inteiras. Numa turma de $25$ alunos, quantos alunos, <b>com certeza</b>, tiraram a mesma nota? E com quantos alunos se garantiriam $4$ com a mesma nota?</p>`,
        fig: M.tabela(["alunos", "casas", "garantido"], [[25, 11, "?"], ["?", 11, 4]], D, { w: 100 }),
        passos: [R`<p>(i) <b>Casas:</b> as notas de $0$ a $10$ são $11$ casas (cuidado: não são $10$).</p>`,
          R`<p>(ii) <b>Se cada nota tivesse no máximo $2$ alunos,</b> seriam no máximo $11 \cdot 2 = 22$ alunos. Como são $25$, alguma nota tem pelo menos $3$.</p>`,
          R`<p>(iii) <b>Dá para garantir $4$?</b> Não: $3$ alunos em cada uma de sete notas e um aluno em cada uma das outras quatro somam $21 + 4 = 25$, sem nenhuma nota com $4$.</p>`,
          R`<p>(iv) <b>Para garantir $4$:</b> o pior caso é $3$ em cada nota, $33$ alunos. Com $34$, alguma nota tem $4$.</p>`],
        resp: R`com $25$ alunos garantem-se $3$ (o teto de $25/11$); para garantir $4$ são precisos $11 \cdot 3 + 1 = 34$ alunos.` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Uma caixa tem bolinhas de $4$ cores, muitas de cada. De olhos fechados, quantas bolinhas é preciso tirar, no mínimo, para ter certeza de conseguir duas da mesma cor?</p>`,
        fig: L(["4 cores", "bolinhas tiradas: ?", "quero: 2 da mesma cor"]), num: 5,
        d1: `Qual é o pior caso possível com poucas bolinhas?`, d2: `Com 4 bolinhas pode sair uma de cada cor. E com uma a mais?`,
        resp: `5.`, sol: R`<p>Com $4$ bolinhas pode sair uma de cada cor (não garante). Com $5$ bolinhas em $4$ cores, alguma cor tem pelo menos duas. O mínimo é $5$.</p>` }),
      P(2, "Físico", { enun: R`<p>Na mesma caixa de $4$ cores, quantas bolinhas é preciso tirar, no mínimo, para ter certeza de conseguir <b>três</b> da mesma cor?</p>`,
        fig: L(["4 cores", "bolinhas tiradas: ?", "quero: 3 da mesma cor"]), num: 9,
        d1: `Pior caso: o maior número de bolinhas sem que nenhuma cor chegue a três.`, d2: R`Duas de cada cor: $4 \cdot 2 = 8$ bolinhas sem três iguais.`,
        resp: `9.`, sol: R`<p>O pior caso são duas de cada cor: $8$ bolinhas sem três iguais. A nona bolinha cai numa cor que já tem duas. O mínimo é $4 \cdot 2 + 1 = 9$.</p>` }),
      P(3, "Físico", { enun: R`<p>Numa sala há $8$ pessoas. Qual afirmação é <b>garantida</b>, sem saber mais nada sobre elas?</p>`,
        fig: L(["8 pessoas", "7 dias da semana"]),
        alts: [`Duas nasceram numa segunda-feira.`, `Há alguém nascido em cada dia da semana.`, `Duas nasceram no mesmo dia da semana.`, `Três nasceram no mesmo dia da semana.`, `Nenhuma das anteriores é garantida.`], certa: "C",
        d1: `Quais são as casas? Quantas são?`, d2: `O princípio garante que alguma casa repete, mas não diz qual.`,
        resp: `C.`, sol: R`<p>São $8$ pessoas e $7$ dias da semana: duas nasceram no mesmo dia da semana. Não se sabe <b>qual</b> dia (A falha: todas podem ter nascido num domingo), não se garante que todos os dias apareçam (B falha pelo mesmo exemplo) nem três no mesmo dia (duas no domingo e uma em cada outro dia).</p>` }),
      P(4, "Físico", { enun: R`<p>Uma escola tem $400$ alunos. Qual é o maior número $k$ para o qual se pode afirmar, com certeza, que pelo menos $k$ alunos fazem aniversário no mesmo mês?</p>`,
        fig: L(["400 alunos", "12 meses", "400 = 12 · 33 + 4"]), num: 34,
        d1: `Se cada mês tivesse no máximo 33 aniversariantes, quantos alunos haveria no máximo?`, d2: R`$12 \cdot 33 = 396 \lt 400$. E dá para ter no máximo $34$ por mês?`,
        resp: `34.`, sol: R`<p>Com no máximo $33$ por mês haveria no máximo $396$ alunos; logo algum mês tem pelo menos $34$. E não se garante $35$: quatro meses com $34$ e oito com $33$ somam $136 + 264 = 400$. Resposta: o teto de $400/12$, que é $34$.</p>` }),
      P(5, "Físico", { enun: R`<p>Quantos números é preciso escolher, no mínimo, entre $1, 2, \dots, 20$ para ter certeza de que dois dos escolhidos somam $21$?</p>`,
        fig: L(["1 + 20 = 21", "2 + 19 = 21", "3 + 18 = 21", "…"]), num: 11,
        d1: `As casas não são os números: são os pares que somam 21.`, d2: R`Há $10$ pares: $\{1, 20\}, \{2, 19\}, \dots, \{10, 11\}$. Quantos números posso pegar sem repetir par?`,
        resp: `11.`, sol: R`<p>Os $20$ números formam $10$ pares de soma $21$. Pegando um de cada par (por exemplo $1, 2, \dots, 10$), tenho $10$ números sem soma $21$. Com $11$ números em $10$ pares, dois caem no mesmo par e somam $21$. O mínimo é $11$.</p>` }),
      P(6, "Físico", { enun: R`<p>(Clássico.) Marcam-se $5$ pontos num quadrado de lado $2$ (dentro ou na borda). Qual é o menor $d$ para o qual se garante que dois dos pontos estão a distância no máximo $d$?</p>`,
        fig: O.tab(1, 1, D, { c: 110, leg: "quadrado de lado 2" }),
        alts: [R`$1$`, R`$\sqrt{2}$`, R`$\sqrt{3}$`, R`$2$`, R`$2\sqrt{2}$`], certa: "B",
        d1: `Corte o quadrado em quatro casas iguais.`, d2: R`Em quatro quadradinhos de lado $1$, dois dos cinco pontos caem no mesmo. Qual é a maior distância dentro de um quadradinho? E procure cinco pontos que não deixem melhorar.`,
        resp: `B.`, sol: R`<p>Corte em quatro quadradinhos de lado $1$ (um ponto na divisa vai para qualquer um dos vizinhos). Dos $5$ pontos, dois ficam no mesmo quadradinho, e a maior distância ali é a diagonal, $\sqrt{2}$. Não dá para garantir menos: os quatro cantos e o centro ficam a pelo menos $\sqrt{2}$ uns dos outros.</p>` }),
      P(7, "Físico", { enun: R`<p>Qual é o menor $n$ tal que, entre quaisquer $n$ inteiros, há dois cuja diferença é múltipla de $9$?</p>`,
        fig: L(["restos por 9: 0, 1, 2, …, 8", "n inteiros quaisquer"]), num: 10,
        d1: `Dois números com o mesmo resto por 9 têm diferença múltipla de 9.`, d2: `São 9 restos. E 9 números podem ter restos todos diferentes (por exemplo, 1, 2, …, 9).`,
        resp: `10.`, sol: R`<p>Os números $1, 2, \dots, 9$ têm restos diferentes e nenhuma diferença múltipla de $9$: nove não bastam. Com $10$ números e $9$ restos, dois têm o mesmo resto, e a diferença deles é múltipla de $9$.</p>` }),
      P(8, "Físico", { enun: R`<p>(Clássico.) Numa festa com $n \ge 2$ pessoas, algumas se cumprimentaram com um aperto de mão. Prove que há duas pessoas que apertaram o <b>mesmo número</b> de mãos.</p>`,
        fig: O.grafo(O.roda(5, (k) => [2, 3, 1, 2, 2][k]), [[0, 1], [0, 3], [1, 2], [1, 4], [3, 4]], D, { h: 190, r: 13, leg: "uma festa de 5: os números se repetem" }),
        d1: `Os números possíveis vão de 0 a n − 1: são n valores para n pessoas. Falta eliminar um valor.`, d2: `Podem existir na mesma festa alguém com 0 apertos e alguém com n − 1?`,
        resp: `demonstração abaixo.`, sol: R`<p>Cada pessoa apertou entre $0$ e $n - 1$ mãos. Se alguém apertou $n - 1$ (todas as outras), ninguém apertou $0$; então os valores $0$ e $n - 1$ não aparecem juntos. Sobram no máximo $n - 1$ valores possíveis para $n$ pessoas: duas têm o mesmo valor. $\blacksquare$</p>` }),
      P(9, "Físico", { enun: R`<p>Quantos números é preciso escolher, no mínimo, entre $1, 2, \dots, 100$ para ter certeza de que dois deles diferem em <b>exatamente</b> $10$?</p>`,
        fig: L(["1 — 11", "2 — 12", "…", "10 — 20", "21 — 31", "…"], { tit: "pares de diferença 10" }), num: 51,
        d1: `Monte pares de números que diferem em 10, de modo que cada número de 1 a 100 fique em exatamente um par.`, d2: R`Blocos de vinte: em $1$ a $20$ os pares são $\{1, 11\}, \dots, \{10, 20\}$; repita em $21$ a $40$ etc. São $50$ pares.`,
        resp: `51.`, sol: R`<p>Divida $1$ a $100$ em cinco blocos de vinte; em cada bloco, forme os $10$ pares $\{a, a + 10\}$. São $50$ pares que cobrem tudo. Com $51$ números, dois caem no mesmo par e diferem em $10$. E $50$ não bastam: $1$ a $10$, $21$ a $30$, $41$ a $50$, $61$ a $70$, $81$ a $90$ são $50$ números sem diferença $10$.</p>` }),
      P(10, "Físico", { enun: R`<p>Escolhem-se $51$ números diferentes entre $1, 2, \dots, 100$. Qual das afirmações <b>não</b> é garantida?</p>`,
        fig: L(["51 números escolhidos", "100 números disponíveis"]),
        alts: [`Há dois números consecutivos.`, `Há dois números sem divisor comum maior que 1.`, `Há dois números cuja soma é 101.`, `Há dois números cuja diferença é 50.`, `Há dois números cuja soma é 100.`], certa: "E",
        d1: `Para cada afirmação, tente dividir os 100 números em 50 casas adequadas.`, d2: `Teste a escolha 50, 51, 52, …, 100.`,
        resp: `E.`, sol: R`<p>A: casas $\{1, 2\}, \{3, 4\}, \dots, \{99, 100\}$ ($50$ casas). B: dois consecutivos não têm divisor comum maior que $1$ (um divisor comum dividiria a diferença, $1$). C: casas $\{k, 101 - k\}$. D: casas $\{k, k + 50\}$. Em todas, $51$ números em $50$ casas forçam o par. Já E falha: em $50, 51, \dots, 100$ (são $51$ números) a menor soma de dois diferentes é $50 + 51 = 101$.</p>` }),
      P(11, "Máximo", { enun: R`<p>(Clássico.) Numa reunião, cada duas pessoas ou se conhecem ou não se conhecem. Qual é o menor número de pessoas que garante a existência de um <b>trio</b> em que todos se conhecem ou de um trio em que ninguém se conhece?</p>`,
        fig: O.grafo(O.roda(5, (k) => "ABCDE"[k]), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], D, { h: 190, r: 13, leg: "5 pessoas: ligadas = se conhecem" }), num: 6,
        d1: `A figura mostra que 5 não bastam (confira: não há trio todo ligado nem trio todo desligado). Com 6, fixe uma pessoa e olhe as outras 5.`, d2: `Das 5 outras, a pessoa fixada conhece pelo menos 3 ou desconhece pelo menos 3 (pombos em duas casas). Olhe para essas 3.`,
        resp: `6.`, sol: R`<p>Cinco não bastam: na roda da figura, cada um conhece só os dois vizinhos; não há trio de conhecidos (seriam três vizinhos dois a dois) nem trio de desconhecidos. Com seis: fixe $X$. As outras $5$ se dividem em "conhece $X$" e "não conhece $X$"; uma das casas tem pelo menos $3$. Digamos que $X$ conhece $A, B, C$. Se dois deles se conhecem, formam com $X$ um trio de conhecidos; se não, $A, B, C$ é um trio de desconhecidos. O outro caso é igual, trocando os papéis.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Escolhem-se $n + 1$ números entre $1, 2, \dots, 2n$. Prove que um dos escolhidos <b>divide</b> outro.</p>`,
        fig: M.tabela(["parte ímpar", "números até 10"], [[1, "1, 2, 4, 8"], [3, "3, 6"], [5, "5, 10"], [7, "7"], [9, "9"]], D, { w: 130 }),
        d1: R`Caso pequeno, $n = 5$: a tabela separa $1$ a $10$ pela "parte ímpar" (o que sobra depois de dividir por $2$ até não dar mais). Quantas linhas há?`, d2: R`Todo número é $2^{a} \cdot m$ com $m$ ímpar. De $1$ a $2n$ há só $n$ ímpares. Dois números com o mesmo $m$: o que acontece?`,
        resp: `demonstração abaixo.`, sol: R`<p>Escreva cada número como $2^{a} \cdot m$, com $m$ ímpar. O ímpar $m$ é um dos $n$ ímpares entre $1$ e $2n$: são $n$ casas. Com $n + 1$ números, dois têm o mesmo $m$: são $2^{a} m$ e $2^{b} m$ com $a \lt b$, e o primeiro divide o segundo. $\blacksquare$ (Com $n$ números não vale: $n + 1, n + 2, \dots, 2n$.)</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) Prove que em qualquer fila de $n$ números inteiros existe um trecho de termos <b>vizinhos</b> (um ou mais) cuja soma é múltipla de $n$.</p>`,
        fig: M.tabela(["fila (n = 5)", "somas do começo", "resto por 5"], [[3, 3, 3], [4, 7, 2], [6, 13, 3], [2, 15, 0], [9, 24, 4]], D, { w: 110 }),
        d1: `Olhe as somas parciais desde o começo: s₁, s₂, …, sₙ. Na tabela, uma delas já é múltipla de 5. E se nenhuma fosse?`, d2: `Se nenhuma soma parcial é múltipla de n, os n restos estão entre 1 e n − 1: duas somas parciais têm o mesmo resto. Subtraia uma da outra.`,
        resp: `demonstração abaixo.`, sol: R`<p>Sejam $s_k = a_1 + \dots + a_k$, para $k = 1, \dots, n$. Se algum $s_k$ é múltiplo de $n$, o trecho do começo até $a_k$ serve. Se nenhum é, os $n$ restos de $s_1, \dots, s_n$ por $n$ estão entre $1$ e $n - 1$ ($n - 1$ casas): há $i \lt j$ com $s_i$ e $s_j$ de mesmo resto. Então $s_j - s_i = a_{i+1} + \dots + a_j$ é múltiplo de $n$. $\blacksquare$ (Na tabela, $s_1$ e $s_3$ têm resto $3$: o trecho $4, 6$ soma $10$.)</p>` }),
      P(14, "Máximo", { enun: R`<p>Qual é o maior número de reis que se podem colocar num tabuleiro $8 \times 8$ sem que dois se ataquem? (Um rei ataca as casas vizinhas, inclusive na diagonal.)</p>`,
        fig: O.tab(8, 8, D, { c: 24, xadrez: true }), num: 16,
        d1: `Corte o tabuleiro em blocos onde só cabe um rei.`, d2: R`Em cada bloco $2 \times 2$ cabe no máximo um rei, e o tabuleiro tem $16$ blocos. Falta mostrar uma posição com $16$.`,
        resp: `16.`, sol: R`<p>Divida o tabuleiro em $16$ blocos $2 \times 2$. Dois reis no mesmo bloco se atacam; se houvesse $17$ reis, dois cairiam no mesmo bloco. Logo são no máximo $16$. E $16$ é possível: um rei no canto superior esquerdo de cada bloco (linhas e colunas ímpares).</p>${blocos(8, "16 blocos 2 × 2: no máximo um rei em cada")}` }),
      P(15, "Máximo", { enun: R`<p>(Clássico.) Um ponto do espaço é <b>inteiro</b> se as suas três coordenadas são inteiras. Qual é o menor $n$ tal que, entre quaisquer $n$ pontos inteiros, há dois cujo <b>ponto médio</b> também é inteiro?</p>`,
        fig: L(["(2, 5, 8) e (4, 1, 0): médio (3, 3, 4)", "(2, 5, 8) e (3, 1, 0): médio (2,5; 3; 4)"], { tit: "ponto médio" }), num: 9,
        d1: `O ponto médio é inteiro quando as coordenadas correspondentes têm a mesma paridade.`, d2: `Classifique cada ponto por (par ou ímpar, par ou ímpar, par ou ímpar). Quantas classes existem?`,
        resp: `9.`, sol: R`<p>O ponto médio de dois pontos é inteiro exatamente quando, em cada coordenada, os dois números têm a mesma paridade. Há $2 \cdot 2 \cdot 2 = 8$ classes de paridade. Com $9$ pontos, dois ficam na mesma classe. Oito não bastam: os pontos $(a, b, c)$ com $a, b, c \in \{0, 1\}$ ficam um em cada classe.</p>` }),
      P(16, "Máximo", { enun: R`<p>Escolhem-se $7$ números diferentes entre $1, 2, \dots, 20$. Prove que existem dois grupos <b>sem número em comum</b>, formados com os escolhidos, que têm a <b>mesma soma</b>.</p>`,
        fig: L(["exemplo: 3, 5, 8, 11, 14, 17, 20", "3 + 5 = 8", "3 + 11 = 14 … e outros"], { tit: "um caso" }),
        d1: `Pombos: os grupos não vazios formados com os 7 números. Casas: as somas possíveis. Conte os dois.`, d2: R`São $2^{7} - 1 = 127$ grupos. A maior soma é $20 + 19 + \dots + 14 = 119$. Depois de achar dois grupos de mesma soma, tire deles os números repetidos.`,
        resp: `demonstração abaixo.`, sol: R`<p>Com $7$ números formam-se $2^{7} - 1 = 127$ grupos não vazios. A soma de um grupo é no mínimo $1$ e no máximo $20 + 19 + 18 + 17 + 16 + 15 + 14 = 119$: no máximo $119$ valores. Como $127 \gt 119$, dois grupos diferentes têm a mesma soma. Retire dos dois os números que eles têm em comum: as somas continuam iguais, os grupos ficam sem número em comum, e nenhum fica vazio (se um ficasse vazio, o outro teria soma $0$ sendo não vazio, o que é impossível; e os dois não ficam vazios juntos porque eram diferentes). $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Ordem escondida em qualquer fila",
      enun: R`<p>(Clássico.) Numa fila de números todos diferentes, uma <b>escolha em ordem</b> é um grupo de termos (não precisam ser vizinhos) que, lidos da esquerda para a direita, estão sempre crescendo ou sempre decrescendo.</p><p>(a) Prove que toda fila de $10$ números diferentes tem uma escolha crescente de $4$ termos ou uma escolha decrescente de $4$ termos.</p><p>(b) Mostre uma fila de $9$ números em que isso falha.</p>`,
      fig: L(["fila: 4, 9, 1, 7, 10, 3, 8, 2, 6, 5", "crescente: 4, 7, 8 … dá para 4?", "decrescente: 9, 7, 3, 2"], { tit: "um exemplo com 10" }),
      dicas: [`Para cada termo, anote dois números: c = tamanho da maior escolha crescente que TERMINA nele; d = o mesmo para decrescente. Dois termos diferentes podem ter o mesmo par (c, d)?`, R`Se $x$ vem antes de $y$ e $x \lt y$, então $c(y) \gt c(x)$; se $x \gt y$, então $d(y) \gt d(x)$. Logo os pares são todos diferentes. Se nenhum $c$ e nenhum $d$ chega a $4$, quantos pares existem?`],
      sol: R`<p>(a) Para cada termo $t$, sejam $c(t)$ e $d(t)$ os tamanhos das maiores escolhas crescente e decrescente que terminam em $t$. Se $x$ vem antes de $y$: quando $x \lt y$, toda escolha crescente que termina em $x$ pode ser esticada até $y$, logo $c(y) \ge c(x) + 1$; quando $x \gt y$, $d(y) \ge d(x) + 1$. Então termos diferentes têm pares $(c, d)$ diferentes. Se não houvesse escolha de $4$ termos em ordem, todo par teria $c, d \in \{1, 2, 3\}$: só $9$ pares para $10$ termos, absurdo. $\blacksquare$</p><p>(b) $3, 2, 1, 6, 5, 4, 9, 8, 7$: uma escolha crescente pega no máximo um termo de cada bloco ($3$ termos); uma decrescente fica dentro de um bloco ($3$ termos).</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · técnicas de demonstração</div><div class="q">Numa cidade de um milhão de habitantes, existem duas pessoas com exatamente o mesmo número de fios de cabelo?</div><p>Ninguém contou, e nem precisa. Suponha só que nenhuma cabeça tem mais de 500 mil fios (o valor exato não importa, desde que seja menor que o número de habitantes): se cada número de fios fosse uma casa, faltariam casas. É o princípio mais simples da matemática de olimpíada, e um dos que mais resolvem problema: ele prova que algo <b>existe</b> sem dizer onde está.</p></div>${F.chute({ q: "Num grupo de 30 pessoas, quantas, com certeza, fazem aniversário no mesmo mês?", ops: ["Nenhuma: depende do grupo.", "Pelo menos 2.", "Pelo menos 3.", "Exatamente 3."], certa: 2, exp: "Se cada mês tivesse no máximo 2 pessoas, seriam no máximo 24. Com 30, algum mês tem pelo menos 3. \"Exatamente 3\" não se garante: todas podem ter nascido em maio." })}`),
      F.secao("laboratorio", "Laboratório: pombos e casas", R`<p>Escolha quantos pombos e quantas casas. Tente, espalhando o máximo possível, deixar a casa mais cheia abaixo da linha tracejada.</p><div id="lab-pombos"></div>`),
      F.secao("ideia", "O princípio", R`<p>Você já viu a ideia em ${F.ret("matematica/RLM01")}. Aqui ela vira ferramenta de demonstração.</p>
        ${F.demo("Com números primeiro: n = 3, 4, 5", R`<p>$4$ pombos em $3$ casas: as distribuições mais parelhas são $2 + 1 + 1$; alguma casa tem $2$. $5$ pombos em $4$ casas: $2 + 1 + 1 + 1$. $6$ pombos em $5$ casas: $2 + 1 + 1 + 1 + 1$. Nunca se escapa: para todas as casas terem no máximo $1$, os pombos seriam no máximo tantos quantas as casas.</p>`)}
        ${F.caixa("ideia", R`<p>Se $n + 1$ pombos (ou mais) entram em $n$ casas, então alguma casa recebe <b>pelo menos dois</b> pombos.</p>`, "Enunciado")}
        ${F.demo("Em geral", R`<p>Por absurdo (${F.ret("matematica/DM01")}): se toda casa tivesse no máximo $1$ pombo, o total seria no máximo $n$. Mas são $n + 1$. $\blacksquare$</p>`)}
        ${F.caixa("fisico", R`<p>A demonstração é uma linha. A dificuldade nunca é o princípio: é <b>escolher as casas</b>. Diante de um problema de "prove que existem dois…", pergunte: quem são os pombos? Que casas fariam dois pombos na mesma casa terem a propriedade pedida?</p>`, "Pense como matemático")}
        ${F.caixa("pegadinha", R`<p><b>O princípio não diz qual casa.</b> Entre $8$ pessoas, duas nasceram no mesmo dia da semana, mas não se sabe em qual dia.</p><p><b>"Pelo menos" não é "exatamente".</b> Podem estar todos na mesma casa.</p><p><b>Certeza não é probabilidade.</b> "É quase certo" não serve: a pergunta "quantos garantem" exige pensar no <b>pior caso</b>.</p>`, "Pegadinha")}`),
      F.secao("geral", "A versão geral: o teto", R`${F.demo("Com números primeiro", R`<p>$14$ pombos em $4$ casas. Se toda casa tivesse no máximo $3$, seriam no máximo $12$. Logo alguma tem pelo menos $4$. E $4$ é o melhor que se garante: $4 + 4 + 3 + 3 = 14$.</p>`)}
        ${F.demo("Em geral", R`<p>Com $n$ pombos em $k$ casas, alguma casa tem pelo menos $\left\lceil \dfrac{n}{k} \right\rceil$ pombos (o <b>teto</b>: $n/k$ arredondado para cima). Se toda casa tivesse no máximo $m - 1$ pombos, o total seria no máximo $k(m - 1)$; então, com $n \gt k(m - 1)$ pombos, alguma casa tem pelo menos $m$. $\blacksquare$ É a "desigualdade da média" de ${F.ret("matematica/DM04")}: alguma casa tem pelo menos a média.</p>`)}
        ${F.formula(R`n \text{ pombos em } k \text{ casas} \;\Rightarrow\; \text{alguma casa tem pelo menos } \left\lceil \frac{n}{k} \right\rceil`, "versão geral")}
        ${F.formula(R`\text{para garantir } m \text{ na mesma casa: } k(m - 1) + 1 \text{ pombos}`, "o pior caso mais um")}
        ${F.caixa("ideia", R`<p>Uma resposta de "qual é o mínimo que garante" tem sempre <b>duas metades</b>: (1) com esse número, o princípio força; (2) com um a menos, existe um exemplo que escapa (o pior caso). Faltando uma das metades, a resposta não está provada.</p>`, "Enunciado")}`),
      F.secao("casas", "A arte: escolher as casas", R`<p>Os quatro tipos de casa que mais aparecem:</p>
        <table class="tb"><tr><th>quero dois…</th><th>casas</th></tr><tr><td>com diferença múltipla de $m$</td><td>os $m$ restos na divisão por $m$</td></tr><tr><td>com soma fixa $S$</td><td>os pares $\{a, S - a\}$</td></tr><tr><td>pontos próximos</td><td>pedaços pequenos da figura</td></tr><tr><td>um dividindo o outro</td><td>a parte ímpar do número</td></tr></table>
        <p>O primeiro tipo, ao vivo. Sorteie números e veja em que casa de resto cada um cai:</p><div id="lab-restos"></div>
        ${F.demo("Com números primeiro: pontos num quadrado", R`<p>Cinco pontos num quadrado de lado $2$. Corte o quadrado em quatro quadradinhos de lado $1$: dois pontos caem no mesmo, e ali a maior distância é a diagonal, $\sqrt{2}$.</p><p>${blocos(4, "quatro casas: dois dos cinco pontos caem na mesma")}</p>`)}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, o princípio quase nunca vem sozinho. Os disfarces mais comuns: <b>somas parciais</b> (os pombos são $s_1, s_2, \dots$ e as casas são restos), <b>pares</b> $(c, d)$ como casas, <b>blocos</b> de tabuleiro em que só cabe uma peça, e o argumento "fixe um e olhe para os outros" (dos outros, muitos estão do mesmo lado). O sinal no enunciado: "prove que existem dois…", "prove que há pelo menos…", "qual o menor número que garante…".</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>O mesmo princípio prova um fato de análise: para qualquer número real $\alpha$ e qualquer inteiro $N \ge 1$, existe uma fração $\dfrac{p}{q}$ com $1 \le q \le N$ e $\left|\alpha - \dfrac{p}{q}\right| \lt \dfrac{1}{qN}$. Os pombos são as partes fracionárias de $0, \alpha, 2\alpha, \dots, N\alpha$ (são $N + 1$); as casas são os $N$ intervalos de comprimento $\dfrac{1}{N}$ em que se corta $[0, 1)$.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Princípio:</b> $n + 1$ pombos em $n$ casas: alguma casa tem pelo menos $2$.</li><li><b>Versão geral:</b> $n$ pombos em $k$ casas: alguma tem pelo menos o teto de $n/k$.</li><li><b>Para garantir $m$:</b> $k(m - 1) + 1$ pombos (o pior caso mais um).</li><li><b>Mínimo que garante</b> = duas metades: o princípio força, e um exemplo mostra que menos não basta.</li><li><b>Casas usuais:</b> restos, pares de soma fixa, pedaços da figura, parte ímpar, blocos do tabuleiro.</li><li>O princípio diz que a casa <b>existe</b>, não qual é.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-pombos"); e.outerHTML = F.lab("Pombos e casas: a casa mais cheia", "lab-pombos"); SIM.olPombos(document.getElementById("lab-pombos"), F);
    e = document.getElementById("lab-restos"); e.outerHTML = F.lab("Restos como casas: dois números com diferença múltipla de m", "lab-restos"); SIM.olRestos(document.getElementById("lab-restos"), F);
  },
});
