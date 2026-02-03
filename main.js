
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

const products = [
    new Product(1, "Laptop Dell", 25000000, 10, "Electronics", true),
    new Product(2, "iPhone 15", 35000000, 5, "Electronics", true),
    new Product(3, "Tai nghe Sony", 5000000, 0, "Accessories", true),
    new Product(4, "Chuột Logitech", 800000, 20, "Accessories", true),
    new Product(5, "Bàn phím cơ", 2000000, 15, "Accessories", false),
    new Product(6, "Màn hình LG", 7000000, 8, "Electronics", true)
];

console.log("=== Câu 3 ===");
const namePriceList = products.map(p => ({
    name: p.name,
    price: p.price
}));
console.log(namePriceList);


console.log("\n=== Câu 4 ===");
const inStockProducts = products.filter(p => p.quantity > 0);
console.log(inStockProducts);

console.log("\n=== Câu 5 ===");
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log(hasExpensiveProduct);

console.log("\n=== Câu 6 ===");
const accessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable);
console.log(accessoriesAvailable);

console.log("\n=== Câu 7 ===");
const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
);
console.log("Tổng giá trị kho:", totalValue);

console.log("\n=== Câu 8 ===");
for (const p of products) {
    console.log(
        `${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`
    );
}

console.log("\n=== Câu 9 ===");
for (const key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

console.log("\n=== Câu 10 ===");
const sellingAndInStock = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log(sellingAndInStock);
