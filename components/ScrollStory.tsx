'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
// Single-pin scroll story — the entire journey is ONE pinned section.
// Progress map (approximate):
//  0.00–0.15  exterior approach, hotel doors open
//  0.15–0.30  lobby + reception
//  0.30–0.42  walk toward elevator
//  0.42–0.52  approach elevator
//  0.52–0.60  elevator doors open
//  0.60–0.62  step inside
//  0.62–0.82  ride up
//  0.82–0.90  arrive floor 24
//  0.90–0.96  elevator doors open at floor 24
//  0.96–1.02  step out → floor lobby with 3 doors
//  1.02–1.10  walk toward suite 2401 door
//  1.10–1.18  suite door opens
//  1.18–1.30  enter suite → room fills screen
//  1.30–1.50  TV powers on + callouts
// (progress > 1 is handled by extending the pin end)

const SCENES = [
  { id: 'hotel-entry', label: 'Arrival' },
  { id: 'elevator', label: 'Elevator' },
  { id: 'floor-lobby', label: 'Floor 24' },
  { id: 'room-entry', label: 'Suite' },
  { id: 'tv-welcome', label: 'Welcome' },
]

function ss(t: number) { return t * t * (3 - 2 * t) }
function cl(v: number) { return Math.max(0, Math.min(1, v)) }
function sub(raw: number, a: number, b: number) { return ss(cl((raw - a) / (b - a))) }

