// ========================================
// AI Resume & Portfolio Builder — Templates
// ========================================

export function renderModern(data) {
  return `<div class="resume-modern">
    <div class="resume-header">
      <div>
        <div class="resume-name">${esc(data.fullName)}</div>
        <div class="resume-title">${esc(data.jobTitle)}</div>
      </div>
      <div class="resume-contact">
        ${data.email ? `<div>${esc(data.email)}</div>` : ''}
        ${data.phone ? `<div>${esc(data.phone)}</div>` : ''}
        ${data.location ? `<div>${esc(data.location)}</div>` : ''}
        ${data.website ? `<div>${esc(data.website)}</div>` : ''}
      </div>
    </div>

    ${data.summary ? `
    <div class="resume-section">
      <div class="resume-section-title">Professional Summary</div>
      <div class="resume-entry-desc">${esc(data.summary)}</div>
    </div>` : ''}

    ${data.experience?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Experience</div>
      ${data.experience.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <div>
              <span class="resume-entry-title">${esc(e.title)}</span>
              ${e.company ? `<span class="resume-entry-subtitle"> — ${esc(e.company)}</span>` : ''}
            </div>
            <div class="resume-entry-date">${esc(e.duration || '')}${e.location ? ` | ${esc(e.location)}` : ''}</div>
          </div>
          <div class="resume-entry-desc">${formatDesc(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.education?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Education</div>
      ${data.education.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <div>
              <span class="resume-entry-title">${esc(e.degree)}</span>
              ${e.school ? `<span class="resume-entry-subtitle"> — ${esc(e.school)}</span>` : ''}
            </div>
            <div class="resume-entry-date">${esc(e.year || '')}${e.gpa ? ` | GPA: ${esc(e.gpa)}` : ''}</div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.projects?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Projects</div>
      ${data.projects.map(p => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${esc(p.name)}</span>
            <span class="resume-entry-date">${esc(p.tech || '')}</span>
          </div>
          <div class="resume-entry-desc">${formatDesc(p.description)}</div>
          ${p.link ? `<div style="font-size:8.5pt;color:#6366f1;margin-top:2px;">${esc(p.link)}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}

    ${renderSkillsModern(data)}
    ${renderCerts(data, 'modern')}
  </div>`;
}

export function renderClassic(data) {
  return `<div class="resume-classic">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">
        ${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join(' · ')}
      </div>
    </div>

    ${data.summary ? `
    <div class="resume-section">
      <div class="resume-section-title">Summary</div>
      <div class="resume-entry-desc">${esc(data.summary)}</div>
    </div>` : ''}

    ${data.experience?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Professional Experience</div>
      ${data.experience.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <div>
              <span class="resume-entry-title">${esc(e.title)}</span>
              ${e.company ? `, <span class="resume-entry-subtitle">${esc(e.company)}</span>` : ''}
              ${e.location ? ` — ${esc(e.location)}` : ''}
            </div>
            <div class="resume-entry-date">${esc(e.duration || '')}</div>
          </div>
          <div class="resume-entry-desc">${formatDesc(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.education?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Education</div>
      ${data.education.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <div>
              <span class="resume-entry-title">${esc(e.degree)}</span>
              ${e.school ? `, <span class="resume-entry-subtitle">${esc(e.school)}</span>` : ''}
            </div>
            <div class="resume-entry-date">${esc(e.year || '')}${e.gpa ? ` — GPA: ${esc(e.gpa)}` : ''}</div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.projects?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Projects</div>
      ${data.projects.map(p => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${esc(p.name)}</span>
            <span class="resume-entry-date">${esc(p.tech || '')}</span>
          </div>
          <div class="resume-entry-desc">${formatDesc(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.technicalSkills ? `
    <div class="resume-section">
      <div class="resume-section-title">Skills</div>
      <div class="resume-skills-grid">
        ${data.technicalSkills ? `<div><strong>Technical:</strong> ${esc(data.technicalSkills)}</div>` : ''}
        ${data.softSkills ? `<div><strong>Soft Skills:</strong> ${esc(data.softSkills)}</div>` : ''}
        ${data.languages ? `<div><strong>Languages:</strong> ${esc(data.languages)}</div>` : ''}
      </div>
    </div>` : ''}

    ${renderCerts(data, 'classic')}
  </div>`;
}

export function renderMinimal(data) {
  return `<div class="resume-minimal">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">
        ${[data.email, data.phone, data.location, data.website].filter(Boolean).join(' · ')}
      </div>
    </div>

    ${data.summary ? `
    <div class="resume-section">
      <div class="resume-section-title">About</div>
      <div class="resume-entry-desc">${esc(data.summary)}</div>
    </div>` : ''}

    ${data.experience?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Experience</div>
      ${data.experience.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <div>
              <span class="resume-entry-title">${esc(e.title)}</span>
              ${e.company ? ` <span class="resume-entry-subtitle">at ${esc(e.company)}</span>` : ''}
            </div>
            <div class="resume-entry-date">${esc(e.duration || '')}</div>
          </div>
          <div class="resume-entry-desc">${formatDesc(e.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.education?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Education</div>
      ${data.education.map(e => `
        <div class="resume-entry">
          <div class="resume-entry-header">
            <span class="resume-entry-title">${esc(e.degree)}${e.school ? ` — ${esc(e.school)}` : ''}</span>
            <div class="resume-entry-date">${esc(e.year || '')}</div>
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.projects?.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Projects</div>
      ${data.projects.map(p => `
        <div class="resume-entry">
          <span class="resume-entry-title">${esc(p.name)}</span>
          <div class="resume-entry-desc">${formatDesc(p.description)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.technicalSkills ? `
    <div class="resume-section">
      <div class="resume-section-title">Skills</div>
      <div class="resume-skills-grid">
        ${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="skill-tag">${esc(s)}</span>`).join('')}
      </div>
    </div>` : ''}

    ${renderCerts(data, 'minimal')}
  </div>`;
}

// ── TEMPLATE 4: EXECUTIVE ──
export function renderExecutive(data) {
  return `<div class="resume-executive">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join(' | ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Executive Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)}
    ${renderSkillsInline(data)} ${renderCerts(data, 'executive')}
  </div>`;
}

// ── TEMPLATE 5: CREATIVE ──
export function renderCreative(data) {
  const skills = getAllSkills(data);
  return `<div class="resume-creative">
    <div class="creative-sidebar">
      <div class="creative-avatar">${getInitials(data.fullName)}</div>
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="sidebar-section"><div class="sidebar-title">Contact</div>
        ${data.email ? `<div class="sidebar-item">${esc(data.email)}</div>` : ''}
        ${data.phone ? `<div class="sidebar-item">${esc(data.phone)}</div>` : ''}
        ${data.location ? `<div class="sidebar-item">${esc(data.location)}</div>` : ''}
        ${data.website ? `<div class="sidebar-item">${esc(data.website)}</div>` : ''}
      </div>
      ${skills.length ? `<div class="sidebar-section"><div class="sidebar-title">Skills</div>${skills.map(s => `<div class="creative-skill">${esc(s)}</div>`).join('')}</div>` : ''}
      ${data.languages ? `<div class="sidebar-section"><div class="sidebar-title">Languages</div><div class="sidebar-item">${esc(data.languages)}</div></div>` : ''}
    </div>
    <div class="creative-main">
      ${data.summary ? `<div class="resume-section"><div class="resume-section-title">About Me</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
      ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)} ${renderCerts(data, 'creative')}
    </div>
  </div>`;
}

// ── TEMPLATE 6: TECH ──
export function renderTech(data) {
  return `<div class="resume-tech">
    <div class="resume-header">
      <div class="tech-prompt">$ cat resume.txt</div>
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span class="tech-tag">${esc(c)}</span>`).join(' ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title"># Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${data.experience?.length ? `<div class="resume-section"><div class="resume-section-title"># Experience</div>${data.experience.map(e => `<div class="resume-entry"><div class="resume-entry-header"><span class="resume-entry-title">${esc(e.title)}</span><span class="resume-entry-date">${esc(e.duration || '')}</span></div><div class="tech-company">@ ${esc(e.company)}${e.location ? ` — ${esc(e.location)}` : ''}</div><div class="resume-entry-desc">${formatDesc(e.description)}</div></div>`).join('')}</div>` : ''}
    ${renderEduBlock(data)} ${renderProjBlock(data)}
    ${data.technicalSkills ? `<div class="resume-section"><div class="resume-section-title"># Skills</div><div class="resume-skills-grid">${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="tech-skill">${esc(s)}</span>`).join('')}</div></div>` : ''}
    ${renderCerts(data, 'tech')}
  </div>`;
}

// ── TEMPLATE 7: ELEGANT ──
export function renderElegant(data) {
  return `<div class="resume-elegant">
    <div class="resume-header">
      <div class="elegant-line"></div>
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).join('  ·  ')}</div>
      <div class="elegant-line"></div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Profile</div><div class="resume-entry-desc" style="font-style:italic;">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)} ${renderSkillsInline(data)} ${renderCerts(data, 'elegant')}
  </div>`;
}

// ── TEMPLATE 8: COMPACT ──
export function renderCompact(data) {
  const skills = getAllSkills(data);
  return `<div class="resume-compact">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).join(' • ')}</div>
    </div>
    <div class="compact-columns">
      <div class="compact-left">
        ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
        ${renderExpBlock(data)} ${renderProjBlock(data)}
      </div>
      <div class="compact-right">
        ${skills.length ? `<div class="resume-section"><div class="resume-section-title">Skills</div>${skills.map(s => `<div class="compact-skill">${esc(s)}</div>`).join('')}</div>` : ''}
        ${renderEduBlock(data)}
        ${data.languages ? `<div class="resume-section"><div class="resume-section-title">Languages</div><div class="resume-entry-desc">${esc(data.languages)}</div></div>` : ''}
        ${renderCerts(data, 'compact')}
      </div>
    </div>
  </div>`;
}

// ── TEMPLATE 9: BOLD ──
export function renderBold(data) {
  return `<div class="resume-bold">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join(' / ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">SUMMARY</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)}
    ${data.technicalSkills ? `<div class="resume-section"><div class="resume-section-title">SKILLS</div><div class="resume-skills-grid">${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="bold-skill">${esc(s)}</span>`).join('')}</div></div>` : ''}
    ${renderCerts(data, 'bold')}
  </div>`;
}

// ── TEMPLATE 10: PROFESSIONAL ──
export function renderProfessional(data) {
  return `<div class="resume-professional">
    <div class="resume-header">
      <div class="prof-left"><div class="resume-name">${esc(data.fullName)}</div><div class="resume-title">${esc(data.jobTitle)}</div></div>
      <div class="resume-contact">
        ${data.email ? `<div>${esc(data.email)}</div>` : ''}
        ${data.phone ? `<div>${esc(data.phone)}</div>` : ''}
        ${data.location ? `<div>${esc(data.location)}</div>` : ''}
        ${data.website ? `<div>${esc(data.website)}</div>` : ''}
      </div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Professional Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)} ${renderSkillsInline(data)} ${renderCerts(data, 'professional')}
  </div>`;
}

// ── TEMPLATE 11: ACADEMIC ──
export function renderAcademic(data) {
  return `<div class="resume-academic">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).join(' | ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Research Interests / Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderEduBlock(data)} ${renderExpBlock(data)} ${renderProjBlock(data)}
    ${data.technicalSkills ? `<div class="resume-section"><div class="resume-section-title">Technical Proficiencies</div><div class="resume-entry-desc"><strong>Technical:</strong> ${esc(data.technicalSkills)}${data.softSkills ? `<br/><strong>Additional:</strong> ${esc(data.softSkills)}` : ''}${data.languages ? `<br/><strong>Languages:</strong> ${esc(data.languages)}` : ''}</div></div>` : ''}
    ${renderCerts(data, 'academic')}
  </div>`;
}

// ── TEMPLATE 12: GRADIENT ──
export function renderGradient(data) {
  return `<div class="resume-gradient">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join(' · ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">About</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)}
    ${data.technicalSkills ? `<div class="resume-section"><div class="resume-section-title">Skills</div><div class="resume-skills-grid">${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="gradient-skill">${esc(s)}</span>`).join('')}</div></div>` : ''}
    ${renderCerts(data, 'gradient')}
  </div>`;
}

// ── TEMPLATE 13: DARK ──
export function renderDark(data) {
  return `<div class="resume-dark">
    <div class="resume-header">
      <div class="resume-name">${esc(data.fullName)}</div>
      <div class="resume-title">${esc(data.jobTitle)}</div>
      <div class="resume-contact">${[data.email, data.phone, data.location, data.website].filter(Boolean).map(c => `<span>${esc(c)}</span>`).join(' · ')}</div>
    </div>
    ${data.summary ? `<div class="resume-section"><div class="resume-section-title">Summary</div><div class="resume-entry-desc">${esc(data.summary)}</div></div>` : ''}
    ${renderExpBlock(data)} ${renderEduBlock(data)} ${renderProjBlock(data)}
    ${data.technicalSkills ? `<div class="resume-section"><div class="resume-section-title">Skills</div><div class="resume-skills-grid">${data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="dark-skill">${esc(s)}</span>`).join('')}</div></div>` : ''}
    ${renderCerts(data, 'dark')}
  </div>`;
}

/* ── Shared Block Renderers ── */
function renderExpBlock(data) {
  if (!data.experience?.length) return '';
  return `<div class="resume-section"><div class="resume-section-title">Experience</div>${data.experience.map(e => `<div class="resume-entry"><div class="resume-entry-header"><div><span class="resume-entry-title">${esc(e.title)}</span>${e.company ? `<span class="resume-entry-subtitle"> — ${esc(e.company)}</span>` : ''}</div><div class="resume-entry-date">${esc(e.duration || '')}${e.location ? ` | ${esc(e.location)}` : ''}</div></div><div class="resume-entry-desc">${formatDesc(e.description)}</div></div>`).join('')}</div>`;
}
function renderEduBlock(data) {
  if (!data.education?.length) return '';
  return `<div class="resume-section"><div class="resume-section-title">Education</div>${data.education.map(e => `<div class="resume-entry"><div class="resume-entry-header"><div><span class="resume-entry-title">${esc(e.degree)}</span>${e.school ? `<span class="resume-entry-subtitle"> — ${esc(e.school)}</span>` : ''}</div><div class="resume-entry-date">${esc(e.year || '')}${e.gpa ? ` | GPA: ${esc(e.gpa)}` : ''}</div></div></div>`).join('')}</div>`;
}
function renderProjBlock(data) {
  if (!data.projects?.length) return '';
  return `<div class="resume-section"><div class="resume-section-title">Projects</div>${data.projects.map(p => `<div class="resume-entry"><div class="resume-entry-header"><span class="resume-entry-title">${esc(p.name)}</span><span class="resume-entry-date">${esc(p.tech || '')}</span></div><div class="resume-entry-desc">${formatDesc(p.description)}</div>${p.link ? `<div style="font-size:8.5pt;margin-top:2px;">${esc(p.link)}</div>` : ''}</div>`).join('')}</div>`;
}
function renderSkillsInline(data) {
  if (!data.technicalSkills) return '';
  return `<div class="resume-section"><div class="resume-section-title">Skills</div><div class="resume-entry-desc">${data.technicalSkills ? `<strong>Technical:</strong> ${esc(data.technicalSkills)}<br/>` : ''}${data.softSkills ? `<strong>Soft Skills:</strong> ${esc(data.softSkills)}<br/>` : ''}${data.languages ? `<strong>Languages:</strong> ${esc(data.languages)}` : ''}</div></div>`;
}
function getAllSkills(data) {
  const skills = [];
  if (data.technicalSkills) skills.push(...data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean));
  if (data.softSkills) skills.push(...data.softSkills.split(',').map(s => s.trim()).filter(Boolean));
  return skills;
}
function getInitials(name) {
  if (!name) return '?';
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

/* ── Helpers ── */
function esc(str) {
  if (!str) return '';
  const el = document.createElement('span');
  el.textContent = str;
  return el.innerHTML;
}

function formatDesc(desc) {
  if (!desc) return '';
  const lines = desc.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length > 1) {
    return '<ul>' + lines.map(l => {
      const clean = l.replace(/^[-•*]\s*/, '');
      return `<li>${esc(clean)}</li>`;
    }).join('') + '</ul>';
  }
  return esc(desc);
}

function renderSkillsModern(data) {
  if (!data.technicalSkills && !data.softSkills) return '';
  const skills = [];
  if (data.technicalSkills) skills.push(...data.technicalSkills.split(',').map(s => s.trim()).filter(Boolean));
  if (data.softSkills) skills.push(...data.softSkills.split(',').map(s => s.trim()).filter(Boolean));
  return `
    <div class="resume-section">
      <div class="resume-section-title">Skills</div>
      <div class="resume-skills-grid">
        ${skills.map(s => `<span class="skill-tag">${esc(s)}</span>`).join('')}
      </div>
      ${data.languages ? `<div style="margin-top:8px;font-size:9pt;color:#555;"><strong>Languages:</strong> ${esc(data.languages)}</div>` : ''}
    </div>`;
}

function renderCerts(data, template) {
  const certLines = data.certifications ? data.certifications.split('\n').map(s => s.trim()).filter(Boolean) : [];
  const achLines = data.achievements ? data.achievements.split('\n').map(s => s.trim()).filter(Boolean) : [];
  if (!certLines.length && !achLines.length) return '';
  return `
    ${certLines.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Certifications</div>
      <ul>${certLines.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>` : ''}
    ${achLines.length ? `
    <div class="resume-section">
      <div class="resume-section-title">Achievements</div>
      <ul>${achLines.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
    </div>` : ''}
  `;
}
