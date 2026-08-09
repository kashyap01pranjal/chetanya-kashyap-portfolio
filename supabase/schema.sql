-- ====================================================================
-- INQUIRIES SYSTEM POSTGRESQL SCHEMA FOR SUPABASE
-- Project: Chetanya Kashyap 3D Portfolio
-- ====================================================================

-- 1. Create inquiries table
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

-- 2. Enable Row Level Security (RLS) on the inquiries table
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Allow anonymous visitors to INSERT new inquiries ONLY
-- Anonymous users cannot SELECT, UPDATE, or DELETE existing inquiries
CREATE POLICY "Allow anonymous insert for inquiries"
  ON public.inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 4. Create performance indexes for created_at and status queries
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries (status);

-- Comments for database documentation
COMMENT ON TABLE public.inquiries IS 'Stores user contact inquiries submitted through the portfolio website.';
COMMENT ON COLUMN public.inquiries.id IS 'Unique identifier (UUID) for each inquiry.';
COMMENT ON COLUMN public.inquiries.status IS 'Workflow status: new, read, archived, or replied.';
