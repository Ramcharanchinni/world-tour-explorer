// Countries with an official way to visit and look for a job without having an
// offer first, and how much process each involves.
//
// Listed with the lightest published process first. Every fact was read from the
// official pages given as `sourceUrl` on JOB_SEARCH_CHECKED_ON; anything not
// confirmed there is under `notConfirmed`, not filled from memory.

export const JOB_SEARCH_CHECKED_ON = "2026-12-13";

export interface JobSearchVisit {
  id: string;
  country: string;
  /** Official name of the visa or permit. */
  name: string;
  stay: string;
  /** Whether you may work while holding it. */
  canWork: string;
  whoQualifies: string[];
  /** What the application involves. */
  process: string[];
  cost?: string;
  decision?: string;
  sourceUrl: string;
  notConfirmed: string[];
  /** Set when the route exists in law but cannot be applied for at present. */
  unavailable?: string;
}

const U = "https://u.ae/en/information-and-services";
const BA = "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en";

export const jobSearchVisits: JobSearchVisit[] = [
  {
    id: "uae",
    country: "UAE (Dubai and Abu Dhabi)",
    name: "Jobseeker visit visa",
    stay: "60, 90 or 120 days",
    canWork: "No. You may look for work, but you cannot work on a visit visa; you need a work permit first.",
    whoQualifies: [
      "People at skill level 1, 2 or 3 in the labour ministry's classification, or graduates of a top-500 university in the last two years.",
      "A bachelor's degree is the minimum.",
    ],
    process: [
      "No host or sponsor in the UAE is needed.",
      "Applied for online: through GDRFA Dubai for Dubai, or the ICP portal or app for Abu Dhabi and the other emirates.",
      "You provide a financial guarantee.",
    ],
    cost: "In Dubai: AED 200, 300 or 400 plus 5% VAT by length, and a security deposit of AED 1,000",
    decision: "48 hours, as stated by GDRFA Dubai",
    sourceUrl: `${U}/visa-and-emirates-id/Types-of-visas/Visit-visa/jobseeker-visit-visa`,
    notConfirmed: ["Fees through ICP, which serves Abu Dhabi.", "Whether it allows one entry or several: the federal and Dubai pages differ."],
  },
  {
    id: "south-korea",
    country: "South Korea",
    name: "Job Seeking visa (D-10-1)",
    stay: "6 months or less at first; since 29 October 2025 extendable 1 year at a time, up to 3 years",
    canWork: "Only job seeking and on-the-job training, including a short paid internship. Ordinary employment needs a work visa.",
    whoQualifies: [
      "You need at least 60 points, with at least 20 from the basic items of age, education and work experience.",
      "Or one of these: more than a year at a Fortune Global 500 company in the last 3 years, or graduation in the last 3 years from a university in the Times Higher Education top 200 or from a Korean college.",
      "It is for people seeking work in professional fields (visa classes E-1 to E-7).",
    ],
    process: [
      "Apply in person at the Korean embassy or a Korea Visa Application Center.",
      "The visa is single entry and valid for 3 months from issue.",
      "Register for a residence card within 90 days of arriving.",
    ],
    decision: "About 10 working days, as stated by one Korean embassy",
    sourceUrl: "https://overseas.mofa.go.kr/sg-en/brd/m_2444/view.do?seq=761423&page=2",
    notConfirmed: [
      "The fee: it varies by embassy and no current figure was read.",
      "The exact points for work experience, and whether you can apply through the Korea Visa Portal.",
      "Korea's immigration sites could not be read; these facts come from two Korean embassy pages.",
    ],
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    name: "High Potential Individual visa",
    stay: "2 years, or 3 years with a PhD; it cannot be extended",
    canWork: "Yes. You do not need a job offer and can look for work once there.",
    whoQualifies: [
      "A qualification at bachelor's level or above, awarded in the last 5 years by a university on the government's eligible list. UK universities do not count.",
      "There is a yearly limit on applications.",
    ],
    process: [
      "Your qualification must first be checked by Ecctis.",
      "You apply online and must show £1,270 in savings.",
    ],
    cost: "£880 application fee, £252 for the Ecctis check, and a healthcare surcharge of usually £1,035 a year",
    decision: "3 weeks from outside the UK",
    sourceUrl: "https://www.gov.uk/high-potential-individual-visa",
    notConfirmed: ["Which universities are on the eligible list for your graduation year."],
  },
  {
    id: "netherlands",
    country: "Netherlands",
    name: "Residence permit for an orientation year",
    stay: "1 year; it cannot be extended",
    canWork: "Yes. Work is freely permitted with no work permit, including self-employment.",
    whoQualifies: [
      "Within 3 years of completing a master's, doctorate or post-master's at a foreign university in the top 200 of at least two of the THE, QS and Shanghai rankings.",
      "Or within 3 years of a Dutch bachelor's or master's, an Erasmus Mundus master's, or scientific research in the Netherlands.",
      "Foreign graduates also need IELTS 6.0 or comparable (or a course taught in English or Dutch) and a diploma evaluation by Nuffic.",
    ],
    process: [
      "From abroad you apply for an entry visa together with the permit: an appointment at the Dutch embassy for fingerprints, then the application goes to the immigration service.",
      "Online application is only for people already living in the Netherlands.",
      "When you find a job you switch to another permit, such as highly skilled migrant.",
    ],
    cost: "€254",
    decision: "Decision period of 90 days",
    sourceUrl: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year",
    notConfirmed: ["The full list of documents, which is in the application form.", "Whether your university counts for your graduation date."],
  },
  {
    id: "germany",
    country: "Germany",
    name: "Opportunity Card (Chancenkarte)",
    stay: "Up to one year; can be extended by up to two years once you find qualified work",
    canWork: "Partly. A side job of up to 20 hours a week and trial work of up to two weeks at a time are allowed.",
    whoQualifies: [
      "Recognised skilled workers qualify without points.",
      "Others need a qualification of at least two years' training or a degree recognised in the country that awarded it, German at level A1 or English at B2, and at least six points.",
    ],
    process: [
      "You must show funds of €1,091 a month (2026), for example in a blocked account or through a declaration of commitment.",
      "Apply for the visa online through the Consular Services Portal where it is offered, then attend the embassy with your originals.",
    ],
    cost: "Visa fee €75",
    sourceUrl: `${BA}/issue-02-2026/opportunity-card`,
    notConfirmed: ["How long the decision takes; embassy times vary widely.", "How the six points are scored for your own case."],
  },
  {
    id: "japan",
    country: "Japan",
    name: "J-Find (Future Creation Individual)",
    stay: "Up to 2 years",
    canWork: "Partly. You may job hunt, prepare a start-up, and work to supplement the funds you need for those activities.",
    whoQualifies: [
      "A graduate of a university in the top 100 of at least two of the QS, THE and Shanghai rankings.",
      "Within 5 years of the degree being awarded.",
      "Savings of JPY 200,000 for living expenses at the start of your stay.",
    ],
    process: [
      "A spouse and children may accompany you; a spouse needs separate permission to work.",
      "The application steps were not on the official page that could be read. Ask the Japanese embassy for your country.",
    ],
    sourceUrl: "https://www.jetro.go.jp/en/invest/setting_up/section2/page11.html",
    notConfirmed: [
      "The application procedure, fee and processing time: Japan's immigration and foreign ministry pages refused automated reading.",
      "Whether you can apply without a contact in Japan.",
    ],
  },
  {
    id: "sweden",
    country: "Sweden",
    name: "Residence permit to look for work or start a business",
    stay: "Up to 9 months",
    canWork: "No. You may not start working until you have applied for a work permit; after applying you may work for that employer while it is processed.",
    whoQualifies: [
      "An advanced degree: a master's of 60 or 120 credits, a professional degree of 60 to 330 credits, or a doctorate.",
      "You give a power of attorney so the Swedish authorities can verify your degree.",
    ],
    process: [
      "Bank assets of at least SEK 13,000 for each month you apply for, plus money for the journey home.",
      "Comprehensive health insurance for the whole stay.",
      "Apply online, or on paper at a Swedish embassy. A first application must be made from outside Sweden.",
      "If you find a job you can apply for the work permit from inside Sweden.",
    ],
    cost: "SEK 2,200",
    decision: "75% of complete applications were decided within 5 months",
    sourceUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/look-for-work/look-for-work-or-start-a-business.html",
    notConfirmed: ["Whether there is a minimum length, and whether family may come with you."],
  },
  {
    id: "austria",
    country: "Austria",
    name: "Job Seeker Visa for very highly qualified workers",
    stay: "Up to 6 months",
    canWork: "No. Employment is not permitted on this visa; you can work once you hold a Red-White-Red Card.",
    whoQualifies: [
      "At least 70 of 100 points, from qualifications (up to 40), work experience (up to 20), German or English (up to 10), age (up to 20, most if under 35) and studies in Austria (up to 10).",
      "A science, technology, engineering or maths degree scores 30 points.",
    ],
    process: [
      "Apply in person at the Austrian embassy or consulate; the public employment service confirms your points before the visa is issued.",
      "You need proof of accommodation, comprehensive health insurance and means of subsistence, plus evidence for every points item.",
      "If you find a job you apply for the Red-White-Red Card from inside Austria and may stay while it is processed.",
      "If your passport lets you visit Austria visa-free, you do not need this visa and can apply for the card during your visa-free stay if you find a matching job.",
    ],
    cost: "Visa fee €195",
    decision: "By law no longer than 6 months; no typical time is published",
    sourceUrl: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/very-highly-qualified-workers/",
    notConfirmed: ["The typical processing time.", "The exact points for each year of work experience.", "Whether the embassy charges a further application fee."],
  },
  {
    id: "portugal",
    country: "Portugal",
    name: "Visa for seeking qualified work",
    stay: "Not available at present",
    unavailable:
      "Portugal's job seeker visa stopped taking applications on 23 October 2025. Its replacement, for people with specialised skills, is in the law but cannot be applied for until further rules are issued. Do not pay anyone who offers to get you one.",
    canWork: "Under the new law it would allow highly qualified work until the visa expires or a residence permit is granted.",
    whoQualifies: ["Holders of specialised technical skills, still to be defined by regulation."],
    process: [
      "Consulates and visa centres are not accepting applications.",
      "Under the law, if you find no job you must leave and can apply again only a year after the visa expires.",
    ],
    sourceUrl: "https://vistos.mne.gov.pt/en/national-visas/necessary-documentation/job-seeker-visa",
    notConfirmed: ["When it will open, the fee, the funds required and the length of stay."],
  },
];
