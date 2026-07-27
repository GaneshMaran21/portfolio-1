import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBriefcase } from 'react-icons/fa'

const experiences = [
  {
    title: 'Full Stack AI Engineer',
    company: 'SST Cloud Pvt Limited',
    period: 'Feb 2026 – Present',
    current: true,
    summary:
      'Building and extending a stats platform with production APIs, while leading an in-house Cursor-style AI assistant powered by AWS Bedrock, custom MCP servers, REST APIs, and database-backed context.',
    bullets: [
      'Designed and shipped APIs for a stats / analytics platform used in real product workflows',
      'Building a Cursor-like internal chatbot with AWS Bedrock for LLM inference',
      'Implemented MCP servers and tool APIs so the assistant can act on real systems',
      'Integrated APIs and database layers for context, persistence, and reliable responses',
    ],
    technologies: [
      'AWS Bedrock',
      'MCP',
      'TypeScript',
      'Node.js',
      'REST APIs',
      'Database',
      'LLM Integration',
      'Agent Tooling',
    ],
  },
  {
    title: 'Software Developer',
    company: 'Valency Con Tech Pvt Ltd',
    period: 'Aug 2025 – Jan 2026',
    current: false,
    summary:
      'Built a cross-platform ERP system for construction management, enabling real-time project tracking and operational efficiency across web and mobile.',
    bullets: [
      'Delivered ERP features with React, React Native, NestJS, and MongoDB',
      'Shipped production-ready workflows for project tracking and operations',
      'Worked end-to-end across UI, APIs, and data modeling',
    ],
    technologies: ['React', 'React Native', 'NestJS', 'MongoDB', 'TypeScript'],
  },
  {
    title: 'Software Engineer',
    company: 'Whats Plan Pvt Ltd',
    period: 'Jan 2025 – Aug 2025',
    current: false,
    summary:
      'Developed and maintained a hotel and flight booking platform across web and mobile, with real-time availability and a focus on smooth booking UX.',
    bullets: [
      'Built responsive booking experiences with React and React Native',
      'Engineered UI with Mantine and managed state with Redux Toolkit',
      'Integrated APIs for live hotel and flight availability updates',
    ],
    technologies: [
      'React',
      'React Native',
      'TypeScript',
      'Redux Toolkit',
      'Mantine',
      'JavaScript',
    ],
  },
]

const ease = [0.22, 1, 0.36, 1]

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.12 })

  return (
    <section
      id="experience"
      className="relative min-h-screen overflow-hidden bg-noir-bg px-6 py-24"
    >
      <div
        className="pointer-events-none absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
        aria-hidden
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, ease }}
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-noir-cream/75"
        >
          Career path
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.08, duration: 0.7, ease }}
          className="mb-12 font-sans text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          Experience <span className="text-[#38bdf8]">& Impact</span>
        </motion.h2>

        <div className="relative space-y-8 pl-2 md:pl-0">
          {/* Timeline line draws in */}
          <motion.div
            aria-hidden
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="absolute bottom-4 left-[11px] top-4 w-px origin-top bg-gradient-to-b from-[#38bdf8]/55 via-[#38bdf8]/22 to-transparent md:left-[15px]"
          />

          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, x: -36 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
              transition={{ delay: 0.22 + index * 0.18, duration: 0.75, ease }}
              className="relative pl-10 md:pl-12"
            >
              {/* Timeline node */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{
                  delay: 0.35 + index * 0.18,
                  type: 'spring',
                  stiffness: 380,
                  damping: 18,
                }}
                className={`absolute left-0 top-7 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 md:left-1 ${
                  exp.current
                    ? 'border-[#38bdf8] bg-[#38bdf8]/20 shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                    : 'border-white/25 bg-noir-bg'
                }`}
              >
                {exp.current ? (
                  <motion.span
                    className="h-2 w-2 rounded-full bg-[#38bdf8]"
                    animate={{ scale: [1, 1.45, 1], opacity: [1, 0.65, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-noir-muted" />
                )}
              </motion.div>

              <motion.div
                whileHover={{
                  y: -4,
                  borderColor: 'rgba(56, 189, 248, 0.4)',
                  boxShadow: '0 16px 48px rgba(56, 189, 248, 0.12)',
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group rounded-3xl border border-white/10 bg-[#050505]/40 p-6 md:p-8"
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <motion.div
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#38bdf8]/8 transition-colors group-hover:border-[#38bdf8]/50 group-hover:bg-[#38bdf8]/15 group-hover:shadow-[0_0_18px_rgba(56,189,248,0.25)]"
                    >
                      <FaBriefcase className="text-[#38bdf8]" />
                    </motion.div>
                    <div>
                      <h3 className="font-sans text-xl font-bold text-white transition-colors group-hover:text-ice md:text-2xl">
                        {exp.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-base font-semibold text-[#38bdf8]">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="font-sans text-sm text-noir-muted">{exp.period}</span>
                    {exp.current && (
                      <motion.span
                        animate={{
                          boxShadow: [
                            '0 0 0 rgba(56,189,248,0)',
                            '0 0 14px rgba(56,189,248,0.35)',
                            '0 0 0 rgba(56,189,248,0)',
                          ],
                        }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[#7dd3fc]"
                      >
                        Current
                      </motion.span>
                    )}
                  </div>
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.4 + index * 0.18, duration: 0.6 }}
                  className="mb-5 font-sans text-[0.98rem] leading-relaxed text-noir-muted"
                >
                  {exp.summary}
                </motion.p>

                <ul className="mb-6 space-y-2.5">
                  {exp.bullets.map((bullet, bi) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -12 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                      transition={{ delay: 0.48 + index * 0.18 + bi * 0.07, duration: 0.45, ease }}
                      className="flex gap-3 font-sans text-sm leading-relaxed text-noir-cream/85"
                    >
                      <motion.span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]"
                        animate={
                          isInView
                            ? { scale: [1, 1.35, 1] }
                            : { scale: 1 }
                        }
                        transition={{
                          delay: 0.55 + index * 0.18 + bi * 0.07,
                          duration: 0.6,
                        }}
                      />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, ti) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                      transition={{
                        delay: 0.55 + index * 0.18 + ti * 0.04,
                        type: 'spring',
                        stiffness: 360,
                        damping: 20,
                      }}
                      whileHover={{
                        y: -3,
                        scale: 1.05,
                        borderColor: 'rgba(56, 189, 248, 0.55)',
                        backgroundColor: 'rgba(56, 189, 248, 0.14)',
                      }}
                      className="cursor-default rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 px-3 py-1 font-sans text-xs font-medium text-[#7dd3fc]"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
