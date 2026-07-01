import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'

const NAV_LINKS = ['Biens', 'Vendre', 'Estimation', 'Contact']

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-6">
      {/* Left: wordmark */}
      <Link to="/" className="font-fraunces text-2xl text-white">
        Agence du <span className="text-[#B5651D] italic">Courreau</span>
      </Link>

      {/* Center pill (desktop only) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-2 py-2 gap-1">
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
      <button className="hidden md:block bg-[#B5651D] text-white text-sm font-medium px-6 py-2.5 rounded-full hover:brightness-110">
        Prendre rendez-vous
      </button>

      {/* Mobile hamburger */}
      <button className="md:hidden text-white" aria-label="Ouvrir le menu">
        <Menu />
      </button>
    </nav>
  )
}
