import {
  Component,
  useMemo,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'

function readCssColor(varName: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
  return val || fallback
}

function HouseSVGBuild({ stage }: { stage: 0 | 1 | 2 | 3 | 4 | 5 }) {
  const hasFrame = stage >= 1
  const hasWalls = stage >= 2
  const hasRoof = stage >= 3
  const hasDecor = stage >= 4
  const isLit = stage >= 5

  return (
    <div
      className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-xl border border-line"
      style={{ background: 'color-mix(in srgb, var(--fg) 2%, var(--bg))' }}
      aria-label={`Product build stage ${stage + 1} of 6`}
    >
      <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]" fill="none">
        {/* Subtle blueprint grid */}
        <defs>
          <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="var(--accent)" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="240" fill="url(#bp-grid)" />

        {/* Ground line */}
        <line x1="36" y1="192" x2="324" y2="192" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.5" />

        {/* Stage 0: Blueprint foundation outline */}
        <motion.path
          d="M 96 192 L 96 184 L 264 184 L 264 192 Z"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          style={{ transformOrigin: '180px 188px' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Stage 1: Structural frame */}
        <AnimatePresence>
          {hasFrame && (
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect x="108" y="108" width="144" height="76" stroke="var(--fg)" strokeOpacity="0.5" strokeWidth="2.5" />
              <line x1="180" y1="108" x2="180" y2="184" stroke="var(--fg)" strokeOpacity="0.28" strokeWidth="1.5" />
              <path d="M 94 108 L 180 54 L 266 108" stroke="var(--fg)" strokeOpacity="0.55" strokeWidth="2.5" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Stage 2: Solid walls */}
        <AnimatePresence>
          {hasWalls && (
            <motion.g
              initial={{ opacity: 0, scaleY: 0.2 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0 }}
              style={{ transformOrigin: '180px 184px' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect x="108" y="108" width="144" height="76" fill="color-mix(in srgb, var(--fg) 10%, var(--bg))" stroke="var(--fg)" strokeOpacity="0.3" strokeWidth="1.5" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Stage 3: Roof, door & window */}
        <AnimatePresence>
          {hasRoof && (
            <motion.g
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <path d="M 90 110 L 180 50 L 270 110 Z" fill="var(--accent)" fillOpacity="0.88" stroke="var(--accent)" strokeWidth="2" />
              {/* Door */}
              <rect x="132" y="138" width="28" height="46" rx="2" fill="#78563f" />
              <circle cx="154" cy="162" r="2.2" fill="#e8c882" />
              {/* Window */}
              <motion.rect
                x="192"
                y="128"
                width="38"
                height="34"
                rx="2"
                animate={{
                  fill: isLit ? '#ffd07d' : '#9eb0b5',
                  filter: isLit ? 'drop-shadow(0 0 10px rgba(255,190,85,0.8))' : 'none',
                }}
                stroke="#594b40"
                strokeWidth="2.5"
              />
              <line x1="211" y1="128" x2="211" y2="162" stroke="#594b40" strokeWidth="1.8" />
              <line x1="192" y1="145" x2="230" y2="145" stroke="#594b40" strokeWidth="1.8" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Stage 4: Landscaping & path */}
        <AnimatePresence>
          {hasDecor && (
            <motion.g
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left tree */}
              <rect x="68" y="160" width="6" height="32" rx="2" fill="#63452e" />
              <circle cx="71" cy="148" r="16" fill="#557b55" />
              {/* Right tree */}
              <rect x="286" y="160" width="6" height="32" rx="2" fill="#63452e" />
              <circle cx="289" cy="148" r="16" fill="#68865a" />
              {/* Bushes */}
              <circle cx="102" cy="184" r="9" fill="#5e7f54" />
              <circle cx="258" cy="184" r="9" fill="#5e7f54" />
              {/* Pathway */}
              <path d="M 134 192 L 158 192 L 166 206 L 126 206 Z" fill="var(--accent)" fillOpacity="0.28" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Stage 5: Warm live glow */}
        <AnimatePresence>
          {isLit && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <circle cx="211" cy="145" r="38" fill="#ffc66b" fillOpacity="0.16" />
              <circle cx="88" cy="180" r="4" fill="#ffd98a" />
              <circle cx="272" cy="180" r="4" fill="#ffd98a" />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      <span className="absolute bottom-2.5 right-3 rounded-full border border-line bg-bg/80 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-muted">
        Stage {stage + 1} / 6
      </span>
    </div>
  )
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('WebGL fallback rendered in Skills:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function HouseScene({
  stage,
}: {
  stage: 0 | 1 | 2 | 3 | 4 | 5
  stepIndex: number
}) {
  const rootRef = useRef<THREE.Group>(null)
  const blueprintRef = useRef<THREE.Group>(null)
  const frameRef = useRef<THREE.Group>(null)
  const wallsRef = useRef<THREE.Group>(null)
  const roofRef = useRef<THREE.Group>(null)
  const decorRef = useRef<THREE.Group>(null)
  const elapsedRef = useRef(0)

  const accentHex = useMemo(() => readCssColor('--accent', '#d6a16a'), [])
  const bgHex = useMemo(() => readCssColor('--bg', '#171614'), [])

  const isStructure = stage >= 1
  const hasConcrete = stage >= 2
  const isFinished = stage >= 3
  const hasDecor = stage >= 4
  const isLit = stage >= 5

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    elapsedRef.current += dt
    const t = elapsedRef.current

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.48 + Math.sin(t * 0.25) * 0.035,
        dt * 2
      )
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        Math.sin(t * 0.7) * 0.015,
        dt * 2
      )
    }

    const reveal = (ref: RefObject<THREE.Group | null>, visible: boolean, speed = 4) => {
      if (!ref.current) return
      const target = visible ? 1 : 0.001
      ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, target, dt * speed)
      ref.current.visible = ref.current.scale.y > 0.005
    }

    reveal(blueprintRef, stage === 0, 10)
    reveal(frameRef, isStructure, 10)
    reveal(wallsRef, hasConcrete, 9)
    reveal(roofRef, isFinished, 9)
    reveal(decorRef, hasDecor, 8)

    if (decorRef.current && isLit) {
      decorRef.current.position.y = 0.04 + Math.sin(t * 1.2) * 0.008
    }
  })

  const Beam = ({
    position,
    size,
    color = '#a5a8a8',
  }: {
    position: [number, number, number]
    size: [number, number, number]
    color?: string
  }) => (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.55} roughness={0.38} />
    </mesh>
  )

  const BlueprintLine = ({
    position,
    size,
  }: {
    position: [number, number, number]
    size: [number, number, number]
  }) => (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={accentHex} />
    </mesh>
  )

  const wallMaterial = isFinished ? '#e9e0d3' : '#77766f'
  const roofMaterial = isFinished ? accentHex : '#77766f'
  const trimMaterial = '#59493d'

  return (
    <>
      <color attach="background" args={[bgHex]} />
      <ambientLight intensity={0.75} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={isLit ? 2.4 : 1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-4, 4, -4]} intensity={0.8} color={accentHex} />

      {isLit && (
        <>
          <pointLight position={[0, 2, 1.8]} color="#ffbd78" intensity={2.5} distance={7} />
          <pointLight position={[0, 2, -1]} color="#ffcf94" intensity={1.5} distance={5} />
        </>
      )}

      <group ref={rootRef} position={[0, -0.45, 0]} rotation={[0, -0.48, 0]}>
        <mesh position={[0, -0.09, 0]} receiveShadow>
          <boxGeometry args={[4.8, 0.18, 4.1]} />
          <meshStandardMaterial color="#282724" roughness={0.75} />
        </mesh>

        <gridHelper args={[4.5, 18, accentHex, '#514a40']} position={[0, 0.005, 0]} />

        <group ref={blueprintRef} position={[0, 0.025, 0]}>
          <BlueprintLine position={[0, 0.02, -1.3]} size={[3.3, 0.025, 0.025]} />
          <BlueprintLine position={[0, 0.02, 1.3]} size={[3.3, 0.025, 0.025]} />
          <BlueprintLine position={[-1.65, 0.02, 0]} size={[0.025, 0.025, 2.6]} />
          <BlueprintLine position={[1.65, 0.02, 0]} size={[0.025, 0.025, 2.6]} />
          <BlueprintLine position={[-0.35, 0.02, 0]} size={[0.025, 0.025, 2.6]} />
          <BlueprintLine position={[0.55, 0.02, 0.35]} size={[1.8, 0.025, 0.025]} />
        </group>

        {isStructure && (
          <group position={[0, 0.11, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.55, 0.22, 2.9]} />
              <meshStandardMaterial color="#99948b" roughness={0.85} />
            </mesh>
          </group>
        )}

        <group ref={frameRef} position={[0, 0.22, 0]}>
          {[-1.5, 1.5].map((x) =>
            [-1.15, 1.15].map((z) => (
              <Beam key={`${x}-${z}`} position={[x, 0.9, z]} size={[0.13, 1.6, 0.13]} />
            ))
          )}
          <Beam position={[0, 1.7, -1.15]} size={[3.15, 0.12, 0.12]} />
          <Beam position={[0, 1.7, 1.15]} size={[3.15, 0.12, 0.12]} />
          <Beam position={[-1.5, 1.7, 0]} size={[0.12, 0.12, 2.3]} />
          <Beam position={[1.5, 1.7, 0]} size={[0.12, 0.12, 2.3]} />
          <Beam position={[0, 2.55, 0]} size={[0.12, 0.12, 2.9]} />
        </group>

        <group ref={wallsRef} position={[0, 0.22, 0]}>
          <Beam position={[0, 0.9, -1.12]} size={[3.0, 1.58, 0.12]} color={wallMaterial} />
          <Beam position={[-1.48, 0.9, 0]} size={[0.12, 1.58, 2.35]} color={wallMaterial} />
          <Beam position={[1.48, 0.9, 0]} size={[0.12, 1.58, 2.35]} color={wallMaterial} />
          <Beam position={[-1.05, 0.9, 1.12]} size={[0.9, 1.58, 0.12]} color={wallMaterial} />
          <Beam position={[1.05, 0.9, 1.12]} size={[0.9, 1.58, 0.12]} color={wallMaterial} />
          <Beam position={[0, 1.68, 1.12]} size={[1.25, 0.14, 0.12]} color={wallMaterial} />
        </group>

        <group ref={roofRef} position={[0, 0.22, 0]}>
          <mesh position={[-0.78, 2.3, 0]} rotation={[0, 0, 0.42]} castShadow receiveShadow>
            <boxGeometry args={[2.05, 0.15, 3.15]} />
            <meshStandardMaterial color={roofMaterial} roughness={0.4} metalness={0.12} />
          </mesh>
          <mesh position={[0.78, 2.3, 0]} rotation={[0, 0, -0.42]} castShadow receiveShadow>
            <boxGeometry args={[2.05, 0.15, 3.15]} />
            <meshStandardMaterial color={roofMaterial} roughness={0.4} metalness={0.12} />
          </mesh>
          <mesh position={[0, 2.75, 0]}>
            <boxGeometry args={[0.13, 0.13, 3.2]} />
            <meshStandardMaterial color={trimMaterial} />
          </mesh>
          <mesh position={[-1.05, 0.75, 1.205]} castShadow>
            <boxGeometry args={[0.55, 1.05, 0.08]} />
            <meshStandardMaterial color="#78563f" roughness={0.55} />
          </mesh>
          <mesh position={[0.85, 1.0, 1.19]}>
            <boxGeometry args={[0.65, 0.65, 0.035]} />
            <meshStandardMaterial
              color={isLit ? '#ffc66b' : '#8ca2a5'}
              emissive={isLit ? '#ffad42' : '#263c43'}
              emissiveIntensity={isLit ? 1.8 : 0.2}
              metalness={0.25}
              roughness={0.18}
            />
          </mesh>
        </group>

        <group ref={decorRef} position={[0, 0.04, 0]}>
          {[-1.65, 1.65].map((x) => (
            <group key={x} position={[x, 0.1, 1.4]}>
              <mesh position={[0, 0.32, 0]} castShadow>
                <cylinderGeometry args={[0.07, 0.1, 0.6, 8]} />
                <meshStandardMaterial color="#63452e" />
              </mesh>
              <mesh position={[0, 0.82, 0]} castShadow>
                <icosahedronGeometry args={[0.38, 1]} />
                <meshStandardMaterial color="#557b55" roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      <ContactShadows position={[0, -0.47, 0]} opacity={0.45} scale={7} blur={2.5} far={3} color="#000000" />
    </>
  )
}

function House3DBuild({
  stage,
  stepIndex,
}: {
  stage: 0 | 1 | 2 | 3 | 4 | 5
  stepIndex: number
}) {
  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]">
      <WebGLErrorBoundary fallback={<HouseSVGBuild stage={stage} />}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [3, 3.2, 10], fov: 50 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            failIfMajorPerformanceCaveat: false,
          }}
        >
          <HouseScene stage={stage} stepIndex={stepIndex} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}

export default House3DBuild

