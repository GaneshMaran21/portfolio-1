import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  return (
    <section id="about" className="relative overflow-hidden bg-noir-bg px-6 py-24">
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

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-6 font-sans text-[1.08rem] leading-[1.85] text-noir-muted border-l-2 border-[#38bdf8]/30 pl-6"
        >
          <p>
            I’m a full-stack engineer working on LLM integrations at SST Cloud. I build APIs
            for an analytics platform and work on an internal assistant that uses Amazon
            Bedrock and custom MCP tools to access application data. Before that, I built
            web and mobile features for construction ERP and travel booking products.
          </p>
          <p>
            My core stack is React, React Native, TypeScript, NestJS, and Node.js. I’m
            interested in roles where I can own features across the product, from API
            design and interfaces to testing and deployment.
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
