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

// Preview the alternate portrait after five seconds in view; allow hover and manual toggling.
const portraitWrap = document.querySelector('.home-hero__portrait-wrap');
if (portraitWrap) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isHovering = false;
  let isPinned = false;
  let isAutoPreviewing = false;
  let hasClicked = false;
  let revealTimer;
  let resetTimer;

  const updatePortrait = () => {
    portraitWrap.classList.toggle('is-cheese', isHovering || isPinned || isAutoPreviewing);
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
    hasClicked = true;
    window.clearTimeout(revealTimer);
    window.clearTimeout(resetTimer);
    isAutoPreviewing = false;
    isPinned = !isPinned;
    updatePortrait();

    if (isPinned && !isHovering && !reduceMotion) {
      portraitWrap.classList.remove('is-flash');
      void portraitWrap.offsetWidth;
      portraitWrap.classList.add('is-flash');
    }
  });

  const scheduleReveal = () => {
    if (hasClicked || reduceMotion) return;
    revealTimer = window.setTimeout(() => {
      isAutoPreviewing = true;
      updatePortrait();
      resetTimer = window.setTimeout(() => {
        isAutoPreviewing = false;
        updatePortrait();
      }, 2200);
    }, 5000);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || entries[0].intersectionRatio < 0.5) return;
      observer.disconnect();
      scheduleReveal();
    }, { threshold: 0.5 });
    observer.observe(portraitWrap);
  } else {
    scheduleReveal();
  }
}

// Show full internship details on mouse hover; let clicks pin them open.
document.querySelectorAll('.timeline-item details').forEach((details) => {
  const summary = details.querySelector('summary');
  let isHovering = false;
  let isPinned = false;

  details.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    isHovering = true;
    details.open = true;
  });

  details.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    isHovering = false;
    if (!isPinned) details.open = false;
  });

  summary.addEventListener('click', (event) => {
    event.preventDefault();
    isPinned = !isPinned;
    details.open = isPinned || isHovering;
  });
});
