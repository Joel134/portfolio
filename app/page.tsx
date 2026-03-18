import { ThemeToggle } from './components/ThemeToggle'
import { ExternalLink, Github, Linkedin, Mail, Code2, Zap } from 'lucide-react'

const projects = [
  {
    title: 'SoftPOS iOS',
    description: 'First Tap to Pay on iPhone in Sweden & Finland. Flutter-based POS app with Apple Proximity APIs and real-time updates.',
    tech: ['Flutter', 'iOS', 'WebSocket', 'REST APIs'],
    link: '#',
  },
  {
    title: 'SoftPOS Android & Terminal',
    description: 'Multi-device POS solution with MethodChannel integration for native SDKs. Support for Sweden, Finland, Denmark, Norway, UK.',
    tech: ['Flutter', 'Android', 'Kotlin', 'MethodChannel'],
    link: '#',
  },
  {
    title: 'LendHOPE',
    description: 'Donation platform for aspiring entrepreneurs. 1K+ downloads, $30K+ raised. Stripe integration, Firebase sync, offline support.',
    tech: ['Flutter', 'Firebase', 'Stripe', 'Hive'],
    link: '#',
  },
  {
    title: 'BMF Connect',
    description: 'Learning Management System for Beam Missions Foundation. Real-time course access, mentorship, and student-mentor communication.',
    tech: ['Flutter', 'Firebase', 'Realtime DB', 'Hive'],
    link: '#',
  },
  {
    title: 'SplitEase',
    description: 'Expense splitting & settlement app. Full BLoC architecture, Isar database, comprehensive service layer. Open-source on GitHub.',
    tech: ['Flutter', 'Dart', 'BLoC', 'Isar'],
    link: 'https://github.com/Joel134/split-ease',
  },
]

const skills = [
  { category: 'Languages', items: ['Dart', 'Kotlin', 'Swift'] },
  { category: 'Frontend', items: ['Flutter', 'Android SDK', 'iOS SDK', 'Next.js', 'React'] },
  { category: 'State Management', items: ['BLoC', 'Riverpod', 'Provider', 'GetX'] },
  { category: 'Backend & APIs', items: ['Firebase', 'REST APIs', 'WebSocket', 'MethodChannel'] },
  { category: 'Databases', items: ['Isar', 'Hive', 'Firebase Realtime DB', 'SharedPreferences'] },
  { category: 'Tools & CI/CD', items: ['Git/GitHub', 'Fastlane', 'GitHub Actions', 'VS Code', 'Xcode'] },
]

const currentFocus = [
  'Building AI agents & dev tools for streamlined development workflows',
  'Exploring system architecture & backend integration patterns',
  'Mentoring junior developers and contributing to open-source',
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700">
        <nav className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Joel John</h1>
          <ThemeToggle />
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto px-4 py-20 md:py-32">
          <div className="space-y-6 fade-in">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Flutter Developer
              </h2>
              <p className="text-lg text-gray-600 dark:text-slate-400">
                5+ years building scalable mobile apps. Fintech specialist. Currently exploring AI tools & system architecture.
              </p>
            </div>
            <p className="text-base text-gray-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              I build production-grade Flutter applications with a focus on clean architecture, type safety, and user experience. 
              Experienced in end-to-end development from iOS/Android to backend integration. Passionate about mentoring and sharing knowledge.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Joel134"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-900 text-white dark:bg-cyan-500 dark:text-slate-950 hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/john-joel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="mailto:joel6520@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <h3 className="text-2xl font-bold mb-12 text-gray-900 dark:text-white">Featured Projects</h3>
          <div className="grid gap-6">
            {projects.map((project, idx) => (
              <a
                key={idx}
                href={project.link}
                target={project.link !== '#' ? '_blank' : undefined}
                rel={project.link !== '#' ? 'noopener noreferrer' : undefined}
                className="group block p-6 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/50 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-cyan-400 dark:hover:border-cyan-400 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                      {project.title}
                    </h4>
                  </div>
                  {project.link !== '#' && (
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-cyan-500 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <h3 className="text-2xl font-bold mb-12 text-gray-900 dark:text-white">Technical Skills</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, idx) => (
              <div key={idx}>
                <h4 className="text-sm font-semibold text-cyan-500 mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Current Focus */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-500" />
            Current Focus
          </h3>
          <ul className="space-y-4">
            {currentFocus.map((item, idx) => (
              <li key={idx} className="flex gap-4 text-gray-600 dark:text-slate-400">
                <span className="text-cyan-500 mt-1.5 flex-shrink-0">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience Highlight */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Experience</h3>
          <div className="space-y-6">
            <div className="p-6 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Senior Software Engineer</h4>
                  <p className="text-sm text-gray-600 dark:text-slate-400">Surfboard Payments</p>
                </div>
                <span className="text-sm text-gray-600 dark:text-slate-400">2020 - Present</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-slate-400 mt-3">
                Building production POS applications for iOS and Android. Leading architecture decisions, 
                managing releases across multiple regions, mentoring interns. Selected for knowledge transfer 
                exchange with Swedish team.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 py-8 mt-20">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-600 dark:text-slate-400">
          <p>Built with Next.js, Tailwind CSS, and ❤️</p>
          <p className="mt-2">Chennai, India | +91 7550170293 | joel6520@gmail.com</p>
        </div>
      </footer>
    </div>
  )
}
