// ============================================================
//  Skills.tsx — Animated "How I Work" Showcase + 6-Domain
//  Capability Deck (+ Certifications below)
// ============================================================
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import {
  howIWorkSteps,
  skillCards,
  skillsIntro,
  type HowIWorkStep,
  type SkillCard,
} from '../data/skillsData'
import Certifications from './Certifications'
import { GitHubIcon, VercelIcon } from './Icons'
import { createPortal } from 'react-dom'

const mod = (i: number, n: number) => ((i % n) + n) % n
const wrap = (o: number, n: number) => mod(o + n / 2, n) - n / 2
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

function readCssColor(varName: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
  return val || fallback
}


function HouseScene({
  stage,
  stepIndex,
}: {
  stage: 0 | 1 | 2 | 3 | 4 | 5
  stepIndex: number
}) {
  const rootRef = useRef<THREE.Group>(null)
  const blueprintRef = useRef<THREE.Group>(null)
  const frameRef = useRef<THREE.Group>(null)
  const wallsRef = useRef<THREE.Group>(null)
  const roofFrameRef = useRef<THREE.Group>(null)
  const roofRef = useRef<THREE.Group>(null)
  const decorRef = useRef<THREE.Group>(null)
  

  const accentHex = useMemo(
    () => readCssColor('--accent', '#d6a16a'),
    []
  )
  const bgHex = useMemo(
    () => readCssColor('--bg', '#171614'),
    []
  )

  const isStructure = stage >= 1
  const hasConcrete = stage >= 2
  const isFinished = stage >= 3
  const hasDecor = stage >= 4
  const isLit = stage >= 5

  // Smoothly reveal construction groups.
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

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

    const reveal = (
      ref: RefObject<THREE.Group | null>,
      visible: boolean,
      speed = 4
    ) => {
      if (!ref.current) return

      const target = visible ? 1 : 0.001

      ref.current.scale.y = THREE.MathUtils.lerp(
        ref.current.scale.y,
        target,
        dt * speed
      )

      ref.current.visible = ref.current.scale.y > 0.005
    }

    reveal(blueprintRef, stage === 0, 5)
    reveal(frameRef, isStructure, 5)
    reveal(roofFrameRef, isStructure, 5)
    reveal(wallsRef, hasConcrete, 4)
    reveal(roofRef, isFinished, 4)
    reveal(decorRef, hasDecor, 3)

    // Gentle ambient movement in the finished scene.
    if (decorRef.current && isLit) {
      decorRef.current.position.y =
        0.04 + Math.sin(t * 1.2) * 0.008
    }
  })

  // Reusable architectural beams.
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
      <meshStandardMaterial
        color={color}
        metalness={0.55}
        roughness={0.38}
      />
    </mesh>
  )

  // Blueprint line.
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

  // Wall material changes from raw concrete to finished plaster.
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
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      <directionalLight
        position={[-4, 4, -4]}
        intensity={0.8}
        color={accentHex}
      />

      {isLit && (
        <>
          <pointLight
            position={[0, 2, 1.8]}
            color="#ffbd78"
            intensity={2.5}
            distance={7}
          />
          <pointLight
            position={[0, 2, -1]}
            color="#ffcf94"
            intensity={1.5}
            distance={5}
          />
        </>
      )}

      <group
        ref={rootRef}
        position={[0, -0.45, 0]}
        rotation={[0, -0.48, 0]}
      >
        {/* Ground platform */}
        <mesh position={[0, -0.09, 0]} receiveShadow>
          <boxGeometry args={[4.8, 0.18, 4.1]} />
          <meshStandardMaterial
            color="#282724"
            roughness={0.75}
          />
        </mesh>

        {/* Architectural ground grid */}
        <gridHelper
          args={[4.5, 18, accentHex, '#514a40']}
          position={[0, 0.005, 0]}
        />

        {/* STAGE 01 — BLUEPRINT */}
        <group ref={blueprintRef} position={[0, 0.025, 0]}>
          {/* Floor plan perimeter */}
          <BlueprintLine
            position={[0, 0.02, -1.3]}
            size={[3.3, 0.025, 0.025]}
          />
          <BlueprintLine
            position={[0, 0.02, 1.3]}
            size={[3.3, 0.025, 0.025]}
          />
          <BlueprintLine
            position={[-1.65, 0.02, 0]}
            size={[0.025, 0.025, 2.6]}
          />
          <BlueprintLine
            position={[1.65, 0.02, 0]}
            size={[0.025, 0.025, 2.6]}
          />

          {/* Interior partition lines */}
          <BlueprintLine
            position={[-0.35, 0.02, 0]}
            size={[0.025, 0.025, 2.6]}
          />
          <BlueprintLine
            position={[0.55, 0.02, 0.35]}
            size={[1.8, 0.025, 0.025]}
          />

          {/* Foundation and wall layout */}
          {[-1.65, -0.35, 0.55, 1.65].map((x) => (
            <mesh key={x} position={[x, 0.035, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.07, 12]} />
              <meshBasicMaterial color={accentHex} />
            </mesh>
          ))}

          {/* Blueprint crosshair markers */}
          {[-1.65, 1.65].map((x) =>
            [-1.3, 1.3].map((z) => (
              <group key={`${x}-${z}`} position={[x, 0.04, z]}>
                <BlueprintLine
                  position={[0, 0, 0]}
                  size={[0.22, 0.015, 0.015]}
                />
                <BlueprintLine
                  position={[0, 0, 0]}
                  size={[0.015, 0.015, 0.22]}
                />
              </group>
            ))
          )}
        </group>

        {/* FOUNDATION */}
        {isStructure && (
          <group position={[0, 0.11, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.55, 0.22, 2.9]} />
              <meshStandardMaterial
                color="#99948b"
                roughness={0.85}
              />
            </mesh>

            {/* Foundation footings */}
            {[-1.5, 1.5].map((x) =>
              [-1.15, 1.15].map((z) => (
                <mesh
                  key={`${x}-${z}`}
                  position={[x, -0.12, z]}
                  castShadow
                >
                  <boxGeometry args={[0.38, 0.2, 0.38]} />
                  <meshStandardMaterial color="#77756f" />
                </mesh>
              ))
            )}
          </group>
        )}

        {/* STAGE 02 — STRUCTURAL FRAME */}
        <group ref={frameRef} position={[0, 0.22, 0]}>
          {/* Vertical columns */}
          {[-1.5, 1.5].map((x) =>
            [-1.15, 1.15].map((z) => (
              <Beam
                key={`${x}-${z}`}
                position={[x, 0.9, z]}
                size={[0.13, 1.6, 0.13]}
              />
            ))
          )}

          {/* Intermediate support columns */}
          {[-0.5, 0.5].map((x) => (
            <Beam
              key={x}
              position={[x, 0.9, -1.15]}
              size={[0.09, 1.6, 0.09]}
            />
          ))}

          {/* Horizontal wall beams */}
          <Beam
            position={[0, 1.7, -1.15]}
            size={[3.15, 0.12, 0.12]}
          />
          <Beam
            position={[0, 1.7, 1.15]}
            size={[3.15, 0.12, 0.12]}
          />
          <Beam
            position={[-1.5, 1.7, 0]}
            size={[0.12, 0.12, 2.3]}
          />
          <Beam
            position={[1.5, 1.7, 0]}
            size={[0.12, 0.12, 2.3]}
          />

          {/* Roof structural ridge and rafters */}
          <Beam
            position={[0, 2.55, 0]}
            size={[0.12, 0.12, 2.9]}
          />

          {[-1.15, -0.4, 0.4, 1.15].map((z) => (
            <group key={z}>
              <Beam
                position={[-0.78, 2.15, z]}
                size={[1.8, 0.09, 0.09]}
                color="#a4a09a"
              />
              <Beam
                position={[0.78, 2.15, z]}
                size={[1.8, 0.09, 0.09]}
                color="#a4a09a"
              />
            </group>
          ))}
        </group>

        {/* STAGE 03 — CONCRETE WALLS */}
        <group ref={wallsRef} position={[0, 0.22, 0]}>
          {/* Back wall */}
          <Beam
            position={[0, 0.9, -1.12]}
            size={[3.0, 1.58, 0.12]}
            color={wallMaterial}
          />

          {/* Left wall */}
          <Beam
            position={[-1.48, 0.9, 0]}
            size={[0.12, 1.58, 2.35]}
            color={wallMaterial}
          />

          {/* Right wall */}
          <Beam
            position={[1.48, 0.9, 0]}
            size={[0.12, 1.58, 2.35]}
            color={wallMaterial}
          />

          {/* Front wall - door opening preserved */}
          <Beam
            position={[-1.05, 0.9, 1.12]}
            size={[0.9, 1.58, 0.12]}
            color={wallMaterial}
          />
          <Beam
            position={[1.05, 0.9, 1.12]}
            size={[0.9, 1.58, 0.12]}
            color={wallMaterial}
          />

          {/* Front lintel */}
          <Beam
            position={[0, 1.68, 1.12]}
            size={[1.25, 0.14, 0.12]}
            color={wallMaterial}
          />

          {/* Window opening on front wall */}
          {/* Side window divisions */}
          <Beam
            position={[0.48, 0.9, 1.12]}
            size={[0.08, 1.58, 0.14]}
            color={wallMaterial}
          />

          {/* Internal partition */}
          <Beam
            position={[-0.4, 0.9, -0.2]}
            size={[0.09, 1.58, 1.8]}
            color={wallMaterial}
          />

          {/* Raw concrete floor slab */}
          <mesh position={[0, 0.03, 0]} receiveShadow>
            <boxGeometry args={[3.1, 0.1, 2.45]} />
            <meshStandardMaterial
              color={isFinished ? '#c9bdae' : '#85827b'}
              roughness={0.9}
            />
          </mesh>
        </group>


        {/* STAGE 04 — FINISHED ROOF AND EXTERIOR */}
        <group ref={roofRef} position={[0, 0.22, 0]}>
          {/* Left pitched roof */}
          <mesh
            position={[-0.78, 2.3, 0]}
            rotation={[0, 0, 0.42]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[2.05, 0.15, 3.15]} />
            <meshStandardMaterial
              color={roofMaterial}
              roughness={0.4}
              metalness={0.12}
            />
          </mesh>

          {/* Right pitched roof */}
          <mesh
            position={[0.78, 2.3, 0]}
            rotation={[0, 0, -0.42]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[2.05, 0.15, 3.15]} />
            <meshStandardMaterial
              color={roofMaterial}
              roughness={0.4}
              metalness={0.12}
            />
          </mesh>

          {/* Roof ridge */}
          <mesh position={[0, 2.75, 0]}>
            <boxGeometry args={[0.13, 0.13, 3.2]} />
            <meshStandardMaterial color={trimMaterial} />
          </mesh>

          {/* Front door */}
          <mesh position={[-1.05, 0.75, 1.205]} castShadow>
            <boxGeometry args={[0.55, 1.05, 0.08]} />
            <meshStandardMaterial
              color="#78563f"
              roughness={0.55}
            />
          </mesh>

          {/* Door handle */}
          <mesh position={[-0.83, 0.75, 1.26]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial
              color="#d7b779"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Front window glass */}
          <mesh position={[0.85, 1.0, 1.19]}>
            <boxGeometry args={[0.65, 0.65, 0.035]} />
            <meshStandardMaterial
              color={isLit ? "#ffc66b" : "#8ca2a5"}
              emissive={isLit ? "#ffad42" : "#263c43"}
              emissiveIntensity={isLit ? 1.8 : 0.2}
              metalness={0.25}
              roughness={0.18}
            />
          </mesh>

          {/* Window frame */}
          {[
            [-0.325, 0, 0.025, 0.055, 0.72, 0.08],
            [0.325, 0, 0.025, 0.055, 0.72, 0.08],
            [0, 0.36, 0.025, 0.7, 0.055, 0.08],
            [0, -0.36, 0.025, 0.7, 0.055, 0.08],
          ].map(([x, y, z, sx, sy, sz], i) => (
            <mesh
              key={i}
              position={[0.85 + x, 1 + y, 1.19 + z]}
            >
              <boxGeometry args={[sx, sy, sz]} />
              <meshStandardMaterial color="#594b40" />
            </mesh>
          ))}

          {/* Window centre divider */}
          <mesh position={[0.85, 1, 1.24]}>
            <boxGeometry args={[0.035, 0.65, 0.035]} />
            <meshStandardMaterial color="#594b40" />
          </mesh>

          {/* Eaves */}
          <mesh position={[0, 1.83, 0]}>
            <boxGeometry args={[3.5, 0.08, 3.0]} />
            <meshStandardMaterial color={trimMaterial} />
          </mesh>
        </group>

        {/* STAGE 05 — LANDSCAPING AND DECORATION */}
        <group ref={decorRef} position={[0, 0.04, 0]}>
          {/* Front garden patches */}
          {[-1.65, 1.65].map((x) => (
            <mesh
              key={x}
              position={[x, 0.04, 1.45]}
              receiveShadow
            >
              <boxGeometry args={[0.75, 0.08, 0.65]} />
              <meshStandardMaterial color="#344c37" />
            </mesh>
          ))}

          {/* Garden trees */}
          {[-1.65, 1.65].map((x) => (
            <group key={x} position={[x, 0.1, 1.4]}>
              <mesh position={[0, 0.32, 0]} castShadow>
                <cylinderGeometry args={[0.07, 0.1, 0.6, 8]} />
                <meshStandardMaterial color="#63452e" />
              </mesh>

              <mesh position={[0, 0.82, 0]} castShadow>
                <icosahedronGeometry args={[0.38, 1]} />
                <meshStandardMaterial
                  color="#557b55"
                  roughness={0.8}
                />
              </mesh>
            </group>
          ))}

          {/* Front pathway */}
          <mesh position={[-0.75, 0.09, 2.0]}>
            <boxGeometry args={[0.65, 0.06, 0.95]} />
            <meshStandardMaterial color="#a79b88" />
          </mesh>

          {/* Decorative shrubs */}
          {[-1.1, 1.1].map((x) => (
            <mesh
              key={x}
              position={[x, 0.24, 1.7]}
              castShadow
            >
              <dodecahedronGeometry args={[0.2, 1]} />
              <meshStandardMaterial color="#68865a" />
            </mesh>
          ))}

          {/* Small exterior garden lights */}
          {[-1.45, 1.45].map((x) => (
            <mesh key={x} position={[x, 0.32, 1.3]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial
                color={isLit ? "#ffd49b" : "#8a806c"}
                emissive={isLit ? "#ffb66b" : "#000000"}
                emissiveIntensity={isLit ? 1.5 : 0}
              />
            </mesh>
          ))}
        </group>

        {/* HOUSE LIGHTING — ACTIVATES DURING IMPROVE */}
        {stage >= 5 && (
          <>
            {/* Warm interior glow */}
            <pointLight
              position={[0, 1.5, 1.5]}
              intensity={2.5}
              distance={5}
              color="#ffbf69"
            />

            {/* Entrance lighting */}
            <pointLight
              position={[-1.05, 1.8, 1.7]}
              intensity={2}
              distance={4}
              color="#ffd28a"
            />

            {/* Left garden lighting */}
            <pointLight
              position={[-1.45, 0.6, 1.3]}
              intensity={1.2}
              distance={3}
              color="#ffe0a8"
            />

            {/* Right garden lighting */}
            <pointLight
              position={[1.45, 0.6, 1.3]}
              intensity={1.2}
              distance={3}
              color="#ffe0a8"
            />
          </>
        )}
      </group>

      <ContactShadows
        position={[0, -0.47, 0]}
        opacity={0.45}
        scale={7}
        blur={2.5}
        far={3}
        color="#000000"
      />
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
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [3, 3.2, 10], fov: 50 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <HouseScene stage={stage} stepIndex={stepIndex} />
      </Canvas>
    </div>
  )
}


