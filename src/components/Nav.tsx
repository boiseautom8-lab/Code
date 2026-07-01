import { Menu } from 'lucide-react'

const NAV_LINKS = ['Services', 'Réalisations', 'Tarifs', 'FAQ']

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
      {/* Left: gradient dot + wordmark */}
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#2563FF] to-[#7C3AED]" />
        <span className="text-white text-xl font-syne font-extrabold">
          Flowly{' '}
          <span className="bg-gradient-to-r from-[#2563FF] to-[#7C3AED] bg-clip-text text-transparent">
            AI
          </span>
        </span>
      </div>

      {/* Center pill (desktop only) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-2 py-2 items-center gap-1">
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            className="text-white/80 hover:bg-white/15 hover:text-white transition-colors px-4 py-1.5 rounded-full text-sm font-medium"
          >
            {link}
          </button>
        ))}
      </div>

      {/* Right CTA (desktop only) */}
      <button className="hidden md:block bg-white text-[#0D0D0D] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100">
        Démarrer un projet
      </button>

      {/* Mobile hamburger */}
      <button className="md:hidden text-white" aria-label="Ouvrir le menu">
        <Menu />
      </button>
    </nav>
  )
}
