import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Service Role Client für Admin-Operationen (nur im Backend verwenden)
// WARNUNG: Service Role Key sollte NUR in Netlify Functions verwendet werden!
export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.REACT_APP_SUPABASE_SERVICE_ROLE_KEY || ''
)
