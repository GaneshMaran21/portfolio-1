import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  SiReact,
  SiTypescript,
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
  SiTailwindcss,
} from 'react-icons/si'
import { FaAws, FaBrain, FaCube, FaMicrosoft, FaServer, FaTools, FaRocket, FaCheckCircle } from 'react-icons/fa'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })

  const buckets = [
    {
      title: 'LLM & Agent Systems',
      icon: FaBrain,
      chips: [
        { name: 'LLM Integration', detail: 'Tooling + reliability' },
        { name: 'Agentic Workflows', detail: 'Multi-step reasoning' },
        { name: 'Tool Calling', detail: 'Models that act' },
        { name: 'Context Orchestration', detail: 'Good prompts, real context' },
      ],
    },
    {
      title: 'MCP Tool Servers',
      icon: FaServer,
      chips: [
        { name: 'MCP Servers', detail: 'Built & published' },
        { name: 'Dynamic Tools', detail: 'Composable providers' },
        { name: 'Agent Tooling', detail: 'Runtime-ready capabilities' },
        { name: 'Integration Contracts', detail: 'Predictable interfaces' },
      ],
    },
    {
      title: 'Product Engineering',
      icon: FaCube,
      chips: [
        { name: 'React', detail: 'Interfaces that ship' },
        { name: 'React Native', detail: 'Cross-platform UX' },
        { name: 'TypeScript', detail: 'Maintainable systems' },
        { name: 'NestJS', detail: 'Backend architecture' },
        { name: 'Node.js', detail: 'Production services' },
        { name: 'MongoDB', detail: 'Data modeling' },
        { name: 'SQL', detail: 'Query + reporting' },
        { name: 'REST APIs', detail: 'Clean endpoints' },
        { name: 'Redux', detail: 'State at scale' },
        { name: 'Tailwind CSS', detail: 'Fast UI delivery' },
      ],
      techIcons: {
        React: SiReact,
        'React Native': SiReact,
        TypeScript: SiTypescript,
        NestJS: SiNestjs,
        'Node.js': SiNodedotjs,
        MongoDB: SiMongodb,
        SQL: SiMysql,
        'REST APIs': SiExpress,
        Redux: SiRedux,
        'Tailwind CSS': SiTailwindcss,
      },
    },
    {
      title: 'Deploy & Observability',
      icon: FaRocket,
      chips: [
        { name: 'AWS', detail: 'Hosting + infrastructure' },
        { name: 'Vercel', detail: 'Frontend deployments' },
        { name: 'Render', detail: 'App hosting' },
        { name: 'Sentry', detail: 'Error tracking' },
        { name: 'Redis', detail: 'Caching + queues' },
        { name: 'Postman', detail: 'API verification' },
        { name: 'Git / GitHub', detail: 'Collaboration' },
        { name: 'Production-minded', detail: 'Reliability-first' },
      ],
      techIcons: {
        AWS: SiAmazonaws,
        Sentry: SiSentry,
        Redis: SiRedis,
        Postman: SiPostman,
        'Git / GitHub': SiGithub,
      },
    },
    {
      title: 'AWS Cloud & Application Development',
      icon: FaAws,
      chips: [
        { name: 'AWS Lambda & API Gateway', detail: 'Serverless compute and APIs' },
        { name: 'AWS SAM', detail: 'Build and deploy serverless applications' },
        { name: 'Amazon EC2', detail: 'Virtual servers and compute instances' },
        { name: 'AWS Elastic Beanstalk', detail: 'Managed web application deployment' },
        { name: 'Amazon VPC', detail: 'Subnets, routing, and security groups' },
        { name: 'Amazon S3 & CloudFront', detail: 'Object storage and content delivery' },
        { name: 'Amazon DynamoDB', detail: 'Managed NoSQL databases' },
        { name: 'Amazon RDS & Aurora', detail: 'Managed relational databases' },
        { name: 'AWS IAM', detail: 'Roles and least-privilege access' },
        { name: 'Amazon CloudWatch', detail: 'Application logs and metrics' },
      ],
    },
    {
      title: 'Azure AI Fundamentals',
      icon: FaMicrosoft,
      chips: [
        { name: 'Microsoft Foundry', detail: 'Model deployment and AI application development' },
        { name: 'Responsible AI', detail: 'Fairness, privacy, and reliability' },
        { name: 'Computer Vision', detail: 'Image analysis and multimodal inputs' },
        { name: 'Azure Speech', detail: 'Speech recognition and synthesis' },
      ],
    },
  ]

  const softSkills = [
    'System design mindset',
    'Evaluation & debugging',
    'Clean integration work',
    'Communication with product teams',
  ]

  return (
    <section id="skills" className="relative min-h-screen py-24 px-6 bg-noir-bg overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] opacity-[0.05]" aria-hidden>
        <div className="h-full w-full rounded-full bg-gradient-to-r from-ice/40 to-steel/20 blur-3xl" />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6 }}
          className="mb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-noir-cream/75"
        >
          What I build
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="font-sans text-[clamp(2.3rem,4.4vw,3.4rem)] font-bold leading-[0.95] tracking-tight text-white mb-10"
        >
          Skills & Capabilities <span className="text-ice">at scale</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {buckets.map((b, idx) => {
            const Icon = b.icon
            const techIcons = b.techIcons || {}

            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ delay: idx * 0.06, duration: 0.7 }}
                className="rounded-3xl border border-white/10 bg-[#050505]/35 p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#38bdf8]/8 border border-[#38bdf8]/20">
                      <Icon className="text-[#38bdf8] text-lg" />
                    </div>
                    <h3 className="font-sans text-xl font-bold text-white">{b.title}</h3>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#38bdf8]/0 via-[#38bdf8]/20 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {b.chips.map((c, chipIdx) => {
                    const IconChip = techIcons[c.name]
                    return (
                      <motion.div
                        key={c.name}
                        initial={{ opacity: 0, x: -8 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                        transition={{ delay: idx * 0.06 + chipIdx * 0.04, duration: 0.45 }}
                        whileHover={{
                          y: -3,
                          scale: 1.01,
                          borderColor: 'rgba(56, 189, 248, 0.45)',
                          boxShadow: '0 8px 28px rgba(56, 189, 248, 0.12), inset 0 1px 0 rgba(125, 211, 252, 0.08)',
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="group flex cursor-default items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:bg-[#38bdf8]/[0.07]"
                      >
                        <motion.div
                          whileHover={{ scale: 1.12, rotate: 4 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/20 bg-[#38bdf8]/6 text-[#38bdf8] transition-colors duration-300 group-hover:border-[#38bdf8]/50 group-hover:bg-[#38bdf8]/15 group-hover:shadow-[0_0_14px_rgba(56,189,248,0.25)]"
                        >
                          {IconChip ? <IconChip className="text-sm" /> : <FaTools className="text-sm" />}
                        </motion.div>
                        <div className="min-w-0">
                          <div className="font-sans text-sm font-semibold text-noir-cream transition-colors duration-300 group-hover:text-[#7dd3fc]">
                            {c.name}
                          </div>
                          <div className="font-sans text-xs text-noir-muted leading-relaxed transition-colors duration-300 group-hover:text-noir-cream/75">
                            {c.detail}
                          </div>
                        </div>
                        <motion.span
                          aria-hidden
                          className="ml-auto mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ delay: 0.18, duration: 0.65 }}
          className="mt-10"
        >
          <p className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-noir-cream/70">
            How I work
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
            {softSkills.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                transition={{ delay: 0.22 + i * 0.06, duration: 0.45 }}
                className="flex items-center gap-2.5"
              >
                <FaCheckCircle className="shrink-0 text-sm text-[#38bdf8]/80" />
                <span className="font-sans text-sm text-noir-cream/90">{s}</span>
                {i < softSkills.length - 1 && (
                  <span
                    className="ml-3 hidden h-1 w-1 rounded-full bg-[#38bdf8]/40 sm:inline-block"
                    aria-hidden
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

