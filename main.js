
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

const products = [
  new Product(1, "iPhone 15", 32000000, 10, "Phones", true),
  new Product(2, "Samsung S24", 28000000, 0, "Phones", true),
  new Product(3, "AirPods Pro", 6000000, 25, "Accessories", true),
  new Product(4, "Apple Watch", 12000000, 5, "Accessories", false),
  new Product(5, "MacBook Air M2", 35000000, 3, "Laptops", true),
  new Product(6, "Dell XPS 13", 30000000, 0, "Laptops", true)
];

const nameAndPrice = products.map(p => ({
  name: p.name,
  price: p.price
}));
console.log("Câu 3:", nameAndPrice);

const inStockProducts = products.filter(p => p.quantity > 0);
console.log("Câu 4:", inStockProducts);

const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5:", hasExpensiveProduct);

const allAccessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);
console.log("Câu 6:", allAccessoriesAvailable);

const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("Câu 7:", totalInventoryValue);

console.log("Câu 8:");
for (const p of products) {
  console.log(
    `${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
  );
}

console.log("Câu 9:");
for (const key in products[0]) {
  console.log(key + ":", products[0][key]);
}

const sellingAndInStockNames = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 10:", sellingAndInStockNames);