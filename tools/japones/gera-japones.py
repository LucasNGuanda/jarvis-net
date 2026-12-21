#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Gera assets/sims/japones/dados.js (SIM.JA) a partir de tools/japones/dadosJA.json. Só grava sem erro.
À mão ficam só: a tradução para o português das frases de regra (NOTAS_PT, declarada na tela como tradução do site)
e os nomes em português das linhas. Letra, leitura e pronúncia vêm das tabelas das fontes.
Conferências que impedem a gravação:
  1. katakana = hiragana + 0x60 no Unicode, letra por letra (confere o par que a tabela da fonte dá);
  2. toda letra com marca se decompõe (Unicode, NFD) em letra da tabela + dakuten (U+3099) ou handakuten (U+309A);
  3. todo som combinado é letra da coluna i + ゃ, ゅ ou ょ pequeno, e a regra de leitura do site refaz a leitura da fonte;
  4. a leitura (Hepburn) da tabela de romanização é igual à da tabela do hiragana, e toda letra tem pronúncia;
  5. a vogal de cada coluna (a, i, u, e, o) é a última letra da leitura; contagens 46 + 2 antigas, 25, 36."""
import json, os, re, sys, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
# formas que a fonte do site não desenha (tools/japones/glifos-dic.py, conferido na fonte inteira): não vão para o site
GL = json.load(open(os.path.join(AQUI, "glifos-dic.json"), encoding="utf-8"))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
D = json.load(open(os.path.join(AQUI, "dadosJA.json"), encoding="utf-8"))
erros = []
def exige(c, msg):
    if not c: erros.append(msg)

VOG = "aiueo"
PEQ = {"ゃ": "a", "ゅ": "u", "ょ": "o"}
ipa = D["kana"]["ipa"]

# tradução do site das frases de regra (a frase em inglês da fonte vai ao lado, na tela)
NOTAS_PT = {
 "go_final": "Em contraste, a língua japonesa é consistentemente de núcleo no fim.",
 "go_verbo": "A razão é que, em japonês, as frases (fora uma ou outra frase invertida ou com um acréscimo depois) terminam sempre num verbo (ou em outra palavra predicativa, como os verbos adjetivos, os substantivos adjetivos e os verbos auxiliares); as únicas exceções são umas poucas partículas de fim de frase, como ka, ne e yo.",
 "go_ka": "A partícula ka transforma uma afirmação em pergunta, enquanto as outras exprimem a atitude de quem fala diante da afirmação.",
 "go_artigo": "Note que o japonês não tem artigos, e que a ordem diferente das palavras dispensa o pronome relativo \"que\" (who).",
 "go_topico": "Na pragmática do discurso, o termo tópico se refere àquilo de que um trecho do discurso trata.",
 "go_duas": "A partir do japonês médio, a gramática evoluiu de modo a distinguir explicitamente os tópicos dos não tópicos. Isso é feito por duas partículas distintas (palavras curtas que não mudam de forma).",
 "go_ga_wa": "Uma vez que um referente foi estabelecido como tópico do monólogo ou do diálogo em curso, no japonês moderno (formal) a marca dele muda de ga para wa.",
 "go_cao": "Para explicar melhor a diferença, a primeira frase pode ser traduzida por \"Há um cachorro comendo um sanduíche\", e a segunda por \"Falando do cachorro, ele está comendo um sanduíche\".",
 "go_cao2": "A primeira frase responde à pergunta \"O que está acontecendo?\", e a segunda responde à pergunta \"O que o cachorro está fazendo?\"",
 "go_omite": "O sujeito gramatical é comumente omitido em japonês.",
 "go_omite2": "O sujeito é mencionado quando um tópico é introduzido, ou em situações em que a omissão poderia causar ambiguidade.",
 "go_omite3": "A frase do exemplo seria dita, muito provavelmente, no meio de um discurso, em que quem \"foi ao Japão\" já está claro pelo que foi dito (ou escrito) antes.",
 "go_espaco": "Como o chinês e o coreano clássico, o japonês escrito em geral não separa as palavras com espaços; a sua natureza aglutinante, além disso, torna o conceito de palavra bem diferente do das palavras do inglês.",
 "go_frase": "Cada sintagma tem uma única palavra portadora de sentido, seguida de uma fila de sufixos, verbos auxiliares e partículas que modificam o sentido dela e indicam o seu papel gramatical.",
 "go_copula": "A cópula da se comporta de modo muito parecido com um verbo ou um adjetivo quanto à conjugação.",
 "go_cop_sem": "Note que a cópula não tem formas potencial, causativa nem passiva, tal como os adjetivos.",
 "go_ja": "Nas conjugações continuativas, de wa (では) é muitas vezes contraído na fala em ja (じゃ); em certos tipos de fala informal, ja é preferível a de wa, ou é a única possibilidade.",
 "kj_def": "[Os kanji] são caracteres chineses logográficos, adaptados historicamente das escritas chinesas, usados na escrita do japonês.",
 "kj_com_kana": "Eles foram uma parte importante do sistema de escrita japonês no tempo do japonês antigo e ainda são usados hoje, junto com as escritas silábicas (fonográficas) derivadas depois, o hiragana e o katakana.",
 "kj_duas": "A maioria dos kanji tem duas pronúncias: kun'yomi, baseada nos sons do japonês vernáculo, em que o kanji é muitas vezes transcrito foneticamente com furigana; e on'yomi, baseada na imitação do som original do chinês médio, de quando foi emprestado do chinês escrito.",
 "kj_leituras": "Um mesmo kanji pode ser usado para escrever uma ou mais palavras ou morfemas diferentes, o que leva a pronúncias diferentes, as \"leituras\".",
 "kj_categ": "As leituras são classificadas em kun'yomi (訓読み, literalmente \"leitura do sentido\"), japonesa nativa, ou on'yomi (音読み, literalmente \"leitura do som\"), emprestada do chinês.",
 "kj_ambas": "A maioria dos kanji tem pelo menos uma leitura de cada categoria, embora alguns tenham só uma, como kiku (菊, \"crisântemo\", leitura on) ou iwashi (鰯, \"sardinha\", leitura kun); os kanji criados no Japão (kokuji) muitas vezes só têm leituras kun'yomi.",
 "kj_sei": "Alguns kanji comuns têm dez ou mais leituras possíveis; o exemplo comum mais complexo é 生, que se lê sei, shō, nama, ki, o-u, i-kiru, i-kasu, i-keru, u-mu, u-mareru, ha-eru e ha-yasu: oito leituras básicas (as duas primeiras são on, o resto é kun), ou 12 se os verbos aparentados forem contados em separado.",
 "kj_kyo": "Por exemplo, 今日 se lê quase sempre kyō, \"hoje\", mas na escrita formal se lê konnichi, \"hoje em dia\".",
 "kj_oku_sempre": "Um kanji sozinho seguido de okurigana (hiragana que faz parte da palavra), como os sufixos que se flexionam e formam verbos e adjetivos nativos, por exemplo 赤い (akai; vermelho) e 見る (miru; ver), indica sempre kun'yomi.",
 "kj_taberu": "O okurigana pode indicar qual kun'yomi usar, como em 食べる (ta-beru) contra 食う (ku-u), os dois \"comer\"; mas isso nem sempre basta, como em 開く, que pode ser lido a-ku ou hira-ku, os dois \"abrir\".",
 "kj_comp": "Os compostos de kanji (jukuji), em especial os yojijukugo, usam em geral, mas não sempre, o on'yomi, em geral (mas não sempre) o kan-on.",
 "kj_niku": "牛肉 (gyū-niku; carne de boi) e 羊肉 (yō-niku; carne de carneiro) têm leituras on-on, mas 豚肉 (buta-niku; carne de porco) e 鶏肉 (tori-niku; carne de ave) têm leituras kun-on.",
 "kj_kunkomp": "Exemplos de compostos lidos só com kun'yomi: 手紙 (tegami; carta), 日傘 (higasa; sombrinha) e o famoso 神風 (kamikaze; vento divino).",
 "kj_sozinho": "Um kanji isolado é lido tipicamente com o kun'yomi; as exceções incluem os on'yomi 愛 (ai; amor), 禅 (Zen) e 点 (ten; marca, ponto).",
 "kj_kin": "Nos kanji com mais de uma leitura isolada comum, como 金, que pode ser lido kin (ouro) ou kane (dinheiro, metal), só o contexto decide a leitura pretendida.",
 "kj_norte": "Sozinhos, 北 (norte) e 東 (leste) usam os kun'yomi kita e higashi, mas 北東 (nordeste) usa o on'yomi hokutō.",
 "kj_sensei": "Também há inconsistências entre os compostos: 生 se lê sei em 先生 (sensei; professor) mas shō em 一生 (isshō; a vida inteira), os dois on'yomi.",
 "kj_jozu": "Um exemplo é 上手, que pode ser lido de três modos: jōzu (hábil), uwate (parte de cima) ou kamite (o lado esquerdo do palco, visto da plateia). Além disso, 上手い tem a leitura umai (hábil).",
 "kj_ashita": "De modo mais sutil, 明日 tem três leituras, todas \"amanhã\": ashita (informal), asu (polida) e myōnichi (formal).",
 "kj_kyoiku": "Os kyōiku kanji (教育漢字, \"kanji da educação\") são os 1.026 primeiros kanji que as crianças japonesas aprendem na escola primária, do primeiro ao sexto ano.",
 "kj_joyo": "Os jōyō kanji (常用漢字, kanji de uso regular) são 2.136 caracteres: todos os kyōiku kanji e mais 1.110 ensinados nos anos seguintes da escola.",
 "kj_furi": "Por causa das ambiguidades, os kanji às vezes trazem a pronúncia daquele contexto escrita em caracteres pequenos chamados furigana (kana pequeno escrito em cima ou à direita do caractere, como em 振仮名 (ふりがな)) ou kumimoji (kana pequeno escrito na linha, depois do caractere). Isso vale em especial nos textos para crianças ou para estrangeiros que estão aprendendo.",
 "on_varias": "Um mesmo kanji pode ter vários on'yomi, que refletem as pronúncias chinesas de épocas ou regiões diferentes.",
 "on_uso": "Em geral, os on'yomi são usados em palavras técnicas e compostas, na maioria empréstimos da China antiga, enquanto o kun'yomi nativo é usado em palavras simples, sozinhas.",
 "on_jukugo": "Os on'yomi aparecem sobretudo nas palavras compostas de vários kanji (熟語, jukugo), muitas delas resultado da adoção, junto com os próprios kanji, de palavras chinesas para conceitos que não existiam em japonês ou que não se diziam com a mesma elegância com palavras nativas.",
 "on_forma": "Assim, a maioria dos on'yomi tem duas moras (batidas), e a segunda é o alongamento da vogal da primeira (para ei, ō ou ū), a vogal i, uma das sílabas ku, ki, tsu, chi, fu (esta, histórica; depois se fundiu em ō e ū) ou o n moraico, escolhidas por se aproximarem das consoantes finais do chinês médio.",
 "kun_def": "[O kun'yomi] é o modo de ler os kanji com a palavra japonesa nativa que correspondia ao sentido do caractere chinês quando ele foi introduzido.",
 "kun_uso": "Em geral, as leituras kun'yomi são usadas em palavras simples, sozinhas, inclusive na maioria dos verbos, enquanto as on'yomi são usadas em palavras compostas, técnicas.",
 "kun_tam": "A maioria dos kun'yomi de substantivo ou de adjetivo tem duas ou três sílabas, e os de verbo costumam ter de uma a três, sem contar o hiragana que vem depois, chamado okurigana.",
 "kun_oku": "O okurigana não é considerado parte da leitura interna do caractere, embora faça parte da leitura da palavra.",
 "kun_sem": "Como nos on'yomi, pode haver vários kun'yomi para o mesmo kanji, e alguns kanji não têm kun'yomi nenhum.",
 "kun_leste": "Por exemplo, o caractere de leste, 東, tem o on'yomi tō, do chinês médio tung. Mas o japonês já tinha duas palavras para \"leste\": higashi e azuma. Assim, o kanji 東 ganhou essas duas leituras como kun'yomi.",
 "oku_def": "[Okurigana] são sufixos em kana que vêm depois dos radicais em kanji nas palavras escritas do japonês.",
 "oku_dois": "Eles servem a dois propósitos: flexionar adjetivos e verbos, e forçar um kanji a ter um sentido específico e a ser lido de um certo modo.",
 "oku_ex": "Por exemplo, o verbo na forma simples 見る (miru, \"ver\") passa ao passado 見た (mita, \"viu\"): 見 é o radical em kanji, e る e た são okurigana, escritos em hiragana.",
 "oku_hira": "No uso moderno, o okurigana é escrito quase sempre em hiragana; no passado o katakana também era comum.",
 "fu_def": "[Furigana] é um auxílio de leitura do japonês: kana pequeno (hiragana ou katakana), em geral impresso em cima ou ao lado do kanji, ou às vezes de outros caracteres, para indicar a pronúncia ou, em alguns casos, o sentido.",
 "fu_uso": "[No japonês moderno,] é usado em geral em materiais para crianças ou para quem está aprendendo, ou para indicar leituras raras, fora do padrão ou ambíguas.",
 "fu_hira": "O furigana é escrito quase sempre em hiragana, embora em certos casos venha em katakana.",
 "fu_onde": "No texto vertical (tategaki, 縦書き), o furigana fica em geral à direita do texto; no horizontal (yokogaki, 横書き), em geral em cima do texto.",
 "fu_ex": "No exemplo acima, 日本語 são os kanji e にほんご é o furigana, escrito em hiragana para indicar a pronúncia.",
 "fu_tam": "O furigana tem em geral um tamanho tal que 2 letras de kana cabem em cima de 1 kanji.",
 "mora": "Com poucas exceções, cada mora do japonês é representada por um caractere (ou por um dígrafo) em cada sistema.",
 "dakuten": "Com a marca dakuten ( ゛), uma consoante surda vira sonora: k→g, ts/s→z, t→d, h/f→b e ch/sh→j (e também u→v(u)).",
 "handakuten": "O hiragana que começa com som de h (ou f) também pode receber a marca handakuten ( ゜), que troca o h (f) por p.",
 "yoon": "Uma versão pequena do hiragana de ya, yu ou yo (ゃ, ゅ ou ょ) pode ser acrescentada ao hiragana que termina em i.",
 "yoon2": "Isso troca o som da vogal i por um deslize (palatalização) para a, u ou o.",
 "sokuon": "Um tsu pequeno, っ, chamado sokuon, indica que a consoante seguinte é geminada (dobrada).",
 "sokuon_n": "Mas ele não serve para dobrar um n: para isso põe-se o n sozinho (ん) antes da sílaba, como em みんな (minna, \"todos\").",
 "ha": "は é pronunciado [wa] quando usado como partícula (nos outros casos, [ha]).",
 "he": "へ é pronunciado [e] quando usado como partícula (nos outros casos, [he]).",
 "wo": "を é transliterado como o no Hepburn modificado e no Kunrei, e como wo no Hepburn tradicional e no Nippon-shiki.",
 "grade": "Elas são pensadas como uma grade de 5 × 10 (gojūon, 五十音, \"cinquenta sons\").",
 "kata_parecidas": "Os caracteres shi シ, tsu ツ, so ソ e n ン são muito parecidos na letra impressa, a não ser pela inclinação e pela forma do traço.",
 "hep_wo": "Os caracteres em azul (na tabela da fonte: を e ヲ) raramente são usados fora do papel de partícula no japonês moderno.",
 "hep_longa": "No Hepburn, as combinações de vogais que formam um som longo costumam ser indicadas com um mácron (◌̄). Outras vogais vizinhas, como as separadas por uma fronteira de morfema, são escritas separadas.",
 "hep_emprest": "Nas palavras emprestadas de outras línguas, as vogais longas seguidas de um chōonpu (ー) são indicadas com mácron.",
 "hep_n": "Escreve-se n' (com apóstrofo) antes de vogais e de y.",
 "hep_sokuon": "Os sons de consoante alongada (ou \"geminada\") são marcados dobrando a consoante que vem depois de um sokuon, っ; nas consoantes que são dígrafos no Hepburn (sh, ts), só a primeira letra do grupo é dobrada, menos em ch, que é trocado por tch.",
 "hep_wa": "Quando は é usado como partícula, escreve-se wa.",
 "kt_uso": "No japonês moderno, o katakana é usado na maioria das vezes para transcrever palavras de línguas estrangeiras ou empréstimos (menos as palavras importadas historicamente do chinês), chamados gairaigo.",
 "kt_nomes": "Do mesmo modo, o katakana costuma ser usado para nomes de países, lugares estrangeiros e nomes de pessoas estrangeiras.",
 "kt_onomat": "O katakana também é usado para onomatopeias, palavras usadas para representar sons.",
 "kt_cient": "Termos técnicos e científicos, como os nomes de espécies de animais e plantas e de minerais, também costumam ser escritos em katakana.",
 "kt_empresas": "O katakana é usado com frequência (mas não sempre) para transcrever nomes de empresas japonesas.",
 "kt_placas": "O katakana é comum em placas, anúncios e outdoors.",
 "kt_ext": "Com mais frequência, elas [as vogais pequenas] são usadas no katakana em dígrafos estendidos, parecidos com os sons combinados, para transcrever para o japonês uma sílaba (ou mora) que não pode ser escrita com o katakana padrão.",
 "hep_ext": "Estas combinações são usadas principalmente para representar os sons de palavras de outras línguas.",
 "kj_lista": "Os kyōiku kanji (教育漢字, literalmente \"kanji da educação\") são os kanji que os alunos japoneses do ensino fundamental devem aprender do primeiro ao sexto ano.",
 "hep_antigas": "Os caracteres em vermelho (na tabela da fonte: ゐ, ゑ, ヰ, ヱ) são históricos e estão obsoletos no japonês moderno.",
}
NOTAS_PT.update({
 "pa_pos": "As partículas em japonês são pospostas: vêm logo depois do elemento que modificam.",
 "pa_leit": "A pronúncia e a grafia são diferentes nas partículas wa (は), e (へ) e o (を), e elas são romanizadas pela pronúncia, não pela grafia.",
 "pa_elef": "A oração zō-wa hana-ga nagai (象は鼻が長い) é famosa por parecer ter dois sujeitos. Ela não quer dizer simplesmente \"o nariz do elefante é comprido\", que se pode traduzir por zō-no hana-wa nagai (象の鼻は長い). Uma tradução mais literal seria \"(falando do) elefante, o nariz dele é comprido\".",
 "pa_foco": "Como aproximação abstrata e grosseira, a diferença entre wa e ga é uma questão de foco: wa põe o foco na ação da frase, isto é, no verbo ou adjetivo, enquanto ga põe o foco no sujeito da ação.",
 "pa_novo": "O marcador de tópico, wa, é usado para declarar ou afirmar algo. O marcador de sujeito, ga, é usado para informação nova, ou para pedir informação nova.",
 "pa_falando": "Nesse tipo de frase, a tradução fiel para o inglês usa construções como \"falando de X\" ou \"sobre o tópico X\".",
 "pa_enguia": "Uma piada comum entre linguistas mostra a insuficiência da tradução mecânica com a frase boku wa unagi da (僕はウナギだ), que pelo padrão se traduziria \"eu sou uma enguia\". No entanto, num restaurante essa frase pode ser usada com toda a naturalidade para dizer \"meu pedido é enguia\" (ou \"eu queria pedir enguia\"), sem nenhuma intenção de humor.",
 "pa_enguia2": "Isso acontece porque a frase deve ser lida literalmente \"quanto a mim, é enguia\", em que o que \"é enguia\" é o pedido de quem fala. O tópico da frase claramente não é o sujeito dela.",
 "pa_contr": "Ligado ao papel de wa de introduzir temas está o uso dele para contrastar o tópico atual e seus aspectos com outros tópicos possíveis e os aspectos deles. O padrão sugestivo é \"X, mas…\" ou \"quanto a X, …\".",
 "pa_indef": "Por causa da sua natureza contrastiva, o tópico não pode ser indefinido.",
 "pa_exaust": "Ao contrário de wa, a partícula de sujeito ga aponta o seu referente como o único que satisfaz o predicado.",
 "pa_pergunta": "A diferença entre as duas frases de exemplo fica mais fácil de entender pensando na pergunta a que cada uma poderia responder.",
 "pa_objga": "Com certos verbos, usa-se tipicamente ga em vez de o para marcar o que em inglês seria o objeto direto.",
 "pa_objga2": "Essas mesmas ideias se exprimem em japonês com adjetivos e verbos intransitivos que descrevem um sujeito, em vez de ações que acontecem a um objeto: \"ser possível\" (出来る, dekiru), \"ser desejado/desejável\" (ほしい, hoshii), \"ser gostado\" (好きだ, suki da), \"ser detestado\" (嫌いだ, kirai da).",
 "pa_wakaru": "Por exemplo, o verbo japonês wakaru (分かる) costuma ser glosado pelo verbo transitivo inglês \"to understand\" (entender). Mas wakaru é um verbo intransitivo que descreve um sujeito, e uma glosa mais literal seria \"ser compreensível\".",
 "pa_o": "O objeto direto dos verbos transitivos é indicado pela partícula de objeto o (を).",
 "pa_o2": "Essa partícula também pode significar \"através de\", \"ao longo de\" ou \"para fora de\" quando usada com verbos de movimento.",
 "pa_mo": "A partícula aditiva mo (も) pode ser usada para juntar nominais maiores e orações.",
 "pa_de": "A partícula instrumental geral é de (で), que se pode traduzir por \"usando\" ou \"por meio de\".",
 "pa_ni": "A partícula locativa geral é ni (に).",
 "pa_e": "Nessa função ela é intercambiável com e (へ).",
 "pa_to": "Para juntar substantivos, usa-se と to.",
 "pa_ya": "Para uma lista incompleta de itens, usa-se ya (や).",
 "pa_kara": "As quantidades são listadas entre \"de\" (から, kara) e \"até\" (まで, made).",
 "pa_kara2": "Como kara indica ponto de partida ou origem, tem um uso aparentado como \"porque\".",
 "pa_yori": "Yori também é usado no sentido de \"do que\".",
 "pa_cita": "A partícula to (と) é usada para destacar citações.",
 "pc_nide": "Ni e de podem, as duas, indicar lugar, correspondendo às preposições \"in\" ou \"at\" do inglês (em). Os usos delas são mutuamente exclusivos.",
 "pc_ni": "Ni, quando indica lugar, só é usada com verbos de estado, como iru, \"estar, existir\"; aru, \"estar, existir, ter\"; e sumu, \"morar, habitar\".",
 "pc_de": "De é usada com verbos de ação para dizer o lugar da ação, em oposição ao lugar onde se está.",
 "pc_nie": "Sempre que ni é usada com sentido de direção, é possível pôr e no lugar dela. Ni usada em outros sentidos não pode ser trocada por e.",
 "pc_dia": "Ela tem de ser usada com os dias da semana, como em 日曜日に京都にいきます (Nichiyoubi ni Kyoto ni ikimasu, \"vou a Quioto no domingo\"), em que ni marca tanto o dia da semana (日曜日) quanto o destino do movimento (京都).",
 "pc_gao": "Em alguns casos, ga e o parecem intercambiáveis. Por exemplo, com a forma tai, que significa \"querer\", é possível dizer qualquer uma das duas frases seguintes.",
 "pc_amigo": "(…) em que 友達 tomodachi, \"amigos\", é o objeto indireto de 会う au, \"encontrar\"; não é um destino.",
 "pc_comprar": "(…) em que 買いに kai ni, \"para comprar\", mostra finalidade ou intenção, e é um advérbio verbal; não é destino.",
 "pc_pref": "Para indicar direção, prefere-se e em vez de ni quando há por perto um ni usado sem sentido de direção.",
 "pa_ni2": "No entanto, ni tem outros usos: \"em (por muito tempo)\".",
 "pa_ni3": "\"Em (certo ano)\", \"em (certo momento)\".",
 "pa_de2": "Esta partícula também tem outros usos: \"em\" (lugar temporário).",
 "pa_de3": "\"Com\" ou \"em (no espaço de)\".",
 "pc_neru": "Gakkō-ni neru, ao pé da letra \"durmo para a escola\", não é usada em geral.",
 "pc_yato": "Ya é usada para listas incompletas, enquanto to é usada para as completas."})
NOTAS_PT.update({
 "nn_sem": "O japonês não tem gênero gramatical, número nem artigos; mas o demonstrativo \"esse, esses\" (その, sono) muitas vezes se traduz por \"o\".",
 "nn_neko": "Assim, os linguistas concordam que os substantivos japoneses não se flexionam: neko (猫) pode ser traduzido por \"gato\", \"gatos\", \"um gato\", \"o gato\", \"alguns gatos\" e assim por diante, conforme o contexto.",
 "nn_pref": "Os substantivos recebem prefixos de polidez (que não são considerados flexões): o- para os substantivos nativos e go- para os sino-japoneses.",
 "nn_massa": "Sem número gramatical, o japonês não distingue substantivos contáveis de incontáveis.",
 "nn_redup": "Um pequeno número de substantivos tem coletivos formados por reduplicação (às vezes com sonorização e processos parecidos, o rendaku); por exemplo: \"pessoa\" (人, hito) e \"pessoas\" (人々, hitobito).",
 "nn_colet": "As palavras japonesas que se referem a mais de uma coisa são coletivos, não plurais. Hitobito, por exemplo, quer dizer \"muita gente\" ou \"as pessoas em geral\"; nunca se usa para dizer \"duas pessoas\".",
 "nn_grupo": "Um número limitado de substantivos tem formas coletivas que se referem a grupos de pessoas. Exemplos: \"nós\" (私たち, watashi-tachi); \"vocês\" (あなたたち, anata-tachi); \"nós\" (menos formal, mais masculino) (僕ら, bokura).",
 "nn_tachi": "Os sufixos -tachi (達) e -ra (等) são de longe os sufixos coletivizadores mais comuns.",
 "nn_taro": "Eles não são, repita-se, sufixos de plural: tarō-tachi não quer dizer \"certo número de pessoas chamadas Taro\", e sim o grupo que inclui Taro. Conforme o contexto, tarō-tachi pode ser traduzido por \"Taro e os amigos\", \"Taro e os irmãos\", \"Taro e a família\", ou qualquer outro agrupamento lógico que tenha Taro como representante.",
 "nn_caso": "Os casos gramaticais em japonês são marcados por partículas postas depois dos substantivos.",
 "pn_sem": "Embora muitas gramáticas e livros didáticos falem em pronomes (代名詞, daimeishi), o japonês não tem pronomes de verdade.",
 "pn_mod": "A rigor, pronomes não podem receber adjetivos nem certas outras classes de palavras como modificadores, mas os daimeishi japoneses podem. Por exemplo, ao pé da letra \"ele alto\" (背の高い彼, se no takai kare) é gramatical em japonês.",
 "pn_aberta": "Além disso, ao contrário dos pronomes de verdade, os daimeishi japoneses não são uma classe fechada; novos daimeishi aparecem com frequência, e os antigos caem em desuso relativamente rápido ou mudam de nível de polidez com o tempo.",
 "pn_trad": "Um grande número de daimeishi que se referem a pessoas é traduzido por pronomes nos seus usos mais comuns.",
 "pn_raro": "Como os outros sujeitos, os daimeishi pessoais são pouco usados e têm pouca ênfase em japonês. Em parte porque as frases japonesas nem sempre pedem sujeito explícito, e em parte porque nomes ou títulos são usados muitas vezes onde numa tradução apareceriam pronomes.",
 "pn_ordem": "Os referentes possíveis dos daimeishi às vezes são limitados pela ordem em que aparecem.",
 "dm_series": "Os demonstrativos aparecem nas séries ko-, so- e a-. A série ko- (proximal) se refere a coisas mais perto de quem fala do que de quem ouve; a série so- (medial), a coisas mais perto de quem ouve; e a série a- (distal), a coisas distantes de quem fala e de quem ouve. Com do-, os demonstrativos viram a forma interrogativa correspondente.",
 "dm_antes": "Os demonstrativos limitam os substantivos, e por isso vêm antes deles; assim, kono hon (この本) para \"este / meu livro\" e sono hon (その本) para \"esse / seu livro\".",
 "dm_anaf": "Quando os demonstrativos se referem a coisas que nem quem fala nem quem ouve está vendo, ou a conceitos (abstratos), eles cumprem um papel aparentado, mas diferente, o anafórico. Os distais anafóricos são usados para informação que quem fala e quem ouve compartilham.",
 "dm_soko": "(Soko em vez de asoko) daria a entender que B não compartilha esse conhecimento sobre Sapporo, o que não combina com o sentido da frase.",
 "dm_medial": "Os mediais anafóricos são usados para falar de experiência ou conhecimento que quem fala e quem ouve não compartilham."})
NOTAS_PT.update({
 "vb_fim": "Os verbos (動詞, dōshi) em japonês ficam rigidamente presos ao fim da oração. Isso quer dizer que a posição do predicado é sempre o fim da frase.",
 "vb_tempos": "Os verbos têm dois tempos indicados pela conjugação: passado e não passado. A diferença de sentido entre presente e futuro não é indicada pela conjugação. Em geral não há ambiguidade, porque o contexto deixa claro se quem fala se refere ao presente ou ao futuro.",
 "vb_grupos": "No léxico, quase todo verbo japonês pertence a exatamente um dos três grupos regulares de conjugação a seguir.",
 "vb_2a": "Grupo 2a (上一段, kami ichidan, ao pé da letra \"uma linha de cima\"): verbos com radical terminado em -i. A forma terminal sempre rima com -iru. Exemplos: \"ver\" (見る, miru), \"vestir\" (着る, kiru).",
 "vb_2b": "Grupo 2b (下一段, shimo ichidan, ao pé da letra \"uma linha de baixo\"): verbos com radical terminado em -e. A forma terminal sempre rima com -eru. Exemplos: \"comer\" (食べる, taberu), \"dar\" (a alguém de posição mais baixa ou mais íntima) (くれる, kureru). (Alguns verbos do Grupo 1 se parecem com os do Grupo 2b, mas o radical deles termina em r-, não em -e.)",
 "vb_1": "Grupo 1 (五段, godan, ao pé da letra \"cinco linhas\"): verbos com radical terminado em consoante. Quando ela é r- e o verbo termina em -eru, a forma terminal não mostra se o verbo é do Grupo 1 ou do Grupo 2b; por exemplo, \"voltar\" (帰る, kaeru).",
 "vb_sa": "Grupo sa: tem um só membro, \"fazer\" (する, suru).",
 "vb_ka": "Grupo ka: também tem um só membro, \"vir\" (来る, kuru).",
 "vb_masu": "A terminação polida -masu se conjuga como um verbo do grupo 1, só que as formas negativas do imperfectivo e do perfectivo são, respectivamente, -masen e -masen deshita.",
 "vb_radicais": "As formas acima são só as formas-radical dos verbos; a elas é preciso juntar as várias terminações verbais para obter o verbo conjugado por inteiro.",
 "st_irr": "Forma irrealis (未然形, mizenkei), -a (e -ō): é usada no negativo simples (dos verbos) e nas construções causativa e passiva. O uso mais comum dessa forma é com o auxiliar -nai, que põe o verbo no negativo.",
 "st_cont": "Forma continuativa (連用形, ren'yōkei), -i: é usada num papel de ligação (um tipo de construção de verbos em série). É a forma-radical mais produtiva: recebe várias terminações e auxiliares, e pode até aparecer sozinha, num sentido parecido com o da terminação -te.",
 "st_term": "Forma terminal (終止形, shūshikei), -u: é usada no fim das orações, na posição de predicado. Também é chamada de forma simples (基本形, kihonkei) ou forma de dicionário (辞書形, jishokei): é a forma em que os verbos aparecem num dicionário.",
 "on_regra": "As conjugações de alguns verbos e adjetivos diferem das regras de formação prescritas por causa de mudanças eufônicas. Quase todas essas mudanças são, elas mesmas, regulares.",
 "on_iku": "Há uma outra mudança, irregular: \"ir\" (行く, iku), que tem uma forma continuativa excepcional: iki (行き) + te (て) → itte (行って), iki (行き) + ta (た) → itta (行った) etc.",
 "gi_exc": "Esse sistema de classificação funciona para todos os verbos japoneses, com três exceções: aru (ある) é um verbo de cinco linhas, e tanto shinai (しない) quanto konai (こない) são classificados como verbos irregulares.",
 "gi_ingenua": "Um porém de classificar os verbos com exatidão é que é preciso já conhecer a forma negativa do verbo. Na prática, as pessoas costumam aprender primeiro a forma simples.",
 "gi_erro": "Estratégias ingênuas como esta tendem a errar nos verbos de cinco linhas terminados em ru (る): especificamente, quando eles rimam com -iru ou -eru. Por isso, quando a estratégia ingênua conclui que um verbo é de uma linha, é mais eficiente confirmar a classificação num dicionário.",
 "gi_mais": "Há muito mais verbos de cinco linhas do que verbos de uma linha.",
 "gi_nao": "Os verbos que não rimam com -iru nem com -eru são verbos de cinco linhas.",
 "gi_iru": "Dos 112 verbos comuns em -iru listados no JMdict, 70 [cerca de 62%] são verbos de uma linha.",
 "gi_eru": "Dos 514 verbos comuns em -eru listados no JMdict, 485 [cerca de 94%] são verbos de uma linha.",
 "gi_2sil": "Verbos com kanji e 2 sílabas são inconclusivos. Por exemplo, ki-ru (切る) e mi-ru (見る) têm ambos 2 sílabas e pertencem a categorias diferentes (cinco linhas e uma linha, respectivamente).",
 "gi_homo": "Porém há muitos verbos que, apesar de terem a mesma grafia, têm sentidos diferentes e pertencem a grupos diferentes.",
 "gi_amb": "Porém a ambiguidade costuma desaparecer quando os verbos estão conjugados de algum modo, porque grupos diferentes se conjugam com pronúncias ligeiramente diferentes.",
 "gi_hira": "Os verbos escritos inteiramente em hiragana são verbos de cinco linhas. Por exemplo, \"levar um susto\" (びびる, bibiru) e \"cair para a frente\" (のめる, nomeru) são verbos de cinco linhas.",
 "gi_1oku": "Os verbos com kanji, 1 okurigana e 3 sílabas ou mais são verbos de cinco linhas. Por exemplo, \"prometer\" (契る, chi-gi-ru) e \"ridicularizar\" (嘲る, a-za-ke-ru) são verbos de cinco linhas.",
 "gi_2oku": "Os verbos com kanji e 2 okurigana costumam ser verbos de uma linha. Por exemplo, \"levantar-se\" (起きる, okiru) e \"comer\" (食べる, taberu) são verbos de uma linha.",
 "cj_grupo": "Nos verbos japoneses, o radical do verbo fica invariável em todas as conjugações. Mas os padrões de conjugação variam conforme a categoria do verbo. Por exemplo, shiru (知る) e kiru (着る) pertencem a categorias diferentes (godan e ichidan, respectivamente) e por isso seguem padrões diferentes. Assim, saber a categoria de um verbo é essencial para conjugá-lo.",
 "cj_dic": "Os verbos são conjugados a partir da sua \"forma de dicionário\", em que o último kana é retirado ou trocado de algum modo.",
 "cj_ichi": "Os verbos ichidan são mais simples de conjugar: o último kana, que é sempre ru (る), é simplesmente retirado ou trocado pelo sufixo adequado.",
 "cj_yomu": "Como se vê acima, o verbo godan \"ler\" (読む, yomu) tem um radical fixo, yo- (読〜), e um radical de conjugação que muda conforme a finalidade: yoma- (読ま〜, linha 1), yomi- (読み〜, linha 2), yomu (読む, linha 3), yome- (読め〜, linha 4) e yomo- (読も〜, linha 5). Ao contrário dos radicais godan, os radicais ichidan já são radicais de conjugação, e o último kana do radical fica fixo em todas as conjugações.",
})
NOTAS_PT.update({
 "pf_tempo": "A forma -ta em geral expressa tempo passado. Porém, em certos verbos, sobretudo na posição atributiva (antes de um substantivo), ela pode não ter nada a ver com tempo passado; ou, em certos usos, tem mais a ver com o aspecto perfeito, com algum tipo de conclusão, passada ou não.",
 "pf_regra": "A forma perfectiva é feita com a base onbinkei, seguida do sufixo ta/da (た・だ).",
 "pf_nakatta": "O passado do auxiliar negativo oriental -nai, que gramaticalmente é um adjetivo, é -nakatta (← -naku + atta).",
 "pf_tokyo": "Das formas acima, só -masen deshita e -nakatta desu são aceitas no japonês de Tóquio.",
 "ng_regra": "A forma negativa é feita com a base mizenkei, seguida do sufixo -nai (ない).",
 "ng_aru": "O negativo regular de aru seria aranai, mas ele é usado muito raramente.",
 "ng_masu": "O negativo atual de -masu é -masen.",
 "ng_kuru": "Os negativos de kuru (来る) são, pela regra, konai/konē/kon(u), e kinai/kinē são alternativas dialetais da região de Kantō.",
 "po_geral": "Em geral, as formas mais longas, com -masu e até com gozaimasu, são mais polidas.",
 "po_desu": "É comum juntar desu a adjetivos, como em akai desu, mas não a verbos, como em kaku desu, que é menos preferível do que kakimasu.",
 "po_masu": "-Masu deixa mais polidos os verbos afirmativos de não passado. -Masu acrescenta polidez e expressa tempo e afirmação:",
 "po_masen": "-Masen deixa mais polidos os verbos negativos de não passado. -Masen acrescenta polidez e expressa tempo e negação:",
 "po_masendeshita": "-Masen deshita deixa mais polidos os verbos negativos de passado. -Masen acrescenta polidez e expressa negação, enquanto deshita mantém a polidez e expressa o tempo:",
 "po_mashita": "-Mashita deixa mais polidos os verbos afirmativos de passado. -Mashita acrescenta polidez e expressa tempo e afirmação:",
})
NOTAS_PT.update({
 "adj_aviso": "Este artigo tem vários problemas: faltam citações; fontes não confiáveis (citações de usuários anônimos em fóruns de quem aprende a língua).",
 "adj_i_fim": "Os adjetivos em -i terminam em い (i) (mas nunca em えい, ei) na forma de base.",
 "adj_i_pred": "Eles podem ser o predicado de uma frase e flexionam para passado, negativo etc.",
 "adj_i_flex": "Os adjetivos em -i têm uma flexão básica feita tirando o 〜い (-i) do fim e pondo a terminação adequada no lugar.",
 "adj_desu": "です é posto logo depois da forma simples flexionada e não tem função sintática; a única função dele é deixar a fala mais polida.",
 "adj_ii": "ii (いい, \"bom\") é um caso especial, porque vem do adjetivo yoi (良い). No presente, lê-se ii (いい), mas, como vem de yoi (よい), todas as flexões usam as formas de yoi.",
 "adj_kakko": "kakkoii (かっこいい, \"estiloso\") também entra nessa categoria, porque é uma mistura de kakkō (格好) com ii (いい).",
 "adj_shii": "São, em sua imensa maioria, palavras de sentimento, como kanashii (悲しい, triste) ou ureshii (嬉しい, feliz).",
 "adj_na_cop": "Os adjetivos em -na sempre aparecem com uma forma da cópula, que a gramática tradicional considera parte do próprio adjetivo.",
 "adj_na_no": "A única diferença sintática entre substantivos e adjetivos em -na está na forma atributiva: os substantivos levam の (no) e os adjetivos levam な (na).",
 "adj_na_sujeito": "Os adjetivos em -na se distinguem dos substantivos comuns por não poderem ser usados como tópico, sujeito ou objeto.",
 "adj_na_flex": "Os adjetivos em -na têm uma flexão básica feita tirando o 〜な (-na) e pondo no lugar a forma adequada do verbo だ (da), a cópula.",
 "adj_na_desu": "です é usado no papel de forma polida da cópula; por isso, substitui だ (a forma simples da cópula) na forma simples desses adjetivos.",
 "adj_adv": "Tanto os adjetivos em -i quanto os em -na podem formar advérbios.",
 "adj_attr": "Os atributivos são poucos e, ao contrário das outras palavras, só podem modificar substantivos. Os atributivos nunca são predicado de uma frase.",
 "adj_comp": "Os adjetivos japoneses não têm flexão de comparativo nem de superlativo; comparativos e superlativos têm de ser marcados por perífrase, com advérbios como motto (\"mais\") e ichiban (\"o mais\").",
 "adj_ii_gr": "Todos os adjetivos em -i, menos ii (いい, \"bom\"), têm conjugação regular, e ii só é irregular por ser uma forma mudada do adjetivo regular yoi (良い), permitida nas formas terminal e atributiva. Em todas as outras formas, volta a ser yoi.",
 "adj_ja": "O では (de wa) da conjugação da cópula costuma ser contraído na fala para じゃ (ja).",
})
NOTAS_PT.update({
    "te_def": "O gerúndio, ou forma -te (て形, te-kei), é mais um jeito de formar orações adverbiais ou que ligam uma coisa à outra. Tem vários sentidos, que se sobrepõem aos do infinitivo, com algumas restrições.",
    "te_kudasai": "Embora o gerúndio costume aparecer como oração de ligação antes de uma oração final, essa oração final às vezes fica subentendida. Isso acontece principalmente com o imperativo de favor -te kudasai, que se encurta para só -te",
    "te_regra": "O gerúndio é feito com a base onbinkei, que não é uma \"base\" à parte, e sim o resultado da redução de consoante e vogal, chamada onbin (音便), do infinitivo quando vem depois dele o sufixo -te/-de (て・で):",
    "te_adj": "Os gerúndios de adjetivo terminam em -kute, com o infinitivo -ku.",
    "te_naide": "O auxiliar -nai de (\"não e\") é mais comum que -nakute depois de verbos; este último, com poucas exceções, não é usado antes de verbos e adjetivos auxiliares:",
    "te_soadj": "Depois de adjetivos, só se usa o auxiliar -nakute:",
    "te_hira": "A convenção ortográfica atual é escrever os auxiliares só em hiragana, para distingui-los dos verbos ou adjetivos principais de que eles vêm.",
    "te_cadeia": "Os auxiliares podem ser encadeados, como em -te ite miru, -te oite oku, -te mite oite shimau etc.",
    "te_vago": "Os vários sentidos não são tão separados quanto esta tabela sugere. Há espaço para interpretar de um jeito ou de outro, e o contexto ajuda a achar a interpretação mais provável.",
    "te_wa": "Com wa (\"quanto a\", \"falando de\"), o gerúndio pode formar um tipo de oração condicional…",
    "te_miru": "significa \"tentar ler\", com miru como verbo auxiliar que quer dizer \"tentar\", enquanto 読んで(、)見る (yonde(,) miru) significa \"ler e ver\", com miru como verbo principal que quer dizer \"ver\".",
    "te_favor": "…todos os quais querem dizer, ao pé da letra, \"dar\", podem ser usados para expressar favores, e as formas de imperativo deles, quando usados assim, são menos secas que as dos outros verbos.",
    "te_cha": "-Te/-de wa pode ser contraído, na fala, para -cha(a)/-ja(a)",
})
NOTAS_PT.update({
    "im_def": "A forma imperfectiva, presente ou de não passado equivale, de modo geral, aos tempos presente e futuro do inglês. Em japonês, a forma imperfectiva é usada como verbete (lema), daí o nome forma de dicionário.",
    "im_conc": "A forma imperfectiva, quando usada como predicado (a \"conclusiva\"), costuma indicar o tempo presente, um hábito, o tempo futuro e o presente histórico",
    "im_iu": "Entre os verbos terminados na vogal u, o verbo 言う・云う, excepcionalmente, só tem a forma fundida yū, nunca a não fundida *iu, nem na fala cuidadosa.",
    "ho_niveis": "Há três níveis de polidez: o simples ou direto (普通体 futsūtai ou 常体 jōtai), o polido ou distante (敬体 keitai ou 丁寧 teinei) e o formal (em geral, 敬語 keigo ou 最敬体 saikeitai).",
    "ho_uso": "O estilo informal é usado entre amigos; o distante ou polido, por quem está abaixo ao falar com quem está acima, e entre desconhecidos ou conhecidos casuais; e o formal, em geral, na escrita ou em discursos preparados.",
    "gr_contr": "Na fala, combinações comuns de conjugação e verbo auxiliar se contraem de um jeito bastante regular.",
})
NOTAS_PT.update({
    "nm_escrita": "Há dois jeitos de escrever os números em japonês: com algarismos arábicos (1, 2, 3) ou com numerais chineses (一, 二, 三). Os arábicos são mais usados na escrita horizontal, e os chineses são mais comuns na escrita vertical.",
    "nm_cardinal": "No japonês moderno, os números cardinais, menos o 4 e o 7, em geral levam a leitura on.",
    "nm_yon": "Como já se disse, yon (4) e nana (7) são preferidos a shi e shichi. Diz-se que é porque shi também é a leitura da palavra 死 (morte), o que faz dela uma leitura de azar; e shichi pode soar parecido demais com ichi (1), shi ou hachi (8).",
    "nm_ichi": "A partir de dez mil (万), os números começam com 一 (ichi) quando nenhum algarismo viria antes. Ou seja, 100 é só 百 (hyaku), e 1000 é só 千 (sen), mas 10000 é 一万 (ichiman), e não só *man.",
    "nm_rendaku": "Há algumas mudanças de som nos números maiores, com consoantes que ficam sonoras ou dobradas, como acontece normalmente em japonês (rendaku): por exemplo, roku \"seis\" e hyaku \"cem\" dão roppyaku \"seiscentos\".",
    "nm_issen": "E, se 千 (sen) vem logo antes do nome de uma potência de dez mil, normalmente se junta 一 (ichi) antes de 千, o que dá 一千 (issen). Ou seja, 10.000.000 (lido 1000,0000) se lê normalmente 一千万 (issenman). Mas, se 千 não vem logo antes do nome da potência, o 一 é opcional: 15.000.000 (1500,0000) se lê 千五百万 (sengohyakuman) ou 一千五百万 (issengohyakuman), assim como 1500 se lê 千五百 (sengohyaku) ou 一千五百 (issengohyaku).",
    "nm_maior": "Nos números acima de 10, os elementos se juntam do maior para o menor, e os zeros ficam subentendidos.",
    "nm_zutsu": "Os números distributivos se formam de modo regular com um número cardinal, um contador e o sufixo ずつ (-zutsu), como em 一人ずつ (hitori-zutsu, uma pessoa de cada vez, uma pessoa cada).",
    "nm_tel": "Além disso, o dois e o cinco se pronunciam com vogal longa nos números de telefone (にい nī e ごお gō).",
    "ct_def": "Em japonês, os contadores são palavras de medida usadas com números para contar coisas, ações e acontecimentos. Os contadores vêm logo depois do número.",
    "ct_sozinho": "Os contadores não são palavras independentes; precisam vir com um número na frente. O número pode ser impreciso: 何 nan ou, menos comum, 幾 iku podem querer dizer \"alguns, vários, muitos\" e, em perguntas, \"que, quantos, quanto\".",
    "ct_pos": "Na gramática, o grupo número + contador pode vir antes do substantivo, como modificador, ou depois dele e antes do verbo, como advérbio, e nesse caso alguns grupos mudam o acento. No primeiro caso, o grupo se refere a um conjunto específico daquela quantidade de coisas ou pessoas; no segundo, a qualquer combinação, não específica, daquela quantidade.",
    "ct_hiki": "Por exemplo, 匹 hiki costuma ser usado para todos os animais, de qualquer tamanho. Mas muitos falantes preferem o contador tradicionalmente correto, 頭 tō, para animais grandes, como cavalos.",
    "ct_euf": "Há mudanças sistemáticas quando certos números vêm antes de contadores que começam com certos sons. Por exemplo, 一 ichi + 回 kai → 一回 ikkai.",
    "ct_var": "Essas mudanças são seguidas com bastante regularidade, mas existem exceções e variações entre falantes. Onde a variação é comum, a tabela lista mais de uma forma.",
    "ct_crianca": "Os números tradicionais são usados por crianças pequenas, e para elas, ao dizer a idade, no lugar do contador de idade 歳 (ou 才) sai.",
    "ct_trad": "Alguns contadores, principalmente 日 nichi e 人 nin, usam os números tradicionais para alguns números, como mostra a tabela.",
    "ct_alt": "Nana e shichi são alternativas para 7, yon e shi para 4, e kyū e ku para 9. Nesses três pares, nana, yon e kyū são, respectivamente, os mais usados.",
    "ct_kai": "Enquanto 回 kai (vezes) e 銭 sen (0,01 iene, hoje pouco usado) seguem as mudanças de som da tabela, os homófonos 階 kai (andares de um prédio) e 千 sen (1000) são um pouco diferentes, embora nem todos os falantes sigam essas diferenças. Assim, 三階 (\"terceiro andar\") pode ser lido sankai ou sangai, enquanto 三回 (\"três vezes\") só pode ser lido sankai.",
    "ct_ord": "Para transformar um contador num número ordinal, que indica a posição numa sequência, junta-se 目 me ao fim do contador. Assim, \"uma vez\" é 一回 ikkai, e \"a primeira vez\" é 一回目 ikkaime.",
    "ct_ord2": "Essa regra não é seguida com rigor, porém: contadores sem o sufixo me costumam ser usados tanto com sentido cardinal como ordinal. Por exemplo, 三階 sangai pode querer dizer \"três andares\" e \"terceiro andar\".",
})
NOTAS_PT.update({
    "cal_meses": "Os nomes japoneses dos meses do calendário gregoriano querem dizer, ao pé da letra, \"primeiro mês\", \"segundo mês\" e assim por diante. O número se junta ao sufixo 月 (-gatsu, \"mês\"). A tabela usa numerais tradicionais, mas o uso de algarismos arábicos (1月, 2月, 3月 etc.) é comum.",
    "cal_dias": "Cada dia do mês tem um nome semissistemático. Os dias em geral usam as leituras kun (nativas) dos números até dez e, daí em diante, as leituras on (de origem chinesa), mas há algumas irregularidades.",
    "cal_tsuitachi": "Tsuitachi é uma forma gasta de 月立ち (tsuki-tachi), ao pé da letra \"começo do mês\".",
    "cal_jun": "Os japoneses também usam períodos de 10 dias chamados 旬 (jun). Cada mês se divide em dois períodos de 10 dias e um terceiro com os 8 a 11 dias que sobram:",
    "cal_arab": "A lista mostra as datas escritas com numerais tradicionais, mas o uso de algarismos arábicos (1日, 2日, 3日 etc.) é muitíssimo comum na comunicação do dia a dia, quase a norma.",
    "ct_kan": "Para dizer um período de tempo, pode-se juntar 間 kan a estas palavras: 秒 byō, 分 fun, 時 ji, 日 nichi (e suas leituras irregulares, menos tsuitachi), 週 shū, ヶ月 kagetsu e 年 nen. O uso varia conforme a palavra, porém. Por exemplo, tirar o kan de 時間 jikan seria um erro, enquanto shūkan e shū são os dois muito usados. Além disso, kagetsukan quase não se ouve, porque é redundante: o ka já expressa a duração.",
})
NOTAS_PT.update({
    "ex_estat": "Verbos estativos: indicam propriedades de existência, como “estar” (いる, iru), “conseguir fazer” (出来る, dekiru), “precisar” (要る, iru) etc. Em geral, esses verbos não têm forma contínua com -iru, porque o sentido deles já é contínuo.",
    "ex_cont": "Verbos contínuos: levam o auxiliar -iru para indicar o aspecto progressivo (a ação em andamento).",
    "ex_pont": "Verbos pontuais: levam -iru para indicar uma ação repetida, ou um estado que continua depois de uma ação."})
NOTAS_PT.update({
    "pt_def": "A potencialidade (可能, kanō) descreve a possibilidade de uma ação acontecer, haja ou não um agente que a faça de propósito:",
    "pt_ga": "O paciente da ação (aquilo sobre o que ela recai) costuma ser marcado com a partícula de nominativo ga (em vez da de acusativo o),",
    "pt_ranuki": "Essa ambiguidade pode ser resolvida, ao menos na fala do dia a dia, por um processo chamado ra-nuki kotoba (ら抜き言葉, “palavra sem ra”), que separa a forma curta tabe(ra)reru → tabereru (食べ(ら)れる→食べれる, “conseguir comer”), para o potencial, da forma longa taberareru (食べられる, “ser comido”), para a voz passiva.",
    "pt_tokyo": "Esse processo era originalmente de dialeto, mas tem sido cada vez mais adotado por falantes de Tóquio.",
    "pt_koto": "Além dos verbos potenciais próprios, pode-se usar a expressão koto ga dekiru (ことができる), menos ambígua porém mais longa, como em iku koto ga dekiru (行くことができる, “conseguir ir”), yameru koto ga dekiru (止めることができる, “conseguir parar”) etc. Conforme o uso, uma partícula como wa, mo ou no pode substituir ga.",
    "pt_suru": "A maioria dos verbos atuais em -suru não tem de fato um verbo potencial próprio e precisa usar suru koto ga dekiru, que só pode ser encurtado para dekiru nos verbos do grupo A.",
    "pt_ichi": "Um verbo potencial é um verbo ichidan e pode ser conjugado quase do mesmo jeito que um verbo ichidan, embora possa resistir ao imperativo por uma dificuldade de sentido.",
    "ob_def": "A forma condicional em -eba pode vir seguida de certas conclusões fixas que querem dizer “é bom” ou “não é bom”, para expressar necessidade ou obrigação (“deveria”, “é preciso”, “tem de”, “deve”).",
    "gf_wa": "Com wa (“quanto a”, “falando de”), a forma -te pode formar uma espécie de oração condicional, com sentidos que se sobrepõem aos de construções como a forma de dicionário + to, a condicional em -eba e a condicional em -tara(ba):"})
NOTAS_PT.update({
    "pq_do": "As palavras interrogativas, usadas nas perguntas, começam com do-.",
    "pq_outros": "Outros pronomes interrogativos são 何 なに (nani, “o quê?”) e 誰 だれ (dare, “quem?”).",
    "pq_ka": "A partícula de fim de frase ka (か) transforma uma frase declarativa em pergunta.",
    "pq_entoa": "Em japonês, as perguntas se formam acrescentando a partícula ka (ou, na fala do dia a dia, só mudando a entonação da frase).",
    "pq_dem": "Com do-, os demonstrativos viram a forma interrogativa correspondente."})
NOTAS_PT.update({
    "jn_head": "O núcleo no fim vale também quando se constroem frases com outras frases. Numa frase que tem outras frases como partes, as frases subordinadas (as orações que explicam um substantivo, por exemplo) vêm sempre antes daquilo a que se referem, porque são modificadores, e o que elas modificam tem o papel de núcleo.",
    "jn_rua": "Traduzir \"o homem que estava andando pela rua\" na ordem do japonês daria \"rua por andando estava homem\".",
    "jn_gap": "Em japonês, a omissão da parte repetida tem de ir na ordem inversa: \"Bob mãe para umas flores e pai para gravata comprou\".",
    "jn_fim": "O motivo é que, em japonês, as frases (fora uma ou outra frase invertida ou com um acréscimo no fim) terminam sempre num verbo (ou noutra palavra que faz de predicado, como os adjetivos e os verbos auxiliares); as únicas exceções são algumas partículas de fim de frase, como ka, ne e yo.",
    "jn_cont": "(a forma continuativa) tem papel de ligação (um tipo de encadeamento de verbos). É a forma-radical mais produtiva, recebe várias terminações e auxiliares, e pode até aparecer sozinha, com um sentido parecido com o da terminação -te.",
    "jn_attr": "(a forma atributiva) vem antes do substantivo e serve para defini-lo ou classificá-lo, como uma oração adjetiva do português. No japonês moderno ela é quase idêntica à forma terminal, a não ser que, em geral, os verbos não vão para a forma polida; no japonês antigo as duas eram diferentes.",
    "jn_na": "Além disso, as palavras do tipo na se comportam de modo diferente no fim da frase e antes do substantivo.",
    "jn_conj": "Embora chamadas de \"conjunções\", as conjunções do japonês são, como mostram as traduções inglesas, um tipo de advérbio."})
NOTAS_PT.update({
    "kg_tipos": "O keigo, a fala honorífica do japonês, se divide em três categorias principais: a linguagem polida (丁寧語, teineigo), a respeitosa (尊敬語, sonkeigo) e a humilde (謙譲語, kenjōgo), também traduzida como modesta.",
    "kg_ref": "Do ponto de vista da linguística, a primeira se dirige a quem ouve (com quem se fala), e as outras duas se referem a alguém (de quem se fala).",
    "kg_suru": "Por exemplo, a forma comum do verbo \"fazer\" é する (suru), adequada com a família e com amigos próximos. A forma polida, dirigida a quem ouve, é します (shimasu), adequada à maior parte das situações do dia a dia. Para mostrar respeito, como ao falar de um cliente ou de um superior, usa-se a palavra respeitosa なさる (nasaru), com a forma polida nasaimasu; e, para as próprias ações ou as de alguém do próprio grupo, a palavra humilde itasu, com a forma polida いたします (itashimasu). Como estas se referem a alguém, podem conviver com o -masu, que se dirige a quem ouve.",
    "kg_teinei": "(a linguagem polida) se caracteriza pelo fim de frase desu (です), pela terminação de verbo masu (ます) e pelos prefixos o (お) e go (ご) diante de coisas neutras.",
    "kg_teinei2": "A linguagem polida pode se referir às próprias ações ou às de outras pessoas.",
    "kg_son": "(a linguagem respeitosa) é uma forma especial, ou uma palavra diferente, usada quando se fala de superiores e de clientes. Não se usa para falar de si mesmo.",
    "kg_son_poder": "Em geral, a linguagem respeitosa se dirige a quem está numa posição de poder; por exemplo, um superior no trabalho ou um cliente.",
    "kg_son_verbo": "Os verbos também podem ir para a forma respeitosa. Uma das formas é mudar o verbo com um prefixo e uma terminação polida: 読む, yomu (ler), vira o-yomi ni naru, com o prefixo o- antes da forma em -i do verbo e a terminação ni naru. A terminação -(r)areru também serve: yomareru.",
    "kg_kata": "A palavra comum para pessoa, 人 (hito), vira 方 (kata) na linguagem respeitosa. Por isso, espera-se que um cliente seja chamado de kata, e não de hito.",
    "kg_ken": "Em geral, a linguagem humilde é usada para descrever as próprias ações, ou as de alguém do próprio grupo, para os outros, como clientes no trabalho. Ela costuma dar a entender que a ação é feita para ajudar a outra pessoa.",
    "kg_ken_verbo": "Como na linguagem respeitosa, os verbos também podem mudar de forma, com um prefixo e o verbo suru ou itasu. Por exemplo, motsu (carregar) vira o mochi shimasu.",
    "kg_trem": "como na frase comum 電車が参ります (densha ga mairimasu, \"o trem está chegando\") nas estações.",
    "kg_sufixo": "Na linguagem humilde, os sufixos de nome caem quando se fala de alguém do próprio grupo. Por isso, diretores de uma empresa japonesa se apresentam dizendo \"sou Gushiken, o presidente, e este é Niwa, o diretor-geral\", sem o título que se usaria para falar de outra pessoa.",
    "kg_mono": "A palavra 人 (hito), \"pessoa\", vira 者 (mono).",
    "kg_resp": "(a linguagem respeitosa) mostra respeito ao sujeito da frase.",
    "kg_hum": "(a linguagem humilde) mostra respeito ao objeto (direto ou indireto) ou a quem ouve, de vários jeitos; o mais comum é rebaixar quem fala.",
    "kg_fim": "Como o verbo vem no fim da frase em japonês, quase tudo o que marca formalidade, polidez e respeito fica bem no fim de cada frase.",
    "kg_humobj": "Por isso, uma frase humilde dificilmente tem um sujeito de terceira pessoa. Uma frase como jon ga sensei o o machi suru (John espera o professor) dificilmente aparece.",
    "kg_pref_uso": "os prefixos honoríficos são usados quando se fala de um superior, com um superior, ou das ações e coisas de um superior; em geral não se usam para si mesmo, para as próprias ações e coisas, nem para as do próprio grupo.",
    "kg_chumon": "Por exemplo, num restaurante, para o próprio pedido se usa chūmon, mas para o pedido do cliente os funcionários usam go-chūmon. Do mesmo modo, kazoku quer dizer \"minha família\", e go-kazoku, \"a sua família\" (ou a de outra pessoa).",
    "kg_meio": "O prefixo honorífico, em geral, não fica no meio da palavra.",
    "kg_pedido_kure": "A forma mais simples junta kure, uma forma irregular do verbo kureru, à forma -te. Por exemplo, tabete kure ou kutte kure: \"come isso\", menos forte que tabero.",
    "kg_pedido_kudasai": "Subindo um degrau de polidez, junta-se o verbo mais polido kudasai: tabete kudasai.",
    "kg_nasai": "Mais polido, mas ainda firme, é o sufixo nasai, que se junta à forma em -i do verbo; ele vem do verbo polido nasaru. Tabenasai é, por exemplo, uma ordem dos pais para um filho.",
    "kg_ogo": "O- é usado em palavras de origem japonesa, e go-, em palavras de origem chinesa.",
    "kg_san": "(san) é o título mais comum, um título de respeito usado em geral entre pessoas de mesmo status, de qualquer idade.",
    "kg_sama": "(sama) é uma versão mais respeitosa, para pessoas de posição mais alta que a de quem fala.",
    "kg_kun": "(kun) costuma ser usado por quem tem status mais alto ao falar com quem tem status mais baixo, ou de modo geral para homens, meninos e adolescentes, ou entre amigos homens.",
    "kg_chan": "(chan) mostra que quem fala acha a pessoa querida, fofa.",
    "kg_senpai": "(senpai) é usado para chamar ou se referir aos colegas mais antigos na escola, no trabalho, no dojô ou num clube esportivo. Os mais novos do grupo são chamados de 後輩 (kōhai), mas nunca tratados assim diretamente.",
    "kg_sensei": "(sensei) é usado para chamar ou se referir a professores, médicos, políticos, advogados e outras figuras de autoridade."})
# JL08: dicionário de kanji ("Kanji", seções Collation e Dictionaries; "Kangxi radicals")
NOTAS_PT.update({
    "dc_ord": "Os kanji, cujos milhares de símbolos não se deixam ordenar por convenções como as da escrita latina, costumam ser ordenados pelo método chinês tradicional de radical e traços. Nesse sistema, identificam-se componentes comuns dos caracteres, chamados radicais. Os caracteres são agrupados pelo radical principal e, dentro de cada radical, ordenados pelo número de traços.",
    "dc_sakura": "Por exemplo, o kanji 桜, \"cerejeira\", é classificado como caractere de dez traços sob o radical principal 木, de quatro traços, que quer dizer \"árvore\".",
    "dc_conv": "Quando não há radical evidente, ou há mais de um, é a convenção que decide qual se usa na ordenação.",
    "dc_gojuon": "Os dicionários japoneses gerais modernos (ao contrário dos dicionários de caracteres) costumam ordenar todas as entradas, inclusive as palavras escritas com kanji, pela escrita em kana (que reflete a pronúncia). Para isso se usa normalmente a ordem gojūon do kana.",
    "dc_kana": "Nos dicionários, tanto as palavras quanto os caracteres trazem a leitura anotada, por várias convenções. Palavras nativas e sino-japonesas são anotadas em hiragana (nas leituras kun e on), e os empréstimos (gairaigo), inclusive os empréstimos modernos do chinês, em katakana; é a mesma convenção de escrita usada na furigana.",
    "dc_onkun": "Já a leitura de um caractere sozinho se escreve por convenção em katakana quando é on, e em hiragana quando é kun.",
    "dc_sep": "A leitura kun pode ainda ter um separador que mostra que letras são okurigana e quais são a leitura do próprio caractere. Por exemplo, no verbete de 食, a leitura do verbo comer (食べる, taberu) pode ser escrita た.べる (ta.beru), para mostrar que ta é a leitura do caractere.",
    "dc_irreg": "Além disso, os dicionários de kanji costumam listar palavras compostas que trazem leituras irregulares de um kanji.",
    "dc_kx": "Os radicais de Kangxi (康熙部首, Kāngxī bùshǒu), também chamados radicais do Zihui, são um conjunto de 214 radicais reunidos no Dicionário de Kangxi, do século XVIII, para ajudar a classificar os caracteres chineses. Eles são ordenados principalmente pelo número de traços.",
    "dc_kxpop": "São o sistema de radicais mais usado nos dicionários que ordenam os caracteres por radical e número de traços.",
})
for k in D["notas"]: exige(k in NOTAS_PT, "nota sem tradução: " + k)
for k in NOTAS_PT: exige(k in D["notas"], "tradução sem nota: " + k)

def comb_regra(base_rom, peq):
    """regra de leitura do site para letra em -i + ゃ/ゅ/ょ: depois de sh, ch e j some o i; nos outros, o i vira y"""
    v = PEQ[peq]
    raiz = base_rom[:-1]
    return raiz + v if raiz in ("sh", "ch", "j") else raiz + "y" + v

KANA, LINHAS = [], []
por_h = {}
for li, L in enumerate(D["kana"]["linhas"]):
    mono = L["mono"]
    cons = "n'" if mono[0]["h"] == "ん" else mono[0]["r"][:-1]
    LINHAS.append({"c": cons if cons != "n'" else "n", "so": mono[0]["h"] == "ん", "marca": bool(L["bloco"])})
    for c in mono:
        so = c["h"] == "ん"
        exige(len(c["h"]) == 1 and len(c["k"]) == 1 and ord(c["k"]) == ord(c["h"]) + 0x60, "par hiragana/katakana: " + c["h"] + c["k"])
        exige(so or c["r"][-1] == VOG[c["col"]], "vogal da coluna: " + c["h"])
        exige(c["h"] in ipa, "sem pronúncia: " + c["h"])
        exige(c["h"] not in ipa or ipa[c["h"]]["rom"] == c["r"], "leitura difere entre as tabelas: " + c["h"])
        dec = unicodedata.normalize("NFD", c["h"])
        if L["bloco"]:
            exige(len(dec) == 2 and dec[1] in "\u3099\u309a" and dec[0] in por_h, "marca: " + c["h"])
        else:
            exige(len(dec) == 1, "letra sem marca que se decompõe: " + c["h"])
        e = {"h": c["h"], "k": c["k"], "r": c["r"], "ipa": ipa.get(c["h"], {}).get("ipa", ""), "lin": li, "col": None if so else c["col"],
             "tipo": "marca" if L["bloco"] else "base"}
        if L["bloco"] and len(dec) == 2: e["de"] = dec[0]; e["sinal"] = "dakuten" if dec[1] == "\u3099" else "handakuten"
        if c.get("marca"): e["obs"] = c["marca"]
        KANA.append(e); por_h[c["h"]] = e
    for c in L["comb"]:
        h = c["h"]
        exige(len(h) == 2 and h[1] in PEQ and h[0] in por_h and por_h[h[0]]["col"] == 1, "som combinado: " + h)
        exige(all(ord(b) == ord(a) + 0x60 for a, b in zip(h, c["k"])), "par do combinado: " + h)
        exige(h in ipa and ipa[h]["rom"] == c["r"], "combinado sem pronúncia ou com leitura diferente: " + h)
        if h[0] in por_h: exige(comb_regra(por_h[h[0]]["r"], h[1]) == c["r"], "regra do combinado não refaz a fonte: " + h + " " + c["r"])
        KANA.append({"h": h, "k": c["k"], "r": c["r"], "ipa": ipa.get(h, {}).get("ipa", ""), "lin": li, "col": 5 + c["col"], "tipo": "comb", "de": h[0], "peq": h[1], "marcada": bool(L["bloco"])})

base = [x for x in KANA if x["tipo"] == "base"]
exige(len([x for x in base if not x.get("obs") == "antiga"]) == 46, "letras de hoje: %d" % len(base))
exige(len([x for x in base if x.get("obs") == "antiga"]) == 2, "letras antigas")
exige(len([x for x in KANA if x["tipo"] == "marca"]) == 25, "letras com marca")
exige(len([x for x in KANA if x["tipo"] == "comb"]) == 36, "sons combinados")
exige([x["h"] for x in base if x.get("obs") == "rara"] == ["を"], "letra rara")

# ---------------------------------------------------------------- palavras de exemplo da página de romanização
# tradução do site, feita do sentido em inglês da fonte (que vai junto, na tela). Uma entrada por palavra; sobra ou falta impede a gravação.
EX_PT = {
 "おばあさん": "avó", "にいがた": "Niigata (nome de cidade)", "すうがく": "matemática", "おねえさん": "irmã mais velha", "とおまわり": "desvio (caminho mais longo)", "べんきょう": "estudo",
 "じゃあく": "mau, maligno", "はいいろ": "cinza", "みずうみ": "lago", "ぬれえん": "varanda aberta", "こおどり": "dança de alegria", "こうし": "bezerro",
 "せいふく": "uniforme", "かるい": "leve (de peso)", "おい": "sobrinho",
 "セーラー": "marinheiro", "タクシー": "táxi", "コンクール": "concurso", "バレーボール": "vôlei", "ソール": "sola (de sapato)",
 "バレエ": "balé", "ミイラ": "múmia", "ソウル": "alma (soul)",
 "あんない": "guia, orientação", "ぐんま": "Gunma (nome de lugar)", "かんい": "simples", "しんよう": "confiança",
 "けっか": "resultado", "さっさと": "depressa", "ずっと": "o tempo todo", "きっぷ": "bilhete, passagem", "ざっし": "revista", "いっしょ": "junto", "こっち": "por aqui", "まっちゃ": "matcha", "みっつ": "três",
}
GRUPO_EX = ["longa_mesmo", "longa_sep", "outras", "emprest", "emprest_sep", "n", "sokuon"]
EX = []
for e in D["hepburn_ex"]:
    exige(e["kana"] in EX_PT, "palavra sem tradução: " + e["kana"])
    exige(e["grupo"] in GRUPO_EX, "grupo desconhecido: " + e["grupo"])
    exige(all(0x3040 <= ord(c) <= 0x30FF for c in e["kana"]), "palavra com letra fora do kana: " + e["kana"])
    EX.append({"k": e["kana"], "kj": e["kanji"], "r": e["rom"], "en": e["en"], "pt": EX_PT.get(e["kana"], ""), "g": e["grupo"]})
for k in EX_PT: exige(any(e["kana"] == k for e in D["hepburn_ex"]), "tradução sem palavra: " + k)
exige(len(EX) == len(set(e["k"] for e in EX)), "palavra repetida")
exige([sum(1 for e in EX if e["g"] == g) for g in GRUPO_EX] == [6, 6, 3, 5, 3, 4, 9], "contagem dos grupos de exemplo")

EXT_TAB = {}  # combinações estendidas do katakana (preenchida mais abaixo, antes de qualquer palavra que as use)
def romaji(kana, junta=True):
    """A MESMA regra de leitura do site (SIM.ja.romaji, em assets/sims/japones/escrita.js), aqui para medir antes de gravar."""
    kata = any(0x30A1 <= ord(c) <= 0x30FA for c in kana)
    h = "".join(chr(ord(c) - 0x60) if 0x30A1 <= ord(c) <= 0x30F6 else c for c in kana)
    mor = []; ori = []
    for c0, c in zip(kana, h):
        if c in "ゃゅょ" and mor: mor[-1] += c; ori[-1] += c0
        elif c0 in "ァィゥェォヮ" and ori and (ori[-1] + c0) in EXT_TAB: mor[-1] += c; ori[-1] += c0
        else: mor.append(c); ori.append(c0)
    tab = {x["h"]: x["r"] for x in KANA if x.get("obs") != "antiga"}
    out = []; dobra = False
    for i, m in enumerate(mor):
        if m == "っ": dobra = True; continue
        if m == "ー":
            if not out: return None
            v = out[-1][-1]; out[-1] = out[-1][:-1] + {"a": "ā", "i": "ī", "u": "ū", "e": "ē", "o": "ō"}.get(v, v); continue
        if m == "ん":
            prox = tab.get(mor[i + 1]) if i + 1 < len(mor) else None
            out.append("n'" if prox and prox[0] in "aiueoy" else "n"); continue
        r = EXT_TAB.get(ori[i]) or tab.get(m)
        if r is None: return None
        if dobra: r = ("t" if r.startswith("ch") else r[0]) + r; dobra = False
        if junta and not kata and m in "あいうえお" and out:
            a = out[-1][-1]
            if (a, r) in (("a", "a"), ("u", "u"), ("e", "e"), ("o", "o"), ("o", "u")):
                out[-1] = out[-1][:-1] + {"a": "ā", "u": "ū", "e": "ē", "o": "ō"}[a]; continue
        out.append(r)
    return "".join(out)
MED_ROM = {}
for g in GRUPO_EX:
    lista = [e for e in EX if e["g"] == g]
    MED_ROM[g] = [sum(1 for e in lista if romaji(e["k"]) == e["r"].lower()), sum(1 for e in lista if romaji(e["k"], False) == e["r"].lower()), len(lista)]
# a regra tem de acertar tudo o que não depende de saber onde uma palavra se divide
for g in ("longa_mesmo", "outras", "emprest", "emprest_sep", "n", "sokuon"):
    exige(MED_ROM[g][0] == MED_ROM[g][2], "regra de leitura erra no grupo %s: %s" % (g, MED_ROM[g]))
exige(MED_ROM["longa_sep"][1] == 6, "sem juntar vogais, as palavras de pedaços separados deveriam sair todas: %s" % MED_ROM["longa_sep"])

# ---------------------------------------------------------------- kanji do primeiro ano
# Sentido, leituras on e kun (em letras latinas) e número de traços: tabela "First grade" da Wikipedia "Kyōiku kanji" (traços conferidos, no coletor,
# com a lista por traços da mesma página). A leitura EM KANA vem do verbete do Wiktionary: só entra a que, lida pela regra do site, dá a mesma
# leitura latina da Wikipedia (as duas fontes de acordo); leitura da Wikipedia sem par no Wiktionary fica só em letras latinas (kana: None).
# Tradução do sentido: do site, feita do inglês da fonte. Uma entrada por kanji; sobra ou falta impede a gravação.
KJ_PT = {
 "一": "um", "二": "dois", "三": "três", "四": "quatro", "五": "cinco", "六": "seis", "七": "sete", "八": "oito", "九": "nove", "十": "dez",
 "百": "cem", "千": "mil", "上": "topo, em cima", "下": "fundo, embaixo", "左": "esquerda", "右": "direita", "中": "dentro, meio", "大": "grande", "小": "pequeno",
 "月": "mês, lua", "日": "dia, sol", "年": "ano", "早": "cedo", "木": "árvore", "林": "mata", "山": "montanha", "川": "rio", "土": "solo", "空": "céu, vazio",
 "田": "arrozal", "天": "paraíso, céu", "生": "vivo, nascimento, cru", "花": "flor", "草": "capim", "虫": "inseto", "犬": "cachorro", "人": "pessoa", "名": "nome",
 "女": "mulher (feminino)", "男": "homem (masculino)", "子": "criança", "目": "olho", "耳": "orelha", "口": "boca", "手": "mão", "足": "pé, bastar", "見": "ver", "音": "som",
 "力": "força, poder", "気": "espírito, ar", "円": "iene, círculo", "入": "entrar", "出": "sair", "立": "ficar de pé", "休": "descansar", "先": "anterior", "夕": "anoitecer",
 "本": "livro", "文": "texto", "字": "caractere", "学": "estudar", "校": "escola", "村": "aldeia", "町": "cidade pequena", "森": "floresta", "正": "correto",
 "水": "água", "火": "fogo", "玉": "joia, bola", "王": "rei", "石": "pedra", "竹": "bambu", "糸": "fio", "貝": "marisco", "車": "veículo", "金": "ouro, dinheiro",
 "雨": "chuva", "赤": "vermelho", "青": "azul", "白": "branco" }
K1 = D.get("kanji1", []); KW = D.get("kanji_wt", {})
exige(len(K1) == 80, "esperava 80 kanji do primeiro ano")
exige(set(KJ_PT) == set(x["k"] for x in K1), "KJ_PT e a lista da fonte não têm os mesmos kanji: %s" % sorted(set(KJ_PT) ^ set(x["k"] for x in K1)))
def par_kana(rom, itens):
    alvo = rom.replace("-", "").replace("'", "").lower()  # a tabela dos kanji escreve on'na; a regra do Hepburn só põe apóstrofo antes de vogal e y
    for it in itens:
        k = it["kana"]
        if not k or not all(("ぁ" <= c <= "ゖ") or c == "ー" for c in k): continue
        if (romaji(k, True) or "").replace("'", "") == alvo or (romaji(k, False) or "").replace("'", "") == alvo: return it
    return None
KANJI = []; MED_KJ = {"on": [0, 0], "kun": [0, 0], "verbetes": len(KW)}
for x in K1:
    w = KW.get(x["k"]); L = w["leituras"] if w else {}
    ons = [i for c in ("goon", "kanon", "toon", "kanyoon", "soon", "on") for i in L.get(c, [])]
    o = {"k": x["k"], "n": x["n"], "en": x["en"], "pt": KJ_PT.get(x["k"], ""), "tracos": x["tracos"], "on": [], "kun": [], "wt": bool(w)}
    for r in x["on"]:
        it = par_kana(r, ons) if w else None; o["on"].append({"r": r, "kana": it["kana"] if it else None})
        if w: MED_KJ["on"][1] += 1; MED_KJ["on"][0] += 1 if it else 0
    for r in x["kun"]:
        it = par_kana(r, L.get("kun", [])) if w else None; o["kun"].append({"r": r, "kana": it["kana"] if it else None, "corte": it["corte"] if it else None})
        if w: MED_KJ["kun"][1] += 1; MED_KJ["kun"][0] += 1 if it else 0
    if w and w.get("grade") not in (None, "1"): exige(False, "o verbete de %s dá outra série: %s" % (x["k"], w["grade"]))
    KANJI.append(o)
semp = [(o["k"], [l["r"] for l in o["on"] + o["kun"] if not l["kana"]]) for o in KANJI if o["wt"] and any(not l["kana"] for l in o["on"] + o["kun"])]

# ---------------------------------------------------------------- katakana: combinações estendidas e palavras com leitura
# EXT: tabela "Extended katakana" da "Hepburn romanization" (cor "geral" = as de uso geral em empréstimos, segundo a legenda da fonte).
EXT = [{"k": x["k"], "r": x["r"], "cor": x["cor"]} for x in D.get("kata_ext", [])]
exige(len(EXT) == 64 and sum(1 for x in EXT if x["cor"] == "geral") == 13, "esperava 64 combinações estendidas, 13 de uso geral")
EXT_TAB.update({x["k"]: x["r"] for x in EXT})
# tradução do site (do inglês da fonte ou do que a frase da fonte diz); uma por palavra
KT_PT = {"アイスクリーム": ["sorvete", "emprestada"], "アメリカ": ["Estados Unidos", "nome"], "ピンポン": ["o som da campainha (ding-dong)", "onomatopeia"], "ヒト": ["ser humano (a espécie)", "cientifico"],
 "ココ": ["aqui", "placa"], "ゴミ": ["lixo", "placa"], "メガネ": ["óculos", "placa"], "チェンジ": ["mudança", "emprestada"], "ファミリー": ["família", "emprestada"], "ウィキペディア": ["Wikipédia", "nome"]}
KATA = []
exige(set(KT_PT) == set(x["k"] for x in D.get("kata_ex", [])), "KT_PT e as palavras da página Katakana não batem: %s" % sorted(set(KT_PT) ^ set(x["k"] for x in D.get("kata_ex", []))))
for x in D.get("kata_ex", []):
    r = romaji(x["k"])
    exige(r == x["r"].lower(), "a regra não refaz a leitura da fonte de %s: %s × %s" % (x["k"], r, x["r"]))
    KATA.append({"k": x["k"], "r": x["r"], "en": x["en"], "pt": KT_PT.get(x["k"], ["", ""])[0], "g": KT_PT.get(x["k"], ["", ""])[1], "de": "wp"})
# palavras do Wiktionary: sentido = primeira definição do verbete; língua de origem = o modelo de empréstimo da etimologia. Tradução do site.
KW_PT = {"テレビ": "televisão", "カメラ": "câmera", "パン": "pão", "コーヒー": "café", "ノート": "caderno", "ペン": "caneta", "バス": "ônibus", "タクシー": "táxi", "ホテル": "hotel",
 "アメリカ": "América, Estados Unidos", "ブラジル": "Brasil", "ドイツ": "Alemanha", "ロシア": "Rússia", "インド": "Índia", "レストラン": "restaurante", "コンピューター": "computador",
 "アイスクリーム": "sorvete", "ジュース": "suco", "テーブル": "mesa", "ドア": "porta", "ナイフ": "faca", "フォーク": "garfo", "スプーン": "colher", "ミルク": "leite", "ギター": "violão, guitarra",
 "ピアノ": "piano", "サッカー": "futebol", "テニス": "tênis", "ニュース": "notícia", "メール": "e-mail"}
KW_EN = {"テレビ": "TV", "カメラ": "camera", "パン": "bread", "コーヒー": "coffee", "ノート": "notebook", "ペン": "pen", "バス": "bus", "タクシー": "taxi", "ホテル": "hotel", "アメリカ": "America",
 "ブラジル": "Brazil", "ドイツ": "Germany", "ロシア": "Russia", "インド": "India", "レストラン": "restaurant", "コンピューター": "computer", "アイスクリーム": "ice cream", "ジュース": "juice", "テーブル": "table",
 "ドア": "door", "ナイフ": "knife", "フォーク": "fork", "スプーン": "spoon", "ミルク": "milk", "ギター": "guitar", "ピアノ": "piano", "サッカー": "soccer", "テニス": "tennis", "ニュース": "news", "メール": "mail"}
LING = {"en": "inglês", "pt": "português", "de": "alemão", "fr": "francês", "nl": "holandês", "ru": "russo", "it": "italiano", "es": "espanhol", "la": "latim", "sa": "sânscrito", "zh": "chinês", "cmn": "chinês"}
ja_tem = set(x["k"] for x in KATA); fora_wt = []
for w, v in sorted(D.get("kata_wt", {}).items()):
    if w not in KW_PT or w in ja_tem: continue
    alvo = KW_EN[w].lower()
    d = next((t for t in v["defs"] if alvo in t.lower()), None)
    r = romaji(w)
    if not d or r is None: fora_wt.append(w); continue   # a palavra em inglês exigida não está em nenhuma definição do verbete: fica fora
    KATA.append({"k": w, "r": r, "en": d[:80], "pt": KW_PT[w], "g": "nome" if w in ("ブラジル", "ドイツ", "ロシア", "インド", "アメリカ") else "emprestada", "de": "wt", "lingua": LING.get(v.get("lingua") or "", v.get("lingua")), "origem": v.get("origem"), "clip": v.get("clip"), "outras": v.get("outras") or []})

# ---------------------------------------------------------------- kanji em palavras: o que as fontes escrevem com a leitura (JG04)
# (palavra, leitura) → [tradução do site, o que a FONTE diz da leitura (kun | on | on-on | kun-on | None = a frase não diz), nota em que está, pedaço da nota que sustenta]
KW4_PT = {("赤い", "akai"): ["vermelho", "kun", "kj_oku_sempre", "always indicates kun'yomi"], ("見る", "miru"): ["ver", "kun", "kj_oku_sempre", "always indicates kun'yomi"],
 ("見た", "mita"): ["viu", "kun", "oku_ex", "are okurigana"], ("食べる", "ta-beru"): ["comer", "kun", "kj_taberu", "which kun'yomi to use"], ("食う", "ku-u"): ["comer", "kun", "kj_taberu", "which kun'yomi to use"],
 ("開く", "a-ku"): ["abrir", "kun", "kj_taberu", "which kun'yomi to use"], ("開く", "hira-ku"): ["abrir", "kun", "kj_taberu", "which kun'yomi to use"],
 ("牛肉", "gyū-niku"): ["carne de boi", "on-on", "kj_niku", "have on-on readings"], ("羊肉", "yō-niku"): ["carne de carneiro", "on-on", "kj_niku", "have on-on readings"],
 ("豚肉", "buta-niku"): ["carne de porco", "kun-on", "kj_niku", "have kun-on readings"], ("鶏肉", "tori-niku"): ["carne de ave", "kun-on", "kj_niku", "have kun-on readings"],
 ("手紙", "tegami"): ["carta", "kun", "kj_kunkomp", "fully kun'yomi compounds"], ("日傘", "higasa"): ["sombrinha", "kun", "kj_kunkomp", "fully kun'yomi compounds"], ("神風", "kamikaze"): ["vento divino", "kun", "kj_kunkomp", "fully kun'yomi compounds"],
 ("愛", "ai"): ["amor", "on", "kj_sozinho", "exceptions include the on'yomi"], ("点", "ten"): ["marca, ponto", "on", "kj_sozinho", "exceptions include the on'yomi"],
 ("金", "kin"): ["ouro", None, "kj_kin", "kin (gold)"], ("金", "kane"): ["dinheiro, metal", None, "kj_kin", "kane (money, metal)"],
 ("北", "kita"): ["norte", "kun", "kj_norte", "use the kun'yomi kita and higashi"], ("東", "higashi"): ["leste", "kun", "kj_norte", "use the kun'yomi kita and higashi"], ("北東", "hokutō"): ["nordeste", "on", "kj_norte", "uses the on'yomi hokutō"],
 ("先生", "sensei"): ["professor", "on", "kj_sensei", "(both on'yomi)"], ("一生", "isshō"): ["a vida inteira", "on", "kj_sensei", "(both on'yomi)"],
 ("上手", "jōzu"): ["hábil", None, "kj_jozu", "jōzu (skilled)"], ("上手", "uwate"): ["parte de cima", None, "kj_jozu", "uwate (upper part)"],
 ("明日", "ashita"): ["amanhã (informal)", None, "kj_ashita", "ashita (casual)"], ("明日", "asu"): ["amanhã (polida)", None, "kj_ashita", "asu (polite)"], ("明日", "myōnichi"): ["amanhã (formal)", None, "kj_ashita", "myōnichi (formal)"],
 ("今日", "kyō"): ["hoje", None, "kj_kyo", "kyō, meaning \"today\""], ("今日", "konnichi"): ["hoje em dia", None, "kj_kyo", "konnichi, meaning \"nowadays\""]}
KP = D.get("kanji_pal", [])
exige(set(KW4_PT) == set((x["w"], x["r"]) for x in KP), "KW4_PT e as palavras de kanji da fonte não batem: %s" % sorted(set(KW4_PT) ^ set((x["w"], x["r"]) for x in KP)))
KJW = []
for x in KP:
    pt, tipo, nk, ped = KW4_PT[(x["w"], x["r"])]
    exige(nk in D["notas"] and ped in D["notas"][nk]["en"], "a nota %s não sustenta %s %s: falta \"%s\"" % (nk, x["w"], x["r"], ped))
    exige(x["w"] in D["notas"][nk]["en"], "a nota %s não traz a palavra %s" % (nk, x["w"]))
    o = next((y for y in KJW if y["w"] == x["w"]), None)
    if not o: o = {"w": x["w"], "l": []}; KJW.append(o)
    o["l"].append({"r": x["r"], "en": x["en"], "pt": pt, "fonte": tipo, "nota": nk})
FE = D.get("furi_ex"); exige(FE and romaji(FE["kana"]) == "nihongo", "o exemplo de furigana da fonte não se lê nihongo")
FURI = {"w": FE["w"], "kana": FE["kana"], "r": romaji(FE["kana"]), "nota": "fu_ex"}
# as três contas que a página mostra (lidas das frases, para não escrever número à mão)

def _num(nk, padrao):
    m = re.search(padrao, D["notas"][nk]["en"]); exige(m, "número não achado na nota " + nk); return int(m.group(1).replace(",", ""))
KJN = {"kyoiku": _num("kj_kyoiku", r"are the ([\d,]+) first kanji"), "joyo": _num("kj_joyo", r"are ([\d,]+) characters"), "mais": _num("kj_joyo", r"plus ([\d,]+) additional"), "ano1": len(K1)}
exige(KJN["kyoiku"] + KJN["mais"] == KJN["joyo"], "as contas das listas de kanji não fecham")

# ---------------------------------------------------------------- frases da fonte com transliteração (JG05 em diante) e a cópula
# id da frase → [tradução do site (feita do inglês da fonte), temas que a usam, nota de onde vem o inglês quando o bloco da frase não o traz]
FR_PT = {
 "g001": ["a cor do gato", ["JG05", "JG06"]], "g002": ["no Japão", ["JG05", "JG07"]], "g003": ["maior que Y", ["JG05"]], "g004": ["gato preto", ["JG05"], "glosa"],
 "g005": ["Há um cachorro comendo um sanduíche.", ["JG05", "JG06"], "go_cao:There's a dog eating a sandwich"], "g006": ["Falando do cachorro, ele está comendo um sanduíche.", ["JG05", "JG06"], "go_cao:Speaking of the dog, it's eating a sandwich"],
 "g007": ["foi ao Japão (a frase não diz quem)", ["JG05", "JG07"]], "g008": ["O sol nasce no céu do leste.", ["JG05", "JG07"]], "g018": ["Este é o senhor Hayashi.", ["JG05", "JG08"]],
 "g025": ["Um gato come peixe.", ["JG05", "JG06"]], "g027": ["O professor começa a aula.", ["JG05", "JG06"]], "g028": ["A aula começa.", ["JG05"]], "g031": ["Eu saio de Tóquio.", ["JG05"]],
 "g044": ["(Quanto ao) John, (ele) é estudante.", ["JG05", "JG06"]], "g048": ["John é estudante. (Pode haver outros estudantes entre as pessoas de quem falamos.)", ["JG05", "JG06"]],
 "g049": ["(De todas as pessoas de quem falamos) é John que é o estudante.", ["JG05", "JG06"]], "g050": ["Qual é a profissão de John?", ["JG05", "JG06"]], "g051": ["Qual (deles) é o estudante?", ["JG05", "JG06"]],
 "g052": ["As enguias são para mim (não para essas outras pessoas).", ["JG05", "JG06"]], "g055": ["John está usando um suéter azul.", ["JG05", "JG06"]], "g056": ["Mary estava andando por uma estrada estreita.", ["JG05", "JG06"]],
 "g059": ["Vamos de trem.", ["JG05", "JG07"]], "g060": ["(Eu) encontrei meu professor na esquina.", ["JG05", "JG07"]], "g062": ["A peça termina com a morte do protagonista.", ["JG05", "JG07"]], "g063": ["Vou ganhar em dois segundos.", ["JG05", "JG07"]],
 "g064": ["Vamos a Tóquio.", ["JG05", "JG07"]], "g066": ["O gelo flutua na água.", ["JG05", "JG07"]], "g069": ["Johann é alemão. Brigitte também é alemã.", ["JG05", "JG06"]], "g084": ["Por acaso você é americano?", ["JG05"]],
 "g009": ["(falando com o senhor Kobayashi) O senhor é bem alto, não é?", ["JG08"]], "g011": ["(Eu) encontrei Honda e devolvi o livro dele. (“Dele” aqui pode ser Honda.)", ["JG08"]],
 "g012": ["(Eu) encontrei-o e devolvi o livro de Honda. (Aqui, “o” não pode ser Honda.)", ["JG08"]], "g019": ["A: Visitei Sapporo outro dia.", ["JG08"]],
 "g020": ["B: É, aquele é um ótimo lugar para ir a qualquer momento.", ["JG08"]], "g023": ["Sato: É por isso que eu perguntei… ele não era um antigo vizinho seu?", []], "g024": ["Mas o que é isto, afinal?", ["JG08"]],
 "g045": ["A chuva está caindo, mas…", ["JG06"]], "g046": ["*Alguém está lendo o livro. (frase que a fonte marca com * como não aceitável)", []], "g053": ["John sabe francês.", ["JG06"]],
 "g054": ["John entende japonês. (Mais ao pé da letra: quanto a John, o japonês é compreensível.)", ["JG06"]], "g057": ["(O trem) saiu do longo túnel da fronteira e entrou no país da neve.", []],
 "g070": ["Ele é astro de cinema e também político.", []],
 "g058": ["A carne deve ser cortada com faca.", ["JG07"]], "g061": ["Nadar no mar é difícil.", ["JG07"]], "g065": ["Eu moro em Ōtemachi itchōme, número 99.", ["JG07"]], "g067": ["Numa tarde de primavera…", ["JG07"]],
 "g068": ["Tenho três livros didáticos e cinco mangás na bolsa.", ["JG07"]], "g071": ["Chame Boris, Ivan etc.", ["JG07"]], "g073": ["Uma temperatura entre 92 e 96 graus Fahrenheit não é preocupante.", []],
 "g075": ["Nossa loja abre a partir das 7.", ["JG07"]], "g076": ["Você é mais barulhento que a minha irmã mais velha!", ["JG07"]], "g078": ["O gato faz miau, miau.", ["JG07"]], "p091": ["Está em cima da mesa.", ["JG07"]]}
PONT = "。、「」()（）？?！!…\"."
def _limpo(t): return t.strip(PONT)
INTER = {x["id"]: x for x in D.get("inter", [])}
FRASES = []; MED_FR = {"kana": 0, "igual": 0, "difere": {}}
for fid, v in FR_PT.items():
    exige(fid in INTER, "frase sem bloco na fonte: " + fid)
    if fid not in INTER: continue
    x = INTER[fid]; en = x["en"]
    if len(v) > 2 and v[2] == "glosa": en = " ".join(x["gl"])
    elif len(v) > 2:
        nk, ped = v[2].split(":", 1); exige(ped in D["notas"][nk]["en"], "a nota %s não traz a tradução de %s" % (nk, fid)); en = ped
    exige(en, "frase sem tradução inglesa na fonte: " + fid)
    lid = []
    for i, (j, r) in enumerate(zip(x["jp"], x["ro"])):
        jl = _limpo(j)
        if not jl or not all(("ぁ" <= c <= "ゖ") or ("ァ" <= c <= "ヺ") or c == "ー" for c in jl): continue
        rr = _limpo(r).lower().replace("-", ""); li = romaji(jl); lid.append([i, li, li == rr])
        if "JG05" not in v[1]: continue
        MED_FR["kana"] += 1
        if li == rr: MED_FR["igual"] += 1
        else: MED_FR["difere"].setdefault(jl + " " + str(li) + "≠" + rr, []).append(fid)
    FRASES.append({"id": fid, "sec": x["secao"], "jp": x["jp"], "ro": x["ro"], "gl": x["gl"], "en": en, "pt": v[0], "temas": v[1], "negrito": x["negrito"], "lido": lid})
# partículas: as palavras que a fonte glosa com uma etiqueta gramatical em maiúsculas, mais as três de fim de frase que a nota go_verbo nomeia
PART_GL = {}
for x in D.get("inter", []):
    if not x["gl"]: continue
    for j, r, g in zip(x["jp"], x["ro"], x["gl"]):
        if g.isupper() and len(g) > 1 and all(("ぁ" <= c <= "ゖ") for c in _limpo(j)): PART_GL.setdefault(_limpo(j), {"r": _limpo(r).lower(), "gl": []}); PART_GL[_limpo(j)]["gl"].append(g) if g not in PART_GL[_limpo(j)]["gl"] else None
exige(all(k in PART_GL for k in "のがはをに"), "esperava as partículas の が は を に glosadas pela fonte: %s" % sorted(PART_GL))
exige(all(w in D["notas"]["go_verbo"]["en"] for w in ("ka", "ne", "yo")), "a nota go_verbo não nomeia ka, ne, yo")
PART_PT = {"GEN": "genitivo (de)", "POSS": "posse (de)", "NONTOPIC": "não tópico", "SBJ": "sujeito", "TOPIC": "tópico", "OBJ": "objeto", "OBJECT": "objeto", "LOC": "lugar"}
for k, v in PART_GL.items():
    for g in v["gl"]: exige(g in PART_PT, "etiqueta de glosa sem tradução: " + g)
PARTS = {"glosadas": [{"k": k, "r": v["r"], "gl": v["gl"], "pt": [PART_PT[g] for g in v["gl"]]} for k, v in PART_GL.items()], "finais": [{"k": "か", "r": "ka"}, {"k": "ね", "r": "ne"}, {"k": "よ", "r": "yo"}]}
for f in PARTS["finais"]: exige(romaji(f["k"]) == f["r"], "partícula final lida errado: " + f["k"])
# os oito tipos de partícula da página "Japanese particles" (nome em português: do site)
TIPOP_PT = {"Case markers": "marcadores de caso", "Parallel markers": "marcadores de paralelo", "Sentence ending particles": "partículas de fim de frase", "Interjectory particles": "partículas interjetivas",
 "Adverbial particles": "partículas adverbiais", "Binding particles": "partículas de ligação", "Conjunctive particles": "partículas conjuntivas", "Phrasal particles": "partículas de sintagma"}
PARTS["tipos"] = []
for l in D.get("part_listas", []):
    m = re.match(r"\{\{nihongo\|([^|}]*)\|([^|}]*)\|([^|}]*)\}\}", l["secao"]); exige(m and m.group(1) in TIPOP_PT, "tipo de partícula sem tradução: " + l["secao"])
    if not m: continue
    PARTS["tipos"].append({"en": m.group(1), "ja": m.group(2), "nome": m.group(3), "pt": TIPOP_PT.get(m.group(1), ""), "itens": [{"k": k, "r": r, "regra": romaji(k)} for k, r in l["itens"]]})
exige(len(PARTS["tipos"]) == 8, "esperava 8 tipos de partícula")
PARTS["todas"] = sorted(set(i["k"] for t in PARTS["tipos"] for i in t["itens"]))
exige(all(x["k"] in PARTS["todas"] for x in PARTS["glosadas"]) and all(x["k"] in PARTS["todas"] for x in PARTS["finais"]), "partícula glosada fora das listas")
# cópula: tabela "Conjugations of the copula" (só as formas escritas por inteiro, sem "cont. +")
CP = D.get("copula", {}); TEMPO_PT = {"nonpast": "não passado", "past": "passado", "negative nonpast": "negativo, não passado", "negative past": "negativo, passado", "conditional": "condicional", "provisional": "provisional", "volitional": "volitivo"}
NIVEL_PT = {"informal": "informal", "polite": "polida", "respectful": "respeitosa"}
COP = {"formas": [], "compostas": [], "ex": [], "ja": {"de": "では", "para": "じゃ"}}
for l in CP.get("linhas", []):
    if l["tempo"] not in TEMPO_PT or l["nivel"] not in NIVEL_PT: continue
    for f in l["formas"]:
        if not f["kana"]: continue
        o = {"tempo": l["tempo"], "tempoPt": TEMPO_PT[l["tempo"]], "nivel": l["nivel"], "nivelPt": NIVEL_PT[l["nivel"]], "kana": f["kana"], "r": f["r"], "regra": romaji(f["kana"])}
        o["bate"] = f["r"].replace(" ", "") in (romaji(f["kana"], True), romaji(f["kana"], False))
        (COP["compostas"] if f["pre"] else COP["formas"]).append(dict(o, pre=f["pre"]) if f["pre"] else o)
exige(len(COP["formas"]) == 16, "esperava 16 formas diretas da cópula, li %d" % len(COP["formas"]))
exige(any(f["kana"] == "だ" and f["tempo"] == "nonpast" and f["nivel"] == "informal" for f in COP["formas"]) and any(f["kana"] == "です" and f["nivel"] == "polite" for f in COP["formas"]), "だ e です não estão onde a tabela os põe")
exige("では" in D["notas"]["go_ja"]["en"] and "じゃ" in D["notas"]["go_ja"]["en"], "a nota go_ja não traz では e じゃ")
CEX_PT = {"ジョンは学生だ。": "John é estudante.", "明日も晴れなら、ピクニックしよう。": "Se amanhã também fizer tempo bom, vamos fazer um piquenique."}
for e in CP.get("ex", []):
    exige(e["jp"] in CEX_PT, "exemplo da cópula sem tradução: " + e["jp"]); COP["ex"].append({"jp": e["jp"], "ro": e["ro"], "en": e["en"], "pt": CEX_PT.get(e["jp"], ""), "negrito": e["negrito"]})

# ---------------------------------------------------------------- partículas (JG06, JG07): tabela de usos da "Japanese particles", contrastes e o par do elefante
for k in [k for k in D["notas"] if k[:3] in ("pa_", "pc_")]: exige(k in NOTAS_PT, "nota de partícula sem tradução: " + k)
PU_TEMA = {"wa": "JG06", "ga": "JG06", "o": "JG06", "no": "JG06", "mo": "JG06", "ni": "JG07", "e": "JG07", "de": "JG07", "to": "JG07", "kara": "JG07", "made": "JG07", "ya": "JG07"}
PU_K = {"wa": "は", "ga": "が", "o": "を", "no": "の", "mo": "も", "ni": "に", "e": "へ", "de": "で", "to": "と", "kara": "から", "made": "まで", "ya": "や"}
PINFO_PT = {
 "wa": "は wa é um marcador de tópico. Na convenção atual escreve-se com a grafia histórica は, apesar da pronúncia moderna.",
 "ga": "Funciona como: identificador (identifica algo não especificado) e conjunção (\"mas\"). Não confundir com a partícula は.",
 "o": "Funciona como: objeto direto. Traduz-se também por \"através de, de, por\" (só com verbos de movimento).",
 "no": "Funciona como: indicador de posse, ligação entre substantivos, marcador de sujeito (em orações subordinadas), nominalização.",
 "mo": "Traduz-se por \"também\". Mo sempre substitui wa e ga, mas pode vir depois de outras partículas.",
 "ni": "Traduz-se por \"a, em, para\"; objeto indireto, direção; depois de um adjetivo em na, forma um advérbio.",
 "e": "Traduz-se por \"a, para\"; direção. Na convenção atual escreve-se com a grafia histórica へ, apesar da pronúncia moderna.",
 "de": "De pode ser usada como \"em\" ou \"por meio de\".",
 "to": "Traduz-se por \"e\" (conjunção); \"com\" (preposição); \"se\"; citação.",
 "kara": "Traduz-se por \"de, depois de, porque\".",
 "made": "Traduz-se por \"até\". Indica um tempo ou um lugar como limite.",
 "ya": "Ya é usada para fazer listas incompletas de coisas (em geral substantivos). Para uma lista completa, usa-se a partícula to."}
# trecho em inglês que tem de estar na descrição da fonte, para a frase do site valer
PINFO_EN = {"wa": "topic marker", "ga": "identifier", "o": "direct object", "no": "possession indicator", "mo": "always replaces wa and ga", "ni": "indirect object", "e": "direction", "de": "\"at\" or \"by\"", "to": "quotation", "kara": "from, after, because", "made": "as a limit", "ya": "incomplete lists"}
# (partícula/índice na tabela da fonte) → [rótulo do uso em português, tradução do exemplo]; quem não está aqui fica fora, com o motivo em PU_FORA
PU_PT = {
 "ga/0": ["sujeito (responde a uma pergunta)", "O gato comeu a ração. [Responde: \"O que comeu a ração?\"]"], "ga/1": ["sujeito (responde a uma pergunta)", "Eu gosto de cachorros. [Responde: \"Do que você gosta?\"]"],
 "ga/2": ["ligação antiga entre substantivos", "meu / nosso país"], "ga/3": ["ligação antiga entre substantivos", "Colina da Vista do Fuji"], "ga/4": ["ligação antiga entre substantivos", "Planície do Portão (lugar da batalha de Sekigahara)"],
 "ga/5": ["conjunção (mas…)", "Gosto de cachorros, mas detesto gatos."],
 "o/0": ["objeto direto", "O gato comeu a comida."], "o/1": ["por onde se passa (movimento)", "voar pelo céu"],
 "no/0": ["posse", "o carro do professor"], "no/1": ["posse", "meu computador"], "no/2": ["posse", "sua lição de casa"], "no/3": ["ligação entre substantivos", "a Toyota, a [empresa] de carros"],
 "no/4": ["sujeito em oração subordinada", "O bolo que ele fez estava gostoso."], "no/5": ["transforma adjetivo em substantivo", "O (mais) barato é este."], "no/6": ["transforma verbo em substantivo", "Adoro comer."],
 "no/7": ["fim de frase: pergunta ou ênfase", "Você já comeu?"], "no/8": ["fim de frase: pergunta ou ênfase", "É um carro?"], "no/9": ["fim de frase: pergunta ou ênfase", "Eu já dei para ele!"],
 "mo/0": ["também", "Deram (algo) para mim também."],
 "ni/0": ["lugar onde se está", "Estou na escola."], "ni/1": ["direção", "Vou à escola."], "ni/2": ["objeto indireto", "Devolva para mim."], "ni/3": ["agente da passiva", "Fui picado por um mosquito."],
 "ni/4": ["finalidade", "Vou ver um filme."], "ni/5": ["forma advérbio", "educado, educadamente"],
 "e/0": ["direção", "Bem-vindo ao Japão!"],
 "de/0": ["instrumento", "Vamos de bicicleta."], "de/1": ["lugar da ação", "Quero descansar aqui."], "de/2": ["língua", "Escrevi a carta em japonês."], "de/3": ["forma te da cópula: \"é, e por isso…\"", "Você é querido (e por isso) fico feliz. / Que bom que eu gosto de você."],
 "to/0": ["e (junta substantivos)", "aquilo e isto"], "to/3": ["com", "Quer ir comigo?"], "to/4": ["se", "Se você estudar, vai entender."], "to/5": ["citação", "\"Até o mar!\", gritou."],
 "kara/0": ["de (origem)", "Ele voltou de Tóquio."], "kara/1": ["de (origem)", "uma conversa de muito tempo atrás"], "kara/2": ["depois de", "Venha depois de terminar."], "kara/3": ["porque", "Como ele não come carne, lámen não dá."],
 "made/0": ["até (lugar ou tempo)", "Este trem vai até Shimonoseki."], "made/1": ["até (com verbo)", "Vou esperar até você voltar para casa."],
 "ya/0": ["lista incompleta", "Minhas comidas preferidas são doces, pão, tangerina etc."]}
PU_FORA = {"to/1": "a tradução da fonte (\"that or this\") não combina com o rótulo \"conjunction\" da mesma linha", "to/2": "combinação へ と, fora do alcance do tema"}
PUSOS = {}
def _sp(s): return s.replace(" ", "").replace("　", "")
for r, tema in PU_TEMA.items():
    cand = [p for p in D.get("part_usos", []) if p["r"].split("\n")[0].strip() == r and p["k"].split()[0].startswith(PU_K[r])]
    exige(len(cand) == 1, "partícula %s: esperava uma cabeça na tabela de usos, achei %d" % (r, len(cand)))
    if len(cand) != 1: continue
    p = cand[0]; k = PU_K[r]
    exige(PINFO_EN[r] in p["info"], "a descrição da fonte de %s não traz \"%s\"" % (r, PINFO_EN[r]))
    lido = romaji(k)
    ent = {"k": k, "r": r, "tema": tema, "info": p["info"][:420], "infoPt": PINFO_PT[r], "regra": lido, "usos": []}
    for i, u in enumerate(p["usos"]):
        ch = "%s/%d" % (r, i)
        if ch in PU_FORA: continue
        exige(ch in PU_PT, "uso sem tradução: %s %s | %s" % (ch, u["jp"], u["en"]))
        if ch not in PU_PT: continue
        jp = _sp(u["jp"]); neg = _sp(u["negJ"][0]) if u["negJ"] else None
        if neg:
            a = jp.find(neg); exige(a >= 0 and neg.endswith(k), "uso %s: o negrito da fonte não termina na partícula (%s)" % (ch, neg)); pos = a + len(neg) - len(k); ini = a
            exige(u["negR"] and _limpo(u["negR"][0]).lower().endswith(r), "uso %s: o negrito da leitura não termina em %s" % (ch, r))
        else:
            pos = jp.find(k); ini = pos; exige(pos >= 0, "uso %s: partícula não achada no exemplo" % ch)
        exige(jp[pos:pos + len(k)] == k, "uso %s: posição da partícula errada" % ch)
        exige(re.search(r"(^|[ ,!「])" + r + r"($|[ ,.?!])", u["ro"].lower()) is not None, "uso %s: a leitura da fonte não traz %s como palavra" % (ch, r))
        ent["usos"].append({"i": i, "el": u["el"], "elPt": PU_PT[ch][0], "jp": jp, "ro": u["ro"], "en": u["en"], "pt": PU_PT[ch][1], "ini": ini, "pos": pos})
    PUSOS[r] = ent
exige(set(PU_PT) | set(PU_FORA) >= set("%s/%d" % (r, i) for r in PU_TEMA for p in D.get("part_usos", []) if p["r"].split("\n")[0].strip() == r and p["k"].split()[0].startswith(PU_K[r]) for i in range(len(p["usos"]))), "há uso da fonte sem decisão (nem tradução nem motivo de ficar fora)")
for ch in PU_PT: exige(ch.split("/")[0] in PUSOS and any(u["i"] == int(ch.split("/")[1]) for u in PUSOS[ch.split("/")[0]]["usos"]), "tradução sem uso na fonte: " + ch)
# contrastes (frase da seção "Contrast", com a leitura e a tradução da fonte)
# cada frase vem MARCADA à mão: [partícula] entre colchetes; o gerador confere que, tirando os colchetes, sobra a frase da fonte, e que a leitura de cada partícula marcada aparece como palavra na leitura da fonte
PCT_PT = {"日本[に]住んでいる。": ["Moro no Japão.", "JG07", "lugar"], "学校[に]いる。": ["Estou na escola.", "JG07", "lugar"], "学校[で]寝る。": ["Durmo na escola.", "JG07", "lugar"], "学校[に]行く。": ["Vou à escola.", "JG07", "direcao"],
 "友達[に]会う。": ["Vou encontrar meus amigos.", "JG07", "direcao"], "本[を]買い[に]行った。": ["Fui comprar um livro.", "JG07", "direcao"], "友達[に]会い[に]京都[へ]行った。": ["Fui a Quioto para encontrar meus amigos.", "JG07", "direcao"],
 "十一時[に]寝ます": ["Vou dormir às 11 horas.", "JG07", "tempo"], "私[は]昨日仕事[に]行きませんでした": ["Não fui trabalhar ontem.", "JG07", "tempo"], "ご飯[が]食べたい。": ["Quero comer arroz.", "JG06", "querer"], "ご飯[を]食べたい。": ["Quero comer arroz.", "JG06", "querer"]}
K_R = {v: k for k, v in PU_K.items()}
def _marcas(m, ro, onde):
    limpo = ""; mk = []; i = 0
    while i < len(m):
        if m[i] == "[":
            f = m.index("]", i); k = m[i + 1:f]; exige(k in K_R, "%s: partícula marcada desconhecida %s" % (onde, k)); mk.append([len(limpo), len(k), K_R.get(k, "")]); limpo += k; i = f + 1
        else: limpo += m[i]; i += 1
    pal = [w for w in re.split(r"[ \-.,?!\"]+", ro.lower()) if w]
    for a, n, r in mk: exige(pal.count(r) >= sum(1 for x in mk if x[2] == r), "%s: a leitura da fonte não traz %s tantas vezes quantas a marca" % (onde, r))
    return limpo, mk
PCONTR = []; _v = {}
for m, t in PCT_PT.items(): _v[m.replace("[", "").replace("]", "")] = (m, t)
_u = set()
for c in D.get("part_contr", []):
    if c["jp"] in _u: continue
    _u.add(c["jp"]); exige(c["jp"] in _v, "exemplo de contraste sem tradução: " + c["jp"])
    if c["jp"] not in _v: continue
    m, t = _v[c["jp"]]; limpo, mk = _marcas(m, c["ro"], c["jp"]); PCONTR.append({"jp": c["jp"], "ro": c["ro"], "en": c["en"], "pt": t[0], "tema": t[1], "grupo": t[2], "marcas": mk})
for j in _v: exige(j in _u, "tradução de contraste sem frase na fonte: " + j)
EL = D.get("elefante", []); exige(len(EL) == 2 and "its nose is long" in D["notas"]["pa_elef"]["en"] and "the elephant's nose is long" in D["notas"]["pa_elef"]["en"], "par do elefante incompleto")
ELEF = []
if len(EL) == 2:
    for e, m, en, pt in [(EL[0], "象[は]鼻[が]長い", "(speaking of) the elephant, its nose is long", "(Falando do) elefante, o nariz dele é comprido."), (EL[1], "象[の]鼻[は]長い", "the elephant's nose is long", "O nariz do elefante é comprido.")]:
        limpo, mk = _marcas(m, e["ro"], e["jp"]); exige(limpo == e["jp"], "elefante: a marca não refaz a frase"); ELEF.append({"jp": e["jp"], "ro": e["ro"], "en": en, "pt": pt, "tema": "JG06", "grupo": "elefante", "marcas": mk})


# ---------------------------------------------------------------- substantivos, pronomes e demonstrativos (JG08)
NM = D.get("nomes", {})
SERIES = ["ko", "so", "a", "do"]
SERIE_PT = {"ko": "perto de quem fala", "so": "perto de quem ouve", "a": "longe dos dois", "do": "pergunta"}
exige(all(w in D["notas"]["dm_series"]["en"] for w in ("closer to the speaker", "closer to the hearer", "distant to both", "interrogative")), "a nota dm_series não sustenta as quatro séries")
SUF_PT = {"-re": "coisa", "-no": "antes de substantivo", "-nna": "tipo", "-ko": "lugar", "-chira": "direção, lado", "-u": "modo", "-itsu": "pessoa"}
DEM_PT = {"this one": "este (aqui)", "that one": "esse (aí)", "that one over there": "aquele (lá)", "which one?": "qual?", "(of) this": "este … (antes do nome)", "(of) that": "esse … (antes do nome)", "(of) that over there": "aquele … (antes do nome)", "(of) what?": "qual …? (antes do nome)",
 "like this": "assim, deste tipo", "like that": "desse tipo", "like that over there": "daquele tipo", "what sort of?": "de que tipo?", "here": "aqui", "there": "aí", "over there": "lá", "where?": "onde?",
 "this way": "para cá, deste lado", "that way": "para aí, desse lado", "that way over there": "para lá, daquele lado", "which way?": "para que lado?", "in this manner": "deste modo", "in that manner": "desse modo", "in that (other) manner": "daquele (outro) modo", "how? in what manner?": "como? de que modo?",
 "this person": "este sujeito", "that person": "esse sujeito", "that (other) person": "aquele (outro) sujeito", "who?": "quem?"}
ROD_PT = {"irregular formation": "formação irregular", "colloquially contracted to -cchi": "na fala informal, contraído em -cchi", "-ou is represented by -ō": "-ou é escrito -ō"}
# kana montado pelo site a partir da leitura (a tabela da fonte só traz letras latinas); só vale se, lido de volta pela regra, der a mesma leitura
_HIRA = {}
for e in KANA:
    if e.get("h") and e.get("r") and e["r"] not in _HIRA: _HIRA[e["r"]] = e["h"]
def de_romaji(r):
    s = r.replace("ō", "ou"); out = ""; i = 0
    while i < len(s):
        if s[i] == "n" and (i + 1 == len(s) or s[i + 1] not in "aiueoy"): out += "ん"; i += 1; continue
        if i + 1 < len(s) and s[i] == s[i + 1] and s[i] not in "aiueon": out += "っ"; i += 1; continue
        for n in (3, 2, 1):
            if s[i:i + n] in _HIRA: out += _HIRA[s[i:i + n]]; i += n; break
        else: return None
    return out
DEMS = []; MED_DEM = {"total": 0, "kana": 0, "sem": []}
for x in NM.get("dem", []):
    exige(x["suf"] in SUF_PT, "terminação de demonstrativo sem tradução: " + x["suf"]); li = {"suf": x["suf"], "sufPt": SUF_PT.get(x["suf"], ""), "nota": x["nota"], "itens": []}
    for s_, it in zip(SERIES, x["itens"]):
        exige(it["en"] in DEM_PT, "demonstrativo sem tradução: " + it["en"]); exige(it["r"].startswith(s_[0]) or it["r"] == "ā", "demonstrativo fora da série: " + it["r"])
        kana = None if it["r"] == "ā" else de_romaji(it["r"]); MED_DEM["total"] += 1
        if kana and romaji(kana) == it["r"]: MED_DEM["kana"] += 1
        else: kana = None; MED_DEM["sem"].append(it["r"])
        li["itens"].append({"r": it["r"], "serie": s_, "kana": kana, "en": it["en"], "pt": DEM_PT.get(it["en"], ""), "nota": it["nota"]})
    DEMS.append(li)
exige(MED_DEM["sem"] == ["ā"], "demonstrativos sem kana conferido: %s" % MED_DEM["sem"])
# "naFonte": a fonte escreve essa forma em kana, como palavra inteira de uma frase com transliteração ou numa palavra citada (この本)
_tok_fonte = set(w.strip("。、？！?!「」（）()＊…") for x in D.get("inter", []) for w in x["jp"]) | set(p["k"] for p in NM.get("pal", []))
for li in DEMS:
    for it in li["itens"]: it["naFonte"] = bool(it["kana"]) and (it["kana"] in _tok_fonte or it["kana"] + "本" in _tok_fonte)
for r_ in NM.get("rodape", []): exige(r_ in ROD_PT, "rodapé de demonstrativo sem tradução: " + r_)
NIVEL_PR = {"very informal": "muito informal", "plain, informal": "informal", "polite": "polido"}
PESSOA_PT = {"first": "1ª pessoa", "second": "2ª pessoa", "third": "3ª pessoa"}
NOTA_PR = {"": "", "male": "homem", "female": "mulher", "gender neutral": "neutro", "pejorative": "pejorativo", "referring to males": "falando de homem", "referring to females": "falando de mulher"}
PRONS = []
for q in NM.get("pron", []):
    exige(q["nivel"] in NIVEL_PR and q["nota"] in NOTA_PR, "pronome com rótulo sem tradução: %s" % q); PRONS.append({"pessoa": q["pessoa"], "pessoaPt": PESSOA_PT[q["pessoa"]], "nivel": q["nivel"], "nivelPt": NIVEL_PR.get(q["nivel"], ""), "nota": q["nota"], "notaPt": NOTA_PR.get(q["nota"], ""), "k": q["k"], "r": q["r"]})
RESP_PT = {"meal": "refeição, arroz", "money": "dinheiro", "body": "corpo", "word(s)": "palavra(s)"}
RESP = [{"en": x["en"], "pt": RESP_PT[x["en"]], "simples": x["simples"][0], "resp": x["resp"]} for x in NM.get("resp", []) if x["en"] in RESP_PT]
exige(len(RESP) == 4, "formas respeitosas incompletas")
# palavras que as frases de regra escrevem com a leitura: [tradução do site, grupo]; base → coletivo
COL_PT = [["人", "人々", "pessoa", "muita gente, as pessoas em geral"], ["私", "私たち", "eu", "nós"], ["あなた", "あなたたち", "você", "vocês"], ["僕", "僕ら", "eu (rapaz)", "nós (menos formal, mais masculino)"], ["我", "我々", "eu (pouco usado)", "nós"], ["子供", "子供たち", "criança", "crianças"], ["友達", "友達たち", "amigo", "amigos (pouco comum)"], ["車", "車たち", "carro", "carros (coloquial, não aceito como padrão)"]]
_pal = {p["k"]: p for p in NM.get("pal", [])}
COLET = []
for a, b, pa, pb in COL_PT:
    exige(a in _pal and b in _pal, "coletivo sem par na fonte: %s %s" % (a, b))
    if a in _pal and b in _pal: COLET.append({"base": a, "baseR": _pal[a]["r"], "basePt": pa, "col": b, "colR": _pal[b]["r"], "colPt": pb, "tipo": "redup" if b == a + "々" else ("ra" if b.endswith("ら") else "tachi")})
for k in ("猫", "その", "この本", "その本", "背の高い彼", "自分", "代名詞"): exige(k in _pal, "palavra citada pelo tema fora da fonte: " + k)
NOMS = {"dem": DEMS, "series": [{"s": s_, "pt": SERIE_PT[s_]} for s_ in SERIES], "rodape": [{"en": r_, "pt": ROD_PT.get(r_, "")} for r_ in NM.get("rodape", [])], "pron": PRONS, "niveis": [{"en": n_, "pt": NIVEL_PR.get(n_, "")} for n_ in NM.get("niveis", [])], "resp": RESP, "colet": COLET, "pal": {k: _pal[k]["r"] for k in ("猫", "その", "この本", "その本", "背の高い彼", "自分", "代名詞") if k in _pal}, "medida": MED_DEM}


# ---------------------------------------------------------------- verbos (JG09 em diante)
# Banco de verbos = os verbos de que as fontes dão o GRUPO e a forma de dicionário com a leitura. O grupo de cada um é lido da fonte
# (tabela, lista ou frase de regra); à mão ficam só a palavra em inglês exigida na glosa da fonte e a tradução.
VB = D["verbos"]; _N = D["notas"]
VB_PT = [  # [escrita, leitura, palavra em inglês que tem de estar numa glosa da fonte, tradução do site]
 ["書く", "kaku", "write", "escrever"], ["見る", "miru", "see", "ver"], ["食べる", "taberu", "eat", "comer"], ["する", "suru", "do", "fazer"], ["来る", "kuru", "come", "vir"],
 ["使う", "tsukau", "use", "usar"], ["読む", "yomu", "read", "ler"], ["止める", "tomeru", "stop", "parar (algo)"], ["切る", "kiru", "cut", "cortar"], ["着る", "kiru", "wear", "vestir"],
 ["帰る", "kaeru", "return", "voltar (para casa)"], ["変える", "kaeru", "change", "mudar (algo)"], ["要る", "iru", "need", "precisar"], ["居る", "iru", "exist", "existir, estar"],
 ["入る", "hairu", "enter", "entrar"], ["走る", "hashiru", "run", "correr"], ["知る", "shiru", "know", "saber"], ["喋る", "shaberu", "talk", "conversar"],
 ["湿る", "shimeru", "damp", "ficar úmido"], ["閉める", "shimeru", "close", "fechar"], ["くれる", "kureru", "give", "dar (a mim)"], ["ある", "aru", "be", "haver, existir (coisas)"],
 ["行く", "iku", "go", "ir"], ["起きる", "okiru", "get up", "levantar-se"], ["びびる", "bibiru", "surprised", "levar um susto"], ["のめる", "nomeru", "fall forward", "cair para a frente"],
 ["契る", "chigiru", "pledge", "prometer"], ["嘲る", "azakeru", "ridicule", "ridicularizar"]]
# de onde a fonte tira o grupo de cada verbo: (escrita, leitura) → [grupo, onde]
_grp = {}
def _poe(k, r, g, onde):
    ch = (k, r)
    if ch in _grp: exige(_grp[ch][0] == g, "grupo divergente nas fontes: %s %s (%s × %s)" % (k, r, _grp[ch], g)); _grp[ch][1].append(onde)
    else: _grp[ch] = [g, [onde]]
_COLG = {"1": "godan", "1w": "godan", "2a": "ichidan", "2b": "ichidan", "sa": "suru", "ka": "kuru"}
for (k_, r_), c_ in zip(VB["conj_cab"], ["1", "2a", "2b", "sa", "ka"]): _poe(k_, r_, _COLG[c_], "tabela de conjugação")
_term = [x for x in VB["radicais"] if x["nome"] == "Terminal"][0]["cols"]
for c_, v_ in _term.items(): _poe(v_[0][0], v_[0][1].replace(".", ""), _COLG[c_], "tabela das formas-radical")
for x in VB["grupos"]: _poe(x["verbo"], x["vr"], x["grupo"], "tabela Verb groups")
for x in VB["comp"]: _poe(x["verbo"], x["vr"], x["grupo"], "tabela de comparação")
for x in VB["excecoes"]: _poe(x["k"], x["r"], "godan", "lista das exceções comuns")
for x in VB["pares"]:
    _poe(x["godan"]["k"], x["r"], "godan", "tabela dos pares"); _poe(x["ichidan"]["k"], x["r"], "ichidan", "tabela dos pares")
for k_, r_, g_, nk, ped in [["くれる", "kureru", "ichidan", "vb_2b", "(くれる, kureru)"], ["着る", "kiru", "ichidan", "vb_2a", "(着る, kiru)"], ["ある", "aru", "godan", "gi_exc", "aru (ある) is a quinquegrade verb"],
                            ["起きる", "okiru", "ichidan", "gi_2oku", "(起きる, okiru)"], ["びびる", "bibiru", "godan", "gi_hira", "(びびる, bibiru)"], ["のめる", "nomeru", "godan", "gi_hira", "(のめる, nomeru)"],
                            ["契る", "chigiru", "godan", "gi_1oku", "(契る, chi-gi-ru)"], ["嘲る", "azakeru", "godan", "gi_1oku", "(嘲る, a-za-ke-ru)"], ["知る", "shiru", "godan", "cj_grupo", "shiru (知る) and kiru (着る) belong to different verb categories (godan and ichidan, respectively)"]]:
    exige(nk in _N and ped in _N[nk]["en"], "frase de regra sem o verbo: %s em %s" % (k_, nk)); _poe(k_, r_, g_, "frase de regra")
# 行く: a tabela de classificação dá 行かない como cinco linhas, e a frase da mudança de som escreve 行く (iku)
exige(any(x["k"] == "行かない" and x["grupo"] == "godan" for x in VB["classe"]) and "(行く, iku)" in _N["on_iku"]["en"], "行く sem apoio na fonte"); _poe("行く", "iku", "godan", "tabela de classificação")
_FORMA = {"polite imperfective": "masu", "plain perfective": "ta", "plain negative imperfective": "nai", "plain negative perfective": "nakatta", "-te form (gerundive)": "te", "provisional conditional": "ba", "past conditional": "tara",
          "volitional": "vol", "passive": "pass", "causative": "caus", "potential": "pot", "Negative": "nai", "Polite": "masu", "Polite form": "masu", "Potential": "pot", "Potential form": "pot", "Hortative": "vol", "Volitional form": "vol"}
FORMA_PT = {"dic": "forma de dicionário", "masu": "polida (-masu)", "nai": "negativa simples (-nai)", "ta": "passado simples (-ta)", "nakatta": "negativa do passado (-nakatta)", "te": "forma -te", "ba": "condicional (-ba)", "tara": "condicional (-tara)",
            "vol": "volitiva (-ō, -yō)", "pass": "passiva", "caus": "causativa", "pot": "potencial"}
_formas = {}  # (k, r) → {forma: [{k, r, onde}]}
_colv = dict(zip(["1", "2a", "2b", "sa", "ka"], [tuple(x) for x in VB["conj_cab"]]))
REGRA_F = {}
for c_ in VB["conj"]:
    exige(c_["forma"] in _FORMA, "forma sem id: " + c_["forma"]); f_ = _FORMA.get(c_["forma"])
    REGRA_F.setdefault(f_, []); REGRA_F[f_] += [c_["regra"]] if c_["regra"] not in REGRA_F[f_] else []
    if c_["nota"] == "1" and f_ == "pot": continue   # 出来る: a nota da fonte diz que é outro verbo
    _formas.setdefault(_colv[c_["col"]], {}).setdefault(f_, []).append({"k": c_["k"].replace("・", ""), "r": c_["r"].replace(".", ""), "corte": c_["r"], "onde": "tabela de conjugação"})
for x in VB["grupos"] + VB["comp"]:
    if x["forma"] == "Dictionary": continue
    exige(x["forma"] in _FORMA, "forma sem id: " + x["forma"]); _formas.setdefault((x["verbo"], x["vr"]), {}).setdefault(_FORMA[x["forma"]], []).append({"k": x["k"], "r": x["r"], "corte": None, "onde": "tabela Verb groups" if x in VB["grupos"] else "tabela de comparação"})
VERBOS = []
for k_, r_, en_, pt_ in VB_PT:
    exige((k_, r_) in _grp, "verbo sem grupo na fonte: %s %s" % (k_, r_)); gl = VB["glosas"].get(k_ + "|" + r_, [])
    exige(any(en_ in g for g in gl), "verbo sem a glosa exigida: %s %s (%s) %s" % (k_, r_, en_, gl))
    fs = {}
    for f_, lst in _formas.get((k_, r_), {}).items():
        # a mesma forma em duas tabelas: a leitura tem de ser a mesma (ō e ou contam como iguais); a escrita em kana da tabela Verb groups (みない) fica como variante
        rs = set(x["r"].replace("ō", "ou") for x in lst); exige(len(rs) == 1, "leituras divergentes: %s %s %s" % (k_, f_, [x["r"] for x in lst]))
        pri = [x for x in lst if x["onde"] == "tabela de conjugação"] or lst
        fs[f_] = {"k": pri[0]["k"], "r": pri[0]["r"], "corte": pri[0]["corte"], "onde": sorted(set(x["onde"] for x in lst)), "var": sorted(set(x["k"] for x in lst if x["k"] != pri[0]["k"]))}
    g_ = _grp.get((k_, r_), ["", []])
    VERBOS.append({"k": k_, "r": r_, "grupo": g_[0], "onde": sorted(set(g_[1])), "en": next((g for g in gl if en_ in g), ""), "pt": pt_, "f": fs})
exige(len(set((v["k"], v["r"]) for v in VERBOS)) == len(VERBOS), "verbo repetido no banco")
RAD_PT = {"Irrealis": "irrealis (do negativo)", "Continuative": "continuativa (de ligação)", "Terminal": "terminal (de dicionário)", "Hypothetical": "hipotética", "Imperative": "imperativa"}
RADS = [{"nome": x["nome"], "pt": RAD_PT[x["nome"]], "ja": x["ja"], "cols": {c: [[a.replace("・", ""), b] for a, b in v] for c, v in x["cols"].items()}} for x in VB["radicais"]]
ONB_PT = ["vira っ (consoante dobrada)", "vira ん, e o t seguinte fica sonoro (d)", "vira い", "vira い, e o t seguinte fica sonoro (d)"]
ONB = [{"fins": x["fins"], "en": x["vira"], "pt": ONB_PT[i], "voz": x["voz"], "ex": x["ex"]} for i, x in enumerate(VB["onbin"])]
CLASSE_PT = {"to not think": "não pensar", "to not go": "não ir", "to not wake up": "não acordar", "to not eat": "não comer"}
CLASSE = [dict(x, pt=CLASSE_PT[x["en"]]) for x in VB["classe"]]
_v = {(v["k"], v["r"]): v for v in VERBOS}
EXC = [{"k": x["k"], "r": x["r"], "en": x["en"], "pt": _v[(x["k"], x["r"])]["pt"]} for x in VB["excecoes"]]
PARES_V = [{"r": x["r"], "godan": {"k": x["godan"]["k"], "en": x["godan"]["en"], "pt": _v[(x["godan"]["k"], x["r"])]["pt"]}, "ichidan": {"k": x["ichidan"]["k"], "en": x["ichidan"]["en"], "pt": _v[(x["ichidan"]["k"], x["r"])]["pt"]}} for x in VB["pares"]]
exige("-masen" in _N["vb_masu"]["en"] and "-masen deshita" in _N["vb_masu"]["en"], "frase do -masen mudou")
VERBS = {"lista": VERBOS, "formaPt": FORMA_PT, "regraF": REGRA_F, "radicais": RADS, "onbin": ONB, "iku": VB["iku"], "classe": CLASSE, "excecoes": EXC, "pares": PARES_V, "rodape": VB["conj_rodape"],
         "medida": {"verbos": len(VERBOS), "godan": sum(v["grupo"] == "godan" for v in VERBOS), "ichidan": sum(v["grupo"] == "ichidan" for v in VERBOS), "comMasu": sum("masu" in v["f"] for v in VERBOS), "comNai": sum("nai" in v["f"] for v in VERBOS)}}

# ---------------------------------------------------------------- passado e negativo (JG10)
# Tabelas do perfectivo e do negativo das páginas de conjugação (ren'yōkei e mizenkei), frases de exemplo e pares de polidez.
# À mão: a tradução de cada verbo (PA_PT), os verbos que ficam fora (PA_FORA, com o motivo), a tradução das frases escolhidas (FRP_PT) e das funções (FN_PT).
PA = D["passado"]
_PGRP = {"Godan and pseudo-yodan verbs": "godan", "Irregular godan verbs": "godan", "Ichidan verbs": "ichidan"}
PA_IRR = {"する": "suru", "来る": "kuru"}
PA_PT = {"結う": "amarrar", "言う": "dizer", "会う": "encontrar", "祝う": "comemorar", "紛う": "confundir", "給う": "conceder", "宣う": "dizer (respeitoso)", "負う": "carregar (nas costas)",
         "覆う": "cobrir", "問う": "perguntar", "訪う": "visitar", "請う": "pedir", "恋う": "ansiar por", "厭う": "ter má vontade com", "勝つ": "vencer", "狩る": "caçar", "貸す": "emprestar",
         "書く": "escrever", "嗅ぐ": "cheirar", "呼ぶ": "chamar", "読む": "ler", "死ぬ": "morrer", "行く": "ir", "見る": "olhar", "出る": "sair", "する": "fazer", "来る": "vir",
         "知る": "ficar sabendo", "愛す": "amar", "達す": "alcançar", "有る": "existir, haver", "達しる": "alcançar", "察しる": "adivinhar", "信じる": "acreditar", "進じる": "dar (de presente)", "進ぜる": "dar (de presente)"}
PA_FORA = {"勉強する": "composto de する: a tabela dá várias formas e este tema fica nos verbos simples", "愛する": "composto de する (a tabela mostra que ele se conjuga como 愛す)",
           "達する": "composto de する com duas formas na tabela", "察する": "composto de する", "信ずる": "forma em -zuru, composta", "進ずる": "forma em -zuru, composta, com duas formas na tabela"}
def _pa_linha(x, tab):
    k = x["dic"]["k"]
    if x["grupo"] not in _PGRP and k not in PA_IRR and k not in PA_FORA: return None   # auxiliares e adjetivos ficam fora deste tema
    if k in PA_FORA: return None
    exige(k in PA_PT, "verbo da tabela %s sem decisão: %s" % (tab, k))
    g = PA_IRR.get(k) or _PGRP[x["grupo"]]
    if k in PA_IRR: exige(x["grupo"] == "Irregular verbs", "irregular fora do lugar: " + k)
    ok = [f for f in x["formas"] if f["en"]]; exige(len(ok) >= 1, "linha sem forma com glosa: " + k)
    m = ok[0]; vs = [f for f in x["formas"] if f is not m]
    return {"k": k, "r": x["dic"]["r"].split("/")[0], "rs": x["dic"]["r"].split("/"), "en": x["dic"]["en"], "pt": PA_PT.get(k, ""), "grupo": g,
            "f": {"k": m["k"], "r": m["r"].split("/")[0], "rs": m["r"].split("/"), "en": m["en"]}, "var": [{"k": f["k"], "r": f["r"]} for f in vs], "irr": x["grupo"] == "Irregular godan verbs"}
PTA = [y for y in (_pa_linha(x, "do perfectivo") for x in PA["perf"]) if y]
PNAI = [y for y in (_pa_linha(x, "do negativo") for x in PA["neg"]) if y]
exige(len(PTA) == 27 and len(PNAI) == 23, "tamanho das tabelas mudou: %d %d" % (len(PTA), len(PNAI)))
# 無い → 無かった, da mesma tabela do perfectivo (passado do negativo); conferido contra a frase de -nakatta
_nk = [x for x in PA["perf"] if x["dic"]["k"] == "無い"]; exige(len(_nk) == 1, "linha de 無い não achada")
NAKATTA = {"k": "無い", "r": "nai", "f": [f for f in _nk[0]["formas"] if f["en"]][0]}
exige("‑nakatta" in _N["pf_nakatta"]["en"], "frase do -nakatta mudou")
# cruzamento: onde o banco de verbos (JG09) e as tabelas novas dão a mesma forma, a leitura tem de ser a mesma
_cz = []
for x in PTA + PNAI:
    v = next((w for w in VERBOS if w["k"] == x["k"] and w["r"] == x["r"]), None)
    f_ = "ta" if x in PTA else "nai"
    if v and f_ in v["f"]:
        exige(v["f"][f_]["r"] == x["f"]["r"], "tabela nova × banco: %s %s (%s × %s)" % (x["k"], f_, v["f"][f_]["r"], x["f"]["r"])); _cz.append(x["k"] + " " + f_)
# pares de polidez: só os de verbo (kaku e aru)
POL_T = {"-Masu makes nonpast affirmative verbs more polite": "masu", "-Masen makes nonpast negative verbs more polite": "masen",
         "-Masen deshita makes past negative verbs more polite": "masendeshita", "-Mashita makes past affirmative verbs more polite": "mashita"}
POL_PT = {"write": "escreve", "exist": "existe", "don't write": "não escreve", "don't exist": "não existe", "didn't write": "não escreveu", "didn't exist": "não existiu", "wrote": "escreveu", "existed": "existiu"}
POLV = [dict(t=POL_T[p["cat"]], de=p["de"], para=p["para"], en=p["en"], pt=POL_PT[p["en"]]) for p in PA["pol"] if p["cat"] in POL_T and p["en"] in POL_PT]
exige(len(POLV) == 8, "pares de polidez de verbo: %d" % len(POLV))
FN_PT = {"past time or past perfect": "tempo passado", "non-past perfect": "ação concluída, sem ser passado",
         "non-past state recently recognized by the speaker": "estado presente que quem fala acabou de perceber",
         "attributively, \"having done something with a persistent result\", instead of the gerundive -te iru": "antes de substantivo: resultado que continua",
         "politeness": "polidez", "general negation": "negação comum", "past negation in non-past form": "fato passado negado na forma de não passado",
         "rhetorically implied affirmation of the contrary": "pergunta negativa que sugere o contrário"}
FRP_PT = {
 "ドラゴン紫龍は死んだ‼": "O Dragão Shiryū morreu!",
 "日本は豊かになった。": "O Japão ficou rico.",
 "失敗した日には責任を取らなければならない": "Se eu falhar, vou ter de assumir a responsabilidade.",
 "負けた後のビールの味は、ますますほろ苦く感じられる": "A cerveja depois de uma derrota parece ainda mais amarga.",
 "除雪車が通った後には巨大な雪壁ができていく": "Depois que os limpa-neve passam, formam-se paredes enormes de neve.",
 "一度好きになった人のことは別れた後も気になる": "Uma pessoa de quem a gente gostou continua na cabeça mesmo depois da separação.",
 "そういえばFさんは別姓夫婦だったね。": "Pensando bem, o senhor e a senhora F são um casal com sobrenomes diferentes, né?",
 "これでしたか": "É este!",
 "そうそう、次の日曜は約束がありました": "Ah, é: no próximo domingo eu tenho um compromisso.",
 "安定した生活": "vida estável",
 "優れた画家": "pintor excelente",
 "判子をお持ちでしたね": "O senhor está com o seu carimbo (hanko), não está?",
 "フィオナは毎日ゴルダに会っていたが、この六年間、彼は一度も会いに来なかった。": "Fiona via Golda todos os dias, mas nestes seis anos ele não veio visitá-la nenhuma vez.",
 "それでも決して望みを失いませんでした。": "Mesmo assim, ele nunca perdeu a esperança.",
 "アメリカで街の中をお歩きになりましたか / 歩きません": "O senhor andou pelas ruas da cidade nos Estados Unidos? / Não andei.",
 "夜、遅くまで待ってたけど、来ないんだ": "Fiquei esperando até tarde da noite, mas ele não veio.",
 "読みませんか": "Não quer ler?",
 "来ると言ったのに来ないじゃありませんか": "Ele disse que vinha, mas pelo jeito não vem, não é?",
 "成績は優秀なほうではなかった": "As minhas notas não eram das melhores.",
 "ネズミが猫に勝てるはずがない": "Não há como um rato vencer um gato.",
}
FRP = []
for tipo, L in (("ta", PA["fex_p"]), ("nai", PA["fex_n"])):
    for x in L:
        if x["jp"] not in FRP_PT: continue
        exige(x["func"] in FN_PT, "função sem tradução: " + x["func"]); exige(len(x["bro"]) == len(x["bjp"]) and x["bro"], "negrito desencontrado: " + x["jp"])
        FRP.append({"tipo": tipo, "jp": x["jp"], "ro": x["ro"], "bjp": x["bjp"], "bro": x["bro"], "en": x["en"], "pt": FRP_PT[x["jp"]], "fn": x["func"], "fnpt": FN_PT[x["func"]]})
exige(len(FRP) == len(FRP_PT), "frase escolhida que não está na fonte: %s" % [k for k in FRP_PT if k not in [f["jp"] for f in FRP]])
PASS = {"ta": PTA, "nai": PNAI, "nakatta": NAKATTA, "pol": POLV, "frases": FRP, "fora": PA_FORA, "cruz": _cz,
        "medida": {"ta": len(PTA), "nai": len(PNAI), "frases": len(FRP), "cruz": len(_cz)}}


# ---------------------------------------------------------------- forma -te (JG12)
# Seção Gerund da "Japanese conjugation (ren'yōkei base)": tabela do gerúndio, frases de exemplo com a função, verbos auxiliares.
# À mão: a tradução das funções (FT_PT), das frases escolhidas (FRT_PT, FRS_PT), o nome de cada auxiliar escolhido (SUB_PT) e
# o sentido de cada função dos auxiliares (FS_PT). A tradução dos verbos é a de PA_PT (JG10).
TD = D["forma_te"]
TEV = [y for y in (_pa_linha(x, "do gerúndio") for x in TD["tab"]) if y]
exige(len(TEV) == 27, "tabela do gerúndio: %d verbos" % len(TEV))
exige(sorted(x["k"] for x in TEV) == sorted(x["k"] for x in PTA), "os verbos do gerúndio e do perfectivo não são os mesmos")
_czt = []
for x in TEV:
    v = next((w for w in VERBOS if w["k"] == x["k"] and w["r"] == x["r"]), None)
    if v and "te" in v["f"]:
        exige(v["f"]["te"]["r"] == x["f"]["r"], "gerúndio × banco: %s (%s × %s)" % (x["k"], v["f"]["te"]["r"], x["f"]["r"])); _czt.append(x["k"])
TEADJ, TEADJ_FORA = [], {}
for x in TD["tab"]:
    if not x["grupo"].startswith("Adjectives") or x["dic"]["k"].startswith("〜") or x["dic"]["k"].endswith("かって"): continue
    ok = [f for f in x["formas"] if f["en"]]
    if len(ok) != 1: continue
    f = ok[0]; rs = f["r"].split("/")
    if not all(r.endswith("kute") for r in rs): TEADJ_FORA[x["dic"]["k"]] = "a fonte escreve a leitura assim: " + f["r"]; continue
    TEADJ.append({"k": x["dic"]["k"], "r": x["dic"]["r"].split("/")[-1] if x["dic"]["k"] == "良い" else x["dic"]["r"].split("/")[0], "f": {"k": f["k"], "r": rs[0], "en": f["en"]}})
exige(len(TEADJ) >= 9, "adjetivos no gerúndio: %d" % len(TEADJ))
_nd = [x for x in TD["tab"] if x["dic"]["k"] == "〜ない"]; exige(len(_nd) == 1, "linha de 〜ない não achada")
NAIDE = [f for f in _nd[0]["formas"] if f["en"]][0]; exige(NAIDE["k"] == "〜ないで", "forma de 〜ない mudou: " + NAIDE["k"])
FT_PT = {'simple conjoining ("do A, and also do B")': "ligar duas coisas (A e também B)", 'temporal sequence ("do A, and then do B")': "sequência no tempo (A e depois B)",
         'consequence ("do A, and so do B")': "consequência (A e por isso B)", 'contrast ("do A, and/but do B")': "contraste (A, mas B)",
         'concession ("do A, and yet do B"), with an elliptically omitted mo (see #Gerund focus)': "concessão (A e mesmo assim B; com um も subentendido)",
         'proof ("do A, because B is the case")': "prova (A, porque B é o caso)", 'condition ("if you do A, you do B"), with an elliptically omitted wa (see #Gerund focus)': "condição (se A, então B; com um は subentendido)",
         'manner ("do A, and in the process, do B")': "modo (A, e assim fazendo, B)", 'instrument ("do A, and by that, do B")': "instrumento (A, e por meio disso, B)",
         "sentence-ending ellipsis": "fim de frase com o resto subentendido"}
FRT_PT = {
 "アラスカの冬は長くて暗い": "Os invernos do Alasca são longos e escuros.",
 "まずくなって高くなりました": "Ficaram sem gosto e ficaram caros.",
 "本を借りて読んだ": "Peguei o livro emprestado e li.",
 "人間は生まれて死ぬものである": "O ser humano nasce e depois morre.",
 "眼鏡をかけて眺めなおした": "Ela pôs os óculos e olhou de novo.",
 "その道を左へ行って、突き当たって、右へ折れて、まっすぐお出でなさい": "Vá por aquela rua para a esquerda, chegue ao fim dela, vire à direita e siga reto.",
 "雨が降って行けなかった": "Choveu, e por isso não pudemos ir.",
 "お待たせしてどうもすみませんでした": "Desculpe por fazer você esperar.",
 "蛇なんかが怖くてたまらない": "Tenho um medo enorme de cobras.",
 "難しくて大変だ": "É difícil demais.",
 "彼は学校を去って私は学校にとどまった": "Ele saiu da escola e eu fiquei.",
 "電車で来ないで車でやってきた": "Ele não veio de trem; veio de carro.",
 "この部屋は実に暑くていつも三十度以上ある": "Este quarto é muito quente: está sempre acima de trinta graus.",
 "歩いて三十分ぐらいかかる": "A pé, leva uns trinta minutos.",
 "二人は手を取り合って寝た": "Os dois dormiram de mãos dadas.",
 "気象情報を集めて天気図を作ろう": "Vamos juntar os dados do tempo e fazer um mapa meteorológico.",
 "ちょっと待って(ください)": "Espere um pouco (por favor).",
 "どうも遅くなって(すみません)": "Desculpe o atraso.",
}
FRT = []
for x in TD["ex"]:
    if x["jp"] not in FRT_PT: continue
    exige(x["func"] in FT_PT, "função do gerúndio sem tradução: " + x["func"]); exige(len(x["bro"]) == len(x["bjp"]) and x["bro"], "negrito desencontrado: " + x["jp"])
    FRT.append({"jp": x["jp"], "ro": x["ro"], "bjp": x["bjp"], "bro": x["bro"], "en": x["en"], "pt": FRT_PT[x["jp"]], "fn": x["func"], "fnpt": FT_PT[x["func"]]})
exige(len(FRT) == len(FRT_PT), "frase do gerúndio que não está na fonte: %s" % [k for k in FRT_PT if k not in [f["jp"] for f in FRT]])
SUB_PT = {"ている": "estar fazendo; estado que continua", "てある": "algo que foi feito e ficou assim", "ておく": "fazer antes, deixar feito",
          "てみる": "tentar fazer, fazer para ver", "てしまう": "fazer por completo; acabar fazendo", "てくる": "vir fazendo; começar a acontecer",
          "ていく": "ir fazendo; daqui em diante", "てもらう": "receber o favor de alguém fazer", "てくれる": "alguém fazer algo para mim",
          "てあげる": "fazer algo para outra pessoa", "ていい": "pode fazer (permissão)", "てほしい": "querer que alguém faça"}
FS_PT = {"being doing something right now or at some point in the future": "estar fazendo algo agora (ou num momento futuro)",
         "doing, being doing or having been doing something regularly, during a period around the present or in the future": "fazer algo com regularidade, num período em torno do presente",
         "having done something with a persistent result": "ter feito algo cujo resultado continua",
         "something having been done with a persistent result": "algo foi feito e o resultado continua",
         "getting something done and leaving it as is": "fazer algo e deixar assim", "getting something done anyway": "fazer algo de qualquer modo",
         "doing something and seeing/finding out what happens; trying doing something": "fazer algo para ver o que acontece; tentar",
         "doing something completely or thoroughly": "fazer algo por completo", "having ended/wound up doing something": "ter acabado fazendo algo",
         "ending/winding up doing something": "acabar fazendo algo", "coming here while also doing something else": "vir para cá fazendo outra coisa",
         "going somewhere else, doing something there, then coming back here": "ir, fazer algo lá e voltar", "starting from then on": "começar a partir daquele momento",
         "going away while also doing something else": "ir embora fazendo outra coisa", "coming here, doing something here, then going away": "vir, fazer algo aqui e ir embora",
         "starting from now on": "a partir de agora", "having someone else do something": "fazer outra pessoa fazer algo (como favor)",
         "doing something to/for someone other than me/us": "fazer algo para outra pessoa", "doing something to/for me/us": "alguém fazer algo para mim (ou nós)",
         "it's okay to do something": "pode fazer algo", "it's desirable to do something": "é desejável que se faça algo"}
FRS_PT = {
 "猫が魚をくわえている": "O gato está com um peixe na boca.", "寝ていなさい": "Fique deitado!", "彼は妻を深く愛している": "Ele ama profundamente a esposa.",
 "窓が閉まっている": "A janela está fechada.", "道に車が停めてある": "Há um carro estacionado na rua.", "窓が閉めてある": "A janela foi fechada (e está fechada).",
 "まだ置いておいてください": "Por enquanto, deixe-os aí.", "彼の言い分を一応聞いておこう": "Vamos ouvir o que ele tem a dizer, de qualquer modo.",
 "新聞を見てみて": "Dê uma olhada no jornal.", "やってみなさい、きっとできるよ": "Tente; com certeza você consegue.",
 "何が入っているか分からないので、箱を開けてみた": "Como não sabíamos o que havia dentro, abrimos a caixa para ver.",
 "この単語は何回覚えても忘れてしまう": "Por mais vezes que eu decore esta palavra, acabo esquecendo.", "言い方が悪くて彼女を怒らせてしまった": "Escolhi mal as palavras e acabei irritando-a.",
 "もう読んじゃった？": "Você já leu tudo?", "あれ、またやっちゃった": "Ops, fiz de novo.",
 "会社から帰ってきた": "Ele voltou do escritório.", "行ってきます": "Estou saindo (e volto).", "急におなかが痛んできたから、医者に行った": "A barriga começou a doer de repente, e por isso fui ao médico.",
 "うちへ帰っていった": "Ele foi para casa.", "食べていきましょう": "Vamos comer antes de ir.", "これから寒くなっていくでしょう": "De agora em diante, vai ficar mais frio.",
 "彼にそれを英訳してもらった": "Pedi a ele que traduzisse isso para o inglês.", "靴をはかせてあげよう": "Deixe-me ajudar você a calçar os sapatos.",
 "本を貸してくれない？": "Você me empresta o livro?", "これ借りていいですか": "Posso pegar isto emprestado?", "明日お宅へ遊びに行ってもいいですか": "Posso ir visitá-lo amanhã?",
 "母には長生きして欲しい": "Quero que minha mãe tenha uma vida longa."}
SUBS = []
for x in TD["sub"]:
    k = x["sub"]["k"].split("・")[0]
    if k not in SUB_PT: continue
    s_ = next((s for s in SUBS if s["k"] == k), None)
    if not s_:
        s_ = {"k": k, "todas": x["sub"]["k"], "r": x["sub"]["r"], "orig": x["orig"]["k"], "origR": x["orig"]["r"], "origEn": x["orig"]["en"], "pt": SUB_PT[k], "n": 0, "frases": []}; SUBS.append(s_)
    s_["n"] += 1
    if x["jp"] in FRS_PT:
        exige(x["func"] in FS_PT, "função de auxiliar sem tradução: " + x["func"]); exige(len(x["bro"]) == len(x["bjp"]) and x["bro"], "negrito desencontrado: " + x["jp"])
        s_["frases"].append({"jp": x["jp"], "ro": x["ro"], "bjp": x["bjp"], "bro": x["bro"], "en": x["en"], "pt": FRS_PT[x["jp"]], "fn": x["func"], "fnpt": FS_PT[x["func"]]})
exige(len(SUBS) == len(SUB_PT), "auxiliar escolhido que não está na tabela: %s" % [k for k in SUB_PT if k not in [s["k"] for s in SUBS]])
exige(sum(len(s["frases"]) for s in SUBS) == len(FRS_PT), "frase de auxiliar que não está na fonte")
exige(all(s["frases"] for s in SUBS), "auxiliar sem frase escolhida")
TE = {"verbos": TEV, "adj": TEADJ, "adjFora": TEADJ_FORA, "naide": NAIDE, "frases": FRT, "subs": SUBS, "nSubs": len({x["sub"]["k"] for x in TD["sub"]}), "nSubFr": len(TD["sub"]), "cruz": _czt,
      "medida": {"verbos": len(TEV), "adj": len(TEADJ), "frases": len(FRT), "subs": len(SUBS), "cruz": len(_czt)}}


# ---------------------------------------------------------------- forma de dicionário e fala informal (JG13)
# À mão: tradução das funções (FI_PT) e das frases (FRI_PT), nome de cada nível (NIV_PT), categorias de polidez usadas (PCAT_PT) com
# a tradução das glosas (PEN_PT), tradução dos exemplos das contrações (CT_PT).
INF = D["informal"]
FI_PT = {"eternal fact": "fato permanente", "present state": "estado presente", "existent habit": "hábito", "future action": "ação futura"}
FRI_PT = {
 "人は誰でも必ず死ぬ": "Todo mundo morre.", "自然を愛する人": "uma pessoa que ama a natureza",
 "愛する人のためなら命を捨てても惜しくはない": "Por alguém que eu amasse, eu daria a vida sem hesitar.",
 "東京へ行く列車はどれもひどい混みようです": "Todos os trens que vão para Tóquio estão terrivelmente lotados.",
 "うちの猫は尾の先が黒い": "A ponta do rabo do nosso gato é preta.", "目の前を黒い猫が突然よぎった": "Um gato preto passou de repente na minha frente.",
 "私にはあの夏の苦い思い出がある": "Tenho lembranças amargas daquele verão.", "このことは私自身の体験からも例証できる": "Isso pode ser ilustrado pela minha própria experiência.",
 "悔しくて涙が出る。": "Fico tão irritado que dá vontade de chorar.", "前に赤い灯火が見えた": "Vi uma luz vermelha à frente.",
 "サンマがおいしい季節になりました": "Chegou a época do ano em que o sanma (um peixe) está mais gostoso.",
 "海外旅行は自分の金で行く": "Viajo para o exterior com o meu próprio dinheiro.", "夏は大抵海水浴に行く": "No verão, costumo ir nadar no mar.",
 "明日朝一番で大阪に行く": "Amanhã vou a Osaka no primeiro voo da manhã.", "これ、どこへ行く": "Ei, aonde você vai?",
 "来年二月末までに会社を清算する。": "Vão liquidar a empresa até o fim de fevereiro do ano que vem."}
FRI = []
for x in INF["ex"]:
    exige(x["func"] in FI_PT, "função da forma de dicionário sem tradução: " + x["func"]); exige(x["jp"] in FRI_PT, "frase sem tradução: " + x["jp"])
    exige(len(x["bro"]) == len(x["bjp"]) and x["bro"], "negrito desencontrado: " + x["jp"])
    FRI.append({"jp": x["jp"], "ro": x["ro"], "bjp": x["bjp"], "bro": x["bro"], "en": x["en"], "pt": FRI_PT[x["jp"]], "fn": x["func"], "fnpt": FI_PT[x["func"]]})
exige(len(FRI) == len(FRI_PT), "frase traduzida que não está na fonte")
NIV_PT = ["simples", "simples formal", "polido", "polido formal", "muito polido formal"]
exige(len(INF["niveis"]) == 5, "níveis de polidez: %d" % len(INF["niveis"]))
NIVS = [dict(x, nome=NIV_PT[i]) for i, x in enumerate(INF["niveis"])]
PCAT_PT = {"Desu substitutes de aru and da for more politeness": "desu no lugar de de aru e da", "Desu makes verbs and adjectives more polite": "desu depois de verbo ou adjetivo",
           "Deshita substitutes de atta and datta for more politeness": "deshita no lugar de de atta e datta", "Deshita makes past adjectives more polite": "deshita com adjetivo no passado",
           "-Masu makes nonpast affirmative verbs more polite": "-masu", "-Masen makes nonpast negative verbs more polite": "-masen",
           "-Masen deshita makes past negative verbs more polite": "-masen deshita", "Adjectives cannot directly combine with -masen, but with arimasen:": "adjetivo com arimasen",
           "-Mashita makes past affirmative verbs more polite": "-mashita"}
PEN_PT = {"are": "é, são", "are red": "é vermelho", "aren't red": "não é vermelho", "were red": "era vermelho", "weren't red": "não era vermelho", "write": "escreve",
          "don't write": "não escreve", "wrote": "escreveu", "didn't write": "não escreveu", "don't exist": "não existe", "didn't exist": "não existiu", "aren't": "não é, não são",
          "weren't": "não era, não eram", "were": "era, eram", "exist": "existe", "existed": "existiu"}
PARES13 = []
for p_ in INF["pol"]:
    if p_["cat"] not in PCAT_PT: continue
    exige(p_["en"] in PEN_PT, "glosa sem tradução: " + p_["en"])
    PARES13.append({"cat": PCAT_PT[p_["cat"]], "de": p_["de"], "para": p_["para"], "en": p_["en"], "pt": PEN_PT[p_["en"]]})
exige(len(PARES13) == 30, "pares de polidez do JG13: %d" % len(PARES13))
CT_PT = {"lose": "perder (por completo)", "die": "morrer (por completo)", "must not eat": "não pode comer", "must not drink": "não pode beber", "is sleeping": "está dormindo",
         "will do it so": "vou deixar feito", "get out!": "fora daqui!", "buy something (for someone)": "comprar algo (para alguém)", "what are you doing?": "o que você está fazendo?",
         "do it!": "faça!", "don't do it!": "não faça!", "what should I do?": "o que eu devo fazer?"}
CONTR = []
for c in INF["contr"]:
    exige(c["ex"]["en"] in CT_PT, "exemplo de contração sem tradução: " + c["ex"]["en"])
    CONTR.append(dict(c, pt=CT_PT[c["ex"]["en"]]))
INFO = {"frases": FRI, "niveis": NIVS, "pares": PARES13, "contr": CONTR, "medida": {"frases": len(FRI), "pares": len(PARES13), "contr": len(CONTR)}}


# ---------------------------------------------------------------- numerais e contadores (JG14)
# À mão: os nomes curtos e a tradução do uso de cada contador (CT14_PT, com a palavra em inglês que tem de estar no uso da fonte),
# a tradução das frases de exemplo (CEX_PT). Conferido aqui: kana × leitura das tabelas (pela regra do kana do site), o kana das
# centenas e milhares (montado da leitura e relido), os números tradicionais, e que a tabela de mudanças só tem as colunas da fonte.
NU = D["numeros"]
def _r(s): return s.replace("-", "").replace(" ", "")
TAB14 = []; NUM_SEMGLIFO = []
for x in NU["tab"]:
    pref = x["pref"]; exige(pref, "número sem leitura preferida: %s" % x["n"])
    pk = pref["k"].replace("・", "")
    exige(romaji(pk) == _r(pref["r"]).replace("ū", "uu").replace("ō", "ou") or romaji(pk) == _r(pref["r"]), "kana × leitura do número %s: %s %s" % (x["n"], pk, romaji(pk)))
    if all(c in GL["fora"] for c in x["k"]): NUM_SEMGLIFO.append(x["n"]); continue   # 10^24: o kanji não tem desenho na fonte do site
    TAB14.append({"n": x["n"], "k": [c for c in x["k"] if c not in GL["fora"]], "on": x["on"], "onTx": x["onTx"], "kun": x["kun"], "kunTx": x["kunTx"], "arc": x["arc"], "pref": {"k": pk, "r": pref["r"]}})
exige(len(TAB14) >= 30, "tabela dos números curta")
MULT14 = {}
for lin, cel in NU["mult"].items():
    out = []
    for i, rs in enumerate(cel):
        L = []
        for r in rs:
            k = de_romaji(r.replace("ū", "uu"))
            exige(k and romaji(k) == r, "centena/milhar sem kana: %s %s" % (r, k)); L.append({"r": r, "k": k})
        out.append(L)
    MULT14[lin] = out
TRAD14 = []
for t in NU["trad"]:
    exige(romaji(t["kana"]) == t["r"], "número tradicional: %s %s" % (t["kana"], t["r"])); TRAD14.append(t)
CT14_PT = {"部/bu": ["exemplares", "exemplares de revista ou jornal, ou outros maços de papel", "magazine"],
    "台/dai": ["máquinas", "carros, bicicletas, máquinas, aparelhos mecânicos, eletrodomésticos", "machines"],
    "杯/hai": ["copos", "copos e taças de bebida, colheradas; sépias, polvos, caranguejos, lulas, abalones; barcos (gíria)", "drink"],
    "匹/hiki": ["animais pequenos", "animais pequenos, insetos, peixes, répteis, anfíbios, oni (demônios)", "Small animals"],
    "本/hon": ["coisas compridas", "objetos compridos e finos: rios, estradas, trilhos, gravatas, lápis, garrafas, violões; também ligações telefônicas, linhas de trem ou de ônibus, filmes, pontos em esportes", "Long, thin objects"],
    "階/kai": ["andares", "número de andares de um prédio", "floors"],
    "個/ko": ["coisas pequenas", "indica que a coisa é pequena e/ou redonda; também unidades militares", "small and/or round"],
    "枚/mai": ["coisas finas e planas", "objetos finos e planos: folhas de papel, fotos, pratos, peças de roupa", "Thin, flat objects"],
    "名/mei": ["pessoas (polido)", "pessoas, de modo polido (名 quer dizer \"nome\")", "People (polite)"],
    "面/men": ["superfícies largas", "objetos largos e planos: espelhos, tabuleiros de jogo, fases de videogame, paredes de um cômodo, quadras de tênis", "Broad, flat objects"],
    "人/nin": ["pessoas", "pessoas (com as exceções da tabela)", "People (but see"],
    "人/ri": ["pessoas (1 e 2)", "pessoas, só nas palavras 一人 (hitori) e 二人 (futari)", "used in the words"],
    "冊/satsu": ["livros", "livros", "Books"],
    "つ/tsu": ["coisas em geral", "contador geral, que forma os números nativos 一つ, 二つ, 三つ…", "General-purpose counter"],
    "話/wa": ["episódios", "histórias, episódios de série de TV etc.", "episodes"],
    "倍/bai": ["vezes (multiplicação)", "múltiplos: o dobro, o triplo…", "Multiples"],
    "番/ban": ["posição", "posição, vez, partidas esportivas", "Position"],
    "度/do": ["vezes, graus", "ocorrências, número de vezes, graus de temperatura ou de ângulo", "Occurrences"],
    "畳/jō": ["tatames", "tatames; o tamanho de um cômodo japonês se dá em tatames", "Tatami"],
    "回/kai": ["vezes", "ocorrências, número de vezes", "Occurrences"]}
CONT14 = []
for c in NU["cont"]:
    if c["cat"].startswith("Time"): continue
    ch = c["k"][0] + "/" + c["r"][0]
    exige(ch in CT14_PT, "contador sem tradução: " + ch); t = CT14_PT[ch]
    exige(t[2] in c["uso"], "uso do contador %s não traz '%s'" % (ch, t[2]))
    for k_, r_ in zip(c["kana"], c["r"]): exige(romaji(k_) == r_, "kana × leitura do contador %s: %s %s" % (ch, k_, r_))
    CONT14.append({"k": c["k"], "kana": c["kana"], "r": c["r"], "cat": c["cat"], "uso": c["uso"], "freq": c["freq"], "nome": t[0], "pt": t[1]})
exige(len(CONT14) == len(CT14_PT), "contador traduzido que não está na fonte")
CTEMPO14 = [{"k": c["k"], "kana": c["kana"], "r": c["r"], "uso": c["uso"]} for c in NU["cont"] if c["cat"].startswith("Time")]
for e in NU["euf"]:
    exige(set(e["cols"]) == set("kstfhpw"), "colunas da tabela de mudanças: " + e["num"])
    for col, L in e["cols"].items():
        for x in L: exige(romaji(x["kana"]).startswith(x["r"]), "mudança de som: %s %s %s" % (e["num"], x["kana"], x["r"]))
CEX_PT = {"二匹の犬": "dois cachorros", "犬二匹": "dois cachorros", "何名様": "alguns convidados", "何名様？": "quantos convidados?",
    "紙二枚": "duas folhas de papel", "パン一斤": "um pão de forma inteiro", "パン一枚": "uma fatia de pão",
    "三本の鉛筆を下さい": "Por favor, me dê os três lápis.", "鉛筆を三本下さい": "Por favor, me dê três lápis (quaisquer).",
    "六+匹→六匹": "seis + (animal pequeno) → seis animais pequenos", "一人": "uma pessoa", "二人": "duas pessoas", "三人": "três pessoas"}
CEX14 = []
for x in NU["cex"]:
    exige(x["jp"] in CEX_PT, "frase de contador sem tradução: " + x["jp"]); CEX14.append(dict(x, pt=CEX_PT[x["jp"]]))
exige(len(CEX14) == len(CEX_PT), "frase de contador traduzida que não está na fonte")
NUMS = {"semGlifo": NUM_SEMGLIFO, "tab": TAB14, "mult": MULT14, "ex": NU["ex"], "trad": TRAD14, "cont": CONT14, "contTempo": CTEMPO14, "euf": NU["euf"], "exc": NU["exc"], "cex": CEX14}


# ---------------------------------------------------------------- horas, datas e tempo (JG15)
# À mão: os nomes em português (meses, dias da semana, elementos, jun) e a tradução do uso dos contadores de tempo (CTT_PT, com a
# palavra em inglês que tem de estar no uso da fonte). Conferido: as colunas de tempo da tabela das exceções contra a lista dos dias
# e a dos meses do calendário (duas páginas diferentes da fonte).
CA = D["calendario"]
MES_PT = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]
MESES15 = [dict(m, pt=MES_PT[i], n=i + 1) for i, m in enumerate(CA["meses"])]
SEM_PT = {"Sunday": "domingo", "Monday": "segunda-feira", "Tuesday": "terça-feira", "Wednesday": "quarta-feira", "Thursday": "quinta-feira", "Friday": "sexta-feira", "Saturday": "sábado"}
ELEM_PT = {"Sun": "Sol", "Moon": "Lua", "Fire (Mars)": "fogo (Marte)", "Water (Mercury)": "água (Mercúrio)", "Wood (Jupiter)": "madeira (Júpiter)", "Metal (Venus)": "metal (Vênus)", "Earth (Saturn)": "terra (Saturno)"}
SEMANA15 = []
for w in CA["semana"]:
    exige(w["en"] in SEM_PT and w["elem"] in ELEM_PT, "dia da semana sem tradução: " + w["en"]); exige(w["k"].endswith("曜日"), "dia da semana sem 曜日: " + w["k"])
    SEMANA15.append(dict(w, pt=SEM_PT[w["en"]], elemPt=ELEM_PT[w["elem"]], el=w["k"][0]))
JUN_PT = {"upper jun": "primeira dezena (dias 1 a 10)", "middle jun": "segunda dezena (dias 11 a 20)", "lower jun": "última parte (dia 21 ao fim do mês)"}
JUN15 = [dict(j, pt=JUN_PT[j["en"]]) for j in CA["jun"]]
CTT_PT = {"秒/byō": ["segundos", "Seconds"], "分/fun": ["minutos", "Minutes"], "月/gatsu": ["meses do ano; lido tsuki, períodos de um mês", "Months of the year"],
    "泊/haku": ["noites de estadia", "Nights of a stay"], "時/ji": ["horas do dia", "Hours of the day"], "時間/jikan": ["períodos de uma hora", "Hour-long periods"],
    "日/ka": ["dia do mês", "Day of the month"], "ヶ月/kagetsu": ["períodos de um mês", "Month-long periods"], "年/nen": ["anos, anos escolares (séries); não a idade", "Years, school years"],
    "日/nichi": ["dias do mês (com as exceções da tabela)", "Days of the month"], "歳/sai": ["anos de idade", "Years of age"], "週/shū": ["semanas", "Weeks"]}
CTEMPO15 = []
for c in D["numeros"]["cont"]:
    if not c["cat"].startswith("Time"): continue
    ch = c["k"][0] + "/" + c["r"][0]; exige(ch in CTT_PT, "contador de tempo sem tradução: " + ch); t = CTT_PT[ch]
    exige(t[1] in c["uso"], "uso do contador de tempo %s não traz '%s'" % (ch, t[1]))
    CTEMPO15.append({"k": c["k"], "kana": c["kana"], "r": c["r"], "uso": c["uso"], "pt": t[0]})
exige(len(CTEMPO15) == len(CTT_PT), "contador de tempo traduzido que não está na fonte")
_s = lambda r: r.replace("-", "").replace(" ", "")
CRUZ15 = {"dias": 0, "meses": 0}
for l in D["numeros"]["exc"]:
    if not l["num"].isdigit(): continue
    n = int(l["num"])
    if l["c"]["nichi"] and n <= 31:
        exige(_s(l["c"]["nichi"]) in [_s(r) for r in CA["dias"][n - 1]["r"]], "dia %d: tabela das exceções × calendário: %s %s" % (n, l["c"]["nichi"], CA["dias"][n - 1]["r"])); CRUZ15["dias"] += 1
    if l["c"]["gatsu"]:
        exige(_s(l["c"]["gatsu"]) == CA["meses"][n - 1]["r"], "mês %d: tabela das exceções × calendário" % n); CRUZ15["meses"] += 1
exige(CRUZ15["dias"] >= 12 and CRUZ15["meses"] == 3, "cruzamento das duas páginas: " + str(CRUZ15))
CAL = {"meses": MESES15, "semana": SEMANA15, "dias": CA["dias"], "jun": JUN15, "avisoSemana": CA["avisoSemana"], "cont": CTEMPO15, "cruz": CRUZ15}


# ---------------------------------------------------------------- existir e estar: aru e iru (JG16)
# À mão: o nome em português de cada sentido usado (SN16_PT, com o trecho em inglês que tem de estar na definição da fonte), o grupo
# de cada sentido para os treinos (do site) e a tradução de cada exemplo (EX16_PT; chave "verbo/sentido/japonês"). Conferido: os
# exemplos e sentidos escolhidos existem no verbete; o pedaço em negrito de cada exemplo é uma forma do verbo do sentido (ou -te +
# verbo); as formas de ある que o site sabe montar são procuradas na tabela de conjugação do verbete; a negativa da tabela bate com a
# do JG10 (有る → 無い); as três linhas da tabela dos auxiliares e as duas da tabela dos verbos respeitosos.
EXI = D["existir"]
SN16_PT = {
    ("aru", 1): ["existir (coisas)", "to exist, be in existence", "existe"],
    ("aru", 2): ["estar num lugar (coisas)", "to be at a location", "existe"],
    ("aru", 3): ["existir (seres, visto de fora)", "considered objective and abstract", "excecao"],
    ("aru", 4): ["acontecer, ser realizado", "to happen, occur", "existe"],
    ("aru", 5): ["estar numa posição ou situação", "position or situation", "excecao"],
    ("aru", 6): ["ter certa quantidade ou duração", "number, amount, size", "existe"],
    ("aru", 9): ["estar em, depender de", "to depend on, lie in", "existe"],
    ("aru", 12): ["ter, possuir", "to be owned, be possessed", "existe"],
    ("aru", 13): ["ter uma característica ou capacidade", "characteristic or ability", "existe"],
    ("aru", 14): ["ter um pensamento ou sentimento", "to be felt", "existe"],
    ("aru", 17): ["-te aru: o resultado continua", "result of a certain action or behavior has continued until now", "teaux"],
    ("aru", 18): ["-te aru: feito de antemão", "done in advance", "teaux"],
    ("aru", 20): ["de aru: afirmação", "expressing assertion", "dearu"],
    ("iru", 0): ["existir, estar (seres vivos)", "to exist, to be", "existe"],
    ("iru", 1): ["ter (seres vivos)", "to have", "existe"],
    ("iru", 3): ["-te iru: ação em andamento", "progressive aspect", "teaux"],
    ("iru", 4): ["-te iru: ação repetida", "regular, repeated action", "teaux"],
    ("iru", 5): ["-te iru: estado que resulta da ação", "state resulting from the action", "teaux"],
}
EX16_PT = {
    "aru/1/日本には多くの神社が[ある]。": "No Japão há muitos santuários.",
    "aru/2/テーブルの上に植木鉢が[あります]。": "O vaso de planta está em cima da mesa.",
    "aru/3/昔々、おじいさんとおばあさんが[ありました]。": "Era uma vez um velho e uma velha.",
    "aru/4/何か[あったら]連絡してください。": "Se acontecer alguma coisa, por favor me avise.",
    "aru/4/今晩、会議が[あります]。": "Hoje à noite tem uma reunião.",
    "aru/5/彼女は新しい職に[ある]。": "Ela está num cargo novo.",
    "aru/5/彼は今 逆境に[ある]。": "Ele está agora numa situação difícil.",
    "aru/6/開幕まで一週間[ある]。": "Há uma semana até a abertura.",
    "aru/9/成功の秘訣は努力に[ある]。": "O segredo do sucesso está no esforço.",
    "aru/12/車が[ある]。": "Tenho um carro.",
    "aru/13/歌う才能が[ある]": "ter talento para cantar",
    "aru/13/教養が[ある]": "ser culto",
    "aru/14/言いたいことが[ある]。": "Tenho uma coisa para dizer.",
    "aru/14/私には不安が[ある]。": "Tenho ansiedade.",
    "aru/17/ドアが閉めて[ある]。": "A porta foi fechada (e continua fechada).",
    "aru/18/旅行に行く前に、荷物を詰めて[ある]。": "Antes de viajar, já deixei a bagagem arrumada.",
    "aru/20/ロバは馬と同族で[ある]。": "O burro é da mesma família do cavalo.",
    "aru/20/この仕事は簡単では[ある]が、単調だ。": "Este trabalho é fácil, mas é monótono.",
    "iru/0/鈴木ですが、田中さん[います]か？": "Aqui é o Suzuki; o Tanaka está?",
    "iru/0/あなたが[いない]と何もできない": "Se você não está, eu não consigo fazer nada.",
    "iru/0/君が[いた]夏": "o verão em que você estava (comigo)",
    "iru/0/君と[いた]夏": "o verão em que eu estive com você",
    "iru/1/彼氏[います]か？": "Você tem namorado?",
    "iru/3/朝ご飯を食べて[います]か？": "Você está tomando o café da manhã (agora)?",
    "iru/3/子供が遊んで[いる]。": "As crianças estão brincando.",
    "iru/4/朝ご飯を食べて[います]か？": "Você tem tomado café da manhã (ultimamente)?",
    "iru/5/壁には絵がかかって[いる]。": "Há um quadro pendurado na parede.",
    "iru/5/豚が肥えて[いる]。": "O porco está gordo.",
}
# formas de cada verbo que podem aparecer em negrito (conferência do pedaço marcado)
_F16 = {"aru": {"ある", "あります", "ありました", "あった", "あったら", "あれ"}, "iru": {"いる", "います", "いない", "いた", "いられる"}}
SENT16 = []; _usados = set()
for v in ("aru", "iru"):
    for d in EXI[v]["defs"]:
        ch = (v, d["id"])
        if ch not in SN16_PT: continue
        pt, trecho, grupo = SN16_PT[ch]
        exige(trecho in d["en"], "sentido %s/%d sem o trecho %r: %s" % (v, d["id"], trecho, d["en"]))
        exs = []
        for e in d["ex"]:
            if e.get("sem_kana"): continue
            k = "%s/%d/%s" % (v, d["id"], e["jp"])
            if k not in EX16_PT: continue
            _usados.add(k)
            al = re.findall(r"\[([^\]]*)\]", e["jp"]); ak = re.findall(r"\[([^\]]*)\]", e["kana"])
            exige(len(al) == 1 and al == ak, "exemplo sem um pedaço marcado igual na escrita e na leitura: " + k)
            exige(al[0] in _F16[v], "pedaço marcado que não é forma de %s: %s" % (v, k))
            if grupo == "teaux": exige(re.search(r"[てで]\[", e["jp"]) is not None, "exemplo de -te + auxiliar sem て/で antes: " + k)
            exs.append({"jp": e["jp"].replace("[", "").replace("]", ""), "alvo": al[0], "kana": e["kana"].replace("[", "").replace("]", ""), "en": e["en"], "lit": e["lit"], "pt": EX16_PT[k]})
        exige(exs, "sentido sem exemplo usado: %s/%d" % ch)
        SENT16.append({"v": v, "id": d["id"], "pt": pt, "en": d["en"], "grupo": grupo, "kanji": d["kanji"], "ex": exs})
for k in EX16_PT: exige(k in _usados, "tradução sem exemplo na fonte: " + k)
# notas de uso: こと が ある (experiência ou possibilidade)
KGA16_PT = {"練習すれば上達することが[ある]。": "Se você treinar, pode melhorar.", "日本に行ったことが[あります]か。": "Você já foi ao Japão?"}
_kg = [u for u in EXI["aru"]["usos"] if u["en"].startswith("Used in the form こと が ある")]
exige(len(_kg) == 1, "nota de uso de こと が ある: %d" % len(_kg))
KOTO16 = {"en": _kg[0]["en"], "ex": [{"jp": e["jp"].replace("[", "").replace("]", ""), "kana": e["kana"].replace("[", "").replace("]", ""), "en": e["en"], "pt": KGA16_PT[e["jp"]]} for e in _kg[0]["ex"] if e["jp"] in KGA16_PT]}
exige(len(KOTO16["ex"]) == 2, "exemplos de こと が ある: %d" % len(KOTO16["ex"]))
# tabela de conjugação de ある: as formas que o site monta (JG09 a JG12) procuradas na tabela da fonte
_cj = EXI["aru"]["conj"]; exige(_cj and len(_cj["colunas"]) == 16, "tabela de conjugação de ある")
_todas = [(i, kk, kana, r) for i, c in enumerate(_cj["colunas"]) for kk, kana, r in zip(c["k"], c["kana"], c["r"])]
REG16 = {"dic": "aru", "masu": "arimasu", "nai": "aranai", "ta": "atta", "te": "atte", "ba": "areba", "vol": "arō", "pass": "arareru", "caus": "araseru", "pot": "areru"}
CONJ16 = {}
for f, r in REG16.items():
    ach = [x for x in _todas if x[3] == r]
    CONJ16[f] = {"regra": r, "fonte": [{"k": x[1], "kana": x[2], "r": x[3]} for x in ach]}
_neg = [c for c in _cj["colunas"] if "nai" in c["r"]]
exige(len(_neg) == 1 and _neg[0]["k"][0] == "無い", "coluna da negativa de ある")
CONJ16["nai"]["tabela"] = [{"k": k_, "kana": a_, "r": r_} for k_, a_, r_ in zip(_neg[0]["k"], _neg[0]["kana"], _neg[0]["r"])]
exige(not CONJ16["nai"]["fonte"] and all(CONJ16[f]["fonte"] for f in REG16 if f != "nai"), "regras × tabela de ある mudaram")
_pn = [x for x in PNAI if x["k"] == "有る"]
exige(len(_pn) == 1 and _pn[0]["f"]["k"] == "無い", "a negativa de 有る do JG10 não é 無い")
# いる: o verbete só traz o modelo ichidan (sem as formas por extenso); a nota de uso sobre い, いなく, いず e おらず; as contrações
exige(EXI["iru"]["ichi"] == "い" and EXI["iru"]["tipo"] == "2", "いる não é ichidan no verbete")
_in = [u for u in EXI["iru"]["usos"] if "cannot be used conjunctively" in u["en"]]
_ic = [u for u in EXI["iru"]["usos"] if u.get("pares")]
exige(len(_in) == 1 and len(_ic) == 1 and len(_ic[0]["pares"]) == 3, "notas de uso de いる")
IRU16 = {"nota": {"en": _in[0]["en"], "pt": "A forma contínua (ren'yōkei) deste verbo, い, não pode ser usada para ligar orações; no lugar dela se prefere おり (de おる). Ou seja, a forma de ligar orações de いる é おり. As negativas いなく e いず também são evitadas, e se prefere おらず."},
         "contr": [{"de": p_["de"].replace(" ", ""), "para": p_["para"].replace(" ", "")} for p_ in _ic[0]["pares"]], "contrEn": _ic[0]["en"].replace("(): ", "")}
# tabela dos auxiliares e tabela dos verbos respeitosos
AUX16_PT = {"indicates state modification": "indica mudança de estado", "progressive aspect": "aspecto progressivo (ação em andamento)"}
LIGA16_PT = {"-te form only for trans.": "forma -te, só de verbo transitivo", "-te form for trans.": "forma -te de verbo transitivo", "-te form for intrans.": "forma -te de verbo intransitivo"}
AUXEX16_PT = {"開いてある": "aberto, e continua aberto", "寝ている": "está dormindo", "閉まっている": "está fechado"}
exige(len(EXI["aux"]) == 3, "linhas dos auxiliares")
AUX16 = []
for a in EXI["aux"]:
    exige(a["sentido"] in AUX16_PT and a["liga"] in LIGA16_PT and a["para"]["k"] in AUXEX16_PT, "linha de auxiliar sem tradução: %r" % a)
    AUX16.append(dict(a, sentidoPt=AUX16_PT[a["sentido"]], ligaPt=LIGA16_PT[a["liga"]], paraPt=AUXEX16_PT[a["para"]["k"]]))
exige([h["dic"]["k"] for h in EXI["hon"]] == ["ある", "いる"] and EXI["hon"][0]["pol"]["k"] == "あります" and EXI["hon"][1]["pol"]["k"] == "います", "tabela dos verbos respeitosos")
CLS16 = {k: [{"en": e["en"], "k": e["k"], "r": e["r"]} for e in v["ex"]] for k, v in EXI["classes"].items()}
exige([e["k"] for e in CLS16["estativo"]] == ["いる", "出来る", "要る"], "exemplos dos verbos estativos")
EXIS = {"sent": SENT16, "koto": KOTO16, "conj": CONJ16, "conjTab": _cj["colunas"], "iru": IRU16, "aux": AUX16, "hon": EXI["hon"], "honRod": EXI["honRodape"], "classes": CLS16,
        "veja": EXI["aru"]["veja"], "medida": {"sentidos": len(SENT16), "exemplos": sum(len(s["ex"]) for s in SENT16)}}


# ---------------------------------------------------------------- querer, poder e dever (JG17)
# À mão: a tradução dos verbos da tabela do potencial (POT17_PT, com a glosa inglesa que tem de bater), das frases (FR17_PT, chave =
# o japonês sem o negrito) e dos rótulos. Conferido: a tabela do potencial tem as três seções e 26 linhas; cada forma potencial
# termina em る; a tabela "ren'yōkei + -tai" do verbete たい tem 13 verbos e cada forma termina em たい; as frases de obrigação
# trazem no negrito uma forma em -nakereba ou -neba seguida de uma das conclusões da linha; as de proibição, -te wa / -de wa.
DV = D["dever"]
POT17_PT = {"結う": ["amarrar", "fasten"], "言う": ["dizer", "say"], "勝つ": ["vencer", "win"], "狩る": ["caçar", "hunt"], "貸す": ["emprestar", "lend"], "愛す": ["amar", "love"],
    "達す": ["alcançar", "reach"], "書く": ["escrever", "write"], "嗅ぐ": ["cheirar", "smell"], "呼ぶ": ["chamar", "call"], "読む": ["ler", "read"], "死ぬ": ["morrer", "die"],
    "見る": ["ver", "look"], "達しる": ["alcançar", "reach"], "察しる": ["adivinhar", "guess"], "信じる": ["acreditar", "believe"], "進ぜる": ["dar (de presente)", "give"], "出る": ["sair", "exit"],
    "する": ["fazer", "do"], "勉強する": ["estudar", "study"], "愛する": ["amar", "love"], "達する": ["alcançar", "reach"], "察する": ["adivinhar", "guess"], "信ずる": ["acreditar", "believe"],
    "進ずる": ["dar (de presente)", "give"], "来る": ["vir", "come"]}
POT17 = []
for x in DV["pot"]:
    exige(x["dic"]["k"] in POT17_PT and POT17_PT[x["dic"]["k"]][1] == x["dic"]["en"], "verbo do potencial sem tradução ou com glosa diferente: %r" % x["dic"])
    exige(x["pot"] and all(p["k"].endswith("る") for p in x["pot"]), "forma potencial que não termina em る: %r" % x)
    POT17.append({"sec": x["sec"], "k": x["dic"]["k"], "r": x["dic"]["r"].split("/")[-1], "en": x["dic"]["en"], "pt": POT17_PT[x["dic"]["k"]][0], "pot": [{"k": p["k"], "r": p["r"]} for p in x["pot"]]})
exige([p["sec"] for p in POT17].count("godan") == 12 and [p["sec"] for p in POT17].count("ichidan") == 6 and [p["sec"] for p in POT17].count("irreg") == 8, "seções da tabela do potencial")
FR17_PT = {
    "彼は野球ができる": "Ele sabe jogar beisebol.", "小雨なら運動会ができる": "Se for só uma garoa, a gincana ainda pode acontecer.", "この酒はなかなかいける": "Este saquê é muito bom.",
    "ジョンさんはフランス語ができる。": "O John sabe francês.",
    "自称アラブの大富豪がこのビルを買いたいと言ってきた": "Um homem que se diz magnata árabe veio dizer que quer comprar este prédio.",
    "猫が外に出たがってうるさい": "A gata está fazendo barulho porque quer sair.",
    "読みたいなら貸すよ": "Se você quiser ler, eu te empresto.", "彼は注目されたい": "Ele quer chamar a atenção dos outros.", "アイスが食べたい": "Quero tomar sorvete.",
    "アイスを食べたい": "Quero tomar sorvete.", "死にたくない": "não querer morrer", "それを食べたかった。": "Eu queria comer aquilo.",
    "彼女は帰りたい": "Ela quer ir para casa.", "彼女は帰ってほしい": "Quero que ela vá para casa.",
    "正直者がばかを見ない世の中でありたい": "Quero que este seja um mundo em que os honestos não saiam perdendo.", "別表を参照されたい": "Consulte a tabela em anexo.",
    "では、どうすればいいだろう。": "Então, o que devemos fazer?", "この会議に登録することに関して誰と会えばよろしいでしょうか": "Com quem devo falar para me inscrever nesta conferência?",
    "その大学に入りたいのであれば、根気よく勉強しなければならない": "Se você quer entrar naquela universidade, vai ter de estudar com muita perseverança.",
    "女性の一人暮らしはよほど用心しなければならない": "Uma mulher que mora sozinha precisa tomar muito cuidado.", "無用の穿鑿は慎まねばならぬ": "É preciso evitar a bisbilhotice desnecessária.",
    "兄さんに見習って勉強しなければいけない": "Você tem de estudar muito, como o seu irmão.", "食事が偏らないようにしなければいけません": "Você precisa ter uma alimentação equilibrada.",
    "もっと太らなければだめだ": "Ele precisa engordar.",
    "私をあまりあてにしてはいけない": "Não conte muito comigo.", "戦争の記憶を風化させてはならない": "Não podemos deixar a memória da guerra se apagar.", "うそを言ってはだめだ": "Não se deve mentir."}
_usadas17 = set()
def _fr17(jp):
    j = jp.replace("[", "").replace("]", ""); exige(j in FR17_PT, "frase sem tradução: " + j); _usadas17.add(j); return FR17_PT.get(j)
POTEX17 = [dict(e, pt=_fr17(e["jp"])) for e in DV["potEx"]]
def _wex(e): return {"jp": e["jp"].replace("[", "").replace("]", ""), "neg": re.findall(r"\[([^\]]*)\]", e["jp"]), "kana": e["kana"].replace("[", "").replace("]", ""), "en": e["en"], "lit": e.get("lit"), "pt": _fr17(e["jp"])}
_dk = DV["wtDekiru"]["defs"][0]; exige(_dk["en"] == "to be able to do" and len(_dk["ex"]) == 1, "sentido de できる")
DEKIRU17 = {"en": _dk["en"], "ex": [_wex(e) for e in _dk["ex"]]}
TAI17 = []
for t in DV["tai"]:
    TAI17.append({"aux": t["aux"], "r": t["r"], "tipo": t["tipo"], "fn": t["fn"], "jp": t["ex"]["jp"], "ro": t["ex"]["ro"], "neg": t["ex"]["neg"], "en": t["en"], "pt": _fr17(t["ex"]["jp"])})
exige([t["aux"] for t in TAI17] == ["たい", "たがる"] and TAI17[0]["tipo"] == "adjective-like", "linhas たい e たがる")
exige(len(DV["taiDemo"]) == 13 and all(all(x.endswith("たい") for x in d["tai"]) for d in DV["taiDemo"]), "tabela ren'yōkei + -tai")
TAISENT_PT = {0: ["querer (fazer)", "desiderative of verbs"], 1: ["desejo de quem fala (só com ある, である e formas respeitosas)", "Expressing a wish of the speaker"]}
TAISENT17 = []
for i, d in enumerate(DV["wtTai"]["defs"]):
    exige(i in TAISENT_PT and TAISENT_PT[i][1] in d["en"], "sentido de たい: %d %s" % (i, d["en"]))
    TAISENT17.append({"pt": TAISENT_PT[i][0], "en": d["en"], "ex": [_wex(e) for e in d["ex"]]})
TAIUSO_PT = {"Outside of questions": "Fora das perguntas, o sufixo -たい é usado principalmente para falar das vontades de quem fala. Para descrever as vontades de outra pessoa, usa-se o sufixo -たがる.",
    "Attaches to the": "Liga-se à forma contínua (ren'yōkei) do verbo. O resultado se conjuga como um adjetivo (形容詞), mas aceita partículas de substantivo como を, diferente dos adjetivos comuns.",
    "Except for sense 2": "Fora do sentido 2, たい não quer dizer \"alguém quer que OUTRAS pessoas façam algo\". Nesse caso, usa-se em geral 欲しい. Compare:",
    "Verb with": "O verbo com たい às vezes marca o objeto com が, além do marcador normal を."}
TAIUSO17 = []
for u in DV["wtTai"]["usos"]:
    ch = [k for k in TAIUSO_PT if u["en"].startswith(k)]
    if not ch: continue
    TAIUSO17.append({"en": re.sub(r" Both particle uses.*", "", u["en"]), "pt": TAIUSO_PT[ch[0]], "ex": [_wex(e) for e in u["ex"]]})
exige(len(TAIUSO17) == 4, "notas de uso de たい: %d" % len(TAIUSO17))
_tg = [u for u in DV["wtTagaru"]["usos"] if u["en"].startswith("Outside of questions")]
exige(len(_tg) == 1 and "exclusively" in _tg[0]["en"], "nota de uso de たがる")
TAGARU17 = {"def": DV["wtTagaru"]["defs"][0]["en"], "uso": _tg[0]["en"], "usoPt": "Fora das perguntas, o sufixo -たい é usado exclusivamente para falar das vontades de quem fala. Para descrever as vontades de outra pessoa, usa-se o sufixo -たがる."}
OBR17 = []
for o in DV["obr"]:
    exige(o["neg"] and re.search(r"(なければ|ねば|れば|えば)", o["neg"][0]), "negrito da obrigação: %r" % o)
    OBR17.append({"jp": o["jp"], "ro": o["ro"], "neg": o["neg"][0], "en": o["en"], "lit": o["lit"], "apod": o["apod"], "pt": _fr17(o["jp"]),
                  "tipo": "bom" if o["apod"][0]["r"] in ("ii/yoi", "yoroshii") else "obrig", "oeste": "ねば" in o["neg"][0]})
exige(sum(o["tipo"] == "obrig" for o in OBR17) == 6, "linhas de obrigação")
PROIB17 = []
for o in DV["proib"]:
    exige(re.search(r"[てで]は", o["neg"][0]) is not None, "proibição sem -te wa: %r" % o)
    PROIB17.append({"jp": o["jp"], "ro": o["ro"], "neg": o["neg"][0], "en": o["en"], "pt": _fr17(o["jp"])})
for k in FR17_PT: exige(k in _usadas17, "tradução sem frase na fonte: " + k)
OBF_PT = {"Fully eastern": "só do leste", "Fully western": "só do oeste", "Eastern protasis + western apodosis": "condição do leste + conclusão do oeste", "Western protasis + eastern apodosis": "condição do oeste + conclusão do leste"}
OBF17 = []
for f in DV["obFormas"]:
    k, v = f.split(": ", 1); exige(k in OBF_PT, "forma de obrigação sem nome: " + k); OBF17.append({"en": k, "pt": OBF_PT[k], "formas": v})
DEVER = {"pot": POT17, "potEx": POTEX17, "dekiru": DEKIRU17, "tai": TAI17, "taiDemo": DV["taiDemo"], "taiSent": TAISENT17, "taiUso": TAIUSO17, "tagaru": TAGARU17,
         "obr": OBR17, "obFormas": OBF17, "proib": PROIB17, "medida": {"pot": len(POT17), "tai": len(DV["taiDemo"]), "obr": len(OBR17), "proib": len(PROIB17)}}


# ---------------------------------------------------------------- perguntas e palavras interrogativas (JG18)
# À mão: a palavra-chave e a categoria de cada interrogativa (PG18: categoria do site, dita na tela), a tradução de cada sentido
# (DF18_PT, chave = palavra + começo do sentido em inglês: o gerador recusa sentido sem tradução e tradução sem sentido) e de cada
# exemplo (EX18_PT, chave = o japonês sem o negrito). Conferido: o kana de cada linha da tabela de "Pronouns in Japanese" é o
# mesmo da tabela de demonstrativos do JG08; o pedaço em negrito de cada exemplo é a própria palavra (ou uma forma dela com か/も).
PQ = D["perguntas"]
PG18 = {"何": ["なに", "coisa", "o quê"], "誰": ["だれ", "pessoa", "quem"], "どこ": ["どこ", "lugar", "onde"], "いつ": ["いつ", "tempo", "quando"],
    "どう": ["どう", "modo", "como"], "なぜ": ["なぜ", "motivo", "por quê (formal)"], "どうして": ["どうして", "motivo", "por quê; como"],
    "いくら": ["いくら", "quantidade", "quanto"], "どれ": ["どれ", "escolha", "qual (de três ou mais)"], "どの": ["どの", "escolha", "qual … (antes do nome)"],
    "どんな": ["どんな", "tipo", "que tipo de"], "どちら": ["どちら", "escolha", "qual (de dois)"], "幾つ": ["いくつ", "quantidade", "quantos; quantos anos"]}
POS18_PT = {"Pronoun": "pronome", "Adverb": "advérbio", "Adnominal": "antes do nome", "Adjective": "adjetivo", "Prefix": "prefixo", "Interjection": "interjeição", "nota": "notas de uso", "Noun": "substantivo", "Phrase": "expressão"}
DF18_PT = {
    "何|what?, huh?": "o quê?, hein?", "何|what": "o quê", "何|that thing (used": "aquela coisa (no lugar de uma palavra de que não se lembra)",
    "何|(in the negative)": "(com negativa) nenhum, nada, de jeito nenhum", "何|what for?": "para quê?, por quê?",
    "何|what number": "que número, quantos (com um contador)", "何|(used with も)": "(com も) muitos (com um contador)",
    "誰|interrogative personal": "quem (pronome interrogativo de pessoa)", "誰|(informal, clipping": "(informal, encurtamento de 誰か) alguém",
    "どこ|indefinite interrogative": "pronome interrogativo indefinido:", "どこ|points to unknown": "aponta lugar desconhecido: onde…, qual [lugar]…",
    "どこ|points to objects": "aponta algo de um grupo incerto: qual [time, grupo]…", "どこ|(added before a particle)": "(antes de partícula) em algum lugar, em qualquer lugar",
    "どこ|Describes extent": "descreve extensão, grau ou natureza",
    "いつ|marks an indefinite": "tempo desconhecido: quando, a que horas", "いつ|always": "sempre",
    "どう|in what manner": "de que maneira, como", "どう|what about": "que tal… (para sugerir)", "どう|Casual greeting": "cumprimento informal: e aí?, tudo bem?",
    "どう|Casual question": "pergunta informal: funciona?, está bom?", "どう|Call out to horses": "grito para parar cavalos ou vacas: ôa!",
    "なぜ|(formal, literary": "(formal, literário, poético) por quê…?, como…?",
    "どうして|why, for what": "por quê, por que motivo, para quê", "どうして|how, in what way": "como, de que jeito",
    "いくら|how much, how many": "quanto, quantos", "いくら|no matter how much": "por mais que, por muito que",
    "どれ|indeterminate demonstrative": "pronome demonstrativo indefinido:", "どれ|which...": "qual…", "どれ|which way": "por onde…; onde…",
    "どれ|indeterminate personal": "pronome indefinido de pessoa:", "どれ|(by) who": "(por) quem…", "どれ|a filled pause": "pausa na fala:",
    "どれ|well, ...": "bem, …", "どれ|let me see": "deixa eu ver, …",
    "どの|which .. ?": "qual …? (escolha entre as opções disponíveis)", "どんな|how?; like what?": "como?; de que tipo?", "どんな|which one?": "qual?",
    "幾つ|how many": "quantos", "幾つ|how old": "quantos anos (com criança pequena)"}
EX18_PT = {"何 不自由 なく": "sem nenhum incômodo", "何 泣いてんの？": "Está chorando por quê?", "この広告を何回も見た": "Vi este anúncio muitas vezes.",
    "誰が誰を作ったのか": "Quem fez quem?", "新宿駅はどこですか。": "Onde fica a estação de Shinjuku?", "アメリカの首都はどこですか。": "Qual é a capital dos Estados Unidos?",
    "どこが痛いですか。": "Onde está doendo?", "今夜はどことどこが戦いますか。": "Quais times jogam hoje à noite?", "いつ 日本 へ 来ました か。": "Quando você veio ao Japão?",
    "どう やった の？": "Como você fez isso?", "どう やって も できない": "Não consigo de jeito nenhum.", "この後はどうする？": "O que a gente faz depois disso?",
    "どう しよう！": "E agora, o que eu faço?", "どう しよう も ない": "Não tem jeito.", "どうだ！": "E aí, que tal? (com ar de vitória)", "どう だろう。": "Será?",
    "計画がどうなっているのか知らない。": "Não sei como está o projeto.", "お茶、どう？": "Que tal um chá?", "あなた は どう です か？": "E você?",
    "どう？まあまあ。": "E aí? Mais ou menos.", "どう？いいんじゃない。": "Está bom? Parece que sim.",
    "これはいくらですか。": "Quanto custa isto?", "いくらでも取ってください。": "Pegue quantos quiser.", "いくら勉強してもまだ難しい。": "Por mais que eu estude, ainda é difícil.",
    "いくら欠点があっても愛している。": "Mesmo com todos os defeitos dela, eu a amo.", "どの車がいいか？": "Qual carro você prefere?", "どんなときも。": "Em qualquer situação.",
    "いくつ欲しいのか。": "Quantos você quer?", "おいくつですか。": "Quantos anos você tem?",
    "そんなことは誰も気にしない。": "Ninguém liga para isso.", "誰もが何れ高齢者だ。": "Todo mundo fica velho um dia.", "何かちょうだい。": "Me dá alguma coisa.",
    "彼、私のこと何か言ってました？": "Ele disse alguma coisa sobre mim?", "あそこには何もありません。": "Não tem nada lá.", "彼は、どこかへ行ってしまった。": "Ele foi embora para algum lugar.",
    "私は、どこかで傘を置き忘れた。": "Esqueci o guarda-chuva em algum lugar.", "いつもの昼食を食べた。": "Ele comeu o almoço de sempre.", "これは例外で、いつもとは違います。": "Isto é uma exceção, diferente do normal.",
    "何でも近く結婚するらしい。": "Parece que o casamento vai ser logo.", "これが何でもやりぬこう。": "Vamos terminar isto de qualquer jeito.", "この犬はほとんど何でも食べます。": "Este cachorro come quase qualquer coisa."}
USO18_PT = {"何 is usually read as": "何 costuma ser lido なに, mas antes de だ, で e の é lido なん. Antes de で, as duas leituras são possíveis, com sentidos diferentes.",
    "This word mainly belongs": "Esta palavra é sobretudo do estilo formal (textos acadêmicos) e escrito (letras de música), e pode soar dura ou poética na fala, mesmo na linguagem polida, quando o contexto não é formal. O sinônimo que serve na maioria dos contextos é どうして.",
    "This translates to \"which,\"": "Traduz-se por \"qual\", mas quando há duas opções. Com três ou mais, prefere-se どれ.",
    "This is a polite word.": "É uma palavra polida. O equivalente informal é どっち.", "This word is usually written": "Esta palavra costuma ser escrita em hiragana.",
    "Also informally pronounced": "Na fala informal também se pronuncia e escreve なんか.", "Always used with negative verbs": "Sempre com verbo na negativa, como ない e a negativa polida ません.",
    "This term usually requires particles": "Costuma pedir partícula de direção ou de lugar: へ, に (\"para\") e で, に (\"em\")."}
_usados18 = set(); _ex18 = set(); _uso18 = set()
def _df18(w, en):
    k = [x for x in DF18_PT if x.split("|", 1)[0] == w and en.startswith(x.split("|", 1)[1])]
    k = sorted(k, key=len, reverse=True)[:1]; exige(len(k) == 1, "sentido sem tradução: %s | %s" % (w, en[:60]))
    if k: _usados18.add(k[0]); return DF18_PT[k[0]]
def _ex18pt(jp):
    j = jp.replace("[", "").replace("]", ""); exige(j in EX18_PT, "exemplo sem tradução: " + j); _ex18.add(j); return EX18_PT.get(j)
PAL18 = []
for w, (kana, cat, pt) in PG18.items():
    v = PQ["verb"].get(w); exige(v is not None, "interrogativa sem verbete: " + w)
    if not v: continue
    secs = []
    for s in v["secs"]:
        defs = []
        for d in s["defs"]:
            ex = []
            for e in d["ex"]:
                neg = re.findall(r"\[([^\]]*)\]", e["jp"]); exige(neg and all(n.startswith(w[0]) or n in (w, kana) for n in neg), "negrito do exemplo: %s %s" % (w, e["jp"]))
                ex.append({"jp": e["jp"].replace("[", "").replace("]", ""), "neg": neg, "kana": e["kana"].replace("[", "").replace("]", ""), "kneg": re.findall(r"\[([^\]]*)\]", e["kana"]), "en": e["en"], "pt": _ex18pt(e["jp"])})
            defs.append({"nivel": d["nivel"], "en": d["en"].replace("[<nowiki/>", "[").replace("<nowiki/>", ""), "rot": d["rot"], "pt": _df18(w, d["en"]), "ex": ex})
        usos = []
        for u in s["usos"]:
            k = [x for x in USO18_PT if u["en"].startswith(x)]
            if k: _uso18.add(k[0]); usos.append({"en": u["en"], "pt": USO18_PT[k[0]]})
        secs.append({"pos": s["pos"], "posPt": POS18_PT[s["pos"]], "defs": defs, "usos": usos, "deriv": s["deriv"]})
    PAL18.append({"k": w, "kana": kana, "cat": cat, "pt": pt, "secs": secs})
# a tabela de "Pronouns in Japanese" contra a do JG08
_dem18 = {x["r"] for s in D["nomes"]["dem"] for x in s["itens"]}
for x in PQ["tab"]:
    exige(x["r"][0] in _dem18, "linha da tabela de Pronouns in Japanese fora da tabela do JG08: %s" % x["r"])
TAB18_PT = {"kore": "esta coisa (perto de quem fala)", "sore": "essa coisa (perto de quem ouve)", "are": "aquela coisa (longe dos dois)", "dore": "qual coisa?",
    "kochira": "este lado, aqui (perto de quem fala)", "sochira": "esse lado, aí (perto de quem ouve)", "achira": "aquele lado, lá (longe dos dois)", "dochira": "qual, onde?"}
TAB18 = [dict(x, pt=TAB18_PT[x["r"][0]]) for x in PQ["tab"]]
# か e o の de pergunta: usos da tabela da "Japanese particles"
KAEL_PT = {"Nouns, verbs: listing alternatives": "alternativas (\"ou\")", "Noun, verbs: \"whether (or not)\"": "\"se\" (ou não)", "Adverbs (interrogative): uncertainty": "interrogativa + か: algo incerto",
    "Phrases: question (formal)": "pergunta (formal)", "Phrases: question, rhetorical": "pergunta retórica", "Phrases: question, invitation": "pergunta-convite",
    "Phrase: quotation expressing doubt": "dúvida", "Phrases: nominalization, question": "pergunta com の (informal)", "Phrases": "\"será que…\""}
KA18_PT = {"これか、それか、どっちか選んでよ。": "Este ou aquele: escolha um dos dois.", "行くか（どうか）分からない。": "Não sei se ele vai (ou não).",
    "どこかで見たことがある。": "Acho que já te vi em algum lugar.", "分かりますか？": "Você entende?", "英語なんて分かりますか!": "Até parece que eu entendo inglês!",
    "さて、出かけようか？": "Bom, vamos sair?", "行くかと思いますが⋯。": "Acho que ele vai (mas não tenho certeza)…", "もう、食べたの？": "Já comeu?", "車なの？": "É um carro?",
    "彼は怪しい人かな。": "Será que ele é uma pessoa suspeita?", "彼は怪しい人かしら。": "Será que ele é uma pessoa suspeita?"}
KA18 = []; _ka18 = set()
for x in D["part_usos"]:
    if x["r"] not in ("ka", "no", "ka na", "ka shira"): continue
    for u in x["usos"]:
        if x["r"] == "no" and "question" not in u["el"]: continue
        if u["jp"] == "彼にもうあげたのよ！": continue   # a fonte põe na mesma linha, mas é afirmação (com よ): fica fora
        exige(u["el"] in KAEL_PT and u["jp"] in KA18_PT, "uso de か sem tradução: %s | %s" % (u["el"], u["jp"])); _ka18.add(u["jp"])
        KA18.append({"part": x["k"], "r": x["r"], "el": u["el"], "elPt": KAEL_PT.get(u["el"]), "jp": u["jp"], "ro": u["ro"], "en": u["en"], "neg": u["negJ"], "pt": KA18_PT.get(u["jp"])})
for k in KA18_PT: exige(k in _ka18, "tradução de uso de か sem uso: " + k)
IND18_W = ["誰か", "誰も", "何か", "何も", "どこか", "いつか", "いつも", "何でも"]
DFI_PT = {"誰か|somebody": "alguém", "誰も|(with negative verbs)": "(com verbo na negativa) ninguém", "誰も|anyone": "qualquer um, todo mundo",
    "何か|something": "alguma coisa", "何も|nothing at all": "nada (com negativa)", "どこか|anywhere": "algum lugar, qualquer lugar", "どこか|anyhow": "de algum jeito",
    "いつか|sometime": "algum dia, em algum momento", "いつか|suddenly": "de repente, sem perceber", "いつか|sooner or later": "mais cedo ou mais tarde",
    "いつも|always": "sempre", "いつも|usually": "normalmente", "いつも|(with a negative verb)": "(com negativa) nunca", "いつも|the usual": "o de sempre, o normal",
    "何でも|apparently": "parece que, pelo jeito", "何でも|no matter what": "custe o que custar, de qualquer jeito", "何でも|anything": "qualquer coisa, o que quiser"}
IND18 = {}
for w in IND18_W:
    v = PQ["verb"].get(w); exige(v is not None, "forma com か/も sem verbete: " + w)
    if not v: continue
    defs = []; ex = []; usos = []
    for s in v["secs"]:
        for d in s["defs"]:
            k = sorted([x for x in DFI_PT if x.split("|", 1)[0] == w and d["en"].startswith(x.split("|", 1)[1])], key=len, reverse=True)[:1]
            exige(len(k) == 1, "sentido de %s sem tradução: %s" % (w, d["en"][:50]))
            if k: _usados18.add(k[0]); defs.append({"en": d["en"], "pt": DFI_PT[k[0]], "rot": d["rot"]})
            for e in d["ex"]:
                ex.append({"jp": e["jp"].replace("[", "").replace("]", ""), "neg": re.findall(r"\[([^\]]*)\]", e["jp"]), "kana": e["kana"].replace("[", "").replace("]", ""),
                           "kneg": re.findall(r"\[([^\]]*)\]", e["kana"]), "en": e["en"], "pt": _ex18pt(e["jp"]), "sent": DFI_PT[k[0]] if k else None})
        for u in s["usos"]:
            k = [x for x in USO18_PT if u["en"].startswith(x)]
            if k: _uso18.add(k[0]); usos.append({"en": u["en"], "pt": USO18_PT[k[0]]})
    IND18[w] = {"defs": defs, "ex": ex, "usos": usos}
for k in DFI_PT: exige(k in _usados18, "tradução de sentido sem sentido: " + k)
for k in DF18_PT: exige(k in _usados18, "tradução de sentido sem sentido: " + k)
for k in EX18_PT: exige(k in _ex18, "tradução de exemplo sem exemplo: " + k)
for k in USO18_PT: exige(k in _uso18, "tradução de nota de uso sem nota: " + k)
KAINFO18 = {x["r"]: x["info"] for x in D["part_usos"] if x["r"] in ("ka", "kai", "ka na", "ka shira", "no")}
PERG = {"palavras": PAL18, "indef": IND18, "tab": TAB18, "ka": KA18, "kaInfo": KAINFO18, "frases": ["g050", "g051", "g084", "g024"], "asterisco": "g046"}

# ---------------------------------------------------------------- juntar orações (JG19)
# Frases: as da "Japanese grammar" (inter), da tabela de usos da "Japanese particles" (part_usos) e os exemplos da cópula.
# À mão: os pedaços de cada frase (separados por espaço), a marca do conector [..], da oração {..} e do substantivo [..],
# a tradução e o sentido. O gerador tira espaços e marcas e exige a frase da fonte, letra por letra.
JN = D["juntar"]
def _src19(src):
    if src.startswith("g"):
        f = [x for x in D["inter"] if x["id"] == src]; exige(len(f) == 1, "frase sem fonte: " + src)
        return ("".join(f[0]["jp"]), f[0]["en"], " ".join(f[0]["ro"]), "Japanese grammar") if f else (None, None, None, None)
    if src.startswith("pu:"):
        r, jp = src[3:].split("|", 1)
        for x in D["part_usos"]:
            if x["r"] != r: continue
            for u in x["usos"]:
                if u["jp"].replace(" ", "") == jp: return (jp, u["en"], u["ro"], "Japanese particles")
        exige(False, "frase sem fonte: " + src); return (None, None, None, None)
    if src.startswith("cop:"):
        for e in D["copula"]["ex"]:
            if e["jp"] == src[4:]: return (e["jp"], e["en"], e["ro"], "Japanese grammar")
        exige(False, "frase sem fonte: " + src); return (None, None, None, None)
    exige(False, "fonte desconhecida: " + src); return (None, None, None, None)
def _limpa19(m): return re.sub(r"[\s\[\]{}]", "", m)
# conectores: sentido (do site, apoiado na frase inglesa da fonte: o trecho tem de estar no "info" ou no rótulo do uso)
CON19 = {
    "から/motivo": ["から", "kara", "porque (o motivo vem antes)", "motivo", "because"],
    "から/depois": ["から", "kara", "depois de (com a forma -te)", "tempo", "after"],
    "ので/motivo": ["ので", "no de", "porque (o motivo vem antes)", "motivo", "because"],
    "のに/embora": ["のに", "no ni", "embora, mesmo que", "contraste", "although"],
    "のに/pena": ["のに", "no ni", "(no fim da frase) teria sido…, que pena", "pena", "would have"],
    "のに/para": ["のに", "no ni", "para (finalidade)", "finalidade", "in order to"],
    "けど/mas": ["けど", "kedo", "mas, embora", "contraste", "although, but"],
    "が/mas": ["が", "ga", "mas", "contraste", "conjunction (but...)"],
    "し/alem": ["し", "shi", "e além disso (soma motivos)", "soma", "and what's more"],
    "と/se": ["と", "to", "se, quando (sempre que acontece o primeiro, acontece o segundo)", "condicao", "\"if\""],
    "なら/se": ["なら", "nara", "se (no caso de)", "condicao", "if"],
    "て/e": ["て", "te", "e (liga ações em sequência; forma -te)", "sequencia", "-te"],
    "で/e": ["で", "de", "e, e por isso (forma -te da cópula)", "sequencia", "is, and so"]}
CONS19 = [
    ["pu:kara|肉を食べないから、ラーメンはだめだ。", "肉を 食べない [から]、 ラーメンは だめだ。", "から/motivo", "Como ele não come carne, ramen não é boa ideia."],
    ["g074", "スミスさんは とても 積極的な 人です [から]、 いつも 全部 頼まれて いるの かもしれません。", "から/motivo", "Senhor Smith, como o senhor é muito decidido, talvez acabem pedindo tudo ao senhor, sempre."],
    ["pu:kara|終わってから、来てください。", "終わって [から]、 来てください。", "から/depois", "Venha depois de terminar."],
    ["pu:no de|テストがあるので、行けない。", "テストが ある [ので]、 行けない。", "ので/motivo", "Como tenho prova, não posso ir."],
    ["pu:no de|学校なので、禁煙だ。", "学校な [ので]、 禁煙だ。", "ので/motivo", "Como isto é uma escola, é proibido fumar."],
    ["pu:no ni|勉強してんのに、英語が話せない。", "勉強してん [のに]、 英語が 話せない。", "のに/embora", "Mesmo estudando, não consigo falar inglês."],
    ["pu:no ni|帰ってきたら、よかったのに。", "帰って きたら、 よかった [のに]。", "のに/pena", "Teria sido bom se você tivesse voltado para casa."],
    ["pu:no ni|引っ越すのにトラックが必要だ。", "引っ越す [のに] トラックが 必要だ。", "のに/para", "Para fazer a mudança, é preciso um caminhão."],
    ["pu:kedo|彼女は変だけどきれいだ。", "彼女は 変だ [けど] きれいだ。", "けど/mas", "Ela é esquisita, mas é bonita."],
    ["pu:ga|犬は好きだが、猫は嫌いだ。", "犬は 好きだ [が]、 猫は 嫌いだ。", "が/mas", "Gosto de cachorro, mas detesto gato."],
    ["g045", "雨は 降って います [が]…", "が/mas", "Está chovendo, mas…"],
    ["pu:shi|きれいだし、広いし、いいね、このアパート。", "きれいだ [し]、 広い し、 いいね、 この アパート。", "し/alem", "É limpo, é espaçoso: este apartamento é bom, né?"],
    ["pu:to|勉強すると分かる。", "勉強する [と] 分かる。", "と/se", "Se você estudar, vai entender."],
    ["g080", "雨が 上がる [と]、 子ども達は 授業を 忘れて、 日の 当たっている 水たまりの 誘惑に 夢中に なる。", "と/se", "Quando a chuva para, as crianças esquecem a aula e se entregam à tentação das poças ao sol."],
    ["g057", "国境の 長い トンネルを 抜ける [と] 雪国で あった。", "と/se", "Quando (o trem) saiu do longo túnel da fronteira, era a terra da neve."],
    ["pu:nara|暑いなら、エアコンを付けて。", "暑い [なら]、 エアコンを 付けて。", "なら/se", "Se você está com calor, ligue o ar-condicionado."],
    ["cop:明日も晴れなら、ピクニックしよう。", "明日も 晴れ [なら]、 ピクニック しよう。", "なら/se", "Se amanhã também fizer tempo bom, vamos fazer um piquenique."],
    ["g011", "本田君に 会っ[て]、 彼の 本を 返した。", "て/e", "Encontrei o Honda e devolvi o livro dele."],
    ["g079", "彼は 「愛してる よ」 と 言っ[て]、 ぽっくりと 死んだ。", "て/e", "Ele disse \"eu te amo\" e morreu de repente."],
    ["pu:de|君が好きでよかった。", "君が 好き [で] よかった。", "で/e", "Que bom que eu gosto de você (é assim, e por isso estou contente)."]]
CINFO19 = {"から": ["Translates to: \"from, after, because\"", "Quer dizer \"de (ponto de partida), depois de, porque\"."],
    "ので": ["Colloquially, no de is often shortened to n de.", "Quer dizer \"porque\". Na fala informal, ので muitas vezes encurta para んで."],
    "のに": ["Nouns and na-adjectives must be followed by na before using this particle.", "Quer dizer \"embora, mesmo que; teria sido; para\". Depois de substantivo e de adjetivo em -na, vem な antes de のに. のに é mais forte que けど no sentido de \"embora\", e no sentido de \"teria sido\" mostra pena."],
    "けど": ["kedo is a shortened version of formal keredomo", "Quer dizer \"embora, mas\". けど é a forma curta de けれども, mais formal; também aparece como けれど e けども."],
    "が": ["conjunction (\"but\")", "Além de marcar o sujeito, が serve de conjunção: \"mas\"."],
    "し": ["Translates to: \"and what's more\"", "Quer dizer \"e além disso\": vai somando razões."],
    "と": ["\"if\"", "Entre outros usos (\"e\", \"com\", citação), と quer dizer \"se\" depois de verbo e de adjetivo."],
    "なら": ["Hypothetical (仮定形) or conditional form of the copula da", "Quer dizer \"se\". É a forma hipotética (condicional) da cópula だ; a forma mais formal é ならば."],
    "て": [None, "É a forma -te do JG12: liga ações em sequência."],
    "で": ["de substitutes for da/desu", "Como forma -te de uma oração, で faz o papel de だ/です: \"é, e por isso…\", e fica no tempo do verbo do fim."]}
INFO19 = {x["k"].split(" ")[0]: x["info"] for x in D["part_usos"]}
CON_INFO = {}
for c, (en, pt) in CINFO19.items():
    if en: exige(c in INFO19 and en in INFO19[c], "info de conector sem o trecho: " + c)
    CON_INFO[c] = {"pt": pt, "en": INFO19.get(c) if en else None}
CON_L = []
for src, m, sent, pt in CONS19:
    jp, en, ro, pag = _src19(src)
    exige(sent in CON19, "sentido desconhecido: " + sent)
    if jp is None: continue
    exige(_limpa19(m) == jp.replace(" ", ""), "frase marcada não refaz a fonte: %s × %s" % (m, jp))
    a = m.find("["); b = m.find("]"); exige(a >= 0 and b > a, "conector sem marca: " + m)
    c = CON19[sent]; exige(m[a + 1:b] == c[0], "marca ≠ conector: %s × %s" % (m[a + 1:b], c[0]))
    if c[4] != "-te":
        _ap = " ".join(x["info"] + " " + " ".join(u["el"] for u in x["usos"]) for x in D["part_usos"] if x["k"].split(" ")[0] == c[0])
        exige(c[4] in _ap, "sentido sem apoio na linha da partícula: " + sent)
    antes = _limpa19(m[:a]); depois = _limpa19(m[b + 1:])
    CON_L.append({"src": src, "pag": pag, "jp": jp, "ro": ro, "en": en, "pt": pt, "con": c[0], "sent": sent, "sentPt": c[2], "fam": c[3],
                  "pedacos": [p for p in re.split(r"\s+", m.replace("[", " [").replace("]", "] ")) if p],
                  "antes": antes, "depois": depois})
# orações que explicam um substantivo e orações que viram substantivo com の
REL19 = [
    ["g047", "{僕が 知って いる}[人]は 誰も 来なかった。", "oracao", "As pessoas que eu conheço: nenhuma veio.", "as pessoas que eu conheço"],
    ["pu:no|彼の作ったケーキはおいしかった。", "{彼の 作った}[ケーキ]は おいしかった。", "oracao", "O bolo que ele fez estava gostoso.", "o bolo que ele fez"],
    ["g080", "雨が 上がると、 子ども達は 授業を 忘れて、 {日の 当たっている}[水たまり]の 誘惑に 夢中に なる。", "oracao", "Quando a chuva para, as crianças esquecem a aula e se entregam à tentação das poças ao sol.", "as poças em que bate sol"],
    ["g088", "その件に 関して {知っている}[限り]の ことを 教えて もらいたい。", "oracao", "Quero que você me conte tudo o que sabe sobre esse caso.", "até onde você sabe"],
    ["g089", "{外国語を 学習 する}[上]で 大切な ことは 毎日の 努力が ものを 言うと いう ことで ある。", "oracao", "O importante ao estudar uma língua estrangeira é que o esforço de cada dia é o que conta.", "o ponto de estudar uma língua estrangeira"],
    ["g021", "佐藤： {田中と いう}[人]が 昨日 死んだん だって。", "oracao", "Sato: Dizem que um homem chamado Tanaka morreu ontem.", "um homem chamado Tanaka"],
    ["g089", "外国語を 学習 する 上で {大切な}[こと]は 毎日の 努力が ものを 言うと いう ことで ある。", "adj", "O importante ao estudar uma língua estrangeira é que o esforço de cada dia é o que conta.", "a coisa importante"],
    ["g074", "スミスさんは {とても 積極的な}[人]です から、 いつも 全部 頼まれて いるの かもしれません。", "adj", "Senhor Smith, como o senhor é muito decidido, talvez acabem pedindo tudo ao senhor, sempre.", "uma pessoa muito decidida"],
    ["g004", "{黒い}[猫]", "adj", "gato preto", "gato preto"],
    ["g056", "メアリが {細い}[道]を 歩いて いた。", "adj", "Mary estava andando por uma estrada estreita.", "uma estrada estreita"],
    ["g083", "{可愛い}[娘]よ、 私に 顔を しかめるな。", "adj", "Minha filha querida, não faça careta para mim.", "filha querida"],
    ["pu:no|食べるのが大好き。", "{食べる}[の]が 大好き。", "no", "Adoro comer.", "comer (o ato de comer)"],
    ["pu:no|安いのは、これ。", "{安い}[の]は、 これ。", "no", "O barato é este.", "o barato (o que é barato)"],
    ["g061", "{海で 泳ぐ}[の]は 難しい。", "no", "Nadar no mar é difícil.", "nadar no mar"],
    ["g082", "{ジョンが メアリーと 初めて 会った}[の]は、 1942 年の 春の 夕暮れ時の こと だった。", "no", "Foi numa tarde de primavera de 1942 que John e Mary se encontraram pela primeira vez.", "o fato de John e Mary se encontrarem pela primeira vez"]]
REL_L = []
for src, m, tipo, pt, ptS in REL19:
    jp, en, ro, pag = _src19(src)
    if jp is None: continue
    exige(_limpa19(m) == jp.replace(" ", ""), "frase marcada não refaz a fonte: %s × %s" % (m, jp))
    mm = re.search(r"\{([^}]*)\}\[([^\]]*)\]", m); exige(mm is not None, "oração sem marca: " + m)
    if not mm: continue
    REL_L.append({"src": src, "pag": pag, "jp": jp, "ro": ro, "en": en, "pt": pt, "ptS": ptS, "tipo": tipo,
                  "oracao": [p for p in mm.group(1).split() if p], "subst": mm.group(2),
                  "antes": _limpa19(m[:mm.start()]), "depois": _limpa19(m[mm.end():])})
# だ ou な: a palavra, a forma que a frase da fonte escreve e o que vem logo depois (categoria marcada pelo site)
NA19 = [["pu:kedo|彼女は変だけどきれいだ。", "変", "だ", "けど", "conector"], ["pu:shi|きれいだし、広いし、いいね、このアパート。", "きれい", "だ", "し", "conector"],
    ["pu:ga|犬は好きだが、猫は嫌いだ。", "好き", "だ", "が", "conector"], ["pu:ga|犬は好きだが、猫は嫌いだ。", "嫌い", "だ", "。", "fim"],
    ["g089", "大切", "な", "こと", "subst"], ["g074", "積極的", "な", "人", "subst"], ["pu:no de|学校なので、禁煙だ。", "学校", "な", "ので", "no"],
    ["pu:no de|学校なので、禁煙だ。", "禁煙", "だ", "。", "fim"], ["pu:no|車なの？", "車", "な", "の", "no"], ["g052", "ウナギ", "だ", "。", "fim"],
    ["g069", "ドイツ人", "だ", "。", "fim"], ["cop:ジョンは学生だ。", "学生", "だ", "。", "fim"], ["pu:kedo|彼女は変だけどきれいだ。", "きれい", "だ", "。", "fim"]]
NA_L = []
for src, w, f, seg, cat in NA19:
    jp, en, ro, pag = _src19(src)
    if jp is None: continue
    exige((w + f + seg) in jp.replace(" ", ""), "だ/な sem a frase: %s%s%s em %s" % (w, f, seg, jp))
    exige(cat in ("conector", "fim", "subst", "no"), "categoria: " + cat)
    NA_L.append({"src": src, "pag": pag, "jp": jp.replace(" ", ""), "en": en, "w": w, "f": f, "seg": seg, "cat": cat})
JUNT = {"con": CON_L, "conInfo": CON_INFO, "sent": {k: {"con": v[0], "r": v[1], "pt": v[2], "fam": v[3]} for k, v in CON19.items()},
        "rel": REL_L, "na": NA_L, "conj": [{"en": a, "k": b, "r": c} for a, b, c in JN["conj_ex"]],
        "copAttr": [f["kana"] for r in D["copula"]["radicais"] if r["en"] == "Attributive form" for f in r["formas"]]}

# ---------------------------------------------------------------- keigo (JG20)
# Fontes: "Honorific speech in Japanese" (tabela dos verbos de forma própria, os três níveis com 待つ, a escala de よろしく,
# os títulos, os exemplos de bikago) e "Japanese honorifics" (frases sobre cada título). À mão: só as traduções; a de cada
# nível da escala exige um trecho inglês que esteja no texto em volta do exemplo.
KG = D["keigo"]
KV_PT = {"see / look / watch": "ver, olhar, assistir", "meet": "encontrar (alguém)", "be (inanimate)": "existir, estar (coisa)", "be (animate)": "existir, estar (ser vivo)",
    "come / go": "vir / ir", "know": "saber, conhecer", "eat / drink": "comer / beber", "receive": "receber", "give (when the receiver is respected)": "dar (quando quem recebe é respeitado)",
    "give (when the giver is respected)": "dar (quando quem dá é respeitado)", "do": "fazer", "say": "dizer", "put on (clothing)": "vestir (roupa)", "sleep": "dormir", "die": "morrer",
    "ask": "perguntar", "visit": "visitar"}
NOTA23_PT = {"": "", "come": "vir", "go": "ir", "eat": "comer", "drink": "beber", "to respectful location": "a um lugar de respeito", "otherwise": "nos outros casos",
    "once the humble form": "antes era a forma humilde", "considered rude today, except in Kansai dialect": "hoje é considerado rude, menos no dialeto de Kansai"}
ROD23_PT = ["Em algumas formas respeitosas, a diferença entre estes três verbos se perde.", "As duas são a forma humilde de もらう (receber); também servem para verbos parecidos, como 食べる (comer) e 飲む (beber)."]
MATSU_PT = {"Plain form": ["forma simples", "John espera Sato."], "Respect for subject": ["respeito ao sujeito", "O professor espera."], "Respect for object": ["respeito ao objeto", "Nós esperamos pelo senhor, professor."]}
PED_PT = [["entre amigos próximos", "among close friends"], ["com pessoas menos próximas ou com superiores", "towards less familiar people or to superiors"],
    ["no trabalho, com clientes e colegas", "used in business settings"], ["mais além: o humilde 致します no lugar de します", "replacing the polite"],
    ["japonês muito formal: o humilde 申し上げる", "In very formal Japanese"]]
TIT_PT = {"san": ["senhor, senhora", "adultos de mesmo status, no informal e no formal"], "sama": ["senhor, senhora (mais respeitoso)", "pessoas de status mais alto (inclusive divindades, convidados, clientes)"],
    "kun": ["menino, mano", "pessoas de status mais baixo, meninos, ou entre amigos homens"], "chan": ["pequeno, -inho", "crianças pequenas, algo ou alguém fofo, amigos próximos"],
    "tan": ["ainda mais fofo que chan", "bebês e personagens fofos (moe)"], "senpai": ["—", "colega de trabalho ou de classe mais antigo"],
    "sensei": ["professor, doutor", "figuras de autoridade (professores, médicos, advogados, autores…)"]}
BIK_PT = {"お茶にお煎餅、よく合いますね。": "Chá e biscoito de arroz combinam bem, não é?", "お宅様からいただいたお菓子は大変おいしゅうございました。": "Os doces que o senhor me deu estavam deliciosos."}
def _f23(L):
    out = []
    for x in L:
        exige(x["nota"] in NOTA23_PT, "nota de célula sem tradução: " + x["nota"])
        out.append(dict(x, notaPt=NOTA23_PT.get(x["nota"])))
    return out
KV = []
for v in KG["verbos"]:
    exige(v["en"] in KV_PT, "sentido de verbo sem tradução: " + v["en"])
    KV.append({"en": v["en"], "pt": KV_PT.get(v["en"]), "sup": v["sup"], "dic": _f23(v["dic"]), "pol": _f23(v["pol"]), "resp": _f23(v["resp"]), "hum": _f23(v["hum"])})
    exige(len(v["pol"]) <= len(v["dic"]), "mais formas polidas que de dicionário: " + v["en"])   # あげる/やる: a tabela só dá あげます
exige(len(KG["rodape"]) == len(ROD23_PT), "rodapé da tabela")
MATSU = []
for m in KG["matsu"]:
    exige(m["rot"] in MATSU_PT, "exemplo de 待つ sem tradução: " + m["rot"])
    MATSU.append(dict(m, rotPt=MATSU_PT[m["rot"]][0], pt=MATSU_PT[m["rot"]][1]))
PED = []
for i, x in enumerate(KG["pedidos"]):
    ctx = x["antes"] + " " + (KG["pedidos"][i + 1]["antes"] if i + 1 < len(KG["pedidos"]) else "")
    exige(PED_PT[i][1] in ctx, "nível da escala sem apoio no texto: " + x["jp"])
    PED.append({"jp": x["jp"], "ro": x["ro"], "uso": PED_PT[i][0], "usoEn": PED_PT[i][1], "nivel": i + 1})
TIT = []
for t in KG["titulos"]:
    exige(t["r"] in TIT_PT, "título sem tradução: " + t["r"])
    TIT.append(dict(t, eqPt=TIT_PT[t["r"]][0], usoPt=TIT_PT[t["r"]][1], nota=("kg_" + t["r"]) if ("kg_" + t["r"]) in D["notas"] else None))
BIK = []
for x in KG["bikago"]:
    exige(x["jp"] in BIK_PT, "bikago sem tradução: " + x["jp"]); BIK.append(dict(x, pt=BIK_PT.get(x["jp"])))
KEIGO = {"verbos": KV, "rodape": [{"en": e, "pt": p} for e, p in zip(KG["rodape"], ROD23_PT)], "matsu": MATSU, "pedidos": PED, "titulos": TIT, "bikago": BIK}

# ---------------------------------------------------------------- aba Leitura (JL01 a JL08): vocabulário do Wiktionary e frases do Tatoeba
# Vocabulário: cada palavra entra por uma lista ([palavra, trecho em inglês que tem de estar numa definição do verbete, tradução do site,
# grupo]); a leitura em kana é a do cabeçalho do verbete da MESMA classe da definição; as partes (kanji + leitura) são as da etimologia
# ({{ja-com}}) ou, sem ela, da tabela de kanji do verbete ({{ja-kanjitab}}). O grupo é divisão do site.
VOCD = D.get("vocab", {})
def _voc(w, trecho, pt, grupo, tema):
    v = VOCD.get(w)
    if not v: erros.append("vocabulário: verbete %s não baixado" % w); return None
    # definição IGUAL ao trecho primeiro (友達: "friend" estaria dentro de "(archaic) : friends"); depois, a primeira que o contém
    achou = [(s, d) for s in v["secs"] for d in s["defs"] if d["en"].lower() == trecho.lower()] or [(s, d) for s in v["secs"] for d in s["defs"] if trecho.lower() in d["en"].lower()]
    for s, d in achou[:1]:
        if True:
                kana = s["kana"][0] if s["kana"] else None
                exige(kana, "vocabulário: %s sem leitura no cabeçalho" % w)
                kt = v["kanjitab"][0] if v["kanjitab"] else []
                ks = [c for c in w if re.match(r"[\u4e00-\u9fff\u3005]", c)]
                partes = [p for p in (v["etim"] or {}).get("partes", [])] if v["etim"] else ([[c, kt[i]] for i, c in enumerate(ks)] if len(kt) == len(ks) and ks else [])
                tipo = {"1": "godan", "2": "ichidan", "suru": "suru"}.get(s["tipo"]) if s["cl"] == "verbo" else None
                return {"k": w, "kana": kana, "kanas": s["kana"], "cl": s["cl"], "tipo": tipo, "en": d["en"], "rot": d["rot"], "pt": pt, "grupo": grupo, "partes": partes, "bor": v.get("bor"), "orig": s.get("orig") or [], "tema": tema, "defs": [e["en"] for e in s["defs"]]}
    erros.append("vocabulário: %s sem definição com %r" % (w, trecho)); return None
VM_PT = [
    ["数学", "mathematics", "matemática", "a área"],
    ["足し算", "addition", "adição (a conta de somar)", "contas"], ["引き算", "subtraction", "subtração", "contas"], ["掛け算", "multiplication", "multiplicação", "contas"], ["割り算", "division", "divisão", "contas"],
    ["答え", "answer", "resposta", "problemas e provas"], ["問題", "question, problem", "problema, questão", "problemas e provas"], ["証明", "(mathematics) proof", "demonstração", "problemas e provas"], ["定理", "theorem", "teorema", "problemas e provas"],
    ["方程式", "equation", "equação", "álgebra e funções"], ["関数", "(mathematics) function", "função", "álgebra e funções"],
    ["三角形", "triangle", "triângulo", "geometria"], ["四角形", "quadrilateral", "quadrilátero", "geometria"], ["直線", "straight line", "reta", "geometria"], ["面積", "area", "área", "geometria"], ["体積", "volume", "volume", "geometria"],
    ["平方根", "square root", "raiz quadrada", "números"], ["分数", "fraction", "fração", "números"], ["小数", "decimal", "número decimal", "números"], ["整数", "integer", "número inteiro", "números"], ["偶数", "even number", "número par", "números"], ["奇数", "odd number", "número ímpar", "números"], ["素数", "prime number", "número primo", "números"],
    ["確率", "probability", "probabilidade", "contas"], ["平均", "average", "média", "contas"], ["計算", "calculation", "cálculo, conta", "contas"],
    ["図形", "(geometry, math) figure", "figura (geométrica)", "geometria"], ["半径", "radius", "raio", "geometria"], ["直径", "(geometry) diameter", "diâmetro", "geometria"], ["角度", "angle measure", "medida do ângulo", "geometria"],
    ["微分", "differentiation", "derivação (cálculo da derivada)", "álgebra e funções"], ["積分", "integration", "integração (cálculo da integral)", "álgebra e funções"],
]
VF_PT = [
    ["物理学", "physics as an area", "física (a área)", "a ciência"], ["物理", "physics, the physical", "física", "a ciência"], ["力学", "mechanics", "mecânica", "a ciência"], ["実験", "experiment", "experimento", "a ciência"], ["法則", "law", "lei", "a ciência"],
    ["速さ", "speed", "rapidez", "movimento"], ["速度", "(physics) velocity", "velocidade", "movimento"], ["加速度", "(physics) acceleration", "aceleração", "movimento"], ["距離", "distance", "distância", "movimento"], ["時間", "time", "tempo", "movimento"], ["運動", "(physics) motion", "movimento", "movimento"],
    ["質量", "(physics) mass", "massa", "força e energia"], ["重さ", "weight", "peso", "força e energia"], ["重力", "(physics) gravity", "gravidade", "força e energia"], ["摩擦", "(physics) friction", "atrito", "força e energia"], ["仕事", "(physics) work", "trabalho", "força e energia"], ["エネルギー", "energy", "energia", "força e energia"], ["圧力", "pressure (a force", "pressão", "força e energia"],
    ["熱", "(physics) heat", "calor", "calor e matéria"], ["温度", "temperature", "temperatura", "calor e matéria"], ["原子", "atom", "átomo", "calor e matéria"],
    ["電子", "electron", "elétron", "eletricidade"], ["電気", "electricity", "eletricidade", "eletricidade"], ["電流", "electric current", "corrente elétrica", "eletricidade"], ["電圧", "voltage", "tensão elétrica", "eletricidade"], ["抵抗", "(electric) resistance", "resistência elétrica", "eletricidade"], ["磁石", "magnet", "ímã", "eletricidade"],
    ["光", "physically perceived light", "luz", "ondas e luz"], ["波", "a wave", "onda", "ondas e luz"], ["振動", "oscillation", "oscilação, vibração", "ondas e luz"],
]
LX_PT = [
    # palavras das frases da aba Leitura (verbete do Wiktionary; [palavra, trecho em inglês de uma definição, tradução do site])
    ["ありがとう", "thank you", "obrigado"], ["すみません", "sorry! in apology", "desculpe; com licença"], ["おはよう", "good morning", "bom dia"],
    ["はい", "yes; okay", "sim; certo"], ["うるさい", "shut up", "cale a boca! (interjeição)"], ["いい", "(colloquial, informal) good", "bom"],
    ["ちょっと", "slightly, a little", "um pouco (de tempo, de quantidade ou de grau)"], ["ミス", "mistake, error", "erro"],
    ["トム", "Tom", "Tom (nome próprio)"], ["トイレ", "bathroom, restroom", "banheiro"], ["ママ", "(childish) mama", "mamãe"], ["パパ", "(childish) papa", "papai"],
    ["好き", "liked, likable", "de que se gosta (gostar de)"],
    # JL07: o dia a dia de um intercâmbio
    ["駅", "station", "estação"], ["電車", "any train", "trem"], ["先生", "a teacher or a professor", "professor, professora"], ["友達", "friend", "amigo, amiga"],
    ["道", "a way, a street", "caminho, rua"], ["病院", "hospital", "hospital"], ["店", "a store", "loja"], ["部屋", "room (of a house or hotel)", "quarto, sala"],
    ["家族", "a family", "família"], ["日本語", "the Japanese language", "a língua japonesa"], ["銀行", "a bank", "banco (instituição)"], ["切符", "ticket", "bilhete, passagem"],
    ["地図", "a map", "mapa"], ["住所", "address", "endereço"], ["寮", "dormitory", "alojamento, dormitório"], ["授業", "lesson, class", "aula"],
    ["宿題", "homework", "lição de casa"], ["図書館", "library", "biblioteca"], ["郵便局", "post office", "agência dos correios"], ["朝ご飯", "breakfast", "café da manhã"],
    ["手伝う", "to help; to assist", "ajudar"], ["お願い", "to ask for a favor", "pedir (um favor)"], ["何時", "what time, when", "que horas"],
    # JL03 (frases mais longas)
    ["思う", "to think, to deem, to imagine, ponder, to speculate", "pensar, achar"], ["住む", "to live in", "morar"], ["時", "time", "tempo; quando, a hora em que"],
    ["夜", "the night, evening", "noite"], ["毎日", "every day; daily", "todo dia"], ["昨日", "yesterday", "ontem"], ["天気", "weather", "tempo (clima)"],
    ["電話", "telephone call, phone call, call", "telefonema, ligação"], ["楽しい", "pleasant, delightful", "agradável, divertido"],
    ["寒い", "cold (ambient temperature", "frio (o tempo)"], ["今", "now", "agora"], ["朝", "the morning", "manhã"], ["今夜", "this evening; tonight", "esta noite"],
    ["同じ", "same, identical", "o mesmo, igual"], ["教える", "to inform, to teach, to instruct", "ensinar"], ["働く", "to work at a job", "trabalhar"],
    ["来年", "next year, coming year", "o ano que vem"], ["借りる", "to borrow", "pegar emprestado"], ["方向", "direction; heading", "direção"],
    ["届く", "to arrive (at a destination)", "chegar (ao destino)"], ["準備", "preparation", "preparação"], ["曲", "a piece of music", "música (uma peça)"],
    ["前", "the past", "antes, o passado"], ["自分", "oneself", "si mesmo, o próprio"],
    ["つもり", "plan to, intend to", "intenção (pretender fazer)"], ["大好き", "loved; lovable; very liked", "de que se gosta muito"], ["小学校", "elementary school, primary school", "escola primária"],
    ["中心", "center, middle, heart", "centro"], ["少なくとも", "at least; at a minimum", "pelo menos"], ["地下鉄", "rapid transit, metro, subway", "metrô"],
    ["七夕", "the Tanabata Japanese star festival", "Tanabata (festival das estrelas)"], ["遊ぶ", "to play, to amuse oneself", "brincar, divertir-se"], ["待つ", "to wait for, to await", "esperar"],
    ["話す", "to speak (a language)", "falar (uma língua)"], ["少し", "a little; slightly", "um pouco"], ["とても", "very, exceedingly, awfully", "muito"],
    ["もう", "already having reached", "já"], ["普通", "common, ordinary", "comum, normal"], ["本当", "true, proper, real", "verdadeiro"], ["みんな", "everyone, everybody", "todos"],
    ["本", "a book", "livro"], ["日本", "Japan", "Japão"],
]
VOCM = [x for x in (_voc(a, b, c, g, "JL04") for a, b, c, g in VM_PT) if x]
VOCF = [x for x in (_voc(a, b, c, g, "JL05") for a, b, c, g in VF_PT) if x]
LEX = [x for x in (_voc(a, b, c, "", "JL") for a, b, c in LX_PT) if x]
# JL06: palavras em katakana com mais de uma origem no verbete (uma entrada de etimologia por origem; a primeira emprestada de cada
# entrada). À mão só a tradução do sentido de cada origem (KTET_PT, chave "palavra|língua:palavra de origem"); o gerador recusa origem
# sem tradução e tradução sem origem.
KTET_PT = {"バス|en:bus": "ônibus (e, em computação, barramento)", "バス|en:bath": "banho, banheira", "バス|en:bass": "um peixe (o verbete escreve só bass, \"fish\")", "バス|de:Bass": "baixo (a voz grave; o contrabaixo)",
           "パン|pt:pão": "pão", "パン|en:pan": "panela; panorâmica (no cinema); fazer uma panorâmica", "パン|grc:Πάν": "Pã (o deus grego); Pã (a lua de Saturno)"}
KTET = {}
for w_ in ("バス", "パン"):
    v_ = VOCD.get(w_)
    if not v_: erros.append("JL06: verbete %s não baixado" % w_); continue
    ets = []
    for s_ in v_["secs"]:
        o_ = next((x for x in s_["orig"] if x[0] == "bor"), None) or (s_["orig"][0] if s_["orig"] else None)
        if not o_: continue
        ch = "%s|%s:%s" % (w_, o_[1], o_[2])
        if ets and ets[-1]["ch"] == ch: ets[-1]["defs"] += [d["en"] for d in s_["defs"]]; ets[-1]["cl"].append(s_["cl"]); continue
        ets.append({"ch": ch, "l": o_[1], "w": o_[2], "cl": [s_["cl"]], "defs": [d["en"] for d in s_["defs"]], "pt": KTET_PT.get(ch), "alt": [[x[1], x[2]] for x in s_["orig"] if x[0] == "bor" and x is not o_]})
        exige(ch in KTET_PT, "JL06: origem %s sem tradução" % ch)
    KTET[w_] = ets
for ch in KTET_PT: exige(any(e["ch"] == ch for v in KTET.values() for e in v), "JL06: tradução %s sem origem no verbete" % ch)
exige(len(set(x["k"] for x in VOCM + VOCF)) == len(VOCM + VOCF), "vocabulário: palavra repetida nas listas")

# Dicionário de kanji (JL08): os 214 radicais de Kangxi (Wikipedia "Kangxi radicals", sentido em inglês e nome japonês da tabela) e,
# para cada um dos 80 kanji, o radical e os traços do modelo {{Han char}} do verbete. A tradução do sentido dos radicais que os 80 usam
# é do site (RAD_PT, uma por radical usado; o gerador recusa radical usado sem tradução e tradução de radical que nenhum usa).
RAD_PT = {1: "um", 2: "linha", 5: "segundo", 7: "dois", 9: "homem, pessoa", 10: "filho, pernas", 11: "entrar", 12: "oito", 13: "largo", 17: "receptáculo",
          19: "força", 24: "dez", 30: "boca", 31: "cercado", 32: "terra", 36: "entardecer", 37: "grande", 38: "mulher", 39: "criança", 42: "pequeno",
          46: "montanha", 47: "rio", 48: "trabalho", 51: "seco", 64: "mão", 67: "escrita", 72: "sol", 74: "lua", 75: "árvore", 77: "parar",
          84: "vapor", 85: "água", 86: "fogo", 94: "cão", 96: "jade", 100: "vida", 102: "campo", 106: "branco", 109: "olho", 112: "pedra",
          116: "caverna", 117: "ficar de pé", 118: "bambu", 120: "seda", 128: "orelha", 140: "erva", 142: "inseto", 147: "ver", 154: "concha", 155: "vermelho",
          157: "pé", 159: "carro", 167: "ouro", 173: "chuva", 174: "azul", 180: "som"}
DC = D.get("dic") or {}
exige(len(DC.get("rad", [])) == 214, "dicionário: faltam os 214 radicais")
_tr = {x["k"]: x["tracos"] for x in KANJI}
DIC_K = {}
for k, v in (DC.get("kanji") or {}).items():
    exige(k in _tr, "dicionário: kanji fora da aba Kanji: " + k)
    # os traços do verbete e os da tabela da Wikipedia (aba Kanji) podem divergir (花, 草): fica registrado, e o site mostra os dois
    DIC_K[k] = {"rn": v["rn"], "as": v["as"], "sn": v["sn"], "snWp": _tr.get(k), "rsAs": int(re.search(r"(\d+)$", v["rs"]).group(1)) if v["rs"] else None, "diverge": bool(v.get("diverge"))}
exige(len(DIC_K) == 80, "dicionário: faltam kanji (%d)" % len(DIC_K))
_usados = set(v["rn"] for v in DIC_K.values())
for n in _usados: exige(n in RAD_PT, "radical usado sem tradução: %d" % n)
for n in RAD_PT: exige(n in _usados, "tradução de radical que nenhum kanji usa: %d" % n)
# a fonte do site não desenha todos os radicais e variantes (lista em glifos-dic.json, feita por tools/japones/glifos-dic.py na fonte
# inteira): forma sem desenho não vai para o site ("se não mostra, não coloca"); fica só o número, o nome e o sentido
DIC_R = []
for r in DC.get("rad", []):
    exige(r["nome"] and r["nomeR"], "radical sem nome japonês legível: %d" % r["n"])
    for c in [r["r"]] + r["var"]: exige(c in GL["conferidos"], "glifo não conferido na fonte: %s (rodar tools/japones/glifos-dic.py)" % c)
    DIC_R.append({"n": r["n"], "r": None if r["r"] in GL["fora"] else r["r"], "semGlifo": r["r"] in GL["fora"], "var": [c for c in r["var"] if c not in GL["fora"]],
                  "varFora": len([c for c in r["var"] if c in GL["fora"]]), "tr": r["tr"], "en": r["en"], "pt": RAD_PT.get(r["n"]), "nome": r["nome"], "nomeR": r["nomeR"]})
for k, v in DIC_K.items():
    rr = DIC_R[v["rn"] - 1]
    exige(rr["n"] == v["rn"], "dicionário: número de radical fora de ordem")
DIC_DIV = sorted(k for k, v in DIC_K.items() if v["sn"] != v["snWp"])
exige(DIC_DIV == ["花", "草"], "dicionário: divergências de traços mudaram: %s" % DIC_DIV)
DIC = {"div": DIC_DIV, "rad": DIC_R, "kanji": DIC_K, "aviso": (D.get("dic_aviso") or {}).get("en"), "url": "https://en.wikipedia.org/wiki/Kangxi_radicals"}


# Frases: Tatoeba (licença e autor lidos em cada frase pelo coletor). A escolha e a tradução para o português são do site: lista LT_PT
# ({número da frase no Tatoeba: [tradução, tema, trecho que tem de estar na tradução inglesa da fonte]}).
TAT = {f["id"]: f for f in D.get("tatoeba", {}).get("frases", [])}
LT_PT = {
    # JL01: frases escritas só em kana
    5332: ["Quanto é?", "JL01", "How much is it?"], 201726: ["Onde é o banheiro?", "JL01", "Where is the bathroom?"], 408301: ["Desculpe.", "JL01", "I'm sorry."],
    551962: ["Cale a boca!", "JL01", "shut up"], 1001616: ["É você?", "JL01", "Is it you?"], 1110588: ["E você?", "JL01", "How about you?"],
    1531875: ["Obrigado!", "JL01", "Thank you!"], 1598216: ["Bom dia.", "JL01", "Good morning!"], 1680694: ["Como foi?", "JL01", "How was it?"],
    3454063: ["Desde quando?", "JL01", "Since when?"], 3491563: ["Onde estou?", "JL01", "Where am I?"], 3509647: ["Cadê o Tom?", "JL01", "Where's Tom?"],
    3553339: ["Aqui é o banheiro.", "JL01", "This is the bathroom."], 5675047: ["Quanto tempo?", "JL01", "How long?"], 8687007: ["Assim está bom?", "JL01", "Is that okay?"],
    8694906: ["O Tom está aí?", "JL01", "Is Tom there?"], 9026117: ["O Tom está no banheiro.", "JL01", "Tom is in the restroom."], 9466572: ["Obrigado, como sempre.", "JL01", "Thanks, as always."],
    9475684: ["Tudo bem! Obrigado.", "JL01", "Ok! Thanks."], 9740651: ["Você tem uma caneta?", "JL01", "Do you have a pen?"], 9842777: ["Isso mesmo!", "JL01", "That's right!"],
    9842778: ["Sim!", "JL01", "Yes!"], 10033367: ["Bom dia, Tom.", "JL01", "Good morning, Tom."], 10157623: ["Cadê a mamãe?", "JL01", "Where is mom?"],
    10157748: ["Cadê o papai?", "JL01", "Where's my daddy?"], 10587982: ["Preciso ir ao banheiro um instante.", "JL01", "I need to go to the toilet."], 10934618: ["Quanto custou?", "JL01", "How much did it cost?"],
    10985082: ["Com licença.", "JL01", "Excuse me."], 12055984: ["Foi um erro.", "JL01", "It was a mistake."], 12662550: ["Quando e onde?", "JL01", "Where and when?"],
    # JL02: frases em que todo kanji é do primeiro ano
    137609: ["Sou estudante universitário.", "JL02", "university student"], 1446302: ["Qual é a sua data de nascimento?", "JL02", "date of birth"], 2095012: ["Como vai a escola?", "JL02", "school"],
    2560046: ["Estou sozinho.", "JL02", "alone"], 3583382: ["Sou do primeiro ano.", "JL02", "freshman"], 6828196: ["Tem gente na escola.", "JL02", "people at school"], 6828192: ["Tenho um carro.", "JL02", "have a car"],
    6828198: ["O cachorro está aqui.", "JL02", "dog is here"], 8733219: ["Mil ienes bastam?", "JL02", "thousand yen"], 9415265: ["Você viu os fogos de artifício?", "JL02", "fireworks"], 9529649: ["Você fala rápido, hein.", "JL02", "talk fast"],
    9776983: ["Que tal um pedaço?", "JL02", "bite"], 10148209: ["Olhe aquele pôr do sol.", "JL02", "setting sun"], 10633458: ["É um menino.", "JL02", "boy"], 10756859: ["Sou estudante.", "JL02", "student"],
    10798004: ["Isto é uma frase?", "JL02", "sentence"], 11588172: ["Estou ouvindo passos.", "JL02", "footsteps"], 11648687: ["As aulas começam em abril.", "JL02", "April"], 168964: ["É primeiro de abril.", "JL02", "April first"],
    3507479: ["Um é azul.", "JL02", "blue"], 175677: ["A lua apareceu.", "JL02", "moon"], 869273: ["Aquele livro é pequeno.", "JL02", "small"], 10624307: ["Você é professor?", "JL02", "teacher"], 11029578: ["Que cachorro grande!", "JL02", "big dog"],
    11052427: ["O professor está ali.", "JL02", "over there"],
    # JL06: frases com palavras emprestadas em katakana
    164115: ["Não use a minha caneta.", "JL06", "my pen"], 174630: ["É um piano velho.", "JL06", "old piano"], 178709: ["Eu te dou esta câmera.", "JL06", "this camera"],
    198222: ["Lá vem o ônibus.", "JL06", "bus"], 202412: ["Está embaixo da mesa.", "JL06", "under the table"], 205454: ["Isso é uma televisão.", "JL06", "TV"],
    229711: ["Aquilo é uma câmera velha.", "JL06", "old camera"], 229736: ["Aquilo é uma mesa.", "JL06", "table"], 878467: ["Onde tem um restaurante?", "JL06", "restaurant"],
    924916: ["Você toma café?", "JL06", "coffee"], 1274165: ["Que tal um café?", "JL06", "coffee"], 2684821: ["De quem é este violão?", "JL06", "guitar"],
    5348327: ["Onde fica o hotel?", "JL06", "hotel"], 6828238: ["Você toma suco?", "JL06", "juice"], 8532660: ["Pode ver televisão.", "JL06", "television"],
    8828985: ["O Tom joga futebol?", "JL06", "soccer"], 9176287: ["Quando o ônibus vem?", "JL06", "bus"], 9344335: ["Será que o Tom joga tênis?", "JL06", "tennis"],
    9699016: ["O Tom não vê o noticiário.", "JL06", "news"], 10793155: ["Tem um hotel aí.", "JL06", "hotel"], 11071139: ["Você não viu a minha câmera?", "JL06", "my camera"],
    11535697: ["Chame um táxi.", "JL06", "taxi"], 11624070: ["Eu te mando uma mensagem.", "JL06", "text you"], 12488285: ["Será que tem piano?", "JL06", "piano"],
    10895580: ["De quem é esta câmera?", "JL06", "camera"], 11065664: ["Você não tem televisão?", "JL06", "television"], 12829702: ["Chegou a mensagem?", "JL06", "text"],
    10177350: ["Você viu o noticiário de hoje?", "JL06", "news today"], 9194985: ["Você não vê televisão?", "JL06", "TV"], 9471582: ["Você joga tênis?", "JL06", "tennis"],
    10739232: ["De que tipo de pão você gosta?", "JL06", "bread"],
    # JL07: frases para o dia a dia de um intercâmbio
    926739: ["Por favor.", "JL07", "Please."], 11851955: ["Com caneta, por favor.", "JL07", "pen, please"], 163312: ["Me ajuda com a lição de casa.", "JL07", "homework"],
    4272414: ["Você me ajuda?", "JL07", "help me"], 11464831: ["Posso ajudar?", "JL07", "May I help?"],
    79170: ["Onde fica a agência dos correios?", "JL07", "post office"], 143866: ["Onde fica a biblioteca?", "JL07", "library"], 188894: ["Onde fica a estação?", "JL07", "station"],
    9701212: ["Onde está o mapa?", "JL07", "map"], 218870: ["Este é o endereço.", "JL07", "address"], 220313: ["É por este caminho?", "JL07", "right road"], 9859466: ["Onde é o meu quarto?", "JL07", "my room"],
    1485500: ["O trem está chegando!", "JL07", "train"], 13115757: ["Vou de trem.", "JL07", "by train"], 2226546: ["Eu fui à estação.", "JL07", "station"],
    8942280: ["O Tom foi à agência dos correios.", "JL07", "post office"], 10142760: ["Hoje vou ao hospital.", "JL07", "hospital today"], 5067234: ["Quem vai à loja?", "JL07", "store"],
    10759889: ["Quando você vai à biblioteca?", "JL07", "library"], 5804556: ["Que horas são?", "JL07", "What time is it?"], 5762757: ["A que horas você sai?", "JL07", "What time are you leaving?"],
    12304961: ["Que horário é bom para você?", "JL07", "What time is good"], 2277964: ["Até amanhã, na biblioteca.", "JL07", "library"],
    9932160: ["Você é o professor novo?", "JL07", "new teacher"], 10778311: ["Tem aula no sábado?", "JL07", "class on Saturday"], 12037782: ["Hoje não tem aula?", "JL07", "classes today"],
    9483395: ["Tem alguém no quarto?", "JL07", "in the room"], 760552: ["O quarto está quente.", "JL07", "room is hot"], 2225443: ["O que você quer no café da manhã?", "JL07", "breakfast"],
    3552041: ["Encontrei um amigo.", "JL07", "met a friend"], 11071196: ["Sou amigo do Tom.", "JL07", "friend of Tom"], 10917227: ["Minha família tem cinco pessoas.", "JL07", "five people"],
    # JL03: frases mais longas, com a furigana da fonte
    224771: ["Qual é a distância daqui até a estação?", "JL03", "How far is it from here"], 188855: ["Quanto falta até a estação?", "JL03", "How far is it to the station"],
    8605913: ["Tom vai à biblioteca pelo menos uma vez por mês.", "JL03", "at least once a month"], 152396: ["Pretendo ir aos Estados Unidos no ano que vem.", "JL03", "next year"],
    1488026: ["Tom pretende ir, faça chuva ou faça sol.", "JL03", "rain or shine"], 2062302: ["Peguei três livros emprestados na biblioteca.", "JL03", "borrowed three books"],
    3071312: ["Com licença, para que lado fica a estação?", "JL03", "which way"], 8888518: ["Como se comemora o Tanabata no Japão?", "JL03", "Tanabata"],
    9051673: ["Tom está lendo um livro no quarto dele.", "JL03", "in his room"], 9183359: ["Ele mora num quarto muito pequeno.", "JL03", "very small room"],
    10008446: ["Recebi sua carta ontem.", "JL03", "your letter"], 10181629: ["Com licença, onde fica a estação do metrô?", "JL03", "subway station"],
    10899511: ["Acho que aquela pessoa é professora de japonês.", "JL03", "Japanese teacher"], 11518025: ["Tomara que dê tempo de preparar.", "JL03", "time to prepare"],
    1274029: ["Hoje é segunda e amanhã é terça.", "JL03", "Monday today"], 2670502: ["Hoje é sábado e amanhã é domingo.", "JL03", "Saturday"],
    3362343: ["Uma mulher está lendo um livro na biblioteca.", "JL03", "reading a book in the library"], 10574504: ["Li este livro quando estava na escola primária.", "JL03", "primary school"],
    11550206: ["Ontem recebi uma ligação de um amigo.", "JL03", "male friend"], 11643258: ["Sempre gostei de futebol.", "JL03", "always liked football"],
    10903723: ["Eu ensino japonês a estrangeiros.", "JL03", "foreigners"],
}
LEIT = []
for i_, (pt_, tema_, tr_) in LT_PT.items():
    f = TAT.get(i_)
    if not f: erros.append("Tatoeba: frase %s não está nos dados" % i_); continue
    exige(tr_.lower() in f["en"].lower(), "Tatoeba %s: %r não está na tradução inglesa %r" % (i_, tr_, f["en"]))
    exige(f["lic"] in ("CC BY 2.0 FR", "CC0 1.0"), "Tatoeba %s: licença %s" % (i_, f["lic"]))
    LEIT.append({"id": i_, "jp": f["jp"], "seg": f["seg"], "en": f["en"], "pt": pt_, "tema": tema_, "autor": f["autor"], "lic": f["lic"], "furiEd": f.get("furiEd")})
LEITS = {"frases": LEIT, "url": D.get("tatoeba", {}).get("url", ""), "total": len(TAT)}

# ---------------------------------------------------------------- adjetivos (JG11)
# Banco = os adjetivos que as fontes escrevem com leitura e sentido (páginas de adjetivos e de gramática, e as linhas de adjetivo
# das tabelas do JG10). À mão: a tradução e o tipo (AJ_PT; o tipo é conferido: -i tem de terminar em い, e -na tem de ter uma forma
# com だ ou な nas fontes) e a tradução das frases (FR14_PT).
AD = D["adjetivos"]
_lr = lambda r: re.sub(r"\s+", " ", re.sub(r"[-'.]", "", r.replace("'''", ""))).strip()
_lk = lambda k: k.replace("'''", "").strip()
def _exp(k, r):
    """partes opcionais entre parênteses na fonte, (は)/(wa) e (ば)/(ba): primeiro a forma sem elas, depois com elas"""
    sem = (re.sub(r"\((?:は|ば)\)", "", k), re.sub(r"\s+", " ", re.sub(r"\((?:wa|ba)\)", "", r)).strip())
    com = (re.sub(r"\((は|ば)\)", r"\1", k), re.sub(r"\s+", " ", re.sub(r"\((wa|ba)\)", r"\1", r)).strip())
    return [sem] if sem == com else [sem, com]
_GL = [(_lk(g["k"]), _lr(g["r"]), g["en"]) for g in AD["glosas"]]
for x in D["passado"]["neg"]:
    if x["grupo"].startswith("Adjective"): _GL += [(x["dic"]["k"], r_, x["dic"]["en"]) for r_ in x["dic"]["r"].split("/")]
AJ_PT = [["暑い", "atsui", "hot", "quente (o tempo)", "i"], ["安い", "yasui", "cheap", "barato", "i"], ["面白い", "omoshiroi", "interesting", "interessante", "i"],
         ["狡賢い", "zurugashikoi", "sly", "astuto", "i"], ["悲しい", "kanashii", "sad", "triste", "i"], ["嬉しい", "ureshii", "happy", "feliz", "i"],
         ["新しい", "atarashii", "new", "novo", "i"], ["凄まじい", "susamajii", "terrific", "tremendo", "i"], ["古い", "furui", "old", "velho", "i"],
         ["良い", "yoi", "good", "bom", "i"], ["かっこいい", "kakkoii", "cool", "estiloso", "i"], ["少ない", "sukunai", "scarce", "pouco, escasso", "i"],
         ["弱い", "yowai", "weak", "fraco", "i"], ["多い", "ōi", "abundant", "muito, abundante", "i"], ["悪い", "warui", "bad", "ruim", "i"],
         ["可愛い", "kawaii", "adorable", "fofo", "i"], ["大きい", "ōkii", "large", "grande", "i"], ["宜しい", "yoroshii", "good", "bom (formal)", "i"],
         ["変", "hen", "strange", "estranho", "na"], ["静か", "shizuka", "quiet", "quieto, silencioso", "na"]]
_FCOM = {"informal nonpast": "pres", "informal past": "past", "informal negative nonpast": "neg", "informal negative past": "negpast", "polite nonpast": "pol",
         "polite negative nonpast": "polneg", "polite negative past": "polnegpast", "-te form": "te", "provisional conditional": "ba", "past conditional": "tara", "volitional²": "vol", "adverbial": "adv", "degree (-ness)": "sa"}
_FTAB = ["pres", "past", "neg", "negpast"]
AJF_PT = {"pres": "não passado", "past": "passado", "neg": "negativo", "negpast": "passado negativo", "pol": "polido", "polpast": "polido, passado", "polneg": "polido, negativo",
          "polnegpast": "polido, passado negativo", "te": "forma -te", "ba": "condicional (-ba)", "tara": "condicional (-tara)", "vol": "suposição (volitiva)", "adv": "advérbio", "sa": "substantivo (-sa)", "atr": "antes de substantivo"}
AJ = []
for k_, r_, en_, pt_, t_ in AJ_PT:
    gl = [g for g in _GL if g[0] == k_ and g[1] == r_]
    exige(any(en_ in g[2] for g in gl), "adjetivo sem a glosa exigida: %s %s (%s) %s" % (k_, r_, en_, gl))
    exige((t_ == "i") == k_.endswith("い"), "tipo do adjetivo não bate com a escrita: " + k_)
    AJ.append({"k": k_, "r": r_, "en": next((g[2] for g in gl if en_ in g[2]), ""), "pt": pt_, "tipo": t_, "f": {}})
_aj = {a["r"]: a for a in AJ}
def _poeF(a, forma, k, r, onde):
    a["f"].setdefault(forma, [])
    r = re.sub(r"^(\S+)/\S+( .*)?$", lambda m: m.group(1) + (m.group(2) or ""), r)   # "kawaiku/kawayuku nai": a primeira leitura
    for k2, r2 in _exp(k, r):
        if not any(x["r"] == r2 for x in a["f"][forma]): a["f"][forma].append({"k": k2, "r": r2, "onde": onde})
# tabelas da página de adjetivos (あつい, へん: escritas em hiragana na fonte)
for tab, rr in ((AD["i"], "atsui"), (AD["na"], "hen")):
    for li in tab:
        pol = li["lin"].startswith("polite")
        for j, cel in enumerate(li["cels"]):
            f_ = ["pol", "polpast", "polneg", "polnegpast"][j] if pol else _FTAB[j]
            for c in cel: _poeF(_aj[rr], f_, _lk(c["k"]), _lr(c["r"]), "tabela de flexão da página de adjetivos")
# tabela das conjugações comuns (安い e 静か)
for li in AD["comum"]:
    exige(li["lin"] in _FCOM, "linha sem forma: " + li["lin"]); f_ = _FCOM[li["lin"]]
    for rr, lado in (("yasui", "i"), ("shizuka", "na")):
        c = li[lado]["f"]
        if c: _poeF(_aj[rr], f_, _lk(c["k"]), _lr(c["r"]), "tabela das conjugações comuns (Japanese grammar)")
# linhas de adjetivo das tabelas do JG10 (negativo e perfectivo)
for x in D["passado"]["neg"]:
    if not x["grupo"].startswith("Adjective"): continue
    for r0 in x["dic"]["r"].split("/"):
        if r0 in _aj and _aj[r0]["k"] == x["dic"]["k"]:
            m = [f for f in x["formas"] if f["en"]][0]; _poeF(_aj[r0], "neg", m["k"], m["r"], "tabela do negativo (JG10)")
for x in D["passado"]["perf"]:
    if not x["grupo"].startswith("Adjective"): continue
    for r0 in x["dic"]["r"].split("/"):
        if r0 in _aj and _aj[r0]["k"] == x["dic"]["k"]:
            m = [f for f in x["formas"] if f["en"]][0]; _poeF(_aj[r0], "past", m["k"], m["r"], "tabela do perfectivo (JG10)")
# advérbios e frases
for li in AD["adv"]:
    c = li["cels"][0][0]
    if _lr(c["r"]) == "shizukani": _poeF(_aj["shizuka"], "adv", _lk(c["k"]), _lr(c["r"]), "tabela dos advérbios")
FR14_PT = {"暑い日": "um dia quente", "今日は暑い。": "Hoje está quente.", "変な人": "uma pessoa estranha", "彼は変だ。": "Ele é estranho.", "大きな事": "uma coisa grande",
           "熱くなる": "ficar quente", "変になる": "ficar estranho", "全然分かりません": "Não entendo nada."}
FR14 = []
for x in AD["frases"]:
    exige(x["jp"] in FR14_PT, "frase de adjetivo sem tradução: " + x["jp"]); FR14.append(dict(x, pt=FR14_PT[x["jp"]]))
_poeF(_aj["atsui"], "atr", "暑い", "atsui", "frase de exemplo (暑い日)"); _poeF(_aj["hen"], "atr", "変な", "hen na", "frase de exemplo (変な人)"); _poeF(_aj["hen"], "adv", "変に", "hen ni", "frase de exemplo (変になる)")
exige(all(a["f"] for a in AJ if a["r"] in ("atsui", "yasui", "hen", "shizuka", "yoi")), "adjetivo-modelo sem formas")
ATTR_PT = {"大きな": "grande", "小さな": "pequeno", "おかしな": "estranho", "こんな": "um... assim"}
ATTR = [{"k": g[0], "r": g[1], "en": g[2], "pt": ATTR_PT[g[0]]} for g in _GL if g[0] in ATTR_PT]
ATTR = [x for i, x in enumerate(ATTR) if x["k"] not in [y["k"] for y in ATTR[:i]]]
exige(len(ATTR) == 4, "atributivos: %d" % len(ATTR))
ADJS = {"lista": AJ, "formaPt": AJF_PT, "comum": [{"lin": li["lin"], "f": _FCOM[li["lin"]], "i": li["i"]["regra"], "na": li["na"]["regra"]} for li in AD["comum"]],
        "adv": [{"lin": li["lin"], "k": _lk(li["cels"][0][0]["k"]), "r": _lr(li["cels"][0][0]["r"]), "en": li["cels"][0][0]["en"]} for li in AD["adv"]], "frases": FR14, "attr": ATTR,
        "medida": {"i": sum(a["tipo"] == "i" for a in AJ), "na": sum(a["tipo"] == "na" for a in AJ), "formas": sum(len(v) for a in AJ for v in a["f"].values())}}

NOTAS = {k: {"en": v["en"], "pt": NOTAS_PT.get(k, ""), "pagina": v["pagina"]} for k, v in D["notas"].items()}
sai = {
    "FONTES": [[f["nome"], f["url"], f["lic"]] for f in D["fontes"]],
    "KANA": KANA, "LINHAS": LINHAS, "NOTAS": NOTAS, "EX": EX, "KANJI": KANJI, "EXT": EXT, "KATA": KATA, "KJW": KJW, "FURI": FURI, "KJN": KJN, "FRASES": FRASES, "PARTS": PARTS, "COP": COP, "MED_FR": MED_FR, "PUSOS": PUSOS, "PCONTR": PCONTR, "ELEF": ELEF, "NOMS": NOMS, "VERBS": VERBS, "PASS": PASS, "ADJS": ADJS, "TE": TE, "INFO": INFO, "NUMS": NUMS, "CAL": CAL, "EXIS": EXIS, "DEVER": DEVER, "PERG": PERG, "JUNT": JUNT, "KEIGO": KEIGO, "VOCM": VOCM, "VOCF": VOCF, "LEX": LEX, "KTET": KTET, "LEIT": LEITS, "DIC": DIC,
    "MEDIDA": {"base": 46, "antigas": 2, "marca": 25, "comb": 36, "regraComb": [36, 36], "romaji": MED_ROM, "kanji": MED_KJ},
}
chaves = list(sai)
exige(len(chaves) == len(set(chaves)), "chave repetida")
if erros:
    print("\n".join("ERRO " + e for e in erros)); print("NADA GRAVADO"); sys.exit(1)
_saida = json.dumps(sai, ensure_ascii=False)
exige(not [c for c in GL["fora"] if c in _saida], "forma sem desenho na fonte do site na saída: %s" % "".join(c for c in GL["fora"] if c in _saida))
if erros: print("\n".join("ERRO " + e for e in erros)); sys.exit(1)
dest = os.path.join(RAIZ, "assets", "sims", "japones", "dados.js")
with open(dest, "w", encoding="utf-8") as f:
    f.write("/* GERADO por tools/japones/gera-japones.py a partir de tools/japones/dadosJA.json. NÃO EDITAR À MÃO.\n   Letras, leituras e pronúncia: tabelas da Wikipedia em inglês (CC BY-SA 4.0); ver SIM.JA.FONTES. */\n")
    f.write("window.SIM = window.SIM || {};\nwindow.SIM.JA = " + json.dumps(sai, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("leitura das palavras da fonte (juntando vogais, sem juntar, total):", MED_ROM)
print("ok: %d entradas (%d base, 25 com marca, 36 combinadas), %d notas; regra dos combinados 36 de 36" % (len(KANA), len(base), len(NOTAS)))
print("kanji: %d verbetes do Wiktionary; leituras da Wikipedia com par em kana: on %s, kun %s; sem par: %s" % (MED_KJ["verbetes"], MED_KJ["on"], MED_KJ["kun"], semp))
print("katakana: %d combinações estendidas; %d palavras com leitura (%d da Wikipedia, %d do Wiktionary); verbetes fora por não trazerem a palavra exigida: %s" % (len(EXT), len(KATA), sum(1 for x in KATA if x["de"] == "wp"), sum(1 for x in KATA if x["de"] == "wt"), fora_wt))
