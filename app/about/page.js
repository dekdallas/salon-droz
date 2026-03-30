import BookingCTA from '@/components/BookingCTA'

export const metadata = {
  title: 'About Roz',
  description:
    "Meet Roz — Kelowna's most trusted barber. Decades of experience, a warm chair, and a shop that feels like home in the Rutland neighbourhood.",
}

const QUOTES = [
  {
    text: 'Roz is like family. The haircut pays for itself but the conversations are priceless.',
    source: 'Fresha review',
  },
  {
    text: "I\u2019ve been going to him for over a decade \u2014 his precision is unparalleled.",
    source: 'Fresha review',
  },
  {
    text: "One of this city\u2019s hidden gems.",
    source: 'Google review',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5 md:py-28"
        aria-label="About header"
      >
        <div className="max-w-[1100px] mx-auto">
          <h1
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6"
            style={{ color: 'var(--color-surface)' }}
          >
            About Roz
          </h1>
          <p className="text-lg max-w-xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            A barber who remembers your name, your fade, and probably your father&rsquo;s too.
          </p>
        </div>
      </section>

      {/* Story */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-20 px-5"
        aria-label="Roz's story"
      >
        <div className="max-w-[1100px] mx-auto">
          {/* TODO: replace with client photo — portrait of Roz in the shop */}
          <div
            className="w-full max-w-lg h-72 md:h-96 mb-12 flex items-center justify-center"
            style={{
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
            }}
            role="img"
            aria-label="Photo of Roz in Salon Droz — coming soon"
          >
            <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--color-text-muted)' }}>
              {/* TODO: replace with client photo — portrait of Roz in the shop */}
              Photo of Roz — coming soon
            </span>
          </div>

          <div className="max-w-2xl space-y-6">
            <h2
              className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold"
              style={{ color: 'var(--color-text)' }}
            >
              Decades at the chair
            </h2>

            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--color-text)' }}>
              Roz has been cutting hair in Kelowna&rsquo;s Rutland neighbourhood for longer
              than most people can remember. His shop on Rutland Road North is the kind of place
              that doesn&rsquo;t need a sign out front or a social media account — word of mouth
              has kept the chair full for years.
            </p>

            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--color-text)' }}>
              He knows his regulars by name, their kids by face, and exactly how they like their
              hair without needing to ask twice. Clients who started coming as teenagers now bring
              their own sons. That kind of loyalty isn&rsquo;t earned through marketing — it&rsquo;s
              earned one haircut at a time.
            </p>

            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--color-text)' }}>
              Rutland is one of Kelowna&rsquo;s most culturally diverse neighbourhoods, and Roz
              has been part of it for all of it. He&rsquo;s comfortable with hair of every texture
              and type. He doesn&rsquo;t just cut hair — he takes care of people.
            </p>
          </div>
        </div>
      </section>

      {/* Quotes section */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5"
        aria-label="What customers say"
      >
        <div className="max-w-[1100px] mx-auto">
          <h2
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold mb-14 text-center"
            style={{ color: 'var(--color-surface)' }}
          >
            What people say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {QUOTES.map(({ text, source }) => (
              <figure
                key={text}
                className="py-8 px-6"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <blockquote>
                  <p
                    className="font-[family-name:var(--font-playfair)] italic text-base leading-relaxed mb-6"
                    style={{ color: 'var(--color-surface)' }}
                  >
                    &ldquo;{text}&rdquo;
                  </p>
                </blockquote>
                <figcaption>
                  <cite
                    className="text-xs tracking-widest not-italic"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    — {source}
                  </cite>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Come say hello CTA */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-20 px-5"
        aria-label="Visit the shop"
      >
        <div className="max-w-[1100px] mx-auto">
          <h2
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold mb-4"
            style={{ color: 'var(--color-text)' }}
          >
            Come say hello
          </h2>
          <p className="text-base md:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: 'var(--color-text-muted)' }}>
            Roz is at 162 Rutland Rd N, Tuesday through Saturday. He books up quickly,
            so getting on the calendar ahead of time is always a good idea.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto justify-center"
            >
              Book with Roz
            </a>
            <a
              href="tel:2504914466"
              className="btn-ghost-light w-full sm:w-auto justify-center"
            >
              (250) 491-4466
            </a>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
