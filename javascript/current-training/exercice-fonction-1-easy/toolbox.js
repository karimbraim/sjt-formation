// extrait 1
// function calculateTtc(priceHt, vatRate = 0.2) {
//     return priceHt * (1 + vatRate);
// }
// console.log(calculateTtc(100));
// console.log(calculateTtc(200,0.055));

const calculateTtc = (priceHt, vatRate = 0.2) => priceHt * (1 + vatRate);
//   console.log(calculateTtc(100));
//  console.log(calculateTtc(200,0.055));



// extrait 2
//  function isAdult (age) {
//     return age >= 18;
//  }


//  const isAdult = (age) => age >= 18;

//  console.log(isAdult(20));


// extrait 3 

// function formatPrice(amount) {
//     return amount.toFixed(2) + '€';
// } 

// console.log(formatPrice(12.5));

const formatPrice = (amount) => amount.toFixed(2) + '€';
console.log(formatPrice(11.5));


// extrait4 

// function getInitials(firstName, lastName) {
//     return (firstName[0] + lastName[0]).toUpperCase();
// }

// const getInitials = (firstName, lastName) => (firstName[0] + (lastName[0])).toUpperCase();


// console.log(getInitials('karim', 'braim'));

// function printLine(label, value) {
//     console.log (label + ':' + value);

// }
 


 const printLine = (label, value) => console.log (label + ':' + value);

 printLine('Total','59.88 €');
printLine('prix','25.00 €');


printLine('Total', formatPrice(calculateTtc(49.9)));
