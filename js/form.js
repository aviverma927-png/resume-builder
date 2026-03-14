// ========================================
// AI Resume & Portfolio Builder — Form Logic
// ========================================

export class FormManager {
  constructor(appState, onComplete) {
    this.state = appState;
    this.onComplete = onComplete;
    this.currentStep = 0;
    this.totalSteps = 6;
    this.init();
  }

  init() {
    // Navigation buttons
    document.getElementById('form-prev').addEventListener('click', () => this.prevStep());
    document.getElementById('form-next').addEventListener('click', () => this.nextStep());
    document.getElementById('form-generate').addEventListener('click', () => this.generate());

    // Add-more buttons
    document.getElementById('add-education').addEventListener('click', () => this.addEntry('education'));
    document.getElementById('add-project').addEventListener('click', () => this.addEntry('project'));
    document.getElementById('add-experience').addEventListener('click', () => this.addEntry('experience'));

    this.updateUI();
  }

  goToStep(step) {
    this.saveCurrentStep();
    this.currentStep = step;
    this.updateUI();
  }

  nextStep() {
    if (!this.validateCurrentStep()) return;
    this.saveCurrentStep();
    if (this.currentStep < this.totalSteps - 1) {
      this.currentStep++;
      this.updateUI();
    }
  }

  prevStep() {
    this.saveCurrentStep();
    if (this.currentStep > 0) {
      this.currentStep--;
      this.updateUI();
    }
  }

