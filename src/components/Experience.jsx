import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBriefcase } from 'react-icons/fa'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  const experiences = [
    {
      title: 'Software Developer',
      company: 'Valency Con Tech Pvt Ltd',
      period: 'Aug 2025 - Present',
      description: 'Built a cross-platform ERP system for construction management using React, React Native, NestJS, and MongoDB, enabling real-time project tracking and operational efficiency.',
      technologies: ['React', 'React Native', 'NestJS', 'MongoDB', 'TypeScript'],
      type: 'current',
    },
    {
      title: 'Software Engineer',
      company: 'Whats Plan Pvt Ltd',
      period: 'Jan 2025 - Aug 2025',
      description: 'Developed and maintained a responsive hotel and flight booking platform across web and mobile using React and React Native. Engineered dynamic UI components with Mantine, focusing on a seamless user experience. Utilized Redux Toolkit for robust state management, enabling real-time booking updates. Integrated APIs to fetch and display real-time data for hotel and flight availability.',
      technologies: ['JavaScript', 'TypeScript', 'React', 'React Native', 'Redux', 'Redux Toolkit', 'Mantine', 'HTML', 'CSS'],
      type: 'past',
    },
  ]

  return (
    <section id="experience" className="min-h-screen py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-500 to-cyan-400 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transform md:-translate-x-1/2 z-10 border-4 border-dark-primary" />

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, rotateY: 5 }}
                    className="glass rounded-2xl p-6 md:p-8"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <FaBriefcase className="text-blue-400 text-xl" />
                      <div>
                        <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                        <p className="text-lg text-blue-400 font-semibold">{exp.company}</p>
                        <p className="text-sm text-gray-400">{exp.period}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm border border-blue-400/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

