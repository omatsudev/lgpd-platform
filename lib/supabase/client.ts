import { createBrowserClient } from '@supabase/ssr'
import { createLoginFetch } from './login-product'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { fetch: createLoginFetch() } })
}
