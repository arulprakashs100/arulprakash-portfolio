/**
 * PART 10 - CONTACT SECTION ENGINE
 * Handles scroll-reveal animations for the new minimal contact layout
 */

class ContactController {
  constructor() {
    this.contactWrapper = document.querySelector('.contact-wrapper');
    this.init();
  }

  init() {
    if (!this.contactWrapper) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Optional: Stop observing once revealed
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    observer.observe(this.contactWrapper);
  }
}

window.initContact = function() {
  window.contactApp = new ContactController();
};
