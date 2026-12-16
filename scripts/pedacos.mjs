import { readFileSync } from 'node:fs';

/**
 * As páginas como-trabalhamos/ e projetos/ usam partes da página inicial: em vez de copiar,
 * escreva <!-- pedaco:icones -->, <!-- pedaco:letras --> ou <!-- pedaco:vitrine --> e a parte
 * entra sozinha, sempre igual à do index.html, com os caminhos acertados para uma pasta abaixo.
 */
const PARTES = {
  icones: /<svg width="0" height="0"[\s\S]*?<\/svg>\s*(?=<!-- abertura)/,
  letras: /<link\s+href="https:\/\/fonts\.googleapis\.com\/css2[\s\S]*?\/>/,
  vitrine: /<div class="obras__palco"[\s\S]*?(?=\s*<\/section>)/,
};

export function pedacos() {
  return {
    name: 'dalas-pedacos',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!html.includes('<!-- pedaco:')) return html;
        const inicial = readFileSync('index.html', 'utf8');
        return html.replace(/<!-- pedaco:(\w+) -->/g, (_, nome) => {
          const parte = inicial.match(PARTES[nome]);
          if (!parte) throw new Error(`pedaço "${nome}" não encontrado no index.html`);
          return parte[0].replace(/(src|poster|data-poster)="\.\//g, '$1="/').replace(/href="\.\//g, 'href="../');
        });
      },
    },
  };
}
