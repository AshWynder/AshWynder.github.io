/** The published articles, newest first. Bodies are typed blocks, rendered by <ArticleBody />. */

export type Inline = string | { text: string; href: string } | { strong: string }
export type RichText = string | Inline[]

export type Block =
  | { type: 'paragraph'; text: RichText }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; ordered?: boolean; items: RichText[] }
  | { type: 'quote'; text: string }
  | {
      type: 'figure'
      /** Charts sit on a white plate in both themes; photos are set in monochrome. */
      kind: 'chart' | 'photo'
      src: string
      width: number
      height: number
      alt: string
      caption?: RichText
    }
  | {
      type: 'table'
      caption: string
      columns: { label: string; numeric?: boolean }[]
      rows: string[][]
    }

export type Tag = 'statistics' | 'short' | 'natgas' | 'datasets'
export type Drawing = 'range' | 'paths' | 'interest' | 'seasons'

export type Article = {
  slug: string
  title: string
  /** ISO date. */
  date: string
  tags: Tag[]
  excerpt: string
  drawing: Drawing
  body: Block[]
}

/** What lists and cards need, without the body. */
export type ArticleSummary = Omit<Article, 'body'> & { minutes: number }

export const articles: Article[] = [
  {
    slug: 'timing-vs-time-in-the-market',
    title: 'Time in the Market',
    date: '2024-01-01',
    tags: ['statistics'],
    excerpt:
      'Warren Buffett once said that time in the market always beats timing the market. Is he right?',
    drawing: 'range',
    body: [
      { type: 'heading', level: 2, text: 'Time in the market and expected loss' },
      {
        type: 'paragraph',
        text: 'Warren Buffett’s timeless statement, “Time in the Market always beats Timing the Market,” prompts reflection on its veracity.',
      },
      {
        type: 'paragraph',
        text: 'The realm of stock trading inherently carries risk, leading to contemplation regarding the mitigation of market exposure. However, our research reveals a contrary trend. Over extended periods, equities demonstrate a consistent upward trajectory, surpassing inflationary pressures.',
      },
      {
        type: 'paragraph',
        text: [
          'A comprehensive analysis, as portrayed by ',
          { text: 'LazyPortfolioEtf.com', href: 'https://www.lazyportfolioetf.com/allocation/us-stocks-rolling-returns/' },
          ', presents compelling graphical depictions:',
        ],
      },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/rolling-returns-by-holding-period.webp',
        width: 872,
        height: 653,
        alt: 'Bar chart of annualised US stock returns by holding period. Over one year results ranged from a 43.33% loss to a 62.90% gain. The range narrows as the period lengthens: from 12 years the worst result is a 1.28% gain, and at 20 years results lie between 4.98% and 10.56%.',
        caption: 'Annualised returns of US stocks by holding period, January 1994 to December 2023. Source: LazyPortfolioEtf.com.',
      },
      {
        type: 'paragraph',
        text: 'This graph shows the correlation between the duration of investment and the anticipated range of percentage gains and losses, drawing upon a century of historical data. Notably, it accentuates the diminishing likelihood of loss with prolonged holding of US equities. It’s noteworthy that equities exhibit resilience amidst economic downturns, albeit contingent on a holding period exceeding 12 years.',
      },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/twelve-year-rolling-returns.webp',
        width: 876,
        height: 343,
        alt: 'Line chart of inflation-adjusted annualised returns over every 12-year period from the 1880s to 2023. Most lie between 0% and 15%. They dip slightly below zero around 1920, the early 1940s, the late 1970s and 2009, where February 2009 is marked at a 0.91% loss.',
        caption: 'Annualised return over every 12-year period, adjusted for inflation. Source: LazyPortfolioEtf.com.',
      },
      {
        type: 'paragraph',
        text: 'This data underscores the success of a “buy and hold (potentially forever)” strategy, albeit acknowledging the potential necessity for extended waiting periods in the absence of favorable circumstances.',
      },
      { type: 'heading', level: 2, text: 'Maybe we can improve our odds by timing the market?' },
      {
        type: 'paragraph',
        text: 'Instead of delving into strategies for timing the market, let’s have a look at another statistic that has been procured by JPMorgan. The following graph showcases the frequency of significant upward or downward market movements and the ramifications of missing such occurrences.',
      },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/missing-the-best-days.webp',
        width: 661,
        height: 548,
        alt: 'Bar chart of $10,000 invested in the S&P 500 from the end of 1993 to the end of 2013. Fully invested it grew to $58,332. Missing the 10 best days left $29,111, missing 20 left $18,140, missing 30 left $11,984, missing 40 left $8,146, missing 50 left $5,697 and missing 60 left $4,073.',
        caption: [
          'What $10,000 became over 20 years if the best days were missed. J.P. Morgan Asset Management, via ',
          { text: 'Business Insider', href: 'https://www.businessinsider.com/investors-miss-stock-market-rallies-charts-2014-10?r=US&IR=T' },
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: 'This visualization indicates that the majority of market gains manifest in a select few events annually. While not dismissing the feasibility of market timing, it underscores the costly implications of missing these pivotal market movements. Additionally, it invites consideration regarding the resource-intensive nature of identifying highly profitable market days and the associated risks.',
      },
      { type: 'heading', level: 2, text: 'Concluding insights' },
      {
        type: 'paragraph',
        text: 'While refraining from an exhaustive exploration of market timing strategies, several guiding principles merit consideration:',
      },
      {
        type: 'list',
        items: [
          'Acquire stocks with a willingness to retain them for potentially over 12 years.',
          'If pursuing market timing, align acquisitions with the overall market direction.',
          'Deliberate on placing orders at predetermined prices or dates instead of impulsive purchases.',
          [
            'Explore the potential efficiency of employing simple ',
            { text: 'dollar-cost averaging techniques', href: 'https://www.schwab.com/learn/story/what-is-dollar-cost-averaging' },
            '.',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'These principles provide a foundation for informed decision-making amid the complexities of market dynamics.',
      },
    ],
  },
  {
    // The misspelling is in the published address. Keep it so existing links work.
    slug: 'growth-vs-divident-stocks',
    title: 'Growth vs. Dividend Stocks',
    date: '2023-12-14',
    tags: ['statistics'],
    excerpt: 'Are dividend stocks better than growth stocks?',
    drawing: 'paths',
    body: [
      {
        type: 'paragraph',
        text: 'The dichotomy between growth and dividend stocks often presents investors with contrasting investment philosophies, each with distinct appeals and risk profiles. Delving into each category sheds light on their intrinsic characteristics.',
      },
      { type: 'heading', level: 2, text: 'Growth stock' },
      {
        type: 'paragraph',
        text: 'Renowned for their promising future resale value, growth stocks exemplify significant volatility and upward potential. Frequently, these stocks represent technology enterprises pioneering market-disrupting innovations. However, evaluating these companies proves challenging due to multifaceted success determinants, often lacking predictable revenue streams or profitability. While celebrated success stories like Meta, Amazon, and Tesla dominate headlines, numerous other ventures falter in this domain.',
      },
      {
        type: 'paragraph',
        text: 'In today’s landscape shaped by AI revolutions and a high-interest economy, several factors contribute to the potential failure of these enterprises:',
      },
      {
        type: 'list',
        items: [
          'Inability to find a product-market fit',
          'Challenges in scaling and productionizing products',
          'Struggles in securing additional funding',
          'Inability to render services at a profitable price point, exacerbated by cost-of-living crises',
        ],
      },
      {
        type: 'paragraph',
        text: 'Speculative investor anticipation of future earnings often reflects in soaring Price/Earnings ratios, evident in examples like AMD’s P/E ratio exceeding $1000 per share.',
      },
      {
        type: 'paragraph',
        text: [
          'Notable Performances in Growth Stocks (',
          { text: 'source', href: 'https://get.ycharts.com/resources/blog/value-vs-growth-stocks-funds-etfs-investing/' },
          '):',
        ],
      },
      {
        type: 'table',
        caption: 'Notable performances in growth stocks',
        columns: [
          { label: 'Ticker' },
          { label: 'Name' },
          { label: '1 Year Return', numeric: true },
          { label: 'Revenue Growth', numeric: true },
        ],
        rows: [
          ['VRT', 'Vertiv Holdings Co', '215.20%', '13.87%'],
          ['META', 'Meta Platforms Inc', '177.10%', '−1.12%'],
          ['NVDA', 'NVIDIA Corp', '176.40%', '0.22%'],
          ['MDB', 'MongoDB Inc', '172.30%', '46.95%'],
          ['PLTR', 'Palantir Technologies Inc', '167.30%', '23.61%'],
          ['APP', 'AppLovin Corp', '160.00%', '0.86%'],
          ['DKNG', 'DraftKings Inc', '149.50%', '72.87%'],
          ['SPOT', 'Spotify Technology SA', '133.10%', '8.11%'],
          ['CRWD', 'CrowdStrike Holdings Inc', '101.40%', '54.40%'],
          ['SPLK', 'Splunk Inc', '95.10%', '36.66%'],
        ],
      },
      { type: 'heading', level: 2, text: 'Dividend stock' },
      {
        type: 'paragraph',
        text: 'In stark contrast, dividend stocks typically represent well-established entities with robust fundamentals. These businesses, usually conservative in reinvesting profits, exhibit modest growth while distributing earnings to shareholders through dividends. Predominantly found in financial services, telecommunications infrastructure, or Real Estate Investment Trusts (REITs), these stocks are revered for stability.',
      },
      {
        type: 'paragraph',
        text: 'However, dividend stocks aren’t devoid of risks, nor do they guarantee dividends. For instance, REITs might face losses due to tenant defaults, while service-oriented firms could face obsolescence with emerging disruptive technologies.',
      },
      {
        type: 'paragraph',
        text: [
          'Furthermore, the impact of dividends on stock valuation remains a nuanced consideration, as dividend payouts are ',
          {
            text: 'discounted from the stock price',
            href: 'https://www.investopedia.com/articles/investing/091015/how-dividends-affect-stock-prices.asp#:~:text=After%20the%20declaration%20of%20a,stock%20price%20is%20reduced%20accordingly',
          },
          '. Many dividend stocks exhibit resilience, promoting long-term holding or ',
          { text: 'dividend capturing strategies', href: 'https://www.investopedia.com/articles/stocks/11/dividend-capture-strategy.asp' },
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'The resilience was proven during 2022 where the iShares Dividend ETFs showed great performance (',
          { text: 'source', href: 'https://www.ishares.com/us/insights/dividend-stocks-investors-etfs' },
          ').',
        ],
      },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/dividend-etf-2022-performance.webp',
        width: 799,
        height: 429,
        alt: 'Bar chart of total returns in 2022: the HDV dividend ETF gained 7.1%, S&P 500 dividend payers lost 7.6%, the S&P 500 lost 18.1% and S&P 500 non-dividend payers lost 21.1%.',
        caption: 'Total returns in 2022 with dividends reinvested. Source: iShares, using Morningstar data to 31 December 2022.',
      },
      {
        type: 'paragraph',
        text: 'It is also worth mentioning that dividend payouts compared to capital gains from selling stocks have beneficial treatment in some countries.',
      },
      { type: 'heading', level: 2, text: 'Concluding thoughts' },
      {
        type: 'paragraph',
        text: 'Comparing profit realization methods in growth and dividend stocks emphasizes their divergent nature:',
      },
      {
        type: 'list',
        items: [
          [{ strong: 'Growth Stocks' }, ': Profit is harvested by selling shares at higher prices, offering investors discretion in timing.'],
          [{ strong: 'Dividend Stocks' }, ': Profits are received through periodic payouts, with timing determined by the company.'],
        ],
      },
      { type: 'paragraph', text: 'The differing risk profiles of these stocks can be summarized as:' },
      {
        type: 'list',
        items: [
          [{ strong: 'Growth Stocks' }, ': Show high volatility but promise higher growth potential.'],
          [{ strong: 'Dividend Stocks' }, ': Offer reliability but often underperform in overall earning potential compared to growth stocks.'],
        ],
      },
    ],
  },
  {
    slug: 'the-short-index',
    title: 'The Short Index',
    date: '2023-12-12',
    tags: ['datasets', 'short'],
    excerpt: 'Shorting is regulated and the data is public. Here is what you can do with it.',
    drawing: 'interest',
    body: [
      {
        type: 'paragraph',
        text: 'Shorting is highly regulated and US stock exchanges are required to report to financial regulators any short positions by the end of day. This data is made available to the public by stock exchanges.',
      },
      {
        type: 'paragraph',
        text: [
          'Here is an excerpt from ',
          { text: 'Nasdaq publication', href: 'https://www.nasdaq.com/market-activity/quotes/short-interest' },
          ' for AMD:',
        ],
      },
      {
        type: 'table',
        caption: 'AMD short interest, September to November 2023. Dates are month first.',
        columns: [
          { label: 'Settlement Date' },
          { label: 'Short Interest', numeric: true },
          { label: 'Avg. Daily Share Volume', numeric: true },
          { label: 'Days To Cover', numeric: true },
        ],
        rows: [
          ['11/30/2023', '44,739,272', '39,425,935', '1.134768'],
          ['11/15/2023', '40,903,051', '65,193,369', '1'],
          ['10/31/2023', '31,511,742', '53,196,929', '1'],
          ['10/13/2023', '31,516,655', '52,228,206', '1'],
          ['09/29/2023', '28,964,119', '52,321,388', '1'],
          ['09/15/2023', '30,062,210', '52,021,594', '1'],
        ],
      },
      {
        type: 'paragraph',
        text: 'The data tells us how many short positions are open at a given date. Furthermore “Days to Cover” estimates how long it would take to close all those positions. This summary however does not say to how many short sellers those shorted shares belong.',
      },
      { type: 'heading', level: 2, text: 'How can we interpret this data?' },
      {
        type: 'paragraph',
        text: 'This data gives us an insight into the overall sentiment of a given stock. A stock with high short interest indicates that investors believe that the stock is overvalued.',
      },
      {
        type: 'paragraph',
        text: [
          'What it also indicates is how easy it will be for short sellers to buy back their stock given the usual trade volume. This is a particularly challenging aspect for investors with large positions since buying back stock will lead to an increase in the stock price. If the stock price is rising despite a high amount of short interest, then traders may experience the infamous ',
          { strong: 'short squeeze' },
          ' – a phenomenon where the price increase causes a chain reaction.',
        ],
      },
      { type: 'heading', level: 3, text: 'What is a short squeeze?' },
      {
        type: 'paragraph',
        text: 'A short squeeze is a scenario that occurs when a heavily shorted stock sees a rapid increase in its price, causing short sellers to rush to cover their positions to limit their losses. Here’s how it generally unfolds:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          [{ strong: 'High Short Interest' }, ': Initially, a stock becomes heavily shorted when many investors have taken short positions, betting that the stock’s price will decline.'],
          [{ strong: 'Price Increase' }, ': If, for any reason, the stock’s price starts to rise instead of falling, it can create pressure on short sellers.'],
          [{ strong: 'Forced to Cover' }, ': As the stock price climbs, short sellers face increasing losses. To limit their losses, they may be forced to buy back the shares they borrowed at higher prices.'],
          [{ strong: 'Increased Demand' }, ': When multiple short sellers start buying shares to cover their positions, it increases the demand for the stock.'],
          [{ strong: 'Feedback Loop' }, ': This increased buying pressure from short sellers trying to cover their positions can further drive up the stock price.'],
          [{ strong: 'Rapid Price Surge' }, ': As more short sellers scramble to cover their positions, the stock price can skyrocket rapidly, creating a cascade effect known as a short squeeze.'],
        ],
      },
      {
        type: 'paragraph',
        text: 'This scenario often leads to a dramatic and quick surge in the stock’s price, causing significant losses for short sellers who are caught in the squeeze. It can also attract more attention from other traders, leading to increased volatility and trading activity.',
      },
      {
        type: 'paragraph',
        text: 'Short squeezes can happen due to various reasons such as unexpected positive news about the company, a strong bullish sentiment from retail investors, or even coordinated efforts by retail traders on social media platforms to target heavily shorted stocks.',
      },
      { type: 'heading', level: 2, text: 'How can I use this information?' },
      {
        type: 'paragraph',
        text: 'Unfortunately, we cannot directly predict based on the high short interest alone whether the price will drop but it may suggest that a company is worth further analysis. It indicates that the stock experiences significant downward pressure but has also the potential of a rapid rise in price if a short squeeze occurs. Some traders use this to screen for trading opportunities.',
      },
    ],
  },
  {
    slug: 'shorting-natural-gas',
    title: 'Short Selling Natural Gas for 1 Year - Financial Suicide?',
    date: '2016-03-08',
    tags: ['natgas', 'short'],
    excerpt: 'A market that can swing 15% in a day, and what we have learned from shorting it.',
    drawing: 'seasons',
    body: [
      {
        type: 'figure',
        kind: 'photo',
        src: '/blog/gas-pipeline.webp',
        width: 1600,
        height: 1067,
        alt: 'Large pipes carried on a steel lattice bridge, seen from below against a pale sky.',
      },
      {
        type: 'paragraph',
        text: 'Natural Gas is one of the most temperamental stocks with occasional daily swings of 15%. Its price is affected by politics, weather forecasts, domestic and industrial demand. Many Traders consider leveraged trading of such volatile and unpredictable stock financial suicide. We’ve been shorting Natural Gas for about 8 months and this is what we’ve learned.',
      },
      { type: 'heading', level: 2, text: 'Natural gas demand is seasonal' },
      {
        type: 'paragraph',
        text: 'As Natural Gas demand is weather dependent, cold weather leads to an increase in demand. However Natural Gas is very versatile and is not only used for heating. Besides its uses for fueling cars and manufacturing of plastics, modern solutions also use Liquified Natural Gas for cooling.',
      },
      {
        type: 'paragraph',
        text: [
          { text: 'The EIA reports', href: 'https://www.eia.gov/' },
          ' proved to be a great resource to keep track of the ',
          { text: 'weekly consumption', href: 'https://ir.eia.gov/ngs/ngs.html' },
          ' of Natural Gas.',
        ],
      },
      { type: 'heading', level: 2, text: 'Natural gas supply is seasonal' },
      {
        type: 'paragraph',
        text: [
          'Natural Gas has a complex supply chain in which many things can go wrong. A significant portion of natural gas is sourced in the Gulf of Mexico – a zone that is haunted by seasonal hurricanes that ',
          {
            text: 'regularly wreak havoc',
            href: 'https://www.naturalgasintel.com/weekly-natural-gas-prices-surge-as-hurricane-delta-wreaks-havoc-on-supply/',
          },
          '.',
        ],
      },
      { type: 'paragraph', text: 'The EIA offers a real-time view of what’s going on in the Gulf of Mexico:' },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/gulf-of-mexico-map.webp',
        width: 659,
        height: 776,
        alt: 'Map of energy infrastructure around the Gulf of Mexico. Pipelines and power plants crowd Texas and Louisiana, and offshore platforms cluster along the coast south of New Orleans.',
        caption: [
          'Energy infrastructure with real-time storm information. Source: ',
          { text: 'EIA, Gulf of Mexico', href: 'https://www.eia.gov/special/gulf_of_mexico/' },
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'There are many services that offer ',
          { text: 'tailored weather forecasts', href: 'https://www.natgasweather.com/' },
          ' that help in making informed decisions.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Before you think you can just buy NatGas in a low-demand season and sell in high demand season please read on.',
      },
      { type: 'heading', level: 2, text: 'But what are we trading if we buy $NatGas (on eToro)?' },
      {
        type: 'paragraph',
        text: 'Natural Gas is usually traded in form of expiring contracts. Those contracts are traded many months in advance. This allows consumers of Natural Gas to buy natural gas in advance and secure a predictable price for Natural Gas. Needless to say those contracts change hands very often as traders speculate on the price development ahead of time.',
      },
      {
        type: 'paragraph',
        text: [
          'For instance you can buy and sell contracts for a delivery for December next year. On platforms like eToro you usually trade the contract of next month called the ',
          { strong: 'current contract' },
          '. As we are not interested in the delivery the broker usually rolls you over to the contract of the following month – the ',
          { strong: 'next contract' },
          '. As the price of those contracts is usually different you’ll either receive a refund or pay an additional fee to account for the difference.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'eToro moves you over from the ',
          { strong: 'current' },
          ' to ',
          { strong: 'next' },
          ' gradually and ',
          {
            text: 'refunds or charges',
            href: 'https://www.etoro.com/customer-service/help/1182254312/how-are-the-rollover-fees-on-oil-and-natural-gas-calculated/',
          },
          ' a fee on a daily basis. This results in the $NatGas price being a blend of the ',
          { strong: 'current' },
          ' and the ',
          { strong: 'next' },
          ' contract.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          { text: 'Henry Hub', href: 'https://www.cmegroup.com/trading/energy/natural-gas/natural-gas_quotes_globex.html' },
          ' allows you to monitor how each of the individual contracts change in real-time.',
        ],
      },
      { type: 'heading', level: 2, text: 'Making profit by buying off-season and selling on peak season?' },
      {
        type: 'paragraph',
        text: 'Unfortunately, it’s not that easy. Although buying off-season – when contracts are cheap – and selling in peak-season will allow you to sell in profit, you’ll most likely accumulate more fees than you made in the trade.',
      },
      { type: 'paragraph', text: 'This brings us to square one:' },
      {
        type: 'quote',
        text: 'We can only make a profitable trade if we take advantage of the price movements of individual contracts.',
      },
      { type: 'heading', level: 2, text: 'Developments during the pandemic' },
      {
        type: 'paragraph',
        text: 'Next let’s recap what happened in 2020 and which events had a major impact on Natural Gas.',
      },
      { type: 'heading', level: 3, text: 'Lockdowns lead to reduced demand' },
      {
        type: 'paragraph',
        text: 'The pandemic has not only taken a toll on us but also reduced the overall demand during lockdowns in winter season. This was reflected in the weekly EIA reports which showed repeatedly low demand and drawdown of the Natural Gas reserves of the 48 US States (Lower48).',
      },
      {
        type: 'figure',
        kind: 'chart',
        src: '/blog/lower-48-gas-storage.webp',
        width: 990,
        height: 368,
        alt: 'Line chart of natural gas in underground storage in the lower 48 US states, 2010 to early 2021. It rises to between about 3,200 and 4,000 billion cubic feet each autumn and falls to between about 800 and 2,500 each spring, with the lowest point in 2014.',
        caption: [
          'Working gas in underground storage, lower 48 states, in billion cubic feet. Source: ',
          { text: 'EIA', href: 'https://www.eia.gov/dnav/ng/hist/nw2_epg0_swo_r48_bcfw.htm' },
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: 'This graph shows the natural gas reserves of the Lower48 over time. The reserves however didn’t correlate strongly with the price of natural gas contracts as hurricanes temporarily disrupted the offshore production sites in the Gulf of Mexico area.',
      },
      {
        type: 'paragraph',
        text: [
          'The most severe disruption was caused by hurricane Delta, which caused ',
          {
            text: '92% of sites not to be operational',
            href: 'https://www.spglobal.com/platts/en/market-insights/latest-news/electric-power/101020-nearly-92-of-us-gulf-of-mexico-oil-output-still-shut-in-after-hurricane-deltas-landfall',
          },
          ' for several days.',
        ],
      },
      {
        type: 'paragraph',
        text: 'However the Gulf of Mexico accounts for less than 10% of US production of Natural Gas and those events did not cause a shortage of Natural Gas.',
      },
    ],
  },
]
