// ========================================
// AI Resume & Portfolio Builder — Main App Controller
// ========================================

import { FormManager } from './form.js';
import { renderModern, renderClassic, renderMinimal, renderExecutive, renderCreative, renderTech, renderElegant, renderCompact, renderBold, renderProfessional, renderAcademic, renderGradient, renderDark } from './templates.js';
import { renderPortfolio } from './portfolio.js';
import { AIEngine } from './ai.js';
import { downloadPDF, downloadPortfolioPDF } from './pdf.js';

// ── App State ──
const appState = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  summary: '',
  education: [],
  technicalSkills: '',
  softSkills: '',
  languages: '',
  projects: [],
  experience: [],
  certifications: '',
  achievements: '',
  interests: '',
};

let currentTemplate = 'modern';
let formManager = null;
let aiEngine = null;

// ── View Routing ──
function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const navMap = { 'landing': 'nav-home', 'form-view': 'nav-builder', 'preview-view': 'nav-templates', 'portfolio-view': 'nav-portfolio-link' };
  const navLink = document.getElementById(navMap[viewId]);
  if (navLink) navLink.classList.add('active');
}

// ── Render Resume ──
function renderResume() {
  const container = document.getElementById('resume-preview');
  const renderers = { modern: renderModern, classic: renderClassic, minimal: renderMinimal, executive: renderExecutive, creative: renderCreative, tech: renderTech, elegant: renderElegant, compact: renderCompact, bold: renderBold, professional: renderProfessional, academic: renderAcademic, gradient: renderGradient, dark: renderDark };
  container.innerHTML = renderers[currentTemplate](appState);
}

