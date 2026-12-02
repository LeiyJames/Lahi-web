export interface AppFeature {
  id: string;
  tag: string;
  title: string;
  filipinoLabel: string;
  description: string;
  highlights: string[];
  accent?: 'primary' | 'heritage' | 'sage';
}

export interface FaqItem {
  id: string;
  category: 'privacy' | 'install' | 'features';
  categoryLabel: string;
  question: string;
  answer: string;
}

export const APK_RELEASE_INFO = {
  appName: 'LAHI — Family Tree & Genealogy',
  packageId: 'ph.lahi.lahi',
  version: '1.0.0',
  minAndroid: 'Android 5.0+ (Lollipop)',
  languages: 'English & Filipino',
  fileName: 'lahi-v1.0.0.apk',
  downloadUrl: '/downloads/lahi-v1.0.0.apk',
  fileSize: 'Pending release file',
  releasedDate: 'December 2026',
};

export const PROJECT_PILLARS = [
  {
    code: '01',
    title: 'Private by Default',
    body: 'Family trees are never searchable, listed, or public. Only the relatives you personally invite and approve can view or add to your family’s history.',
  },
  {
    code: '02',
    title: 'People Are Not Accounts',
    body: 'Record ancestors from the 1800s, elders without smartphones, and newborn grandchildren without requiring anyone to create a login.',
  },
  {
    code: '03',
    title: 'Real Family Bonds',
    body: 'Biological, adoptive, step-parent, guardian, separated, widowed, and cultural Ninong or Ninang bonds all belong cleanly side by side.',
  },
  {
    code: '04',
    title: 'Uncertain Dates Welcome',
    body: 'Parish baptismal ledgers rarely match modern records. Store exact dates, months, years, decades, or "circa" estimates with source notes.',
  },
];

