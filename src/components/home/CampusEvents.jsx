import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { news } from '@/data/news'
import { formatDate } from './NewsGrid'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Img from '@/components/ui/Img'
import { EASE } from '@/lib/motion'

const AUTO_ADVANCE_MS = 6000

// Pinned to the five Activities/Events entries that already have a real
// photograph (see public/images/IMAGE-GUIDE.md) — a plain category filter
// would pull in a couple of slugs still waiting on a photo.
const FEATURED_SLUGS = [
  'workshop-on-advanced-medical-techniques',
  'white-coat-ceremony-2025',
  'graduation-ceremony',
  'orientation-at-aims',
  'womens-day-celebration-2k26',
]

const events = FEATURED_SLUGS.map((slug) => news.find((item) => item.slug === slug)).filter(Boolean)

// Cover first, then the event's own gallery, without repeats.
const photosOf = (item) =>
  [item.image, ...(item.gallery ?? [])].filter((src, i, all) => src && all.indexOf(src) === i)

// Gallery webp files ship a smaller "-thumb" twin; use it for the strip.
const thumbOf = (src) =>
  src.startsWith('/images/gallery/') && src.endsWith('.webp') ? src.replace(/\.webp$/, '-thumb.webp') : src

const pad = (n) => String(n).padStart(2, '0')

export default function CampusEvents() {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  // Once someone picks an event or a photo, stop rotating under them.
  const [touched, setTouched] = useState(false)
  const [pick, setPick] = useState({ slug: null, i: 0 })
  const reduced = useReducedMotion()

  const current = events[active]
  const photos = photosOf(current)
  const photo = pick.slug === current.slug ? Math.min(pick.i, photos.length - 1) : 0
  const shown = photos[photo]
  const rotating = !hovered && !touched && !reduced && events.length > 1

  useEffect(() => {
    if (!rotating) return undefined
    const id = setInterval(() => setActive((i) => (i + 1) % events.length), AUTO_ADVANCE_MS)
    return () => clearInterval(id)
  }, [rotating])

  const selectEvent = (i) => {
    setTouched(true)
    setActive(i)
  }
  const selectPhoto = (i) => {
    setTouched(true)
    setPick({ slug: current.slug, i: (i + photos.length) % photos.length })
  }

  return (
    <section className="section relative overflow-hidden bg-brand-100 text-brand-900">
      <div className="pointer-events-none absolute inset-0 grain opacity-40" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          from="left"
          eyebrow="Current events & activities"
          title={
            <>
              Event <span className="text-muted">Amaltas</span>
            </>
          }
          lede="A running record of what's happening on campus — festivals, ceremonies, drives and everything in between."
          action={{ label: 'All events', to: '/events' }}
        />

        <Reveal
          className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Photo stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-brand-900 shadow-[0_24px_60px_-30px_rgba(10,40,25,0.55)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={shown}
                  initial={{ opacity: 0, scale: reduced ? 1 : 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <Img src={shown} alt={`${current.title}, photo ${photo + 1}`} ratio="aspect-[4/3]" />
                </motion.div>
              </AnimatePresence>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-950/70 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-brand-900 backdrop-blur">
                {current.category}
              </span>

              {photos.length > 1 && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-white">
                  <span className="text-xs font-medium tabular-nums tracking-wide text-white/85">
                    {pad(photo + 1)} / {pad(photos.length)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => selectPhoto(photo - 1)}
                      aria-label="Previous photo"
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectPhoto(photo + 1)}
                      aria-label="Next photo"
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/30"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {photos.length > 1 && (
              <ul className="-mx-1 mt-3 flex gap-2 overflow-x-auto p-1 scrollbar-none" aria-label={`${current.title} photos`}>
                {photos.map((src, i) => (
                  <li key={src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => selectPhoto(i)}
                      aria-label={`Show photo ${i + 1} of ${photos.length}`}
                      aria-current={i === photo}
                      className={`block w-20 overflow-hidden rounded-lg ring-2 ring-offset-2 ring-offset-brand-100 transition md:w-24 ${
                        i === photo ? 'ring-gold-500' : 'ring-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Img src={thumbOf(src)} alt="" ratio="aspect-[4/3]" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Story + event list */}
          <div className="flex flex-col lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-700">
                  <time dateTime={current.date}>{formatDate(current.date)}</time>
                  <span className="h-px w-4 bg-gold-500/60" aria-hidden="true" />
                  <span className="text-muted">Amaltas campus, Dewas</span>
                </p>
                <h3 className="mt-4 font-display text-2xl leading-snug text-brand-900 md:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-muted">{current.excerpt}</p>
                <Link
                  to={`/events/${current.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:text-gold-700"
                >
                  Read the full story
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </AnimatePresence>

            <ol className="mt-8 divide-y divide-brand-900/10 border-y border-brand-900/10 lg:mt-auto">
              {events.map((item, i) => {
                const on = i === active
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => selectEvent(i)}
                      aria-current={on}
                      className={`group relative flex w-full items-center gap-4 overflow-hidden px-3 py-3.5 text-left transition-colors duration-300 ${
                        on ? 'bg-white/70' : 'hover:bg-white/40'
                      }`}
                    >
                      <span
                        className={`font-display text-lg tabular-nums transition-colors ${
                          on ? 'text-gold-700' : 'text-brand-900/30'
                        }`}
                      >
                        {pad(i + 1)}
                      </span>
                      <span
                        className={`flex-1 truncate text-sm transition-colors ${
                          on ? 'font-medium text-brand-900' : 'text-muted group-hover:text-brand-800'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="hidden shrink-0 text-2xs uppercase tracking-eyebrow text-muted sm:block">
                        {formatDate(item.date)}
                      </span>
                      {on && rotating && (
                        <motion.span
                          key={`${item.slug}-${active}`}
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold-500"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
