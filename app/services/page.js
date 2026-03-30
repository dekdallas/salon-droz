import BookingCTA from '@/components/BookingCTA'

export const metadata = {
  title: 'Services & Pricing',
  description:
    'Haircuts, perms, boys cuts, and more. Fair prices, exceptional craft. View all services at Salon Droz in Kelowna, BC.',
}

const SERVICES = [
  {
    category: 'Haircuts',
    items: [
      { name: 'Haircut', price: '$35' },
      { name: 'Haircut + Wash', price: '$45' },
      { name: 'Boys Haircut (under 12)', price: '$18' },
    ],
  },
  {
    category: 'Styling & Treatments',
    items: [
      { name: 'Perms (short hair)', price: '$100' },
      { name: 'Charcoal Mask', price: '$40' },
    ],
  },
  {
    category: 'Chemical Services',
    items: [
      { name: "Men's Chemical Service", price: '$20 – $28' },
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5 md:py-28"
        aria-label="Services header"
      >
        <div className="max-w-[1100px] mx-auto">
          <h1
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6"
            style={{ color: 'var(--color-surface)' }}
          >
            Services & Pricing
          </h1>
          <p className="text-lg max-w-xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Great work at a fair price. Always has been.
          </p>
        </div>
      </section>

      {/* Intro copy */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-16 px-5"
        aria-label="Services introduction"
      >
        <div className="max-w-[1100px] mx-auto">
          <p className="text-base md:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--color-text)' }}>
            Roz keeps it simple: honest services, honest prices. No hidden costs,
            no upselling. Whether you&rsquo;re a regular who&rsquo;s been coming for a decade
            or walking in for the first time, you get the same care and precision.
          </p>
          <p className="text-sm mt-4" style={{ color: 'var(--color-text-muted)' }}>
            Prices current as of site launch. Call{' '}
            <a
              href="tel:2504914466"
              className="hover:underline"
              style={{ color: 'var(--color-secondary)' }}
            >
              (250) 491-4466
            </a>{' '}
            for the most up-to-date pricing.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-16 px-5 pb-24"
        aria-label="Full services list"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="max-w-xl">
            {SERVICES.map(({ category, items }) => (
              <div key={category}>
                <h2
                  className="text-xs uppercase tracking-widest mt-10 mb-4 font-semibold"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {category}
                </h2>

                <dl>
                  {items.map(({ name, price }, i) => (
                    <div
                      key={name}
                      className="flex items-baseline gap-3 py-4"
                      style={{
                        borderBottom: '1px solid var(--color-border)',
                        borderTop: i === 0 ? '1px solid var(--color-border)' : 'none',
                      }}
                    >
                      <dt className="text-base flex-1" style={{ color: 'var(--color-text)' }}>
                        {name}
                      </dt>
                      <span
                        className="border-b border-dashed flex-shrink-0"
                        style={{
                          borderColor: 'var(--color-border)',
                          width: '3rem',
                          display: 'inline-block',
                        }}
                        aria-hidden="true"
                      />
                      <dd
                        className="text-base font-semibold tabular-nums text-right"
                        style={{ color: 'var(--color-text)', minWidth: '5rem' }}
                      >
                        {price}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          {/* Rating badges */}
          <div className="mt-16 flex flex-col sm:flex-row gap-8 max-w-xl">
            <div
              className="flex-1 py-6 px-6 text-center"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <p
                className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-1"
                style={{ color: 'var(--color-text)' }}
              >
                4.7 / 5
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--color-text-muted)' }}>
                Google Rating
              </p>
            </div>
            <div
              className="flex-1 py-6 px-6 text-center"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <p
                className="font-[family-name:var(--font-playfair)] text-3xl font-bold mb-1"
                style={{ color: 'var(--color-text)' }}
              >
                5.0 / 5
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--color-text-muted)' }}>
                Fresha Rating (206 reviews)
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
