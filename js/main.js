document.addEventListener('DOMContentLoaded', () => {
  // Elegant floating thread particles
  const container = document.getElementById('threads');
  if (container) {
    for (let i = 0; i < 100; i++) {
      const t = document.createElement('span');
      const size = Math.random() * 1.2 + 0.3;
      const delay = Math.random() * 30;
      const duration = Math.random() * 25 + 18;
      const colors = ['#f0e0b8', '#8ec5ff', '#c9b8ff', '#ff7a9a', '#b8f0ff'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      t.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${Math.random() * 60 + 30}px;
        background: linear-gradient(to bottom, transparent, ${color}, transparent);
        opacity: ${Math.random() * 0.25 + 0.04};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: threadDrift ${duration}s linear infinite;
        animation-delay: -${delay}s;
        pointer-events: none;
        border-radius: 1px;
        filter: blur(0.4px);
      `;
      container.appendChild(t);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes threadDrift {
      0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
      12% { opacity: 0.35; }
      88% { opacity: 0.35; }
      100% { transform: translateY(-120vh) translateX(${Math.random() > 0.5 ? 50 : -50}px) rotate(20deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // Refined weaving canvas
  const canvas = document.getElementById('weave-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, threads = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 22; i++) {
      threads.push({
        x: Math.random() * w,
        y: Math.random() * h,
        len: 100 + Math.random() * 160,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() - 0.5) * 0.35,
        alpha: 0.03 + Math.random() * 0.06,
        color: Math.random() > 0.5 ? '#f0e0b8' : '#8ec5ff'
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      threads.forEach(t => {
        t.x += Math.cos(t.angle) * t.speed;
        t.y += Math.sin(t.angle) * t.speed;
        if (t.x < -150 || t.x > w + 150 || t.y < -150 || t.y > h + 150) {
          t.x = Math.random() * w;
          t.y = Math.random() * h;
        }
        ctx.beginPath();
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(t.x + Math.cos(t.angle) * t.len, t.y + Math.sin(t.angle) * t.len);
        ctx.strokeStyle = t.color;
        ctx.globalAlpha = t.alpha;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Nav scroll
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // Smooth reveal
  const reveals = document.querySelectorAll('.section, .card, .thread-card, .char-card, .page-card, .gallery-grid figure, .detail-grid, .info-card, .timeline-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Hover lace spark
  document.querySelectorAll('.page-card, .thread-card, .char-card, .card, .info-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      for (let i = 0; i < 5; i++) {
        const s = document.createElement('span');
        s.style.cssText = `
          position: absolute; width: 1px; height: 22px;
          background: linear-gradient(to bottom, transparent, #f0e0b8, transparent);
          opacity: 0.7; left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;
          animation: laceSpark 0.7s ease forwards; pointer-events: none;
        `;
        card.appendChild(s);
        setTimeout(() => s.remove(), 700);
      }
    });
  });
  const sparkStyle = document.createElement('style');
  sparkStyle.textContent = `@keyframes laceSpark { to { transform: translateY(-28px) scaleY(0.2); opacity: 0; } }`;
  document.head.appendChild(sparkStyle);
});
