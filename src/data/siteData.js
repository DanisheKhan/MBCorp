export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'brothers', label: 'The Brothers' },
  { id: 'music', label: 'Music' },
  { id: 'awards', label: 'Awards' },
  { id: 'universe', label: 'Universe' },
];

export const MARQUEE_SONGS = [
  'CHITTIYAAN KALAIYAAN',
  'CHAM CHAM',
  'MAIN TERA BOYFRIEND',
  'BABY DOLL',
  'HANGOVER',
  'DIL GALTI KAR BAITHA HAI',
];

export const HOME_STATS = [
  { value: '3.95M+', numericValue: 3.95, decimals: 2, suffix: 'M+', label: 'YouTube subs', accentColor: '#ff1e8a' },
  { value: '2.4M+', numericValue: 2.4, decimals: 1, suffix: 'M+', label: 'Instagram', accentColor: '#a855f7' },
  { value: '780K+', numericValue: 780, decimals: 0, suffix: 'K+', label: 'Facebook likes', accentColor: '#22d3ee' },
  { value: '15+', numericValue: 15, decimals: 0, suffix: '+', label: 'Major awards', accentColor: '#4ade80' },
  { value: '60+', numericValue: 60, decimals: 0, suffix: '+', label: 'Film compositions', accentColor: '#facc15' },
];

export const ONE_BILLION_CLUB = [
  {
    id: 'chittiyaan',
    title: 'CHITTIYAAN KALAIYAAN',
    meta: 'ROY · 2015',
    views: '1B+',
    gradient: 'from-[#a3e635] via-[#4ade80] to-[#22d3ee]',
    accentColor: '#4ade80',
    trackId: 'chittiyaan-kalaiyaan',
  },
  {
    id: 'cham-cham',
    title: 'CHAM CHAM',
    meta: 'BAAGHI · 2016',
    views: '1.3B+',
    gradient: 'from-[#bef264] via-[#84cc16] to-[#4ade80]',
    accentColor: '#bef264',
    trackId: 'cham-cham',
  },
  {
    id: 'main-tera-boyfriend',
    title: 'MAIN TERA BOYFRIEND',
    meta: 'RAABTA · 2017',
    views: '740M+',
    gradient: 'from-[#4ade80] via-[#22d3ee] to-[#38bdf8]',
    accentColor: '#22d3ee',
    trackId: 'main-tera-boyfriend',
  },
];

export const EXPLORE_CARDS = [
  {
    id: 'brothers',
    title: 'THE BROTHERS',
    subtitle: 'Manmeet & Harmeet',
    accentColor: '#ff1e8a',
    glow: 'hover:border-[#ff1e8a]/70 hover:shadow-[0_0_32px_rgba(255,30,138,0.28)]',
    accent: 'group-hover:text-[#ff4da6]',
  },
  {
    id: 'music',
    title: 'MUSIC',
    subtitle: 'Tap a vinyl, hear the hit',
    accentColor: '#22d3ee',
    glow: 'hover:border-[#22d3ee]/70 hover:shadow-[0_0_32px_rgba(34,211,238,0.25)]',
    accent: 'group-hover:text-[#22d3ee]',
  },
  {
    id: 'awards',
    title: 'AWARDS',
    subtitle: '15+ major wins',
    accentColor: '#facc15',
    glow: 'hover:border-[#facc15]/70 hover:shadow-[0_0_32px_rgba(250,204,21,0.25)]',
    accent: 'group-hover:text-[#facc15]',
  },
  {
    id: 'universe',
    title: 'UNIVERSE',
    subtitle: 'MB Corp & ventures',
    accentColor: '#a855f7',
    glow: 'hover:border-[#a855f7]/75 hover:shadow-[0_0_32px_rgba(168,85,247,0.3)]',
    accent: 'group-hover:text-[#c084fc]',
  },
];

export const BROTHERS_PROFILES = [
  {
    id: 'manmeet',
    name: 'MANMEET SINGH',
    role: 'Lead vocalist & music director',
    image: '/manmeedsing.jpg',
    bio: 'A visionary force in Indian music, known for his dynamic vocal range and meticulous production skills. He has shaped the sound of numerous chart-toppers and Bollywood classics.',
    borderHover: 'hover:border-[#ff1e8a]/50 hover:shadow-[0_0_40px_rgba(255,30,138,0.18)]',
  },
  {
    id: 'harmeet',
    name: 'HARMEET SINGH',
    role: 'Co-founder & creative director',
    image: '/harmeetsing.jpg',
    bio: 'Co-founder and creative director, bringing a unique blend of modern pop sensibilities and traditional Indian melodies to every project he undertakes.',
    borderHover: 'hover:border-[#a855f7]/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.18)]',
  },
];

export const LEGACY_CARDS = [
  {
    title: 'LEGACY',
    description:
      'Blending timeless melodies with modern production, their journey runs from the vibrant streets of India to the global stage.',
  },
  {
    title: 'RECOGNITION',
    description:
      'Over 15 major awards, including Filmfare and IIFA honours, built on excellence and a relentless pursuit of sound.',
  },
];

