import type { Language } from "@/config/site-config";

export const TRANSLATIONS = {
  header: {
    brandSubtitle: {
      bn: "শুভ বিবাহ • ২৫ জানুয়ারি, ২০২৭",
      en: "Shubho Bibaho • 25 January 2027",
    },
    phaseBadge: {
      bn: "পর্ব ০১ • নকশা ভিত্তি",
      en: "Phase 01 • Design System",
    },
    languageAriaLabel: {
      bn: "ভাষা পরিবর্তন করুন",
      en: "Switch language",
    },
  },
  hero: {
    eyebrow: {
      bn: "পর্ব ০১ — দৃশ্যমান ভিত্তি ও ঐতিহ্যবাহী বাঙালি স্থাপত্য",
      en: "Phase 01 — Design Foundation & Visual Architecture",
    },
    coupleLine: {
      bn: "প্রমিতা ঘোষ  ও  সৌভিক চৌধুরী",
      en: "Promita Ghosh  &  Souvik Chowdhuri",
    },
    tagline: {
      bn: "বাঙালিয়ানার উষ্ণতা, সনাতন আলপনা ও হাতে গড়া আমন্ত্রণপত্রের মেলবন্ধনে একটি স্বতন্ত্র ডিজিটাল বিবাহ স্মারক।",
      en: "An individually crafted Bengali digital wedding invitation uniting ancestral warmth, traditional alpana artistry, and refined editorial design.",
    },
    primaryCta: {
      bn: "নকশা পদ্ধতি দেখুন",
      en: "Explore Design System",
    },
    secondaryCta: {
      bn: "প্রতীক ও আলপনা",
      en: "View Cultural Motifs",
    },
    metaChips: {
      dateLabel: { bn: "শুভ দিন", en: "Wedding Date" },
      venueLabel: { bn: "বিবাহ বাসর", en: "Venue" },
      musicLabel: { bn: "আবহ সংগীত", en: "Music" },
      rsvpLabel: { bn: "উপস্থিতি বার্তা", en: "RSVP" },
      enabledValue: { bn: "সক্রিয় (পর্ব ২+)", en: "Enabled (Upcoming)" },
      pendingVenue: { bn: "নির্ধারিত হবে", en: "Pending" },
    },
  },
  palette: {
    eyebrow: {
      bn: "রঙের সনাতন ব্যাকরণ",
      en: "Official Color System",
    },
    title: {
      bn: "সিঁদুর লাল, প্রাচীন সোনালি ও হাতির দাঁতের ভারসাম্য",
      en: "Vermilion Red, Antique Gold & Warm Ivory",
    },
    description: {
      bn: "বিবাহের পবিত্র লাল রঙের সাথে সোনালি কারুকাজ ও হাতির দাঁতের প্রশান্তির পরিমিত সমন্বয়—যাতে প্রতিটি বিভাগ নিজস্ব মর্যাদায় উজ্জ্বল থাকে।",
      en: "Centralized CSS design tokens balancing sacred Bengali vermilion with breathable ivory parchment and hand-burnished antique gold accents.",
    },
  },
  typography: {
    eyebrow: {
      bn: "দ্বিভাষিক অক্ষরশৈলী",
      en: "Bilingual Typography System",
    },
    title: {
      bn: "বাংলা ও ইংরেজি লিপির সুষম সহাবস্থান",
      en: "Harmonized Bengali & English Letterforms",
    },
    description: {
      bn: "বাংলা শিরোনামের জন্য Noto Serif Bengali ও সহায়ক পাঠ্যের জন্য Hind Siliguri; ইংরেজির জন্য Cormorant Garamond ও Inter—যুক্তাক্ষর ও মাত্রার নিখুঁত বিন্যাসসহ।",
      en: "Noto Serif Bengali and Hind Siliguri serve Bengali script exclusively with generous line-heights for conjuncts, paired with Cormorant Garamond and Inter for English.",
    },
    bengaliCardTitle: {
      bn: "বাংলা অক্ষরশৈলীর নমুনা",
      en: "Bengali Script Specimen",
    },
    englishCardTitle: {
      bn: "ইংরেজি অক্ষরশৈলীর নমুনা",
      en: "English Script Specimen",
    },
    bengaliSpecimenHeading: {
      bn: "শুভ বিবাহে সাদর আমন্ত্রণ",
      en: "শুভ বিবাহে সাদর আমন্ত্রণ",
    },
    bengaliSpecimenBody: {
      bn: "মাঙ্গলিক শঙ্খধ্বনি, উলুধ্বনি ও প্রদীপের স্নিগ্ধ আলোয় প্রমিতা ঘোষ এবং সৌভিক চৌধুরীর নবজীবনের শুভ সূচনায় আপনাদের সাদর উপস্থিতি একান্ত কাম্য।",
      en: "মাঙ্গলিক শঙ্খধ্বনি, উলুধ্বনি ও প্রদীপের স্নিগ্ধ আলোয় প্রমিতা ঘোষ এবং সৌভিক চৌধুরীর নবজীবনের শুভ সূচনায় আপনাদের সাদর উপস্থিতি একান্ত কাম্য।",
    },
    conjunctCheckLabel: {
      bn: "যুক্তাক্ষর ও স্বরচিহ্ন পরীক্ষা: ক্ষ, জ্ঞ, শঙ্খ, মঙ্গলঘট, চৌধুরী, ২০২৭।",
      en: "Conjunct & vowel-sign clarity: ক্ষ, জ্ঞ, শঙ্খ, মঙ্গলঘট, চৌধুরী, ২০২৭।",
    },
    englishSpecimenHeading: {
      bn: "A Celebration of Love & Heritage",
      en: "A Celebration of Love & Heritage",
    },
    englishSpecimenBody: {
      bn: "With warmth and reverence for Bengali wedding traditions, we invite you to mark 25 January 2027 as Promita Ghosh and Souvik Chowdhuri begin a new chapter together.",
      en: "With warmth and reverence for Bengali wedding traditions, we invite you to mark 25 January 2027 as Promita Ghosh and Souvik Chowdhuri begin a new chapter together.",
    },
  },
  ornaments: {
    eyebrow: {
      bn: "বাঙালি ঐতিহ্যের অলংকরণ",
      en: "Handcrafted Cultural SVG Motifs",
    },
    title: {
      bn: "আলপনা, মঙ্গলঘট, শঙ্খ ও পদ্মফুল",
      en: "Alpana, Mangal Ghat, Shankha & Sacred Motifs",
    },
    description: {
      bn: "প্রতিটি সনাতন প্রতীক স্বচ্ছ ব্যাকগ্রাউন্ডযুক্ত ভেক্টর চিত্রে নির্মিত, যাতে মোবাইল ও ডেস্কটপ—সকল পর্দায় নিখুঁত ও হালকা থাকে।",
      en: "Custom transparent-background vector illustrations crafted for crisp rendering on every mobile and desktop screen with lightweight CSS motion.",
    },
    motifs: {
      alpana: { bn: "বাঙালি আলপনা", en: "Traditional Alpana" },
      mandala: { bn: "মণ্ডল নকশা", en: "Ceremonial Mandala" },
      lotus: { bn: "পদ্মফুল", en: "Sacred Lotus" },
      shankha: { bn: "মঙ্গল শঙ্খ", en: "Shankha (Conch)" },
      mangalGhat: { bn: "মঙ্গল ঘট", en: "Mangal Ghat" },
      diya: { bn: "মাটির প্রদীপ", en: "Lit Diya" },
      dhunuchi: { bn: "ধুনুচি", en: "Dhunuchi" },
      marigold: { bn: "গাঁদা ফুলের মালা", en: "Marigold Garland" },
    },
    dividersLabel: {
      bn: "বিভাজক ও বর্ডার নমুনা",
      en: "Ornamental Dividers & Borders",
    },
  },
  components: {
    eyebrow: {
      bn: "পুনর্ব্যবহারযোগ্য উপাদান",
      en: "Reusable UI & Placeholder System",
    },
    title: {
      bn: "বোতাম, ফটো ফ্রেম ও তথ্য সংরক্ষক",
      en: "Buttons, Portrait Placeholders & Data Anchors",
    },
    description: {
      bn: "প্রকৃত আলোকচিত্র, পরিবারের বিবরণ এবং অনুষ্ঠানের তথ্য যুক্ত না হওয়া পর্যন্ত সংযত ও সুশৃঙ্খল প্লেসহোল্ডার ব্যবহৃত হয়েছে।",
      en: "Composed UI primitives and dignified placeholders ready for Promita & Souvik's authentic photographs, venue, and family details in upcoming phases.",
    },
    buttonsGroupTitle: {
      bn: "বিবাহ বোতাম শৈলী",
      en: "Wedding Button Variants",
    },
    placeholdersTitle: {
      bn: "কনে ও বরের আলোকচিত্র ফ্রেম (অপেক্ষমাণ)",
      en: "Bride & Groom Portrait Placeholders (Pending Upload)",
    },
    dataStatusTitle: {
      bn: "কেন্দ্রীয় তথ্যের বর্তমান অবস্থা",
      en: "Centralized Wedding Data Readiness",
    },
  },
  surfaces: {
    eyebrow: {
      bn: "বিভাগীয় পটভূমির ছন্দ",
      en: "Alternating Section Surface Rhythm",
    },
    title: {
      bn: "লাল ও শুভ্র পটভূমির ছন্দময় বিন্যাস",
      en: "Balanced Red & Ivory Section Alternation",
    },
    description: {
      bn: "সম্পূর্ণ ওয়েবসাইটকে একরঙা না রেখে লাল, গাঢ় লাল, হাতির দাঁত ও উষ্ণ ক্রিমের পর্যায়ক্রমিক বিন্যাস।",
      en: "Demonstrating how alternating vermilion red, deep red, ivory, and warm cream surfaces create editorial pacing across mobile and desktop viewports.",
    },
    sampleCards: {
      ivory: {
        title: { bn: "হাতির দাঁত পটভূমি", en: "Ivory Parchment Surface" },
        body: {
          bn: "দীর্ঘ আমন্ত্রণ বার্তা, পারিবারিক পরিচিতি ও অনুষ্ঠান সূচির জন্য প্রশান্ত পাঠযোগ্যতা।",
          en: "Ideal for family introductions, schedules, and long-form invitation letters with warm contrast.",
        },
      },
      cream: {
        title: { bn: "উষ্ণ ক্রিম পটভূমি", en: "Warm Cream Surface" },
        body: {
          bn: "গৌণ তথ্য কার্ড, ভেন্যু নির্দেশিকা ও আরএসভিপি অংশের জন্য কোমল স্তরবিন্যাস।",
          en: "Designed for secondary cards, venue guides, and upcoming RSVP sections with soft depth.",
        },
      },
      vermilion: {
        title: { bn: "সিঁদুর লাল পটভূমি", en: "Vermilion Red Surface" },
        body: {
          bn: "শুভ বিবাহের মূল ঘোষণা, কনে-বর পরিচিতি ও উৎসবের প্রধান মুহূর্তগুলোর জন্য।",
          en: "Reserved for hero moments, couple announcements, and sacred ceremonial highlights.",
        },
      },
      deepRed: {
        title: { bn: "গাঢ় বিবাহ লাল পটভূমি", en: "Deep Wedding Red Surface" },
        body: {
          bn: "উপসংহার, আশীর্বাদ বার্তা ও সোনালি কারুকাজ ফুটিয়ে তোলার জন্য রাজকীয় ভিত্তি।",
          en: "Anchors closing blessings, interactive envelope reveals, and luminous gold filigree.",
        },
      },
    },
  },
  footer: {
    note: {
      bn: "পর্ব ০১ সম্পন্ন — পরবর্তী পর্ব: ইন্টারেক্টিভ বিবাহের খাম ও উদ্বোধনী অভিজ্ঞতা।",
      en: "Phase 01 Foundation Ready — Next: Phase 02 Interactive Wedding Envelope & Opening Experience.",
    },
    copyright: {
      bn: "প্রমিতা ঘোষ × সৌভিক চৌধুরী • ২৫ জানুয়ারি, ২০২৭",
      en: "Promita Ghosh × Souvik Chowdhuri • 25 January 2027",
    },
  },
  invitation: {
    envelope: {
      topLabel: {
        bn: "সাদর আমন্ত্রণ",
        en: "Cordially Invited",
      },
      sealLine1: {
        bn: "শুভ",
        en: "Shubho",
      },
      sealLine2: {
        bn: "পরিণয়",
        en: "Porinoy",
      },
      coupleCaption: {
        bn: "প্রমিতা ও সৌভিক",
        en: "Promita & Souvik",
      },
      tapHint: {
        bn: "খুলতে সীলমোহরে স্পর্শ করুন",
        en: "Tap the seal to open",
      },
      openAriaLabel: {
        bn: "প্রমিতা ও সৌভিকের বিবাহের আমন্ত্রণপত্র খুলুন",
        en: "Open Promita and Souvik's wedding invitation",
      },
      replayLabel: {
        bn: "আমন্ত্রণ খাম",
        en: "Envelope",
      },
      musicOn: {
        bn: "সংগীত",
        en: "Music",
      },
      musicMuted: {
        bn: "নিঃশব্দ",
        en: "Muted",
      },
      musicToggleAria: {
        bn: "আবহ সংগীত চালু বা বন্ধ করুন",
        en: "Toggle background wedding music",
      },
    },
    hero: {
      invocation: {
        bn: "॥ শুভ পরিণয় ॥",
        en: "॥ Shubho Porinoy ॥",
      },
      brideFirst: {
        bn: "প্রমিতা",
        en: "Promita",
      },
      groomFirst: {
        bn: "সৌভিক",
        en: "Souvik",
      },
      subtitle: {
        bn: "দুটি মন, দুটি পরিবার — আপনাদের সাদর আশীর্বাদে শুরু হচ্ছে এক নতুন পথচলা",
        en: "Two hearts, two families — beginning a new journey with your love and blessings",
      },
      scrollHint: {
        bn: "নিচে স্ক্রল করুন",
        en: "Scroll Down",
      },
    },
    brideSection: {
      eyebrow: {
        bn: "আমাদের আদরের কনে",
        en: "The Beloved Bride",
      },
      fullName: {
        bn: "প্রমিতা ঘোষ",
        en: "Promita Ghosh",
      },
      secondaryName: {
        bn: "Promita Ghosh",
        en: "প্রমিতা ঘোষ",
      },
      description: {
        bn: "ঘোষ পরিবারের আদরের কন্যা। নতুন জীবনের শুভ সূচনায় আপনাদের সকলের স্নেহ ও আশীর্বাদ একান্ত কাম্য।",
        en: "Beloved daughter of the Ghosh family. Seeking your warmth, love, and blessings at the beginning of a new chapter.",
      },
      nextLabel: {
        bn: "বর পরিচিতি দেখুন",
        en: "Meet the Groom",
      },
    },
    groomSection: {
      eyebrow: {
        bn: "আমাদের স্নেহের বর",
        en: "The Beloved Groom",
      },
      fullName: {
        bn: "সৌভিক চৌধুরী",
        en: "Souvik Chowdhuri",
      },
      secondaryName: {
        bn: "Souvik Chowdhuri",
        en: "সৌভিক চৌধুরী",
      },
      description: {
        bn: "চৌধুরী পরিবারের স্নেহের পুত্র। নতুন অধ্যায় ও যুগল জীবনের পথচলায় আপনাদের সকলের শুভকামনা কাম্য।",
        en: "Beloved son of the Chowdhuri family. Looking forward to celebrating this auspicious union surrounded by loved ones.",
      },
    },
    familiesSection: {
      title: {
        bn: "দুই বাড়ির গল্প আজ এক ফ্রেমে",
        en: "Two Families United Today",
      },
      brideSideLabel: {
        bn: "কনে পক্ষ",
        en: "Bride's Side",
      },
      groomSideLabel: {
        bn: "বর পক্ষ",
        en: "Groom's Side",
      },
      fatherLabel: {
        bn: "পিতা",
        en: "Father",
      },
      motherLabel: {
        bn: "মাতা",
        en: "Mother",
      },
      brotherLabel: {
        bn: "ভ্রাতা",
        en: "Brother",
      },
      andLabel: {
        bn: "ও",
        en: "&",
      },
      pendingMembers: {
        bn: "পরিবারের সদস্যদের নাম ও বিবরণ শীঘ্রই যুক্ত হবে",
        en: "Family members' names & details — Pending",
      },
    },
    weddingDaySection: {
      eyebrow: {
        bn: "সেই শুভ মুহূর্তের অপেক্ষায়",
        en: "Awaiting the Auspicious Moment",
      },
      title: {
        bn: "শুভ দিন",
        en: "The Wedding Day",
      },
      cardHeader: {
        bn: "শুভ বিবাহ",
        en: "THE WEDDING DAY",
      },
      monthYear: {
        bn: "জানুয়ারি ২০২৭",
        en: "JANUARY 2027",
      },
      dayNumber: {
        bn: "২৫",
        en: "25",
      },
      dayOfWeek: {
        bn: "সোমবার",
        en: "Monday",
      },
      timingPending: {
        bn: "লগ্ন সময় — নির্ধারিত হবে",
        en: "Ceremony Timing — Pending",
      },
      countingEyebrow: {
        bn: "অপেক্ষার প্রহর গুনছি",
        en: "Counting Down Together",
      },
      countingHeading: {
        bn: "আর মাত্র...",
        en: "Only Remaining...",
      },
      units: {
        days: { bn: "দিন", en: "Days" },
        hours: { bn: "ঘণ্টা", en: "Hours" },
        minutes: { bn: "মিনিট", en: "Minutes" },
        seconds: { bn: "সেকেন্ড", en: "Seconds" },
      },
      venuePendingNote: {
        bn: "স্থান: প্রবাসিনী ব্যাঙ্কোয়েট, সোদপুর • লগ্ন সময় শীঘ্রই যুক্ত হবে",
        en: "Venue: Pravashini Banquet, Sodepur • Ceremony timing pending",
      },
      addToCalendar: {
        bn: "ক্যালেন্ডারে যোগ করুন",
        en: "Add to Calendar",
      },
    },
    formalInvitationSection: {
      title: {
        bn: "নিমন্ত্রণপত্র",
        en: "Formal Invitation",
      },
      tapHint: {
        bn: "খুলতে সীলমোহরে স্পর্শ করুন",
        en: "Tap the seal to read the letter",
      },
      openAriaLabel: {
        bn: "বিবাহের আনুষ্ঠানিক নিমন্ত্রণপত্র খুলুন",
        en: "Open the formal wedding invitation letter",
      },
      letterHeading: {
        bn: "শুভ বিবাহে সাদর আমন্ত্রণ",
        en: "With Warmth & Blessings",
      },
      letterBody: {
        bn: "শ্রীশ্রীপ্রজাপতয়ে নমঃ। আগামী ২৫ জানুয়ারি, ২০২৭ (সোমবার) প্রমিতা ঘোষ এবং সৌভিক চৌধুরীর শুভ পরিণয় উপলক্ষে আপনাদের সাদর উপস্থিতি ও আন্তরিক আশীর্বাদ একান্ত কাম্য।",
        en: "With the blessings of both the Ghosh and Chowdhuri families, we cordially invite you to grace the wedding ceremony of Promita Ghosh and Souvik Chowdhuri on Monday, 25 January 2027.",
      },
      letterPendingNote: {
        bn: "বিবাহ বাসর: প্রবাসিনী ব্যাঙ্কোয়েট, সোদপুর • বিস্তারিত সময়সূচি শীঘ্রই যুক্ত হবে।",
        en: "Venue: Pravashini Banquet, Sodepur • Detailed ceremony timings will be updated soon.",
      },
      closeLabel: {
        bn: "বন্ধ করুন",
        en: "Close Letter",
      },
    },
    scheduleSection: {
      eyebrow: {
        bn: "মাঙ্গলিক দিনসূচি",
        en: "Wedding Itinerary",
      },
      title: {
        bn: "অনুষ্ঠান সূচি",
        en: "Ceremony Schedule",
      },
    },
    venueSection: {
      eyebrow: {
        bn: "আমাদের ঠিকানা",
        en: "The Venue",
      },
      title: {
        bn: "কোথায় দেখা হবে?",
        en: "Where We Celebrate",
      },
      cardEyebrow: {
        bn: "বিবাহ বাসর",
        en: "THE WEDDING VENUE",
      },
      directionsPending: {
        bn: "গুগল ম্যাপে দিকনির্দেশনা",
        en: "Open Directions",
      },
      mapPlaceholderTitle: {
        bn: "বিবাহ বাসর অবস্থান",
        en: "Wedding Venue Location",
      },
      mapPlaceholderSubtitle: {
        bn: "গুগল ম্যাপে লাইভ অবস্থান ও রুট দেখতে নিচের বোতামে ক্লিক করুন",
        en: "Open Google Maps to view live location & route",
      },
      openLiveMap: {
        bn: "লাইভ ম্যাপ খুলুন",
        en: "Open Live Map",
      },
    },
    rsvpSection: {
      eyebrow: {
        bn: "একটি আন্তরিক অনুরোধ",
        en: "A Heartfelt Request",
      },
      title: {
        bn: "আসবেন কিন্তু!",
        en: "Please Do Grace Us!",
      },
      body: {
        bn: "আমাদের এই বিশেষ দিনে আপনাদের স্নেহময় উপস্থিতি ও আন্তরিক আশীর্বাদ আমাদের নতুন পথচলাকে আরও সুন্দর করে তুলবে।",
        en: "Your warm presence and heartfelt blessings on our wedding day will make the beginning of our journey truly unforgettable.",
      },
      blessingLine: {
        bn: "আপনাদের ভালোবাসা ও আশীর্বাদ নিয়ে পাশে থাকার সাদর অনুরোধ রইল।",
        en: "We look forward to celebrating together with your love and blessings.",
      },
      ctaButton: {
        bn: "উপস্থিতি / শুভেচ্ছা বার্তা দিন",
        en: "Send Wishes & RSVP",
      },
      modalTitle: {
        bn: "শুভেচ্ছা ও উপস্থিতি বার্তা",
        en: "Wishes & Attendance Preview",
      },
      modalNote: {
        bn: "পর্ব ০৩-এ সম্পূর্ণ আরএসভিপি সংরক্ষণ সক্রিয় করা হবে। এখন আপনি পূর্বরূপ দেখতে পারেন।",
        en: "Full RSVP backend persistence will be connected in an upcoming phase. Preview UI shown below.",
      },
      namePlaceholder: {
        bn: "আপনার নাম লিখুন",
        en: "Your Full Name",
      },
      attendingLabel: {
        bn: "অংশগ্রহণ",
        en: "Attendance",
      },
      attendingYes: {
        bn: "উপস্থিত থাকব",
        en: "Joyfully Attending",
      },
      attendingBlessings: {
        bn: "আশীর্বাদ পাঠাচ্ছি",
        en: "Sending Blessings",
      },
      wishesPlaceholder: {
        bn: "প্রমিতা ও সৌভিকের জন্য শুভেচ্ছা বার্তা...",
        en: "Warm wishes for Promita & Souvik...",
      },
      submitPreview: {
        bn: "বার্তা নিশ্চিত করুন",
        en: "Confirm Preview",
      },
      submittedTitle: {
        bn: "আন্তরিক ধন্যবাদ!",
        en: "Thank You Warmly!",
      },
      submittedNote: {
        bn: "আপনার শুভেচ্ছা বার্তার পূর্বরূপ প্রস্তুত। চূড়ান্ত ভেন্যু ও আরএসভিপি চালুর পর এটি সংরক্ষিত হবে।",
        en: "Preview recorded locally. Full submission will go live once venue & RSVP backend are connected.",
      },
      closeButton: {
        bn: "বন্ধ করুন",
        en: "Close",
      },
    },
    navDots: {
      hero: { bn: "শুভ সূচনা", en: "Welcome" },
      bride: { bn: "কনে পরিচিতি", en: "The Bride" },
      groom: { bn: "বর পরিচিতি", en: "The Groom" },
      families: { bn: "দুই পরিবার", en: "Families" },
      weddingDay: { bn: "শুভ দিন", en: "Wedding Day" },
      invitationLetter: { bn: "নিমন্ত্রণপত্র", en: "Invitation" },
      schedule: { bn: "অনুষ্ঠান সূচি", en: "Schedule" },
      venue: { bn: "বিবাহ বাসর", en: "Venue" },
      rsvp: { bn: "আসবেন কিন্তু!", en: "RSVP" },
    },
    upcomingNote: {
      bn: "বিবাহ বাসর ও অন্যান্য মাঙ্গলিক অনুষ্ঠানের বিস্তারিত তথ্য পরবর্তী পর্যায়ে যুক্ত হবে।",
      en: "Venue details and additional ceremony schedules will be added soon.",
    },
    designSystemLink: {
      bn: "নকশা পদ্ধতি (পর্ব ০১)",
      en: "Design System (Phase 01)",
    },
  },
} as const;

export function pickText(
  entry: { bn: string; en: string },
  language: Language
): string {
  return entry[language];
}
