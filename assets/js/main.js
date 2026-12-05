/**
 * Ashutosh Infra & Tech Solutions — Main Interactive Script
 * Update SITE_CONFIG below with your Web3Forms key, Google Sheets Web App URL, and registration IDs.
 */

const SITE_CONFIG = {
  contactPerson: 'Ashutosh Kumar',
  phoneDisplay: '+91-9334534984',
  phoneHref: '+919334534984',
  whatsappNumber: '919334534984', // Country code + 10-digit number without '+' or spaces
  email: 'info@ashutoshinfratech.in',
  web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY', // Free Gmail notification key from https://web3forms.com/
  googleSheetsWebhookUrl: 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL', // Deployed Web App URL from google-apps-script/Code.gs
  registrations: {
    udyam: { status: 'Registered / Under Process', meta: 'Reg. No.: Updated upon allotment' },
    gst: { status: 'Registered / Under Process', meta: 'GSTIN: Updated upon allotment' },
    gem: { status: 'Registered / Under Process', meta: 'GeM Seller ID: Updated upon allotment' },
    works: { status: 'Registered / Under Process', meta: 'Departments: RWD / BCD / WRD' },
    iso: { status: 'Future Ready / Under Process', meta: 'Standard: ISO 9001 Readiness' }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();
  initStickyHeader();
  initMobileNav();
  initDivisionFilter();
  initQuoteTriggers();
  initInquiryForm();
  initActiveSectionNav();
});

/**
 * Populates contact numbers, WhatsApp links, Web3Forms key, and registration metadata from SITE_CONFIG.
 */
function applySiteConfig() {
  document.querySelectorAll('[data-config-phone-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });

  document.querySelectorAll('[data-config-phone-link]').forEach((el) => {
    el.setAttribute('href', `tel:${SITE_CONFIG.phoneHref}`);
  });

  document.querySelectorAll('[data-config-email-text]').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
  });

  document.querySelectorAll('[data-config-email-link]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });

  const waDefaultMsg = encodeURIComponent(
    'Hello Ashutosh Infra & Tech Solutions, I would like to discuss a project or tender requirement.'
  );
  document.querySelectorAll('[data-config-wa-link]').forEach((el) => {
    el.setAttribute('href', `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waDefaultMsg}`);
  });

  const keyInput = document.getElementById('web3forms-key');
  if (keyInput && SITE_CONFIG.web3formsAccessKey) {
    keyInput.value = SITE_CONFIG.web3formsAccessKey;
  }

  Object.entries(SITE_CONFIG.registrations).forEach(([key, details]) => {
    const statusEl = document.querySelector(`[data-reg-status="${key}"]`);
    const metaEl = document.querySelector(`[data-reg-id="${key}"]`);
    if (statusEl && details.status) statusEl.textContent = details.status;
    if (metaEl && details.meta) metaEl.textContent = details.meta;
  });
}

/**
 * Adds drop shadow to sticky header on scroll.
 */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateScrollState = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
}

/**
 * Handles mobile menu drawer accessibility and auto-close behavior.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

/**
 * Interactive division filter tabs + ensures navbar links never jump to a hidden division.
 */
function initDivisionFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn[data-filter]');
  const layout = document.getElementById('divisions-layout');
  const panels = document.querySelectorAll('.division-panel[data-division]');
  if (!tabBtns.length || !layout || !panels.length) return;

  const applyFilter = (filter) => {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.filter === filter;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    panels.forEach((panel) => {
      const show = filter === 'all' || panel.dataset.division === filter;
      panel.classList.toggle('is-hidden', !show);
    });

    layout.classList.toggle('single-view', filter !== 'all');
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter);
    });
  });

  document.querySelectorAll('[data-division-link]').forEach((navLink) => {
    navLink.addEventListener('click', () => {
      const targetDiv = navLink.dataset.divisionLink;
      const targetPanel = document.querySelector(`.division-panel[data-division="${targetDiv}"]`);
      if (targetPanel && targetPanel.classList.contains('is-hidden')) {
        applyFilter('all');
      }
    });
  });
}

/**
 * Pre-selects service dropdown and focuses inquiry form from division CTAs & Quote buttons.
 */
function initQuoteTriggers() {
  const serviceSelect = document.getElementById('service-required');
  const nameInput = document.getElementById('full-name');
  const contactSection = document.getElementById('contact');

  document.querySelectorAll('[data-select-service]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const serviceValue = trigger.dataset.selectService;
      if (trigger.tagName === 'BUTTON') {
        e.preventDefault();
      }
      if (serviceSelect && serviceValue) {
        serviceSelect.value = serviceValue;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 350);
    });
  });

  document.querySelectorAll('[data-focus-quote]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 350);
    });
  });
}

/**
 * Highlights desktop nav links based on current viewport section.
 */
