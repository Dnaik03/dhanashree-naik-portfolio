import { useEffect, useState } from 'react'

interface BuildStage {
  step: string
  title: string
  phaseLabel: string
  summary: string
  includes: string
  focus: string
  stageIndex: 0 | 1 | 2 | 3 | 4 // 0: blueprint, 1: structure, 2: colours, 3: decoration, 4: lit & alive
}

const STAGES: BuildStage[] = [
  {
    step: '01',
    title: 'Understand',
    phaseLabel: 'Blueprint Grid',
    summary: 'Mapping problem space, user intent, and product constraints before drawing a single line.',
    includes: 'Stakeholder goals, user journeys, edge cases, and success signals.',
    focus: 'Clarity & root problem framing',
    stageIndex: 0,
  },
  {
    step: '02',
    title: 'Define',
    phaseLabel: 'Structural Frame',
    summary: 'Turning messy requirements into crisp architecture, flows, and system priorities.',
    includes: 'Information architecture, core user flows, feature scope, and trade-offs.',
    focus: 'Coherent structure & scope discipline',
    stageIndex: 1,
  },
  {
    step: '03',
    title: 'Design',
    phaseLabel: 'Material & Colour Pass',
    summary: 'Shaping visual hierarchy, typography, color contrast, and tactile interactive states.',
    includes: 'UI systems, layout rhythm, component states, and motion feel.',
    focus: 'Visual craft & usability',
    stageIndex: 2,
  },
  {
    step: '04',
    title: 'Coordinate',
    phaseLabel: 'Interior & Details',
    summary: 'Aligning design specs with real engineering realities so nothing gets lost in handoff.',
    includes: 'Design tokens, responsive rules, component specs, and dev alignment.',
    focus: 'Seamless design-to-code handoff',
    stageIndex: 3,
  },
  {
    step: '05',
    title: 'Validate',
    phaseLabel: 'Lighting & Live Checks',
    summary: 'Testing real interactions, spotting friction early, and verifying every detail holds up.',
    includes: 'Usability checks, responsiveness audits, interaction polish, and QA.',
    focus: 'Confidence & real-world resilience',
    stageIndex: 4,
  },
  {
    step: '06',
    title: 'Improve',
    phaseLabel: 'Living System',
    summary: 'Iterating from feedback and AI-assisted workflows to keep the product sharp over time.',
    includes: 'Post-launch insights, rapid prototyping, refinements, and AI acceleration.',
    focus: 'Iteration loops & faster workflows',
    stageIndex: 4,
  },
]

const STAGE_DURATION_MS = 3200

