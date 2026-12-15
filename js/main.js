document.addEventListener('DOMContentLoaded', () => {
  // Thread particles
  const container = document.getElementById('threads');
  if (container) {
    for (let i = 0; i < 80; i++) {
      const t = document.createElement('span');
      const size = Math.random() * 1.8 + 0.4;
      const delay = Math.random() * 25;
      const duration = Math.random() * 20 + 15;
      const colors = ['#e8d5a3', '#7dd3fc', '#c4b5fd', '#f43f5e', '#a5f3fc'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      t.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${Math.random() * 40 + 20}px;
        background: ${color};
        opacity: ${Math.random() * 0.3 + 0.05};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: threadFloat ${duration}s linear infinite;
        animation-delay: -${delay}s;
        pointer-events: none;
        filter: blur(0.5px);
        border-radius: 1px;
      `;
      container.appendChild(t);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes threadFloat {
      0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
      10% { opacity: 0.4; }
      90% { opacity: 0.4; }
      100% { transform: translateY(-110vh) translateX(${Math.random() > 0.5 ? 40 : -40}px) rotate(15deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // Canvas weaving patterns
  const canvas = document.getElementById('weave-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, lines = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 18; i++) {
      lines.push({
        x: Math.random() * w,
        y: Math.random() * h,
        len: 80 + Math.random() * 120,
        angle: Math.random() * Math.PI,
        speed: (Math.random() - 0.5) * 0.4,
        alpha: 0.04 + Math.random() * 0.08,
        color: Math.random() > 0.6 ? '#e8d5a3' : '#7dd3fc'
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      lines.forEach(l => {
        l.x += Math.cos(l.angle) * l.speed;
        l.y += Math.sin(l.angle) * l.speed;
        if (l.x < -100 || l.x > w + 100 || l.y < -100 || l.y > h + 100) {
          l.x = Math.random() * w;
          l.y = Math.random() * h;
        }
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + Math.cos(l.angle) * l.len, l.y + Math.sin(l.angle) * l.len);
        ctx.strokeStyle = l.color;
        ctx.globalAlpha = l.alpha;
        ctx.lineWidth = 0.8;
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
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.section, .card, .thread-card, .char-card, .page-card, .gallery-grid figure, .detail-grid');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Hover thread sparks
  document.querySelectorAll('.page-card, .thread-card, .char-card, .card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      for (let i = 0; i < 4; i++) {
        const s = document.createElement('span');
        s.style.cssText = `
          position: absolute; width: 2px; height: 16px; background: #e8d5a3; opacity: 0.6;
          left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;
          animation: spark 0.6s ease forwards; pointer-events: none;
        `;
        card.appendChild(s);
        setTimeout(() => s.remove(), 600);
      }
    });
  });
  const sparkStyle = document.createElement('style');
  sparkStyle.textContent = `@keyframes spark { to { transform: translateY(-20px) scaleY(0.3); opacity: 0; } }`;
  document.head.appendChild(sparkStyle);
});
