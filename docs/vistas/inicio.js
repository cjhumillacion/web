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

<section style="background: #FAF8F5; border-bottom: 1px solid #DDD2B8" id="bienvenida">
<div style="max-width: 760px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: flex; flex-direction: column; gap: 16px">
<h2 style="font-size: 46px; line-height: 1.1; text-align: center">Semana Santa de Zaragoza</h2>
<p style="margin: 0; text-align: center; font-weight: 500; color: #7A6536">Fiesta de Interés Turístico Internacional</p>
<div class="prosa primera"><p style="margin: 0">Bienvenid@s a la web de la Cofradía Jesús de la Humillación, María Santísima de la Amargura y San Felipe y Santiago el Menor.</p>
<p style="margin: 0">Nuestra Cofradía es parte indisoluble de la Semana Santa de Zaragoza, una celebración única, declarada de Fiesta de Interés Turístico Internacional por su sobriedad, historia y el estremecedor sonido de sus instrumentos. Con sede canónica en la emblemática Parroquia de San Felipe y Santiago el Menor, en el centro de la ciudad, somos una comunidad plenamente integrada en la vida eclesial de la Archidiócesis de Zaragoza, donde trabajamos para dar testimonio de fe y caridad durante todo el año.</p>
<p style="margin: 0">En nuestra Cofradía, el término «hermano» trasciende lo protocolario. Somos una gran familia unida por la fe y el apoyo mutuo. Al ingresar como hermano, no solo participas en solemnes procesiones sino que entras a formar parte de un grupo donde tus vivencias cuentan y donde el compromiso cristiano se vive desde la el amor y la cercanía.</p>
<p style="margin: 0">Si buscas vivir tu fe en un entorno de hermandad auténtica, donde sentirte en casa y compartir un camino de vida, te esperamos con los brazos abiertos. Ven y conócenos.</p></div>
<a href="./cofradia/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227; align-self: center">Conoce la cofradía</a>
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
<x-si>${v.sinActos ? `<p style="margin: 0; padding: 20px 0; color: #6B6252">Pronto publicaremos los próximos actos.</p>` : ''}</x-si>
</div>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px 24px">
<h2 style="font-size: 42px; line-height: 1.12">Últimas noticias</h2>
<a href="./actualidad/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Todas las noticias</a>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 24px">
${v.noticias.map((n) => `<article style="background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; overflow: hidden">
<x-si>${n.foto ? `<div style="position: relative; width: 100%; aspect-ratio: 4 / 5; overflow: hidden; background: #111111"><img src="${esc(n.imagen)}" alt="" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${esc(n.encuadre)}"><x-si>${n.fotografo ? `<span class="credito">Foto: ${esc(n.fotografo)}</span>` : ''}</x-si></div>` : ''}</x-si>
<x-si>${n.sinFoto ? `<div style="width: 100%; aspect-ratio: 4 / 5; display: flex; align-items: center; justify-content: center; background: #111111"><img src="./escudo.png" alt="" style="height: 40%; width: auto"></div>` : ''}</x-si>
<div style="padding: 24px; display: flex; flex-direction: column; gap: 10px">
<span style="font-size: 13px; color: #6B6252">${esc(n.dia)}</span>
<h3 style="font-size: 26px; line-height: 1.2"><a class="cubre" href="${esc(n.enlace)}" style="text-decoration: none">${esc(n.titulo)}</a></h3>
<p style="margin: 0; font-size: 15px; color: #6B6252">${esc(n.resumen)}</p></div>
</article>`).join('')}
</div>
</div>
</section>

<section aria-labelledby="titulo-tira" style="padding: clamp(56px, 7cqw, 96px) 0; border-bottom: 1px solid #DDD2B8; overflow: hidden">
<div style="max-width: 1120px; margin: 0 auto; padding: 0 24px 24px; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 24px">
<h2 id="titulo-tira" style="font-size: 42px; line-height: 1.12">Así lo vivimos</h2>
<a href="./galeria/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Ver la galería</a>
</div>
<div class="tira" tabindex="0" role="group" aria-label="Fotos. Desliza para ver más"><figure><a href="./fotos/silvia-belloc-015-1500.webp"><img src="./fotos/silvia-belloc-015-700.webp" alt="Rostro de Jesús de la Humillación" loading="lazy" style="aspect-ratio: 0.665"></a><figcaption>Foto: Silvia Belloc</figcaption></figure><figure><a href="./fotos/silvia-belloc-002-1500.webp"><img src="./fotos/silvia-belloc-002-700.webp" alt="El aguamanil sobre su cojín" loading="lazy" style="aspect-ratio: 0.8"></a><figcaption>Foto: Silvia Belloc</figcaption></figure><figure><a href="./fotos/alberto-olmo-027-1500.webp"><img src="./fotos/alberto-olmo-027-700.webp" alt="María Santísima de la Amargura bajo la luz de la noche" loading="lazy" style="aspect-ratio: 0.75"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/alberto-olmo-031-1500.webp"><img src="./fotos/alberto-olmo-031-700.webp" alt="Hermano tocando el bombo ante la Virgen" loading="lazy" style="aspect-ratio: 0.75"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/jorge-carbo-029-1500.webp"><img src="./fotos/jorge-carbo-029-700.webp" alt="La aureola de la Virgen y la luna llena" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/alberto-olmo-006-1500.webp"><img src="./fotos/alberto-olmo-006-700.webp" alt="Jesús de la Humillación y la Virgen de la Amargura juntos en el paso" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Alberto Olmo</figcaption></figure><figure><a href="./fotos/sergio-funes-008-1500.webp"><img src="./fotos/sergio-funes-008-700.webp" alt="Jesús de la Humillación entre los capirotes" loading="lazy" style="aspect-ratio: 1.5"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/jorge-carbo-016-1500.webp"><img src="./fotos/jorge-carbo-016-700.webp" alt="Jesús de la Humillación al anochecer" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/sergio-funes-012-1500.webp"><img src="./fotos/sergio-funes-012-700.webp" alt="Hermano con una vela encendida" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/jorge-carbo-013-1500.webp"><img src="./fotos/jorge-carbo-013-700.webp" alt="Hermano tocando la corneta" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure><figure><a href="./fotos/sergio-funes-011-1500.webp"><img src="./fotos/sergio-funes-011-700.webp" alt="La Cruz In Memoriam a la salida del paso" loading="lazy" style="aspect-ratio: 1.5"></a><figcaption>Foto: Sergio Funes</figcaption></figure><figure><a href="./fotos/jorge-carbo-003-1500.webp"><img src="./fotos/jorge-carbo-003-700.webp" alt="La Virgen de la Amargura entre las farolas de la calle" loading="lazy" style="aspect-ratio: 0.667"></a><figcaption>Foto: Jorge Carbó</figcaption></figure></div>
</section>

<section aria-label="La cofradía en cifras" style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 6cqw, 80px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 32px; text-align: center">
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>228</div><div style="color: #6B6252">hermanos</div></div>
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>1991</div><div style="color: #6B6252">año de fundación</div></div>
<div><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 56px; line-height: 1.1; font-variant-numeric: lining-nums" data-cuenta>5</div><div style="color: #6B6252">secciones</div></div>
</section>

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(56px, 7cqw, 96px) 24px; display: flex; flex-direction: column; gap: 32px">
<h2 style="font-size: 42px; line-height: 1.12">No te olvides visitar….</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px">
<div style="border-top: 1px solid #C9A227; padding-top: 20px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><h3 style="font-size: 28px; line-height: 1.2">Memoria de Actividades 2024-2025</h3><p style="margin: 0; font-size: 15px; color: #6B6252">Presentamos la memoria del curso cofrade 2024-25 marcado por la celebración del «Año Jubilar de la Esperanza» en el que se ha desarrollado una extensa actividad en múltiples eventos eclesiales, solidarios, formativos y de común-unión con cofradías hermanas.</p><a href="https://www.jesusdelahumillacion.com/wp-content/uploads/Memoria-Anual-Cofradia-Jesus-Humillacion-2024-2025.pdf" target="_blank" rel="noopener" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Descargar Memoria</a></div>
<div style="border-top: 1px solid #C9A227; padding-top: 20px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><h3 style="font-size: 28px; line-height: 1.2">Revista Semana Santa en Zaragoza nº 26</h3><p style="margin: 0; font-size: 15px; color: #6B6252">Ya puedes descargar el número 26 de «Semana Santa en Zaragoza», la revista anual que edita la Junta Coordinadora de Cofradías y cuya portada está dedicada a nuestra Cofradía, incluyendo en su interior un artículo sobre el 25º aniversario de la bendición de nuestra Virgen.</p><a href="https://zaragozasemanasanta.es/wp-content/uploads/2026/03/REVISTA-JUNTA-CORDINADORA-2026.pdf" target="_blank" rel="noopener" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Descargar Revista</a></div>
<div style="border-top: 1px solid #C9A227; padding-top: 20px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><h3 style="font-size: 28px; line-height: 1.2">Iglesia en Aragón</h3><p style="margin: 0; font-size: 15px; color: #6B6252">Conoce toda la actualidad de las diócesis aragonesas, animándoos a que os suscríbáis a su newsletter semanal para recibir las distintas informaciones en vuestro email. ¡Es una forma inmejorable de caminar juntos y permanecer conectados a nuestra Iglesia local!</p><a href="https://www.iglesiaenaragon.com/" target="_blank" rel="noopener" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Suscribirse a newsletter</a></div>
<div style="border-top: 1px solid #C9A227; padding-top: 20px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><h3 style="font-size: 28px; line-height: 1.2">Pasión en Zaragoza</h3><p style="margin: 0; font-size: 15px; color: #6B6252">Siente nuestra Semana Santa todo el año con «Pasión en Zaragoza» en Onda Cero, de la mano de Carlos García Tejedor, Javi Casabona, Paco Sangorrín y su equipo. Toda la actualidad cofrade, con espacio plural para tertulia, la historia y la reflexión, para oírlo donde y cuando quieras.</p><a href="https://www.ondacero.es/emisoras/aragon/audios-podcast/semana-santa/" target="_blank" rel="noopener" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Escuchar podcast</a></div>
</div>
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
