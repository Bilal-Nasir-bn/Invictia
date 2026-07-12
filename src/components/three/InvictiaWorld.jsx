import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Html, Stars, Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

/* ----------------------------------------------------------
   INVICTIA 3D Mini World
   
   Scene Layout (top-down view):
   
        [LeadOrb] --→ [AIGate] --→ [BookingObject]
                                         |
                              [DashboardPanel]
   
   All objects float above a glowing platform disc.
   
   Performance notes:
   - Zero GLTF assets — all geometry is Three.js primitives
   - Low segment counts (8-16 max on curves)
   - Bloom is the only post-processing pass
   - emissive materials give "free" glow without extra lights
   ---------------------------------------------------------- */

// ---- Floating Platform ----
function FloatingPlatform() {
  const meshRef = useRef()
  const ringRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <group position={[0, -1.2, 0]}>
      {/* Main disc */}
      <mesh ref={meshRef} receiveShadow>
        <cylinderGeometry args={[3.5, 3.5, 0.12, 32]} />
        <meshStandardMaterial
          color="#0A1428"
          metalness={0.9}
          roughness={0.2}
          emissive="#001428"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Glowing edge ring */}
      <mesh>
        <torusGeometry args={[3.5, 0.04, 8, 64]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      {/* Inner ring */}
      <mesh>
        <torusGeometry args={[2.4, 0.02, 8, 64]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>
      {/* Grid lines on platform */}
      {[-1.5, 0, 1.5].map((x, i) => (
        <mesh key={`hx-${i}`} position={[x, 0.07, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.01, 0.01, 6]} />
          <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={0.5} toneMapped={false} />
        </mesh>
      ))}
      {[-1.5, 0, 1.5].map((z, i) => (
        <mesh key={`hz-${i}`} position={[0, 0.07, z]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.01, 0.01, 6]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.5} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

// ---- Lead Orb ----
function LeadOrb({ hovered, setHovered }) {
  const meshRef = useRef()
  const glowRef = useRef()
  const [scale, setScale] = useState(1)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t * 1.2) * 0.15
      meshRef.current.rotation.y = t * 0.8
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.08)
    }
    setScale(THREE.MathUtils.lerp(scale, hovered === 'orb' ? 1.3 : 1, 0.1))
  })

  return (
    <group position={[-2.6, 0.1, 0]} scale={scale}>
      {/* Core orb */}
      <mesh
        ref={meshRef}
        onPointerEnter={(e) => { e.stopPropagation(); setHovered('orb') }}
        onPointerLeave={() => setHovered(null)}
        castShadow
      >
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={hovered === 'orb' ? 3 : 1.5}
          toneMapped={false}
          metalness={0.3}
          roughness={0.1}
        />
        {hovered === 'orb' && (
          <Html distanceFactor={8} center>
            <div style={{
              background: 'rgba(5, 8, 16, 0.92)',
              border: '1px solid #00D4FF55',
              borderRadius: 8,
              padding: '6px 12px',
              color: '#00D4FF',
              fontSize: 11,
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(8px)',
              pointerEvents: 'none',
            }}>
              📥 Inbound Lead
            </div>
          </Html>
        )}
      </mesh>
      {/* Outer glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.55, 12, 12]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={0.3}
          transparent
          opacity={0.08}
          toneMapped={false}
        />
      </mesh>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 3, 0, Math.PI / 6]}>
        <torusGeometry args={[0.6, 0.02, 6, 32]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={1} toneMapped={false} />
      </mesh>
    </group>
  )
}

// ---- AI Gate / Portal ----
function AIGate({ hovered, setHovered }) {
  const outerRef = useRef()
  const innerRef = useRef()
  const [scale, setScale] = useState(1)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (outerRef.current) outerRef.current.rotation.z = t * 0.6
    if (innerRef.current) innerRef.current.rotation.z = -t * 0.9
    setScale(THREE.MathUtils.lerp(scale, hovered === 'gate' ? 1.25 : 1, 0.08))
  })

  return (
    <group
      position={[0, 0.1, 0]}
      scale={scale}
      onPointerEnter={(e) => { e.stopPropagation(); setHovered('gate') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Outer rotating ring */}
      <mesh ref={outerRef}>
        <torusGeometry args={[0.55, 0.05, 8, 32]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={hovered === 'gate' ? 4 : 2}
          toneMapped={false}
        />
      </mesh>
      {/* Inner counter-rotating ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[0.38, 0.03, 8, 32]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={hovered === 'gate' ? 3 : 1.5}
          toneMapped={false}
        />
      </mesh>
      {/* Center core */}
      <mesh>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={hovered === 'gate' ? 5 : 3}
          toneMapped={false}
        />
      </mesh>
      {/* 3 spoke lines */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
          <boxGeometry args={[0.52, 0.015, 0.015]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={1} toneMapped={false} />
        </mesh>
      ))}
      {hovered === 'gate' && (
        <Html distanceFactor={8} center position={[0, 0.9, 0]}>
          <div style={{
            background: 'rgba(5, 8, 16, 0.92)',
            border: '1px solid #8B5CF655',
            borderRadius: 8,
            padding: '6px 12px',
            color: '#8B5CF6',
            fontSize: 11,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            backdropFilter: 'blur(8px)',
            pointerEvents: 'none',
          }}>
            🤖 AI Qualification Gate
          </div>
        </Html>
      )}
    </group>
  )
}

