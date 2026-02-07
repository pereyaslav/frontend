document.addEventListener('DOMContentLoaded', () => {
    // 1. Знаходимо кнопку
  const button = document.querySelector('.dark-mode-btn');
      // 2. Знаходимо header і footer
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');
 
  // 3. Додаємо перевірку кліку по кнопці
  button.onclick = () => {
      // 4. Змінюємо стилі при кліку
      // body
      document.body.style.backgroundColor = '#0b0c10';
      document.body.style.color = '#c5c6c7';
     // header
      header.style.backgroundColor = '#1f2833';
      header.style.color = '#66fcf1';
     // footer
      footer.style.backgroundColor = '#1f2833';
      footer.style.color = '#66fcf1';
      // кнопка
      button.style.backgroundColor = '#45a29e';
      button.style.color = '#0b0c10';
  };


});
