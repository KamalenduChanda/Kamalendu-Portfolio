/**
 * PdfPasscodeModal.js
 * Password-gated Unwatermarked Master Portfolio PDF Download (Passcode: 113125)
 * + Public Watermarked Portfolio Preview Option + FormSubmit Inquiry + Email Copy.
 */

import { SOCIAL_LINKS } from '../data/projects.js';
import { playSound } from '../hooks/useSoundFx.js';
import { showToast } from './Toast.js';

export function initPdfAndContactModals() {
  const modal = document.getElementById('pdfPasscodeModal');
  const closeBtn = document.getElementById('pdfModalCloseBtn');
  const form = document.getElementById('pdfPasscodeForm');
  const input = document.getElementById('pdfPasscodeInput');
  const eyeBtn = document.getElementById('pdfEyeToggleBtn');
  const errBox = document.getElementById('pdfErrorBox');
  const okBox = document.getElementById('pdfSuccessBox');

  function openPdfModal() {
    if (!modal) return;
    playSound('open');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    errBox?.classList.remove('show');
    okBox?.classList.remove('show');
    if (input) {
      input.value = '';
      setTimeout(() => input.focus(), 100);
    }
  }

  function closePdfModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-pdf-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openPdfModal();
    });
  });

  closeBtn?.addEventListener('click', closePdfModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closePdfModal();
  });

  eyeBtn?.addEventListener('click', () => {
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = (input?.value || '').trim();
    errBox?.classList.remove('show');
    okBox?.classList.remove('show');

    if (code === '113125') {
      playSound('click');
      okBox?.classList.add('show');
      showToast('Passcode Verified', 'Downloading Unwatermarked 30-Page Interactive Master PDF...');
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = 'assets/kamalendu-master-portfolio-unwatermarked.pdf';
        a.download = 'Kamalendu-Chanda-Master-Portfolio-Unwatermarked.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(closePdfModal, 1200);
      }, 350);
    } else {
      errBox?.classList.add('show');
      input?.focus();
    }
  });

  // 1-Click Email Copy
  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    playSound('click');
    navigator.clipboard.writeText(SOCIAL_LINKS.email).then(() => {
      showToast('Email Copied', `${SOCIAL_LINKS.email} copied to clipboard.`);
    }).catch(() => {
      showToast('Contact Email', SOCIAL_LINKS.email);
    });
  });

  // Direct Contact Form (FormSubmit AJAX)
  const contactForm = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactFormStatus');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName')?.value.trim();
    const email = document.getElementById('clientEmail')?.value.trim();
    const service = document.getElementById('clientService')?.value.trim();
    const msg = document.getElementById('clientMessage')?.value.trim();
    if (!name || !email) {
      showToast('Missing Fields', 'Please provide your name and email address.');
      return;
    }

    if (statusEl) {
      statusEl.className = 'alert-box alert-success show';
      statusEl.textContent = 'Dispatching inquiry directly to kamalenduwork70@gmail.com...';
    }

    try {
      await fetch(`https://formsubmit.co/ajax/${SOCIAL_LINKS.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          service,
          message: msg || '(No message details provided)',
          _subject: `Portfolio Inquiry from ${name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      if (statusEl) statusEl.textContent = '✓ Inquiry delivered cleanly to kamalenduwork70@gmail.com!';
      contactForm.reset();
    } catch {
      if (statusEl) statusEl.textContent = `Prepared direct mail route to ${SOCIAL_LINKS.email}.`;
    }
  });

  // Protection against image drag / scraping on portfolio artworks
  document.addEventListener('dragstart', (e) => {
    if (e.target?.tagName === 'IMG' && e.target.closest('.project-card, .lightbox-stage')) {
      e.preventDefault();
      showToast('Protected Asset • © KC_Din', 'Use the official watermarked export button or passcode master PDF.');
    }
  });
}
