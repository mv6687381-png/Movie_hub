
import { Redis } from '@upstash/redis';
import { Resend } from 'resend';
import { randomInt } from 'node:crypto';

const redis = Redis.fromEnv();
const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();

    if (!email || email !== adminEmail) {
      return res.status(200).json({
        message: 'If this email is registered, an OTP has been sent.'
      });
    }

    if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
      return res.status(503).json({ message: 'Email service is not configured yet.' });
    }

    const lastSent = await redis.get('mh:otp:last:' + email);
    if (lastSent && Date.now() - Number(lastSent) < 60000) {
      return res.status(429).json({ message: 'Please wait one minute.' });
    }

    const otp = String(randomInt(0, 1000000)).padStart(6, '0');

    await redis.set('mh:otp:' + email, otp, { ex: 300 });
    await redis.set('mh:otp:last:' + email, String(Date.now()), { ex: 3600 });

    const sent = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: [adminEmail],
      subject: 'Movie Hub password reset code',
      text: `Your OTP is ${otp}. It expires in 5 minutes.`
    });

    if (sent.error) {
      await redis.del('mh:otp:' + email);
      return res.status(502).json({ message: 'Email could not be sent.' });
    }

    return res.status(200).json({ message: 'OTP sent. Check inbox and spam.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server configuration error.' });
  }
}
