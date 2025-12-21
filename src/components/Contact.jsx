import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaFileDownload, FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const configEmail={
    serviceKey:"service_nt84q5j",
    template:"template_5h25kto",
    publicKey:"xTXRnOySEMsber2Wa"

}
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // You'll need to set up EmailJS service ID, template ID, and public key
      await emailjs.send(
        configEmail?.serviceKey, // Replace with your EmailJS service ID
        configEmail?.template, // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        configEmail?.publicKey // Replace with your EmailJS public key
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus(''), 3000)
    }
  }

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/GaneshMaran21', label: 'GitHub', color: 'hover:text-gray-300' },
    { icon: FaLinkedin, href: 'http://linkedin.com/in/ganesh-s-b362b733a', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: FaEnvelope, href: 'mailto:ganesh6kumaran@gmail.com', label: 'Email', color: 'hover:text-red-400' },
    { icon: FaPhone, href: 'tel:8903835974', label: 'Phone', color: 'hover:text-green-400' },
  ]

  return (
    <section id="contact" className="min-h-screen py-20 px-6">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text"
        >
          Get In Touch
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
            </p>

            {/* Social Links */}
            <div className="space-y-4 mb-8">
              {socialLinks.map(({ icon: Icon, href, label, color }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') || href.startsWith('tel:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  className={`flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors ${color} text-gray-300`}
                >
                  <Icon className="text-2xl" />
                  <span className="text-lg">{label}</span>
                </motion.a>
              ))}
            </div>

            {/* Resume Download */}
            <motion.a
              href="/resume/Ganesh CV  2025.pdf"
              download="Ganesh_Kumaran_Resume.pdf"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg transition-all"
            >
              <FaFileDownload /> Download Resume
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Send Message</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows="6"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>
            </div>

            {/* Status Notification */}
            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`mb-4 p-4 rounded-xl flex items-center gap-3 ${
                    status === 'success'
                      ? 'bg-green-500/20 border border-green-400/50'
                      : status === 'error'
                      ? 'bg-red-500/20 border border-red-400/50'
                      : 'bg-blue-500/20 border border-blue-400/50'
                  }`}
                >
                  {status === 'sending' && (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <FaSpinner className="text-blue-400 text-xl" />
                      </motion.div>
                      <span className="text-blue-300 font-medium">Sending your message...</span>
                    </>
                  )}
                  {status === 'success' && (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      >
                        <FaCheckCircle className="text-green-400 text-2xl" />
                      </motion.div>
                      <div>
                        <p className="text-green-300 font-semibold">Message Sent Successfully!</p>
                        <p className="text-green-400/80 text-sm">I'll get back to you soon.</p>
                      </div>
                    </>
                  )}
                  {status === 'error' && (
                    <>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      >
                        <FaTimesCircle className="text-red-400 text-2xl" />
                      </motion.div>
                      <div>
                        <p className="text-red-300 font-semibold">Failed to Send Message</p>
                        <p className="text-red-400/80 text-sm">Please try again or contact me directly.</p>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={status !== 'sending' ? { scale: 1.05 } : {}}
              whileTap={status !== 'sending' ? { scale: 0.95 } : {}}
              className={`w-full px-6 py-4 rounded-xl text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                status === 'success'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : status === 'error'
                  ? 'bg-gradient-to-r from-red-500 to-rose-500'
                  : 'bg-gradient-to-r from-blue-500 to-purple-500'
              }`}
            >
              {status === 'sending' ? (
                <>
                  <FaSpinner className="animate-spin" /> Sending...
                </>
              ) : status === 'success' ? (
                <>
                  <FaCheckCircle /> Message Sent!
                </>
              ) : status === 'error' ? (
                <>
                  <FaTimesCircle /> Try Again
                </>
              ) : (
                'Send Message'
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact

