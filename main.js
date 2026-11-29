/* ==========================================================================
   MAIN JAVASCRIPT MODULE
   Initializes global application state and dynamic copyright year
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    // Automatically update footer copyright year
    const copyrightYearSpan = document.getElementById('copyrightYear');
    if (copyrightYearSpan) {
      copyrightYearSpan.textContent = new Date().getFullYear();
    }
  
    // Console greeting for recruiters and developers inspecting code
    console.log(
      '%c Hello, Recruiter / Developer! 👋 %c\nWelcome to Saransh Swaraj\'s Portfolio codebase.\nBuilt with HTML5, modular CSS design tokens, and vanilla ES6+ JavaScript.',
      'background: #3b82f6; color: #ffffff; padding: 4px 8px; border-radius: 4px; font-weight: bold;',
      'color: #a1a1aa; font-size: 12px;'
    );
  });