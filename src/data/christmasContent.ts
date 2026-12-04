export type ChristmasIllustrationType =
  | 'tree-crafts'
  | 'carols-music'
  | 'winter-storytime'
  | 'giving-joy';

export interface ChristmasShowcaseItem {
  id: string;
  /**
   * 'illustration' renders a custom Little Flowers storybook Christmas artwork.
   * 'photo' renders an authentic school photograph from `public/images/...`.
   *
   * HOW TO UPDATE WITH REAL 2026 CHRISTMAS PHOTOS LATER:
   * 1. Place photos inside `public/images/christmas/` (e.g. `christmas-party-1.jpg`).
   * 2. Add or update entries below with `mediaType: 'photo'`, `imageSrc`, and honest captions.
   * 3. Update `seasonalTheme.christmas.gallery.hasUploadedChristmasPhotos = true` in `src/config/seasonalTheme.ts`.
   */
  mediaType: 'illustration' | 'photo';
  illustrationType?: ChristmasIllustrationType;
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
  /** Optional authentic badge clarifying whether photo is everyday campus joy vs illustration */
  authenticityNote: {
    en: string;
    si: string;
  };
}

export const christmasContent = {
  en: {
    hero: {
      badge: 'Christmas Magic 2026 • Little Flowers • Est. 2010',
      headlinePart1: 'Christmas Magic',
      headlineHighlight: 'at Little Flowers!',
      fullHeadline: 'Christmas Magic at Little Flowers!',
      supportingText: 'Celebrating love, happiness, friendship and the magic of childhood.',
      warmNote:
        'A joyful December wonderland at our Makola South preschool family — cultivating smiles, creativity, and bright beginnings since 2010.',
      primaryCta: 'Explore Our Christmas Moments',
      secondaryCta: '2027 Admissions Open',
      scrollLabel: 'Scroll to explore',
    },
    countdown: {
      badge: 'Sri Lanka Countdown • 25 Dec 2026',
      title: 'Counting Down to Christmas Day',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Mins',
      seconds: 'Secs',
      christmasDayGreeting: 'Merry Christmas 2026 from Little Flowers Preschool!',
      christmasDaySub: 'Wishing every child and family a day filled with love, warmth, and wonder.',
      postChristmasGreeting: 'Season’s Greetings & Happy New Year 2027!',
      postChristmasSub: 'Warm wishes from our Makola preschool family as we welcome the 2027 academic year.',
    },
    section: {
      badge: 'December 2026 Celebration',
      headline: 'Christmas at Little Flowers',
      subhead:
        'Where warm festive traditions meet playful early childhood creativity, storybook wonder, and genuine preschool joy in Makola South.',
      galleryNote:
        'Illustrated Christmas preschool themes paired with authentic Little Flowers campus memories. 2026 holiday photos will be added as celebrations unfold.',
      viewItem: 'View Closer',
      closeModal: 'Close showcase',
      admissionsBridgeTitle: '2027 Enrolment Open Through 31 December 2026',
      admissionsBridgeDesc:
        'While we celebrate the festive joy of December, 2027 admissions remain open—with FREE admission fees for the first 15 full-programme children.',
      admissionsBridgeBtn: 'View 2027 Admission Details',
    },
    footer: {
      greeting: 'Merry Christmas from Little Flowers Preschool!',
      greetingSub: 'Sending warm December wishes, peace, and joyful smiles to every family in Makola.',
    },
  },
  si: {
    hero: {
      badge: '2026 නත්තල් අසිරිය • ලිට්ල් ෆ්ලවර්ස් • EST. 2010',
      headlinePart1: 'ලිට්ල් ෆ්ලවර්ස් සමඟ',
      headlineHighlight: 'නත්තල් අසිරිය!',
      fullHeadline: 'ලිට්ල් ෆ්ලවර්ස් සමඟ නත්තල් අසිරිය!',
      supportingText:
        'ආදරය, සතුට සහ පුංචි සිනහවන් පිරුණු නත්තලක් Little Flowers සමඟ සමරමු!',
      warmNote:
        '2010 සිට මාකොළ දකුණේ සෙනෙහෙබර පෙරපාසල් නවාතැන — ප්‍රීතිමත් දෙසැම්බර් උත්සව සමය හා 2027 නවක සිසුන් බඳවා ගැනීම.',
      primaryCta: 'නත්තල් සතුට ගවේෂණය කරන්න',
      secondaryCta: '2027 ඇතුළත් කිරීම්',
      scrollLabel: 'පහළට යන්න',
    },
    countdown: {
      badge: '2026 දෙසැම්බර් 25 තෙක් • ශ්‍රී ලංකා වේලාවෙන්',
      title: 'නත්තල් දිනය උදාවීමට තව',
      days: 'දින',
      hours: 'පැය',
      minutes: 'මිනිත්තු',
      seconds: 'තත්පර',
      christmasDayGreeting: 'ලිට්ල් ෆ්ලවර්ස් පෙර පාසලෙන් ප්‍රීතිමත් නත්තලක් වේවා!',
      christmasDaySub: 'සෑම දරුවෙකුටම හා දෙමාපියන්ට ආදරය, සෙනෙහස සහ සතුට පිරි සුබ නත්තලක් පතමු.',
      postChristmasGreeting: 'සුබ නත්තලක් හා ප්‍රීතිමත් 2027 නව වසරක් වේවා!',
      postChristmasSub: '2027 නව අධ්‍යයන වර්ෂය වෙනුවෙන් මාකොළ පෙරපාසල් පවුලේ උණුසුම් සුබපැතුම්.',
    },
    section: {
      badge: '2026 දෙසැම්බර් සැමරුම',
      headline: 'ලිට්ල් ෆ්ලවර්ස් නත්තල් සතුට',
      subhead:
        'ආදරණීය නත්තල් අසිරිය, දරුවන්ගේ නිර්මාණශීලී හැකියාවන් සහ මාකොළ අපේ පෙරපාසලේ සෙනෙහෙබර සුන්දරත්වය එක්වන විශේෂ එකතුව.',
      galleryNote:
        'නත්තල් පෙරපාසල් තේමා නිර්මාණ සහ පාසලේ සැබෑ මතක ඡායාරූප මෙහි දැක්වේ. මෙවර නත්තල් සැමරුම් ඡායාරූප ඉදිරියේදී එක් කෙරෙනු ඇත.',
      viewItem: 'විශාල කර බලන්න',
      closeModal: 'විස්තරය වසන්න',
      admissionsBridgeTitle: '2027 ඇතුළත් කිරීම් 2026 දෙසැම්බර් 31 දක්වා විවෘතයි',
      admissionsBridgeDesc:
        'නත්තල් සතුට බෙදාගන්නා අතරතුරම, 2027 වසර සඳහා පළමු දරුවන් 15 දෙනාට ඇතුළත් වීමේ ගාස්තු නොමිලේ හිමිවන අවස්ථාව තවමත් විවෘතයි.',
      admissionsBridgeBtn: '2027 ඇතුළත් වීමේ විස්තර බලන්න',
    },
    footer: {
      greeting: 'ලිට්ල් ෆ්ලවර්ස් පවුලේ සියලු දෙනාගෙන් සුබ නත්තලක් වේවා!',
      greetingSub: 'මාකොළ සියලු දරු පැටවුන්ට සහ දෙමාපියන්ට සෙනෙහෙබර දෙසැම්බර් සුබපැතුම්.',
    },
  },
};

