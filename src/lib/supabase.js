import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

function missingConfig() {
  throw new Error(
    'Supabase is not configured. Copy .env.example to .env and fill in ' +
      'VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see supabase/SETUP.md), ' +
      'then restart the dev server.'
  )
}

export const supabase =
  url && anonKey
    ? createClient(url, anonKey)
    : new Proxy({}, { get: missingConfig })
