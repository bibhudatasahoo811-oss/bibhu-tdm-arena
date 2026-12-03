/* ==========================================================================
   BIBHU TDM ARENA — Admin Configuration & Application Logic
   ========================================================================== */

/**
 * ADMIN CONFIGURATION
 * --------------------------------------------------------------------------
 * Update the values below whenever you want to change tournament details.
 * Save the file and redeploy (GitHub -> Vercel) to publish changes live.
 */
const ADMIN_CONFIG = {
  // Tournament Identity & Notifications
  projectName: 'BIBHU TDM ARENA',
  ownerEmail: 'bibhudatas97@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/bibhudatas97@gmail.com',
  emailSubject: 'New BGMI TDM Registration',

  // Core Tournament Details
  game: 'BGMI',
  mode: '1v1 TDM',
  entryFee: 'FREE',
  prizePool: 'Not announced yet', // Example when ready: 'INR 500 Winner Prize'
  tournamentDate: 'To be announced', // Example: '15 Dec 2026'
  matchTiming: 'To be announced', // Example: '8:00 PM IST'
  slots: 'To be announced', // Example: '32 Players'

  // Registration Switch: set to false to pause/close new registrations
  registrationOpen: true,

  // WhatsApp Contact Configuration
  // Enter digits with country code (no '+' or spaces), e.g., '919876543210'.
  // Leave empty ('') until you are ready to publish your WhatsApp number.
  whatsappNumber: '',
  whatsappPrefillMessage:
    'Hello! I have a question regarding the BIBHU TDM ARENA 1v1 TDM tournament.',

  // Editable Tournament Rules (add, remove, or edit strings in this list)
  rules: [
    'Only registered players can participate.',
    'Players must provide correct BGMI IDs.',
    'No cheating, hacks or unfair gameplay.',
    "Players must follow the organizer's match instructions.",
    'Match disputes will be handled by the organizer.'
  ]
};

/* ==========================================================================
   DOM Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyAdminConfig();
  initNavigation();
  initScrollReveal();
  initContactActions();
  initRegistrationForm();
});

/**
 * Syncs all visible tournament metadata, rules, status badges,
 * and contact options directly from ADMIN_CONFIG.
 */
function applyAdminConfig() {
  const isOpen = Boolean(ADMIN_CONFIG.registrationOpen);
  const statusLabel = isOpen ? 'Open' : 'Closed';

  // Hero status pill & quick stats
  setText('hero-status-text', isOpen ? 'Registration Open' : 'Registration Closed');
  const heroPill = document.getElementById('hero-status-pill');
  if (heroPill) {
    heroPill.classList.toggle('is-closed', !isOpen);
  }

  setText('hero-mode-badge', ADMIN_CONFIG.mode);
  setText('hero-entry-badge', `${ADMIN_CONFIG.entryFee} ENTRY`);

  setText('quick-game', ADMIN_CONFIG.game);
  setText('quick-mode', ADMIN_CONFIG.mode);
  setText('quick-entry', ADMIN_CONFIG.entryFee);
  setText('quick-status', statusLabel);

  // Hero Register button behavior when registration is closed
  const heroRegBtn = document.getElementById('hero-register-btn');
  if (heroRegBtn) {
    const labelSpan = heroRegBtn.querySelector('span');
    if (labelSpan) {
      labelSpan.textContent = isOpen ? 'Register Now' : 'Registration Closed';
    }
  }

  // Tournament Information cards
  setText('info-game', ADMIN_CONFIG.game);
  setText('info-format', ADMIN_CONFIG.mode);
  setText('info-entry-fee', ADMIN_CONFIG.entryFee);
  setText('info-prize-pool', formatDisplayText(ADMIN_CONFIG.prizePool));
  setText('info-date', formatDisplayText(ADMIN_CONFIG.tournamentDate));
  setText('info-timing', formatDisplayText(ADMIN_CONFIG.matchTiming));
  setText('info-slots', formatDisplayText(ADMIN_CONFIG.slots));
  setText('info-reg-status', statusLabel);

  // Render editable rules safely using textContent
  const rulesList = document.getElementById('rules-list');
  if (rulesList && Array.isArray(ADMIN_CONFIG.rules)) {
    rulesList.innerHTML = '';
    ADMIN_CONFIG.rules.forEach((ruleText, index) => {
      const li = document.createElement('li');
      li.className = 'rule-item';

      const numSpan = document.createElement('span');
      numSpan.className = 'rule-number';
      numSpan.setAttribute('aria-hidden', 'true');
      numSpan.textContent = String(index + 1).padStart(2, '0');

      const textP = document.createElement('p');
      textP.className = 'rule-text';
      textP.textContent = ruleText;

      li.append(numSpan, textP);
      rulesList.appendChild(li);
    });
  }

  // Toggle registration form availability
  const form = document.getElementById('registration-form');
  const closedBanner = document.getElementById('registration-closed-banner');
  if (form && closedBanner) {
    form.hidden = !isOpen;
    closedBanner.hidden = isOpen;
  }

  // Email & WhatsApp Contact section
  setText('contact-email-text', ADMIN_CONFIG.ownerEmail);
  const emailLink = document.getElementById('contact-email-link');
  if (emailLink) {
    emailLink.href = `mailto:${ADMIN_CONFIG.ownerEmail}?subject=${encodeURIComponent(
      `${ADMIN_CONFIG.projectName} Inquiry`
    )}`;
  }

  renderWhatsAppContact();

  // Footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Renders a valid WhatsApp link only when ADMIN_CONFIG.whatsappNumber
 * contains a valid digit string, preventing dead '#' links.
 */
function renderWhatsAppContact() {
  const statusEl = document.getElementById('whatsapp-status-text');
  const actionContainer = document.getElementById('whatsapp-action-container');
  if (!statusEl || !actionContainer) return;

  actionContainer.innerHTML = '';
  const digits = String(ADMIN_CONFIG.whatsappNumber || '').replace(/\D/g, '');

  if (digits.length >= 10) {
    statusEl.textContent = `Direct WhatsApp support (+${digits})`;
    const waUrl = `https://wa.me/${digits}?text=${encodeURIComponent(
      ADMIN_CONFIG.whatsappPrefillMessage || ''
    )}`;

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-primary btn-sm';
    link.textContent = 'Chat on WhatsApp';
    actionContainer.appendChild(link);
  } else {
    statusEl.textContent =
      'WhatsApp contact link is currently not published. Please use email support or update whatsappNumber in script.js.';
  }
}

/* ==========================================================================
   Navigation & Scroll Spy
   ========================================================================== */
function initNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    nav.classList.toggle('is-open', !isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  // Highlight active section in navigation bar while scrolling
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute('href');
      return targetId && targetId.startsWith('#') ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   Lightweight Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Contact Utilities
   ========================================================================== */
function initContactActions() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = ADMIN_CONFIG.ownerEmail;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2000);
    } catch {
      copyBtn.textContent = email;
    }
  });
}

