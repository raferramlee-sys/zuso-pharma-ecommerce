export type BrandKey = 'atheryx' | 'elysion' | 'semaryx'

interface BrandInfo {
  /** Upper-case brand name without the ™ sign */
  label: string
  /** Short code used in bulk order summaries */
  short: string
  generic: string
  mechanism: string
  textClass: string
  badgeClass: string
  ogImage: string
}

const SITE = 'https://pharma.zuso-boltz-agentic.app'

export const BRANDS: Record<BrandKey, BrandInfo> = {
  atheryx: {
    label: 'ATHERYX', short: 'ATH', generic: 'Retatrutide',
    mechanism: 'TRIPLE INCRETIN-GLUCAGON RECEPTOR AGONIST',
    textClass: 'text-brand-atheryx', badgeClass: 'text-purple-300 bg-purple-500/15',
    ogImage: `${SITE}/atheryx-packaging.jpg`,
  },
  elysion: {
    label: 'ELYSION', short: 'ELY', generic: 'Tirzepatide',
    mechanism: 'DUAL GIP/GLP-1 RECEPTOR AGONIST',
    textClass: 'text-brand-elysion', badgeClass: 'text-blue-300 bg-blue-500/15',
    ogImage: `${SITE}/elysion-packaging.jpg`,
  },
  semaryx: {
    label: 'SEMARYX', short: 'SEM', generic: 'Semaglutide',
    mechanism: 'GLP-1 RECEPTOR AGONIST',
    textClass: 'text-brand-semaryx', badgeClass: 'text-teal-300 bg-teal-500/15',
    ogImage: `${SITE}/og-image.png`,
  },
}

export const BRAND_KEYS = Object.keys(BRANDS) as BrandKey[]

/** Unknown brands fall back to ELYSION, as the shop did before SEMARYX was added. */
export function getBrand(brand: string | null | undefined): BrandInfo {
  return BRANDS[brand as BrandKey] ?? BRANDS.elysion
}

/** Display order: ATHERYX, ELYSION, SEMARYX. */
export function compareBrands(a: string, b: string): number {
  return BRAND_KEYS.indexOf(a as BrandKey) - BRAND_KEYS.indexOf(b as BrandKey)
}
