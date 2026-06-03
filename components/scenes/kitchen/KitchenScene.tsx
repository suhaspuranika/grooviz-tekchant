'use client'

import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import * as THREE from 'three'
import {
  ClipboardList,
  UtensilsCrossed,
  ChefHat,
  Smartphone,
  BarChart3,
  Flame,
  Clock,
  CheckCircle2,
} from 'lucide-react'

// ─── Station Data ────────────────────────────────────────────────────────────

interface StationItem {
  name: string
  status: string
  detail: string
  statusColor: string
}

interface Station {
  id: string
  label: string
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>
  content: { title: string; items: StationItem[] }
  position: [number, number, number]
}

const STATIONS: Station[] = [
  {
    id: 'orders',
    label: 'Order Tickets',
    Icon: ClipboardList,
    content: {
      title: 'Active Order Tickets',
      items: [
        { name: 'Wagyu Burger', status: 'Cooking', detail: 'Room 2401', statusColor: '#3b82f6' },
        { name: 'Truffle Risotto', status: 'Preparing', detail: 'Room 2405', statusColor: '#8b5cf6' },
        { name: 'Lobster Thermidor', status: 'New', detail: 'Room 2408', statusColor: '#f59e0b' },
        { name: 'Mango Shake ×2', status: 'Ready', detail: 'Room 2401', statusColor: '#10b981' },
      ],
    },
    position: [-3, 1.5, -2],
  },
  {
    id: 'menu',
    label: "Today's Menu",
    Icon: UtensilsCrossed,
    content: {
      title: "Chef's Specials",
      items: [
        { name: 'Wagyu Burger', status: '₹850', detail: 'Premium Japanese beef, truffle aioli', statusColor: '#e8c97a' },
        { name: 'Truffle Risotto', status: '₹650', detail: 'Arborio rice, black truffle, parmesan', statusColor: '#e8c97a' },
        { name: 'Lobster Thermidor', status: '₹1200', detail: 'Fresh lobster, cognac cream', statusColor: '#e8c97a' },
        { name: 'South Indian Thali', status: '₹250', detail: 'Rice, sambar, rasam, curries, papad', statusColor: '#e8c97a' },
      ],
    },
    position: [3, 1.5, -6],
  },
  {
    id: 'chef',
    label: 'Chef Station',
    Icon: ChefHat,
    content: {
      title: 'Chef Workflow Pipeline',
      items: [
        { name: 'NEW', status: '2', detail: 'Awaiting assignment', statusColor: '#f59e0b' },
        { name: 'PREP', status: '3', detail: 'Ingredients being prepped', statusColor: '#8b5cf6' },
        { name: 'COOKING', status: '3', detail: 'On flame / in oven', statusColor: '#3b82f6' },
        { name: 'READY', status: '2', detail: 'Plated, awaiting delivery', statusColor: '#10b981' },
        { name: 'DELIVERED', status: '43', detail: 'Avg time: 14 min', statusColor: '#6b7280' },
      ],
    },
    position: [-3, 1.5, -10],
  },
  {
    id: 'notifications',
    label: 'Guest Updates',
    Icon: Smartphone,
    content: {
      title: 'Live Guest Notifications',
      items: [
        { name: 'Order received', status: '✔', detail: 'Guest notified via TV & app', statusColor: '#10b981' },
        { name: 'Chef assigned', status: '✔', detail: 'Wagyu Burger — ETA 12 min', statusColor: '#10b981' },
        { name: 'Preparing', status: '✔', detail: 'Status updated on guest TV', statusColor: '#10b981' },
        { name: 'Quality check', status: 'pending', detail: 'Awaiting final plating', statusColor: '#f59e0b' },
        { name: 'Delivery', status: 'pending', detail: 'Room service standby', statusColor: '#f59e0b' },
      ],
    },
    position: [3, 1.5, -14],
  },
  {
    id: 'analytics',
    label: 'Performance',
    Icon: BarChart3,
    content: {
      title: 'Kitchen Analytics',
      items: [
        { name: 'Active Orders', status: '7', detail: 'Across 5 rooms', statusColor: '#f59e0b' },
        { name: 'Avg Time', status: '14m', detail: '↓ 2 min from yesterday', statusColor: '#3b82f6' },
        { name: 'Rating', status: '4.8★', detail: '96% positive this week', statusColor: '#e8c97a' },
        { name: 'Today', status: '43', detail: 'Orders completed', statusColor: '#10b981' },
      ],
    },
    position: [-3, 1.5, -18],
  },
]

