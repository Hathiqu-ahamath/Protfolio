document.addEventListener('DOMContentLoaded', function() {
  const particles = document.getElementById('particles');
  particles.classList.add('active');

  createParticles();
  initScrollAnimations();
  initSmoothScroll();
  initNavbarScroll();
  initMobileMenu();
  initContactForm();

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const ghostElements = document.querySelectorAll('.section-ghost');
        ghostElements.forEach(el => {
          const speed = 0.05;
          el.style.transform = `translateY(${scrolled * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  });
});

function createParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (12 + Math.random() * 10) + 's';
    particle.style.width = (3 + Math.random() * 5) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        
        const skillBars = entry.target.querySelectorAll('.skill-bar[data-width], .etool-bar[data-width]');
        skillBars.forEach(bar => {
          setTimeout(() => {
            bar.style.width = bar.getAttribute('data-width');
          }, 200);
        });
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
  });

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-links a[href^="#"]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
}

function initMobileMenu() {
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.navbar-links');
  
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      
      if (window.innerWidth <= 768) {
        if (navLinks.style.display === 'flex') {
          navLinks.style.flexDirection = 'column';
          navLinks.style.position = 'absolute';
          navLinks.style.top = '100%';
          navLinks.style.left = '0';
          navLinks.style.right = '0';
          navLinks.style.background = 'rgba(15, 15, 15, 0.98)';
          navLinks.style.padding = '16px';
          navLinks.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
          navLinks.style.borderRadius = '0 0 12px 12px';
          navLinks.style.gap = '4px';
        } else {
          navLinks.style.position = '';
          navLinks.style.top = '';
          navLinks.style.left = '';
          navLinks.style.right = '';
          navLinks.style.background = '';
          navLinks.style.padding = '';
          navLinks.style.boxShadow = '';
          navLinks.style.borderRadius = '';
          navLinks.style.gap = '';
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        navLinks.style.display = '';
        navLinks.style.flexDirection = '';
        navLinks.style.position = '';
        navLinks.style.top = '';
        navLinks.style.left = '';
        navLinks.style.right = '';
        navLinks.style.background = '';
        navLinks.style.padding = '';
        navLinks.style.boxShadow = '';
        navLinks.style.borderRadius = '';
        navLinks.style.gap = '';
      }
    });
  }
}

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const emailJSPublicKey = 'rkSPILUvDzRDId5M4';
  const emailJSServiceID = 'service_d5q8ldk';
  const emailJSTemplateID = 'template_0g7na7a';

  emailjs.init(emailJSPublicKey);

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = form.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    const formData = {
      name: form.querySelector('#name').value,
      email: form.querySelector('#email').value,
      message: form.querySelector('#message').value
    };

    if (!formData.name || !formData.email || !formData.message) {
      submitBtn.innerHTML = '<span>Fill All Fields</span>';
      submitBtn.style.background = '#EF4444';
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 2000);
      return;
    }

    try {
      if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS not loaded');
      }

      console.log('Sending email...');
      await emailjs.send(emailJSServiceID, emailJSTemplateID, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message
      }, emailJSPublicKey);
      console.log('Message sent!');

      submitBtn.innerHTML = '<span>Message Sent!</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>';
      submitBtn.style.background = '#10B981';
      form.reset();
      
      showToast('Message sent successfully!');
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 3000);
    } catch (error) {
      console.error('Email error:', error);
      submitBtn.innerHTML = '<span>Try Again</span>';
      submitBtn.style.background = '#EF4444';
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 3000);
    }
  });
}

function showToast(message) {
  const existing = document.querySelector('.toast-message');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