export default function ProcessHouseSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length)
    }, STAGE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [])

  const current = STAGES[activeIndex]
  const s = current.stageIndex

  // Progressive build flags
  const hasStructure = s >= 1
  const hasColors = s >= 2
  const hasDecor = s >= 3
  const isLit = s >= 4

  return (
    <section
      aria-label="Process"
      className="mx-auto w-full max-w-5xl rounded-3xl border border-white/10 bg-[#141417] p-6 text-[#F4F4F6] shadow-2xl sm:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* LEFT: Animated 3D Isometric House Build */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-6">
          {/* Ambient warm glow when lit */}
          <div
            className="pointer-events-none absolute h-56 w-56 rounded-full blur-3xl transition-all duration-1000"
            style={{
              background: isLit
                ? 'radial-gradient(circle, rgba(200,157,92,0.34) 0%, rgba(200,157,92,0) 70%)'
                : 'radial-gradient(circle, rgba(200,157,92,0.10) 0%, rgba(200,157,92,0) 70%)',
              transform: isLit ? 'scale(1.15)' : 'scale(0.9)',
            }}
          />

          <div
            className="relative h-72 w-72 sm:h-80 sm:w-80"
            style={{ perspective: '900px' }}
          >
            {/* 3D Isometric Stage Container */}
            <div
              className="relative h-full w-full transition-transform duration-1000 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateX(54deg) rotateZ(-42deg) scale(0.92)',
              }}
            >
              {/* 0. BLUEPRINT BASE PLATE (Always present) */}
              <div
                className="absolute inset-10 rounded-xl border transition-all duration-700"
                style={{
                  transform: 'translateZ(0px)',
                  borderColor: hasColors ? 'rgba(200, 157, 92, 0.45)' : 'rgba(200, 157, 92, 0.55)',
                  backgroundColor: hasColors ? 'rgba(34, 30, 26, 0.85)' : 'rgba(200, 157, 92, 0.05)',
                  backgroundImage:
                    'linear-gradient(to right, rgba(200,157,92,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,157,92,0.14) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                  boxShadow: isLit ? '0 24px 50px rgba(200, 157, 92, 0.18)' : 'none',
                }}
              />

              {/* 1 & 2. LEFT WALL (Front-left face in isometric projection) */}
              <div
                className="absolute bottom-10 left-10 h-28 w-36 origin-bottom transition-all duration-700 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'bottom center',
                  transform: hasStructure
                    ? 'translateZ(0px) rotateX(-90deg) scaleY(1)'
                    : 'translateZ(0px) rotateX(-90deg) scaleY(0.05)',
                  opacity: hasStructure ? 1 : 0.25,
                  border: '1.5px solid rgba(200, 157, 92, 0.7)',
                  backgroundColor: hasColors ? '#2A2623' : 'rgba(200, 157, 92, 0.07)',
                }}
              >
                {/* Door */}
                <div
                  className="absolute bottom-0 left-7 h-16 w-8 rounded-t-sm border transition-all duration-500"
                  style={{
                    borderColor: 'rgba(200, 157, 92, 0.75)',
                    backgroundColor: hasColors ? '#6E4F28' : 'rgba(200, 157, 92, 0.1)',
                  }}
                />
                {/* Window + Warm Interior Light */}
                <div
                  className="absolute top-6 right-7 h-10 w-10 rounded-sm border transition-all duration-700"
                  style={{
                    borderColor: isLit ? '#F3D198' : 'rgba(200, 157, 92, 0.75)',
                    backgroundColor: isLit
                      ? '#F7C97E'
                      : hasColors
                        ? '#1C1917'
                        : 'rgba(200, 157, 92, 0.08)',
                    boxShadow: isLit ? '0 0 18px rgba(247, 201, 126, 0.9)' : 'none',
                  }}
                />
              </div>

              {/* 1 & 2. RIGHT WALL (Front-right face in isometric projection) */}
              <div
                className="absolute right-10 bottom-10 h-28 w-36 origin-bottom transition-all duration-700 ease-out delay-100"
                style={{
                  transformOrigin: 'bottom center',
                  transform: hasStructure
                    ? 'translateZ(0px) rotateX(-90deg) rotateY(90deg) scaleY(1)'
                    : 'translateZ(0px) rotateX(-90deg) rotateY(90deg) scaleY(0.05)',
                  opacity: hasStructure ? 1 : 0.25,
                  border: '1.5px solid rgba(200, 157, 92, 0.7)',
                  backgroundColor: hasColors ? '#221F1D' : 'rgba(200, 157, 92, 0.05)',
                }}
              >
                {/* Glowing Side Window */}
                <div
                  className="mt-7 ml-8 h-10 w-11 rounded-sm border transition-all duration-700"
                  style={{
                    borderColor: isLit ? '#F3D198' : 'rgba(200, 157, 92, 0.7)',
                    backgroundColor: isLit
                      ? '#F5C26B'
                      : hasColors
                        ? '#181615'
                        : 'rgba(200, 157, 92, 0.08)',
                    boxShadow: isLit ? '0 0 16px rgba(245, 194, 107, 0.85)' : 'none',
                  }}
                />
              </div>

              {/* 2 & 3. ROOF CAP (Descends smoothly onto the walls) */}
              <div
                className="absolute inset-12 rounded-md border transition-all duration-700 ease-out"
                style={{
                  transform: hasStructure
                    ? 'translateZ(68px) scale(1)'
                    : 'translateZ(120px) scale(0.85)',
                  opacity: hasStructure ? 1 : 0,
                  borderColor: hasColors ? '#C89D5C' : 'rgba(200, 157, 92, 0.6)',
                  background: hasColors
                    ? 'linear-gradient(135deg, #C89D5C 0%, #8E6934 100%)'
                    : 'rgba(200, 157, 92, 0.09)',
                  boxShadow: isLit ? '0 10px 28px rgba(200, 157, 92, 0.28)' : 'none',
                }}
              />

              {/* 3 & 4. DECORATION ACCENTS (Planter / garden trim & chimney) */}
              <div
                className="absolute top-14 right-14 h-5 w-5 rounded-sm border transition-all duration-700"
                style={{
                  transform: hasDecor ? 'translateZ(84px) scale(1)' : 'translateZ(110px) scale(0)',
                  opacity: hasDecor ? 1 : 0,
                  borderColor: '#D6B178',
                  backgroundColor: hasColors ? '#3A3229' : 'transparent',
                }}
              />

              {/* Garden greenery / courtyard accent */}
              <div
                className="right-12 bottom-12 h-6 w-6 rounded-full transition-all duration-700"
                style={{
                  position: 'absolute',
                  transform: hasDecor ? 'translateZ(6px) scale(1)' : 'translateZ(0px) scale(0)',
                  opacity: hasDecor ? (isLit ? 1 : 0.75) : 0,
                  backgroundColor: isLit ? '#6EE7B7' : '#4B7F63',
                  boxShadow: isLit ? '0 0 14px rgba(110, 231, 183, 0.55)' : 'none',
                }}
              />
            </div>
          </div>

          {/* Subtle progress bar (no buttons or headings) */}
          <div className="mt-2 flex w-44 gap-1.5">
            {STAGES.map((st, idx) => (
              <div
                key={st.step}
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="h-full bg-[#C89D5C] transition-all duration-500"
                  style={{
                    width: idx < activeIndex ? '100%' : idx === activeIndex ? '100%' : '0%',
                    opacity: idx === activeIndex ? 1 : idx < activeIndex ? 0.55 : 0,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Process Step Readout */}
        <div className="min-h-[220px] lg:col-span-6">
          <div key={current.step} className="space-y-4 transition-all duration-500">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm tracking-widest text-[#C89D5C]">
                {current.step}
              </span>
              <h3 className="text-2xl font-medium tracking-tight text-[#F4F4F6] sm:text-3xl">
                {current.title}
              </h3>
              <span className="text-xs tracking-wider text-white/45 uppercase">
                · {current.phaseLabel}
              </span>
            </div>

            <p className="text-base leading-relaxed text-white/85">
              {current.summary}
            </p>

            <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
              <p className="text-white/70">
                <span className="font-medium text-white/95">Includes: </span>
                {current.includes}
              </p>
              <p className="text-[#C89D5C]">
                <span className="font-medium tracking-wider text-white/60 uppercase">
                  Focus:{' '}
                </span>
                {current.focus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}