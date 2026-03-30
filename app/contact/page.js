import OpenStatus from '@/components/OpenStatus'
import BookingCTA from '@/components/BookingCTA'

export const metadata = {
  title: 'Hours & Contact',
  description:
    'Find Salon Droz at 162 Rutland Rd N, Kelowna, BC. Call (250) 491-4466. Open Tuesday through Saturday.',
}

const HOURS = [
  { day: 'Monday', hours: 'Closed', closed: true },
  { day: 'Tuesday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Wednesday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Thursday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Friday', hours: '8:30 AM \u2013 5:00 PM', closed: false },
  { day: 'Saturday', hours: '9:00 AM \u2013 2:00 PM', closed: false },
  { day: 'Sunday', hours: 'Closed', closed: true },
]

const DAY_INDEX = {
  Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3,
  Thursday: 4, Friday: 5, Saturday: 6,
}

export default function ContactPage() {
  // Server-side day for highlighting (UTC — close enough for a static highlight)
  const todayIndex = new Date().getDay()

  return (
    <>
      {/* Page header */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="py-20 px-5 md:py-28"
        aria-label="Contact header"
      >
        <div className="max-w-[1100px] mx-auto">
          <h1
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide mb-6"
            style={{ color: 'var(--color-surface)' }}
          >
            Hours & Contact
          </h1>
          <OpenStatus />
        </div>
      </section>

      {/* Contact info + hours */}
      <section
        style={{ backgroundColor: 'var(--color-surface)' }}
        className="py-20 px-5"
        aria-label="Contact details"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16">
            {/* Left: address + phone */}
            <div>
              <h2
                className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-8"
                style={{ color: 'var(--color-text)' }}
              >
                Find Us
              </h2>

              <address className="not-italic space-y-6">
                <div>
                  <p
                    className="text-xs tracking-widest uppercase mb-2 font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Address
                  </p>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--color-text)' }}>
                    162 Rutland Rd N<br />
                    Kelowna, BC V1X 3B2
                  </p>
                  <a
                    href="https://maps.google.com/?q=162+Rutland+Rd+N+Kelowna+BC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm mt-2 hover:underline"
                    style={{ color: 'var(--color-secondary)' }}
                  >
                    Get directions &rarr;
                  </a>
                </div>

                <div>
                  <p
                    className="text-xs tracking-widest uppercase mb-2 font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:2504914466"
                    className="font-[family-name:var(--font-playfair)] text-2xl hover:underline transition-all duration-150"
                    style={{ color: 'var(--color-text)' }}
                  >
                    (250) 491-4466
                  </a>
                </div>

                <div>
                  <p
                    className="text-xs tracking-widest uppercase mb-2 font-semibold"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Neighbourhood
                  </p>
                  <p className="text-base" style={{ color: 'var(--color-text)' }}>
                    Rutland, Kelowna, BC
                  </p>
                </div>
              </address>

              <div
                className="mt-8 p-4 text-sm"
                style={{
                  backgroundColor: 'var(--color-surface-2)',
                  borderLeft: '2px solid var(--color-accent)',
                }}
              >
                <p style={{ color: 'var(--color-text-muted)' }}>
                  No contact form — Roz prefers direct contact. Call or book online to
                  secure your spot.
                </p>
              </div>
            </div>

            {/* Right: hours table */}
            <div>
              <h2
                className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-8"
                style={{ color: 'var(--color-text)' }}
              >
                Hours
              </h2>

              <dl>
                {HOURS.map(({ day, hours, closed }, i) => {
                  const isToday = DAY_INDEX[day] === todayIndex

                  return (
                    <div
                      key={day}
                      className="flex justify-between items-center py-3"
                      style={{
                        borderBottom: '1px solid var(--color-border)',
                        borderTop: i === 0 ? '1px solid var(--color-border)' : 'none',
                        opacity: closed ? 0.5 : 1,
                        ...(isToday && !closed
                          ? {
                              borderLeft: '2px solid var(--color-accent)',
                              paddingLeft: '12px',
                              backgroundColor: 'rgba(201,168,76,0.06)',
                              fontWeight: 600,
                            }
                          : {}),
                      }}
                    >
                      <dt className="text-sm" style={{ color: 'var(--color-text)' }}>
                        {day}
                        {isToday && (
                          <span
                            className="text-xs ml-2"
                            style={{ color: 'var(--color-accent)' }}
                          >
                            Today
                          </span>
                        )}
                      </dt>
                      <dd
                        className="text-sm"
                        style={{
                          color: closed ? 'var(--color-text-muted)' : 'var(--color-text)',
                        }}
                      >
                        {hours}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        className="py-16 px-5"
        aria-label="Map location"
      >
        <div className="max-w-[1100px] mx-auto">
          <div
            className="w-full overflow-hidden"
            style={{ height: '380px', border: '1px solid var(--color-border)' }}
          >
            <iframe
              title="Salon Droz location — 162 Rutland Rd N, Kelowna, BC"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2565.4!2d-119.3782!3d49.8888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537d8cb97d8d7c0b%3A0x0!2s162+Rutland+Rd+N%2C+Kelowna%2C+BC+V1X+3B2!5e0!3m2!1sen!2sca!4v1000000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  )
}
