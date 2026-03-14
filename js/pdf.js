// ========================================
// AI Resume & Portfolio Builder — PDF Generator
// ========================================

export function downloadPDF(elementId, filename) {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Resume preview element not found');
    return Promise.reject('Element not found');
  }

  const opt = {
    margin: 0,
    filename: filename || 'resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      logging: false,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
  };

  return html2pdf().set(opt).from(element).save();
}

export function downloadPortfolioPDF(elementId, filename) {
  const element = document.getElementById(elementId);
  if (!element) return Promise.reject('Element not found');

  // Temporarily change background for PDF
  const origBg = element.style.background;
  element.style.background = '#0a0a0f';

  const opt = {
    margin: 5,
    filename: filename || 'portfolio.pdf',
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0a0a0f',
      logging: false,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
  };

  return html2pdf().set(opt).from(element).save().then(() => {
    element.style.background = origBg;
  });
}
