// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Semana Santa</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">Tres procesiones y muchos días de oración, del Domingo de Ramos a la Vigilia Pascual.</p>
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
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 4 / 3; border-radius: 8px"><img src="../fotos/sergio-funes-006-700.webp" srcset="../fotos/sergio-funes-006-700.webp 700w, ../fotos/sergio-funes-006-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="Tambores en la puerta de San Felipe, con Jesús de la Humillación detrás" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%"><span class="credito">Foto: Sergio Funes</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión del Vía Crucis</h2><p style="margin: 6px 0 0; font-weight: 500">Domingo de Ramos, 21 de marzo de 2027</p></div>
<p style="margin: 0; color: #6B6252">Nuestra primera salida. Con Jesús de la Humillación recorremos el camino hasta la Cruz, rezando las catorce estaciones por las calles.</p>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">19:00, parroquia de San Felipe</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Llegada</span><br><span style="font-size: 15px; color: #6B6252">Hacia las 22:20, a la misma parroquia</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<ol style="list-style: none; margin: 0; padding: 0; columns: 2 130px; column-gap: 24px">
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza de San Felipe</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Gil Berges</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Fuenclara</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Alfonso I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Santa Isabel</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Plaza del Justicia</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Manifestación</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Alfonso I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza del Pilar</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Don Jaime I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">San Jorge</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">San Andrés</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Eusebio Blasco</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Coso</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Don Jaime I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Estébanes</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Ossau</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Méndez Núñez</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Torrenueva</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza de San Felipe</li>
</ol>
<p style="margin: 0; font-size: 14px; color: #6B6252">Recorrido y horas de otros años. Los de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div>
<h3 style="font-size: 32px; line-height: 1.15; margin-top: 12px">Momentos para no perderse</h3>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">La saeta de Fuenclara</span><br><span style="font-size: 15px; color: #6B6252">Se canta al paso, recién empezada la procesión.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Las estaciones</span><br><span style="font-size: 15px; color: #6B6252">En cada una nos detenemos a rezar y a escuchar la predicación.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Plaza del Pilar</span><br><span style="font-size: 15px; color: #6B6252">El paso, delante de la Basílica.</span></li>
</ul></div>
</div>
</div>
` : ''}</x-si>
<x-si>${v.dia1 ? `
<div style="display: flex; flex-direction: column; gap: 48px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: center">
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 4 / 3; border-radius: 8px"><img src="../fotos/jorge-carbo-003-700.webp" srcset="../fotos/jorge-carbo-003-700.webp 700w, ../fotos/jorge-carbo-003-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="La Virgen de la Amargura entre las farolas de la calle" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 45%"><span class="credito">Foto: Jorge Carbó</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión de la Amargura</h2><p style="margin: 6px 0 0; font-weight: 500">Miércoles Santo, 24 de marzo de 2027</p></div>
<p style="margin: 0; color: #6B6252">La noche de María Santísima de la Amargura. Antes de salir rezamos juntos dentro de la parroquia.</p>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">21:30, parroquia de San Felipe</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Llegada</span><br><span style="font-size: 15px; color: #6B6252">Hacia las 00:50, a la misma parroquia</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<ol style="list-style: none; margin: 0; padding: 0; columns: 2 130px; column-gap: 24px">
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza de San Felipe</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Gil Berges</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Fuenclara</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Alfonso I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Méndez Núñez</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Ossau</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Estébanes</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Don Jaime I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Josefa Amar y Borbón</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Isaac Peral</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Plaza de Santa Engracia</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Casa Jiménez</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Marceliano Isábal</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Plaza del Carmen</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Azoque</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Plaza Salamero</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Teniente Coronel Valenzuela</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza de San Roque</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Teniente Coronel Valenzuela</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Coso</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Alfonso I</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; color: #6B6252">Torrenueva</li>
<li style="break-inside: avoid; padding: 7px 0; border-bottom: 1px solid #DDD2B8; font-size: 15px; font-weight: 500">Plaza de San Felipe</li>
</ol>
<p style="margin: 0; font-size: 14px; color: #6B6252">Recorrido y horas de otros años. Los de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div>
<h3 style="font-size: 32px; line-height: 1.15; margin-top: 12px">Momentos para no perderse</h3>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">El Acto de la Amargura</span><br><span style="font-size: 15px; color: #6B6252">En la plaza de San Roque, a los pies de la Mantería.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Las jotas</span><br><span style="font-size: 15px; color: #6B6252">Cada parada de oración termina con una jota.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">La salida y la entrada</span><br><span style="font-size: 15px; color: #6B6252">La Virgen, en la puerta de San Felipe.</span></li>
</ul></div>
</div>
</div>
` : ''}</x-si>
<x-si>${v.dia2 ? `
<div style="display: flex; flex-direction: column; gap: 48px">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: center">
<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: 4 / 3; border-radius: 8px"><img src="../fotos/alberto-olmo-006-700.webp" srcset="../fotos/alberto-olmo-006-700.webp 700w, ../fotos/alberto-olmo-006-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="Jesús de la Humillación y la Virgen de la Amargura juntos en el paso" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 25%"><span class="credito">Foto: Alberto Olmo</span></div>
<div style="display: flex; flex-direction: column; gap: 16px">
<div><h2 style="font-size: 42px; line-height: 1.12">Procesión del Santo Entierro</h2><p style="margin: 6px 0 0; font-weight: 500">Viernes Santo, 26 de marzo de 2027</p></div>
<p style="margin: 0; color: #6B6252">Todas las cofradías de Zaragoza acompañan al Santo Cristo de la Cama. Nosotros vamos con nuestros dos pasos, detrás de la cofradía del Ecce Homo.</p>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Salida</span><br><span style="font-size: 15px; color: #6B6252">Desde San Felipe, después de los Santos Oficios</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Organiza</span><br><span style="font-size: 15px; color: #6B6252">Hermandad de la Sangre de Cristo, desde 1617</span></li>
</ul>
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="font-size: 32px; line-height: 1.15">Recorrido</h3>
<p style="margin: 0; color: #6B6252">La procesión la organiza la Hermandad de la Sangre de Cristo, que fija el recorrido y el orden de las cofradías.</p>
<p style="margin: 0; font-size: 14px; color: #6B6252">La hora y el recorrido de 2027 están por confirmar.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><div data-picture-slot style="width: 100%; aspect-ratio: 4 / 3; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Mapa del recorrido</div>
<h3 style="font-size: 32px; line-height: 1.15; margin-top: 12px">Momentos para no perderse</h3>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Nuestros dos pasos, juntos</span><br><span style="font-size: 15px; color: #6B6252">Jesús de la Humillación y la Amargura salen el mismo día.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">El Cristo de la Cama</span><br><span style="font-size: 15px; color: #6B6252">El centro de la procesión, salvado en 1809 durante los Sitios.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">La Pasión en orden</span><br><span style="font-size: 15px; color: #6B6252">Las cofradías desfilan siguiendo el relato del Evangelio.</span></li>
</ul></div>
</div>
</div>
` : ''}</x-si>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8; border-bottom: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 32px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start"><h2 style="font-size: 42px; line-height: 1.12">Día a día</h2><p style="margin: 0; color: #6B6252">La Semana Santa no son solo las procesiones. Estos son los demás momentos en los que nos reunimos.</p><div style="display: flex; flex-wrap: wrap; gap: 4px 28px"><a href="../agenda/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Ver la agenda</a><a href="../todo-el-ano/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">La cofradía todo el año</a><a href="../obra-social/" style="font-weight: 500; padding: 10px 0; text-underline-offset: 6px; text-decoration-color: #C9A227">Obra Social</a></div></div>
<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid #C9A227">
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Domingo de Ramos</span><br><span style="font-size: 15px; color: #6B6252">Misa y bendición de ramos. Por la tarde, el Vía Crucis.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Miércoles Santo</span><br><span style="font-size: 15px; color: #6B6252">Por la noche, la Amargura.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Jueves Santo</span><br><span style="font-size: 15px; color: #6B6252">Santos Oficios y turnos de Guardia de Honor.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Viernes Santo</span><br><span style="font-size: 15px; color: #6B6252">Guardia de Honor por la mañana. Por la tarde, los Santos Oficios y el Santo Entierro.</span></li>
<li style="padding: 14px 0; border-bottom: 1px solid #DDD2B8"><span style="font-weight: 500">Sábado Santo</span><br><span style="font-size: 15px; color: #6B6252">Jornada ante el Sepulcro y, por la noche, la Vigilia Pascual.</span></li>
</ul>
</div>
</section>
`
];
