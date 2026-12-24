import nodemailer from 'nodemailer';
import { getAdminDb, FieldValue } from '../../lib/firebase-admin';
import { checkRateLimit } from '../../lib/rate-limit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const rate = checkRateLimit(req, 'sendMail', { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    return res.status(429).json({ message: 'Too many requests. Please try again later.' });
  }

  const { name, email, budget, timeframe, projectDetails } = req.body || {};

  if (
    typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100 ||
    typeof email !== 'string' || email.trim().length > 254 || !EMAIL_RE.test(email.trim()) ||
    typeof projectDetails !== 'string' || projectDetails.trim().length < 5 || projectDetails.length > 4000
  ) {
    return res.status(400).json({ message: 'Please provide a valid name, email, and project details.' });
  }

  let firestoreSaved = false;
  let emailSent = false;
  let firestoreError = null;
  let emailError = null;

  // 1. Persist inquiry to Firestore (fail-safe)
  try {
    const db = getAdminDb();
    await db.collection('contactInquiries').add({
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 150),
      budget: budget ? String(budget).slice(0, 50) : null,
      timeframe: timeframe ? String(timeframe).slice(0, 50) : null,
      projectDetails: String(projectDetails).slice(0, 4000),
      createdAt: FieldValue.serverTimestamp(),
      status: 'new',
    });
    firestoreSaved = true;
  } catch (err) {
    firestoreError = err.message;
    console.warn('Firestore inquiry storage notice:', err.message);
  }

  // 2. Dispatch email via Nodemailer if SMTP credentials are provided
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'Gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const recipient = process.env.EMAIL_TO || 'aavienai@gmail.com';

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: recipient,
        subject: `New Inquiry from ${name} via avienai.com`,
        text: `
Name: ${name}
Email: ${email}
Budget: ${budget || 'Not specified'}
Timeframe: ${timeframe || 'Not specified'}

Project Details:
${projectDetails}
        `.trim(),
      };

      await transporter.sendMail(mailOptions);
      emailSent = true;
    } catch (err) {
      emailError = err.message;
      console.error('Nodemailer dispatch error:', err.message);
    }
  }

  if (firestoreSaved || emailSent) {
    return res.status(200).json({
      message: 'Inquiry received successfully!',
      firestoreSaved,
      emailSent,
    });
  }

  return res.status(500).json({
    message: 'Unable to process inquiry at this time. Please contact us directly at aavienai@gmail.com.',
  });
}
