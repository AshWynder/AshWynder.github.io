/** Site details, navigation, legal copy and principles. */

export const site = {
  name: 'Midori Capital',
  /** Where the site is served from. The deploy workflow sets it for the preview copy. */
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://midoricapital.uk',
  description:
    'A small trading office in London. We publish our positions, our reasoning and our losing months.',
  email: 'midori.investors@gmail.com',
  linkedin: 'https://www.linkedin.com/company/midori-investments',
  github: 'https://github.com/midoricapital',
  /** The public profile. Swap in the referral link once it is confirmed. */
  etoro: 'https://www.etoro.com/people/midoricapital',
}

export { partnerRiskWarning, plus500 } from './partners'

export const navigation = [
  { label: 'Strategy', href: '/strategy' },
  { label: 'Performance', href: '/performance' },
  { label: 'Insights', href: '/blog' },
  { label: 'About', href: '/about' },
]

export const riskWarning =
  'CFDs are complex instruments, and your capital is at risk.'

export const legalNotes = [
  riskWarning,
  'You can also choose to manage your own investments or invest in someone else.',
  'Any information on this site is merely opinion and should not be considered investment advice.',
]

export const principles = [
  {
    title: 'We hold for the long run',
    body: 'Our average position is held for more than a year. We trade around those holdings most weeks, but we don’t expect quick results.',
    practice: 'We would rather miss a move than chase one.',
  },
  {
    title: 'We show the working',
    body: 'Every position is visible on eToro when it opens, not in a letter three months later. When we close one, we write down what we expected and what happened.',
    practice: 'We are not a black-box hedge fund.',
  },
  {
    title: 'We start with the data',
    body: 'We are engineers and mathematicians by training. Ideas begin as a question about a public dataset, and most of them end there too.',
    practice: 'Short interest, storage reports and a century of index returns are all free to read.',
  },
  {
    title: 'We hold what you hold',
    body: 'Copying mirrors our own account in proportion. If a trade loses, it loses for us too.',
    practice: 'There is no separate house account.',
  },
]
