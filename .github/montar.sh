#!/bin/bash
# Lo ejecuta GitHub (montar.yml) después de cada cambio: prepara las fotos, monta la web y la guarda.
# El editor guarda la foto y la ficha por separado, con segundos de diferencia. Si llega otro cambio
# mientras se monta, se empieza de nuevo con lo último en vez de dar error.
set -e

fotos() {
  nuevas=$(find src/publico/noticias src/publico/fotos -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) ! -name '*-700.webp' ! -name '*-1500.webp')
  [ -z "$nuevas" ] && return 0
  command -v mogrify >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq imagemagick >/dev/null; }
  # Solo las que son grandes o llevan datos ocultos: así no se recomprimen cada vez
  echo "$nuevas" | while IFS= read -r f; do
    if [ "$(identify -format '%[fx:max(w,h)>1600]' "$f[0]")" = 1 ] || [ -n "$(identify -format '%[EXIF:*]' "$f[0]")" ]; then
      mogrify -auto-orient -resize '1600x1600>' -strip -quality 82 "$f" || echo "::warning::No se ha podido reducir $f"
    fi
    # Copia pequeña para la galería. Si falla, la web usa la grande
    [ -e "${f%.*}-700.webp" ] || convert "$f" -resize '700x>' -quality 78 "${f%.*}-700.webp" || true
  done
}

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for intento in 1 2 3 4 5 6; do
  git fetch -q origin main
  git reset -q --hard origin/main
  fotos
  node construir.mjs
  git add docs src/publico
  if git diff --cached --quiet; then echo "Nada nuevo"; exit 0; fi
  git commit -q -m "Web montada automáticamente"
  if git push -q origin HEAD:main; then echo "Guardada"; exit 0; fi
  echo "Ha llegado otro cambio: se monta otra vez"
  sleep $((intento * 2))
done
echo "::error::No se ha podido guardar la web después de varios intentos"
exit 1
