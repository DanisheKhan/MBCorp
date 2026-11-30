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
  { value: '3.95M+', label: 'YouTube subs' },
  { value: '2.4M+', label: 'Instagram' },
  { value: '780K+', label: 'Facebook likes' },
  { value: '15+', label: 'Major awards' },
  { value: '60+', label: 'Film compositions' },
];

export const ONE_BILLION_CLUB = [
  {
    id: 'chittiyaan',
    title: 'CHITTIYAAN KALAIYAAN',
    meta: 'ROY · 2015',
    views: '1B+',
    gradient: 'from-[#a3e635] via-[#4ade80] to-[#22d3ee]',
    trackId: 'chittiyaan-kalaiyaan',
  },
  {
    id: 'cham-cham',
    title: 'CHAM CHAM',
    meta: 'BAAGHI · 2016',
    views: '1.3B+',
    gradient: 'from-[#bef264] via-[#84cc16] to-[#4ade80]',
    trackId: 'cham-cham',
  },
  {
    id: 'main-tera-boyfriend',
    title: 'MAIN TERA BOYFRIEND',
    meta: 'RAABTA · 2017',
    views: '740M+',
    gradient: 'from-[#4ade80] via-[#22d3ee] to-[#38bdf8]',
    trackId: 'main-tera-boyfriend',
  },
];

