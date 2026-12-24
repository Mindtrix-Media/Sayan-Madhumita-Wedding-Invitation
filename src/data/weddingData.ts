export type WeddingDayId = 'day1' | 'day2' | 'day3';

export interface CeremonyEvent {
  id: string;
  indexLabel: string;
  dayId: WeddingDayId;
  dayGroup: 'morning' | 'evening';
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  attire: string;
}

export interface WeddingDaySchedule {
  id: WeddingDayId;
  dayNumber: string;
  shortDate: string;
  bengaliDate: string;
  fullDateHeading: string;
  themeTitle: string;
  isMainWeddingDay?: boolean;
  events: CeremonyEvent[];
}

export interface BlessingEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  dateLabel: string;
  isUserSubmitted?: boolean;
}

export interface RsvpRecord {
  name: string;
  contact: string;
  attending: 'yes' | 'wishes';
  guests: number;
  mealPreference: 'traditional' | 'vegetarian';
  note: string;
  submittedAt: string;
}

import heroBgImage from '../assets/background-images/hero.webp';
import ornateParchmentBg from '../assets/background-images/date.webp';
import galleryBgImage from '../assets/background-images/photos.webp';
import familyMessageBgImage from '../assets/background-images/invite.webp';
import eventsBgImage from '../assets/background-images/event.webp';
import venueBgImage from '../assets/background-images/location.webp';
import footerBgImage from '../assets/background-images/footer.webp';

export const HERO_BG_IMAGE_PATH = heroBgImage;

export const ORNATE_PARCHMENT_BG_PATH = ornateParchmentBg;

export const GALLERY_BG_IMAGE_PATH = galleryBgImage;

export const FAMILY_MESSAGE_BG_IMAGE_PATH = familyMessageBgImage;

export const EVENTS_BG_IMAGE_PATH = eventsBgImage;

export const VENUE_BG_IMAGE_PATH = venueBgImage;

export const FOOTER_BG_IMAGE_PATH = footerBgImage;

export const WEDDING_DATE_ISO = '2027-02-11T18:00:00+05:30';

export const VENUE_ADDRESS =
  'Kankurgachi Abhijan Club, 8, Ramkrishna Sarani Road, Scheme VI-M, Phoolbagan, Kankurgachi, Kolkata - 700 054';

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Kankurgachi+Abhijan+Club+8+Ramkrishna+Sarani+Road+Phoolbagan+Kankurgachi+Kolkata+700054';

export const WEDDING_DAYS: WeddingDaySchedule[] = [
  {
    id: 'day1',
    dayNumber: 'Day 1',
    shortDate: '11 Feb',
    bengaliDate: '২৮শে মাঘ',
    fullDateHeading: 'Thursday, 11th February 2027',
    themeTitle: '২৮শে মাঘ, ১৪৩৩ · শুভবিবাহ',
    isMainWeddingDay: true,
    events: [
      {
        id: 'biddhi',
        indexLabel: '01',
        dayId: 'day1',
        dayGroup: 'morning',
        title: 'বৃদ্ধি ও মঙ্গলঘট স্থাপন',
        subtitle: 'প্রাতঃকালীন মাঙ্গলিক আচার',
        date: '11 Feb 2027',
        time: '8:00 AM',
        venue: 'Family Residence, Maniktala, Kolkata - 54',
        description:
          'পূর্বপুরুষদের স্মরণে বৈদিক মন্ত্রোচ্চারণ ও মঙ্গলঘট স্থাপনের মধ্য দিয়ে শুভ বিবাহের সূচনা।',
        attire: 'সাদা বা হালকা তসর',
      },
      {
        id: 'haldi-nandimukh',
        indexLabel: '02',
        dayId: 'day1',
        dayGroup: 'morning',
        title: 'গায়ে হলুদ / নান্নীমুখ',
        subtitle: 'শঙ্খধ্বনি ও হলুদ উৎসব',
        date: '11 Feb 2027',
        time: '10:00 AM',
        venue: 'Family Residence, Maniktala, Kolkata - 54',
        description:
          'গুরুজনদের আশীর্বাদে নান্নীমুখ ও কাঁচা হলুদ, রজনীগন্ধার মালায় রঙিন গায়ে হলুদের সকাল।',
        attire: 'বাসন্তী হলুদ ও লাল পাড় শাড়ি বা পাঞ্জাবি',
      },
      {
        id: 'bor-entry',
        indexLabel: '03',
        dayId: 'day1',
        dayGroup: 'evening',
        title: 'বর আগমন ও বরবরণ',
        subtitle: 'সন্ধ্যার বরবরণ ও আগমন',
        date: '11 Feb 2027',
        time: '6:30 PM',
        venue: 'Kankurgachi Abhijan Club, Kolkata - 700 054',
        description:
          'শঙ্খধ্বনি, উলুধ্বনি ও পঞ্চপ্রদীপের আলোয় সাদর বরবরণ ও বিবাহ আসরে বরের আগমন।',
        attire: 'বেনারসি, সিল্ক শাড়ি ও ধুতি-পাঞ্জাবি',
      },
      {
        id: 'malabodol-sindoor',
        indexLabel: '04',
        dayId: 'day1',
        dayGroup: 'evening',
        title: 'মালাবদল ও সিঁদুরদান',
        subtitle: 'শুভ পরিণয় · গোধূলি লগ্ন',
        date: '11 Feb 2027',
        time: '8:00 PM onwards',
        venue: 'Kankurgachi Abhijan Club, Kolkata - 700 054',
        description:
          'শুভ দৃষ্টি, রজনীগন্ধার মালাবদল, অগ্নিসাক্ষী করে সাত পাক ও পবিত্র সিঁদুরদানের মধ্য দিয়ে চিরন্তন বন্ধন।',
        attire: 'ঐতিহ্যবাহী উৎসবের সাজ',
      },
    ],
  },
];

