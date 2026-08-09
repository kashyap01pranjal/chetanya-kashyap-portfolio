import { supabase, isSupabaseConfigured } from '../utils/supabaseClient';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

/**
 * Validates inquiry form input data.
 */
export function validateInquiryData({ name, email, message, company, subject, honeypot }) {
  if (honeypot && honeypot.trim() !== '') {
    return { valid: false, error: 'Spam submission detected.' };
  }

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return { valid: false, error: 'Name is required (minimum 2 characters).' };
  }

  if (name.length > 100) {
    return { valid: false, error: 'Name is too long (maximum 100 characters).' };
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (email.length > 255) {
    return { valid: false, error: 'Email address is too long.' };
  }

  if (!message || typeof message !== 'string' || message.trim().length < 5) {
    return { valid: false, error: 'Message is required (minimum 5 characters).' };
  }

  if (message.length > 5000) {
    return { valid: false, error: 'Message is too long (maximum 5000 characters).' };
  }

  if (company && company.length > 150) {
    return { valid: false, error: 'Company name is too long.' };
  }

  if (subject && subject.length > 200) {
    return { valid: false, error: 'Subject line is too long.' };
  }

  return { valid: true };
}

/**
 * Client-side rate limiting check.
 */
function checkRateLimit() {
  try {
    const history = JSON.parse(localStorage.getItem('inquiry_submissions') || '[]');
    const now = Date.now();
    const recent = history.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);

    if (recent.length >= RATE_LIMIT_MAX) {
      return false;
    }
    return true;
  } catch (e) {
    return true;
  }
}

function recordSubmission() {
  try {
    const history = JSON.parse(localStorage.getItem('inquiry_submissions') || '[]');
    const now = Date.now();
    const recent = history.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
    recent.push(now);
    localStorage.setItem('inquiry_submissions', JSON.stringify(recent));
  } catch (e) {
    // Ignore storage quota errors
  }
}

/**
 * Submits an inquiry to the backend API or Supabase PostgreSQL database.
 */
export async function submitInquiry(formData) {
  const validation = validateInquiryData(formData);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  if (!checkRateLimit()) {
    return {
      success: false,
      error: 'Too many requests. Please wait a few minutes before submitting another inquiry.'
    };
  }

  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    message: formData.message.trim(),
    company: formData.company ? formData.company.trim() : null,
    subject: formData.subject ? formData.subject.trim() : null,
    phone: formData.phone ? formData.phone.trim() : null,
    status: 'new'
  };

  // 1. Try serverless API endpoint first (/api/inquire)
  try {
    const response = await fetch('/api/inquire', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const data = await response.json();
      recordSubmission();
      return { success: true, message: data.message || 'Inquiry stored successfully.' };
    }

    // If API returned a specific error (e.g. 400 validation), return it
    if (response.status === 400 || response.status === 429) {
      const errData = await response.json().catch(() => ({}));
      return { success: false, error: errData.error || 'Invalid inquiry submission.' };
    }
  } catch (apiError) {
    // Serverless endpoint fetch failed or not reachable, fallback to Supabase client if configured
  }

  // 2. Direct Supabase PostgreSQL Client fallback (with Row Level Security)
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('inquiries').insert([payload]).select();

      if (error) {
        console.error('Supabase DB Insert Error:', error.message);
        return {
          success: false,
          error: 'Failed to save inquiry to database. Please try again later.'
        };
      }

      recordSubmission();
      return { success: true, data };
    } catch (dbErr) {
      console.error('Database connection exception:', dbErr);
      return {
        success: false,
        error: 'Database connection failed. Please try again later.'
      };
    }
  }

  // 3. No backend or database configured
  return {
    success: false,
    error: 'Inquiry storage service is not configured. Please set up Supabase PostgreSQL credentials.'
  };
}
