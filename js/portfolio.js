// ========================================
// AI Resume & Portfolio Builder — Portfolio Generator
// ========================================

export function renderPortfolio(data, container) {
  container.innerHTML = `
    <!-- Hero -->
    <div class="pf-hero animate-fade-up">
      <h1>${esc(data.fullName)}</h1>
      <div class="pf-title">${esc(data.jobTitle)}</div>
      ${data.summary ? `<p class="pf-summary">${esc(data.summary)}</p>` : ''}
    </div>

    <!-- Skills -->
    ${data.technicalSkills ? `
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Skills</span></div>
      <div class="pf-skills-grid">
        <div>
          <h4 style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:0.75rem;">Technical Skills</h4>
          ${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `
            <div class="pf-skill-item">
              <div class="pf-skill-name"><span>${esc(s)}</span><span>${randomPct()}%</span></div>
              <div class="pf-skill-bar"><div class="pf-skill-fill" data-width="${randomPct()}"></div></div>
            </div>
          `).join('')}
        </div>
        ${data.softSkills ? `
        <div>
          <h4 style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:0.75rem;">Soft Skills</h4>
          ${data.softSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `
            <div class="pf-skill-item">
              <div class="pf-skill-name"><span>${esc(s)}</span><span>${randomPct()}%</span></div>
              <div class="pf-skill-bar"><div class="pf-skill-fill" data-width="${randomPct()}"></div></div>
            </div>
          `).join('')}
        </div>` : ''}
      </div>
    </div>` : ''}

    <!-- Projects -->
    ${data.projects?.length ? `
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Projects</span></div>
      <div class="pf-projects-grid">
        ${data.projects.map(p => `
          <div class="pf-project-card">
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.description)}</p>
            ${p.tech ? `<div class="pf-project-tech">${p.tech.split(',').map(t => `<span class="pf-tech-tag">${esc(t.trim())}</span>`).join('')}</div>` : ''}
            ${p.link ? `<a href="${esc(p.link)}" target="_blank" style="display:inline-block;margin-top:0.75rem;color:var(--accent-end);font-size:0.85rem;">View Project →</a>` : ''}
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Experience -->
    ${data.experience?.length ? `
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Experience</span></div>
      <div class="pf-timeline">
        ${data.experience.map(e => `
          <div class="pf-timeline-item">
            <div class="pf-timeline-dot"></div>
            <h3>${esc(e.title)}</h3>
            <div class="pf-company">${esc(e.company)}${e.location ? ` · ${esc(e.location)}` : ''}</div>
            <div class="pf-duration">${esc(e.duration)}</div>
            ${e.description ? `<div class="pf-desc">${esc(e.description)}</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Education -->
    ${data.education?.length ? `
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Education</span></div>
      <div class="pf-timeline">
        ${data.education.map(e => `
          <div class="pf-timeline-item">
            <div class="pf-timeline-dot"></div>
            <h3>${esc(e.degree)}</h3>
            <div class="pf-company">${esc(e.school)}</div>
            <div class="pf-duration">${esc(e.year)}${e.gpa ? ` · GPA: ${esc(e.gpa)}` : ''}</div>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Certifications & Achievements -->
    ${renderCertsPortfolio(data)}

    <!-- Contact -->
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Contact</span></div>
      <div class="pf-contact-grid">
        ${data.email ? `<div class="pf-contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><span>${esc(data.email)}</span></div>` : ''}
        ${data.phone ? `<div class="pf-contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${esc(data.phone)}</span></div>` : ''}
        ${data.location ? `<div class="pf-contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>${esc(data.location)}</span></div>` : ''}
        ${data.website ? `<div class="pf-contact-item"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span>${esc(data.website)}</span></div>` : ''}
      </div>
    </div>

    <div style="text-align:center;padding:var(--space-2xl) 0;color:var(--text-muted);font-size:0.8rem;">
      Built with <span style="color:var(--accent-end);">ResumeAI</span>
    </div>
  `;

  // Animate skill bars
  setTimeout(() => {
    container.querySelectorAll('.pf-skill-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
    // Trigger scroll animations
    triggerScrollAnimations(container);
  }, 200);
}

function renderCertsPortfolio(data) {
  const certs = data.certifications ? data.certifications.split('\n').map(s => s.trim()).filter(Boolean) : [];
  const achs = data.achievements ? data.achievements.split('\n').map(s => s.trim()).filter(Boolean) : [];
  if (!certs.length && !achs.length) return '';

  return `
    <div class="pf-section animate-on-scroll">
      <div class="pf-section-title"><span>Certifications & Achievements</span></div>
      <div class="pf-projects-grid">
        ${certs.map(c => `
          <div class="pf-project-card">
            <h3 style="font-size:0.95rem;">🏆 ${esc(c)}</h3>
          </div>
        `).join('')}
        ${achs.map(a => `
          <div class="pf-project-card">
            <h3 style="font-size:0.95rem;">⭐ ${esc(a)}</h3>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function triggerScrollAnimations(container) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  container.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function randomPct() {
  return Math.floor(Math.random() * 20) + 75; // 75-95
}

function esc(str) {
  if (!str) return '';
  const el = document.createElement('span');
  el.textContent = str;
  return el.innerHTML;
}
