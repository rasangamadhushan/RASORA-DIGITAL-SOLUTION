/* =========================================================
   RASORA DIGITAL SOLUTIONS
   Modern portfolio interactions
   ========================================================= */

document.documentElement.classList.add('js-ready');

const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const primaryNav = document.getElementById('primaryNav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const videoModalTitle = document.getElementById('videoModalTitle');
const openVideoExternal = document.getElementById('openVideoExternal');
const modalClose = document.getElementById('modalClose');
const projectButtons = document.querySelectorAll('.project-open');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mobile navigation ---------- */
function closeNavigation() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.classList.remove('active');
  primaryNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.forEach((link) => link.addEventListener('click', closeNavigation));

  document.addEventListener('click', (event) => {
    const clickedInside = primaryNav.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInside) closeNavigation();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) closeNavigation();
  });
}

/* ---------- Header, page progress and back-to-top ---------- */
function updateScrollUI() {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

  if (header) header.classList.toggle('scrolled', scrollTop > 24);
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('show', scrollTop > 520);
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('load', updateScrollUI);
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
}

/* ---------- Reveal-on-scroll animations ---------- */
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

/* ---------- Active navigation link ---------- */
const observedSections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', isActive);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  observedSections.forEach((section) => sectionObserver.observe(section));
}

/* ---------- Video project modal ---------- */
let lastFocusedElement = null;

function openVideoModal(videoUrl, title) {
  if (!videoModal || !videoFrame || !videoUrl) return;

  lastFocusedElement = document.activeElement;
  videoModalTitle.textContent = title || 'Project preview';
  openVideoExternal.href = videoUrl;
  videoFrame.src = videoUrl;
  videoModal.classList.add('is-open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalClose.focus();
}

function closeVideoModal() {
  if (!videoModal || !videoFrame) return;

  videoModal.classList.remove('is-open');
  videoModal.setAttribute('aria-hidden', 'true');
  videoFrame.src = '';
  openVideoExternal.href = '#';
  document.body.classList.remove('modal-open');

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

projectButtons.forEach((button) => {
  button.addEventListener('click', () => {
    openVideoModal(button.dataset.video, button.dataset.title);
  });
});

if (modalClose) modalClose.addEventListener('click', closeVideoModal);
if (videoModal) {
  videoModal.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', closeVideoModal);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && videoModal?.classList.contains('is-open')) {
    closeVideoModal();
  }
});

/* ---------- Current year ---------- */
const currentYear = document.getElementById('currentYear');
if (currentYear) currentYear.textContent = new Date().getFullYear();

/* ---------- RASORA hero service slideshow ---------- */
const heroCarousel = document.getElementById('heroCarousel');

if (heroCarousel) {
  const heroSlides = [...heroCarousel.querySelectorAll('.hero-slide')];
  const heroDots = [...heroCarousel.querySelectorAll('[data-slide-to]')];
  const heroPrev = heroCarousel.querySelector('[data-carousel-prev]');
  const heroNext = heroCarousel.querySelector('[data-carousel-next]');
  const heroSlideTitle = document.getElementById('heroSlideTitle');
  const heroSlideCount = document.getElementById('heroSlideCount');
  const heroAutoDelay = 9500;
  let heroActiveIndex = 0;
  let heroAutoTimer = null;
  let heroIsPaused = false;

  function showHeroSlide(index) {
    heroActiveIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === heroActiveIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    heroDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === heroActiveIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-pressed', String(isActive));
    });

    const activeSlide = heroSlides[heroActiveIndex];
    if (heroSlideTitle) heroSlideTitle.textContent = activeSlide.dataset.title || 'RASORA Digital Solutions';
    if (heroSlideCount) {
      heroSlideCount.textContent = `${String(heroActiveIndex + 1).padStart(2, '0')} / ${String(heroSlides.length).padStart(2, '0')}`;
    }
  }

  function stopHeroAuto() {
    if (heroAutoTimer) {
      window.clearInterval(heroAutoTimer);
      heroAutoTimer = null;
    }
  }

  function startHeroAuto() {
    stopHeroAuto();
    if (reducedMotion || heroIsPaused || document.hidden || heroSlides.length < 2) return;
    heroAutoTimer = window.setInterval(() => {
      showHeroSlide(heroActiveIndex + 1);
    }, heroAutoDelay);
  }

  function goToHeroSlide(index) {
    showHeroSlide(index);
    startHeroAuto();
  }

  heroPrev?.addEventListener('click', () => goToHeroSlide(heroActiveIndex - 1));
  heroNext?.addEventListener('click', () => goToHeroSlide(heroActiveIndex + 1));

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const requestedIndex = Number(dot.dataset.slideTo);
      if (Number.isInteger(requestedIndex)) goToHeroSlide(requestedIndex);
    });
  });

  heroCarousel.addEventListener('mouseenter', () => {
    heroIsPaused = true;
    stopHeroAuto();
  });

  heroCarousel.addEventListener('mouseleave', () => {
    heroIsPaused = false;
    startHeroAuto();
  });

  heroCarousel.addEventListener('focusin', () => {
    heroIsPaused = true;
    stopHeroAuto();
  });

  heroCarousel.addEventListener('focusout', (event) => {
    if (!heroCarousel.contains(event.relatedTarget)) {
      heroIsPaused = false;
      startHeroAuto();
    }
  });

  heroCarousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToHeroSlide(heroActiveIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToHeroSlide(heroActiveIndex + 1);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopHeroAuto();
    else startHeroAuto();
  });

  showHeroSlide(0);
  startHeroAuto();
}
