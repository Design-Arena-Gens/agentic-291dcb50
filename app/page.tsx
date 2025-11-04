'use client'

import { useState } from 'react'

export default function Home() {
  const [clicked, setClicked] = useState(false)

  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
    }}>
      <div style={{
        textAlign: 'center',
        color: 'white',
        animation: 'fadeIn 1s ease-in',
      }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 8vw, 4rem)',
          marginBottom: '1rem',
          fontWeight: 700,
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
        }}>
          Hi there! 👋
        </h1>
        <p style={{
          fontSize: 'clamp(1rem, 3vw, 1.5rem)',
          marginBottom: '2rem',
          opacity: 0.9,
        }}>
          Welcome to your new app
        </p>
        <button
          onClick={() => setClicked(!clicked)}
          style={{
            padding: '12px 32px',
            fontSize: '1.1rem',
            fontWeight: 600,
            color: clicked ? '#667eea' : 'white',
            background: clicked ? 'white' : 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          {clicked ? '✨ Amazing!' : 'Click me'}
        </button>
      </div>
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  )
}