export const SAFARNAMA_MILESTONES = [
  {
    year: '2010',
    detail: 'Debut: Isi Life Mein.',
    dotColor: 'text-[#facc15]',
  },
  {
    year: '2014',
    detail: 'Baby Doll, Hangover, Party To Banti Hai.',
    dotColor: 'text-[#ff1e8a]',
  },
  {
    year: '2015–16',
    detail: 'Chittiyaan Kalaiyaan (Roy), Cham Cham (Baaghi).',
    dotColor: 'text-[#22d3ee]',
  },
  {
    year: 'Today',
    detail: '60+ films, independent hits, and the MB Corp universe.',
    dotColor: 'text-[#a855f7]',
  },
];

export const CRATE_CATEGORIES = [
  'Top Hits',
  'Party & Dance',
  'Item Numbers',
  'Indie',
  'Sequels & Remixes',
];

const youtubeSearchUrl = (query) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

export const CRATE_TRACKS = {
  'Top Hits': [
    {
      id: 'chittiyaan-kalaiyaan',
      title: 'CHITTIYAAN KALAIYAAN',
      displayTitle: 'Chittiyaan Kalaiyaan',
      subtitle: 'Roy · 2015',
      metric: '1B+',
      letter: 'C',
      color: '#ff1e8a',
      glow: 'rgba(255, 30, 138, 0.55)',
      youtubeUrl: youtubeSearchUrl('Chittiyaan Kalaiyaan Meet Bros'),
    },
    {
      id: 'cham-cham',
      title: 'CHAM CHAM',
      displayTitle: 'Cham Cham',
      subtitle: 'Baaghi · 2016',
      metric: '1.3B+',
      letter: 'C',
      color: '#facc15',
      glow: 'rgba(250, 204, 21, 0.55)',
      youtubeUrl: youtubeSearchUrl('Cham Cham Meet Bros Baaghi'),
    },
    {
      id: 'main-tera-boyfriend',
      title: 'MAIN TERA BOYFRIEND',
      displayTitle: 'Main Tera Boyfriend',
      subtitle: 'Raabta · 2017',
      metric: '740M+',
      letter: 'M',
      color: '#bef264',
      glow: 'rgba(190, 242, 100, 0.58)',
      youtubeUrl: youtubeSearchUrl('Main Tera Boyfriend Meet Bros'),
    },
    {
      id: 'baby-doll',
      title: 'BABY DOLL',
      displayTitle: 'Baby Doll',
      subtitle: 'Ragini MMS 2 · 2014',
      metric: '500M+',
      letter: 'B',
      color: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.55)',
      youtubeUrl: youtubeSearchUrl('Baby Doll Meet Bros'),
    },
    {
      id: 'hangover',
      title: 'HANGOVER',
      displayTitle: 'Hangover',
      subtitle: 'Kick · 2014',
      metric: '320M+',
      letter: 'H',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.55)',
      youtubeUrl: youtubeSearchUrl('Hangover Meet Bros Kick'),
    },
  ],
  'Party & Dance': [
    {
      id: 'party-to-banti-hai',
      title: 'PARTY TO BANTI HAI',
      displayTitle: 'Party To Banti Hai',
      subtitle: 'Bhoothnath Returns · 2014',
      metric: '180M+',
      letter: 'P',
      color: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.55)',
      youtubeUrl: youtubeSearchUrl('Party To Banti Hai Meet Bros'),
    },
    {
      id: 'high-heels',
      title: 'HIGH HEELS TE NACHCHE',
      displayTitle: 'High Heels Te Nachche',
      subtitle: 'Ki & Ka · 2016',
      metric: '420M+',
      letter: 'H',
      color: '#ff1e8a',
      glow: 'rgba(255, 30, 138, 0.55)',
      youtubeUrl: youtubeSearchUrl('High Heels Te Nachche Meet Bros'),
    },
    {
      id: 'nachan-farrate',
      title: 'NACHAN FARRATE',
      displayTitle: 'Nachan Farrate',
      subtitle: 'All Is Well · 2015',
      metric: '150M+',
      letter: 'N',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.55)',
      youtubeUrl: youtubeSearchUrl('Nachan Farrate Meet Bros'),
    },
    {
      id: 'gal-ban-gayi',
      title: 'GAL BAN GAYI',
      displayTitle: 'Gal Ban Gayi',
      subtitle: 'Single · 2016',
      metric: '260M+',
      letter: 'G',
      color: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.55)',
      youtubeUrl: youtubeSearchUrl('Gal Ban Gayi Meet Bros'),
    },
    {
      id: 'tu-meri',
      title: 'CHITTIYAAN CLUB MIX',
      displayTitle: 'Chittiyaan Club Mix',
      subtitle: 'Roy · Dance Edit',
      metric: '95M+',
      letter: 'C',
      color: '#bef264',
      glow: 'rgba(190, 242, 100, 0.55)',
      youtubeUrl: youtubeSearchUrl('Chittiyaan Kalaiyaan Remix Meet Bros'),
    },
  ],
  'Item Numbers': [
    {
      id: 'pink-lips',
      title: 'PINK LIPS',
      displayTitle: 'Pink Lips',
      subtitle: 'Hate Story 2 · 2014',
      metric: '290M+',
      letter: 'P',
      color: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.55)',
      youtubeUrl: youtubeSearchUrl('Pink Lips Meet Bros'),
    },
    {
      id: 'lovely',
      title: 'LOVELY',
      displayTitle: 'Lovely',
      subtitle: 'Happy New Year · 2014',
      metric: '310M+',
      letter: 'L',
      color: '#facc15',
      glow: 'rgba(250, 204, 21, 0.55)',
      youtubeUrl: youtubeSearchUrl('Lovely Meet Bros Kanika Kapoor'),
    },
    {
      id: 'o-janiya',
      title: 'O JANIYA',
      displayTitle: 'O Janiya',
      subtitle: 'Force 2 · 2016',
      metric: '120M+',
      letter: 'O',
      color: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.55)',
      youtubeUrl: youtubeSearchUrl('O Janiya Force 2 Meet Bros'),
    },
    {
      id: 'jawani-le-doobi',
      title: 'JAWANI LE DOOBI',
      displayTitle: 'Jawani Le Doobi',
      subtitle: 'Kyaa Kool Hain Hum 3 · 2016',
      metric: '90M+',
      letter: 'J',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.55)',
      youtubeUrl: youtubeSearchUrl('Jawani Le Doobi Meet Bros'),
    },
    {
      id: 'glamorous-ankhiyaan',
      title: 'GLAMOROUS ANKHIYAAN',
      displayTitle: 'Glamorous Ankhiyaan',
      subtitle: 'Ek Paheli Leela · 2015',
      metric: '140M+',
      letter: 'G',
      color: '#34d399',
      glow: 'rgba(52, 211, 153, 0.55)',
      youtubeUrl: youtubeSearchUrl('Glamorous Ankhiyaan Meet Bros'),
    },
  ],
  Indie: [
    {
      id: 'dil-galti-kar-baitha-hai',
      title: 'DIL GALTI KAR BAITHA HAI',
      displayTitle: 'Dil Galti Kar Baitha Hai',
      subtitle: 'Single · 2021',
      metric: '700M+',
      letter: 'D',
      color: '#ff1e8a',
      glow: 'rgba(255, 30, 138, 0.55)',
      youtubeUrl: youtubeSearchUrl('Dil Galti Kar Baitha Hai Meet Bros Jubin'),
    },
    {
      id: 'bewafa-tera-masoom-chehra',
      title: 'BEWAFA TERA MASOOM CHEHRA',
      displayTitle: 'Bewafa Tera Masoom Chehra',
      subtitle: 'Single · 2020',
      metric: '380M+',
      letter: 'B',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.55)',
      youtubeUrl: youtubeSearchUrl('Bewafa Tera Masoom Chehra Meet Bros'),
    },
    {
      id: 'yaariyan-indie',
      title: 'YAARIYAAN',
      displayTitle: 'Yaariyaan',
      subtitle: 'MB Indie · 2021',
      metric: '110M+',
      letter: 'Y',
      color: '#bef264',
      glow: 'rgba(190, 242, 100, 0.55)',
      youtubeUrl: youtubeSearchUrl('Yaariyaan Meet Bros'),
    },
    {
      id: 'chann-sitare',
      title: 'CHANN SITARE',
      displayTitle: 'Chann Sitare',
      subtitle: 'MB Studio · 2022',
      metric: '85M+',
      letter: 'C',
      color: '#facc15',
      glow: 'rgba(250, 204, 21, 0.55)',
      youtubeUrl: youtubeSearchUrl('Chann Sitare Meet Bros'),
    },
    {
      id: 'kisi-ka-bhai',
      title: 'TERA HOKE NACHUN',
      displayTitle: 'Tera Hoke Nachun',
      subtitle: 'Single · 2019',
      metric: '65M+',
      letter: 'T',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.55)',
      youtubeUrl: youtubeSearchUrl('Meet Bros Indie Hits'),
    },
  ],
  'Sequels & Remixes': [
    {
      id: 'chamma-chamma',
      title: 'CHAMMA CHAMMA',
      displayTitle: 'Chamma Chamma',
      subtitle: 'Fraud Saiyaan · 2018',
      metric: '340M+',
      letter: 'C',
      color: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.55)',
      youtubeUrl: youtubeSearchUrl('Chamma Chamma Meet Bros'),
    },
    {
      id: 'munna-badnaam',
      title: 'MUNNA BADNAAM HUA',
      displayTitle: 'Munna Badnaam Hua',
      subtitle: 'Dabangg 3 · 2019',
      metric: '250M+',
      letter: 'M',
      color: '#ff1e8a',
      glow: 'rgba(255, 30, 138, 0.55)',
      youtubeUrl: youtubeSearchUrl('Munna Badnaam Hua'),
    },
    {
      id: 'baby-doll-electro',
      title: 'BABY DOLL (ELECTRO)',
      displayTitle: 'Baby Doll (Electro)',
      subtitle: 'Club Rework',
      metric: '80M+',
      letter: 'B',
      color: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.55)',
      youtubeUrl: youtubeSearchUrl('Baby Doll Remix Meet Bros'),
    },
    {
      id: 'main-tera-boyfriend-club',
      title: 'BOYFRIEND (AFTERHOURS)',
      displayTitle: 'Main Tera Boyfriend (Club)',
      subtitle: 'Raabta · Club Edit',
      metric: '120M+',
      letter: 'M',
      color: '#bef264',
      glow: 'rgba(190, 242, 100, 0.55)',
      youtubeUrl: youtubeSearchUrl('Main Tera Boyfriend Remix Meet Bros'),
    },
    {
      id: 'hangover-unplugged',
      title: 'HANGOVER (UNPLUGGED)',
      displayTitle: 'Hangover (Unplugged)',
      subtitle: 'Studio Session',
      metric: '60M+',
      letter: 'H',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.55)',
      youtubeUrl: youtubeSearchUrl('Hangover Unplugged Meet Bros'),
    },
  ],
};

