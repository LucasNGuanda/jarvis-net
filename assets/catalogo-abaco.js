/* Ábaco (α 8.7, pedido do autor: "quando clica nele é como se fosse abrir uma matéria, a tela inteira aparece ábaco; como química,
   vai ter 3 módulos"; depois: "eu quero 3 capítulos, não 3 módulos"). Três CAPÍTULOS, que são as três abas do topo (como Química, Experimentos e Moléculas):
     1. Como usar o ábaco (aba "abaco", #/abaco): com módulos, mas só a CARAPAÇA: os temas estão "em breve"; o autor aprova a lista antes
        de qualquer tema ser escrito. A lista é proposta do site; o conteúdo de cada tema vai precisar de fonte baixada (nada de memória).
     2. Contas rápidas (aba-ferramenta, #/abaco-contas): sem módulos; escolhe-se a dificuldade e faz-se a rodada (fácil, médio, difícil, chefão final).
     3. Mexer livremente e personalizar (aba-ferramenta, #/abaco-livre): o ábaco solto e a oficina (moldura, contas, hastes, barra, pano, ângulo).
   Ids de módulo únicos no projeto (ABU…); códigos de tema únicos dentro do Ábaco; rota dos temas #/abaco/<COD>. */
window.AREAS.push(
  { id: "abaco", materia: "abaco", nome: "Como usar o ábaco", inicio: "abaco", titulo: "Como usar o ábaco", anim: "abaco", chaves: "ábaco soroban como usar contas", icone: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="6" width="24" height="20" rx="2"/><path d="M4 12.5h24M10 6v20M16 6v20M22 6v20"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/><circle cx="16" cy="11" r="1.6" fill="currentColor"/><circle cx="22" cy="9" r="1.6" fill="currentColor"/><circle cx="10" cy="15" r="1.6" fill="currentColor"/><circle cx="16" cy="15" r="1.6" fill="currentColor"/><circle cx="16" cy="18.3" r="1.6" fill="currentColor"/><circle cx="22" cy="22" r="1.6" fill="currentColor"/></svg>` },
  { id: "abacocontas", materia: "abaco", nome: "Contas rápidas", inicio: "abaco-contas", titulo: "Contas rápidas no ábaco", pagina: "abacoContas", chaves: "ábaco soroban contas rápidas cálculo treino relógio chefão", icone: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="9" width="22" height="14" rx="2"/><path d="M9 19l3-3 2 2 4-5 5 5"/><path d="M11 5h10M16 5v4"/></svg>` },
  { id: "abacolivre", materia: "abaco", nome: "Livre e personalizar", inicio: "abaco-livre", titulo: "Mexer livremente e personalizar", pagina: "abacoLivre", chaves: "ábaco soroban livre personalizar pano madeira contas cor", icone: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 26l4-1 13-13-3-3L7 22z"/><path d="M18 8l3 3"/><circle cx="23" cy="23" r="3"/><path d="M23 18v2M23 26v2M18 23h2M26 23h2"/></svg>` }
);
window.CATALOGO.push(
  { id: "ABU", area: "abaco", letra: "1", cor: "--mAB", nome: "Conhecendo o soroban", desc: "As partes do ábaco e como ler e escrever um número.", temas: [
    ["U01", "As partes do soroban e como ler um número", [], false],
    ["U02", "Escrever números e escolher a haste das unidades", [], false],
  ] },
  { id: "ABS", area: "abaco", letra: "2", cor: "--mAB", nome: "Somar", desc: "Da soma sem trocas até as duas trocas juntas.", temas: [
    ["U03", "Somar sem passar de uma conta para outra", [], false],
    ["U04", "Somar usando a conta de 5", [], false],
    ["U05", "Somar passando para a haste da esquerda (o vai-um)", [], false],
    ["U06", "Somar com as duas trocas juntas", [], false],
  ] },
  { id: "ABT", area: "abaco", letra: "3", cor: "--mAB", nome: "Subtrair", desc: "Tirar contas, com e sem trocas.", temas: [
    ["U07", "Subtrair sem trocas", [], false],
    ["U08", "Subtrair com a conta de 5 e com o empresta-um", [], false],
  ] },
  { id: "ABM", area: "abaco", letra: "4", cor: "--mAB", nome: "Multiplicar e dividir", desc: "Onde pôr cada número e como andar pelas hastes.", temas: [
    ["U09", "Multiplicar", [], false],
    ["U10", "Dividir", [], false],
  ] },
  { id: "ABV", area: "abaco", letra: "5", cor: "--mAB", nome: "Vírgulas, potências e raízes", desc: "Números com vírgula, potências e raiz quadrada.", temas: [
    ["U11", "Números com vírgula", [], false],
    ["U12", "Potências e raiz quadrada", [], false],
  ] }
);