export const EXPLORE_CARDS = [
  {
    id: 'brothers',
    title: 'THE BROTHERS',
    subtitle: 'Manmeet & Harmeet',
    glow: 'hover:border-[#ff1e8a]/70 hover:shadow-[0_0_32px_rgba(255,30,138,0.28)]',
    accent: 'group-hover:text-[#ff4da6]',
  },
  {
    id: 'music',
    title: 'MUSIC',
    subtitle: 'Tap a vinyl, hear the hit',
    glow: 'hover:border-[#22d3ee]/70 hover:shadow-[0_0_32px_rgba(34,211,238,0.25)]',
    accent: 'group-hover:text-[#22d3ee]',
  },
  {
    id: 'awards',
    title: 'AWARDS',
    subtitle: '15+ major wins',
    glow: 'hover:border-[#facc15]/70 hover:shadow-[0_0_32px_rgba(250,204,21,0.25)]',
    accent: 'group-hover:text-[#facc15]',
  },
  {
    id: 'universe',
    title: 'UNIVERSE',
    subtitle: 'MB Corp & ventures',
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

export const SOUNDWAVE_PRESETS = [
  {
    id: 'club',
    label: 'Club Drop',
    bpm: 128,
    speed: 2.3,
    amplitude: 1.45,
    primaryHex: '#ff1e8a',
    secondaryHex: '#22d3ee',
    tertiaryHex: '#a855f7',
    baseFreq: 110,
  },
  {
    id: 'bollywood',
    label: 'Bollywood Anthem',
    bpm: 116,
    speed: 1.75,
    amplitude: 1.15,
    primaryHex: '#facc15',
    secondaryHex: '#ff1e8a',
    tertiaryHex: '#4ade80',
    baseFreq: 130.81,
  },
  {
    id: 'afterhours',
    label: 'Afterhours Bass',
    bpm: 102,
    speed: 1.25,
    amplitude: 0.9,
    primaryHex: '#22d3ee',
    secondaryHex: '#818cf8',
    tertiaryHex: '#d946ef',
    baseFreq: 98,
  },
];

export const PLATFORM_REACTIONS = [
  {
    id: 'youtube',
    platform: 'YouTube',
    tag: 'Video Anthems',
    metricValue: 3.95,
    metricSuffix: 'M+',
    metricDecimals: 2,
    metricLabel: 'Channel Subscribers',
    subMetric: '3B+ Combined Track Views · 420K+ Daily Plays',
    reachPercent: 96,
    accent: '#ff1e8a',
    gradient: 'from-[#ff1e8a] to-[#f43f5e]',
    initialReactions: 12840,
    emoji: '🔥',
    reactionLabel: 'Fire Drops',
  },
  {
    id: 'spotify',
    platform: 'Spotify',
    tag: 'Streaming Loops',
    metricValue: 8.4,
    metricSuffix: 'M+',
    metricDecimals: 1,
    metricLabel: 'Monthly Listeners',
    subMetric: '120+ Curated Party & Bollywood Editorial Playlists',
    reachPercent: 92,
    accent: '#4ade80',
    gradient: 'from-[#4ade80] to-[#22d3ee]',
    initialReactions: 9420,
    emoji: '🎧',
    reactionLabel: 'On Repeat',
  },
  {
    id: 'instagram',
    platform: 'Instagram Reels',
    tag: 'Viral Choreography',
    metricValue: 4.8,
    metricSuffix: 'M+',
    metricDecimals: 1,
    metricLabel: 'Fan Reels Created',
    subMetric: '2.4M+ Official Followers · Top Wedding & Club Audio',
    reachPercent: 98,
    accent: '#d946ef',
    gradient: 'from-[#d946ef] to-[#a855f7]',
    initialReactions: 15310,
    emoji: '💃',
    reactionLabel: 'Dance Reels',
  },
  {
    id: 'jiosaavn',
    platform: 'JioSaavn & Wynk',
    tag: 'Desi Radio & App',
    metricValue: 500,
    metricSuffix: 'M+',
    metricDecimals: 0,
    metricLabel: 'Regional Streams',
    subMetric: '#1 Chart Streaks Across Bollywood Dance Mixes',
    reachPercent: 89,
    accent: '#22d3ee',
    gradient: 'from-[#22d3ee] to-[#3b82f6]',
    initialReactions: 7850,
    emoji: '⚡',
    reactionLabel: 'Chart Surge',
  },
  {
    id: 'apple',
    platform: 'Apple Music & Shazam',
    tag: 'Global Club Discovery',
    metricValue: 64,
    metricSuffix: '+',
    metricDecimals: 0,
    metricLabel: 'Countries Charting',
    subMetric: 'Top Diaspora Dancefloor & Midnight Shazam Spikes',
    reachPercent: 84,
    accent: '#a855f7',
    gradient: 'from-[#a855f7] to-[#6366f1]',
    initialReactions: 5290,
    emoji: '✨',
    reactionLabel: 'Shazam Hits',
  },
  {
    id: 'live101',
    platform: 'Live Stages & Live 101',
    tag: 'Crowd Decibels',
    metricValue: 1200,
    metricSuffix: '+',
    metricDecimals: 0,
    metricLabel: 'Arena & Festival Shows',
    subMetric: 'Backed by 10,000+ Live101 Roster Artists Worldwide',
    reachPercent: 95,
    accent: '#facc15',
    gradient: 'from-[#facc15] to-[#fb923c]',
    initialReactions: 11050,
    emoji: '🎤',
    reactionLabel: 'Encores',
  },
];

export const STUDIO_TRACK_STEMS = [
  {
    id: 'chittiyaan',
    title: 'Chittiyaan Kalaiyaan',
    film: 'Roy · 1B+ Views',
    bpm: 118,
    keySignature: 'F Minor',
    stems: [
      { id: 'dhol', name: 'Dhol & Folk Perc', level: 88, color: '#facc15' },
      { id: 'bass', name: 'Sub Bass & 808', level: 82, color: '#22d3ee' },
      { id: 'synth', name: 'Hook Synth & Plucked', level: 91, color: '#a855f7' },
      { id: 'vocals', name: 'Lead & Backing Vox', level: 94, color: '#ff1e8a' },
    ],
  },
  {
    id: 'cham-cham',
    title: 'Cham Cham',
    film: 'Baaghi · 1.3B+ Views',
    bpm: 122,
    keySignature: 'G# Minor',
    stems: [
      { id: 'dhol', name: 'Rain Perc & Tabla', level: 84, color: '#facc15' },
      { id: 'bass', name: 'Deep Groove Bass', level: 79, color: '#22d3ee' },
      { id: 'synth', name: 'Shimmer Arps & Flute', level: 89, color: '#4ade80' },
      { id: 'vocals', name: 'Chorus Harmony Stack', level: 95, color: '#ff1e8a' },
    ],
  },
  {
    id: 'baby-doll',
    title: 'Baby Doll',
    film: 'Ragini MMS 2 · Club Classic',
    bpm: 126,
    keySignature: 'C Minor',
    stems: [
      { id: 'dhol', name: 'Punjabi Kick & Clap', level: 92, color: '#facc15' },
      { id: 'bass', name: 'Electro Wobble Sub', level: 90, color: '#22d3ee' },
      { id: 'synth', name: 'Tumbi Lead & Brass', level: 87, color: '#d946ef' },
      { id: 'vocals', name: 'Signature Hook Vox', level: 96, color: '#ff1e8a' },
    ],
  },
];

export const TOUR_PULSE_CITIES = [
  {
    city: 'MUMBAI',
    venue: 'Jio World Garden · Home Turf',
    decibels: '118 dB',
    energy: 98,
    accent: '#ff1e8a',
    anthem: 'Chittiyaan Kalaiyaan (Encore)',
  },
  {
    city: 'DELHI NCR',
    venue: 'JLN Stadium · Mega Arena',
    decibels: '116 dB',
    energy: 96,
    accent: '#facc15',
    anthem: 'Party To Banti Hai',
  },
  {
    city: 'LONDON',
    venue: 'SSE Arena Wembley · UK Tour',
    decibels: '114 dB',
    energy: 93,
    accent: '#22d3ee',
    anthem: 'Baby Doll Electro Drop',
  },
  {
    city: 'DUBAI',
    venue: 'Coca-Cola Arena · Midnight Set',
    decibels: '117 dB',
    energy: 95,
    accent: '#a855f7',
    anthem: 'Main Tera Boyfriend',
  },
  {
    city: 'TORONTO',
    venue: 'Meridian Hall · North America',
    decibels: '112 dB',
    energy: 90,
    accent: '#4ade80',
    anthem: 'Cham Cham Live',
  },
  {
    city: 'SINGAPORE',
    venue: 'Marina Bay Festival Stage',
    decibels: '115 dB',
    energy: 92,
    accent: '#fb923c',
    anthem: 'Dil Galti Kar Baitha Hai',
  },
];

export const COLLAB_ARTISTS = [
  {
    id: 'kanika',
    artist: 'Kanika Kapoor',
    era: 'Dancefloor Icons',
    tracks: 'Baby Doll · Chittiyaan Kalaiyaan · Lovely',
    accent: '#ff1e8a',
    trackId: 'chittiyaan-kalaiyaan',
  },
  {
    id: 'arijit-neha',
    artist: 'Neha Kakkar & Arijit Singh',
    era: 'Chart-Topping Hooks',
    tracks: 'Main Tera Boyfriend · High Heels · Tu Isaq Mera',
    accent: '#22d3ee',
    trackId: 'main-tera-boyfriend',
  },
  {
    id: 'monali',
    artist: 'Monali Thakur',
    era: '1.3B+ Monsoon Anthem',
    tracks: 'Cham Cham · Baaghi (2016)',
    accent: '#bef264',
    trackId: 'cham-cham',
  },
  {
    id: 'jubin',
    artist: 'Jubin Nautiyal',
    era: 'Indie Mega-Ballads',
    tracks: 'Dil Galti Kar Baitha Hai · Bewafa Tera Masoom Chehra',
    accent: '#a855f7',
    trackId: 'dil-galti-kar-baitha-hai',
  },
  {
    id: 'salman-yo',
    artist: 'Salman Khan & Yo Yo Honey Singh',
    era: 'Blockbuster Club Drops',
    tracks: 'Hangover · Party To Banti Hai · Kick',
    accent: '#facc15',
    trackId: 'hangover',
  },
  {
    id: 'labels',
    artist: 'T-Series · Nadiadwala · Balaji',
    era: '60+ Film Soundtracks',
    tracks: 'Roy · Baaghi · Kick · Raabta · Ki & Ka',
    accent: '#fb923c',
    trackId: 'baby-doll',
  },
];

export const SOUND_SIGNATURE_PILLARS = [
  {
    step: '01',
    title: 'HOOK-FIRST FOLK ENERGY',
    description:
      'Infectious Punjabi dhol grooves, tumbi motifs, and instantly singable melodies engineered to lock into crowd memory on first listen.',
    accent: '#ff1e8a',
  },
  {
    step: '02',
    title: 'CLUB-READY SUB DROPS',
    description:
      'Tight 808 low-end, crisp transient percussion, and festival-grade synth stacks built to shake both cinema halls and midnight DJ booths.',
    accent: '#22d3ee',
  },
  {
    step: '03',
    title: 'VISUAL STORYTELLING',
    description:
      'Every hook is composed with choreography, pacing, and cinematic camera rhythm in mind—bridging film sets, Reels, and live arenas.',
    accent: '#facc15',
  },
];

export const STUDIO_ROLES_SPLIT = [
  {
    id: 'manmeet',
    name: 'MANMEET SINGH',
    focus: 'Vocal Architecture & Hook Craft',
    accent: '#ff1e8a',
    metrics: [
      { label: 'Vocal Hook & Chorus Design', value: 96 },
      { label: 'Melodic Composition', value: 94 },
      { label: 'Live Frontman Stage Presence', value: 95 },
    ],
  },
  {
    id: 'harmeet',
    name: 'HARMEET SINGH',
    focus: 'Sonic Direction & Ecosystem Vision',
    accent: '#a855f7',
    metrics: [
      { label: 'Production & Arrangement', value: 95 },
      { label: 'Pop-Folk Fusion Sound', value: 93 },
      { label: 'MB Corp & Venture Leadership', value: 97 },
    ],
  },
];

export const BEHIND_SCENES_RITUALS = [
  {
    number: '01',
    title: 'LATE-NIGHT HARMONIUM & SYNTH JAMS',
    detail:
      'Most Meet Bros chartbusters begin unplugged on harmonium and acoustic groove before scaling into full electronic drops.',
  },
  {
    number: '02',
    title: 'CROWD-TESTED BEFORE RELEASE',
    detail:
      'Hooks are tested live against real audience movement and energy—if the room doesn’t bounce within 16 bars, the beat gets reworked.',
  },
  {
    number: '03',
    title: 'NURTURING NEXT-GEN TALENT',
    detail:
      'Through MB Music Academy and Artist Talent Management, the brothers pass studio discipline to emerging vocalists and producers.',
  },
];

export const TRACK_STORIES = {
  'chittiyaan-kalaiyaan': {
    bpm: '118 BPM',
    mood: 'Festive · High-Energy Pop',
    story:
      'Blends upbeat Punjabi percussion with sleek synth brass—turning Roy into a cross-generational wedding and club staple with 1B+ YouTube views.',
  },
  'cham-cham': {
    bpm: '122 BPM',
    mood: 'Rain Anthem · Euphoric',
    story:
      'Built around shimmering arpeggios and crisp rain-inspired percussion, Cham Cham became Meet Bros’ highest-viewed film track at 1.3B+.',
  },
  'main-tera-boyfriend': {
    bpm: '116 BPM',
    mood: 'Modern Dance · Swag',
    story:
      'Recreated with an infectious modern trap-pop bounce and tight vocal chops, dominating clubs and dance floors across 2017 and beyond.',
  },
  'baby-doll': {
    bpm: '126 BPM',
    mood: 'Electro Folk · Club Drop',
    story:
      'Fused traditional folk tumbi with heavy electronic bass drops, redefining Bollywood dance music in 2014 and sweeping major awards.',
  },
  hangover: {
    bpm: '110 BPM',
    mood: 'Mid-Tempo Groove · Anthem',
    story:
      'Combined soaring melodic verses with an unforgettable hook cadence for Kick, proving Meet Bros’ versatility beyond high-BPM dance tracks.',
  },
  'dil-galti-kar-baitha-hai': {
    bpm: '104 BPM',
    mood: 'Indie Heartbreak · Viral',
    story:
      'Spearheaded Meet Bros’ independent wave—crossing 700M+ plays by pairing classic qawwali-inspired emotion with crisp modern production.',
  },
};

export const DISCOGRAPHY_ERAS = [
  {
    era: '2010–2013',
    category: 'Party & Dance',
    title: 'THE FOUNDATION YEARS',
    summary:
      'From Isi Life Mein to Kyaa Super Kool Hain Hum—forging a bold Mumbai studio voice mixing comedy, folk, and pop.',
    accent: '#facc15',
  },
  {
    era: '2014–2017',
    category: 'Top Hits',
    title: 'DANCEFLOOR MONOPOLY',
    summary:
      'Baby Doll, Hangover, Chittiyaan Kalaiyaan, Cham Cham, and Main Tera Boyfriend ruled charts, clubs, and awards.',
    accent: '#ff1e8a',
  },
  {
    era: '2018–TODAY',
    category: 'Indie',
    title: 'INDIE & GLOBAL REMIXES',
    summary:
      'Independent blockbusters like Dil Galti Kar Baitha Hai paired with club reworks and MB Corp productions.',
    accent: '#22d3ee',
  },
];

export const AWARDS_LEDGER = [
  {
    year: '2016',
    ceremony: 'TOIFA Awards',
    category: 'Best Music Album',
    work: 'Roy (2015)',
    status: 'Win',
  },
  {
    year: '2016',
    ceremony: 'IIFA Awards',
    category: 'Best Music Director & Live Performers',
    work: 'Roy (2015)',
    status: 'Win',
  },
  {
    year: '2016–18',
    ceremony: 'Dadasaheb Phalke Foundation',
    category: 'Best Music Directors & Performers',
    work: 'Bollywood Body of Work',
    status: 'Win',
  },
  {
    year: '2015',
    ceremony: 'Filmfare Awards',
    category: 'Best Music Director Nominee',
    work: 'Roy (2015)',
    status: 'Nomination',
  },
  {
    year: '2015',
    ceremony: 'Mirchi Music Awards',
    category: 'Listener’s Choice & Song of the Year',
    work: 'Baby Doll / Chittiyaan Kalaiyaan',
    status: 'Win',
  },
  {
    year: '2017',
    ceremony: 'Zee Cine / Screen',
    category: 'Best Music Album Nominee',
    work: 'Baaghi (2016)',
    status: 'Nomination',
  },
];

export const AWARD_MILESTONE_MOMENTS = [
  {
    year: '2014–15',
    title: 'BABY DOLL & ROY SWEEP',
    detail:
      'Back-to-back soundtrack domination propelled Meet Bros onto every major Bollywood award stage.',
  },
  {
    year: '2016–18',
    title: 'STUDIO & LIVE DOUBLE HONOUR',
    detail:
      'Recognised not only as hitmakers behind the console, but as electric live performers commanding arenas.',
  },
  {
    year: 'BEYOND',
    title: 'PEOPLE’S CHOICE SCALE',
    detail:
      'Multiple billion-view songs and 15+ major trophies prove lasting cultural impact across generations.',
  },
];

export const VENTURE_SPOTLIGHT_DETAILS = {
  'music-direction': {
    tagline: 'Flagship Sonic Engine',
    stat: '60+ Films & 3B+ Views',
    highlights: [
      'Original Bollywood film scores & title tracks',
      'Independent singles & high-energy remix drops',
      'End-to-end mixing, mastering & vocal direction',
    ],
  },
  'artist-talent': {
    tagline: '360° Artist Representation',
    stat: 'Pan-India & Global Bookings',
    highlights: [
      'Strategic career building for vocalists & composers',
      'Brand endorsements, film syncs & label partnerships',
      'Tour routing and media management',
    ],
  },
  'mb-academy': {
    tagline: 'Next-Gen Audio Education',
    stat: 'Hands-On Studio Mentorship',
    highlights: [
      'Music production, DAW workflow & sound engineering',
      'Vocal performance & commercial songwriting labs',
      'Real studio exposure guided by industry pros',
    ],
  },
  'yantra-films': {
    tagline: 'Visual & Animation Studio',
    stat: 'Music Videos & Digital IP',
    highlights: [
      'High-concept music video & film production',
      '2D/3D animation & visual effects storytelling',
      'Digital campaign creative for entertainment launches',
    ],
  },
  'live-101': {
    tagline: 'Live Talent Marketplace',
    stat: '10,000+ Verified Artists',
    highlights: [
      'Instant curation for weddings, colleges & corporate shows',
      'DJs, playback singers, live bands & anchor roster',
      'Seamless end-to-end event talent execution',
    ],
  },
};

export const ECOSYSTEM_FLYWHEEL = [
  {
    step: '01',
    title: 'TRAIN AT MB ACADEMY',
    description: 'Aspiring singers and producers master commercial studio craft.',
    accent: '#a855f7',
  },
  {
    step: '02',
    title: 'SIGN WITH TALENT MGMT',
    description: 'Breakout artists get strategic positioning, releases, and brand deals.',
    accent: '#60a5fa',
  },
  {
    step: '03',
    title: 'PRODUCE WITH MB & YANTRA',
    description: 'Tracks and visuals come alive through Music Direction and Yantra Films.',
    accent: '#ff1e8a',
  },
  {
    step: '04',
    title: 'PERFORM VIA LIVE 101',
    description: 'Talent scales to packed stages across India and global tours.',
    accent: '#22d3ee',
  },
];

