/* ==========================================================================
   PROJECTS DATA & MODAL JAVASCRIPT MODULE
   Manages project rendering, filtering, and modal detail views
   ========================================================================== */

   const projectsData = [
    {
      id: 'classplus-ai',
      title: 'ClassPlus AI — Smart Classroom & Attendance Automation',
      category: 'ai-cv',
      status: 'Featured &bull; Python &amp; OpenCV',
      image: 'assets/images/project-classplus.png',
      description: 'An AI-powered computer vision system designed to automate classroom attendance tracking, student engagement monitoring, and behavioral analysis through real-time video feeds.',
      features: [
        'Real-time face detection and recognition using OpenCV and MediaPipe pipelines.',
        'Automated attendance logging exported directly to structured CSV/Excel reports.',
        'Student focus and gaze estimation module to evaluate classroom engagement.',
        'Flask-based web dashboard displaying live analytics and attendance charts.'
      ],
      techStack: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'HTML/CSS', 'JavaScript'],
      githubUrl: 'https://github.com/saranshswaraj/classplus-ai',
      liveUrl: '#'
    },
    {
      id: 'portfolio-v1',
      title: 'Professional Developer Portfolio & Interactive Workspace',
      category: 'web',
      status: 'Live &bull; Modern Frontend',
      image: 'assets/images/project-portfolio.png',
      description: 'A lightning-fast, highly responsive personal developer portfolio engineered with semantic HTML5, modular CSS design tokens, and vanilla ES6+ JavaScript.',
      features: [
        'Linear and Vercel-inspired dark/light theme switching with persistent state.',
        'Dynamic project filtering system with interactive modal dialog pop-ups.',
        'Robust contact form validation with real-time error handling and mailto fallback.',
        'Fully optimized for mobile viewports, high-DPI screens, and accessibility.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Design'],
      githubUrl: 'https://github.com/saranshswaraj/portfolio',
      liveUrl: '#'
    },
    {
      id: 'smart-iot-monitor',
      title: 'IoT Sensor Data Visualizer & Dashboard',
      category: 'iot-ml',
      status: 'Hardware Integration &bull; Python',
      image: 'assets/images/project-iot.png',
      description: 'A hardware-software bridge connecting microcontroller sensor data (temperature, humidity, motion) to a responsive browser dashboard for real-time telemetry tracking.',
      features: [
        'Serial communication interface reading live sensor streams via Python scripts.',
        'Web dashboard rendering live charts and threshold alert notifications.',
        'Configurable alert triggers for hardware safety and environmental monitoring.',
        'Lightweight local SQLite logging for historical trend analysis.'
      ],
      techStack: ['Python', 'IoT Sensors', 'Flask', 'JavaScript', 'SQLite'],
      githubUrl: 'https://github.com/saranshswaraj/iot-monitor',
      liveUrl: '#'
    }
  ];
  
  document.addEventListener('DOMContentLoaded', () => {
    const projectsGrid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
  
    // Modal Elements
    const modalBackdrop = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBadge = document.getElementById('modalBadge');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
  
    // Render Projects Grid
    function renderProjects(filter = 'all') {
      if (!projectsGrid) return;
  
      projectsGrid.innerHTML = '';
  
      const filteredProjects = filter === 'all' 
        ? projectsData 
        : projectsData.filter(p => p.category === filter);
  
      filteredProjects.forEach(project => {
        const card = document.createElement('article');
        card.className = 'project-card reveal active';
        card.setAttribute('data-category', project.category);
  
        card.innerHTML = `
          <div class="project-preview" data-id="${project.id}">
            <img src="${project.image}" alt="${project.title}" loading="lazy" />
            <span class="project-status-badge">${project.status}</span>
          </div>
          <div class="project-body">
            <div class="project-title-row">
              <h3 class="project-title" data-id="${project.id}">${project.title}</h3>
            </div>
            <p class="project-desc">${project.description}</p>
            <ul class="project-features-preview">
              ${project.features.slice(0, 2).map(f => `<li>${f}</li>`).join('')}
            </ul>
            <div class="project-tech-list">
              ${project.techStack.map(tech => `<span class="tech-pill">${tech}</span>`).join('')}
            </div>
            <div class="project-actions">
              <button type="button" class="btn-card btn-card-details" data-id="${project.id}">
                <span>View Details</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
              <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-card btn-card-link">
                <span>GitHub</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              </a>
            </div>
          </div>
        `;
  
        projectsGrid.appendChild(card);
      });
  
      // Attach click listeners to new cards
      attachCardListeners();
    }
  
    // Filter Buttons Event Listeners
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        renderProjects(filterValue);
      });
    });
  
    // Open Modal with Project Details
    function openProjectModal(projectId) {
      const project = projectsData.find(p => p.id === projectId);
      if (!project || !modalBackdrop) return;
  
      modalBadge.textContent = project.status;
      modalTitle.textContent = project.title;
  
      modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="modal-preview-img" />
        
        <div class="modal-section">
          <h4>Overview</h4>
          <p>${project.description}</p>
        </div>
  
        <div class="modal-section">
          <h4>Key Features &amp; Architecture</h4>
          <ul class="modal-list">
            ${project.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
  
        <div class="modal-section">
          <h4>Technologies Used</h4>
          <div class="project-tech-list" style="margin-top: 8px;">
            ${project.techStack.map(tech => `<span class="tech-pill">${tech}</span>`).join('')}
          </div>
        </div>
  
        <div class="modal-footer-links">
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <span>View Source on GitHub</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
        </div>
      `;
  
      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  
    function closeProjectModal() {
      if (!modalBackdrop) return;
      modalBackdrop.classList.remove('open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  
    function attachCardListeners() {
      const triggers = document.querySelectorAll('.project-preview, .project-title, .btn-card-details');
      triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
          const projectId = e.currentTarget.getAttribute('data-id') || e.currentTarget.closest('[data-id]')?.getAttribute('data-id');
          if (projectId) {
            openProjectModal(projectId);
          }
        });
      });
    }
  
    // Modal Close Events
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }
  
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
          closeProjectModal();
        }
      });
  
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
          closeProjectModal();
        }
      });
    }
  
    // Initial render
    renderProjects('all');
  });