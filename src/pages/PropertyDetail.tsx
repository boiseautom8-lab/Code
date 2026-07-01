import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bath, BedDouble, Maximize, Trees } from 'lucide-react'
import Nav from '../components/Nav'
import VirtualTour from '../components/VirtualTour'
import { getProperty } from '../data/properties'

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>()
  const property = slug ? getProperty(slug) : undefined

  if (!property) {
    return (
      <div className="min-h-screen bg-[#14110F] text-white flex flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="font-fraunces text-3xl">Bien introuvable</h1>
        <p className="text-white/60">
          Cette annonce n'existe pas ou a été retirée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#B5651D] text-white text-sm font-medium px-6 py-2.5 rounded-full hover:brightness-110"
        >
          <ArrowLeft size={16} />
          Retour aux biens
        </Link>
      </div>
    )
  }

  const { title, price, location, description, photo, tourVideo, specs } = property

  const specItems = [
    { icon: BedDouble, label: 'Chambres', value: specs.chambres },
    { icon: Bath, label: 'Salles de bain', value: specs.sallesDeBain },
    { icon: Maximize, label: 'Surface', value: `${specs.surface} m²` },
    { icon: Trees, label: 'Terrain', value: `${specs.terrain} m²` },
  ]

  return (
    <div className="min-h-screen bg-[#F4EFE9] text-[#14110F]">
      <Nav />

      {/* Hero image */}
      <header className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${photo})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-14 max-w-6xl mx-auto">
          <div className="text-white/70 text-xs uppercase tracking-[0.2em] mb-2">
            {location}
          </div>
          <h1 className="font-fraunces text-white text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
            {title}
          </h1>
          <div className="text-[#B5651D] font-medium text-lg mt-3 bg-black/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
            {price}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-14 py-12 md:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#8A8378] hover:text-[#14110F] text-sm font-medium mb-10 transition-colors"
        >
          <ArrowLeft size={16} />
          Retour aux biens
        </Link>

        {/* Specs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {specItems.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-2xl bg-white border border-black/5 p-5 flex flex-col gap-2"
            >
              <Icon size={20} className="text-[#B5651D]" />
              <div className="font-fraunces text-2xl">{value}</div>
              <div className="text-[#8A8378] text-xs uppercase tracking-wide">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <section className="max-w-2xl mb-16">
          <h2 className="font-fraunces text-2xl md:text-3xl mb-4">
            À propos de ce bien
          </h2>
          <p className="text-[#14110F]/70 leading-relaxed">{description}</p>
        </section>

        {/* Virtual tour */}
        <section className="mb-16">
          <div className="flex items-end justify-between gap-4 mb-5 flex-wrap">
            <div>
              <p className="text-[#B5651D] text-xs font-medium tracking-[0.2em] uppercase mb-2">
                Immersion
              </p>
              <h2 className="font-fraunces text-2xl md:text-3xl">
                Visite virtuelle
              </h2>
            </div>
            <p className="text-[#8A8378] text-sm max-w-xs">
              Parcourez le bien en mouvement, comme si vous y étiez.
            </p>
          </div>
          <VirtualTour tourVideo={tourVideo} poster={photo} title={title} />
        </section>

        {/* CTA */}
        <section className="rounded-2xl bg-[#14110F] text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-fraunces text-2xl md:text-3xl mb-2">
              Envie de visiter sur place&nbsp;?
            </h2>
            <p className="text-white/60 text-sm max-w-md">
              Nos conseillers organisent une visite privée à votre convenance.
            </p>
          </div>
          <button className="bg-[#B5651D] text-white text-sm font-medium px-6 py-3 rounded-full hover:brightness-110 whitespace-nowrap">
            Prendre rendez-vous
          </button>
        </section>
      </main>
    </div>
  )
}
