/**
 * PREMIUM ANIMATED ENERGY SPHERE ENGINE
 * Manages Background Stars, Orbiting Particles Canvas, Lightning Arcs, and Interactive Tilt
 */

document.addEventListener('DOMContentLoaded', () => {
  initBackgroundStars();
  initEnergySphere();
});

// 1. Background Stars Canvas
function initBackgroundStars() {
  const canvas = document.getElementById('space-stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  const numStars = 80;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  resize();
  window.addEventListener('resize', resize);

  const colors = ['34, 211, 238', '59, 130, 246', '248, 250, 252', '124, 58, 237'];
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.4 + 0.1),
      alpha: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      angle: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let star of stars) {
      star.x += star.vx;
      star.y += star.vy;
      star.angle += star.twinkleSpeed;
      const alpha = star.alpha + Math.sin(star.angle) * 0.3;

      if (star.y < -5) star.y = canvas.height + 5;
      if (star.x < -5) star.x = canvas.width + 5;
      if (star.x > canvas.width + 5) star.x = -5;

      ctx.fillStyle = `rgba(${star.color}, ${Math.max(0.1, Math.min(1, alpha))})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }

  animate();
}

// 2. Interactive Energy Sphere (Layers 5 & 6)
function initEnergySphere() {
  const container = document.getElementById('energy-sphere');
  const particlesCanvas = document.getElementById('sphere-particles-canvas');
  const lightningCanvas = document.getElementById('sphere-lightning-canvas');
  const connectionsCanvas = document.getElementById('portal-connections-canvas');
  const capsulesWrapper = document.getElementById('capsules-orbit-wrapper');

  if (!container || !particlesCanvas || !lightningCanvas) return;

  const pCtx = particlesCanvas.getContext('2d');
  const lCtx = lightningCanvas.getContext('2d');
  const cCtx = connectionsCanvas ? connectionsCanvas.getContext('2d') : null;

  let particles = [];
  const numParticles = 75;
  let lightningArcs = [];
  let lastLightningTime = 0;
  let speedMultiplier = 1;
  let hoverActive = false;

  let mouseX = -1000;
  let mouseY = -1000;

  // Orbiting Technology Capsules Data
  const techCapsules = [
    { name: 'Java', icon: '', rx: 125, ry: 45, speed: 0.006, dir: -1, angle: 0, color: '212, 175, 55', desc: 'Primary Programming Language' },
    { name: 'Frontend', icon: '', rx: 155, ry: 55, speed: 0.005, dir: 1, angle: Math.PI / 2, color: '34, 211, 238', desc: 'React, JS, HTML5, CSS3' },
    { name: 'Backend', icon: '', rx: 185, ry: 70, speed: 0.004, dir: -1, angle: Math.PI, color: '76, 175, 80', desc: 'Spring Boot, Docker, REST APIs' },
    { name: 'Database', icon: '', rx: 215, ry: 85, speed: 0.003, dir: 1, angle: 3 * Math.PI / 2, color: '59, 130, 246', desc: 'PostgreSQL, Relational Databases' },
    { name: 'Git', icon: '', rx: 245, ry: 95, speed: 0.0025, dir: 1, angle: Math.PI / 4, color: '240, 80, 50', desc: 'Version Control & Git' }
  ];

  // Orbit Dimensions
  let centerX, centerY, baseRadius;

  function resize() {
    const rect = container.getBoundingClientRect();
    const size = rect.width * 1.3 || 500;

    particlesCanvas.width = size;
    particlesCanvas.height = size;
    lightningCanvas.width = size;
    lightningCanvas.height = size;
    if (connectionsCanvas) {
      connectionsCanvas.width = size;
      connectionsCanvas.height = size;
    }

    centerX = size / 2;
    centerY = size / 2;
    baseRadius = size * 0.36;
  }

  resize();
  window.addEventListener('resize', resize);

  function createTechCapsules() {
    if (!capsulesWrapper) return;
    capsulesWrapper.innerHTML = '';
    
    techCapsules.forEach((tech) => {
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
      
      capsulesWrapper.appendChild(el);
    });
  }
  createTechCapsules();

  function updateTechCapsules() {
    if (!capsulesWrapper || !connectionsCanvas || !cCtx) return;
    cCtx.clearRect(0, 0, connectionsCanvas.width, connectionsCanvas.height);
    const now = performance.now();

    techCapsules.forEach((tech) => {
      if (!tech.element) return;

      if (!tech.isHovered) {
        tech.angle += tech.speed * tech.dir * speedMultiplier * (hoverActive ? 1.4 : 1.0);
      }

      const cosAngle = Math.cos(tech.angle);
      const sinAngle = Math.sin(tech.angle);

      const cX = container.clientWidth / 2;
      const cY = container.clientHeight / 2;

      let x = cX + cosAngle * tech.rx;
      let y = cY + sinAngle * tech.ry;

      const floatOffset = Math.sin(now * 0.0015 + tech.rx) * 6;
      y += floatOffset;

      // Magnetic Repulsion
      let pushX = 0;
      let pushY = 0;
      const dx = x - mouseX;
      const dy = y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100 && mouseX !== -1000) {
        const force = (100 - dist) / 100 * 20;
        pushX = (dx / dist) * force;
        pushY = (dy / dist) * force;
      }

      x += pushX;
      y += pushY;

      // Depth sorting based on Z coordinate (sinAngle)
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
        cCtx.save();
        cCtx.beginPath();
        cCtx.moveTo(centerX, centerY);

        const ctrlX = centerX + (x * 1.3 - centerX) * 0.3;
        const ctrlY = centerY + (y * 1.3 - centerY) * 0.3;
        cCtx.quadraticCurveTo(ctrlX, ctrlY, x * 1.3, y * 1.3);

        const grad = cCtx.createLinearGradient(centerX, centerY, x * 1.3, y * 1.3);
        const lineAlpha = (0.2 + Math.sin(now * 0.005 + tech.rx) * 0.15) * opacity;
        grad.addColorStop(0, `rgba(34, 211, 238, ${lineAlpha})`);
        grad.addColorStop(0.5, `rgba(124, 58, 237, ${lineAlpha * 0.8})`);
        grad.addColorStop(1, `rgba(${tech.color}, ${lineAlpha * 0.2})`);

        cCtx.strokeStyle = grad;
        cCtx.lineWidth = tech.isHovered ? 2.0 : 1.2;
        cCtx.shadowBlur = tech.isHovered ? 10 : 3;
        cCtx.shadowColor = `rgba(${tech.color}, 0.5)`;
        cCtx.stroke();
        cCtx.restore();
      }

      // Spawn custom technology particle sparks
      if (Math.random() < (tech.isHovered ? 0.25 : 0.035)) {
        spawnTechSparks(x, y, tech);
      }
    });
  }

  function spawnTechSparks(x, y, tech) {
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

    particles.push({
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

  // Create Layer 5 Orbiting Particles
  const colors = ['34, 211, 238', '59, 130, 246', '124, 58, 237', '248, 250, 252'];
  for (let i = 0; i < numParticles; i++) {
    particles.push({
      angle: Math.random() * Math.PI * 2,
      radiusOffset: (Math.random() - 0.5) * 45,
      speed: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      size: Math.random() * 2.5 + 1.0,
      alpha: Math.random() * 0.8 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      burstActive: false,
      burstProgress: 0,
      burstMaxDist: Math.random() * 50 + 30
    });
  }

  // Create Spiraling Chakra Streams (Wrapping Aura)
  let streams = [];
  const numStreams = 8;
  for (let i = 0; i < numStreams; i++) {
    streams.push({
      angle: Math.random() * Math.PI * 2,
      length: Math.random() * Math.PI + Math.PI / 2,
      radiusOffset: Math.random() * 25 - 12,
      speed: (Math.random() * 0.012 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
      thickness: Math.random() * 2.8 + 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.45 + 0.15
    });
  }

  // Mouse tilt and speed dynamics
  window.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const sCenterX = rect.left + rect.width / 2;
    const sCenterY = rect.top + rect.height / 2;

    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    const dx = e.clientX - sCenterX;
    const dy = e.clientY - sCenterY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 400) {
      const proximity = 1 - dist / 400;
      speedMultiplier = 1 + proximity * 2.0;

      const tiltX = -(dy / rect.height) * 20 * proximity;
      const tiltY = (dx / rect.width) * 20 * proximity;
      container.style.setProperty('--tiltX', `${tiltX}deg`);
      container.style.setProperty('--tiltY', `${tiltY}deg`);

      // Trigger occasional particle bursts near cursor
      if (Math.random() < 0.08) {
        triggerParticleBurst();
      }
    } else {
      speedMultiplier = 1;
      container.style.setProperty('--tiltX', `0deg`);
      container.style.setProperty('--tiltY', `0deg`);
    }
  });

  // Track hover state for intense particle flows
  container.addEventListener('mouseenter', () => {
    hoverActive = true;
  });

  container.addEventListener('mouseleave', () => {
    hoverActive = false;
    mouseX = -1000;
    mouseY = -1000;
  });

  function triggerParticleBurst() {
    const idleParticles = particles.filter(p => !p.burstActive);
    if (idleParticles.length === 0) return;
    
    // Pick 2 random particles to burst out
    for (let i = 0; i < 2; i++) {
      const p = idleParticles[Math.floor(Math.random() * idleParticles.length)];
      p.burstActive = true;
      p.burstProgress = 0;
    }
  }

  // Layer 6 Lightning Generator (100-300ms flash lightning arcs)
  function triggerLightning() {
    const now = performance.now();
    const interval = hoverActive ? 900 : 2500;
    if (now - lastLightningTime > interval + Math.random() * 1500) {
      lastLightningTime = now;
      createLightningArc();
    }
  }

  // Energy Shockwave Generator (releasing outward wave every 4-6s)
  let lastShockwaveTime = 0;
  function updateShockwaves() {
    const now = performance.now();
    const interval = hoverActive ? 2200 : 4800;
    if (now - lastShockwaveTime > interval) {
      lastShockwaveTime = now;
      triggerShockwave();
    }
  }

  function triggerShockwave() {
    const shockwave = document.createElement('div');
    shockwave.classList.add('sphere-shockwave');
    container.appendChild(shockwave);
    
    // Auto-remove after expansion animation finishes
    setTimeout(() => {
      shockwave.remove();
    }, 1800);
  }

  function createLightningArc() {
    const angle1 = Math.random() * Math.PI * 2;
    const angle2 = angle1 + (Math.random() * 0.9 + 0.3) * (Math.random() > 0.5 ? 1 : -1);

    const r1 = baseRadius * 0.82;
    const r2 = baseRadius * 1.15;

    const startX = centerX + Math.cos(angle1) * r1;
    const startY = centerY + Math.sin(angle1) * r1;
    const endX = centerX + Math.cos(angle2) * r2;
    const endY = centerY + Math.sin(angle2) * r2;

    const segments = [];
    const steps = 8;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const targetX = startX + (endX - startX) * t;
      const targetY = startY + (endY - startY) * t;

      // Add electric noise displacement
      const offsetX = (Math.random() - 0.5) * 22;
      const offsetY = (Math.random() - 0.5) * 22;

      segments.push({
        x: i === steps ? endX : targetX + offsetX,
        y: i === steps ? endY : targetY + offsetY
      });
    }

    lightningArcs.push({
      segments: segments,
      alpha: 1.0,
      life: 1.0,
      color: Math.random() > 0.5 ? '#22D3EE' : '#3B82F6'
    });
  }

  let filterSeed = 0;

  // 60 FPS Render Loop
  function animate() {
    // 0. Animate SVG turbulence seed (Fluid Displacement flow)
    const filterTurbulence = document.querySelector('#chakra-leakage-filter feTurbulence');
    if (filterTurbulence) {
      filterSeed = (filterSeed + (hoverActive ? 0.95 : 0.45)) % 1000;
      filterTurbulence.setAttribute('seed', Math.floor(filterSeed));
    }

    // 1. Spawning Detaching/Escaping Wisp Particles
    if (Math.random() < (hoverActive ? 0.45 : 0.22)) {
      const sizeChoices = [2, 3, 5, 7];
      particles.push({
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

    pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

    // 2. Draw Orbiting & Leaking Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      let p = particles[i];
      
      if (p.isTechSpark) {
        p.customCoords.x += p.vx;
        p.customCoords.y += p.vy;
        p.alpha -= 0.035;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
      } else {
        p.angle += p.speed * speedMultiplier * (hoverActive ? 1.6 : 1.0);
      }
      
      let r = baseRadius + p.radiusOffset;

      if (p.burstActive && !p.isTechSpark) {
        p.burstProgress += p.isDetached ? 0.025 : 0.04;
        const displacement = Math.sin(p.burstProgress * Math.PI) * p.burstMaxDist;
        
        if (p.isDetached) {
          // Spiraling outward continuously
          r += p.burstProgress * p.burstMaxDist;
          p.alpha = 1 - p.burstProgress;
        } else {
          r += displacement;
        }

        if (p.burstProgress >= 1.0) {
          if (p.isDetached) {
            particles.splice(i, 1);
            continue;
          } else {
            p.burstActive = false;
          }
        }
      }

      const x = p.isTechSpark ? p.customCoords.x : (centerX + Math.cos(p.angle) * r);
      const y = p.isTechSpark ? p.customCoords.y : (centerY + Math.sin(p.angle) * r);

      pCtx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      pCtx.beginPath();
      pCtx.arc(x, y, p.size, 0, Math.PI * 2);
      pCtx.fill();
    }

    // 2.5. Update Orbiting Technology Capsules & Connection lines
    updateTechCapsules();

    // 3. Draw Leaking Chakra Streams (Spiraling Wisps)
    for (let s of streams) {
      s.angle += s.speed * speedMultiplier * (hoverActive ? 1.5 : 1.0);
      
      pCtx.save();
      pCtx.beginPath();
      
      const steps = 15;
      const startAngle = s.angle;
      
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const currentAngle = startAngle + s.length * t * (s.speed > 0 ? 1 : -1);
        
        // Add waving wisp displacement
        const wispDisplacement = Math.sin(t * Math.PI * 2.5 + performance.now() * 0.007) * 14;
        const r = baseRadius + s.radiusOffset + wispDisplacement;
        
        const sx = centerX + Math.cos(currentAngle) * r;
        const sy = centerY + Math.sin(currentAngle) * r;
        
        if (j === 0) {
          pCtx.moveTo(sx, sy);
        } else {
          pCtx.lineTo(sx, sy);
        }
      }
      
      pCtx.strokeStyle = `rgba(${s.color}, ${s.alpha * (hoverActive ? 1.3 : 1.0)})`;
      pCtx.lineWidth = s.thickness;
      pCtx.shadowBlur = hoverActive ? 18 : 10;
      pCtx.shadowColor = `rgba(${s.color}, 0.8)`;
      pCtx.stroke();
      pCtx.restore();
    }

    // 4. Draw Lightning (Layer 6)
    lCtx.clearRect(0, 0, lightningCanvas.width, lightningCanvas.height);
    triggerLightning();
    updateShockwaves();

    for (let i = lightningArcs.length - 1; i >= 0; i--) {
      const arc = lightningArcs[i];
      arc.life -= hoverActive ? 0.16 : 0.09; // 100-300ms life

      if (arc.life <= 0) {
        lightningArcs.splice(i, 1);
        continue;
      }

      lCtx.save();
      lCtx.beginPath();
      lCtx.moveTo(arc.segments[0].x, arc.segments[0].y);

      for (let j = 1; j < arc.segments.length; j++) {
        lCtx.lineTo(arc.segments[j].x, arc.segments[j].y);
      }

      lCtx.strokeStyle = arc.color;
      lCtx.globalAlpha = arc.life;
      lCtx.lineWidth = hoverActive ? 3.0 : 1.8;
      lCtx.shadowBlur = 15;
      lCtx.shadowColor = arc.color;
      lCtx.stroke();
      lCtx.restore();
    }

    requestAnimationFrame(animate);
  }

  animate();
}
