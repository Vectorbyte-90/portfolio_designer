import { PortfolioData } from '../types/portfolio'
import { resolveAssetUrl } from '../utils/assetUrl'

export const DEMO_PORTFOLIO_DATA: PortfolioData = {
  version: 1,
  settings: {
    designerName: 'NOAH VELD',
    roleBadge: 'GRAPHIC DESIGNER',
    headline:
      'Editorial graphic designer shaping visual identities, print monographs, and tactile packaging.',
    availabilityText: 'Available for select commissions',
    isAvailable: true,
    location: 'Basel / Remote Worldwide',
    bio: 'A multidisciplinary graphic designer with hands-on craft across visual identity, Swiss editorial grids, packaging architecture, and digital design systems. I partner with cultural institutions, founders, and modern studios to turn clear strategic thinking into timeless visual stories built with precision, restraint, and character.',
    services: [
      'Visual Identity & Brand Systems',
      'Editorial & Publication Design',
      'Packaging & Tactile Print',
      'Art Direction & Typography',
      'Digital Experience & Design Systems',
    ],
    tools: ['Illustrator', 'InDesign', 'Photoshop', 'Figma', 'After Effects', 'Blender'],
    ctaWords: ['CRAFT.', 'DELIVER.', 'REPEAT.'],
    ctaSubtext: 'Ready to make your brand unforgettable',
    ctaButtonLabel: "Let's Roll !",
    email: 'hello@noahveld.studio',
    socialLinks: [
      { id: 'soc-1', label: 'Behance', url: 'https://behance.net' },
      { id: 'soc-2', label: 'Instagram', url: 'https://instagram.com' },
      { id: 'soc-3', label: 'LinkedIn', url: 'https://linkedin.com' },
      { id: 'soc-4', label: 'Dribbble', url: 'https://dribbble.com' },
    ],
    adminPin: '2026',
  },
  projects: [
    {
      id: 'proj-koma',
      slug: 'koma-architectural-identity',
      title: 'KOMA — Architectural Identity',
      category: 'Branding',
      year: '2026',
      client: 'Koma Studio Tokyo',
      role: 'Lead Brand Designer',
      deliverables: [
        'Visual Identity',
        'Stationery System',
        'Monograph Design',
        'Brand Guidelines',
      ],
      tools: ['Illustrator', 'InDesign', 'Photoshop'],
      description:
        'A disciplined monochrome identity and tactile cotton-paper stationery suite engineered for an architectural practice in Tokyo.',
      problem:
        'Koma Studio had built a strong reputation for quiet concrete residences, but their existing wordmark and printed proposals felt inconsistent across international competitions and client monographs.',
      solution:
        'We established a modular Swiss proportion grid anchored by a geometric custom wordmark, blind-debossed heavy cotton stationery, and an editorial monograph template that frames architectural photography with generous negative space.',
      thumbnail: resolveAssetUrl('/projects/koma-identity.jpg'),
      gallery: [
        {
          id: 'gal-koma-1',
          url: resolveAssetUrl('/projects/koma-identity.jpg'),
          caption: 'Embossed cotton stationery, architectural monograph, and typographic letterhead.',
        },
        {
          id: 'gal-koma-2',
          url: resolveAssetUrl('/projects/atelier-nor.svg'),
          caption: 'Tactile material pairing and blind-debossed print production details.',
        },
      ],
      featured: true,
      published: true,
      order: 0,
    },
    {
      id: 'proj-monolith',
      slug: 'monolith-issue-09',
      title: 'MONOLITH Issue 09',
      category: 'Editorial',
      year: '2026',
      client: 'Monolith Press',
      role: 'Art Director & Editorial Designer',
      deliverables: [
        '240-Page Print Magazine',
        'Typographic Grid',
        'Cover System',
        'Pre-Press Direction',
      ],
      tools: ['InDesign', 'Photoshop', 'Illustrator'],
      description:
        'A 240-page architectural and visual culture print journal built around stark typographic rhythm and unhurried photographic pacing.',
      problem:
        'For its ninth annual edition, Monolith Press wanted to shift from a dense academic layout into a collectible visual object that balanced long-form architectural essays with full-bleed monochrome plates.',
      solution:
        'We constructed a flexible 12-column Swiss baseline grid pairing ultra-condensed display headlines with crisp micro-captions and generous uncoated paper margins, giving every spread architectural calm.',
      thumbnail: resolveAssetUrl('/projects/monolith-editorial.jpg'),
      gallery: [
        {
          id: 'gal-mono-1',
          url: resolveAssetUrl('/projects/monolith-editorial.jpg'),
          caption: 'Double-page opening spread featuring condensed Swiss headlines and monochrome plates.',
        },
        {
          id: 'gal-mono-2',
          url: resolveAssetUrl('/projects/koma-identity.jpg'),
          caption: 'Companion catalog and exhibition collateral.',
        },
      ],
      featured: true,
      published: true,
      order: 1,
    },
    {
      id: 'proj-verde',
      slug: 'verde-botanical-tonics',
      title: 'VERDE Botanicals',
      category: 'Packaging',
      year: '2025',
      client: 'Verde Apothecary',
      role: 'Packaging & Visual Identity Designer',
      deliverables: [
        'Can & Bottle Packaging',
        'Label Architecture',
        '3D Product Art Direction',
        'Retail Display',
      ],
      tools: ['Illustrator', 'Blender', 'Photoshop'],
      description:
        'Minimalist botanical tonic cans and amber glass packaging balancing apothecary restraint with contemporary shelf clarity.',
      problem:
        'The non-alcoholic botanical beverage shelf is crowded with loud illustrations and decorative scripts. Verde needed packaging that signaled quiet culinary craft and immediately stood apart in hospitality spaces.',
      solution:
        'We stripped the label down to brushed aluminum, matte uncoated paper wraps, razor-sharp typographic ingredient tables, and restrained botanical ink studies, then art-directed tactile studio photography.',
      thumbnail: resolveAssetUrl('/projects/verde-packaging.jpg'),
      gallery: [
        {
          id: 'gal-verde-1',
          url: resolveAssetUrl('/projects/verde-packaging.jpg'),
          caption: 'Brushed aluminum cans and amber glass apothecary bottle series.',
        },
        {
          id: 'gal-verde-2',
          url: resolveAssetUrl('/projects/kinetic-brew.jpg'),
          caption: 'Structural typography scale tested across cylindrical vessel formats.',
        },
      ],
      featured: false,
      published: true,
      order: 2,
    },
    {
      id: 'proj-sonic',
      slug: 'sonic-labs-visual-system',
      title: 'SONIC LABS — Visual System',
      category: 'Digital',
      year: '2025',
      client: 'Sonic Audio Co.',
      role: 'Digital Brand & Systems Designer',
      deliverables: [
        'Design System',
        'Web Flagship UI',
        'Hardware Graphics',
        'Motion Direction',
      ],
      tools: ['Figma', 'Illustrator', 'After Effects'],
      description:
        'A dark-mode editorial flagship and modular visual language for an independent hardware synthesizer manufacturer.',
      problem:
        'Sonic Audio was launching a flagship desktop synthesizer and needed a unified digital identity capable of presenting technical audio schematics with the clarity of a museum catalogue.',
      solution:
        'We crafted an obsidian-and-bone UI kit structured by hairline borders, custom geometric waveform diagrams, and a single electric-violet signal accent mirrored across web, packaging, and firmware manuals.',
      thumbnail: resolveAssetUrl('/projects/sonic-digital.jpg'),
      gallery: [
        {
          id: 'gal-sonic-1',
          url: resolveAssetUrl('/projects/sonic-digital.jpg'),
          caption: 'Dark-mode digital storefront and hardware waveform system.',
        },
        {
          id: 'gal-sonic-2',
          url: resolveAssetUrl('/projects/monolith-editorial.jpg'),
          caption: 'Printed technical manual extending the digital grid system.',
        },
      ],
      featured: false,
      published: true,
      order: 3,
    },
    {
      id: 'proj-nor',
      slug: 'atelier-nor-ceramics',
      title: 'ATELIER NŌR',
      category: 'Branding',
      year: '2025',
      client: 'Atelier Nōr Copenhagen',
      role: 'Brand & Print Designer',
      deliverables: [
        'Monogram & Identity',
        'Rigid Gift Packaging',
        'Linen Hangtags',
        'Seasonal Lookbook',
      ],
      tools: ['Illustrator', 'InDesign', 'Photoshop'],
      description:
        'Tactile brand identity, blind-debossed rigid packaging, and linen print collateral for a Copenhagen ceramics atelier.',
      problem:
        'Atelier Nōr’s hand-thrown stoneware vessels were sold in leading European galleries, yet their unboxing experience lacked the tactile permanence of the ceramics themselves.',
      solution:
        'We developed an ultra-minimal geometric monogram pressed deep into uncoated bone-white rigid boxes, paired with raw woven linen tags, charcoal archival tissue, and a saddle-stitched seasonal lookbook.',
      thumbnail: resolveAssetUrl('/projects/atelier-nor.svg'),
      gallery: [
        {
          id: 'gal-nor-1',
          url: resolveAssetUrl('/projects/atelier-nor.svg'),
          caption: 'Blind-debossed bone-white packaging, raw linen hangtags, and seasonal lookbook.',
        },
      ],
      featured: false,
      published: true,
      order: 4,
    },
    {
      id: 'proj-kinetic',
      slug: 'kinetic-roasters-packaging',
      title: 'KINETIC BREW',
      category: 'Packaging',
      year: '2024',
      client: 'Kinetic Roasters',
      role: 'Packaging & Typography Designer',
      deliverables: [
        'Coffee Pouch Series',
        'Collector Tin',
        'Origin Index Cards',
        'Retail Signage',
      ],
      tools: ['Illustrator', 'Photoshop', 'InDesign'],
      description:
        'High-contrast Swiss typographic coffee pouches and collector tins structured like an archival origin catalogue.',
      problem:
        'Kinetic Roasters rotates twenty single-origin microlots each year and needed a scalable packaging system that allowed fast seasonal updates without sacrificing graphic punch.',
      solution:
        'We designed two core matte monochrome pouches—bone-white for washed lots and charcoal for natural processes—paired with oversized condensed origin codes and standardized Swiss tasting-note data labels.',
      thumbnail: resolveAssetUrl('/projects/kinetic-brew.jpg'),
      gallery: [
        {
          id: 'gal-kin-1',
          url: resolveAssetUrl('/projects/kinetic-brew.jpg'),
          caption: 'Matte bone-white and charcoal pouches alongside the collector roast tin.',
        },
      ],
      featured: false,
      published: true,
      order: 5,
    },
  ],
}