// ─── 3D Components ───────────────────────────────────────────────────────────

function KitchenFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, -10]} receiveShadow>
      <planeGeometry args={[20, 40]} />
      <meshStandardMaterial
        color="#0a0a0f"
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

function KitchenCeiling() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, -10]}>
      <planeGeometry args={[20, 40]} />
      <meshStandardMaterial color="#050508" metalness={0.3} roughness={0.9} />
    </mesh>
  )
}

function KitchenWalls() {
  return (
    <>
      {/* Left wall */}
      <mesh position={[-5, 1.5, -10]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[40, 6]} />
        <meshStandardMaterial color="#080a0e" roughness={0.95} metalness={0.1} />
      </mesh>
      {/* Right wall */}
      <mesh position={[5, 1.5, -10]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[40, 6]} />
        <meshStandardMaterial color="#080a0e" roughness={0.95} metalness={0.1} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 1.5, -22]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#060810" roughness={0.9} metalness={0.1} />
      </mesh>
    </>
  )
}

function CounterIsland() {
  return (
    <group position={[0, -0.2, -4]}>
      {/* Counter top */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.12, 1.2]} />
        <meshStandardMaterial color="#1a1a22" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Counter base */}
      <mesh position={[0, -0.1, 0]} castShadow>
        <boxGeometry args={[2.8, 1, 1]} />
        <meshStandardMaterial color="#0c0e12" metalness={0.2} roughness={0.8} />
      </mesh>
      {/* Gold trim */}
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[3.02, 0.02, 1.22]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} emissive="#c9a84c" emissiveIntensity={0.1} />
      </mesh>
    </group>
  )
}

function ChefFigure() {
  return (
    <group position={[0, -0.7, -5.5]}>
      {/* Head */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#d4a574" roughness={0.8} />
      </mesh>
      {/* Chef hat */}
      <group position={[0, 2.35, 0]}>
        {/* Hat brim */}
        <mesh>
          <cylinderGeometry args={[0.2, 0.2, 0.04, 16]} />
          <meshStandardMaterial color="#f0f0f0" roughness={0.6} />
        </mesh>
        {/* Hat top (toque) */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.15, 0.18, 0.28, 16]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
      </group>
      {/* Body / Chef coat */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.6, 8, 16]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.7} />
      </mesh>
      {/* Apron */}
      <mesh position={[0, 1.3, 0.12]}>
        <boxGeometry args={[0.35, 0.7, 0.02]} />
        <meshStandardMaterial color="#1a1a22" roughness={0.8} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.3, 1.5, 0.1]} rotation={[0.3, 0, 0.2]} castShadow>
        <capsuleGeometry args={[0.06, 0.4, 6, 12]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.7} />
      </mesh>
      <mesh position={[0.3, 1.5, 0.1]} rotation={[0.3, 0, -0.2]} castShadow>
        <capsuleGeometry args={[0.06, 0.4, 6, 12]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.7} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.1, 0.6, 0]} castShadow>
        <capsuleGeometry args={[0.08, 0.6, 6, 12]} />
        <meshStandardMaterial color="#1a1a22" roughness={0.8} />
      </mesh>
      <mesh position={[0.1, 0.6, 0]} castShadow>
        <capsuleGeometry args={[0.08, 0.6, 6, 12]} />
        <meshStandardMaterial color="#1a1a22" roughness={0.8} />
      </mesh>
    </group>
  )
}

