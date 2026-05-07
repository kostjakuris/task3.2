function sumSalaries(salaries) {
  let sum = 0;

  for (let salary of Object.values(salaries)) {
    sum += salary;
  }

  return sum;
}

// Приклад
let salaries = {
  John: 1000,
  Ann: 1600,
  Pete: 1300
};

console.log(sumSalaries(salaries));

function count(obj) {
  return Object.keys(obj).length;
}

// Приклад
let user = {
  name: "John",
  age: 30,
  city: "Kyiv"
};

console.log(count(user));

let person = {
  name: "John",
  years: 30
};

// Деструктуризація
let {
  name,
  years: age,
  isAdmin = false
} = person;

console.log(name);
// John

console.log(age);
// 30

console.log(isAdmin);