export const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: 'b-1',
    name: 'অনির্বাণ ও সুদেষ্ণা চট্টোপাধ্যায়',
    relation: 'আত্মীয় · Kolkata',
    message:
      'সায়ন ও মধুমিতার নতুন জীবন ভালোবাসা, শ্রদ্ধা এবং অনাবিল আনন্দে ভরে উঠুক। তোমাদের শুভ পরিণয়ে আমাদের প্রাণভরা আশীর্বাদ রইল।',
    dateLabel: 'মাঘ, ১৪৩৩',
  },
  {
    id: 'b-2',
    name: 'Dr. Subhajit & Rituparna Sen',
    relation: 'Family Friends · Kolkata',
    message:
      'Wishing Sayan and Madhumita a lifetime of laughter, warmth, and cherished memories together. Looking forward to celebrating with both families at Kankurgachi.',
    dateLabel: 'Feb 2027',
  },
  {
    id: 'b-3',
    name: 'মৌসুমী ও প্রদীপ মুখার্জি',
    relation: 'শুভানুধ্যায়ী · Kolkata',
    message:
      'দুটি সুন্দর মনের এই পবিত্র মিলন চিরস্থায়ী হোক। সংসারের প্রতিটি দিন যেন আলোকিত ও মঙ্গলময় হয়।',
    dateLabel: 'মাঘ, ১৪৩৩',
  },
  {
    id: 'b-4',
    name: 'Ritam & Ankita Banerjee',
    relation: 'Friends · Kolkata',
    message:
      'From endless adda sessions to watching you two tie the knot—couldn’t be happier for you both! Save the extra rosogolla for us.',
    dateLabel: 'Feb 2027',
  },
];