export const christmasShowcaseItems: ChristmasShowcaseItem[] = [
  {
    id: 'xmas-arts-crafts',
    mediaType: 'illustration',
    illustrationType: 'tree-crafts',
    alt: {
      en: 'Storybook illustration of a decorated Christmas tree with golden stars and preschool holiday crafts',
      si: 'රන්වන් තරු සහ නත්තල් සැරසිලි වලින් අලංකාර වූ පෙරපාසල් නත්තල් ගසක චිත්‍ර නිර්මාණයක්',
    },
    tag: {
      en: 'Creative Activity',
      si: 'නිර්මාණ ක්‍රියාකාරකම්',
    },
    title: {
      en: 'Christmas Tree & Paper Crafts',
      si: 'නත්තල් ගස සහ අත්කම් නිර්මාණ',
    },
    description: {
      en: 'Little fingers shape twinkling gold paper stars, colourful ornaments, and joyful greeting cards in our early-childhood creative corners.',
      si: 'පුංචි දෑත් වලින් රන්වන් කඩදාසි තරු, වර්ණවත් සැරසිලි සහ සුබපැතුම් පත් නිර්මාණය කරන සතුටු පිරි නිර්මාණ වේලාවන්.',
    },
    authenticityNote: {
      en: 'Storybook Seasonal Illustration',
      si: 'නත්තල් තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'xmas-carols-rhythm',
    mediaType: 'illustration',
    illustrationType: 'carols-music',
    alt: {
      en: 'Illustrated evergreen Christmas wreath with golden bells and festive warmth',
      si: 'රන්වන් සීනු සහ සුන්දර නත්තල් මල් වඩමක නිර්මාණාත්මක චිත්‍රයක්',
    },
    tag: {
      en: 'Music & Joy',
      si: 'ගායනය හා රිද්මය',
    },
    title: {
      en: 'Festive Songs & Circle Time',
      si: 'නත්තල් ගීත සහ සතුටු හමුව',
    },
    description: {
      en: 'Cheerful bilingual melodies, jingling hand-bells, and happy circle-time songs celebrating friendship and togetherness.',
      si: 'සිංහල හා ඉංග්‍රීසි ළමා ගීත, සීනු නාද සහ මිතුදම සමරන ප්‍රීතිමත් රංගන හා ගායන අවස්ථා.',
    },
    authenticityNote: {
      en: 'Storybook Seasonal Illustration',
      si: 'නත්තල් තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'xmas-campus-smiles',
    mediaType: 'photo',
    imageSrc: '/images/opt-children-play-smiles.jpg',
    alt: {
      en: 'Little Flowers Preschool children in bright school uniforms smiling happily outside their classroom in Makola',
      si: 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසලේ නිල ඇඳුමින් සැරසී සතුටින් සිනහසෙන දරු පැටවුන්',
    },
    tag: {
      en: 'Authentic Campus Memory',
      si: 'සැබෑ පෙරපාසල් මතකයක්',
    },
    title: {
      en: 'Smiles & Friendship at Makola',
      si: 'මාකොළ පෙරපාසලේ සිනහව සහ මිතුදම',
    },
    description: {
      en: 'Every season at Little Flowers shines brightest with the genuine laughter and warm camaraderie of our happy little learners.',
      si: 'අපේ පුංචි මල් කැකුළු වල අව්‍යාජ සිනහව සහ මිතුරුකම සෑම උත්සව සමයකටම සැබෑ ආලෝකයක් ගෙන එයි.',
    },
    authenticityNote: {
      en: 'Authentic Little Flowers Photograph',
      si: 'පාසලේ සැබෑ ඡායාරූපයකි',
    },
  },
  {
    id: 'xmas-storytime-magic',
    mediaType: 'illustration',
    illustrationType: 'winter-storytime',
    alt: {
      en: 'Charming storybook illustration of a smiling preschool snowman and friendly reindeer in a cozy scarf',
      si: 'සතුටින් සිනහසෙන හිම මිනිසෙකුගේ සහ මුව පැටවෙකුගේ සුන්දර ළමා කතා චිත්‍රයක්',
    },
    tag: {
      en: 'Storytime Wonder',
      si: 'කතන්දර හා පරිකල්පනය',
    },
    title: {
      en: 'Childhood Stories & Kindness',
      si: 'ළමා කතන්දර සහ කරුණාවන්ත බව',
    },
    description: {
      en: 'Imaginative December storytelling filled with gentle lessons on sharing, gratitude, and caring for friends.',
      si: 'බෙදාහදා ගැනීම, ආදරය සහ යහපත් ගුණධර්ම කියාදෙන සුන්දර දෙසැම්බර් කතන්දර වේලාවන්.',
    },
    authenticityNote: {
      en: 'Storybook Seasonal Illustration',
      si: 'නත්තල් තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'xmas-giving-season',
    mediaType: 'illustration',
    illustrationType: 'giving-joy',
    alt: {
      en: 'Illustrated festive gift boxes tied with gold satin ribbons symbolizing sharing and childhood joy',
      si: 'රන්වන් රිබන් වලින් සැරසුණු නත්තල් තෑගි පෙට්ටි එකතුවක චිත්‍ර නිර්මාණයක්',
    },
    tag: {
      en: 'Spirit of Giving',
      si: 'තෑගි හා සෙනෙහස',
    },
    title: {
      en: 'Warm Wishes & Shared Smiles',
      si: 'උණුසුම් සුබපැතුම් සහ සතුට',
    },
    description: {
      en: 'Celebrating the spirit of giving, gratitude, and happy childhood memories nurtured alongside teachers and families.',
      si: 'ගුරුවරුන්, දෙමාපියන් සහ දරුවන් එක්ව සතුට බෙදාගන්නා ආදරණීය උත්සව සමයේ සුබපැතුම්.',
    },
    authenticityNote: {
      en: 'Storybook Seasonal Illustration',
      si: 'නත්තල් තේමා චිත්‍ර නිර්මාණය',
    },
  },
  {
    id: 'xmas-courtyard-haven',
    mediaType: 'photo',
    imageSrc: '/images/opt-preschool-entrance-sign.jpg',
    alt: {
      en: 'Welcoming Little Flowers Preschool Makola entrance garden with swings surrounded by greenery',
      si: 'මාකොළ ලිට්ල් ෆ්ලවර්ස් පෙර පාසලේ සුන්දර උද්‍යාන දොරටුව සහ පැද්දුම් පරිශ්‍රය',
    },
    tag: {
      en: 'Our Makola Garden',
      si: 'අපේ මාකොළ උද්‍යානය',
    },
    title: {
      en: 'Where Happy Memories Bloom',
      si: 'සොඳුරු මතකයන් පිපෙන නවාතැන',
    },
    description: {
      en: 'Since 2010, our sunlit courtyard and garden swings in Makola South have been a safe, cheerful second home for generations of children.',
      si: '2010 වසරේ සිට මාකොළ දකුණේ අපේ සුරක්ෂිත මිදුල සහ උද්‍යානය දරුවන්ගේ ප්‍රීතිමත් දෙවන නිවහනයි.',
    },
    authenticityNote: {
      en: 'Authentic Little Flowers Photograph',
      si: 'පාසලේ සැබෑ ඡායාරූපයකි',
    },
  },
];
