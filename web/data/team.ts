export type Person = {
  name: string
  role: string
  bio: string
  photo: { src: string; width: number; height: number }
  links: { label: string; href: string }[]
}

export const team: Person[] = [
  {
    name: 'Abhishek Gupta',
    role: 'Investment Manager & Technologist',
    bio: 'Abhishek is a serial entrepreneur and expert in cloud infrastructure solutions. He has several years of investment experience and has been a technology consultant for companies in retail and the real estate business.',
    // The only copy we have is 200 pixels square, so portraits are never shown larger than that.
    photo: { src: '/team/abhishek-gupta.jpg', width: 200, height: 200 },
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek2411/' }],
  },
  {
    name: 'Gaetano Checinski',
    role: 'Mathematician & Solution Architect',
    bio: 'Gaetano is a software engineer and entrepreneur with experience in optimization, machine learning and data processing. He’s been a researcher and technology consultant in computer aided design, startups and finance.',
    photo: { src: '/team/gaetano-checinski.webp', width: 480, height: 480 },
    links: [
      { label: 'GitHub', href: 'https://www.github.com/nikhedonia' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gaetano-checinski' },
      { label: 'Twitter', href: 'https://twitter.com/tanochecinski' },
    ],
  },
]
