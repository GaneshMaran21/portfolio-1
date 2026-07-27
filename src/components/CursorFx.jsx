import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const springSoft = { stiffness: 80, damping: 22, mass: 0.6 }
const springBloom = { stiffness: 220, damping: 26, mass: 0.25 }
const TRAIL_COUNT = 8

const INTERACTIVE =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="pointer"]'

/**
 * Site-wide ice cursor: spotlight, grid reveal, comet trail, HUD crosshair.
 * Hides on interactive elements so the native pointer shows instead.
 */
const CursorFx = () => {
  const [enabled, setEnabled] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const [trail, setTrail] = useState(() =>
    Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }))
  )
  const trailRef = useRef([])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const spotX = useSpring(mouseX, springSoft)
  const spotY = useSpring(mouseY, springSoft)
  const bloomX = useSpring(mouseX, springBloom)
  const bloomY = useSpring(mouseY, springBloom)

  const spotGlow = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(380px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.14), rgba(96, 165, 250, 0.05) 40%, transparent 68%)`
  )

  const revealMask = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(280px circle at ${x}px ${y}px, #000 0%, transparent 70%)`
  )

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(finePointer && !reduceMotion)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    document.documentElement.classList.add('cursor-fx-active')

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      mouseX.set(x)
      mouseY.set(y)
      setHasMoved(true)

      const target = e.target instanceof Element ? e.target : null
      const overInteractive = Boolean(target?.closest(INTERACTIVE))
      setIsInteractive(overInteractive)
      document.documentElement.classList.toggle('cursor-fx-interactive', overInteractive)

      if (!overInteractive) {
        const next = [{ x, y }, ...(trailRef.current || [])].slice(0, TRAIL_COUNT)
        trailRef.current = next
        setTrail(next)
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.classList.remove('cursor-fx-active', 'cursor-fx-interactive')
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled || !hasMoved) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block" aria-hidden>
      {/* Soft spotlight stays lightly even on buttons */}
      <motion.div
        className="absolute inset-0"
        style={{ background: spotGlow, opacity: isInteractive ? 0.45 : 1 }}
      />

      {!isInteractive && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: revealMask,
              maskImage: revealMask,
              backgroundImage: `
                linear-gradient(rgba(56, 189, 248, 0.09) 1px, transparent 1px),
                linear-gradient(90deg, rgba(56, 189, 248, 0.09) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
          />

          {trail.map((point, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]"
              style={{
                left: point.x,
                top: point.y,
                width: Math.max(2, 7 - i * 0.7),
                height: Math.max(2, 7 - i * 0.7),
                opacity: Math.max(0.08, 0.55 - i * 0.06),
                filter: `blur(${i * 0.35}px)`,
              }}
            />
          ))}

          <motion.div
            className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: bloomX,
              top: bloomY,
              background:
                'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(56,189,248,0.08) 40%, transparent 70%)',
            }}
          />

          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: mouseX, top: mouseY }}
          >
            <div className="relative h-11 w-11">
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(56,189,248,0.95) 0deg, rgba(56,189,248,0.95) 55deg, transparent 55deg, transparent 360deg)',
                  maskImage:
                    'radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))',
                  WebkitMaskImage:
                    'radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))',
                }}
              />
              <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-ice/80" />
              <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-ice/80" />
              <span className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2 bg-ice/80" />
              <span className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2 bg-ice/80" />
              <span
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7dd3fc]"
                style={{ boxShadow: '0 0 10px rgba(125, 211, 252, 0.9)' }}
              />
            </div>
          </motion.div>
        </>
      )}
    </div>
  )
}

export default CursorFx
