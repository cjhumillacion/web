// Efectos de la web. Si alguien tiene «reducir movimiento» en su móvil, casi todos se apagan solos.
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const curva = 'cubic-bezier(.2,.7,.2,1)';

// ── Portada: las fotos se turnan cada 7 segundos y hay botones para elegir o parar ──
const laminas = [...document.querySelectorAll('.lamina')], mandos = document.getElementById('mandos');
if (laminas.length > 1 && mandos) {
  let actual = 0, reloj = null;
  const puntos = laminas.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Foto ${i + 1}`);
    b.innerHTML = '<i></i>';
    b.onclick = () => { ver(i); parar(); };
    return b;
  });
  const pausa = document.createElement('button');
  pausa.type = 'button';
  const ver = (i) => {
    actual = i;
    laminas.forEach((l, n) => {
      l.toggleAttribute('data-activa', n === i);
      l.querySelector('img').loading = 'eager';
    });
    puntos.forEach((p, n) => p.setAttribute('aria-current', n === i));
  };
  const pintarPausa = () => {
    pausa.setAttribute('aria-label', reloj ? 'Parar las fotos' : 'Pasar las fotos solas');
    pausa.innerHTML = `<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="${reloj ? 'M1 0h3v12H1zM8 0h3v12H8z' : 'M2 0l10 6-10 6z'}"/></svg>`;
  };
  const parar = () => { clearInterval(reloj); reloj = null; pintarPausa(); };
  const seguir = () => { clearInterval(reloj); reloj = setInterval(() => ver((actual + 1) % laminas.length), 7000); pintarPausa(); };
  pausa.onclick = () => (reloj ? parar() : seguir());
  // Se colocan cuando la página ya está pintada: el motor repinta la portada una vez al cargar
  addEventListener('load', () => { mandos.append(...puntos, pausa); ver(0); calma ? parar() : seguir(); });
}

// ── Al bajar, cada bloque aparece subiendo un poco; las cifras cuentan hasta su número ──
if (!calma && 'IntersectionObserver' in window) {
  addEventListener('load', () => {
    const guardadas = new Map();
    const vigia = new IntersectionObserver((vistos) => {
      let turno = 0;
      for (const v of vistos) {
        if (!v.isIntersecting) continue;
        vigia.unobserve(v.target);
        const a = guardadas.get(v.target);
        if (a) { a.effect.updateTiming({ delay: 90 * turno++ }); a.play(); }
        if (v.target.matches('[data-cuenta]')) contar(v.target);
      }
    }, { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('section > *, section > div > *, section article, .fila-acto').forEach((el) => {
      // Lo que ya se ve al entrar no se esconde; ni se anima dos veces un bloque y su contenido
      if (el.getBoundingClientRect().top < innerHeight || el.closest('form, [role=group]') || el.querySelector('article, section, .fila-acto, .tira') || guardadas.has(el.parentElement)) return;
      const a = el.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 750, easing: curva, fill: 'backwards' });
      a.pause();
      guardadas.set(el, a);
      vigia.observe(el);
    });
    document.querySelectorAll('[data-cuenta]').forEach((el) => vigia.observe(el));
  });
}
function contar(el) {
  const fin = Number(el.textContent), desde = fin > 1900 ? fin - 60 : 0, t0 = performance.now();
  const paso = (t) => {
    const p = Math.min(1, (t - t0) / 1300);
    el.textContent = Math.round(desde + (fin - desde) * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

// ── Visor: al tocar una foto se abre en grande; se pasa con el dedo, las flechas o los botones ──
const ENLACE = 'figure a[href$=".webp"]';
let visor, fotos, n;
document.addEventListener('click', (e) => {
  const enlace = e.target.closest(ENLACE);
  if (!enlace || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  fotos = [...enlace.closest('figure').parentElement.querySelectorAll(ENLACE)];
  if (!visor) crearVisor();
  visor.showModal();
  mostrar(fotos.indexOf(enlace), 0);
});
function crearVisor() {
  visor = document.createElement('dialog');
  visor.id = 'visor';
  visor.setAttribute('aria-label', 'Foto en grande');
  visor.innerHTML = '<div class="marco"><img alt=""></div><div class="barra"><button type="button" data-ir="-1" aria-label="Anterior">‹</button><p></p><button type="button" data-ir="1" aria-label="Siguiente">›</button><button type="button" data-ir="0" aria-label="Cerrar">×</button></div>';
  document.body.append(visor);
  visor.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ir]');
    if (b) Number(b.dataset.ir) ? mostrar(n + Number(b.dataset.ir), Number(b.dataset.ir)) : visor.close();
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(n - 1, -1);
    if (e.key === 'ArrowRight') mostrar(n + 1, 1);
  });
  let x = null;
  const img = visor.querySelector('img');
  img.draggable = false;
  img.addEventListener('pointerdown', (e) => { x = e.isPrimary ? e.clientX : null; });
  visor.addEventListener('pointerup', (e) => {
    if (x !== null && Math.abs(e.clientX - x) > 50) mostrar(n + (e.clientX < x ? 1 : -1), e.clientX < x ? 1 : -1);
    x = null;
  });
}
function mostrar(i, lado) {
  n = (i + fotos.length) % fotos.length;
  const a = fotos[n], img = visor.querySelector('img');
  img.src = a.href;
  img.alt = a.querySelector('img').alt;
  visor.querySelector('p').textContent = `${a.closest('figure').querySelector('figcaption').textContent} · ${n + 1} de ${fotos.length}`;
  if (!calma) img.animate([{ opacity: 0, transform: lado ? `translateX(${lado * 60}px)` : 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: curva });
  new Image().src = fotos[(n + 1) % fotos.length].href;
}
