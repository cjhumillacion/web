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
  if (e.target.closest('#boton-dudas')) avisar('El asistente llegará más adelante. Escribe a secretaría.');
});
// Ningún formulario se envía solo (por ejemplo, al pulsar Intro)
document.addEventListener('submit', (e) => e.preventDefault());

// Desplegables del menú: Escape los cierra
const ancho = document.querySelector('.menu-ancho');
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ancho?.classList.add('cerrado'); });
for (const que of ['pointerover', 'focusin']) ancho?.addEventListener(que, () => ancho.classList.remove('cerrado'));
