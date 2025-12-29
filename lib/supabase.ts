import { createBrowserClient } from '@supabase/ssr'

const SUPABASE_URL = "https://ciaenpkvhikrveaohjix.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpYWVucGt2aGlrcnZlYW9oaml4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwMjU2OTgsImV4cCI6MjA4MjYwMTY5OH0.DqqzeZnsSKzxq6o3Bz5LOEtOjBk_whZruLf368d4T6s";

export function createClient() {
    return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
