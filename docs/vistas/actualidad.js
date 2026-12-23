// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Actualidad</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">Lo que pasa en la cofradía, contado por nosotros.</p>
</div>
`,
(v, on, esc) => `

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 32px"><div role="group" aria-label="Filtrar noticias" style="display: flex; flex-wrap: wrap; gap: 8px">${v.filtros.map((f) => `<button data-on="${on('click', f.elegir)}" aria-pressed="${esc(f.activo)}" style="${esc(f.estilo)}">${esc(f.texto)}</button>`).join('')}</div><a href="../galeria/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Galería de fotos</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 24px; align-items: start">
${v.noticias.map((n) => `<article style="view-transition-name: ${esc(n.clave)}; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<x-si>${n.foto ? `<div style="position: relative; width: 100%; aspect-ratio: 4 / 5; overflow: hidden; background: #111111"><img src="${esc(n.imagen)}" alt="" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${esc(n.encuadre)}"><x-si>${n.fotografo ? `<span class="credito">Foto: ${esc(n.fotografo)}</span>` : ''}</x-si></div>` : ''}</x-si>
<x-si>${n.sinFoto ? `<div style="width: 100%; aspect-ratio: 4 / 5; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 40%; width: auto"></div>` : ''}</x-si>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 13px; color: #6B6252">${esc(n.dia)}</span>
<h2 style="font-size: 26px; line-height: 1.2"><a class="cubre" href="${esc(n.enlace)}" style="text-decoration: none">${esc(n.titulo)}</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">${esc(n.resumen)}</p></div>
</article>`).join('')}
</div>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h2 style="font-size: 42px; line-height: 1.12">Para leer con calma</h2><p style="margin: 0; color: #6B6252">Nuestras publicaciones, en PDF.</p></div>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 16px 0; border-bottom: 1px solid #DDD2B8"><a href="https://www.jesusdelahumillacion.com/wp-content/uploads/Memoria-Anual-Cofradia-Jesus-Humillacion-2024-2025.pdf" style="font-weight: 500; text-underline-offset: 6px; text-decoration-color: #C9A227">Memoria de actividades 2024-2025</a><br><span style="font-size: 15px; color: #6B6252">Todo lo que hicimos en el Año Jubilar de la Esperanza.</span></li>
<li style="padding: 16px 0; border-bottom: 1px solid #DDD2B8"><a href="https://zaragozasemanasanta.es/wp-content/uploads/2026/03/REVISTA-JUNTA-CORDINADORA-2026.pdf" style="font-weight: 500; text-underline-offset: 6px; text-decoration-color: #C9A227">Revista «Semana Santa en Zaragoza», nº 26</a><br><span style="font-size: 15px; color: #6B6252">Con nuestra cofradía en la portada.</span></li></ul>
</div>
</section>
`
];
