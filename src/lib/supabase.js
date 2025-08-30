import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://kjriwqxrgwuxyrepruep.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtqcml3cXhyZ3d1eHlyZXBydWVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1MDc0NDQsImV4cCI6MjA3MjA4MzQ0NH0.9ckP31l2DcufaWY79ZWKRlFwWYY9kDgcskhm01Pscwo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
