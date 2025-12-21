import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

// Project images from public folder
const project1Images = [
  '/project-images/project1/1.png',
  '/project-images/project1/2.png',
  '/project-images/project1/3.png',
  '/project-images/project1/4.png',
]

const project2Images = [
  '/project-images/project2/1.png',
  '/project-images/project2/2.png',
  '/project-images/project2/3.png',
  '/project-images/project2/4.png',
]

// Simple Image Gallery Component - Shows 2 images
const ImageGallery = ({ images, color }) => {
  return (
    <div className="relative w-full">
      <div className={`glass rounded-3xl p-4 bg-gradient-to-br ${color} opacity-20 relative overflow-hidden`}>
        <div className="grid grid-cols-2 gap-4">
          {images.slice(0, 2).map((img, imgIndex) => (
            <motion.img
              key={imgIndex}
              src={img}
              alt={`Project screenshot ${imgIndex + 1}`}
              className="rounded-xl w-full h-auto shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  const projects = [
    {
      title: 'MoneyX',
      description: 'A comprehensive expense tracking mobile application designed to help users manage their finances effectively. The app enables users to track expenses, set savings goals, and receive timely payment reminders, making financial management seamless and intuitive.',
      longDescription: 'MoneyX is a full-stack expense tracking application that empowers users to take control of their finances. Built with React Native for cross-platform mobile support, the app provides real-time expense tracking, categorization, budget management, and intelligent reminders for upcoming payments. The backend architecture ensures secure data handling and smooth performance across devices.',
      technologies: ['React Native', 'TypeScript', 'Node.js', 'NestJS', 'MongoDB', 'SCSS', 'JavaScript'],
      githubFrontend: 'https://github.com/GaneshMaran21/Expense_tracker_frontend',
      githubBackend: 'https://github.com/GaneshMaran21/Expense_tracker_backend',
      liveDemo: null,
      images: project1Images,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Portfolio',
      description: 'A symbolically designed portfolio website that represents my professional identity. This responsive portfolio features unique UI/UX implementations for both web and mobile platforms, allowing users to experience different functionalities by rotating their device - showcasing the versatility of modern web development.',
      longDescription: 'Gem is a thoughtfully crafted portfolio project that demonstrates advanced frontend development skills. Built entirely from scratch without AI assistance, it showcases custom responsive designs that adapt intelligently to device orientation. The portfolio integrates EmailJS for seamless contact functionality and features smooth animations and transitions throughout. This project highlights attention to detail, creative problem-solving, and mastery of modern web technologies.',
      technologies: ['React', 'TypeScript', 'HTML', 'SCSS', 'EmailJS'],
      githubFrontend: 'https://github.com/GaneshMaran21/gem',
      githubBackend: null,
      liveDemo: 'https://gem-ashen-xi.vercel.app/',
      images: project2Images,
      color: 'from-purple-500 to-pink-500',
    },
  ]

  return (
    <section id="projects" className="min-h-screen py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text"
        >
          Personal Projects
        </motion.h2>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, rotateX: 20 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 100, rotateX: 20 }}
              transition={{ delay: index * 0.3, duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Project Images Gallery */}
              <div className="flex-1 relative">
                <ImageGallery images={project.images} color={project.color} />
              </div>

              {/* Project Content */}
              <div className="flex-1 glass rounded-3xl p-8">
                <motion.h3
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ delay: index * 0.3 + 0.2, duration: 0.8 }}
                  className="text-3xl font-bold mb-4 gradient-text"
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ delay: index * 0.3 + 0.3, duration: 0.8 }}
                  className="text-gray-300 mb-6 leading-relaxed"
                >
                  {project.description}
                </motion.p>

                {/* Technologies */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.3 + 0.4, duration: 0.8 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 text-gray-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>

                {/* Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.3 + 0.5, duration: 0.8 }}
                  className="flex gap-4"
                >
                  {project.githubFrontend && (
                    <motion.a
                      href={project.githubFrontend}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
                    >
                      <FaGithub /> Frontend
                    </motion.a>
                  )}
                  {project.githubBackend && (
                    <motion.a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
                    >
                      <FaGithub /> Backend
                    </motion.a>
                  )}
                  {project.liveDemo && (
                    <motion.a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold transition-all hover:shadow-lg"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </motion.a>
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

