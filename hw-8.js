// Задание 1
const people = [
  { name: 'Глеб', age: 29 },
  { name: 'Анна', age: 17 },
  { name: 'Олег', age: 7 },
  { name: 'Оксана', age: 47 },
];

console.log(people.sort((firstPerson, secondPerson) => firstPerson.age - secondPerson.age));

// Задание 2
function isPositive(number) {
  return number > 0;
}

function isMale(person) {
  return person.gender === 'male';
}

function filter(array, ruleFunction) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (ruleFunction(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleByGender = [
  { name: 'Глеб', gender: 'male' },
  { name: 'Анна', gender: 'female' },
  { name: 'Олег', gender: 'male' },
  { name: 'Оксана', gender: 'female' },
];

console.log(filter(peopleByGender, isMale));

// Задание 3
function printDatesFor30Seconds() {
  let iterationsCount = 0;

  const intervalId = setInterval(() => {
    console.log(new Date());
    iterationsCount++;

    if (iterationsCount === 10) {
      clearInterval(intervalId);
      console.log('30 секунд прошло');
    }
  }, 3000);
}

printDatesFor30Seconds();

// Задание 4
{
  function delayForSecond(callback) {
    setTimeout(callback, 1000);
  }

  delayForSecond(function () {
    console.log('Привет, Глеб!');
  });
}

// Задание 5
{
  function delayForSecond(cb) {
    setTimeout(() => {
      console.log('Прошла одна секунда');

      if (cb) {
        cb();
      }
    }, 1000);
  }

  function sayHi(name) {
    console.log(`Привет, ${name}!`);
  }

  delayForSecond(() => sayHi('Глеб'));
}

// Общая функция для генерации случайного целого числа в диапазоне
function getRandomNumberInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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

// Игра «Камень, ножницы, бумага»
function playRockPaperScissors() {
  const choices = ['камень', 'ножницы', 'бумага'];
  const userInput = prompt('Выберите: камень, ножницы или бумага');

  if (userInput === null) {
    return;
  }

  const userChoice = userInput.trim().toLowerCase();

  if (!choices.includes(userChoice)) {
    alert('Введите один из вариантов: камень, ножницы или бумага.');
    return;
  }

  const computerChoice = choices[getRandomNumberInRange(0, choices.length - 1)];
  let result;

  if (userChoice === computerChoice) {
    result = 'Ничья!';
  } else if (
    (userChoice === 'камень' && computerChoice === 'ножницы') ||
    (userChoice === 'ножницы' && computerChoice === 'бумага') ||
    (userChoice === 'бумага' && computerChoice === 'камень')
  ) {
    result = 'Вы победили!';
  } else {
    result = 'Вы проиграли!';
  }

  alert(`Ваш выбор: ${userChoice}\nВыбор компьютера: ${computerChoice}\nРезультат: ${result}`);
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
  addGameButtonHandler('rock-paper-scissors', playRockPaperScissors);
}
