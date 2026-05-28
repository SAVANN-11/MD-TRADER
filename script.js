// MD Traders - Global JavaScript

// ============ HEADER SCROLL ============
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// ============ HAMBURGER MENU ============
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  // Close on nav link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ============ REVEAL ON SCROLL ============
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealObserver.observe(el));

// ============ PRODUCT CARDS ANIMATION ============
const productCards = document.querySelectorAll('.product-card[data-delay]');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.getAttribute('data-delay') || 0;
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, parseInt(delay));
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
productCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  cardObserver.observe(card);
});

// ============ HERO PARTICLES ============
const particleContainer = document.getElementById('particles');
if (particleContainer) {
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(201,162,39,${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation: floatParticle ${Math.random() * 10 + 8}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    particleContainer.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatParticle {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
      33% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.3); opacity: 0.7; }
      66% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(0.8); opacity: 0.4; }
    }
  `;
  document.head.appendChild(style);
}

// ============ COUNTER ANIMATION ============
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const text = entry.target.textContent;
      const num = parseInt(text.replace(/\D/g, ''));
      if (num) animateCounter(entry.target, num);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

// ============ SMOOTH ANCHOR LINKS ============
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============ ACTIVE NAV LINK ============
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

// ============ INDUSTRY PILLS HOVER EFFECT ============
document.querySelectorAll('.industry-pill').forEach(pill => {
  pill.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px) scale(1.02)';
  });
  pill.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

console.log('MD Traders Website Loaded ✓');

// ============ HEADER TRANSPARENCY ON HERO PAGES ============
const heroSection = document.querySelector('.hero');
if (heroSection) {
  // Hero page: start transparent, scroll → solid
  header.classList.remove('scrolled');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });
}

// ============ PRODUCT CARD TILT ON HOVER (Desktop) ============
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.product-card:not(.cta-card)').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============ FLOATING WHATSAPP PULSE ============
const floatBtn = document.querySelector('.float-whatsapp');
if (floatBtn) {
  // Add attention pulse after 3 seconds
  setTimeout(() => {
    floatBtn.style.animation = 'none';
    floatBtn.style.transform = 'scale(1.08)';
    setTimeout(() => {
      floatBtn.style.transform = '';
      floatBtn.style.animation = 'floatUp 3s ease-in-out infinite';
    }, 200);
  }, 3000);
}

// ============ WHY ITEMS STAGGER ANIMATION ============
const whyItems = document.querySelectorAll('.why-item, .value-card, .industry-card');
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 80);
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

whyItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(30px)';
  item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  staggerObserver.observe(item);
});

// ============ TRUST BAR MARQUEE ON MOBILE ============
if (window.innerWidth < 640) {
  const trustItems = document.querySelector('.trust-items');
  if (trustItems) {
    trustItems.style.justifyContent = 'flex-start';
    trustItems.style.overflowX = 'auto';
    trustItems.style.flexWrap = 'nowrap';
    trustItems.style.paddingBottom = '8px';
    trustItems.style.scrollbarWidth = 'none';
  }
}

// ============ BACK TO TOP ON LONG SCROLL ============
let backToTop = document.createElement('button');
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTop.style.cssText = `
  position: fixed; bottom: 90px; right: 30px; z-index: 998;
  width: 44px; height: 44px; border-radius: 50%;
  background: var(--black-3); border: 1px solid var(--gold-30);
  color: var(--gold); font-size: 1rem; cursor: pointer;
  opacity: 0; transition: all 0.3s ease; pointer-events: none;
  display: flex; align-items: center; justify-content: center;
`;
document.body.appendChild(backToTop);
window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.style.opacity = '1';
    backToTop.style.pointerEvents = 'auto';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.pointerEvents = 'none';
  }
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
