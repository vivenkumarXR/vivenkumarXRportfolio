import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber'
import { OrbitControls, Text, Sparkles, useGLTF } from '@react-three/drei'
import { XR, type XRStore } from '@react-three/xr'
import * as THREE from 'three'
import type { Digest } from '../../hooks/useDigest'

const ACID = '#ccff00'
const BONE = '#f2f0ea'
const GRAPHITE = '#8a8a93'
const PANEL = '#0c0c0e'

// served from this site, so the labels don't depend on an outside font server
const FONT = '/fonts/space-grotesk-latin-500-normal.woff'

/* ————— grabbable holographic project card ————— */
function HoloCard({
  position,
  title,
  tag,
}: {
  position: [number, number, number]
  title: string
  tag: string
}) {
  const ref = useRef<THREE.Group>(null)
  const home = useMemo(() => new THREE.Vector3(...position), [position])
  const target = useRef(home.clone())
  const dragging = useRef(false)
  const [hovered, setHovered] = useState(false)
  // drag along the card's own depth plane
  const dragPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), -position[2]),
    [position]
  )
  const hit = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const g = ref.current
    if (!g) return
    if (!dragging.current) target.current.lerp(home, 0.045)
    g.position.lerp(target.current, 0.18)
    // idle float
    g.position.y += Math.sin(state.clock.elapsedTime * 1.3 + home.x * 4) * 0.0012
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, hovered ? 0.14 : 0, 0.1)
  })

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    dragging.current = true
    ;(e.target as Element)?.setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging.current) return
    if (e.ray.intersectPlane(dragPlane, hit)) target.current.copy(hit)
  }
  const onUp = () => {
    dragging.current = false
  }

  return (
    <group ref={ref} position={position}>
      <mesh
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <planeGeometry args={[1.05, 0.6]} />
        <meshBasicMaterial color={PANEL} transparent opacity={0.88} side={THREE.DoubleSide} />
      </mesh>
      {/* hologram frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(1.05, 0.6)]} />
        <lineBasicMaterial color={hovered ? ACID : '#3a3f1a'} />
      </lineSegments>
      <Text
        font={FONT}
        position={[-0.46, 0.1, 0.01]}
        fontSize={0.075}
        color={BONE}
        anchorX="left"
        anchorY="middle"
        maxWidth={0.92}
      >
        {title}
      </Text>
      <Text
        font={FONT}
        position={[-0.46, -0.17, 0.01]}
        fontSize={0.042}
        color={ACID}
        anchorX="left"
        anchorY="middle"
        letterSpacing={0.15}
      >
        {tag}
      </Text>
    </group>
  )
}

/* ————— poke button that spins the mini globe ————— */
function MiniGlobe({ position }: { position: [number, number, number] }) {
  const { scene } = useGLTF('/planet/scene.gltf')
  // hero globe owns the cached scene — clone for this canvas
  const globe = useMemo(() => scene.clone(true), [scene])
  const ref = useRef<THREE.Group>(null)
  const speed = useRef(0.15)
  const [active, setActive] = useState(false)
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    speed.current = THREE.MathUtils.lerp(speed.current, active ? 2.4 : 0.15, 0.05)
    g.rotation.y += speed.current * delta
  })

  return (
    <group position={position}>
      <group ref={ref}>
        <primitive object={globe} scale={0.28} />
      </group>
      {/* poke button — flat face toward the camera so the hitbox matches what you see */}
      <mesh
        position={[0, -0.52, 0.25]}
        rotation-x={Math.PI / 2}
        onClick={(e) => {
          e.stopPropagation()
          setActive((v) => !v)
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[0.1, 0.1, 0.04, 32]} />
        <meshStandardMaterial
          color={active ? ACID : hovered ? '#2e3a06' : '#1c1c1e'}
          emissive={active ? ACID : hovered ? '#8aa000' : '#000000'}
          emissiveIntensity={active ? 0.9 : 0.8}
        />
      </mesh>
      {/* lime ring so the button reads as a target */}
      <mesh position={[0, -0.52, 0.23]}>
        <torusGeometry args={[0.13, 0.006, 12, 48]} />
        <meshBasicMaterial color={hovered || active ? ACID : '#3a3f1a'} />
      </mesh>
      <Text
        font={FONT}
        position={[0, -0.72, 0.25]}
        fontSize={0.04}
        color={hovered || active ? ACID : GRAPHITE}
        anchorX="center"
        letterSpacing={0.2}
      >
        {active ? 'SPIN: ON' : 'POKE ME'}
      </Text>
    </group>
  )
}

/* ————— jetson box: heartbeat LED and readings come from the real digest feed ————— */
function JetsonBox({ position, digest }: { position: [number, number, number]; digest: Digest }) {
  const led = useRef<THREE.MeshStandardMaterial>(null)
  const online = digest.status === 'live'
  const { tokensPerS, tempC } = digest.telemetry
  const lastRun = digest.lastRun ? `LAST RUN ${digest.lastRun}` : ''
  const readings = [
    tokensPerS !== null && `TOKENS/S ${tokensPerS.toFixed(1)}`,
    tempC !== null && `TEMP ${tempC.toFixed(1)}°C`,
  ].filter(Boolean)

  useFrame((state) => {
    if (!led.current) return
    led.current.emissiveIntensity = online ? 1.2 + Math.sin(state.clock.elapsedTime * 4) * 1.0 : 0
  })

  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.42, 0.16, 0.3]} />
        <meshStandardMaterial color="#141416" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* heartbeat LED */}
      <mesh position={[0.16, 0.05, 0.16]}>
        <sphereGeometry args={[0.016, 12, 12]} />
        <meshStandardMaterial ref={led} color={online ? ACID : '#2a2a2e'} emissive={ACID} emissiveIntensity={0} />
      </mesh>
      <Text font={FONT} position={[0, 0.2, 0]} fontSize={0.045} color={BONE} anchorX="center" letterSpacing={0.12}>
        {online ? 'JETSON ORIN — DIGEST ONLINE' : 'JETSON ORIN — DIGEST OFFLINE'}
      </Text>
      <Text font={FONT} position={[0, 0.13, 0]} fontSize={0.033} color={GRAPHITE} anchorX="center" letterSpacing={0.1}>
        {online && readings.length ? readings.join(' · ') : lastRun}
      </Text>
    </group>
  )
}

