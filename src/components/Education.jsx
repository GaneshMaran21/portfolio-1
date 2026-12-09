import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGraduationCap, FaAws, FaMicrosoft } from 'react-icons/fa'

const ease = [0.22, 1, 0.36, 1]

const degree = {
  title: 'Bachelor of Science in Computer Science',
  institution: 'Scott Christian College',
  period: '2019 – 2022',
  detail: '78%',
  description:
    'Foundation in computer science with coursework spanning programming, data structures, algorithms, and software engineering — the base for full-stack and AI engineering work.',
}

const certifications = [
  {
    title: 'AWS Certified Developer – Associate',
    provider: 'Amazon Web Services',
    icon: FaAws,
    examCode: 'DVA-C02',
    score: 960,
    credentialPlatform: 'Credly',
    credentialUrl: 'https://www.credly.com/badges/7a66df65-8db6-4b13-b12b-b5c15c680b6b/public_url',
    description:
      'Developing, securing, deploying, and troubleshooting applications on AWS.',
    topics: ['Lambda', 'API Gateway', 'DynamoDB', 'S3', 'CloudFormation', 'CI/CD'],
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    provider: 'Microsoft',
    icon: FaMicrosoft,
    examCode: 'AI-901',
    score: 966,
    credentialPlatform: 'Microsoft Learn',
    credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/GaneshS-0459/8E62C3A78FBBB275?sharingId=1B6B3697A3EF6300',
    description:
      'Foundational AI concepts and building AI applications and agents with Microsoft Foundry.',
    topics: ['Microsoft Foundry', 'Generative AI', 'Computer Vision', 'Responsible AI'],
  },
]

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.12 })

  return (
    <section
      id="education"
      className="relative min-h-screen overflow-hidden bg-noir-bg px-6 py-24"
    >
      <motion.div
        className="pointer-events-none absolute -left-20 bottom-1/4 h-[360px] w-[360px] rounded-full opacity-[0.05]"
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
          Academic background
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.08, duration: 0.7, ease }}
          className="mb-12 font-sans text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          Education <span className="text-[#38bdf8]">& Training</span>
        </motion.h2>

        <motion.article
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
          transition={{ delay: 0.12, duration: 0.75, ease }}
          whileHover={{
            y: -4,
            borderColor: 'rgba(56, 189, 248, 0.35)',
            boxShadow: '0 16px 48px rgba(56, 189, 248, 0.1)',
          }}
          className="group mb-8 rounded-3xl border border-white/10 bg-[#050505]/40 p-8 md:p-10"
        >
          <motion.div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#38bdf8]/10 transition-colors group-hover:border-[#38bdf8]/50 group-hover:bg-[#38bdf8]/18">
              <FaGraduationCap className="text-2xl text-[#38bdf8]" />
            </div>

            <div className="flex-1">
              <h3 className="font-sans text-2xl font-bold text-white md:text-3xl">{degree.title}</h3>
              <p className="mt-2 font-sans text-lg font-semibold text-[#38bdf8]">
                {degree.institution}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 font-sans text-base text-noir-cream/85">
                <span>{degree.period}</span>
                <span className="text-noir-muted">•</span>
                <span className="font-semibold text-[#7dd3fc]">{degree.detail}</span>
              </div>
              <p className="mt-5 font-sans text-[0.98rem] leading-relaxed text-noir-muted">
                {degree.description}
              </p>
            </div>
          </motion.div>
        </motion.article>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 0.2, duration: 0.6, ease }}
          className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-noir-cream/75"
        >
          Certifications
        </motion.p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ delay: 0.25 + index * 0.1, duration: 0.7, ease }}
              whileHover={{
                y: -4,
                borderColor: 'rgba(56, 189, 248, 0.35)',
                boxShadow: '0 12px 40px rgba(56, 189, 248, 0.08)',
              }}
              className="group rounded-3xl border border-white/10 bg-[#050505]/40 p-6 md:p-8"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#38bdf8]/10 transition-colors group-hover:border-[#38bdf8]/50 group-hover:bg-[#38bdf8]/15">
                  <cert.icon className="text-xl text-[#38bdf8]" />
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
                    Passed
                  </span>
                  <span className="font-sans text-xs font-medium text-noir-muted">
                    {cert.examCode} · Score {cert.score}
                  </span>
                </div>
              </div>

              <h3 className="font-sans text-lg font-bold text-white md:text-xl">{cert.title}</h3>
              <p className="mt-1 font-sans text-sm font-semibold text-[#38bdf8]">{cert.provider}</p>
              <p className="mt-4 font-sans text-sm leading-relaxed text-noir-muted">
                {cert.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {cert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 px-3 py-1 font-sans text-xs font-medium text-[#7dd3fc]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-full border border-[#38bdf8]/35 px-4 py-2 text-sm font-semibold text-[#7dd3fc] hover:bg-[#38bdf8]/10"
                >
                  Verify credential on {cert.credentialPlatform}
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
