
const check = (label, actual, expected) => {
  const isOk = JSON.stringify(actual) === JSON.stringify(expected);
  const details = isOk
    ? ''
    : ` → reçu ${JSON.stringify(actual)}, attendu ${JSON.stringify(expected)}`;

  console.log(`${isOk ? '✅' : '❌'} ${label}${details}`);
};


// ======================================================
// FONCTION 1 : reverseString
// ======================================================

// 1. REFORMULATION :
// Inverser l'ordre des caractères d'une chaîne.
//
// 2. EXEMPLES :
// 'bonjour' → 'ruojnob'
// 'chat' → 'tahc'
// '' → ''
//
// 3. PSEUDO-CODE :
// Créer une chaîne vide.
// Parcourir le texte de la fin vers le début.
// Ajouter chaque caractère au résultat.
// Retourner le résultat.
//
// 4. CODE :

const reverseString = (text) => {
  let result = '';

  for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
  }

  return result;
};

// 5. COMPLEXITÉ :
// Temps : O(n), chaque caractère est parcouru une fois.
// Mémoire : O(n), une nouvelle chaîne est créée.


// ======================================================
// FONCTION 2 : normalizeText
// ======================================================

// 1. REFORMULATION :
// Nettoyer un texte pour faciliter sa comparaison.
// Supprimer les accents, espaces et ponctuations.
//
// 2. EXEMPLES :
// 'Radar' → 'radar'
// 'Été !' → 'ete'
// 'Bonjour, toi.' → 'bonjourtoi'
//
// 3. PSEUDO-CODE :
// Convertir en minuscules.
// Décomposer les caractères accentués.
// Supprimer les accents.
// Garder uniquement les lettres et les chiffres.
// Retourner le résultat.
//
// 4. CODE :

const normalizeText = (text) => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
};

// 5. COMPLEXITÉ :
// Temps : O(n), le traitement dépend de la longueur du texte.
// Mémoire : O(n), une nouvelle chaîne est créée.


// ======================================================
// FONCTION 3 : isPalindrome
// ======================================================

// 1. REFORMULATION :
// Vérifier si un texte se lit de la même façon dans les deux sens.
//
// 2. EXEMPLES :
// 'Radar' → true
// 'Bonjour' → false
// 'Ésope reste ici et se repose' → true
//
// 3. PSEUDO-CODE :
// Nettoyer le texte avec normalizeText.
// Placer un pointeur au début et un à la fin.
// Comparer les caractères.
// Si les caractères sont différents, retourner false.
// Rapprocher les deux pointeurs.
// Si toutes les comparaisons sont identiques, retourner true.
//
// 4. CODE :

