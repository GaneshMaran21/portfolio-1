import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGraduationCap } from 'react-icons/fa'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  const education = {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Scott Christian College',
    period: '2019 - 2022',
    percentage: '78%',
  }

  return (
    <section id="education" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text"
        >
          Education
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
          animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.8, rotateY: -20 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02, rotateY: 5 }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-start gap-6 mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0"
              >
                <FaGraduationCap className="text-3xl text-white" />
              </motion.div>
              <div className="flex-1">
                <motion.h3
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-3xl font-bold text-white mb-2"
                >
                  {education.degree}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-xl text-blue-400 font-semibold mb-2"
                >
                  {education.institution}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="flex items-center gap-4 text-gray-300"
                >
                  <span className="text-lg">{education.period}</span>
                  <span className="text-2xl">•</span>
                  <span className="text-lg font-semibold text-cyan-400">{education.percentage}</span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education

