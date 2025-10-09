document.addEventListener('DOMContentLoaded', function() {
  const themeToggleButton = document.getElementById('theme-toggle-button');
  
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
  
  // Додаємо обробник події для кнопки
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
});