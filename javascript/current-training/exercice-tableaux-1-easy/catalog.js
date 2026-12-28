const products = [
  { id: 1, name: 'Clavier', category: 'informatique', price: 49, stock: 12 },
  { id: 2, name: 'Souris', category: 'informatique', price: 25, stock: 0 },
  { id: 3, name: 'Écran 27 pouces', category: 'informatique', price: 229, stock: 4 },
  { id: 4, name: 'Chaise', category: 'mobilier', price: 120, stock: 3 },
  { id: 5, name: 'Lampe', category: 'mobilier', price: 35, stock: 0 },
  { id: 6, name: 'Casque', category: 'audio', price: 79, stock: 8 },
];

const getNames = (products) => products.map((product) => product.name);
console.log(getNames(products));

const getInStock = (products) => products.filter((product) => product.stock > 0);
console.log( getInStock(products));

const findById = (products, id) => products.find((product) => product.id === id);

console.log( findById(products, 4),findById(products, 99));

const getProductLabel = (products, id) => {
  const product = findById(products, id);
  if (product === undefined) return 'Produit introuvable';
  return `${product.name} - ${product.price} €`;
};

console.log(getProductLabel(products,4), getProductLabel(products,88));


const hasOutOfStock = (products) => products.some((product) => product.stock === 0);

console.log(hasOutOfStock(products));

const areAllPriced = (products) => products.every((product) => product.price > 0);

console.log(areAllPriced(products));


const getStockValue = (products) =>
  products.reduce((total, product) => total + product.price * product.stock, 0);

console.log(getStockValue(products));

const getCategories = (products) =>
  products.map((product) => product.category)
    .filter((category, index, categories) => categories.indexOf(category) === index);

 console.log(getCategories(products));


 const sortByPrice = (products) =>
  products.toSorted((first, second) => first.price - second.price);
 console.log(sortByPrice(products));

 console.log(products);