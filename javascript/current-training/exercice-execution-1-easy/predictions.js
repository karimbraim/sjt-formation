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


// Extrait 1
// Je pense que ça affiche A, C, B, puis D.
// La fonction sayB est définie avant C, mais elle ne se lance qu'à sayB().

// Extrait 2
// Je pense que ça affiche calcul, function, puis 10.
// first garde la fonction sans la lancer. second la lance : elle affiche calcul
// et renvoie 10. Ensuite typeof first indique que first contient une fonction.

// Extrait 3
// Je pense que ça affiche triple, triple, add, puis 9.
// JavaScript calcule d'abord les deux appels à triple, puis lance add avec 3 et 6.

// Extrait 4
// Je pense que ça affiche : lecture de lune, trop court, lecture de soleil, puis soleil.
// lune est trop court. soleil convient, donc return arrête la fonction avant étoile.
// Le console.log final affiche la valeur renvoyée : soleil.

// Extrait 5
// Je pense que ça affiche début, x, y, puis fin.
// start est une déclaration de fonction, donc on peut l'appeler avant sa ligne.
// forEach affiche ensuite chaque lettre, une par une.