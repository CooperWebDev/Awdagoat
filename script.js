const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function setTheme(theme) {
  if (theme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = 'Light mode';
  } else {
    body.classList.remove('dark-mode');
    themeToggle.textContent = 'Dark mode';
  }
  localStorage.setItem('linktree-theme', theme);
}

const savedTheme = localStorage.getItem('linktree-theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
  setTheme(nextTheme);
});

const emailButton = document.getElementById('emailButton');
emailButton.addEventListener('click', (event) => {
  event.preventDefault();
  navigator.clipboard.writeText('hello@example.com').then(() => {
    const originalText = emailButton.querySelector('span').textContent;
    emailButton.querySelector('span').textContent = 'Copied!';
    setTimeout(() => {
      emailButton.querySelector('span').textContent = originalText;
      window.location.href = 'mailto:hello@example.com';
    }, 900);
  }).catch(() => {
    window.location.href = 'mailto:hello@example.com';
  });
});
