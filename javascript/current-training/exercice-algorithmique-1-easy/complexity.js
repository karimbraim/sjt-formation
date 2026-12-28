
 // ======================================================
// EXERCICE : ANALYSE DE COMPLEXITÉ
// ======================================================


// EXTRAIT A : Deux boucles imbriquées

for (let i = 0; i < items.length; i++) {
  for (let j = 0; j < 10; j++) {
    console.log(items[i] * j);
  }
}

// Complexité temporelle : O(n).
// La boucle extérieure s'exécute n fois.
// La boucle intérieure s'exécute toujours 10 fois.
// 10 est une constante, donc 10n devient O(n).


// EXTRAIT B : Division par 2

let value = n;

while (value > 1) {
  value = Math.floor(value / 2);
}

// Complexité temporelle : O(log n).
// À chaque tour, value est divisé par 2.
// Le nombre de tours augmente donc de manière logarithmique.


// EXTRAIT C : Recherche avec includes

const common = [];

for (const item of items) {
  if (others.includes(item)) common.push(item);
}

// Complexité temporelle : O(n × m).
// On parcourt n éléments dans items.
// Pour chaque élément, includes peut parcourir m éléments
// dans others pour rechercher une correspondance.


// EXTRAIT D : Tri du tableau

const smallest = items.toSorted((a, b) => a - b)[0];

// Complexité temporelle : O(n log n).
// toSorted trie les n éléments du tableau.
// Le tri prend généralement O(n log n).
// L'accès au premier élément avec [0] est constant : O(1).


// EXTRAIT E : Boucles imbriquées avec deux pointeurs

let pairs = 0;

for (let i = 0; i < items.length; i++) {
  for (let j = i + 1; j < items.length; j++) {
    pairs++;
  }
}

// Complexité temporelle : O(n²).
// Les deux boucles parcourent les éléments du tableau.
// Le nombre total de tours est proportionnel à n².
// On obtient donc une complexité quadratique.