export const WEDDING_COPY = {
  hero: {
    greetingLine1: '।। শ্রীশ্রী প্রজাপতয়ে নমঃ ।।',
    greetingLine2: 'বসাক ও ঘোষ পরিবারের সাদর আমন্ত্রণ — শুভবিবাহ।',
    title: 'বিয়ের নিমন্ত্রণ',
    ceremonyBadge: 'শুভবিবাহ',
    bengaliDate: '২৮শে মাঘ, ১৪৩৩',
    englishDate: '(11th February, 2027)',
    timeLine1: 'গোধূলি লগ্ন',
    timeLine2: 'Thursday Evening',
    venueLine1: 'Kankurgachi Abhijan Club',
    venueLine2: 'Phoolbagan, Kankurgachi, Kolkata - 700 054',
    closingBlessing: 'আপনাদের আগমন ও আশীর্বাদ একান্তভাবে কাম্য।',
  },
  saveTheDate: {
    kicker: 'শুভ দিনক্ষণ · ২৮শে মাঘ, ১৪৩৩',
    heading: 'শুভবিবাহের দিন',
    lead: 'Thursday, 11th February 2027 — একদিনব্যাপী শুভবিবাহ ও প্রীতিসম্মেলন। এই বিশেষ দিনটি ক্যালেন্ডারে চিহ্নিত করে রাখুন।',
    monthTitle: 'February 2027',
    bengaliMonth: 'মাঘ, ১৪৩৩',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    countdownHeadingUpcoming: 'শুভ লগ্নের অপেক্ষা',
    countdownHeadingPast: 'শুভ পরিণয়ের পর থেকে',
    daysLabel: 'Days',
    hoursLabel: 'Hours',
    minutesLabel: 'Mins',
    secondsLabel: 'Secs',
  },
  gallery: {
    kicker: 'শুভ স্মৃতির ঝলক · সায়ন ও মধুমিতা',
    heading: 'একসাথে পথচলার ঝলক',
    lead: 'ভালোবাসা, ঐতিহ্য এবং দুটি পরিবারের আনন্দের মুহূর্তে সাজানো আমাদের শুভ পরিণয়ের গল্প।',
    slides: [
      {
        id: 'couple-card',
        title: 'সায়ন ও মধুমিতা',
        subtitle: '২৮শে মাঘ, ১৪৩৩ · Kankurgachi, Kolkata',
      },
      {
        id: 'gaye-holud',
        title: 'শুভবিবাহ ও লগ্ন',
        subtitle: '11 Feb 2027 · গোধূলি লগ্ন',
      },
      {
        id: 'shubho-drishti',
        title: 'শুভ দৃষ্টি ও মালাবদল',
        subtitle: '11 Feb 2027 · Thursday Evening',
      },
      {
        id: 'saat-paak',
        title: 'প্রীতিসম্মেলন',
        subtitle: '11 Feb 2027 · Kankurgachi Abhijan Club',
      },
    ],
  },
  familyMessage: {
    kicker: '।। শ্রীশ্রী প্রজাপতয়ে নমঃ ।।',
    heading: 'পরিবারের সাদর আমন্ত্রণ',
    lead: 'Mr. Chandan Basak & Mrs. Ranu Basak cordially invite you to the Wedding & Reception of their son Sayan with Madhumita (D/o. Mr. Nepal Chandra Ghosh & Mrs. Nibedita Ghosh).',
    cardKicker: 'বিনীত / বিনীতা — বসাক পরিবার',
    cardTitle: 'সবিনয় নিবেদন',
    quote:
      '“পরম মঙ্গলময় শ্রী শ্রী প্রজাপতি ঋষির অশেষ কৃপায় মঙ্গল শঙ্খ আর মাঙ্গলিক সানাইয়ের সুরে সুর মিলিয়ে বৈদিক মন্ত্র উচ্চারণের মধ্য দিয়ে আগামী ২৮শে মাঘ, ১৪৩৩ (ইং ১১ই ফেব্রুয়ারি, ২০২৭) বৃহস্পতিবার আমাদের কনিষ্ঠ পুত্র কল্যাণীয় সায়নের সহিত মানিকতলা নিবাসী শ্রীযুক্ত নেপাল চন্দ্র ঘোষ মহাশয় ও শ্রীমতী নিবেদিতা ঘোষ মহাশয়ার দ্বিতীয়া কন্যা কল্যাণীয়া মধুমিতার শুভ পরিণয় সুসম্পন্ন হইবে। এতদুপলক্ষে উক্ত দিবসে সন্ধ্যায় আপনি সবান্ধব উপরি উল্লিখিত প্রাঙ্গণে উপস্থিত থাকিয়া নব দম্পতিকে আশীর্বাদ দানে বাধিত করিবেন।”',
    signature: '— ঊষারাণী বসাক, চন্দন বসাক ও রানু বসাক',
    dressCodeKicker: '।। পরিচিতি ও নিবাস ।।',
    dressCodeHeading: 'বসাক ও ঘোষ পরিবার',
    dressCodeLead:
      'পাত্র: সায়ন বসাক (১০০এ, মাণিকতলা মেন রোড, কলকাতা - ৫৪) · পাত্রী: মধুমিতা ঘোষ (৩এ, কাঁকুড়গাছি সেকেন্ড লেন, কলকাতা - ৫৪)',
  },
  events: {
    kicker: 'একদিনের মাঙ্গলিক অনুষ্ঠান · ২৮শে মাঘ, ১৪৩৩',
    heading: 'শুভ অনুষ্ঠানসূচি',
    lead: 'শুভবিবাহ ও মাঙ্গলিক আচার—Thursday, 11th February 2027-এর সময়সূচি দেখে নিন।',
  },
  venue: {
    kicker: 'প্রীতিসম্মেলন · Kankurgachi, Kolkata',
    heading: 'স্থান ও পথনির্দেশ',
    lead: 'কাঁকুড়গাছি গামী যে কোন বাস বা অটোতে কাঁকুড়গাছি পুরনো পোস্ট অফিস অথবা মুকুলবিথি স্কুল।',
    badgeLabel: 'প্রীতিসম্মেলন',
    hallName: 'Kankurgachi Abhijan Club',
    addressFull: '8, Ramkrishna Sarani Road, Scheme VI-M, Phoolbagan, Kankurgachi, Kolkata - 700 054',
    landmarkText: 'কাঁকুড়গাছি পুরনো পোস্ট অফিস অথবা মুকুলবিথি স্কুল (Bus / Auto)',
    timingText: '২৮শে মাঘ, ১৪৩৩ (11th February, 2027) · Thursday Evening (গোধূলি লগ্ন)',
    openMaps: 'Open in Google Maps',
    copyAddress: 'Copy Address',
    addressCopied: 'Address Copied',
  },
  rsvp: {
    kicker: 'আগমনী বার্তা ও আশীর্বাদ',
    heading: 'উপস্থিতি জানান ও আশীর্বাদ দিন',
    lead: 'আপনাদের আগমনের সংবাদ জানালে আমাদের আতিথেয়তার আয়োজন আরও সুন্দর হবে।',
    formTitle: 'উপস্থিতি নিশ্চিতকরণ',
    nameLabel: 'আপনার নাম',
    namePlaceholder: 'যেমন: সুব্রত বন্দ্যোপাধ্যায়',
    contactLabel: 'ফোন নম্বর বা ইমেইল',
    contactPlaceholder: '+91 98300 XXXXX or email@example.com',
    attendanceLabel: 'আপনি কি উপস্থিত থাকছেন?',
    attendingYes: 'Joyfully Attending',
    attendingWishes: 'Sending Warm Blessings',
    guestsLabel: 'অতিথির সংখ্যা',
    mealLabel: 'আহারের পছন্দ',
    mealTraditional: 'ঐতিহ্যবাহী বাঙালি (আমিষ ও নিরামিষ)',
    mealVeg: 'সম্পূর্ণ নিরামিষ',
    noteLabel: 'নবদম্পতির জন্য আশীর্বাদ বা বার্তা (ঐচ্ছিক)',
    notePlaceholder: 'সায়ন ও মধুমিতার জন্য আপনার শুভেচ্ছা লিখুন...',
    submitBtn: 'Send RSVP & Wishes',
    confirmedTitle: 'আপনার বার্তা সাদরে গৃহীত হয়েছে',
    confirmedSub: 'আমাদের শুভ অনুষ্ঠানে আপনার উপস্থিতি ও ভালোবাসার জন্য অশেষ ধন্যবাদ।',
    editResponse: 'Edit Response',
    validationError: 'অনুগ্রহ করে আপনার নাম এবং একটি সঠিক ফোন নম্বর বা ইমেইল লিখুন।',
    blessingsHeading: 'প্রিয়জনদের আশীর্বাদ',
    blessingsCountSuffix: 'টি শুভেচ্ছা বার্তা',
    writeWishTitle: 'শুধু শুভেচ্ছা বার্তা লিখুন',
    wishRelationPlaceholder: 'সম্পর্ক ও শহর (যেমন: বন্ধু · Kolkata)',
    wishSubmitBtn: 'Post Blessing',
    wishAddedToast: 'আশীর্বাদ যুক্ত হয়েছে',
    defaultGuestRelation: 'আমন্ত্রিত অতিথি',
    defaultWellWisherRelation: 'শুভানুধ্যায়ী',
    justNowLabel: 'এইমাত্র',
  },
  footer: {
    contactKicker: 'বসাক ও ঘোষ পরিবারের পক্ষ থেকে সাদর আমন্ত্রণ',
    contactOneLabel: '+91 XXXXX XXXXX (Basak Family)',
    contactOneHref: 'tel:+91XXXXXXXXXX',
    contactTwoLabel: '+91 XXXXX XXXXX (Ghosh Family)',
    contactTwoHref: 'tel:+91XXXXXXXXXX',
    blessing: 'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
    families: 'ঊষারাণী বসাক, চন্দন বসাক ও রানু বসাক · Kankurgachi, Kolkata - 700 054',
    backToTop: 'Back to Top',
    studioCredit: 'THE PHOTOGRAPHER HOUSE',
  },
} as const;
