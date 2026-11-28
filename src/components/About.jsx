import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const highlights = [
  { label: 'MCP Servers', desc: 'Built & published' },
  { label: 'LLM Integration', desc: 'Production-grade' },
  { label: 'Agentic Workflows', desc: 'End-to-end' },
  { label: 'Full Stack', desc: 'Web · Mobile · API' },
  { label: 'Cloud Deploy', desc: 'AWS · Vercel · Render' },
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  return (
    <section id="about" className="relative min-h-screen overflow-hidden bg-noir-bg px-6 py-24">
      {/* Subtle ice accent top-right */}
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[500px] h-[500px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #38bdf8, transparent 70%)' }}
        aria-hidden
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl w-full">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6 }}
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-noir-cream/75"
        >
          Who I am
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="font-sans text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight text-white mb-10"
        >
          About <span className="text-[#38bdf8]">Me</span>
        </motion.h2>

        {/* Highlight chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {highlights.map((h) => (
            <div
              key={h.label}
              className="flex items-center gap-2 rounded-full border border-[#38bdf8]/25 bg-[#38bdf8]/08 px-4 py-2"
              style={{ background: 'rgba(56,189,248,0.06)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] shrink-0" />
              <span className="font-sans text-sm font-semibold text-noir-cream">{h.label}</span>
              <span className="font-sans text-xs text-noir-muted">{h.desc}</span>
            </div>
          ))}
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-6 font-sans text-[1.08rem] leading-[1.85] text-noir-muted border-l-2 border-[#38bdf8]/30 pl-6"
        >
          <p>
            I'm a{' '}
            <span className="font-semibold text-noir-cream">Full Stack Developer turned AI/LLM Engineer</span>
            {' '}who builds things that sit at the intersection of language models and real production systems. My work goes beyond prompting — I design and ship{' '}
            <span className="text-[#38bdf8] font-medium">MCP (Model Context Protocol) servers</span>,
            {' '}agentic workflows, and LLM-powered integrations that solve actual problems, not demos.
          </p>
          <p>
            On the engineering side, I've shipped cross-platform products using{' '}
            <span className="font-medium text-noir-cream">React, React Native, NestJS, Node.js, TypeScript, and MongoDB</span>
            {' '}— from booking platforms and ERP systems to my current work at{' '}
            <span className="font-medium text-noir-cream">SST Cloud</span>
            {' '}on a stats platform and a Cursor-style assistant with{' '}
            <span className="text-[#38bdf8] font-medium">AWS Bedrock</span>
            {' '}and MCP. I deploy and maintain products on{' '}
            <span className="font-medium text-noir-cream">AWS, Vercel, Render</span>
            {' '}— whatever the project needs — from zero to production.
            {' '}I also hold the{' '}
            <a href="#education" className="font-medium text-[#38bdf8] underline underline-offset-4">
              AWS Certified Developer – Associate and Microsoft Certified: Azure AI Fundamentals certifications
            </a>.
          </p>
          <p>
            What drives me is the ability to{' '}
            <span className="font-medium text-noir-cream">wire powerful AI models to real systems cleanly</span>
            {' '}— building tool servers, designing agent loops, managing context windows, and ensuring the output is reliable enough for a business to depend on. I treat AI not as a feature but as infrastructure.
          </p>
          <p>
            I'm currently{' '}
            <span className="text-[#38bdf8] font-medium">open to roles</span>
            {' '}where AI and product engineering overlap — teams building LLM tooling, AI-native products, or integrating models into existing platforms at scale.
          </p>
        </motion.div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="mt-12 h-px bg-gradient-to-r from-[#38bdf8]/40 via-[#60a5fa]/20 to-transparent"
        />
      </div>
    </section>
  )
}

export default About
