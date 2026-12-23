// Lo que comparten la portada, Actualidad y la página de cada noticia
import { esc } from './motor.js';

// base: camino hasta la raíz de la web desde la página donde se enseña
export const ficha = (n, base) => ({
  ...n,
  sinFoto: !n.foto,
  imagen: n.foto && base + n.foto.replace(/^\/+/, ''),
  enlace: `${base}noticia/${n.clave}/`,
  dia: new Date(n.fecha + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
});

// Texto normal → HTML. Línea en blanco: otro párrafo. «## » delante: subtítulo. «- » delante: lista.
export function parrafos(texto) {
  const linea = (t) => esc(t).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  return texto.replace(/\r/g, '').split(/\n\s*\n|\n(?=## )|(?<=^## .*)\n/m).map((b) => b.trim()).filter(Boolean).map((b) => {
    if (b.startsWith('## ')) return `<div style="display: flex; align-items: center; gap: 12px"><svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10"><path d="M5 0l5 5-5 5-5-5z" fill="#C9A227"></path></svg><h2 style="font-size: 30px; line-height: 1.2">${linea(b.slice(3))}</h2></div>`;
    const lineas = b.split('\n');
    if (lineas.every((l) => /^[-*] /.test(l))) return `<ul style="margin: 0; padding-left: 20px">${lineas.map((l) => `<li>${linea(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p style="margin: 0">${lineas.map(linea).join('<br>')}</p>`;
  }).join('\n');
}
