// Задание 1
function getMin(a, b) {
  return a <= b ? a : b;
}

console.log(getMin(8, 4));
console.log(getMin(6, 6));

// Задание 2
function checkEven(number) {
  return number % 2 === 0 ? 'Число четное' : 'Число нечетное';
}

console.log(checkEven(4));
console.log(checkEven(7));

// Задание 3
function printSquare(number) {
  console.log(number ** 2);
}

function getSquare(number) {
  return number ** 2;
}

printSquare(5);
console.log(getSquare(5));

// Задание 4
function correctAge(age = prompt('Сколько вам лет?')) {
  const userAge = Number(age);

  if (isNaN(userAge) || userAge < 0) {
    return 'Вы ввели неправильное значение';
  }

  if (userAge <= 12) {
    return 'Привет, друг!';
  }

  return 'Добро пожаловать!';
}

// Для проверки в браузере можно раскомментировать строку ниже:
// alert(correctAge(prompt('Сколько вам лет?')));

// Задание 5
function multiplyNumbers(a, b) {
  const firstNumber = Number(a);
  const secondNumber = Number(b);

  if (isNaN(firstNumber) || isNaN(secondNumber)) {
    return 'Одно или оба значения не являются числом';
  }

  return firstNumber * secondNumber;
}

console.log(multiplyNumbers(4, 5));
console.log(multiplyNumbers('4', '5'));
console.log(multiplyNumbers('число', 5));

// Задание 6
function getCubeMessage(value) {
  const input = value === undefined ? prompt('Введите число') : value;
  const number = Number(input);

  if (isNaN(number)) {
    return 'Переданный параметр не является числом';
  }

  return `${number} в кубе равняется ${number ** 3}`;
}

// Проверка функции с числами от 0 до 10:
for (let i = 0; i <= 10; i++) {
  console.log(getCubeMessage(i));
}

// Для проверки ввода пользователя можно раскомментировать строку ниже:
// console.log(getCubeMessage());

// Задание 7
const circle1 = {
  radius: 5,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

const circle2 = {
  radius: 10,
  getArea() {
    return Math.PI * this.radius ** 2;
  },
  getPerimeter() {
    return 2 * Math.PI * this.radius;
  },
};

console.log(circle1.getArea());
console.log(circle1.getPerimeter());
console.log(circle2.getArea());
console.log(circle2.getPerimeter());
