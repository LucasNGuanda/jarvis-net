/* Matemática DM04 · Contagem dupla (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos por força bruta (python3 tools/matematica/confere-olim.py):
   P1: 12 pessoas com 5 apertos cada: 12·5/2 = 30. P3: tabela 5 × 7, linhas de soma 21: colunas de soma 5·21/7 = 15. P4: 20 faces triangulares: 3·20/2 = 30 arestas (contado no icosaedro).
   P5: dodecágono: 12·9/2 = 54 diagonais (contadas uma a uma). P6: 8 clubes de 15, cada aluno em 3: 40 alunos. P8: 10 times, 45 jogos, 7 empates: 38·3 + 7·2 = 128 pontos.
   P9: soma dos 60 números de três algarismos distintos tirados de 1 a 5: 19 980. P11: 7 pessoas, comissões de 3, cada par junto uma vez: 21/3 = 7 comissões (existe: busca exaustiva).
   P13: pares (A, B) com A ⊆ B ⊆ {1, …, 6}: 3⁶ = 729. Chefão: com 7 jogadores, no máximo 35 − 7·3 = 14 triplas cíclicas.
   Laboratórios (tests/ol/DM04.js): soma por linhas = soma por colunas = número de marcas; soma dos graus = 2 × apertos e número par de pessoas de grau ímpar, em centenas de sorteios com semente. */
