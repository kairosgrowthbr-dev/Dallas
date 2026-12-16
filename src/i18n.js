/**
 * Idiomas do site: português (padrão, na raiz), inglês (/en/) e espanhol (/es/).
 * O HTML de cada idioma é gerado na build (scripts/i18n-pages.mjs); aqui ficam
 * os textos que o JavaScript monta na hora (diagnóstico, mensagem do WhatsApp etc.).
 * A chave é o próprio texto em português; sem tradução, fica o português.
 * O dicionário (src/i18n/<idioma>.json) vem dentro da página do idioma, para não pesar nas outras.
 */
export const lang = (document.documentElement.lang || 'pt').slice(0, 2);
const DICT = JSON.parse(document.getElementById('dicionario')?.textContent || 'null');

export function t(text, vars) {
  let out = (DICT && DICT[text]) || text;
  if (vars) out = out.replace(/\{(\w+)\}/g, (_, k) => (vars[k] == null ? '' : vars[k]));
  return out;
}
