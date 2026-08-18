/**
 * STANDALONE HERO SECTION SCRIPT
 * Manages Dynamic Typing, Stats Counter, Star Canvas, and 8-Layer Energy Portal Engine
 */

// 1. Dynamic Typing Effect
class HeroTypingEffect {
  constructor(elementId, roles) {
    this.element = document.getElementById(elementId);
    this.roles = roles || [
      "Java Full Stack Developer",
      "Problem Solver",
      "Software Engineer",
      "Open to Opportunities"
    ];
    this.roleIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.typeSpeed = 90;
    this.deleteSpeed = 45;
    this.pauseEnd = 2000;
    
    if (this.element) {
      this.type();
    }
  }

  type() {
    const currentRole = this.roles[this.roleIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.element.textContent = currentRole.substring(0, this.charIndex);

    let delta = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

    if (!this.isDeleting && this.charIndex === currentRole.length) {
      delta = this.pauseEnd;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      delta = 400;
    }

    setTimeout(() => this.type(), delta);
  }
}

// 2. Animated Stats Counter
class HeroStatsCounter {
  constructor() {
    this.stats = [
      { id: 'stat-projects', target: 11, suffix: '+' },
      { id: 'stat-internships', target: 2, suffix: '' },
      { id: 'stat-hackathons', target: 1, suffix: '' },
      { id: 'stat-cgpa', target: 8.0, suffix: '', isDecimal: true }
    ];
    this.hasAnimated = false;
    this.initObserver();
  }

  initObserver() {
    const section = document.querySelector('.hero-stats-wrapper');
    if (!section) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.animateAll();
        }
      });
    }, { threshold: 0.2 });

    observer.observe(section);
  }

  animateAll() {
    this.stats.forEach(statItem => {
      const el = document.getElementById(statItem.id);
      if (!el) return;

      const duration = 1800;
      const startTime = performance.now();

      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);

        let currentValue = easeOut * statItem.target;

        if (statItem.isDecimal) {
          el.textContent = currentValue.toFixed(1) + statItem.suffix;
        } else {
          el.textContent = Math.floor(currentValue) + statItem.suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          if (statItem.isDecimal) {
            el.textContent = statItem.target.toFixed(1) + statItem.suffix;
          } else {
            el.textContent = statItem.target + statItem.suffix;
          }
        }
      };

      requestAnimationFrame(step);
    });
  }
}

