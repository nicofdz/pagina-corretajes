-- RLS FIX: Clean slate and explicit permissions

-- 1. Disable RLS momentarily to clear accidentally locked rows if any (optional, but good for debugging)
-- ALTER TABLE properties DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- 2. Drop ALL existing policies (handling various naming history)
DROP POLICY IF EXISTS "Public properties are viewable by everyone." ON properties;
DROP POLICY IF EXISTS "Public properties are viewable by everyone" ON properties;
DROP POLICY IF EXISTS "Users can insert their own properties." ON properties;
DROP POLICY IF EXISTS "Users can insert their own properties" ON properties;
DROP POLICY IF EXISTS "Users can update their own properties." ON properties;
DROP POLICY IF EXISTS "Users can update their own properties" ON properties;
DROP POLICY IF EXISTS "Users can delete their own properties." ON properties;
DROP POLICY IF EXISTS "Users can delete their own properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can insert properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can update properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can delete properties" ON properties;
DROP POLICY IF EXISTS "Authenticated users can delete properties" ON properties;
DROP POLICY IF EXISTS "Public read active properties" ON properties;
DROP POLICY IF EXISTS "Admin read all properties" ON properties;
DROP POLICY IF EXISTS "Admin insert" ON properties;
DROP POLICY IF EXISTS "Admin update" ON properties;
DROP POLICY IF EXISTS "Admin delete" ON properties;

-- 3. Define Clean Policies

-- A. SELECT
-- Public (Anon): Can only see non-deleted properties
CREATE POLICY "Public read active properties" 
ON properties FOR SELECT 
TO anon, public
USING (deleted_at IS NULL);

-- Admin (Authenticated): Can see EVERYTHING (including deleted/trash)
CREATE POLICY "Admin read all properties"
ON properties FOR SELECT
TO authenticated
USING (true);

-- B. INSERT
-- Admin only
CREATE POLICY "Admin insert" 
ON properties FOR INSERT 
TO authenticated 
WITH CHECK (true);

-- C. UPDATE
-- Admin only
CREATE POLICY "Admin update" 
ON properties FOR UPDATE 
TO authenticated 
USING (true);

-- D. DELETE
-- Admin only
CREATE POLICY "Admin delete" 
ON properties FOR DELETE 
TO authenticated 
USING (true);
