// Problem 1 — Pass or Fail

const score = 100;
if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

// Problem 2 — Even or Odd

let number = 7;
if (number % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// Problem 3 — Grade Classifier

let marks = 85;
if (marks >= 90) {
  console.log("A");
} else if (marks >= 80) {
  console.log("B");
} else if (marks >= 70) {
  console.log("C");
} else if (marks >= 60) {
  console.log("D");
} else if (marks >= 50) {
  console.log("E");
} else {
  console.log("F");
}

// Problem 4 — Largest of Three Numbers

let a = 10;
let b = 20;
let c = 15;
if (a > b && a > c) {
  console.log("Largest number is a:", a);
} else if (b > a && b > c) {
  console.log("Largest number is b:", b);
} else if (c > a && c > b) {
  console.log("Largest number is c:", c);
} else {
  console.log("All numbers are equal");
}

// Probem 5 — Leap Year Checker

let year = 2005;
if (year % 4 === 0) {
  console.log(year, "is a leap year");
} else {
  console.log(year, "is not a leap year");
}
