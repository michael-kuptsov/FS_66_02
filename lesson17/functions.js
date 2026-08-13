function sayHello() {
  console.log("Hello");
}
sayHello();

greet("Ivan");
// Функция обьявлена заранее жто называется хостинг
function greet(name) {
  console.log(`Hello, ${name}`);
}

console.log("==============================");

const result = getSum(3, 5);
console.log(result);
function getSum(number1, number2) {
  return number1 + number2;
}

console.log(getSum(22, 55));
console.log(getSum()); // NaN, так как не переданы аргументы
console.log(getSum); // undefined, так как не переданы аргументы
//Функцией можно пользоваться как переменной
const sum = getSum;
console.log(sum(10, 20));

console.log("============================");

const numbers = [1, 2, 3, 4, 5];
const cities = ["London", "Paris", "Madrid"];

function getLastElement(array) {
  return array[array.length - 1];
}

console.log(getLastElement(numbers));
console.log(getLastElement(cities));

console.log("============================");

console.log(generateArray(5));

function generateArray(size) {
  const result = [];
  for (let i = 1; i <= size; i++) {
    result.push(i);
  }
  return result;
}

console.log("===================================");

function greeting1(name = "Anonimus") {
  return `Hello ${name}!!!!!!!!!!!!!!!!!`;
}

console.log(greeting1());

const greet1 = function greet1Func(name = "Anonimus") {
  return `Hello ${name}!!!!!!!!!!!!!!!!!`;
};
console.log(greet1("Petya"), typeof greet1);
// Function expression не имеет хостинга, поэтому если вызвать функцию до ее объявления, то будет ошибка
const greet2 = function greet2Func(name = "Unnon") {
  return `Hello ${name}`;
};

// concole.log(greet2("Kolyan")); ERROR, так как функция объявлена через function expression и не имеет хостинга

console.log("============================");

const greet3 = (name = "Vasya") => {
  // Универсальный вариант
  let abc = "ABC";
  return `Hello ${name} ${abc}`;
};

console.log(greet3("Olya"));

const greet4 = (name) => `Hello ${name} !!!!!`; // Укороченный вариант подходит не всегла

console.log(greet4("Mikle"));

const greet5 = () => console.log("Hello World");

greet5();

console.log(typeof greet5, greet5);
