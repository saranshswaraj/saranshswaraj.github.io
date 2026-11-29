/* ==========================================================================
   CONTACT FORM VALIDATION JAVASCRIPT MODULE
   Validates inputs and provides interactive feedback before sending
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
  
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const formFeedback = document.getElementById('formFeedback');
  
    function showError(input, errorElementId, message) {
      input.classList.add('invalid');
      const errorEl = document.getElementById(errorElementId);
      if (errorEl) errorEl.textContent = message;
    }
  
    function clearError(input, errorElementId) {
      input.classList.remove('invalid');
      const errorEl = document.getElementById(errorElementId);
      if (errorEl) errorEl.textContent = '';
    }
  
    // Real-time validation clearance on input
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      if (!input) return;
      input.addEventListener('input', () => {
        const errorId = input.id.replace('contact', '') + 'Error';
        clearError(input, errorId);
      });
    });
  
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
  
      // Validate Name
      if (!nameInput.value.trim()) {
        showError(nameInput, 'nameError', 'Please enter your full name.');
        isValid = false;
      }
  
      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        showError(emailInput, 'emailError', 'Please enter your email address.');
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'emailError', 'Please enter a valid email address.');
        isValid = false;
      }
  
      // Validate Subject
      if (!subjectInput.value.trim()) {
        showError(subjectInput, 'subjectError', 'Please enter a subject.');
        isValid = false;
      }
  
      // Validate Message
      if (!messageInput.value.trim()) {
        showError(messageInput, 'messageError', 'Please write your message.');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'messageError', 'Message should be at least 10 characters long.');
        isValid = false;
      }
  
      if (isValid) {
        // Success feedback & mailto fallback preparation
        const name = encodeURIComponent(nameInput.value.trim());
        const email = encodeURIComponent(emailInput.value.trim());
        const subject = encodeURIComponent(subjectInput.value.trim());
        const body = encodeURIComponent(messageInput.value.trim());
  
        formFeedback.className = 'form-feedback success';
        formFeedback.innerHTML = `
          <strong>Validation successful!</strong> Preparing your email client to send this message to Saransh... 
          <br><a href="mailto:saranshswarajece2604@gmail.com?subject=${subject}&body=From:%20${name}%20(${email})%0A%0A${body}" style="color: inherit; text-decoration: underline; font-weight: 600;">Click here if your mail app doesn't open automatically &nearr;</a>
        `;
  
        // Trigger automatic mailto client after 800ms
        setTimeout(() => {
          window.location.href = `mailto:saranshswarajece2604@gmail.com?subject=${subject}&body=From:%20${name}%20(${email})%0A%0A${body}`;
        }, 800);
  
        contactForm.reset();
      } else {
        formFeedback.className = 'form-feedback';
        formFeedback.textContent = '';
      }
    });
  });