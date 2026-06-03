'use client'

import { useRef } from 'react'
import React from 'react'

// Inline lightweight fallback for HotelSuiteRoom to avoid module resolution errors.
// Keeps the same API (idPrefix, variant) expected by this scene.
const HotelSuiteRoom: React.FC<{ idPrefix?: string; variant?: string }> = ({ idPrefix = 'room', variant = 'default' }) => {
  return (
    <div id={`${idPrefix}-hotel-suite-room`} data-variant={variant} style={{ width: '100%', height: '100%' }} />
  )
}

export default function RoomEntry() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={sectionRef} id="scene-room-entry" className="scene" style={{ background: '#08080f' }}>
      {/* Suite interior — revealed as door opens */}
      <div id="room-bg" className="absolute inset-0" style={{ opacity: 0 }}>
        <HotelSuiteRoom idPrefix="room" variant="doorway" />
      </div>

      {/* Hallway */}
      <div id="hallway-bg" className="absolute inset-0">
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg,#06060c 0%,#0a0a12 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '42%',
            background: 'linear-gradient(180deg,transparent,rgba(153,107,31,0.05))',
            borderTop: '1px solid rgba(153,107,31,0.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '28%',
            right: '28%',
            height: 3,
            background: 'linear-gradient(90deg,transparent,rgba(153,107,31,0.55),transparent)',
            boxShadow: '0 0 24px rgba(153,107,31,0.25)',
          }}
        />
        {[-1, 1].map((side, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '32%',
              [side === -1 ? 'left' : 'right']: '6%',
              width: 22,
              height: 48,
              background: 'rgba(153,107,31,0.12)',
              border: '1px solid rgba(153,107,31,0.28)',
              borderRadius: 2,
            }}
          />
        ))}
      </div>

      {/* Door */}
      <div
        id="room-door-container"
        className="absolute"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: 260,
          height: 400,
          zIndex: 5,
          perspective: 900,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -10,
            border: '2px solid rgba(153,107,31,0.3)',
            borderRadius: '4px 4px 0 0',
            boxShadow: '0 0 30px rgba(153,107,31,0.1)',
          }}
        />
        <div
          id="room-door"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg,#1e1a2c 0%,#161220 100%)',
            borderRadius: '2px 2px 0 0',
            transformOrigin: 'left center',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 14,
              display: 'grid',
              gridTemplateRows: '1fr 1fr',
              gap: 10,
            }}
          >
            {[0, 1].map((i) => (
              <div
                key={i}
                style={{
                  border: '1px solid rgba(153,107,31,0.12)',
                  borderRadius: 2,
                  background: 'rgba(153,107,31,0.02)',
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(153,107,31,0.08)',
              border: '1px solid rgba(153,107,31,0.35)',
              borderRadius: 4,
              padding: '8px 16px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: 9,
                letterSpacing: 3,
                color: 'rgba(153,107,31,0.5)',
                textTransform: 'uppercase',
              }}
            >
              Suite
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 300,
                color: '#B8860B',
                letterSpacing: 4,
              }}
            >
              2401
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'rgba(153,107,31,0.7)',
                boxShadow: '0 0 10px rgba(153,107,31,0.4)',
                marginBottom: 4,
              }}
            />
            <div
              style={{
                width: 6,
                height: 30,
                background: 'linear-gradient(180deg,rgba(153,107,31,0.7),rgba(153,107,31,0.4))',
                borderRadius: 3,
                marginLeft: 1,
              }}
            />
          </div>
          <div
            id="keycard-reader"
            style={{
              position: 'absolute',
              right: 14,
              top: '28%',
              width: 28,
              height: 40,
              background: '#0a0a15',
              border: '1px solid rgba(153,107,31,0.3)',
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              id="reader-light"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#ef4444',
                boxShadow: '0 0 8px #ef4444',
              }}
            />
          </div>
        </div>
      </div>

      <div
        id="access-granted"
        className="absolute glass-card"
        style={{
          bottom: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '14px 28px',
          opacity: 0,
          whiteSpace: 'nowrap',
          zIndex: 6,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 10px #4ade80',
            }}
          />
          <span
            style={{
              fontSize: 11,
              letterSpacing: 3,
              color: '#3a3020',
              textTransform: 'uppercase',
            }}
          >
            Access Granted — Suite 2401
          </span>
        </div>
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          bottom: '6%',
          fontSize: 10,
          letterSpacing: 4,
          color: 'rgba(153,107,31,0.35)',
          textTransform: 'uppercase',
          zIndex: 4,
        }}
      >
        Tap keycard · Scroll to enter
      </div>
    </section>
  )
}
