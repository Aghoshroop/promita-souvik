import type { Language } from "@/config/site-config";

export const TRANSLATIONS = {
  header: {
    brandSubtitle: {
      bn: "শুভ বিবাহ • ২৯ জানুয়ারি, ২০২৭",
      en: "Shubho Bibaho • 29 January 2027",
    },
    languageAriaLabel: {
      bn: "ভাষা পরিবর্তন করুন",
      en: "Switch language",
    },
  },
  footer: {
    note: {
      bn: "সাদর আমন্ত্রণে — ঘোষ ও চৌধুরী পরিবার",
      en: "Warmly Invited — The Ghosh & Chowdhury Families",
    },
    copyright: {
      bn: "প্রমিতা ঘোষ × সৌভিক চৌধুরী • ২৯ জানুয়ারি, ২০২৭",
      en: "Promita Ghosh × Souvik Chowdhury • 29 January 2027",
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
        bn: "ঘোষপাড়া, সোদপুর নিবাসী শ্রী প্রবীর ঘোষ ও শ্রীমতী মিঠু ঘোষের আদরের কন্যা। নতুন জীবনের শুভ সূচনায় আপনাদের সকলের স্নেহ ও আশীর্বাদ একান্ত কাম্য।",
        en: "Beloved daughter of Mr. Prabir Ghosh & Mrs. Mithu Ghosh of Ghoshpara, Sodepur. Seeking your warmth, love, and blessings at the beginning of a new chapter.",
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
        en: "Souvik Chowdhury",
      },
      secondaryName: {
        bn: "Souvik Chowdhury",
        en: "সৌভিক চৌধুরী",
      },
      description: {
        bn: "খড়কুশমা, গড়বেতা নিবাসী শ্রী তুষার চৌধুরী ও শ্রীমতী শম্পা চৌধুরীর একমাত্র পুত্র। যুগল জীবনের শুভ পথচলায় আপনাদের সকলের শুভকামনা কাম্য।",
        en: "Only son of Mr. Tusar Choudhary & Mrs. Shampa Chowdhury of Kharkushma, Garhbeta. Looking forward to celebrating this auspicious union surrounded by loved ones.",
      },
    },
    familiesSection: {
      title: {
        bn: "দুই বাড়ির গল্প আজ এক ফ্রেমে",
        en: "Two Families United Today",
      },
      brideSideLabel: {
        bn: "পাত্রী পক্ষ",
        en: "The Bride's Side",
      },
      groomSideLabel: {
        bn: "পাত্র পক্ষ",
        en: "The Groom's Side",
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
      residenceLabel: {
        bn: "নিবাস",
        en: "Residence",
      },
      inviterLabel: {
        bn: "বিনীত",
        en: "With Warm Regards",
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
        bn: "শুভ বিবাহ • ১৪ই মাঘ, ১৪৩৩",
        en: "THE WEDDING DAY • 14 MAGH 1433",
      },
      monthYear: {
        bn: "জানুয়ারি ২০২৭",
        en: "JANUARY 2027",
      },
      dayNumber: {
        bn: "২৯",
        en: "29",
      },
      dayOfWeek: {
        bn: "শুক্রবার",
        en: "Friday",
      },
      timingPending: {
        bn: "সময়: সন্ধ্যা ৭ ঘটিকায়",
        en: "Time: 7:00 PM (Evening)",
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
        bn: "বিবাহ বাসর: প্রভাসিনী ব্যাঙ্কোয়েট, এইচ বি টাউন, সোদপুর • সন্ধ্যা ৭ ঘটিকায়",
        en: "Venue: Prabhasini Banquet, HB Town, Sodepur • 7:00 PM (Evening)",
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
        bn: "সবিনয় নিবেদন",
        en: "With Warmth & Blessings",
      },
      letterBody: {
        bn: "প্রজাপতি ঋষির আশীর্বাদে মঙ্গলময় ও মাঙ্গলিক সানাইয়ের সুরে সুর মিলিয়ে আগামী ১৪ই মাঘ, ১৪৩৩ (ইং ২৯শে জানুয়ারি, ২০২৭) শুক্রবার আমার ভ্রাতা শ্রী প্রবীর ঘোষ ও ভ্রাতৃবধূ শ্রীমতী মিঠু ঘোষ-এর কন্যা কল্যাণীয়া প্রমিতা-র সহিত খড়কুশমা নিবাসী শ্রী তুষার চৌধুরী মহাশয় ও শ্রীমতী শম্পা চৌধুরী মহাশয়ার একমাত্র পুত্র কল্যাণীয় সৌভিক-এর শুভ পরিণয় সুসম্পন্ন হইবে। প্রতিদুপলক্ষে উক্ত দিবসে সন্ধ্যায় \"প্রভাসিনী অনুষ্ঠান ভবনে\" উপস্থিত হইয়া নব-দম্পতিকে আশীর্বাদ দানে ধন্য করিবেন। পত্রদ্বারা নিমন্ত্রণ ত্রুটি মার্জনীয়।",
        en: "With the blessings of Lord Prajapati and to the auspicious melody of the shehnai, we joyfully invite you and your family to celebrate the wedding of Promita & Souvik on Friday, 29 January 2027 (14 Magh 1433) at 7:00 PM in Prabhasini Banquet, Indraloke, HB Town, Natagarh, Sodepur. Your presence and blessings will make the occasion complete. Kindly excuse this invitation by letter.",
      },
      letterPendingNote: {
        bn: "বিনীত: শ্রী প্রদীপ ঘোষ (বড় জেঠু) • বিবাহ বাসর: প্রভাসিনী ব্যাঙ্কোয়েট, এইচ বি টাউন, সোদপুর (সন্ধ্যা ৭ ঘটিকায়)",
        en: "With warm regards: Shri Pradip Ghosh (Eldest paternal uncle of the bride) • Prabhasini Banquet, Sodepur (7:00 PM)",
      },
      closeLabel: {
        bn: "বন্ধ করুন",
        en: "Close Letter",
      },
    },
    momentsSection: {
      eyebrow: {
        bn: "ছোট্ট মিষ্টি মুহূর্ত",
        en: "Cherished Moments",
      },
      title: {
        bn: "আমাদের গল্প",
        en: "Our Story",
      },
      photoPending: {
        bn: "যুগল আলোকচিত্র শীঘ্রই যুক্ত হবে",
        en: "Couple Photo — Coming Soon",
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
      moments: { bn: "আমাদের গল্প", en: "Our Story" },
      invitationLetter: { bn: "নিমন্ত্রণপত্র", en: "Invitation" },
      schedule: { bn: "অনুষ্ঠান সূচি", en: "Schedule" },
      venue: { bn: "বিবাহ বাসর", en: "Venue" },
      rsvp: { bn: "আসবেন কিন্তু!", en: "RSVP" },
    },
    upcomingNote: {
      bn: "সাদর আমন্ত্রণে — ঘোষ ও চৌধুরী পরিবার • প্রভাসিনী ব্যাঙ্কোয়েট, এইচ বি টাউন, সোদপুর",
      en: "Warmly Invited — The Ghosh & Chowdhury Families • Prabhasini Banquet, HB Town, Sodepur",
    },
  },
} as const;

export function pickText(
  entry: { bn: string; en: string },
  language: Language
): string {
  return entry[language];
}
