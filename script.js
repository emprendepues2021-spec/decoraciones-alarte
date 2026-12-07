const siteConfig = window.ALARTE_CONFIG || {};
const locationConfig = siteConfig.location || {};
const whatsappNumber = siteConfig.whatsappNumber || '573108970782';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    navigation.classList.remove('is-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Business contact and location values live in config.js so a future update is made once.
document.querySelectorAll('[data-location-link="directions"]').forEach((link) => {
  if (locationConfig.directionsUrl) link.href = locationConfig.directionsUrl;
});
document.querySelectorAll('[data-location-link="maps"]').forEach((link) => {
  if (locationConfig.mapsUrl) link.href = locationConfig.mapsUrl;
});
document.querySelectorAll('[data-location-address]').forEach((address) => {
  if (locationConfig.address) address.textContent = locationConfig.address;
});
const mapFrame = document.querySelector('.map-frame iframe');
if (mapFrame && locationConfig.embedUrl) mapFrame.src = locationConfig.embedUrl;

document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
  try {
    const url = new URL(link.href);
    url.pathname = `/${whatsappNumber}`;
    link.href = url.toString();
  } catch {
    // Keep the static link if the browser cannot parse it.
  }
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const details = [
      `Hola, soy ${form.get('name')}.`,
      `Me interesa: ${form.get('product')}.`,
      form.get('message') ? `Detalles: ${form.get('message')}` : '',
      'Quisiera conversar sobre una cotización.'
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details)}`, '_blank', 'noopener,noreferrer');
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.hero-content, .section-heading, .products-grid .product-card, .process-grid li, .project-heading, .gallery-tools, .gallery-item, .gallery-cta, .videos-heading, .video-card, .story-copy, .blog-card, .contact-heading, .contact-form, .location-map'
  );
  revealTargets.forEach((target) => target.setAttribute('data-reveal', ''));
  document.body.classList.add('motion-ready');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const galleryFilterButtons = Array.from(document.querySelectorAll('.gallery-filter'));
const galleryCount = document.querySelector('[data-gallery-count]');
const galleryEmpty = document.querySelector('[data-gallery-empty]');
let activeGalleryFilter = 'todos';
let galleryFilterTimer;

const projectQuote = document.querySelector('[data-project-quote]');
if (projectQuote) {
  const quoteText = 'Hola, quiero cotizar un proyecto con Decoraciones Alarte.';
  projectQuote.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quoteText)}`;
}

function applyGalleryFilter(filter) {
  activeGalleryFilter = filter;
  galleryFilterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  window.clearTimeout(galleryFilterTimer);
  galleryItems.forEach((item) => item.classList.add('is-filtering-out'));
  galleryFilterTimer = window.setTimeout(() => {
    let visibleCount = 0;
    galleryItems.forEach((item) => {
      const isVisible = filter === 'todos' || item.dataset.category === filter;
      item.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    if (galleryCount) {
      galleryCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'fotografía' : 'fotografías'}`;
    }
    if (galleryEmpty) galleryEmpty.hidden = visibleCount !== 0;
    window.requestAnimationFrame(() => {
      galleryItems.forEach((item) => item.classList.remove('is-filtering-out'));
    });
  }, reduceMotion ? 0 : 180);
}

galleryFilterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.filter !== activeGalleryFilter) applyGalleryFilter(button.dataset.filter);
  });
});

const lightbox = document.querySelector('.gallery-lightbox');
if (lightbox && galleryItems.length) {
  const lightboxImage = lightbox.querySelector('.lightbox-image');
  const lightboxCategory = lightbox.querySelector('[data-lightbox-category]');
  const lightboxDescription = lightbox.querySelector('[data-lightbox-description]');
  const lightboxPosition = lightbox.querySelector('[data-lightbox-position]');
  const closeButton = lightbox.querySelector('.lightbox-close');
  const previousButton = lightbox.querySelector('.lightbox-previous');
  const nextButton = lightbox.querySelector('.lightbox-next');
  const imageWrap = lightbox.querySelector('.lightbox-image-wrap');
  let currentItem = null;
  let savedScrollY = 0;
  let touchStartX = null;
  let touchStartY = null;

  const visibleItems = () => galleryItems.filter((item) => !item.hidden);

  function showItem(item) {
    const visible = visibleItems();
    const currentIndex = visible.indexOf(item);
    if (currentIndex < 0) return;
    currentItem = item;
    const thumbnail = item.querySelector('img');
    lightboxImage.src = thumbnail.currentSrc || thumbnail.src;
    lightboxImage.alt = thumbnail.alt;
    lightboxCategory.textContent = item.dataset.categoryLabel || '';
    lightboxDescription.textContent = item.dataset.description || '';
    lightboxPosition.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
    previousButton.disabled = visible.length < 2;
    nextButton.disabled = visible.length < 2;
  }

  function navigateGallery(direction) {
    const visible = visibleItems();
    if (visible.length < 2 || !currentItem) return;
    const currentIndex = visible.indexOf(currentItem);
    const nextIndex = (currentIndex + direction + visible.length) % visible.length;
    showItem(visible[nextIndex]);
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      if (typeof lightbox.showModal !== 'function') {
        window.open(item.querySelector('img').src, '_blank', 'noopener,noreferrer');
        return;
      }
      showItem(item);
      savedScrollY = window.scrollY;
      document.body.style.setProperty('--gallery-scroll-top', `-${savedScrollY}px`);
      document.body.classList.add('gallery-lock-scroll');
      lightbox.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => lightbox.close());
  previousButton.addEventListener('click', () => navigateGallery(-1));
  nextButton.addEventListener('click', () => navigateGallery(1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    document.body.classList.remove('gallery-lock-scroll');
    document.body.style.removeProperty('--gallery-scroll-top');
    window.scrollTo(0, savedScrollY);
    currentItem = null;
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navigateGallery(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navigateGallery(1);
    }
  });
  imageWrap.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });
  imageWrap.addEventListener('touchend', (event) => {
    if (touchStartX === null || touchStartY === null) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY)) {
      navigateGallery(deltaX < 0 ? 1 : -1);
    }
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });
}
