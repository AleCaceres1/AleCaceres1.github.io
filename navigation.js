const nav = document.getElementById('links');
const menu = document.getElementById('toggle');

function openMenu(show) {
  nav.classList.toggle('open', show);
  menu.setAttribute('aria-expanded', String(show));
  menu.textContent = show ? '×' : '☰';
}

menu.addEventListener('click', () => openMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) openMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') openMenu(false);
});

const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));

function update() {
  const current = sections.findLastIndex(section =>
    section && section.getBoundingClientRect().top < 150
  );
  links.forEach((link, index) => link.classList.toggle('active', index === current));
}

window.addEventListener('scroll', update, { passive: true });
update();
