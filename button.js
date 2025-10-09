document.addEventListener('DOMContentLoaded', function() {
  const themeToggleButton = document.getElementById('theme-toggle-button');
  const userNameInput = document.getElementById('user-name-input');
  const greetingMessage = document.getElementById('greeting-message');
  const loadHtmlButton = document.getElementById('load-html-button');
  const htmlContentDisplay = document.getElementById('html-content-display');
  const loadJsonButton = document.getElementById('load-json-button');
  const jsonContentDisplay = document.getElementById('json-content-display');

  // Масив URL для завантаження HTML контенту
  const htmlContentUrls = [
    'https://web2025-test-data.ikto.net/autumn-note.html',
    'https://web2025-test-data.ikto.net/greeting-card.html',
    'https://web2025-test-data.ikto.net/motivation.html',
    'https://web2025-test-data.ikto.net/news-block.html',
    'https://web2025-test-data.ikto.net/traveler-greeting.html'
  ];

  // Масив URL для завантаження JSON даних
  const jsonDataUrls = [
    'https://web2025-test-data.ikto.net/comments.json',
    'https://web2025-test-data.ikto.net/news.json',
    'https://web2025-test-data.ikto.net/schedule.json'
  ];

  // Індекси поточних URL
  let currentHtmlUrlIndex = 0;
  let currentJsonUrlIndex = 0;

  // Перевіряємо, чи є збережена тема в localStorage
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
    themeToggleButton.textContent = 'Темна тема';
  } else {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
    themeToggleButton.textContent = 'Світла тема';
  }

  // Додаємо обробник події для кнопки зміни теми
  themeToggleButton.addEventListener('click', function() {
    if (document.body.classList.contains('dark-theme')) {
      // Перемикаємо на світлу тему
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      themeToggleButton.textContent = 'Темна тема';
      localStorage.setItem('theme', 'light');
    } else {
      // Перемикаємо на темну тему
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      themeToggleButton.textContent = 'Світла тема';
      localStorage.setItem('theme', 'dark');
    }
  });

  // Функція обробник для події input для поля введення імені
  function handleNameInput(event) {
    // Знаходимо контейнер виведення за його ID
    const greetingContainer = document.getElementById('greeting-message');

    // Отримуємо текст, введений користувачем
    const userName = event.target.value.trim();

    // Якщо поле пусте, то очищуємо контейнер виведення
    if (userName === '') {
      greetingContainer.textContent = '';
    } else {
      // Якщо поле заповнене, то виводимо в контейнер текст за шаблоном
      greetingContainer.textContent = `Вітаємо, ${userName}!`;
    }
  }

  // Додаємо обробник події input для поля введення імені
  userNameInput.addEventListener('input', handleNameInput);

  // Додатково додаємо обробник для keyup для більш плавної реакції
  userNameInput.addEventListener('keyup', handleNameInput);

  // Функція для завантаження HTML контенту
  async function loadHtmlContent() {
    // Блокуємо кнопку на час завантаження
    loadHtmlButton.disabled = true;
    loadHtmlButton.textContent = 'Завантаження...';

    // Показуємо індикатор завантаження
    htmlContentDisplay.innerHTML = '';
    htmlContentDisplay.classList.add('loading');
    htmlContentDisplay.textContent = 'Завантаження HTML...';

    try {
      // Виконуємо асинхронний GET запит
      const response = await fetch(htmlContentUrls[currentHtmlUrlIndex]);

      // Перевіряємо статус відповіді
      if (!response.ok) {
        throw new Error(`Помилка завантаження: ${response.status}`);
      }

      // Отримуємо текст відповіді
      const content = await response.text();

      // Поміщаємо отриманий контент в контейнер
      htmlContentDisplay.classList.remove('loading', 'error');
      htmlContentDisplay.innerHTML = content;

    } catch (error) {
      // Обробка помилок
      console.error('Помилка завантаження HTML:', error);
      htmlContentDisplay.classList.remove('loading');
      htmlContentDisplay.classList.add('error');
      htmlContentDisplay.textContent = 'Не вдалося завантажити HTML дані';
    } finally {
      // Розблоковуємо кнопку
      loadHtmlButton.disabled = false;
      loadHtmlButton.textContent = 'Завантажити HTML';

      // Переходимо до наступного URL (циклічно)
      currentHtmlUrlIndex = (currentHtmlUrlIndex + 1) % htmlContentUrls.length;
    }
  }

  // Функція для завантаження JSON даних
  async function loadJsonData() {
    // Блокуємо кнопку на час завантаження
    loadJsonButton.disabled = true;
    loadJsonButton.textContent = 'Завантаження...';

    // Показуємо індикатор завантаження
    jsonContentDisplay.innerHTML = '';
    jsonContentDisplay.classList.add('loading');
    jsonContentDisplay.textContent = 'Завантаження JSON...';

    try {
      // Виконуємо асинхронний GET запит
      const response = await fetch(jsonDataUrls[currentJsonUrlIndex]);

      // Перевіряємо статус відповіді
      if (!response.ok) {
        throw new Error(`Помилка завантаження: ${response.status}`);
      }

      // Отримуємо та декодуємо JSON дані
      const data = await response.json();

      // Створюємо та відображаємо елементи на основі отриманих даних
      jsonContentDisplay.classList.remove('loading', 'error');
      displayJsonData(data);

    } catch (error) {
      // Обробка помилок
      console.error('Помилка завантаження JSON:', error);
      jsonContentDisplay.classList.remove('loading');
      jsonContentDisplay.classList.add('error');
      jsonContentDisplay.textContent = 'Не вдалося завантажити JSON дані';
    } finally {
      // Розблоковуємо кнопку
      loadJsonButton.disabled = false;
      loadJsonButton.textContent = 'Завантажити JSON';

      // Переходимо до наступного URL (циклічно)
      currentJsonUrlIndex = (currentJsonUrlIndex + 1) % jsonDataUrls.length;
    }
  }

  // Функція для відображення JSON даних
  function displayJsonData(data) {
    // Очищаємо контейнер
    jsonContentDisplay.innerHTML = '';

    // Визначаємо тип даних та відображаємо відповідно
    if (Array.isArray(data)) {
      // Якщо дані - масив
      data.forEach(item => {
        const itemElement = createJsonItemElement(item);
        jsonContentDisplay.appendChild(itemElement);
      });
    } else if (typeof data === 'object' && data !== null) {
      // Якщо дані - об'єкт
      const itemElement = createJsonItemElement(data);
      jsonContentDisplay.appendChild(itemElement);
    } else {
      // Якщо дані іншого типу
      jsonContentDisplay.textContent = `Тип даних: ${typeof data}. Значення: ${data}`;
    }
  }

  // Функція для створення елементу на основі JSON об'єкта
  function createJsonItemElement(item) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'json-item';

    // Створюємо вміст залежно від структури об'єкта
    if (item.name || item.title) {
      // Для коментарів, новин тощо
      const title = document.createElement('h3');
      title.textContent = item.name || item.title;
      itemDiv.appendChild(title);

      if (item.author || item.user) {
        const author = document.createElement('p');
        author.className = 'author';
        author.textContent = `Автор: ${item.author || item.user}`;
        itemDiv.appendChild(author);
      }

      if (item.date || item.createdAt) {
        const date = document.createElement('p');
        date.className = 'date';
        date.textContent = `Дата: ${item.date || item.createdAt}`;
        itemDiv.appendChild(date);
      }

      if (item.text || item.content || item.comment) {
        const content = document.createElement('div');
        content.className = 'comment-text';
        content.textContent = item.text || item.content || item.comment;
        itemDiv.appendChild(content);
      }
    } else if (item.day || item.time) {
      // Для розкладу
      const title = document.createElement('h3');
      title.textContent = item.day || `Подія: ${item.event}`;
      itemDiv.appendChild(title);

      if (item.time) {
        const time = document.createElement('p');
        time.textContent = `Час: ${item.time}`;
        itemDiv.appendChild(time);
      }

      if (item.event) {
        const event = document.createElement('p');
        event.textContent = `Подія: ${item.event}`;
        itemDiv.appendChild(event);
      }

      if (item.description) {
        const description = document.createElement('p');
        description.textContent = item.description;
        itemDiv.appendChild(description);
      }
    } else {
      // Загальний випадок
      const content = document.createElement('p');
      content.textContent = JSON.stringify(item, null, 2);
      itemDiv.appendChild(content);
    }

    return itemDiv;
  }

  // Додаємо обробник події для кнопки завантаження HTML
  loadHtmlButton.addEventListener('click', loadHtmlContent);

  // Додаємо обробник події для кнопки завантаження JSON
  loadJsonButton.addEventListener('click', loadJsonData);
});
