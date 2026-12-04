export type SeasonalIllustrationKey =
  | 'tree-crafts'
  | 'carols-music'
  | 'winter-storytime'
  | 'giving-joy'
  | 'newyear-sunshine'
  | 'newyear-creativity'
  | 'newyear-friendship'
  | 'newyear-garden';

export interface SeasonalShowcaseItem {
  id: string;
  mediaType: 'illustration' | 'photo';
  illustrationType?: SeasonalIllustrationKey;
  imageSrc?: string;
  alt: {
    en: string;
    si: string;
  };
  tag: {
    en: string;
    si: string;
  };
  title: {
    en: string;
    si: string;
  };
  description: {
    en: string;
    si: string;
  };
  authenticityNote: {
    en: string;
    si: string;
  };
}

export const newYear2027Content = {
  en: {
    section: {
      badge: 'January 2027 • New Year Wonderland',
      headline: 'Fresh Beginnings at Little Flowers',
      subhead:
        'A warm January chapter welcoming blossoming curiosity, bright friendships, creative exploration, and happy preschool mornings.',
      galleryNote:
        'Storybook New Year activity themes paired with authentic Little Flowers campus photographs in Makola South.',
      viewItem: 'View Closer',
      closeModal: 'Close showcase',
      admissionsBridgeTitle: 'Start Your Child’s 2027 Learning Journey',
      admissionsBridgeDesc:
        'Enquiries remain warmly open for incoming families wishing to visit our Makola South classrooms and peaceful outdoor garden.',
      admissionsBridgeBtn: 'Visit Admissions & Contact Us',
    },
    footer: {
      greeting: 'Happy New Year 2027 from Little Flowers Preschool!',
      greetingSub: 'Wishing every child and family in Makola a bright year of happiness, learning, and growth.',
    },
  },
  si: {
    section: {
      badge: '2027 ජනවාරි • නව වසරේ ඇරඹුම',
      headline: 'නව වසරක සුන්දර ආරම්භයක් සමඟ Little Flowers!',
      subhead:
        'සතුට, ආදරය, නිර්මාණශීලී ඉගෙනුම සහ සුහද මිතුදම් පිරි නැවුම් 2027 වසර සාදරයෙන් පිළිගනිමු.',
      galleryNote:
        '2027 නව වසරේ පෙරපාසල් තේමා නිර්මාණ සහ මාකොළ අපේ පෙරපාසලේ සැබෑ මතක ඡායාරූප.',
      viewItem: 'විශාල කර බලන්න',
      closeModal: 'විස්තරය වසන්න',
      admissionsBridgeTitle: '2027 වසරේදී ඔබේ දරුවාගේ ඉගෙනුම් ගමන අරඹන්න',
      admissionsBridgeDesc:
        'මාකොළ දකුණේ අපේ පෙරපාසල නැරඹීමට සහ ඇතුළත් කිරීම් පිළිබඳ විමසීමට දෙමාපියන්ට සාදරයෙන් ඇරයුම් කරමු.',
      admissionsBridgeBtn: 'ඇතුළත් කිරීම් විස්තර බලන්න',
    },
    footer: {
      greeting: 'ලිට්ල් ෆ්ලවර්ස් පවුලේ සැමගෙන් සුබ නව වසරක් වේවා!',
      greetingSub: 'සෑම දරුවෙකුටම සහ දෙමාපියන්ට සතුට, දැනුම සහ සෞභාග්‍යය පිරි 2027 නව වසරක් පතමු.',
    },
  },
};

