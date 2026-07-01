import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointerClick } from 'lucide-react'
import { webmOf } from '../data/properties'

interface PropertyRevealCardProps {
  slug: string
  tarpVideo: string
  photo: string
  title: string
  price: string
  location: string
}

/**
 * A property card hidden under an animated tarp/canvas video. On hover (desktop)
 * or tap (mobile) the tarp lifts and fades away, revealing the real photo of the
 * property underneath with a subtle zoom. Extra `Property` fields passed via
 * spread (tourVideo, description, specs…) are ignored here.
 */
export default function PropertyRevealCard({
  slug,
  tarpVideo,
  photo,
  title,
  price,
  location,
}: PropertyRevealCardProps) {
  const [revealed, setRevealed] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [isCoarse, setIsCoarse] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Detect touch / coarse-pointer devices so we can switch to tap + labels.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(pointer: coarse)')
    const update = () => setIsCoarse(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])

  // Drive the tarp video: loop the gentle wind ripple while covered; once the
  // tarp fades away (revealed) let its final lift play, then pause on that frame.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (revealed) {
      video.loop = false
      const play = video.play()
      if (play && typeof play.catch === 'function') play.catch(() => {})
      // Pause on the last frame once the lift finishes / fade completes.
      const onEnded = () => video.pause()
      video.addEventListener('ended', onEnded)
      return () => video.removeEventListener('ended', onEnded)
    }

    // Re-cover: bring the looping tarp back.
    video.loop = true
    video.currentTime = 0
    const play = video.play()
    if (play && typeof play.catch === 'function') play.catch(() => {})
  }, [revealed])

  const handleClick = () => {
    // On coarse pointers hover doesn't fire, so tap toggles the reveal.
    if (isCoarse) setRevealed((r) => !r)
  }

  return (
    <div
      className="relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer group"
      onMouseEnter={isCoarse ? undefined : () => setRevealed(true)}
      onMouseLeave={isCoarse ? undefined : () => setRevealed(false)}
      onClick={handleClick}
    >
      {/* 1. Photo layer (revealed state) — always present underneath. */}
      <div
        className={`absolute inset-0 z-10 bg-cover bg-center transition-transform duration-1000 ease-out ${
          revealed ? 'scale-100' : 'scale-105'
        }`}
        style={{ backgroundImage: `url(${photo})` }}
      />

      {/* 2. Tarp video layer — lifts and fades away on reveal. */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          className={`absolute inset-0 z-20 w-full h-full object-cover transition-opacity duration-700 ${
            revealed ? 'opacity-0' : 'opacity-100'
          }`}
          autoPlay
          muted
          loop={!revealed}
          playsInline
          onError={() => setVideoFailed(true)}
        >
          <source src={webmOf(tarpVideo)} type="video/webm" />
          <source src={tarpVideo} type="video/mp4" />
        </video>
      ) : (
        // Fallback: a solid canvas-green "tarp" with a woven fabric texture, so
        // the card still looks intentional before Higgsfield assets are ready.
        <div
          className={`absolute inset-0 z-20 bg-[#2E5339] transition-opacity duration-700 ${
            revealed ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 6px)',
          }}
        />
      )}

      {/* 3. Gradient overlay for legibility. */}
      <div className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

      {/* 4. Info block. */}
      <div className="absolute bottom-0 left-0 right-0 z-40 p-5">
        <div className="text-white/70 text-xs uppercase tracking-wide mb-1">
          {location}
        </div>
        <h3 className="font-fraunces text-white text-xl mb-1">{title}</h3>
        <div className="text-[#B5651D] font-medium text-sm">{price}</div>
        {/* Always-tappable navigation to the detail page (works whatever the
            reveal state and pointer type). */}
        <Link
          to={`/bien/${slug}`}
          onClick={(e) => e.stopPropagation()}
          className="mt-3 inline-flex items-center gap-1.5 text-white text-sm font-medium bg-white/15 hover:bg-white/25 backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors"
        >
          Découvrir ce bien
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* 5. Hint badge (only while covered). */}
      {!revealed && (
        <div className="absolute top-4 right-4 z-40 bg-white/15 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <MousePointerClick size={14} />
          {isCoarse ? 'Toucher' : 'Survoler'}
        </div>
      )}
    </div>
  )
}
