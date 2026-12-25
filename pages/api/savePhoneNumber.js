import { getAdminDb, FieldValue } from '../../lib/firebase-admin';
import { checkRateLimit } from '../../lib/rate-limit';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const rate = checkRateLimit(req, 'savePhoneNumber', { limit: 5, windowMs: 10 * 60 * 1000 });
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }

    const { phone } = req.body || {};

    // Validate input
    if (!phone || typeof phone !== 'string') {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      return res.status(400).json({
        error: 'Invalid phone number length (10-15 digits required)',
      });
    }

    // Save to Firestore
    const docRef = await getAdminDb().collection('phoneNumbers').add({
      number: cleanPhone,
      timestamp: FieldValue.serverTimestamp(),
      status: 'pending',
    });

    return res.status(200).json({
      success: true,
      id: docRef.id,
      number: cleanPhone,
    });
  } catch (error) {
    console.error('API Error (/api/savePhoneNumber):', error.message);

    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Please try again later',
    });
  }
}