F.registrar("matematica/DM04", {
  retoma: ["CB03", "BW01", "DM03"],
  html(F) {
    const R = String.raw, M = SIM.mb, Z = SIM.ar, O = SIM.ol, D = window.D, P = O.tema("DM04", F);
    const L = (ls, o) => O.linhas(ls, D, o), fichas = (v, o) => Z.fichas(v, D, o);
    const marcas = [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const tabClubes = () => O.tab(4, 3, D, { c: 34, txt: (i, j) => (marcas[i][j] ? "●" : ""), leg: "4 alunos (linhas) e 3 clubes (colunas): 9 inscrições" });
    const poligono = (n, diag) => O.grafo(O.roda(n, () => ""), Array.from({ length: n }, (_, k) => [k, (k + 1) % n]).concat(diag.map(([a, b]) => [a, b, "var(--mod)", true])), D, { h: 190, r: 5 });

    const exemplos = F.exemplo({ titulo: "Três contagens duplas, passo a passo", casos: [
      { nome: "Quantos apertos de mão?", gerar: () => ({
        enun: R`<p>Numa reunião de $5$ pessoas, os números de mãos que cada uma apertou foram $3, 3, 2, 2, 2$. Quantos apertos de mão houve?</p>`,
        fig: O.grafo(O.roda(5, (k) => [3, 3, 2, 2, 2][k]), [[0, 1], [0, 2], [0, 4], [1, 2], [1, 3], [3, 4]], D, { h: 200, r: 14, leg: "uma reunião possível com esses números" }),
        passos: [R`<p>(i) <b>O que contar de dois jeitos?</b> As "pontas" dos apertos: cada vez que uma pessoa participa de um aperto.</p>`,
          R`<p>(ii) <b>Por pessoa:</b> $3 + 3 + 2 + 2 + 2 = 12$ pontas.</p>`,
          R`<p>(iii) <b>Por aperto:</b> cada aperto tem exatamente $2$ pontas. Se houve $a$ apertos, há $2a$ pontas.</p>`,
          R`<p>(iv) <b>Iguale:</b> $2a = 12$, logo $a = 6$. Na figura, conte as ligações: são seis.</p>`],
        resp: R`houve $6$ apertos.` }) },
      { nome: "Uma soma que vira combinação", gerar: () => ({
        enun: R`<p>Prove, contando de dois jeitos, que $1 + 2 + 3 + \dots + (n - 1) = \dbinom{n}{2}$.</p>`,
        fig: M.tabela(["maior do par", "pares"], [[2, "12"], [3, "13, 23"], [4, "14, 24, 34"], [5, "15, 25, 35, 45"]], D, { w: 110 }),
        passos: [R`<p>(i) <b>Casos pequenos.</b> $n = 3$: pares $\{1,2\}, \{1,3\}, \{2,3\}$, três, e $1 + 2 = 3$. $n = 4$: seis pares, e $1 + 2 + 3 = 6$. $n = 5$: dez pares, e $1 + 2 + 3 + 4 = 10$ (tabela).</p>`,
          R`<p>(ii) <b>O que contar:</b> os pares de números tirados de $\{1, 2, \dots, n\}$.</p>`,
          R`<p>(iii) <b>Primeiro jeito:</b> direto, são $\dbinom{n}{2}$ pares.</p>`,
          R`<p>(iv) <b>Segundo jeito:</b> separe os pares pelo <b>maior</b> elemento. Se o maior é $m$, o outro é um dos $m - 1$ menores: há $m - 1$ pares. Somando para $m = 2, 3, \dots, n$: $1 + 2 + \dots + (n - 1)$.</p>`],
        resp: R`as duas contagens são da mesma coleção; logo são iguais. $\blacksquare$` }) },
      { nome: "Um empate geral é possível?", gerar: () => ({
        enun: R`<p>Seis times jogam um campeonato de turno único (cada dois se enfrentam uma vez), sem empates. É possível que todos terminem com o <b>mesmo</b> número de vitórias? E com sete times?</p>`,
        fig: M.tabela(["times", "jogos", "vitórias por time"], [[6, 15, "15 ÷ 6"], [7, 21, "21 ÷ 7"]], D, { w: 110 }),
        passos: [R`<p>(i) <b>Conte as vitórias de dois jeitos.</b> Por jogo: cada jogo dá exatamente uma vitória; são $\dbinom{6}{2} = 15$ jogos, logo $15$ vitórias.</p>`,
          R`<p>(ii) <b>Por time:</b> se todos tivessem $v$ vitórias, seriam $6v$ vitórias.</p>`,
          R`<p>(iii) <b>Iguale:</b> $6v = 15$ não tem solução inteira. Com seis times, é <b>impossível</b>.</p>`,
          R`<p>(iv) <b>Sete times:</b> $7v = 21$ dá $v = 3$. A conta não proíbe; falta mostrar um campeonato assim. Ponha os times em roda e faça cada um vencer os três seguintes no sentido horário: cada um vence $3$ e perde dos $3$ anteriores.</p>`],
        resp: R`com seis, impossível; com sete, possível ($3$ vitórias cada).` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Numa festa com $12$ pessoas, cada uma apertou a mão de exatamente $5$ outras. Quantos apertos de mão houve?</p>`,
        fig: fichas([5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]), num: 30,
        d1: `Some os números de todas as pessoas. Cada aperto entrou quantas vezes nessa soma?`, d2: R`A soma é $12 \cdot 5 = 60$, e cada aperto foi contado duas vezes.`,
        resp: `30.`, sol: R`<p>Contando as pontas dos apertos por pessoa: $12 \cdot 5 = 60$. Por aperto: $2$ pontas cada. Logo há $60 \div 2 = 30$ apertos.</p>` }),
      P(2, "Físico", { enun: R`<p>Nove pessoas estão numa sala. É possível que cada uma aperte a mão de exatamente $3$ das outras?</p>`,
        fig: O.grafo(O.roda(9, () => 3), [], D, { h: 200, r: 13, leg: "nove pessoas, cada uma querendo apertar três mãos" }),
        alts: [`Sim: basta cada uma apertar a mão das três vizinhas.`, `Sim, mas só se as pessoas estiverem em roda.`, `Não: a soma dos números seria 27, ímpar, e ela é sempre o dobro do número de apertos.`, `Não: nove pessoas dão apertos demais.`, `Não dá para saber sem tentar todas as possibilidades.`], certa: "C",
        d1: `Se fosse possível, quantas "pontas" de aperto haveria ao todo?`, d2: `Seriam 9 · 3 = 27 pontas, e cada aperto tem 2.`,
        resp: `alternativa C.`, sol: R`<p>A soma dos números de apertos de todas as pessoas é o dobro do número de apertos, logo é par. Mas $9 \cdot 3 = 27$ é ímpar. É impossível, e não é preciso testar caso nenhum.</p>` }),
      P(3, "Físico", { enun: R`<p>Uma tabela com $5$ linhas e $7$ colunas está preenchida com números. Em cada linha a soma é $21$. Todas as colunas têm a mesma soma. Qual é essa soma?</p>`,
        fig: O.tab(5, 7, D, { c: 26, leg: "cada linha soma 21; cada coluna soma ?" }), num: 15,
        d1: `Some todos os números da tabela, linha por linha.`, d2: R`O total é $5 \cdot 21 = 105$. Somando coluna por coluna, o total é $7$ vezes a soma de uma coluna.`,
        resp: `15.`, sol: R`<p>Por linhas, a tabela soma $5 \cdot 21 = 105$. Por colunas, soma $7c$. Logo $7c = 105$ e $c = 15$.</p>` }),
      P(4, "Físico", { enun: R`<p>Um poliedro tem $20$ faces, todas triangulares. Quantas arestas ele tem?</p>`,
        fig: L(["cada face:  3 lados", "cada aresta:  lado de exatamente 2 faces"]), num: 30,
        d1: `Conte os pares (face, lado dessa face).`, d2: R`Por face: $20 \cdot 3 = 60$. Por aresta: cada uma é lado de $2$ faces.`,
        resp: `30.`, sol: R`<p>Pares (face, aresta que é lado dela): por face, $20 \cdot 3 = 60$; por aresta, $2a$. Logo $a = 30$. (É o icosaedro: ${F.ret("matematica/GE05")}.)</p>` }),
      P(5, "Físico", { enun: R`<p>(Clássico.) Um quadrilátero convexo tem $2$ diagonais, um pentágono tem $5$ e um hexágono tem $9$. Quantas diagonais tem um polígono convexo de $12$ lados?</p>`,
        fig: poligono(6, [[0, 2], [0, 3], [0, 4]]), num: 54,
        d1: `Na figura, de um vértice do hexágono saem 3 diagonais (ele não se liga a si mesmo nem aos dois vizinhos).`, d2: R`Com $n$ vértices, de cada um saem $n - 3$ diagonais; somando por vértice, cada diagonal é contada duas vezes.`,
        resp: `54.`, sol: R`<p>Casos pequenos: $n = 4$: $4 \cdot 1 \div 2 = 2$; $n = 5$: $5 \cdot 2 \div 2 = 5$; $n = 6$: $6 \cdot 3 \div 2 = 9$. Em geral, contando as pontas das diagonais por vértice há $n\,(n - 3)$; cada diagonal tem $2$ pontas: $\dfrac{n\,(n - 3)}{2}$. Para $n = 12$: $\dfrac{12 \cdot 9}{2} = 54$.</p>` }),
      P(6, "Físico", { enun: R`<p>Numa escola há $8$ clubes, cada um com exatamente $15$ alunos, e cada aluno da escola participa de exatamente $3$ clubes. Quantos alunos a escola tem?</p>`,
        fig: tabClubes(), num: 40,
        d1: `Conte as inscrições (pares aluno, clube) de dois jeitos, como na tabela pequena da figura.`, d2: R`Por clube: $8 \cdot 15$. Por aluno: $3$ vezes o número de alunos.`,
        resp: `40.`, sol: R`<p>Inscrições por clube: $8 \cdot 15 = 120$. Por aluno: $3n$. Logo $n = 40$.</p>` }),
      P(7, "Físico", { enun: R`<p>Prove, contando de dois jeitos, que $k \cdot \dbinom{n}{k} = n \cdot \dbinom{n - 1}{k - 1}$, para $1 \le k \le n$.</p>`,
        fig: L(["n pessoas ;  comissão de k com um presidente", "jeito 1:  escolhe a comissão, depois o presidente", "jeito 2:  escolhe o presidente, depois o resto"], { dest: [1, 2] }),
        d1: R`Com números: $n = 4$, $k = 2$. Comissões de $2$ com presidente: $6 \cdot 2 = 12$, e também $4 \cdot 3 = 12$.`, d2: `Conte as maneiras de formar uma comissão de k pessoas com um presidente entre elas.`,
        resp: `demonstração abaixo.`, sol: R`<p>Conte os pares (comissão de $k$ pessoas, presidente da comissão). <b>Jeito 1:</b> escolha a comissão, $\dbinom{n}{k}$, e depois o presidente dentro dela, $k$: total $k \dbinom{n}{k}$. <b>Jeito 2:</b> escolha o presidente, $n$, e depois os outros $k - 1$ membros entre os $n - 1$ restantes: total $n \dbinom{n - 1}{k - 1}$. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Dez times jogam um campeonato de turno único. Vitória vale $3$ pontos, empate vale $1$ ponto para cada um, derrota vale $0$. Houve exatamente $7$ empates. Qual é a soma dos pontos de todos os times ao fim do campeonato?</p>`,
        fig: M.tabela(["resultado", "pontos distribuídos no jogo"], [["vitória", 3], ["empate", 2]], D, { w: 110 }), num: 128,
        d1: `Não some por time: some por jogo. Quantos jogos houve?`, d2: R`São $\dbinom{10}{2} = 45$ jogos: $7$ distribuíram $2$ pontos e os outros $38$ distribuíram $3$.`,
        resp: `128.`, sol: R`<p>A soma dos pontos, contada por jogo: $45$ jogos, dos quais $7$ empates ($2$ pontos cada) e $38$ com vencedor ($3$ pontos cada): $38 \cdot 3 + 7 \cdot 2 = 114 + 14 = 128$.</p>` }),
      P(9, "Físico", { enun: R`<p>Com os algarismos $1, 2, 3, 4, 5$ formam-se todos os números de três algarismos <b>distintos</b> (são $60$). Qual é a soma desses $60$ números?</p>`,
        fig: fichas([123, 124, 125, 132, "…", 543]), num: 19980,
        d1: `Não some os números um a um. Some por posição: quanto vale a soma de todos os algarismos das unidades?`, d2: R`Cada algarismo aparece em cada posição o mesmo número de vezes: $60 \div 5 = 12$. A soma dos algarismos de uma posição é $12 \cdot (1 + 2 + 3 + 4 + 5) = 180$.`,
        resp: `19980.`, sol: R`<p>Fixada uma posição, cada algarismo aparece nela $4 \cdot 3 = 12$ vezes (as outras duas posições são preenchidas com os restantes). A soma dos algarismos de cada posição é $12 \cdot 15 = 180$. A soma dos números é $180 \cdot 100 + 180 \cdot 10 + 180 = 180 \cdot 111 = 19\,980$.</p>` }),
      P(10, "Físico", { enun: R`<p>(Clássico.) Prove que, em qualquer festa, o número de pessoas que apertaram um número <b>ímpar</b> de mãos é <b>par</b>.</p>`,
        fig: O.grafo(O.roda(6, (k) => [3, 2, 1, 2, 3, 1][k]).map((v, k) => v.concat([[3, 2, 1, 2, 3, 1][k] % 2 ? "var(--warn)" : "var(--card2)"])), [[0, 1], [0, 3], [0, 4], [1, 4], [2, 4], [3, 5]], D, { h: 200, r: 14, leg: "seis pessoas: quatro apertaram um número ímpar de mãos" }),
        d1: `A soma dos números de todas as pessoas é par (por quê?).`, d2: `Separe a soma em duas: a dos números pares e a dos ímpares. Uma soma de ímpares só é par se tiver uma quantidade par de parcelas.`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $g_i$ o número de mãos que a pessoa $i$ apertou. Contando as pontas dos apertos, $g_1 + g_2 + \dots + g_n = 2a$, par. Tirando as parcelas pares, a soma das parcelas ímpares continua par. Uma soma de $r$ números ímpares tem a paridade de $r$; logo $r$ é par. $\blacksquare$</p>` }),
      P(11, "Máximo", { enun: R`<p>Sete amigos querem formar comissões de $3$ pessoas de modo que <b>cada dupla</b> de amigos esteja junta em <b>exatamente uma</b> comissão. Quantas comissões serão formadas? (Saiba mostrar que isso é mesmo possível.)</p>`,
        fig: O.grafo(O.roda(7), [], D, { h: 200, r: 13, leg: "sete amigos; cada dupla deve aparecer em uma única comissão de três" }), num: 7,
        d1: `Conte os pares (dupla, comissão que contém a dupla) de dois jeitos.`, d2: R`Por dupla: $\dbinom{7}{2} = 21$, uma comissão cada. Por comissão: cada uma contém $3$ duplas.`,
        resp: `7.`, sol: R`<p>Há $\dbinom{7}{2} = 21$ duplas, cada uma em exatamente uma comissão; cada comissão contém $\dbinom{3}{2} = 3$ duplas. Logo o número de comissões é $21 \div 3 = 7$. Possível: numere os amigos de $1$ a $7$ e use $\{1,2,4\}, \{2,3,5\}, \{3,4,6\}, \{4,5,7\}, \{5,6,1\}, \{6,7,2\}, \{7,1,3\}$ (cada uma é a anterior "girada" de uma posição); confira que as $21$ duplas aparecem uma vez cada.</p>` }),
      P(12, "Máximo", { enun: R`<p>(Clássico.) Prove, contando de dois jeitos, que $1 \cdot \dbinom{n}{1} + 2 \cdot \dbinom{n}{2} + \dots + n \cdot \dbinom{n}{n} = n \cdot 2^{\,n-1}$.</p>`,
        fig: M.tabela(["k", "k · C(3, k)"], [[1, 3], [2, 6], [3, 3], ["soma", 12]], D),
        d1: R`Casos pequenos: $n = 3$ dá $3 + 6 + 3 = 12 = 3 \cdot 4$; $n = 4$ dá $4 + 12 + 12 + 4 = 32 = 4 \cdot 8$. Use a mesma coleção do problema 7, sem fixar o tamanho da comissão.`, d2: `Conte as comissões (de qualquer tamanho, não vazias) com um presidente. Escolhendo primeiro o presidente, cada uma das outras n − 1 pessoas entra ou não entra.`,
        resp: `demonstração abaixo.`, sol: R`<p>Conte os pares (comissão não vazia, presidente dela). <b>Pelo tamanho:</b> as comissões de $k$ pessoas são $\dbinom{n}{k}$, cada uma com $k$ escolhas de presidente; somando em $k$, dá o lado esquerdo. <b>Pelo presidente:</b> $n$ escolhas; cada uma das outras $n - 1$ pessoas decide entrar ou não: $2^{\,n-1}$. Total $n \cdot 2^{\,n-1}$. $\blacksquare$</p>` }),
      P(13, "Máximo", { enun: R`<p>Quantos são os pares ordenados $(A, B)$ de conjuntos com $A \subseteq B \subseteq \{1, 2, 3, 4, 5, 6\}$? (Os conjuntos podem ser vazios ou iguais.)</p>`,
        fig: L(["cada elemento escolhe um destino:", "dentro de A e de B", "só dentro de B", "fora dos dois"], { dest: [0] }), num: 729,
        d1: R`Casos pequenos: com $\{1\}$ há $3$ pares; com $\{1, 2\}$ há $9$. Em vez de escolher $A$ e depois $B$, olhe para cada elemento.`, d2: `Cada elemento tem três destinos possíveis: está em A (e então em B), está só em B, ou não está em nenhum.`,
        resp: `729.`, sol: R`<p>Cada um dos $6$ elementos escolhe, sem depender dos outros, um de $3$ destinos: dentro de $A$ e $B$; dentro só de $B$; fora dos dois. Total: $3^6 = 729$. (Contando pelo tamanho de $B$ a mesma coleção, obtém-se $\sum_k \dbinom{6}{k} 2^k$, que portanto também vale $3^6$.)</p>` }),
      P(14, "Máximo", { enun: R`<p>(Clássico.) Num torneio, cada dois dos $n$ jogadores se enfrentam uma vez, sem empates. O jogador $i$ teve $v_i$ vitórias e $d_i$ derrotas. Prove que $v_1^2 + v_2^2 + \dots + v_n^2 = d_1^2 + d_2^2 + \dots + d_n^2$.</p>`,
        fig: M.tabela(["jogador", "vitórias", "derrotas"], [["A", 3, 0], ["B", 1, 2], ["C", 1, 2], ["D", 1, 2]], D),
        d1: R`Duas contagens: $v_i + d_i = n - 1$ para cada jogador, e a soma de todas as vitórias é igual à soma de todas as derrotas (ambas contam os jogos).`, d2: R`Fatore: $v_i^2 - d_i^2 = (v_i - d_i)(v_i + d_i)$.`,
        resp: `demonstração abaixo.`, sol: R`<p>Cada jogo tem um vencedor e um perdedor: $\sum v_i = \sum d_i$ (as duas somas contam os jogos). E $v_i + d_i = n - 1$. Então $\sum (v_i^2 - d_i^2) = \sum (v_i - d_i)(v_i + d_i) = (n - 1) \left( \sum v_i - \sum d_i \right) = 0$. $\blacksquare$ Na tabela: $9 + 1 + 1 + 1 = 12 = 0 + 4 + 4 + 4$.</p>` }),
      P(15, "Máximo", { enun: R`<p>(Clássico.) Num poliedro convexo com $V$ vértices, $A$ arestas e $F$ faces vale a relação de Euler, $V - A + F = 2$ (${F.ret("matematica/GE05")}). Prove que todo poliedro convexo tem alguma face com no máximo $5$ lados.</p>`,
        fig: L(["suponha:  toda face tem 6 lados ou mais", "pares (face, lado):   2A ≥ 6F", "pares (vértice, aresta):   2A ≥ 3V"], { dest: [1, 2] }),
        d1: `Por absurdo: suponha que toda face tem pelo menos 6 lados e conte os pares (face, lado).`, d2: R`$2A \ge 6F$ dá $F \le A/3$. De cada vértice saem pelo menos $3$ arestas: $2A \ge 3V$, logo $V \le 2A/3$. Ponha na relação de Euler.`,
        resp: `demonstração abaixo.`, sol: R`<p>Suponha que toda face tem pelo menos $6$ lados. Pares (face, lado): por face, pelo menos $6F$; por aresta, exatamente $2A$. Logo $F \le \dfrac{A}{3}$. Pares (vértice, aresta que sai dele): por vértice, pelo menos $3V$; por aresta, $2A$. Logo $V \le \dfrac{2A}{3}$. Então $V - A + F \le \dfrac{2A}{3} - A + \dfrac{A}{3} = 0$, contra $V - A + F = 2$. Contradição. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>(Clássico.) Prove, contando de dois jeitos, que $1 \cdot 1! + 2 \cdot 2! + 3 \cdot 3! + \dots + n \cdot n! = (n + 1)! - 1$.</p>`,
        fig: M.tabela(["n", "soma", "(n + 1)! − 1"], [[1, 1, 1], [2, 5, 5], [3, 23, 23], [4, 119, 119]], D),
        d1: R`O lado direito conta as maneiras de pôr $n + 1$ pessoas em fila, menos uma: a fila em ordem ($1, 2, \dots, n + 1$).`, d2: `Classifique cada fila diferente da ordenada pela última posição (a mais à direita) em que a pessoa não é a "certa".`,
        resp: `demonstração abaixo.`, sol: R`<p>Conte as filas de $n + 1$ pessoas numeradas, diferentes da fila ordenada: são $(n + 1)! - 1$. Agora classifique cada uma pela <b>maior</b> posição $j$ em que não está a pessoa $j$. Então as posições depois de $j$ estão certas, e as pessoas $1, \dots, j$ ocupam as posições $1, \dots, j$, com a posição $j$ ocupada por alguém diferente de $j$: $j - 1$ escolhas para ela e $(j - 1)!$ ordens para as demais. São $(j - 1) \cdot (j - 1)!$ filas. Como $j$ vai de $2$ a $n + 1$, a soma é $1 \cdot 1! + 2 \cdot 2! + \dots + n \cdot n!$. $\blacksquare$</p>` }),
    ];

    const chefao = F.chefao({ titulo: "Os ciclos de um torneio",
      enun: R`<p>(Clássico.) Num torneio, cada dois dos $n$ jogadores se enfrentam uma vez, sem empates; o jogador $i$ teve $v_i$ vitórias. Uma tripla de jogadores é <b>cíclica</b> se $X$ venceu $Y$, $Y$ venceu $Z$ e $Z$ venceu $X$.</p><p>(a) Prove que o número de triplas cíclicas é $\dbinom{n}{3} - \displaystyle\sum_i \dbinom{v_i}{2}$.</p><p>(b) Com $7$ jogadores, qual é o maior número possível de triplas cíclicas? Exiba um torneio que o atinge.</p>`,
      fig: O.grafo(O.roda(3, (k) => "XYZ"[k]), [[0, 1], [1, 2], [2, 0]], D, { h: 170, r: 14, leg: "numa tripla que não é cíclica, exatamente um jogador venceu os outros dois" }),
      dicas: [`Conte as triplas que NÃO são cíclicas. Em cada uma, exatamente um jogador venceu os outros dois: conte os pares (jogador, dupla de jogadores que ele venceu).`, R`Em (b), a soma dos $v_i$ é $21$. A soma $\sum \binom{v_i}{2}$ é a menor possível quando os $v_i$ são iguais (se dois diferem de $2$ ou mais, aproximá-los diminui a soma).`],
      sol: R`<p>(a) Numa tripla não cíclica, um dos três venceu os outros dois (e só um). Então o número de triplas não cíclicas é o número de pares (jogador, dupla que ele venceu): $\sum_i \dbinom{v_i}{2}$. O total de triplas é $\dbinom{n}{3}$; a diferença dá as cíclicas. $\blacksquare$</p><p>(b) $\sum v_i = \dbinom{7}{2} = 21$. Se $v_a \ge v_b + 2$, trocar $(v_a, v_b)$ por $(v_a - 1, v_b + 1)$ diminui $\dbinom{v_a}{2} + \dbinom{v_b}{2}$ em $v_a - v_b - 1 \ge 1$; logo a soma é mínima com todos iguais a $3$: $7 \cdot 3 = 21$. O máximo de triplas cíclicas é $35 - 21 = 14$, atingido pelo torneio em roda em que cada jogador vence os três seguintes.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · técnicas de demonstração</div><div class="q">Numa festa, quantas pessoas apertaram um número ímpar de mãos?</div><p>Sem saber quem estava na festa, não dá para dizer quantas. Mas dá para garantir que esse número é par, em qualquer festa do mundo. O argumento cabe em uma linha e é o modelo de uma das ideias mais usadas em olimpíada: contar a mesma coleção de dois jeitos e igualar os resultados.</p></div>${F.chute({ q: "Numa sala há 7 pessoas. É possível que cada uma aperte a mão de exatamente 3 outras?", ops: ["Sim, de vários jeitos.", "Sim, de um jeito só.", "Não: daria 21 pontas de aperto, e cada aperto tem 2.", "Não: 7 é primo."], certa: 2, exp: "7 · 3 = 21 é ímpar, mas o número de pontas é sempre o dobro do número de apertos. Impossível." })}`),
      F.secao("laboratorio", "Laboratório: a tabela por trás de tudo", R`<p>Cada bolinha é uma inscrição de um aluno num clube. Some por linhas e por colunas.</p><div id="lab-incid"></div>`),
      F.secao("ideia", "A ideia: uma coleção, duas contagens", R`<p>Contagem dupla é contar <b>a mesma coleção de objetos de dois jeitos</b>. Como a coleção é a mesma, os dois resultados são iguais, e dessa igualdade sai uma equação, uma identidade ou uma impossibilidade.</p>
        ${F.demo("Com números primeiro: 4 alunos e 3 clubes", R`<p>${tabClubes()}</p><p>Por aluno (linhas): $2 + 2 + 2 + 3 = 9$ inscrições. Por clube (colunas): $3 + 3 + 3 = 9$. Se eu soubesse só que "cada clube tem $3$ alunos" e que "três alunos estão em $2$ clubes", já poderia descobrir em quantos clubes está o quarto: $9 - 6 = 3$.</p>`)}
        ${F.formula(R`\sum_{\text{linhas}} (\text{marcas da linha}) \;=\; \sum_{\text{colunas}} (\text{marcas da coluna})`, "somar por linhas = somar por colunas")}
        ${F.caixa("fisico", R`<p>O objeto contado duas vezes é quase sempre um <b>par</b>: (aluno, clube), (pessoa, aperto), (face, aresta), (comissão, presidente), (jogo, ponto). Diante de um problema, pergunte: <b>que pares</b> posso formar com as coisas do enunciado? Depois conte os pares fixando primeiro um lado, depois o outro.</p>`, "Pense como matemático")}`),
      F.secao("apertos", "O lema dos apertos de mão", R`${F.demo("Com números primeiro: n = 3, 4, 5", R`<p>Três pessoas, todas se cumprimentam: cada uma aperta $2$ mãos, soma $6$, e são $3$ apertos. Quatro pessoas, todas se cumprimentam: $4 \cdot 3 = 12$, e são $6$ apertos. Cinco: $5 \cdot 4 = 20$, e são $10$ apertos. A soma é sempre o dobro.</p>`)}
        ${F.demo("Em geral", R`<p>Seja $g_i$ o número de mãos apertadas pela pessoa $i$, e $a$ o número de apertos. Conte os pares (pessoa, aperto de que ela participou). Por pessoa: $g_1 + g_2 + \dots + g_n$. Por aperto: cada um tem $2$ participantes, total $2a$. $\blacksquare$</p>`)}
        ${F.formula(R`g_1 + g_2 + \dots + g_n = 2a`, "soma dos graus = dobro do número de ligações")}
        <p>O mesmo vale para qualquer coleção de "ligações entre dois": estradas entre cidades, jogos entre times, arestas de um poliedro. Sorteie festas no laboratório:</p><div id="lab-apertos"></div>
        ${F.caixa("pegadinha", R`<p><b>Esquecer de dividir.</b> "Doze pessoas, cinco apertos cada: $60$ apertos" conta cada aperto duas vezes. Antes de escrever a resposta, pergunte: cada objeto foi contado quantas vezes?</p><p><b>Dividir quando não devia.</b> Em pares <b>ordenados</b> (quem venceu quem, presidente e vice) não se divide por $2$.</p>`, "Pegadinha")}`),
      F.secao("identidades", "Identidades por contagem dupla", R`<p>Para provar uma igualdade entre expressões de contagem, invente uma coleção que os dois lados contam.</p>
        ${F.demo("Com números primeiro: n = 3, 4, 5", R`<p>Quantas duplas com capitão saem de $n$ pessoas? Com $3$: $3$ duplas, $2$ capitães possíveis em cada: $6$; ou então $3$ capitães e $2$ parceiros: $6$. Com $4$: $6 \cdot 2 = 12$ e $4 \cdot 3 = 12$. Com $5$: $10 \cdot 2 = 20$ e $5 \cdot 4 = 20$.</p>`)}
        ${F.demo("Em geral: comissão com presidente", R`<p>Pares (comissão de $k$, presidente): escolhendo a comissão primeiro, $\dbinom{n}{k} \cdot k$; escolhendo o presidente primeiro, $n \cdot \dbinom{n - 1}{k - 1}$. $\blacksquare$ (É o problema 7; a versão somada em $k$ é o problema 12.)</p>`)}
        ${F.formula(R`k \binom{n}{k} = n \binom{n - 1}{k - 1}`, "comissão de k com presidente")}
        ${F.caixa("ideia", R`<p>Uma prova por contagem dupla tem três frases: <b>o que</b> está sendo contado; a contagem <b>de um jeito</b>; a contagem <b>do outro</b>. Sem a primeira frase, a prova não vale: os dois números poderiam estar contando coisas diferentes.</p>`, "Enunciado")}`),
      F.secao("desigualdade", "Contagem dupla com \"pelo menos\"", R`<p>Quando só se sabe uma cota de cada lado, a contagem dupla dá uma desigualdade, e daí uma média ou uma impossibilidade.</p>
        ${F.demo("Com números primeiro", R`<p>Uma turma de $10$ alunos tem $5$ clubes, cada um com $4$ alunos. Inscrições: $5 \cdot 4 = 20$. Se cada aluno estivesse em no máximo $1$ clube, haveria no máximo $10$ inscrições. Então algum aluno está em pelo menos $2$ clubes; aliás, em média cada aluno está em $20 \div 10 = 2$.</p>`)}
        ${F.demo("Em geral", R`<p>Se uma tabela tem $T$ marcas distribuídas em $L$ linhas, alguma linha tem pelo menos $\dfrac{T}{L}$ marcas e alguma tem no máximo $\dfrac{T}{L}$: se todas tivessem menos que a média, a soma seria menor que $T$. $\blacksquare$ É a ponte para o princípio da casa dos pombos (tema seguinte).</p>`)}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, a contagem dupla costuma aparecer disfarçada: torneios (some os pontos por jogo, não por time), tabelas (linhas e colunas), poliedros e mapas (faces, arestas, vértices), conjuntos com interseções fixas (pares dentro de cada conjunto). Um sinal forte: o enunciado diz "cada … tem exatamente …" duas vezes, uma para cada lado da tabela.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Somar uma tabela por linhas ou por colunas é, no contínuo, trocar a ordem de uma integral dupla (${F.ret("matematica/CII07")}). E "trocar a ordem de dois somatórios" é a contagem dupla escrita em símbolos.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>Contagem dupla:</b> a mesma coleção contada de dois jeitos; os resultados são iguais.</li><li>O objeto contado é quase sempre um <b>par</b>; diga qual é antes de contar.</li><li><b>Apertos de mão:</b> soma dos graus $= 2 \times$ ligações; o número de graus ímpares é par.</li><li><b>Poliedros:</b> soma dos lados das faces $= 2A$; soma das arestas por vértice $= 2A$.</li><li><b>Torneios:</b> some por jogo.</li><li><b>Identidades:</b> invente a coleção (comissão com presidente, pares pelo maior elemento).</li><li>Confira <b>quantas vezes</b> cada objeto foi contado.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-incid"); e.outerHTML = F.lab("Alunos e clubes: somar por linhas ou por colunas", "lab-incid"); SIM.olIncid(document.getElementById("lab-incid"), F);
    e = document.getElementById("lab-apertos"); e.outerHTML = F.lab("Apertos de mão: a soma dos graus é o dobro dos apertos", "lab-apertos"); SIM.olApertos(document.getElementById("lab-apertos"), F);
  },
});
