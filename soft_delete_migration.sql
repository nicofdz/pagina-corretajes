-- Safely add deleted_at column
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'deleted_at') THEN 
        ALTER TABLE properties ADD COLUMN deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL; 
    END IF; 
END $$;

-- Drop potentially conflicting policies to clean up
DROP POLICY IF EXISTS "Public properties are viewable by everyone." ON properties;
DROP POLICY IF EXISTS "Users can delete their own properties" ON properties;
DROP POLICY IF EXISTS "Users can update their own properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can delete properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can update properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can insert properties" ON properties;

-- Re-create policies

-- 1. Public Read (excludes soft deleted)
CREATE POLICY "Public properties are viewable by everyone." 
ON properties FOR SELECT 
USING (deleted_at IS NULL);

-- 2. Authenticated Full Access (Admins)
CREATE POLICY "Authenticated users can delete properties" 
ON properties FOR DELETE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can update properties" 
ON properties FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can insert properties" 
ON properties FOR INSERT 
TO authenticated
WITH CHECK (true);
