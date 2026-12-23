// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Galería</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">La cofradía, año a año.</p>
</div>
`,
(v, on, esc) => `

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 48px">
<div role="group" aria-label="Filtrar fotos" style="display: flex; flex-wrap: wrap; gap: 8px">${v.filtros.map((f) => `<button data-on="${on('click', f.elegir)}" aria-pressed="${esc(f.activo)}" style="${esc(f.estilo)}">${esc(f.texto)}</button>`).join('')}</div>
${v.grupos.map((g) => `<div style="display: flex; flex-direction: column; gap: 20px"><h2 style="font-size: 42px; line-height: 1.12; font-variant-numeric: lining-nums">${esc(g.anio)}</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(44%, 200px), 1fr)); gap: 24px 16px">
${g.fotos.map((f) => `<figure style="margin: 0"><a href="${esc(f.grande)}" target="_blank" rel="noopener" style="display: block"><img src="${esc(f.mini)}" alt="${esc(f.texto)}" loading="lazy" style="display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; object-position: 50% 30%; border-radius: 8px; background: #E9E1CF"></a><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">${esc(f.nombre)}. Foto: ${esc(f.autor)}</figcaption></figure>`).join('')}
</div></div>`).join('')}
</section>
`
];
