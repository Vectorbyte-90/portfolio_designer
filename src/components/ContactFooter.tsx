import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { SiteSettings } from '../types/portfolio'

interface ContactFooterProps {
  settings: SiteSettings
}

export function ContactFooter({ settings }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback copy for restricted clipboard environments
      const input = document.createElement('input')
      input.value = settings.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <footer
      id="contact"
      className="border-t pt-20 pb-12 sm:pt-28"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-canvas)',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Email & Copy Action */}
          <div className="lg:col-span-7">
            <p
              className="text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Inquiries &amp; Commissions
            </p>
            <a
              href={`mailto:${settings.email}`}
              className="mt-4 block break-all text-2xl font-semibold tracking-tight transition-opacity hover:opacity-70 sm:text-4xl lg:text-5xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {settings.email}
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-150"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: copied ? 'var(--surface-inverse)' : 'transparent',
                  color: copied ? 'var(--text-inverse)' : 'var(--text-primary)',
                }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${settings.email}?subject=Project%20Inquiry`}
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--surface-inverse)',
                  color: 'var(--text-inverse)',
                }}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Social Links & Location */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:items-end lg:text-right">
            <div>
              <p
                className="text-[11px] font-semibold tracking-[0.16em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Elsewhere
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 lg:justify-end">
                {settings.socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-70"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              <p>{settings.location}</p>
              <p className="mt-1">{settings.availabilityText}</p>
            </div>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div
          className="mt-16 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-muted)',
          }}
        >
          <p>
            © {new Date().getFullYear()} {settings.designerName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link to="/admin" className="transition-colors hover:underline">
              Content Manager
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium transition-opacity hover:opacity-75"
              style={{ color: 'var(--text-primary)' }}
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
