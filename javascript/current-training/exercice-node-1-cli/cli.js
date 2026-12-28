
import { readFile } from 'node:fs/promises';

// ======================================================
// FONCTION 1 : parseArgs
// ======================================================

// OBJECTIF :
// Récupérer le nom du fichier et détecter l'option --uppercase.
//
// EXEMPLE :
// ['data.txt', '--uppercase']
// Résultat : { filePath: 'data.txt', uppercase: true }
//
// PSEUDO-CODE :
// Vérifier si --uppercase est présent.
// Récupérer l'argument qui correspond au fichier.
// Retourner un objet avec les deux informations.

const parseArgs = (args) => {
  const uppercase = args.includes('--uppercase');
  const filePath = args.find((arg) => arg !== '--uppercase');

  return {
    filePath,
    uppercase
  };
};


// ======================================================
// FONCTION 2 : formatContent
// ======================================================

// OBJECTIF :
// Formater le contenu du fichier selon les options.
//
// EXEMPLE :
// 'bonjour' avec uppercase = true → 'BONJOUR'
// 'bonjour' avec uppercase = false → 'bonjour'
//
// PSEUDO-CODE :
// Vérifier si uppercase est activé.
// Si oui, convertir le contenu en majuscules.
// Sinon, retourner le contenu original.

const formatContent = (content, options) => {
  if (options.uppercase) {
    return content.toUpperCase();
  }

  return content;
};


// ======================================================
// FONCTION 3 : main
// ======================================================

// OBJECTIF :
// Organiser l'exécution du programme.
//
// PSEUDO-CODE :
// Récupérer les arguments du terminal.
// Les analyser avec parseArgs.
// Vérifier si un fichier a été indiqué.
// Lire le fichier avec readFile.
// Formater son contenu.
// Afficher le résultat.
// Gérer les erreurs avec try...catch.

const main = async () => {
  const args = process.argv.slice(2);
  const options = parseArgs(args);

  if (!options.filePath) {
    console.error('Usage : node cli.js <fichier> [--uppercase]');
    process.exitCode = 1;
    return;
  }

  try {
    const content = await readFile(options.filePath, 'utf8');
    const result = formatContent(content, options);

    console.log(result);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error(`Fichier introuvable : ${options.filePath}`);
    } else {
      console.error(error.message);
    }

    process.exitCode = 1;
  }
};


// ======================================================
// LANCEMENT DU PROGRAMME
// ======================================================

main();