export default function ScrollStory() {
  const lenisRef = useRef<Lenis | null>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeScene, setActiveScene] = useState(0)

  // Initialize scene visibility — overlay wrappers start hidden (set in JSX already)
  useEffect(() => {}, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => { lenis.raf(time * 1000) })
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ({ progress }: { progress: number }) => {
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
    })

    // Pause/resume scroll for overlays (kitchen, etc.)
    let doorOpen = false
    const handlePause = () => { lenis.stop(); doorOpen = true }
    const handleResume = () => { lenis.start(); doorOpen = false }
    window.addEventListener('pause-scroll', handlePause)
    window.addEventListener('resume-scroll', handleResume)

    const g = (id: string) => document.getElementById(id)

    const entrySection  = g('scene-hotel-entry')
    const entrySky      = g('entry-sky')
    const entrySkyline  = g('entry-skyline')
    const entryGround   = g('entry-ground')
    const entryFacade   = g('entry-facade')
    const entryCanopy   = g('entry-canopy')
    const entryArch     = g('entry-arch')
    const entryPillars  = g('entry-pillars')
    const entryVignette = g('entry-vignette')
    const hotelLogo     = g('hotel-logo')
    const hotelTagline  = g('hotel-tagline')
    const lobbyGlow     = g('lobby-glow')
    const entryDoorL    = g('entry-door-left')
    const entryDoorR    = g('entry-door-right')
    const lobbyInterior = g('lobby-interior')
    const welcomeCard   = g('welcome-card')
    const hotelInfo     = g('hotel-info')
    const receptionist  = g('receptionist')
    const elevWorld     = g('elevator-world')
    const keycardScene  = g('keycard-scene')
    const tapInstr      = g('tap-instruction')
    const floorPanel    = g('floor-panel')
    const doorL         = g('elevator-door-left')
    const doorR         = g('elevator-door-right')
    const elevInterior  = g('elevator-interior')
    const elevShaft     = g('elevator-shaft')
    const floorNumber   = g('floor-number')
    const elevContainer = g('elevator-container')
    const roomReveal    = g('room-reveal')
    const ascLabel      = g('ascending-label')

    if (!entrySection) return

    // Page-load entrance
    gsap.fromTo(entryFacade,  { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.8, ease: 'power3.out', delay: 0.2 })
    gsap.fromTo(entryCanopy,  { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, ease: 'power3.out', delay: 0.4 })
    gsap.fromTo(entryArch,    { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out', delay: 0.6 })
    gsap.fromTo(entryPillars, { opacity: 0 },        { opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.5 })
    gsap.fromTo(hotelLogo,    { y: -20, opacity: 0 },{ y: 0, opacity: 1, duration: 1.4, ease: 'power3.out', delay: 0.8 })
    gsap.fromTo(hotelTagline, { opacity: 0 },        { opacity: 1, duration: 1.0, ease: 'power2.out', delay: 1.4 })

    gsap.set(lobbyInterior, { opacity: 0 })
    gsap.set(elevWorld,     { opacity: 0 })
    gsap.set(keycardScene,  { opacity: 0 })
    gsap.set(floorPanel,    { opacity: 0 })
    gsap.set(tapInstr,      { opacity: 0 })
    gsap.set(elevInterior,  { opacity: 0 })
    gsap.set(roomReveal,    { opacity: 0 })
    if (elevContainer) gsap.set(elevContainer, { scale: 1 })

    // Hide floor lobby until elevator arrives
    const floorLobby = g('overlay-floor-lobby')
    // (starts hidden via inline style in JSX)

    const floors = ['L', '2', '5', '8', '12', '18', '24']
    let floorIdx = 0

    // Elevator arrival sound — plays when reaching floor 24
    let elevatorDingPlayed = false
    const playElevatorDing = () => {
      if (elevatorDingPlayed) return
      elevatorDingPlayed = true
      const audio = new Audio('/sound/elevator.mp3')
      audio.volume = 0.6
      audio.play().catch(() => {})
    }

    // ── SINGLE 1500% PIN — the ENTIRE journey, no separate sections ────────
    // All phases from hotel exterior → elevator → floor 24 lobby →
    // suite door → room interior → TV welcome are driven by ONE pin.
    //
    // Progress map (scaled to 1500% total):
    //  0.000–0.070  exterior approach, hotel doors open
    //  0.070–0.140  lobby + reception
    //  0.140–0.196  walk toward elevator
    //  0.196–0.243  approach elevator, keycard
    //  0.243–0.280  elevator doors open
    //  0.280–0.289  step inside
    //  0.289–0.383  RIDE UP
    //  0.383–0.420  arrive floor 24
    //  0.420–0.448  doors open at floor 24
    //  0.448–0.467  step out → floor lobby
    //  0.467–0.550  floor lobby — 3 doors visible
    //  0.550–0.650  walk toward suite 2401
    //  0.650–0.750  suite door opens
    //  0.750–0.850  enter suite — room fills screen
    //  0.850–1.000  TV powers on + callouts

    // Overlay wrappers — these are absolute divs inside scene-hotel-entry
    const roomSection = g('overlay-room-entry')
    const tvSection   = g('overlay-tv-welcome')

    // TV elements
    const tvOff        = g('tv-off')
    const tvOn         = g('tv-on')
    const tvFlash      = g('tv-flash')
    const tvWallGlow   = g('tv-wall-glow')
    const roomDarkness = g('room-darkness')
    const roomLight    = g('room-light')
    const ceilingStrip = g('tv-room-ceiling-strip')
    const lampL        = g('tv-room-lamp-shade-left')
    const lampR        = g('tv-room-lamp-shade-right')
    const tvCallouts = [
      'tv-callout-weather','tv-callout-guest','tv-callout-datetime',
      'tv-callout-logo','tv-callout-content','tv-callout-entertainment',
      'tv-callout-qr','tv-callout-food','tv-callout-events',
    ]
    const showCallout = (id: string, raw: number, start: number, dur = 0.025) => {
      const el = g(id); if (!el) return
      const bp = cl((raw - start) / dur)
      gsap.set(el, { opacity: bp, y: (1 - bp) * 10, scale: 0.92 + bp * 0.08 })
    }
    if (roomDarkness) gsap.set(roomDarkness, { opacity: 1 })
    tvCallouts.forEach((id) => { const el = g(id); if (el) gsap.set(el, { opacity: 0, y: 10, scale: 0.92 }) })

    // Room entry elements
    const roomDoor      = g('room-door')
    const readerLight   = g('reader-light')
    const accessGranted = g('access-granted')
    const roomBg        = g('room-bg')
    const roomAmbient   = g('room-ambient')
    const lampShadeL    = g('room-lamp-shade-left')
    const lampShadeR    = g('room-lamp-shade-right')
    if (roomBg) gsap.set(roomBg, { opacity: 0 })

    ScrollTrigger.create({
      trigger: entrySection,
      start: 'top top',
      end: '+=1500%',
      scrub: 2,
      pin: true,
      onUpdate: (self) => {
        const r = self.progress
        // Skip overlay management when a door is open (click-based navigation active)
        if (doorOpen) return

        // ── 0.000–0.070  exterior approach ───────────────────────────
        if (r <= 0.070) {
          const p = sub(r, 0, 0.070)
          setActiveScene(0)
          gsap.set(entrySky,      { scale: 1 + p * 0.06 })
          gsap.set(entrySkyline,  { scale: 1 + p * 0.12, y: p * 10 })
          gsap.set(entryGround,   { scale: 1 + p * 0.25, y: p * -20 })
          gsap.set(entryFacade,   { scale: 1 + p * 0.55, y: p * -30 })
          gsap.set(entryCanopy,   { scale: 1 + p * 1.1,  y: p * -50 })
          gsap.set(entryArch,     { scale: 1 + p * 2.8,  y: p * -80 })
          gsap.set(entryPillars,  { scale: 1 + p * 4.0,  opacity: cl(1 - p * 1.2) })
          gsap.set(entryVignette, { opacity: 0.4 + p * 0.6 })
          gsap.set(lobbyGlow,     { opacity: 0.5 + p * 1.5 })
          gsap.set(hotelLogo,     { opacity: cl(1 - p * 2.5), y: -p * 40 })
          gsap.set(hotelTagline,  { opacity: cl(1 - p * 4) })
          // Doors open in last 40% of this phase
          const doorP = cl((p - 0.6) / 0.4)
          gsap.set(entryDoorL, { x: `-${doorP * 100}%` })
          gsap.set(entryDoorR, { x: `${doorP * 100}%` })
          gsap.set(lobbyInterior, { opacity: 0 })
          gsap.set(elevWorld,     { opacity: 0 })
        }

        // ── 0.070–0.140  lobby + reception ──────────────────────────
        else if (r <= 0.140) {
          const p = sub(r, 0.070, 0.140)
          setActiveScene(0)
          gsap.set(entrySky,     { scale: 1.06 })
          gsap.set(entrySkyline, { scale: 1.12 })
          gsap.set(entryGround,  { scale: 1.25 })
          gsap.set(entryFacade,  { scale: 1.55 })
          gsap.set(entryCanopy,  { scale: 2.1 })
          gsap.set(entryArch,    { scale: 3.8 })
          gsap.set(entryPillars, { opacity: 0 })
          gsap.set(hotelLogo,    { opacity: 0 })
          gsap.set(hotelTagline, { opacity: 0 })
          gsap.set(entryDoorL,   { x: '-100%' })
          gsap.set(entryDoorR,   { x: '100%' })
          gsap.set(entryVignette,{ opacity: cl(1 - p * 1.5) })
          gsap.set(lobbyInterior,{ opacity: p, scale: 1, transformOrigin: '50% 50%' })
          gsap.set(elevWorld,    { opacity: 0 })
          if (p > 0.4) gsap.set(welcomeCard,  { opacity: cl((p-0.4)/0.4), x: cl(1-(p-0.4)/0.4)*40 })
          else         gsap.set(welcomeCard,  { opacity: 0 })
          if (p > 0.5) gsap.set(hotelInfo,    { opacity: cl((p-0.5)/0.4), x: -cl(1-(p-0.5)/0.4)*40 })
          else         gsap.set(hotelInfo,    { opacity: 0 })
          if (p > 0.3) gsap.set(receptionist, { opacity: cl((p-0.3)/0.4), y: cl(1-(p-0.3)/0.4)*20 })
          else         gsap.set(receptionist, { opacity: 0 })
        }

        // ── 0.140–0.196  walk toward elevator — lobby zooms ─────────
        else if (r <= 0.196) {
          const p = sub(r, 0.140, 0.196)
          setActiveScene(0)
          gsap.set(entryDoorL,   { x: '-100%' })
          gsap.set(entryDoorR,   { x: '100%' })
          gsap.set(entryVignette,{ opacity: 0 })
          // Lobby zooms toward camera — reception UI fades
          gsap.set(lobbyInterior,{ opacity: 1, scale: 1 + p * 0.6, transformOrigin: '50% 50%' })
          gsap.set(welcomeCard,  { opacity: cl(1 - p * 3) })
          gsap.set(hotelInfo,    { opacity: cl(1 - p * 3) })
          gsap.set(receptionist, { opacity: cl(1 - p * 3) })
          gsap.set(elevWorld,    { opacity: 0 })
        }

        // ── 0.196–0.243  approach elevator — corridor walk ───────────
        else if (r <= 0.243) {
          const p = sub(r, 0.196, 0.243)
          setActiveScene(0)
          gsap.set(lobbyInterior, { opacity: cl(1 - p * 3) })
          // Approach: start slightly zoomed out (0.85), arrive at 1.0
          const sc = 0.85 + p * 0.15
          gsap.set(elevWorld,    { opacity: p, scale: sc, y: 0, transformOrigin: '50% 50%' })
          // Doors CLOSED — reset to 0
          gsap.set(doorL, { x: '0%' })
          gsap.set(doorR, { x: '0%' })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: 1 })
          gsap.set(elevInterior, { opacity: 0 })
          gsap.set(roomReveal,   { opacity: 0 })
          if (elevContainer) gsap.set(elevContainer, { scale: 1, y: 0, transformOrigin: '50% 50%' })
          // Keycard + panel slide in
          gsap.set(keycardScene, { opacity: cl((p-0.3)/0.6), x: cl(1-(p-0.3)/0.6)*-60 })
          gsap.set(floorPanel,   { opacity: cl((p-0.4)/0.5), x: cl(1-(p-0.4)/0.5)*60 })
          if (p > 0.7) gsap.set(tapInstr, { opacity: cl((p-0.7)/0.3) })
          if (floorNumber) floorNumber.textContent = 'L'
          if (ascLabel) gsap.set(ascLabel, { opacity: 0 })
        }

        // ── 0.243–0.280  DOORS OPEN — slide apart, interior revealed ─
        else if (r <= 0.280) {
          const p = sub(r, 0.243, 0.280)
          setActiveScene(0)
          gsap.set(lobbyInterior, { opacity: 0 })
          gsap.set(elevWorld,     { opacity: 1, scale: 1, y: 0 })
          gsap.set(keycardScene,  { opacity: cl(1 - p * 2), x: 0 })
          gsap.set(floorPanel,    { opacity: cl(1 - p * 2), x: 0 })
          gsap.set(tapInstr,      { opacity: cl(1 - p * 3) })
          if (elevContainer) gsap.set(elevContainer, { scale: 1, y: 0, transformOrigin: '50% 50%' })
          // Doors slide: each door is 50% wide, translateX(-100%) moves it fully left/right
          gsap.set(doorL, { x: `-${p * 100}%` })
          gsap.set(doorR, { x: `${p * 100}%` })
          // Gap glow fades as doors part
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: cl(1 - p * 2) })
          // Interior fades in as doors open
          gsap.set(elevInterior, { opacity: p })
          gsap.set(roomReveal,   { opacity: 0 })
          if (floorNumber) floorNumber.textContent = 'L'
          if (ascLabel) gsap.set(ascLabel, { opacity: 0 })
        }

        // ── 0.280–0.289  brief pause — fully open, step inside ───────
        else if (r <= 0.289) {
          const p = sub(r, 0.280, 0.289)
          setActiveScene(0)
          gsap.set(elevWorld,    { opacity: 1, scale: 1, y: 0 })
          gsap.set(keycardScene, { opacity: 0 })
          gsap.set(floorPanel,   { opacity: 0 })
          gsap.set(tapInstr,     { opacity: 0 })
          // Doors fully open
          gsap.set(doorL, { x: '-100%' })
          gsap.set(doorR, { x: '100%' })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: 0 })
          gsap.set(elevInterior, { opacity: 1 })
          gsap.set(roomReveal,   { opacity: 0 })
          if (elevContainer) gsap.set(elevContainer, { scale: 1 + p * 0.3, y: 0, transformOrigin: '50% 50%' })
          if (floorNumber) floorNumber.textContent = 'L'
          if (ascLabel) gsap.set(ascLabel, { opacity: p })
        }

        // ── 0.289–0.383  RIDE UP — elevator fills screen ─────────────
        else if (r <= 0.383) {
          const p = sub(r, 0.289, 0.383)
          setActiveScene(0)
          // Reset ding so it plays again if user scrolls back
          elevatorDingPlayed = false
          gsap.set(lobbyInterior, { opacity: 0 })
          gsap.set(elevWorld,     { opacity: 1, scale: 1, y: 0 })
          // Doors stay fully open during ride
          gsap.set(doorL, { x: '-100%' })
          gsap.set(doorR, { x: '100%' })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: 0 })
          gsap.set(elevInterior, { opacity: 1 })
          gsap.set(roomReveal,   { opacity: 0 })
          gsap.set(keycardScene, { opacity: 0 })
          gsap.set(floorPanel,   { opacity: 0 })
          // Ascending label: visible first half, fades second half
          if (ascLabel) gsap.set(ascLabel, { opacity: cl(1 - p * 2.5) })

          // Scale up to fill screen — 300px × 6.5 = 1950px wide
          const fillScale = 1.3 + p * 5.2
          // Slight upward drift reinforces rising sensation
          const riseY = -p * 160
          if (elevContainer) gsap.set(elevContainer, { scale: fillScale, y: riseY, transformOrigin: '50% 50%' })

          // Shaft scrolls upward — 60 floors × 66px = 3960px total, travel 3200px
          if (elevShaft) gsap.set(elevShaft, { y: -p * 3200 })

          // Floor counter ticks through floors array
          const fi = Math.min(floors.length - 1, Math.floor(p * floors.length))
          if (fi !== floorIdx) { floorIdx = fi; if (floorNumber) floorNumber.textContent = floors[fi] }
        }

        // ── 0.383–0.420  decelerate — arrive floor 24 ────────────────
        else if (r <= 0.420) {
          const p = sub(r, 0.383, 0.420)
          // Play elevator ding once on arrival
          playElevatorDing()
          setActiveScene(0)
          gsap.set(elevWorld,    { opacity: 1, scale: 1, y: 0 })
          gsap.set(elevInterior, { opacity: 1 })
          gsap.set(roomReveal,   { opacity: 0 })
          gsap.set(keycardScene, { opacity: 0 })
          gsap.set(floorPanel,   { opacity: 0 })
          if (ascLabel) gsap.set(ascLabel, { opacity: 0 })
          if (floorNumber) floorNumber.textContent = '24'
          if (elevShaft) gsap.set(elevShaft, { y: -3200 })
          if (elevContainer) gsap.set(elevContainer, { scale: 6.5, y: -160, transformOrigin: '50% 50%' })
          gsap.set(doorL, { x: '-100%' })
          gsap.set(doorR, { x: '100%' })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: 0 })
          // Arrived glow pulses back on
          if (p > 0.6) {
            if (gapGlow) gsap.set(gapGlow, { opacity: cl((p - 0.6) / 0.4) * 0.8 })
          }
          // Hide floor lobby
                    if (floorLobby) { floorLobby.style.opacity = '0'; floorLobby.style.pointerEvents = 'none' }
        }

        // ── 0.420–0.448  DOORS OPEN at floor 24 — lobby revealed ─────
        else if (r <= 0.448) {
          const p = sub(r, 0.420, 0.448)
          setActiveScene(2)
          gsap.set(elevWorld,    { opacity: 1, scale: 1, y: 0 })
          gsap.set(elevInterior, { opacity: 1 })
          gsap.set(keycardScene, { opacity: 0 })
          gsap.set(floorPanel,   { opacity: 0 })
          if (ascLabel) gsap.set(ascLabel, { opacity: 0 })
          if (floorNumber) floorNumber.textContent = '24'
          if (elevShaft) gsap.set(elevShaft, { y: -3200 })
          if (elevContainer) gsap.set(elevContainer, { scale: 6.5, y: -160, transformOrigin: '50% 50%' })
          // Doors slide open
          gsap.set(doorL, { x: `-${p * 100}%` })
          gsap.set(doorR, { x: `${p * 100}%` })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: cl(1 - p * 2) })
          // Floor lobby fades in behind opening doors
                    if (floorLobby) {
            floorLobby.style.opacity = String(p)
            floorLobby.style.visibility = 'visible'
            floorLobby.style.zIndex = '48'
            floorLobby.style.pointerEvents = p > 0.8 ? 'auto' : 'none'
          }
          // room-reveal shows the lobby corridor (not the suite)
          gsap.set(roomReveal, { opacity: 0 })
        }

        // ── 0.448–0.467  step out — elevator fades, lobby takes over ─
        else if (r <= 0.467) {
          const p = sub(r, 0.448, 0.467)
          setActiveScene(2)
          gsap.set(elevWorld,    { opacity: cl(1 - p * 3) })
          gsap.set(elevInterior, { opacity: cl(1 - p * 3) })
          gsap.set(keycardScene, { opacity: 0 })
          gsap.set(floorPanel,   { opacity: 0 })
          if (floorNumber) floorNumber.textContent = '24'
          if (elevShaft) gsap.set(elevShaft, { y: -3200 })
          gsap.set(doorL, { x: '-100%' })
          gsap.set(doorR, { x: '100%' })
          const gapGlow = document.getElementById('door-gap-glow')
          if (gapGlow) gsap.set(gapGlow, { opacity: 0 })
          gsap.set(roomReveal, { opacity: 0 })
          // Hide hotel entry content — lobby takes over completely
          // Floor lobby fully visible
                    if (floorLobby) {
            floorLobby.style.opacity = '1'
            floorLobby.style.visibility = 'visible'
            floorLobby.style.zIndex = '55'
            floorLobby.style.pointerEvents = 'auto'
            floorLobby.style.transform = ''
            floorLobby.style.transformOrigin = ''
          }
          // Keep room + TV hidden
          if (roomSection) { roomSection.style.opacity = '0'; roomSection.style.visibility = 'hidden'; roomSection.style.zIndex = '1' }
          if (tvSection)   { tvSection.style.opacity   = '0'; tvSection.style.visibility   = 'hidden'; tvSection.style.zIndex   = '1' }
        }

        // ── 0.467–0.550  floor lobby — 3 doors fully visible ─────────
        else if (r <= 0.550) {
          setActiveScene(2)
                    if (floorLobby) {
            floorLobby.style.opacity = '1'
            floorLobby.style.visibility = 'visible'
            floorLobby.style.zIndex = '55'
            floorLobby.style.pointerEvents = 'auto'
            floorLobby.style.transform = ''
            floorLobby.style.transformOrigin = ''
          }
          gsap.set(elevWorld, { opacity: 0 })
          if (roomSection) { roomSection.style.opacity = '0'; roomSection.style.visibility = 'hidden'; roomSection.style.zIndex = '1' }
          if (tvSection)   { tvSection.style.opacity   = '0'; tvSection.style.visibility   = 'hidden'; tvSection.style.zIndex   = '1' }
        }

        // ── 0.550–0.650  lobby zooms toward suite 2401 ─────────────
        else if (r <= 0.650) {
          const p = sub(r, 0.550, 0.650)
          setActiveScene(2)
          if (floorLobby) {
            floorLobby.style.opacity = String(cl(1 - p * 1.5))
            floorLobby.style.visibility = 'visible'
            floorLobby.style.zIndex = '55'
            floorLobby.style.pointerEvents = p > 0.5 ? 'none' : 'auto'
            floorLobby.style.transform = `scale(${1 + p * 0.4})`
            floorLobby.style.transformOrigin = '50% 50%'
          }
          gsap.set(elevWorld, { opacity: 0 })
          // Room starts fading in
          if (roomSection) {
            roomSection.style.opacity = String(cl(p * 2))
            roomSection.style.visibility = 'visible'
            roomSection.style.zIndex = '56'
            roomSection.style.pointerEvents = 'none'
          }
          if (tvSection) { tvSection.style.opacity = '0'; tvSection.style.visibility = 'hidden'; tvSection.style.zIndex = '1' }
          // Animate room door opening
          const roomDoor = g('room-door')
          const roomBg = g('room-bg')
          const hallway = g('hallway-bg')
          const readerLight = g('reader-light')
          if (readerLight && p > 0.3) { readerLight.style.background = '#4ade80'; readerLight.style.boxShadow = '0 0 12px #4ade80' }
          if (p > 0.4 && roomDoor) {
            const openP = cl((p - 0.4) / 0.5)
            gsap.set(roomDoor, { rotateY: -openP * 80, transformPerspective: 900 })
            if (roomBg) gsap.set(roomBg, { opacity: openP })
            if (hallway) gsap.set(hallway, { opacity: cl(1 - openP * 1.2) })
          }
        }

        // ── 0.650–0.750  inside suite — bedroom revealed ───────────
        else if (r <= 0.750) {
          const p = sub(r, 0.650, 0.750)
          setActiveScene(3)
          if (floorLobby) { floorLobby.style.opacity = '0'; floorLobby.style.visibility = 'hidden'; floorLobby.style.pointerEvents = 'none'; floorLobby.style.transform = '' }
          // Room entry fades out, TV section (which has the 3D room) fades in
          if (roomSection) {
            roomSection.style.opacity = String(cl(1 - p * 2.5))
            roomSection.style.visibility = p > 0.4 ? 'hidden' : 'visible'
            roomSection.style.zIndex = '56'
          }
          // TV section fades in but room stays dark — bedroom visible
          if (tvSection) {
            tvSection.style.opacity = String(cl(p * 2))
            tvSection.style.visibility = 'visible'
            tvSection.style.zIndex = '57'
            tvSection.style.pointerEvents = p > 0.6 ? 'auto' : 'none'
          }
          gsap.set(elevWorld, { opacity: 0 })
          // Room stays dark, darkness overlay stays
          const roomDarkness = g('room-darkness')
          if (roomDarkness) gsap.set(roomDarkness, { opacity: cl(1 - p * 0.7) })
          // Room lights start to come on slightly — reveal bedroom furniture
          const roomLight = g('room-light')
          const lampL = g('tv-room-lamp-shade-left')
          const lampR = g('tv-room-lamp-shade-right')
          const ceilingStrip = g('tv-room-ceiling-strip')
          const lp = cl(p * 0.6)
          if (roomLight) gsap.set(roomLight, { opacity: lp * 0.5, background: `radial-gradient(ellipse at 50% 35%,rgba(153,107,31,${lp * 0.1}) 0%,transparent 70%)` })
          if (lampL) gsap.set(lampL, { background: `rgba(201,168,76,${lp * 0.3})`, boxShadow: `0 0 ${lp * 20}px rgba(201,168,76,${lp * 0.35})` })
          if (lampR) gsap.set(lampR, { background: `rgba(201,168,76,${lp * 0.3})`, boxShadow: `0 0 ${lp * 20}px rgba(201,168,76,${lp * 0.35})` })
          if (ceilingStrip) gsap.set(ceilingStrip, { opacity: lp * 0.4, background: `linear-gradient(90deg,transparent,rgba(153,107,31,${lp * 0.3}),transparent)` })
          // TV stays off
          const tvOff = g('tv-off')
          const tvOn = g('tv-on')
          const tvWallGlow = g('tv-wall-glow')
          if (tvOff) gsap.set(tvOff, { opacity: 1 })
          if (tvOn) gsap.set(tvOn, { opacity: 0 })
          if (tvWallGlow) gsap.set(tvWallGlow, { opacity: 0 })
          // Hide callouts
          tvCallouts.forEach((id) => { const el = g(id); if (el) gsap.set(el, { opacity: 0, y: 10, scale: 0.92 }) })
        }

        // ── 0.750–0.850  bedroom fully lit, TV powers on ─────────────
        else if (r <= 0.850) {
          const p = sub(r, 0.750, 0.850)
          setActiveScene(4)
          if (floorLobby) { floorLobby.style.opacity = '0'; floorLobby.style.visibility = 'hidden'; floorLobby.style.pointerEvents = 'none'; floorLobby.style.transform = '' }
          if (roomSection) { roomSection.style.opacity = '0'; roomSection.style.visibility = 'hidden'; roomSection.style.zIndex = '1' }
          // TV section fully visible
          if (tvSection) {
            tvSection.style.opacity = '1'
            tvSection.style.visibility = 'visible'
            tvSection.style.zIndex = '57'
            tvSection.style.pointerEvents = p > 0.1 ? 'auto' : 'none'
          }
          gsap.set(elevWorld, { opacity: 0 })
          // Room darkness fully gone
          const roomDarkness = g('room-darkness')
          if (roomDarkness) gsap.set(roomDarkness, { opacity: cl(0.3 - p * 0.5) })
          // Room lights fully on
          const roomLight = g('room-light')
          const lampL = g('tv-room-lamp-shade-left')
          const lampR = g('tv-room-lamp-shade-right')
          const ceilingStrip = g('tv-room-ceiling-strip')
          const lp = cl(0.6 + p * 0.4)
          if (roomLight) gsap.set(roomLight, { opacity: lp, background: `radial-gradient(ellipse at 50% 35%,rgba(153,107,31,${lp * 0.18}) 0%,transparent 70%)` })
          if (lampL) gsap.set(lampL, { background: `rgba(201,168,76,${lp * 0.45})`, boxShadow: `0 0 ${lp * 32}px rgba(201,168,76,${lp * 0.55})` })
          if (lampR) gsap.set(lampR, { background: `rgba(201,168,76,${lp * 0.45})`, boxShadow: `0 0 ${lp * 32}px rgba(201,168,76,${lp * 0.55})` })
          if (ceilingStrip) gsap.set(ceilingStrip, { opacity: lp, background: `linear-gradient(90deg,transparent,rgba(153,107,31,${lp * 0.55}),transparent)`, boxShadow: `0 0 ${lp * 24}px rgba(153,107,31,${lp * 0.35})` })
          // TV powers on during this phase
          const tvOff = g('tv-off')
          const tvOn = g('tv-on')
          const tvFlash = g('tv-flash')
          const tvWallGlow = g('tv-wall-glow')
          if (p < 0.3) {
            // TV still off, slight flicker
            if (tvOff) gsap.set(tvOff, { opacity: 1 })
            if (tvOn) gsap.set(tvOn, { opacity: 0 })
            if (tvWallGlow) gsap.set(tvWallGlow, { opacity: 0 })
          } else if (p < 0.4) {
            // Flash!
            if (tvFlash) gsap.set(tvFlash, { opacity: cl((p - 0.3) / 0.05) * 0.8 })
            if (tvOff) gsap.set(tvOff, { opacity: cl(1 - (p - 0.3) * 10) })
            if (tvOn) gsap.set(tvOn, { opacity: cl((p - 0.3) * 10) })
            if (tvWallGlow) gsap.set(tvWallGlow, { opacity: cl((p - 0.3) * 5) * 0.5 })
          } else {
            // TV on, flash fades
            if (tvFlash) gsap.set(tvFlash, { opacity: cl(1 - (p - 0.4) * 5) * 0.8 })
            if (tvOff) gsap.set(tvOff, { opacity: 0 })
            if (tvOn) gsap.set(tvOn, { opacity: 1 })
            if (tvWallGlow) gsap.set(tvWallGlow, { opacity: cl((p - 0.3) * 1.5) * 0.95 })
          }
          // Hide callouts during this phase
          tvCallouts.forEach((id) => { const el = g(id); if (el) gsap.set(el, { opacity: 0, y: 10, scale: 0.92 }) })
        }

        // ── 0.850–1.000  TV fully on + callouts appear ───────────────
        else {
          const p = sub(r, 0.850, 1.000)
          setActiveScene(4)
          if (floorLobby) { floorLobby.style.opacity = '0'; floorLobby.style.visibility = 'hidden'; floorLobby.style.pointerEvents = 'none'; floorLobby.style.transform = '' }
          if (roomSection) { roomSection.style.opacity = '0'; roomSection.style.visibility = 'hidden'; roomSection.style.zIndex = '1' }
          if (tvSection) {
            tvSection.style.opacity = '1'
            tvSection.style.visibility = 'visible'
            tvSection.style.zIndex = '57'
            tvSection.style.pointerEvents = 'auto'
          }
          gsap.set(elevWorld, { opacity: 0 })
          // TV fully on
          const roomDarkness = g('room-darkness')
          const tvOff = g('tv-off')
          const tvOn = g('tv-on')
          const tvWallGlow = g('tv-wall-glow')
          if (roomDarkness) gsap.set(roomDarkness, { opacity: 0 })
          if (tvOff) gsap.set(tvOff, { opacity: 0 })
          if (tvOn) gsap.set(tvOn, { opacity: 1 })
          if (tvWallGlow) gsap.set(tvWallGlow, { opacity: 0.95 })
          // Room lights stay fully on
          const roomLight = g('room-light')
          const lampL = g('tv-room-lamp-shade-left')
          const lampR = g('tv-room-lamp-shade-right')
          const ceilingStrip = g('tv-room-ceiling-strip')
          if (roomLight) gsap.set(roomLight, { opacity: 1, background: `radial-gradient(ellipse at 50% 35%,rgba(153,107,31,0.18) 0%,transparent 70%)` })
          if (lampL) gsap.set(lampL, { background: `rgba(201,168,76,0.45)`, boxShadow: `0 0 32px rgba(201,168,76,0.55)` })
          if (lampR) gsap.set(lampR, { background: `rgba(201,168,76,0.45)`, boxShadow: `0 0 32px rgba(201,168,76,0.55)` })
          if (ceilingStrip) gsap.set(ceilingStrip, { opacity: 1, background: `linear-gradient(90deg,transparent,rgba(153,107,31,0.55),transparent)`, boxShadow: `0 0 24px rgba(153,107,31,0.35)` })
          // Callouts appear
          if (p > 0.2) {
            showCallout('tv-callout-weather',       p, 0.20)
            showCallout('tv-callout-guest',         p, 0.25)
            showCallout('tv-callout-datetime',      p, 0.30)
            showCallout('tv-callout-logo',          p, 0.38)
            showCallout('tv-callout-content',       p, 0.44)
            showCallout('tv-callout-entertainment', p, 0.52)
            showCallout('tv-callout-qr',            p, 0.58)
            showCallout('tv-callout-food',          p, 0.70)
            showCallout('tv-callout-events',        p, 0.76)
          } else {
            tvCallouts.forEach((id) => { const el = g(id); if (el) gsap.set(el, { opacity: 0, y: 10, scale: 0.92 }) })
          }
        }
      },
    })

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach((t) => t.kill())
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      window.removeEventListener('pause-scroll', handlePause)
      window.removeEventListener('resume-scroll', handleResume)
    }
  }, [])

  // Nav dot scroll — maps scene index to approximate scroll progress within the 1500% pin
  const scrollToScene = (index: number) => {
    if (!lenisRef.current) return
    // Scene progress targets within the 1500% pin
    const targets = [0, 0.25, 0.46, 0.70, 0.88]
    const target = targets[index] ?? 0
    // The pin is 1500vh tall starting at the top of the page
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight
    lenisRef.current.scrollTo(totalHeight * target, { duration: 2 })
  }

  return (
    <>
      <div ref={progressRef} className="progress-bar" style={{ width: '100%', transform: 'scaleX(0)', transformOrigin: 'left' }} />
      <div className="scroll-indicator">
        {SCENES.map((scene, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <button onClick={() => scrollToScene(i)} className={`scroll-dot ${activeScene === i ? 'active' : ''}`} aria-label={`Go to ${scene.label}`} />
          </div>
        ))}
      </div>
      <div className="fixed right-12 top-1/2 -translate-y-1/2 z-50 pointer-events-none" style={{ fontSize: '9px', letterSpacing: '3px', color: 'rgba(120,90,20,0.5)', textTransform: 'uppercase', writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
        {SCENES[activeScene]?.label}
      </div>
    </>
  )
}
