/* ==========================================
   AMORIM SYSTEMS — PARTICLE SYSTEM
   ========================================== */

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: 0, y: 0 };
    this.animId = null;

    this.resize();
    this.initParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  initParticles() {
    this.particles = [];
    const count = Math.min(Math.floor((this.W * this.H) / 15000), 80);

    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle(x, y) {
    return {
      x: x ?? Math.random() * this.W,
      y: y ?? Math.random() * this.H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5 ? [0, 212, 255] : [0, 102, 255],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.02,
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.initParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const p1 = this.particles[i];
        const p2 = this.particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(0, 180, 255, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }

      // Mouse interaction
      const p = this.particles[i];
      const mx = p.x - this.mouse.x;
      const my = p.y - this.mouse.y;
      const md = Math.sqrt(mx * mx + my * my);

      if (md < 150) {
        const alpha = (1 - md / 150) * 0.3;
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
        this.ctx.lineTo(this.mouse.x, this.mouse.y);
        this.ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        this.ctx.lineWidth = 0.8;
        this.ctx.stroke();

        const force = (150 - md) / 150 * 0.5;
        p.vx += (mx / md) * force * 0.1;
        p.vy += (my / md) * force * 0.1;
      }
    }
  }

  drawParticles() {
    for (const p of this.particles) {
      p.pulse += p.pulseSpeed;
      const pulsed = p.opacity + Math.sin(p.pulse) * 0.2;

      p.x += p.vx;
      p.y += p.vy;

      p.vx *= 0.99;
      p.vy *= 0.99;

      if (p.x < 0 || p.x > this.W) p.vx *= -1;
      if (p.y < 0 || p.y > this.H) p.vy *= -1;
      p.x = Math.max(0, Math.min(this.W, p.x));
      p.y = Math.max(0, Math.min(this.H, p.y));

      const [r, g, b] = p.color;
      const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${pulsed})`);
      gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
      this.ctx.fillStyle = gradient;
      this.ctx.fill();

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(pulsed * 2, 1)})`;
      this.ctx.fill();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.W, this.H);
    this.drawConnections();
    this.drawParticles();
    this.animId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }
}

window.ParticleSystem = ParticleSystem;