export const newYearShowcaseItems: SeasonalShowcaseItem[] = [
  {
    id: 'ny-morning-sunshine',
    mediaType: 'illustration',
    illustrationType: 'newyear-sunshine',
    alt: {
      en: 'Storybook illustration of warm morning sunshine glowing over blooming flowers and delicate butterflies',
      si: 'උදෑසන හිරු එළිය සහ පිපුණු මල් මත සරන සමනලුන්ගේ නව වසරේ චිත්‍ර නිර්මාණයක්',
    },
    tag: {
      en: 'New Beginnings',
      si: 'නැවුම් ආරම්භය',
    },
    title: {
      en: 'Bright Mornings & Curiosity',
      si: 'ප්‍රබෝධමත් උදෑසන සහ කුතුහලය',
    },
    description: {
      en: 'Welcoming 2027 mornings with warm greetings, joyful songs, and gentle encouragement for every eager little learner.',
      si: 'සිනහවෙන්, ළමා ගීත වලින් සහ ආදරණීය පිළිගැනීමකින් ආරම්භ වන 2027 ප්‍රීතිමත් උදෑසන වරු.',
    },
    authenticityNote: {
      en: 'January Storybook Theme',
      si: 'ජනවාරි තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'ny-creative-bloom',
    mediaType: 'illustration',
    illustrationType: 'newyear-creativity',
    alt: {
      en: 'Pastel storybook artwork featuring fresh green leaves, blooms, and artistic shapes',
      si: 'නැවුම් කොළ, මල් සහ වර්ණවත් කලා නිර්මාණ දැක්වෙන චිත්‍රයක්',
    },
    tag: {
      en: 'Creative Arts',
      si: 'නිර්මාණශීලී කලාව',
    },
    title: {
      en: 'Colours, Brushes & Wonder',
      si: 'වර්ණ, චිත්‍ර සහ පරිකල්පනය',
    },
    description: {
      en: 'Free painting, paper flower crafts, and playful storytelling that help young imaginations flourish naturally.',
      si: 'නිදහස් චිත්‍ර ඇඳීම, කඩදාසි මල් නිර්මාණ සහ පරිකල්පනය වඩවන කතන්දර ක්‍රියාකාරකම්.',
    },
    authenticityNote: {
      en: 'January Storybook Theme',
      si: 'ජනවාරි තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'ny-running-joy',
    mediaType: 'photo',
    imageSrc: '/images/opt-preschool-activity-banner.jpg',
    alt: {
      en: 'Little Flowers Preschool students running enthusiastically across the courtyard garden in Makola',
      si: 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසලේ මිදුලේ සතුටින් දිව යන දරු පැටවුන්',
    },
    tag: {
      en: 'Authentic Campus Joy',
      si: 'සැබෑ පෙරපාසල් මතකය',
    },
    title: {
      en: 'Energy & Outdoor Freedom',
      si: 'ප්‍රබෝධය සහ එළිමහන් සතුට',
    },
    description: {
      en: 'Healthy active play, laughter, and friendships blooming across our sunny courtyard every single term.',
      si: 'අපේ සුරක්ෂිත මිදුලේ සෑම දිනකම පිබිදෙන සිනහව, ජවය සහ සුන්දර මිතුරුකම්.',
    },
    authenticityNote: {
      en: 'Authentic Little Flowers Photograph',
      si: 'පාසලේ සැබෑ ඡායාරූපයකි',
    },
  },
  {
    id: 'ny-friendship-butterflies',
    mediaType: 'illustration',
    illustrationType: 'newyear-friendship',
    alt: {
      en: 'Pastel storybook butterflies floating above gentle meadow petals representing friendship and growth',
      si: 'මිතුදම හා වර්ධනය සංකේතවත් කරන සමනලුන් සහ පිපුණු මල් පෙති චිත්‍රයක්',
    },
    tag: {
      en: 'Friendship & Kindness',
      si: 'මිතුදම හා කරුණාව',
    },
    title: {
      en: 'Growing Together in Harmony',
      si: 'එක්ව වැඩෙන මිතුරු කැල',
    },
    description: {
      en: 'Sharing circle time, polite Sri Lankan manners, and helping classmates feel welcome from day one.',
      si: 'බෙදාහදා ගැනීම, ගෞරවය සහ සුහදශීලී මිතුරුකම පුහුණු කරන ළමා පරිසරය.',
    },
    authenticityNote: {
      en: 'January Storybook Theme',
      si: 'ජනවාරි තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'ny-nature-discovery',
    mediaType: 'illustration',
    illustrationType: 'newyear-garden',
    alt: {
      en: 'Gentle preschool botanical illustration with sunshine rays, leaves, and pastel flowers',
      si: 'හිරු එළිය සහ සොබාදහමේ සුන්දරත්වය දැක්වෙන පෙරපාසල් උද්‍යාන චිත්‍රයක්',
    },
    tag: {
      en: 'Nature & Discovery',
      si: 'සොබාදහම ගවේෂණය',
    },
    title: {
      en: 'Garden Learning & Wonder',
      si: 'උද්‍යාන ඉගෙනුම සහ සොබාදහම',
    },
    description: {
      en: 'Observing leaves, butterflies, blossoms, and fresh morning breeze right inside our Makola garden space.',
      si: 'තුරුලතා, සමනලුන් සහ උදෑසන සුවඳවත් සුළඟ අත්විඳිමින් සොබාදහමට පෙම් බඳින පුංචි හදවත්.',
    },
    authenticityNote: {
      en: 'January Storybook Theme',
      si: 'ජනවාරි තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'ny-playful-learning',
    mediaType: 'photo',
    imageSrc: '/images/opt-happy-learning-group.jpg',
    alt: {
      en: 'Happy Little Flowers Preschool group smiling together outdoors',
      si: 'සතුටින් සිනහසෙන ලිට්ල් ෆ්ලවර්ස් පෙර පාසලේ දරු පැටවුන් පිරිස',
    },
    tag: {
      en: 'School Family',
      si: 'අපේ පෙරපාසල් පවුල',
    },
    title: {
      en: 'Smiles Ready for 2027',
      si: '2027 වෙනුවෙන් පිබිදෙන සිනහව',
    },
    description: {
      en: 'Under Mrs. Indrani Wettasinghe’s nurturing care since 2010, every child blossoms at their own peaceful pace.',
      si: '2010 සිට ඉන්ද්‍රාණි වෙත්තසිංහ මියගේ ආදරණීය මගපෙන්වීම යටතේ හැදී වැඩෙන දරුවන්.',
    },
    authenticityNote: {
      en: 'Authentic Little Flowers Photograph',
      si: 'පාසලේ සැබෑ ඡායාරූපයකි',
    },
  },
];