export const AWARDS_LIST = [
  {
    id: 'toifa-2016',
    icon: 'trophy',
    yearOrOrg: '2016',
    title: 'BEST MUSIC ALBUM',
    subtitle: 'TOIFA Awards',
    tag: null,
  },
  {
    id: 'iifa-phalke',
    icon: 'trophy',
    yearOrOrg: '2016-18',
    title: 'BEST MUSIC DIRECTOR & LIVE PERFORMERS',
    subtitle: 'IIFA & Phalke Awards',
    tag: null,
  },
  {
    id: 'filmfare-roy',
    icon: 'star',
    yearOrOrg: 'Filmfare',
    title: 'ROY (2015)',
    subtitle: 'Honoured at Filmfare',
    tag: 'POPULAR CHOICE HONOUR',
  },
  {
    id: 'imdb-tally',
    icon: 'medal',
    yearOrOrg: 'IMDb',
    title: '7 WINS · 6 NOMS',
    subtitle: 'As listed on IMDb',
    tag: null,
  },
];

export const UNIVERSE_VENTURES = [
  {
    id: 'music-direction',
    number: 1,
    title: 'MUSIC DIRECTION',
    description:
      'The core craft: film scores, chartbusters and independent releases composed and produced by Manmeet & Harmeet.',
    accentColor: '#ff1e8a',
    borderClass: 'hover:border-[#ff1e8a]/80 hover:shadow-[0_0_32px_rgba(255,30,138,0.28)]',
    nodeGlow: 'shadow-[0_0_16px_rgba(255,30,138,0.65)] border-[#ff1e8a]/70 text-[#ff85c0]',
  },
  {
    id: 'artist-talent',
    number: 2,
    title: 'ARTIST TALENT MANAGEMENT',
    description:
      'A bridge to exceptional talent, connecting artists with opportunities across entertainment and media.',
    accentColor: '#60a5fa',
    borderClass: 'hover:border-[#60a5fa]/85 hover:shadow-[0_0_32px_rgba(96,165,250,0.28)]',
    nodeGlow: 'shadow-[0_0_16px_rgba(96,165,250,0.65)] border-[#60a5fa]/70 text-[#93c5fd]',
  },
  {
    id: 'mb-academy',
    number: 3,
    title: 'MB MUSIC ACADEMY',
    description:
      'Career-oriented music training that builds professional skills for the next generation.',
    accentColor: '#a855f7',
    borderClass: 'hover:border-[#a855f7]/80 hover:shadow-[0_0_32px_rgba(168,85,247,0.28)]',
    nodeGlow: 'shadow-[0_0_16px_rgba(168,85,247,0.65)] border-[#a855f7]/70 text-[#d8b4fe]',
  },
  {
    id: 'yantra-films',
    number: 4,
    title: 'YANTRA FILMS',
    description:
      'Film and animation production focused on storytelling and digital growth.',
    accentColor: '#f59e0b',
    borderClass: 'hover:border-[#f59e0b]/80 hover:shadow-[0_0_32px_rgba(245,158,11,0.28)]',
    nodeGlow: 'shadow-[0_0_16px_rgba(245,158,11,0.65)] border-[#f59e0b]/70 text-[#fcd34d]',
  },
  {
    id: 'live-101',
    number: 5,
    title: 'LIVE 101',
    description:
      'Artist booking platform with a database of 10,000+ artists, connecting talent with opportunities.',
    accentColor: '#22d3ee',
    borderClass: 'hover:border-[#22d3ee]/85 hover:shadow-[0_0_32px_rgba(34,211,238,0.28)]',
    nodeGlow: 'shadow-[0_0_16px_rgba(34,211,238,0.65)] border-[#22d3ee]/70 text-[#67e8f9]',
  },
];

