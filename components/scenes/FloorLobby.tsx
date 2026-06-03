'use client'

import { useEffect, useRef, useState } from 'react'

type DoorId = 'suite' | 'kitchen' | 'service'

interface Door {
  id: DoorId
  number: string
  label: string
  sublabel: string
  icon: string
  accentColor: string
  glowColor: string
  x: string
  side: 'left' | 'center' | 'right'
  comingSoonTitle?: string
  comingSoonSub?: string
}

const DOORS: Door[] = [
  {
    id: 'kitchen',
    number: '2402',
    label: 'Kitchen Ops',
    sublabel: "Chef's Private Culinary Experience",
    icon: '◉',
    accentColor: '#a8d8a8',
    glowColor: 'rgba(100,200,120,0.45)',
    x: '20%',
    side: 'left',
  },
  {
    id: 'suite',
    number: '2401',
    label: 'Suite',
    sublabel: 'Penthouse · Floor 24',
    icon: '◈',
    accentColor: '#B8860B',
    glowColor: 'rgba(153,107,31,0.5)',
    x: '50%',
    side: 'center',
  },
  {
    id: 'service',
    number: '2403',
    label: 'Room Service',
    sublabel: 'In-Room Dining',
    icon: '◎',
    accentColor: '#a8c8e8',
    glowColor: 'rgba(100,160,220,0.45)',
    x: '80%',
    side: 'right',
    comingSoonTitle: 'Room Service',
    comingSoonSub: 'In-room dining menu coming soon',
  },
]

