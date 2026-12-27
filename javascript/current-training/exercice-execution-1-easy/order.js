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


// ORDRE D'EXÉCUTION :
//
// 1 → Déclaration de applyDiscount
// 5 → Déclaration de printTotal
// 10 → Affichage de "Bienvenue"
// 11 → Appel de printTotal(50)
// 6 → Appel de applyDiscount(amount)
// 2 → Calcul du montant avec une réduction de 10 €
// 7 → Affichage du total
// 12 → Affichage de "Au revoir"
//
// EXPLICATION :
//
// Les lignes 1 et 5 correspondent à des déclarations de fonctions.
// JavaScript les connaît avant leur appel, mais leur contenu
// n'est pas exécuté à ce moment-là.
//
// La ligne 2 s'exécute après la ligne 6 car la ligne 6 appelle
// applyDiscount(). JavaScript entre alors dans cette fonction
// et exécute son return situé à la ligne 2.