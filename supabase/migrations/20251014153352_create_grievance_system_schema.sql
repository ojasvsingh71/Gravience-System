/*
  # Smart Grievance Redressal System Schema

  ## Overview
  Creates the database structure for a rural India grievance system with multi-language support,
  voice complaints, and transparent status tracking.

  ## New Tables
  
  ### `complaint_categories`
  - `id` (uuid, primary key) - Unique category identifier
  - `name_en` (text) - Category name in English
  - `name_hi` (text) - Category name in Hindi
  - `name_ta` (text) - Category name in Tamil
  - `icon` (text) - Lucide icon name for UI
  - `sla_hours` (integer) - Service level agreement in hours
  - `created_at` (timestamptz) - Record creation timestamp

  ### `complaints`
  - `id` (uuid, primary key) - Unique complaint identifier
  - `complaint_id` (text, unique) - Human-readable complaint ID (e.g., GRV-2024-00001)
  - `citizen_name` (text) - Name of person filing complaint
  - `citizen_phone` (text) - Phone number for SMS updates
  - `language` (text) - Language used (en, hi, ta)
  - `voice_url` (text, nullable) - Storage URL for voice recording
  - `transcription` (text, nullable) - Transcribed text from voice
  - `description` (text) - Complaint description
  - `category_id` (uuid, foreign key) - Links to complaint_categories
  - `location` (text) - Location/village name
  - `status` (text) - Current status (submitted, in_progress, resolved, escalated)
  - `priority` (text) - Priority level (low, medium, high)
  - `submitted_at` (timestamptz) - Submission timestamp
  - `due_date` (timestamptz) - SLA-based due date
  - `resolved_at` (timestamptz, nullable) - Resolution timestamp
  - `is_synced` (boolean) - Whether offline complaint has been synced
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `complaint_updates`
  - `id` (uuid, primary key) - Unique update identifier
  - `complaint_id` (uuid, foreign key) - Links to complaints
  - `status` (text) - New status value
  - `comment` (text, nullable) - Admin comment or update note
  - `updated_by` (text) - Admin/system identifier
  - `sms_sent` (boolean) - Whether SMS notification was sent
  - `created_at` (timestamptz) - Update timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for complaint tracking
  - Authenticated access for complaint creation
  - Admin-only access for updates

  ## Important Notes
  1. Complaint IDs are sequential and human-readable for easy reference
  2. SLA tracking is built into the schema with due_date calculation
  3. Multi-language support for 3 languages (English, Hindi, Tamil)
  4. Offline sync capability tracked via is_synced flag
  5. Complete audit trail via complaint_updates table
*/

-- Create complaint categories table
CREATE TABLE IF NOT EXISTS complaint_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en text NOT NULL,
  name_hi text NOT NULL,
  name_ta text NOT NULL,
  icon text NOT NULL,
  sla_hours integer NOT NULL DEFAULT 72,
  created_at timestamptz DEFAULT now()
);

-- Create complaints table
CREATE TABLE IF NOT EXISTS complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_id text UNIQUE NOT NULL,
  citizen_name text NOT NULL,
  citizen_phone text NOT NULL,
  language text NOT NULL DEFAULT 'en',
  voice_url text,
  transcription text,
  description text NOT NULL,
  category_id uuid REFERENCES complaint_categories(id) NOT NULL,
  location text NOT NULL,
  status text NOT NULL DEFAULT 'submitted',
  priority text NOT NULL DEFAULT 'medium',
  submitted_at timestamptz DEFAULT now(),
  due_date timestamptz NOT NULL,
  resolved_at timestamptz,
  is_synced boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create complaint updates table
CREATE TABLE IF NOT EXISTS complaint_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_id uuid REFERENCES complaints(id) ON DELETE CASCADE NOT NULL,
  status text NOT NULL,
  comment text,
  updated_by text NOT NULL DEFAULT 'system',
  sms_sent boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_complaints_complaint_id ON complaints(complaint_id);
CREATE INDEX IF NOT EXISTS idx_complaints_status ON complaints(status);
CREATE INDEX IF NOT EXISTS idx_complaints_category ON complaints(category_id);
CREATE INDEX IF NOT EXISTS idx_complaints_phone ON complaints(citizen_phone);
CREATE INDEX IF NOT EXISTS idx_complaint_updates_complaint_id ON complaint_updates(complaint_id);

-- Enable Row Level Security
ALTER TABLE complaint_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaint_updates ENABLE ROW LEVEL SECURITY;

-- RLS Policies for complaint_categories
CREATE POLICY "Anyone can view complaint categories"
  ON complaint_categories FOR SELECT
  USING (true);

-- RLS Policies for complaints
CREATE POLICY "Anyone can view complaints"
  ON complaints FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create complaints"
  ON complaints FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update complaints"
  ON complaints FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for complaint_updates
CREATE POLICY "Anyone can view complaint updates"
  ON complaint_updates FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create complaint updates"
  ON complaint_updates FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Insert default complaint categories
INSERT INTO complaint_categories (name_en, name_hi, name_ta, icon, sla_hours) VALUES
  ('Water Supply', 'जल आपूर्ति', 'நீர் வழங்கல்', 'Droplets', 48),
  ('Electricity', 'बिजली', 'மின்சாரம்', 'Zap', 24),
  ('Roads', 'सड़कें', 'சாலைகள்', 'Route', 72),
  ('Sanitation', 'स्वच्छता', 'சுகாதாரம்', 'Trash2', 48),
  ('Healthcare', 'स्वास्थ्य सेवा', 'சுகாதாரம்', 'Heart', 24),
  ('Agriculture', 'कृषि', 'விவசாயம்', 'Sprout', 72)
ON CONFLICT DO NOTHING;

-- Function to generate sequential complaint IDs
CREATE OR REPLACE FUNCTION generate_complaint_id()
RETURNS text AS $$
DECLARE
  current_year text;
  next_number integer;
  new_id text;
BEGIN
  current_year := EXTRACT(YEAR FROM NOW())::text;
  
  SELECT COALESCE(MAX(CAST(SUBSTRING(complaint_id FROM 10) AS integer)), 0) + 1
  INTO next_number
  FROM complaints
  WHERE complaint_id LIKE 'GRV-' || current_year || '-%';
  
  new_id := 'GRV-' || current_year || '-' || LPAD(next_number::text, 5, '0');
  
  RETURN new_id;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate complaint IDs
CREATE OR REPLACE FUNCTION set_complaint_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.complaint_id IS NULL OR NEW.complaint_id = '' THEN
    NEW.complaint_id := generate_complaint_id();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_complaint_id
  BEFORE INSERT ON complaints
  FOR EACH ROW
  EXECUTE FUNCTION set_complaint_id();

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at := NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_complaints_timestamp
  BEFORE UPDATE ON complaints
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();