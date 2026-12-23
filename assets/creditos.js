/* Página "Créditos e licenças" (#/creditos) e a linha de crédito no fim dos temas que usam material de terceiros.
   Decisões do autor (03/12/2026): material adaptado da Wikipedia, do Wiktionary e do Wikisource: CC BY-SA 4.0; módulos F a J da Química
   (dados da OpenStax e da LibreTexts): CC BY-NC-SA 4.0, à parte; o código do site não tem licença aberta.
   A licença de cada fonte foi lida na própria fonte (02/12/2026), nunca escrita de memória. Fonte nova entra na lista FONTES, com a licença lida na página dela.
   A página é aberta a todos, inclusive ao visitante: crédito não se tranca. Ela não mostra conteúdo de nenhuma matéria. */
(function () {
  "use strict";
  const J = (window.JARVIS = window.JARVIS || {});
  const C = (window.CREDITOS = {});
  const BYSA = "https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br", NCSA = "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br";
  const a = (href, txt) => `<a href="${href}" target="_blank" rel="noopener">${txt}</a>`;

  /* [fonte, endereço, licença (como a fonte declara), o que o site usa dela] por parte do site */
  C.FONTES = [
    { parte: "Química", itens: [
      ["Wikipedia em inglês", "https://en.wikipedia.org/", "CC BY-SA 4.0 (e GFDL)", "valores de tabela e fatos dos módulos E a J, dos experimentos e da tabela periódica (ano e autor das descobertas, meias-vidas, usos dos elementos), em texto próprio e traduzido"],
      ["OpenStax: Chemistry 2e, Organic Chemistry, Biology 2e e Microbiology", "https://openstax.org/", "CC BY-NC-SA 4.0", "valores de tabela dos módulos F a J e de três experimentos, EQ08, EQ09 e EQ11 (entalpias, constantes de equilíbrio, potenciais, pKa, Kps) e exemplos refeitos com outros números; nenhum trecho do texto dos livros foi copiado para os temas. Acesso gratuito em openstax.org"],
      ["Chemistry LibreTexts", "https://chem.libretexts.org/", "CC BY-NC-SA 4.0", "alguns valores de tabela do módulo F"],
      ["PubChem (NIH/NLM)", "https://pubchem.ncbi.nlm.nih.gov/", "informação do governo dos EUA, em domínio público; pede reconhecimento", "propriedades dos elementos da tabela periódica, estruturas e nomes das moléculas"],
      ["NIST: Chemistry WebBook, CCCBDB e Atomic Weights", "https://www.nist.gov/", "© U.S. Secretary of Commerce, direitos reservados", "só valores numéricos avulsos, com a fonte citada: ângulos de ligação das moléculas, algumas propriedades de gases e a conferência das massas atômicas"],
    ] },
    { parte: "Russo", itens: [
      ["Wiktionary em inglês", "https://en.wiktionary.org/", "CC BY-SA 4.0 (e GFDL)", "formas das palavras (declinações e conjugações), acento, pronúncia, definições e frases de exemplo"],
      ["Wikipedia em inglês", "https://en.wikipedia.org/", "CC BY-SA 4.0 (e GFDL)", "alfabeto, fonologia e regras de gramática"],
      ["Tatoeba", "https://tatoeba.org/", "CC BY 2.0 FR (algumas frases em CC0)", "frases dos temas de leitura e as falas dos personagens da aba Conversação; o autor e o número de cada frase aparecem na página que a usa"],
      ["Wikisource (russo e inglês)", "https://wikisource.org/", "textos em domínio público", "fábulas na versão de L. Tolstói e a tradução inglesa de Leo Wiener (1904)"],
    ] },
    { parte: "Alemão", itens: [
      ["Wikipedia em inglês", "https://en.wikipedia.org/", "CC BY-SA 4.0 (e GFDL)", "alfabeto, tabelas de sons, regras de ortografia e de gramática"],
      ["Wiktionary em inglês", "https://en.wiktionary.org/", "CC BY-SA 4.0 (e GFDL)", "pronúncia, classe, gênero, plural, declinação, definições e frases de exemplo das palavras; apêndice de falsos amigos entre o inglês e o alemão; caixas de números dos verbetes (aba Números)"],
      ["Tatoeba", "https://tatoeba.org/", "CC BY 2.0 FR", "frases dos temas de leitura e as falas dos personagens da aba Conversação; o autor e o número de cada frase aparecem na página que a usa"],
      ["Wikisource (alemão e inglês)", "https://wikisource.org/", "textos em domínio público", "um conto dos irmãos Grimm (Kinder- und Hausmärchen, edição de 1857) e a tradução inglesa de Margaret Hunt (1884); sete frases de A. Einstein, Zur Elektrodynamik bewegter Körper (Annalen der Physik, 1905), e a tradução inglesa de Meghnad Saha (1920)"],
    ] },
    { parte: "Japonês", itens: [
      ["Wikipedia em inglês", "https://en.wikipedia.org/", "CC BY-SA 4.0 (e GFDL)", "tabelas do hiragana e do katakana, leitura (romanização Hepburn), pronúncia e regras de escrita; lista dos kanji do primeiro ano com sentido e leituras; frases sobre kanji, leituras on e kun, okurigana e furigana; frases de exemplo com transliteração, regras de gramática, tabelas de partículas, pronomes, demonstrativos e verbos"],
      ["Wiktionary em inglês", "https://en.wiktionary.org/", "CC BY-SA 4.0 (e GFDL)", "o kana de cada leitura dos kanji, as definições das palavras em katakana e do vocabulário da aba Leitura, e os exemplos dos verbetes de gramática (um verbete por kanji ou palavra)"],
      ["Tatoeba", "https://tatoeba.org/", "CC BY 2.0 FR", "frases dos temas de leitura e as falas dos personagens da aba Conversação, com a furigana revisada no Tatoeba; o autor e o número de cada frase aparecem na página que a usa"],
    ] },
    { parte: "Sânscrito", itens: [
      ["Wikipedia em inglês", "https://en.wikipedia.org/", "CC BY-SA 4.0 (e GFDL)", "escrita devanágari, gramática, compostos, numerais e métrica"],
      ["Wiktionary em inglês", "https://en.wiktionary.org/", "CC BY-SA 4.0 (e GFDL)", "tabelas de declinação e de conjugação, definições, o apêndice de sandhi e a tabela dos números de 1 a 100 (Module:number list/data/sa) da aba Números"],
      ["Wikisource (sânscrito e inglês)", "https://wikisource.org/", "textos em domínio público", "Bhagavad Gita (capítulos 1 e 2); W. D. Whitney, Sanskrit Grammar; traduções de Annie Besant (1922) e de Edwin Arnold (1885)"],
      ["Tatoeba", "https://tatoeba.org/", "CC BY 2.0 FR", "as falas dos personagens da aba Conversação; o autor e o número de cada frase aparecem na página"],
    ] },
    { parte: "Física e Matemática", itens: [
      ["Texto, problemas, figuras e simulações", "", "do autor do site", "escritos para o site; resultados conhecidos da matemática aparecem marcados como clássicos"],
    ] },
    { parte: "Modo Ultimate (só do ADM)", itens: [
      ["Open-Meteo", "https://open-meteo.com/", "dados sob CC BY 4.0; API gratuita só para uso não comercial", "temperatura de agora, máxima, mínima e chance de chuva da cidade que o ADM escolher (com o link ao lado do dado), e a busca da cidade"],
      ["Spotify (reprodutor incorporado)", "https://open.spotify.com/", "conteúdo do Spotify, tocado no reprodutor deles", "só aparece quando o ADM põe um link de open.spotify.com; o site não guarda nem copia nenhuma música"],
    ] },
    { parte: "Ábaco: lições do capítulo 1 (Como usar o ábaco)", itens: [
      ["Wikipedia em inglês: “Soroban”", "https://en.wikipedia.org/wiki/Soroban", "CC BY-SA 4.0 (e GFDL)", "partes do soroban, valor das contas, pontos, haste das unidades e decimais, em tradução do site"],
      ["Wikibooks em inglês: “Traditional Abacus and Bead Arithmetic”", "https://en.wikibooks.org/wiki/Traditional_Abacus_and_Bead_Arithmetic", "CC BY-SA 4.0 (lida no rodapé das páginas)", "a tabela das regras de somar e tirar, os passos da divisão, da multiplicação e da raiz quadrada e o exercício 123456789, em tradução do site"],
    ] },
    { parte: "Barra Bônus", itens: [
      ["Wikipedia em inglês: “Soroban”", "https://en.wikipedia.org/wiki/Soroban", "CC BY-SA 4.0 (e GFDL)", "como se lê o ábaco japonês (contas de 5 e de 1, barra, pontos e haste das unidades), em tradução do site"],
    ] },
  ];
  C.PROGRAMAS = [
    ["KaTeX 0.16.11", "fórmulas", "MIT", "assets/katex/LICENSE-katex.txt"],
    ["mhchem para KaTeX", "fórmulas químicas (\\ce)", "MIT (adaptação do KaTeX) e Apache 2.0 (mhchem original)", "assets/katex/contrib/LICENSE-mhchem.txt"],
    ["Inter", "fonte do texto", "SIL Open Font License 1.1", "assets/fonts/LICENSE-inter.txt"],
    ["Lora", "fonte dos detalhes em itálico e, se escolhida na engrenagem, do texto", "SIL Open Font License 1.1", "assets/fonts/LICENSE-lora.txt"],
    ["Atkinson Hyperlegible", "fonte de leitura fácil, se escolhida na engrenagem", "SIL Open Font License 1.1", "assets/fonts/LICENSE-atkinson-hyperlegible.txt"],
    ["Noto Sans Devanagari", "fonte do sânscrito", "SIL Open Font License 1.1", "assets/fonts/LICENSE-noto-sans-devanagari.txt"],
    ["Noto Sans JP", "fonte do japonês (recortada: só os caracteres que o site usa)", "SIL Open Font License 1.1", "assets/fonts/LICENSE-noto-sans-jp.txt"],
    ["UnifrakturMaguntia", "letras góticas", "SIL Open Font License 1.1", "assets/fonts/LICENSE-unifrakturmaguntia.txt"],
  ];

  /* experimentos que usam tabelas vindas da OpenStax: potenciais padrão (SIM.ELETRO) e indicadores (SIM.ANA.IND) */
  C.EQ_OPENSTAX = ["EQ08", "EQ09", "EQ11"];
  C.TATOEBA = ["RL01", "RL02", "RL03", "RL06"]; /* temas de leitura do russo com frases do Tatoeba */
  C.TATOEBA_DE = ["DL01", "DL02", "DL03"]; /* temas de leitura do alemão com frases do Tatoeba */
  C.TATOEBA_JA = ["JL01", "JL02", "JL03", "JL06", "JL07"]; /* temas de leitura do japonês com frases do Tatoeba */
  /* linha curta no fim do tema: só nos temas que usam material de terceiros com licença de compartilhar igual */
  C.tipo = (info) => {
    if (!info) return null;
    if (info.mat === "russo" || info.mat === "sanscrito" || info.mat === "alemao" || info.mat === "japones" || info.mat === "abaco") return "wiki";
    if (info.mat === "quimica") { if (/^[F-J]\d/.test(info.cod) || C.EQ_OPENSTAX.includes(info.cod)) return "ncsa"; if (/^E\d/.test(info.cod) || /^EQ\d/.test(info.cod)) return "wiki"; }
    return null;
  };
  C.linha = (info) => {
    const t = C.tipo(info); if (!t) return "";
    const de = info.mat === "quimica" ? "da Wikipedia" : info.mat === "abaco" ? "da Wikipedia e do Wikibooks" : info.mat === "russo" || info.mat === "alemao" ? "do Wiktionary e da Wikipedia" : "da Wikipedia e do Wiktionary";
    const mais = t === "ncsa" ? ` e da OpenStax (${a(NCSA, "CC BY-NC-SA 4.0")}, uso não comercial)` : (info.mat === "russo" && C.TATOEBA.includes(info.cod)) || (info.mat === "alemao" && C.TATOEBA_DE.includes(info.cod)) || (info.mat === "japones" && C.TATOEBA_JA.includes(info.cod)) ? ` e frases do Tatoeba (${a("https://creativecommons.org/licenses/by/2.0/fr/deed.pt-br", "CC BY 2.0 FR")})` : "";
    return `<p class="cred-linha" data-cred="${t}">Este tema usa dados adaptados ${de} (${a(BYSA, "CC BY-SA 4.0")})${mais}. <a href="#/creditos">Créditos e licenças</a></p>`;
  };

  J.creditos = (el) => {
    const tab = (g) => `<section class="cod-linha cred-sec"><h2>${g.parte}</h2><table class="tb cred-tb"><thead><tr><th>Fonte</th><th>Licença</th><th>O que o site usa</th></tr></thead><tbody>${g.itens.map((x) => `<tr><td>${x[1] ? a(x[1], x[0]) : x[0]}</td><td>${x[2]}</td><td>${x[3]}</td></tr>`).join("")}</tbody></table></section>`;
    el.innerHTML = `<div class="jv jv-codigos jv-creditos">
      <header class="cod-cab"><a class="cod-volta" href="#/home">← tela inicial</a><h1>Créditos e licenças</h1><p>De onde vêm os dados do site e sob que licença cada parte pode ser usada.</p></header>
      <section class="cod-linha cred-sec"><h2>Licença do conteúdo do site</h2><ul>
        <li><b>Material adaptado da Wikipedia, do Wiktionary, do Wikisource e do Wikibooks</b> (valores de tabela, formas de palavras, frases de exemplo e traduções feitas a partir deles): ${a(BYSA, "Creative Commons Atribuição-CompartilhaIgual 4.0 (CC BY-SA 4.0)")}.</li>
        <li><b>Módulos F a J da Química e os experimentos EQ08, EQ09 e EQ11</b> (usam também dados da OpenStax e da LibreTexts): ${a(NCSA, "Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 (CC BY-NC-SA 4.0)")}, à parte do resto. Uso não comercial.</li>
        <li><b>O código do site</b> (motor, simulações, laboratórios e testes) e o texto, os problemas e as figuras escritos para ele <b>não têm licença aberta</b>: os direitos são do autor.</li></ul>
        <p class="cred-obs">As traduções para o português são do site e estão indicadas onde aparecem. O que mudou em relação à fonte: os dados foram escolhidos, traduzidos, arredondados quando o tema diz e postos em tabelas, exercícios e laboratórios.</p></section>
      ${C.FONTES.map(tab).join("")}
      <section class="cod-linha cred-sec"><h2>Aviso da OpenStax</h2>
        <p>Os livros da OpenStax trazem este aviso: <q lang="en">This book may not be used in the training of large language models or otherwise be ingested into large language models or generative AI offerings without OpenStax's prior written permission.</q></p>
        <p>Os dados dos módulos F a J foram coletados e conferidos com ferramentas automáticas, inclusive de inteligência artificial. O autor do site vai pedir a permissão por escrito à OpenStax; enquanto a resposta não chega, o uso feito fica declarado aqui, e a lista dos dados que vêm dela está no arquivo <code>docs/DADOS_OPENSTAX_LIBRETEXTS.md</code> do repositório.</p></section>
      <section class="cod-linha cred-sec"><h2>Programas e fontes de terceiros</h2><table class="tb cred-tb"><thead><tr><th>Componente</th><th>Para quê</th><th>Licença</th></tr></thead><tbody>${C.PROGRAMAS.map((x) => `<tr><td>${x[0]}</td><td>${x[1]}</td><td><a href="${x[3]}" target="_blank" rel="noopener">${x[2]}</a></td></tr>`).join("")}</tbody></table>
        <p class="cred-obs">As estruturas das moléculas foram preparadas com o RDKit (licença BSD), que não é distribuído com o site.</p></section>
      <p class="jv-volta"><a href="#/home">← tela inicial</a></p></div>`;
  };
})();
