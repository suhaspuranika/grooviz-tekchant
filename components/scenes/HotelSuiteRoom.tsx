'use client'

interface HotelSuiteRoomProps {
  idPrefix?: string
  variant?: 'doorway' | 'full'
}

export default function HotelSuiteRoom({ idPrefix = '', variant = 'full' }: HotelSuiteRoomProps) {
  return (
    <div
      id={`${idPrefix}-suite-room`}
      style={{
        position: 'absolute',
        inset: 0,
        background: '#0a0812',
        perspective: '1200px',
        perspectiveOrigin: '50% 45%',
        overflow: 'hidden',
      }}
    >
      {/* ── 3D Room Container ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transform: 'translateZ(0)',
        }}
      >
        {/* ── Back Wall ── */}
        <div
          style={{
            position: 'absolute',
            top: '8%',
            left: '10%',
            right: '10%',
            bottom: '20%',
            background: 'linear-gradient(180deg, #1a1428 0%, #16112a 40%, #120e22 100%)',
            transform: 'translateZ(-80px)',
            borderRadius: '2px',
            boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4)',
          }}
        >
          {/* Wallpaper texture — subtle vertical stripes */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.04,
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(201,168,76,0.5) 24px, rgba(201,168,76,0.5) 25px)',
            }}
          />
          {/* Crown molding */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '6px',
              background: 'linear-gradient(180deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))',
              borderBottom: '1px solid rgba(201,168,76,0.1)',
            }}
          />
        </div>

        {/* ── Left Wall (perspective) ── */}
        <div
          style={{
            position: 'absolute',
            top: '5%',
            left: 0,
            width: '12%',
            bottom: '15%',
            background: 'linear-gradient(90deg, #0e0a1a 0%, #16112a 100%)',
            transform: 'rotateY(25deg)',
            transformOrigin: 'right center',
            boxShadow: 'inset -20px 0 40px rgba(0,0,0,0.3)',
          }}
        />

        {/* ── Right Wall (perspective) ── */}
        <div
          style={{
            position: 'absolute',
            top: '5%',
            right: 0,
            width: '12%',
            bottom: '15%',
            background: 'linear-gradient(270deg, #0e0a1a 0%, #16112a 100%)',
            transform: 'rotateY(-25deg)',
            transformOrigin: 'left center',
            boxShadow: 'inset 20px 0 40px rgba(0,0,0,0.3)',
          }}
        />

        {/* ── Ceiling ── */}
        <div
          id={`${idPrefix}-ceiling-strip`}
          style={{
            position: 'absolute',
            top: 0,
            left: '8%',
            right: '8%',
            height: '10%',
            background: 'linear-gradient(180deg, #0a0812 0%, #12101e 100%)',
            transform: 'rotateX(8deg)',
            transformOrigin: 'bottom center',
          }}
        >
          {/* Ceiling light strip */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '30%',
              right: '30%',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)',
              boxShadow: '0 0 12px rgba(201,168,76,0.15)',
              opacity: 0,
            }}
          />
        </div>

        {/* ── Floor ── */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: '5%',
            right: '5%',
            height: '22%',
            background: 'linear-gradient(180deg, #1a1428 0%, #0f0c18 100%)',
            transform: 'rotateX(-12deg)',
            transformOrigin: 'top center',
          }}
        >
          {/* Carpet pattern */}
          <div
            style={{
              position: 'absolute',
              inset: '10%',
              border: '1px solid rgba(201,168,76,0.08)',
              borderRadius: '4px',
              background: 'rgba(201,168,76,0.02)',
            }}
          />
        </div>

        {/* ── Window (right side of back wall) ── */}
        <div
          style={{
            position: 'absolute',
            top: '12%',
            right: '14%',
            width: '22%',
            height: '35%',
            background: 'linear-gradient(180deg, rgba(30,40,80,0.4) 0%, rgba(20,30,60,0.3) 100%)',
            border: '2px solid rgba(201,168,76,0.12)',
            borderRadius: '2px',
            boxShadow: 'inset 0 0 30px rgba(60,100,180,0.08)',
            overflow: 'hidden',
          }}
        >
          {/* Night sky through window */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 50% 30%, rgba(40,60,120,0.3), transparent 70%)',
            }}
          />
          {/* City lights */}
          {[
            { l: '15%', b: '20%' },
            { l: '30%', b: '25%' },
            { l: '50%', b: '18%' },
            { l: '65%', b: '22%' },
            { l: '80%', b: '28%' },
            { l: '25%', b: '35%' },
            { l: '70%', b: '32%' },
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: pos.l,
                bottom: pos.b,
                width: '2px',
                height: '2px',
                borderRadius: '50%',
                background: i % 2 === 0 ? 'rgba(255,200,100,0.6)' : 'rgba(100,180,255,0.4)',
                boxShadow: `0 0 4px ${i % 2 === 0 ? 'rgba(255,200,100,0.3)' : 'rgba(100,180,255,0.2)'}`,
              }}
            />
          ))}
          {/* Curtains */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '15%',
              height: '100%',
              background: 'linear-gradient(90deg, rgba(60,40,80,0.8), transparent)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '15%',
              height: '100%',
              background: 'linear-gradient(270deg, rgba(60,40,80,0.8), transparent)',
            }}
          />
        </div>

        {/* ── Bed (center-left of room) ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '18%',
            left: '12%',
            width: '45%',
            height: '32%',
          }}
        >
          {/* Headboard */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '5%',
              right: '5%',
              height: '45%',
              background: 'linear-gradient(180deg, #2a1f3a 0%, #1e1630 100%)',
              borderRadius: '4px 4px 0 0',
              border: '1px solid rgba(201,168,76,0.12)',
              boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
            }}
          >
            {/* Tufted pattern */}
            <div
              style={{
                position: 'absolute',
                inset: '15%',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gridTemplateRows: 'repeat(2, 1fr)',
                gap: '4px',
              }}
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: '2px',
                    background: 'rgba(201,168,76,0.04)',
                    border: '1px solid rgba(201,168,76,0.06)',
                  }}
                />
              ))}
            </div>
          </div>
          {/* Mattress */}
          <div
            style={{
              position: 'absolute',
              bottom: '10%',
              left: '3%',
              right: '3%',
              height: '45%',
              background: 'linear-gradient(180deg, #f5f0e8 0%, #e8e2d8 100%)',
              borderRadius: '3px',
              border: '1px solid rgba(201,168,76,0.1)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            }}
          >
            {/* Pillows */}
            <div style={{ position: 'absolute', top: '8%', left: '8%', width: '35%', height: '40%', background: '#fff', borderRadius: '4px', opacity: 0.9, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }} />
            <div style={{ position: 'absolute', top: '8%', right: '8%', width: '35%', height: '40%', background: '#fff', borderRadius: '4px', opacity: 0.9, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }} />
            {/* Duvet fold */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', background: 'linear-gradient(180deg, rgba(201,168,76,0.08), rgba(201,168,76,0.04))', borderRadius: '0 0 3px 3px' }} />
          </div>
          {/* Bed frame base */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '1%',
              right: '1%',
              height: '12%',
              background: '#1a1428',
              borderRadius: '0 0 3px 3px',
              border: '1px solid rgba(201,168,76,0.08)',
            }}
          />
        </div>

        {/* ── Bedside Table Left ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '22%',
            left: '8%',
            width: '6%',
            height: '14%',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: '#1e1630', borderRadius: '2px', border: '1px solid rgba(201,168,76,0.1)' }} />
          {/* Lamp */}
          <div id={`${idPrefix}-lamp-shade-left`} style={{ position: 'absolute', top: '-40%', left: '50%', transform: 'translateX(-50%)', width: '24px', height: '30px', borderRadius: '50% 50% 40% 40%', background: 'rgba(201,168,76,0)', boxShadow: 'none' }} />
          <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '3px', height: '20%', background: 'rgba(201,168,76,0.3)', borderRadius: '2px' }} />
        </div>

        {/* ── Bedside Table Right ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '22%',
            left: '55%',
            width: '6%',
            height: '14%',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: '#1e1630', borderRadius: '2px', border: '1px solid rgba(201,168,76,0.1)' }} />
          {/* Lamp */}
          <div id={`${idPrefix}-lamp-shade-right`} style={{ position: 'absolute', top: '-40%', left: '50%', transform: 'translateX(-50%)', width: '24px', height: '30px', borderRadius: '50% 50% 40% 40%', background: 'rgba(201,168,76,0)', boxShadow: 'none' }} />
          <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '3px', height: '20%', background: 'rgba(201,168,76,0.3)', borderRadius: '2px' }} />
        </div>

        {/* ── TV Console (on back wall, right-center) ── */}
        <div
          style={{
            position: 'absolute',
            top: '52%',
            right: '14%',
            width: '28%',
            height: '8%',
            background: 'linear-gradient(180deg, #2a2038 0%, #1e1630 100%)',
            borderRadius: '3px',
            border: '1px solid rgba(201,168,76,0.1)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {/* Decorative items on console */}
          <div style={{ position: 'absolute', top: '-8px', left: '10%', width: '12px', height: '8px', background: 'rgba(201,168,76,0.15)', borderRadius: '2px' }} />
          <div style={{ position: 'absolute', top: '-12px', right: '15%', width: '8px', height: '12px', background: 'rgba(100,180,100,0.2)', borderRadius: '50% 50% 0 0' }} />
        </div>

        {/* ── Minibar / Desk area (far right) ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '14%',
            height: '25%',
            background: 'linear-gradient(180deg, #1e1630 0%, #16112a 100%)',
            borderRadius: '2px',
            border: '1px solid rgba(201,168,76,0.08)',
          }}
        >
          {/* Mirror above desk */}
          <div
            style={{
              position: 'absolute',
              top: '-30%',
              left: '10%',
              right: '10%',
              height: '25%',
              background: 'linear-gradient(180deg, rgba(40,50,80,0.3), rgba(30,40,60,0.2))',
              border: '1px solid rgba(201,168,76,0.1)',
              borderRadius: '2px',
            }}
          />
        </div>

        {/* ── Armchair (bottom right) ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '16%',
            right: '22%',
            width: '10%',
            height: '16%',
          }}
        >
          {/* Chair back */}
          <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '60%', background: '#2a1f3a', borderRadius: '4px 4px 0 0', border: '1px solid rgba(201,168,76,0.08)' }} />
          {/* Seat cushion */}
          <div style={{ position: 'absolute', bottom: '15%', left: 0, right: 0, height: '35%', background: '#2a1f3a', borderRadius: '3px', border: '1px solid rgba(201,168,76,0.08)' }} />
          {/* Legs */}
          <div style={{ position: 'absolute', bottom: 0, left: '15%', width: '3px', height: '15%', background: 'rgba(201,168,76,0.2)' }} />
          <div style={{ position: 'absolute', bottom: 0, right: '15%', width: '3px', height: '15%', background: 'rgba(201,168,76,0.2)' }} />
        </div>

        {/* ── Room ambient light (controlled by scroll) ── */}
        <div
          id={`${idPrefix}-room-ambient`}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 30%, rgba(201,168,76,0) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ── Door frame (doorway variant) ── */}
      {variant === 'doorway' && (
        <div
          id={`${idPrefix}-room-door`}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transformOrigin: 'left center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, #1a1428 0%, #0f0f1a 100%)',
              border: '1px solid rgba(201,168,76,0.3)',
            }}
          />
        </div>
      )}

      {/* ── Reader light indicator ── */}
      <div
        id={`${idPrefix}-reader-light`}
        style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: '#ef4444',
          boxShadow: '0 0 8px #ef4444',
          zIndex: 2,
        }}
      />

      {/* ── Access granted text ── */}
      <div
        id={`${idPrefix}-access-granted`}
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0,
          textAlign: 'center',
          zIndex: 5,
        }}
      >
        <div style={{ fontSize: '12px', letterSpacing: '3px', color: '#4ade80', textTransform: 'uppercase' }}>
          ACCESS GRANTED
        </div>
        <div style={{ fontSize: '10px', letterSpacing: '2px', color: 'rgba(201,168,76,0.5)', marginTop: '4px' }}>
          Welcome to your suite
        </div>
      </div>
    </div>
  )
}
