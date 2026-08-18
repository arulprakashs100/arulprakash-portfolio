/**
 * PART 9 - ROBOTICS SHOWCASE ENGINE
 */

class RoboticsController {
  constructor() {
    this.cards = document.querySelectorAll('.robotics-card');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.borderColor = '#D4AF37';
      });
    });
  }
}

window.initRobotics = function() {
  window.roboticsApp = new RoboticsController();
};
