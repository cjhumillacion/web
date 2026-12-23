// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Semana Santa</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
</div>
`,
(v, on, esc) => `

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 40px">
<div role="group" aria-label="Elige una procesión" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 12px">
${v.dias.map((d) => `<button data-on="${on('click', d.elegir)}" aria-pressed="${esc(d.activo)}" style="${esc(d.estilo)}"><span style="display: block; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-variant-numeric: lining-nums; font-size: 26px; line-height: 1.15">${esc(d.nombre)}</span><span style="display: block; font-size: 14px; margin-top: 4px">${esc(d.sub)}</span></button>`).join('')}
</div>
<x-si>${v.dia0 ? `
<div style="display: flex; flex-direction: column; gap: 48px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: center">
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 3 / 2; border-radius: 8px"><img src="../fotos/sergio-funes-006-700.webp" srcset="../fotos/sergio-funes-006-700.webp 700w, ../fotos/sergio-funes-006-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="Tambores en la puerta de San Felipe, con Jesús de la Humillación detrás" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%"><span class="credito">Foto: Sergio Funes</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión del Vía Crucis</h2><p style="margin: 6px 0 0; font-weight: 500">Domingo de Ramos, 21 de marzo de 2027</p></div>
<div class="prosa"><p style="margin: 0">A las siete de la tarde del Domingo de Ramos se inicia nuestra primera salida procesional durante la Semana Santa en la que, portando el paso titular de “Jesús de la Humillación”, rememoramos el camino que siguió Cristo hasta su muerte en la Cruz a través de la predicación y rezo de las catorce estaciones que componen el Vía Crucis, ese ejercicio piadoso tan potenciado por las órdenes franciscanas, y por lo tanto, enraizado directamente con la propia génesis de las procesiones.</p></div>
<a href="../procesion-del-via-crucis/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227; align-self: flex-start">Leer más sobre esta procesión</a>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">19:00, parroquia de San Felipe</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Llegada</span><br><span style="font-size: 15px; color: #6B6252">Hacia las 22:20, a la misma parroquia</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<ol style="list-style: none; margin: 0; padding: 0; columns: 2 130px; column-gap: 24px">
<li class="calle"><strong>Plaza de San Felipe</strong></li>
<li class="calle">Gil Berges</li>
<li class="calle"><strong>Fuenclara</strong></li>
<li class="calle">Alfonso I</li>
<li class="calle">Santa Isabel</li>
<li class="calle">Plaza del Justicia</li>
<li class="calle">Manifestación</li>
<li class="calle">Alfonso I</li>
<li class="calle"><strong>Plaza del Pilar</strong></li>
<li class="calle">Don Jaime I</li>
<li class="calle">San Jorge</li>
<li class="calle">San Andrés</li>
<li class="calle">Eusebio Blasco</li>
<li class="calle">Coso</li>
<li class="calle">Don Jaime I</li>
<li class="calle">Estébanes</li>
<li class="calle">Ossau</li>
<li class="calle">Méndez Núñez</li>
<li class="calle">Torrenueva</li>
<li class="calle"><strong>Plaza de San Felipe</strong></li>
</ol>
<p style="margin: 0; font-size: 14px; color: #6B6252">Recorrido y horas de otros años. Los de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div></div>
</div>
</div>
` : ''}</x-si>
<x-si>${v.dia1 ? `
<div style="display: flex; flex-direction: column; gap: 48px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: center">
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 4 / 5; border-radius: 8px"><img src="../fotos/jorge-carbo-003-700.webp" srcset="../fotos/jorge-carbo-003-700.webp 700w, ../fotos/jorge-carbo-003-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="La Virgen de la Amargura entre las farolas de la calle" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%"><span class="credito">Foto: Jorge Carbó</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión de la Amargura</h2><p style="margin: 6px 0 0; font-weight: 500">Miércoles Santo, 24 de marzo de 2027</p></div>
<div class="prosa"><p style="margin: 0">A las nueve y media de la noche del Miércoles Santo se inicia desde nuestra Parroquia la segunda de nuestras salidas procesionales en la que portamos a nuestra Cotitular mariana, puesto que es la procesión que lleva su nombre, la “Procesión de María Santísima de la Amargura”. Procesión muy asentada ya en el panorama cofrade zaragozano pero que es fruto de una evolución continuada desde incluso antes de nuestra fundación.</p></div>
<a href="../procesion-de-la-amargura/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227; align-self: flex-start">Leer más sobre esta procesión</a>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">21:30, parroquia de San Felipe</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Llegada</span><br><span style="font-size: 15px; color: #6B6252">Hacia las 00:50, a la misma parroquia</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<ol style="list-style: none; margin: 0; padding: 0; columns: 2 130px; column-gap: 24px">
<li class="calle"><strong>Plaza de San Felipe</strong></li>
<li class="calle">Gil Berges</li>
<li class="calle">Fuenclara</li>
<li class="calle">Alfonso I</li>
<li class="calle">Méndez Núñez</li>
<li class="calle">Ossau</li>
<li class="calle">Estébanes</li>
<li class="calle">Don Jaime I</li>
<li class="calle">Josefa Amar y Borbón</li>
<li class="calle">Isaac Peral</li>
<li class="calle">Plaza de Santa Engracia</li>
<li class="calle">Casa Jiménez</li>
<li class="calle">Marceliano Isábal</li>
<li class="calle">Plaza del Carmen</li>
<li class="calle">Azoque</li>
<li class="calle">Plaza Salamero</li>
<li class="calle">Teniente Coronel Valenzuela</li>
<li class="calle"><strong>Plaza de San Roque</strong></li>
<li class="calle">Teniente Coronel Valenzuela</li>
<li class="calle">Coso</li>
<li class="calle">Alfonso I</li>
<li class="calle">Torrenueva</li>
<li class="calle"><strong>Plaza de San Felipe</strong></li>
</ol>
<p style="margin: 0; font-size: 14px; color: #6B6252">Recorrido y horas de otros años. Los de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div></div>
</div>
</div>
` : ''}</x-si>
<x-si>${v.dia2 ? `
<div style="display: flex; flex-direction: column; gap: 48px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: center">
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 4 / 5; border-radius: 8px"><img src="../fotos/alberto-olmo-006-700.webp" srcset="../fotos/alberto-olmo-006-700.webp 700w, ../fotos/alberto-olmo-006-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="Jesús de la Humillación y la Virgen de la Amargura juntos en el paso" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%"><span class="credito">Foto: Alberto Olmo</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión del Santo Entierro</h2><p style="margin: 6px 0 0; font-weight: 500">Viernes Santo, 26 de marzo de 2027</p></div>
<div class="prosa"><p style="margin: 0">Finalmente, en la tarde del Viernes Santo y tras la celebración en nuestra Parroquia de los Santos Oficios, la Cofradía inicia su salida procesional para su incorporación a la “Procesión del Santo Entierro” organizada por la Muy Ilustre, Antiquísima y Real Hermandad de la Preciosísima Sangre de Nuestro Señor Jesucristo y Madre de Dios de Misericordia.</p></div>
<a href="../procesion-del-santo-entierro/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227; align-self: flex-start">Leer más sobre esta procesión</a>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">Desde San Felipe, después de los Santos Oficios</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Organiza</span><br><span style="font-size: 15px; color: #6B6252">Hermandad de la Sangre de Cristo</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<p style="margin: 0; color: #6B6252">La procesión la organiza la Hermandad de la Sangre de Cristo, que fija el recorrido y el orden de las cofradías.</p>
<p style="margin: 0; font-size: 14px; color: #6B6252">La hora y el recorrido de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div></div>
</div>
</div>
` : ''}</x-si>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8">
<div style="max-width: 760px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<h2 style="font-size: 42px; line-height: 1.12">La Semana Santa, corazón del año cofrade</h2>
<div class="prosa"><p style="margin: 0">La Semana Santa es el centro y núcleo del año litúrgico y, por ende, también de todo el curso cofrade. La conmemoración de la Pasión, Muerte y Resurrección de Jesús nos sitúa en el misterio nuclear de nuestra fe y, por ello, desde los primeros tiempos del cristianismo ha contado con especiales celebraciones tanto litúrgicas, en un principio, como, posteriormente, piadosas, que han sido especialmente queridas y sentidas por el pueblo.</p>
<p style="margin: 0">Pocas palabras hacen falta para ponderar la importancia de este ciclo litúrgico: de la entrañable procesión de Ramos y la Misa de la Entrada de Jesús en Jerusalén, al fervor sacramental de la Misa «In Coena Domini» del Jueves Santo, a la sobriedad de la acción litúrgica del Viernes Santo, a la alegría final de la Resurrección que celebramos en la Vigilia Pascual y en la mañana del Domingo de Pascua.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 4px 28px"><a href="../corazon-del-ano-cofrade/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Seguir leyendo</a><a href="../agenda/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Ver la agenda</a><a href="../todo-el-ano/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">La cofradía todo el año</a></div>
</div>
</section>
`
];