/* ————— the desk ————— */
function DeskScene({ digest }: { digest: Digest }) {
  return (
    <>
      <fog attach="fog" args={['#050505', 4, 14]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 2]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 2.2, -1]} intensity={2} color={ACID} distance={8} />

      {/* floor grid */}
      <gridHelper args={[14, 34, '#2e3a06', '#131315']} position={[0, 0, -1]} />

      {/* hologram dust */}
      <Sparkles count={70} scale={[3.4, 1.6, 2]} position={[0, 1.5, -1]} size={1.6} speed={0.3} color={ACID} />

      {/* grabbable project holograms */}
      <HoloCard position={[-1.15, 1.7, -1.25]} title="Voice AI Agent" tag="LOCAL LLM · INTERRUPTIBLE" />
      <HoloCard position={[-1.05, 0.95, -1.05]} title="AR Workbench" tag="IOT × AUGMENTED REALITY" />
      <HoloCard position={[1.15, 1.65, -1.25]} title="Director's Vault" tag="VIDEO SEARCH ON A JETSON" />

      {/* mini globe on its pedestal */}
      <MiniGlobe position={[0, 1.45, -1.6]} />

      {/* the jetson on the desk */}
      <JetsonBox position={[1.05, 0.86, -0.95]} digest={digest} />

      {/* hint floating near the floor */}
      <Text font={FONT} position={[0, 0.32, -0.7]} fontSize={0.045} color={GRAPHITE} anchorX="center" letterSpacing={0.25}>
        DRAG THE HOLOGRAMS · POKE THE BUTTON
      </Text>
    </>
  )
}

export default function SpatialDesk({ store, digest }: { store: XRStore; digest: Digest }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true }}
      camera={{ fov: 50, near: 0.1, far: 60, position: [0, 1.6, 1.3] }}
    >
      <Suspense fallback={null}>
        <XR store={store}>
          <DeskScene digest={digest} />
        </XR>
        <OrbitControls
          target={[0, 1.25, -1.1]}
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI * 0.22}
          maxPolarAngle={Math.PI * 0.58}
        />
      </Suspense>
    </Canvas>
  )
}

useGLTF.preload('/planet/scene.gltf')
