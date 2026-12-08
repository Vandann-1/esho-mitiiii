export interface NavStep {
  step: number;
  path: string;
  label: string;
  shortLabel: string;
  emoji: string;
  subtitle: string;
}

export const SITE_META = {
  title: "HEY MUSKKI... ❤️",
  subtitle: "A little world, a little apology, and a lot of feelings.",
  credit: "Created with love and honesty by Vandan.",
};

export const NAV_STEPS: NavStep[] = [
  {
    step: 1,
    path: "/",
    label: "Hello Muskki",
    shortLabel: "Hello",
    emoji: "🐼",
    subtitle: "A little smile to start",
  },
  {
    step: 2,
    path: "/sorry",
    label: "Muskki I'm Sorry",
    shortLabel: "Sorry",
    emoji: "🥺",
    subtitle: "From my heart, without excuses",
  },
  {
    step: 3,
    path: "/realizations",
    label: "What I Understood",
    shortLabel: "Realizations",
    emoji: "🌙",
    subtitle: "Late-night thoughts & growth",
  },
  {
    step: 4,
    path: "/gift",
    label: "A Little Gift",
    shortLabel: "Gift",
    emoji: "🎁",
    subtitle: "Wishes, a note & space for memories",
  },
  {
    step: 5,
    path: "/last-letter",
    label: "One Last Letter",
    shortLabel: "Letter",
    emoji: "💌",
    subtitle: "No pressure, just honesty",
  },
];

export const PAGE_1_CONTENT = {
  heading: "Hello Muskki... 🥺❤️",
  line1: "Ek chhoti si duniya banayi hai tere liye...",
  line2: "Will you take a little walk through it?",
  primaryButton: "Let's Go Muskki ♡",
  secondaryButton: "Thoda sa dekhu?",
  playfulSubtitle: "Warning: Thodi cuteness hai aur bohot saara sorry bhi.",
  peekTitle: "Ek chhota sa preview, sirf tere liye ♡",
  peekSubtitle:
    "Har page par thoda pyaar, thodi sachai, aur meri taraf se ek dil se sorry hai.",
};

export const PAGE_2_CONTENT = {
  heading: "Maaf Kar De Na Muskki...",
  subheading: "Sorry sorry 🥺❤️",
  primaryButton: "Maaf Kar De? 🥺",
  secondaryButton: "Ek baar aur sorry bolu?",
  maafClickMessage:
    "Koi jaldi nahi hai Muskki... bas itna jaan le ki main sach mein sharminda hoon aur tujhe khush dekhna chahta hoon. 🤍",
  bowBadge: "Muskki ke saamne jhuk kar sorry 🥺🌸",
  dynamicApologies: [
    "Sorry meri Muskki 🥺",
    "Galti meri thi Muskki ❤️",
    "Please meri baat ek baar sun lena",
    "Ab samajh raha hu Muskki",
    "Ek hug mil sakta hai? 🥺",
    "Maaf kar de na meri pyaari si Muskki",
    "Tumhari feelings mere liye sach mein matter karti hain 🤍",
    "Ab bina soche react nahi karunga Muskki",
  ],
  videoCaption: "Har baar jab dil se sorry bolne ka mann karta hai...",
  bearCaption: "Darwaze par khada hoon, haath mein ek phool aur sachai lekar 🌸",
};

export interface RealizationItem {
  id: number;
  title: string;
  reflection: string;
  tag: string;
}

