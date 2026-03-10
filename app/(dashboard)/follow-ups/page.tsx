'use client'

import { useState } from 'react'
import { NOTIFICATIONS, QUOTES, formatCurrency, formatDate, getClientById } from '@/lib/mock-data'

type FollowUp = {
  id: string
  quote_id: string
  client_id: string
  message: string
  days_overdue: number
  follow_up_date: string
  dismissed: boolean
  postponed: boolean
}

const initial: FollowUp[] = NOTIFICATIONS.map((n) => {
  const quote = QUOTES.find((q) => q.id === n.quote_id)
  return {
    ...n,
    follow_up_date: quote?.follow_up_date ?? n.created_at,
    dismissed: false,
    postponed: false,
  }
}).sort((a, b) => b.days_overdue - a.days_overdue)

export default function FollowUpsPage() {
  const [items, setItems] = useState<FollowUp[]>(initial)

  const dismiss = (id: string) =>
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, dismissed: true } : i))

  const postpone = (id: string) =>
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, postponed: true, days_overdue: Math.max(0, i.days_overdue - 1), follow_up_date: 'mañana' }
          : i
      )
    )

  const markLost = (id: string) => dismiss(id)

  const visible = items.filter((i) => !i.dismissed)
  const done = items.filter((i) => i.dismissed).length

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <p className="label-ui" style={{ marginBottom: 4 }}>Acciones requeridas</p>
        <h1 style={{ margin: 0, fontSize: '1.75rem' }}>Seguimientos</h1>
        <p style={{ color: '#9ca3af', marginTop: 4, marginBottom: 0, fontSize: '0.875rem' }}>
          Clientes que necesitan contacto hoy o con fecha vencida.
        </p>
      </div>

      {/* Progress */}
      <div className="xidhu-card" style={{ marginBottom: 24, padding: '16px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1A1A2E' }}>
            {done} de {items.length} completados hoy
          </span>
          <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>{visible.length} pendientes</span>
        </div>
        <div style={{ height: 8, borderRadius: 9999, background: '#f3f4f6', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${(done / items.length) * 100}%`,
              background: '#2DC4C4',
              borderRadius: 9999,
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="xidhu-card" style={{ textAlign: 'center', padding: '60px 40px' }}>
          <p style={{ fontSize: '3rem', marginBottom: 12 }}>🎉</p>
          <h2 style={{ color: '#1A1A2E', marginBottom: 8 }}>¡Excelente trabajo!</h2>
          <p style={{ color: '#9ca3af', margin: 0 }}>Todos los seguimientos del día están completados.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {visible.map((item) => {
            const client = getClientById(item.client_id)
            const quote = QUOTES.find((q) => q.id === item.quote_id)
            const isOverdue = item.days_overdue > 0

            return (
              <div
                key={item.id}
                className="xidhu-card"
                style={{
                  borderLeft: `4px solid ${isOverdue ? '#E63329' : '#F5C12E'}`,
                  padding: '20px 24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                  {/* Avatar */}
                  <div
                    style={{
                      width: 50, height: 50, borderRadius: 9999, flexShrink: 0,
                      background: isOverdue ? '#FDEEEE' : '#FEF9E7',
                      color: isOverdue ? '#E63329' : '#d4a017',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '1.1rem',
                    }}
                  >
                    {client?.full_name.charAt(0) ?? '?'}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                      <h3 style={{ margin: 0, fontSize: '1rem', color: '#1A1A2E' }}>{client?.full_name}</h3>
                      {isOverdue ? (
                        <span className="badge-perdida">
                          {item.days_overdue}d vencido
                        </span>
                      ) : (
                        <span className="badge-pendiente">hoy</span>
                      )}
                      {item.postponed && (
                        <span style={{ fontSize: '0.72rem', color: '#9ca3af', fontStyle: 'italic' }}>pospuesto 1 día</span>
                      )}
                    </div>
                    <p style={{ margin: '2px 0', fontSize: '0.875rem', color: '#4A4A5A' }}>
                      ✈️ <strong>{quote?.destination}</strong> · {quote?.num_passengers} pax · {formatCurrency(quote?.amount ?? 0)}
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: '#9ca3af' }}>
                      📅 Follow-up: {item.follow_up_date === 'mañana' ? 'mañana' : formatDate(item.follow_up_date)}
                      &nbsp;·&nbsp; Cotizado el {formatDate(quote?.created_at ?? '')}
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: '#9ca3af' }}>
                      📞 {client?.phone} &nbsp;·&nbsp; Fuente: {client?.source}
                    </p>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignSelf: 'center' }}>
                    <button
                      onClick={() => dismiss(item.id)}
                      style={{
                        background: '#EAF7E4', color: '#3a8a27',
                        border: '1.5px solid #5DB544', borderRadius: 9999,
                        padding: '8px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ✓ Ya lo contacté
                    </button>
                    <button
                      onClick={() => postpone(item.id)}
                      disabled={item.postponed}
                      style={{
                        background: '#FEF9E7', color: '#d4a017',
                        border: '1.5px solid #F5C12E', borderRadius: 9999,
                        padding: '8px 16px', fontSize: '0.82rem', fontWeight: 600,
                        cursor: item.postponed ? 'not-allowed' : 'pointer',
                        opacity: item.postponed ? 0.6 : 1,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      +1 día
                    </button>
                    <button
                      onClick={() => markLost(item.id)}
                      style={{
                        background: '#FDEEEE', color: '#c0221a',
                        border: '1.5px solid #E63329', borderRadius: 9999,
                        padding: '8px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ✗ Perdida
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
