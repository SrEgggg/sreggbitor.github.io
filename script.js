// ============================================================================
// Mobile Navigation Menu
// ============================================================================
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.header')) closeMenu();
  });

  window.matchMedia('(min-width: 851px)').addEventListener('change', closeMenu);
}

// ============================================================================
// Footer Year
// ============================================================================
const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ============================================================================
// Theme Toggle
// ============================================================================
const themeButton = document.querySelector('.theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let chosenTheme = false;

try {
  chosenTheme = ['light', 'dark'].includes(localStorage.getItem('bitor-theme'));
} catch (_) {
  /* Storage is optional. */
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (!themeButton) return;
  const next = theme === 'dark' ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${next} mode`);
  themeButton.title = `Switch to ${next} mode`;
  const themeLabel = themeButton.querySelector('.theme-label');
  const themeIcon = themeButton.querySelector('.theme-icon');
  if (themeLabel) themeLabel.textContent = next === 'dark' ? 'Dark' : 'Light';
  if (themeIcon) themeIcon.textContent = next === 'dark' ? '☾' : '☀';
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) themeColorMeta.content = theme === 'dark' ? '#191c19' : '#f5f3ec';
}

applyTheme(document.documentElement.dataset.theme || 'light');

if (themeButton) {
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    chosenTheme = true;
    applyTheme(theme);
    try {
      localStorage.setItem('bitor-theme', theme);
    } catch (_) {
      /* Storage is optional. */
    }
  });
}

systemTheme.addEventListener('change', event => {
  if (!chosenTheme) applyTheme(event.matches ? 'dark' : 'light');
});

// ============================================================================
// Scroll Reveal & Active Navigation Tracking
// ============================================================================
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('arrived');
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document
    .querySelectorAll('.section-heading, .project-card, .education-entry, .achievement-card, .creator-art, .skills-grid article')
    .forEach(el => reveal.observe(el));
}

const pageSections = [...document.querySelectorAll('main > section[id]')];
const navLinks = navigation ? [...navigation.querySelectorAll('a')] : [];

if ('IntersectionObserver' in window && pageSections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    const active = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (!active) return;

    navLinks.forEach(link => {
      if (link.getAttribute('href') === '#' + active.target.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, { rootMargin: '-80px 0px -55% 0px', threshold: 0 });

  pageSections.forEach(section => sectionObserver.observe(section));
}

// ============================================================================
// Copy Email Action
// ============================================================================
const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
let copyReset;

if (copyButton && copyStatus) {
  copyButton.addEventListener('click', async () => {
    clearTimeout(copyReset);
    try {
      await navigator.clipboard.writeText('sreggg99@gmail.com');
      copyStatus.textContent = 'Email copied!';
    } catch (_) {
      copyStatus.textContent = 'Please select and copy the email address above.';
    }
    copyReset = setTimeout(() => {
      copyStatus.textContent = '';
    }, 5000);
  });
}

// ============================================================================
// Project Gallery & Overview Grid
// ============================================================================
const gallery = document.querySelector('.project-gallery');

if (gallery) {
  const projectCards = [...gallery.querySelectorAll('.project-card')];
  const previousProject = document.querySelector('.gallery-prev');
  const nextProject = document.querySelector('.gallery-next');
  const galleryButtons = document.querySelector('.gallery-buttons');
  const galleryDotsContainer = document.querySelector('.gallery-dots');
  const galleryStatus = document.querySelector('.gallery-status');
  const projectsSection = document.querySelector('#projects');
  const overviewButton = document.querySelector('.view-all-projects');
  const galleryHint = document.querySelector('#gallery-hint');

  if (galleryButtons) {
    galleryButtons.hidden = projectCards.length < 2;
  }

  const galleryDots = projectCards.map((card, index) => {
    const dot = document.createElement('button');
    const headingText = card.querySelector('h3')?.textContent || `Project ${index + 1}`;
    dot.type = 'button';
    dot.textContent = card.dataset.galleryLabel || headingText;
    dot.setAttribute('aria-label', 'Show ' + headingText.replace(/[\[\]]/g, ''));
    dot.setAttribute('aria-controls', 'project-gallery');
    dot.addEventListener('click', () => showProject(index));
    if (galleryDotsContainer) galleryDotsContainer.append(dot);
    return dot;
  });

  function projectPosition(card) {
    return card.getBoundingClientRect().left - gallery.getBoundingClientRect().left + gallery.scrollLeft;
  }

  function currentProjectIndex() {
    let closest = 0;
    projectCards.forEach((card, index) => {
      if (Math.abs(projectPosition(card) - gallery.scrollLeft) < Math.abs(projectPosition(projectCards[closest]) - gallery.scrollLeft)) {
        closest = index;
      }
    });
    return closest;
  }

  function updateGallery() {
    if (gallery.classList.contains('show-all') || !projectCards.length) return;
    const index = currentProjectIndex();
    if (previousProject) previousProject.disabled = index === 0;
    if (nextProject) nextProject.disabled = index === projectCards.length - 1;
    if (galleryStatus) galleryStatus.textContent = projectCards[index].querySelector('h3')?.textContent || '';
    galleryDots.forEach((dot, dotIndex) => dot.setAttribute('aria-pressed', String(dotIndex === index)));
  }

  function showProject(index) {
    if (!projectCards.length) return;
    if (gallery.classList.contains('show-all')) {
      projectCards[index].scrollIntoView({
        behavior: motionPreference.matches ? 'instant' : 'smooth',
        block: 'start'
      });
      return;
    }
    const clampedIndex = Math.max(0, Math.min(projectCards.length - 1, index));
    gallery.scrollTo({
      left: projectPosition(projectCards[clampedIndex]),
      behavior: motionPreference.matches ? 'instant' : 'smooth'
    });
  }

  if (previousProject) {
    previousProject.addEventListener('click', () => showProject(currentProjectIndex() - 1));
  }
  if (nextProject) {
    nextProject.addEventListener('click', () => showProject(currentProjectIndex() + 1));
  }

  gallery.addEventListener('keydown', event => {
    if (event.target !== gallery || gallery.classList.contains('show-all')) return;
    const keys = {
      ArrowRight: currentProjectIndex() + 1,
      ArrowLeft: currentProjectIndex() - 1,
      Home: 0,
      End: projectCards.length - 1
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    showProject(keys[event.key]);
  });

  let galleryScrollTimer;
  gallery.addEventListener('scroll', () => {
    clearTimeout(galleryScrollTimer);
    galleryScrollTimer = setTimeout(updateGallery, 120);
  }, { passive: true });

  window.addEventListener('resize', updateGallery);
  updateGallery();

  if (overviewButton) {
    overviewButton.hidden = false;
    overviewButton.addEventListener('click', () => {
      const expanded = gallery.classList.toggle('show-all');
      if (projectsSection) projectsSection.classList.toggle('overview-active', expanded);
      overviewButton.setAttribute('aria-pressed', String(expanded));
      overviewButton.textContent = expanded ? 'Back to scrolling gallery' : 'View all projects';
      if (galleryButtons) galleryButtons.hidden = expanded || projectCards.length < 2;
      if (galleryHint) {
        galleryHint.textContent = expanded
          ? 'All four projects are shown below.'
          : 'Swipe, use the arrows, or choose a project above.';
      }
      if (expanded) {
        if (galleryStatus) galleryStatus.textContent = `Showing all ${projectCards.length} projects`;
        galleryDots.forEach(dot => dot.setAttribute('aria-pressed', 'false'));
      } else {
        gallery.scrollTo({ left: 0, behavior: 'instant' });
        updateGallery();
      }
    });
  }
}

// ============================================================================
// Certificates Expand / Collapse Toggle
// ============================================================================
const certificateGrid = document.querySelector('#certificate-grid');
const extraCertificates = certificateGrid ? [...certificateGrid.querySelectorAll('.extra-certificate')] : [];
const certificatesButton = document.querySelector('.view-all-certificates');
const certificatesSummary = document.querySelector('.certificates-summary');

if (certificateGrid && certificatesButton && extraCertificates.length > 0) {
  const allCertificates = certificateGrid.querySelectorAll('.achievement-card');
  const totalCount = allCertificates.length;
  const featuredCount = totalCount - extraCertificates.length;

  function syncCertificatesState(expanded) {
    certificateGrid.classList.toggle('is-collapsed', !expanded);
    certificatesButton.setAttribute('aria-expanded', String(expanded));
    certificatesButton.textContent = expanded
      ? 'Show fewer certificates'
      : `See all certificates (${totalCount})`;

    if (certificatesSummary) {
      certificatesSummary.textContent = expanded
        ? `Showing all ${totalCount} certificates.`
        : `Showing ${featuredCount} featured of ${totalCount} certificates.`;
    }

    if (expanded) {
      extraCertificates.forEach(card => card.classList.add('arrived'));
    }
  }

  certificatesButton.hidden = false;
  syncCertificatesState(false);

  certificatesButton.addEventListener('click', () => {
    const willExpand = certificateGrid.classList.contains('is-collapsed');
    syncCertificatesState(willExpand);
  });
}
