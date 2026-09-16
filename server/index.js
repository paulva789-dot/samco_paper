require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();

// Trust the first proxy hop so rate limiting sees real client IPs behind nginx/Render.
app.set('trust proxy', 1);

// Only accept browser requests from our own origins.
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Same-origin and server-to-server requests send no Origin header.
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);

      return callback(new Error('Origin not allowed'));
    }
  })
);

app.use(express.json({ limit: '32kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many messages sent from this address. Please try again later.'
});

const PORT = process.env.PORT || 4000;

// Office mapping (keep in sync with src/data/company.ts)
const offices = {
  limbe: { email: process.env.LIMBE_EMAIL || 'info@samcopaper.net' },
  'douala-bonaberi': { email: process.env.DOUALA_EMAIL || 'contact@samcopaper.net' },
  'douala-akwa': { email: process.env.DOUALA_EMAIL || 'contact@samcopaper.net' },
  yaounde: { email: process.env.YAOUNDE_EMAIL || 'info@samcopaper.net' },
  bamenda: { email: process.env.BAMENDA_EMAIL || 'info@samcopaper.net' }
};

// Create transporter from environment
let transporter;
if (process.env.SMTP_HOST && process.env.SMTP_USER) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
} else {
  console.warn(
    'SMTP not configured. Emails will not actually be sent. Set SMTP_HOST, SMTP_USER and SMTP_PASS in .env'
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (value, max) => String(value || '').trim().slice(0, max);

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { office, website } = req.body || {};

  // Honeypot: only bots fill the hidden "website" field. Accept, then drop silently.
  if (website) return res.status(200).json({ ok: true });

  const name = clean(req.body.name, 120);
  const email = clean(req.body.email, 160);
  const phone = clean(req.body.phone, 60);
  const companyName = clean(req.body.company, 160);
  const country = clean(req.body.country, 80);
  const message = clean(req.body.message, 4000);

  if (!office || !name || !email || !message) {
    return res.status(400).send('Missing required fields');
  }

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).send('Invalid email address');
  }

  const officeEntry = offices[office];
  if (!officeEntry) return res.status(400).send('Unknown office');

  const toOffice = officeEntry.email;
  const from =
    process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@samcopaper.local';

  const mailOptions = {
    from,
    to: toOffice,
    replyTo: email,
    subject: `Website enquiry: ${name}${companyName ? ` (${companyName})` : ''}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'N/A'}`,
      `Company: ${companyName || 'N/A'}`,
      `Country: ${country || 'N/A'}`,
      `Office: ${office}`,
      '',
      'Message:',
      message
    ].join('\n')
  };

  try {
    if (!transporter) {
      console.log('Simulated send:', mailOptions);
    } else {
      await transporter.sendMail(mailOptions);
    }

    // send confirmation to sender
    const confirmOptions = {
      from,
      to: email,
      subject: 'Samco Paper: We received your message',
      text: `Hello ${name},\n\nThanks for contacting Samco Paper. Your message has been forwarded to our ${office} office (${toOffice}). We will respond as soon as possible.\n\nRegards,\nSamco Paper Company Limited`
    };

    if (!transporter) {
      console.log('Simulated send confirmation:', confirmOptions);
    } else {
      await transporter.sendMail(confirmOptions);
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error sending email', err);
    res.status(500).send('Failed to send email');
  }
});

app.listen(PORT, () => {
  console.log('Server listening on port', PORT);
});
