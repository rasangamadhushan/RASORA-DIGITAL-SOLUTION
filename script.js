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