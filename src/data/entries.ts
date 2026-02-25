/** Background when no backgroundImage: pick one for subtle per-entry differentiation */
export type BackgroundVariant =
  | 'jersey-mesh'
  | 'hardwood-floor'
  | 'court-lines'
  | 'dark-gradient'
  | 'spotlight'

export type Entry = {
  id: string
  date: string
  title: string
  description: string
  backgroundImage?: string
  /** Used when backgroundImage is not set; defaults to 'hardwood-floor' */
  backgroundVariant?: BackgroundVariant
  media?: { url: string; type: 'video' | 'gif' }
}

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80'

export const entries: Entry[] = [
  {
    id: 'we-talkin-bout-practice',
    date: 'May 7, 2002',
    title: 'We Talkin Bout Practice?',
    description: 'Placeholder',
    backgroundVariant: 'hardwood-floor',
    media: { url: 'https://www.youtube.com/embed/HoH_5lerCM8', type: 'video' },
  },
  {
    id: 'nick-young-premature-celebration',
    date: 'March 28, 2014',
    title: "Nick Young's premature 3 point celebration",
    description:
      'Nick Young shot a three, assumed it was going in, and turned to celebrate—only for the ball to rim out. The moment became an instant meme and a perfect example of counting your buckets before they drop.',
    backgroundImage: PLACEHOLDER_IMAGE,
    media: { url: 'https://media1.tenor.com/m/oYtXW6jOYgQAAAAC/nick-young-nba.gif', type: 'gif' },
  },
  {
    id: 'jr-smith-finals-brain-freeze',
    date: 'May 31, 2018',
    title: "JR Smith's Finals Brain Freeze",
    description:
      "After grabbing an offensive rebound in a tied Game 1 of the NBA Finals, JR Smith dribbled out the clock because he thought the Cavaliers were winning. LeBron's subsequent 'hands out' reaction is the defining image of this era.",
    backgroundVariant: 'court-lines',
    media: { url: 'https://media1.tenor.com/m/gSAKpByMUd4AAAAC/why-lebron.gif', type: 'gif' },
  },
  {
    id: 'lance-stephenson-ear-blow',
    date: 'May 28, 2014',
    title: "Lance Stephenson's Ear Blow",
    description:
      "During the Eastern Conference Finals, Lance Stephenson leaned over and gently blew air into LeBron James' ear. LeBron's stoic, bemused reaction only made it weirder.",
    backgroundVariant: 'jersey-mesh',
    media: { url: 'https://media1.tenor.com/m/yiTneHpknuMAAAAd/ball-bball.gif', type: 'gif' },
  },
  {
    id: 'metta-world-peace-elbow',
    date: 'April 22, 2012',
    title: 'Metta World Peace elbows James Harden',
    description:
      'Metta World Peace (formerly Ron Artest) celebrated a dunk by viciously elbowing James Harden in the head. The incident shocked the league and became one of the most infamous moments in playoff history.',
    backgroundVariant: 'dark-gradient',
    media: { url: 'https://media1.tenor.com/m/BVtWHxfbDP4AAAAd/elbow-foul.gif', type: 'gif' },
  },
  {
    id: 'curry-slippage',
    date: 'March 12, 2017',
    title: 'The Curry Slippage',
    description:
      "Stephen Curry, the greatest shooter ever, once had a wide-open breakaway dunk, slipped on a wet spot, fell, got up, tried to shoot a corner three, and airballed it. Even the best have their moments.",
    backgroundVariant: 'hardwood-floor',
    media: { url: 'https://tenor.com/view/stephen-curry-golden-state-warriors-basketball-slip-gif-15825240.gif', type: 'gif' },
  },
  {
    id: 'fergie-national-anthem',
    date: 'February 18, 2018',
    title: "Fergie's National Anthem",
    description:
      "A jazzy, 'sultry' rendition of the anthem at the All-Star Game that left players like Steph Curry visibly struggling to hold back laughter. The performance went viral for all the wrong reasons.",
    backgroundVariant: 'spotlight',
    media: { url: 'https://www.youtube.com/embed/CMA2iF6RuXk', type: 'video' },
  },
]
