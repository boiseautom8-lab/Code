import { useEffect, useRef, useState } from 'react'

const BG_IMAGE_1 = '/bg-image-1-dark.png'
const BG_IMAGE_2 = '/bg-image-2-glow.png'
const SPOTLIGHT_R = 260

const STATS = [
  { n: '50+', label: 'Sites livrés' },
  { n: '7j', label: 'Délai moyen' },
  { n: '100%', label: 'Clients satisfaits' },
  { n: 'IA', label: 'Inclus dans chaque site' },
]

interface RevealLayerProps {
  image: string
  cursorX: number
  cursorY: number
}

/**
 * Renders the "AI-powered" reveal image, made visible only inside a soft
 * circular spotlight that trails the cursor. The mask is drawn to a hidden
 * canvas as a radial gradient and applied as a CSS mask image.
 */
function RevealLayer({ image, cursorX, cursorY }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  // Keep the canvas sized to the viewport.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Redraw the soft spotlight mask whenever the cursor moves.
  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const gradient = ctx.createRadialGradient(
      cursorX,
      cursorY,
      0,
      cursorX,
      cursorY,
      SPOTLIGHT_R,
    )
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.4, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)')
    gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)')
    gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(cursorX, cursorY, SPOTLIGHT_R, 0, Math.PI * 2)
    ctx.fill()

    const url = canvas.toDataURL()
    reveal.style.setProperty('mask-image', `url(${url})`)
    reveal.style.setProperty('-webkit-mask-image', `url(${url})`)
    reveal.style.setProperty('mask-size', '100% 100%')
    reveal.style.setProperty('-webkit-mask-size', '100% 100%')
    reveal.style.setProperty('mask-repeat', 'no-repeat')
    reveal.style.setProperty('-webkit-mask-repeat', 'no-repeat')
  }, [cursorX, cursorY])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ display: 'none' }}
      />
      <div
        ref={revealRef}
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={{ backgroundImage: `url(${image})` }}
      />
    </>
  )
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-syne text-xl font-extrabold bg-gradient-to-r from-[#2563FF] to-[#7C3AED] bg-clip-text text-transparent">
        {n}
      </div>
      <div className="text-[10px] text-white/60 mt-1">{label}</div>
    </div>
  )
}

export default function Hero() {
  const mouse = useRef({ x: -999, y: -999 })
  const smooth = useRef({ x: -999, y: -999 })
  const rafRef = useRef<number | null>(null)
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener('mousemove', handleMove)

    const loop = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1
      setCursorPos({ x: smooth.current.x, y: smooth.current.y })
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      className="relative w-full overflow-hidden h-screen bg-[#0D0D0D]"
      style={{ height: '100dvh' }}
    >
      {/* 1. Base image (classic, dim) */}
      <div
        className="hero-zoom absolute inset-0 bg-center bg-cover bg-no-repeat z-10"
        style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* 2. Reveal layer (AI-powered, glowing) */}
      <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />

      {/* 3. Badge */}
      <div className="absolute top-[10%] left-0 right-0 flex justify-center px-5 pointer-events-none z-50">
        <div
          className="hero-anim hero-fade inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 text-xs font-medium"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#2563FF] to-[#7C3AED] animate-pulse" />
          Agence web nouvelle génération
        </div>
      </div>

      {/* 4. Heading */}
      <div className="absolute top-[18%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
        <h1 className="font-syne font-extrabold text-white leading-[1.02]">
          <span
            className="hero-anim hero-reveal block text-5xl sm:text-7xl md:text-8xl"
            style={{ letterSpacing: '-0.03em', animationDelay: '0.25s' }}
          >
            Des sites web qui
          </span>
          <span
            className="hero-anim hero-reveal block text-5xl sm:text-7xl md:text-8xl -mt-1 bg-gradient-to-r from-[#2563FF] to-[#7C3AED] bg-clip-text text-transparent"
            style={{ letterSpacing: '-0.03em', animationDelay: '0.42s' }}
          >
            pensent pour vous
          </span>
        </h1>
      </div>

      {/* 5. Bottom-left paragraph */}
      <div
        className="hero-anim hero-fade hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[280px] z-50"
        style={{ animationDelay: '0.7s' }}
      >
        <p className="text-sm text-white/80 leading-relaxed">
          Flowly AI conçoit des sites web modernes intégrant l'intelligence
          artificielle, pour convertir vos visiteurs en clients, automatiquement
          et 24h/24.
        </p>
      </div>

      {/* 6. Bottom-right block */}
      <div
        className="hero-anim hero-fade absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[280px] flex flex-col items-start gap-4 sm:gap-5 z-50"
        style={{ animationDelay: '0.85s' }}
      >
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          Livraison en 7 à 14 jours. Design sur-mesure, assistant IA intégré, et
          support inclus dans chaque forfait.
        </p>
        <button className="bg-gradient-to-r from-[#2563FF] to-[#7C3AED] hover:brightness-110 text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#2563FF]/30">
          Démarrer mon projet
        </button>
        {/* Stats — desktop, integrated into the block */}
        <div className="hidden sm:flex flex-wrap gap-x-6 gap-y-3">
          {STATS.map((s) => (
            <Stat key={s.label} n={s.n} label={s.label} />
          ))}
        </div>
      </div>

      {/* 7. Stats row — mobile only, compact */}
      <div className="absolute bottom-6 sm:hidden left-0 right-0 flex justify-center gap-8 px-5 z-50">
        {STATS.map((s) => (
          <Stat key={s.label} n={s.n} label={s.label} />
        ))}
      </div>
    </section>
  )
}
