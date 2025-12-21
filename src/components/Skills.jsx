import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiAntdesign,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiRedux,
  SiGit,
  SiGithub,
  SiPostman,
  SiRedis,
  SiAmazonaws,
  SiSentry,
  SiTwilio,
  SiTailwindcss,
} from 'react-icons/si'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: SiReact, color: 'text-cyan-400' },
        { name: 'React Native', icon: SiReact, color: 'text-cyan-400' },
        { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
        { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500' },
        { name: 'HTML', icon: SiHtml5, color: 'text-orange-400' },
        { name: 'CSS', icon: SiCss3, color: 'text-blue-400' },
        { name: 'Bootstrap', icon: SiBootstrap, color: 'text-purple-400' },
        { name: 'Ant Design', icon: SiAntdesign, color: 'text-blue-500' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-400' },
        { name: 'NestJS', icon: SiNestjs, color: 'text-red-400' },
        { name: 'Express.js', icon: SiExpress, color: 'text-gray-400' },
        { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
        { name: 'SQL', icon: SiMysql, color: 'text-blue-400' },
        { name: 'REST API', icon: SiExpress, color: 'text-indigo-400' },
      ],
    },
    {
      title: 'State & Data',
      skills: [
        { name: 'Redux', icon: SiRedux, color: 'text-purple-400' },
        { name: 'Redux Saga', icon: SiRedux, color: 'text-purple-500' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: SiGit, color: 'text-orange-400' },
        { name: 'GitHub', icon: SiGithub, color: 'text-gray-300' },
        { name: 'Postman', icon: SiPostman, color: 'text-orange-500' },
        { name: 'Redis', icon: SiRedis, color: 'text-red-500' },
        { name: 'AWS', icon: SiAmazonaws, color: 'text-orange-400' },
        { name: 'Sentry', icon: SiSentry, color: 'text-purple-400' },
        { name: 'Twilio', icon: SiTwilio, color: 'text-red-400' },
      ],
    },
  ]

  const softSkills = [
    'Problem Solving',
    'Adaptability',
    'Clean Code Mindset',
    'Team Collaboration',
  ]

  return (
    <section id="skills" className="min-h-screen py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -15 }}
              transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-blue-400">{category.title}</h3>
              <div className="grid grid-cols-3 gap-4">
                {category.skills.map((skill, index) => {
                  const Icon = skill.icon
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ delay: categoryIndex * 0.2 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex flex-col items-center p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Icon className={`text-4xl ${skill.color} mb-2`} />
                      <span className="text-sm text-center text-gray-300">{skill.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="glass rounded-3xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-purple-400">Soft Skills</h3>
          <div className="flex flex-wrap gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 text-gray-300 font-medium"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