function HowIWorkStage() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % howIWorkSteps.length)
    }, 2200)
    return () => window.clearInterval(id)
  }, [])

  const current: HowIWorkStep = howIWorkSteps[index]

  return (
    <div
      className="relative overflow-hidden rounded-[26px] border border-line p-6 md:p-10"
      style={{ background: 'color-mix(in srgb, var(--fg) 2.5%, var(--bg))' }}
    >
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <House3DBuild stage={current.stage} stepIndex={index} />

          <div className="mt-1 flex w-40 gap-1.5" aria-hidden="true">
            {howIWorkSteps.map((step, i) => (
              <div
                key={step.num}
                className="h-[3px] flex-1 overflow-hidden rounded-full"
                style={{ background: 'color-mix(in srgb, var(--fg) 12%, transparent)' }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'var(--accent)' }}
                  initial={false}
                  animate={{
                    width: i <= index ? '100%' : '0%',
                    opacity: i === index ? 1 : 0.4,
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5"
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-[32px] font-medium leading-none text-accent">
                  {current.num}
                </span>
                <h3 className="font-display text-[26px] font-medium leading-tight tracking-[-0.01em] md:text-[30px]">
                  {current.title}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                  · {current.buildPhase}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed text-fg/90">{current.detail}</p>

              <div className="space-y-1.5 border-t border-line/80 pt-3.5 text-[13px]">
                <p className="text-muted">
                  <span className="font-medium text-fg/90">Includes: </span>
                  {current.includes}
                </p>
                <p className="text-muted">
                  <span className="uppercase tracking-[0.18em] text-accent">Focus: </span>
                  <span className="font-medium text-fg/90">{current.artifact}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function ToolChip({ name }: { name: string }) {
  const key = name.toLowerCase()
  const icon =
    key === 'github' || key === 'git & github' ? (
      <GitHubIcon width={13} height={13} />
    ) : key === 'vercel' ? (
      <VercelIcon width={12} height={12} />
    ) : null

  return (
    <li
      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-[11.5px] font-medium"
      style={{ background: 'var(--bg)' }}
    >
      {icon}
      <span>{name}</span>
    </li>
  )
}


function Card({
  card,
  index,
  count,
  pos,
  width,
  spacing,
  onExplore,
  draggedRef,
}: {
  card: SkillCard
  index: number
  count: number
  pos: MotionValue<number>
  width: number
  spacing: number
  onExplore: (card: SkillCard) => void
  draggedRef: { current: boolean }
}) {
  const offset = useTransform(pos, (p) =>
    count > 1 ? wrap(index - p, count) : 0
  )

  const x = useTransform(offset, (o) => o * spacing)
  const z = useTransform(offset, (o) => -Math.min(Math.abs(o), 2) * 90)
  const rotateY = useTransform(offset, (o) => clamp(-o * 22, -30, 30))
  const scale = useTransform(offset, (o) =>
    1 - Math.min(Math.abs(o), 1.5) * 0.055
  )
  const opacity = useTransform(offset, (o) =>
    Math.max(0.3, 1 - Math.min(Math.abs(o), 2) * 0.3)
  )
  const zIndex = useTransform(offset, (o) =>
    10 - Math.round(Math.abs(o) * 2)
  )

  const openDetails = () => {
    if (draggedRef.current) return
    onExplore(card)
  }

  return (
    <motion.article
      onClick={openDetails}
      data-cursor="EXPLORE"
      className="!cursor-pointer flex flex-col rounded-2xl border p-5 transition-colors duration-300 hover:border-accent md:p-6"
      style={{
        gridArea: '1 / 1',
        width,
        minHeight: 360,
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        borderColor: 'var(--line)',
        background: 'color-mix(in srgb, var(--fg) 3%, var(--bg))',
        boxShadow: '0 18px 45px -25px rgba(0,0,0,0.5)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-3xl text-accent">
            {card.id}
          </span>

          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
            Skill domain
          </span>
        </div>

        <span className="rounded-full border border-line px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted">
          {card.tier}
        </span>
      </div>

      {/* Main card content */}
      <div className="flex-1 py-5">
        <h3 className="max-w-[400px] font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-tight text-accent">
          {card.category}
        </h3>

        <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted">
          {card.description}
        </p>

        {/* Capability preview */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {card.capabilities.slice(0, 3).map((cap) => (
            <span
              key={cap}
              className="rounded-full border border-line px-2.5 py-1 text-[10px] text-fg/85"
            >
              {cap}
            </span>
          ))}

          {card.capabilities.length > 3 && (
            <span className="rounded-full border border-line px-2.5 py-1 text-[10px] text-accent">
              +{card.capabilities.length - 3} more
            </span>
          )}
        </div>

        {/* Tools preview */}
        <div className="mt-4">
          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-muted">
            Tools & platforms
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {card.tools.slice(0, 4).map((tool) => (
              <ToolChip key={tool} name={tool} />
            ))}

            {card.tools.length > 4 && (
              <li className="inline-flex items-center rounded-lg border border-line px-2.5 py-1 text-[11px] text-accent">
                +{card.tools.length - 4}
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-line pt-3">
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
          {card.capabilities.length} capabilities
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onExplore(card)
          }}
          className="!cursor-pointer flex items-center gap-2 text-[11px] font-semibold text-accent transition-all hover:gap-3"
        >
          Explore <span aria-hidden>↗</span>
        </button>
      </div>
    </motion.article>
  )
}

function SkillDetails({
  card,
  onClose,
}: {
  card: SkillCard
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex cursor-auto items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      style={{ cursor: 'auto' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-detail-title"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        className="max-h-[85vh] w-full max-w-2xl cursor-auto overflow-y-auto rounded-2xl border border-line p-6 outline-none md:p-8"
        style={{
          background: 'var(--bg)',
          cursor: 'auto',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Domain {card.id}
            </span>

            <h3
              id="skill-detail-title"
              className="mt-2 font-display text-2xl leading-tight text-accent md:text-3xl"
            >
              {card.category}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-lg transition-colors hover:border-accent hover:text-accent"
          >
            ×
          </button>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-muted">
          {card.description}
        </p>

        {/* Capabilities */}
        <div className="mt-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Core capabilities
          </p>

          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {card.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2 rounded-lg border border-line p-3 text-[12px] leading-relaxed"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {cap}
              </li>
            ))}
          </ul>
        </div>

        {/* Applied to */}
        <div className="mt-7 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Applied to
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {card.appliedTo.map((item) => (
              <span
                key={item}
                className="rounded-md border border-line px-3 py-1.5 text-xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="mt-6 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Tools & technology
          </p>

          <ul className="mt-3 flex flex-wrap gap-2">
            {card.tools.map((tool) => (
              <ToolChip key={tool} name={tool} />
            ))}
          </ul>
        </div>

        {/* Projects */}
        <div className="mt-6 border-t border-line pt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
            Project experience
          </p>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {card.provenIn.join(' · ')}
          </p>
        </div>
      </motion.div>
    </div>,
    document.body
  )
}

function Carousel() {
  const count = skillCards.length
  const sceneRef = useRef<HTMLDivElement>(null)

  const [widthAvailable, setWidthAvailable] = useState(1000)
  const [active, setActive] = useState(0)
  const [selectedCard, setSelectedCard] = useState<SkillCard | null>(null)

  const pos = useMotionValue(0)
  const target = useRef(0)
  const anim = useRef<ReturnType<typeof animate> | undefined>(undefined)

  const pointer = useRef<{
    id: number
    startX: number
    startPos: number
    moved: boolean
  } | null>(null)

  const draggedRef = useRef(false)
  const wheelLocked = useRef(false)

  const tiltX = useSpring(0, { stiffness: 120, damping: 20 })
  const tiltY = useSpring(0, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const observer = new ResizeObserver(() => {
      setWidthAvailable(el.clientWidth)
    })

    observer.observe(el)
    setWidthAvailable(el.clientWidth)

    return () => observer.disconnect()
  }, [])

  useMotionValueEvent(pos, 'change', (value) => {
    setActive(mod(Math.round(value), count))
  })

  const width = Math.min(520, widthAvailable * 0.78)
  const spacing = widthAvailable < 700 ? width * 0.94 : width * 0.76

  const snap = (value: number) => {
    target.current = value
    anim.current?.stop()

    anim.current = animate(pos, value, {
      type: 'spring',
      stiffness: 75,
      damping: 25,
      mass: 1.9,
    })
  }

  const step = (direction: number) => {
    snap(Math.round(target.current) + direction)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return

    anim.current?.stop()
    draggedRef.current = false

    pointer.current = {
      id: e.pointerId,
      startX: e.clientX,
      startPos: pos.get(),
      moved: false,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const current = pointer.current
    if (!current || current.id !== e.pointerId) return

    const delta = e.clientX - current.startX

    if (Math.abs(delta) > 5) {
      current.moved = true
      draggedRef.current = true
    }

    if (current.moved && count > 1) {
      pos.set(current.startPos - delta / spacing)
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const current = pointer.current
    if (!current || current.id !== e.pointerId) return

    if (current.moved) {
      draggedRef.current = true
      snap(Math.round(pos.get()))

      // Prevent the drag-release from opening a card.
      window.setTimeout(() => {
        draggedRef.current = false
      }, 100)
    }

    pointer.current = null

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handlePointerCancel = () => {
    if (pointer.current?.moved) {
      snap(Math.round(pos.get()))
    }

    pointer.current = null
    draggedRef.current = false
  }

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const current = pointer.current
      if (!current || current.id !== e.pointerId) return

      const delta = e.clientX - current.startX

      if (Math.abs(delta) > 5) {
        current.moved = true
        draggedRef.current = true
      }

      if (current.moved && count > 1) {
        pos.set(current.startPos - delta / spacing)
      }
    }

    const handleUp = (e: PointerEvent) => {
      const current = pointer.current
      if (!current || current.id !== e.pointerId) return

      if (current.moved) {
        draggedRef.current = true

        const next = Math.round(pos.get())
        target.current = next

        anim.current?.stop()
        anim.current = animate(pos, next, {
          type: 'spring',
          stiffness: 75,
          damping: 25,
          mass: 1.9,
        })

        window.setTimeout(() => {
          draggedRef.current = false
        }, 150)
      }

      pointer.current = null
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleUp)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
    }
  }, [count, spacing, pos])

  return (
    <div className="space-y-5">

      {/* Navigation ABOVE the cards */}
      <div className="flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous skill domain"
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-accent bg-accent text-xl font-semibold text-[var(--bg)] shadow-lg transition-all hover:scale-105 hover:brightness-110"
        >
          ←
        </button>

        <span className="min-w-[75px] text-center text-xs font-medium tracking-[0.2em] text-accent">
          {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next skill domain"
          className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-accent bg-accent text-xl font-semibold text-[var(--bg)] shadow-lg transition-all hover:scale-105 hover:brightness-110"
        >
          →
        </button>
      </div>

      {/* Carousel interaction area */}
      <div
        ref={sceneRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Skill domains"
        className="relative mx-auto max-w-[900px] touch-pan-y select-none px-0 py-5 outline-none"
        style={{ perspective: 1200, cursor: 'grab' }}

        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}

        onWheel={(e) => {
          if (
            Math.abs(e.deltaX) > Math.abs(e.deltaY) &&
            Math.abs(e.deltaX) > 35 &&
            !wheelLocked.current
          ) {
            step(e.deltaX > 0 ? 1 : -1)

            wheelLocked.current = true

            window.setTimeout(() => {
              wheelLocked.current = false
            }, 650)
          }
        }}

        onPointerDown={handlePointerDown}

        onPointerLeave={() => {
          tiltX.set(0)
          tiltY.set(0)
        }}
      >
        <motion.div
          className="grid justify-items-center"
          style={{
            transformStyle: 'preserve-3d',
            rotateX: tiltX,
            rotateY: tiltY,
          }}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()

            tiltY.set(
              ((e.clientX - rect.left) / rect.width - 0.5) * 3
            )

            tiltX.set(
              -((e.clientY - rect.top) / rect.height - 0.5) * 2
            )
          }}
        >
          {skillCards.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              index={index}
              count={count}
              pos={pos}
              width={width}
              spacing={spacing}
              onExplore={setSelectedCard}
              draggedRef={draggedRef}
            />
          ))}
        </motion.div>
      </div>

      <p className="text-center text-xs text-muted/80">
        Hold and drag to browse · Use the gold arrows · Select a card to explore
      </p>

      {/* Details modal */}
      <AnimatePresence>
        {selectedCard && (
          <SkillDetails
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 px-6 py-28 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1140px]">
        <p className="text-[12px] font-medium tracking-[0.28em] text-muted">{skillsIntro.eyebrow}</p>
        <h2 className="mt-5 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.01em]">
          {skillsIntro.title} <em className="italic text-accent">{skillsIntro.titleAccent}</em>.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] text-muted">{skillsIntro.subtitle}</p>

        <div className="mt-10">
          <HowIWorkStage />
        </div>

        <div className="mt-14">
          <Carousel />
        </div>

        <Certifications />
      </div>
    </section>
  )
}