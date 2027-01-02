
import { Redis } from '@upstash/redis';
import { createHash, timingSafeEqual } from 'node:crypto';

const redis = Redis.fromEnv();

function hash(value) {
  return createHash('sha256').update(value).digest();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const adminPassword = String(process.env.ADMIN_PASSWORD || '');

    if (!adminEmail || !adminPassword) {
      return res.status(503).json({ message: 'Login is not configured.' });
    }

    const validEmail = email === adminEmail;
    const validPassword = timingSafeEqual(hash(password), hash(adminPassword));

    if (!validEmail || !validPassword) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = crypto.randomUUID();
    await redis.set('mh:session:' + token, email, { ex: 86400 });

    return res.status(200).json({
      success: true,
      token,
      message: 'Login successful.'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error.' });
  }
}
