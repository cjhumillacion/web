// Común a todas las páginas: menú del móvil y avisos de lo que aún está en pruebas
const boton = document.getElementById('boton-menu'), menu = document.getElementById('menu-movil');
boton?.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  boton.setAttribute('aria-expanded', String(!menu.hidden));
  boton.querySelector('span').textContent = menu.hidden ? 'Menú' : 'Cerrar';
});

const aviso = document.getElementById('aviso');
let reloj;
const avisar = (texto) => {
  aviso.textContent = texto;
  aviso.hidden = false;
  clearTimeout(reloj);
  reloj = setTimeout(() => { aviso.hidden = true; }, 3500);
};
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) { e.preventDefault(); avisar('Este enlace todavía está pendiente.'); }
});
// Ningún formulario se envía solo (por ejemplo, al pulsar Intro)
document.addEventListener('submit', (e) => e.preventDefault());

// Desplegables del menú: Escape los cierra
const ancho = document.querySelector('.menu-ancho');
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ancho?.classList.add('cerrado'); });
for (const que of ['pointerover', 'focusin']) ancho?.addEventListener(que, () => ancho.classList.remove('cerrado'));

// Asistente: se elige una pregunta y la respuesta sale como en un chat. Sin esto, el botón lleva a Contacto
const dudas = document.getElementById('dudas');
document.getElementById('boton-dudas')?.addEventListener('click', (e) => { e.preventDefault(); dudas.showModal(); });
dudas?.addEventListener('click', (e) => {
  // Se cierra con la cruz, con Escape o tocando fuera
  if (e.target === dudas || e.target.closest('#cerrar-dudas')) return dudas.close();
  const opcion = e.target.closest('.opcion');
  if (!opcion || e.target.tagName !== 'BUTTON') return;
  const charla = dudas.querySelector('.charla'), opciones = charla.querySelector('.opciones'), mas = document.getElementById('algo-mas');
  const mensaje = (clase, html) => { const m = document.createElement('div'); m.className = clase; m.innerHTML = html; opciones.before(m); return m; };
  const mia = mensaje('mio', '<p></p>');
  mia.firstChild.textContent = e.target.textContent;
  charla.querySelector('.mas')?.remove();
  opciones.hidden = true;
  const espera = mensaje('suyo espera', '<i></i><i></i><i></i>');
  charla.scrollTop = charla.scrollHeight;
  setTimeout(() => {
    espera.remove();
    const respuesta = opcion.querySelector('.suyo').cloneNode(true);
    respuesta.hidden = false;
    opciones.before(respuesta);
    mensaje('suyo mas', mas.innerHTML);
    // La pregunta contestada ya no se ofrece, salvo la de escribir a secretaría
    if (!opcion.classList.contains('siempre')) opcion.hidden = true;
    // Al acabarlas todas, vuelven a salir
    if (!opciones.querySelector('.opcion:not(.siempre):not([hidden])')) opciones.querySelectorAll('.opcion').forEach((o) => { o.hidden = false; });
    opciones.hidden = false;
    respuesta.focus({ preventScroll: true });
    charla.scrollTo({ top: mia.offsetTop - 14, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, 700);
});