export const SONIC_ORBIT_OUTER = [
  { label: 'Dhol Drops', color: '#ff1e8a' },
  { label: '808 Sub', color: '#22d3ee' },
  { label: 'Club Synth', color: '#a855f7' },
  { label: 'Playback', color: '#facc15' },
];

export const SONIC_ORBIT_INNER = [
  { label: 'Sufi Hook', color: '#bef264' },
  { label: 'Brass Riff', color: '#fb923c' },
  { label: 'Live DJ', color: '#38bdf8' },
];

export const LIVE_SETLIST_CUES = [
  {
    id: 'cue-1',
    slot: '01 · OPENER',
    title: 'Baby Doll',
    note: '126 BPM · Ragini MMS 2',
    trackId: 'baby-doll',
    color: '#22d3ee',
  },
  {
    id: 'cue-2',
    slot: '02 · PEAK DROP',
    title: 'Chittiyaan Kalaiyaan',
    note: '128 BPM · 1B+ Club Anthem',
    trackId: 'chittiyaan-kalaiyaan',
    color: '#ff1e8a',
  },
  {
    id: 'cue-3',
    slot: '03 · SINGALONG',
    title: 'Cham Cham',
    note: '118 BPM · 1.3B+ Monsoon Classic',
    trackId: 'cham-cham',
    color: '#bef264',
  },
  {
    id: 'cue-4',
    slot: '04 · ENCORE',
    title: 'Dil Galti Kar Baitha Hai',
    note: '98 BPM · 700M+ Indie Wave',
    trackId: 'dil-galti-kar-baitha-hai',
    color: '#a855f7',
  },
];

