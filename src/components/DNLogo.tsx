
import { motion } from 'framer-motion'

// ------------------------------------------------------------
// Logo artwork
// ------------------------------------------------------------

const SOLID_PATH =
  'M228 376L228 242L266 242C316 242 329 244 353 257C371 266 366 262 510 407L524 420L524 464C524 488 524 508 524 508C524 508 481 465 429 413C377 361 333 318 331 316C320 309 310 305 298 304L290 304L290 376L290 449L296 449C327 445 353 423 361 394C362 389 363 387 363 389C363 391 363 393 363 394C362 395 362 396 364 396C364 396 365 397 365 398C365 400 365 400 366 398L367 394L367 397C368 399 369 400 370 400C371 401 373 402 374 404C375 406 377 407 378 407C379 407 379 407 379 408C378 408 384 414 385 414C386 414 386 415 387 417C388 418 389 420 391 421C392 422 394 424 395 425C396 427 398 428 399 429C401 430 402 431 402 432C402 432 403 433 404 434C404 434 406 435 406 437L408 439L410 436C413 430 413 431 410 438C397 463 374 485 348 498C324 509 312 511 264 511L228 511L228 376ZM523 381C523 375 523 373 522 373C520 374 465 319 465 317C465 316 464 317 464 318C462 323 462 313 462 278L462 242L481 260C491 270 505 283 512 290L524 302L524 345C524 369 523 385 523 381Z'

const SHADE_PATH =
  'M228 511C227 510 227 241 228 241C228 241 228 302 228 376L228 511L263 511L298 512L263 512C244 512 228 512 228 511ZM524 480C524 466 525 459 525 467C525 474 525 486 525 494C525 501 524 495 524 480ZM290 376L290 304L291 376L291 448L295 448L298 449L294 449L290 449L290 376ZM407 437C406 436 405 435 404 434C403 433 402 432 402 431C402 431 401 430 399 429C398 428 396 427 395 425C394 424 392 422 391 421C389 420 388 418 387 417C386 415 386 414 385 414C384 414 378 408 379 408C379 407 379 407 378 407C377 407 375 406 374 404C373 402 371 401 370 400C369 400 368 399 367 397L367 394L366 398C365 400 365 400 365 398C365 397 364 396 364 396C362 396 362 395 363 394C363 393 363 390 363 389C363 388 362 382 362 377C362 362 357 345 350 335C349 334 365 350 386 370L422 406L419 416C416 427 415 430 412 433C412 434 410 436 409 437L407 439L407 437ZM523 424L523 419L458 354C423 319 409 305 428 324L462 358L462 339C462 329 462 320 462 318L462 316L463 318C464 320 464 320 464 318C464 316 464 316 465 317C467 321 521 374 522 373C523 373 523 375 523 381C523 385 524 369 524 345L524 302L516 293L508 284L516 293L525 301L525 359C525 391 524 420 524 424L523 430L523 424ZM249 241C259 241 275 241 285 241C295 241 286 242 266 242C247 242 239 241 249 241Z'

// ------------------------------------------------------------
// Component
// ------------------------------------------------------------

interface Props {
  size?: number
  draw?: boolean
  className?: string
}

const ASPECT_RATIO = 308 / 280

const LOGO_TRANSITION = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1] as const,
}

export default function DNLogo({
  size = 48,
  draw = false,
  className = '',
}: Props) {
  const logoWidth = size * ASPECT_RATIO

  return (
    <motion.svg
      viewBox="222 236 308 280"
      width={logoWidth}
      height={size}
      role="img"
      aria-label="DN monogram"
      className={`shrink-0 select-none ${className}`}
      initial={draw ? false : { opacity: 0, scale: 0.96 }}
      animate={draw ? undefined : { opacity: 1, scale: 1 }}
      transition={draw ? undefined : LOGO_TRANSITION}
      style={{
        display: 'block',
        maxWidth: '100%',
        maxHeight: size,
        overflow: 'visible',
        filter: draw ? 'drop-shadow(0 0 10px var(--accent))' : undefined,
        transformOrigin: 'center',
      }}
    >
      {/* Folded-paper shadow */}
      <motion.path
        d={SHADE_PATH}
        fillRule="evenodd"
        fill="var(--fg)"
        initial={draw ? { opacity: 0 } : false}
        animate={{ opacity: 0.35 }}
        transition={{
          duration: 0.4,
          delay: draw ? 0.45 : 0,
        }}
      />

      {/* Main DN monogram */}
      <motion.path
        d={SOLID_PATH}
        fillRule="evenodd"
        strokeLinejoin="round"
        strokeWidth={draw ? 2.5 : 0}
        fill="var(--fg)"
        stroke="var(--accent)"
        initial={
          draw
            ? ({ pathLength: 0, fillOpacity: 0 } as any)
            : false
        }
        animate={
          draw
            ? ({ pathLength: 1, fillOpacity: 1 } as any)
            : undefined
        }
        transition={
          draw
            ? {
              pathLength: {
                duration: 0.6,
                ease: 'easeInOut',
              },
              fillOpacity: {
                duration: 0.35,
                delay: 0.4,
              },
            }
            : undefined
        }
      />
    </motion.svg>
  )
}
