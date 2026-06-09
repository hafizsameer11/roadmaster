(function () {
  'use strict';

  const TRUCKS = [
    { slug: 'poweronly', name: 'Power Only', desc: 'LOAD-OUT TRAILER, HOOK', image: 'Power-only-.webp' },
    { slug: 'reefer', name: 'Reefer', desc: '48 & 53 FEET TRAILERS ONLY', image: 'Reefer-.webp' },
    { slug: 'dryvan', name: 'Dry Van', desc: '48 & 53 FEET TRAILERS ONLY', image: 'Dry-Van.webp' },
    { slug: 'box-truck', name: 'Box Truck', desc: '24, 26, & 28 FEET', image: 'Box-Truck-.webp' },
    { slug: 'step-deck', name: 'Step deck', desc: '48 & 53 FEET TRAILERS ONLY', image: 'Step-deck-.webp' },
    { slug: 'flatbed', name: 'Flat Bed', desc: '48 & 53 FEET TRAILERS ONLY', image: 'Flatbed-.webp' },
    { slug: 'hotshot', name: 'Hot Shot', desc: 'ANY SIZE ANY TYPE', image: 'hotshot-.webp' }
  ];

  const LOGO_SRC = 'assets/images/roadmaster-logo.png';
  const PHONE_DISPLAY = '+1 (307) 443-4777';
  const PHONE_TEL = '+13074434777';

  const NAV_ITEMS = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    {
      label: 'Truck Types',
      children: TRUCKS.map(t => ({ href: `${t.slug}.html`, label: t.name === 'Step deck' ? 'Step Deck' : t.name === 'Flat Bed' ? 'Flatbed' : t.name === 'Dry Van' ? 'DryVan' : t.name === 'Hot Shot' ? 'Hotshot' : t.name.replace(' ', '') }))
    },
    { href: 'contact-us.html', label: 'Contact Us' }
  ];

  function isActive(href) {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path === href || (path === '' && href === 'index.html');
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const desktopNav = NAV_ITEMS.map(item => {
      if (item.children) {
        const sub = item.children.map(c =>
          `<li><a href="${c.href}"${isActive(c.href) ? ' class="active"' : ''}>${c.label}</a></li>`
        ).join('');
        return `<li class="nav-item has-dropdown"><a href="#">${item.label}</a><ul class="dropdown">${sub}</ul></li>`;
      }
      return `<li><a href="${item.href}"${isActive(item.href) ? ' class="active"' : ''}>${item.label}</a></li>`;
    }).join('');

    const mobileNav = NAV_ITEMS.map(item => {
      if (item.children) {
        const sub = item.children.map(c =>
          `<li><a href="${c.href}">${c.label}</a></li>`
        ).join('');
        return `<li class="has-submenu"><a href="#">${item.label}</a><ul class="sub-menu">${sub}</ul></li>`;
      }
      return `<li><a href="${item.href}">${item.label}</a></li>`;
    }).join('') +
      `<li class="mobile-phone"><a href="tel:${PHONE_TEL}"><i class="fas fa-phone-alt"></i> ${PHONE_DISPLAY}</a></li>` +
      '<li><a href="carrier-setup.html">Carrier Setup</a></li>';

    header.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="logo">
          <img src="${LOGO_SRC}" alt="Roadmaster">
        </a>
        <nav class="nav-desktop"><ul>${desktopNav}</ul></nav>
        <div class="header-actions">
          <a href="tel:${PHONE_TEL}" class="header-phone">
            <i class="fas fa-phone-alt" aria-hidden="true"></i>
            <span>${PHONE_DISPLAY}</span>
          </a>
          <a href="carrier-setup.html" class="btn btn-primary">Carrier Setup</a>
          <button class="menu-toggle" aria-label="Menu Toggle" id="menu-toggle">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobile-nav"><ul>${mobileNav}</ul></nav>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const truckLinks = TRUCKS.map(t => {
      const label = t.slug === 'step-deck' ? 'Step Deck' : t.slug === 'flatbed' ? 'Flatbed' : t.slug === 'dryvan' ? 'DryVan' : t.slug === 'box-truck' ? 'Box Truck' : t.slug === 'hotshot' ? 'Hotshot' : t.name.replace(' ', '');
      return `<li><a href="${t.slug}.html">${label}</a></li>`;
    }).join('');

    footer.innerHTML = `
      <div class="footer-main">
        <div class="footer-brand">
          <a href="index.html" class="footer-logo-link"><img src="${LOGO_SRC}" alt="Roadmaster" width="180"></a>
          <p>At Roadmaster, we don't just dispatch – we partner with you! We take away the stress, streamline your operations, and help you focus on what you do best: driving forward and growing your business. With us, every load is handled, every mile is optimized, and every success is shared.</p>
        </div>
        <div class="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="privacy-policy.html">Privacy Policy</a></li>
            <li><a href="terms-of-service.html">Terms of Service</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Truck Types</h3>
          <ul>${truckLinks}</ul>
        </div>
        <div class="footer-col">
          <h3>Contacts</h3>
          <p style="font-family:'Space Grotesk',sans-serif;font-size:16px;line-height:28px;color:#fff;margin-bottom:8px;">5900 BALCONED DR STE 56860, AUSTIN TX 78731</p>
          <p style="margin-bottom:12px;"><a href="mailto:info@roadmaster.com">info@roadmaster.com</a></p>
          <div class="footer-contact-item">
            <i class="fas fa-phone-alt"></i>
            <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>Roadmaster © 2026. All rights reserved.</p>
      </div>
    `;
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      document.body.classList.toggle('menu-open', isOpen);
      const icon = toggle.querySelector('i');
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', (e) => {
        const parent = a.parentElement;
        if (parent.classList.contains('has-submenu') && a.getAttribute('href') === '#') {
          e.preventDefault();
          parent.classList.toggle('expanded');
          return;
        }
        nav.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  function initLottie() {
    if (typeof lottie === 'undefined') return;

    document.querySelectorAll('[data-lottie]').forEach(el => {
      lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: el.dataset.lottie
      });
    });
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseFloat(el.dataset.counter);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 3000;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = prefix + (decimals ? value.toFixed(decimals) : Math.floor(value).toLocaleString()) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  }

  function initCarousel() {
    const track = document.querySelector('.carousel-track');
    if (!track || track.dataset.initialized) return;

    const cards = track.innerHTML;
    track.innerHTML = cards + cards;
    track.dataset.initialized = 'true';
  }

  function initForms() {
    document.querySelectorAll('.contact-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been received. We will get back to you soon.');
        form.reset();
      });
    });
  }

  function initStickyHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(0,0,0,0.3)' : 'none';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initMobileMenu();
    initLottie();
    initCounters();
    initCarousel();
    initForms();
    initStickyHeader();
  });
})();
