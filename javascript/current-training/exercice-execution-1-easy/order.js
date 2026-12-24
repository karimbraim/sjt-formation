const applyDiscount = (amount) => {
  return amount - 10;
};

const printTotal = (amount) => {
  const total = applyDiscount(amount);
  console.log(`Total : ${total} €`);
};

console.log('Bienvenue');
printTotal(50);
console.log('Au revoir');

// // Ordre : 1, 5, 10, 11, 6, 2, 7, 12
// Les lignes 1 et 5 servent à préparer les fonctions. Leur contenu ne se lance pas encore.
// La ligne 10 affiche « Bienvenue ».
// La ligne 11 lance printTotal avec la valeur 50.
// La ligne 6 appelle applyDiscount, donc la ligne 2 s'exécute pour enlever 10 à 50.
// La ligne 7 affiche le résultat : 40 €.
// La ligne 12 affiche « Au revoir ».