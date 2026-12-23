// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 24px; padding: clamp(40px, 6cqw, 72px) 24px clamp(56px, 8cqw, 104px)">
<img src="./escudo.png" alt="Escudo de la cofradía" style="height: 168px; width: auto">
<h1 style="font-size: clamp(38px, 5.6cqw, 68px); line-height: 1.08; max-width: 15em; text-wrap: balance">Cofradía Jesús de la Humillación</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">María Santísima de la Amargura y San Felipe y Santiago el Menor. Zaragoza, desde 1991.</p>
</div>
`,
(v, on, esc) => `

<section aria-label="Cuenta atrás" style="background: #FAF8F5; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: 32px 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 28px; text-align: center">
<span style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 60px; line-height: 1; font-variant-numeric: lining-nums; color: #111111">${esc(v.dias)}</span>
<span style="font-size: 17px; color: #6B6252">${esc(v.textoDias)} para el Domingo de Ramos, ${esc(v.fechaRamos)}</span>
</div>
</section>

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 72px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<h2 style="font-size: 42px; line-height: 1.12">Próximos actos</h2>
<p style="margin: 0; color: #6B6252; max-width: 26em">Cultos, procesiones y actos de la cofradía. Puedes guardarlos en el calendario de tu teléfono.</p>
<a href="./agenda/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Ver toda la agenda</a>
</div>
<div style="display: flex; flex-direction: column; border-top: 1px solid #C9A227">
${v.actos.map((acto) => `
<div class="fila-acto" style="display: grid; grid-template-columns: 72px 1fr auto; gap: 20px; align-items: center; padding: 20px 0; border-bottom: 1px solid #DDD2B8">
<div style="text-align: center; line-height: 1.15">
<div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 38px; line-height: 1; font-variant-numeric: lining-nums">${esc(acto.dia)}</div>
<div style="font-size: 13px; color: #6B6252">${esc(acto.mes)}</div>
</div>
<div>
<div style="font-weight: 500; line-height: 1.4">${esc(acto.titulo)}</div>
<div style="font-size: 14px; color: #6B6252; line-height: 1.5">${esc(acto.lugar)}</div>
</div>
<span class="tipo" style="font-size: 13px; color: #6B6252; border: 1px solid #DDD2B8; border-radius: 4px; padding: 3px 10px; background: #FFFFFF">${esc(acto.tipo)}</span>
</div>
`).join('')}
</div>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px 24px">
<h2 style="font-size: 42px; line-height: 1.12">Últimas noticias</h2>
<a href="./actualidad/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Todas las noticias</a>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 24px">
<article style="background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="./escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 13px; color: #6B6252">23 de diciembre de 2026</span>
<h3 style="font-size: 26px; line-height: 1.2"><a href="./noticia/" style="text-decoration: none">Reintegro en la Lotería de Navidad</a></h3>
<p style="margin: 0; font-size: 15px; color: #6B6252">Las participaciones se cobran en la oficina desde el miércoles 13 de enero.</p>
</div>
</article>
<article style="background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="./escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 13px; color: #6B6252">23 de diciembre de 2026</span>
<h3 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Misas de Navidad en San Felipe</a></h3>
<p style="margin: 0; font-size: 15px; color: #6B6252">Celebramos juntos la Navidad en nuestra parroquia. Estáis todos invitados.</p>
</div>
</article>
<article style="background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<div style="width: 100%; aspect-ratio: 3 / 2; display: flex; align-items: center; justify-content: center; background: #111111"><img src="./escudo.png" alt="" style="height: 56%; width: auto"></div>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 13px; color: #6B6252">23 de noviembre de 2026</span>
<h3 style="font-size: 26px; line-height: 1.2"><a href="#" style="text-decoration: none">Estrenamos local</a></h3>
<p style="margin: 0; font-size: 15px; color: #6B6252">La oficina está ahora en la calle Miguel Molino 3, bajo. Abre los miércoles por la tarde.</p>
</div>
</article>
</div>
</div>
</section>

