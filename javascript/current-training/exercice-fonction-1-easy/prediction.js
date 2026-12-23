// Extrait 1
// const multiply = (a, b) => {
//   console.log(a * b);
// };
// const result = multiply(3, 4);
// console.log(result);

//reponse : 12 , undefined / il manque le return pour recuperer le resultat.


// Extrait 2
// const square = (n) => n * n;
// const squareBraces = (n) => { n * n };
// console.log(square(5));
// console.log(squareBraces(5));
// réponse: 25, undefined 
//la deuxieme fonction n'a pas de return

// Extrait 3
// const check = (age) => {
//   if (age >= 18) {
//     return 'majeur';
//   }
//   console.log('je passe ici');
//   return 'mineur';
// };
// console.log(check(20));
// console.log(check(12));
//réponse: majeur-je passe ici-mineur
//  check(20)rentre dans le if car majeur puis la fonction s'arrete.
// check (12) saute le if et affiche le consol.log et le return

// Extrait 4
// const greet = (name = 'inconnu') => `Bonjour ${name}`;
// console.log(greet());
// console.log(greet('Sam'));
// console.log(greet);

//réponse: bonjour inconnue- bonjour sam- fonction greet

// Extrait 5
// console.log(add(1, 2));
// function add(a, b) {
//   return a + b;
// }
// réponse: 3 

// Extrait 6
console.log(subtract(5, 2));
const subtract = (a, b) => a - b;
// réponse : reference error 
//const subtract ne peut pas etre appelée avant sa declaration