function initActiveSectionNav() {
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === targetHref);
        });
      });
    },
    {
      rootMargin: '-30% 0px -55% 0px',
      threshold: 0.05
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Validates and submits inquiry form to Web3Forms (Gmail) + Google Sheets (Apps Script),
 * with smart WhatsApp/Email fallback when keys are pending or unreachable.
 */
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  if (!form || !statusEl || !submitBtn) return;

  const showStatus = (type, html) => {
    statusEl.className = `form-status ${type}`;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
  };

  const buildDirectLinks = (payload) => {
    const summaryText = [
      `Hello Ashutosh Infra & Tech Solutions,`,
      `Name: ${payload.name}`,
      `Organization: ${payload.organization}`,
      `Phone: ${payload.phone}`,
      `Service Required: ${payload.service}`,
      `Message: ${payload.message}`
    ].join('\n');

    const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;
    const mailHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Project Inquiry (${payload.service}) — ${payload.organization}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return { waHref, mailHref };
  };

  const submitToWeb3Forms = async (payload) => {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Web3Forms submission failed');
    }
    return true;
  };

  const submitToGoogleSheets = async (webhookUrl, payload) => {
    const body = new URLSearchParams({
      name: payload.name,
      organization: payload.organization,
      phone: payload.phone,
      service: payload.service,
      message: payload.message,
      source: window.location.href
    });

    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
      },
      body: body.toString()
    });
    return true;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.hidden = true;

    const formData = new FormData(form);
    const payload = {
      access_key: String(formData.get('access_key') || '').trim(),
      subject: String(formData.get('subject') || 'Website Inquiry').trim(),
      from_name: String(formData.get('from_name') || 'Website').trim(),
      name: String(formData.get('name') || '').trim(),
      organization: String(formData.get('organization') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      service: String(formData.get('service') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      botcheck: formData.get('botcheck') ? 'true' : ''
    };

    if (payload.botcheck) {
      return;
    }

    const digitsOnly = payload.phone.replace(/\D/g, '');
    if (!payload.name || !payload.organization || digitsOnly.length < 10 || !payload.service || payload.message.length < 10) {
      showStatus(
        'error',
        '<strong>Please check your entries:</strong> Fill in your name, organization/department, a valid 10-digit phone number, service type, and a brief project message (at least 10 characters).'
      );
      return;
    }

    const { waHref, mailHref } = buildDirectLinks(payload);
    const sheetsUrl = String(SITE_CONFIG.googleSheetsWebhookUrl || '').trim();
    const hasWeb3Forms = Boolean(payload.access_key && payload.access_key !== 'YOUR_WEB3FORMS_ACCESS_KEY');
    const hasGoogleSheets = Boolean(
      sheetsUrl &&
      sheetsUrl !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL' &&
      /^https:\/\/script\.google\.com\//i.test(sheetsUrl)
    );

    // If neither Web3Forms nor Google Sheets endpoint is configured yet, provide immediate WhatsApp/Email dispatch
    if (!hasWeb3Forms && !hasGoogleSheets) {
      showStatus(
        'info',
        `<strong>Direct Dispatch Ready:</strong> Configure your Web3Forms Access Key and Google Sheets Web App URL in <code>assets/js/main.js</code> for automatic email + spreadsheet logging. Send your pre-filled inquiry right now via WhatsApp or Email:
        <div class="status-fallback-actions">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-inline">Send via WhatsApp</a>
          <a href="${mailHref}" class="btn btn-navy btn-sm">Send via Email</a>
        </div>`
      );
      return;
    }

    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending Inquiry...</span>';

    try {
      const tasks = [];
      if (hasWeb3Forms) tasks.push(submitToWeb3Forms(payload).then(() => 'web3forms'));
      if (hasGoogleSheets) tasks.push(submitToGoogleSheets(sheetsUrl, payload).then(() => 'sheets'));

      const settled = await Promise.allSettled(tasks);
      const succeeded = settled
        .filter((item) => item.status === 'fulfilled')
        .map((item) => item.value);

      if (succeeded.length > 0) {
        const savedEmail = succeeded.includes('web3forms');
        const savedSheets = succeeded.includes('sheets');
        let detailMsg = 'Our coordination desk will contact you shortly regarding your requirement.';
        if (savedEmail && savedSheets) {
          detailMsg = 'Your inquiry has been sent to our email and logged in our inquiry register.';
        } else if (savedEmail) {
          detailMsg = 'Your inquiry has been emailed to our team.';
        } else if (savedSheets) {
          detailMsg = 'Your inquiry has been recorded in our project register.';
        }

        showStatus('success', `<strong>Thank you! Inquiry submitted successfully.</strong> ${detailMsg}`);
        form.reset();
      } else {
        throw new Error('All submission endpoints failed');
      }
    } catch (_err) {
      showStatus(
        'error',
        `<strong>Unable to reach form server right now.</strong> You can still send your pre-filled inquiry directly:
        <div class="status-fallback-actions">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-inline">Send via WhatsApp</a>
          <a href="${mailHref}" class="btn btn-navy btn-sm">Send via Email</a>
        </div>`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  });
}
