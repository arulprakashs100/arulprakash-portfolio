/**
 * PART 4 - ABOUT ME SECTION ENGINE
 * Controls Read More / Read Less expandable story, card animations, and interactive badges
 */

class AboutController {
  constructor() {
    this.readMoreBtn = document.getElementById('read-more-btn');
    this.storyFull = document.getElementById('story-full');
    this.readMoreLabel = document.getElementById('read-more-label');

    this.init();
  }

  init() {
    this.initReadMore();
  }

  initReadMore() {
    if (!this.readMoreBtn || !this.storyFull) return;

    this.readMoreBtn.addEventListener('click', () => {
      const isExpanded = this.storyFull.classList.contains('expanded');

      if (isExpanded) {
        this.storyFull.classList.remove('expanded');
        this.readMoreBtn.classList.remove('active');
        if (this.readMoreLabel) this.readMoreLabel.textContent = 'Read More';
      } else {
        this.storyFull.classList.add('expanded');
        this.readMoreBtn.classList.add('active');
        if (this.readMoreLabel) this.readMoreLabel.textContent = 'Read Less';
      }
    });
  }
}

// Global initialization helper
window.initAbout = function() {
  window.aboutApp = new AboutController();
};
