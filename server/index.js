import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3001);
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || 'genzstudio26@gmail.com';
const ENQUIRIES_FILE = path.join(__dirname, 'data', 'enquiries.json');

app.use(cors());
app.use(express.json({ limit: '100kb' }));

function validatePayload(body) {
  const errors = {};
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const businessName = typeof body?.businessName === 'string' ? body.businessName.trim() : '';
  const service = typeof body?.service === 'string' ? body.service.trim() : '';
  const details = typeof body?.details === 'string' ? body.details.trim() : '';

  if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Valid email is required.';
  if (!service) errors.service = 'Service selection is required.';
  if (details.length < 10) errors.details = 'Project details must be at least 10 characters.';

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    clean: {
      id: `enq_${Date.now()}`,
      name,
      email,
      businessName,
      service,
      details,
      submittedAt: new Date().toISOString(),
    },
  };
}

async function persistEnquiry(record) {
  await fs.mkdir(path.dirname(ENQUIRIES_FILE), { recursive: true });
  let list = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    list = JSON.parse(raw);
    if (!Array.isArray(list)) list = [];
  } catch {
    list = [];
  }
  list.unshift(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(list.slice(0, 500), null, 2), 'utf8');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendEnquiryEmail(record) {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (!smtpUser || !smtpPass) {
    return { sent: false, reason: 'SMTP credentials not configured in .env' };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeName = escapeHtml(record.name);
  const safeEmail = escapeHtml(record.email);
  const safeBusiness = escapeHtml(record.businessName || 'Not provided');
  const safeService = escapeHtml(record.service);
  const safeDetails = escapeHtml(record.details).replace(/\n/g, '<br/>');

  await transporter.sendMail({
    from: `"GenZ Studio Website" <${smtpUser}>`,
    to: RECIPIENT_EMAIL,
    replyTo: record.email,
    subject: `New GenZ Studio Enquiry: ${record.service} — ${record.name}`,
    text: [
      `New Project Enquiry for GenZ Studio`,
      `------------------------------------`,
      `Name: ${record.name}`,
      `Email: ${record.email}`,
      `Business: ${record.businessName || 'Not provided'}`,
      `Service: ${record.service}`,
      `Submitted: ${record.submittedAt}`,
      ``,
      `Project Details:`,
      record.details,
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; background:#F3F0FA; padding:24px; color:#120D2B;">
        <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border-radius:16px; border:1px solid #E3DCF2; overflow:hidden;">
          <div style="background:#120D2B; padding:20px 24px; color:#FFFFFF;">
            <h2 style="margin:0; font-size:20px;">New Project Enquiry — GenZ Studio</h2>
            <p style="margin:6px 0 0; font-size:13px; color:#C8FF3C;">${safeService}</p>
          </div>
          <div style="padding:24px; font-size:14px; line-height:1.6;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#7E3DF0;">${safeEmail}</a></p>
            <p><strong>Business Name:</strong> ${safeBusiness}</p>
            <p><strong>Service Requested:</strong> ${safeService}</p>
            <hr style="border:none; border-top:1px solid #E3DCF2; margin:16px 0;" />
            <p style="margin-bottom:6px;"><strong>Project Details:</strong></p>
            <p style="margin:0; background:#F3F0FA; padding:14px; border-radius:10px;">${safeDetails}</p>
          </div>
        </div>
      </div>
    `,
  });

  return { sent: true };
}

app.get('/api/health', (_req, res) => {
  const smtpConfigured = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
  res.json({ ok: true, recipient: RECIPIENT_EMAIL, smtpConfigured });
});

app.post('/api/enquiries', async (req, res) => {
  const { isValid, errors, clean } = validatePayload(req.body);
  if (!isValid) {
    return res.status(400).json({ ok: false, message: 'Validation failed.', errors });
  }

  try {
    await persistEnquiry(clean);
    const emailResult = await sendEnquiryEmail(clean);

    return res.status(201).json({
      ok: true,
      id: clean.id,
      emailSent: emailResult.sent,
      emailStatusReason: emailResult.reason || null,
      recipient: RECIPIENT_EMAIL,
    });
  } catch (err) {
    console.error('Enquiry processing error:', err);
    return res.status(500).json({
      ok: false,
      message: 'Failed to process enquiry email on server.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`GenZ Studio enquiry server running on http://localhost:${PORT}`);
});
