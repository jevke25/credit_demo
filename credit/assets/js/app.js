/* Team Dispute interactions */
(function(){
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // Year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll with Lenis
  window.addEventListener('load', () => {
    if (window.Lenis) {
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t)=> Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }
  });

  // Vanta background
  window.addEventListener('load', () => {
    if (window.VANTA && window.VANTA.NET) {
      try{
        window.__vanta = window.VANTA.NET({
          el: '#vanta',
          THREE: window.THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 1.00,
          color: 0x2c2f39,
          backgroundColor: 0x0b0b0d,
          points: 9.0,
          maxDistance: 18.0,
          spacing: 18.0
        });
      }catch(e){ console.warn('VANTA init failed', e); }
    }
  });

  // GSAP reveals
  window.addEventListener('load', () => {
    if (!window.gsap || !window.ScrollTrigger) return;
    const gs = window.gsap;
    gs.registerPlugin(ScrollTrigger);

    // Floating cards
    gs.to('.gc1', { y: -12, rotateZ: -4, repeat: -1, yoyo: true, duration: 2.4, ease: 'sine.inOut' });
    gs.to('.gc2', { y: 10, rotateZ: 6, repeat: -1, yoyo: true, duration: 2.8, ease: 'sine.inOut' });
    gs.to('.gc3', { y: -8, repeat: -1, yoyo: true, duration: 2.1, ease: 'sine.inOut' });

    // Section reveals
    const revealTargets = ['.section-head','.result-card','.svc','.offer-card','.quote','.lead-form','.calendly','.faq details'];
    revealTargets.forEach(sel => $$(sel).forEach(el => el.classList.add('reveal')));
    $$('.reveal').forEach((el) => {
      gs.to(el, {scrollTrigger: {trigger: el, start: 'top 85%'}, opacity:1, y:0, duration: .9, ease: 'power3.out'});
    });
  });

  // Calendly openers
  const calendlyButtons = $$('[data-calendly]');
  calendlyButtons.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: 'https://calendly.com/team-dispute/credit-consultation' });
    } else {
      window.location.hash = '#book';
    }
  }));

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('#mobile-menu');
  const mobileOverlay = document.querySelector('#mobile-overlay');
  const mobileClose = document.querySelector('.mobile-close');
  const closeLinks = $$('[data-close]', mobileMenu);

  function openMenu(){
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden','false');
    if (mobileOverlay) {
      mobileOverlay.hidden = false;
    }
    if (hamburger) {
      hamburger.setAttribute('aria-expanded','true');
    }
    document.body.style.overflow = 'hidden';
  }
  function closeMenu(){
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden','true');
    if (mobileOverlay) {
      mobileOverlay.hidden = true;
    }
    if (hamburger) {
      hamburger.setAttribute('aria-expanded','false');
    }
    document.body.style.overflow = '';
  }
  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
  closeLinks.forEach(a => a.addEventListener('click', closeMenu));

  // Lead form
  const form = $('#lead-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      try{
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });
        if (res.ok) {
          $('#form-success').hidden = false;
          form.reset();
          // Offer Calendly after submit
          if (window.Calendly) {
            setTimeout(()=> window.Calendly.initPopupWidget({ url: 'https://calendly.com/team-dispute/credit-consultation' }), 200);
          }
        } else {
          alert('Please try again.');
        }
      }catch(err){
        alert('Network error, please try again later.');
      }
    });
  }
})();