export const ICONIC_ERAS = [
  {
    id: 'era-2014',
    era: '2014',
    tag: 'CLUB EXPLOSION',
    title: 'PARTY ANTHEMS',
    leadTrack: 'Baby Doll · Hangover',
    trackId: 'baby-doll',
    accent: '#22d3ee',
    gradient: 'from-[#22d3ee]/20 via-[#0e0b1a] to-[#0b0915]',
    description:
      'Turned Bollywood dance floors upside down with infectious Punjabi hooks and glossy electro drops.',
    collaborators: [
      { id: 'kk', name: 'Kanika Kapoor', designation: 'Baby Doll · Ragini MMS 2', initials: 'KK', color: '#ff1e8a' },
      { id: 'sk', name: 'Salman Khan', designation: 'Hangover · Kick', initials: 'SK', color: '#22d3ee' },
      { id: 'ss', name: 'Shreya Ghoshal', designation: 'Hangover Vocals', initials: 'SG', color: '#a855f7' },
    ],
  },
  {
    id: 'era-2015',
    era: '2015–16',
    tag: '1B+ STREAMING ERA',
    title: 'BILLION CLUB',
    leadTrack: 'Chittiyaan Kalaiyaan · Cham Cham',
    trackId: 'chittiyaan-kalaiyaan',
    accent: '#ff1e8a',
    gradient: 'from-[#ff1e8a]/22 via-[#120b18] to-[#0b0915]',
    description:
      'Swept Filmfare, TOIFA and IIFA stages while crossing the billion-view barrier across global streaming.',
    collaborators: [
      { id: 'mt', name: 'Monali Thakur', designation: 'Cham Cham · Baaghi', initials: 'MT', color: '#bef264' },
      { id: 'kk2', name: 'Kanika Kapoor', designation: 'Chittiyaan Kalaiyaan · Roy', initials: 'KK', color: '#ff1e8a' },
      { id: 'yh', name: 'Yo Yo Honey Singh', designation: 'High Heels · Ki & Ka', initials: 'YH', color: '#facc15' },
    ],
  },
  {
    id: 'era-2018',
    era: '2017–19',
    tag: 'AFTERHOURS REWORKS',
    title: 'REMIX & SEQUEL WAVE',
    leadTrack: 'Main Tera Boyfriend · Chamma Chamma',
    trackId: 'main-tera-boyfriend',
    accent: '#bef264',
    gradient: 'from-[#bef264]/18 via-[#0e1214] to-[#0b0915]',
    description:
      'Reimagined iconic retro rhythms with festival-sized drops for blockbuster sequels and arena tours.',
    collaborators: [
      { id: 'as', name: 'Arijit Singh', designation: 'Main Tera Boyfriend · Raabta', initials: 'AS', color: '#bef264' },
      { id: 'nk', name: 'Neha Kakkar', designation: 'Chamma Chamma · Fraud Saiyaan', initials: 'NK', color: '#fb923c' },
      { id: 'bs', name: 'Badshah', designation: 'Munna Badnaam Hua · Dabangg 3', initials: 'BD', color: '#ff1e8a' },
    ],
  },
  {
    id: 'era-2021',
    era: '2020+',
    tag: 'INDEPENDENT WAVE',
    title: 'MB INDIE ORIGINALS',
    leadTrack: 'Dil Galti Kar Baitha Hai',
    trackId: 'dil-galti-kar-baitha-hai',
    accent: '#a855f7',
    gradient: 'from-[#a855f7]/22 via-[#100b1c] to-[#0b0915]',
    description:
      'Expanded beyond film albums into soul-infused independent singles charting hundreds of millions of plays.',
    collaborators: [
      { id: 'jn', name: 'Jubin Nautiyal', designation: 'Dil Galti Kar Baitha Hai', initials: 'JN', color: '#a855f7' },
      { id: 'am', name: 'Armaan Malik', designation: 'MB Studio Sessions', initials: 'AM', color: '#38bdf8' },
      { id: 'mb', name: 'Meet Bros', designation: 'MB Corp Originals', initials: 'MB', color: '#ff1e8a' },
    ],
  },
];

