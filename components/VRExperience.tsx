'use client'
import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { XR, createXRStore } from '@react-three/xr'
import { Environment, Text, useTexture } from '@react-three/drei'
import { useGuest } from './GuestContext'

const xrStore = createXRStore()

function HotelLobby() {
  const { guestName } = useGuest()

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a14" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#050510" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.25, -5]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#08081a" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-10, 1.25, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#06060f" />
      </mesh>

      {/* Right wall */}
      <mesh position={[10, 1.25, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#06060f" />
      </mesh>

      {/* Reception desk */}
      <mesh position={[0, 0, -3]} castShadow>
        <boxGeometry args={[4, 1.1, 0.8]} />
        <meshStandardMaterial color="#1a1428" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Desk top gold trim */}
      <mesh position={[0, 0.56, -3]}>
        <boxGeometry args={[4.05, 0.02, 0.82]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.1} emissive="#c9a84c" emissiveIntensity={0.2} />
      </mesh>

      {/* Welcome text floating */}
      <Text
        position={[0, 2.5, -4.9]}
        fontSize={0.3}
        color="#e8c97a"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        GROOVIZ HOTEL
      </Text>
      <Text
        position={[0, 2.1, -4.9]}
        fontSize={0.12}
        color="#c9a84c"
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        Intelligent Hospitality
      </Text>

      {/* Guest welcome sign */}
      <group position={[2.5, 1.8, -4.8]}>
        <mesh>
          <planeGeometry args={[2, 1]} />
          <meshStandardMaterial color="#0a0a1a" transparent opacity={0.9} />
        </mesh>
        <Text
          position={[0, 0.25, 0.01]}
          fontSize={0.08}
          color="#c9a84c"
          anchorX="center"
        >
          WELCOME
        </Text>
        <Text
          position={[0, 0, 0.01]}
          fontSize={0.15}
          color="#e8c97a"
          anchorX="center"
        >
          {guestName || 'Guest'}
        </Text>
        <Text
          position={[0, -0.25, 0.01]}
          fontSize={0.07}
          color="rgba(255,255,255,0.5)"
          anchorX="center"
        >
          Suite 2401 · Floor 24
        </Text>
      </group>

      {/* Elevator doors (left) */}
      <mesh position={[-0.55, 0.75, -4.95]} castShadow>
        <boxGeometry args={[1, 2.5, 0.05]} />
        <meshStandardMaterial color="#1c1830" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Elevator doors (right) */}
      <mesh position={[0.55, 0.75, -4.95]} castShadow>
        <boxGeometry args={[1, 2.5, 0.05]} />
        <meshStandardMaterial color="#1c1830" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Elevator frame */}
      <mesh position={[0, 0.75, -4.98]}>
        <boxGeometry args={[2.3, 2.7, 0.02]} />
        <meshStandardMaterial color="#c9a84c" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Floor indicator above elevator */}
      <Text
        position={[0, 2.3, -4.93]}
        fontSize={0.15}
        color="#e8c97a"
      >
        24
      </Text>

      {/* Pillars */}
      {[-4, -2, 2, 4].map((x) => (
        <mesh key={x} position={[x, 1.25, -2]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 3.5, 16]} />
          <meshStandardMaterial color="#1a1428" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}

      {/* Gold ceiling light strips */}
      <mesh position={[0, 3.45, -2.5]}>
        <boxGeometry args={[8, 0.02, 0.1]} />
        <meshStandardMaterial color="#c9a84c" emissive="#c9a84c" emissiveIntensity={2} />
      </mesh>

      {/* Suite door (corridor) */}
      <group position={[-3, 0.75, -4.9]}>
        <mesh>
          <boxGeometry args={[1, 2.2, 0.06]} />
          <meshStandardMaterial color="#161228" metalness={0.3} roughness={0.6} />
        </mesh>
        <Text position={[0, 0.5, 0.04]} fontSize={0.12} color="#e8c97a">
          2401
        </Text>
        <Text position={[0, 0.75, 0.04]} fontSize={0.05} color="#c9a84c">
          SUITE
        </Text>
      </group>

      {/* Ambient lighting */}
      <ambientLight intensity={0.15} color="#c9a84c" />
      <pointLight position={[0, 3, -2]} intensity={1.5} color="#c9a84c" distance={10} decay={2} castShadow />
      <pointLight position={[0, 3, 0]} intensity={0.8} color="#6488ff" distance={8} decay={2} />
      <spotLight position={[0, 3.4, -3]} angle={0.4} penumbra={0.5} intensity={2} color="#c9a84c" target-position={[0, 0, -3]} castShadow />
    </group>
  )
}

export default function VRExperience({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#000' }}>
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute', top: 20, right: 20, zIndex: 10000,
          background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.5)',
          color: '#e8c97a', padding: '10px 20px', borderRadius: '8px',
          fontSize: '14px', cursor: 'pointer', letterSpacing: '2px',
          backdropFilter: 'blur(10px)',
        }}
      >
        ✕ EXIT VR
      </button>

      {/* Enter VR button */}
      <button
        onClick={() => xrStore.enterVR()}
        style={{
          position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
          zIndex: 10000, background: 'rgba(201,168,76,0.3)', border: '1px solid rgba(201,168,76,0.6)',
          color: '#e8c97a', padding: '14px 32px', borderRadius: '10px',
          fontSize: '16px', cursor: 'pointer', letterSpacing: '3px',
          backdropFilter: 'blur(10px)', fontWeight: '500',
        }}
      >
        🥽 ENTER VR HEADSET
      </button>

      <Canvas shadows camera={{ position: [0, 1.6, 3], fov: 70 }}>
        <XR store={xrStore}>
          <Suspense fallback={null}>
            <HotelLobby />
          </Suspense>
        </XR>
      </Canvas>
    </div>
  )
}
