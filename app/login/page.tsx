'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('ana@xidhu.mx')
  const [password, setPassword] = useState('••••••••')

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => router.push('/dashboard'), 800)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#1A1A2E',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '3rem',
              fontWeight: 700,
              color: '#2DC4C4',
              letterSpacing: '3px',
              margin: 0,
            }}
          >
            Xidhu
          </h1>
          <p
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: '0.75rem',
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginTop: 6,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Travel · CRM
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: 'white',
            borderRadius: 20,
            padding: 36,
            boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.4rem',
              color: '#1A1A2E',
              marginBottom: 8,
              marginTop: 0,
            }}
          >
            Bienvenida
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: 28, marginTop: 0 }}>
            Ingresa a tu cuenta para continuar.
          </p>

          <div style={{ marginBottom: 18 }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.7rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: '#2DC4C4',
                marginBottom: 6,
              }}
            >
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1.5px solid #e5e7eb',
                borderRadius: 10,
                fontSize: '0.95rem',
                outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
                color: '#1A1A2E',
                transition: 'border-color 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#2DC4C4')}
              onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
            />
          </div>

          <div style={{ marginBottom: 28 }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.7rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: '#2DC4C4',
                marginBottom: 6,
              }}
            >
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1.5px solid #e5e7eb',
                borderRadius: 10,
                fontSize: '0.95rem',
                outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
                color: '#1A1A2E',
                transition: 'border-color 0.15s',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#2DC4C4')}
              onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: '100%',
              padding: '13px',
              background: loading ? '#a8e6e6' : '#2DC4C4',
              color: 'white',
              border: 'none',
              borderRadius: 9999,
              fontSize: '1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              transition: 'background 0.2s, transform 0.1s',
              transform: loading ? 'none' : undefined,
              letterSpacing: '0.5px',
            }}
          >
            {loading ? 'Ingresando...' : 'Entrar →'}
          </button>
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', marginTop: 24 }}>
          Solo acceso por invitación · Xidhu Travel
        </p>
      </div>
    </div>
  )
}