const isPalindrome = (text) => {
  const cleanText = normalizeText(text);

  let left = 0;
  let right = cleanText.length - 1;

  while (left < right) {
    if (cleanText[left] !== cleanText[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
};

// 5. COMPLEXITÉ :
// Temps : O(n), au maximum la moitié des caractères est comparée.
// Mémoire : O(n), le texte nettoyé est stocké.


// ======================================================
// FONCTION 4 : countVowels
// ======================================================

// 1. REFORMULATION :
// Compter les voyelles présentes dans un texte,
// accents compris.
//
// 2. EXEMPLES :
// 'bonjour' → 3
// 'rythme' → 2
// 'Élève' → 3
//
// 3. PSEUDO-CODE :
// Nettoyer les accents et convertir en minuscules.
// Initialiser un compteur à 0.
// Parcourir chaque caractère.
// Si c'est une voyelle, augmenter le compteur.
// Retourner le compteur.
//
// 4. CODE :

const countVowels = (text) => {
  const cleanText = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  let count = 0;
  const vowels = 'aeiouy';

  for (const letter of cleanText) {
    if (vowels.includes(letter)) {
      count++;
    }
  }

  return count;
};

// 5. COMPLEXITÉ :
// Temps : O(n), chaque caractère est vérifié une fois.
// Mémoire : O(n), une chaîne nettoyée est créée.


// ======================================================
// FONCTION 5 : removeDuplicatesNaive
// ======================================================

// 1. REFORMULATION :
// Créer un nouveau tableau sans doublons,
// en conservant l'ordre de première apparition.
//
// 2. EXEMPLES :
// [3, 1, 3, 2, 1] → [3, 1, 2]
// [5, 5, 5] → [5]
// [] → []
//
// 3. PSEUDO-CODE :
// Créer un tableau vide.
// Parcourir le tableau reçu.
// Vérifier avec includes si l'élément existe déjà.
// S'il n'existe pas, l'ajouter.
// Retourner le nouveau tableau.
//
// 4. CODE :

const removeDuplicatesNaive = (items) => {
  const result = [];

  for (const item of items) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }

  return result;
};

// 5. COMPLEXITÉ :
// Temps : O(n²), includes peut parcourir le résultat à chaque tour.
// Mémoire : O(n), un nouveau tableau est créé.


// ======================================================
// FONCTION 6 : removeDuplicates
// ======================================================

// 1. REFORMULATION :
// Supprimer les doublons en utilisant un Set.
//
// 2. EXEMPLES :
// [3, 1, 3, 2, 1] → [3, 1, 2]
// [8, 8, 4] → [8, 4]
// [] → []
//
// 3. PSEUDO-CODE :
// Créer un Set à partir du tableau.
// Transformer le Set en nouveau tableau.
// Retourner le nouveau tableau.
//
// 4. CODE :

const removeDuplicates = (items) => {
  return [...new Set(items)];
};

// 5. COMPLEXITÉ :
// Temps : O(n) en moyenne, les ajouts dans un Set sont constants.
// Mémoire : O(n), le Set et le nouveau tableau stockent les éléments.


// ======================================================
// FONCTION 7 : isPrime
// ======================================================

// 1. REFORMULATION :
// Vérifier si un nombre entier est premier.
// Un nombre premier est supérieur ou égal à 2
// et divisible uniquement par 1 et par lui-même.
//
// 2. EXEMPLES :
// 2 → true
// 97 → true
// 1 → false
// -7 → false
// 1.5 → false
//
// 3. PSEUDO-CODE :
// Si le nombre est inférieur à 2 ou n'est pas entier,
// retourner false.
// Tester les diviseurs de 2 jusqu'à la racine carrée.
// Si un diviseur fonctionne, retourner false.
// Sinon, retourner true.
//
// 4. CODE :

const isPrime = (n) => {
  if (!Number.isInteger(n) || n < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
};

// 5. COMPLEXITÉ :
// Temps : O(√n), on teste les diviseurs jusqu'à la racine carrée.
// Mémoire : O(1), seules quelques variables sont utilisées.


// ======================================================
// FONCTION 8 : getStats
// ======================================================

// 1. REFORMULATION :
// Calculer le minimum, le maximum et la moyenne
// d'un tableau en un seul parcours.
//
// 2. EXEMPLES :
// [4, -2, 10] → { min: -2, max: 10, average: 4 }
// [-5, -1] → { min: -5, max: -1, average: -3 }
// [] → null
//
// 3. PSEUDO-CODE :
// Si le tableau est vide, retourner null.
// Initialiser min et max avec le premier élément.
// Initialiser la somme à 0.
// Parcourir le tableau une seule fois.
// Mettre à jour min et max.
// Ajouter chaque nombre à la somme.
// Calculer la moyenne.
// Retourner un objet avec les trois résultats.
//
// 4. CODE :

const getStats = (numbers) => {
  if (numbers.length === 0) {
    return null;
  }

  let min = numbers[0];
  let max = numbers[0];
  let sum = 0;

  for (const number of numbers) {
    if (number < min) {
      min = number;
    }

    if (number > max) {
      max = number;
    }

    sum += number;
  }

  return {
    min,
    max,
    average: sum / numbers.length
  };
};

// 5. COMPLEXITÉ :
// Temps : O(n), le tableau est parcouru une seule fois.
// Mémoire : O(1), seules quelques variables sont utilisées.


// ======================================================
// TESTS
// ======================================================

// Tests reverseString
check('reverseString simple', reverseString('bonjour'), 'ruojnob');
check('reverseString vide', reverseString(''), '');
check('reverseString un caractère', reverseString('a'), 'a');

// Tests isPalindrome
check('isPalindrome radar', isPalindrome('Radar'), true);
check('isPalindrome accents', isPalindrome('Ésope reste ici et se repose'), true);
check('isPalindrome bonjour', isPalindrome('Bonjour'), false);

// Tests countVowels
check('countVowels Élève', countVowels('Élève'), 3);
check('countVowels rythme', countVowels('rythme'), 2);
check('countVowels vide', countVowels(''), 0);

// Tests removeDuplicatesNaive
check('removeDuplicatesNaive simple', removeDuplicatesNaive([3, 1, 3, 2, 1]), [3, 1, 2]);
check('removeDuplicatesNaive identiques', removeDuplicatesNaive([5, 5, 5]), [5]);
check('removeDuplicatesNaive vide', removeDuplicatesNaive([]), []);

// Tests removeDuplicates
check('removeDuplicates simple', removeDuplicates([3, 1, 3, 2, 1]), [3, 1, 2]);
check('removeDuplicates identiques', removeDuplicates([8, 8, 4]), [8, 4]);
check('removeDuplicates vide', removeDuplicates([]), []);

// Tests isPrime
check('isPrime 2', isPrime(2), true);
check('isPrime 97', isPrime(97), true);
check('isPrime 1', isPrime(1), false);
check('isPrime négatif', isPrime(-7), false);
check('isPrime décimal', isPrime(1.5), false);

// Tests getStats
check('getStats simple', getStats([4, -2, 10]), {
  min: -2,
  max: 10,
  average: 4
});

check('getStats négatifs', getStats([-5, -1]), {
  min: -5,
  max: -1,
  average: -3
});

check('getStats vide', getStats([]), null);
