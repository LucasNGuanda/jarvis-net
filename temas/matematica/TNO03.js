/* Matemática TNO03 · Teorema de Euler e função totiente (aba Olimpíada e demonstrações).
   Problemas originais, no estilo de olimpíada; os resultados conhecidos aparecem marcados como "clássico".
   Gabaritos conferidos contando um a um (python3 tools/matematica/confere-olim.py):
   P1: φ(36) = 12. P2: φ(100) = 40. P3: 3^84 mod 100 = 81. P4: φ(n) = n/2 só em 16 (φ de 12, 16, 18, 20, 24 = 4, 8, 6, 8, 8). P5: φ(30) = 8. P6: 2^50 mod 15 = 4.
   P9: soma dos primos com 20 até 20 = 80. P10: soma de φ(d), d | 36, = 36. P11: 7^2026 mod 1000 = 649. P12: φ(n) = 8 em 15, 16, 20, 24, 30 (5 números; busca até 2000).
   P14: 3^(3^27) mod 100 = 87. P16: φ(n) = n/3 em 6, 12, 18, 24, 36, 48, 54, 72, 96 (9 números). Chefão: soma de mdc(k, 12) = 40.
   Exemplos: φ(360) = 96; 7^2026 mod 100 = 49; n ímpar divide 2^(n!) − 1 (n até 9).
   Demonstrações testadas em massa: fórmula do produto e multiplicatividade (n até 2000); teorema de Euler (n até 300); φ par; repunits; n | φ(a^n − 1); soma de φ nos divisores.
   Laboratórios (tests/ol/TNO03.js): φ contado à parte para todo n até 60; potências refeitas com inteiros grandes. */
