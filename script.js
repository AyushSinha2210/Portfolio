// ========== Static Hero Title ========== 
function initHeroTitle() {
  const el = document.getElementById('typingTitle');
  if (!el) return;
  el.textContent = 'ML Engineer & Data Analyst';
}
// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initCustomCursor();
  initHeroTitle();
  initNameTypingEffect();
  initTypingEffect();
  initScrollReveal();
  initNavbar();
  initSkillBars();
  initCountUp();
});

// ========== Custom Cursor ==========
function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.getElementById('customCursor');
  const ring = document.getElementById('customCursorRing');
  if (!cursor || !ring) return;

  const body = document.body;
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, .cursor-pointer';

  body.classList.add('custom-cursor-enabled');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  function setCursorState(isHovering) {
    cursor.classList.toggle('is-hovering', isHovering);
    ring.classList.toggle('is-hovering', isHovering);
  }

  function updateCursorPosition() {
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(updateCursorPosition);
  }

  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    body.classList.add('custom-cursor-visible');
    setCursorState(Boolean(event.target.closest(interactiveSelector)));
  });

  document.addEventListener('mouseover', (event) => {
    setCursorState(Boolean(event.target.closest(interactiveSelector)));
  });

  document.addEventListener('mousedown', () => {
    cursor.classList.add('is-pressed');
    ring.classList.add('is-pressed');
  });

  document.addEventListener('mouseup', () => {
    cursor.classList.remove('is-pressed');
    ring.classList.remove('is-pressed');
  });

  document.addEventListener('mouseleave', () => {
    body.classList.remove('custom-cursor-visible');
  });

  document.addEventListener('mouseenter', () => {
    body.classList.add('custom-cursor-visible');
  });

  updateCursorPosition();
}

// ========== Name Typing Effect ==========
function initNameTypingEffect() {
  const firstNameEl = document.getElementById('animatedName');
  const lastNameEl = document.getElementById('animatedName2');
  if (!firstNameEl || !lastNameEl) return;

  const firstName = firstNameEl.textContent.trim();
  const lastName = lastNameEl.textContent.trim();
  const fullName = `${firstName} ${lastName}`;
  let charIdx = 0;

  firstNameEl.textContent = '';
  lastNameEl.textContent = '';

  function type() {
    const typedText = fullName.slice(0, charIdx);
    const [typedFirstName = '', typedLastName = ''] = typedText.split(' ');

    firstNameEl.textContent = typedFirstName;
    lastNameEl.textContent = typedLastName;
    charIdx++;

    if (charIdx <= fullName.length) {
      setTimeout(type, 120);
    }
  }

  type();
}

// ========== Typing Effect ==========
function initTypingEffect() {
  const el = document.getElementById('typingText');
  const titles = [
    'ML Engineer',
    'Data Analyst',
    'Full Stack Developer',
    'AI Enthusiast',
    'Problem Solver'
  ];
  let titleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let speed = 100;

  function renderTextWithSpans(text, highlightCount) {
    el.innerHTML = '';
    for (let i = 0; i < highlightCount; i++) {
      const span = document.createElement('span');
      span.classList.add('letter');
      span.textContent = text[i] || '';
      span.style.animationDelay = `${0.3 + i * 0.07}s`;
      el.appendChild(span);
    }
  }

  function type() {
    const current = titles[titleIdx];
    if (isDeleting) {
      renderTextWithSpans(current, charIdx - 1);
      charIdx--;
      speed = 40;
    } else {
      renderTextWithSpans(current, charIdx + 1);
      charIdx++;
      speed = 90;
    }
    if (!isDeleting && charIdx === current.length) {
      speed = 2500;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
      speed = 500;
    }
    setTimeout(type, speed);
  }
  type();
}

// ========== Scroll Reveal ==========
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealElements.forEach(el => observer.observe(el));
}

// ========== Navbar ==========
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = navLinks.querySelectorAll('a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) current = section.getAttribute('id');
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  }
}

// ========== Skill Bar Animation ==========
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = `${bar.getAttribute('data-width')}%`;
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(bar => observer.observe(bar));
}

// ========== Count Up Animation ==========
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target + '+';
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current) + '+';
          }
        }, 30);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

// ========== Contact Form ==========
function initContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const originalText = btn.innerHTML;
    btn.textContent = '✓ Message Sent!';
    btn.style.borderColor = '#22c55e';
    btn.style.color = '#22c55e';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.borderColor = '';
      btn.style.color = '';
      form.reset();
    }, 3000);
  });
}

// ========== Smooth scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const position = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
  });
});
