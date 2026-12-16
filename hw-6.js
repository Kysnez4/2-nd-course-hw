// Задание 1
const firstArray = [1, 5, 4, 10, 0, 3];

for (const item of firstArray) {
  console.log(item);

  if (item === 10) {
    break;
  }
}

// Задание 2
const secondArray = [1, 5, 4, 10, 0, 3];
console.log(secondArray.indexOf(4));

// Задание 3
const thirdArray = [1, 3, 5, 10, 20];
console.log(thirdArray.join(' '));

// Задание 4
const matrix = [];

for (let i = 0; i < 3; i++) {
  matrix[i] = [];

  for (let j = 0; j < 3; j++) {
    matrix[i][j] = 1;
  }
}

console.log(matrix);

// Задание 5
const onesArray = [1, 1, 1];
onesArray.push(2, 2, 2);
console.log(onesArray);

// Задание 6
const mixedArray = [9, 8, 7, 'a', 6, 5];
mixedArray.sort();
mixedArray.splice(mixedArray.indexOf('a'), 1);
console.log(mixedArray);

// Задание 7
const hiddenNumbers = [9, 8, 7, 6, 5];

function guessHiddenNumber() {
  const userNumber = Number(prompt('Угадайте число'));

  if (hiddenNumbers.includes(userNumber)) {
    alert('Угадал');
  } else {
    alert('Не угадал');
  }
}

// Для проверки задания в браузере можно раскомментировать строку ниже:
// guessHiddenNumber();

// Задание 8
const letters = 'abcdef';
console.log(letters.split('').reverse().join(''));

// Задание 9
const nestedArray = [[1, 2, 3], [4, 5, 6]];
console.log(nestedArray[0].concat(nestedArray[1]));

// Задание 10
const arbitraryNumbers = [2, 5, 8, 1, 10, 4, 7];

for (let i = 0; i < arbitraryNumbers.length - 1; i++) {
  console.log(arbitraryNumbers[i] + arbitraryNumbers[i + 1]);
}

// Задание 11
function getSquares(numbers) {
  return numbers.map((number) => number ** 2);
}

console.log(getSquares([1, 2, 3, 4, 5]));

// Задание 12
function getWordLengths(words) {
  return words.map((word) => word.length);
}

console.log(getWordLengths(['apple', 'cat', 'javascript']));

// Задание 13
function getNegativeNumbers(numbers) {
  return numbers.filter((number) => number < 0);
}

console.log(getNegativeNumbers([1, -2, 3, -4, 5]));

// Задание 14
const randomNumbers = [];

for (let i = 0; i < 10; i++) {
  randomNumbers.push(Math.floor(Math.random() * 11));
}

const evenNumbers = randomNumbers.filter((number) => number % 2 === 0);
console.log(randomNumbers);
console.log(evenNumbers);

// Задание 15
const randomNumbersForAverage = [];

for (let i = 0; i < 6; i++) {
  randomNumbersForAverage.push(Math.floor(Math.random() * 10) + 1);
}

const average = randomNumbersForAverage.reduce((sum, number) => sum + number, 0) / randomNumbersForAverage.length;
console.log(randomNumbersForAverage);
console.log(average);

// Игра «Викторина»
const quiz = [
  {
    question: 'Какой цвет небо?',
    options: ['1. Красный', '2. Синий', '3. Зеленый'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько дней в неделе?',
    options: ['1. Шесть', '2. Семь', '3. Восемь'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько у человека пальцев на одной руке?',
    options: ['1. Четыре', '2. Пять', '3. Шесть'],
    correctAnswer: 2,
  },
];

function startQuiz() {
  let correctAnswersCount = 0;

  for (const quizItem of quiz) {
    const userAnswer = prompt(`${quizItem.question}\n${quizItem.options.join('\n')}`);

    if (Number(userAnswer) === quizItem.correctAnswer) {
      correctAnswersCount++;
    }
  }

  alert(`Количество правильных ответов: ${correctAnswersCount} из ${quiz.length}`);
}

if (typeof document !== 'undefined') {
  const quizButton = document.querySelector('#quiz .mini-game__button');

  if (quizButton) {
    quizButton.addEventListener('click', startQuiz);
  }
}
