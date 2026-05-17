/* ═══════════════════════════════════════════════
   Deepak K — SDET Portfolio · script.js
   ═══════════════════════════════════════════════ */

(() => {
  "use strict";

  /* ─── PARTICLE CANVAS ─── */
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 80);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    particles.forEach((p, i) => {
      // Move
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? `rgba(108,99,255,${p.alpha * 0.7})`
        : `rgba(108,99,255,${p.alpha})`;
      ctx.fill();

      // Connect nearby
      for (let j = i + 1; j < particles.length; j++) {
        const dx = p.x - particles[j].x;
        const dy = p.y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isLight
            ? `rgba(108,99,255,${0.1 * (1 - dist / 140)})`
            : `rgba(108,99,255,${0.15 * (1 - dist / 140)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Mouse interaction
      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mDist < 160) {
        const force = (160 - mDist) / 160;
        p.x += (mdx / mDist) * force * 1.5;
        p.y += (mdy / mDist) * force * 1.5;
      }
    });

    animFrame = requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });

  document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  /* ─── CURSOR GLOW ─── */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
  }

  /* ─── TYPED TEXT EFFECT ─── */
  const typedEl = document.getElementById("typedText");
  const phrases = [
    "Software Development Engineer in Test",
    "Automation Framework Architect",
    "API Testing Specialist",
    "BDD Cucumber Expert",
    "CI/CD Pipeline Integrator",
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeTimeout;

  function typeWriter() {
    const current = phrases[phraseIdx];
    if (!isDeleting) {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        typeTimeout = setTimeout(typeWriter, 2000);
        return;
      }
      typeTimeout = setTimeout(typeWriter, 55 + Math.random() * 40);
    } else {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typeTimeout = setTimeout(typeWriter, 400);
        return;
      }
      typeTimeout = setTimeout(typeWriter, 30);
    }
  }

  if (typedEl) typeWriter();

  /* ─── NAVBAR SCROLL ─── */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    const scrollY = window.scrollY;

    // Toggle scrolled class
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 60);
    }

    // Active nav link
    let currentSection = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollY >= top) currentSection = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentSection}`
      );
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ─── HAMBURGER MENU ─── */
  const hamburger = document.getElementById("hamburger");
  const navLinksContainer = document.getElementById("navLinks");

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener("click", () => {
      navLinksContainer.classList.toggle("open");
      hamburger.classList.toggle("active");
    });

    // Close on link click
    navLinksContainer.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("open");
        hamburger.classList.remove("active");
      });
    });
  }

  /* ─── THEME TOGGLE ─── */
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle?.querySelector(".theme-icon");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "light" ? "☀️" : "🌙";
    }
  }

  // Restore saved theme
  const saved = localStorage.getItem("portfolio-theme") || "dark";
  setTheme(saved);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ─── SCROLL REVEAL (Intersection Observer) ─── */
  const revealEls = document.querySelectorAll(
    ".animate-in, .skill-category, .project-card, .timeline-item, .edu-card, .contact-card, .contact-form-wrap, .proficiency-section, .about-card"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => {
    // Add animate-in class if not already present for elements that need it
    if (!el.classList.contains("animate-in")) {
      el.classList.add("animate-in");
    }
    revealObserver.observe(el);
  });

  /* ─── PROFICIENCY BAR FILLS ─── */
  const profBars = document.querySelectorAll(".prof-bar-fill");
  const profObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute("data-width");
          entry.target.style.width = width + "%";
          profObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  profBars.forEach((bar) => profObserver.observe(bar));

  /* ─── COUNTER ANIMATION (Hero Stats) ─── */
  const statNums = document.querySelectorAll(".stat-num");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.getAttribute("data-target"));
          if (isNaN(target)) return;
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = isDecimal ? val.toFixed(1) : Math.round(val);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  statNums.forEach((el) => counterObserver.observe(el));

  /* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const top =
          targetEl.getBoundingClientRect().top +
          window.scrollY -
          80;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ─── CONTACT FORM HANDLER ─── */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("cfName")?.value.trim();
      const email = document.getElementById("cfEmail")?.value.trim();
      const subject = document.getElementById("cfSubject")?.value.trim();
      const message = document.getElementById("cfMessage")?.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all required fields.";
        formStatus.className = "form-status error";
        return;
      }

      // Build mailto link as fallback
      const mailtoSubject = encodeURIComponent(
        subject || "Portfolio Contact from " + name
      );
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      const mailto = `mailto:deepakkailasam1502@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      // Show success
      formStatus.textContent = "Opening your email client...";
      formStatus.className = "form-status success";

      window.location.href = mailto;

      // Reset after delay
      setTimeout(() => {
        contactForm.reset();
        formStatus.textContent = "Thank you! Message prepared.";
      }, 2000);
    });
  }

  /* ─── TILT EFFECT ON CARDS ─── */
  document.querySelectorAll(".glass").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -3;
      const rotateY = ((x - cx) / cx) * 3;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ─── PRELOADER (hide after load) ─── */
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });
})();
