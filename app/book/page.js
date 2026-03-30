import OpenStatus from '@/components/OpenStatus'

export const metadata = {
  title: 'Book an Appointment',
  description:
    'Book your next haircut with Roz at Salon Droz in Kelowna. Book online via Fresha or call directly.',
}

const FRESHA_URL =
  'https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk'

const HOURS = [
  { day: 'Monday', hours: 'Closed', closed: true },
  { day: 'Tuesday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Wednesday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Thursday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Friday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Saturday', hours: '9:00 AM \u2013 2:00 PM', closed: false },
  { day: 'Sunday', hours: 'Closed', closed: true },
]

export default function BookPage() {
  return (
    <>
      {/* Page header */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5 md:py-28"
        aria-label="Book header"
      >
        <div className="max-w-[1100px] mx-auto">
          <h1
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6"
            style={{ color: 'var(--color-surface)' }}
          >
            Book an Appointment
          </h1>
          <p className="text-lg max-w-lg leading-relaxed mb-6" style={{ color: 'var(--color-text-muted)' }}>
            Roz books up quickly — getting on the calendar ahead of time is always a good idea.
          </p>
          <OpenStatus />
        </div>
      </section>

      {/* Booking options */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-20 px-5"
        aria-label="Booking options"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
            {/* Online booking */}
            <div
              className="p-8"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <h2
                className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-3"
                style={{ color: 'var(--color-text)' }}
              >
                Book Online
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text-muted)' }}>
                Choose your service and preferred time. Fresha handles the booking —
                fast, simple, no account needed.
              </p>
              <a
                href={FRESHA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book via Fresha
              </a>
            </div>

            {/* Call */}
            <div
              className="p-8"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <h2
                className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-3"
                style={{ color: 'var(--color-text)' }}
              >
                Give Roz a Call
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text-muted)' }}>
                Prefer to book over the phone? Call during business hours and Roz
                will get you sorted.
              </p>
              <a
                href="tel:2504914466"
                className="btn-ghost-gold"
              >
                (250) 491-4466
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hours */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-20 px-5"
        aria-label="Shop hours"
      >
        <div className="max-w-[1100px] mx-auto">
          <h2
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold mb-10"
            style={{ color: 'var(--color-text)' }}
          >
            Hours
          </h2>

          <dl className="max-w-sm">
            {HOURS.map(({ day, hours, closed }, i) => (
              <div
                key={day}
                className="flex justify-between items-center py-3"
                style={{
                  borderBottom: '1px solid var(--color-border)',
                  borderTop: i === 0 ? '1px solid var(--color-border)' : 'none',
                  opacity: closed ? 0.5 : 1,
                }}
              >
                <dt className="text-sm" style={{ color: 'var(--color-text)' }}>
                  {day}
                </dt>
                <dd
                  className="text-sm"
                  style={{ color: closed ? 'var(--color-text-muted)' : 'var(--color-text)' }}
                >
                  {hours}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-sm mt-8" style={{ color: 'var(--color-text-muted)' }}>
            162 Rutland Rd N, Kelowna, BC V1X 3B2
          </p>
        </div>
      </section>
    </>
  )
}
