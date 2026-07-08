import { createClient } from '@supabase/supabase-js'

// ── EDIT THESE TWO VALUES ─────────────────────────────────────────────
// Supabase → Project Settings → API Keys
// URL = Project URL | KEY = Publishable key (sb_publishable_...)
const FALLBACK_URL = 'https://uczunsquxubqgpsxczav.supabase.co'
const FALLBACK_ANON_KEY = 'sb_publishable_C7SWU1gGaL-ZKXNfBmzvKA_H_ddUuPo'
// ──────────────────────────────────────────────────────────────────────

const url = import.meta.env.VITE_SUPABASE_URL || FALLBACK_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || FALLBACK_ANON_KEY

export const isConfigured = url.startsWith('https://') && key.length > 20
export const supabase = isConfigured ? createClient(url, key) : null
