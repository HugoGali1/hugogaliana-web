/* Texto enriquecido de las entradas de proyecto: **negrita**, [texto](enlace)
   y `código`. Se escapa todo el HTML antes de aplicar las marcas, así que un
   texto de contenido nunca inyecta etiquetas. */
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function rich(source: string): string {
  return esc(source)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, href: string) =>
      /^https?:/.test(href)
        ? `<a href="${href}" target="_blank" rel="noopener">${text}</a>`
        : `<a href="${href}">${text}</a>`,
    );
}
