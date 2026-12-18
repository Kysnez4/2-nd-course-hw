// Задание 1. Скрытие и показ текста
const toggleTitle = document.querySelector('#toggle-title');
const toggleTitleButton = document.querySelector('#toggle-title-button');

toggleTitleButton.addEventListener('click', () => {
  const isHidden = toggleTitle.style.display === 'none';

  toggleTitle.style.display = isHidden ? '' : 'none';
  toggleTitleButton.textContent = isHidden ? 'Скрыть' : 'Показать';
});

// Задание 2. Изменение стиля элемента
const colorText = document.querySelector('#color-text');
const changeColorButton = document.querySelector('#change-color-button');

changeColorButton.addEventListener('click', () => {
  colorText.style.color = 'blue';
});

// Задание 3. Динамическое изменение текста
const changeTextTitle = document.querySelector('#change-text-title');
const changeTextButton = document.querySelector('#change-text-button');

changeTextButton.addEventListener('click', () => {
  changeTextTitle.textContent = 'Привет, мир!';
});

// Задание 4. Поиск и изменение элементов по классу
const task4Descriptions = document.querySelectorAll('#task-4 .description');

task4Descriptions.forEach((element) => {
  element.textContent = 'Измененный текст';
});

// Задание 5. Работа с querySelectorAll
const task5Descriptions = document.querySelectorAll('#task-5 .description');

task5Descriptions.forEach((element) => {
  element.textContent = 'Новый текст';
});

// Задание 6. Добавление нового элемента в DOM
const addElementButton = document.querySelector('#add-element-button');

addElementButton.addEventListener('click', () => {
  const newParagraph = document.createElement('p');
  newParagraph.textContent = 'Новый абзац';
  document.body.appendChild(newParagraph);
});

// Задание 7. Удаление элемента
const removeElementButton = document.querySelector('#remove-element-button');

removeElementButton.addEventListener('click', () => {
  const firstDescription = document.querySelector('#task-7 .description');

  if (firstDescription) {
    firstDescription.remove();
  }
});
