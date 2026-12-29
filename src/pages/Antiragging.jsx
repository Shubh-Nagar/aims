import { useState } from 'react'
import { antiRaggingMeasures, helplines, site } from '@/data/site'
import Seo from '@/components/ui/Seo'
import PageHero from '@/components/ui/PageHero'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import Img from '@/components/ui/Img'
import Lightbox from '@/components/ui/Lightbox'
import { Phone, ShieldCheck, FileText } from 'lucide-react'

const posters = Array.from({ length: 5 }, (_, i) => ({
  src: `/images/antiragging/poster-${i + 1}.jpg`,
  alt: `Anti-ragging awareness poster ${i + 1}`,
}))

// Anti-Ragging Awareness programme, Amaltas University, Dewas.
const awareness = [
  {
    src: '/images/antiragging/awareness-1.jpg',
    alt: 'Chief guest Shri Puneet Gehlot, Superintendent of Police, Dewas, addressing the Anti-Ragging Awareness programme',
  },
  {
    src: '/images/antiragging/awareness-2.jpg',
    alt: 'Students in the auditorium at the Anti-Ragging Awareness programme',
  },
]

export default function Antiragging() {
  // { set: 'posters' | 'awareness', i } for the open photo, or null.
  const [active, setActive] = useState(null)
  const lightboxItems = active?.set === 'awareness' ? awareness : posters

  return (
    <>
      <Seo
        title="Antiragging Measures | Amaltas Institute of Medical Sciences"
        description="Anti-ragging measures, committee and 24-hour helplines at Amaltas Institute of Medical Sciences, Dewas."
        path="/antiragging-measures"
      />
      <PageHero
        title="Antiragging Measures"
        lede="A proactive Anti-Ragging Committee, a toll-free helpline and support lines that answer around the clock."
        breadcrumb="Antiragging"
        image="/images/campus/walkway.jpg"
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-2xl md:text-[1.75rem]">Safeguarding student welfare</h2>
              <div className="mt-2 h-px w-14 bg-gold-500" aria-hidden="true" />
              <p className="prose-aims mt-5 text-base">
                At Amaltas Institute of Medical Sciences, we prioritise student safety and well-being. Our
                proactive Anti-Ragging Committee ensures a secure campus, with a dedicated toll-free helpline
                and additional support lines. We are here to assist and protect our students around the clock.
              </p>
              <h3 className="mt-8 text-lg">Measures in place</h3>
              <ul className="prose-aims mt-3 list-disc space-y-1.5 pl-5 text-base">
                {antiRaggingMeasures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <a
                href="/documents/committees/Institutional-Anti-Ragging-Committee.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="card group flex items-center gap-3 p-5"
              >
                <FileText
                  className="h-5 w-5 shrink-0 text-brand-400 transition-colors duration-300 group-hover:text-gold-500"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium leading-snug text-brand-900 transition-colors duration-300 group-hover:text-brand-600">
                  Institutional Anti-Ragging Committee
                </span>
              </a>
            </Reveal>
          </div>

          {/* Sticky goes on the grid item itself: inside a wrapper sized to
              its own content it would have no room to stick. */}
          <Reveal delay={0.1} className="self-start lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <div className="rounded-2xl bg-brand-100 p-8">
              <ShieldCheck className="h-7 w-7 text-gold-700" aria-hidden="true" />
              <p className="mt-5 text-2xs font-semibold uppercase tracking-eyebrow text-gold-700">
                Toll-free helpline
              </p>
              <a
                href={`tel:${helplines.tollFree.replace(/-/g, '')}`}
                className="mt-3 block font-display text-3xl text-brand-900 transition-colors hover:text-gold-700"
              >
                {helplines.tollFree}
              </a>
              <ul className="mt-6 space-y-1 border-t border-brand-900/10 pt-5">
                {helplines.numbers.map((number) => (
                  <li key={number}>
                    <a
                      href={`tel:${number.replace(/-/g, '')}`}
                      className="flex items-center gap-3 py-1.5 text-sm text-brand-800 transition-colors hover:text-gold-700"
                    >
                      <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
                      {number}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Button to="/contact" variant="outline" className="w-full">
                  Contact the college
                </Button>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted">{site.address}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section pb-0">
        <div className="container">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Awareness programme</p>
            <h2 className="mt-4 text-3xl md:text-[2.4rem]">Anti-Ragging Awareness</h2>
            <p className="prose-aims mt-4 text-base">
              Students attended an Anti-Ragging Awareness programme at Amaltas University, Dewas, with Hon’ble Chief
              Guest Shri Puneet Gehlot, Superintendent of Police, Dewas.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {awareness.map((photo, i) => (
              <Reveal as="li" key={photo.src} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => setActive({ set: 'awareness', i })}
                  className="card group block w-full overflow-hidden text-left"
                  aria-label={`Open photo: ${photo.alt}`}
                >
                  <div className="card-media">
                    <Img
                      src={photo.src}
                      alt={photo.alt}
                      ratio="aspect-[3/2]"
                      className="transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  </div>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Posters</p>
            <h2 className="mt-4 text-3xl md:text-[2.4rem]">Awareness on campus</h2>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posters.map((poster, i) => (
              <Reveal as="li" key={poster.src} delay={(i % 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => setActive({ set: 'posters', i })}
                  className="card group block w-full overflow-hidden text-left"
                  aria-label={`Open ${poster.alt}`}
                >
                  <div className="card-media">
                    <Img src={poster.src} alt={poster.alt} ratio="aspect-square" wrapperClassName="bg-white" className="!object-contain" />
                  </div>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox
        items={lightboxItems}
        index={active ? active.i : null}
        onClose={() => setActive(null)}
        onIndex={(next) => setActive((a) => ({ ...a, i: typeof next === 'function' ? next(a.i) : next }))}
      />
    </>
  )
}