export default function FloorLobby() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null)
  const [openingDoor, setOpeningDoor] = useState<DoorId | null>(null)
  const [showMsgFor, setShowMsgFor] = useState<DoorId | null>(null)
  const [visible, setVisible] = useState(false)

  // Fade-in when lobby becomes active
  useEffect(() => {
    // Watch the overlay wrapper for visibility changes
    const wrapper = document.getElementById('overlay-floor-lobby')
    if (!wrapper) return
    const observer = new MutationObserver(() => {
      const op = parseFloat(wrapper.style.opacity || '0')
      setVisible(op > 0.5)
    })
    observer.observe(wrapper, { attributes: true, attributeFilter: ['style'] })
    return () => observer.disconnect()
  }, [])

  const handleDoorClick = (door: Door) => {
    if (openingDoor) return

    if (door.id === 'suite') {
      // Suite entry is handled by scrolling — no click action needed
      return
    }

    if (door.id === 'kitchen') {
      setOpeningDoor(door.id)
      setTimeout(() => {
        // Pause scroll, show kitchen overlay
        window.dispatchEvent(new CustomEvent('pause-scroll'))
        const kitchen = document.getElementById('overlay-kitchen')
        if (kitchen) { kitchen.style.opacity = '1'; kitchen.style.visibility = 'visible'; kitchen.style.pointerEvents = 'auto' }
        const lobby = document.getElementById('overlay-floor-lobby')
        if (lobby) { lobby.style.opacity = '0'; lobby.style.visibility = 'hidden'; lobby.style.pointerEvents = 'none' }
        setOpeningDoor(null)
      }, 750)
      return
    }

    // Room service — coming soon
    setOpeningDoor(door.id)
    setTimeout(() => setShowMsgFor(door.id), 600)
    setTimeout(() => {
      setShowMsgFor(null)
      setOpeningDoor(null)
    }, 3200)
  }

  return (
    <section
      ref={sectionRef}
      id="scene-floor-lobby"
      className="scene"
      style={{ background: '#f0ede8', overflow: 'hidden', cursor: 'default' }}
    >
      {/* ── CORRIDOR ENVIRONMENT ─────────────────────────────────────── */}

      {/* Floor — polished marble */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '48%',
        background: 'linear-gradient(180deg, #d8d2c8 0%, #c8c2b8 100%)',
        borderTop: '1px solid rgba(153,107,31,0.12)',
      }}>
        {/* Marble veining pattern */}
        <div style={{position:'absolute',inset:0,opacity:0.06,backgroundImage:'repeating-linear-gradient(115deg,transparent,transparent 80px,rgba(100,80,50,0.3) 80px,rgba(100,80,50,0.3) 81px),repeating-linear-gradient(65deg,transparent,transparent 120px,rgba(100,80,50,0.2) 120px,rgba(100,80,50,0.2) 121px)'}}/>
        {/* Floor reflection line */}
        <div style={{position:'absolute',top:0,left:'10%',right:'10%',height:'1px',background:'linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)'}}/>
      </div>

      {/* Ceiling */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '30%',
        background: 'linear-gradient(180deg, #f8f5f0 0%, #f2efe8 100%)',
      }}>
        {/* Ceiling cove light strip */}
        <div style={{
          position: 'absolute', bottom: 0, left: '15%', right: '15%', height: '3px',
          background: 'linear-gradient(90deg, transparent, #996B1F, transparent)',
          boxShadow: '0 2px 20px rgba(153,107,31,0.2)',
        }}/>
        {/* Recessed downlights */}
        {[20, 35, 50, 65, 80].map(pos => (
          <div key={pos} style={{
            position: 'absolute', bottom: '12%', left: `${pos}%`, transform: 'translateX(-50%)',
            width: '8px', height: '8px', borderRadius: '50%',
            background: '#B8860B',
            boxShadow: '0 4px 16px rgba(153,107,31,0.3), 0 0 4px rgba(153,107,31,0.5)',
          }}/>
        ))}
        {/* Crown molding */}
        <div style={{position:'absolute',bottom:0,left:0,right:0,height:'6px',background:'linear-gradient(180deg,#e8e2d8,#ddd6cc)',borderBottom:'1px solid rgba(153,107,31,0.12)'}}/>
      </div>

      {/* Left wall */}
      <div style={{
        position: 'absolute', top: '30%', bottom: '48%', left: 0, width: '14%',
        background: 'linear-gradient(90deg, #e0dbd4 0%, #e8e4dc 100%)',
        borderRight: '1px solid rgba(153,107,31,0.1)',
      }}>
        {/* Wall sconce */}
        <div style={{ position:'absolute', top:'30%', right:'20%', width:'12px', height:'20px', borderRadius:'6px 6px 0 0', background:'#996B1F', boxShadow:'0 -4px 12px rgba(153,107,31,0.3)' }}/>
        {/* Wallpaper pattern */}
        <div style={{position:'absolute',inset:0,opacity:0.04,backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(153,107,31,0.5) 30px,rgba(153,107,31,0.5) 31px)'}}/>
      </div>

      {/* Right wall */}
      <div style={{
        position: 'absolute', top: '30%', bottom: '48%', right: 0, width: '14%',
        background: 'linear-gradient(270deg, #e0dbd4 0%, #e8e4dc 100%)',
        borderLeft: '1px solid rgba(153,107,31,0.1)',
      }}>
        {/* Wall sconce */}
        <div style={{ position:'absolute', top:'30%', left:'20%', width:'12px', height:'20px', borderRadius:'6px 6px 0 0', background:'#996B1F', boxShadow:'0 -4px 12px rgba(153,107,31,0.3)' }}/>
        <div style={{position:'absolute',inset:0,opacity:0.04,backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(153,107,31,0.5) 30px,rgba(153,107,31,0.5) 31px)'}}/>
      </div>

      {/* Back wall */}
      <div style={{
        position: 'absolute', top: '30%', bottom: '48%', left: '14%', right: '14%',
        background: 'linear-gradient(180deg, #ece8e2 0%, #e5e1da 100%)',
        borderLeft: '1px solid rgba(153,107,31,0.06)',
        borderRight: '1px solid rgba(153,107,31,0.06)',
      }}>
        {/* Wallpaper pattern on back wall */}
        <div style={{position:'absolute',inset:0,opacity:0.03,backgroundImage:`
          radial-gradient(circle at 50% 50%, rgba(153,107,31,0.4) 1px, transparent 1px)
        `,backgroundSize:'40px 40px'}}/>
        <div style={{ position:'absolute', inset:'8px', border:'1px solid rgba(153,107,31,0.06)' }}/>
        {/* Floor 24 plaque */}
        <div style={{ position:'absolute', top:'12%', left:'50%', transform:'translateX(-50%)', textAlign:'center', background:'#fff', padding:'8px 16px', borderRadius:'4px', border:'1px solid rgba(153,107,31,0.15)', boxShadow:'0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize:'7px', letterSpacing:'4px', color:'#6b5a30', textTransform:'uppercase', marginBottom:'3px' }}>Floor</div>
          <div style={{ fontSize:'28px', fontWeight:'300', color:'#996B1F', fontFamily:'monospace', lineHeight:1 }}>24</div>
        </div>
      </div>

      {/* Ambient corridor glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 42%, rgba(153,107,31,0.06) 0%, transparent 60%)',
      }}/>

      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)',
        textAlign: 'center', zIndex: 10,
        opacity: visible ? 1 : 0, transition: 'opacity 0.9s ease 0.2s',
      }}>
        <div style={{ fontSize:'10px', letterSpacing:'6px', color:'#5a4520', textTransform:'uppercase', marginBottom:'8px', fontWeight:500 }}>
          Grooviz Hotel · Floor 24
        </div>
        <div style={{ width:'50px', height:'1px', background:'linear-gradient(90deg,transparent,#996B1F,transparent)', margin:'0 auto' }}/>
      </div>

      {/* ── FOOTER HINT ────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)',
        textAlign: 'center', zIndex: 10, pointerEvents: 'none',
        opacity: visible && !openingDoor ? 1 : 0, transition: 'opacity 0.6s ease',
      }}>
        <div style={{ fontSize:'10px', letterSpacing:'4px', color:'#5a4a30', textTransform:'uppercase' }}>
          Choose your destination
        </div>
      </div>

      {/* ── DOORS ──────────────────────────────────────────────────────── */}
      {DOORS.map((door) => {
        const isHovered  = hoveredDoor === door.id
        const isOpening  = openingDoor === door.id
        const isCenter   = door.side === 'center'
        const hasMsg     = showMsgFor === door.id

        const doorW = isCenter ? 210 : 155
        const doorH = isCenter ? 370 : 285
        const bottom = isCenter ? '13%' : '17%'

        // Side doors are angled inward for perspective
        const sideAngle = door.side === 'left'
          ? 'perspective(700px) rotateY(22deg)'
          : door.side === 'right'
          ? 'perspective(700px) rotateY(-22deg)'
          : ''

        return (
          <div
            key={door.id}
            style={{
              position: 'absolute',
              left: door.x,
              bottom,
              transform: `translateX(-50%) ${sideAngle}`,
              width: doorW,
              height: doorH,
              zIndex: isCenter ? 8 : 6,
              cursor: openingDoor ? 'default' : 'pointer',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.7s ease ${isCenter ? '0.15s' : '0.35s'}`,
            }}
            onMouseEnter={() => !openingDoor && setHoveredDoor(door.id)}
            onMouseLeave={() => setHoveredDoor(null)}
            onClick={() => handleDoorClick(door)}
          >
            {/* ── Door frame / surround ── */}
            <div style={{
              position: 'absolute', inset: '-12px',
              border: `1px solid ${isHovered || isOpening ? door.accentColor : 'rgba(153,107,31,0.12)'}`,
              borderRadius: '3px 3px 0 0',
              boxShadow: isHovered || isOpening
                ? `0 0 28px ${door.glowColor}, 0 0 55px ${door.glowColor.replace(/[\d.]+\)$/, '0.12)')}`
                : 'none',
              transition: 'border-color 0.3s, box-shadow 0.3s',
              pointerEvents: 'none',
            }}/>

            {/* ── Room number plate (above door) ── */}
            <div style={{
              position: 'absolute', top: '-56px', left: '50%', transform: 'translateX(-50%)',
              background: '#f5f2ed', whiteSpace: 'nowrap', textAlign: 'center',
              border: `1px solid ${isHovered || isOpening ? door.accentColor : 'rgba(153,107,31,0.3)'}`,
              borderRadius: '4px', padding: '7px 16px',
              boxShadow: isHovered || isOpening ? `0 0 18px ${door.glowColor}` : 'none',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}>
              <div style={{ fontSize:'8px', letterSpacing:'3px', color:'rgba(80,70,50,0.6)', textTransform:'uppercase', marginBottom:'3px' }}>
                {door.icon} {door.label}
              </div>
              <div style={{
                fontSize: isCenter ? '22px' : '17px', fontWeight:'200',
                color: isHovered || isOpening ? door.accentColor : '#996B1F',
                fontFamily: 'monospace', letterSpacing:'4px',
                textShadow: isHovered || isOpening ? `0 0 14px ${door.glowColor}` : 'none',
                transition: 'color 0.3s, text-shadow 0.3s',
              }}>
                {door.number}
              </div>
            </div>

            {/* ── Door panel — swings open on click ── */}
            <div style={{
              position: 'absolute', inset: 0,
              background: isHovered
                ? 'linear-gradient(160deg, #4a4540 0%, #3a3530 100%)'
                : 'linear-gradient(160deg, #3a3530 0%, #2a2520 100%)',
              borderRadius: '2px 2px 0 0',
              overflow: 'hidden',
              transformOrigin: 'left center',
              transform: isOpening ? 'perspective(700px) rotateY(-82deg)' : 'none',
              transition: isOpening
                ? 'transform 0.75s cubic-bezier(0.22,1,0.36,1)'
                : 'background 0.3s',
              boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)',
            }}>
              {/* Top panel inset */}
              <div style={{
                position:'absolute', top:'7%', left:'9%', right:'9%', height:'36%',
                border:`1px solid ${isHovered ? door.accentColor + '33' : 'rgba(153,107,31,0.06)'}`,
                borderRadius:'2px', transition:'border-color 0.3s',
              }}/>
              {/* Bottom panel inset */}
              <div style={{
                position:'absolute', bottom:'7%', left:'9%', right:'9%', height:'36%',
                border:`1px solid ${isHovered ? door.accentColor + '33' : 'rgba(153,107,31,0.06)'}`,
                borderRadius:'2px', transition:'border-color 0.3s',
              }}/>
              {/* Horizontal grooves */}
              {[24, 50, 76].map(pct => (
                <div key={pct} style={{
                  position:'absolute', left:'7%', right:'7%', top:`${pct}%`,
                  height:'1px', background:'rgba(153,107,31,0.04)',
                }}/>
              ))}
              {/* Handle */}
              <div style={{
                position:'absolute', right:'14px', top:'50%', transform:'translateY(-50%)',
                display:'flex', flexDirection:'column', alignItems:'center', gap:'4px',
              }}>
                <div style={{
                  width:'7px', height:'7px', borderRadius:'50%',
                  background: isHovered ? door.accentColor : 'rgba(153,107,31,0.55)',
                  boxShadow: isHovered ? `0 0 10px ${door.glowColor}` : 'none',
                  transition:'background 0.3s, box-shadow 0.3s',
                }}/>
                <div style={{
                  width:'4px', height:'32px', borderRadius:'2px',
                  background: isHovered
                    ? `linear-gradient(180deg, ${door.accentColor}, rgba(153,107,31,0.25))`
                    : 'linear-gradient(180deg, rgba(153,107,31,0.5), rgba(153,107,31,0.18))',
                  transition:'background 0.3s',
                }}/>
              </div>
              {/* Vertical edge highlight */}
              <div style={{
                position:'absolute', top:0, right:0, width:'1px', height:'100%',
                background:'linear-gradient(180deg,transparent,rgba(153,107,31,0.12),transparent)',
              }}/>
            </div>

            {/* ── What's behind the door ── */}
            {/* Suite: warm room glow */}
            {door.id === 'suite' && (
              <div style={{
                position:'absolute', inset:0, zIndex:-1,
                background:'linear-gradient(180deg, #1a1020 0%, #0e0a16 100%)',
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
              }}>
                <div style={{ width:'60%', height:'1px', background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.3),transparent)', marginBottom:'12px' }}/>
                <div style={{ fontSize:'9px', letterSpacing:'4px', color:'rgba(153,107,31,0.4)', textTransform:'uppercase' }}>Enter Suite</div>
                <div style={{ width:'60%', height:'1px', background:'linear-gradient(90deg,transparent,rgba(153,107,31,0.3),transparent)', marginTop:'12px' }}/>
                {/* Warm ambient glow */}
                <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 30%, rgba(153,107,31,0.08) 0%, transparent 70%)' }}/>
              </div>
            )}

            {/* Kitchen / Service: coming-soon content behind open door */}
            {(door.id === 'kitchen' || door.id === 'service') && (
              <div style={{
                position:'absolute', inset:0, zIndex:-1,
                background: door.id === 'kitchen'
                  ? 'linear-gradient(180deg, #0a1410 0%, #060e0a 100%)'
                  : 'linear-gradient(180deg, #0a1018 0%, #060a10 100%)',
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                padding:'20px',
                opacity: hasMsg ? 1 : 0,
                transition:'opacity 0.4s ease 0.3s',
              }}>
                {/* Icon */}
                <div style={{
                  fontSize:'28px', color: door.accentColor, marginBottom:'16px',
                  textShadow:`0 0 20px ${door.glowColor}`,
                }}>
                  {door.icon}
                </div>
                {/* Coming soon badge */}
                <div style={{
                  fontSize:'8px', letterSpacing:'5px', color: door.accentColor,
                  textTransform:'uppercase', marginBottom:'10px', opacity:0.7,
                }}>
                  Coming Soon
                </div>
                {/* Title */}
                <div style={{
                  fontSize:'clamp(13px,1.8vw,18px)', fontWeight:'300',
                  color:'rgba(255,255,255,0.85)', letterSpacing:'2px',
                  textAlign:'center', marginBottom:'8px',
                }}>
                  {door.comingSoonTitle}
                </div>
                {/* Divider */}
                <div style={{ width:'40px', height:'1px', background:`linear-gradient(90deg,transparent,${door.accentColor},transparent)`, margin:'8px auto' }}/>
                {/* Subtitle */}
                <div style={{
                  fontSize:'10px', color:'rgba(255,255,255,0.35)',
                  letterSpacing:'1px', textAlign:'center', lineHeight:1.6,
                }}>
                  {door.comingSoonSub}
                </div>
              </div>
            )}

            {/* ── Sublabel below door ── */}
            <div style={{
              position:'absolute', bottom:'-30px', left:'50%', transform:'translateX(-50%)',
              whiteSpace:'nowrap', textAlign:'center',
            }}>
              <div style={{
                fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase',
                color: isHovered ? '#3a3020' : '#6b5a40',
                transition:'color 0.3s',
              }}>
                {door.sublabel}
              </div>
              {/* Live status for kitchen */}
              {door.id === 'kitchen' && (
                <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981', animation: 'pulse 2s ease-in-out infinite' }} />
                  <span style={{ fontSize: '7px', color: 'rgba(16,120,60,0.7)', letterSpacing: '1px' }}>3 Orders Active</span>
                </div>
              )}
            </div>

            {/* ── Floor glow on hover ── */}
            {isHovered && (
              <div style={{
                position:'absolute', bottom:'-55px', left:'50%', transform:'translateX(-50%)',
                width:'130%', height:'45px', pointerEvents:'none',
                background:`radial-gradient(ellipse at 50% 0%, ${door.glowColor} 0%, transparent 70%)`,
              }}/>
            )}

            {/* ── Keycard reader ── */}
            <div style={{
              position:'absolute', right:'-20px', top:'28%',
              width:'15px', height:'24px', borderRadius:'3px',
              background:'#080816',
              border:`1px solid ${isHovered || isOpening ? door.accentColor : 'rgba(153,107,31,0.18)'}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'border-color 0.3s',
            }}>
              <div style={{
                width:'5px', height:'5px', borderRadius:'50%',
                background: isOpening ? '#4ade80' : isHovered ? '#4ade80' : '#ef4444',
                boxShadow: isOpening || isHovered ? '0 0 6px #4ade80' : '0 0 4px #ef4444',
                transition:'background 0.3s, box-shadow 0.3s',
              }}/>
            </div>
          </div>
        )
      })}

      {/* ── VIGNETTE ── */}
      <div style={{
        position:'absolute', inset:0, pointerEvents:'none', zIndex:9,
        background:'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.15) 100%)',
      }}/>
    </section>
  )
}
