// Built-in content. Used when Sanity isn't connected yet, and for any field
// an editor has left empty. `npm run seed` copies this into Sanity so the
// editor starts from the current text instead of a blank page.

let key = 0;
const k = () => `fb${(key++).toString(36)}`;

/** Turn plain paragraphs into Sanity rich text blocks. */
export function blocks(...paragraphs) {
  return paragraphs.map((text) => ({
    _type: 'block',
    _key: k(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: k(), text, marks: [] }],
  }));
}

export const fallbackSettings = {
  serviceTimes: [
    { _key: 'ss', name: 'Sunday School', day: 'Sunday', time: '9:00 AM' },
    {
      _key: 'mw',
      name: 'Morning Worship',
      day: 'Sunday',
      time: '10:00 AM',
      note: 'Communion every 1st Sunday',
    },
    { _key: 'bs', name: 'Bible Study', day: 'Thursday', time: '6:00 – 7:00 PM' },
  ],
  address: '21900 Sen. Claude Pepper Dr.\nCamp Hill, AL 36850',
  phone: '',
  email: '',
  officeHours: 'Tuesdays, 10:00 AM – 12:00 PM',
  facebookUrl: '',
  youtubeUrl: '',
  livestreamUrl: '',
  givingUrl: '',
  givingNote: '',
  announcement: { enabled: false },
};

export const fallbackHome = {
  heroHeading: 'A People Who Love the Lord',
  heroSubheading:
    'Worshiping together in Camp Hill, Alabama since 1893. Whoever you are, you are welcome here.',
  heroImage: null,
  welcomeHeading: 'Welcome to Mt. Lovely',
  welcomeBody: blocks(
    'For more than 130 years, Mt. Lovely Missionary Baptist Church has been a place where families gather to worship, grow in the Word, and serve our community.',
    "Whether you're looking for a church home or just visiting, we'd love to meet you. Come as you are. You'll be greeted with a warm smile and a seat saved for you.",
  ),
  welcomeImage: null,
};

export const fallbackAbout = {
  historyHeading: 'Rooted in Faith Since 1893',
  history: blocks(
    'About the year of 1893, the spirit of God led together a group of men and women under a bush arbor in Camp Hill, Alabama. They named the house of worship Liberty Hill Baptist Church. It wasn’t long after that they had saved enough money to purchase a small frame building from the Universalist Church. This church building stood on a half acre plot and was called Mt. Canaan. The Lord smiled on the congregation and their efforts. Several pastors added to the building of the kingdom through doctrinal preaching, organizational skills and record keeping.',
    'During the early 1930’s, the church name was changed to its present name, the Mount Lovely Baptist Church. In 1937, the church house burned and services were held in a nearby school building. The rebuilding occurred over the next few years with a brick structure resulting. An additional acre of land was purchased. Each decade produced significant progress under the leadership of various pastors. During the 1970’s, 80’s and 90’s, many church accomplishments were realized. In 1995, under the leadership of the church’s eighteenth pastor, Rev. Bernard Harris, the church began to hold worship services each Sunday.',
  ),
  historyImage: null,
  pastorName: 'Rev. Dr. Bernard Harris',
  pastorTitle: 'Senior Pastor',
  pastorPhoto: null,
  pastorLetter: blocks(
    'The Lord is gracious and He continues to smile on our church family. As we grow both numerically and spiritually, we count it a blessing from God. At our church, there is a genuineness and love for God and His people. Perhaps, this is how our name arrived, the Mount Lovely Missionary Baptist Church. On a personal note, I consider myself the most fortunate pastor of any church family to have this blessed opportunity to serve at Mt. Lovely and the surrounding communities.',
    'It is my conviction that our church family deserves the very best we can offer. I gladly extend other men of God preaching engagements. I believe the worship experience is a sacred experience and therefore should promote God and the preaching of the gospel. All activities and meetings at our church shall have a spiritual component and lay a foundation for spiritual growth. Christian education is important and our spiritual leaders and teachers shall encourage inclusion and participation of all members. Whereas, I am a supporter of creativity and innovation of various approaches in the spread of the gospel, I maintain that the presentation should be based on the WORD of God.',
    'It always warms my heart to welcome visitors here at Mt. Lovely. We extend you future invitations to share and become more involved with our church. If you are without a church home and would like to talk with me personally, please call me on my cell (205) 587-6871 or visit the church office on Tuesdays 10am–12pm.',
  ),
  pastorSignoff: 'Yours in Christ,',
  missionIntro: blocks(
    'We are proud to serve as one of the lead churches in the Ebenezer District Association. We will support our Association with finances and personal participation. Each member of our church understands God’s expectation of their personal commitment to tithe, talents and time in relationship to the operation of the church. The mission of Mt. Lovely Baptist Church is multidimensional:',
  ),
  missionPoints: [
    { _key: 'm1', title: 'Preaching the Gospel', description: 'Preaching the gospel which leads the lost individual to salvation is our primary goal.' },
    { _key: 'm2', title: 'Ministry of Music', description: 'Providing a ministry of music whereby the gospel can be shared through song.' },
    { _key: 'm3', title: 'Christian Education', description: 'A well-organized church school, the auxiliaries of the church, and workshops and seminars.' },
    { _key: 'm4', title: 'Youth Department', description: 'A strong youth department with youth leadership development and educational and entertaining travel.' },
    { _key: 'm5', title: 'Care & Visitation', description: 'Visiting the sick, the shut-in and others through our Pastor/Deacon Ministry and Missionary Society.' },
    { _key: 'm6', title: 'Ordinances of the Church', description: 'Observance of the Lord’s Supper and baptism by immersion.' },
    { _key: 'm7', title: 'Christian Counseling', description: 'Personal and marital counseling grounded in the Word of God.' },
  ],
};

export const fallbackEvents = [
  {
    _id: 'fb-pastor-anniversary-2024',
    title: 'Pastor’s Anniversary',
    slug: 'pastors-anniversary-2024',
    start: '2024-05-19T14:00:00-05:00',
    speakers: ['Rev. Melvin Owens'],
    summary: 'Celebrating the ministry of our Senior Pastor.',
  },
  {
    _id: 'fb-church-anniversary-2024',
    title: 'Church Anniversary',
    slug: 'church-anniversary-2024',
    start: '2024-08-04T14:00:00-05:00',
    speakers: ['Rev. Gary Dixon'],
    summary: 'Giving thanks for another year of God’s faithfulness to Mt. Lovely.',
  },
  {
    _id: 'fb-revival-2024',
    title: 'Revival',
    slug: 'revival-2024',
    start: '2024-08-05T18:30:00-05:00',
    end: '2024-08-07T20:00:00-05:00',
    speakers: [
      'Aug 5 – Rev. Edward Milner',
      'Aug 6 – Rev. Tyrone Edwards',
      'Aug 7 – Rev. Otis Tyner',
    ],
    summary: 'Three nights of preaching, praise and renewal.',
  },
];

export const fallbackSermons = [];
