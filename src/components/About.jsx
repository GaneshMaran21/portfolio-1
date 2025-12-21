import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-8 md:p-12"
        >
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-8 gradient-text"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6 text-lg text-gray-300 leading-relaxed"
          >
            <p>
              I am a <span className="text-blue-400 font-semibold">Full Stack Developer</span> who designs and builds end-to-end applications that work seamlessly across web, mobile, and tablet platforms. With a strong JavaScript foundation, I enjoy turning complex ideas into clean, scalable, and user-focused solutions.
            </p>
            <p>
              My professional journey includes real-world experience developing production-level applications, including a live hotel and flight booking system. I have worked across the stack—crafting responsive user interfaces, designing APIs, managing databases, and ensuring smooth integration between frontend and backend systems.
            </p>
            <p>
              I am driven by continuous learning and real problem-solving. I focus on writing maintainable code, improving performance, and building applications that scale well across devices—while growing consistently through My Own Life journey.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

