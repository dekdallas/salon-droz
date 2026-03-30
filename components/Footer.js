import Link from 'next/link'

const FRESHA_URL =
  'https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk'

const HOURS_SUMMARY = [
  { day: 'Monday', hours: 'Closed' },
  { day: 'Tuesday – Friday', hours: '8:30 AM – 5:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
]

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: 'var(--color-primary)' }}
      className="pt-16 pb-8"
      aria-label="Site footer"
    >
      <div className="max-w-[1100px] mx-auto px-5">
        {/* Main footer grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        >
          {/* Brand column */}
          <div>
            <p
              className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-[0.12em] uppercase mb-4"
              style={{ color: 'var(--color-surface)' }}
            >
              Salon Droz
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text-muted)' }}>
              Kelowna&rsquo;s most trusted barber. Serving the Rutland neighbourhood and
              beyond for decades.
            </p>
            <a
              href={FRESHA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-dark"
            >
              Book an Appointment
            </a>
          </div>

          {/* Hours column */}
          <div>
            <h3
              className="text-xs tracking-widest uppercase mb-5 font-semibold"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Hours
            </h3>
            <dl className="space-y-2">
              {HOURS_SUMMARY.map(({ day, hours }) => (
                <div key={day} className="flex justify-between text-sm gap-4">
                  <dt style={{ color: 'var(--color-text-muted)' }}>{day}</dt>
                  <dd
                    style={{
                      color: hours === 'Closed' ? 'var(--color-text-muted)' : 'var(--color-surface)',
                      opacity: hours === 'Closed' ? 0.5 : 1,
                    }}
                  >
                    {hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Contact column */}
          <div>
            <h3
              className="text-xs tracking-widest uppercase mb-5 font-semibold"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Find Us
            </h3>
            <address className="not-italic text-sm leading-relaxed space-y-3">
              <p style={{ color: 'var(--color-surface)' }}>
                162 Rutland Rd N<br />
                Kelowna, BC V1X 3B2
              </p>
              <p>
                <a
                  href="tel:2504914466"
                  className="hover:underline transition-all duration-150"
                  style={{ color: 'var(--color-accent)' }}
                >
                  (250) 491-4466
                </a>
              </p>
              <p>
                <a
                  href="https://maps.google.com/?q=162+Rutland+Rd+N+Kelowna+BC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-wide hover:underline transition-all duration-150"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  View on Google Maps →
                </a>
              </p>
            </address>

            <nav aria-label="Footer navigation" className="mt-6 space-y-2">
              <p>
                <Link
                  href="/services"
                  className="text-xs tracking-widest uppercase hover:underline"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Services & Pricing
                </Link>
              </p>
              <p>
                <Link
                  href="/about"
                  className="text-xs tracking-widest uppercase hover:underline"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  About Roz
                </Link>
              </p>
              <p>
                <Link
                  href="/contact"
                  className="text-xs tracking-widest uppercase hover:underline"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  Contact
                </Link>
              </p>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <p>© {new Date().getFullYear()} Salon Droz. All rights reserved.</p>
          <p>162 Rutland Rd N, Kelowna, BC</p>
        </div>
      </div>
    </footer>
  )
}
