import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/CONFIG";
import AmbientMedia from "@/components/AmbientMedia";

export const metadata: Metadata = {
  title: "À propos",
  description: `L'histoire de ${BUSINESS.name} : un atelier de maroquinerie fondé en ${BUSINESS.founded} dans le Vieux Lyon, où chaque pièce est coupée, cousue et signée par un seul artisan.`,
};

const VALUES = [
  {
    title: "Une seule main",
    text: "Un artisan suit votre pièce du premier trait de coupe à la signature finale. Pas de chaîne, pas de postes : une responsabilité entière.",
  },
  {
    title: "Le temps qu'il faut",
    text: "Trente-huit heures pour un sac, neuf mois de tannage pour un cuir. Nous ne produisons que ce que ce rythme permet : douze pièces par mois.",
  },
  {
    title: "Réparable, toujours",
    text: "Tout ce qui sort de l'atelier y revient quand il le faut. Recousu, reteinté, renourri — à vie, et le plus souvent offert.",
  },
];

const TIMELINE = [
  { year: "2011", text: "Camille Ferrand ouvre l'atelier rue des Tanneurs, seule, avec deux établis chinés." },
  { year: "2014", text: "Premier modèle « Confluence ». Il n'a pas changé d'un millimètre depuis." },
  { year: "2018", text: "L'atelier passe à trois compagnons. La production reste plafonnée à douze pièces par mois." },
  { year: "2023", text: "Prix des Métiers d'Art Auvergne-Rhône-Alpes, catégorie cuir." },
];

export default function AboutPage() {
  return (
    <div className="pb-0 pt-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="eyebrow mb-4">Notre histoire</p>
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          Un atelier du Vieux Lyon,
          <br />
          <span className="italic text-grenat">trois paires de mains,</span>
          <br />
          douze pièces par mois.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/65 md:text-lg">
          Depuis {BUSINESS.founded}, {BUSINESS.name} façonne des pièces de cuir
          destinées à durer plus longtemps que les modes — et souvent plus
          longtemps que nous.
        </p>
      </div>

      {/* Image d'ambiance (asset IA + fallback) */}
      <div className="mx-auto mt-14 max-w-6xl px-5 md:px-8">
        <AmbientMedia
          src="/ai-assets/atelier-hands-loop.mp4"
          className="h-[46svh] min-h-[320px] rounded-3xl"
          overlay={false}
        />
        <p className="mt-3 text-xs text-taupe">
          L&apos;atelier, rue des Tanneurs — cuirs en attente de coupe.
        </p>
      </div>

      {/* Valeurs */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <div key={v.title} className="rounded-3xl border border-ink/10 bg-white/50 p-7">
              <p className="font-display text-4xl italic text-laiton">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 font-display text-2xl">{v.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ink py-16 text-porcelain md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest2 text-laiton">
            Depuis {BUSINESS.founded}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium md:text-5xl">
            Le chemin parcouru
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {TIMELINE.map((t) => (
              <div key={t.year} className="border-t border-porcelain/15 pt-5">
                <p className="font-display text-3xl italic text-laiton">{t.year}</p>
                <p className="mt-3 text-sm leading-relaxed text-porcelain/65">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 text-center md:px-8 md:py-24">
        <h2 className="font-display text-3xl font-medium md:text-5xl">
          La porte est ouverte.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base text-ink/65">
          L&apos;atelier se visite : venez voir les compagnons travailler et
          toucher les cuirs de la prochaine série.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Nous rendre visite
          </Link>
          <Link href="/collection" className="btn-secondary">
            Voir la collection
          </Link>
        </div>
      </section>
    </div>
  );
}
