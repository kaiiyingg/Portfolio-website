const menuButton = document.querySelector('.header__main-ham-menu-cont');
const mobileMenu = document.querySelector('.header__sm-menu');
const openIcon = document.querySelector('.header__main-ham-menu');
const closeIcon = document.querySelector('.header__main-ham-menu-close');

function setMenuOpen(isOpen) {
  mobileMenu.classList.toggle('header__sm-menu--active', isOpen);
  openIcon.classList.toggle('d-none', isOpen);
  closeIcon.classList.toggle('d-none', !isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1050) setMenuOpen(false);
});

const typedName = document.querySelector('.hero-typed');
if (typedName) {
  const fullName = typedName.dataset.text;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedName.classList.add('is-complete');
  } else {
    typedName.classList.remove('is-complete');
    typedName.textContent = '';
    let character = 0;
    const typing = window.setInterval(() => {
      character += 1;
      typedName.textContent = fullName.slice(0, character);
      if (character === fullName.length) {
        window.clearInterval(typing);
        typedName.classList.add('is-complete');
      }
    }, 115);
  }
}
