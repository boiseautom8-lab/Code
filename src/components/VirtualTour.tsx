import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { webmOf } from '../data/properties'

interface VirtualTourProps {
  tourVideo: string
  /** Shown as the poster (before playback) and as the fallback if the clip fails. */
  poster: string
  title: string
}

/**
 * A cinematic "Visite virtuelle" player. The property photo is shown as a
 * poster with a "Faire la visite" button; clicking it starts the tour clip
 * (with sound + controls). If the clip can't load, the poster stays in place so
 * the section still looks intentional.
 */
export default function VirtualTour({ tourVideo, poster, title }: VirtualTourProps) {
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const start = () => {
    setStarted(true)
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    const play = video.play()
    if (play && typeof play.catch === 'function') play.catch(() => {})
  }

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#14110F]">
      {/* Tour video (hidden until started so the poster shows first). */}
      {!failed && (
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            started ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          controls={started}
          playsInline
          onError={() => setFailed(true)}
        >
          <source src={webmOf(tourVideo)} type="video/webm" />
          <source src={tourVideo} type="video/mp4" />
        </video>
      )}

      {/* Poster + play button. */}
      {(!started || failed) && (
        <button
          type="button"
          onClick={start}
          disabled={failed}
          aria-label={`Faire la visite virtuelle — ${title}`}
          className="absolute inset-0 z-10 w-full h-full bg-cover bg-center group"
          style={{ backgroundImage: `url(${poster})` }}
        >
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
          {!failed && (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[#B5651D] text-white shadow-lg group-hover:scale-105 group-hover:brightness-110 transition-transform">
                <Play size={26} className="ml-1" fill="currentColor" />
              </span>
              <span className="text-white text-sm font-medium tracking-wide">
                Faire la visite
              </span>
            </span>
          )}
          {failed && (
            <span className="absolute bottom-4 left-4 text-white/80 text-xs">
              Visite virtuelle bientôt disponible
            </span>
          )}
        </button>
      )}
    </div>
  )
}
