'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

// Хадгалсан тооцоонуудын жагсаалт: нээх, устгах
const C = { ink: '#1a1f36', mute: '#475569', line: '#e2e8f0', lineStrong: '#cbd5e1', brand: '#4f46e5', brandBg: '#eef2ff', soft: '#f8f9fb', good: '#15803d', bad: '#b91c1c' }

const S = {
  page: { minHeight: '100vh', background: '#f4f5f7', fontFamily: 'var(--app-font)', color: C.ink },
  header: { background: 'white', borderBottom: `1px solid ${C.line}`, padding: '10px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' },
  body: { maxWidth: 960, margin: '0 auto', padding: '20px 24px 40px', boxSizing: 'border-box' },
  h1: { margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-.3px' },
  lead: { margin: '4px 0 16px', fontSize: 14, color: C.mute },
  btn: { fontFamily: 'inherit', fontSize: 13, fontWeight: 600, minHeight: 40, padding: '0 14px', borderRadius: 10, border: `1px solid ${C.line}`, background: 'white', color: C.ink, cursor: 'pointer' },
  primary: { fontFamily: 'inherit', fontSize: 13, fontWeight: 700, minHeight: 40, padding: '0 14px', borderRadius: 10, border: 'none', background: C.brand, color: 'white', cursor: 'pointer' },
  danger: { fontFamily: 'inherit', fontSize: 13, fontWeight: 700, minHeight: 40, padding: '0 14px', borderRadius: 10, border: '1px solid #fecaca', background: '#fef2f2', color: C.bad, cursor: 'pointer' },
  list: { background: 'white', border: `1px solid ${C.line}`, borderRadius: 14, overflow: 'hidden' },
  row: { display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', borderTop: `1px solid ${C.line}`, flexWrap: 'wrap' },
  name: { fontSize: 15, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  sub: { fontSize: 13, color: C.mute, marginTop: 2 },
  price: { fontSize: 16, fontWeight: 700, color: C.good, textAlign: 'right' },
  empty: { background: 'white', border: `1px dashed ${C.lineStrong}`, borderRadius: 14, padding: '36px 20px', textAlign: 'center', color: C.mute, fontSize: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 },
  err: { background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: C.bad, marginBottom: 12 },
}

const fmt = n => '₮' + Math.round(n || 0).toLocaleString()
const date = d => new Date(d).toLocaleDateString('mn-MN', { year: 'numeric', month: '2-digit', day: '2-digit' })

export default function History() {
  const router = useRouter()
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [confirmId, setConfirmId] = useState(null)
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/'); return }
      const { data, error } = await supabase
        .from('calculations')
        .select('id, name, product, paper_size, qty, total, client, inputs, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(200)
      if (error) { setError('Жагсаалтыг уншиж чадсангүй. Хуудсаа дахин ачааллана уу.'); console.error(error); setRows([]); return }
      setRows(data || [])
    }
    load()
  }, [router])

  async function remove(id) {
    setBusyId(id); setError('')
    const supabase = createClient()
    const { error } = await supabase.from('calculations').delete().eq('id', id)
    setBusyId(null); setConfirmId(null)
    if (error) { setError('Устгаж чадсангүй. Дахин оролдоно уу.'); console.error(error); return }
    setRows(r => r.filter(x => x.id !== id))
  }

  return (
    <div style={S.page}>
      <header style={S.header}>
        <button style={S.btn} onClick={() => router.push('/dashboard')}>← Тооцоолуур</button>
        <span style={{ fontSize: 14, fontWeight: 700 }}>PrintCalc Pro</span>
      </header>

      <div style={S.body}>
        <h1 style={S.h1}>Хадгалсан тооцоо</h1>
        <p style={S.lead}>Нээгээд засах, дахин үнийн санал гаргах боломжтой.</p>

        {error && <div role="alert" style={S.err}>{error}</div>}

        {rows === null ? (
          <div style={S.empty}>Ачааллаж байна…</div>
        ) : rows.length === 0 ? (
          <div style={S.empty}>
            <span>Одоогоор хадгалсан тооцоо алга.</span>
            <span>Тооцоолуур дээр «Тооцоог хадгалах» дарвал энд гарна.</span>
            <button style={S.primary} onClick={() => router.push('/dashboard')}>Тооцоо хийх</button>
          </div>
        ) : (
          <div style={S.list}>
            {rows.map((r, i) => (
              <div key={r.id} style={{ ...S.row, borderTop: i ? S.row.borderTop : 'none' }}>
                <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                  <div style={S.name}>{r.name || 'Нэргүй тооцоо'}</div>
                  <div style={S.sub}>
                    {[r.product, r.qty != null && `${Number(r.qty).toLocaleString()} ш`, r.paper_size, date(r.created_at)].filter(Boolean).join(' · ')}
                  </div>
                </div>
                <div style={{ flex: '0 0 auto' }}>
                  <div style={S.price}>{r.client ? fmt(r.client) : fmt(r.total)}</div>
                  <div style={{ ...S.sub, textAlign: 'right' }}>{r.client ? 'үйлчлүүлэгчийн үнэ' : 'өртөг'}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, flex: '0 0 auto' }}>
                  {confirmId === r.id ? (
                    <>
                      <button style={S.danger} disabled={busyId === r.id} onClick={() => remove(r.id)}>{busyId === r.id ? 'Устгаж байна…' : 'Тийм, устгах'}</button>
                      <button style={S.btn} onClick={() => setConfirmId(null)}>Болих</button>
                    </>
                  ) : (
                    <>
                      {r.inputs
                        ? <button style={S.primary} onClick={() => router.push(`/dashboard?calc=${r.id}`)}>Нээх</button>
                        : <span style={{ ...S.sub, alignSelf: 'center' }}>Хуучин тооцоо, нээгдэхгүй</span>}
                      <button style={S.btn} aria-label={`${r.name || 'Тооцоо'} устгах`} onClick={() => setConfirmId(r.id)}>Устгах</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
