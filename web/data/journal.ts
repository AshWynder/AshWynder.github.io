/** Sample data. These updates are invented for the design review. */

export type Update = {
  title: string
  date: string
  tag: string
  excerpt: string
  body: string
}

export const updates: Update[] = [
  {
    title: 'Why we cut the natural gas short in half',
    date: '2026-12-08',
    tag: 'Positions',
    excerpt:
      'Storage came in below the five-year average for a third week. The original case still holds, but the price of being early has gone up.',
    body: 'We opened the short expecting a mild start to winter. Two cold weeks later the thesis is not wrong, only less certain, so the position is now half its original size. We will close the rest if storage falls a further 5% below average.',
  },
  {
    title: 'November review: a good month we did little to earn',
    date: '2026-12-01',
    tag: 'Monthly review',
    excerpt: 'The account rose 1.1%. Nearly all of it came from index funds we bought last year.',
    body: 'We opened one position and closed two. The index holdings contributed 0.9 points, gold added 0.4 and the natural gas short took 0.2 away.',
  },
  {
    title: 'What August taught us about position size',
    date: '2026-09-04',
    tag: 'Lessons',
    excerpt: 'Two trades that looked unrelated lost money on the same afternoon, for the same reason.',
    body: 'Both positions depended on the dollar weakening. We had sized them separately when we should have sized them as one. We now check shared exposures before opening anything new.',
  },
]
