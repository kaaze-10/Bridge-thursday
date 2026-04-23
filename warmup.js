// =======================
// 🟢 WARMUP
// =======================

const products = [
  { name: "Indomie Noodles", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 6, minStockLevel: 10 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 5 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 }
];

// Functions
function getTotalValue(product) {
  return product.price * product.quantity;
}

function getDiscountedPrice(product) {
  return product.price * 0.85;
}

function getStatus(product) {
  if (product.quantity === 0) return "OUT OF STOCK";
  else if (product.quantity < product.minStockLevel) return "LOW STOCK";
  else if (product.quantity <= 50) return "Healthy";
  else return "Well stocked";
}

// Print products
console.log("\n--- WARMUP OUTPUT ---");

products.forEach(function(product) {
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF — ${getStatus(product)} — Total: ${getTotalValue(product)} RWF — Discounted: ${getDiscountedPrice(product)} RWF`
  );
});

// Totals
let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(function(product) {
  totalInventoryValue += getTotalValue(product);

  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

// Receipt
console.log("=====================================");
console.log("       KIGALI SHOP — RECEIPT");
console.log("=====================================");
console.log(`Total products: ${products.length}`);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);
console.log("=====================================");


// =======================
// 🟡 Q1 — ARRAY OPERATIONS
// =======================

console.log("\n--- Q1 OUTPUT ---");

const shop = [
  { name: "Indomie", price: 500, quantity: 20 },
  { name: "Akabanga", price: 2500, quantity: 6 },
  { name: "Fanta", price: 600, quantity: 0 }
];

// 1
console.log(shop[0].name);

// 2
console.log(shop[shop.length - 1].price);

// 3
shop[1].quantity = 100;

// 4 + 5
console.log(shop.length);
shop.push({ name: "Water", price: 300, quantity: 50 });
console.log(shop.length);

// 6
console.log(shop[1]);


// =======================
// 🟡 Q2 — FUNCTIONS
// =======================

console.log("\n--- Q2 OUTPUT ---");

function describeProduct(product) {
  return `${product.name} — ${product.price} RWF, ${product.quantity} units`;
}

function isAffordable(product, budget) {
  return product.price <= budget;
}

console.log(describeProduct(shop[0]));
console.log(describeProduct(shop[1]));
console.log(describeProduct(shop[2]));

console.log(isAffordable(shop[0], 600));
console.log(isAffordable(shop[1], 1000));
console.log(isAffordable(shop[2], 700));

// Test no return
function testNoReturn(product) {
  product.name;
}

console.log(testNoReturn(shop[0])); // undefined


// =======================
// 🟡 Q3 — forEach + ACCUMULATION
// =======================

console.log("\n--- Q3 OUTPUT ---");

const sales = [
  { product: "Indomie", unitsSold: 45, pricePerUnit: 500 },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta", unitsSold: 80, pricePerUnit: 600 },
  { product: "Inyange", unitsSold: 0, pricePerUnit: 300 }
];

let totalRevenue = 0;
let zeroSales = 0;
let topSeller = sales[0];

sales.forEach(function(item) {
  const revenue = item.unitsSold * item.pricePerUnit;
  console.log(`${item.product}: ${revenue} RWF`);

  totalRevenue += revenue;

  if (item.unitsSold === 0) zeroSales++;

  if (revenue > (topSeller.unitsSold * topSeller.pricePerUnit)) {
    topSeller = item;
  }
});

console.log(`Total revenue: ${totalRevenue} RWF`);
console.log(`Products with zero sales: ${zeroSales}`);
console.log(`Top seller: ${topSeller.product}`);


// =======================
// 🟡 Q4 — FUNCTIONS + LOOP
// =======================

console.log("\n--- Q4 OUTPUT ---");

function getRevenue(sale) {
  return sale.unitsSold * sale.pricePerUnit;
}

function getSalesStatus(sale) {
  if (sale.unitsSold === 0) return "No sales";
  else if (sale.unitsSold < 20) return "Low";
  else if (sale.unitsSold < 60) return "Good";
  else return "Excellent";
}

let totalRev = 0;
let excellentCount = 0;

sales.forEach(function(sale) {
  console.log(`${sale.product} — ${getRevenue(sale)} RWF — ${getSalesStatus(sale)}`);
});

sales.forEach(function(sale) {
  totalRev += getRevenue(sale);

  if (getSalesStatus(sale) === "Excellent") {
    excellentCount++;
  }
});

console.log(`Total revenue: ${totalRev} RWF`);
console.log(`Excellent performers: ${excellentCount}`);