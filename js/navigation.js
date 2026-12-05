/* ==========================================================================
   NAVIGATION JAVASCRIPT MODULE
   Handles sticky header, mobile menu toggle, theme switcher, and active links
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar on Scroll & Scroll Progress Bar
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
  
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
  
      // Navbar background blur on scroll
      if (currentScroll > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
  
      // Scroll progress bar update
      if (scrollProgress) {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (currentScroll / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
      }
    });
  
    // 2. Mobile Hamburger Menu Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
  
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener('click', () => {
        const isOpen = hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('open');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
      });
  
      // Close mobile menu when a nav link is clicked
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          hamburgerBtn.classList.remove('active');
          navMenu.classList.remove('open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  
    // 3. Theme Toggle (Dark / Light Mode with localStorage persistence)
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlRoot = document.documentElement;
  
    // Check saved theme preference
    const savedTheme = localStorage.getItem('saransh_portfolio_theme') || 'dark';
    htmlRoot.setAttribute('data-theme', savedTheme);
  
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlRoot.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
        htmlRoot.setAttribute('data-theme', newTheme);
        localStorage.setItem('saransh_portfolio_theme', newTheme);
      });
    }
  
    // 4. Active Section Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
  
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 200;
  
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
  
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
              link.classList.add('active');
            }
          });
        }
      });
    });
  });