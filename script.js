// Shared interactions for all pages.
document.addEventListener('DOMContentLoaded', function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  const themeButton = document.querySelector('.theme-toggle');
  if (localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark');
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      document.body.classList.toggle('dark');
      const theme = document.body.classList.contains('dark') ? 'dark' : 'light';
      localStorage.setItem('portfolio-theme', theme);
    });
  }

  document.querySelectorAll('.copy-button').forEach(function (button) {
    button.addEventListener('click', async function () {
      const code = button.parentElement.querySelector('code');
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.innerText);
        button.textContent = 'Copied!';
      } catch (error) {
        button.textContent = 'Select code';
      }
      setTimeout(function () { button.textContent = 'Copy'; }, 1400);
    });
  });


  // Filter hobby cards by watching or playing activities.
  const hobbyButtons = document.querySelectorAll('.hobby-filter');
  const hobbyCards = document.querySelectorAll('.hobby-card');
  hobbyButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selected = button.dataset.filter;
      hobbyButtons.forEach(function (item) { item.classList.toggle('active', item === button); });
      hobbyCards.forEach(function (card) {
        card.hidden = selected !== 'all' && card.dataset.kind !== selected;
      });
    });
  });

  const searchConfigs = [
    { input: 'htmlSearch', grid: 'htmlCards', count: 'htmlCount' },
    { input: 'cssSearch', grid: 'cssCards', count: 'cssCount' },
    { input: 'jsSearch', grid: 'jsCards', count: 'jsCount' }
  ];
  searchConfigs.forEach(function (config) {
    const input = document.getElementById(config.input);
    const grid = document.getElementById(config.grid);
    const count = document.getElementById(config.count);
    if (!input || !grid) return;
    const cards = Array.from(grid.querySelectorAll('.cheat-card'));
    input.addEventListener('input', function () {
      const term = input.value.toLowerCase().trim();
      let visible = 0;
      cards.forEach(function (card) {
        const matches = card.innerText.toLowerCase().includes(term);
        card.hidden = !matches;
        if (matches) visible++;
      });
      if (count) count.textContent = visible + (visible === 1 ? ' topic' : ' topics');
      let empty = grid.querySelector('.no-results');
      if (visible === 0 && !empty) {
        empty = document.createElement('p');
        empty.className = 'no-results';
        empty.textContent = 'No matching notes found. Try another search.';
        grid.appendChild(empty);
      } else if (visible > 0 && empty) empty.remove();
    });
  });
});
