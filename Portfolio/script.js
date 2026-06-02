const init = () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================================================
  // LIGHT / DARK MODE TOGGLE
  // ==========================================================================
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
      localStorage.setItem('theme', theme);
    });
  }

  // ==========================================================================
  // MOBILE NAVIGATION MENU
  // ==========================================================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================================================
  // NAVIGATION BAR SCROLL STYLE CHANGE
  // ==========================================================================
  const header = document.querySelector('.header');
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Run on load

  // ==========================================================================
  // 3D CARD TILT EFFECT (VANILLA JAVASCRIPT)
  // ==========================================================================
  const tiltCards = document.querySelectorAll(`
    .profile-card-3d,
    .about-card-3d,
    .skill-card-3d,
    .timeline-card-3d,
    .project-card-3d,
    .education-timeline-card-3d,
    .languages-card-3d,
    .soft-skills-card-3d,
    .contact-info-panel,
    .contact-form-panel
  `);

  tiltCards.forEach(card => {
    // Add transitions for returning to normal
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.3s ease, box-shadow 0.3s ease';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse position X relative to card
      const y = e.clientY - rect.top;  // Mouse position Y relative to card
      
      // Calculate normalized positions (-0.5 to 0.5)
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      
      // Max Tilt angle (degrees)
      const maxTilt = 12;
      const rotateX = -(py * maxTilt).toFixed(2);
      const rotateY = (px * maxTilt).toFixed(2);
      
      // Temporarily disable transition during mousemove for interactive response
      card.style.transition = 'transform 0.1s ease, border-color 0.3s ease, box-shadow 0.3s ease';
      
      card.style.setProperty('--rx', `${rotateX}deg`);
      card.style.setProperty('--ry', `${rotateY}deg`);
    });

    card.addEventListener('mouseleave', () => {
      // Re-enable smooth transition for reset animation
      card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1), border-color 0.3s ease, box-shadow 0.3s ease';
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  // ==========================================================================
  // INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
  // ==========================================================================
  const scrollAnims = document.querySelectorAll('.scroll-anim, .scroll-anim-left, .scroll-anim-right');
  
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  scrollAnims.forEach(el => animObserver.observe(el));

  // ==========================================================================
  // SKILLS PROGRESS BARS FILL ANIMATION ON SCROLL
  // ==========================================================================
  const skillBars = document.querySelectorAll('.skill-bar');
  const skillCards = document.querySelectorAll('.skill-card-3d');
  
  // Stash target widths and set to 0 initially
  skillBars.forEach(bar => {
    const targetWidth = bar.style.width || '0%';
    bar.setAttribute('data-target-width', targetWidth);
    bar.style.width = '0%';
  });

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const barsInCard = entry.target.querySelectorAll('.skill-bar');
        barsInCard.forEach(bar => {
          const width = bar.getAttribute('data-target-width');
          bar.style.width = width;
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  skillCards.forEach(card => skillObserver.observe(card));

  // ==========================================================================
  // ACTIVE NAVIGATION LINK HIGHLIGHTING ON SCROLL
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  
  const navScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
          // Fallback check for about/hero connection
          if (id === 'hero' && link.getAttribute('href') === '#about') {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px' // Focus on viewport center
  });

  sections.forEach(sec => navScrollObserver.observe(sec));

  // ==========================================================================
  // CONTACT FORM VALIDATION & SIMULATED SUBMISSION
  // ==========================================================================
  const contactForm = document.getElementById('portfolioContactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  const submitIcon = document.getElementById('submitIcon');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      // Clear previous feedback
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      if (!name || !email || !message) {
        feedback.classList.add('error');
        feedback.textContent = 'Please fill in all fields.';
        return;
      }

      // Simple email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedback.classList.add('error');
        feedback.textContent = 'Please enter a valid email address.';
        return;
      }

      // Trigger Loading State
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.querySelector('span').textContent;
      submitBtn.querySelector('span').textContent = 'Sending Message...';
      
      if (submitIcon) {
        submitIcon.setAttribute('data-lucide', 'loader');
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
        submitIcon.style.animation = 'spin 1s linear infinite';
      }

      // Add spin animation to CSS programmatically if not present
      if (!document.getElementById('spinStyle')) {
        const style = document.createElement('style');
        style.id = 'spinStyle';
        style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);
      }

      // Simulate API call (1.5 seconds)
      setTimeout(() => {
        // Success state
        feedback.classList.add('success');
        feedback.textContent = 'Thank you! Your message has been sent successfully.';
        
        // Reset form
        contactForm.reset();

        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = originalBtnText;
        
        if (submitIcon) {
          submitIcon.setAttribute('data-lucide', 'send');
          submitIcon.style.animation = 'none';
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }

        // Fade out success message after 5 seconds
        setTimeout(() => {
          feedback.style.opacity = '0';
          setTimeout(() => {
            feedback.textContent = '';
            feedback.style.opacity = '1';
            feedback.className = 'form-feedback';
          }, 300);
        }, 5000);

      }, 1500);
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
