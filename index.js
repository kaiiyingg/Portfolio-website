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

// Hero portrait: preview on mouse hover, or keep it visible after activation.
const portraitWrap = document.querySelector('.home-hero__portrait-wrap');
if (portraitWrap) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isHovering = false;
  let isPinned = false;

  const updatePortrait = () => {
    portraitWrap.classList.toggle('is-cheese', isHovering || isPinned);
    portraitWrap.setAttribute('aria-pressed', String(isPinned));
  };

  portraitWrap.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    isHovering = true;
    updatePortrait();
  });

  portraitWrap.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    isHovering = false;
    updatePortrait();
  });

  portraitWrap.addEventListener('click', () => {
    isPinned = !isPinned;
    updatePortrait();

    if (isPinned && !isHovering && !reduceMotion) {
      portraitWrap.classList.remove('is-flash');
      void portraitWrap.offsetWidth;
      portraitWrap.classList.add('is-flash');
    }
  });
}
