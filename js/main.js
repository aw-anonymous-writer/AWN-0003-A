document.addEventListener('DOMContentLoaded', () => {
  const isMobile = window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent);

  // Hamburger menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  // Elegant floating thread particles — reduced on mobile
  const container = document.getElementById('threads');
  if (container && !isMobile) {
    const count = 50;
    for (let i = 0; i < count; i++) {
      const t = document.createElement('span');
      const size = Math.random() * 1.0 + 0.3;
      const delay = Math.random() * 20;
      const duration = Math.random() * 20 + 15;
      const colors = ['#f0e0b8', '#8ec5ff', '#c9b8ff', '#ff7a9a', '#b8f0ff'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      t.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${Math.random() * 40 + 20}px;
        background: linear-gradient(to bottom, transparent, ${color}, transparent);
        opacity: ${Math.random() * 0.2 + 0.03};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: threadDrift ${duration}s linear infinite;
        animation-delay: -${delay}s;
        pointer-events: none;
        border-radius: 1px;
      `;
      container.appendChild(t);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes threadDrift {
      0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
      15% { opacity: 0.3; }
      85% { opacity: 0.3; }
      100% { transform: translateY(-110vh) translateX(${Math.random() > 0.5 ? 30 : -30}px) rotate(15deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // Weaving canvas — skip on mobile
  const canvas = document.getElementById('weave-canvas');
  if (canvas && !isMobile) {
    const ctx = canvas.getContext('2d');
    let w, h, threads = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 12; i++) {
      threads.push({
        x: Math.random() * w,
        y: Math.random() * h,
        len: 80 + Math.random() * 100,
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() - 0.5) * 0.25,
        alpha: 0.025 + Math.random() * 0.04,
        color: Math.random() > 0.5 ? '#f0e0b8' : '#8ec5ff'
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      threads.forEach(t => {
        t.x += Math.cos(t.angle) * t.speed;
        t.y += Math.sin(t.angle) * t.speed;
        if (t.x < -100 || t.x > w + 100 || t.y < -100 || t.y > h + 100) {
          t.x = Math.random() * w;
          t.y = Math.random() * h;
        }
        ctx.beginPath();
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(t.x + Math.cos(t.angle) * t.len, t.y + Math.sin(t.angle) * t.len);
        ctx.strokeStyle = t.color;
        ctx.globalAlpha = t.alpha;
        ctx.lineWidth = 0.5;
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
      nav.classList.toggle('scrolled', window.scrollY > 30);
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
  }, { threshold: 0.1 });
  reveals.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Hover lace spark — desktop only
  if (!isMobile) {
    document.querySelectorAll('.page-card, .thread-card, .char-card, .card, .info-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        for (let i = 0; i < 3; i++) {
          const s = document.createElement('span');
          s.style.cssText = `
            position: absolute; width: 1px; height: 18px;
            background: linear-gradient(to bottom, transparent, #f0e0b8, transparent);
            opacity: 0.6; left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;
            animation: laceSpark 0.6s ease forwards; pointer-events: none;
          `;
          card.appendChild(s);
          setTimeout(() => s.remove(), 600);
        }
      });
    });
    const sparkStyle = document.createElement('style');
    sparkStyle.textContent = `@keyframes laceSpark { to { transform: translateY(-22px) scaleY(0.2); opacity: 0; } }`;
    document.head.appendChild(sparkStyle);
  }
});