export const DUO_ALCHEMY_PROFILES = [
  {
    id: 'manmeet',
    tab: 'Manmeet Singh',
    badge: 'VOCALS & COMPOSITION',
    headline: 'Hook Architecture & Vocal Power',
    summary:
      'Drives Meet Bros’ melodic identity—crafting anthemic chorus hooks, dynamic vocal textures, and high-impact studio arrangements built for instant stadium singalongs.',
    accent: '#ff1e8a',
    gear: ['Vocal Booth Stack', 'Analog Preamp Chain', 'Punjabi Folk Percs', 'Harmonic Layering'],
    meters: [
      { label: 'Hook & Melody Craft', value: 96, color: '#ff1e8a' },
      { label: 'Vocal Production', value: 94, color: '#facc15' },
      { label: 'Studio Arrangement', value: 92, color: '#a855f7' },
    ],
  },
  {
    id: 'harmeet',
    tab: 'Harmeet Singh',
    badge: 'CREATIVE DIRECTION & SOUND',
    headline: 'Modern Pop & Global Soundscapes',
    summary:
      'Fuses contemporary electronic drops with traditional Indian rhythm motifs, shaping the sonic polish, visual narrative, and cross-border appeal of every release.',
    accent: '#a855f7',
    gear: ['Synth Design', '808 Sub Sculpting', 'Visual Storyboarding', 'Live Show Direction'],
    meters: [
      { label: 'Electronic Fusion', value: 95, color: '#a855f7' },
      { label: 'Creative Direction', value: 97, color: '#22d3ee' },
      { label: 'Live Stage Dynamics', value: 93, color: '#bef264' },
    ],
  },
  {
    id: 'jodi',
    tab: 'Combined Jodi',
    badge: 'TWO BROTHERS · ONE SOUND',
    headline: '60+ Films & The MB Corp Engine',
    summary:
      'Together, Manmeet and Harmeet bridge Bollywood blockbusters, independent chart-toppers, and live arenas—producing hits that dominate streaming and club charts alike.',
    accent: '#22d3ee',
    gear: ['Dual-Console Mixing', 'Live Dhol + DJ Rig', '60+ Film Credits', 'MB Studio Mumbai'],
    meters: [
      { label: 'Bollywood Hit Ratio', value: 98, color: '#22d3ee' },
      { label: 'Club & Dance Energy', value: 99, color: '#ff1e8a' },
      { label: 'Crowd Replay Factor', value: 96, color: '#4ade80' },
    ],
  },
];

export const ICONIC_COLLABS = [
  {
    id: 'collab-kanika',
    artist: 'Kanika Kapoor',
    track: 'Chittiyaan Kalaiyaan & Baby Doll',
    film: 'Roy · Ragini MMS 2',
    metric: '1.5B+ Combined Views',
    trackId: 'chittiyaan-kalaiyaan',
    accent: '#ff1e8a',
  },
  {
    id: 'collab-monali',
    artist: 'Monali Thakur',
    track: 'Cham Cham',
    film: 'Baaghi · 2016',
    metric: '1.3B+ Views',
    trackId: 'cham-cham',
    accent: '#bef264',
  },
  {
    id: 'collab-arijit',
    artist: 'Arijit Singh',
    track: 'Main Tera Boyfriend',
    film: 'Raabta · 2017',
    metric: '740M+ Views',
    trackId: 'main-tera-boyfriend',
    accent: '#22d3ee',
  },
  {
    id: 'collab-jubin',
    artist: 'Jubin Nautiyal',
    track: 'Dil Galti Kar Baitha Hai',
    film: 'MB Indie · 2021',
    metric: '700M+ Views',
    trackId: 'dil-galti-kar-baitha-hai',
    accent: '#a855f7',
  },
  {
    id: 'collab-salman',
    artist: 'Salman Khan & Shreya Ghoshal',
    track: 'Hangover',
    film: 'Kick · 2014',
    metric: '320M+ Views',
    trackId: 'hangover',
    accent: '#facc15',
  },
  {
    id: 'collab-neha',
    artist: 'Neha Kakkar',
    track: 'Gal Ban Gayi & Chamma Chamma',
    film: 'Single · Fraud Saiyaan',
    metric: '600M+ Combined Views',
    trackId: 'gal-ban-gayi',
    accent: '#fb923c',
  },
];

