/**
 * Nexoria - Global JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Navbar Scroll Effect & Mobile Menu
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // 3. Competitions Filtering (souteze.html)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const compCards = document.querySelectorAll('.comp-card');

  if (filterBtns.length > 0 && compCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        compCards.forEach(card => {
          if (filterValue === 'vsechny') {
            card.style.display = 'flex';
          } else {
            const category = card.getAttribute('data-category');
            if (category === filterValue) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // 4. Registration Form Tabs & Validation (registrace.html)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const forms = document.querySelectorAll('.registration-form');

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Tabs
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Forms
        const targetId = btn.getAttribute('data-tab');
        forms.forEach(form => {
          form.classList.remove('active');
          if (form.id === targetId) {
            form.classList.add('active');
          }
        });
      });
    });
  }

  // Form Validation Logic
  const setupValidation = (formId, successId) => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      
      const inputs = form.querySelectorAll('input[required], select[required]');
      
      inputs.forEach(input => {
        const errorMsg = input.parentElement.querySelector('.error-message') || 
                         document.getElementById(`${input.id}-error`);
                         
        if (input.type === 'checkbox') {
          if (!input.checked) {
            isValid = false;
            if (errorMsg) errorMsg.style.display = 'block';
          } else {
            if (errorMsg) errorMsg.style.display = 'none';
          }
        } else {
          if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorMsg) errorMsg.style.display = 'block';
          } else {
            input.classList.remove('error');
            if (errorMsg) errorMsg.style.display = 'none';
            
            // Basic email validation
            if (input.type === 'email') {
              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if (!emailRegex.test(input.value)) {
                isValid = false;
                input.classList.add('error');
                if (errorMsg) errorMsg.style.display = 'block';
              }
            }
          }
        }
      });

      if (isValid) {
        document.getElementById(successId).style.display = 'block';
        form.reset();
        setTimeout(() => {
          document.getElementById(successId).style.display = 'none';
        }, 5000);
      }
    });

    // Remove error on input change
    form.querySelectorAll('input, select').forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const errorMsg = input.parentElement.querySelector('.error-message') || 
                         document.getElementById(`${input.id}-error`);
        if (errorMsg) errorMsg.style.display = 'none';
      });
    });
  };

  setupValidation('school-form', 'school-success');
  setupValidation('student-form', 'student-success');


  // 5. Scroll Animations (Intersection Observer)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Counter Animation
        if (entry.target.classList.contains('anim-heading') || entry.target.querySelector('.stat-number')) {
          const counters = entry.target.querySelectorAll('.stat-number[data-count]');
          counters.forEach(counter => {
            if (counter.dataset.animated) return;
            counter.dataset.animated = 'true';
            
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 1200;
            let start = null;
            
            const step = (timestamp) => {
              if (!start) start = timestamp;
              const progress = Math.min((timestamp - start) / duration, 1);
              // easeOutQuad
              const easeProgress = progress * (2 - progress);
              const current = Math.floor(easeProgress * target);
              
              let suffix = '';
              if (target === 50 || target === 200) suffix = '+';
              
              counter.innerText = current + suffix;
              
              if (progress < 1) {
                window.requestAnimationFrame(step);
              } else {
                counter.innerText = target + suffix;
              }
            };
            window.requestAnimationFrame(step);
          });
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.anim, .anim-heading, .anim-hero').forEach(el => {
    observer.observe(el);
  });

  // 6. Disable Parallax on Mobile
  const hero = document.querySelector('.hero');
  const checkParallax = () => {
    if (hero) {
      if (window.innerWidth < 768) {
        hero.style.backgroundAttachment = 'scroll';
      } else {
        hero.style.backgroundAttachment = '';
      }
    }
  };
  
  checkParallax();
  window.addEventListener('resize', checkParallax);

});