// 3. Background Star Canvas Engine
class HeroStarsBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.numStars = 60;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createStars();
    this.animate();
  }

  resize() {
    this.width = this.canvas.parentElement.clientWidth;
    this.height = this.canvas.parentElement.clientHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  createStars() {
    this.stars = [];
    const colors = ['34, 211, 238', '59, 130, 246', '248, 250, 252', '124, 58, 237'];
    for (let i = 0; i < this.numStars; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: - (Math.random() * 0.4 + 0.1),
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        angle: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let star of this.stars) {
      star.x += star.vx;
      star.y += star.vy;
      star.angle += star.twinkleSpeed;
      const currentAlpha = star.alpha + Math.sin(star.angle) * 0.3;

      if (star.y < -5) star.y = this.height + 5;
      if (star.x < -5) star.x = this.width + 5;
      if (star.x > this.width + 5) star.x = -5;

      this.ctx.fillStyle = `rgba(${star.color}, ${Math.max(0.1, Math.min(1, currentAlpha))})`;
      this.ctx.beginPath();
      this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      this.ctx.fill();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// 4. 8-Layer Energy Portal Engine (Layer 5 Orbit Particles & Layer 6 Lightning)
class EnergyPortalEngine {
  constructor() {
    this.portalContainer = document.getElementById('energy-portal');
    this.particlesCanvas = document.getElementById('portal-particles-canvas');
    this.lightningCanvas = document.getElementById('portal-lightning-canvas');
    this.connectionsCanvas = document.getElementById('portal-connections-canvas');
    this.capsulesWrapper = document.getElementById('capsules-orbit-wrapper');

    if (!this.portalContainer || !this.particlesCanvas || !this.lightningCanvas) return;

    this.pCtx = this.particlesCanvas.getContext('2d');
    this.lCtx = this.lightningCanvas.getContext('2d');
    if (this.connectionsCanvas) {
      this.cCtx = this.connectionsCanvas.getContext('2d');
    }

    this.particles = [];
    this.numParticles = 55;
    this.streams = [];
    this.lightningArcs = [];
    this.lastLightningTime = 0;
    this.lastShockwaveTime = 0;
    this.speedMultiplier = 1;
    this.hoverActive = false;
    this.filterSeed = 0;

    // Orbiting Technology Capsules Data
    this.techCapsules = [
      { name: 'Java', icon: '', rx: 125, ry: 45, speed: 0.006, dir: -1, angle: 0, color: '212, 175, 55', desc: 'Primary Programming Language' },
      { name: 'Frontend', icon: '', rx: 155, ry: 55, speed: 0.005, dir: 1, angle: Math.PI / 2, color: '34, 211, 238', desc: 'React, JS, HTML5, CSS3' },
      { name: 'Backend', icon: '', rx: 185, ry: 70, speed: 0.004, dir: -1, angle: Math.PI, color: '76, 175, 80', desc: 'Spring Boot, Docker, REST APIs' },
      { name: 'Database', icon: '', rx: 215, ry: 85, speed: 0.003, dir: 1, angle: 3 * Math.PI / 2, color: '59, 130, 246', desc: 'PostgreSQL, Relational Databases' },
      { name: 'Git', icon: '', rx: 245, ry: 95, speed: 0.0025, dir: 1, angle: Math.PI / 4, color: '240, 80, 50', desc: 'Version Control & Git' }
    ];

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.createOrbitParticles();
    this.createChakraStreams();
    this.createTechCapsules();
    this.initMouseProximity();
    this.animate();
  }

  resize() {
    const rect = this.portalContainer.getBoundingClientRect();
    const size = rect.width * 1.3 || 450;

    this.particlesCanvas.width = size;
    this.particlesCanvas.height = size;
    this.lightningCanvas.width = size;
    this.lightningCanvas.height = size;
    if (this.connectionsCanvas) {
      this.connectionsCanvas.width = size;
      this.connectionsCanvas.height = size;
    }

    this.centerX = size / 2;
    this.centerY = size / 2;
    this.baseRadius = size * 0.38;
  }

  createOrbitParticles() {
    this.particles = [];
    const colors = ['34, 211, 238', '59, 130, 246', '124, 58, 237', '248, 250, 252'];

    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push({
        angle: Math.random() * Math.PI * 2,
        radiusOffset: (Math.random() - 0.5) * 35,
        speed: (Math.random() * 0.02 + 0.008) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 2.2 + 1.2,
        alpha: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        burstActive: false,
        burstProgress: 0,
        burstMaxDist: Math.random() * 50 + 30
      });
    }
  }

  createChakraStreams() {
    this.streams = [];
    const colors = ['34, 211, 238', '59, 130, 246', '124, 58, 237', '248, 250, 252'];
    const numStreams = 8;
    for (let i = 0; i < numStreams; i++) {
      this.streams.push({
        angle: Math.random() * Math.PI * 2,
        length: Math.random() * Math.PI + Math.PI / 2,
        radiusOffset: Math.random() * 25 - 12,
        speed: (Math.random() * 0.012 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
        thickness: Math.random() * 2.8 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.15
      });
    }
  }

  initMouseProximity() {
    this.mouseX = -1000;
    this.mouseY = -1000;

    window.addEventListener('mousemove', (e) => {
      const rect = this.portalContainer.getBoundingClientRect();
      const portalCenterX = rect.left + rect.width / 2;
      const portalCenterY = rect.top + rect.height / 2;

      // Track mouse coordinates relative to container
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;

      const dx = e.clientX - portalCenterX;
      const dy = e.clientY - portalCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 500) {
        const proximity = 1 - dist / 500;
        this.speedMultiplier = 1 + proximity * 1.8;

        const tiltX = -(dy / rect.height) * 18 * proximity;
        const tiltY = (dx / rect.width) * 18 * proximity;
        this.portalContainer.style.setProperty('--tiltX', `${tiltX}deg`);
        this.portalContainer.style.setProperty('--tiltY', `${tiltY}deg`);
      } else {
        this.speedMultiplier = 1;
        this.portalContainer.style.setProperty('--tiltX', `0deg`);
        this.portalContainer.style.setProperty('--tiltY', `0deg`);
      }
    });

    this.portalContainer.addEventListener('mouseenter', () => { 
      this.hoverActive = true; 
    });
    this.portalContainer.addEventListener('mouseleave', () => { 
      this.hoverActive = false; 
      this.mouseX = -1000;
      this.mouseY = -1000;
    });
  }

  createTechCapsules() {
    if (!this.capsulesWrapper) return;
    this.capsulesWrapper.innerHTML = '';
    
    this.techCapsules.forEach((tech) => {
      const el = document.createElement('div');
      el.className = 'tech-capsule';
      el.id = `capsule-${tech.name.replace(/\s+/g, '-').toLowerCase()}`;
      
      const iconHTML = tech.icon ? `<span class="tech-capsule-icon">${tech.icon}</span>` : '';
      el.innerHTML = `
        ${iconHTML}
        <span class="tech-capsule-name">${tech.name}</span>
        <span class="tech-tooltip">${tech.desc}</span>
      `;
      
      tech.element = el;
      tech.isHovered = false;
      
      el.addEventListener('mouseenter', () => { tech.isHovered = true; });
      el.addEventListener('mouseleave', () => { tech.isHovered = false; });
      
      this.capsulesWrapper.appendChild(el);
    });
  }

  updateTechCapsules() {
    if (!this.capsulesWrapper || !this.connectionsCanvas) return;
    this.cCtx.clearRect(0, 0, this.connectionsCanvas.width, this.connectionsCanvas.height);
    const now = performance.now();

    this.techCapsules.forEach((tech) => {
      if (!tech.element) return;

      if (!tech.isHovered) {
        tech.angle += tech.speed * tech.dir * this.speedMultiplier * (this.hoverActive ? 1.4 : 1.0);
      }

      const cosAngle = Math.cos(tech.angle);
      const sinAngle = Math.sin(tech.angle);

      const cX = this.portalContainer.clientWidth / 2;
      const cY = this.portalContainer.clientHeight / 2;

      let x = cX + cosAngle * tech.rx;
      let y = cY + sinAngle * tech.ry;

      const floatOffset = Math.sin(now * 0.0015 + tech.rx) * 6;
      y += floatOffset;

      // Magnetic Repulsion
      let pushX = 0;
      let pushY = 0;
      const dx = x - this.mouseX;
      const dy = y - this.mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100 && this.mouseX !== -1000) {
        const force = (100 - dist) / 100 * 20;
        pushX = (dx / dist) * force;
        pushY = (dy / dist) * force;
      }

      x += pushX;
      y += pushY;

      // Perspective sorting based on Z axis (sinAngle)
      const Z = sinAngle;
      const scale = tech.isHovered ? 1.15 : (1.0 + Z * 0.18);
      const opacity = tech.isHovered ? 1.0 : (0.55 + (Z + 1) * 0.225);
      const zIndex = Z < 0 ? 3 : 7;

      tech.element.style.left = `${x}px`;
      tech.element.style.top = `${y}px`;
      tech.element.style.transform = `translate(-50%, -50%) scale(${scale})`;
      tech.element.style.opacity = opacity;
      tech.element.style.zIndex = zIndex;

      // Draw connection lines in foreground
      if (zIndex === 7 || Z >= -0.2) {
        this.cCtx.save();
        this.cCtx.beginPath();
        this.cCtx.moveTo(this.centerX, this.centerY);

        const ctrlX = this.centerX + (x * 1.3 - this.centerX) * 0.3;
        const ctrlY = this.centerY + (y * 1.3 - this.centerY) * 0.3;
        this.cCtx.quadraticCurveTo(ctrlX, ctrlY, x * 1.3, y * 1.3);

        const grad = this.cCtx.createLinearGradient(this.centerX, this.centerY, x * 1.3, y * 1.3);
        const lineAlpha = (0.2 + Math.sin(now * 0.005 + tech.rx) * 0.15) * opacity;
        grad.addColorStop(0, `rgba(34, 211, 238, ${lineAlpha})`);
        grad.addColorStop(0.5, `rgba(124, 58, 237, ${lineAlpha * 0.8})`);
        grad.addColorStop(1, `rgba(${tech.color}, ${lineAlpha * 0.2})`);

        this.cCtx.strokeStyle = grad;
        this.cCtx.lineWidth = tech.isHovered ? 2.0 : 1.2;
        this.cCtx.shadowBlur = tech.isHovered ? 10 : 3;
        this.cCtx.shadowColor = `rgba(${tech.color}, 0.5)`;
        this.cCtx.stroke();
        this.cCtx.restore();
      }

      // Spawn custom technology particle sparks
      if (Math.random() < (tech.isHovered ? 0.25 : 0.035)) {
        this.spawnTechSparks(x, y, tech);
      }
    });
  }

  spawnTechSparks(x, y, tech) {
    const scaleFactor = 1.3;
    const canvasX = x * scaleFactor;
    const canvasY = y * scaleFactor;

    let sparkColor = tech.color;
    let sparkSize = Math.random() * 2 + 1;
    let sparkVy = (Math.random() - 0.5) * 1.5;
    let sparkVx = (Math.random() - 0.5) * 1.5;

    if (tech.name === 'Java') {
      sparkColor = '185, 122, 87'; 
    } else if (tech.name === 'Backend') {
      sparkColor = '76, 175, 80';
      sparkVy = -Math.random() * 1.8 - 0.5;
    } else if (tech.name === 'Frontend') {
      sparkColor = '34, 211, 238';
    } else if (tech.name === 'Database') {
      sparkColor = '59, 130, 246';
    } else if (tech.name === 'Git') {
      sparkColor = '240, 80, 50';
    }

    this.particles.push({
      angle: Math.random() * Math.PI * 2,
      customCoords: { x: canvasX, y: canvasY },
      vx: sparkVx,
      vy: sparkVy,
      radiusOffset: 0,
      speed: 0,
      size: sparkSize,
      alpha: 1.0,
      color: sparkColor,
      burstActive: true,
      burstProgress: 0,
      burstMaxDist: Math.random() * 25 + 15,
      isDetached: true,
      isTechSpark: true
    });
  }

  triggerLightning() {
    const now = performance.now();
    const interval = this.hoverActive ? 900 : 2500;
    if (now - this.lastLightningTime > interval + Math.random() * 1500) {
      this.lastLightningTime = now;
      this.createLightningArc();
    }
  }

  // Energy Shockwave Generator (releasing outward wave every 4-6s)
  updateShockwaves() {
    const now = performance.now();
    const interval = this.hoverActive ? 2200 : 4800;
    if (now - this.lastShockwaveTime > interval) {
      this.lastShockwaveTime = now;
      this.triggerShockwave();
    }
  }

  triggerShockwave() {
    const shockwave = document.createElement('div');
    shockwave.classList.add('sphere-shockwave');
    this.portalContainer.appendChild(shockwave);
    
    // Auto-remove after expansion animation finishes
    setTimeout(() => {
      shockwave.remove();
    }, 1800);
  }

  createLightningArc() {
    const angle1 = Math.random() * Math.PI * 2;
    const angle2 = angle1 + (Math.random() * 0.8 + 0.4) * (Math.random() > 0.5 ? 1 : -1);

    const r1 = this.baseRadius * 0.85;
    const r2 = this.baseRadius * 1.15;

    const startX = this.centerX + Math.cos(angle1) * r1;
    const startY = this.centerY + Math.sin(angle1) * r1;
    const endX = this.centerX + Math.cos(angle2) * r2;
    const endY = this.centerY + Math.sin(angle2) * r2;

    const segments = [];
    const steps = 7;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const targetX = startX + (endX - startX) * t;
      const targetY = startY + (endY - startY) * t;

      const offsetX = (Math.random() - 0.5) * 18;
      const offsetY = (Math.random() - 0.5) * 18;

      segments.push({
        x: i === steps ? endX : targetX + offsetX,
        y: i === steps ? endY : targetY + offsetY
      });
    }

    this.lightningArcs.push({
      segments: segments,
      alpha: 1.0,
      life: 1.0,
      color: Math.random() > 0.5 ? '#22D3EE' : '#3B82F6'
    });
  }

  animate() {
    // 0. Animate SVG turbulence seed
    const filterTurbulence = document.querySelector('#chakra-leakage-filter feTurbulence');
    if (filterTurbulence) {
      this.filterSeed = (this.filterSeed + (this.hoverActive ? 0.95 : 0.45)) % 1000;
      filterTurbulence.setAttribute('seed', Math.floor(this.filterSeed));
    }

    // 1. Spawn detaching wisp particles
    const colors = ['34, 211, 238', '59, 130, 246', '124, 58, 237', '248, 250, 252'];
    if (Math.random() < (this.hoverActive ? 0.45 : 0.22)) {
      const sizeChoices = [2, 3, 5, 7];
      this.particles.push({
        angle: Math.random() * Math.PI * 2,
        radiusOffset: Math.random() * 12 - 6,
        speed: (Math.random() * 0.03 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
        size: sizeChoices[Math.floor(Math.random() * sizeChoices.length)],
        alpha: 1.0,
        color: colors[Math.floor(Math.random() * colors.length)],
        burstActive: true,
        burstProgress: 0,
        burstMaxDist: Math.random() * 100 + 40,
        isDetached: true
      });
    }

    // 2. Draw Orbiting & Leaking Particles
    this.pCtx.clearRect(0, 0, this.particlesCanvas.width, this.particlesCanvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      let p = this.particles[i];
      
      if (p.isTechSpark) {
        p.customCoords.x += p.vx;
        p.customCoords.y += p.vy;
        p.alpha -= 0.035;
        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
      } else {
        p.angle += p.speed * this.speedMultiplier * (this.hoverActive ? 1.6 : 1.0);
      }
      
      let r = this.baseRadius + p.radiusOffset;

      if (p.burstActive && !p.isTechSpark) {
        p.burstProgress += p.isDetached ? 0.025 : 0.04;
        const displacement = Math.sin(p.burstProgress * Math.PI) * p.burstMaxDist;

        if (p.isDetached) {
          r += p.burstProgress * p.burstMaxDist;
          p.alpha = 1 - p.burstProgress;
        } else {
          r += displacement;
        }

        if (p.burstProgress >= 1.0) {
          if (p.isDetached) {
            this.particles.splice(i, 1);
            continue;
          } else {
            p.burstActive = false;
          }
        }
      }

      const x = p.isTechSpark ? p.customCoords.x : (this.centerX + Math.cos(p.angle) * r);
      const y = p.isTechSpark ? p.customCoords.y : (this.centerY + Math.sin(p.angle) * r);

      this.pCtx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      this.pCtx.beginPath();
      this.pCtx.arc(x, y, p.size, 0, Math.PI * 2);
      this.pCtx.fill();
    }

    // 2.5. Update Orbiting Technology Capsules & Connection lines
    this.updateTechCapsules();

    // 3. Draw Leaking Chakra Streams
    for (let s of this.streams) {
      s.angle += s.speed * this.speedMultiplier * (this.hoverActive ? 1.5 : 1.0);
      
      this.pCtx.save();
      this.pCtx.beginPath();
      
      const steps = 15;
      const startAngle = s.angle;
      
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const currentAngle = startAngle + s.length * t * (s.speed > 0 ? 1 : -1);
        const wispDisplacement = Math.sin(t * Math.PI * 2.5 + performance.now() * 0.007) * 14;
        const r = this.baseRadius + s.radiusOffset + wispDisplacement;
        
        const sx = this.centerX + Math.cos(currentAngle) * r;
        const sy = this.centerY + Math.sin(currentAngle) * r;
        
        if (j === 0) {
          this.pCtx.moveTo(sx, sy);
        } else {
          this.pCtx.lineTo(sx, sy);
        }
      }
      
      this.pCtx.strokeStyle = `rgba(${s.color}, ${s.alpha * (this.hoverActive ? 1.3 : 1.0)})`;
      this.pCtx.lineWidth = s.thickness;
      this.pCtx.shadowBlur = this.hoverActive ? 18 : 10;
      this.pCtx.shadowColor = `rgba(${s.color}, 0.8)`;
      this.pCtx.stroke();
      this.pCtx.restore();
    }

    // 4. Draw Lightning Arcs
    this.lCtx.clearRect(0, 0, this.lightningCanvas.width, this.lightningCanvas.height);
    this.triggerLightning();
    this.updateShockwaves();

    for (let i = this.lightningArcs.length - 1; i >= 0; i--) {
      const arc = this.lightningArcs[i];
      arc.life -= this.hoverActive ? 0.16 : 0.09;

      if (arc.life <= 0) {
        this.lightningArcs.splice(i, 1);
        continue;
      }

      this.lCtx.save();
      this.lCtx.beginPath();
      this.lCtx.moveTo(arc.segments[0].x, arc.segments[0].y);

      for (let j = 1; j < arc.segments.length; j++) {
        this.lCtx.lineTo(arc.segments[j].x, arc.segments[j].y);
      }

      this.lCtx.strokeStyle = arc.color;
      this.lCtx.globalAlpha = arc.life;
      this.lCtx.lineWidth = this.hoverActive ? 3.0 : 1.8;
      this.lCtx.shadowBlur = 15;
      this.lCtx.shadowColor = arc.color;
      this.lCtx.stroke();
      this.lCtx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// Initialization Helper
window.initHeroSection = function () {
  if (window.heroSectionInitialized) return;
  window.heroSectionInitialized = true;
  
  new HeroTypingEffect('typing-dynamic-text');
  new HeroStatsCounter();
  new HeroStarsBackground('hero-stars-canvas');
  new EnergyPortalEngine();
};