export const APP_FEATURES: AppFeature[] = [
  {
    id: 'hourglass-tree',
    tag: 'LINEAGE TREE',
    title: 'Interactive Hourglass Tree',
    filipinoLabel: 'Puno ng Pamilya',
    description:
      'Look up toward your ancestors and down toward your descendants around any person in the family. Pinch to zoom, pan smoothly, and focus on specific branches.',
    highlights: [
      'Multi-generation ancestor & descendant view',
      'Handles blended families & multiple unions',
      'Search by name, maiden name, nickname, or town',
    ],
    accent: 'primary',
  },
  {
    id: 'kinship-finder',
    tag: 'KINSHIP FINDER',
    title: 'English & Filipino Kinship',
    filipinoLabel: 'Hanapin ang Relasyon',
    description:
      'See exactly how any two relatives are related in plain English alongside traditional Filipino terms—covering cousins, half-siblings, step, and adoptive ties.',
    highlights: [
      'Clear step-by-step connection trail',
      'Includes Lolo, Tita, Pinsan, Kapatid & Ninong',
      'Prevents accidental circular family links',
    ],
    accent: 'heritage',
  },
  {
    id: 'fuzzy-dates',
    tag: 'HISTORICAL DATES',
    title: 'Approximate & Cited Dates',
    filipinoLabel: 'Tinatayang Petsa at Tala',
    description:
      'Preserve oral history honestly without guessing missing birthdays. Save "c. 1918", "March 1922", or "before 1946" along with parish or album notes.',
    highlights: [
      'Exact, month, year, decade, or unknown dates',
      'Qualifiers: about, before, after, or between',
      'Source notes for ledgers and heirlooms',
    ],
    accent: 'sage',
  },
  {
    id: 'memories-timeline',
    tag: 'FAMILY ARCHIVE',
    title: 'Memories, Photos & Timeline',
    filipinoLabel: 'Mga Alaala at Kronolohiya',
    description:
      'Keep old family portraits, scanned baptismal records, and written stories attached directly to relatives. Browse as gallery cards or a chronological timeline.',
    highlights: [
      'Stories, archival documents & captions',
      'Organized by person, date, and hometown',
      'Birthdays, anniversaries & Paggunita reminders',
    ],
    accent: 'primary',
  },
  {
    id: 'ancestral-map',
    tag: 'ROOTS MAP',
    title: 'Ancestral Hometowns Map',
    filipinoLabel: 'Mapa ng Pinagmulan',
    description:
      'Trace where your family’s story began and grew—from hometown provinces across the Philippines out to global family communities.',
    highlights: [
      'Switch between Philippines & diaspora views',
      'Groups relatives and memories by hometown',
      'Interactive pins for every recorded birthplace',
    ],
    accent: 'sage',
  },
  {
    id: 'gabay-assistant',
    tag: 'FAMILY GUIDE',
    title: 'Gabay Family Assistant',
    filipinoLabel: 'Gabay sa Arkibo',
    description:
      'Ask Gabay questions about your family in English or Filipino and get answers grounded strictly in your saved tree and stories without altering records.',
    highlights: [
      'Answers strictly from your saved family tree',
      'Understands English and Filipino questions',
      'Never alters or invents family history',
    ],
    accent: 'heritage',
  },
  {
    id: 'heritage-export',
    tag: 'HEIRLOOM EXPORT',
    title: 'Heritage Book & GEDCOM',
    filipinoLabel: 'Aklat ng Lahi',
    description:
      'Your family’s story always stays yours. Print a clean Heritage Book (PDF), create reunion milestone cards, or export standard GEDCOM files.',
    highlights: [
      'Printable A4 Heritage Book for reunions',
      'Standard GEDCOM 5.5.1 import and export',
      'Share Studio tribute & milestone posters',
    ],
    accent: 'primary',
  },
  {
    id: 'private-collab',
    tag: 'PRIVATE CIRCLES',
    title: 'QR Invites & Role Controls',
    filipinoLabel: 'Pribadong Imbitasyon',
    description:
      'Invite parents, cousins, and aunties using a private family code or scannable QR card. Review every join request and decide who can view or edit.',
    highlights: [
      'Owner, Admin, Editor, Contributor & Viewer roles',
      'Printable QR invite sheet & activity history',
      'Manual approval before new relatives join',
    ],
    accent: 'sage',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-privacy',
    category: 'privacy',
    categoryLabel: 'Privacy & Security',
    question: 'Is my family tree publicly searchable or visible on Google?',
    answer:
      'No. Every family tree in LAHI is private by default. There is no public directory, profile search, or social feed. Only family members you personally invite and approve can view or contribute to your archive.',
  },
  {
    id: 'faq-invite-join',
    category: 'privacy',
    categoryLabel: 'Privacy & Security',
    question: 'How do relatives join an existing family tree?',
    answer:
      'Family owners and admins can invite trusted relatives by email, share a private family invite code, or print a QR invite card. Every join request waits for approval before the relative gains access.',
  },
  {
    id: 'faq-apk-safe',
    category: 'install',
    categoryLabel: 'APK & Install',
    question: 'Why does Android warn me when installing an APK outside Google Play?',
    answer:
      'Android displays a standard security prompt whenever an app is installed from a browser or file manager instead of Google Play. Verify the app prompt shows LAHI and app ID ph.lahi.lahi before tapping Install.',
  },
  {
    id: 'faq-no-accounts',
    category: 'privacy',
    categoryLabel: 'Privacy & Security',
    question: 'Do grandparents or children need an account to be added?',
    answer:
      'Never. People are not accounts. You can add deceased ancestors, elders without smartphones, godparents, and young children without linking an email or login.',
  },
  {
    id: 'faq-fuzzy-dates',
    category: 'features',
    categoryLabel: 'Tree & Genealogy',
    question: 'What if I only know an approximate birth year for Lolo or Lola?',
    answer:
      'LAHI supports exact, month, year, decade, or unknown precision, with qualifiers like about (c.), before, after, or between, plus a dedicated source note for parish ledgers or oral history.',
  },
  {
    id: 'faq-blended',
    category: 'features',
    categoryLabel: 'Tree & Genealogy',
    question: 'Does LAHI support blended families, adoption, step-parents, and Ninong/Ninang?',
    answer:
      'Yes. Parent-child links can be biological, adoptive, step-parent, or guardian. Multiple marriages, widowed or annulled unions, half-siblings, and cultural ties such as Ninong and Ninang are all supported.',
  },
  {
    id: 'faq-export',
    category: 'features',
    categoryLabel: 'Tree & Genealogy',
    question: 'Can I export to GEDCOM or print a Heritage Book?',
    answer:
      'Yes. LAHI supports standard GEDCOM 5.5.1 export and import so your family data is never locked in, plus a printable PDF Heritage Book and Share Studio tribute cards.',
  },
  {
    id: 'faq-android-reqs',
    category: 'install',
    categoryLabel: 'APK & Install',
    question: 'Which Android devices work, and how do updates work?',
    answer:
      'LAHI runs smoothly on Android phones and tablets running Android 5.0 (Lollipop) and newer. To update later, download and install the newer APK—your saved family archive remains intact.',
  },
];
