export interface Property {
  /** URL slug used for the detail route `/bien/:slug`. */
  slug: string
  tarpVideo: string
  photo: string
  /** Cinematic virtual-tour clip shown on the detail page. */
  tourVideo: string
  title: string
  price: string
  location: string
  /** Editorial description shown on the detail page. */
  description: string
  specs: {
    chambres: number
    sallesDeBain: number
    /** Habitable surface, m². */
    surface: number
    /** Land / garden surface, m². */
    terrain: number
  }
}

export const PROPERTIES: Property[] = [
  {
    slug: 'mas-provencal-saint-gely',
    tarpVideo: '/properties/villa-1-tarp.mp4',
    photo: '/properties/villa-1-photo.jpg',
    tourVideo: '/properties/villa-1-tour.mp4',
    title: 'Mas provençal rénové',
    price: '1 250 000 €',
    location: 'Saint-Gély-du-Fesc',
    description:
      "À dix minutes de Montpellier, ce mas en pierre entièrement rénové marie l'authenticité provençale au confort contemporain. Poutres apparentes, tomettes d'origine et grandes baies ouvertes sur une oliveraie centenaire composent un cadre de vie rare, baigné de lumière du sud.",
    specs: { chambres: 5, sallesDeBain: 3, surface: 280, terrain: 2400 },
  },
  {
    slug: 'villa-contemporaine-castelnau',
    tarpVideo: '/properties/villa-2-tarp.mp4',
    photo: '/properties/villa-2-photo.jpg',
    tourVideo: '/properties/villa-2-tour.mp4',
    title: 'Villa contemporaine',
    price: '890 000 €',
    location: 'Castelnau-le-Lez',
    description:
      "Architecture épurée, lignes franches et volumes traversants : cette villa contemporaine privilégie la fluidité et la lumière. La pièce de vie s'ouvre de plain-pied sur une terrasse et un bassin à débordement, dans un quartier résidentiel prisé et arboré.",
    specs: { chambres: 4, sallesDeBain: 2, surface: 210, terrain: 900 },
  },
  {
    slug: 'hotel-particulier-ecusson',
    tarpVideo: '/properties/villa-3-tarp.mp4',
    photo: '/properties/villa-3-photo.jpg',
    tourVideo: '/properties/villa-3-tour.mp4',
    title: 'Hôtel particulier',
    price: '1 680 000 €',
    location: 'Écusson, Montpellier',
    description:
      "Au cœur de l'Écusson, cet hôtel particulier du XVIIIᵉ déploie ses pièces de réception aux plafonds à la française, son escalier de pierre et sa cour intérieure préservée. Une adresse d'exception, à quelques pas de la place de la Comédie.",
    specs: { chambres: 6, sallesDeBain: 4, surface: 340, terrain: 120 },
  },
]

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug)
}

/**
 * WebM (VP9) counterpart of an `.mp4` asset. We ship both so the clip plays in
 * browsers without an H.264 decoder (open-source Chromium) as well as Safari.
 */
export function webmOf(mp4: string): string {
  return mp4.replace(/\.mp4$/, '.webm')
}
