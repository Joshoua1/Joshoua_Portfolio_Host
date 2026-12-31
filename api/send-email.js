const nodemailer = require('nodemailer');

// Best-effort throttling per warm instance. Never accept a destination from the client.
const requests = new Map();
module.exports = async function sendEmail(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false });
  if (!req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({ success: false });
  }
  const { name, email, message, website } = req.body || {};
  if (website || ![name, email, message].every(v => typeof v === 'string' && v.trim()) ||
      name.length > 80 || email.length > 254 || message.length > 3000 ||
      /[\r\n]/.test(name) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return res.status(400).json({ success: false });
  }
  const user = process.env.EMAIL_USER || 'simonjoshoua23@gmail.com';
  const pass = process.env.EMAIL_PASSWORD;
  if (!user || !pass) return res.status(503).json({ success: false });
  const now = Date.now();
  const ip = process.env.VERCEL ? req.headers['x-real-ip'] || req.socket.remoteAddress : req.socket.remoteAddress;
  for (const [key, until] of requests) if (until <= now) requests.delete(key);
  if (requests.has(ip) || requests.size >= 2000) return res.status(429).json({ success: false });
  requests.set(ip, now + 30000);
  try {
    const transport = nodemailer.createTransport({
      service: 'gmail', auth: { user, pass }, connectionTimeout: 10000, socketTimeout: 15000
    });
    await transport.sendMail({
      from: user, to: 'simonjoshoua23@gmail.com', replyTo: email,
      subject: 'Portfolio message from ' + name.trim(),
      text: name.trim() + ' <' + email + '>\n\n' + message.trim()
    });
    return res.status(200).json({ success: true });
  } catch {
    requests.delete(ip);
    return res.status(502).json({ success: false });
  }
};
