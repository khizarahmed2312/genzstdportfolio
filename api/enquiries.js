import nodemailer from 'nodemailer';

const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || 'genzstudio26@gmail.com';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed.' });
  }

  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const details = typeof body.details === 'string' ? body.details.trim() : '';

  const errors = {};
  if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Valid email is required.';
  if (!service) errors.service = 'Service selection is required.';
  if (details.length < 10) errors.details = 'Project details must be at least 10 characters.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, message: 'Validation failed.', errors });
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpUser || !smtpPass) {
    return res.status(200).json({
      ok: true,
      id: `enq_${Date.now()}`,
      emailSent: false,
      emailStatusReason: 'SMTP credentials not configured in Vercel environment variables.',
      recipient: RECIPIENT_EMAIL,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"GenZ Studio Website" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New GenZ Studio Enquiry: ${service} — ${name}`,
      text: [
        `New Project Enquiry for GenZ Studio`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Business: ${businessName || 'Not provided'}`,
        `Service: ${service}`,
        ``,
        `Project Details:`,
        details,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; background:#F3F0FA; padding:24px; color:#120D2B;">
          <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border-radius:16px; border:1px solid #E3DCF2; overflow:hidden;">
            <div style="background:#120D2B; padding:20px 24px; color:#FFFFFF;">
              <h2 style="margin:0; font-size:20px;">New Project Enquiry — GenZ Studio</h2>
              <p style="margin:6px 0 0; font-size:13px; color:#C8FF3C;">${escapeHtml(service)}</p>
            </div>
            <div style="padding:24px; font-size:14px; line-height:1.6;">
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#7E3DF0;">${escapeHtml(email)}</a></p>
              <p><strong>Business Name:</strong> ${escapeHtml(businessName || 'Not provided')}</p>
              <p><strong>Service Requested:</strong> ${escapeHtml(service)}</p>
              <hr style="border:none; border-top:1px solid #E3DCF2; margin:16px 0;" />
              <p style="margin-bottom:6px;"><strong>Project Details:</strong></p>
              <p style="margin:0; background:#F3F0FA; padding:14px; border-radius:10px;">${escapeHtml(details).replace(/\n/g, '<br/>')}</p>
            </div>
          </div>
        </div>
      `,
    });

    return res.status(201).json({
      ok: true,
      id: `enq_${Date.now()}`,
      emailSent: true,
      recipient: RECIPIENT_EMAIL,
    });
  } catch (err) {
    console.error('Vercel enquiry error:', err);
    return res.status(500).json({
      ok: false,
      message: 'Failed to send enquiry email.',
    });
  }
}
