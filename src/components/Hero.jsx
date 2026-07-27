import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaWhatsapp, FaArrowDown } from 'react-icons/fa'

const profileImage = '/profile-newimage.PNG'

const roles = [
  'AI / LLM Engineer',
  'Full Stack Developer',
  'MCP Server Builder',
  'Agentic Systems Engineer',
  'LLM Tooling Engineer',
  'AI Integration Engineer',
]

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/GaneshMaran21', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/ganesh-s-b362b733a', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:ganesh6kumaran@gmail.com', label: 'Email' },
  { icon: FaPhone, href: 'tel:+918903835974', label: 'Phone' },
  { icon: FaWhatsapp, href: 'https://wa.me/918903835974', label: 'WhatsApp' },
]

const springSoft = { stiffness: 80, damping: 22, mass: 0.6 }

const TYPE_MS = 55
const DELETE_MS = 32
const HOLD_MS = 1600
const GAP_MS = 350

function useTypewriter(words, enabled = true) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setText(words[0] || '')
      return undefined
    }

    const current = words[wordIndex] || ''
    let timer

    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), HOLD_MS)
    } else if (deleting && text === '') {
      timer = setTimeout(() => {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % words.length)
      }, GAP_MS)
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
          )
        },
        deleting ? DELETE_MS : TYPE_MS
      )
    }

    return () => clearTimeout(timer)
  }, [text, deleting, wordIndex, words, enabled])

  return text
}

const Hero = () => {
  const sectionRef = useRef(null)
  const portraitRef = useRef(null)
  const [tiltEnabled, setTiltEnabled] = useState(false)
  const [typeEnabled, setTypeEnabled] = useState(true)

  const typedRole = useTypewriter(roles, typeEnabled)

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const portraitRotateX = useSpring(tiltX, springSoft)
  const portraitRotateY = useSpring(tiltY, springSoft)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTiltEnabled(finePointer && !reduceMotion)
    setTypeEnabled(!reduceMotion)
  }, [])

  useEffect(() => {
    if (!tiltEnabled) return undefined

    const onMove = (e) => {
      const portrait = portraitRef.current
      if (!portrait) return
      const p = portrait.getBoundingClientRect()
      const px = (e.clientX - (p.left + p.width / 2)) / (p.width / 2)
      const py = (e.clientY - (p.top + p.height / 2)) / (p.height / 2)
      tiltY.set(Math.max(-1, Math.min(1, px)) * 8)
      tiltX.set(Math.max(-1, Math.min(1, py)) * -8)
    }

    const onLeave = () => {
      tiltX.set(0)
      tiltY.set(0)
    }

    const section = sectionRef.current
    section?.addEventListener('pointermove', onMove)
    section?.addEventListener('pointerleave', onLeave)
    return () => {
      section?.removeEventListener('pointermove', onMove)
      section?.removeEventListener('pointerleave', onLeave)
    }
  }, [tiltEnabled, tiltX, tiltY])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-noir-bg pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 75% 42%, rgba(56, 189, 248, 0.10), transparent 60%), radial-gradient(ellipse 35% 30% at 18% 72%, rgba(96, 165, 250, 0.05), transparent 55%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-6 py-12 md:grid-cols-12 md:gap-3 lg:gap-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 md:order-1 md:col-span-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-1.5 shadow-[0_0_20px_rgba(52,211,153,0.25)]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
            </span>
            <motion.span
              animate={{ opacity: [1, 0.65, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300"
            >
              Available for AI & LLM work
            </motion.span>
          </motion.div>

          <h1 className="font-sans text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight text-white">
            <span className="block">Ganesh</span>
            <span className="block">
              Kumaran <span className="text-ice">S</span>
            </span>
          </h1>

          <h2
            className="mt-5 flex min-h-[2.75rem] items-center font-sans text-[clamp(1.35rem,3.2vw,2.15rem)] font-extrabold leading-[1.2] tracking-tight text-[#38bdf8] sm:min-h-[3.25rem]"
            aria-live="polite"
          >
            <span>{typedRole}</span>
            <span
              className="ml-1 inline-block h-[0.9em] w-[3px] shrink-0 animate-pulse bg-[#38bdf8]"
              aria-hidden
            />
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-5 max-w-md font-sans text-base leading-relaxed text-noir-cream/80 md:text-lg"
          >
            Building MCP servers, agent workflows, and LLM-powered tools — wiring models to real systems with clean, production-ready integrations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="rounded-full bg-gradient-to-r from-ice to-steel px-6 py-3 font-sans text-sm font-semibold tracking-wide text-noir-bg shadow-[0_0_28px_rgba(125,211,252,0.28)] transition hover:brightness-110"
            >
              View work
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="rounded-full border border-ice/35 px-6 py-3 font-sans text-sm font-medium tracking-wide text-noir-cream transition hover:border-ice/60 hover:bg-ice/10"
            >
              Contact
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-10 flex items-center gap-5"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') || href.startsWith('tel:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="text-noir-muted transition hover:text-ice"
              >
                <Icon className="text-lg" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 flex justify-center md:order-2 md:col-span-7 md:justify-center lg:justify-end lg:pr-4"
          style={{ perspective: 900 }}
        >
          <motion.div
            ref={portraitRef}
            className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-[22rem] md:w-[22rem] lg:h-[26rem] lg:w-[26rem]"
            style={{
              rotateX: tiltEnabled ? portraitRotateX : 0,
              rotateY: tiltEnabled ? portraitRotateY : 0,
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              aria-hidden
              animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.65, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-6 rounded-full bg-gradient-to-br from-ice/35 via-steel/20 to-ice-bright/25 blur-3xl"
            />

            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-3 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0%, rgba(125,211,252,0.75) 14%, transparent 30%, rgba(96,165,250,0.55) 58%, transparent 72%, rgba(186,230,253,0.4) 90%, transparent 100%)',
                maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
                WebkitMaskImage:
                  'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
              }}
            />

            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-ice/60 via-white/10 to-steel/50 p-[2px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-noir-bg">
                <img
                  src={profileImage}
                  alt="Ganesh Kumaran S"
                  className="h-full w-full scale-110 object-cover object-[center_18%]"
                />
              </div>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 font-sans text-[11px] uppercase tracking-[0.28em] text-noir-muted transition hover:text-ice"
        aria-label="Scroll to about"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaArrowDown className="text-[10px]" />
        </motion.span>
      </motion.button>
    </section>
  )
}

export default Hero
