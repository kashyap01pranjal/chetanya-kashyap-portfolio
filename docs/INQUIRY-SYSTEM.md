# Inquiry & Contact System Documentation

This document describes the design, architecture, security, database schema, and deployment procedure for the Inquiry/Contact submission system in Chetanya Kashyap's 3D Portfolio.

---

## How the inquiry form works

1. **Visitor Submission**: Visitors fill out the contact form located in the 3D portfolio interface (`ContactFormOverlay.jsx`).
2. **Client Validation**: Inputs are validated on the client side for required fields, valid email structure, honeypot anti-spam verification, and client rate limiting.
3. **Dispatch to API / Supabase**: 
   - Submissions are dispatched to the serverless API endpoint `/api/inquire`.
   - If `/api/inquire` is unreachable, it falls back to direct insert via the Supabase JavaScript client (`@supabase/supabase-js`) utilizing Row Level Security (RLS).
4. **PostgreSQL Persistence**: The inquiry record is validated and inserted into the `inquiries` table in PostgreSQL / Supabase.
5. **User Feedback**: 
   - On success: The visitor sees a "TRANSMISSION RECEIVED" confirmation.
   - On failure: The user is presented with an error message informing them to try again or reach out directly.

---

## Form fields

| Field Name | Type | Required | Max Length | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | Text | Yes | 100 chars | Full name of the visitor |
| `email` | Email | Yes | 255 chars | Valid email address |
| `company` | Text | No | 150 chars | Optional organization name |
| `subject` | Text | No | 200 chars | Optional subject line |
| `message` | Text | Yes | 5000 chars | Body of inquiry |
| `honeypot` | Text | No (Hidden) | 0 chars | Hidden anti-spam trap. Must remain empty. |

---

## API endpoint

- **URL**: `/api/inquire`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Request Body**:
  ```json
  {
    "name": "Portfolio Tester",
    "email": "test@example.com",
    "message": "Hi Chetanya, let's connect regarding software engineering...",
    "company": "Tech Corp",
    "honeypot": ""
  }
  ```
- **Responses**:
  - `200 OK`: `{ "success": true, "message": "Thanks! Your inquiry has been received. I'll get back to you soon.", "id": "uuid-here" }`
  - `400 Bad Request`: `{ "success": false, "error": "Valid email address is required." }`
  - `405 Method Not Allowed`: `{ "success": false, "error": "Method not allowed. Use POST." }`
  - `500 Internal Server Error`: `{ "success": false, "error": "Failed to insert inquiry record into database." }`

---

## Database

- **Database Engine**: PostgreSQL (via Supabase)
- **Schema File**: `supabase/schema.sql`

---

## Database table

**Table Name**: `public.inquiries`

```sql
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived', 'replied')),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
```

---

## Security

1. **No Frontend Database Password**: `DATABASE_URL`, PostgreSQL credentials, and Supabase Service Role keys are **NEVER** exposed to client-side code or `VITE_PUBLIC` variables.
2. **Row Level Security (RLS)**:
   - RLS is enabled on `public.inquiries`.
   - Anonymous visitors (`anon` role) are permitted **INSERT** operations only.
   - Anonymous users cannot read (`SELECT`), modify (`UPDATE`), or delete (`DELETE`) inquiries from the client.
3. **Double Validation**: Input sanitization and length validation are performed both client-side and server-side.
4. **Honeypot Anti-Spam**: Invisible form field traps automated spam bots before processing requests.
5. **Rate Limiting**: Submissions are rate-limited to 3 requests per 10-minute window per client.

---

## Local development

During local development (`npm run dev`), Vite uses a custom local middleware (`vite.config.js`) to intercept `/api/inquire` requests and execute `api/inquire.js` seamlessly.

---

## Testing

Run unit tests via Vitest:
```bash
npm test
```
All unit test suites cover form rendering, service validation, rate limiting, and API error states.

---

## Production deployment

The production architecture for Vercel deployment:
`Public Portfolio` -> `Vercel` -> `Secure Serverless Function (/api/inquire)` -> `Supabase PostgreSQL`

---

## Environment variables

Add the following environment variables to your Vercel Project Settings (`Settings -> Environment Variables`):

| Variable Name | Required | Scope | Description |
| :--- | :--- | :--- | :--- |
| `SUPABASE_URL` | Yes | Production & Preview | Supabase Project URL (`https://your-ref.supabase.co`) |
| `SUPABASE_ANON_KEY` | Yes | Production & Preview | Supabase Public Anon Key |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Serverless Functions | Supabase Service Role Secret Key |
| `VITE_SUPABASE_URL` | Optional | Client Frontend | Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Optional | Client Frontend | Supabase Public Anon Key |

---

## How to view inquiries

1. Log into your [Supabase Dashboard](https://supabase.com/dashboard).
2. Select your project.
3. In the left navigation menu, click on **Table Editor** (`Table Editor -> inquiries`).
4. You will see a structured table containing:
   - `id`
   - `name`
   - `email`
   - `phone`
   - `company`
   - `subject`
   - `message`
   - `created_at`
   - `status` (new / read / replied)

---

## Troubleshooting

- **Error: "Inquiry storage service is not configured"**:
  - Ensure `SUPABASE_URL` and `SUPABASE_ANON_KEY` are defined in `.env` locally or in Vercel settings.
- **Error: "Failed to save inquiry to database"**:
  - Check that the `inquiries` table was created using `supabase/schema.sql`.
  - Confirm Row Level Security (RLS) is configured with the `"Allow anonymous insert for inquiries"` policy.
- **Spam Rejections**:
  - Ensure test scripts leave `honeypot` empty.

---

## Future Improvements

- **Email Notification Trigger**: Set up a Supabase Database Webhook or Resend/Nodemailer trigger on new row insertion to send real-time email alerts.
- **Admin Dashboard**: Build a password-protected admin dashboard interface for reviewing and replying to inquiries.
