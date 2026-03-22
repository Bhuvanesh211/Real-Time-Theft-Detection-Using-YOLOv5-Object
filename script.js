const root = document.body;
const toggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light') {
  root.classList.add('light');
  toggle.textContent = '☀️';
}

toggle?.addEventListener('click', () => {
  root.classList.toggle('light');
  const isLight = root.classList.contains('light');
  toggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
