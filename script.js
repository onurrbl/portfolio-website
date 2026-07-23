const menuIcon = document.getElementById('menu-icon');
const navLinks = document.querySelector('.nav-links');

if (menuIcon && navLinks) {
  menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

const projects = {
  ecommerce: {
    title: 'Full Stack E-commerce Website',
    stack: ['Vue.js', 'Django'],
    description: [
      'A full-stack e-commerce platform built with Vue.js on the frontend and Django on the backend. The project focuses on clean product browsing, a smooth checkout flow, and a responsive layout that works across desktop and mobile.',
      'The storefront includes category navigation, product detail pages, cart management, and an admin-friendly structure for managing inventory and orders. UI components were designed for clarity and fast interaction, with attention to spacing, typography, and visual hierarchy.',
    ],
    screenshots: [
      {
        src: 'media/image.png',
        alt: 'Full Stack E-commerce Website homepage screenshot',
      },
    ],
  },
  filmlog: {
    title: 'Filmlog',
    stack: ['React', 'MongoDB', 'Express', 'Node.js', 'Webpack', 'React Redux'],
    description: [
      'Filmlog is a MERN stack application for tracking films you have watched and saving titles you want to see later. Users can browse popular movies, build personal watchlists, and manage their film history from a modern, dark-themed interface.',
      'The frontend is built with React and React Redux for predictable state management across pages like the homepage, film listings, and user-specific collections. Webpack handles bundling and development workflow, while Express and Node.js power the REST API.',
      'MongoDB stores user accounts, film data, ratings, and watchlist entries. The app emphasizes discoverability, clean card-based layouts, and a polished hero section that communicates the product purpose at a glance.',
    ],
    link: {
      url: 'https://mern-stack-letterboxd-clone-app-xi.vercel.app/',
      label: 'View live demo',
    },
    screenshots: [
      {
        src: 'media/mern_stack_screenshot.png',
        alt: 'Filmlog homepage with popular films grid',
      },
      {
        src: 'media/mern_stack_Screenshot2.png',
        alt: 'Filmlog film browsing and detail view',
      },
      {
        src: 'media/mern_stack_screenshot3.png',
        alt: 'Filmlog user watchlist and profile screens',
      },
    ],
  },
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('project-modal-title');
const modalStack = document.querySelector('.project-modal-stack');
const modalDescription = document.querySelector('.project-modal-description');
const modalGallery = document.querySelector('.project-modal-gallery');
const projectCards = document.querySelectorAll('.project-card[data-project]');

function renderStack(stack) {
  modalStack.innerHTML = stack
    .map((tech) => `<span class="project-tag">${tech}</span>`)
    .join('');
}

function renderDescription(project) {
  const paragraphs = project.description
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join('');

  const linkHtml = project.link
    ? `<p class="project-modal-link"><a href="${project.link.url}" target="_blank" rel="noopener noreferrer">${project.link.label}</a></p>`
    : '';

  modalDescription.innerHTML = paragraphs + linkHtml;
}

function renderGallery(screenshots) {
  modalGallery.innerHTML = screenshots
    .map(
      (shot) => `
        <figure class="project-modal-shot">
          <img src="${shot.src}" alt="${shot.alt}" loading="lazy">
        </figure>
      `
    )
    .join('');
}

function openProjectModal(projectId) {
  const project = projects[projectId];
  if (!project || !modal) return;

  modalTitle.textContent = project.title;
  renderStack(project.stack);
  renderDescription(project);
  renderGallery(project.screenshots);

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  const dialog = modal.querySelector('.project-modal-dialog');
  dialog?.scrollTo(0, 0);
}

function closeProjectModal() {
  if (!modal) return;

  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => {
    openProjectModal(card.dataset.project);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

modal?.querySelectorAll('[data-close-modal]').forEach((element) => {
  element.addEventListener('click', closeProjectModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-open')) {
    closeProjectModal();
  }
});
