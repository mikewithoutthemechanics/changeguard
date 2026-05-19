-- Organizations (contractor companies)
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  registration_number TEXT,
  vat_number TEXT,
  plan TEXT DEFAULT 'starter', -- starter | professional | enterprise
  plan_price_zar INTEGER,       -- 2500 | 5000 | 8000
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Profiles (users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  org_id UUID REFERENCES organizations(id),
  full_name TEXT,
  role TEXT DEFAULT 'member', -- owner | admin | member
  privacy_policy_accepted_at TIMESTAMPTZ,
  popia_consent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id),
  name TEXT NOT NULL,
  contract_type TEXT,           -- JBCC | FIDIC | NEC | GCC | Custom
  contract_value_zar BIGINT,
  employer TEXT,
  site_location TEXT,
  start_date DATE,
  end_date DATE,
  status TEXT DEFAULT 'active', -- active | practical_completion | defects | closed
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Change Orders (core entity)
CREATE TABLE change_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id),
  project_id UUID REFERENCES projects(id),
  co_number TEXT,               -- e.g. "CO-047"
  title TEXT NOT NULL,
  description TEXT,
  source_type TEXT,             -- pdf | email | manual
  source_file_url TEXT,
  raw_extracted_text TEXT,

  -- AI-extracted fields
  claimant TEXT,
  employer_ref TEXT,
  date_of_instruction DATE,
  date_submitted DATE,
  response_due_date DATE,
  cost_impact_zar BIGINT,       -- always store in ZAR cents
  time_impact_days INTEGER,
  contract_clause TEXT,         -- e.g. "JBCC 26.1"

  -- AI analysis
  pricing_flags JSONB,          -- [{item, claimed_rate, benchmark_rate, variance_pct}]
  duplicate_of UUID REFERENCES change_orders(id),
  duplicate_confidence NUMERIC, -- 0.0–1.0
  ai_summary TEXT,
  ai_risk_level TEXT,           -- low | medium | high | critical

  -- Status workflow
  status TEXT DEFAULT 'draft',  -- draft | submitted | under_review | approved | rejected | disputed
  approved_amount_zar BIGINT,
  approved_days INTEGER,

  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Audit log
CREATE TABLE co_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  co_id UUID REFERENCES change_orders(id),
  user_id UUID REFERENCES profiles(id),
  event_type TEXT,              -- created | status_changed | ai_extracted | flag_raised
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE change_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE co_events ENABLE ROW LEVEL SECURITY;

-- RLS Policies for organizations
CREATE POLICY "Users can view their own organization" 
  ON organizations FOR SELECT 
  USING (id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update their own organization" 
  ON organizations FOR UPDATE 
  USING (id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile" 
  ON profiles FOR SELECT 
  USING (id = auth.uid());

CREATE POLICY "Users can update their own profile" 
  ON profiles FOR UPDATE 
  USING (id = auth.uid());

CREATE POLICY "Users can view profiles in their org" 
  ON profiles FOR SELECT 
  USING (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

-- RLS Policies for projects
CREATE POLICY "Users can view projects in their org" 
  ON projects FOR SELECT 
  USING (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can create projects in their org" 
  ON projects FOR INSERT 
  WITH CHECK (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update projects in their org" 
  ON projects FOR UPDATE 
  USING (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

-- RLS Policies for change_orders
CREATE POLICY "Users can view change orders in their org" 
  ON change_orders FOR SELECT 
  USING (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can create change orders in their org" 
  ON change_orders FOR INSERT 
  WITH CHECK (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update change orders in their org" 
  ON change_orders FOR UPDATE 
  USING (org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid()));

-- RLS Policies for co_events
CREATE POLICY "Users can view events for change orders in their org" 
  ON co_events FOR SELECT 
  USING (
    co_id IN (
      SELECT id FROM change_orders 
      WHERE org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "Users can create events for change orders in their org" 
  ON co_events FOR INSERT 
  WITH CHECK (
    co_id IN (
      SELECT id FROM change_orders 
      WHERE org_id IN (SELECT org_id FROM profiles WHERE id = auth.uid())
    )
  );

-- Create indexes for performance
CREATE INDEX idx_projects_org_id ON projects(org_id);
CREATE INDEX idx_change_orders_org_id ON change_orders(org_id);
CREATE INDEX idx_change_orders_project_id ON change_orders(project_id);
CREATE INDEX idx_change_orders_status ON change_orders(status);
CREATE INDEX idx_change_orders_duplicate_of ON change_orders(duplicate_of);
CREATE INDEX idx_co_events_co_id ON co_events(co_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for change_orders
CREATE TRIGGER update_change_orders_updated_at 
  BEFORE UPDATE ON change_orders 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to handle new user profile creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, org_id)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    (SELECT id FROM organizations LIMIT 1)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
