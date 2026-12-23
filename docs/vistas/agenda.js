// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Agenda</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">Cultos, procesiones y actos abiertos a todos. Toca un día para ver qué hay.</p>
</div>
`,
(v, on, esc) => `

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(32px, 5cqw, 56px) 24px clamp(56px, 7cqw, 88px); display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 32px">
<div role="group" aria-label="Filtrar por tipo" style="display: flex; flex-wrap: wrap; gap: 8px">
${v.filtros.map((f) => `<button data-on="${on('click', f.elegir)}" aria-pressed="${esc(f.activo)}" style="${esc(f.estilo)}"><span aria-hidden="true" style="${esc(f.muestra)}"></span>${esc(f.texto)}</button>`).join('')}
</div>
<div role="group" aria-label="Vista" style="display: flex; border: 1px solid #8A7440; border-radius: 4px; overflow: hidden">
${v.vistas.map((v) => `<button data-on="${on('click', v.elegir)}" aria-pressed="${esc(v.activo)}" style="${esc(v.estilo)}">${esc(v.texto)}</button>`).join('')}
</div>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 40px 64px; align-items: start">
<x-si>${v.enMes ? `
<div style="background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 8px; padding: clamp(14px, 2.4cqw, 28px)">
<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px">
<button data-on="${on('click', v.anterior)}"${v.esPrimero ? ' disabled' : ''} aria-label="Mes anterior" style="width: 44px; height: 44px; background: none; border: 0; cursor: pointer; opacity: ${esc(v.opAnterior)}"><svg aria-hidden="true" width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#7A6536" stroke-width="1.5"><path d="M10 2L2 10l8 8"></path></svg></button>
<h2 aria-live="polite" style="font-size: 32px; line-height: 1.15; font-variant-numeric: lining-nums">${esc(v.tituloMes)}</h2>
<button data-on="${on('click', v.siguiente)}"${v.esUltimo ? ' disabled' : ''} aria-label="Mes siguiente" style="width: 44px; height: 44px; background: none; border: 0; cursor: pointer; opacity: ${esc(v.opSiguiente)}"><svg aria-hidden="true" width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="#7A6536" stroke-width="1.5"><path d="M2 2l8 8-8 8"></path></svg></button>
</div>
<div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; text-align: center">
${v.semana.map((s) => `<span style="font-size: 13px; color: #6B6252; padding: 6px 0">${esc(s)}</span>`).join('')}
${v.celdas.map((c) => `<button data-on="${on('click', c.elegir)}"${c.vacia ? ' disabled' : ''} aria-label="${esc(c.voz)}" aria-pressed="${esc(c.elegida)}" style="${esc(c.estilo)}">${esc(c.n)}</button>`).join('')}
</div>
</div>
` : ''}</x-si>

<div style="display: flex; flex-direction: column; gap: 28px; min-width: 0">
${v.grupos.map((g) => `
<div>
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 20px; padding-bottom: 10px; border-bottom: 1px solid #C9A227">
<h2 style="font-size: 32px; line-height: 1.15; font-variant-numeric: lining-nums">${esc(g.titulo)}</h2>
<x-si>${g.esDia ? `<button data-on="${on('click', v.verMes)}" style="min-height: 44px; padding: 0; background: none; border: 0; font: 500 14px Montserrat, Arial, sans-serif; color: #111111; text-decoration: underline; text-decoration-color: #C9A227; text-underline-offset: 6px; cursor: pointer">Ver todo el mes</button>` : ''}</x-si>
</div>
${g.actos.map((a) => `
<div style="display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 14px 0; border-bottom: 1px solid #DDD2B8">
<div style="text-align: center; line-height: 1.15"><div style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 34px; line-height: 1; font-variant-numeric: lining-nums">${esc(a.dia)}</div><div style="font-size: 13px; color: #6B6252">${esc(a.semana)}</div></div>
<div><div style="font-weight: 500; line-height: 1.4">${esc(a.titulo)}</div><div style="font-size: 14px; color: #6B6252; line-height: 1.5">${esc(a.hora)}</div><div style="font-size: 14px; color: #6B6252; line-height: 1.5">${esc(a.lugar)}</div></div>
<button data-on="${on('click', a.bajar)}" aria-label="${esc(a.voz)}" style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; background: #FFFFFF; border: 1px solid #DDD2B8; border-radius: 4px; cursor: pointer"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" stroke="#7A6536" stroke-width="1.5"><path d="M7 0v14M0 7h14"></path></svg></button>
</div>
`).join('')}
</div>
`).join('')}
<x-si>${v.sinActos ? `<p style="margin: 0; color: #6B6252">No hay actos de este tipo en el mes elegido.</p>` : ''}</x-si>
<x-si>${v.hayActos ? `<button data-on="${on('click', v.bajarTodos)}" style="align-self: flex-start; min-height: 48px; padding: 0 22px; background: #C9A227; color: #111111; border: 0; border-radius: 4px; font: 500 15px Montserrat, Arial, sans-serif; cursor: pointer">+ Añadir todos a mi calendario</button>` : ''}</x-si>
</div>
</div>
</section>

<section style="background: #FAF8F5; border-top: 1px solid #DDD2B8">
<div style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 6cqw, 72px) 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px">
<div style="max-width: 36em"><h2 style="font-size: 36px; line-height: 1.15">¿Eres hermano?</h2><p style="margin: 8px 0 0; color: #6B6252">El calendario de tu sección y las convocatorias internas están en Mi Cofradía.</p></div>
<a href="../mi-cofradia/" style="color: #111111; background: #C9A227; text-decoration: none; font-weight: 500; padding: 13px 24px; border-radius: 4px">Entrar en Mi Cofradía</a>
</div>
</section>
`
];
