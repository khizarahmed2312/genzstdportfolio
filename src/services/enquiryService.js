import { BRAND } from '../data/agencyData';

const STORAGE_KEY = 'genz_studio_enquiries';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${BRAND.email}`;

/**
 * Validates enquiry fields and returns a map of field error messages.
 */
export function validateEnquiry(form) {
  const errors = {};

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email || !emailPattern.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.service) {
    errors.service = 'Please select the service you are interested in.';
  }

  if (!form.details || form.details.trim().length < 10) {
    errors.details = 'Please share a brief overview of your project (at least 10 characters).';
  }

  return errors;
}

/**
 * Builds pre-filled WhatsApp and Email URLs so visitors can also send their
 * enquiry directly in one click.
 */
export function buildDirectDispatchLinks(payload) {
  const summaryLines = [
    `Hello GenZ Studio!`,
    ``,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.businessName ? `Business: ${payload.businessName}` : null,
    `Service: ${payload.service}`,
    `Project Details: ${payload.details}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappUrl = `${BRAND.whatsappLink}?text=${encodeURIComponent(summaryLines)}`;
  const subject = encodeURIComponent(`Project Enquiry — ${payload.service} (${payload.name})`);
  const body = encodeURIComponent(summaryLines);
  const mailtoUrl = `${BRAND.emailLink}?subject=${subject}&body=${body}`;

  return { whatsappUrl, mailtoUrl };
}

function saveLocalBackup(payload) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    existing.unshift(payload);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 20)));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

async function submitViaFormSubmit(payload) {
  const res = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      business_name: payload.businessName || 'Not provided',
      service: payload.service,
      message: payload.details,
      _replyto: payload.email,
      _subject: `New GenZ Studio Enquiry: ${payload.service} (${payload.name})`,
      _template: 'table',
      _captcha: 'false',
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === 'false' || data.success === false) {
    throw new Error(data.message || 'FormSubmit delivery failed.');
  }

  return data;
}

/**
 * Submits the project enquiry and delivers an email to genzstudio26@gmail.com:
 * 1. Uses VITE_FORMSPREE_ENDPOINT or VITE_WEB3FORMS_KEY if configured.
 * 2. Tries the Express + Nodemailer backend (/api/enquiries) when running.
 * 3. Falls back to FormSubmit AJAX (genzstudio26@gmail.com) for static deployments.
 * 4. Always attaches direct WhatsApp & Email dispatch links.
 */
export async function submitEnquiry(formData) {
  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    businessName: formData.businessName?.trim() || '',
    service: formData.service,
    details: formData.details.trim(),
    submittedAt: new Date().toISOString(),
  };

  saveLocalBackup(payload);
  const links = buildDirectDispatchLinks(payload);

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY;
  const apiBase = import.meta.env.VITE_API_URL || '';

  if (formspreeEndpoint) {
    const res = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error('Could not deliver your enquiry right now. Please try WhatsApp or email directly.');
    }

    return { mode: 'remote_email', provider: 'Formspree', payload, links };
  }

  if (web3formsKey) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `New GenZ Studio Enquiry: ${payload.service}`,
        ...payload,
      }),
    });

    const result = await res.json().catch(() => ({}));
    if (!res.ok || !result.success) {
      throw new Error('Could not deliver your enquiry right now. Please try WhatsApp or email directly.');
    }

    return { mode: 'remote_email', provider: 'Web3Forms', payload, links };
  }

  // Try Express + Nodemailer backend if available
  try {
    const apiRes = await fetch(`${apiBase}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (apiRes.ok) {
      const apiData = await apiRes.json();
      if (apiData.emailSent) {
        return { mode: 'remote_email', provider: 'GenZ Studio SMTP Server', payload, links };
      }

      // Backend saved the enquiry, try FormSubmit so email also dispatches if SMTP isn't configured yet
      try {
        await submitViaFormSubmit(payload);
        return {
          mode: 'formsubmit_email',
          provider: 'FormSubmit',
          savedOnServer: true,
          payload,
          links,
        };
      } catch {
        return {
          mode: 'server_saved_no_smtp',
          payload,
          links,
        };
      }
    }
  } catch {
    // Backend server not running (static hosting) -> continue to FormSubmit
  }

  // Static deployment fallback: FormSubmit AJAX directly to genzstudio26@gmail.com
  try {
    await submitViaFormSubmit(payload);
    return { mode: 'formsubmit_email', provider: 'FormSubmit', payload, links };
  } catch {
    return { mode: 'local_fallback', payload, links };
  }
}
