// --Project 1 — Shipping & Tax Calculator--

let weightKg = 5;
let subtotal = 100;
let zone = "international";
weightKg = 10;
subtotal = -9;

if (weightKg <= 0 || subtotal < 0) {
  console.log("Invalid input");
} else {
  if (weightKg <= 2) {
    baseShipping = 10;
  } else if (weightKg <= 10) {
    baseShipping = 20;
  } else {
    baseShipping = 35;
  }

  if (zone === "international") {
    shippingCost = baseShipping * 2;
  } else {
    shippingCost = baseShipping;
  }
  if (subtotal >= 500) {
    taxRate = 0.05;
  } else if (subtotal >= 100) {
    taxRate = 0.1;
  } else {
    taxRate = 0;
  }

  const taxAmount = subtotal * taxRate;
  const totalCost = subtotal + shippingCost + taxAmount;

  console.log(subtotal, shippingCost, taxAmount, totalCost);
}
