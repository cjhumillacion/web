// Junta las plantillas de src/paginas con lo que se rellena en el editor (src/datos). Solo se usa al montar.
import { readFileSync, existsSync } from 'node:fs';
import { esc } from './motor.js';

const PUB = 'src/publico';
const avisar = (t) => console.log(`::warning::${t}`);

// Ancho y alto de un JPG, PNG o WebP leyendo su cabecera
function medidas(b) {
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('latin1', 8, 12) === 'WEBP') {
    const t = b.toString('latin1', 12, 16);
    if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  }
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    if (m === 0xff || m === 0x01 || (m >= 0xd0 && m <= 0xd9)) { i += m === 0xff ? 1 : 2; continue; }
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('no es una foto JPG, PNG o WebP');
}

// De cada foto: la grande, la pequeña (si existe) y su forma. null si no hay foto o el archivo no está.
const vistas = new Map();
export function imagen(ruta) {
  ruta = String(ruta ?? '').trim();
  if (!ruta) return null;
  if (vistas.has(ruta)) return vistas.get(ruta);
  const raiz = ruta.replace(/(-(700|1500))?\.\w+$/, ''), hay = (r) => existsSync(PUB + r);
  const grande = hay(`${raiz}-1500.webp`) ? `${raiz}-1500.webp` : ruta;
  let info = null;
  try {
    const [ancho, alto] = medidas(readFileSync(PUB + grande));
    info = { grande: encodeURI(grande), mini: encodeURI(hay(`${raiz}-700.webp`) ? `${raiz}-700.webp` : grande), ancho, forma: Number((ancho / alto).toFixed(3)) };
  } catch (e) {
    avisar(`No se puede usar la foto ${ruta}: ${e.message}`);
  }
  vistas.set(ruta, info);
  return info;
}

const ALTURA = { arriba: 0, 'casi-arriba': 25, centro: 50, 'casi-abajo': 75, abajo: 100 };
const posicion = (f) => `50% ${ALTURA[f?.encuadre] ?? 50}%`;
const credito = (nombre, clase = '') => (nombre ? `<span class="credito${clase}">Foto: ${texto(nombre)}</span>` : '');
// Las llaves dobles tienen significado en las plantillas: se desactivan si alguien las escribe en un texto
const texto = (t) => esc(t).trim().replace(/\{\{/g, '&#123;&#123;').replace(/\r/g, '').replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');

function foto(f, ratio, redonda, vacio, autores) {
  const im = imagen(f?.foto);
  if (!im) return vacio;
  return `<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: ${ratio}${redonda ? '; border-radius: 8px' : ''}"><img src="${im.mini}" srcset="${im.mini} 700w, ${im.grande} ${Math.max(im.ancho, 701)}w" sizes="(max-width: 700px) 100vw, 560px" alt="${autores.get(im.grande)?.texto ?? ''}" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${posicion(f)}">${credito(f.autor || autores.get(im.grande)?.autor)}</div>`;
}

// [[campo]] → su texto. <lista de="x"> repite lo de dentro por cada elemento; ahí [[.campo]] es del elemento y [[.]] el elemento entero.
export function rellenar(html, datos, autores) {
  const poner = (trozo, d, punto) => trozo
    .replace(new RegExp(`<foto de="${punto}(\\w+)" ratio="([^"]+)"( redonda)?>([\\s\\S]*?)</foto>`, 'g'), (_, k, r, red, vacio) => foto(d?.[k], r, red, vacio, autores))
    .replace(new RegExp(`"\\[\\[${punto}(\\w+)\\]\\]"`, 'g'), (_, k) => `"${texto(d?.[k]) || '#'}"`)
    .replace(new RegExp(`\\[\\[${punto}(\\w+)\\]\\]`, 'g'), (_, k) => texto(d?.[k]));
  const listas = html.replace(/<lista de="(\w+)">([\s\S]*?)<\/lista>/g, (_, k, trozo) => [datos[k] ?? []].flat().filter((x) => x && (typeof x !== 'string' || x.trim())).map((x) => (typeof x === 'object'
    ? poner(trozo, x, '\\.')
    : trozo.replace('[[.]]', () => (/^\s*\*/.test(x) ? `<strong>${texto(x.replace(/^\s*\*\s*/, ''))}</strong>` : texto(x))))).join('\n'));
  return poner(listas, datos, '');
}

// Foto de fondo de la portada: una para el ordenador y otra, si se quiere, para el móvil
export function portada({ portada: a, portada_movil: b }, autores) {
  const ia = imagen(a?.foto) ?? imagen(b?.foto), ib = imagen(b?.foto) ?? ia;
  if (!ia) return '';
  const fa = imagen(a?.foto) ? a : b, fb = imagen(b?.foto) ? b : a;
  const quien = (f, im) => f.autor || autores.get(im.grande)?.autor;
  return `<picture class="fondo" style="--ancho: ${posicion(fa)}; --movil: ${posicion(fb)}"><source media="(max-width: 760px)" srcset="${ib.grande}"><img src="${ia.grande}" alt="" fetchpriority="high"></picture>
${credito(quien(fa, ia), ' solo-ordenador')}${credito(quien(fb, ib), ' solo-telefono')}`;
}

export function tira(fotos) {
  if (!fotos.length) return '';
  return `<div class="tira" tabindex="0" role="group" aria-label="Fotos. Desliza para ver más">${fotos.map((f) => `<figure><a href="${f.grande}"><img src="${f.mini}" alt="${texto(f.texto)}" loading="lazy" style="aspect-ratio: ${f.forma}"></a><figcaption>Foto: ${texto(f.autor)}</figcaption></figure>`).join('')}</div>`;
}
