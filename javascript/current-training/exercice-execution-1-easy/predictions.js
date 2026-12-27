// // Extrait 1
console.log('A');
const sayB = () => console.log('B');
console.log('C');
sayB();
console.log('D');

// Extrait 2
const getDiscount = () => {
  console.log('calcul');
  return 10;
};
const first = getDiscount;
const second = getDiscount();

console.log(typeof first);
console.log(second);

// Extrait 3
const add = (a, b) => {
  console.log('add');
  return a + b;
};
const triple = (n) => {
  console.log('triple');
  return n * 3;
};
console.log(add(triple(1), triple(2)));

// Extrait 4
const findFirstLong = (words) => {
  for (const word of words) {
    console.log('lecture de', word);
    if (word.length > 4) return word;
    console.log('trop court');
  }
  console.log('aucun mot long');
};
console.log(findFirstLong(['lune', 'soleil', 'étoile']));

// Extrait 5
start();
['x', 'y'].forEach((letter) => {
  console.log(letter);
});
console.log('fin');

function start() {
  console.log('début');
}


// EXERCICE 1 : Prédiction de l'ordre d'affichage
//
// Ma prédiction :
// A
// C
// B
// D
//
// Explication :
// JavaScript exécute les instructions dans l'ordre.
// La fonction sayB est d'abord déclarée, mais elle n'est pas exécutée.
// Elle est appelée seulement lorsqu'on écrit sayB().
// Son message B apparaît donc après C et avant D.


// EXERCICE 2 : Référence de fonction et appel
//
// Ma prédiction :
// calcul
// function
// 10
//
// Explication :
// getDiscount sans parenthèses correspond à une référence vers la fonction.
// La variable first contient donc la fonction elle-même.
// getDiscount() avec des parenthèses exécute immédiatement la fonction.
// Le message calcul s'affiche une seule fois.
// La fonction retourne ensuite 10, qui est stocké dans second.
// typeof first renvoie "function".


// EXERCICE 3 : Appels de fonctions imbriqués
//
// Ma prédiction :
// triple
// triple
// add
// 9
//
// Explication :
// JavaScript doit calculer les arguments de add avant d'exécuter add.
// Il commence donc par triple(1), qui affiche triple et retourne 3.
// Ensuite, il exécute triple(2), qui affiche triple et retourne 6.
// Une fois les deux résultats obtenus, add est appelée.
// Elle affiche add puis additionne 3 et 6.
// Le résultat final est 9.


// EXERCICE 4 : Boucle for...of et return
//
// Ma prédiction :
// lecture de lune
// trop court
// lecture de soleil
// soleil
//
// Explication :
// La fonction parcourt le tableau mot par mot.
// Elle commence par lune et affiche "lecture de lune".
// Comme lune contient 4 caractères, la condition word.length > 4 est fausse.
// JavaScript affiche donc "trop court".
// Ensuite, il passe à soleil et affiche "lecture de soleil".
// soleil contient plus de 4 caractères.
// La condition devient vraie et return word arrête immédiatement la fonction.
// La fonction renvoie "soleil", qui est ensuite affiché par le console.log extérieur.
// Les mots suivants ne sont donc pas parcourus.


// EXERCICE 5 : Hoisting et forEach
//
// Ma prédiction :
// début
// x
// y
// fin
//
// Explication :
// La fonction start est déclarée avec le mot-clé function.
// JavaScript connaît cette déclaration avant l'exécution des instructions.
// On peut donc appeler start() avant sa déclaration dans le fichier.
// L'appel affiche "début".
// Ensuite, forEach parcourt le tableau et exécute la fonction fléchée
// pour chaque élément : d'abord x, puis y.
// Enfin, le dernier console.log affiche "fin".