export const PAGE_3_CONTENT = {
  heading: "Raaton Ne Kuch Baatein Samjha Di...",
  subheading:
    "Jab shor kam hota hai aur raat gehri hoti hai, tab samajh aata hai ki galti kahan thi aur kya badalna zaroori hai.",
  bearAlt: "Cute bear lying in bed thinking at night",
  realizations: [
    {
      id: 1,
      title: "I understood that love is not control.",
      reflection:
        "Pyaar ka matlab kisi ko baandhna ya apni insecurities ke hisaab se chalana nahi hota. Pyaar mein saamne wale ko khul kar saans lene ki azaadi hoti hai.",
      tag: "Freedom & Care",
    },
    {
      id: 2,
      title: "I understood that trust matters more than constant reassurance.",
      reflection:
        "Roz-roz saboot maangne se rishta mazboot nahi hota, balki thak jaata hai. Bharosa dil se hota hai, baar-baar poochne se nahi.",
      tag: "Quiet Trust",
    },
    {
      id: 3,
      title: "I understood that attention from everyone is not necessary.",
      reflection:
        "Mujhe apne andar hi sukoon dhoondhna seekhna hoga, bajaye iske ki har pal reassurance ya validation par depend rahoon.",
      tag: "Inner Calm",
    },
    {
      id: 4,
      title: "I understood that personal space deserves respect.",
      reflection:
        "Har insaan ko apna waqt, apna silence, aur apni space chahiye hoti hai. Usko respect karna doori nahi, maturity hoti hai.",
      tag: "Boundaries",
    },
    {
      id: 5,
      title: "I understood that being emotional does not excuse hurtful behaviour.",
      reflection:
        "Feelings strong hone ka matlab yeh nahi ki main gusse, overthinking ya panic mein kuch bhi bol doon jo tumhe hurt kare.",
      tag: "Accountability",
    },
    {
      id: 6,
      title: "I understood that actions matter more than promises.",
      reflection:
        "Meethi baatein sirf tab sach lagti hain jab roz ke behaviour mein woh badlav bina dikhaye nazar aaye.",
      tag: "Real Change",
    },
  ] as RealizationItem[],
  promiseTitle: "Vandan's Promise To Himself",
  promiseSubtitle:
    "Ye dikhane ke liye nahi, apne aap se kiya hua ek quiet commitment hai.",
  timelineItems: [
    {
      title: "Better emotional control.",
      detail:
        "React karne se pehle rukna, saans lena, aur apni emotions ko khud handle karna seekhna.",
    },
    {
      title: "Less overthinking.",
      detail:
        "Chhoti baaton ko dimaag mein bada drama na banana, aur sach aur darr mein farq samajhna.",
    },
    {
      title: "More trust.",
      detail:
        "Tumpar aur rishte par shanti se bharosa rakhna, bina unnecessary sawaalon ke bojh ke.",
    },
    {
      title: "Better communication.",
      detail:
        "Jo dil mein hai woh shaanti se kehna — bina taane, bina guilt trip, aur bina wall create kiye.",
    },
    {
      title: "Respecting boundaries.",
      detail:
        "Jab tumhe space ya time chahiye ho, usse bina ego ya panic ke poori izzat dena.",
    },
    {
      title: "Listening without immediately reacting.",
      detail:
        "Sirf apni baat prove karne ke liye nahi, balki tum sach mein kya feel kar rahi ho yeh samajhne ke liye sunna.",
    },
    {
      title: "Building a healthier version of himself.",
      detail:
        "Apni insecurities par khud kaam karna taaki mere saath rehna hamesha safe aur peaceful lage.",
    },
  ],
  promiseQuote:
    "Muskki, main tumse sirf ye nahi kehna chahta ki main badal jaunga. Main chahta hu ki tum kabhi mere actions mein woh change dekh sako jo main apne words mein bol raha hu.",
  princessTitle: "To My Muskki, My Princess...",
  princessWishes: [
    "I want to treat you with the respect and care you deserve.",
    "I want you to feel heard, valued and understood.",
    "I want to become a better man, not just a better boyfriend.",
    "I want to give you happiness, peace, respect and genuine effort.",
  ],
};

export const PAGE_4_CONTENT = {
  openingHeading: "Ek chhota sa surprise hai Muskki...",
  openingSubtitle:
    "Koi badi cheez nahi, bas kuch dil se chuni hui baatein aur duaayein tumhare liye.",
  openButton: "Open Your Gift 🎁",
  revealedBadge: "Tumhare liye khul gaya ♡",
  revealedHeading: "For You, Muskki 🌸",
  revealedIntro:
    "Har card, har phool, aur har jagah sirf tumhari muskaan aur sukoon ke liye hai.",
};

export const PAGE_5_CONTENT = {
  heading: "One Last Letter 💌",
  subtitle: "Aaram se padhna, bina kisi pressure ke.",
  envelopePrompt: "Dil ki kuch aakhri aur sabse sachi baatein...",
  openButton: "Read My Last Letter",
  closingLine: "Maaf Kar De Na Muskki... 🥺",
  ackButton: "I read everything ❤️",
  ackMessage:
    "Thank you for reading with an open heart, Muskaan. Take all the time and space you need — no rush, no pressure. 🤍",
};
