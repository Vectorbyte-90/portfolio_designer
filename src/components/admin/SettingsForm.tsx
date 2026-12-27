import { useEffect, useState } from 'react'
import { Plus, Save, Trash2 } from 'lucide-react'
import { SiteSettings, SocialLink } from '../../types/portfolio'

interface SettingsFormProps {
  settings: SiteSettings
  onSave: (settings: SiteSettings) => void
}

export function SettingsForm({ settings, onSave }: SettingsFormProps) {
  const [designerName, setDesignerName] = useState(settings.designerName)
  const [roleBadge, setRoleBadge] = useState(settings.roleBadge)
  const [headline, setHeadline] = useState(settings.headline)
  const [availabilityText, setAvailabilityText] = useState(settings.availabilityText)
  const [isAvailable, setIsAvailable] = useState(settings.isAvailable)
  const [location, setLocation] = useState(settings.location)
  const [bio, setBio] = useState(settings.bio)
  const [servicesText, setServicesText] = useState(settings.services.join('\n'))
  const [toolsText, setToolsText] = useState(settings.tools.join(', '))
  const [ctaWord1, setCtaWord1] = useState(settings.ctaWords[0])
  const [ctaWord2, setCtaWord2] = useState(settings.ctaWords[1])
  const [ctaWord3, setCtaWord3] = useState(settings.ctaWords[2])
  const [ctaSubtext, setCtaSubtext] = useState(settings.ctaSubtext)
  const [ctaButtonLabel, setCtaButtonLabel] = useState(settings.ctaButtonLabel)
  const [email, setEmail] = useState(settings.email)
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(settings.socialLinks)
  const [adminPin, setAdminPin] = useState(settings.adminPin)

  useEffect(() => {
    setDesignerName(settings.designerName)
    setRoleBadge(settings.roleBadge)
    setHeadline(settings.headline)
    setAvailabilityText(settings.availabilityText)
    setIsAvailable(settings.isAvailable)
    setLocation(settings.location)
    setBio(settings.bio)
    setServicesText(settings.services.join('\n'))
    setToolsText(settings.tools.join(', '))
    setCtaWord1(settings.ctaWords[0])
    setCtaWord2(settings.ctaWords[1])
    setCtaWord3(settings.ctaWords[2])
    setCtaSubtext(settings.ctaSubtext)
    setCtaButtonLabel(settings.ctaButtonLabel)
    setEmail(settings.email)
    setSocialLinks(settings.socialLinks)
    setAdminPin(settings.adminPin)
  }, [settings])

  const handleAddSocial = () => {
    setSocialLinks((prev) => [
      ...prev,
      { id: `soc-${Date.now()}`, label: '', url: 'https://' },
    ])
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSave({
      designerName: designerName.trim() || 'STUDIO',
      roleBadge: roleBadge.trim() || 'GRAPHIC DESIGNER',
      headline: headline.trim(),
      availabilityText: availabilityText.trim(),
      isAvailable,
      location: location.trim(),
      bio: bio.trim(),
      services: servicesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      tools: toolsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      ctaWords: [
        ctaWord1.trim() || 'CRAFT.',
        ctaWord2.trim() || 'DELIVER.',
        ctaWord3.trim() || 'REPEAT.',
      ],
      ctaSubtext: ctaSubtext.trim(),
      ctaButtonLabel: ctaButtonLabel.trim() || "Let's Roll !",
      email: email.trim(),
      socialLinks: socialLinks.filter((link) => link.label.trim() && link.url.trim()),
      adminPin: adminPin.trim() || '2026',
    })
  }

  const inputStyle = {
    borderColor: 'var(--border-hairline)',
    backgroundColor: 'var(--bg-canvas)',
    color: 'var(--text-primary)',
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-xl border p-6 sm:p-8"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-elevated)',
      }}
    >
      {/* Identity & Hero */}
      <section>
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Identity &amp; Hero Statement
        </h2>
        <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
          Controls your wordmark, hero positioning line, and live availability status.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-name">
              Designer Name / Wordmark
            </label>
            <input
              id="set-name"
              required
              value={designerName}
              onChange={(e) => setDesignerName(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-role">
              Role Badge
            </label>
            <input
              id="set-role"
              value={roleBadge}
              onChange={(e) => setRoleBadge(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-headline">
              1-Line Positioning Headline
            </label>
            <textarea
              id="set-headline"
              rows={2}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-availability">
              Availability Status Text
            </label>
            <input
              id="set-availability"
              value={availabilityText}
              onChange={(e) => setAvailabilityText(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-location">
              Location
            </label>
            <input
              id="set-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
                className="h-4 w-4 accent-emerald-600"
              />
              <span>Show green “Available” status dot (uncheck for amber/booked)</span>
            </label>
          </div>
        </div>
      </section>

      {/* About & Capabilities */}
      <section
        className="border-t pt-7"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          About Bio, Services &amp; Tools
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-bio">
              About Bio (“WHO AM I” section)
            </label>
            <textarea
              id="set-bio"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-services">
              Services List (one per line)
            </label>
            <textarea
              id="set-services"
              rows={5}
              value={servicesText}
              onChange={(e) => setServicesText(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-tools">
              Software &amp; Tools (comma-separated)
            </label>
            <textarea
              id="set-tools"
              rows={5}
              value={toolsText}
              onChange={(e) => setToolsText(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section
        className="border-t pt-7"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Closing Diagonal Statement Banner
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-cta1">
              Line 1
            </label>
            <input
              id="set-cta1"
              value={ctaWord1}
              onChange={(e) => setCtaWord1(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-cta2">
              Line 2
            </label>
            <input
              id="set-cta2"
              value={ctaWord2}
              onChange={(e) => setCtaWord2(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-cta3">
              Line 3
            </label>
            <input
              id="set-cta3"
              value={ctaWord3}
              onChange={(e) => setCtaWord3(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-ctasub">
              Handwritten Prompt Text
            </label>
            <input
              id="set-ctasub"
              value={ctaSubtext}
              onChange={(e) => setCtaSubtext(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-ctabtn">
              CTA Label
            </label>
            <input
              id="set-ctabtn"
              value={ctaButtonLabel}
              onChange={(e) => setCtaButtonLabel(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
        </div>
      </section>

      {/* Contact, Social Links & Admin PIN */}
      <section
        className="border-t pt-7"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
          Contact, Social Links &amp; Security
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-email">
              Contact Email
            </label>
            <input
              id="set-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium" htmlFor="set-pin">
              Admin Access PIN (local demo)
            </label>
            <input
              id="set-pin"
              value={adminPin}
              onChange={(e) => setAdminPin(e.target.value)}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm focus:outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium">Social Links</p>
            <button
              type="button"
              onClick={handleAddSocial}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Link</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {socialLinks.map((link) => (
              <div key={link.id} className="grid grid-cols-12 gap-2.5">
                <input
                  value={link.label}
                  onChange={(e) =>
                    setSocialLinks((prev) =>
                      prev.map((item) =>
                        item.id === link.id ? { ...item, label: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Label (e.g. Behance)"
                  className="col-span-4 rounded-lg border px-3 py-2 text-xs focus:outline-none"
                  style={inputStyle}
                />
                <input
                  value={link.url}
                  onChange={(e) =>
                    setSocialLinks((prev) =>
                      prev.map((item) =>
                        item.id === link.id ? { ...item, url: e.target.value } : item
                      )
                    )
                  }
                  placeholder="https://..."
                  className="col-span-7 rounded-lg border px-3 py-2 text-xs focus:outline-none"
                  style={inputStyle}
                />
                <button
                  type="button"
                  onClick={() =>
                    setSocialLinks((prev) => prev.filter((item) => item.id !== link.id))
                  }
                  className="col-span-1 flex cursor-pointer items-center justify-center rounded-lg border text-red-500"
                  style={{ borderColor: 'var(--border-hairline)' }}
                  aria-label="Remove social link"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="flex justify-end border-t pt-6"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-6 py-2.5 text-xs font-semibold transition-opacity hover:opacity-85"
          style={{
            backgroundColor: 'var(--surface-inverse)',
            color: 'var(--text-inverse)',
          }}
        >
          <Save className="h-3.5 w-3.5" />
          <span>Save Site Settings</span>
        </button>
      </div>
    </form>
  )
}
