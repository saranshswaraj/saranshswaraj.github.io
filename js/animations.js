/* ==========================================================================
   ANIMATIONS JAVASCRIPT MODULE
   Handles scroll reveal animations and back-to-top button visibility
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
  
    const revealOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };
  
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Optional: unobserve once revealed if you only want it to animate once
          observer.unobserve(entry.target);
        }
      });
    }, revealOptions);
  
    revealElements.forEach(element => {
      revealOnScroll.observe(element);
    });
  
    // Back-to-Top Button Visibility & Action
    const backToTopBtn = document.getElementById('backToTop');
  
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });
  
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  });