export const STUDIO_TRACK_STEMS = [
  {
    id: 'chittiyaan-kalaiyaan',
    title: 'Chittiyaan Kalaiyaan',
    film: 'Roy · 2015',
    bpm: 128,
    keySignature: 'F# Minor',
    stems: [
      { id: 'dhol', name: 'Dhol & Tumbi Groove', level: 88, color: '#ff1e8a' },
      { id: 'bass', name: 'Club Sub & Kick', level: 82, color: '#22d3ee' },
      { id: 'vocals', name: 'Lead Hook & Harmonies', level: 94, color: '#facc15' },
      { id: 'synth', name: 'Electro Plucks & Claps', level: 76, color: '#a855f7' },
    ],
  },
  {
    id: 'cham-cham',
    title: 'Cham Cham',
    film: 'Baaghi · 2016',
    bpm: 118,
    keySignature: 'G Major',
    stems: [
      { id: 'dhol', name: 'Monsoon Percussion', level: 84, color: '#bef264' },
      { id: 'bass', name: 'Warm Groove Bass', level: 78, color: '#22d3ee' },
      { id: 'vocals', name: 'Chorus & Ad-Libs', level: 95, color: '#ff1e8a' },
      { id: 'synth', name: 'Acoustic & Strings', level: 86, color: '#facc15' },
    ],
  },
  {
    id: 'baby-doll',
    title: 'Baby Doll',
    film: 'Ragini MMS 2 · 2014',
    bpm: 126,
    keySignature: 'C# Minor',
    stems: [
      { id: 'dhol', name: 'Bhangra Snare & Dhol', level: 90, color: '#ff1e8a' },
      { id: 'bass', name: '808 Drop Bass', level: 88, color: '#a855f7' },
      { id: 'vocals', name: 'Signature Hook Vocal', level: 92, color: '#22d3ee' },
      { id: 'synth', name: 'Lead Saw Riser', level: 80, color: '#bef264' },
    ],
  },
  {
    id: 'dil-galti-kar-baitha-hai',
    title: 'Dil Galti Kar Baitha Hai',
    film: 'MB Indie · 2021',
    bpm: 98,
    keySignature: 'A Minor',
    stems: [
      { id: 'dhol', name: 'Acoustic Tabla & Snap', level: 74, color: '#facc15' },
      { id: 'bass', name: 'Deep Moog Sub', level: 80, color: '#a855f7' },
      { id: 'vocals', name: 'Soulful Lead & Backing', level: 96, color: '#ff1e8a' },
      { id: 'synth', name: 'Atmospheric Pads & Keys', level: 85, color: '#38bdf8' },
    ],
  },
];

export const PLATFORM_TELEMETRY = [
  { name: 'YouTube Official & Label Plays', share: 96, metric: '3.5B+ Views', color: '#ff1e8a' },
  { name: 'Spotify Monthly & Playlist Reach', share: 84, metric: '18M+ Reach', color: '#4ade80' },
  { name: 'JioSaavn & Gaana Chart Runs', share: 90, metric: '#1 Party Charts', color: '#22d3ee' },
  { name: 'Apple Music & Global Diaspora', share: 78, metric: '40+ Countries', color: '#a855f7' },
];

export const MOOD_PLAYLISTS = [
  {
    id: 'sangeet-bangers',
    title: 'Sangeet & Baraat',
    vibe: 'High-Energy Dancefloor',
    trackCount: '14 Tracks',
    trackId: 'chittiyaan-kalaiyaan',
    accent: '#ff1e8a',
  },
  {
    id: 'gym-bass',
    title: 'Afterhours 808',
    vibe: 'Heavy Electro & Remixes',
    trackCount: '10 Tracks',
    trackId: 'high-heels',
    accent: '#22d3ee',
  },
  {
    id: 'late-night',
    title: 'Midnight Indie Drive',
    vibe: 'Melodic & Unplugged',
    trackCount: '9 Tracks',
    trackId: 'dil-galti-kar-baitha-hai',
    accent: '#a855f7',
  },
];

export const FAN_REACTIONS = [
  { id: 'fire', emoji: '🔥', label: 'Banger', initialCount: 14820, color: '#ff1e8a' },
  { id: 'dance', emoji: '🕺', label: 'Dancefloor', initialCount: 11240, color: '#facc15' },
  { id: 'repeat', emoji: '🎧', label: 'On Repeat', initialCount: 9650, color: '#22d3ee' },
  { id: 'dhol', emoji: '🥁', label: 'Dhol Drop', initialCount: 8410, color: '#bef264' },
];

