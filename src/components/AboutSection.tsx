import { SiteSettings } from '../types/portfolio'
import { HandwrittenArrow } from './HandwrittenArrow'

interface AboutSectionProps {
  settings: SiteSettings
}

export function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-t py-20 sm:py-28"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: '#161616',
        color: '#F5F5F3',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Reference-inspired "WHO AM I" Editorial Statement Block */}
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="inline-flex items-start justify-center gap-2">
            <span
              aria-hidden="true"
              className="font-display -mt-2 text-5xl leading-none select-none sm:text-6xl"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px #F5F5F3',
              }}
            >
              “
            </span>
            <h2 className="font-display text-6xl leading-[0.88] tracking-tight uppercase sm:text-7xl md:text-8xl">
              WHO AM I
            </h2>
          </div>

          {/* Crisp Hairline Rule with Circular End-Dots (from Reference Screenshot 2) */}
          <div className="mx-auto mt-7 flex max-w-md items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-[#F5F5F3]" />
            <span className="h-px flex-1 bg-[#F5F5F3]/50" />
            <span className="h-2 w-2 rounded-full bg-[#F5F5F3]" />
          </div>

          <p className="mt-8 text-base leading-8 text-[#D4D4CE] sm:text-lg sm:leading-9">
            {settings.bio}
          </p>

          {/* Subtle Decorative Curved Arrow on Desktop */}
          <HandwrittenArrow
            variant="about"
            className="pointer-events-none absolute -top-2 -left-24 hidden h-40 w-32 text-white/35 lg:block"
          />
        </div>

        {/* Services & Craft Two-Column Breakdown */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-white/12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E8E87] uppercase">
              Capabilities &amp; Services
            </p>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {settings.services.map((service, idx) => (
                <li
                  key={service}
                  className="flex items-center justify-between py-4 text-sm sm:text-base"
                >
                  <span className="font-medium text-[#F5F5F3]">{service}</span>
                  <span className="text-xs text-[#7D7D76] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E8E87] uppercase">
              Used Tools &amp; Disciplines
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {settings.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-wide text-[#EAEAE5]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-white/12 bg-white/[0.03] p-6">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8E8E87] uppercase">
                Studio Availability
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    settings.isAvailable ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <p className="text-sm font-medium text-[#F5F5F3]">
                  {settings.availabilityText}
                </p>
              </div>
              <p className="mt-2 text-xs text-[#9C9C95]">Based in {settings.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