function CookingVessels() {
  return (
    <group position={[0, 0.38, -4]}>
      {/* Large pot (left) */}
      <group position={[-0.7, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.18, 0.16, 0.25, 16]} />
          <meshStandardMaterial color="#2a2a32" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Pot rim */}
        <mesh position={[0, 0.12, 0]}>
          <torusGeometry args={[0.18, 0.015, 8, 24]} />
          <meshStandardMaterial color="#c9a84c" metalness={0.95} roughness={0.1} />
        </mesh>
        {/* Handle left */}
        <mesh position={[-0.2, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.08, 8]} />
          <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Handle right */}
        <mesh position={[0.2, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.08, 8]} />
          <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Frying pan (center-right) */}
      <group position={[0.4, 0, 0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.04, 24]} />
          <meshStandardMaterial color="#1a1a20" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Pan handle */}
        <mesh position={[0.28, 0.01, 0]} rotation={[0, 0, 0.05]}>
          <boxGeometry args={[0.22, 0.025, 0.03]} />
          <meshStandardMaterial color="#2a2a30" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* Small saucepan (right) */}
      <group position={[0.9, 0, -0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.1, 0.18, 16]} />
          <meshStandardMaterial color="#303038" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Handle */}
        <mesh position={[0.16, 0.04, 0]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.14, 0.02, 0.025]} />
          <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Mixing bowl (far left) */}
      <group position={[-1.1, 0, 0.15]}>
        <mesh castShadow>
          <sphereGeometry args={[0.14, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Cutting board */}
      <group position={[0, 0, -0.35]}>
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.02, 0.25]} />
          <meshStandardMaterial color="#3d2b1a" roughness={0.9} metalness={0} />
        </mesh>
      </group>

      {/* Knife on cutting board */}
      <group position={[0.1, 0.02, -0.35]} rotation={[0, 0.3, 0]}>
        {/* Blade */}
        <mesh>
          <boxGeometry args={[0.18, 0.003, 0.03]} />
          <meshStandardMaterial color="#c0c0c8" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* Handle */}
        <mesh position={[-0.12, 0, 0]}>
          <boxGeometry args={[0.08, 0.015, 0.02]} />
          <meshStandardMaterial color="#2a1a0a" roughness={0.9} />
        </mesh>
      </group>
    </group>
  )
}


function WallShelf({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Shelf board */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.05, 0.4]} />
        <meshStandardMaterial color="#12141a" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Gold bracket left */}
      <mesh position={[-0.8, -0.1, 0.18]}>
        <boxGeometry args={[0.03, 0.2, 0.03]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} emissive="#c9a84c" emissiveIntensity={0.05} />
      </mesh>
      {/* Gold bracket right */}
      <mesh position={[0.8, -0.1, 0.18]}>
        <boxGeometry args={[0.03, 0.2, 0.03]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.2} emissive="#c9a84c" emissiveIntensity={0.05} />
      </mesh>
    </group>
  )
}

function Shelves() {
  return (
    <>
      {/* Left wall shelves */}
      <WallShelf position={[-4.5, 2.5, -3]} />
      <WallShelf position={[-4.5, 1.8, -7]} />
      <WallShelf position={[-4.5, 2.5, -11]} />
      <WallShelf position={[-4.5, 1.8, -15]} />
      {/* Right wall shelves */}
      <WallShelf position={[4.5, 2.5, -5]} />
      <WallShelf position={[4.5, 1.8, -9]} />
      <WallShelf position={[4.5, 2.5, -13]} />
      <WallShelf position={[4.5, 1.8, -17]} />
    </>
  )
}

function SpotLights() {
  return (
    <>
      <spotLight position={[0, 3.8, -2]} angle={0.4} penumbra={0.8} intensity={2} color="#e8c97a" castShadow distance={8} />
      <spotLight position={[-2, 3.8, -6]} angle={0.3} penumbra={0.7} intensity={1.5} color="#e8c97a" distance={8} />
      <spotLight position={[2, 3.8, -10]} angle={0.3} penumbra={0.7} intensity={1.5} color="#e8c97a" distance={8} />
      <spotLight position={[-2, 3.8, -14]} angle={0.3} penumbra={0.7} intensity={1.5} color="#e8c97a" distance={8} />
      <spotLight position={[2, 3.8, -18]} angle={0.3} penumbra={0.7} intensity={1.5} color="#e8c97a" distance={8} />
    </>
  )
}

function GoldPointLights() {
  return (
    <>
      <pointLight position={[-3, 2, -4]} intensity={0.4} color="#e8c97a" distance={5} />
      <pointLight position={[3, 2, -8]} intensity={0.4} color="#e8c97a" distance={5} />
      <pointLight position={[-3, 2, -12]} intensity={0.4} color="#e8c97a" distance={5} />
      <pointLight position={[3, 2, -16]} intensity={0.4} color="#e8c97a" distance={5} />
      <pointLight position={[0, 1, -20]} intensity={0.3} color="#c9a84c" distance={6} />
    </>
  )
}

