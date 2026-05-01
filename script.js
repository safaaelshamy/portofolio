/* ===== PORTFOLIO SCRIPT ===== */
document.addEventListener('DOMContentLoaded', () => {

  /* ----- Particles ----- */
  const particlesEl = document.querySelector('.particles');
  if (particlesEl) {
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      p.style.left = Math.random() * 100 + '%';
      p.style.top = (80 + Math.random() * 30) + '%';
      p.style.width = p.style.height = (1.5 + Math.random() * 3) + 'px';
      p.style.animationDuration = (8 + Math.random() * 14) + 's';
      p.style.animationDelay = Math.random() * 10 + 's';
      const colors = ['var(--accent)', 'var(--accent2)', 'var(--accent3)'];
      p.style.background = colors[Math.floor(Math.random() * 3)];
      particlesEl.appendChild(p);
    }
  }

  /* ----- Navbar scroll ----- */
  const navbar = document.querySelector('.navbar');
  const navLinksContainer = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const navTravelStar = document.querySelector('.nav-travel-star');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
  });

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });

    let activeLink = null;
    navLinks.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) {
        l.classList.add('active');
        activeLink = l;
      }
    });

    if (activeLink && navTravelStar && navLinksContainer) {
      const linkRect = activeLink.getBoundingClientRect();
      const containerRect = navLinksContainer.getBoundingClientRect();
      // Align with the center of the word
      const leftPos = (linkRect.left - containerRect.left) + (linkRect.width / 2);
      navTravelStar.style.left = leftPos + 'px';
      navTravelStar.style.transform = 'translateX(-50%)';
      navTravelStar.classList.add('visible');
    }
  }

  /* ----- Mobile menu ----- */
  const mobileToggle = document.querySelector('.mobile-toggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
      });
    });
  }

  /* ----- Tool Mountain Animation ----- */
  const toolMountain = document.querySelector('.tool-mountain');
  if (toolMountain) {
    const mtObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          toolMountain.classList.add('assembled');
        }
      });
    }, { threshold: 0.3 });
    mtObserver.observe(toolMountain);
  }

  /* ----- Scroll reveal (Intersection Observer) ----- */
  const srElements = document.querySelectorAll('.sr, .sr-left, .sr-right, .sr-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  srElements.forEach(el => observer.observe(el));

  /* ----- Contact "Work" reveal ----- */
  const workWord = document.querySelector('.word-work-inner');
  if (workWord) {
    const workObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => workWord.classList.add('revealed'), 300);
        }
      });
    }, { threshold: 0.3 });
    workObserver.observe(workWord.closest('.contact-heading'));
  }

  /* ----- Parallax on scroll ----- */
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + scrollY) * speed;
      el.style.transform = `translateY(${scrollY * speed - offset}px)`;
    });
  });

  /* ----- Staggered animation for project cards ----- */
  const projectCards = document.querySelectorAll('.project-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const idx = Array.from(projectCards).indexOf(entry.target);
        entry.target.style.transitionDelay = (idx % 3) * 0.12 + 's';
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  projectCards.forEach(card => {
    card.classList.add('sr');
    cardObserver.observe(card);
  });

  /* ----- Flip Portrait on Click ----- */
  const mainPortrait = document.querySelector('.main-portrait');
  if (mainPortrait) {
    mainPortrait.addEventListener('click', () => {
      // Only toggle flip on mobile/tablet (<= 1024px)
      if (window.innerWidth <= 1024) {
        mainPortrait.classList.toggle('flipped');
      }
    });

    // Reset flip if resizing to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) {
        mainPortrait.classList.remove('flipped');
      }
    });
  }

  /* ----- Smooth anchor scrolling ----- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ----- Initial active state ----- */
  updateActiveNav();
});
