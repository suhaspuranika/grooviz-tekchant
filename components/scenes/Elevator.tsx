'use client'

// The elevator experience is now fully embedded inside HotelEntry as the
// `elevator-world` layer, driven by the single ScrollStory pin.
// This component is kept as a thin shell so page.tsx imports remain valid
// and the scene-elevator anchor still exists for the nav dots.
export default function Elevator() {
  return (
    <section
      id="scene-elevator"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
      aria-hidden="true"
    />
  )
}
