'use client'

import { useState, useRef } from 'react'
import { GuestProvider, useGuest } from '../../components/GuestContext'
import TVWelcome from '../../components/scenes/TVWelcome'

interface SlideImage {
  id: string
  url: string
  name: string
  enabled: boolean
}

const DEFAULT_SLIDES: SlideImage[] = [
  { id: 'default-1', url: '/images/s1.png', name: 'Slide 1', enabled: true },
  { id: 'default-2', url: '/images/s2.png', name: 'Slide 2', enabled: true },
  { id: 'default-3', url: '/images/s3.png', name: 'Slide 3', enabled: true },
  { id: 'default-4', url: '/images/s4.png', name: 'Slide 4', enabled: true },
]

function TVDemoContent() {
  const { guestName, setGuestName } = useGuest()
  const [hotelLogo, setHotelLogo] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [uploadingSlide, setUploadingSlide] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)
  const [slides, setSlides] = useState<SlideImage[]>(DEFAULT_SLIDES)

  const logoFileInputRef = useRef<HTMLInputElement>(null)
  const slideFileInputRef = useRef<HTMLInputElement>(null)

  // ── Logo upload ──────────────────────────────────────────────────────────
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingLogo(true)

    // Show immediately via blob URL
    const previewUrl = URL.createObjectURL(file)
    setHotelLogo(previewUrl)

    // Persist to server
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', 'logo')
      const res = await fetch('/tv-demo/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setHotelLogo(data.url) // swap blob → server URL
      }
    } catch {
      // Keep blob URL for this session
    }

    setUploadingLogo(false)
    if (logoFileInputRef.current) logoFileInputRef.current.value = ''
  }

  // ── Slide upload ─────────────────────────────────────────────────────────
  const handleSlideImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingSlide(true)

    // Show immediately via blob URL
    const previewUrl = URL.createObjectURL(file)
    const newSlide: SlideImage = {
      id: `upload-${Date.now()}`,
      url: previewUrl,
      name: file.name,
      enabled: true,
    }
    setSlides(prev => [...prev, newSlide])

    // Persist to server
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', 'slide')
      const res = await fetch('/tv-demo/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setSlides(prev =>
          prev.map(s => s.id === newSlide.id ? { ...s, url: data.url } : s)
        )
      }
    } catch {
      // Keep blob URL for this session
    }

    setUploadingSlide(false)
    if (slideFileInputRef.current) slideFileInputRef.current.value = ''
  }

  const toggleSlide = (id: string) => {
    setSlides(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s))
  }

  const removeSlide = (id: string) => {
    setSlides(prev => prev.filter(s => s.id !== id))
  }

  const activeSlides = slides.filter(s => s.enabled).map(s => s.url)

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#0a0812', position: 'relative', overflow: 'hidden' }}>
      {/* Full-screen TV Welcome */}
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <TVWelcome standalone={true} slides={activeSlides} hotelLogo={hotelLogo} />
      </div>

      {/* Settings toggle button */}
      <button
        onClick={() => setSettingsOpen(!settingsOpen)}
        style={{
          position: 'fixed',
          top: 16,
          right: 16,
          zIndex: 9999,
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: settingsOpen ? '#3b82f6' : 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff',
          fontSize: 18,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          backdropFilter: 'blur(8px)',
        }}
        title="Settings"
      >
        {'\u2699'}
      </button>

      {/* Settings Panel */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: settingsOpen ? '0' : '-360px',
          width: 340,
          height: '100vh',
          background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          padding: '70px 20px 20px',
          overflowY: 'auto',
          zIndex: 9998,
          transition: 'right 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: 1 }}>TV Settings</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, margin: 0 }}>
          Changes apply in real-time on the TV.
        </p>

        {/* Guest Name */}
        <div>
          <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, display: 'block', marginBottom: 6 }}>Guest Name</label>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(255,255,255,0.05)',
              color: '#fff',
              fontSize: 14,
              outline: 'none',
            }}
            placeholder="Enter guest name"
          />
        </div>

        {/* Hotel Logo */}
        <div>
          <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, display: 'block', marginBottom: 8 }}>
            Hotel Logo
            <span style={{ marginLeft: 6, color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>
              — replaces 🏩 on TV
            </span>
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Preview box */}
            <div style={{
              width: 56,
              height: 56,
              borderRadius: 8,
              border: `1px solid ${hotelLogo ? 'rgba(99,179,237,0.4)' : 'rgba(255,255,255,0.1)'}`,
              background: 'rgba(0,0,0,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              overflow: 'hidden',
            }}>
              {hotelLogo ? (
                <img src={hotelLogo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              ) : (
                <span style={{ fontSize: 24 }}>🏩</span>
              )}
            </div>

            <div style={{ flex: 1 }}>
              <input
                ref={logoFileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ display: 'none' }}
              />
              <button
                onClick={() => logoFileInputRef.current?.click()}
                disabled={uploadingLogo}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 6,
                  border: '1px dashed rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.03)',
                  color: uploadingLogo ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.7)',
                  fontSize: 12,
                  cursor: uploadingLogo ? 'wait' : 'pointer',
                  marginBottom: 4,
                }}
              >
                {uploadingLogo ? 'Uploading…' : hotelLogo ? 'Change Logo' : 'Upload Logo'}
              </button>
              {hotelLogo && (
                <button
                  onClick={() => setHotelLogo('')}
                  style={{
                    width: '100%',
                    padding: '4px 12px',
                    borderRadius: 6,
                    border: '1px solid rgba(239,68,68,0.3)',
                    background: 'rgba(239,68,68,0.08)',
                    color: '#f87171',
                    fontSize: 11,
                    cursor: 'pointer',
                  }}
                >
                  Remove Logo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />

        {/* Slideshow Images */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>
              Slideshow Images
              <span style={{ marginLeft: 6, color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>
                ({slides.filter(s => s.enabled).length}/{slides.length} active)
              </span>
            </label>
            <input ref={slideFileInputRef} type="file" accept="image/*" onChange={handleSlideImageUpload} style={{ display: 'none' }} />
            <button
              onClick={() => slideFileInputRef.current?.click()}
              disabled={uploadingSlide}
              style={{
                padding: '5px 10px',
                borderRadius: 5,
                border: '1px solid rgba(99,179,237,0.5)',
                background: 'rgba(99,179,237,0.1)',
                color: uploadingSlide ? 'rgba(255,255,255,0.3)' : '#63b3ed',
                fontSize: 11,
                cursor: uploadingSlide ? 'wait' : 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {uploadingSlide ? 'Uploading…' : '+ Add Image'}
            </button>
          </div>

          {/* Slide list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {slides.map((slide) => (
              <div
                key={slide.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 8,
                  background: slide.enabled ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${slide.enabled ? 'rgba(99,179,237,0.25)' : 'rgba(255,255,255,0.06)'}`,
                  transition: 'all 0.2s ease',
                  opacity: slide.enabled ? 1 : 0.5,
                }}
              >
                {/* Thumbnail */}
                <img
                  src={slide.url}
                  alt={slide.name}
                  style={{
                    width: 48,
                    height: 32,
                    objectFit: 'cover',
                    borderRadius: 4,
                    flexShrink: 0,
                    background: '#0a0812',
                  }}
                />

                {/* Name */}
                <span style={{
                  flex: 1,
                  fontSize: 11,
                  color: slide.enabled ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.35)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {slide.name}
                </span>

                {/* Toggle switch */}
                <button
                  onClick={() => toggleSlide(slide.id)}
                  title={slide.enabled ? 'Disable' : 'Enable'}
                  style={{
                    width: 36,
                    height: 20,
                    borderRadius: 10,
                    border: 'none',
                    background: slide.enabled ? '#3b82f6' : 'rgba(255,255,255,0.15)',
                    cursor: 'pointer',
                    position: 'relative',
                    flexShrink: 0,
                    transition: 'background 0.2s ease',
                  }}
                >
                  <span style={{
                    position: 'absolute',
                    top: 2,
                    left: slide.enabled ? 18 : 2,
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    background: '#fff',
                    transition: 'left 0.2s ease',
                  }} />
                </button>

                {/* Remove (uploaded only) */}
                {!slide.id.startsWith('default-') && (
                  <button
                    onClick={() => removeSlide(slide.id)}
                    title="Remove"
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      border: 'none',
                      background: 'rgba(239,68,68,0.2)',
                      color: '#f87171',
                      fontSize: 14,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          {slides.filter(s => s.enabled).length === 0 && (
            <p style={{ color: 'rgba(239,68,68,0.7)', fontSize: 11, marginTop: 8, textAlign: 'center' }}>
              No slides enabled — enable at least one.
            </p>
          )}
        </div>

        {/* Info */}
        <div style={{ marginTop: 'auto', padding: '12px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, margin: 0, lineHeight: 1.6 }}>
            All changes reflect on the TV instantly. Uploaded files are saved to public/images/.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function TVDemoPage() {
  return (
    <GuestProvider initialName="Guest">
      <TVDemoContent />
    </GuestProvider>
  )
}
