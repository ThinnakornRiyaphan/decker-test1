/**
 * Navbar & Interactive UI Module
 * Features: Dynamic sliding glow indicator, Mobile drawer, Scroll effects, Active section tracking
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.querySelector('.site-header');
  const navMenuWrapper = document.querySelector('.nav-menu-wrapper');
  const desktopLinks = document.querySelectorAll('.nav-links .nav-link');
  const glowPill = document.querySelector('.nav-glow-pill');
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-drawer-link');
  const sections = document.querySelectorAll('section[id]');

  // Initialize Dynamic Glow Pill position behind target link
  function updateGlowPill(targetEl) {
    if (!glowPill || !targetEl || !navMenuWrapper) return;
    
    const wrapperRect = navMenuWrapper.getBoundingClientRect();
    const linkRect = targetEl.getBoundingClientRect();

    const leftOffset = linkRect.left - wrapperRect.left;
    const width = linkRect.width;

    glowPill.style.width = `${width}px`;
    glowPill.style.transform = `translateX(${leftOffset}px)`;
    glowPill.classList.add('visible');
  }

  function hideGlowPill() {
    const activeLink = document.querySelector('.nav-links .nav-link.active');
    if (activeLink) {
      updateGlowPill(activeLink);
    } else if (glowPill) {
      glowPill.classList.remove('visible');
    }
  }

  // Active link detection based on current URL
  function setActiveLinkByUrl() {
    const currentPath = window.location.pathname.toLowerCase();
    const currentHash = window.location.hash;

    desktopLinks.forEach(link => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const isAbout = (currentPath.includes('about') || href.includes('about')) && (currentPath.includes('about') === href.includes('about'));
      const isHome = !isAbout && (currentPath.endsWith('/') || currentPath.includes('index.html') || href === '/' || href === 'index.html');

      if ((currentPath.includes('about') && href.includes('about')) || 
          (!currentPath.includes('about') && (href === 'index.html' || href === '/')) ||
          (currentHash && href === currentHash)) {
        link.classList.add('active');
        updateGlowPill(link);
      } else {
        link.classList.remove('active');
      }
    });

    mobileLinks.forEach(link => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if ((currentPath.includes('about') && href.includes('about')) || 
          (!currentPath.includes('about') && (href === 'index.html' || href === '/'))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // Desktop links hover listeners
  desktopLinks.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
      updateGlowPill(e.currentTarget);
    });

    link.addEventListener('mouseleave', () => {
      hideGlowPill();
    });
  });

  if (navMenuWrapper) {
    navMenuWrapper.addEventListener('mouseleave', () => {
      hideGlowPill();
    });
  }

  window.addEventListener('resize', () => {
    const activeLink = document.querySelector('.nav-links .nav-link.active');
    if (activeLink) updateGlowPill(activeLink);
  });

  // Mobile Hamburger Toggle
  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileDrawer();
      });
    });

    document.addEventListener('click', (e) => {
      if (mobileDrawer.classList.contains('is-open') && 
          !mobileDrawer.contains(e.target) && 
          !hamburgerBtn.contains(e.target)) {
        closeMobileDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeMobileDrawer();
      }
    });
  }

  function openMobileDrawer() {
    hamburgerBtn.classList.add('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('is-open');
  }

  function closeMobileDrawer() {
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
  }

  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Initial pill positioning
  setTimeout(() => {
    setActiveLinkByUrl();
  }, 100);
});
