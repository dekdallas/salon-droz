import Link from 'next/link'
import BookingCTA from '@/components/BookingCTA'
import OpenStatus from '@/components/OpenStatus'

export const metadata = {
  title: 'Salon Droz | Kelowna Barbershop',
  description:
    "Kelowna's most trusted barber. Roz has been cutting hair in Rutland for decades. Precision cuts, great prices, real community.",
}

const FRESHA_URL =
  'https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk'

const SERVICES_PREVIEW = [
  { name: 'Haircut', price: '$35' },
  { name: 'Haircut + Wash', price: '$45' },
  { name: 'Boys Haircut (under 12)', price: '$18' },
  { name: 'Perms (short hair)', price: '$100' },
]

const VALUE_PROPS = [
  {
    label: 'Trust, earned over decades',
    body: 'Regulars drive clear across the city. Roz knows your name, your style, and exactly how you like it. No consultations needed.',
  },
  {
    label: 'Precision that speaks for itself',
    body: "When your son gets a compliment on his haircut and says \u201cYup, Roz takes care of me\u201d \u2014 that\u2019s not marketing. That\u2019s craft.",
  },
  {
    label: 'Rooted in the community',
    body: 'In a multicultural neighbourhood, Roz has been cutting hair across cultures and generations. He cut the kids. Now he cuts their kids.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="px-5 pt-20 pb-24 md:pt-28 md:pb-32"
        aria-label="Hero"
      >
        <div className="max-w-[1100px] mx-auto">
          {/* TODO: replace with client photo — full-width hero image of the shop or Roz at work */}

          <div className="max-w-2xl">
            <OpenStatus className="mb-8" />

            <h1
              className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-wide mb-6"
              style={{ color: 'var(--color-surface)' }}
            >
              Kelowna&rsquo;s<br />
              Best-Kept Secret
            </h1>

            <p
              className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Roz has been cutting hair in Rutland for decades. No gimmicks.
              No attitude. Just a great haircut at a fair price, every time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto justify-center"
              >
                Book an Appointment
              </a>
              <Link
                href="/services"
                className="text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 min-h-[52px] flex items-center justify-center sm:justify-start hover:underline"
                style={{
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'var(--color-surface)',
                }}
              >
                View Services & Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-20 px-5"
        aria-label="About the shop"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="max-w-2xl">
            <h2
              className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              A neighbourhood institution
            </h2>
            <p className="text-base md:text-lg leading-relaxed mb-4" style={{ color: 'var(--color-text)' }}>
              Salon Droz is a one-man barbershop on Rutland Road North in Kelowna, BC.
              Roz has been at this for longer than most Instagram barbers have been alive —
              and the results show every single time.
            </p>
            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              He&rsquo;s fully booked by word of mouth alone. Clients bring their sons.
              Sons bring their sons. That&rsquo;s not luck — that&rsquo;s a reputation built
              one haircut at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5"
        aria-label="Customer review"
      >
        <div className="max-w-[680px] mx-auto text-center">
          <p
            className="font-[family-name:var(--font-playfair)] leading-none mb-4 select-none"
            style={{ color: 'var(--color-accent)', fontSize: '96px', lineHeight: '0.8' }}
            aria-hidden="true"
          >
            &ldquo;
          </p>
          <blockquote>
            <p
              className="font-[family-name:var(--font-playfair)] italic text-xl md:text-2xl leading-relaxed mb-6"
              style={{ color: 'var(--color-surface)' }}
            >
              I drive clear across the city every second Saturday — he&rsquo;s the only
              person I trust.
            </p>
            <footer>
              <cite
                className="text-xs tracking-widest not-italic"
                style={{ color: 'var(--color-text-muted)', fontVariant: 'small-caps' }}
              >
                — Kelowna customer
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Why Roz */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-20 px-5"
        aria-label="Why Roz"
      >
        <div className="max-w-[1100px] mx-auto">
          <h2
            className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-14 md:text-center"
            style={{ color: 'var(--color-text)' }}
          >
            Why Roz?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {VALUE_PROPS.map(({ label, body }) => (
              <article key={label}>
                <div
                  className="w-8 mb-5"
                  style={{ height: '2px', backgroundColor: 'var(--color-accent)' }}
                  aria-hidden="true"
                />
                <h3
                  className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-3 leading-snug"
                  style={{ color: 'var(--color-text)' }}
                >
                  {label}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-20 px-5"
        aria-label="Services preview"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <h2
              className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold"
              style={{ color: 'var(--color-text)' }}
            >
              Services & Pricing
            </h2>
            <Link
              href="/services"
              className="text-sm tracking-widest uppercase hover:underline transition-all duration-150"
              style={{ color: 'var(--color-secondary)' }}
            >
              View all services →
            </Link>
          </div>

          <dl className="max-w-xl">
            {SERVICES_PREVIEW.map(({ name, price }, i) => (
              <div
                key={name}
                className="flex items-baseline gap-3 py-4"
                style={{
                  borderBottom:
                    i < SERVICES_PREVIEW.length - 1
                      ? '1px solid var(--color-border)'
                      : 'none',
                  borderTop: i === 0 ? '1px solid var(--color-border)' : 'none',
                }}
              >
                <dt className="flex-1 text-base" style={{ color: 'var(--color-text)' }}>
                  {name}
                </dt>
                <span
                  className="flex-1 border-b border-dashed"
                  style={{ borderColor: 'var(--color-border)', minWidth: '2rem' }}
                  aria-hidden="true"
                />
                <dd
                  className="text-base font-semibold tabular-nums"
                  style={{ color: 'var(--color-text)' }}
                >
                  {price}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-xs mt-6" style={{ color: 'var(--color-text-muted)' }}>
            Prices current as of site launch. Call for the most up-to-date pricing.
          </p>
        </div>
      </section>

      {/* Second pull quote */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-16 px-5"
        aria-label="Customer testimonial"
      >
        <div className="max-w-[1100px] mx-auto">
          <blockquote className="max-w-2xl">
            <p
              className="font-[family-name:var(--font-playfair)] italic text-lg md:text-xl leading-relaxed mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              &ldquo;He gives you a $60 haircut for like $30.&rdquo;
            </p>
            <footer>
              <cite className="text-xs tracking-widest not-italic" style={{ color: 'var(--color-text-muted)' }}>
                — Fresha review
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
