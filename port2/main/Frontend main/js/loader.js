/**
 * LUXURY PORTFOLIO LOADER ENGINE (10/10 POLISH)
 * Controls HTML5 Canvas Gold Particles, Percentage Counter, 4-Ring Outward Expansion, and Seamless Hero Reveal
 */

class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.numParticles = 50;
    this.animId = null;
    this.isRunning = false;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * window.devicePixelRatio || 1;
    this.canvas.height = this.height * window.devicePixelRatio || 1;
    this.ctx.scale(window.devicePixelRatio || 1, window.devicePixelRatio || 1);
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: - (Math.random() * 0.6 + 0.2),
        alpha: Math.random() * 0.7 + 0.2,
        baseAlpha: Math.random() * 0.6 + 0.3,
        sparkleSpeed: Math.random() * 0.03 + 0.01,
        angle: Math.random() * Math.PI * 2
      });
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.animate();
  }

  stop() {
    this.isRunning = false;
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }

  animate() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.sparkleSpeed;
      p.alpha = p.baseAlpha + Math.sin(p.angle) * 0.25;

      if (p.y < -10) p.y = this.height + 10;
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      
      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
      grad.addColorStop(0, `rgba(34, 211, 238, ${Math.max(0, p.alpha)})`);
      grad.addColorStop(0.5, `rgba(59, 130, 246, ${Math.max(0, p.alpha * 0.7)})`);
      grad.addColorStop(1, 'rgba(124, 58, 237, 0)');
      
      this.ctx.fillStyle = grad;
      this.ctx.fill();
      this.ctx.restore();
    }

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

class LoaderController {
  constructor() {
    this.overlay = document.getElementById('loader-overlay');
    this.homepage = document.getElementById('homepage');
    this.percentText = document.getElementById('loader-percentage-num');
    this.barFill = document.getElementById('loader-bar-fill');
    this.particleEngine = new ParticleEngine('particles-canvas');
    this.currentPercent = 0;
    this.isCompleted = false;
  }

  startSequence() {
    if (!this.overlay) return;

    this.overlay.style.display = 'flex';
    this.overlay.classList.remove('fade-out', 'rings-expand');
    if (this.homepage) {
      this.homepage.classList.remove('visible');
    }

    this.currentPercent = 0;
    this.updateProgress(0);
    this.isCompleted = false;

    this.particleEngine.start();

    setTimeout(() => {
      this.runCounter();
    }, 1800);
  }

  runCounter() {
    const startTime = performance.now();
    const duration = 2200;

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      this.currentPercent = Math.floor(easedProgress * 100);
      
      this.updateProgress(this.currentPercent);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.updateProgress(100);
        this.onLoadComplete();
      }
    };

    requestAnimationFrame(step);
  }

  updateProgress(value) {
    if (this.percentText) {
      this.percentText.textContent = `${value}%`;
    }
    if (this.barFill) {
      this.barFill.style.width = `${value}%`;
    }
  }

  onLoadComplete() {
    if (this.isCompleted) return;
    this.isCompleted = true;

    // Phase 1: 4 Rings Expand Outward
    if (this.overlay) {
      this.overlay.classList.add('rings-expand');
    }

    // Phase 2: Overlay Zoom-Blur & Slide Up Hero Section Reveal
    setTimeout(() => {
      if (this.overlay) {
        this.overlay.classList.add('fade-out');
      }
      if (this.homepage) {
        this.homepage.classList.add('visible');
      }

      // Initialize Hero animations & Background Engine
      if (window.initHeroSection) {
        window.initHeroSection();
      }

      setTimeout(() => {
        if (this.overlay) {
          this.overlay.style.display = 'none';
        }
        this.particleEngine.stop();
      }, 1200);

    }, 350);
  }

  replay() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.startSequence();
  }
}