<section aria-labelledby="titulo-tira" style="padding: clamp(56px, 7cqw, 96px) 0; border-bottom: 1px solid #DDD2B8; overflow: hidden">
<div style="max-width: 1120px; margin: 0 auto; padding: 0 24px 24px; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 24px">
<h2 id="titulo-tira" style="font-size: 42px; line-height: 1.12">Así lo vivimos</h2>
<a href="./galeria/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Ver la galería</a>
</div>
<div class="tira" tabindex="0" role="group" aria-label="Fotos. Desliza para ver más"><figure><a href="./fotos/jorge-carbo-016-1500.webp"><img src="./fotos/jorge-carbo-016-700.webp" alt="Jesús de la Humillación al anochecer" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/sergio-funes-008-1500.webp"><img src="./fotos/sergio-funes-008-700.webp" alt="Jesús de la Humillación entre los capirotes" loading="lazy" style="aspect-ratio: 1.499"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/alberto-olmo-027-1500.webp"><img src="./fotos/alberto-olmo-027-700.webp" alt="María Santísima de la Amargura bajo la luz de la noche" loading="lazy" style="aspect-ratio: 0.75"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/silvia-belloc-002-1500.webp"><img src="./fotos/silvia-belloc-002-700.webp" alt="El aguamanil sobre su cojín" loading="lazy" style="aspect-ratio: 0.8"></a><figcaption>Foto: Silvia Belloc</figcaption></figure><figure><a href="./fotos/jorge-carbo-013-1500.webp"><img src="./fotos/jorge-carbo-013-700.webp" alt="Hermano tocando la corneta" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/sergio-funes-011-1500.webp"><img src="./fotos/sergio-funes-011-700.webp" alt="La Cruz In Memoriam a la salida del paso" loading="lazy" style="aspect-ratio: 1.499"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/alberto-olmo-031-1500.webp"><img src="./fotos/alberto-olmo-031-700.webp" alt="Hermano tocando el bombo ante la Virgen" loading="lazy" style="aspect-ratio: 0.75"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/silvia-belloc-015-1500.webp"><img src="./fotos/silvia-belloc-015-700.webp" alt="Rostro de Jesús de la Humillación" loading="lazy" style="aspect-ratio: 0.665"></a><figcaption>Foto: Silvia Belloc</figcaption></figure><figure><a href="./fotos/jorge-carbo-029-1500.webp"><img src="./fotos/jorge-carbo-029-700.webp" alt="La aureola de la Virgen y la luna llena" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/alberto-olmo-006-1500.webp"><img src="./fotos/alberto-olmo-006-700.webp" alt="Jesús de la Humillación y la Virgen de la Amargura juntos en el paso" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/sergio-funes-012-1500.webp"><img src="./fotos/sergio-funes-012-700.webp" alt="Hermano con una vela encendida" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/jorge-carbo-003-1500.webp"><img src="./fotos/jorge-carbo-003-700.webp" alt="La Virgen de la Amargura entre las farolas de la calle" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure></div>
</section>

<section aria-label="La cofradía en cifras" style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 6cqw, 80px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 32px; text-align: center">
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>228</div><div style="color: #6B6252">hermanos</div></div>
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>1991</div><div style="color: #6B6252">año de fundación</div></div>
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>5</div><div style="color: #6B6252">secciones</div></div>
</section>

<section id="hermano" style="background: #FAF8F5; border-top: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 48px 72px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 20px; align-items: flex-start">
<h2 style="font-size: 46px; line-height: 1.1">Hazte hermano</h2>
<p style="margin: 0; color: #6B6252; max-width: 32em">Rellena la solicitud, la estudia la Junta de Gobierno y te damos la bienvenida.</p>
<a href="./hazte-hermano/" style="color: #111111; background: #C9A227; text-decoration: none; font-weight: 500; padding: 13px 24px; border-radius: 4px">Solicitar el alta</a>
</div>
<div style="display: flex; flex-direction: column; gap: 20px; align-items: flex-start; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; padding: clamp(24px, 4cqw, 40px)">
<h3 style="font-size: 32px; line-height: 1.15">Sección de Instrumentos</h3>
<p style="margin: 0; color: #6B6252">Tambor, bombo, timbal y corneta. Se puede salir tocando desde los 4 años.</p>
<a href="./instrumentos/" style="text-decoration-color: #C9A227; font-weight: 500; padding: 10px 0; text-underline-offset: 6px">Conoce la sección</a>
</div>
</div>
</section>
`
];
