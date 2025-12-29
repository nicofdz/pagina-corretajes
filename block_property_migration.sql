-- Add status column
-- Default 'active'. Can be 'active' or 'blocked'.
-- We could use boolean 'is_visible' or 'is_blocked', but status allows future 'pending', 'reserved'.
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'status') THEN 
        ALTER TABLE properties ADD COLUMN status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'blocked')); 
    END IF; 
END $$;

-- Update Policies

-- 1. Public Read (Must be active AND not deleted)
DROP POLICY IF EXISTS "Public properties are viewable by everyone." ON properties;
DROP POLICY IF EXISTS "Public read active properties" ON properties;

CREATE POLICY "Public read active properties" 
ON properties FOR SELECT 
TO anon, public
USING (deleted_at IS NULL AND status = 'active');

-- The other policies (Admin) remain fine as they typically allow everything or check authenticated.
-- Our 'fix_rls_policies.sql' created "Admin read all properties" using (true), so Admin sees blocked items too.
-- Perfect.
