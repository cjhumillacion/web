// Motor mínimo de las páginas con partes que cambian (filtros, calendario, formularios).
// Cada página de src/logica hereda de Pagina: guarda su estado y, al cambiarlo, se repinta.

export class Pagina {
  suave = false;
  setState(cambio) {
    Object.assign(this.state, cambio);
    this.repintar?.();
  }
}

// Todo texto pasa por aquí antes de ir al HTML, para que nadie pueda colar código
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Deja «viejo» igual que «nuevo» tocando solo lo que cambia: así no se pierde lo escrito en los campos
function igualar(viejo, nuevo) {
  const a = [...viejo.childNodes], b = [...nuevo.childNodes];
  b.forEach((n, i) => {
    const v = a[i];
    if (!v) return viejo.append(n);
    if (v.nodeName !== n.nodeName) return v.replaceWith(n);
    if (n.nodeType !== 1) { if (v.data !== n.data) v.data = n.data; return; }
    for (const { name } of [...v.attributes]) if (!n.hasAttribute(name)) v.removeAttribute(name);
    for (const { name, value } of n.attributes) if (v.getAttribute(name) !== value) v.setAttribute(name, value);
    // Las casillas controladas por la página (llevan data-on) siguen al estado
    if (/^(radio|checkbox)$/.test(v.type) && n.dataset.on) v.checked = n.hasAttribute('checked');
    igualar(v, n);
  });
  a.slice(b.length).forEach((n) => n.remove());
}

export function arrancar(Clase, vistas) {
  const pagina = new Clase();
  const zonas = [...document.querySelectorAll('x-vista')];
  let acciones = [];
  const pintar = () => {
    const valores = pagina.renderVals();
    acciones = [];
    const on = (evento, f) => `${evento}:${acciones.push(f) - 1}`;
    zonas.forEach((zona, i) => {
      const molde = document.createElement('template');
      molde.innerHTML = vistas[i](valores, on, esc);
      igualar(zona, molde.content);
    });
  };
  // Al elegir un filtro o un día, lo que sale se desvanece y lo que queda se desliza a su sitio.
  // Solo en las páginas que lo piden (suave = true): en los formularios molestaría al escribir.
  const delicado = pagina.suave && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  pagina.repintar = () => (delicado ? document.startViewTransition(pintar) : pintar());
  for (const tipo of ['click', 'input', 'change']) {
    document.addEventListener(tipo, (e) => {
      const el = e.target.closest?.(`[data-on^="${tipo}:"]`);
      if (el) acciones[el.dataset.on.split(':')[1]]?.({ target: e.target, currentTarget: el });
    });
  }
  pintar();
}