F.registrar("matematica/TNO03", {
  retoma: ["TNO02", "TNO01", "TN01"],
  html(F) {
    const R = String.raw, M = SIM.mb, O = SIM.ol, D = window.D, P = O.tema("TNO03", F);
    const L = (ls, o) => O.linhas(ls, D, o);
    const grade = (n, leg) => O.tab(Math.ceil(n / 10), 10, D, { c: 30, txt: (i, j) => (i * 10 + j + 1 <= n ? String(i * 10 + j + 1) : ""), leg });

    const exemplos = F.exemplo({ titulo: "Calcular φ, achar os dois últimos algarismos e provar uma divisibilidade", casos: [
      { nome: "φ de um número com três primos", gerar: () => ({
        enun: R`<p>Quantos números de $1$ a $360$ não têm fator comum com $360$?</p>`,
        fig: L(["360 = 2³ · 3² · 5", "φ(360) = ?"]),
        passos: [R`<p>(i) <b>Fatore:</b> $360 = 2^{3} \cdot 3^{2} \cdot 5$. Os primos são $2$, $3$ e $5$ (os expoentes não entram na fórmula do produto).</p>`,
          R`<p>(ii) <b>Fórmula:</b> $\varphi(360) = 360 \cdot \dfrac{1}{2} \cdot \dfrac{2}{3} \cdot \dfrac{4}{5}$.</p>`,
          R`<p>(iii) <b>Conta:</b> $360 \to 180 \to 120 \to 96$.</p>`],
        resp: R`$\varphi(360) = 96$.` }) },
      { nome: "Os dois últimos algarismos de uma potência", gerar: () => ({
        enun: R`<p>Quais são os dois últimos algarismos de $7^{2026}$?</p>`,
        fig: L(["módulo 100", "φ(100) = 40", "2026 = 40 · 50 + 26"]),
        passos: [R`<p>(i) <b>Tradução:</b> os dois últimos algarismos são o resto na divisão por $100$.</p>`,
          R`<p>(ii) <b>Euler:</b> $\varphi(100) = 100 \cdot \dfrac{1}{2} \cdot \dfrac{4}{5} = 40$ e $\text{mdc}(7, 100) = 1$; logo $7^{40} \equiv 1 \pmod{100}$.</p>`,
          R`<p>(iii) <b>Expoente módulo $40$:</b> $2026 = 40 \cdot 50 + 26$, e $7^{2026} \equiv 7^{26}$.</p>`,
          R`<p>(iv) <b>Termine à mão:</b> $7^{2} = 49$ e $7^{4} = 2401 \equiv 1$. Então $7^{26} = (7^{4})^{6} \cdot 7^{2} \equiv 49$.</p>`],
        resp: R`os dois últimos algarismos são $49$.` }) },
      { nome: "Uma divisibilidade com fatorial", gerar: () => ({
        enun: R`<p>Prove que, para todo $n$ ímpar, $n$ divide $2^{\,n!} - 1$.</p>`,
        fig: M.tabela(["n", "2^(n!) − 1", "divisão"], [[3, 63, "3 · 21"], [5, "2¹²⁰ − 1", "exata"]], D, { w: 100 }),
        passos: [R`<p>(i) <b>Euler:</b> $n$ ímpar não tem fator comum com $2$; logo $2^{\varphi(n)} \equiv 1 \pmod{n}$.</p>`,
          R`<p>(ii) <b>O expoente:</b> $\varphi(n)$ é um número entre $1$ e $n$; portanto é um dos fatores de $n!$, e $n! = \varphi(n) \cdot q$ para algum inteiro $q$.</p>`,
          R`<p>(iii) <b>Conclusão:</b> $2^{\,n!} = \left(2^{\varphi(n)}\right)^{q} \equiv 1 \pmod{n}$.</p>`],
        resp: R`$n$ divide $2^{\,n!} - 1$. $\blacksquare$` }) },
    ] });

    const exs = [
      P(1, "Físico", { enun: R`<p>Quanto vale $\varphi(36)$?</p>`, fig: grade(36, "os números de 1 a 36"), num: 12,
        d1: `36 = 2² · 3². Quais números ficam de fora?`, d2: `36 · (1/2) · (2/3).`,
        resp: `12.`, sol: R`<p>Como $36 = 2^2 \cdot 3^2$, a fórmula dá $\varphi(36) = 36 \cdot \dfrac12 \cdot \dfrac23 = 12$.</p>` }),
      P(2, "Físico", { enun: R`<p>Quanto vale $\varphi(100)$?</p>`, fig: L(["100 = 2² · 5²", "φ(100) = ?"]), num: 40,
        d1: `Os primos são 2 e 5.`, d2: `100 · (1/2) · (4/5).`,
        resp: `40.`, sol: R`<p>Pela fórmula, $\varphi(100) = 100 \cdot \dfrac12 \cdot \dfrac45 = 40$.</p>` }),
      P(3, "Físico", { enun: R`<p>Qual é o número formado pelos dois últimos algarismos de $3^{84}$?</p>`, fig: L(["módulo 100", "φ(100) = 40", "84 = 40 · 2 + 4"]), num: 81,
        d1: `Dois últimos algarismos = resto por 100. Use o resultado do problema 2.`, d2: `3⁴⁰ ≡ 1, então 3⁸⁴ ≡ 3⁴.`,
        resp: `81.`, sol: R`<p>Como $\text{mdc}(3, 100) = 1$ e $\varphi(100) = 40$, Euler dá $3^{40} \equiv 1 \pmod{100}$. Com $84 = 80 + 4$: $3^{84} \equiv 3^{4} = 81$.</p>` }),
      P(4, "Físico", { enun: R`<p>Para qual dos números abaixo exatamente <b>metade</b> dos números de $1$ a $n$ não tem fator comum com $n$, isto é, $\varphi(n) = \dfrac{n}{2}$?</p>`, fig: L(["φ(n) = n/2", "que primos dividem n?"]),
        alts: ["12", "16", "18", "20", "24"], certa: "B",
        d1: `Pela fórmula, φ(n)/n é o produto dos (p − 1)/p. Quando esse produto vale 1/2?`, d2: `Só quando o único primo é 2: n é potência de 2.`,
        resp: `B.`, sol: R`<p>$\dfrac{\varphi(n)}{n}$ é o produto das frações $\dfrac{p-1}{p}$ nos primos de $n$. Com só o primo $2$, dá $\dfrac12$; qualquer primo a mais diminui o produto. Das alternativas, a única potência de $2$ é $16$, com $\varphi(16) = 8$. (Os outros: $\varphi(12) = 4$, $\varphi(18) = 6$, $\varphi(20) = 8$, $\varphi(24) = 8$.)</p>` }),
      P(5, "Físico", { enun: R`<p>Entre as frações $\dfrac{1}{30}, \dfrac{2}{30}, \dots, \dfrac{29}{30}$, quantas são <b>irredutíveis</b> (não dá para simplificar)?</p>`, fig: grade(30, "numeradores de 1 a 30"), num: 8,
        d1: `k/30 é irredutível quando k e 30 não têm fator comum.`, d2: `É φ(30) = 30 · (1/2) · (2/3) · (4/5).`,
        resp: `8.`, sol: R`<p>A fração $\dfrac{k}{30}$ é irredutível exatamente quando $\text{mdc}(k, 30) = 1$. O número desses $k$ é $\varphi(30) = 30 \cdot \dfrac12 \cdot \dfrac23 \cdot \dfrac45 = 8$ (o $30$ não conta, mas também não é primo com $30$).</p>` }),
      P(6, "Físico", { enun: R`<p>Qual é o resto de $2^{50}$ na divisão por $15$?</p>`, fig: L(["φ(15) = 8", "50 = 8 · 6 + 2"]), num: 4,
        d1: `15 não é primo: Fermat não serve. Use φ(15).`, d2: `2⁸ ≡ 1 (mod 15); sobra 2².`,
        resp: `4.`, sol: R`<p>Temos $\varphi(15) = 15 \cdot \dfrac23 \cdot \dfrac45 = 8$ e $\text{mdc}(2, 15) = 1$: $2^{8} \equiv 1 \pmod{15}$. Com $50 = 48 + 2$, $2^{50} \equiv 2^{2} = 4$.</p>` }),
      P(7, "Físico", { enun: R`<p>Prove que $\varphi(n)$ é par para todo $n \ge 3$.</p>`, fig: M.tabela(["k", "12 − k"], [[1, 11], [5, 7]], D, { w: 70 }),
        d1: `Se k não tem fator comum com n, o que dizer de n − k?`, d2: `Forme os pares {k, n − k}. Falta só mostrar que k ≠ n − k.`,
        resp: `demonstração abaixo.`, sol: R`<p>Se $\text{mdc}(k, n) = 1$, então $\text{mdc}(n - k, n) = 1$ (um divisor comum de $n - k$ e $n$ dividiria $k$). Assim os números primos com $n$, de $1$ a $n - 1$, agrupam-se em pares $\{k, n - k\}$. Um par só seria um número repetido se $k = n - k$, isto é, $n = 2k$; mas aí $k$ dividiria $n$ e, sendo $\text{mdc}(k, n) = 1$, teríamos $k = 1$ e $n = 2$. Para $n \ge 3$ os pares são de verdade, e a quantidade é par. $\blacksquare$</p>` }),
      P(8, "Físico", { enun: R`<p>Qual das afirmações é <b>verdadeira</b>?</p>`, fig: L(["a^φ(n) ≡ 1 (mod n)", "quando vale?"]),
        alts: [R`$a^{\varphi(n)} \equiv 1 \pmod{n}$ para todos os inteiros $a$ e $n$.`, R`$\varphi(mn) = \varphi(m)\,\varphi(n)$ para todos os inteiros positivos $m$ e $n$.`, R`Se $\text{mdc}(a, n) = 1$, então $a^{\varphi(n)} \equiv 1 \pmod{n}$.`, R`$\varphi(n)$ é sempre o menor expoente positivo $k$ com $a^{k} \equiv 1 \pmod{n}$.`, R`$\varphi(n) = n - 1$ para todo $n$ ímpar.`], certa: "C",
        d1: `Procure um contraexemplo pequeno para cada uma.`, d2: `A: a = 2, n = 4. B: m = n = 2. D: a = 1. E: n = 9.`,
        resp: `C.`, sol: R`<p>C é o teorema de Euler. As outras caem: (A) $2^{\varphi(4)} = 4 \equiv 0 \pmod{4}$; (B) $\varphi(4) = 2$, mas $\varphi(2)\varphi(2) = 1$ (a regra do produto exige $m$ e $n$ primos entre si); (D) com $a = 1$ o menor expoente é sempre $1$; (E) $\varphi(9) = 6$.</p>` }),
      P(9, "Físico", { enun: R`<p>Qual é a <b>soma</b> dos números de $1$ a $20$ que não têm fator comum com $20$?</p>`, fig: grade(20, "os números de 1 a 20"), num: 80,
        d1: `Use os pares {k, 20 − k} do problema 7.`, d2: `São φ(20) = 8 números, em 4 pares de soma 20.`,
        resp: `80.`, sol: R`<p>São $\varphi(20) = 8$ números, que se agrupam em $4$ pares $\{k, 20 - k\}$, cada um com soma $20$. Total: $4 \cdot 20 = 80$. (Conferindo: $1 + 3 + 7 + 9 + 11 + 13 + 17 + 19 = 80$.) Em geral, a soma é $\dfrac{n\,\varphi(n)}{2}$.</p>` }),
      P(10, "Físico", { enun: R`<p>Os divisores de $36$ são $1, 2, 3, 4, 6, 9, 12, 18, 36$. Calcule a soma $\varphi(1) + \varphi(2) + \varphi(3) + \varphi(4) + \varphi(6) + \varphi(9) + \varphi(12) + \varphi(18) + \varphi(36)$.</p>`, fig: M.tabela(["d", "φ(d)"], [[1, "?"], [2, "?"], [3, "?"], [4, "?"], [6, "?"], [9, "?"], [12, "?"], [18, "?"], [36, "?"]], D, { w: 44 }), num: 36,
        d1: `Calcule um por um: φ(1) = 1, φ(2) = 1, φ(3) = 2, …`, d2: `1 + 1 + 2 + 2 + 2 + 6 + 4 + 6 + 12.`,
        resp: `36.`, sol: R`<p>Os valores são $1, 1, 2, 2, 2, 6, 4, 6, 12$, e a soma é $36$: o próprio número. Não é coincidência; é o resultado do chefão.</p>` }),
      P(11, "Máximo", { enun: R`<p>Qual é o número formado pelos três últimos algarismos de $7^{2026}$?</p>`, fig: L(["módulo 1000", "φ(1000) = 400", "2026 = 400 · 5 + 26"]), num: 649,
        d1: `Reduza o expoente módulo φ(1000) = 400: sobra 7²⁶.`, d2: `7⁴ = 2401 ≡ 401. Eleve 401 a 5: (400 + 1)⁵ ≡ 1 + 5 · 400 = 2001 ≡ 1. Logo 7²⁰ ≡ 1 e sobra 7⁶.`,
        resp: `649.`, sol: R`<p>Euler: $\varphi(1000) = 1000 \cdot \dfrac12 \cdot \dfrac45 = 400$, e $2026 = 2000 + 26$; logo $7^{2026} \equiv 7^{26} \pmod{1000}$. Agora $7^{4} = 2401 \equiv 401$ e $401^{5} = (400 + 1)^{5} \equiv 1 + 5 \cdot 400 \equiv 1$ (os outros termos têm fator $400^{2}$). Então $7^{20} \equiv 1$ e $7^{26} \equiv 7^{6} = 117649$: os três últimos algarismos são $649$.</p>` }),
      P(12, "Máximo", { enun: R`<p>Quantos inteiros positivos $n$ satisfazem $\varphi(n) = 8$?</p>`, fig: L(["φ(n) = 8", "que primos podem dividir n?"]), num: 5,
        d1: `Se o primo p divide n, então p − 1 divide φ(n). Quais primos servem?`, d2: `p − 1 divide 8: p = 2, 3 ou 5. E 3² e 5² não entram (dariam fator 3 ou 5 em φ). Teste n = 2ᵃ, 2ᵃ·3, 2ᵃ·5, 2ᵃ·15.`,
        resp: `5.`, sol: R`<p>Se $p$ divide $n$, então $p - 1$ divide $\varphi(n) = 8$: $p \in \{2, 3, 5\}$. Se $9$ ou $25$ dividisse $n$, $\varphi(n)$ teria o fator $3$ ou $5$. Logo $n = 2^{a} \cdot 3^{b} \cdot 5^{c}$ com $b, c \in \{0, 1\}$. Caso a caso: $n = 2^{a}$: $16$. $n = 2^{a} \cdot 3$: $\varphi = 2 \cdot 2^{a-1} = 8$ dá $24$. $n = 2^{a} \cdot 5$: $\varphi = 4 \cdot 2^{a-1}$ dá $20$; e $a = 0$ falha ($\varphi(5) = 4$). $n = 2^{a} \cdot 15$: $a = 0$ dá $15$ e $a = 1$ dá $30$. São $5$ números: $15, 16, 20, 24, 30$.</p>` }),
      P(13, "Máximo", { enun: R`<p>(Clássico.) Seja $n$ um inteiro positivo sem fator comum com $10$. Prove que algum número da forma $11\dots1$ (só algarismos $1$) é múltiplo de $n$.</p>`, fig: M.tabela(["n", "múltiplo"], [[3, "111"], [7, "111111"], [11, "11"]], D, { w: 90 }),
        d1: `11…1 com k algarismos é (10ᵏ − 1)/9. O 9 atrapalha: aplique Euler com outro módulo.`, d2: `Use o módulo 9n, que também não tem fator comum com 10.`,
        resp: `demonstração abaixo.`, sol: R`<p>Como $\text{mdc}(10, 9n) = 1$, Euler dá $10^{k} \equiv 1 \pmod{9n}$ com $k = \varphi(9n)$. Assim $9n$ divide $10^{k} - 1 = 9 \cdot \underbrace{11\dots1}_{k}$, e, cancelando o $9$, $n$ divide o número formado por $k$ algarismos $1$. $\blacksquare$</p>` }),
      P(14, "Máximo", { enun: R`<p>Qual é o número formado pelos dois últimos algarismos de $3^{\,3^{27}}$ (três elevado a $3^{27}$)?</p>`, fig: L(["módulo 100: expoente módulo 40", "módulo 40: expoente módulo 16"]), num: 87,
        d1: `Para o resto por 100, basta o expoente 3²⁷ módulo φ(100) = 40. Para isso, use Euler de novo, agora módulo 40.`, d2: `φ(40) = 16 e 27 = 16 + 11: 3²⁷ ≡ 3¹¹ (mod 40). Como 3⁴ = 81 ≡ 1 (mod 40), 3¹¹ ≡ 3³ = 27. Falta 3²⁷ módulo 100.`,
        resp: `87.`, sol: R`<p>Passo 1: o expoente módulo $40$. Como $\varphi(40) = 16$, $3^{27} \equiv 3^{11} \pmod{40}$; e $3^{4} = 81 \equiv 1$, logo $3^{11} = (3^{4})^{2} \cdot 3^{3} \equiv 27$. Passo 2: $3^{\,3^{27}} \equiv 3^{27} \pmod{100}$. Com $3^{5} = 243 \equiv 43$, $3^{10} \equiv 43^{2} = 1849 \equiv 49$, $3^{20} \equiv 49^{2} = 2401 \equiv 1$: sobra $3^{7} = 2187 \equiv 87$.</p>` }),
      P(15, "Máximo", { enun: R`<p>(Clássico.) Sejam $a \ge 2$ e $n \ge 1$ inteiros. Prove que $n$ divide $\varphi(a^{n} - 1)$.</p>`, fig: M.tabela(["a, n", "aⁿ − 1", "φ"], [["2, 3", 7, 6], ["2, 4", 15, 8], ["3, 2", 8, 4]], D, { w: 80 }),
        d1: `Trabalhe módulo N = aⁿ − 1. Qual é o menor expoente k ≥ 1 com aᵏ ≡ 1 (mod N)?`, d2: `É n: para k < n, 1 < aᵏ < N + 1. Agora divida φ(N) por n e olhe o resto.`,
        resp: `demonstração abaixo.`, sol: R`<p>Seja $N = a^{n} - 1$. É claro que $a^{n} \equiv 1 \pmod{N}$, e para $1 \le k \lt n$ temos $1 \lt a^{k} \lt N + 1$, de modo que $a^{k} - 1$ está entre $1$ e $N - 1$ e não é múltiplo de $N$: o menor expoente positivo que dá $1$ é $n$. Como $\text{mdc}(a, N) = 1$, Euler dá $a^{\varphi(N)} \equiv 1$. Escreva $\varphi(N) = nq + r$ com $0 \le r \lt n$: então $a^{r} \equiv a^{\varphi(N)} \cdot (a^{n})^{-q} \equiv 1$, e pela minimalidade de $n$ só pode ser $r = 0$. Logo $n$ divide $\varphi(N)$. $\blacksquare$</p>` }),
      P(16, "Máximo", { enun: R`<p>Quantos inteiros $n$, com $1 \le n \le 100$, satisfazem $\varphi(n) = \dfrac{n}{3}$?</p>`, fig: L(["φ(n)/n = 1/3", "produto dos (p − 1)/p"]), num: 9,
        d1: `O produto dos (p − 1)/p tem de dar 1/3. O 3 precisa dividir n (por quê?).`, d2: `Com 2 e 3: (1/2)(2/3) = 1/3. Mostre que não pode haver outro primo, e conte os números 2ᵃ · 3ᵇ até 100, com a, b ≥ 1.`,
        resp: `9.`, sol: R`<p>De $3\varphi(n) = n$, o $3$ divide $n$. Seja $q$ o maior primo de $n$: no produto $\prod \dfrac{p-1}{p}$, o fator $q$ do denominador não é cancelado por nenhum numerador $p - 1 \lt q$; logo $q = 3$. Só com o primo $3$ o produto seria $\dfrac23$; então $n = 2^{a} \cdot 3^{b}$ com $a, b \ge 1$, e aí $\dfrac12 \cdot \dfrac23 = \dfrac13$. Até $100$: $6, 12, 18, 24, 36, 48, 54, 72, 96$. São $9$.</p>` }),
    ];

    const chefao = F.chefao({ titulo: "A soma de φ nos divisores",
      enun: R`<p>(Clássico.) (a) Prove que, para todo inteiro positivo $n$, a soma de $\varphi(d)$ sobre todos os divisores $d$ de $n$ é igual a $n$.</p><p>(b) Use a mesma ideia para calcular $\text{mdc}(1, 12) + \text{mdc}(2, 12) + \dots + \text{mdc}(12, 12)$ sem somar termo a termo.</p>`,
      fig: M.tabela(["k/12", "simplificada"], [["1/12", "1/12"], ["2/12", "1/6"], ["3/12", "1/4"], ["4/12", "1/3"], ["6/12", "1/2"], ["8/12", "2/3"], ["12/12", "1/1"]], D, { w: 62 }),
      dicas: [`Escreva as n frações 1/n, 2/n, …, n/n e simplifique todas. Que denominadores aparecem? Quantas frações ficam com denominador d?`, `Com denominador d ficam as frações j/d irredutíveis, 1 ≤ j ≤ d: são φ(d). Para (b): mdc(k, 12) = g exatamente quando a fração simplificada tem denominador 12/g.`],
      sol: R`<p>(a) Simplifique as $n$ frações $\dfrac{1}{n}, \dfrac{2}{n}, \dots, \dfrac{n}{n}$. Cada uma vira $\dfrac{j}{d}$ irredutível, com $d$ divisor de $n$ e $1 \le j \le d$. Reciprocamente, cada fração irredutível $\dfrac{j}{d}$ com $d \mid n$ aparece exatamente uma vez (vem de $k = j \cdot \dfrac{n}{d}$). Com denominador $d$ há $\varphi(d)$ frações. Contando as $n$ frações pelo denominador: $\sum_{d \mid n} \varphi(d) = n$. $\blacksquare$</p><p>(b) A fração $\dfrac{k}{12}$ simplifica para denominador $d$ exatamente quando $\text{mdc}(k, 12) = \dfrac{12}{d}$. Então a soma é $\sum_{d \mid 12} \dfrac{12}{d}\,\varphi(d) = 12 \cdot 1 + 6 \cdot 1 + 4 \cdot 2 + 3 \cdot 2 + 2 \cdot 2 + 1 \cdot 4 = 40$.</p>` });

    return [
      F.secao("abertura", "Pergunta", `<div class="abertura"><div class="det">Olimpíada · teoria dos números</div><div class="q">E quando o módulo não é primo?</div><p>O teorema de Fermat reduz expoentes módulo um primo. Mas "os dois últimos algarismos" pedem o módulo $100$, que não é primo, e aí o expoente $m - 1$ não funciona. O que funciona é contar quantos números de $1$ a $n$ não têm fator comum com $n$: essa contagem, $\\varphi(n)$, é o expoente certo.</p></div>${F.chute({ q: "Dos números de 1 a 10, quantos não têm fator comum com 10?", ops: ["9", "5", "4", "2"], certa: 2, exp: "São 1, 3, 7 e 9: quatro. Saem os pares e os múltiplos de 5. Então φ(10) = 4, e de fato 3⁴ = 81 termina em 1." })}`),
      F.secao("laboratorio", "Laboratório: a função φ", R`<p>Mova $n$ e veja quem fica verde. Compare primos, potências de primo e números com dois primos.</p><div id="lab-totiente"></div>`),
      F.secao("phi", "A função φ", R`${F.caixa("ideia", R`<p>$\varphi(n)$ é a quantidade de inteiros $k$, com $1 \le k \le n$, tais que $\text{mdc}(k, n) = 1$. Chama-se <b>função totiente</b> (ou função φ de Euler).</p>`, "Enunciado")}
        ${F.demo("Com números primeiro", R`<p>$\varphi(7) = 6$: só o $7$ fica de fora. $\varphi(8) = 4$: ficam $1, 3, 5, 7$; saem os pares, metade. $\varphi(9) = 6$: saem $3, 6, 9$, um terço. $\varphi(12) = 4$: ficam $1, 5, 7, 11$; e $12 \cdot \dfrac12 \cdot \dfrac23 = 4$.</p>`)}
        ${F.demo("Em geral: três passos", R`<p><b>Primo:</b> $\varphi(p) = p - 1$. <b>Potência de primo:</b> de $1$ a $p^{k}$, têm fator comum com $p^{k}$ exatamente os múltiplos de $p$, que são $p^{k-1}$; logo $\varphi(p^{k}) = p^{k} - p^{k-1} = p^{k}\left(1 - \dfrac1p\right)$.</p><p><b>Produto de primos entre si:</b> se $\text{mdc}(m, n) = 1$, o teorema chinês (${F.ret("matematica/TNO01")}) casa cada $x$ de $1$ a $mn$ com o par (resto por $m$, resto por $n$), sem repetição e sem sobra. E $x$ é primo com $mn$ exatamente quando é primo com $m$ e com $n$, isto é, quando os dois restos o são. Há $\varphi(m)$ escolhas para um resto e $\varphi(n)$ para o outro: $\varphi(mn) = \varphi(m)\,\varphi(n)$. Juntando os três passos sai a fórmula. $\blacksquare$</p>`)}
        ${F.formula(R`\varphi(n) = n \left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right) \cdots \left(1 - \frac{1}{p_r}\right)`, "p₁, …, p_r: os primos diferentes que dividem n")}
        ${M.tabela(["n", "φ(n)"], [[2, 1], [3, 2], [4, 2], [5, 4], [6, 2], [7, 6], [8, 4], [9, 6], [10, 4], [12, 4], [15, 8], [16, 8]], D, { w: 40 })}`),
      F.secao("euler", "O teorema de Euler", R`<div id="lab-euler"></div>
        ${F.caixa("ideia", R`<p>Se $\text{mdc}(a, n) = 1$, então $a^{\varphi(n)} \equiv 1 \pmod{n}$.</p>`, "Enunciado")}
        ${F.formula(R`\text{mdc}(a, n) = 1 \;\Longrightarrow\; a^{\varphi(n)} \equiv 1 \pmod{n}`, "teorema de Euler")}
        ${F.demo("Com números primeiro: n = 10, a = 3", R`<p>Os primos com $10$ são $1, 3, 7, 9$. Multiplique todos por $3$: $3, 9, 21, 27$, com restos $3, 9, 1, 7$: os mesmos quatro, em outra ordem. Multiplicando tudo: $3^{4} \cdot (1 \cdot 3 \cdot 7 \cdot 9) \equiv 1 \cdot 3 \cdot 7 \cdot 9 \pmod{10}$. O produto $189$ é primo com $10$ e pode ser cancelado: $3^{4} \equiv 1$.</p>`)}
        ${F.demo("Em geral", R`<p>Sejam $r_1, \dots, r_{\varphi(n)}$ os números de $1$ a $n$ primos com $n$. Se $\text{mdc}(a, n) = 1$, os produtos $a r_1, \dots, a r_{\varphi(n)}$ são primos com $n$ e deixam restos diferentes (se $a r_i \equiv a r_j$, cancela-se $a$). São, portanto, os mesmos $r_i$ em outra ordem. Multiplicando: $a^{\varphi(n)} \cdot r_1 \cdots r_{\varphi(n)} \equiv r_1 \cdots r_{\varphi(n)} \pmod{n}$, e o produto dos $r_i$ pode ser cancelado. $\blacksquare$ É a prova do rearranjo de Fermat (${F.ret("matematica/TNO02")}), trocando "todos os restos não nulos" por "os restos primos com $n$". Com $n = p$ primo, $\varphi(p) = p - 1$ e volta-se a Fermat.</p>`)}
        ${F.caixa("pegadinha", R`<p><b>Sem $\text{mdc}(a, n) = 1$, nada feito.</b> Nenhuma potência de $2$ deixa resto $1$ por $10$.</p><p><b>$\varphi(mn) = \varphi(m)\varphi(n)$ só para $m$ e $n$ primos entre si.</b> $\varphi(4) = 2$, mas $\varphi(2) \cdot \varphi(2) = 1$.</p><p><b>$\varphi(n)$ funciona, mas pode não ser o menor expoente.</b> $7^{4} \equiv 1 \pmod{100}$, bem antes do $40$. O menor expoente é sempre um divisor de $\varphi(n)$ (é o assunto do tema sobre ordem).</p>`, "Pegadinha")}
        ${F.caixa("fisico", R`<p>Roteiro para "resto de $a^{E}$ por $n$": (1) confira que $\text{mdc}(a, n) = 1$; (2) calcule $\varphi(n)$; (3) troque $E$ pelo resto de $E$ por $\varphi(n)$; (4) termine à mão, procurando uma potência pequena que já dê $1$. Se o expoente for outra potência (uma torre), o passo 3 é um problema do mesmo tipo, com módulo $\varphi(n)$: desça um andar de cada vez.</p>`, "Pense como matemático")}
        ${F.caixa("olimpiada", R`<p>Em olimpíada, Euler aparece em "últimos algarismos" (módulos $100$ e $1000$), em torres de potências e em problemas de existência, como "prove que existe um múltiplo de $n$ da forma…": escolhe-se o expoente $\varphi$ de um módulo bem pensado (às vezes $9n$, às vezes uma potência de $n$). As propriedades da própria $\varphi$ (é par, é multiplicativa, a soma nos divisores dá $n$) rendem problemas de contagem.</p>`, "Nível olimpíada")}
        ${F.caixa("ponte", R`<p>Os restos primos com $n$ formam, com a multiplicação, um grupo de $\varphi(n)$ elementos, e o teorema de Euler é o de Lagrange aplicado a ele. É também a conta por trás do sistema de criptografia RSA: com $n = pq$, quem conhece $p$ e $q$ calcula $\varphi(n) = (p - 1)(q - 1)$ e consegue desfazer uma potenciação módulo $n$; quem só conhece $n$ precisaria fatorá-lo.</p>`, "Ponte para a universidade")}`),
      F.secao("exemplos", "Exemplos resolvidos", exemplos),
      F.secao("resumo", "Resumo", R`<ul><li><b>$\varphi(n)$:</b> quantos números de $1$ a $n$ são primos com $n$.</li><li><b>Fórmula:</b> $n$ vezes o produto dos $\left(1 - \dfrac1p\right)$, nos primos $p$ de $n$.</li><li><b>Produto:</b> $\varphi(mn) = \varphi(m)\varphi(n)$ se $\text{mdc}(m, n) = 1$.</li><li><b>Euler:</b> $\text{mdc}(a, n) = 1 \Rightarrow a^{\varphi(n)} \equiv 1 \pmod{n}$. O expoente se reduz módulo $\varphi(n)$.</li><li><b>Valores úteis:</b> $\varphi(10) = 4$, $\varphi(100) = 40$, $\varphi(1000) = 400$.</li><li><b>Fatos:</b> $\varphi(n)$ é par para $n \ge 3$; a soma de $\varphi(d)$ nos divisores de $n$ é $n$.</li></ul>`),
      F.secao("desafios", "Problemas", R`<p>Dezesseis problemas, do mais fácil ao mais difícil. Em cada um: dica 1, dica 2 e só depois a resolução. Os de "prove que" não têm correção automática: escreva a demonstração no papel e compare.</p>` + exs.join("") + chefao),
    ].join("");
  },
  montar(F) {
    let e = document.getElementById("lab-totiente"); e.outerHTML = F.lab("Função φ: os números de 1 a n sem fator comum com n", "lab-totiente"); SIM.olTotiente(document.getElementById("lab-totiente"), F);
    e = document.getElementById("lab-euler"); e.outerHTML = F.lab("Euler: as potências de a módulo n e o expoente φ(n)", "lab-euler"); SIM.olEuler(document.getElementById("lab-euler"), F);
  },
});
