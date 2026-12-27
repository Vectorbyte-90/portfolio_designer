import { ArrowDownRight } from 'lucide-react'
import { SiteSettings } from '../types/portfolio'
import { HandwrittenArrow } from './HandwrittenArrow'

interface HeroProps {
  settings: SiteSettings
  totalPublished: number
}

export function Hero({ settings, totalPublished }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-[1400px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Stacked Editorial Display Monolith + Positioning Statement */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                }}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    settings.isAvailable ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                <span>{settings.availabilityText}</span>
              </span>
              <span
                className="text-xs tracking-wide"
                style={{ color: 'var(--text-muted)' }}
              >
                {settings.location}
              </span>
            </div>

            {/* Concise Editorial Positioning Headline */}
            <h1
              className="max-w-2xl text-3xl leading-[1.15] font-medium tracking-[-0.025em] sm:text-4xl lg:text-[2.85rem]"
              style={{ color: 'var(--text-primary)' }}
            >
              {settings.headline}
            </h1>

            {/* Bottom action cue */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 border-b pb-1 text-xs font-semibold tracking-[0.12em] uppercase transition-opacity hover:opacity-70"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>Selected Index ({String(totalPublished).padStart(2, '0')})</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="text-xs font-medium tracking-wide transition-opacity hover:opacity-70"
                style={{ color: 'var(--text-secondary)' }}
              >
                {settings.email}
              </a>
            </div>
          </div>

          {/* Right: Reference-inspired Framed Cover Spec Sheet ("PO/RT/FO/LIO" + Role Pill + Inverted Name Bar) */}
          <div className="relative lg:col-span-5">
            <div className="relative flex items-stretch gap-4 sm:gap-6">
              {/* Stacked Condensed Display Motif (echoing reference cover) */}
              <div
                aria-hidden="true"
                className="font-display hidden shrink-0 flex-col justify-between text-[3.3rem] leading-[0.84] tracking-tight uppercase select-none sm:flex"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>PO</span>
                <span>RT</span>
                <span>FO</span>
                <span>LIO</span>
              </div>

              {/* Crisp Hairline Framed Identity Card */}
              <div
                className="relative flex-1 rounded-2xl border px-6 pt-8 pb-6"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                {/* Centered Role Pill straddling top border */}
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase"
                  style={{
                    backgroundColor: 'var(--surface-inverse)',
                    color: 'var(--text-inverse)',
                  }}
                >
                  {settings.roleBadge}
                </div>

                <p
                  className="font-script text-lg"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Hi, I am
                </p>

                {/* Inverted Solid Name Highlight (echoing reference) */}
                <div
                  className="mt-1 inline-block px-2.5 py-1 text-sm font-bold tracking-[0.12em] uppercase"
                  style={{
                    backgroundColor: 'var(--surface-inverse)',
                    color: 'var(--text-inverse)',
                  }}
                >
                  {settings.designerName}
                </div>

                {/* Craft / Tools Stack */}
                <div className="mt-5">
                  <p
                    className="mb-2.5 text-[10px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Tools & Craft
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {settings.tools.slice(0, 6).map((tool) => (
                      <span
                        key={tool}
                        className="rounded border px-2 py-0.5 text-[11px] font-medium"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle Handwritten Note + Curved Arrow */}
                <div className="mt-5 flex items-center justify-end gap-2">
                  <span
                    className="font-script text-base"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    want to see the work?
                  </span>
                  <HandwrittenArrow
                    variant="hero"
                    className="h-9 w-9 -mt-2 text-[var(--text-secondary)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
