const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
const themeToggle = document.querySelector('.theme-toggle');

const savedTheme = localStorage.getItem('portfolio-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.documentElement.dataset.theme = 'dark';
  themeToggle.setAttribute('aria-label', 'Switch to light mode');
}

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem('portfolio-theme', 'light');
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  } else {
    document.documentElement.dataset.theme = 'dark';
    localStorage.setItem('portfolio-theme', 'dark');
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
  }
});

function closeMenu() {
  menuToggle.classList.remove('open');
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  document.body.classList.remove('menu-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMenu();
  } else {
    menuToggle.classList.add('open');
    navLinks.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('menu-open');
  }
});

navItems.forEach(link => link.addEventListener('click', closeMenu));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', targetId);
    }
  });
});

function updateScrollState() {
  header.classList.toggle('scrolled', window.scrollY > 12);
  let currentId = 'home';
  const offset = 180;

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - offset) currentId = section.id;
  });

  navItems.forEach(link => {
    const active = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const projectModal = document.querySelector('#project-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const modalList = document.querySelector('#modal-list');
const modalPreview = document.querySelector('#project-preview');

const projectDetails = {
  'project-tour': {
    title: 'Cebu Educational Tour Portfolio',
    description: 'A professional digital portfolio documenting a three-day educational tour covering creative media, enterprise technology, cybersecurity, broadcasting, weather monitoring, public service, and cultural preservation.',
    goals: ['Document technical observations from each organization visited', 'Connect classroom IT concepts with real industry operations', 'Present key findings and personal reflections in a clear, professional format']
  },
  'project-one': {
    title: 'Project Name Placeholder',
    description: 'Add a clear description of this project’s purpose, key features, and the role you played while building it.',
    goals: ['Add the technologies and skills practiced', 'Describe the main technical challenge', 'Explain what you would improve next']
  },
  'project-two': {
    title: 'Project Name Placeholder',
    description: 'Replace this placeholder with an accurate summary of the problem addressed and the solution implemented.',
    goals: ['Add the features you created', 'Describe what you learned', 'Include the next improvement you plan']
  },
  'project-three': {
    title: 'Project Name Placeholder',
    description: 'Use this detail view for a concise, honest explanation of the project and its development process.',
    goals: ['Add the tools used', 'Explain a technical challenge', 'List the result or takeaway']
  },
  'project-dengue': {
    title: 'Dengue Watch Antique',
    description: 'A system project developed to present dengue-related monitoring information through an organized, user-friendly walkthrough of the platform and its core features.',
    goals: ['Demonstrate the system interface and primary user workflow', 'Explain how the platform organizes dengue monitoring information', 'Present the project clearly to academic evaluators and visitors']
  },
  'project-swiftguard': {
    title: 'SWIFTGUARD – Emergency Response System',
    description: 'A Figma-designed HCI 102 mobile prototype focused on quick, accessible emergency assistance. The concept prioritizes simple one-tap navigation and clear choices for requesting police or ambulance support.',
    goals: ['Present police and ambulance requests through a clear, accessible interface', 'Create one-tap emergency actions with confirmation and status feedback', 'Design the prototype around speed, readability, and minimal decision-making']
  },
  'project-triligtas': {
    title: 'TRILIGTAS – QR-Based Tricycle Safety and Monitoring',
    description: 'An academic concept for QR-based tricycle identification and passenger safety monitoring. Registered tricycles contain driver details, while reports can be reviewed by administrators with location and emergency-response context.',
    goals: ['Organize registered tricycles, driver information, reports, and monitoring statistics', 'Prototype passenger QR scanning and incident reporting interactions', 'Present location monitoring and appropriate police or ambulance response options']
  },
  'project-rebadulla': {
    title: 'REBADULLA – Veterinary Clinic Information and Assistance',
    description: 'A veterinary clinic website concept designed to help pet owners find health guidance, learn about common pet concerns, and locate nearby veterinary clinics through geographic information.',
    goals: ['Present approachable veterinary services and pet-health information', 'Organize educational articles and common concern categories', 'Display veterinarian details and geotagged clinic locations']
  },
  'project-fitness': {
    title: 'Fitness and Gym Management Website',
    description: 'A fitness and workout website concept that organizes daily routines, exercise categories, coach guidance, and practical fitness recommendations for users maintaining a consistent routine.',
    goals: ['Present clear daily workout plans and training categories', 'Provide coach guidance and instructional exercise context', 'Organize fitness tips and recommendations in an energetic, readable interface']
  }
};

document.querySelectorAll('.project-details').forEach(button => {
  button.addEventListener('click', () => {
    const data = projectDetails[button.dataset.project];
    if (!data) return;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalList.replaceChildren(...data.goals.map(item => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }));
    projectModal.showModal();
  });
});

document.querySelector('.modal-close').addEventListener('click', () => projectModal.close());
projectModal.addEventListener('click', event => {
  if (event.target === projectModal) projectModal.close();
});

const projectPreviewMarkup = {
  'project-swiftguard': '<div class="project-preview-preview preview-swift"><span>SOS</span></div>',
  'project-triligtas': '<div class="project-preview-preview preview-tri"><span>48<br><small>Tricycles</small></span><span>12<br><small>Reports</small></span><span>3<br><small>Emergencies</small></span><span>Live incident monitoring map</span></div>',
  'project-rebadulla': '<div class="project-preview-preview preview-vet"><div><strong>Pet Health Guidance</strong><br><small>Clinic locations &amp; veterinary care</small></div><div>🐾</div></div>',
  'project-fitness': '<div class="project-preview-preview preview-fitness"><span>Upper Body · 45 min</span><span>Cardio · 30 min</span><span>Today\'s Training Plan</span></div>'
};

const projectPreviewButtonHandler = document.querySelectorAll('.project-details');
projectPreviewButtonHandler.forEach(button => {
  button.addEventListener('click', () => {
    if (!modalPreview) return;
    modalPreview.innerHTML = projectPreviewMarkup[button.dataset.project] || '';
  });
});

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

function setFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  field.setAttribute('aria-describedby', `${field.id}-error`);
  error.textContent = message;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = ['name', 'email', 'subject', 'message'].map(id => document.querySelector(`#${id}`));
  let valid = true;

  fields.forEach(field => {
    const value = field.value.trim();
    let message = '';
    if (!value) message = 'Please complete this field.';
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Please enter a valid email address.';
    }
    setFieldError(field, message);
    if (message) valid = false;
  });

  if (!valid) {
    status.textContent = 'Please check the highlighted fields.';
    status.style.color = '#b83b47';
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  status.textContent = 'Form validated successfully. Connect a real form service before publishing to receive messages.';
  status.style.color = '#22a66f';
});

