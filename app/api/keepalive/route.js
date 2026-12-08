import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '@/lib/publicConfig'

export const dynamic = 'force-dynamic'

// Supabase-ийн үнэгүй багц 7 хоног идэвхгүй төслийг зогсоодог.
// Vercel Cron (vercel.json) өдөр бүр энд хандаж баазыг "сэрүүн" байлгана.
// Хэрэглэгчийн өгөгдөл уншихгүй — зөвхөн public.keepalive() → now().
export async function GET() {
  try {
    const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } })
    const { data, error } = await db.rpc('keepalive')
    if (error) throw error
    return Response.json({ ok: true, at: data }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (e) {
    console.error('[keepalive]', e)
    return Response.json({ ok: false }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
