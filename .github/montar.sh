#!/bin/bash
# Lo ejecuta GitHub (montar.yml) después de cada cambio: prepara las fotos, monta la web y la guarda.
# El editor guarda la foto y la ficha por separado, con segundos de diferencia. Si llega otro cambio
# mientras se monta, se empieza de nuevo con lo último en vez de dar error.
set -e

# Fotos nuevas: las que aún no tienen su copia pequeña (nombre-700.webp). Se reducen y se les quita la ubicación.
fotos() {
  nuevas=$(find src/publico/noticias src/publico/fotos -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) ! -name '*-700.webp' ! -name '*-1500.webp' |
    while IFS= read -r f; do [ -e "${f%.*}-700.webp" ] || echo "$f"; done)
  [ -z "$nuevas" ] && return 0
  if ! command -v mogrify >/dev/null; then
    { timeout 90 sudo apt-get update -qq; timeout 120 sudo apt-get install -y -qq imagemagick >/dev/null; } || true
  fi
  if ! command -v mogrify >/dev/null; then
    echo "::warning::No se han podido reducir las fotos nuevas. Se intentará en el próximo cambio."
    return 0
  fi
  while IFS= read -r f; do
    if mogrify -auto-orient -resize '1600x1600>' -strip -quality 82 "$f" && convert "$f" -resize '700x>' -quality 78 "${f%.*}-700.webp"; then
      echo "Foto preparada: $f"
    else
      echo "::warning::No se ha podido preparar $f"
    fi
  done <<< "$nuevas"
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
