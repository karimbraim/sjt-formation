#!/usr/bin/env bash
set -euo pipefail

# Vérifier qu'au moins une URL est fournie
if [[ $# -eq 0 ]]; then
  echo "Usage : $0 <url>..." >&2
  exit 2
fi

# Code de sortie initial
exit_code=0

# Parcourir toutes les URL reçues
for url in "$@"; do

  # Envoyer la requête et récupérer les informations
  if result=$(curl -s -L -o /dev/null --max-time 10 \
    -w '%{http_code} | type=%{content_type} | temps=%{time_total}s | redirections=%{num_redirects} | URL=%{url_effective}' \
    -- "$url"); then

    echo "$result"

    # Récupérer le code HTTP
    read -r code reste <<< "$result"

    # Vérifier si le serveur renvoie une erreur
    if [[ "$code" -ge 400 ]]; then
      exit_code=1
    fi

  else
    # Si l'URL est inaccessible
    echo "injoignable : $url"
    exit_code=1
  fi

done

# Terminer avec le code correspondant
exit "$exit_code"