const FRESHA_URL =
  'https://www.fresha.com/a/salon-droz-kelowna-162-rutland-road-north-95g6e5qk'

export default function BookingCTA() {
  return (
    <section
      style={{ backgroundColor: 'var(--color-primary)' }}
      className="py-20 px-5"
      aria-label="Book an appointment"
    >
      <div className="max-w-[1100px] mx-auto text-center">
        {/* Decorative rule */}
        <div className="flex items-center justify-center gap-4 mb-10" aria-hidden="true">
          <span
            className="block h-px w-16"
            style={{ backgroundColor: 'var(--color-accent)', opacity: 0.5 }}
          />
          <span style={{ color: 'var(--color-accent)', fontSize: '10px' }}>◆</span>
          <span
            className="block h-px w-16"
            style={{ backgroundColor: 'var(--color-accent)', opacity: 0.5 }}
          />
        </div>

        <h2
          className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold mb-4"
          style={{ color: 'var(--color-surface)' }}
        >
          Ready for a great haircut?
        </h2>

        <p
          className="text-base md:text-lg max-w-md mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Roz books up fast. Secure your spot online or give him a call.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={FRESHA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            Book Online
          </a>

          <a
            href="tel:2504914466"
            className="btn-ghost-gold w-full sm:w-auto"
          >
            Call (250) 491-4466
          </a>
        </div>
      </div>
    </section>
  )
}