/* ==========================================================================
   Registration Validation & FormSubmit AJAX Submission
   ========================================================================== */
function initRegistrationForm() {
  const form = document.getElementById('registration-form');
  if (!form) return;

  const fields = {
    fullName: document.getElementById('full-name'),
    bgmiIgn: document.getElementById('bgmi-ign'),
    bgmiId: document.getElementById('bgmi-id'),
    whatsapp: document.getElementById('whatsapp-number'),
    availability: document.getElementById('availability'),
    honey: document.getElementById('honey-trap')
  };

  const errors = {
    fullName: document.getElementById('error-full-name'),
    bgmiIgn: document.getElementById('error-bgmi-ign'),
    bgmiId: document.getElementById('error-bgmi-id'),
    whatsapp: document.getElementById('error-whatsapp'),
    availability: document.getElementById('error-availability')
  };

  const submitBtn = document.getElementById('submit-btn');
  const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  const formStatus = document.getElementById('form-status');

  // Submission state lock to block duplicate/repeated submissions
  let isSubmitting = false;

  // Real-time field validation on blur/input after error
  fields.fullName.addEventListener('blur', () => validateField('fullName'));
  fields.bgmiIgn.addEventListener('blur', () => validateField('bgmiIgn'));
  fields.bgmiId.addEventListener('blur', () => validateField('bgmiId'));
  fields.whatsapp.addEventListener('blur', () => validateField('whatsapp'));
  fields.availability.addEventListener('blur', () => validateField('availability'));

  Object.keys(errors).forEach((key) => {
    fields[key].addEventListener('input', () => {
      if (fields[key].getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Guard 1: Prevent duplicate submissions while request is in flight
    if (isSubmitting) return;

    // Guard 2: Respect Admin Config registration switch
    if (!ADMIN_CONFIG.registrationOpen) {
      showFormStatus('error', 'Registration is currently closed by the organizer.');
      return;
    }

    // Guard 3: Honeypot spam check — bots fill hidden fields; silently abort
    if (fields.honey && fields.honey.value.trim() !== '') {
      return;
    }

    hideFormStatus();

    // Validate all fields
    const validationOrder = ['fullName', 'bgmiIgn', 'bgmiId', 'whatsapp', 'availability'];
    let firstInvalidField = null;
    let allValid = true;

    validationOrder.forEach((key) => {
      const valid = validateField(key);
      if (!valid && !firstInvalidField) {
        firstInvalidField = fields[key];
      }
      if (!valid) {
        allValid = false;
      }
    });

    if (!allValid) {
      if (firstInvalidField) firstInvalidField.focus();
      showFormStatus('error', 'Please fix the highlighted fields before submitting.');
      return;
    }

    // Guard 4: FormSubmit requires http:// or https:// (does not work from file://)
    if (window.location.protocol === 'file:') {
      showFormStatus(
        'error',
        'Cannot submit over file:// protocol. Please open this site using a local server (e.g., http://localhost:5500) or your live Vercel URL so FormSubmit can send the email.'
      );
      return;
    }

    // Normalize validated values before sending
    const normalizedWhatsapp = normalizeIndianMobile(fields.whatsapp.value);
    const normalizedBgmiId = fields.bgmiId.value.replace(/\s+/g, '');
    const availabilityValue = fields.availability.value.trim() || 'Not specified';

    const payload = {
      'Full Name': fields.fullName.value.trim(),
      'BGMI In-Game Name': fields.bgmiIgn.value.trim(),
      'BGMI Character ID': normalizedBgmiId,
      'WhatsApp Number': `+91 ${normalizedWhatsapp}`,
      Availability: availabilityValue,
      Tournament: `${ADMIN_CONFIG.projectName} (${ADMIN_CONFIG.game} ${ADMIN_CONFIG.mode})`,
      _subject: ADMIN_CONFIG.emailSubject,
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };

    // Enter loading state & lock form
    isSubmitting = true;
    setLoadingState(true);

    try {
      const response = await fetch(ADMIN_CONFIG.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      const isSuccess =
        response.ok &&
        result &&
        (result.success === true || String(result.success).toLowerCase() === 'true');

      if (!isSuccess) {
        const serverMessage =
          result && result.message
            ? result.message
            : `Submission failed with HTTP ${response.status}.`;
        throw new Error(serverMessage);
      }

      // Genuine success ONLY after FormSubmit confirms delivery
      form.reset();
      clearAllFieldErrors();
      showFormStatus(
        'success',
        'Registration submitted successfully! Your details have been sent to the organizer. Watch WhatsApp or email for tournament timing updates.'
      );
    } catch (error) {
      const errorMsg =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to submit registration right now.';

      showFormStatus(
        'error',
        `Registration could not be sent (${errorMsg}). Please check your internet connection and try again, or contact ${ADMIN_CONFIG.ownerEmail}.`
      );
    } finally {
      isSubmitting = false;
      setLoadingState(false);
    }
  });

  function validateField(key) {
    const input = fields[key];
    const errorEl = errors[key];
    if (!input || !errorEl) return true;

    const value = input.value.trim();
    let errorMessage = '';

    if (key === 'fullName') {
      if (!value) {
        errorMessage = 'Full Name is required.';
      } else if (value.length < 2) {
        errorMessage = 'Please enter at least 2 characters for your full name.';
      }
    } else if (key === 'bgmiIgn') {
      if (!value) {
        errorMessage = 'BGMI In-Game Name is required.';
      } else if (value.length < 2) {
        errorMessage = 'Please enter a valid BGMI In-Game Name.';
      }
    } else if (key === 'bgmiId') {
      const cleanedId = value.replace(/\s+/g, '');
      if (!cleanedId) {
        errorMessage = 'BGMI Character ID is required.';
      } else if (!/^\d{6,15}$/.test(cleanedId)) {
        errorMessage = 'Enter a valid numeric BGMI Character ID (6 to 15 digits).';
      }
    } else if (key === 'whatsapp') {
      if (!value) {
        errorMessage = 'WhatsApp Number is required.';
      } else if (!normalizeIndianMobile(value)) {
        errorMessage = 'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).';
      }
    } else if (key === 'availability') {
      if (value.length > 120) {
        errorMessage = 'Availability note must be 120 characters or fewer.';
      }
    }

    if (errorMessage) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = errorMessage;
      return false;
    }

    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    return true;
  }

  function clearAllFieldErrors() {
    Object.keys(errors).forEach((key) => {
      if (fields[key]) fields[key].removeAttribute('aria-invalid');
      if (errors[key]) errors[key].textContent = '';
    });
  }

  function setLoadingState(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('is-loading', loading);
    form.setAttribute('aria-busy', String(loading));
    if (submitLabel) {
      submitLabel.textContent = loading ? 'Submitting Registration...' : 'Submit Registration';
    }
  }

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status form-status--${type}`;
    formStatus.textContent = message;
  }

  function hideFormStatus() {
    if (!formStatus) return;
    formStatus.hidden = true;
    formStatus.className = 'form-status';
    formStatus.textContent = '';
  }
}

/* ==========================================================================
   Helper Utilities
   ========================================================================== */

/**
 * Validates and extracts a 10-digit Indian mobile number.
 * Supports inputs like: 9876543210, 09876543210, 919876543210, +91 98765 43210.
 * Returns the 10-digit string if valid, or null if invalid.
 */
function normalizeIndianMobile(rawValue) {
  const digits = String(rawValue || '').replace(/[\s\-().+]/g, '');

  let tenDigit = '';
  if (/^[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits;
  } else if (/^0[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits.slice(1);
  } else if (/^91[6-9]\d{9}$/.test(digits)) {
    tenDigit = digits.slice(2);
  } else {
    return null;
  }

  return tenDigit;
}

function setText(elementId, value) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = value;
  }
}

function formatDisplayText(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 'To Be Announced';
  if (/^to be announced$/i.test(trimmed)) return 'To Be Announced';
  if (/^not announced yet$/i.test(trimmed)) return 'Not Announced Yet';
  return trimmed;
}