// ---- Booking Calendar Object ----
function BookingObject({ hovered, setHovered }) {
  const groupRef = useRef()
  const [scale, setScale] = useState(1)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.9 + 1.5) * 0.12
    }
    setScale(THREE.MathUtils.lerp(scale, hovered === 'booking' ? 1.25 : 1, 0.08))
  })

  return (
    <group
      ref={groupRef}
      position={[2.6, 0.1, 0]}
      scale={scale}
      onPointerEnter={(e) => { e.stopPropagation(); setHovered('booking') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Calendar body */}
      <mesh>
        <boxGeometry args={[0.7, 0.78, 0.08]} />
        <meshStandardMaterial
          color="#0D1526"
          metalness={0.8}
          roughness={0.2}
          emissive="#002244"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Top bar (calendar header) */}
      <mesh position={[0, 0.28, 0.05]}>
        <boxGeometry args={[0.7, 0.2, 0.02]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={hovered === 'booking' ? 3 : 1.5}
          toneMapped={false}
        />
      </mesh>
      {/* Calendar grid dots */}
      {[[-0.18, 0.05], [0, 0.05], [0.18, 0.05],
        [-0.18, -0.1], [0, -0.1], [0.18, -0.1],
        [-0.18, -0.25], [0, -0.25]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.05]}>
          <boxGeometry args={[0.08, 0.08, 0.01]} />
          <meshStandardMaterial
            color={i === 4 ? '#00D4FF' : '#8B5CF6'}
            emissive={i === 4 ? '#00D4FF' : '#8B5CF6'}
            emissiveIntensity={i === 4 ? 3 : 1}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Outer border glow */}
      <mesh>
        <boxGeometry args={[0.74, 0.82, 0.06]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={hovered === 'booking' ? 0.5 : 0.15}
          transparent
          opacity={0.15}
          toneMapped={false}
          wireframe
        />
      </mesh>
      {hovered === 'booking' && (
        <Html distanceFactor={8} center position={[0, 0.8, 0]}>
          <div style={{
            background: 'rgba(5, 8, 16, 0.92)',
            border: '1px solid #00D4FF55',
            borderRadius: 8,
            padding: '6px 12px',
            color: '#00D4FF',
            fontSize: 11,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            backdropFilter: 'blur(8px)',
            pointerEvents: 'none',
          }}>
            📅 Auto-Booked Call
          </div>
        </Html>
      )}
    </group>
  )
}

