import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaFileDownload,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
} from 'react-icons/fa'

const ease = [0.22, 1, 0.36, 1]

const configEmail = {
  serviceKey: 'service_nt84q5j',
  template: 'template_5h25kto',
  publicKey: 'xTXRnOySEMsber2Wa',
}

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/GaneshMaran21', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/ganesh-s-b362b733a', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:ganesh6kumaran@gmail.com', label: 'Email' },
  { icon: FaPhone, href: 'tel:+918903835974', label: 'Phone' },
  {
    icon: FaWhatsapp,
    href: 'https://wa.me/918903835974',
    label: 'WhatsApp',
  },
]

const inputClass =
  'w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 font-sans text-white placeholder:text-noir-muted focus:border-[#38bdf8]/50 focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/20 transition-all'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.12 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(
        configEmail.serviceKey,
        configEmail.template,
        {
          // Match common EmailJS template variable names
          from_name: formData.name,
          name: formData.name,
          user_name: formData.name,
          from_email: formData.email,
          email: formData.email,
          user_email: formData.email,
          reply_to: formData.email,
          message: formData.message,
        },
        configEmail.publicKey
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus(''), 3000)
    }
  }

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-noir-bg px-6 py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[400px] w-[400px] rounded-full opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #60a5fa, transparent 70%)' }}
        aria-hidden
      />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, ease }}
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-noir-cream/75"
        >
          Reach out
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.08, duration: 0.7, ease }}
          className="mb-12 font-sans text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          Get In <span className="text-[#38bdf8]">Touch</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
            transition={{ delay: 0.15, duration: 0.75, ease }}
            className="rounded-3xl border border-white/10 bg-[#050505]/40 p-8"
          >
            <h3 className="mb-4 font-sans text-2xl font-bold text-white">Let&apos;s Connect</h3>
            <p className="mb-8 font-sans text-[0.98rem] leading-relaxed text-noir-muted">
              Open to AI/LLM engineering roles, full-stack product work, and collaborations on MCP
              servers, agent systems, and production LLM integrations.
            </p>

            <div className="mb-8 space-y-3">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') || href.startsWith('tel:') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -12 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                  transition={{ delay: 0.22 + index * 0.06, duration: 0.5, ease }}
                  whileHover={{ x: 4, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 font-sans text-noir-cream transition hover:bg-[#38bdf8]/[0.06] hover:text-white"
                >
                  <Icon className="text-xl text-[#38bdf8]" />
                  <span className="font-medium">{label}</span>
                </motion.a>
              ))}
            </div>

            <motion.a
              href="/resume/Ganesh_Kumaran_Resume_2026.pdf"
              download="Ganesh_Kumaran_Resume.pdf"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-ice to-steel px-6 py-3.5 font-sans text-sm font-semibold text-noir-bg shadow-[0_0_24px_rgba(125,211,252,0.22)] transition hover:brightness-110"
            >
              <FaFileDownload />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 28 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
            transition={{ delay: 0.15, duration: 0.75, ease }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-[#050505]/40 p-8"
          >
            <h3 className="mb-6 font-sans text-2xl font-bold text-white">Send Message</h3>

            <div className="mb-6 space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block font-sans text-sm font-medium text-noir-cream/90">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block font-sans text-sm font-medium text-noir-cream/90">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className={inputClass}
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block font-sans text-sm font-medium text-noir-cream/90">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows="6"
                  className={`${inputClass} resize-none`}
                  placeholder="Tell me about the role or project..."
                />
              </div>
            </div>

            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className={`mb-4 flex items-center gap-3 rounded-xl border p-4 font-sans text-sm ${
                    status === 'success'
                      ? 'border-green-400/40 bg-green-500/10 text-green-300'
                      : status === 'error'
                        ? 'border-red-400/40 bg-red-500/10 text-red-300'
                        : 'border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#7dd3fc]'
                  }`}
                >
                  {status === 'sending' && (
                    <>
                      <FaSpinner className="animate-spin text-lg" />
                      <span>Sending your message...</span>
                    </>
                  )}
                  {status === 'success' && (
                    <>
                      <FaCheckCircle className="text-lg text-green-400" />
                      <span>Message sent — I&apos;ll get back to you soon.</span>
                    </>
                  )}
                  {status === 'error' && (
                    <>
                      <FaTimesCircle className="text-lg text-red-400" />
                      <span>Failed to send. Please try again or email directly.</span>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
              whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-ice to-steel px-6 py-3.5 font-sans text-sm font-semibold text-noir-bg shadow-[0_0_24px_rgba(125,211,252,0.22)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Sending...
                </>
              ) : status === 'success' ? (
                <>
                  <FaCheckCircle />
                  Sent!
                </>
              ) : status === 'error' ? (
                <>
                  <FaTimesCircle />
                  Try Again
                </>
              ) : (
                'Send Message'
              )}
            </motion.button>
          </motion.form>
        </div>

        <footer className="mt-20 border-t border-white/5 pt-8 text-center">
          <p className="font-sans text-sm text-noir-muted">
            © {new Date().getFullYear()} Ganesh Kumaran S · Full Stack AI Engineer
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
