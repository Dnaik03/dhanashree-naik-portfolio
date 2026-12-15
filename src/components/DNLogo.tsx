// ============================================================
//  DNLogo.tsx — your interlocking "DN" monogram (vector, traced from Logo.jpg)
//  - SOLID_PATH = the white body of the letters
//  - SHADE_PATH = the grey folded-paper shadow (drawn at 35% opacity)
//  Colours follow the theme (var(--fg)), so it turns white in dark mode automatically.
//  To swap the logo later: replace the two `d` strings and the viewBox.
// ============================================================
import { motion } from 'framer-motion'

const SOLID_PATH = 'M228 376L228 242L266 242C316 242 329 244 353 257C371 266 366 262 510 407L524 420L524 464C524 488 524 508 524 508C524 508 481 465 429 413C377 361 333 318 331 316C320 309 310 305 298 304L290 304L290 376L290 449L296 449C327 445 353 423 361 394C362 389 363 387 363 389C363 391 363 393 363 394C362 395 362 396 364 396C364 396 365 397 365 398C365 400 365 400 366 398L367 394L367 397C368 399 369 400 370 400C371 401 373 402 374 404C375 406 377 407 378 407C379 407 379 407 379 408C378 408 384 414 385 414C386 414 386 415 387 417C388 418 389 420 391 421C392 422 394 424 395 425C396 427 398 428 399 429C401 430 402 431 402 432C402 432 403 433 404 434C404 434 406 435 406 437L408 439L410 436C413 430 413 431 410 438C397 463 374 485 348 498C324 509 312 511 264 511L228 511L228 376ZM523 381C523 375 523 373 522 373C520 374 465 319 465 317C465 316 464 317 464 318C462 323 462 313 462 278L462 242L481 260C491 270 505 283 512 290L524 302L524 345C524 369 523 385 523 381Z'
const SHADE_PATH = 'M228 511C227 510 227 241 228 241C228 241 228 302 228 376L228 511L263 511L298 512L263 512C244 512 228 512 228 511ZM524 480C524 466 525 459 525 467C525 474 525 486 525 494C525 501 524 495 524 480ZM290 376L290 304L291 376L291 448L295 448L298 449L294 449L290 449L290 376ZM407 437C406 436 405 435 404 434C403 433 402 432 402 431C402 431 401 430 399 429C398 428 396 427 395 425C394 424 392 422 391 421C389 420 388 418 387 417C386 415 386 414 385 414C384 414 378 408 379 408C379 407 379 407 378 407C377 407 375 406 374 404C373 402 371 401 370 400C369 400 368 399 367 397L367 394L366 398C365 400 365 400 365 398C365 397 364 396 364 396C362 396 362 395 363 394C363 393 363 390 363 389C363 388 362 382 362 377C362 362 357 345 350 335C349 334 365 350 386 370L422 406L419 416C416 427 415 430 412 433C412 434 410 436 409 437L407 439L407 437ZM523 424L523 419L458 354C423 319 409 305 428 324L462 358L462 339C462 329 462 320 462 318L462 316L463 318C464 320 464 320 464 318C464 316 464 316 465 317C467 321 521 374 522 373C523 373 523 375 523 381C523 385 524 369 524 345L524 302L516 293L508 284L516 293L525 301L525 359C525 391 524 420 524 424L523 430L523 424ZM249 241C259 241 275 241 285 241C295 241 286 242 266 242C247 242 239 241 249 241Z'

interface Props {
  size?: number // height in px
  draw?: boolean // true = outline draws itself, then fills (used by the preloader)
}

export default function DNLogo({ size = 48, draw = false }: Props) {
  // (casts needed: framer-motion's pathLength typing clashes with React's SVG types)
  const from = (draw ? { pathLength: 0, fillOpacity: 0 } : false) as never
  const to = { pathLength: 1, fillOpacity: 1 } as never

  return (
    <svg
      viewBox="222 236 308 280"
      height={size}
      width={(size * 308) / 280}
      role="img"
      aria-label="DN monogram"
      style={{ overflow: 'visible', filter: draw ? 'drop-shadow(0 0 10px var(--accent))' : undefined }}
    >
      <motion.path
        d={SHADE_PATH}
        fillRule="evenodd"
        style={{ fill: 'var(--fg)', opacity: 0.35 }}
        initial={draw ? ({ opacity: 0 } as never) : false}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 0.4, delay: 0.45 }}
      />
      <motion.path
        d={SOLID_PATH}
        fillRule="evenodd"
        strokeLinejoin="round"
        strokeWidth={draw ? 3 : 0}
        style={{ fill: 'var(--fg)', stroke: 'var(--accent)' }}
        initial={from}
        animate={to}
        transition={{
          pathLength: { duration: 0.6, ease: 'easeInOut' },
          fillOpacity: { duration: 0.35, delay: 0.4 },
        }}
      />
    </svg>
  )
}
