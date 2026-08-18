/**
 * PART 3 - PREMIUM NAVIGATION BAR ENGINE
 * Manages Glassmorphism Scroll Effect, Active Section Highlighting, Mobile Drawer Toggle, & Smooth Scrolling
 */

class NavbarController {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.hamburgerBtn = document.getElementById('hamburger-btn');
    this.mobileDrawer = document.getElementById('mobile-drawer');
    this.drawerOverlay = document.getElementById('drawer-overlay');
    this.navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    this.sections = document.querySelectorAll('section[id]');
    
    this.init();
  }

  init() {
    this.handleScroll();
    window.addEventListener('scroll', () => this.handleScroll());
    
    this.initActiveSectionObserver();
    this.initMobileDrawer();
    this.initSmoothScroll();
  }

  // 1. Sticky Glassmorphism Scroll Detection
  handleScroll() {
    if (!this.navbar) return;
    if (window.scrollY > 45) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
  }

  // 2. Active Section Highlighting via IntersectionObserver
  initActiveSectionObserver() {
    if (!this.sections.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -55% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          this.setActiveLink(currentId);
        }
      });
    }, observerOptions);

    this.sections.forEach(section => observer.observe(section));
  }

  setActiveLink(id) {
    this.navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${id}`) {
        link.classList.add('active');
      }
    });
  }

  // 3. Mobile Sliding Drawer Toggle
  initMobileDrawer() {
    if (!this.hamburgerBtn || !this.mobileDrawer) return;

    const toggleDrawer = () => {
      const isOpen = this.mobileDrawer.classList.contains('open');
      if (isOpen) {
        this.closeDrawer();
      } else {
        this.openDrawer();
      }
    };

    this.hamburgerBtn.addEventListener('click', toggleDrawer);
    
    if (this.drawerOverlay) {
      this.drawerOverlay.addEventListener('click', () => this.closeDrawer());
    }
  }

  openDrawer() {
    this.hamburgerBtn.classList.add('active');
    this.mobileDrawer.classList.add('open');
    if (this.drawerOverlay) this.drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeDrawer() {
    this.hamburgerBtn.classList.remove('active');
    this.mobileDrawer.classList.remove('open');
    if (this.drawerOverlay) this.drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // 4. Smooth Anchor Scrolling & Auto-Close Drawer on Click
  initSmoothScroll() {
    const allAnchorLinks = document.querySelectorAll('a[href^="#"]');

    allAnchorLinks.forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || targetId === '') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          this.closeDrawer();

          const navbarHeight = this.navbar ? this.navbar.offsetHeight : 80;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }
}

// Global initialization helper
window.initNavbar = function() {
  window.navbarApp = new NavbarController();
};
