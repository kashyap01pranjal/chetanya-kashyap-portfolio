import { describe, test, expect, beforeEach, vi } from 'vitest';
import { validateInquiryData, submitInquiry } from '../services/inquiryService';

describe('Inquiry Service Module', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  test('validateInquiryData: should return valid for correct inputs', () => {
    const res = validateInquiryData({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hello, this is a test inquiry message.'
    });
    expect(res.valid).toBe(true);
  });

  test('validateInquiryData: should fail when honeypot field is populated', () => {
    const res = validateInquiryData({
      name: 'Spam Bot',
      email: 'bot@example.com',
      message: 'Spam payload',
      honeypot: 'filled_by_bot'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('Spam submission');
  });

  test('validateInquiryData: should fail for short or invalid name', () => {
    const res = validateInquiryData({
      name: 'A',
      email: 'jane@example.com',
      message: 'Hello world message'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('Name is required');
  });

  test('validateInquiryData: should fail for invalid email format', () => {
    const res = validateInquiryData({
      name: 'Jane Doe',
      email: 'invalid-email-address',
      message: 'Hello world message'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('valid email address');
  });

  test('validateInquiryData: should fail for short message', () => {
    const res = validateInquiryData({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hi'
    });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('Message is required');
  });

  test('submitInquiry: should call /api/inquire and return success when API responds ok', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true, message: "Thanks! Your inquiry has been received." })
    });
    global.fetch = mockFetch;

    const res = await submitInquiry({
      name: 'Portfolio Tester',
      email: 'test@example.com',
      message: 'Portfolio inquiry storage test message.'
    });

    expect(res.success).toBe(true);
    expect(mockFetch).toHaveBeenCalledWith('/api/inquire', expect.any(Object));
  });

  test('submitInquiry: should reject when rate limit (3 submissions) is exceeded', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true })
    });
    global.fetch = mockFetch;

    const payload = {
      name: 'Rate Limit User',
      email: 'ratelimit@example.com',
      message: 'Valid test message for rate limit.'
    };

    // Make 3 valid submissions
    await submitInquiry(payload);
    await submitInquiry(payload);
    await submitInquiry(payload);

    // 4th submission should trigger rate limit
    const fourthRes = await submitInquiry(payload);
    expect(fourthRes.success).toBe(false);
    expect(fourthRes.error).toContain('Too many requests');
  });
});
