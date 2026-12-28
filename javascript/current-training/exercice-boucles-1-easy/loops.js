function countAbove(numbers, threshold) {
  let count = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > threshold) {
      count++;
    }
  }

  return count;
}

console.log(countAbove([2, 8, 12, 4], 5)); // 2
console.log(countAbove([1, 2, 3], 10)); // 0

// - count = 0 initialise le compteur.
// - for parcourt le tableau.
// - if vérifie si le nombre est supérieur au seuil.
// - count++ ajoute 1 si la condition est vraie.
// - return count renvoie le résultat.


function pickEverySecond(items) {
  const result = [];

  for (let i = 0; i < items.length; i += 2) {
    result.push(items[i]);
  }

  return result;
}

console.log(pickEverySecond(['a', 'b', 'c', 'd', 'e']));
// ['a', 'c', 'e']

console.log(pickEverySecond([10, 20, 30, 40]));
// [10, 30]

// - result = [] crée un nouveau tableau vide.
// - i += 2 avance de deux positions.
// - push() ajoute l'élément dans le nouveau tableau.
// - return renvoie le tableau final.

function getLastItems(items, count) {
  const result = [];

  const start = Math.max(0, items.length - count);

  for (let i = start; i < items.length; i++) {
    if (count > 0) {
      result.push(items[i]);
    }
  }

  return result;
}

console.log(getLastItems([1, 2, 3, 4, 5], 2));
// [4, 5]

console.log(getLastItems([1, 2, 3], 10));
// [1, 2, 3]


// - start calcule l'index de départ.
// - Math.max(0, ...) évite de commencer à un index négatif.
// - La boucle parcourt les éléments jusqu'à la fin.
// - push() ajoute les éléments au résultat.


function isSorted(numbers) {
  for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i + 1]) {
      return false;
    }
  }

  return true;
}

console.log(isSorted([1, 2, 3, 4])); // true
console.log(isSorted([1, 4, 2, 5])); // false

// - On compare chaque élément avec celui qui suit.
// - Si un nombre est supérieur au suivant, le tableau n'est pas trié.
// - return false arrête immédiatement la fonction.
// - Si aucune anomalie n'est trouvée, on renvoie true.


function countDown(start) {
  const result = [];

  while (start >= 0) {
    result.push(start);
    start--;
  }

  return result;
}

console.log(countDown(5)); // [5, 4, 3, 2, 1, 0]
console.log(countDown(2)); // [2, 1, 0]

// - while continue tant que start est supérieur ou égal à zéro.
// - push() ajoute la valeur actuelle.
// - start-- diminue la valeur de 1.
// - La boucle s'arrête lorsque start devient négatif.


function swapEnds(items) {
  const result = [];

  for (let i = 0; i < items.length; i++) {
    result.push(items[i]);
  }

  if (result.length > 1) {
    const first = result[0];

    result[0] = result[result.length - 1];
    result[result.length - 1] = first;
  }

  return result;
}

console.log(swapEnds([1, 2, 3, 4])); // [4, 2, 3, 1]
console.log(swapEnds(['a'])); // ['a']


// - On crée une copie du tableau.
// - On sauvegarde le premier élément dans first.
// - On place le dernier élément à la première position.
// - On replace first à la dernière position.
// - Si le tableau contient moins de deux éléments, rien n'est échangé.



function getQuantity(stock, product) {
  return stock[product] ?? 0;
}

const stock = {
  pomme: 10,
  banane: 5,
  orange: 8
};

console.log(getQuantity(stock, 'pomme')); // 10
console.log(getQuantity(stock, 'kiwi')); // 0


// - stock est un objet contenant les quantités.
// - stock[product] récupère la propriété correspondant au produit.
// - ?? 0 renvoie zéro si la valeur est null ou undefined.



function countByCategory(products) {
  const counts = {};

  for (const product of products) {
    const category = product.category;

    counts[category] = (counts[category] ?? 0) + 1;
  }

  return counts;
}

const products = [
  { name: 'Ordinateur', category: 'informatique' },
  { name: 'Téléphone', category: 'informatique' },
  { name: 'Chaise', category: 'mobilier' },
  { name: 'Table', category: 'mobilier' },
  { name: 'Lampe', category: 'mobilier' }
];

console.log(countByCategory(products));
// { informatique: 2, mobilier: 3 }

console.log(countByCategory([]));
// {}


// - counts = {} crée un objet vide.
// - for...of parcourt les produits.
// - product.category récupère la catégorie.
// - ?? 0 initialise le compteur à zéro si la catégorie n'existe pas.
// - + 1 incrémente le compteur.