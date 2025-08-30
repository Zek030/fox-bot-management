import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://aeizkfzmyzccoekmrlfa.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlaXprZnpteXpjY29la21ybGZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4MTM2MTQsImV4cCI6MjA3MTM4OTYxNH0.e9TzaiW1acOJqB5CzhcQzuzRp4xuSH_295tqNhqkAsg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Service Role Client für Admin-Operationen (nur im Backend verwenden)
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.REACT_APP_SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlaXprZnpteXpjY29la21ybGZhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NTgxMzYxNCwiZXhwIjoyMDcxMzg5NjE0fQ.8XQg-JHqEHcKkhjeXOVMm9SIl6BXzu00_jajB7kxYiE'
)