  updateUI() {
    // Update step visibility
    document.querySelectorAll('.form-step').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.step) === this.currentStep);
    });

    // Update stepper
    document.querySelectorAll('.step').forEach(el => {
      const stepNum = parseInt(el.dataset.step);
      el.classList.toggle('active', stepNum === this.currentStep);
      el.classList.toggle('completed', stepNum < this.currentStep);
    });

    // Progress bar
    const pct = ((this.currentStep) / (this.totalSteps - 1)) * 100;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // Nav buttons
    const prevBtn = document.getElementById('form-prev');
    const nextBtn = document.getElementById('form-next');
    const genBtn = document.getElementById('form-generate');

    prevBtn.disabled = this.currentStep === 0;

    if (this.currentStep === this.totalSteps - 1) {
      nextBtn.style.display = 'none';
      genBtn.style.display = 'inline-flex';
    } else {
      nextBtn.style.display = 'inline-flex';
      genBtn.style.display = 'none';
    }

    // Re-init icons
    if (window.lucide) lucide.createIcons();

    // Scroll to top of form
    document.querySelector('.form-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  validateCurrentStep() {
    let valid = true;
    const step = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
    
    if (this.currentStep === 0) {
      const name = document.getElementById('fullName').value.trim();
      const title = document.getElementById('jobTitle').value.trim();
      const email = document.getElementById('email').value.trim();
      if (!name || !title || !email) {
        this.showValidation(step, 'Please fill in your name, job title, and email.');
        valid = false;
      }
    }
    return valid;
  }

  showValidation(stepEl, message) {
    // Remove existing
    stepEl.querySelectorAll('.validation-msg').forEach(el => el.remove());
    const msg = document.createElement('div');
    msg.className = 'validation-msg';
    msg.style.cssText = 'color:#ef4444;font-size:0.85rem;margin-top:0.5rem;padding:0.5rem;background:rgba(239,68,68,0.1);border-radius:8px;';
    msg.textContent = message;
    stepEl.querySelector('h2').after(msg);
    setTimeout(() => msg.remove(), 4000);
  }

  saveCurrentStep() {
    switch (this.currentStep) {
      case 0:
        this.state.fullName = document.getElementById('fullName').value.trim();
        this.state.jobTitle = document.getElementById('jobTitle').value.trim();
        this.state.email = document.getElementById('email').value.trim();
        this.state.phone = document.getElementById('phone').value.trim();
        this.state.location = document.getElementById('location').value.trim();
        this.state.website = document.getElementById('website').value.trim();
        this.state.summary = document.getElementById('summary').value.trim();
        break;
      case 1:
        this.state.education = this.collectEntries('education');
        break;
      case 2:
        this.state.technicalSkills = document.getElementById('technicalSkills').value.trim();
        this.state.softSkills = document.getElementById('softSkills').value.trim();
        this.state.languages = document.getElementById('languages').value.trim();
        break;
      case 3:
        this.state.projects = this.collectProjects();
        break;
      case 4:
        this.state.experience = this.collectExperience();
        break;
      case 5:
        this.state.certifications = document.getElementById('certifications').value.trim();
        this.state.achievements = document.getElementById('achievements').value.trim();
        this.state.interests = document.getElementById('interests').value.trim();
        break;
    }
  }

  collectEntries(type) {
    const entries = [];
    document.querySelectorAll('#education-entries .entry-card').forEach(card => {
      const degree = card.querySelector('.edu-degree')?.value.trim();
      const school = card.querySelector('.edu-school')?.value.trim();
      if (degree || school) {
        entries.push({
          degree: degree || '',
          school: school || '',
          year: card.querySelector('.edu-year')?.value.trim() || '',
          gpa: card.querySelector('.edu-gpa')?.value.trim() || '',
        });
      }
    });
    return entries;
  }

  collectProjects() {
    const entries = [];
    document.querySelectorAll('#project-entries .entry-card').forEach(card => {
      const name = card.querySelector('.proj-name')?.value.trim();
      if (name) {
        entries.push({
          name,
          tech: card.querySelector('.proj-tech')?.value.trim() || '',
          description: card.querySelector('.proj-desc')?.value.trim() || '',
          link: card.querySelector('.proj-link')?.value.trim() || '',
        });
      }
    });
    return entries;
  }

  collectExperience() {
    const entries = [];
    document.querySelectorAll('#experience-entries .entry-card').forEach(card => {
      const title = card.querySelector('.exp-title')?.value.trim();
      if (title) {
        entries.push({
          title,
          company: card.querySelector('.exp-company')?.value.trim() || '',
          duration: card.querySelector('.exp-duration')?.value.trim() || '',
          location: card.querySelector('.exp-location')?.value.trim() || '',
          description: card.querySelector('.exp-desc')?.value.trim() || '',
        });
      }
    });
    return entries;
  }

  addEntry(type) {
    const templates = {
      education: `
        <div class="form-grid">
          <div class="form-group"><label>Degree</label><input type="text" class="edu-degree" placeholder="e.g. M.S. in Data Science" /></div>
          <div class="form-group"><label>Institution</label><input type="text" class="edu-school" placeholder="e.g. MIT" /></div>
          <div class="form-group"><label>Year</label><input type="text" class="edu-year" placeholder="e.g. 2024 - 2026" /></div>
          <div class="form-group"><label>GPA</label><input type="text" class="edu-gpa" placeholder="e.g. 3.9 / 4.0" /></div>
        </div>`,
      project: `
        <div class="form-grid">
          <div class="form-group"><label>Project Name</label><input type="text" class="proj-name" placeholder="Project name" /></div>
          <div class="form-group"><label>Technologies</label><input type="text" class="proj-tech" placeholder="Technologies used" /></div>
          <div class="form-group full-width"><label>Description</label><textarea class="proj-desc" rows="3" placeholder="Describe the project..."></textarea></div>
          <div class="form-group"><label>Link</label><input type="url" class="proj-link" placeholder="https://..." /></div>
        </div>`,
      experience: `
        <div class="form-grid">
          <div class="form-group"><label>Job Title</label><input type="text" class="exp-title" placeholder="Job title" /></div>
          <div class="form-group"><label>Company</label><input type="text" class="exp-company" placeholder="Company name" /></div>
          <div class="form-group"><label>Duration</label><input type="text" class="exp-duration" placeholder="Duration" /></div>
          <div class="form-group"><label>Location</label><input type="text" class="exp-location" placeholder="Location" /></div>
          <div class="form-group full-width"><label>Description</label><textarea class="exp-desc" rows="4" placeholder="Describe your role..."></textarea></div>
        </div>`,
    };

    const containerId = type === 'education' ? 'education-entries' : type === 'project' ? 'project-entries' : 'experience-entries';
    const container = document.getElementById(containerId);
    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <button class="remove-entry" title="Remove"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
      ${templates[type]}
    `;
    card.querySelector('.remove-entry').addEventListener('click', () => {
      card.style.animation = 'fadeIn 0.3s ease reverse';
      setTimeout(() => card.remove(), 280);
    });
    container.appendChild(card);
  }

  generate() {
    this.saveCurrentStep();
    if (!this.state.fullName || !this.state.jobTitle) {
      alert('Please fill in at least your name and job title.');
      return;
    }
    this.onComplete();
  }

  // Pre-populate form from state (for editing)
  populateForm() {
    const s = this.state;
    if (s.fullName) document.getElementById('fullName').value = s.fullName;
    if (s.jobTitle) document.getElementById('jobTitle').value = s.jobTitle;
    if (s.email) document.getElementById('email').value = s.email;
    if (s.phone) document.getElementById('phone').value = s.phone;
    if (s.location) document.getElementById('location').value = s.location;
    if (s.website) document.getElementById('website').value = s.website;
    if (s.summary) document.getElementById('summary').value = s.summary;
    if (s.technicalSkills) document.getElementById('technicalSkills').value = s.technicalSkills;
    if (s.softSkills) document.getElementById('softSkills').value = s.softSkills;
    if (s.languages) document.getElementById('languages').value = s.languages;
    if (s.certifications) document.getElementById('certifications').value = s.certifications;
    if (s.achievements) document.getElementById('achievements').value = s.achievements;
    if (s.interests) document.getElementById('interests').value = s.interests;
  }
}
