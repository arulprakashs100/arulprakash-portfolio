/**
 * PART 7 - EXPERIENCE TIMELINE ENGINE
 * Scroll-triggered timeline item visibility observer and dynamic axis fill
 */

class ExperienceController {
  constructor() {
    this.timelineContainer = document.querySelector('.timeline-container');
    this.timelineItems = document.querySelectorAll('.timeline-item');
    this.axisFill = document.querySelector('.timeline-axis-fill');
    this.init();
  }

  init() {
    if (!this.timelineItems.length) return;

    // Intersection Observer for cards sliding in
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Resume the floating animation once visible
          const card = entry.target.querySelector('.timeline-card');
          if (card) card.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.2 });

    this.timelineItems.forEach(item => observer.observe(item));

    // Scroll listener for dynamic timeline axis fill
    if (this.timelineContainer && this.axisFill) {
      window.addEventListener('scroll', () => {
        // Calculate how much of the timeline container has been scrolled past
        const rect = this.timelineContainer.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Starts filling when top of container reaches middle of screen
        const scrollStart = rect.top - (windowHeight / 2);
        const scrollTotal = rect.height;
        
        let percentage = (scrollStart * -1) / scrollTotal * 100;
        
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;
        
        this.axisFill.style.height = `${percentage}%`;
      });
      // trigger once on load
      window.dispatchEvent(new Event('scroll'));
    }
  }
}

window.initExperience = function() {
  window.experienceApp = new ExperienceController();
};
