-- 1. Añadir el contador de visitas a propiedades
ALTER TABLE properties ADD COLUMN IF NOT EXISTS views_count INTEGER DEFAULT 0;

-- 2. Crear tabla central para contar visitas al sitio
CREATE TABLE IF NOT EXISTS site_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    total_visits INTEGER DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Asegurarse de que exista una fila de configuracion inicial
INSERT INTO site_analytics (id, total_visits) 
SELECT '00000000-0000-0000-0000-000000000000', 0
WHERE NOT EXISTS (SELECT 1 FROM site_analytics);

-- 3. Habilitar lecturas y escrituras anónimas para site_analytics de forma sencilla:
ALTER TABLE site_analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura publica de totales" 
ON site_analytics FOR SELECT 
USING (true);

-- Permitimos actualizar (para incrementar contador sin auth)
CREATE POLICY "Servidor puede actualizar totales" 
ON site_analytics FOR ALL 
USING (true) WITH CHECK (true);
