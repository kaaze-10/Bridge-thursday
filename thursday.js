// =======================
// 🔴 Q5 — SETUP INVENTORY
// =======================

const products = [
  { name: "Indomie Noodles", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 4, minStockLevel: 10 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 5 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 },
  { name: "Rwandan Tea", category: "Food", price: 1100, quantity: 13, minStockLevel: 10 }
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

// Test functions
console.log(getTotalValue(products[0]), "RWF");
console.log(getDiscountedPrice(products[0]), "RWF");
console.log(getStatus(products[1]));


// =======================
// 🔴 Q6 — PRINT PRODUCTS
// =======================

console.log("\n--- Q6 OUTPUT ---");

products.forEach(function(product) {
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF (discounted: ${getDiscountedPrice(product)} RWF) — ${product.quantity} units — ${getStatus(product)}`
  );
});


// =======================
// 🔴 Q7 — ACCUMULATION
// =======================

console.log("\n--- Q7 OUTPUT ---");

let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(function(product) {
  totalInventoryValue += getTotalValue(product);

  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);


// =======================
// 🔴 Q8 — MOST & CHEAPEST
// =======================

console.log("\n--- Q8 OUTPUT ---");

let mostExpensive = products[0];
let cheapest = products[0];

products.forEach(function(product) {
  if (product.price > mostExpensive.price) {
    mostExpensive = product;
  }

  if (product.price < cheapest.price) {
    cheapest = product;
  }
});

console.log(`Most expensive: ${mostExpensive.name} — ${mostExpensive.price} RWF (discounted: ${getDiscountedPrice(mostExpensive)} RWF)`);
console.log(`Cheapest: ${cheapest.name} — ${cheapest.price} RWF (discounted: ${getDiscountedPrice(cheapest)} RWF)`);


// =======================
// 🔴 Q9 — FILTER LOW STOCK
// =======================

console.log("\n--- Q9 OUTPUT ---");

function getLowStockProducts(products) {
  const result = [];

  products.forEach(function(product) {
    if (product.quantity < product.minStockLevel) {
      result.push(product);
    }
  });

  return result;
}

const lowStock = getLowStockProducts(products);

console.log("── LOW STOCK ALERT ──");

lowStock.forEach(function(product) {
  console.log(`${product.name} (${product.category}) — ${product.quantity} units remaining`);
});

console.log(`${lowStock.length} product(s) need immediate attention.`);


// =======================
// 🔴 Q10 — FILTER BY CATEGORY
// =======================

console.log("\n--- Q10 OUTPUT ---");

function getByCategory(products, category) {
  const result = [];

  products.forEach(function(product) {
    if (product.category === category) {
      result.push(product);
    }
  });

  return result;
}

// Test 1
let beverages = getByCategory(products, "Beverages");

console.log("── BEVERAGES ──");

if (beverages.length === 0) {
  console.log("No products found in category: Beverages");
} else {
  beverages.forEach(function(product) {
    console.log(`${product.name} — ${product.price} RWF`);
  });
  console.log(`${beverages.length} product(s) in Beverages.`);
}

// Test 2
let food = getByCategory(products, "Food");

console.log("\n── FOOD ──");

if (food.length === 0) {
  console.log("No products found in category: Food");
} else {
  food.forEach(function(product) {
    console.log(`${product.name} — ${product.price} RWF`);
  });
  console.log(`${food.length} product(s) in Food.`);
}


// =======================
// 🔴 Q11 — FULL RECEIPT
// =======================

console.log("\n=== KIGALI SHOP INVENTORY REPORT ===");

products.forEach(function(product) {
  console.log(
    `${product.name} (${product.category}) — ${getStatus(product)} — ${getTotalValue(product)} RWF — disc: ${getDiscountedPrice(product)} RWF`
  );
});

console.log("─────────────────────────────────────");

console.log(`Total products: ${products.length}`);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);

console.log(`Most expensive: ${mostExpensive.name} (${mostExpensive.price} RWF)`);
console.log(`Cheapest: ${cheapest.name} (${cheapest.price} RWF)`);

console.log("─────────────────────────────────────");

console.log("Insight: Inyange Water is out of stock.");
console.log("         Reorder before the next market day.");

console.log("=====================================");