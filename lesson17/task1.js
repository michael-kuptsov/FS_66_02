// for of, for in

// homework

console.log(
  "Task 3 =============================================================================="
);

let number = 1234567;
let sum1 = 0;
let sum2 = 0;
let pos = 1;

while (number != 0) {
  if (pos % 2 == 0) {
    sum1 += number % 10;
  } else {
    sum2 += number % 10;
  }
  number = (number - (number % 10)) / 10;
  pos++;
}

if (sum1 == sum2) {
  console.log("Счастливое число");
} else {
  console.log("Не счастливое число");
}

console.log("task 4 ===============================");

sum1 = 0;
sum2 = 0;
let num = 1234;
while (num) {
  sum1 += num % 10;
  num = (num - (num % 10)) / 10;
  sum2 += num % 10;
  num = (num - (num % 10)) / 10;
}
if (sum1 === sum2) {
  console.log("Счастливое число");
} else {
  console.log("Не счастливое число");
}

num = 12134;
let sum = 0;

while (num) {
  sum = (num % 10) - sum;
  num = (num - (num % 10)) / 10;
}
if (sum === 0) {
  console.log("Счастливое число");
} else {
  console.log("Не счастливое число");
}
console.log("================================================================");
num = 123456;
sum = 0;
let first = (num - (num % 1000)) / 1000;
let last = num % 1000;
for (let i = 1; i <= 3; i++) {
  sum = sum + (first % 10) - (last % 10);
  last = (last - (last % 10)) / 10;
  first = (first - (first % 10)) / 10;
}
if (sum === 0) {
  console.log("Счастливое число");
} else {
  concole.log("Не счастливое число");
}

console.log("===========================================================");

num = 123456;
first = (num - (num % 1000)) / 1000;
last = num % 1000;
last = (last - (last % 100)) / 100 + (((last - (last % 10)) / 10) % 10) + (last % 10);
first = (first - (first % 100)) / 100 + (((first - (first % 10)) / 10) % 10) + (first % 10);

if (-(last- first)) {
  console.log("Yes");
} else {
  console.log("No");
}
