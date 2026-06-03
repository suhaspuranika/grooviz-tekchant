'use client'

import { useRef } from 'react'

export default function Reception() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      id="scene-reception"
      className="scene"
      style={{ background: 'linear-gradient(180deg, #06060f 0%, #0a0a1a 100%)' }}
    >
      {/* Ambient ceiling light */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2"
        style={{
          width: '600px',
          height: '300px',
          background: 'radial-gradient(ellipse at center top, rgba(201,168,76,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Marble floor reflection */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: '40%',
          background: 'linear-gradient(180deg, transparent 0%, rgba(201,168,76,0.03) 100%)',
        }}
      />

      {/* Reception desk */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ width: '100%', maxWidth: '900px' }}>
        {/* Desk surface */}
        <div
          style={{
            height: '120px',
            background: 'linear-gradient(180deg, #1a1428 0%, #120f1e 100%)',
            borderTop: '2px solid rgba(201,168,76,0.4)',
            borderLeft: '1px solid rgba(201,168,76,0.1)',
            borderRight: '1px solid rgba(201,168,76,0.1)',
            position: 'relative',
            boxShadow: '0 -20px 60px rgba(201,168,76,0.08)',
          }}
        >
          {/* Desk items */}
          <div className="absolute top-4 left-12 flex gap-6 items-end">
            {/* Computer monitor */}
            <div>
              <div
                style={{
                  width: '80px',
                  height: '55px',
                  background: '#0a0a15',
                  border: '1px solid rgba(201,168,76,0.3)',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(100,150,255,0.2)',
                }}
              >
                <div style={{ fontSize: '8px', color: 'rgba(100,200,255,0.8)', textAlign: 'center', lineHeight: 1.4 }}>
                  <div style={{ color: 'rgba(201,168,76,0.8)', marginBottom: '2px' }}>GROOVIZ</div>
                  <div>PMS v4.2</div>
                  <div style={{ color: 'rgba(100,255,150,0.8)' }}>● LIVE</div>
                </div>
              </div>
              <div style={{ width: '4px', height: '8px', background: 'rgba(201,168,76,0.3)', margin: '0 auto' }} />
            </div>
            {/* Bell */}
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50% 50% 0 0',
                background: 'linear-gradient(180deg, rgba(201,168,76,0.6), rgba(201,168,76,0.3))',
                boxShadow: '0 0 10px rgba(201,168,76,0.3)',
              }}
            />
          </div>

          {/* Grooviz logo on desk */}
          <div
            className="absolute top-4 right-12"
            style={{
              fontSize: '10px',
              letterSpacing: '4px',
              color: 'rgba(201,168,76,0.5)',
              textTransform: 'uppercase',
            }}
          >
            GROOVIZ
          </div>
        </div>
      </div>

      {/* Receptionist figure */}
      <div
        id="receptionist"
        className="absolute"
        style={{ bottom: '120px', left: '50%', transform: 'translateX(-50%)' }}
      >
        {/* Body */}
        <div className="flex flex-col items-center">
          {/* Head */}
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'linear-gradient(180deg, #d4a574 0%, #c49060 100%)',
              marginBottom: '4px',
              position: 'relative',
            }}
          >
            {/* Hair */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '18px',
                background: '#2a1a0a',
                borderRadius: '50% 50% 0 0',
              }}
            />
            {/* Eyes */}
            <div className="absolute flex gap-2" style={{ top: '20px', left: '10px' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#1a0a00' }} />
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#1a0a00' }} />
            </div>
            {/* Smile */}
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                left: '12px',
                width: '20px',
                height: '8px',
                borderBottom: '2px solid #8a4a20',
                borderRadius: '0 0 10px 10px',
              }}
            />
          </div>

          {/* Uniform */}
          <div
            style={{
              width: '60px',
              height: '80px',
              background: 'linear-gradient(180deg, #1a1428 0%, #120f1e 100%)',
              borderRadius: '4px 4px 0 0',
              border: '1px solid rgba(201,168,76,0.3)',
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: '8px',
            }}
          >
            {/* Tie/badge */}
            <div
              style={{
                width: '12px',
                height: '20px',
                background: 'rgba(201,168,76,0.6)',
                borderRadius: '2px',
              }}
            />
          </div>
        </div>
      </div>

      {/* Welcome message card */}
      <div
        id="welcome-card"
        className="absolute glass-card"
        style={{
          top: '50%',
          right: '8%',
          transform: 'translateY(-50%)',
          padding: '32px 40px',
          maxWidth: '380px',
          width: '90%',
        }}
      >
        <div
          style={{
            fontSize: '10px',
            letterSpacing: '4px',
            color: 'rgba(201,168,76,0.6)',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Check-in
        </div>
        <div
          id="welcome-text-1"
          style={{
            fontSize: 'clamp(20px, 3vw, 28px)',
            fontWeight: '300',
            color: '#f0ede8',
            lineHeight: 1.4,
            marginBottom: '8px',
          }}
        >
          Welcome,
        </div>
        <div
          id="welcome-text-2"
          style={{
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: '600',
            color: '#e8c97a',
            lineHeight: 1.2,
            marginBottom: '20px',
            textShadow: '0 0 20px rgba(201,168,76,0.4)',
          }}
        >
          Mr. Suhas
        </div>
        <div className="neon-line" style={{ marginBottom: '20px' }} />
        <div
          id="welcome-text-3"
          style={{
            fontSize: '14px',
            color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.7,
          }}
        >
          Your luxury experience begins now.
          <br />
          <span style={{ color: 'rgba(201,168,76,0.6)' }}>Suite 2401</span> is ready for you.
        </div>

        {/* Status indicators */}
        <div className="flex gap-4 mt-6">
          {['Room Ready', 'Concierge', 'Spa'].map((item, i) => (
            <div key={i} className="flex items-center gap-1">
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: i === 0 ? '#4ade80' : 'rgba(201,168,76,0.6)',
                  boxShadow: i === 0 ? '0 0 8px #4ade80' : '0 0 8px rgba(201,168,76,0.4)',
                }}
              />
              <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Left side — hotel info */}
      <div
        id="hotel-info"
        className="absolute"
        style={{ top: '50%', left: '6%', transform: 'translateY(-50%)' }}
      >
        <div style={{ fontSize: '10px', letterSpacing: '4px', color: 'rgba(201,168,76,0.4)', textTransform: 'uppercase', marginBottom: '24px' }}>
          Grooviz Hotel
        </div>
        {[
          { icon: '◈', label: 'Floor 24', sub: 'Penthouse Suite' },
          { icon: '◉', label: 'Check-in', sub: 'May 25, 2026' },
          { icon: '◎', label: 'Check-out', sub: 'May 28, 2026' },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-3 mb-5">
            <div style={{ color: 'rgba(201,168,76,0.6)', fontSize: '16px', marginTop: '2px' }}>{item.icon}</div>
            <div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: '500' }}>{item.label}</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Scene label */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2"
        style={{ fontSize: '10px', letterSpacing: '6px', color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase' }}
      >
        Reception
      </div>
    </section>
  )
}