export const RECORD_MILESTONES = [
  {
    id: 'views-club',
    value: 28,
    suffix: 'B+',
    decimals: 1,
    displayScale: 0.1,
    rawNumber: 2.8,
    label: 'Combined Streaming & Video Views',
    percent: 94,
    color: '#4ade80',
  },
  {
    id: 'film-scores',
    value: 60,
    suffix: '+',
    decimals: 0,
    label: 'Bollywood Soundtracks & Scores',
    percent: 86,
    color: '#22d3ee',
  },
  {
    id: 'major-awards',
    value: 15,
    suffix: '+',
    decimals: 0,
    label: 'Major Honours & Trophy Wins',
    percent: 82,
    color: '#facc15',
  },
  {
    id: 'billion-hits',
    value: 3,
    suffix: 'x',
    decimals: 0,
    label: 'Flagship 700M–1.3B Chart Anthems',
    percent: 90,
    color: '#ff1e8a',
  },
];

export const WINNING_SOUNDTRACKS = [
  {
    id: 'roy-2015',
    film: 'Roy',
    year: '2015',
    award: 'Filmfare & TOIFA Best Music Album',
    song: 'Chittiyaan Kalaiyaan',
    views: '1B+ Views',
    trackId: 'chittiyaan-kalaiyaan',
    accent: '#ff1e8a',
    note: 'Swept popular music honours across 2015–16 and became one of India’s most-replayed wedding and radio anthems.',
  },
  {
    id: 'baaghi-2016',
    film: 'Baaghi',
    year: '2016',
    award: 'IIFA & Mirchi Chartbuster Honour',
    song: 'Cham Cham',
    views: '1.3B+ Views',
    trackId: 'cham-cham',
    accent: '#4ade80',
    note: 'A joyous monsoon singalong that climbed past 1.3 billion views and cemented Meet Bros’ melodic versatility.',
  },
  {
    id: 'ragini-2014',
    film: 'Ragini MMS 2',
    year: '2014',
    award: 'Breakout Dance Song of the Year',
    song: 'Baby Doll',
    views: '500M+ Views',
    trackId: 'baby-doll',
    accent: '#22d3ee',
    note: 'Redefined Bollywood club music in 2014 with an unmistakable hook and relentless percussive bounce.',
  },
  {
    id: 'kick-2014',
    film: 'Kick',
    year: '2014',
    award: 'Blockbuster Soundtrack Recognition',
    song: 'Hangover',
    views: '320M+ Views',
    trackId: 'hangover',
    accent: '#a855f7',
    note: 'Paired effortless late-night groove with star vocals to dominate nationwide countdown charts.',
  },
];

export const ECOSYSTEM_PILLARS = {
  academy: {
    id: 'academy',
    label: 'MB Music Academy',
    eyebrow: 'CAREER-ORIENTED TRAINING',
    headline: 'Training the Next Wave of Producers & Performers',
    summary:
      'Hands-on studio mentorship rooted in real Bollywood and indie production workflows—from DAW beatmaking to live stage craft.',
    accent: '#a855f7',
    cards: [
      {
        title: 'Music Production & DAW',
        detail: 'Arrangement, drum programming, synth layering and commercial hook writing.',
        badge: 'Studio Core',
      },
      {
        title: 'Playback & Pop Vocals',
        detail: 'Mic technique, breath control, harmony stacking and studio recording.',
        badge: 'Vocal Lab',
      },
      {
        title: 'Mixing & Mastering',
        detail: 'Low-end punch, vocal clarity and club-ready loudness standards.',
        badge: 'Sound Engineering',
      },
      {
        title: 'DJ & Live Hybrid Sets',
        detail: 'Crowd reading, live percussion sync and festival transition control.',
        badge: 'Stage Ready',
      },
    ],
  },
  live101: {
    id: 'live101',
    label: 'Live 101 Network',
    eyebrow: '10,000+ ARTIST ROSTER',
    headline: 'Powering Concerts, Festivals & Curated Live Experiences',
    summary:
      'A nationwide and global artist-booking engine linking bands, DJs, playback singers and headliners with world-class stages.',
    accent: '#22d3ee',
    cards: [
      {
        title: 'Arena & Festival Tours',
        detail: 'High-octane headliner production across Mumbai, Delhi, Dubai and London.',
        badge: 'Global Circuit',
      },
      {
        title: '10,000+ Verified Artists',
        detail: 'Instant discovery across singers, DJs, live bands and instrumentalists.',
        badge: 'Curated Roster',
      },
      {
        title: 'Campus & Corporate Shows',
        detail: 'Turnkey sound, lighting and artist logistics scaled for packed crowds.',
        badge: 'Turnkey Live',
      },
      {
        title: 'Luxury Celebrations',
        detail: 'Bespoke sangeet & destination concert curations with star performers.',
        badge: 'Signature Events',
      },
    ],
  },
};
