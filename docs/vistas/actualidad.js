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
<x-si>${v.cofradia ? `<article style="view-transition-name: noticia-1; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">23 de diciembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="../noticia/" style="text-decoration: none">Reintegro en la Lotería de Navidad</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Las participaciones se cobran en la oficina desde el miércoles 13 de enero.</p></div>
</article>` : ''}</x-si>
<x-si>${v.cultos ? `<article style="view-transition-name: noticia-2; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">23 de diciembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Misas de Navidad en San Felipe</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Celebramos juntos la Navidad en nuestra parroquia. Estáis todos invitados.</p></div>
</article>` : ''}</x-si>
<x-si>${v.cofradia ? `<article style="view-transition-name: noticia-3; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">7 de diciembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Nuestro coro, en la Muestra de Villancicos</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Cantamos con el coro del Ecce Homo en la parroquia de San Pablo.</p></div>
</article>` : ''}</x-si>
<x-si>${v.obra ? `<article style="view-transition-name: noticia-4; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">6 de diciembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Recogida de forros polares para YMCA</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Los recogemos nuevos en la oficina, para que nadie pase frío este invierno.</p></div>
</article>` : ''}</x-si>
<x-si>${v.obra ? `<article style="view-transition-name: noticia-5; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">6 de diciembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Reyes Magos de verdad</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Ayudamos a que se cumplan las cartas de los niños que atiende YMCA.</p></div>
</article>` : ''}</x-si>
<x-si>${v.cofradia ? `<article style="view-transition-name: noticia-6; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">23 de noviembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Estrenamos local</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">La oficina está ahora en la calle Miguel Molino 3, bajo. Abre los miércoles por la tarde.</p></div>
</article>` : ''}</x-si>
<x-si>${v.obra ? `<article style="view-transition-name: noticia-7; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="../escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 13px; color: #6B6252">20 de noviembre de 2026</span>
<h2 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Jornada de donación de sangre</a></h2>
<p style="margin: 0; font-size: 15px; color: #6B6252">Junto a otras cofradías, en la sede de las Siete Palabras.</p></div>
</article>` : ''}</x-si>
</div>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h2 style="font-size: 42px; line-height: 1.12">Para leer con calma</h2><p style="margin: 0; color: #6B6252">Nuestras publicaciones, en PDF.</p></div>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 16px 0; border-bottom: 1px solid #DDD2B8"><a href="#" style="font-weight: 500; text-underline-offset: 6px; text-decoration-color: #C9A227">Memoria de actividades 2024-2025</a><br><span style="font-size: 15px; color: #6B6252">Todo lo que hicimos en el Año Jubilar de la Esperanza.</span></li>
<li style="padding: 16px 0; border-bottom: 1px solid #DDD2B8"><a href="#" style="font-weight: 500; text-underline-offset: 6px; text-decoration-color: #C9A227">Revista «Semana Santa en Zaragoza», nº 26</a><br><span style="font-size: 15px; color: #6B6252">Con nuestra cofradía en la portada.</span></li>
</ul>
</div>
</section>
`
];
