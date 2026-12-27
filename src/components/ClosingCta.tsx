import { SiteSettings } from '../types/portfolio'
import { HandwrittenArrow } from './HandwrittenArrow'

interface ClosingCtaProps {
  settings: SiteSettings
}

export function ClosingCta({ settings }: ClosingCtaProps) {
  const [word1, word2, word3] = settings.ctaWords

  const headlineBlock = (color: string) => (
    <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
      <div className="relative mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center sm:items-end sm:pr-12 sm:text-right">
          <div
            className="font-display text-[3.8rem] leading-[0.86] tracking-tight uppercase select-none sm:text-[6.2rem] md:text-[7.5rem] lg:text-[8.6rem]"
            style={{ color }}
          >
            <span className="block">{word1}</span>
            <span className="block">{word2}</span>
            <span className="block">{word3}</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section
      className="relative overflow-hidden border-t"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: '#E5E5E2',
        color: '#141414',
      }}
    >
      {/* Layer 1 (Light Lower-Right Canvas): Razor-sharp charcoal display type */}
      <div className="relative z-10">
        <h2 className="sr-only">
          {word1} {word2} {word3}
        </h2>
        <div aria-hidden="true">{headlineBlock('#141414')}</div>
      </div>

      {/* Layer 2 (Dark Upper-Left Diagonal Split): Exact same display type in crisp off-white */}
      <div
        aria-hidden="true"
        className="cta-diagonal-dark pointer-events-none absolute inset-0 z-20 bg-[#141414]"
      >
        {headlineBlock('#F5F5F3')}
      </div>

      {/* Crisp diagonal parallel hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'linear-gradient(154deg, transparent 43.2%, #141414 43.3%, #141414 43.8%, transparent 43.9%)',
        }}
      />

      {/* Floating Tilted Signature Violet Pills (echoing reference Quality / Emotion / Visual Identity) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
        <div className="relative mx-auto h-[160px] max-w-4xl sm:h-[270px] md:h-[325px] lg:h-[370px]">
          <span
            className="absolute top-[22%] right-[20%] hidden -rotate-6 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-lg sm:inline-block"
            style={{ backgroundColor: 'var(--accent-violet)' }}
          >
            Quality
          </span>
          <span
            className="absolute top-[50%] left-[24%] hidden rotate-3 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-lg sm:inline-block"
            style={{ backgroundColor: 'var(--accent-violet)' }}
          >
            Emotion
          </span>
          <span
            className="absolute right-[24%] -bottom-2 hidden rotate-6 rounded-full px-4 py-1 text-[11px] font-semibold tracking-wide text-white shadow-lg sm:inline-block"
            style={{ backgroundColor: 'var(--accent-violet)' }}
          >
            Visual Identity
          </span>
        </div>
      </div>

      {/* Lower Curved Arrow + Sketched Oval Call-to-Action */}
      <div className="relative z-30 mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 lg:pb-32">
        <div className="relative mx-auto mt-12 flex max-w-4xl flex-col items-center justify-center gap-6 sm:mt-14 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <a
            href="#contact"
            className="group relative inline-flex flex-col items-start rounded-[50%_46%_54%_48%/54%_48%_52%_46%] border border-[#141414]/80 px-10 py-7 transition-transform duration-200 hover:scale-[1.02]"
          >
            <span className="font-script text-2xl leading-snug text-[#141414] sm:text-3xl">
              {settings.ctaSubtext}
            </span>
            <span className="mt-1.5 text-xl font-bold tracking-tight text-[#141414] underline-offset-4 group-hover:underline sm:text-2xl">
              {settings.ctaButtonLabel}
            </span>
          </a>

          <HandwrittenArrow
            variant="cta"
            className="pointer-events-none hidden h-44 w-64 -translate-y-8 text-[#141414]/85 md:block"
          />
        </div>
      </div>
    </section>
  )
}
