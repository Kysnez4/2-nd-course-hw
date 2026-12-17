// Задание 1
const lowercaseString = 'js';
console.log(lowercaseString.toUpperCase());

// Задание 2
function filterStringsByStart(strings, startString) {
  const normalizedStart = startString.toLowerCase();

  return strings.filter((string) => string.toLowerCase().startsWith(normalizedStart));
}

console.log(filterStringsByStart(['Кошка', 'Кит', 'Собака', 'комар'], 'к'));

// Задание 3
const numberToRound = 32.58884;
console.log(Math.floor(numberToRound));
console.log(Math.ceil(numberToRound));
console.log(Math.round(numberToRound));

// Задание 4
const numbersForComparison = [52, 53, 49, 77, 21, 32];
console.log(Math.min(...numbersForComparison));
console.log(Math.max(...numbersForComparison));

// Задание 5
function printRandomNumberFromOneToTen() {
  console.log(Math.floor(Math.random() * 10) + 1);
}

printRandomNumberFromOneToTen();

// Задание 6
function getRandomNumbersUpTo(number) {
  const randomNumbers = [];
  const arrayLength = Math.floor(number / 2);

  for (let i = 0; i < arrayLength; i++) {
    randomNumbers.push(Math.floor(Math.random() * (number + 1)));
  }

  return randomNumbers;
}

console.log(getRandomNumbersUpTo(10));

// Задание 7
function getRandomNumberInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(getRandomNumberInRange(5, 15));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
const dateAfter73Days = new Date(currentDate);
dateAfter73Days.setDate(dateAfter73Days.getDate() + 73);
console.log(dateAfter73Days);

// Задание 10
function formatDate(date) {
  const months = [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря',
  ];
  const weekDays = [
    'воскресенье',
    'понедельник',
    'вторник',
    'среда',
    'четверг',
    'пятница',
    'суббота',
  ];

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} — это ${weekDays[date.getDay()]}.\nВремя: ${hours}:${minutes}:${seconds}`;
}

console.log(formatDate(new Date()));

// Игра «Угадай число»
function playGuessNumber() {
  const secretNumber = getRandomNumberInRange(1, 100);

  while (true) {
    const userInput = prompt('Угадайте число от 1 до 100');

    if (userInput === null) {
      alert('Игра завершена.');
      return;
    }

    const userNumber = Number(userInput);

    if (!Number.isInteger(userNumber) || userNumber < 1 || userNumber > 100) {
      alert('Введите целое число от 1 до 100.');
      continue;
    }

    if (userNumber === secretNumber) {
      alert(`Поздравляем! Вы угадали число ${secretNumber}.`);
      return;
    }

    if (userNumber < secretNumber) {
      alert('Загаданное число больше.');
    } else {
      alert('Загаданное число меньше.');
    }
  }
}

// Игра «Простая арифметика»
function createArithmeticTask() {
  const firstNumber = getRandomNumberInRange(1, 10);
  const secondNumber = getRandomNumberInRange(1, 10);
  const operators = ['+', '-', '*', '/'];
  const operator = operators[getRandomNumberInRange(0, operators.length - 1)];

  if (operator === '+') {
    return {
      question: `${firstNumber} + ${secondNumber}`,
      correctAnswer: firstNumber + secondNumber,
    };
  }

  if (operator === '-') {
    return {
      question: `${firstNumber} - ${secondNumber}`,
      correctAnswer: firstNumber - secondNumber,
    };
  }

  if (operator === '*') {
    return {
      question: `${firstNumber} * ${secondNumber}`,
      correctAnswer: firstNumber * secondNumber,
    };
  }

  return {
    question: `${firstNumber * secondNumber} / ${secondNumber}`,
    correctAnswer: firstNumber,
  };
}

function playSimpleArithmetic() {
  const task = createArithmeticTask();
  const userInput = prompt(`Решите задачу: ${task.question}`);

  if (userInput === null) {
    return;
  }

  const userAnswer = Number(userInput);

  if (userAnswer === task.correctAnswer) {
    alert('Верно!');
  } else {
    alert(`Ошибка. Правильный ответ: ${task.correctAnswer}.`);
  }
}

// Игра «Переверни текст»
function playReverseText() {
  const userText = prompt('Введите текст, который нужно перевернуть');

  if (userText === null) {
    return;
  }

  const reversedText = userText.split('').reverse().join('');
  alert(`Перевернутый текст: ${reversedText}`);
}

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

// Связь игр с сайтом
function addGameButtonHandler(sectionId, handler) {
  const button = document.querySelector(`#${sectionId} .mini-game__button`);

  if (button) {
    button.addEventListener('click', handler);
  }
}

if (typeof document !== 'undefined') {
  addGameButtonHandler('guess-number', playGuessNumber);
  addGameButtonHandler('arithmetic', playSimpleArithmetic);
  addGameButtonHandler('reverse-text', playReverseText);
  addGameButtonHandler('quiz', startQuiz);
}
