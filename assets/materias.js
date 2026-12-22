/* Matérias do projeto (tela inicial #/home). Formato em docs/MODELO_DE_DADOS.md, seção 3.
   Para acrescentar uma matéria: acrescente um objeto aqui. Com pronta: false, o botão aparece desativado com "em breve". */
window.MATERIAS = [
  { id: "fisica", nome: "Física", desc: "Teoria, laboratórios, exercícios e chefões.", rota: "#/inicio", cor: "--mA", icone: "atomo", pronta: true, prefixo: "fisica" },
  { id: "quimica", nome: "Química", desc: "79 temas, 25 experimentos e o visualizador de moléculas.", rota: "#/quimica", cor: "--mN", icone: "frasco", pronta: true, prefixo: "qui" },
  { id: "matematica", nome: "Matemática", desc: "155 temas, da matemática básica ao Cálculo 4 e à olimpíada.", rota: "#/matematica", cor: "--mK2", icone: "integral", pronta: true, prefixo: "mat" },
  /* idiomas (β 4.1): idioma: true = ficam dentro do cartão "Línguas" da tela inicial, no menu lateral (letra = rótulo no menu).
     Para acrescentar um idioma: um objeto aqui + as abas e módulos dele num catálogo (ex.: assets/catalogo-idiomas.js) + o nível em assets/acesso-config.js. */
  { id: "russo", nome: "Russo", desc: "25 temas de gramática e leitura.", rota: "#/russo", cor: "--mR", icone: "cirilico", pronta: true, prefixo: "rus", idioma: true, letra: "Я" },
  { id: "alemao", nome: "Alemão", desc: "29 temas de gramática e leitura.", rota: "#/alemao", cor: "--mDE", icone: "portao", pronta: true, prefixo: "ale", idioma: true, letra: "DE" },
  { id: "sanscrito", nome: "Sânscrito", desc: "22 temas de gramática e leitura, e o alfabeto.", rota: "#/sanscrito", cor: "--mSA", icone: "om", pronta: true, prefixo: "san", idioma: true, letra: "सं" },
  { id: "japones", nome: "Japonês", desc: "Kana, kanji, gramática e leitura.", rota: "#/japones", cor: "--mJA", icone: "torii", pronta: true, prefixo: "jap", idioma: true, letra: "あ" },
  /* α 8.7: o Ábaco (soroban) é uma matéria ESCONDIDA da tela inicial (oculta: true): abre pela barra Bônus, em "Ferramentas especiais",
     e só depois de ligar o interruptor ao lado do título da Matemática (assets/abaco-pagina.js). Vem com o acesso da Matemática. */
  { id: "abaco", nome: "Ábaco", desc: "O soroban: como usar, contas rápidas e o ábaco livre.", rota: "#/abaco", cor: "--mAB", icone: "abaco", pronta: true, prefixo: "aba", oculta: true },
];
/* cartão único das línguas na tela inicial (α 8.0): passar o mouse ou clicar abre o menu lateral com os idiomas (os de idioma: true, acima) */
window.LINGUAS = { nome: "Línguas", icone: "livro", cor: "--acc" };
window.PROJETO = { nome: "Jarvis" };
