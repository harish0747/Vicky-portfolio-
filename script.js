/* ==========================================================================
   VIGNESH M — PORTFOLIO SCRIPT
   Boot sequence, network canvas, typing effect, reveal, counters, form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Boot screen ---------- */
  const bootScreen = document.getElementById('boot-screen');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const finishBoot = () => bootScreen.classList.add('hide');
  if (prefersReduced) {
    finishBoot();
  } else {
    setTimeout(finishBoot, 3400);
  }
  // Allow skipping the boot animation with a click/tap
  bootScreen.addEventListener('click', finishBoot);

  /* ---------- Typing effect (hero role) ---------- */
  const roles = [
    'Cybersecurity Analyst',
    'Cloud Security Analyst',
    'AWS Certified Cloud Practitioner',
    'Digital Forensics Enthusiast'
  ];
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    let roleIndex = 0, charIndex = 0, deleting = false;

    const type = () => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1600);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(type, deleting ? 40 : 70);
    };
    type();
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated skill bars ---------- */
  const bars = document.querySelectorAll('.bar-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.level + '%';
        barObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(bar => barObserver.observe(bar));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));
        const tick = () => {
          current += step;
          if (current >= target) {
            el.textContent = target;
          } else {
            el.textContent = current;
            requestAnimationFrame(tick);
          }
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Rail nav active state + smooth section tracking ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const railDots = document.querySelectorAll('.rail-dot');
  const setActiveRail = (id) => {
    railDots.forEach(dot => {
      dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
    });
  };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActiveRail(entry.target.id);
    });
  }, { threshold: 0.5 });
  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.classList.toggle('active', isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Contact form (client-side demo handling) ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '> message queued — I\'ll reply to your email shortly.';
    form.reset();
    setTimeout(() => { status.textContent = ''; }, 6000);
  });

  /* ---------- Mouse glow ---------- */
  const glow = document.getElementById('mouse-glow');
  if (!prefersReduced) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  } else {
    glow.style.display = 'none';
  }

  /* ---------- Ambient network / particle canvas ---------- */
  const canvas = document.getElementById('net-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const PARTICLE_COUNT = Math.min(70, Math.floor((width * height) / 22000));

  function initParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6
    }));
  }
  initParticles();

  const LINK_DIST = 140;

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = `rgba(63, 224, 255, ${0.14 * (1 - dist / LINK_DIST)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(63, 224, 255, 0.45)';
      ctx.fill();
    });

    if (!prefersReduced) requestAnimationFrame(drawFrame);
  }

  if (!prefersReduced) {
    drawFrame();
  } else {
    canvas.style.display = 'none';
  }

});
