import PropertyRevealCard from './PropertyRevealCard'

interface Property {
  tarpVideo: string
  photo: string
  title: string
  price: string
  location: string
}

const PROPERTIES: Property[] = [
  {
    tarpVideo: '/properties/villa-1-tarp.mp4',
    photo: '/properties/villa-1-photo.jpg',
    title: 'Mas provençal rénové',
    price: '1 250 000 €',
    location: 'Saint-Gély-du-Fesc',
  },
  {
    tarpVideo: '/properties/villa-2-tarp.mp4',
    photo: '/properties/villa-2-photo.jpg',
    title: 'Villa contemporaine',
    price: '890 000 €',
    location: 'Castelnau-le-Lez',
  },
  {
    tarpVideo: '/properties/villa-3-tarp.mp4',
    photo: '/properties/villa-3-photo.jpg',
    title: 'Hôtel particulier',
    price: '1 680 000 €',
    location: 'Écusson, Montpellier',
  },
]

export default function Hero() {
  return (
    <section
      className="relative w-full bg-[#14110F] overflow-hidden pt-32 pb-16 px-6 md:px-14"
      style={{ minHeight: '100dvh' }}
    >
      {/* Heading block */}
      <div
        className="reveal-anim relative z-10 max-w-3xl mx-auto text-center mb-16"
        style={{ animationDelay: '0.1s' }}
      >
        <p className="text-[#B5651D] text-xs font-medium tracking-[0.2em] uppercase mb-4">
          Montpellier &amp; environs
        </p>
        <h1 className="font-fraunces text-white text-5xl sm:text-6xl md:text-7xl leading-[1.05]">
          Sous chaque bâche,
          <br />
          <span className="italic text-[#B5651D]">une maison vous attend</span>
        </h1>
        <p className="text-white/60 text-base max-w-lg mx-auto mt-6">
          Survolez un bien pour soulever la bâche et découvrir la propriété qui
          se cache dessous.
        </p>
      </div>

      {/* Property grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {PROPERTIES.map((property, i) => (
          <div
            key={property.title}
            className="reveal-anim"
            style={{ animationDelay: `${0.25 + i * 0.15}s` }}
          >
            <PropertyRevealCard {...property} />
          </div>
        ))}
      </div>
    </section>
  )
}
