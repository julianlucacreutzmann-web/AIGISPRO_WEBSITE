/**
 * AIGIS PRO Marketing Website – Main JavaScript
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  // Header scroll effect – bleibt dunkel (site-dark Theme)
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
      menuToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click – Menü sofort schließen vor Navigation
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Menü öffnen');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Menü öffnen');
        document.body.style.overflow = '';
      }
    });

    // Set active link based on current page/hash
    const setActiveLink = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;
      const links = mobileNav.querySelectorAll('.mobile-nav__link');
      if (!links.length) return;
      links.forEach((link) => {
        link.classList.remove('active');
        const href = link.getAttribute('href') || '';
        const isPricingPage = path.includes('pricing') || path.includes('preise');
        const isCompliancePage = path.includes('compliance');
        const isTechnologyPage = path.includes('technology');
        const linkGoesToPricing = href.includes('pricing.html') || href.includes('preise.html');
        const linkGoesToCompliance = href.includes('compliance.html');
        const linkGoesToTechnology = href.includes('technology.html');
        const linkHash = href.split('#')[1];
        const matchesHash = hash && linkHash && ('#' + linkHash) === hash;
        const matchesPage = (isPricingPage && linkGoesToPricing) || (isCompliancePage && linkGoesToCompliance) || (isTechnologyPage && linkGoesToTechnology);
        const isIndexPage = !path.includes('pricing') && !path.includes('preise') &&
          !path.includes('compliance') && !path.includes('technology');
        const isHomeLink = href === 'index.html' || href === '/' || href.startsWith('index.html');
        const isIndexDefault = isIndexPage && !hash && isHomeLink;
        if (matchesPage || matchesHash || isIndexDefault) {
          link.classList.add('active');
        }
      });
    };
    setActiveLink();
    window.addEventListener('hashchange', setActiveLink);
  }

  // Scroll-triggered animations (AIGIS PRO Prozess)
  const animatedElements = document.querySelectorAll('[data-scroll-animate]');
  if (animatedElements.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    animatedElements.forEach((el) => observer.observe(el));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
