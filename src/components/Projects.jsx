import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FaGithub,
  FaExternalLinkAlt,
  FaDownload,
  FaRobot,
  FaMobileAlt,
  FaChartLine,
  FaDatabase,
} from 'react-icons/fa'

const ease = [0.22, 1, 0.36, 1]

const POCKET_WORKBENCH_VIDEO =
  'https://github.com/GaneshMaran21/portfolio-1/releases/download/v2.0.2/pocket-workbench-live-demo.mp4'
const POCKET_WORKBENCH_APK =
  'https://github.com/GaneshMaran21/Pocket-Workbench/releases/download/v1.0.0/Pocket-Workbench-0.1-arm64.apk'
const CHATBOT_VIDEO = import.meta.env.VITE_CHATBOT_VIDEO_URL ?? ''
const EXPENSE_VIDEO = import.meta.env.VITE_EXPENSE_VIDEO_URL ?? ''
const EXPENSE_APK = import.meta.env.VITE_EXPENSE_APK_URL ?? ''

const projects = [
  {
    id: 'pocket-workbench',
    title: 'Pocket Workbench for Android',
    badge: 'Personal project',
    icon: FaRobot,
    summary:
      'I built a native Android workspace that bundles the Codex runtime and lets developers review proposed changes, edit files, and run project tasks from a phone.',
    highlights: [
      'Connected Jetpack Compose to Codex App Server over JSON-RPC.',
      'Added isolated workspaces, local history, a tabbed editor, and a task runner.',
      'Recorded a live emulator test: Codex diagnosed a failing shell test, proposed a one-line diff, and passed both cases after approval.',
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Android',
      'Codex App Server',
      'JSON-RPC',
      'WebView',
    ],
    video: POCKET_WORKBENCH_VIDEO,
    videoCaption: '0.2 preview · Live debugging, diff approval, and settings',
    portraitVideo: true,
    liveUrl: null,
    githubUrl: 'https://github.com/GaneshMaran21/Pocket-Workbench',
    githubBackend: null,
    downloadUrl: POCKET_WORKBENCH_APK,
    downloadLabel: 'Download APK (0.1 preview, ARM64)',
  },
  {
    id: 'sst-cloud-assistant',
    title: 'SST Cloud Assistant',
    badge: 'Production',
    icon: FaDatabase,
    summary:
      'Company knowledge assistant with Strict and Hybrid modes. Strict answers only from an internal knowledge base; Hybrid falls back to general LLM chat when queries are off-scope.',
    highlights: [
      'Gemini embeddings in SQLite with keyword retrieval fallback',
      'Conversation-aware routing for multi-turn follow-ups',
      'Query logging to SQLite for observability and demo validation',
    ],
    technologies: [
      'Node.js',
      'Express',
      'React',
      'Google Gemini',
      'RAG',
      'SQLite',
      'Vector Search',
      'REST API',
    ],
    video: CHATBOT_VIDEO,
    liveUrl: null,
    githubUrl: null,
    githubBackend: null,
    downloadUrl: null,
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    badge: 'Open source',
    icon: FaMobileAlt,
    summary:
      'An open-source mobile app for tracking expenses, setting category budgets, and getting recurring reminders.',
    highlights: [
      'Cross-platform Expo app with Redux Saga and secure JWT auth',
      'NestJS API on Render with MongoDB, Swagger, and cron notifications',
      'Budget alerts, spending analytics, and recurring expense reminders',
    ],
    technologies: [
      'React Native',
      'Expo',
      'NestJS',
      'MongoDB',
      'TypeScript',
      'Redux Saga',
      'Render',
      'EAS Build',
    ],
    video: EXPENSE_VIDEO,
    liveUrl: null,
    githubUrl: 'https://github.com/GaneshMaran21/Expense_tracker_frontend',
    githubBackend: 'https://github.com/GaneshMaran21/Expense_tracker_backend',
    downloadUrl: EXPENSE_APK,
  },
  {
    id: 'redrob-ranker',
    title: 'Redrob Intelligent Candidate Ranker',
    badge: 'Python / IR',
    icon: FaChartLine,
    summary:
      'A hackathon project that ranks 100,000 candidate profiles for a senior AI engineering role. It combines semantic and keyword retrieval with penalties for suspicious records.',
    highlights: [
      'Offline MiniLM embeddings + BM25 hybrid retrieval against the job description',
      'Trap penalties for title mismatches, recycled blocks, and impossible records',
      'Skills trust scoring: proficiency × endorsements × duration × assessments',
      'Single-pass CPU ranker with min-heap top-100 — fully offline at inference',
    ],
    technologies: [
      'Python',
      'Sentence Transformers',
      'MiniLM',
      'BM25',
      'NumPy',
      'Hybrid Retrieval',
      'Streamlit',
      'Information Retrieval',
    ],
    video: null,
    showPipeline: true,
    liveUrl: null,
    githubUrl: 'https://github.com/GaneshMaran21/Hackathon_candidate_ranker',
    githubBackend: null,
    downloadUrl: null,
  },
]

