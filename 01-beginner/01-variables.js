// Problem 1: Cart checkout total
const subtotal = 2400,
  taxRate = 0.17,
  expressFee = 350,
  hasPromoApplied = false;
taxAmount = subtotal * taxRate;
total = subtotal + taxAmount + expressFee;
console.log(total, hasPromoApplied);


// Problem 2: Wallet top-up & refund

let balance = 1500;
const refund = 300;
const subscriptionFee = 650;
const isActive = true;
 balance = balance+ refund;
const remainingAfterFee = balance - subscriptionFee;
balance = remainingAfterFee;
 console.log(balance,isActive,remainingAfterFee);

//  Problem 3: Movie ticket booking

const ticketPrice = 1200;
const quantity = 2;
const bookingFee = 150;
const hasVoucher = true;

const ticketsSubtotal = ticketPrice * quantity;
const grandTotal = ticketsSubtotal + bookingFee;
console.log(grandTotal, hasVoucher);

// Problem 4: Loyalty points & discount check

let points = 400;
const bonusPoints = 150;
const redeemedPoints = 200;
const isVip = false;

points = points + bonusPoints-redeemedPoints;

const finalPoints = points;

console.log(finalPoints, isVip);