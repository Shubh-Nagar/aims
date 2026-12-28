import { site, helplines, contactDirectory, admissionsGuidance } from '@/data/site'
import { MapPin, Phone, Mail, Clock, UserRound } from 'lucide-react'
import Seo from '@/components/ui/Seo'
import PageHero from '@/components/ui/PageHero'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import Img from '@/components/ui/Img'

const details = [
  { icon: MapPin, label: 'Campus', value: site.address, href: site.mapsLink, note: site.locality },
  { icon: Phone, label: 'Telephone', value: site.admissionPhone, href: site.admissionPhoneHref },
  { icon: Mail, label: 'Email', value: site.admissionEmail, href: `mailto:${site.admissionEmail}` },
  { icon: Clock, label: 'Office hours', value: 'Monday to Saturday, 9:00 am - 5:00 pm' },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us | Amaltas Institute of Medical Sciences"
        description="Reach Amaltas Institute of Medical Sciences, Dewas — campus address, phone, email and anti-ragging helplines."
        path="/contact"
      />
      <PageHero
        title="Contact Us"
        lede="The campus sits on the Dewas-Ujjain Highway, eight kilometres from Dewas. Here is every way to reach us."
        image="/images/campus/aerial.jpg"
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <ul className="space-y-px overflow-hidden rounded-2xl bg-line">
              {details.map((detail, i) => (
                <Reveal as="li" key={detail.label} delay={i * 0.06}>
                  <div className="flex gap-5 bg-surface p-6 transition-colors duration-300 hover:bg-brand-50/70">
                    <detail.icon className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                    <div>
                      <p className="text-2xs font-semibold uppercase tracking-eyebrow text-muted">
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          target={detail.href.startsWith('http') ? '_blank' : undefined}
                          rel="noreferrer noopener"
                          className="mt-2 block text-[15px] font-medium text-brand-900 transition-colors hover:text-gold-600"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-2 text-[15px] font-medium text-brand-900">{detail.value}</p>
                      )}
                      {detail.note && <p className="mt-1 text-sm text-muted">{detail.note}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.25} className="mt-6 rounded-2xl bg-brand-100 p-7">
              <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-700">
                Anti-ragging helpline
              </p>
              <a
                href={`tel:${helplines.tollFree.replace(/-/g, '')}`}
                className="mt-3 block font-display text-3xl text-brand-900 transition-colors hover:text-gold-700"
              >
                {helplines.tollFree}
              </a>
              <p className="mt-3 text-sm text-muted">{helplines.numbers.join(' · ')}</p>
              <div className="mt-6">
                <Button to="/antiragging-measures" variant="outline">
                  Anti-ragging measures
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <iframe
                src={site.mapsEmbed}
                title="Amaltas Medical College and Hospital campus location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[560px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Directory</p>
              <h2 className="mt-5 text-3xl md:text-[2.4rem]">Amaltas institutes</h2>
              <p className="prose-aims mt-4">
                Heads, offices and contact persons for each institute on the Amaltas campus.
              </p>
              <div className="mt-8 rounded-2xl bg-gold-100 p-6">
                <p className="text-2xs font-semibold uppercase tracking-eyebrow text-gold-700">Admissions guidance</p>
                <ul className="mt-4 space-y-3">
                  {admissionsGuidance.map((person) => (
                    <li key={person.phone} className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-brand-900">{person.name}</span>
                      <a href={`tel:+91${person.phone}`} className="text-sm font-semibold text-brand-700 hover:text-gold-700">
                        {person.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <ul className="grid gap-4 sm:grid-cols-2">
              {contactDirectory.map((entry, i) => (
                // The first entry (AIMS itself) runs full width, photo beside the
                // details; the other six pair up below it.
                <Reveal
                  as="li"
                  key={entry.institute}
                  delay={(i % 2) * 0.06}
                  className={`card overflow-hidden ${i === 0 ? 'sm:col-span-2 sm:grid sm:grid-cols-2' : ''}`}
                >
                  <Img
                    src={entry.image}
                    alt={`${entry.institute} building`}
                    ratio={i === 0 ? 'aspect-video sm:aspect-auto' : 'aspect-video'}
                  />
                  <div className="p-6">
                    <h3 className="text-lg leading-snug">{entry.institute}</h3>
                    <p className="mt-2 text-sm font-medium text-brand-800">{entry.head}</p>
                    {entry.detail && <p className="text-xs text-muted">{entry.detail}</p>}
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {entry.phones.map((phone) => (
                        <li key={phone} className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
                          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="text-brand-900 hover:text-gold-700">
                            {phone}
                          </a>
                        </li>
                      ))}
                      {entry.emails.map((email) => (
                        <li key={email} className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-gold-600" aria-hidden="true" />
                          <a href={`mailto:${email}`} className="break-all text-brand-900 hover:text-gold-700">
                            {email}
                          </a>
                        </li>
                      ))}
                    </ul>
                    {entry.contacts.length > 0 && (
                      <div className="mt-4 border-t border-line pt-4">
                        {entry.contacts.map((c) => (
                          <p key={c.name} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                            <UserRound className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                            <span className="text-muted">{c.name}:</span>
                            {c.phones.map((phone, j) => (
                              <a key={phone} href={`tel:+91${phone}`} className="font-medium text-brand-800 hover:text-gold-700">
                                {phone}
                                {j < c.phones.length - 1 ? ',' : ''}
                              </a>
                            ))}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
