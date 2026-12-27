const numbers = [4, 7, 2];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}

console.log(total);

// EXERCICE 1 Boucle for et tableau

// Départ : total = 0
// Tour 1 : i = 0, numbers[i] = 4, total = 4
// Tour 2 : i = 1, numbers[i] = 7, total = 11
// Tour 3 : i = 2, numbers[i] = 2, total = 13
// Résultat final : 13

// Extrait 2 : combien de tours ?
let value = 20;
let steps = 0;
while (value > 1) {
  value = Math.floor(value / 2);
  steps++;
}
console.log(steps);

// EXERCICE 2 : Boucle while et condition

// Méthode utilisée :
// On initialise value à 20 et steps à 0.
// On utilise une boucle while qui continue tant que value > 1.
// À chaque tour, on divise value par 2.
// Math.floor() arrondit le résultat à l'entier inférieur.
// steps++ augmente le compteur de 1 à chaque tour.

// Déroulement :
// Départ : value = 20, steps = 0
// Tour 1 : value = 10, steps = 1
// Tour 2 : value = 5, steps = 2
// Tour 3 : value = 2, steps = 3
// Tour 4 : value = 1, steps = 4

// La boucle s'arrête car 1 > 1 est faux.

// Résultat final : value = 1, steps = 4.


// Extrait 3 : quelles paires, et dans quel ordre ?
const letters = ['a', 'b', 'c'];
for (let i = 0; i < letters.length; i++) {
  for (let j = i + 1; j < letters.length; j++) {
    console.log(letters[i] + letters[j]);
  }
}

// EXERCICE 3 : Boucles imbriquées

// Méthode utilisée :
// On utilise deux boucles for imbriquées.
// La boucle extérieure utilise i.
// La boucle intérieure utilise j.
// j commence à i + 1 pour éviter les doublons
// et les comparaisons d'un élément avec lui-même.
// La boucle intérieure termine son parcours avant
// que la boucle extérieure passe à l'index suivant.

// Déroulement :
// Départ : i = 0

// Tour 1 : i = 0, j = 1 → ab
// Tour 2 : i = 0, j = 2 → ac

// La boucle intérieure s'arrête car j = 3.

// La boucle extérieure passe à i = 1.
// j recommence à i + 1, donc j = 2.

// Tour 3 : i = 1, j = 2 → bc

// Résultat final :
// ab
// ac
// bc

// Nombre total d'affichages : 3.


// Extrait 4 : que contient counts après chaque tour ?
const counts = {};
for (const color of ['rouge', 'bleu', 'rouge']) {
  counts[color] = (counts[color] ?? 0) + 1;
}
console.log(counts);


// EXERCICE 4 : Comptage des couleurs avec un objet

// Méthode utilisée :
// On crée un tableau contenant plusieurs couleurs.
// On initialise un objet vide appelé counts.
// On utilise une boucle for...of pour parcourir les couleurs.
// À chaque tour, on vérifie si la couleur existe déjà
// dans l'objet counts.
// Si elle existe, on récupère sa valeur et on ajoute 1.
// Si elle n'existe pas, l'opérateur ?? utilise 0,
// puis on ajoute 1.

// Déroulement :

// Départ : counts = {}

// Tour 1 : color = "rouge"
// rouge n'existe pas encore.
// counts = { rouge: 1 }

// Tour 2 : color = "bleu"
// bleu n'existe pas encore.
// counts = { rouge: 1, bleu: 1 }

// Tour 3 : color = "rouge"
// rouge existe déjà avec la valeur 1.
// On ajoute 1 à sa valeur.
// counts = { rouge: 2, bleu: 1 }

// Résultat final :
// {
//   rouge: 2,
//   bleu: 1
// }

// Nombre total de couleurs comptabilisées : 3.