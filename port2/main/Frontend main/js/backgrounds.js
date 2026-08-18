/**
 * CINEMATIC MULTI-LAYERED LUXURY BACKGROUND ENGINE (10/10 POLISH)
 * Multi-sized star particles (tiny, medium, bright blinking), interactive mouse parallax, & 60fps rendering
 */

class BackgroundEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.numParticles = 90;
    this.animId = null;
    this.isRunning = false;

    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.createParticles();
    this.start();
  }

  handleMouseMove(e) {
    this.targetMouseX = (e.clientX - this.width / 2) * 0.04;
    this.targetMouseY = (e.clientY - this.height / 2) * 0.04;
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
      const typeRand = Math.random();
      let size, sparkleSpeed;

      if (typeRand > 0.85) {
        // Bright Blinking Star
        size = Math.random() * 1.6 + 2.5;
        sparkleSpeed = Math.random() * 0.04 + 0.02;
      } else if (typeRand > 0.45) {
        // Medium Star
        size = Math.random() * 1.0 + 1.4;
        sparkleSpeed = Math.random() * 0.02 + 0.01;
      } else {
        // Tiny Star Dust
        size = Math.random() * 0.8 + 0.6;
        sparkleSpeed = Math.random() * 0.01 + 0.005;
      }

      const colors = [
        { inner: '248, 250, 252', outer: '59, 130, 246' },  /* Ice White -> Electric Blue */
        { inner: '34, 211, 238', outer: '124, 58, 237' },  /* Cyan -> Neon Purple */
        { inner: '59, 130, 246', outer: '124, 58, 237' },  /* Electric Blue -> Neon Purple */
        { inner: '248, 250, 252', outer: '34, 211, 238' }  /* Ice White -> Cyan */
      ];
      const colorScheme = colors[Math.floor(Math.random() * colors.length)];

      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: size,
        baseRadius: size,
        vx: (Math.random() - 0.5) * 0.75, // Dynamic floating horizontal velocity
        vy: (Math.random() - 0.5) * 0.75, // Dynamic floating vertical velocity
        pulseAngle: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        alpha: Math.random() * 0.75 + 0.25,
        baseAlpha: Math.random() * 0.6 + 0.2,
        sparkleSpeed: sparkleSpeed,
        angle: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.6 + 0.4,
        colorScheme: colorScheme
      });
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.animate();
  }

  animate() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Smooth Mouse Parallax Ease
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    for (let p of this.particles) {
      // Continuous floating wave drift for dynamic organic motion
      p.pulseAngle += p.pulseSpeed;
      const waveX = Math.sin(p.pulseAngle) * 0.45;
      const waveY = Math.cos(p.pulseAngle) * 0.45;

      p.x += p.vx + waveX + this.mouseX * 0.03 * p.depth;
      p.y += p.vy + waveY + this.mouseY * 0.03 * p.depth;
      p.angle += p.sparkleSpeed;
      p.alpha = p.baseAlpha + Math.sin(p.angle) * 0.35;
      p.radius = p.baseRadius + Math.sin(p.pulseAngle) * 0.6;

      // Wrap around edges smoothly
      if (p.y < -15) p.y = this.height + 15;
      if (p.y > this.height + 15) p.y = -15;
      if (p.x < -15) p.x = this.width + 15;
      if (p.x > this.width + 15) p.x = -15;

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, Math.max(0.2, p.radius), 0, Math.PI * 2);
      
      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(0.5, p.radius * 3));
      grad.addColorStop(0, `rgba(${p.colorScheme.inner}, ${Math.max(0, p.alpha)})`);
      grad.addColorStop(0.5, `rgba(${p.colorScheme.outer}, ${Math.max(0, p.alpha * 0.65)})`);
      grad.addColorStop(1, `rgba(${p.colorScheme.outer}, 0)`);
      
      this.ctx.fillStyle = grad;
      this.ctx.fill();
      this.ctx.restore();
    }

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

window.initBackgroundEngine = function() {
  window.backgroundApp = new BackgroundEngine('bg-canvas-main');
};
