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

// Problem 5: Basic Math Summary
const firstNumber = 12;
const secondNumber = 4;
const operationLabel="Pair Check";
const isSameValue=false;
const sum = firstNumber + secondNumber;
const difference = firstNumber - secondNumber;
console.log(operationLabel, isSameValue, sum, difference);

// Problem 6: Updating Counter & State

let sessionCount = "Session A";
let retryCount = 0;
let isConnected = false;
retryCount = retryCount + 3;
isConnected = true;
console.log(sessionCount, retryCount, isConnected);

// Problem 7: Swapping Two Numbers

let a = 10;
let b = 20;
const  temp = a;
a = b;
b = temp;
console.log(a, b);


// problem 8:Type Check & Final Summary

const buildName = "Build 12";
const durationSec = 45;
const isPassed = true;
console.log(buildName,typeof buildName, durationSec,typeof durationSec, isPassed,typeof isPassed);
