// Lo que comparten la portada, Actualidad y la página de cada noticia
import { esc } from './motor.js?v=c94eb4d5';

// base: camino hasta la raíz de la web desde la página donde se enseña
export const ficha = (n, base) => ({
  ...n,
  sinFoto: !n.foto,
  // Qué parte del cartel se ve en la tarjeta cuando no cabe entero
  encuadre: { izquierda: '25% 50%', derecha: '75% 50%', arriba: '50% 0%', abajo: '50% 100%' }[n.encuadre] ?? '50% 50%',
  imagen: n.foto && base + n.foto.replace(/^\/+/, ''),
  enlace: `${base}noticia/${n.clave}/`,
  dia: new Date(n.fecha + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
});

// Texto normal → HTML. Línea en blanco: otro párrafo. «## » delante: subtítulo. «### »: subtítulo pequeño. «- »: lista.
// «> »: cita, y «>> » quién la dijo. [texto](dirección): enlace. Con notas, [1] lleva a la nota de abajo.
export function parrafos(texto, notas = false) {
  const enlace = (u, t) => `<a href="${u}"${u.startsWith('/') ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`;
  const linea = (t) => esc(t)
    .replace(/\[([^\]]+)\]\(((?:https?:\/)?\/[^\s)]+)\)|https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u, t2, dir) => (dir ? enlace(dir, t2) : enlace(u, u)))
    .replace(/\[(\d+)\]/g, (r, n) => (notas ? `<a class="llamada" href="#nota-${n}" aria-label="Nota ${n}">${r}</a>` : r));
  return texto.replace(/\r/g, '').split(/\n\s*\n|\n(?=###? )|(?<=^###? .*)\n/m).map((b) => b.trim()).filter(Boolean).map((b) => {
    if (b.startsWith('### ')) return `<h3>${linea(b.slice(4))}</h3>`;
    if (b.startsWith('## ')) return `<div style="display: flex; align-items: center; gap: 12px"><svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10"><path d="M5 0l5 5-5 5-5-5z" fill="#C9A227"></path></svg><h2 style="font-size: 30px; line-height: 1.2">${linea(b.slice(3))}</h2></div>`;
    const lineas = b.split('\n');
    if (b.startsWith('> ')) return `<blockquote>${lineas.map((l) => (l.startsWith('>> ') ? `<footer>${linea(l.slice(3))}</footer>` : `<p>${linea(l.replace(/^> ?/, ''))}</p>`)).join('')}</blockquote>`;
    if (lineas.every((l) => /^[-*] /.test(l))) return `<ul style="margin: 0; padding-left: 20px">${lineas.map((l) => `<li>${linea(l.slice(2))}</li>`).join('')}</ul>`;
    return `<p style="margin: 0">${lineas.map(linea).join('<br>')}</p>`;
  }).join('\n').replace(/<\/ul>\n<ul[^>]*>/g, '');
}
