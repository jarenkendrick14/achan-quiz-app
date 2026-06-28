import { Link, useLocation } from 'react-router-dom'
import { Home, PenLine, BarChart3, AlertTriangle, ClipboardList, HelpCircle, Sun, Moon, BookOpen } from 'lucide-react'
import useTheme from '../hooks/useTheme'

const desktopLinks = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/recall', label: 'Recall', icon: BookOpen },
  { path: '/create', label: 'Create', icon: PenLine },
  { path: '/results', label: 'Results', icon: ClipboardList },
  { path: '/mistakes', label: 'Mistakes', icon: AlertTriangle },
  { path: '/progress', label: 'Progress', icon: BarChart3 },
  { path: '/help', label: 'Help', icon: HelpCircle },
]

// Mobile gets only daily-use study actions; Help stays in the header icon.
const mobileLinks = desktopLinks.filter((link) =>
  ['/', '/recall', '/create', '/mistakes', '/progress'].includes(link.path)
)

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen overflow-x-hidden">
      <nav className="bg-bark dark:bg-surface sticky top-0 z-10 shadow-lg dark:shadow-none dark:border-b dark:border-sand-dark">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-between h-14">
          <Link to="/" className="text-xl font-extrabold text-sand dark:text-bark tracking-tight bounce-hover inline-block">
            A-chan<sup className="text-amber">2</sup>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {desktopLinks.map((link) => {
              const Icon = link.icon
              const active = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(`${link.path}/`))
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition-all duration-200 bounce-hover
                    ${active
                      ? 'bg-clay text-white shadow-md'
                      : 'text-sand/70 dark:text-bark-light hover:text-sand dark:hover:text-bark hover:bg-bark-light dark:hover:bg-sand'
                    }`}
                >
                  <Icon size={16} strokeWidth={2.5} />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              )
            })}
            <button
              onClick={toggle}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="ml-2 p-2 rounded-lg text-sand/70 dark:text-bark-light hover:text-sand dark:hover:text-bark hover:bg-bark-light dark:hover:bg-sand transition-all bounce-hover"
            >
              {dark ? <Sun size={16} strokeWidth={2.5} /> : <Moon size={16} strokeWidth={2.5} />}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <Link
              to="/help"
              aria-label="Help"
              className="p-2 rounded-lg text-sand/80 dark:text-bark-light hover:text-sand dark:hover:text-bark hover:bg-bark-light dark:hover:bg-sand transition-all bounce-hover"
            >
              <HelpCircle size={18} strokeWidth={2.5} />
            </Link>
            <button
              onClick={toggle}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg text-sand/80 dark:text-bark-light hover:text-sand dark:hover:text-bark hover:bg-bark-light dark:hover:bg-sand transition-all bounce-hover"
            >
              {dark ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-6 pb-28 md:py-8 md:pb-8 animate-slide-up">
        {children}
      </main>

      <nav className="md:hidden fixed inset-x-0 bottom-0 z-20 bg-surface/95 backdrop-blur border-t border-sand-dark shadow-[0_-8px_24px_rgba(17,24,39,0.08)]">
        <div className="grid grid-cols-5 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
          {mobileLinks.map((link) => {
            const Icon = link.icon
            const active = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(`${link.path}/`))
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`min-w-0 flex flex-col items-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-bold transition-colors
                  ${active ? 'text-clay bg-clay/10' : 'text-bark-light hover:text-bark hover:bg-sand'}`}
              >
                <Icon size={18} strokeWidth={2.4} />
                <span className="max-w-full truncate">{link.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default Layout