// ── Toast ──
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const iconMap = {
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  };
  toast.innerHTML = `${iconMap[type] || iconMap.success}<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ── AI Panel ──
function renderAISuggestions() {
  if (!aiEngine) aiEngine = new AIEngine(appState);
  const suggestions = aiEngine.generateSuggestions();
  const list = document.getElementById('ai-suggestions-list');

  list.innerHTML = suggestions.map(s => `
    <div class="ai-suggestion" data-id="${s.id}">
      <div class="ai-suggestion-content">
        <div class="ai-suggestion-label">${s.rule} — ${s.field}</div>
        ${s.original ? `<div class="ai-suggestion-original">${escHTML(s.original.substring(0, 120))}${s.original.length > 120 ? '...' : ''}</div>` : ''}
        <div class="ai-suggestion-enhanced">${escHTML(s.enhanced.substring(0, 180))}${s.enhanced.length > 180 ? '...' : ''}</div>
      </div>
      ${s.path ? `
      <div class="ai-suggestion-actions">
        <button class="btn btn-sm btn-success ai-accept" data-id="${s.id}">Accept</button>
        <button class="btn btn-sm btn-glass ai-reject" data-id="${s.id}">Skip</button>
      </div>` : ''}
    </div>
  `).join('');

  // Accept handlers
  list.querySelectorAll('.ai-accept').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const suggestion = suggestions.find(s => s.id === id);
      if (suggestion) {
        aiEngine.applySuggestion(suggestion);
        btn.closest('.ai-suggestion').style.opacity = '0.4';
        btn.textContent = '✓ Applied';
        btn.disabled = true;
        renderResume();
        showToast('Suggestion applied!');
      }
    });
  });

  // Reject handlers
  list.querySelectorAll('.ai-reject').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.ai-suggestion').remove();
    });
  });

  document.getElementById('ai-panel').style.display = 'block';
}

function escHTML(str) {
  const el = document.createElement('span');
  el.textContent = str || '';
  return el.innerHTML;
}

// ── Scroll Animations ──
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // Form manager
  formManager = new FormManager(appState, () => {
    renderResume();
    showView('preview-view');
    showToast('Resume generated successfully!');
  });

  // ── Navigation Events ──
  // Landing → Form
  document.getElementById('hero-start').addEventListener('click', () => showView('form-view'));
  document.getElementById('cta-start').addEventListener('click', () => showView('form-view'));
  document.getElementById('nav-cta').addEventListener('click', () => showView('form-view'));
  document.getElementById('hero-demo').addEventListener('click', () => {
    loadDemoData();
    formManager.populateForm();
    showView('form-view');
    showToast('Demo data loaded! Navigate through steps to review.');
  });

  // Nav links
  document.getElementById('nav-home').addEventListener('click', (e) => { e.preventDefault(); showView('landing'); });
  document.getElementById('nav-builder').addEventListener('click', (e) => { e.preventDefault(); showView('form-view'); });
  document.getElementById('nav-templates').addEventListener('click', (e) => {
    e.preventDefault();
    if (appState.fullName) {
      renderResume();
      showView('preview-view');
    } else {
      showView('form-view');
      showToast('Please fill the form first', 'error');
    }
  });
  document.getElementById('nav-portfolio-link').addEventListener('click', (e) => {
    e.preventDefault();
    if (appState.fullName) {
      renderPortfolio(appState, document.getElementById('portfolio-container'));
      showView('portfolio-view');
    } else {
      showView('form-view');
      showToast('Please fill the form first', 'error');
    }
  });
  document.getElementById('nav-brand').addEventListener('click', () => showView('landing'));

  // ── Template Switcher ──
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTemplate = btn.dataset.template;
      renderResume();
    });
  });

  // ── Preview Actions ──
  document.getElementById('btn-download').addEventListener('click', () => {
    showToast('Generating PDF...');
    downloadPDF('resume-preview', `${appState.fullName.replace(/\s+/g, '_')}_Resume.pdf`)
      .then(() => showToast('PDF downloaded!'))
      .catch(() => showToast('PDF generation failed', 'error'));
  });

  document.getElementById('btn-ai-enhance').addEventListener('click', () => {
    renderAISuggestions();
  });

  document.getElementById('ai-panel-close').addEventListener('click', () => {
    document.getElementById('ai-panel').style.display = 'none';
  });

  document.getElementById('ai-apply-all').addEventListener('click', () => {
    if (aiEngine) {
      aiEngine.applyAll();
      renderResume();
      document.getElementById('ai-panel').style.display = 'none';
      showToast('All suggestions applied!');
    }
  });

  document.getElementById('ai-regenerate').addEventListener('click', () => {
    aiEngine = new AIEngine(appState);
    renderAISuggestions();
    showToast('Suggestions regenerated');
  });

  document.getElementById('btn-edit-resume').addEventListener('click', () => {
    formManager.populateForm();
    showView('form-view');
  });

  document.getElementById('btn-portfolio').addEventListener('click', () => {
    renderPortfolio(appState, document.getElementById('portfolio-container'));
    showView('portfolio-view');
  });

  // ── Portfolio Actions ──
  document.getElementById('btn-back-preview').addEventListener('click', () => {
    renderResume();
    showView('preview-view');
  });

  document.getElementById('btn-download-portfolio').addEventListener('click', () => {
    showToast('Generating portfolio PDF...');
    downloadPortfolioPDF('portfolio-container', `${appState.fullName.replace(/\s+/g, '_')}_Portfolio.pdf`)
      .then(() => showToast('Portfolio PDF downloaded!'))
      .catch(() => showToast('PDF generation failed', 'error'));
  });

  // ── Scroll Animations ──
  initScrollAnimations();
});

// ── Demo Data ──
function loadDemoData() {
  Object.assign(appState, {
    fullName: 'Alex Johnson',
    jobTitle: 'Senior Full Stack Developer',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 987-6543',
    location: 'San Francisco, CA',
    website: 'https://linkedin.com/in/alexjohnson',
    summary: 'Passionate full stack developer with 6+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud infrastructure. Led teams of up to 8 engineers and delivered products serving millions of users.',
    education: [
      { degree: 'B.S. in Computer Science', school: 'University of California, Berkeley', year: '2015 - 2019', gpa: '3.85 / 4.0' },
    ],
    technicalSkills: 'JavaScript, TypeScript, React, Next.js, Node.js, Python, PostgreSQL, MongoDB, AWS, Docker, Kubernetes, GraphQL, REST APIs',
    softSkills: 'Leadership, Communication, Problem Solving, Team Collaboration, Agile Methodology',
    languages: 'English (Native), Spanish (Conversational)',
    projects: [
      { name: 'CloudSync Platform', tech: 'React, Node.js, AWS, PostgreSQL', description: 'Built a real-time file synchronization platform handling 500K+ daily active users with 99.9% uptime. Implemented WebSocket-based sync engine reducing latency by 60%.', link: 'https://github.com/alexj/cloudsync' },
      { name: 'AI Content Generator', tech: 'Python, FastAPI, OpenAI, React', description: 'Developed an AI-powered content generation tool that automates blog writing, social media posts, and marketing copy. Processes 10,000+ requests daily.', link: '' },
    ],
    experience: [
      { title: 'Senior Software Engineer', company: 'TechCorp Inc.', duration: 'Jan 2022 - Present', location: 'San Francisco, CA', description: 'Led a team of 6 engineers building microservices architecture\nReduced API response times by 45% through optimization\nImplemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes\nMentored 3 junior developers through structured onboarding program' },
      { title: 'Software Engineer', company: 'StartupXYZ', duration: 'Jun 2019 - Dec 2021', location: 'Remote', description: 'Built and maintained the core product serving 200K+ users\nDesigned database schema supporting 50M+ records with sub-second queries\nCollaborated with product team to ship 12 major features in one year' },
    ],
    certifications: 'AWS Certified Solutions Architect (2023)\nGoogle Cloud Professional Developer (2022)\nMongoDB Certified Developer (2021)',
    achievements: 'Employee of the Year, TechCorp Inc. (2023)\n1st Place, SF Hackathon (2022)\nOpen source contributor with 2,000+ GitHub stars',
    interests: 'Open-source contribution, Rock climbing, Photography, AI/ML research',
  });
}
