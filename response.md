# Afficher la configuration Git et son origine
git config --list --show-origin

# Vérifier le nom et l'e-mail
git config user.name
git config user.email

# Configurer Git
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global alias.lg "log --oneline --graph --decorate"

# Créer le dossier du projet
mkdir -p ~/current-training/git/exercice-git-1-easy/recettes

# Entrer dans le dossier
cd ~/current-training/git/exercice-git-1-easy/recettes

# Initialiser le dépôt
git init

# Vérifier le dossier Git
ls -la

# Lire HEAD
cat .git/HEAD


# 1. Créer index.html
git status

cat << 'EOF' > index.html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mes recettes</title>
</head>
<body>
    <h1>Mes recettes</h1>
</body>
</html>
EOF

git status
git status --short

# 2. Ajouter et commiter
git status
git add index.html
git status
git commit -m "feat: add home page"
git status

# 3. Créer le CSS
git status
mkdir -p css
git status

git status
cat << 'EOF' > css/style.css
body {
    font-family: Arial, sans-serif;
    line-height: 1.5;
}
EOF
git status

# Relier le CSS à index.html
git status
sed -i '' 's|</head>|    <link rel="stylesheet" href="css/style.css">\n</head>|' index.html
git status

# Faire un seul commit pour les deux modifications
git status
git add index.html css/style.css
git status
git commit -m "style: add base stylesheet"
git status

# 4. Créer les recettes
git status
mkdir -p recipes
git status

git status
cat << 'EOF' > recipes/crepes.html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Crêpes</title>
</head>
<body>
    <h1>Recette des crêpes</h1>
</body>
</html>
EOF
git status

git status
git add recipes/crepes.html
git status
git commit -m "feat: add crepes recipe"
git status

# Créer la deuxième recette
git status
cat << 'EOF' > recipes/tarte-pommes.html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Tarte aux pommes</title>
</head>
<body>
    <h1>Recette de la tarte aux pommes</h1>
</body>
</html>
EOF
git status

git status
git add recipes/tarte-pommes.html
git status
git commit -m "feat: add apple pie recipe"
git status


# 1. Créer les éléments à ignorer
git status

echo "API_KEY=123456" > .env
mkdir -p node_modules
touch node_modules/test.txt debug.log

git status
git status --short

# 2. Créer le .gitignore
git status

cat << 'EOF' > .gitignore
.env
node_modules/
debug.log
.DS_Store
EOF

git status
git status --short

# 3. Vérifier que .env est ignoré
git check-ignore -v .env

# 4. Commiter le .gitignore
git status
git add .gitignore
git status
git commit -m "chore: ignore env, dependencies and logs"
git status

# 1. Créer README.md
git status

cat << 'EOF' > README.md
# Mes recettes

Un petit site pour partager mes recettes préférées.
EOF

git status

# Ajouter et commiter
git status
git add README.md
git status
git commit -m "docs: add readme"
git status

# Corriger le message du dernier commit
git status
git commit --amend -m "docs: add README with project description"
git status

# 2. Ajouter une ligne absurde
git status
echo "Les éléphants cuisinent des crêpes." >> index.html
git status

# Annuler la modification
git status
git restore index.html
git status

# 3. Modifier le CSS
git status
echo "    margin: 0;" >> css/style.css
git status

# Ajouter à l'index
git status
git add css/style.css
git status

# Retirer de l'index sans perdre la modification
git status
git restore --staged css/style.css
git status

# Commiter normalement
git status
git add css/style.css
git status
git commit -m "style: increase line height"
git status

# 1. Compter les commits
git rev-list --count HEAD

# 2. Historique sur une ligne par commit
git log --oneline

# Historique avec les fichiers modifiés
git log --stat

# 3. Fichiers modifiés par l'avant-dernier commit
git diff-tree --no-commit-id --name-only -r HEAD~1

# 4. Contenu de index.html dans le premier commit
git show HEAD~6:index.html

# 5. Différences entre premier et dernier commit
git diff HEAD~6 HEAD -- index.html

# 6. Auteur de chaque ligne de style.css
git blame css/style.css

# Afficher ton alias
git lg

# 1. Vérifier si une clé SSH existe déjà
ls -la ~/.ssh

# Tester la connexion SSH à GitHub
ssh -T git@github.com

# Si aucune clé SSH n'existe, en générer une :
ssh-keygen -t ed25519 -C "ton-email@example.com"

# Afficher la clé publique à ajouter sur GitHub
cat ~/.ssh/id_ed25519.pub

# Retester la connexion après ajout de la clé publique
ssh -T git@github.com

# 2. Créer manuellement sur GitHub un dépôt vide nommé recettes
# Sans README, sans .gitignore et sans licence.

# 3. Ajouter le dépôt distant
git status
git remote add origin git@github.com:TON-PSEUDO/recettes.git
git status

# Vérifier le dépôt distant
git remote -v

# Envoyer la branche main
git status
git push -u origin main
git status

# 4. Créer un tag annoté
git status
git tag -a v0.1.0 -m "Version 0.1.0"
git status

# Envoyer le tag sur GitHub
git push origin v0.1.0

# Vérifier le tag
git tag

# 5. Vérifier les commits
git lg

# Vérifier que les fichiers sensibles sont ignorés
git check-ignore -v .env
git check-ignore -v node_modules/test.txt