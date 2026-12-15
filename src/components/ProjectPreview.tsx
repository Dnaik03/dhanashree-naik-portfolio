// ============================================================
//  ProjectPreview.tsx — framed UI mockup used in cards and case studies
//  - Pass `image` to show a real screenshot inside the frame.
//  - Without an image it draws a tidy placeholder screen in the project's colour.
//  - kind="browser" = desktop window, kind="phone" = phone frame.
// ============================================================
import { useState } from 'react'

interface Props {
  title: string
  color: string
  image?: string
  kind?: 'browser' | 'phone'
  variant?: number // changes the placeholder layout so repeated frames look different
  className?: string
}

export default function ProjectPreview({ title, color, image, kind = 'browser', variant = 0, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  const showImage = image && !failed
  const tint = { backgroundColor: color, opacity: 0.16 } // soft block colour on the ivory screen
  const solid = { backgroundColor: color }

  // ---------- Screen content ----------
  const screen = showImage ? (
    <img src={image} alt={`${title} screen`} onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />
  ) : (
    <div className="flex h-full flex-col gap-3 bg-[#F8F5EF] p-4 text-[#18181B]">
      <div className="flex items-center justify-between">
        <span className="h-2 w-14 rounded-full" style={solid} />
        <span className="flex gap-1.5">
          <span className="h-2 w-6 rounded-full" style={tint} />
          <span className="h-2 w-6 rounded-full" style={tint} />
        </span>
      </div>
      {variant % 3 === 0 && (
        <>
          <div className="rounded-lg p-4" style={solid}>
            <p className="font-display text-xl leading-tight text-white">{title}</p>
            <span className="mt-2 block h-1.5 w-2/3 rounded-full bg-white/50" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="rounded-md" style={tint} />
            ))}
          </div>
        </>
      )}
      {variant % 3 === 1 && (
        <div className="grid flex-1 grid-cols-[1fr_2fr] gap-3">
          <div className="flex flex-col gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-5 rounded-md" style={i === 0 ? solid : tint} />
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="h-16 rounded-md" style={tint} />
            <span className="flex-1 rounded-md" style={tint} />
          </div>
        </div>
      )}
      {variant % 3 === 2 && (
        <div className="flex flex-1 flex-col gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-md p-2.5" style={tint}>
              <span className="h-6 w-6 rounded-full" style={solid} />
              <span className="h-2 flex-1 rounded-full bg-black/20" />
            </div>
          ))}
        </div>
      )}
    </div>
  )

  // ---------- Frames ----------
  if (kind === 'phone') {
    return (
      <div className={`mx-auto aspect-[9/18] w-full max-w-[200px] rounded-[2rem] border-[6px] border-[#121215] bg-[#121215] shadow-2xl ${className}`}>
        <div className="h-full overflow-hidden rounded-[1.5rem]">{screen}</div>
      </div>
    )
  }
  return (
    <div className={`overflow-hidden rounded-xl border border-black/10 bg-[#F8F5EF] shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#EDE8DF] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#E5604D]" />
        <span className="h-2 w-2 rounded-full bg-[#E8B84D]" />
        <span className="h-2 w-2 rounded-full bg-[#5BB974]" />
      </div>
      <div className="aspect-[16/10]">{screen}</div>
    </div>
  )
}
