/**
 * PART 5 - SKILLS SECTION ENGINE
 * Handles staggered scroll reveal animations for category cards and skill rows.
 */

class SkillsController {
  constructor() {
    this.skillsSection = document.getElementById('skills');
    this.categoryCards = document.querySelectorAll('.skill-category-card');
    this.hasAnimated = false;
    this.init();
  }

  init() {
    this.prepareElements();
    this.initScrollReveal();
  }

  prepareElements() {
    // Set initial hidden states
    this.categoryCards.forEach(card => {
      card.classList.add('reveal-hidden');
      const rows = card.querySelectorAll('.skill-item');
      rows.forEach(row => {
        row.classList.add('row-hidden');
      });
    });
  }

  initScrollReveal() {
    if (!this.skillsSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.revealSkillsSection();
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    observer.observe(this.skillsSection);
  }

  revealSkillsSection() {
    this.categoryCards.forEach((card, cardIndex) => {
      // Stagger category cards fade up
      setTimeout(() => {
        card.classList.remove('reveal-hidden');
        card.classList.add('reveal-visible');

        // Stagger skill rows inside this card sliding in from left
        const rows = card.querySelectorAll('.skill-item');
        rows.forEach((row, rowIndex) => {
          setTimeout(() => {
            row.classList.remove('row-hidden');
            row.classList.add('row-visible');
          }, rowIndex * 120);
        });

      }, cardIndex * 150);
    });
  }
}

window.initSkills = function() {
  window.skillsApp = new SkillsController();
};