// ---- Dashboard Panel ----
function DashboardPanel({ hovered, setHovered }) {
  const groupRef = useRef()
  const [scale, setScale] = useState(1)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.08
      groupRef.current.position.y = Math.sin(t * 0.7 + 2) * 0.1 + 0.4
    }
    setScale(THREE.MathUtils.lerp(scale, hovered === 'dashboard' ? 1.2 : 1, 0.08))
  })

  return (
    <group
      ref={groupRef}
      position={[0, 0.4, -1.8]}
      rotation={[-0.15, 0, 0]}
      scale={scale}
      onPointerEnter={(e) => { e.stopPropagation(); setHovered('dashboard') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Panel body */}
      <mesh>
        <planeGeometry args={[2.4, 1.4]} />
        <meshStandardMaterial
          color="#060D1F"
          metalness={0.8}
          roughness={0.15}
          emissive="#000820"
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* Panel border glow */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[2.48, 1.48]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={hovered === 'dashboard' ? 0.8 : 0.3}
          transparent
          opacity={0.25}
          toneMapped={false}
        />
      </mesh>
      {/* Mock bar chart bars */}
      {[0.4, 0.7, 0.55, 0.85, 0.6, 0.9].map((h, i) => (
        <mesh key={i} position={[-0.85 + i * 0.34, -0.35 + h * 0.35, 0.01]}>
          <boxGeometry args={[0.18, h * 0.7, 0.02]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#00D4FF' : '#8B5CF6'}
            emissive={i % 2 === 0 ? '#00D4FF' : '#8B5CF6'}
            emissiveIntensity={hovered === 'dashboard' ? 2.5 : 1.2}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Header line */}
      <mesh position={[0, 0.55, 0.01]}>
        <boxGeometry args={[2.0, 0.04, 0.01]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      {/* Metric circles */}
      {[[-0.7, 0.3], [0, 0.3], [0.7, 0.3]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.01]}>
          <circleGeometry args={[0.14, 12]} />
          <meshStandardMaterial
            color={['#00D4FF', '#8B5CF6', '#00D4FF'][i]}
            emissive={['#00D4FF', '#8B5CF6', '#00D4FF'][i]}
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Stand */}
      <mesh position={[0, -0.9, 0.1]} rotation={[0.3, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.08, 0.4, 8]} />
        <meshStandardMaterial color="#0D1526" metalness={0.9} roughness={0.2} />
      </mesh>
      {hovered === 'dashboard' && (
        <Html distanceFactor={8} center position={[0, 1.0, 0]}>
          <div style={{
            background: 'rgba(5, 8, 16, 0.92)',
            border: '1px solid #8B5CF655',
            borderRadius: 8,
            padding: '6px 12px',
            color: '#8B5CF6',
            fontSize: 11,
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            backdropFilter: 'blur(8px)',
            pointerEvents: 'none',
          }}>
            📊 Live Analytics Summary
          </div>
        </Html>
      )}
    </group>
  )
}

// ---- Connection Beam (lead path) ----
function ConnectionBeam({ from, to, color = '#00D4FF' }) {
  const points = [
    new THREE.Vector3(...from),
    new THREE.Vector3((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 0.3, (from[2] + to[2]) / 2),
    new THREE.Vector3(...to),
  ]
  const curve = new THREE.QuadraticBezierCurve3(...points)
  const positions = curve.getPoints(20)

  const lineRef = useRef()
  useFrame((state) => {
    if (lineRef.current?.material) {
      lineRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  return (
    <line ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(positions.flatMap(p => [p.x, p.y, p.z])), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={0.4} toneMapped={false} />
    </line>
  )
}

// ---- Ambient Particles ----
function AmbientParticles() {
  const particlesRef = useRef()
  const count = 180

  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const r = 2 + Math.random() * 3
      pos[i * 3]     = Math.cos(theta) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3
      pos[i * 3 + 2] = Math.sin(theta) * r
    }
    return pos
  }, [])

  const colors = React.useMemo(() => {
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const isBlue = Math.random() > 0.4
      col[i * 3]     = isBlue ? 0   : 0.545
      col[i * 3 + 1] = isBlue ? 0.831 : 0.361
      col[i * 3 + 2] = isBlue ? 1   : 0.965
    }
    return col
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.04
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        toneMapped={false}
        sizeAttenuation
      />
    </points>
  )
}

// ---- Main Scene ----
function Scene({ compact = false }) {
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
    return () => { document.body.style.cursor = 'auto' }
  }, [hovered])

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 4, 0]} intensity={1} color="#00D4FF" distance={10} />
      <pointLight position={[-3, 2, 2]} intensity={0.5} color="#8B5CF6" distance={8} />
      <pointLight position={[3, 1, -2]} intensity={0.4} color="#00D4FF" distance={8} />

      <FloatingPlatform />
      <LeadOrb hovered={hovered} setHovered={setHovered} />
      <AIGate hovered={hovered} setHovered={setHovered} />
      <BookingObject hovered={hovered} setHovered={setHovered} />
      <DashboardPanel hovered={hovered} setHovered={setHovered} />

      {/* Connection beams */}
      <ConnectionBeam from={[-2.2, 0.1, 0]} to={[-0.6, 0.1, 0]} color="#00D4FF" />
      <ConnectionBeam from={[0.6, 0.1, 0]} to={[2.2, 0.1, 0]} color="#8B5CF6" />
      <ConnectionBeam from={[0, 0.1, 0]} to={[0, 0.5, -1.4]} color="#00D4FF" />

      {!compact && <AmbientParticles />}
      {!compact && (
        <Stars radius={30} depth={20} count={500} factor={2} saturation={0} fade speed={0.5} />
      )}

      {/* Post-processing: Bloom only for performance */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          intensity={compact ? 0.8 : 1.5}
          mipmapBlur
        />
      </EffectComposer>
    </>
  )
}

// ---- Main Export: InvictiaWorld ----
export default function InvictiaWorld({ compact = false }) {
  return (
    <Canvas
      camera={{ position: [0, 3.5, 7.5], fov: 45 }}
      dpr={[1, compact ? 1.5 : 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene compact={compact} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        dampingFactor={0.05}
        enableDamping
      />
    </Canvas>
  )
}
