/**
 * PARTS 11 & 12 - LUXURY FX & EFFECTS ENGINE
 * Custom Gold Ring Cursor, Mouse Trail Dust, Scroll Progress Bar, & Back-To-Top
 */

class LuxuryEffectsController {
  constructor() {
    this.progressBar = document.getElementById('scroll-progress-fill');
    this.backToTopBtn = document.getElementById('back-to-top');
    this.cursorDot = document.getElementById('cursor-dot');
    this.cursorRing = document.getElementById('cursor-ring');
    
    this.mouseX = 0;
    this.mouseY = 0;
    this.ringX = 0;
    this.ringY = 0;

    this.init();
  }

  init() {
    this.initScrollProgress();
    this.initBackToTop();
    this.initCustomCursor();
  }

  // 1. Top Scroll Progress Bar
  initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (this.progressBar) {
        this.progressBar.style.width = `${progress}%`;
      }

      // Back to Top button visibility
      if (this.backToTopBtn) {
        if (scrollTop > 400) {
          this.backToTopBtn.classList.add('visible');
        } else {
          this.backToTopBtn.classList.remove('visible');
        }
      }
    });
  }

  // 2. Back To Top Smooth Scroll
  initBackToTop() {
    if (!this.backToTopBtn) return;
    this.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Custom Glowing Cursor & Interactive Mouse Particle Trail
  initCustomCursor() {
    if (!this.cursorDot || !this.cursorRing) return;

    let lastTrailTime = 0;

    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;

      this.cursorDot.style.left = `${this.mouseX}px`;
      this.cursorDot.style.top = `${this.mouseY}px`;

      // Emit Particle Trail on mouse movement
      const now = performance.now();
      if (now - lastTrailTime > 35 && window.innerWidth > 992) {
        this.spawnTrailParticle(this.mouseX, this.mouseY);
        lastTrailTime = now;
      }
    });

    const renderRing = () => {
      this.ringX += (this.mouseX - this.ringX) * 0.15;
      this.ringY += (this.mouseY - this.ringY) * 0.15;

      this.cursorRing.style.left = `${this.ringX}px`;
      this.cursorRing.style.top = `${this.ringY}px`;

      requestAnimationFrame(renderRing);
    };
    requestAnimationFrame(renderRing);

    // Interactive Hover Feedback
    document.querySelectorAll('a, button, .project-card, .skill-item, .stat-card, .info-card, .cert-card, .robotics-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  // Spawn Glowing Aura Trail Particles behind cursor
  spawnTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('cursor-trail-particle');

    const colors = ['#22D3EE', '#3B82F6', '#7C3AED', '#F8FAFC'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.floor(Math.random() * 6) + 4;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 10px ${color}, 0 0 16px ${color}`;
    particle.style.left = `${x + (Math.random() * 8 - 4)}px`;
    particle.style.top = `${y + (Math.random() * 8 - 4)}px`;

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 600);
  }
}

window.initLuxuryEffects = function() {
  window.luxuryEffectsApp = new LuxuryEffectsController();
};
