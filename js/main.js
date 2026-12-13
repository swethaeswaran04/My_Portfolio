/* ==========================================================================
   SWETHA E — PORTFOLIO SCRIPT
   Modular, dependency-free ES6+ wrapped in an IIFE (no global pollution).
   Works cleanly over file:// (double-click index.html) and HTTP/HTTPS.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     EDITABLE PORTFOLIO DATA
     Update roles, skills, projects, and contact info here.
     ------------------------------------------------------------------------ */
  const PORTFOLIO_DATA = {
    // EDIT: Update email address, subject, and prefilled body in one place
    contactEmail: {
      to: 'swethaeswaran04@gmail.com',
      subject: "Portfolio Inquiry: Let's Connect",
      body:
        'Hi Swetha,\n\n' +
        'I came across your portfolio and would like to get in touch regarding...\n\n' +
        'Regards,\n[Your Name]'
    },

    // EDIT: Update your profile photo path, alt text, and intrinsic dimensions here
    profilePhoto: {
      src: 'Photos/Me.jpeg',
      alt: 'Portrait of Swetha E',
      width: 1080,
      height: 1440
    },

    // EDIT: Update your resume PDF path and download filename here
    resume: {
      url: 'pdf/SwethaResume.pdf',
      filename: 'SwethaResume.pdf'
    },

    typingRoles: [
      'Machine Learning Engineer',
      'Full-Stack Developer',
      'Problem Solver'
    ],

    skills: [
      {
        category: 'Programming',
        items: ['Java', 'C++', 'Python', 'JavaScript', 'SQL']
      },
      {
        category: 'ML & AI',
        items: [
          'XGBoost',
          'Scikit-Learn',
          'Pandas',
          'NumPy',
          'Knowledge Graphs (OWL/RDF)',
          'Semantic Reasoning'
        ]
      },
      {
        category: 'Backend & Databases',
        items: [
          'Node.js',
          'Express.js',
          'RESTful APIs',
          'JWT Authentication',
          'SQL',
          'MongoDB'
        ]
      },
      {
        category: 'Frontend',
        items: ['React.js', 'HTML', 'CSS']
      },
      {
        category: 'Cloud & Systems',
        items: ['AWS (EC2, S3, deployment basics)', 'Scalable Systems (basics)']
      },
      {
        category: 'Tools',
        items: ['Git & GitHub', 'Figma', 'Power BI', 'Excel']
      }
    ],

    projects: [
      {
        id: 'nutrition-ontology-ml',
        title: 'Ontology-Driven ML Framework for Personalized Nutrition Recommendation',
        category: 'ML & AI',
        status: 'In Progress',
        summary:
          'Hybrid recommendation framework uniting an OWL/RDF nutrition knowledge graph with XGBoost classifiers for personalized, goal-driven meal rankings.',
        highlights: [
          'Hybrid architecture combining an OWL/RDF nutrition knowledge graph with XGBoost to predict food preferences and dietary suitability.',
          'Engineering features from ontological relationships to train XGBoost classifiers for personalized, goal-driven meal rankings.',
          'Building an end-to-end pipeline that passes semantic rules and ML inference into a real-time recommendation flow.'
        ],
        tags: ['Python', 'XGBoost', 'OWL/RDF', 'Knowledge Graphs', 'Pandas'],
        // EDIT: Replace "#" with your GitHub repository URL
        githubUrl: '#',
        // Set to "#" if you deploy a demo later, or null when not applicable
        liveUrl: null
      },
      {
        id: 'geolocation-attendance',
        title: 'Geo-location Based Attendance System',
        category: 'Full-Stack',
        status: null,
        summary:
          'Collaborative full-stack attendance platform featuring Node.js/Express REST APIs, MongoDB Atlas, JWT authentication, and geo-location validation.',
        highlights: [
          'Scalable backend using Node.js, Express.js, and MongoDB Atlas with secure REST APIs and JWT authentication; built collaboratively in a team.',
          'Geo-location validation logic to prevent proxy check-ins.',
          'Integrated backend with the frontend client for robust data flow under varying network conditions.',
          'Designed for high availability and fault tolerance.'
        ],
        tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        githubUrl: 'https://github.com/swethaeswaran04/Geo_location_Attendance',
        // Set to a URL if you deploy a live demo later
        liveUrl: null
      },
      {
        id: 'certificate-portal',
        title: 'Certificate Request Portal',
        category: 'Full-Stack',
        status: null,
        summary:
          'Full-stack React and SQL web application streamlining academic certificate requests with real-time tracking and automated workflows.',
        highlights: [
          'Scalable full-stack web app using React and SQL with RESTful APIs.',
          'Real-time request tracking and workflow automation that reduces manual processing effort.',
          'Modular, maintainable components following clean code and API design best practices.'
        ],
        tags: ['React', 'SQL', 'REST APIs'],
        githubUrl: 'https://github.com/swethaeswaran04/CertificateRequest_fullstack',
        // Set to a URL if you deploy a live demo later
        liveUrl: null
      },
      {
        id: 'supply-chain-dashboard',
        title: 'Supply Chain Inventory Analysis Dashboard',
        category: 'Data Analytics',
        status: null,
        summary:
          'Interactive Power BI analytics dashboard surfacing stock levels, turnover velocity, supplier performance, and demand bottlenecks.',
        highlights: [
          'Interactive Power BI dashboard monitoring stock levels, inventory turnover, supplier performance, and demand trends.',
          'Data cleaning, transformation, and modeling with Power Query and DAX.',
          'Dynamic visuals and KPI dashboards to spot shortages, excess inventory, and bottlenecks.'
        ],
        tags: ['Power BI', 'DAX', 'Power Query'],
        githubUrl: 'https://github.com/swethaeswaran04/-Supply_Chain_Inventory_Analysis_PBI',
        // Set to a URL if you deploy a live demo later
        liveUrl: null
      }
    ],

    // EDIT: Update hackathonName, organizer, year, projectBuilt, and certificateImage if needed
    featuredAchievement: {
      title: 'Top 10 Finalist, 4th Place, Hackathon',
      badge: '4th Place · Top 10 Teams',
      result: 'Secured 4th position among the top 10 teams',
      hackathonName: 'Alliance ONE 3.O',
      organizer: 'Alliance University',
      year: '2025',
      projectBuilt:
        'AI-Powered Resume & Job Matching System — An AI-powered recruitment and career platform that parses resumes to evaluate role eligibility and rank candidates based on industry relevance, providing recruiters with structured, secure access to hiring insights. For job seekers, the system delivers data-driven career feedback and personalized course recommendations to bridge skill gaps and strengthen their resumes.',
      rankNumber: 4,
      rankSuffix: 'th',
      topTeamsNumber: 10,
      certificateImage: 'Photos/Hac_cer.jpeg',
      certificateAlt: 'Hackathon certificate: 4th place, top 10 teams',
      certificateWidth: 884,
      certificateHeight: 1280
    },

    // EDIT: Add more certifications to this array to render additional cards automatically
    certifications: [
      {
        id: 'nasscom-ds-beginners',
        title: 'Data Science for Beginners',
        candidate: 'Swetha Eswaran',
        issuer: 'NASSCOM · IT-ITeS Sector Skills Council',
        alignmentNote:
          'Aligned to Competency Standards developed by IT-ITeS Sector Skills Council Nasscom in collaboration with Industry and approved by Government.',
        issueDate: '28 Nov 2026',
        certId: 'FSP/2026/11/10543712',
        category: 'Gold',
        gradingScale: 'Gold >= 70%, Silver 60%-69%, Bronze 50%-59%',
        moduleId: 'N8102',
        nsqfLevel: '6',
        maxMarks: 100,
        marksObtained: 95,
        percentage: '95.00%',
        images: [
          {
            src: 'Photos/DS_Cer_1.png',
            alt: 'Data Science for Beginners certificate, page 1: candidate and course details',
            width: 897,
            height: 634,
            label: 'Page 1 · Certificate',
            downloadName: 'Data_Science_for_Beginners_Page1_SwethaE.png'
          },
          {
            src: 'Photos/DS_Cer_2.png',
            alt: 'Data Science for Beginners certificate, page 2: assessment score details',
            width: 895,
            height: 631,
            label: 'Page 2 · Score Details',
            downloadName: 'Data_Science_for_Beginners_Page2_SwethaE.png'
          }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Helpers & Media Queries
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function svgGitHub() {
    return (
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>' +
      '<path d="M9 18c-4.51 2-5-2-7-2"></path>' +
      '</svg>'
    );
  }

  function svgExternalLink() {
    return (
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
      '<polyline points="15 3 21 3 21 9"></polyline>' +
      '<line x1="10" y1="14" x2="21" y2="3"></line>' +
      '</svg>'
    );
  }

  function svgTrophy() {
    return (
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>' +
      '<path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>' +
      '<path d="M4 22h16"></path>' +
      '<path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>' +
      '<path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>' +
      '<path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>' +
      '</svg>'
    );
  }

  function svgCertificate() {
    return (
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="8" r="6"></circle>' +
      '<path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>' +
      '</svg>'
    );
  }

  function svgCopy() {
    return (
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>' +
      '<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>' +
      '</svg>'
    );
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        // Fall through to execCommand fallback
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  function attachCardTilt(elements, maxDeg) {
    if (!hasFinePointer.matches || prefersReducedMotion.matches || !elements.length) return;
    const tiltLimit = maxDeg || 6;
    elements.forEach(function (card) {
      card.addEventListener('mousemove', function (event) {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * tiltLimit).toFixed(2);
        const rotateY = (x * tiltLimit).toFixed(2);
        card.style.transform =
          'perspective(900px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-3px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  function trapModalFocus(modal, event) {
    if (event.key !== 'Tab' || !modal || modal.hidden) return;
    const focusable = Array.prototype.slice
      .call(
        modal.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return !el.hidden && el.offsetParent !== null;
      });
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (localStorage + ARIA state)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    function syncButtonLabel(theme) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    syncButtonLabel(currentTheme);

    toggleBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      syncButtonLabel(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (err) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Navbar Scroll State, Scroll Progress & Back-to-Top
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) {
        progressBar.style.width = progress.toFixed(2) + '%';
      }
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollY > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollY > 420);
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
        });
      });
    }

    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer & Active Section Highlighting
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    function setMobileMenu(isOpen) {
      if (!menuToggle || !mobileNav) return;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      mobileNav.hidden = !isOpen;
    }

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', function () {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });

      mobileNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
          setMobileMenu(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !mobileNav.hidden) {
          setMobileMenu(false);
          menuToggle.focus();
        }
      });
    }

    // Active section observer
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('data-section') === id;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Hero Typing Animation
     ------------------------------------------------------------------------ */
  function initTypingEffect() {
    const target = document.getElementById('typedText');
    const roles = PORTFOLIO_DATA.typingRoles;
    if (!target || !roles.length) return;

    if (prefersReducedMotion.matches) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;
    let timerId = null;

    function tick() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        target.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timerId = window.setTimeout(tick, 320);
          return;
        }
        timerId = window.setTimeout(tick, 42);
      } else {
        charIndex += 1;
        target.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          timerId = window.setTimeout(tick, 1900);
          return;
        }
        timerId = window.setTimeout(tick, 75);
      }
    }

    // Pause briefly on the initial role before starting the cycle
    timerId = window.setTimeout(tick, 1800);

    prefersReducedMotion.addEventListener('change', function (event) {
      if (event.matches && timerId) {
        window.clearTimeout(timerId);
        target.textContent = roles[0];
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Hero Interactive Particle Network Canvas
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    const hero = document.getElementById('hero');
    if (!canvas || !hero || prefersReducedMotion.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let animationId = null;
    let isVisible = true;
    const mouse = { x: null, y: null, radius: 130 };

    function createParticles() {
      const area = width * height;
      const count = Math.min(55, Math.max(22, Math.floor(area / 22000)));
      particles = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          size: Math.random() * 1.8 + 1.1
        };
      });
    }

    function resizeCanvas() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function drawFrame() {
      if (!isVisible || prefersReducedMotion.matches) {
        animationId = null;
        return;
      }

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(79, 70, 229, 0.35)' : 'rgba(129, 140, 248, 0.45)';
      const lineBase = isLight ? '79, 70, 229' : '34, 211, 238';

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 0) {
            const push = ((mouse.radius - dist) / mouse.radius) * 0.6;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            const alpha = (1 - dist / 125) * (isLight ? 0.16 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(' + lineBase + ', ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(drawFrame);
    }

    hero.addEventListener('mousemove', function (event) {
      const rect = hero.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    });

    hero.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(function (entries) {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !animationId) {
          drawFrame();
        }
      });
      heroObserver.observe(hero);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    drawFrame();
  }

  /* ------------------------------------------------------------------------
     6. Custom Smooth Cursor Glow (Desktop Fine Pointer Only)
     ------------------------------------------------------------------------ */
  function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow || !hasFinePointer.matches || prefersReducedMotion.matches) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = null;

    function animate() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      glow.style.transform =
        'translate3d(' + (currentX - 170).toFixed(1) + 'px, ' + (currentY - 170).toFixed(1) + 'px, 0)';

      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    document.addEventListener('mousemove', function (event) {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!glow.classList.contains('is-active')) {
        currentX = targetX;
        currentY = targetY;
        glow.classList.add('is-active');
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    });

    document.addEventListener('mouseleave', function () {
      glow.classList.remove('is-active');
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll-Reveal & Animated Counters
     ------------------------------------------------------------------------ */
  function initRevealObserver() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    // Stagger siblings inside grids cleanly
    document.querySelectorAll('.counters-grid, .skills-grid, .projects-grid, .recognition-grid, .contact-cards').forEach(function (grid) {
      const children = grid.querySelectorAll('.reveal');
      children.forEach(function (child, index) {
        child.style.setProperty('--reveal-delay', Math.min(index * 70, 280) + 'ms');
      });
    });

    function revealVisibleOrPassed() {
      const triggerY = window.innerHeight + 60;
      elements.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.add('is-visible');
        }
      });
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });

    revealVisibleOrPassed();
    window.addEventListener('hashchange', function () {
      window.requestAnimationFrame(revealVisibleOrPassed);
    });
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
  }

  function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    function formatCounter(el, value) {
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      return prefix + value + suffix;
    }

    function setFinalValue(el) {
      const target = Number(el.getAttribute('data-count')) || 0;
      el.textContent = formatCounter(el, target);
    }

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      counters.forEach(setFinalValue);
      return;
    }

    const counterObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-count')) || 0;
          const duration = 900;
          const start = performance.now();

          function step(now) {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const current = Math.round(target * eased);
            el.textContent = formatCounter(el, current);
            if (elapsed < 1) {
              window.requestAnimationFrame(step);
            } else {
              el.textContent = formatCounter(el, target);
            }
          }

          window.requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* ------------------------------------------------------------------------
     8. Skills Rendering & Category Filter Tabs
     ------------------------------------------------------------------------ */
  function initSkills() {
    const tabsContainer = document.getElementById('skillTabs');
    const gridContainer = document.getElementById('skillsGrid');
    if (!tabsContainer || !gridContainer) return;

    const categories = ['All'].concat(
      PORTFOLIO_DATA.skills.map(function (group) {
        return group.category;
      })
    );

    let activeCategory = 'All';

    function renderTabs() {
      tabsContainer.innerHTML = categories
        .map(function (cat) {
          const isActive = cat === activeCategory;
          return (
            '<button type="button" class="filter-btn' +
            (isActive ? ' is-active' : '') +
            '" data-skill-cat="' +
            escapeHtml(cat) +
            '" aria-pressed="' +
            String(isActive) +
            '">' +
            escapeHtml(cat) +
            '</button>'
          );
        })
        .join('');
    }

    function renderGrid() {
      const visibleGroups =
        activeCategory === 'All'
          ? PORTFOLIO_DATA.skills
          : PORTFOLIO_DATA.skills.filter(function (g) {
              return g.category === activeCategory;
            });

      gridContainer.innerHTML = visibleGroups
        .map(function (group) {
          const chips = group.items
            .map(function (skill) {
              return '<span class="skill-chip">' + escapeHtml(skill) + '</span>';
            })
            .join('');

          return (
            '<article class="skill-category-card glass-card">' +
            '<div class="skill-cat-header">' +
            '<h3 class="skill-cat-title">' +
            escapeHtml(group.category) +
            '</h3>' +
            '<span class="skill-cat-count">' +
            group.items.length +
            '</span>' +
            '</div>' +
            '<div class="skill-chips">' +
            chips +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    tabsContainer.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-skill-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-skill-cat');
      renderTabs();
      renderGrid();
    });

    renderTabs();
    renderGrid();
  }

  /* ------------------------------------------------------------------------
     9. Projects Rendering, Filtering, 3D Tilt & Details Modal
     ------------------------------------------------------------------------ */
  function initProjectsAndModal() {
    const filterBar = document.getElementById('projectFilters');
    const grid = document.getElementById('projectsGrid');
    const modal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalSummary = document.getElementById('modalSummary');
    const modalBadges = document.getElementById('modalBadges');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalTags = document.getElementById('modalTags');
    const modalActions = document.getElementById('modalActions');

    if (!grid) return;

    let activeFilter = 'All';
    let lastFocusedElement = null;

    function buildActionLinks(project, small) {
      const sizeClass = small ? ' btn-sm' : '';
      let html =
        '<a href="' +
        escapeHtml(project.githubUrl) +
        '" class="btn btn-secondary' +
        sizeClass +
        '"' +
        (project.githubUrl !== '#' ? ' target="_blank" rel="noopener noreferrer"' : ' data-placeholder-link="github"') +
        '>' +
        svgGitHub() +
        '<span>GitHub</span></a>';

      if (project.liveUrl) {
        html +=
          '<a href="' +
          escapeHtml(project.liveUrl) +
          '" class="btn btn-primary' +
          sizeClass +
          '"' +
          (project.liveUrl !== '#' ? ' target="_blank" rel="noopener noreferrer"' : ' data-placeholder-link="demo"') +
          '>' +
          svgExternalLink() +
          '<span>Live Demo</span></a>';
      }
      return html;
    }

    function renderProjects() {
      const items =
        activeFilter === 'All'
          ? PORTFOLIO_DATA.projects
          : PORTFOLIO_DATA.projects.filter(function (p) {
              return p.category === activeFilter;
            });

      grid.innerHTML = items
        .map(function (project) {
          const statusHtml = project.status
            ? '<span class="project-status">' + escapeHtml(project.status) + '</span>'
            : '';

          const highlightsHtml = project.highlights
            .map(function (point) {
              return '<li>' + escapeHtml(point) + '</li>';
            })
            .join('');

          const tagsHtml = project.tags
            .map(function (tag) {
              return '<span class="tag">' + escapeHtml(tag) + '</span>';
            })
            .join('');

          return (
            '<article class="project-card glass-card" data-project-id="' +
            escapeHtml(project.id) +
            '">' +
            '<div>' +
            '<div class="project-top">' +
            '<span class="project-category">' +
            escapeHtml(project.category) +
            '</span>' +
            statusHtml +
            '</div>' +
            '<h3 class="project-title">' +
            escapeHtml(project.title) +
            '</h3>' +
            '<p class="project-summary">' +
            escapeHtml(project.summary) +
            '</p>' +
            '<ul class="project-points">' +
            highlightsHtml +
            '</ul>' +
            '</div>' +
            '<div class="project-footer">' +
            '<div class="tag-list">' +
            tagsHtml +
            '</div>' +
            '<div class="project-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-open-modal="' +
            escapeHtml(project.id) +
            '">Details</button>' +
            buildActionLinks(project, true) +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      attachCardTilt(grid.querySelectorAll('.project-card'), 6);
    }

    function openModal(projectId, triggerEl) {
      if (!modal) return;
      const project = PORTFOLIO_DATA.projects.find(function (p) {
        return p.id === projectId;
      });
      if (!project) return;

      lastFocusedElement = triggerEl || document.activeElement;

      modalBadges.innerHTML =
        '<span class="project-category">' +
        escapeHtml(project.category) +
        '</span>' +
        (project.status
          ? '<span class="project-status">' + escapeHtml(project.status) + '</span>'
          : '');

      modalTitle.textContent = project.title;
      modalSummary.textContent = project.summary;

      modalHighlights.innerHTML = project.highlights
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('');

      modalTags.innerHTML = project.tags
        .map(function (tag) {
          return '<span class="tag">' + escapeHtml(tag) + '</span>';
        })
        .join('');

      modalActions.innerHTML = buildActionLinks(project, false);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) {
        modalCloseBtn.focus();
      }
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (event) {
        const btn = event.target.closest('[data-filter]');
        if (!btn) return;
        activeFilter = btn.getAttribute('data-filter');

        filterBar.querySelectorAll('[data-filter]').forEach(function (button) {
          const isCurrent = button === btn;
          button.classList.toggle('is-active', isCurrent);
          button.setAttribute('aria-pressed', String(isCurrent));
        });

        renderProjects();
      });
    }

    grid.addEventListener('click', function (event) {
      const detailBtn = event.target.closest('[data-open-modal]');
      if (detailBtn) {
        openModal(detailBtn.getAttribute('data-open-modal'), detailBtn);
        return;
      }

      // Also open modal when clicking card title or body (but not action links)
      if (!event.target.closest('a, button')) {
        const card = event.target.closest('[data-project-id]');
        if (card) {
          openModal(card.getAttribute('data-project-id'), card.querySelector('[data-open-modal]'));
        }
      }
    });

    if (modal) {
      modal.addEventListener('click', function (event) {
        if (event.target.hasAttribute('data-modal-close')) {
          closeModal();
        }
      });
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function (event) {
      if (!modal || modal.hidden) return;
      if (event.key === 'Escape') {
        closeModal();
      } else {
        trapModalFocus(modal, event);
      }
    });

    renderProjects();
  }

  /* ------------------------------------------------------------------------
     9b. Shared Multi-Page Certificate Lightbox Modal
     ------------------------------------------------------------------------ */
  function createCertificateLightbox() {
    const modal = document.getElementById('certificateModal');
    const closeBtn = document.getElementById('certModalCloseBtn');
    const modalTitle = document.getElementById('certModalTitle');
    const modalBadge = document.getElementById('certModalBadge');
    const modalCaption = document.getElementById('certModalCaption');
    const mediaWrap = document.getElementById('certLightboxMedia');
    const modalImg = document.getElementById('certModalImg');
    const modalFallback = document.getElementById('certModalFallback');
    const modalFallbackPath = document.getElementById('certModalFallbackPath');
    const galleryNav = document.getElementById('certGalleryNav');
    const prevBtn = document.getElementById('certPrevBtn');
    const nextBtn = document.getElementById('certNextBtn');
    const pageIndicator = document.getElementById('certPageIndicator');
    const downloadLink = document.getElementById('certDownloadLink');

    if (!modal) {
      return { openGallery: function () {} };
    }

    let currentGallery = null;
    let currentIndex = 0;
    let lastTriggerEl = null;
    let touchStartX = null;

    if (modalImg && modalFallback) {
      modalImg.addEventListener('error', function () {
        modalImg.hidden = true;
        modalFallback.hidden = false;
      });
      modalImg.addEventListener('load', function () {
        modalImg.hidden = false;
        modalFallback.hidden = true;
      });
    }

    function renderCurrentPage() {
      if (!currentGallery || !currentGallery.images || !currentGallery.images.length) return;
      const total = currentGallery.images.length;
      currentIndex = ((currentIndex % total) + total) % total;
      const item = currentGallery.images[currentIndex];

      if (modalFallbackPath) modalFallbackPath.textContent = item.src;
      if (downloadLink) {
        downloadLink.setAttribute('href', item.src);
        downloadLink.setAttribute('download', item.downloadName || '');
      }
      if (modalImg) {
        modalImg.hidden = false;
        if (modalFallback) modalFallback.hidden = true;
        modalImg.setAttribute('alt', item.alt || currentGallery.title);
        if (item.width) modalImg.setAttribute('width', String(item.width));
        if (item.height) modalImg.setAttribute('height', String(item.height));
        modalImg.setAttribute('src', item.src);
      }

      if (galleryNav) {
        galleryNav.hidden = total <= 1;
      }
      if (pageIndicator) {
        pageIndicator.textContent = 'Page ' + (currentIndex + 1) + ' of ' + total;
      }
    }

    function openGallery(gallery, startIndex, triggerEl) {
      if (!gallery || !gallery.images || !gallery.images.length) return;
      currentGallery = gallery;
      currentIndex = Number(startIndex) || 0;
      lastTriggerEl = triggerEl || document.activeElement;

      if (modalBadge) {
        modalBadge.textContent = gallery.badge || '';
        modalBadge.classList.toggle('badge-shine--gold', gallery.badgeTone === 'gold');
      }
      if (modalTitle) modalTitle.textContent = gallery.title || '';
      if (modalCaption) modalCaption.textContent = gallery.caption || '';

      renderCurrentPage();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeCertModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    function stepPage(delta) {
      if (!currentGallery || currentGallery.images.length <= 1) return;
      currentIndex += delta;
      renderCurrentPage();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        stepPage(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        stepPage(1);
      });
    }

    if (mediaWrap) {
      mediaWrap.addEventListener(
        'touchstart',
        function (event) {
          if (event.changedTouches && event.changedTouches.length) {
            touchStartX = event.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      mediaWrap.addEventListener(
        'touchend',
        function (event) {
          if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) return;
          const deltaX = event.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(deltaX) >= 40) {
            stepPage(deltaX < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-cert-modal-close]')) {
        closeCertModal();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeCertModal);
    }

    document.addEventListener('keydown', function (event) {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        closeCertModal();
      } else if (event.key === 'ArrowLeft') {
        stepPage(-1);
      } else if (event.key === 'ArrowRight') {
        stepPage(1);
      } else {
        trapModalFocus(modal, event);
      }
    });

    return { openGallery: openGallery };
  }

  /* ------------------------------------------------------------------------
     9c. Featured Hackathon Achievement Card
     ------------------------------------------------------------------------ */
  function initFeaturedAchievement(lightbox) {
    const slot = document.getElementById('featuredAchievementSlot');
    const achievement = PORTFOLIO_DATA.featuredAchievement;
    if (!slot || !achievement) return;

    slot.innerHTML =
      '<article class="featured-achievement-card glass-card reveal">' +
      '<div class="featured-achievement-body">' +
      '<div class="featured-achievement-header">' +
      '<div class="featured-badge-group">' +
      '<span class="trophy-icon-wrap">' +
      svgTrophy() +
      '</span>' +
      '<span class="badge-shine">' +
      escapeHtml(achievement.badge) +
      '</span>' +
      '</div>' +
      '<span class="recognition-year mono">' +
      escapeHtml(achievement.year) +
      '</span>' +
      '</div>' +
      '<h4 class="featured-achievement-title">' +
      escapeHtml(achievement.title) +
      '</h4>' +
      '<div class="featured-achievement-meta">' +
      '<span class="featured-meta-item"><strong>Hackathon:</strong> ' +
      escapeHtml(achievement.hackathonName) +
      '</span>' +
      '<span class="featured-meta-item"><strong>Organizer / Venue:</strong> ' +
      escapeHtml(achievement.organizer) +
      '</span>' +
      '</div>' +
      '<p class="featured-achievement-desc">' +
      escapeHtml(achievement.result) +
      ' at ' +
      escapeHtml(achievement.hackathonName) +
      '. Built: ' +
      escapeHtml(achievement.projectBuilt.replace(/\.+$/, '')) +
      '.</p>' +
      '<div class="achievement-stats">' +
      '<div class="achievement-stat">' +
      '<span class="achievement-stat-value" data-count="' +
      escapeHtml(achievement.topTeamsNumber) +
      '" data-prefix="Top ">Top ' +
      escapeHtml(achievement.topTeamsNumber) +
      '</span>' +
      '<span class="achievement-stat-label">Top 10 Teams</span>' +
      '</div>' +
      '<div class="achievement-stat">' +
      '<span class="achievement-stat-value" data-count="' +
      escapeHtml(achievement.rankNumber) +
      '" data-suffix="' +
      escapeHtml(achievement.rankSuffix) +
      '">' +
      escapeHtml(achievement.rankNumber) +
      escapeHtml(achievement.rankSuffix) +
      '</span>' +
      '<span class="achievement-stat-label">4th Rank</span>' +
      '</div>' +
      '</div>' +
      '<div class="featured-achievement-actions">' +
      '<button type="button" class="btn btn-primary" data-open-cert-modal>' +
      svgExternalLink() +
      '<span>View Certificate</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="featured-achievement-media">' +
      '<button type="button" class="cert-thumb-btn" data-open-cert-modal aria-label="View full hackathon certificate">' +
      '<img src="' +
      escapeHtml(achievement.certificateImage) +
      '" alt="' +
      escapeHtml(achievement.certificateAlt) +
      '" width="' +
      escapeHtml(achievement.certificateWidth) +
      '" height="' +
      escapeHtml(achievement.certificateHeight) +
      '" loading="lazy" class="cert-thumb-img" id="certThumbImg" />' +
      '<span class="cert-thumb-overlay">' +
      svgExternalLink() +
      '<span>Click to enlarge</span>' +
      '</span>' +
      '</button>' +
      '<div class="cert-fallback" id="certThumbFallback" hidden>' +
      '<p class="cert-fallback-title">Certificate preview unavailable</p>' +
      '<p class="cert-fallback-text">Expected image at <code class="mono">' +
      escapeHtml(achievement.certificateImage) +
      '</code></p>' +
      '</div>' +
      '</div>' +
      '</article>';

    attachCardTilt(slot.querySelectorAll('.featured-achievement-card'), 3.5);

    const thumbImg = document.getElementById('certThumbImg');
    const thumbBtn = slot.querySelector('.cert-thumb-btn');
    const thumbFallback = document.getElementById('certThumbFallback');

    if (thumbImg && thumbBtn && thumbFallback) {
      thumbImg.addEventListener('error', function () {
        thumbBtn.hidden = true;
        thumbFallback.hidden = false;
      });
    }

    slot.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-open-cert-modal]');
      if (!trigger) return;
      lightbox.openGallery(
        {
          title: achievement.title,
          badge: achievement.badge,
          badgeTone: 'default',
          caption:
            achievement.result +
            ' — ' +
            achievement.hackathonName +
            ' (' +
            achievement.organizer +
            ', ' +
            achievement.year +
            ')',
          images: [
            {
              src: achievement.certificateImage,
              alt: achievement.certificateAlt,
              width: achievement.certificateWidth,
              height: achievement.certificateHeight,
              downloadName: 'Hackathon_Certificate_SwethaE.jpeg'
            }
          ]
        },
        0,
        trigger
      );
    });
  }

  /* ------------------------------------------------------------------------
     9d. Certifications Rendering, Copy ID & Multi-Page Lightbox Triggers
     ------------------------------------------------------------------------ */
  function initCertifications(lightbox) {
    const grid = document.getElementById('certificationsGrid');
    const items = PORTFOLIO_DATA.certifications || [];
    if (!grid || !items.length) return;

    function buildCertCardHtml(cert) {
      const thumbsHtml = cert.images
        .map(function (img, idx) {
          return (
            '<div class="cert-page-thumb-wrap">' +
            '<button type="button" class="cert-page-thumb-btn" data-cert-id="' +
            escapeHtml(cert.id) +
            '" data-page-index="' +
            idx +
            '" aria-label="View ' +
            escapeHtml(cert.title) +
            ' page ' +
            (idx + 1) +
            '">' +
            '<img src="' +
            escapeHtml(img.src) +
            '" alt="' +
            escapeHtml(img.alt) +
            '" width="' +
            escapeHtml(img.width) +
            '" height="' +
            escapeHtml(img.height) +
            '" loading="lazy" class="cert-page-thumb-img" />' +
            '<span class="cert-page-thumb-label">' +
            escapeHtml(img.label || 'Page ' + (idx + 1)) +
            '</span>' +
            '</button>' +
            '<div class="cert-fallback" hidden>' +
            '<p class="cert-fallback-title">Image unavailable</p>' +
            '<p class="cert-fallback-text">Expected at <code class="mono">' +
            escapeHtml(img.src) +
            '</code></p>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      const progressPct = Math.round((cert.marksObtained / cert.maxMarks) * 100);

      return (
        '<article class="cert-card glass-card reveal" data-cert-card="' +
        escapeHtml(cert.id) +
        '">' +
        '<div class="cert-card-body">' +
        '<div class="cert-card-header">' +
        '<div class="featured-badge-group">' +
        '<span class="cert-icon-wrap">' +
        svgCertificate() +
        '</span>' +
        '<span class="badge-shine badge-shine--gold">' +
        escapeHtml(cert.category) +
        ' Category</span>' +
        '</div>' +
        '<span class="recognition-year mono">' +
        escapeHtml(cert.issueDate) +
        '</span>' +
        '</div>' +
        '<div>' +
        '<h4 class="cert-card-title">' +
        escapeHtml(cert.title) +
        '</h4>' +
        '<p class="cert-issuer">' +
        escapeHtml(cert.issuer) +
        '</p>' +
        '</div>' +
        '<p class="cert-alignment-note">' +
        escapeHtml(cert.alignmentNote) +
        '</p>' +
        '<div class="cert-score-box">' +
        '<div class="cert-score-top">' +
        '<span class="cert-score-label">Assessment Score</span>' +
        '<div class="cert-score-values">' +
        '<span class="cert-score-marks"><span data-count="' +
        escapeHtml(cert.marksObtained) +
        '">' +
        escapeHtml(cert.marksObtained) +
        '</span> / ' +
        escapeHtml(cert.maxMarks) +
        '</span>' +
        '<span class="cert-score-percent">' +
        escapeHtml(cert.percentage) +
        '</span>' +
        '</div>' +
        '</div>' +
        '<div class="cert-progress-track" role="progressbar" aria-label="Assessment score percentage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
        progressPct +
        '">' +
        '<div class="cert-progress-fill" style="--progress-target: ' +
        progressPct +
        '%;"></div>' +
        '</div>' +
        '<p class="cert-grading-scale">Grading scale: ' +
        escapeHtml(cert.gradingScale) +
        '</p>' +
        '</div>' +
        '<div class="cert-details-grid">' +
        '<div class="cert-detail-item cert-detail-item--id">' +
        '<span class="cert-detail-label">Certification ID</span>' +
        '<div class="cert-detail-value-row">' +
        '<span class="cert-detail-value mono">' +
        escapeHtml(cert.certId) +
        '</span>' +
        '<button type="button" class="copy-id-btn" data-copy-id="' +
        escapeHtml(cert.certId) +
        '" aria-label="Copy Certification ID ' +
        escapeHtml(cert.certId) +
        '">' +
        svgCopy() +
        '<span>Copy ID</span>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="cert-detail-item">' +
        '<span class="cert-detail-label">Candidate</span>' +
        '<span class="cert-detail-value">' +
        escapeHtml(cert.candidate) +
        '</span>' +
        '</div>' +
        '<div class="cert-detail-item">' +
        '<span class="cert-detail-label">NSQF Level</span>' +
        '<span class="cert-detail-value">Level ' +
        escapeHtml(cert.nsqfLevel) +
        '</span>' +
        '</div>' +
        '<div class="cert-detail-item">' +
        '<span class="cert-detail-label">Module / NOS ID</span>' +
        '<span class="cert-detail-value mono">' +
        escapeHtml(cert.moduleId) +
        '</span>' +
        '</div>' +
        '<div class="cert-detail-item">' +
        '<span class="cert-detail-label">Date of Issue</span>' +
        '<span class="cert-detail-value">' +
        escapeHtml(cert.issueDate) +
        '</span>' +
        '</div>' +
        '</div>' +
        '<div class="featured-achievement-actions">' +
        '<button type="button" class="btn btn-primary" data-cert-id="' +
        escapeHtml(cert.id) +
        '" data-page-index="0">' +
        svgExternalLink() +
        '<span>View Certificate</span>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '<div class="cert-card-media">' +
        '<div class="cert-thumbs-pair">' +
        thumbsHtml +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }

    const cardsHtml = items.map(buildCertCardHtml).join('');
    grid.insertAdjacentHTML('afterbegin', cardsHtml);

    attachCardTilt(grid.querySelectorAll('.cert-card'), 3.5);

    // Per-thumbnail image fallback
    grid.querySelectorAll('.cert-page-thumb-img').forEach(function (img) {
      img.addEventListener('error', function () {
        const wrap = img.closest('.cert-page-thumb-wrap');
        if (!wrap) return;
        const btn = wrap.querySelector('.cert-page-thumb-btn');
        const fallback = wrap.querySelector('.cert-fallback');
        if (btn) btn.hidden = true;
        if (fallback) fallback.hidden = false;
      });
    });

    // Delegate View Certificate, Thumbnail Click & Copy ID actions
    grid.addEventListener('click', async function (event) {
      const copyBtn = event.target.closest('[data-copy-id]');
      if (copyBtn) {
        const idValue = copyBtn.getAttribute('data-copy-id');
        const copied = await copyTextToClipboard(idValue);
        const labelSpan = copyBtn.querySelector('span');
        if (copied && labelSpan) {
          copyBtn.classList.add('is-copied');
          labelSpan.textContent = 'Copied!';
          window.clearTimeout(copyBtn._copyTimer);
          copyBtn._copyTimer = window.setTimeout(function () {
            copyBtn.classList.remove('is-copied');
            labelSpan.textContent = 'Copy ID';
          }, 2000);
        }
        return;
      }

      const openTrigger = event.target.closest('[data-cert-id]');
      if (!openTrigger) return;
      const certId = openTrigger.getAttribute('data-cert-id');
      const startIndex = Number(openTrigger.getAttribute('data-page-index')) || 0;
      const cert = items.find(function (c) {
        return c.id === certId;
      });
      if (!cert) return;

      lightbox.openGallery(
        {
          title: cert.title,
          badge: cert.category + ' · ' + cert.percentage,
          badgeTone: 'gold',
          caption:
            cert.issuer +
            ' — Candidate: ' +
            cert.candidate +
            ' · Issued: ' +
            cert.issueDate +
            ' · ID: ' +
            cert.certId,
          images: cert.images
        },
        startIndex,
        openTrigger
      );
    });
  }

  /* ------------------------------------------------------------------------
     10. Profile Photo Loading, Fade-In, Fallback & Hero 3D Tilt
     ------------------------------------------------------------------------ */
  function initProfilePhotos() {
    const photo = PORTFOLIO_DATA.profilePhoto;
    if (!photo) return;

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && ogImage.getAttribute('content') !== photo.src) {
      ogImage.setAttribute('content', photo.src);
    }

    const images = document.querySelectorAll('[data-profile-photo]');
    images.forEach(function (img) {
      const container = img.parentElement;
      const fallback = container ? container.querySelector('.photo-fallback') : null;

      function markLoaded() {
        img.hidden = false;
        img.classList.add('is-loaded');
        if (fallback) fallback.hidden = true;
      }

      function markFailed() {
        img.hidden = true;
        img.classList.remove('is-loaded');
        if (fallback) fallback.hidden = false;
      }

      img.addEventListener('load', markLoaded);
      img.addEventListener('error', markFailed);

      img.setAttribute('alt', photo.alt);
      img.setAttribute('width', String(photo.width));
      img.setAttribute('height', String(photo.height));

      if (img.getAttribute('src') !== photo.src) {
        img.setAttribute('src', photo.src);
      }

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markFailed();
        }
      }
    });

    attachCardTilt(document.querySelectorAll('.hero .profile-card'), 5);
  }

  /* ------------------------------------------------------------------------
     11. Email Compose Links (Desktop Gmail + Mobile Mailto) & Copy Email
     ------------------------------------------------------------------------ */
  function getEmailComposeLinks() {
    const cfg = PORTFOLIO_DATA.contactEmail;
    const to = cfg.to;
    const su = encodeURIComponent(cfg.subject);
    const body = encodeURIComponent(cfg.body);
    return {
      to: to,
      mailtoUrl: 'mailto:' + to + '?subject=' + su + '&body=' + body,
      gmailUrl:
        'https://mail.google.com/mail/?view=cm&fs=1&to=' +
        encodeURIComponent(to) +
        '&su=' +
        su +
        '&body=' +
        body
    };
  }

  function isDesktopComposeDevice() {
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    return hasFinePointer.matches && !isCoarsePointer && window.innerWidth >= 1024;
  }

  function initEmailActions() {
    const emailLinks = document.querySelectorAll('[data-email-link]');
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const links = getEmailComposeLinks();

    function syncEmailLinks() {
      const useGmail = isDesktopComposeDevice();
      emailLinks.forEach(function (link) {
        if (useGmail) {
          link.setAttribute('href', links.gmailUrl);
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener noreferrer');
        } else {
          link.setAttribute('href', links.mailtoUrl);
          link.removeAttribute('target');
          link.removeAttribute('rel');
        }
      });
    }

    syncEmailLinks();
    window.addEventListener('resize', syncEmailLinks);

    emailLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (!isDesktopComposeDevice()) {
          // Mobile / tablet: let the native mailto: href open the default mail app
          return;
        }
        event.preventDefault();
        const popup = window.open(links.gmailUrl, '_blank');
        if (popup && !popup.closed) {
          try {
            popup.opener = null;
          } catch (err) {
            // Ignore cross-origin opener restriction
          }
        } else {
          // Popup blocked or failed to open: fall back to mailto:
          window.location.href = links.mailtoUrl;
        }
      });
    });

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async function () {
        const copied = await copyTextToClipboard(links.to);
        const labelSpan = copyEmailBtn.querySelector('span');
        if (copied && labelSpan) {
          copyEmailBtn.classList.add('is-copied');
          labelSpan.textContent = 'Copied!';
          window.clearTimeout(copyEmailBtn._copyTimer);
          copyEmailBtn._copyTimer = window.setTimeout(function () {
            copyEmailBtn.classList.remove('is-copied');
            labelSpan.textContent = 'Copy email';
          }, 2000);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     12. Resume Open + Download Handler
     ------------------------------------------------------------------------ */
  function initResumeDownload() {
    const btn = document.getElementById('downloadResumeBtn');
    const resume = PORTFOLIO_DATA.resume;
    if (!btn || !resume) return;

    btn.setAttribute('href', resume.url);

    btn.addEventListener('click', function () {
      const downloader = document.createElement('a');
      downloader.href = resume.url;
      downloader.setAttribute('download', resume.filename);
      downloader.style.display = 'none';
      document.body.appendChild(downloader);
      downloader.click();
      document.body.removeChild(downloader);
    });
  }

  /* ------------------------------------------------------------------------
     13. Prevent Top-Jump on Placeholder "#" Links
     ------------------------------------------------------------------------ */
  function initPlaceholderLinks() {
    document.addEventListener('click', function (event) {
      const anchor = event.target.closest('a[href="#"]');
      if (!anchor) return;
      event.preventDefault();
    });
  }

  /* ------------------------------------------------------------------------
     11. Footer Year & Bootstrap
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initScrollChrome();
    initNavigation();
    initProfilePhotos();
    initTypingEffect();
    initHeroCanvas();
    initCursorGlow();
    initSkills();
    initProjectsAndModal();
    const certLightbox = createCertificateLightbox();
    initFeaturedAchievement(certLightbox);
    initCertifications(certLightbox);
    initRevealObserver();
    initAnimatedCounters();
    initEmailActions();
    initResumeDownload();
    initPlaceholderLinks();
    initFooterYear();
  });
})();
