import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/ui/Reveal'
import Img from '@/components/ui/Img'
import Lightbox from '@/components/ui/Lightbox'
import { campusFacilities } from '@/data/facilities'

/**
 * "Life at AIMS" — the campus facilities (content in src/data/facilities.js)
 * as an open photo mosaic. Every photograph keeps its landscape shape and its
 * caption sits underneath, so nothing is hidden behind a hover. Below lg the
 * same list is a swipeable row. Any photograph opens in the Lightbox.
 */

// lg layout, one entry per facility: rows of 7+5, 4+4+4 and 5+7 columns.
// Photographs in a row share a height so their captions line up.
const LAYOUT = [
  { span: 'lg:col-span-7', height: 'lg:h-[25rem]' },
  { span: 'lg:col-span-5', height: 'lg:h-[25rem]' },
  { span: 'lg:col-span-4', height: 'lg:h-60' },
  { span: 'lg:col-span-4', height: 'lg:h-60' },
  { span: 'lg:col-span-4', height: 'lg:h-60' },
  { span: 'lg:col-span-5', height: 'lg:h-[22rem]' },
  { span: 'lg:col-span-7', height: 'lg:h-[22rem]' },
]

const photos = campusFacilities.map(({ image, alt }) => ({ src: image, alt }))

export default function CampusMoments() {
  const [open, setOpen] = useState(null)

  return (
    <>
      <section className="section relative isolate overflow-hidden">
        <div className="container">
          <SectionHeading
            from="right"
            eyebrow="Life at AIMS"
            title={
              <>
                Seven spaces, <span className="text-muted">one campus</span>
              </>
            }
            lede="The facilities where AIMS students learn, research, train and unwind."
            action={{ label: 'See the photo gallery', to: '/gallery' }}
          />

          <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 pb-4 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12 lg:overflow-visible lg:px-0 lg:pb-0">
            {campusFacilities.map((item, i) => {
              const { span, height } = LAYOUT[i % LAYOUT.length]
              return (
                <Reveal
                  as="li"
                  key={item.image}
                  className={`w-[82%] shrink-0 snap-start sm:w-[56%] lg:w-auto ${span}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={`View photo: ${item.title}`}
                    className={`group relative block h-60 w-full overflow-hidden rounded-2xl outline-none ring-gold-500 ring-offset-4 focus-visible:ring-2 sm:h-72 ${height}`}
                  >
                    <Img
                      src={item.image}
                      alt={item.alt}
                      ratio="h-full"
                      wrapperClassName="h-full"
                      className={`${item.position} transition-transform duration-700 ease-smooth group-hover:scale-[1.04]`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-brand-900 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>
                  <h3 className="mt-5 text-xl leading-snug text-brand-900">{item.title}</h3>
                  <p className="mt-1.5 max-w-[34rem] text-[15px] leading-relaxed text-muted">{item.body}</p>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Outside the section: its `isolate` would trap the viewer under the header. */}
      <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  )
}