document.querySelector('#year').textContent = new Date().getFullYear();

const dengueDefenseAlbum = [
  { src: 'assets/839967388_1777477573369615_7786647776550314871_n.jpg', caption: 'Dengue Watch Antique — Capstone Project Team Defense' },
  { src: 'assets/744485888_27012656851745051_8476517818249120302_n.jpg', caption: 'Dengue Watch Antique — Project Presentation and Capstone Defense' },
  { src: 'assets/7691d17c-737b-452f-96f4-90a68aade430 (1).jpg', caption: 'Dengue Watch Antique — Capstone Defense Completion' }
];

const educationalTourAlbum = [
  { src: 'assets/educational-tour-cover.jpg', caption: 'Cebu Educational Tour — BS Information Technology 4A' },
  { src: 'assets/educational-tour-fizzbuzz.jpg', caption: 'Technology and public service — PAGASA Cebu, Mandaue Command Center, and Cebu City Hall' },
  { src: 'assets/educational-tour-insights.jpg', caption: 'Personal reflection — learning beyond the classroom' }
];

const galleryModal = document.querySelector('#gallery-modal');
const galleryModalImage = document.querySelector('#gallery-modal-image');
const galleryModalCaption = document.querySelector('#gallery-modal-caption');

if (galleryModal) {
  let galleryIndex = 0;
  let activeAlbum = educationalTourAlbum;

  const renderGalleryImage = () => {
    const item = activeAlbum[galleryIndex];
    galleryModalImage.src = item.src;
    galleryModalImage.alt = item.caption;
    galleryModalCaption.textContent = `${galleryIndex + 1} / ${activeAlbum.length} — ${item.caption}`;
  };

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      activeAlbum = item.dataset.galleryAlbum === 'dengue-defense'
        ? dengueDefenseAlbum
        : educationalTourAlbum;
      galleryIndex = 0;
      renderGalleryImage();
      galleryModal.showModal();
    });
  });

  document.querySelector('.gallery-modal-prev').addEventListener('click', () => {
    galleryIndex = (galleryIndex - 1 + activeAlbum.length) % activeAlbum.length;
    renderGalleryImage();
  });
  document.querySelector('.gallery-modal-next').addEventListener('click', () => {
    galleryIndex = (galleryIndex + 1) % activeAlbum.length;
    renderGalleryImage();
  });
  document.querySelector('.gallery-modal-close').addEventListener('click', () => galleryModal.close());
  galleryModal.addEventListener('click', event => {
    if (event.target === galleryModal) galleryModal.close();
  });
  document.addEventListener('keydown', event => {
    if (!galleryModal.open) return;
    if (event.key === 'ArrowLeft') document.querySelector('.gallery-modal-prev').click();
    if (event.key === 'ArrowRight') document.querySelector('.gallery-modal-next').click();
  });
}

document.querySelector('.nav-backdrop')?.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu();
});
