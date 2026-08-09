import { createClient } from '@supabase/supabase-js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed. Use POST.' });
  }

  const { name, email, message, company, subject, phone, honeypot } = req.body || {};

  // Honeypot spam check
  if (honeypot && String(honeypot).trim() !== '') {
    return res.status(400).json({ success: false, error: 'Spam submission detected.' });
  }

  // Server-side Input Validation
  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.length > 100) {
    return res.status(400).json({ success: false, error: 'Valid name is required (2-100 characters).' });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim()) || email.length > 255) {
    return res.status(400).json({ success: false, error: 'Valid email address is required.' });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 5 || message.length > 5000) {
    return res.status(400).json({ success: false, error: 'Valid message is required (5-5000 characters).' });
  }

  // Environment variables resolution
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey = 
    process.env.SUPABASE_SERVICE_ROLE_KEY || 
    process.env.SUPABASE_ANON_KEY || 
    process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('API Error: Missing Supabase environment variables');
    return res.status(500).json({
      success: false,
      error: 'Database connection is not configured on the server.'
    });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      company: company ? String(company).trim() : null,
      subject: subject ? String(subject).trim() : null,
      phone: phone ? String(phone).trim() : null,
      status: 'new'
    };

    const { data, error } = await supabase
      .from('inquiries')
      .insert([payload])
      .select();

    if (error) {
      console.error('Database insertion error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to insert inquiry record into database.'
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thanks! Your inquiry has been received. I'll get back to you soon.",
      id: data && data[0] ? data[0].id : null
    });
  } catch (err) {
    console.error('Unhandled server error:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal server error while processing inquiry.'
    });
  }
}
