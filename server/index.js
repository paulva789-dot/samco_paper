require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Office mapping (keep in sync with front-end)
const offices = {
  'limbe': { email: process.env.LIMBE_EMAIL || 'info@samcopaper.net' },
  'douala-bonaberi': { email: process.env.DOUALA_EMAIL || 'contact@samcopaper.net' },
  'douala-akwa': { email: process.env.DOUALA_EMAIL || 'contact@samcopaper.net' },
  'yaounde': { email: process.env.YAOUNDE_EMAIL || 'info@samcopaper.net' },
  'bamenda': { email: process.env.BAMENDA_EMAIL || 'info@samcopaper.net' }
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
  console.warn('SMTP not configured. Emails will not actually be sent. Set SMTP_HOST, SMTP_USER and SMTP_PASS in .env');
}

app.post('/api/contact', async (req, res) => {
  const { office, name, email, phone, company, message } = req.body || {};
  if (!office || !name || !email || !message) return res.status(400).send('Missing required fields');

  const officeEntry = offices[office];
  if (!officeEntry) return res.status(400).send('Unknown office');

  const toOffice = officeEntry.email;

  const mailOptions = {
    from: process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@samcopaper.local',
    to: toOffice,
    subject: `Website contact: ${name} (${company || 'no company'})`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCompany: ${company || 'N/A'}\nOffice: ${office}\n\nMessage:\n${message}`
  };

  try {
    if (!transporter) {
      console.log('Simulated send:', mailOptions);
    } else {
      await transporter.sendMail(mailOptions);
    }

    // send confirmation to sender
    const confirmOptions = {
      from: process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@samcopaper.local',
      to: email,
      subject: 'Samco Paper: We received your message',
      text: `Hello ${name},\n\nThanks for contacting Samco Paper. Your message has been forwarded to the ${office} office (email: ${toOffice}). We will respond as soon as possible.\n\nRegards,\nSamco Paper` 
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

app.listen(PORT, ()=>{
  console.log('Server listening on port', PORT);
});
