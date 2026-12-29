import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { imgIn } from '@/lib/motion'
import { news } from '@/data/news'
import SectionHeading from '@/components/ui/SectionHeading'
import SectionBg from '@/components/ui/SectionBg'
import Reveal from '@/components/ui/Reveal'
import Img from '@/components/ui/Img'

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const SLIDE_MS = 1100

/**
 * While the card is hovered (or focused), its photo steps through the
 * event's gallery; leaving the card returns it to the cover. The gallery
 * images are only mounted once someone hovers, so a listing of dozens of
 * cards still loads just the covers.
 */
function useHoverSlides(item) {
  const reduced = useReducedMotion()
  const photos = [item.image, ...(item.gallery ?? [])].filter((src, i, all) => src && all.indexOf(src) === i)
  const [active, setActive] = useState(false)
  const [index, setIndex] = useState(0)
  const playing = active && !reduced && photos.length > 1

  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % photos.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [playing, photos.length])

  const start = () => setActive(true)
  const stop = () => {
    setActive(false)
    setIndex(0)
  }
  return { photos, index, playing, start, stop }
}

export function NewsCard({ item, delay = 0, reveal = true }) {
  const href = `/events/${item.slug}`
  const slides = useHoverSlides(item)
  const card = (
    <article
      className="card group flex h-full flex-col overflow-hidden"
      onMouseEnter={slides.start}
      onMouseLeave={slides.stop}
      onFocus={slides.start}
      onBlur={slides.stop}
    >
      <Link to={href} className="card-media relative block">
        <Img src={item.image} alt={item.title} ratio="aspect-[16/10]" />
        {slides.playing && (
          <>
            {slides.photos.slice(1).map((src, k) => (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                decoding="async"
                className={`!absolute inset-0 !transition-opacity !duration-500 ${
                  slides.index === k + 1 ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-gradient-to-t from-black/45 to-transparent px-3 pb-2.5 pt-6">
              {slides.photos.map((src, k) => (
                <span
                  key={src}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    slides.index === k ? 'w-4 bg-gold-400' : 'w-1.5 bg-white/70'
                  }`}
                />
              ))}
            </span>
          </>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-2xs uppercase tracking-eyebrow text-gold-600">
          <span>{item.category}</span>
          <span className="h-px w-4 bg-line" aria-hidden="true" />
          <time dateTime={item.date} className="text-muted">
            {formatDate(item.date)}
          </time>
        </div>
        <h3 className="mt-4 text-lg leading-snug transition-colors duration-300 group-hover:text-brand-600">
          <Link to={href}>{item.title}</Link>
        </h3>
        <p className="prose-aims mt-3 flex-1">{item.excerpt}</p>
        <Link to={href} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700">
          Read more
          <span className="h-px w-5 bg-gold-500 transition-all duration-400 ease-smooth group-hover:w-10" />
        </Link>
      </div>
    </article>
  )

  // Listing pages (News.jsx) mount their whole grid above the fold on every
  // filter change, where scroll-triggered whileInView can miss its initial
  // in-view check and leave cards stuck invisible — so those pages render
  // plain <li>s and let the grid's own mount transition handle the entrance.
  if (!reveal) return <li>{card}</li>

  return (
    <Reveal as="li" delay={delay} variants={imgIn}>
      {card}
    </Reveal>
  )
}

export default function NewsGrid() {
  return (
    <section className="section relative isolate overflow-hidden">
      <SectionBg variant="mesh" parallax />
      <div className="container">
        <SectionHeading
          eyebrow="Events & activities"
          title={
            <>
              What has been <span className="text-muted">happening on campus</span>
            </>
          }
          lede="Developments, achievements and announcements from Amaltas Institute of Medical Sciences — medical breakthroughs, research, events and student success stories."
          action={{ label: 'View all', to: '/news-press-release' }}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {news.slice(0, 3).map((item, i) => (
            <NewsCard key={item.slug} item={item} delay={i * 0.08} />
          ))}
        </ul>
      </div>
    </section>
  )
}