const ProjectVideo = ({ src, title, caption = 'Demo recording', portrait }) => {
  if (!src) return null

  return (
    <div className="w-full max-w-sm">
      <div className="overflow-hidden rounded-2xl border border-[#38bdf8]/20 bg-black/40 shadow-[0_12px_40px_rgba(56,189,248,0.08)]">
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          className={`w-full bg-black/60 object-contain ${portrait ? 'h-[min(60vh,28rem)]' : 'aspect-video max-h-[220px]'}`}
          aria-label={`${title} demo video`}
        >
          Your browser does not support the video tag.
        </video>
      </div>
      <p className="mt-2 font-sans text-[11px] text-noir-muted">{caption}</p>
    </div>
  )
}

const PipelinePanel = ({ title }) => (
  <div className="w-full max-w-sm">
    <div className="rounded-2xl border border-[#38bdf8]/20 bg-[#050505]/60 p-5">
      <p className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-noir-muted">
        Ranking pipeline
      </p>
      <div className="space-y-3">
        {[
          'Precompute MiniLM + BM25 artifacts',
          'Stream 100K candidates (single pass)',
          'Trap & honeypot penalties',
          'Hybrid fit + skills trust score',
          'Min-heap top-100 + reasoning',
        ].map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#38bdf8]/25 bg-[#38bdf8]/8 font-sans text-[10px] font-bold text-[#7dd3fc]">
              {i + 1}
            </span>
            <span className="font-sans text-xs leading-snug text-noir-cream/85">{step}</span>
          </div>
        ))}
      </div>
    </div>
    <p className="mt-2 font-sans text-[11px] text-noir-muted">{title} — offline CPU inference</p>
  </div>
)

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.08 })

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-noir-bg px-6 py-24"
    >
      <div
        className="pointer-events-none absolute -right-32 top-1/3 h-[480px] w-[480px] rounded-full opacity-[0.05]"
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
          Selected work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.08, duration: 0.7, ease }}
          className="mb-14 font-sans text-[clamp(2.3rem,4.4vw,3.4rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          Projects <span className="text-[#38bdf8]">& Products</span>
        </motion.h2>

        <div className="space-y-14">
          {projects.map((project, index) => {
            const Icon = project.icon
            const reverse = index % 2 === 1

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 48 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
                transition={{ delay: 0.12 + index * 0.12, duration: 0.75, ease }}
                className={`flex flex-col gap-8 lg:items-center ${
                  reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
                }`}
              >
                {(project.video || project.showPipeline) && (
                  <div className="flex shrink-0 justify-center lg:w-[38%]">
                    {project.video ? (
                      <ProjectVideo
                        src={project.video}
                        title={project.title}
                        caption={project.videoCaption}
                        portrait={project.portraitVideo}
                      />
                    ) : (
                      <PipelinePanel title={project.title} />
                    )}
                  </div>
                )}

                <motion.div
                  whileHover={{
                    y: -4,
                    borderColor: 'rgba(56, 189, 248, 0.35)',
                    boxShadow: '0 16px 48px rgba(56, 189, 248, 0.1)',
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="group flex-1 rounded-3xl border border-white/10 bg-[#050505]/40 p-6 md:p-8"
                >
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#38bdf8]/8 transition-colors group-hover:border-[#38bdf8]/50 group-hover:bg-[#38bdf8]/15">
                        <Icon className="text-lg text-[#38bdf8]" />
                      </div>
                      <div>
                        <h3 className="font-sans text-2xl font-bold text-white transition-colors group-hover:text-ice md:text-[1.65rem]">
                          {project.title}
                        </h3>
                        <span className="mt-1 inline-block rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/8 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
                          {project.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mb-5 font-sans text-[0.98rem] leading-relaxed text-noir-muted">
                    {project.summary}
                  </p>

                  <ul className="mb-6 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 font-sans text-sm leading-relaxed text-noir-cream/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#38bdf8]/20 bg-[#38bdf8]/5 px-3 py-1 font-sans text-xs font-medium text-[#7dd3fc] transition-colors hover:border-[#38bdf8]/45 hover:bg-[#38bdf8]/12"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-ice to-steel px-5 py-2.5 font-sans text-sm font-semibold text-noir-bg shadow-[0_0_20px_rgba(125,211,252,0.22)] transition hover:brightness-110"
                      >
                        <FaExternalLinkAlt className="text-xs" />
                        Live Demo
                      </motion.a>
                    )}
                    {project.downloadUrl && (
                      <motion.a
                        href={project.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-5 py-2.5 font-sans text-sm font-semibold text-[#7dd3fc] transition hover:border-[#38bdf8]/55 hover:bg-[#38bdf8]/18"
                      >
                        <FaDownload className="text-xs" />
                        {project.downloadLabel ?? 'Download APK'}
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-sans text-sm font-medium text-noir-cream transition hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        <FaGithub className="text-sm" />
                        {project.githubBackend ? 'Frontend' : 'GitHub'}
                      </motion.a>
                    )}
                    {project.githubBackend && (
                      <motion.a
                        href={project.githubBackend}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-sans text-sm font-medium text-noir-cream transition hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        <FaGithub className="text-sm" />
                        Backend
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
