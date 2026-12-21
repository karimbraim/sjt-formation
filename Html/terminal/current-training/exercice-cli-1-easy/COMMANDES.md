# 1. Afficher le dossier actuel
pwd

# Aller dans le dossier personnel
cd ~

# 2. Lister le contenu, fichiers cachés compris, en format long
ls -la

# 3. Créer le chemin et le dossier de l'exercice
mkdir -p current-training/terminal/exercice-cli-1-easy

# Entrer dans le dossier de l'exercice
cd current-training/terminal/exercice-cli-1-easy
----------------------------------------------------------

# 1. Créer tous les dossiers en une commande
mkdir -p portfolio/src/{css,js,assets/images} portfolio/{docs,scripts}

# 2. Créer tous les fichiers vides en une commande
touch portfolio/index.html portfolio/src/css/{reset.css,style.css} portfolio/src/js/main.js

# 1. Créer README.md avec deux lignes
echo "# Portfolio" > portfolio/README.md
echo "Mon portfolio personnel" >> portfolio/README.md

# 2. Créer le .gitignore avec un here-document
cat << 'EOF' > portfolio/.gitignore
node_modules/
.env
.DS_Store
EOF

# 3. Créer notes-brouillon.txt avec deux lignes
echo "brouillon 1" > portfolio/docs/notes-brouillon.txt
echo "brouillon 2" >> portfolio/docs/notes-brouillon.txt

# 4. Afficher les trois fichiers en une commande
cat portfolio/README.md portfolio/.gitignore portfolio/docs/notes-brouillon.txt

# 1. Copier README.md dans docs
cp portfolio/README.md portfolio/docs/README.backup.md

# 2. Renommer les fichiers
mv portfolio/src/js/main.js portfolio/src/js/app.js
mv portfolio/docs/notes-brouillon.txt portfolio/docs/notes.txt

# 3. Créer archive et déplacer la sauvegarde
mkdir -p portfolio/archive
mv portfolio/docs/README.backup.md portfolio/archive/

# 4. Créer trois fichiers temporaires
touch portfolio/temp-{1,2,3}.tmp

# Afficher les fichiers avec un glob
ls portfolio/*.tmp

# Supprimer les fichiers avec le même glob
rm portfolio/*.tmp


# Entrer dans portfolio
cd portfolio

# 1. Trouver tous les fichiers CSS
find . -type f -name "*.css"

# 2. Trouver les dossiers vides
find . -type d -empty

# 3. Compter le nombre de fichiers
find . -type f | wc -l

# 4. Trouver le mot brouillon et son numéro de ligne
grep -rn "brouillon" .

# 1. Créer le script hello.sh
cat << 'EOF' > scripts/hello.sh
#!/usr/bin/env bash
set -euo pipefail

printf "Bonjour depuis %s\n" "$(basename "$PWD")"
printf "Nombre de fichiers : %s\n" "$(find . -type f | wc -l)"
EOF

# 2. Rendre le script exécutable
chmod +x scripts/hello.sh

# Lancer le script depuis portfolio
./scripts/hello.sh

# 3. Vérifier le script sur https://www.shellcheck.net/

# 4. Afficher toute l'arborescence finale
find . | sort