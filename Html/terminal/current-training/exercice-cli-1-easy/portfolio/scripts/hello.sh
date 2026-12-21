#!/usr/bin/env bash
set -euo pipefail

printf "Bonjour depuis %s\n" "$(basename "$PWD")"
printf "Nombre de fichiers : %s\n" "$(find . -type f | wc -l)"
