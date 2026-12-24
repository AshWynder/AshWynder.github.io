/** Affiliate partners. The link and its disclosures live together, so one is never shown without the other. */

type Partner = {
  name: string
  /** Used exactly as supplied: don't change its parameters or add tracking. */
  url: string
  label: string
  heading: string
  body: string
  cta: string
  disclosure: string
  /** Share of retail accounts that lose money, in percent. Null shows as a visible [X]. */
  lossPercentage: number | null
  /** Entity the loss figure and wording apply to, for the reviewer. */
  jurisdiction: string
  /** Company disclaimer, in the provider's own required wording. */
  regulator: string
}

export const plus500: Partner = {
  name: 'Plus500',
  url: 'https://www.plus500.com/en/multisitelandingpage?id=140176&tags=main-site&pl=2',
  label: 'Affiliate partner',
  heading: 'Prefer to trade CFDs yourself?',
  body: 'Copying our trades happens on eToro. If you would rather open and manage your own CFD positions, Plus500 is a broker we have an affiliate partnership with.',
  cta: 'Open an account on Plus500',
  disclosure:
    'Affiliate link: we may earn a commission if you open an account through this link, at no extra cost to you. It does not change what we trade or how our record is reported.',
  // Verified 2026-12-24 on plus500.com/en-gb (Plus500UK Ltd, FCA FRN 509909) and
  // Plus500's Marketing Rules & Guidelines (July 2026). Re-check each quarter and
  // get the site and this wording approved in writing before launch.
  lossPercentage: 76,
  jurisdiction: 'UK (Plus500UK Ltd, FCA FRN 509909); EU non-UK is 81%',
  regulator: 'Plus500UK Ltd authorized & regulated by the FCA (#509909).',
}

/** The provider's risk warning, split so the required phrase can be emphasised. */
export const partnerRiskWarning = ({ lossPercentage }: Partner) => ({
  before: 'CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. ',
  emphasis: `${lossPercentage ?? '[X]'}% of retail investor accounts lose money when trading CFDs with this provider.`,
  after: ' You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.',
})
