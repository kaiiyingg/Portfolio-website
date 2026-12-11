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
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let typingTimer;
  let wasInView = false;

  const typeName = () => {
    window.clearInterval(typingTimer);
    typedName.textContent = '';
    typedName.classList.remove('is-complete');
    let character = 0;
    typingTimer = window.setInterval(() => {
      character += 1;
      typedName.textContent = fullName.slice(0, character);
      if (character === fullName.length) {
        window.clearInterval(typingTimer);
        typedName.classList.add('is-complete');
      }
    }, 115);
  };

  if (reduceMotion) {
    typedName.classList.add('is-complete');
  } else if ('IntersectionObserver' in window) {
    typedName.textContent = '';
    const observer = new IntersectionObserver(([entry]) => {
      const isInView = entry.intersectionRatio >= 0.25;
      if (isInView && !wasInView) typeName();
      wasInView = isInView;
    }, { threshold: [0, 0.25] });
    observer.observe(document.querySelector('.home-hero'));
  } else {
    typeName();
  }
}

// Alternate the portrait every three seconds while it is in view.
const portraitWrap = document.querySelector('.home-hero__portrait-wrap');
if (portraitWrap) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isHovering = false;
  let isAlternate = false;
  let isInView = false;
  let cycleTimer;

  const updatePortrait = () => {
    const showsAlternate = isHovering !== isAlternate;
    portraitWrap.classList.toggle('is-cheese', showsAlternate);
    portraitWrap.setAttribute('aria-pressed', String(showsAlternate));
  };

  const stopCycle = () => {
    window.clearInterval(cycleTimer);
    cycleTimer = undefined;
  };

  const startCycle = () => {
    if (reduceMotion || !isInView || document.hidden || cycleTimer) return;
    cycleTimer = window.setInterval(() => {
      isAlternate = !isAlternate;
      updatePortrait();
    }, 3000);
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
    isAlternate = !isAlternate;
    updatePortrait();
    stopCycle();
    startCycle();

    if (isAlternate && !isHovering && !reduceMotion) {
      portraitWrap.classList.remove('is-flash');
      void portraitWrap.offsetWidth;
      portraitWrap.classList.add('is-flash');
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isInView = entries[0].intersectionRatio >= 0.5;
      if (isInView) startCycle();
      else stopCycle();
    }, { threshold: [0, 0.5] });
    observer.observe(portraitWrap);
  } else {
    isInView = true;
    startCycle();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCycle();
    else startCycle();
  });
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