function Particles({ count = 60 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = Math.random() * 4 - 0.5
      pos[i * 3 + 2] = Math.random() * -22
    }
    return pos
  }, [count])

  useFrame((_, delta) => {
    if (!mesh.current) return
    const posArr = mesh.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      posArr[i * 3 + 1] += delta * 0.08
      if (posArr[i * 3 + 1] > 4) posArr[i * 3 + 1] = -1
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#e8c97a" transparent opacity={0.4} sizeAttenuation />
    </points>
  )
}

// ─── Camera Controller ───────────────────────────────────────────────────────

function CameraController({ progress }: { progress: number }) {
  const { camera } = useThree()

  useFrame(() => {
    const startZ = 2
    const endZ = -18
    const targetZ = startZ + (endZ - startZ) * progress
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, Math.sin(progress * Math.PI * 0.5) * 0.3, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.5 + Math.sin(progress * Math.PI) * 0.2, 0.05)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.06)
    camera.lookAt(0, 1.5, camera.position.z - 4)
  })

  return null
}

// ─── Station Panel (Html overlay in 3D) ──────────────────────────────────────

function StationPanel({ station, progress }: { station: Station; progress: number }) {
  const stationIndex = STATIONS.indexOf(station)
  const stationProgress = stationIndex / (STATIONS.length - 1)
  const distance = Math.abs(progress - stationProgress)
  const visible = distance < 0.15
  const opacity = visible ? Math.max(0, 1 - distance / 0.15) : 0

  if (opacity <= 0) return null

  const IconComp = station.Icon

  return (
    <group position={station.position}>
      <Html
        transform
        occlude={false}
        style={{
          opacity,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
        }}
        distanceFactor={4}
      >
        <div style={{
          width: '320px',
          background: 'rgba(8,10,14,0.92)',
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '16px',
          padding: '20px',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 60px rgba(201,168,76,0.05)',
        }}>
          {/* Panel header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', borderBottom: '1px solid rgba(201,168,76,0.1)', paddingBottom: '12px' }}>
            <IconComp size={18} color="#e8c97a" strokeWidth={1.5} />
            <div>
              <div style={{ fontSize: '13px', color: '#e8c97a', fontWeight: 500, letterSpacing: '0.5px' }}>{station.content.title}</div>
              <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', marginTop: '2px' }}>KITCHEN 2402</div>
            </div>
          </div>
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {station.content.items.map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 12px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{
                  width: '28px', height: '28px', borderRadius: '7px', flexShrink: 0,
                  background: `${item.statusColor}15`,
                  border: `1px solid ${item.statusColor}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: item.statusColor }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{item.name}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', marginTop: '2px' }}>{item.detail}</div>
                </div>
                <div style={{
                  fontSize: '9px', color: item.statusColor, fontWeight: 600,
                  background: `${item.statusColor}12`,
                  padding: '3px 8px', borderRadius: '6px',
                  border: `1px solid ${item.statusColor}25`,
                  whiteSpace: 'nowrap',
                }}>{item.status}</div>
              </div>
            ))}
          </div>
        </div>
      </Html>
    </group>
  )
}

// ─── 3D Scene Content ────────────────────────────────────────────────────────

function SceneContent({ progress }: { progress: number }) {
  return (
    <>
      <CameraController progress={progress} />
      <fog attach="fog" args={['#040608', 5, 22]} />
      <ambientLight intensity={0.15} color="#a8d8a8" />
      <SpotLights />
      <GoldPointLights />
      <KitchenFloor />
      <KitchenCeiling />
      <KitchenWalls />
      <CounterIsland />
      <ChefFigure />
      <CookingVessels />
      <Shelves />
      <Particles />
      {STATIONS.map((station) => (
        <StationPanel key={station.id} station={station} progress={progress} />
      ))}
    </>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function KitchenScene() {
  const [progress, setProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const delta = e.deltaY * 0.0008
    progressRef.current = Math.max(0, Math.min(1, progressRef.current + delta))
    setProgress(progressRef.current)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [handleWheel])

  // Determine active station index for bottom indicator
  const activeStation = Math.min(
    STATIONS.length - 1,
    Math.floor(progress * STATIONS.length)
  )

  return (
    <div ref={containerRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#040608' }}>
      {/* ══ 3D Canvas ══ */}
      <Canvas
        style={{ position: 'absolute', inset: 0 }}
        camera={{ position: [0, 1.5, 2], fov: 60, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: false }}
        shadows
      >
        <SceneContent progress={progress} />
      </Canvas>

      {/* ══ HEADER OVERLAY ══ */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30,
        padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'linear-gradient(180deg, rgba(4,6,8,0.95) 0%, transparent 100%)',
        pointerEvents: 'none',
      }}>
        <div>
          <div style={{ fontSize: '9px', letterSpacing: '4px', color: 'rgba(168,216,168,0.5)', textTransform: 'uppercase' }}>
            Private Culinary Experience
          </div>
          <div style={{ fontSize: '16px', color: '#a8d8a8', fontWeight: 200, letterSpacing: '2px', marginTop: '2px' }}>
            Kitchen 2402
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: '#10b981', boxShadow: '0 0 8px #10b981',
            animation: 'kPulse 2s ease-in-out infinite',
          }} />
          <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' }}>SYSTEM ACTIVE</span>
        </div>
      </div>

      {/* ══ SCROLL PROGRESS BAR ══ */}
      <div style={{
        position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
        width: '3px', height: '120px', background: 'rgba(255,255,255,0.05)',
        borderRadius: '2px', zIndex: 30, pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: `${progress * 100}%`,
          background: 'linear-gradient(180deg, #e8c97a, #c9a84c)',
          borderRadius: '2px',
          transition: 'height 0.1s ease-out',
          boxShadow: '0 0 8px rgba(201,168,76,0.3)',
        }} />
        {/* Station dots */}
        {STATIONS.map((_, i) => {
          const dotPos = (i / (STATIONS.length - 1)) * 100
          const isActive = i === activeStation
          return (
            <div key={i} style={{
              position: 'absolute', left: '50%', top: `${dotPos}%`,
              transform: 'translate(-50%, -50%)',
              width: isActive ? '8px' : '5px',
              height: isActive ? '8px' : '5px',
              borderRadius: '50%',
              background: isActive ? '#e8c97a' : 'rgba(255,255,255,0.15)',
              border: isActive ? '1px solid #e8c97a' : 'none',
              boxShadow: isActive ? '0 0 10px rgba(232,201,122,0.4)' : 'none',
              transition: 'all 0.3s ease',
            }} />
          )
        })}
      </div>

      {/* ══ STATION LABEL ══ */}
      <div style={{
        position: 'absolute', left: '24px', top: '50%', transform: 'translateY(-50%)',
        zIndex: 30, pointerEvents: 'none',
      }}>
        <div style={{
          fontSize: '8px', letterSpacing: '3px', color: 'rgba(232,201,122,0.5)',
          textTransform: 'uppercase', marginBottom: '4px',
        }}>
          Station {activeStation + 1}/{STATIONS.length}
        </div>
        <div style={{
          fontSize: '14px', color: '#e8c97a', fontWeight: 300, letterSpacing: '1px',
        }}>
          {STATIONS[activeStation].label}
        </div>
      </div>

      {/* ══ BOTTOM STATS BAR ══ */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 30,
        padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '40px',
        background: 'linear-gradient(0deg, rgba(4,6,8,0.95) 0%, transparent 100%)',
        pointerEvents: 'none',
      }}>
        {[
          { label: 'Active', value: '7', color: '#f59e0b' },
          { label: 'Avg Time', value: '14m', color: '#8b5cf6' },
          { label: 'Rating', value: '4.8★', color: '#e8c97a' },
          { label: 'Today', value: '43', color: '#10b981' },
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '14px', color: s.color, fontWeight: 500 }}>{s.value}</div>
            <div style={{ fontSize: '7px', color: 'rgba(255,255,255,0.25)', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ══ SCROLL HINT ══ */}
      {progress < 0.05 && (
        <div style={{
          position: 'absolute', bottom: '60px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 30, pointerEvents: 'none', textAlign: 'center',
          animation: 'fadeInUp 1s ease-out',
        }}>
          <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.2)', letterSpacing: '3px', textTransform: 'uppercase' }}>
            Scroll to explore kitchen
          </div>
        </div>
      )}

      {/* ══ CSS Animations ══ */}
      <style>{`
        @keyframes kPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  )
}
