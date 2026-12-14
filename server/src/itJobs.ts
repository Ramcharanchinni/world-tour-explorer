// Countries picked for people looking for IT jobs abroad, with how to apply
// online and the fastest published service for each.
//
// The choice of countries is ours, not an official ranking; they are listed
// alphabetically. Every fact was read from the official pages under `sources`
// on IT_JOBS_CHECKED_ON. Anything an official page did not confirm is listed
// under `notConfirmed` instead of being filled from memory.

import type { WorkRoute } from "./workVisas.ts";

export const IT_JOBS_CHECKED_ON = "2026-12-14";

export interface ItJobCountry {
  id: string;
  country: string;
  authority: string;
  /** True for the countries picked for IT jobs; the rest appear only under Apply online and Quick visas. */
  itPick: boolean;
  whyHere: string;
  mainRoute: { name: string; jobOffer: WorkRoute["jobOffer"]; points: string[]; cost?: string; sourceUrl: string };
  /** A way in without a job offer, when the country has one. */
  noOfferRoute?: { name: string; points: string[]; sourceUrl: string };
  online: { points: string[]; portalLabel: string; portalUrl: string };
  quick?: { name: string; time: string; points: string[]; sourceUrl: string };
  notConfirmed: string[];
  sources: { label: string; url: string }[];
}

const AU = "https://immi.homeaffairs.gov.au";
const CA = "https://www.canada.ca/en";
const BA = "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en";
const MIIG = "https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022";
const USCIS = "https://www.uscis.gov";

export const itJobCountries: ItJobCountry[] = [
  {
    id: "australia",
    country: "Australia",
    authority: "Department of Home Affairs",
    itPick: true,
    whyHere:
      "The Skills in Demand visa has a Specialist Skills stream for higher-paid professionals in almost any occupation, and there is a points-tested permanent visa that needs no employer.",
    mainRoute: {
      name: "Skills in Demand visa (subclass 482)",
      jobOffer: "required",
      points: [
        "An approved employer sponsors and nominates you; the employer lodges the nomination first.",
        "You need at least one year of relevant work experience.",
        "Specialist Skills stream: salary of at least AUD 146,576 (nominations lodged 1 July 2026 to 30 June 2027).",
        "Core Skills stream: an occupation on the Core Skills Occupation List and salary of at least AUD 79,423.",
        "Stay of up to 4 years.",
      ],
      cost: "From AUD 4,015 for the main applicant and each dependant aged 18 or over; AUD 1,005 for each child (from 1 July 2026). English tests, health checks and police certificates cost extra",
      sourceUrl: `${AU}/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482`,
    },
    noOfferRoute: {
      name: "Skilled Independent visa (subclass 189), points-tested",
      points: [
        "Submit an expression of interest in SkillSelect; you can apply only if invited.",
        "Under 45 when invited, at least 65 points to be eligible (invitations go to the highest scores), an occupation on the skilled list and a skills assessment.",
        "Permanent visa. Charge from AUD 6,135 for the main applicant.",
        "Published processing: half of applications in 3 months, 90% in 10 months.",
      ],
      sourceUrl: `${AU}/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested`,
    },
    online: {
      points: ["You apply for the Skills in Demand visa online in ImmiAccount.", "Expressions of interest for points-tested visas go through SkillSelect."],
      portalLabel: "Applying online in ImmiAccount",
      portalUrl: `${AU}/help-support/applying-online-or-on-paper/online`,
    },
    quick: {
      name: "Specialist Skills stream",
      time: "About half of applications decided within two months; the published figure changes monthly",
      points: [
        "Times read from the Department's processing-times tool for this stream: 25% within 36 days, 50% within 59 days, 90% within 3 months. The tool updates monthly and could not be re-read in the December 2026 review, so check it before relying on these.",
        "The Core Skills stream is slower: 50% within 3 months, 90% within 9 months.",
        "The government's Migration Strategy committed to a median of 7 business days for decision-ready applications in this stream; the published figures above are what was being achieved.",
        "Your employer's sponsorship and nomination are processed first (medians of 19 and 24 days).",
      ],
      sourceUrl: `${AU}/visas/getting-a-visa/visa-processing-times/global-visa-processing-times`,
    },
    notConfirmed: [
      "Australia's Home Affairs site refuses automated reading, so in the December 2026 review only the salary thresholds and visa charges could be re-confirmed, from the Federal Register of Legislation. The eligibility rules and processing times above were read earlier and not re-confirmed.",
      "Whether ICT security specialists are on the Core Skills Occupation List. The legal list (latest version dated 7 November 2025) does include software engineers, developer programmers, analyst programmers, ICT business analysts, cyber security engineers, DevOps engineers and database administrators.",
      "An official statement on whether a job-seeker visa exists; none of the pages read mentions one.",
    ],
    sources: [
      { label: "Skills in Demand visa (subclass 482)", url: `${AU}/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482` },
      { label: "Salary requirements for nominations", url: `${AU}/visas/employing-and-sponsoring-someone/sponsoring-workers/nominating-a-position/salary-requirements` },
      { label: "Visa processing times", url: `${AU}/visas/getting-a-visa/visa-processing-times/global-visa-processing-times` },
      { label: "Skilled Independent visa (subclass 189)", url: `${AU}/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested` },
    ],
  },
  {
    id: "canada",
    country: "Canada",
    authority: "Immigration, Refugees and Citizenship Canada (IRCC) and Employment and Social Development Canada (ESDC)",
    itPick: true,
    whyHere:
      "The Global Talent Stream names IT occupations directly, including software engineers, developers, data scientists and cybersecurity specialists, and comes with a two-week target for work permit processing.",
    mainRoute: {
      name: "Global Talent Stream work permit",
      jobOffer: "required",
      points: [
        "The Canadian employer applies for the Global Talent Stream labour market assessment; you cannot apply for that yourself. You then apply and pay for the work permit.",
        "Category B covers occupations on the Global Talent Occupations List, which includes software engineers and designers, software developers and programmers, web developers, data scientists, cybersecurity specialists and database analysts.",
        "Category A is for a unique and specialised position at a company referred by a designated partner.",
        "The employer pays a fee of CAD 1,000 for each position and may not recover it from the worker.",
      ],
      cost: "Work permit CAD 155 per person, plus biometrics CAD 85 where required",
      sourceUrl: `${CA}/employment-social-development/services/foreign-workers/global-talent/requirements.html`,
    },
    noOfferRoute: {
      name: "Express Entry (permanent residence)",
      points: [
        "An online points-ranked system; you must first qualify under one of the programs it manages, and the highest-ranked candidates are invited to apply.",
        "IRCC's service standard is 180 days for 80% of applications.",
        "There is a STEM category for targeted invitations, but its 11 occupations are mostly engineers and the only IT one is cybersecurity specialists; software developers and engineers are not in it.",
      ],
      sourceUrl: `${CA}/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html`,
    },
    online: {
      points: [
        "The work permit application is made online.",
        "Work permits and Express Entry profiles both go through the IRCC secure account.",
        "An Express Entry profile must be completed and submitted within 60 days of starting it.",
      ],
      portalLabel: "IRCC secure account",
      portalUrl: `${CA}/immigration-refugees-citizenship/services/application/account.html`,
    },
    quick: {
      name: "Global Skills Strategy two-week processing",
      time: "Target of 2 weeks for the work permit, for complete applications",
      points: [
        "ESDC says IRCC aims to process these work permits in 2 weeks, 80% of the time; the employer's assessment is processed in 10 business days, 80% of the time.",
        "For workers with a positive Global Talent Stream assessment, and some exempt workers in managerial or professional jobs whose employer has submitted the job offer and paid the compliance fee.",
        "You must apply online from outside Canada with a complete application, pay the fees, include a medical exam if needed, and give biometrics within 2 weeks of being asked.",
        "A spouse or partner and dependent children qualify if they apply at the same time.",
      ],
      sourceUrl: `${CA}/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign/global-skills-strategy/2-week-processing.html`,
    },
    notConfirmed: [
      "A guaranteed time: IRCC says only that it aims to process these applications within 2 weeks, and incomplete applications are delayed. The 80% figure is from ESDC.",
      "Whether the Global Talent Occupations List is about to change: it is still headed as updated December 2022.",
    ],
    sources: [
      { label: "Global Talent Stream", url: `${CA}/employment-social-development/services/foreign-workers/global-talent.html` },
      { label: "Global Talent Stream requirements and occupations list", url: `${CA}/employment-social-development/services/foreign-workers/global-talent/requirements.html` },
      { label: "Global Skills Strategy: who is eligible", url: `${CA}/immigration-refugees-citizenship/services/work-canada/hire-temporary-foreign/global-skills-strategy/eligibility.html` },
      { label: "Express Entry category-based selection", url: `${CA}/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations/category-based-selection.html` },
      { label: "IRCC service standards", url: `${CA}/immigration-refugees-citizenship/corporate/mandate/service-declaration/service-standards.html` },
    ],
  },
  {
    id: "germany",
    country: "Germany",
    authority: "Federal Employment Agency and the Federal Government's Make it in Germany portal",
    itPick: true,
    whyHere:
      "Germany has a route for experienced IT specialists who have no university degree, and the Opportunity Card lets you come to look for a job without an offer.",
    mainRoute: {
      name: "EU Blue Card",
      jobOffer: "required",
      points: [
        "For people with a university degree or comparable qualification and a job offer of at least six months that matches it.",
        "Minimum gross salary of €50,700 a year in 2026; the amounts change each January and no 2027 figures were published when checked.",
        "A lower minimum of €45,934.20 applies to shortage occupations and to graduates of the last three years.",
        "IT specialists without a degree can qualify with at least 3 years of IT experience at academic level in the past 7 years at that lower salary, with the Employment Agency's approval.",
        "A separate IT specialist permit needs 2 years of experience in the past 5, the Employment Agency's approval, and normally a salary of €45,630 (€55,770 or proof of pension provision from age 45).",
      ],
      cost: "Visa fee €75, paid in local currency",
      sourceUrl: `${BA}/issue-03-2026/blue-card`,
    },
    noOfferRoute: {
      name: "Opportunity Card (Chancenkarte)",
      points: [
        "Lets you enter Germany to look for work; issued for up to one year.",
        "You must show funds of generally €1,091 net a month (2026), for example in a blocked account; a declaration of commitment or a part-time contract of up to 20 hours a week also counts.",
        "Recognised skilled workers need no points. Others need a degree or at least two years of vocational training, German at A1 or English at B2, and at least six points.",
        "You may work a side job of up to 20 hours a week and do trial work of up to two weeks at a time.",
      ],
      sourceUrl: `${BA}/issue-02-2026/opportunity-card`,
    },
    online: {
      points: [
        "Create an account on the Federal Foreign Office's Consular Services Portal and apply for your visa online.",
        "If the online service is not yet offered in your country, contact the German embassy or consulate.",
      ],
      portalLabel: "Consular Services Portal",
      portalUrl: "https://digital.diplo.de/",
    },
    quick: {
      name: "Fast-track procedure for skilled workers",
      time: "Once the foreigners authority has given its pre-approval, the visa decision normally comes within 3 weeks of a complete application",
      points: [
        "Your employer starts it at the local foreigners authority with a power of attorney from you; the fee is €411, plus the €75 visa fee.",
        "After the pre-approval, the embassy gives a visa appointment within three weeks and normally decides within three weeks of complete documents.",
        "The Employment Agency's approval counts as given after one week; recognition of a qualification should be decided within two months of complete documents.",
        "Without the fast track, Blue Card visa times vary widely from one embassy to another.",
      ],
      sourceUrl: `${MIIG}/b_Arbeitgeber/PDF-Dateien/2024_Beschleunigtes_Fachkraefteverfahren_DE.pdf`,
    },
    notConfirmed: [
      "Which visa types the Consular Services Portal accepts online in your country.",
      "Whether the fast-track deadlines have changed: the official leaflet read is dated January 2024 and is in German. The €411 fee is in the current residence regulation.",
      "The 2027 salary minimums.",
      "Whether German language skills are required for the IT specialist routes: the official overview lists none, but search excerpts of other official pages conflict.",
    ],
    sources: [
      { label: "Federal Employment Agency: EU Blue Card", url: `${BA}/issue-03-2026/blue-card` },
      { label: "Federal Employment Agency: Opportunity Card", url: `${BA}/issue-02-2026/opportunity-card` },
      { label: "Make it in Germany: Blue Card visa steps (PDF)", url: `${MIIG}/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Visum_Blaue_Karte_EN.pdf` },
      { label: "Make it in Germany: visa options for IT specialists (PDF)", url: `${MIIG}/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Visaoptionen_IT_aus_Drittstaaten_EN.pdf` },
    ],
  },
  {
    id: "uae",
    country: "UAE (Dubai and Abu Dhabi)",
    authority: "the Ministry of Human Resources and Emiratisation (MOHRE), GDRFA Dubai for Dubai, and ICP for Abu Dhabi and the other emirates",
    itPick: true,
    whyHere:
      "The UAE has a visit visa for job seekers, five- and ten-year residence visas that are self-sponsored once you hold a qualifying UAE job, and published processing times of about 2 days. Visas for Dubai go through GDRFA Dubai; those for Abu Dhabi go through ICP.",
    mainRoute: {
      name: "Work permit and employer-sponsored residence visa",
      jobOffer: "required",
      points: [
        "The employer applies for the work permit from MOHRE; it and the residence visa are valid for two years and renewable.",
        "You need a signed MOHRE job offer, and a bachelor's degree for the higher skill levels.",
        "You enter on a work entry permit valid for two months, then complete a medical fitness test and the Emirates ID application before the residence visa is issued.",
        "The employer is responsible for recruitment expenses. In free zones the free zone authority is the sponsor.",
        "Golden visa (10 years) for skilled professionals: a bachelor's degree, a valid work permit and contract in a job at skill level 1 or 2, and a salary of at least AED 30,000 a month. GDRFA Dubai cancels it if the salary drops or the contract ends. Abu Dhabi's Residents Office lists information technology among the eligible fields.",
      ],
      cost: "Paid by the employer: AED 50 application plus AED 250, 1,200 or 3,450 depending on the company's category, before tax and service-centre charges",
      sourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-in-the-uae",
    },
    noOfferRoute: {
      name: "Jobseeker visit visa and Green visa",
      points: [
        "Jobseeker visit visa: no host or sponsor needed, for 60, 90 or 120 days.",
        "It is for people at MOHRE skill levels 1 to 3, or graduates of a top-500 university in the last two years, with at least a bachelor's degree and a financial guarantee. GDRFA Dubai's page reads as stricter, listing both the skill level and the university as conditions.",
        "In Dubai it costs AED 200, 300 or 400 plus 5% VAT and small service fees, with a security deposit of AED 1,000. Through ICP the 60-day single-entry visa costs AED 300 in total plus a refundable AED 1,000 guarantee, and needs UAE health insurance.",
        "Green visa for skilled employees: five years, self-sponsored, but you must already hold a UAE job: a valid work permit or contract at skill level 1 to 3, a bachelor's degree and a salary of at least AED 15,000 a month.",
        "You cannot work on a visit or tourist visa; switch to a work permit first.",
      ],
      sourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/Visit-visa/jobseeker-visit-visa",
    },
    online: {
      points: [
        "Work permit: the employer applies on the MOHRE website or app.",
        "Dubai: jobseeker, Green and Golden visas are applied for on the GDRFA Dubai website or app.",
        "Abu Dhabi and the other emirates: the ICP smart services portal or the UAEICP app. Abu Dhabi's Residents Office handles Golden visa nominations.",
        "The residence visa is issued after you enter on an entry permit and complete the medical test and Emirates ID steps in the UAE.",
      ],
      portalLabel: "UAE Government: where to apply for entry permits and visas",
      portalUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/Apply-and-track-visa/where-to-apply-for-entry-permits-or-visas",
    },
    quick: {
      name: "Standard services are already fast",
      time: "Work permit in 2 working days; Dubai visas in 48 hours",
      points: [
        "MOHRE states 2 working days for a new work permit for a worker from overseas.",
        "GDRFA Dubai gives an expected completion time of 48 hours for the jobseeker visit visa, the Green visa and the Golden visa. For the Green visa that covers the 60-day entry visa, not the finished five-year residence.",
        "ICP states 2 days, and AED 300 in total, for the Golden visa for specialised talents, including digital technology talents, which needs a recommendation from the UAE Council for Artificial Intelligence and Digital Transactions.",
        "The Work Bundle platform cut the whole hiring process from 30 working days to 5; it was extended from Dubai to all emirates in June 2024, through workinuae.ae.",
      ],
      sourceUrl: "https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022",
    },
    notConfirmed: [
      "The Green visa fee through ICP, which serves Abu Dhabi.",
      "That the employer must bear recruitment expenses, that the free zone authority is the sponsor in free zones, and that you cannot work on a visit visa: these were seen only in search excerpts of the UAE government portal.",
      "Abu Dhabi's Residents Office says nomination for its Green visa for skilled employees is currently unavailable.",
      "Details of free zones such as Dubai Internet City, DIFC, ADGM or Hub71: not described on the pages read.",
      "Whether the jobseeker visa in Dubai allows more than one entry: the federal and ICP pages say single entry, while GDRFA Dubai says one or more visits.",
    ],
    sources: [
      { label: "UAE Government – Residence visa for working in the UAE", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-in-the-uae" },
      { label: "MOHRE – Work permit for a worker from overseas", url: "https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022" },
      { label: "UAE Government – Jobseeker visit visa", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/Visit-visa/jobseeker-visit-visa" },
      { label: "ICP – Green residency", url: "https://icp.gov.ae/en/services/uae-green-residency/" },
      { label: "ICP – Golden residency", url: "https://icp.gov.ae/en/services/uae-golden-residency/" },
      { label: "Abu Dhabi Residents Office – Golden visa for specialists", url: "https://www.adro.gov.ae/Visas/Types-of-Visas/Abu-Dhabi-Golden-Visa/Specialists" },
      { label: "GDRFA Dubai", url: "https://gdrfad.gov.ae/en" },
    ],
  },
  {
    id: "united-kingdom",
    country: "United Kingdom",
    authority: "UK Visas and Immigration (GOV.UK)",
    itPick: true,
    whyHere:
      "The Global Talent visa has a digital technology route that needs no job offer, and Skilled Worker decisions from abroad usually take three weeks.",
    mainRoute: {
      name: "Skilled Worker visa",
      jobOffer: "required",
      points: [
        "You need a confirmed job offer from an approved employer and a certificate of sponsorship, and must apply within 3 months of getting it.",
        "Salary of at least £41,700 a year or the going rate for the job, whichever is higher; £33,400 (and at least 70% of the going rate) in some cases, such as being under 26 or recently holding a UK Student or Graduate visa; your stay on that basis is limited to 4 years in total.",
        "English at level B2, unless you are exempt by nationality.",
        "You must show £1,270 in savings, held for 28 days in a row, unless your employer certifies your maintenance.",
      ],
      cost: "£819 (up to 3 years) or £1,618 (longer) from outside the UK, plus a healthcare surcharge of usually £1,035 a year",
      sourceUrl: "https://www.gov.uk/skilled-worker-visa",
    },
    noOfferRoute: {
      name: "Global Talent visa (digital technology)",
      points: [
        "No job offer needed. You need an endorsement as a leader or potential leader in digital technology, assessed by Tech Nation, unless you have won an eligible prestigious prize.",
        "Fee £766 in total, plus the healthcare surcharge. Lasts up to 5 years, with no language or salary requirement.",
        "The endorsement usually takes 5 to 8 weeks, then the visa decision 3 weeks from outside the UK.",
        "The High Potential Individual visa also needs no job offer, for people awarded a degree in the last 5 years by a listed university outside the UK: £880 plus a £252 qualification check, for 2 years (3 with a PhD). You can apply only once.",
      ],
      sourceUrl: "https://www.gov.uk/global-talent-digital-technology",
    },
    online: {
      points: [
        "You must apply online.",
        "You prove your identity with the UK Immigration: ID Check app, or by giving fingerprints and a photo at a visa application centre; you are told which when you apply.",
      ],
      portalLabel: "Apply for a Skilled Worker visa from outside the UK",
      portalUrl: "https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-uk",
    },
    quick: {
      name: "Priority and super priority services",
      time: "Usually 5 working days, or the next working day",
      points: [
        "A standard decision from outside the UK usually comes within 3 weeks.",
        "Priority service: usually a decision within 5 working days.",
        "Super priority service: usually by the end of the next working day.",
        "Whether a faster service is offered for your visa and country is shown when you apply.",
      ],
      sourceUrl: "https://www.gov.uk/faster-decision-visa-settlement/applying-from-outside-the-uk",
    },
    notConfirmed: [
      "Whether the faster services are offered at your visa application centre. The Home Office fees table of 8 October 2026 lists them from outside the UK at £500 (priority) and £1,000 (super priority).",
      "Which universities are on the High Potential Individual list.",
    ],
    sources: [
      { label: "Skilled Worker visa", url: "https://www.gov.uk/skilled-worker-visa" },
      { label: "Skilled Worker visa: your job and salary", url: "https://www.gov.uk/skilled-worker-visa/your-job" },
      { label: "Skilled Worker visa: how much it costs", url: "https://www.gov.uk/skilled-worker-visa/how-much-it-costs" },
      { label: "Global Talent visa: digital technology", url: "https://www.gov.uk/global-talent-digital-technology" },
      { label: "High Potential Individual visa", url: "https://www.gov.uk/high-potential-individual-visa" },
      { label: "Get a faster decision", url: "https://www.gov.uk/faster-decision-visa-settlement" },
    ],
  },
  {
    id: "united-states",
    country: "United States",
    authority: "U.S. Citizenship and Immigration Services (USCIS)",
    itPick: true,
    whyHere:
      "The H-1B is the main visa for degree-level technology jobs. It depends entirely on an employer and an annual selection, so it is the hardest in this list to plan around.",
    mainRoute: {
      name: "H-1B specialty occupation visa",
      jobOffer: "required",
      points: [
        "For jobs that need a bachelor's degree or higher in a directly related specialty. The employer files the petition; you cannot apply on your own.",
        "Annual limit of 65,000, plus 20,000 for holders of a US master's degree or higher. Universities and their affiliated non-profits, non-profit research bodies and government research organisations are exempt.",
        "Employers register online, typically in March, and if registrations exceed the limit, selection is weighted towards higher wage levels. The limit for fiscal year 2027 has already been reached; no dates or fee for fiscal year 2028 are published yet.",
        "Stay of up to 3 years, extendable to 6.",
        "A $100,000 payment for new petitions for workers outside the US was introduced in September 2025 and renewed in September 2026 until 21 September 2027. A court order of 8 June 2026 set aside the guidance that implements it, and an appeals court refused to pause that order on 24 July 2026. USCIS says it will comply with the order while it considers next steps, and still plans to collect the payment if the order is lifted. Check the current status.",
      ],
      cost: "Paid by the employer: registration $215 per worker (fiscal year 2027), plus petition fees. From 9 September 2026 employers with 50 or more US staff, over half of them on H-1B or L-1 visas, also pay a biometric fee on every H-1B petition",
      sourceUrl: `${USCIS}/working-in-the-united-states/h-1b-specialty-occupations`,
    },
    online: {
      points: [
        "The employer registers and files online through a USCIS account.",
        "The petition form (I-129) and the premium processing request (I-907) can both be filed online.",
      ],
      portalLabel: "USCIS forms available to file online",
      portalUrl: `${USCIS}/file-online/forms-available-to-file-online`,
    },
    quick: {
      name: "Premium processing",
      time: "Action within 15 business days",
      points: [
        "Costs $2,965 for H-1B, L-1 and O-1 petitions from 1 March 2026, according to a USCIS notice of January 2026.",
        "USCIS acts within 15 business days or refunds the fee; the clock restarts if it asks for more evidence.",
        "It speeds up the petition only. A capped H-1B still needs a selected registration first.",
      ],
      sourceUrl: `${USCIS}/forms/all-forms/how-do-i-request-premium-processing`,
    },
    notConfirmed: [
      "Whether the $100,000 payment will be collected in future: the requirement runs to 21 September 2027 but its implementing guidance is currently set aside by a court.",
      "That the premium processing fee of $2,965 is still current, and the amounts of the other petition fees: the current fee schedule could not be read.",
      "A proposed rule that would add a fee of about $103,000 for capped petitions, seen only in a search excerpt.",
      "The online visa form and fee at the embassy stage: the State Department's pages could not be read.",
      "A job-seeker visa: no official page describes one. USCIS says your prospective employer must generally file a petition on your behalf.",
    ],
    sources: [
      { label: "H-1B specialty occupations", url: `${USCIS}/working-in-the-united-states/h-1b-specialty-occupations` },
      { label: "H-1B electronic registration", url: `${USCIS}/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-electronic-registration-process` },
      { label: "How to request premium processing", url: `${USCIS}/forms/all-forms/how-do-i-request-premium-processing` },
      { label: "Premium processing fees", url: `${USCIS}/newsroom/alerts/uscis-to-increase-premium-processing-fees` },
      { label: "Other temporary worker visas (L-1, O-1 and more)", url: `${USCIS}/working-in-the-united-states/temporary-nonimmigrant-workers` },
    ],
  },
  {
    id: "new-zealand",
    country: "New Zealand",
    authority: "Immigration New Zealand",
    itPick: false,
    whyHere: "Work and skilled-residence visas all start with a job from an accredited employer. See the country guide for the full picture.",
    mainRoute: {
      name: "Accredited Employer Work Visa (AEWV)",
      jobOffer: "required",
      points: [
        "The job must be with an accredited employer, at least 30 hours a week, and pay at least the required rate.",
        "You need 2 or more years of relevant experience, or a qualification at level 4 or higher.",
        "Stay of up to 5 years for most jobs.",
      ],
      cost: "From NZD 1,540",
      sourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa",
    },
    online: {
      points: [
        "The Accredited Employer Work Visa is applied for online: your employer emails you the link to apply.",
        "Partners and children cannot be included in that application.",
        "For the Skilled Migrant Category you submit an expression of interest first and apply if invited.",
      ],
      portalLabel: "Immigration New Zealand: Accredited Employer Work Visa",
      portalUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa",
    },
    quick: {
      name: "Accredited Employer Work Visa",
      time: "80% of applications within 5.5 weeks",
      points: [
        "This is the published time for the standard application; no separate priority service was found on the official pages.",
        "The Straight to Residence Visa, for Green List Tier 1 jobs, is decided within 4 months for 80% of applications.",
      ],
      sourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa",
    },
    notConfirmed: [
      "Whether Immigration New Zealand offers any priority or urgent processing.",
      "Which IT occupations are on the Green List: it is a search tool, so look up your own role.",
    ],
    sources: [
      { label: "Immigration NZ – Accredited Employer Work Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa" },
      { label: "Immigration NZ – Straight to Residence Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/straight-to-residence-visa" },
      { label: "Immigration NZ – Skilled Migrant Category Resident Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/skilled-migrant-category-resident-visa" },
    ],
  },
  {
    id: "finland",
    country: "Finland",
    authority: "Finnish Immigration Service (Migri)",
    itPick: false,
    whyHere: "Non-EU citizens need a job in Finland first, and specialists get one of the fastest decisions in this list. See the country guide for the full picture.",
    mainRoute: {
      name: "Residence permit for an employed person",
      jobOffer: "required",
      points: [
        "You apply yourself; the employer cannot apply on your behalf.",
        "Your employer adds the terms of employment, and processing starts only once they are attached.",
        "You usually cannot work while your first permit is being processed.",
      ],
      sourceUrl: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland",
    },
    online: {
      points: [
        "Apply and pay online in the Enter Finland service.",
        "Your employer adds the terms of employment through the employer's side of Enter Finland.",
        "You must still visit a Finnish embassy or consulate within three months to prove your identity and show the original documents.",
      ],
      portalLabel: "InfoFinland: how to apply through Enter Finland",
      portalUrl: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland",
    },
    quick: {
      name: "Specialist permit fast track",
      time: "At most two weeks",
      points: [
        "For specialists. You must apply and pay online in Enter Finland, then visit a diplomatic mission within five working days.",
        "You can apply for a D visa at the same time; it is valid for 100 days and has its own fee.",
      ],
      sourceUrl: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland",
    },
    notConfirmed: [
      "Fees and the salary needed to count as a specialist: Migri's own pages could not be read.",
      "Standard processing times outside the fast track.",
    ],
    sources: [
      { label: "InfoFinland – Work in Finland (non-EU citizens)", url: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland" },
      { label: "Work in Finland – Work-based residence permits", url: "https://www.workinfinland.com/en/get-started/moving-to-finland/work-based-residence-permits/" },
      { label: "Finnish Immigration Service (Migri) – confirm fees and salary limits here", url: "https://migri.fi/en/working-in-finland" },
    ],
  },
  {
    id: "poland",
    country: "Poland",
    authority: "the Office for Foreigners (UdSC)",
    itPick: false,
    whyHere: "The employer gets a work permit first and you then apply for a national visa. See the country guide for the full picture.",
    mainRoute: {
      name: "Work permit, then national (type D) visa",
      jobOffer: "required",
      points: [
        "The employer applies for the work permit; with it you apply at the Polish consulate for a national visa.",
        "A permit is valid for up to 3 years, or 1 year in some cases.",
      ],
      cost: "Work permit PLN 400, paid by the employer; national visa EUR 135 (fee announced 1 June 2024)",
      sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/",
    },
    online: {
      points: [
        "The employer applies for the work permit electronically through praca.gov.pl.",
        "You register your visa application in e-Konsulat, then attend the consulate in person. Poland has no e-visa.",
        "Once in Poland, residence and work permits are applied for online only, through the MOS portal, followed by a visit for fingerprints and a signature.",
      ],
      portalLabel: "Office for Foreigners: about the MOS online system",
      portalUrl: "https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system",
    },
    quick: {
      name: "Declaration on entrusting work",
      time: "Typically verified within 7 business days",
      points: [
        "Only for citizens of Armenia, Belarus, Moldova and Ukraine; allows work for up to 24 months.",
        "The employer submits it through praca.gov.pl and pays PLN 400.",
        "For everyone else no faster service was found; the residence and work permit has a stated time of 60 days.",
      ],
      sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/statement-on-entrusting-work-to-a-foreigner/",
    },
    notConfirmed: [
      "How long a work permit takes to process: the official portal gives no figure.",
      "Whether the national visa fee is still EUR 135 in 2026.",
    ],
    sources: [
      { label: "MOS portal – Work permit", url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/" },
      { label: "MOS portal – Declaration on entrusting work", url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/statement-on-entrusting-work-to-a-foreigner/" },
      { label: "Ministry of Foreign Affairs – Visas", url: "https://www.gov.pl/web/diplomacy/visas" },
    ],
  },
  {
    id: "singapore",
    country: "Singapore",
    authority: "Ministry of Manpower (MOM)",
    itPick: true,
    whyHere:
      "Software developers, data scientists, AI engineers and cybersecurity roles are on Singapore's Shortage Occupation List, which earns bonus points towards an Employment Pass, and online applications are answered within 10 business days.",
    mainRoute: {
      name: "Employment Pass",
      jobOffer: "required",
      points: [
        "The employer or an appointed agent applies.",
        "Minimum monthly salary of SGD 5,600, rising with age to SGD 10,700 at 45 and over. For new applications from 1 January 2027 it is SGD 6,000, rising to SGD 11,500. Financial services needs more: SGD 6,200 now and SGD 6,600 from 2027.",
        "You need 40 points under the COMPASS framework; 11 infocomm roles on the Shortage Occupation List earn up to 20 bonus points, if you have a relevant degree or three years of experience. The list is due to be revised for 1 January 2027.",
      ],
      cost: "SGD 105 to apply and SGD 225 when the pass is issued",
      sourceUrl: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility",
    },
    noOfferRoute: {
      name: "Personalised Employment Pass and ONE Pass",
      points: [
        "Both are for very high earners and are not tied to one employer. Neither suits someone who is out of work: each is assessed on a recent or future salary.",
        "Personalised Employment Pass: a last-drawn fixed monthly salary of at least SGD 22,500 within the previous 6 months; you apply yourself; valid for up to 3 years, issued only once and not renewable.",
        "ONE Pass: at least SGD 30,000 a month over the last 12 months or in a future Singapore job with an established company, or outstanding achievements; valid for up to 5 years and renewable. A new AI and Tech track opens on 28 January 2027 for people with five years of tech experience and SGD 30,000 a month at a qualifying tech employer.",
        "No pass for simply arriving to look for work was found on the ministry's pages.",
      ],
      sourceUrl: "https://www.mom.gov.sg/passes-and-permits/personalised-employment-pass/eligibility",
    },
    online: {
      points: [
        "The employer or its agent applies online through the Employment Pass service on the myMOM Portal; you cannot submit it yourself.",
        "For the Personalised Employment Pass and the ONE Pass, you can apply yourself.",
        "The approval letter doubles as a single-entry visa valid for 6 months.",
        "You can check a pass or application on the ministry's status tool without logging in.",
      ],
      portalLabel: "MOM: Employment Pass online service",
      portalUrl: "https://www.mom.gov.sg/eservices/services/employment-pass-eservice",
    },
    quick: {
      name: "Employment Pass and S Pass online",
      time: "Processed or updated within 10 business days",
      points: [
        "This is the standard online time; no separate priority service was found.",
        "Applications from overseas companies with no Singapore entity usually take up to 6 weeks, and need a local sponsor.",
        "ONE Pass: most cases within 4 weeks. Personalised Employment Pass: usually within 6 weeks.",
      ],
      sourceUrl: "https://www.mom.gov.sg/passes-and-permits/employment-pass/apply-for-a-pass",
    },
    notConfirmed: ["Any faster or priority processing.", "Whether you may attend job interviews while on a visit pass."],
    sources: [
      { label: "MOM – Employment Pass eligibility", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility" },
      { label: "MOM – Apply for an Employment Pass", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/apply-for-a-pass" },
      { label: "MOM – Check a work pass or application status", url: "https://www.mom.gov.sg/eservices/services/check-work-pass-and-application-status" },
    ],
  },
  {
    id: "ireland",
    country: "Ireland",
    authority: "Department of Enterprise, Tourism and Employment",
    itPick: true,
    whyHere:
      "The Critical Skills Employment Permit is aimed at shortage occupations and names ICT professionals. It needs no labour market test, and either you or the employer can apply online.",
    mainRoute: {
      name: "Critical Skills Employment Permit",
      jobOffer: "required",
      points: [
        "A 2-year job offer, with pay of at least €40,904 a year for a listed occupation with a relevant degree, or €68,911 for other eligible occupations.",
        "Either you or the employer can start the application, and no Labour Market Needs Test is needed. At least half of the employer's staff must be EEA nationals, with a waiver for start-ups.",
      ],
      cost: "€1,000; 90% is refunded if refused",
      sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/",
    },
    online: {
      points: [
        "Apply and track your application on the Employment Permits Online portal, launched in April 2025.",
        "Either side can start the application, but you and the employer each need a portal account and complete it jointly.",
        "The portal was offline from 26 October to 24 November 2026 after unauthorised activity; it has been back online since 25 November.",
        "If your nationality needs a visa, you apply for it separately after the permit is granted.",
      ],
      portalLabel: "Employment Permits Online",
      portalUrl: "https://employmentpermits.enterprise.gov.ie/home",
    },
    quick: {
      name: "Critical Skills applications",
      time: "Applications received 30 November were being processed on 8 December 2026",
      points: [
        "The Department publishes the date of the applications it is working on, not a time in weeks. On 8 December 2026 that gap was about a week for Critical Skills and about 12 days for General permits, but the Department warns the dates may stand still for a while because of the volume received after the portal reopened. It advises applying at least 12 weeks before the proposed start date.",
        "There is no separate fast-track service; the former Trusted Partner scheme is no longer required.",
        "Check the current dates before planning, since they move.",
      ],
      sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/current-application-processing-dates/",
    },
    notConfirmed: ["A processing time in weeks.", "Whether applications can be made any way other than online."],
    sources: [
      { label: "Department of Enterprise – Critical Skills Employment Permit", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/" },
      { label: "Department of Enterprise – Current processing dates", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/current-application-processing-dates/" },
      { label: "Department of Enterprise – Portal service notice", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/employment-permits-portal-service/" },
    ],
  },
  {
    id: "netherlands",
    country: "Netherlands",
    authority: "Immigration and Naturalisation Service (IND)",
    itPick: true,
    whyHere:
      "A recognised employer applies for you, and the IND tries to decide those applications within 2 weeks. The European Blue Card accepts IT professionals on 3 years of experience instead of a degree.",
    mainRoute: {
      name: "Highly skilled migrant permit",
      jobOffer: "required",
      points: [
        "Only an employer recognised by the IND can apply for you.",
        "2026 gross monthly pay, not counting holiday allowance, of at least €5,942 if you are 30 or older, €4,357 if under 30, or €3,122 if you hold or qualify for the orientation year permit and apply within 3 years of graduating. The amounts change on 1 January 2027.",
        "Granted for the length of the contract, up to 5 years.",
      ],
      cost: "€423 in 2026, paid by the employer; fees change every 1 January",
      sourceUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
    },
    noOfferRoute: {
      name: "Orientation year permit",
      points: [
        "One year to look for work, with freedom to work, for graduates of Dutch institutions and of universities in the top 200 of at least two named rankings, within 3 years of graduating. Foreign graduates also need a diploma evaluation and an English test, and apply at the Dutch embassy. It cannot be extended.",
        "Costs €254; the decision can take up to 90 days.",
      ],
      sourceUrl: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year",
    },
    online: {
      points: [
        "The employer applies for your entry visa (MVV) and residence permit together in the IND Business Portal; you do not file the application yourself.",
        "Not everything is online: you collect the MVV at a Dutch embassy or consulate. You must make that appointment within 3 months of the decision; the MVV is then valid for 90 days.",
        "You collect the residence document at an IND desk by appointment.",
        "Check the employer in the IND's online Public Register of Recognised Sponsors.",
      ],
      portalLabel: "IND – Highly skilled migrant",
      portalUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
    },
    quick: {
      name: "Applications from recognised sponsors",
      time: "The IND tries to decide within 2 weeks; the legal maximum is 90 days",
      points: [
        "The 2 weeks is a target, not a guarantee; the IND says that in some cases the target is 7 weeks.",
        "A European Blue Card is decided within 30 days when the employer is a recognised sponsor, otherwise 90 days.",
        "You may start work before the residence document is ready if the positive decision sent to your employer says so.",
      ],
      sourceUrl: "https://ind.nl/en/residence-permits/work/apply-for-recognition-as-sponsor",
    },
    notConfirmed: ["The 2027 salary amounts and fees.", "The MVV fee and which biometrics are taken where."],
    sources: [
      { label: "IND – Highly skilled migrant", url: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant" },
      { label: "IND – Required amounts (income requirements)", url: "https://ind.nl/en/required-amounts-income-requirements" },
      { label: "IND – European Blue Card", url: "https://ind.nl/en/residence-permits/work/european-blue-card-residence-permit" },
      { label: "IND – Recognition as sponsor", url: "https://ind.nl/en/residence-permits/work/apply-for-recognition-as-sponsor" },
      { label: "IND – Orientation year", url: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year" },
      { label: "IND – Public Register of Recognised Sponsors", url: "https://ind.nl/en/public-register-recognised-sponsors" },
    ],
  },
  {
    id: "sweden",
    country: "Sweden",
    authority: "Swedish Migration Agency (Migrationsverket)",
    itPick: true,
    whyHere:
      "The application is made in an online e-service, and complete applications from highly qualified workers are mostly decided within a month.",
    mainRoute: {
      name: "Work permit for employees",
      jobOffer: "required",
      points: [
        "An employment contract signed by you and the employer, with pay of at least SEK 34,470 a month (90% of the median salary, as set on 16 June 2026) and in line with collective agreements or customary pay.",
        "A lower limit of SEK 28,725 applies to some listed occupations, including IT support and systems administration roles.",
        "Up to 2 years, never longer than the contract or your passport, and tied to the employer and profession. First-time applicants apply from outside Sweden.",
      ],
      cost: "SEK 2,200",
      sourceUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/employees.html",
    },
    noOfferRoute: {
      name: "Permit to look for work or start a business",
      points: [
        "For people with a master's, professional or doctoral degree: up to 9 months, with funds of SEK 13,000 a month plus money for the return journey, and comprehensive health insurance. Costs SEK 2,200; apply from outside Sweden. 75% of complete applications were decided within 5 months.",
        "You may not work until you have applied for a work permit.",
      ],
      sourceUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/look-for-work/look-for-work-or-start-a-business.html",
    },
    online: {
      points: [
        "The employer starts the application in the Migration Agency's e-service.",
        "You get an email link, check the terms, attach your passport copy and contract (and insurance proof for jobs of one year or less), and pay by Visa or Mastercard. The application is registered only when you submit.",
        "Most applicants do a digital passport check by app.",
        "If you need a visa to enter Sweden you must still visit an embassy for fingerprints and a photo; others visit only if asked to show a passport or called to an interview.",
      ],
      portalLabel: "Migration Agency – Work permit for employees",
      portalUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/employees.html",
    },
    quick: {
      name: "Highly qualified workers",
      time: "The agency's service pledge is a decision within 30 days if the application is complete",
      points: [
        "The pledge is not a guarantee. It covers highly qualified occupations, which include IT architects and systems developers, but not employers in industries with higher investigation requirements, such as staffing firms; start-ups cannot expect 30 days.",
        "Incomplete applications can take up to 4 months; the waiting-times table shows 2 months for 75% of them. In 2026 more than 80% of highly qualified cases were decided within 30 days.",
        "Other employment: 75% of recent complete applications were decided within 4 months, 9 months if incomplete.",
      ],
      sourceUrl: "https://www.migrationsverket.se/en/employers/highly-qualified-workers/if-you-are-employing-highly-qualified-workers.html",
    },
    notConfirmed: [
      "The exact occupation code for a given software job; Statistics Sweden places IT architects and systems developers in the highly qualified groups.",
      "That the permit must be in hand before entering Sweden; stated only for the EU Blue Card.",
    ],
    sources: [
      { label: "Migration Agency – Work permit for employees", url: "https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/employees.html" },
      { label: "Migration Agency – Salary requirements for a work permit", url: "https://www.migrationsverket.se/en/word-explanations/salary-requirements-for-a-work-permit.html" },
      { label: "Migration Agency – Highly qualified workers", url: "https://www.migrationsverket.se/en/employers/highly-qualified-workers/if-you-are-employing-highly-qualified-workers.html" },
      { label: "Migration Agency – Waiting times", url: "https://www.migrationsverket.se/en/contact-us/waiting-times.html" },
      { label: "Migration Agency – Work permits: latest developments (19 October 2026)", url: "https://www.migrationsverket.se/en/about-the-swedish-migration-agency/the-swedish-migration-agency-answers/2026/2026-10-19-work-permits---what-are-the-latest-developments.html" },
      { label: "Migration Agency – Look for work or start a business", url: "https://www.migrationsverket.se/en/you-want-to-apply/work/look-for-work/look-for-work-or-start-a-business.html" },
    ],
  },
  {
    id: "japan",
    country: "Japan",
    authority: "Immigration Services Agency of Japan",
    itPick: true,
    whyHere:
      "Passing a specified IT examination can replace the degree or 10-year experience rule for the main work status, and a points system gives highly skilled staff priority processing.",
    mainRoute: {
      name: "Engineer / Specialist in Humanities / International Services",
      jobOffer: "required",
      points: [
        "A contract with an organisation in Japan, with income at least equal to a Japanese person in the same job.",
        "A university degree in a subject related to the work, a diploma from a specialised vocational course in Japan, or more than 10 years of experience; none of these is needed if you passed a specified IT examination.",
      ],
      sourceUrl: "https://www.jetro.go.jp/en/invest/setting_up/section2/page4.html",
    },
    noOfferRoute: {
      name: "J-Find",
      points: [
        "Up to 2 years to job hunt, on Designated Activities status, for graduates of a university ranked in the top 100 of at least two of the QS, THE and Shanghai rankings, within 5 years of graduating. Part-time work to fund the search is allowed.",
        "You need JPY 200,000 for living expenses at the start.",
      ],
      sourceUrl: "https://www.jetro.go.jp/en/invest/setting_up/section2/page11.html",
    },
    online: {
      points: [
        "The Certificate of Eligibility can be issued electronically and sent by email (since March 2023).",
        "Online filing in Japan is open to staff of the hiring organisation, lawyers, administrative scriveners and holders of a My Number Card. That card is issued only to residents, so for a first application from abroad the employer or a representative normally files.",
        "The visa itself is applied for at the Japanese embassy or consulate.",
      ],
      portalLabel: "JETRO – Online and electronic procedures",
      portalUrl: "https://www.jetro.go.jp/en/invest/setting_up/section2/page13.html",
    },
    quick: {
      name: "Visa once you hold a Certificate of Eligibility",
      time: "Generally 5 working days for the visa; the certificate comes first and takes longer",
      points: [
        "Highly Skilled Professionals (70 points or more) get preferential processing of entry and residence procedures; no time target is given.",
        "You must enter Japan within 3 months of the certificate being issued.",
        "JETRO warns that visa processing may take considerable time for a mid- to long-term stay.",
        "How long the certificate takes was seen only in search excerpts: a standard 1 to 3 months.",
      ],
      sourceUrl: "https://www.jetro.go.jp/en/invest/setting_up/section2/page3.html",
    },
    notConfirmed: [
      "Fees and certificate processing times: Japan's immigration and foreign ministry sites refused automated reading. Search excerpts show residence fees rose sharply on 1 October 2026.",
      "The period of stay granted on the main status.",
      "Which IT examinations qualify.",
    ],
    sources: [
      { label: "JETRO – Statuses of residence for work", url: "https://www.jetro.go.jp/en/invest/setting_up/section2/page4.html" },
      { label: "JETRO – Highly Skilled Professionals, J-Skip and J-Find", url: "https://www.jetro.go.jp/en/invest/setting_up/section2/page11.html" },
      { label: "JETRO – Visa and landing procedures", url: "https://www.jetro.go.jp/en/invest/setting_up/section2/page3.html" },
      { label: "JETRO – Online and electronic procedures", url: "https://www.jetro.go.jp/en/invest/setting_up/section2/page13.html" },
    ],
  },
  {
    id: "south-korea",
    country: "South Korea",
    authority: "Ministry of Justice (Korea Immigration Service)",
    itPick: true,
    whyHere:
      "IT is a listed field for the E-7 professional visa, experience can stand in for a degree, and a points-based job-seeking visa lets you look for work from inside Korea.",
    mainRoute: {
      name: "E-7 visa (special occupation)",
      jobOffer: "required",
      points: [
        "A contract with a Korean organisation, which sponsors the application in Korea.",
        "For a recommendation letter from the trade agency KOTRA (the Gold Card route): a master's degree in the field, a Korean bachelor's degree, a foreign bachelor's degree plus 1 year of experience, or 5 years of experience. Minimum pay in 2026 is KRW 31.12 million a year for the main professional class (E-7-1).",
        "The first visa allows a stay of up to 1 year.",
      ],
      cost: "Visa fee varies by embassy: USD 60 for a single entry of 91 days or more at the embassy in the USA, EUR 54 in Finland",
      sourceUrl: "https://overseas.mofa.go.kr/fi-en/brd/m_20979/view.do?seq=5",
    },
    noOfferRoute: {
      name: "D-10 Job Seeking visa",
      points: [
        "Applicants abroad must be recent graduates of a Korean college or a Times Higher Education top-200 university, or have worked a year at a Fortune Global 500 company, or score at least 60 points including 20 basic points. The first visa is for 6 months or less; since 29 October 2025 the stay can be extended 1 year at a time, up to 3 years.",
        "Job seeking and internships are allowed; unskilled work is not.",
      ],
      sourceUrl: "https://overseas.mofa.go.kr/no-en/brd/m_25413/view.do?seq=22&page=1",
    },
    online: {
      points: [
        "The employer obtains a confirmation of visa issuance number from an immigration office in Korea.",
        "The electronic visa (e-Visa) is for Gold Card holders in classes E-1, E-3, E-4, E-5 and E-7; other applicants apply at the embassy with the confirmation number.",
        "The K-Tech Pass resident visa (F-2-T) is issued online, but it is not a general IT route: it needs a contract with a Korean high-tech company and, on its standard track, a top-100 university master's or doctorate and pay of 3 times national income per head.",
      ],
      portalLabel: "Korea Visa Portal",
      portalUrl: "https://www.visa.go.kr",
    },
    quick: {
      name: "Visa with a confirmation of visa issuance number",
      time: "3 to 5 working days at several embassies once you hold the number; some quote up to 2 weeks",
      points: [
        "The embassy in Malaysia quotes 3 working days, longer in peak season; without the number, one embassy quotes 3 to 4 weeks for an E-7.",
        "K-Tech Pass: a resident visa online within two weeks of a complete file, for specialists hired by Korean high-tech companies.",
        "How long the employer's step in Korea takes was not stated on the pages read.",
      ],
      sourceUrl: "https://overseas.mofa.go.kr/my-en/brd/m_1914/view.do?seq=761534&page=1",
    },
    notConfirmed: [
      "The E-7 minimum pay for 2027; the current notice runs to 31 December 2026.",
      "Whether ordinary E-7 applications can be filed through the Korea Visa Portal; the portal timed out.",
    ],
    sources: [
      { label: "Korean Embassy in Finland – E-7 visa", url: "https://overseas.mofa.go.kr/fi-en/brd/m_20979/view.do?seq=5" },
      { label: "Invest Korea (KOTRA) – E-7 recommendation", url: "https://www.investkorea.org/ik-en/cntnts/i-436/web.do" },
      { label: "Korean Embassy in Norway – D-10 visa", url: "https://overseas.mofa.go.kr/no-en/brd/m_25413/view.do?seq=22&page=1" },
      { label: "Korean Embassy in Finland – Visa issuance confirmation and e-Visa", url: "https://overseas.mofa.go.kr/fi-en/brd/m_9574/view.do?seq=615276&page=1" },
      { label: "Korean Embassy in Malaysia – Processing with a confirmation number", url: "https://overseas.mofa.go.kr/my-en/brd/m_1914/view.do?seq=761534&page=1" },
      { label: "Korean Embassy in the USA – Visa fees", url: "https://overseas.mofa.go.kr/us-en/brd/m_4502/view.do?seq=715889&page=1" },
      { label: "Korea.net – K-Tech Pass", url: "https://www.korea.net/NewsFocus/policies/view?articleId=295392" },
    ],
  },
  {
    id: "switzerland",
    country: "Switzerland",
    authority: "State Secretariat for Migration (SEM) and the cantons",
    itPick: true,
    whyHere:
      "Switzerland admits only highly qualified workers from outside the EU/EFTA, under a yearly quota that was not used up in 2025 or by autumn 2026. The employer runs the permit application; you apply for the visa yourself.",
    mainRoute: {
      name: "Work permit for non-EU/EFTA nationals (L or B permit)",
      jobOffer: "required",
      points: [
        "For managers, specialists and skilled professionals with a degree and a number of years of experience.",
        "The employer must prove that nobody suitable is available from Switzerland or the EU/EFTA, and must pay the customary Swiss salary.",
        "Quota of 8,500 permits a year in 2026 and 2027.",
      ],
      cost: "Set by the canton; Zurich charges CHF 400",
      sourceUrl: "https://www.sem.admin.ch/en/non-eu-efta-nationals",
    },
    online: {
      points: [
        "The employer, not you, applies to the cantonal authority.",
        "Some cantons take the application online: Zurich uses its ZHservices portal and also names EasyGov.",
        "You apply for the national (category D) visa yourself, in writing on the application form or directly at the Swiss representation; the swiss-visa.ch online portal is for short-stay visas.",
        "Registering with the commune after arrival is done locally, within 14 days.",
      ],
      portalLabel: "SEM – Non-EU/EFTA nationals",
      portalUrl: "https://www.sem.admin.ch/en/non-eu-efta-nationals",
    },
    notConfirmed: [
      "A fast-track route: none is described. SEM's general estimate is six to eight weeks for the whole file, longer for complex or first-time cases; elsewhere it says a category D visa takes one to several months, depending on the canton.",
      "Which cantons accept online applications today.",
    ],
    sources: [
      { label: "SEM – Non-EU/EFTA nationals", url: "https://www.sem.admin.ch/en/non-eu-efta-nationals" },
      { label: "SEM – Questions and answers on working", url: "https://www.sem.admin.ch/en/faq-working" },
      { label: "SEM – Quotas for 2027 (25 November 2026)", url: "https://www.sem.admin.ch/en/newnsb/dvHGtzzJ-yR0" },
      { label: "SEM – Questions and answers on entry", url: "https://www.sem.admin.ch/en/faq-entry" },
      { label: "Canton of Zurich – Applying for a work permit (in German)", url: "https://www.zh.ch/de/wirtschaft-arbeit/erwerbstaetigkeit-auslaender/arbeitsbewilligung-beantragen.html" },
    ],
  },
  {
    id: "denmark",
    country: "Denmark",
    authority: "Danish Agency for International Recruitment and Integration (SIRI)",
    itPick: true,
    whyHere:
      "Denmark's schemes are tied to salary or to a shortage list that has included IT occupations, and applications are made online. The official site could not be opened, so treat this entry as an outline to confirm.",
    mainRoute: {
      name: "Pay Limit Scheme, or Positive List for People with a Higher Education",
      jobOffer: "required",
      points: [
        "The official page could not be opened; this outline comes from search excerpts of it.",
        "These are two separate schemes: a job offer with a salary above the yearly minimum (Pay Limit Scheme), or a job offer in an occupation on the Positive List for People with a Higher Education. Check that your exact job title is on the list on the day you apply.",
        "Salary is paid into a Danish bank account in your own name.",
      ],
      sourceUrl: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Pay-Limit-Scheme",
    },
    online: {
      points: [
        "The official page could not be opened; this outline comes from search excerpts of it.",
        "Create a case order ID and pay the fee on the New to Denmark site, then submit the online application; the employer completes one part and you the other.",
        "Not everything is online: fingerprints and a photo are recorded in person within 14 days, at a Danish mission, a visa application centre or a SIRI branch.",
      ],
      portalLabel: "New to Denmark – Work",
      portalUrl: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work",
    },
    notConfirmed: [
      "All figures: the 2026 salary minimums (DKK 552,000 and DKK 446,000), the DKK 6,810 fee and processing of about 1 month were seen only in search excerpts. The site timed out again in a second check on 14 December 2026, and the amounts are due to change on 1 January 2027.",
      "The fast-track scheme for certified employers, including a quick job start on a provisional permit, could not be confirmed, so no quick route is shown.",
    ],
    sources: [
      { label: "New to Denmark – Work (to re-check by hand)", url: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work" },
      { label: "New to Denmark – Pay Limit Scheme (to re-check by hand)", url: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Pay-Limit-Scheme" },
      { label: "New to Denmark – Fast-track scheme (to re-check by hand)", url: "https://www.nyidanmark.dk/en-GB/You-want-to-apply/Work/Fast-track" },
      { label: "Embassy of Denmark in India – Fraudulent job offers in Denmark", url: "https://um.dk/indien/en/travel-and-residence/practical-information/fraudulent-job-offers-in-denmark" },
    ],
  },
  {
    id: "austria",
    country: "Austria",
    authority: "Austrian residence authorities and the Public Employment Service (AMS)",
    itPick: true,
    whyHere:
      "Data-processing technicians and graduate engineers, whose job titles include programmer, software developer and data scientist, are on Austria's 2026 nationwide shortage list (a new list applies each January), and the EU Blue Card accepts IT professionals on three years of experience in the last seven instead of a degree.",
    mainRoute: {
      name: "Red-White-Red Card for Skilled Workers in Shortage Occupations",
      jobOffer: "required",
      points: [
        "A binding job offer in a shortage occupation, completed training in that occupation, and at least 55 of 90 points.",
        "Pay at least at the level of the collective agreement.",
        "Usually issued for 24 months.",
      ],
      cost: "From €218; extra documents and a visa D cost more",
      sourceUrl: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/skilled-workers-in-shortage-occupations/",
    },
    noOfferRoute: {
      name: "Job Seeker Visa for Very Highly Qualified Workers",
      points: [
        "6 months to look for work with at least 70 of 100 points; the visa costs €195. The authorities may take several months to examine the application.",
        "You may not work on it; you apply for a Red-White-Red Card once you find a job.",
      ],
      sourceUrl: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/very-highly-qualified-workers/",
    },
    online: {
      points: [
        "Only the preparation is online: an official points calculator, the forms, and the ABA immigration guide.",
        "The application itself is made in person at the Austrian embassy or consulate, or by the employer at the residence authority in Austria.",
        "ABA Work in Austria, the national investment agency, offers free help with the process.",
      ],
      portalLabel: "migration.gv.at – Points calculator",
      portalUrl: "https://www.migration.gv.at/en/service-and-links/points-calculator/",
    },
    quick: {
      name: "Red-White-Red Card process",
      time: "The entire application process takes approximately eight weeks",
      points: [
        "This is the official site's estimate and depends on a complete application. By law the residence authority must decide within eight weeks.",
        "Once approved, issuing the visa D to enter takes about two weeks, according to ABA.",
        "No separate fast-track service was found.",
      ],
      sourceUrl: "https://www.migration.gv.at/en/faq/",
    },
    notConfirmed: ["The shortage list and salary minimums for 2027.", "Any way to file the application online; only appointment booking is online at some authorities."],
    sources: [
      { label: "migration.gv.at – Skilled workers in shortage occupations", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/skilled-workers-in-shortage-occupations/" },
      { label: "migration.gv.at – Austria-wide shortage occupations 2026", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/austria-wide-shortage-occupations/" },
      { label: "migration.gv.at – EU Blue Card", url: "https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/eubluecard/" },
      { label: "migration.gv.at – Frequently asked questions", url: "https://www.migration.gv.at/en/faq/" },
      { label: "ABA Work in Austria – Red-White-Red Card", url: "https://www.workinaustria.com/en/residence-employment/red-white-red-card" },
      { label: "ABA – Immigration guide", url: "https://immigration-guide.workinaustria.com/austrian-employer/employ/third-country-national-living-abroad/" },
    ],
  },
  {
    id: "norway",
    country: "Norway",
    authority: "Norwegian Directorate of Immigration (UDI)",
    itPick: true,
    whyHere:
      "The skilled worker permit rests on a degree, a concrete full-time offer for a job that requires those qualifications, and normal Norwegian pay, though UDI's published waiting time is only the time before it starts on a case.",
    mainRoute: {
      name: "Residence permit for skilled workers",
      jobOffer: "required",
      points: [
        "A completed degree or 3 years of vocational training, and a concrete offer from one employer.",
        "Pay of at least NOK 624,700 a year for a master's-level job or NOK 545,400 for a bachelor's-level job, or the collective agreement rate where one applies.",
        "Normally up to 3 years at a time for degree holders.",
      ],
      cost: "NOK 6,300",
      sourceUrl: "https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/",
    },
    noOfferRoute: {
      name: "Job-seeker permits",
      points: [
        "After a degree or research in Norway: up to 1 year, with the right to work but not self-employment, and funds of NOK 28,448 a month.",
        "Skilled people with visa-free citizenship: up to 6 months with funds of at least NOK 28,448 a month, and no right to work.",
      ],
      sourceUrl: "https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/",
    },
    online: {
      points: [
        "Register the application online with UDI and pay the fee.",
        "The employer can apply for you with your written power of attorney.",
        "Not everything is online: you bring the printed cover letter and documents to an appointment at a visa application centre or the police.",
        "After the permit is granted the police order the residence card; if you gave fingerprints and a photo when handing in, you usually need not meet them again.",
      ],
      portalLabel: "UDI – Skilled workers",
      portalUrl: "https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/",
    },
    quick: {
      name: "Early employment start",
      time: "Start work before the decision, if the police confirm it; otherwise UDI may take up to 1.5 months just to start on an application",
      points: [
        "Available when you hand in a complete application to the police in Norway and have at least 3 years of higher education; it cannot be requested at an embassy.",
        "It is tied to that employer.",
        "The 1.5 months (figure updated 26 November 2026) is the time before UDI goes through a first-time application handed in abroad; how long the case then takes varies.",
        "Early start is not issued at the service centres for foreign workers in Oslo, Bergen, Stavanger and Trondheim, and is not possible once the police have forwarded the case to UDI.",
      ],
      sourceUrl: "https://www.udi.no/en/word-definitions/early-employment-start/",
    },
    notConfirmed: ["When the current salary figures and fee took effect.", "The online registration and hand-in steps: UDI's how-to-apply page loaded without its text.", "How long a decision takes when you hand in to the police in Norway."],
    sources: [
      { label: "UDI – Skilled workers", url: "https://www.udi.no/en/want-to-apply/work-immigration/skilled-workers/" },
      { label: "UDI – Pay and working conditions in Norway", url: "https://www.udi.no/en/word-definitions/pay-and-working-conditions-in-norway/" },
      { label: "UDI – Fees", url: "https://www.udi.no/en/word-definitions/fees/" },
      { label: "UDI – Waiting times for work immigration", url: "https://www.udi.no/en/word-definitions/guide-to-case-processing-times-for-application-for-work-immigration/?gt=1&hsf=3&ss=1" },
      { label: "UDI – Early employment start", url: "https://www.udi.no/en/word-definitions/early-employment-start/" },
      { label: "UDI – Job seekers", url: "https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/" },
    ],
  },
  {
    id: "belgium",
    country: "Belgium",
    authority: "The regions and the federal Immigration Office",
    itPick: true,
    whyHere:
      "The employer files one online application for a combined work and residence permit, and in Flanders and Brussels the EU Blue Card accepts ICT managers and specialists on 3 years of experience in the last 7 instead of a degree, at a higher salary.",
    mainRoute: {
      name: "Single permit as a highly skilled worker",
      jobOffer: "required",
      points: [
        "A higher-education degree and a job paying the regional minimum.",
        "From 1 January 2027: Flanders €50,278 a year (€40,223 if under 30), Wallonia €54,709 a year (€43,767 if under 30), Brussels €4,015.44 gross a month, subject to government approval. Until then Wallonia is €53,220 and Brussels €3,703.44; Flanders' 2026 figure was not confirmed.",
        "The employer applies; you cannot apply yourself.",
      ],
      sourceUrl: "https://www.vlaanderen.be/en/working-enterprise-and-investment/working/employing-a-foreigner-in-flanders/categories/highly-skilled",
    },
    online: {
      points: [
        "The employer, or its representative, applies online through the Working in Belgium one-stop counter.",
        "The portal is mandatory in Brussels (email applications refused since 4 May 2026) and for new applications in Flanders.",
        "Not everything is online: once the decision is positive you apply from abroad for a visa D at the Belgian embassy, then register in person with the municipality within 8 working days of arriving.",
      ],
      portalLabel: "Working in Belgium – One-stop counter",
      portalUrl: "https://www.workinginbelgium.be/en/home.html",
    },
    notConfirmed: [
      "How long a decision takes: search excerpts give up to 4 months, and mention a 14-day fast track in Flanders for highly skilled workers; neither was confirmed.",
      "The contribution fee for a single permit.",
    ],
    sources: [
      { label: "Working in Belgium – Single permit portal", url: "https://www.workinginbelgium.be/en/home.html" },
      { label: "Flanders – Highly skilled workers", url: "https://www.vlaanderen.be/en/working-enterprise-and-investment/working/employing-a-foreigner-in-flanders/categories/highly-skilled" },
      { label: "Flanders – European Blue Card", url: "https://www.vlaanderen.be/en/working-enterprise-and-investment/working/employing-a-foreigner-in-flanders/categories/european-blue-card" },
      { label: "Brussels – Minimum remuneration", url: "https://economy-employment.brussels/single-permit-minimum-remuneration" },
      { label: "Wallonia – Salary thresholds (in French)", url: "https://emploi.wallonie.be/actualite/autorisations-de-travail-et-permis-de-travail-b-seuils-salariaux-a-respecter-par-les-employeurs" },
    ],
  },
  {
    id: "luxembourg",
    country: "Luxembourg",
    authority: "Directorate General of Immigration and ADEM",
    itPick: true,
    whyHere:
      "Three IT occupation groups, including software development, are on the employment agency's 2026 shortage list, which shortens the employer's first step to 5 working days.",
    mainRoute: {
      name: "Residence permit for a salaried worker",
      jobOffer: "required",
      points: [
        "The employer obtains a certificate from ADEM; you then apply in person for a visa D from outside Luxembourg.",
        "The contract must pay at least the social minimum wage. The EU Blue Card instead needs €65,652 gross a year.",
        "The procedure changed on 1 October 2026 and the official page is marked as being updated. The first residence permit lasts up to 2 years.",
      ],
      cost: "€80 for the residence permit",
      sourceUrl: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/salarie/salarie-pays-tiers.html",
    },
    online: {
      points: [
        "The employer can declare the vacancy to ADEM online through MyGuichet.",
        "The visa D is not online: you apply in person at a Luxembourg or Belgian mission or its visa application centre. It is valid for 6 months.",
        "After arriving, declare your arrival at the commune within 3 days, then apply for the residence permit through MyGuichet.lu or its mobile app, no later than 3 months before the visa D expires.",
      ],
      portalLabel: "Guichet.lu – Salaried worker from a third country",
      portalUrl: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/salarie/salarie-pays-tiers.html",
    },
    quick: {
      name: "Shortage occupations, including IT",
      time: "ADEM issues the employer's certificate within 5 working days",
      points: [
        "This speeds up only the employer's first step. For other occupations ADEM first takes 7 working days to check for registered jobseekers, plus up to 15 more if it finds candidates; Guichet.lu summarises this as 3 weeks.",
        "How long the visa D takes was not confirmed; an EU Blue Card is decided in principle within 3 months.",
        "A 2024 scam warning from a Luxembourg embassy says a work permit cannot be obtained within 5 days, so distrust anyone who promises that.",
      ],
      sourceUrl: "https://adem.public.lu/en/employeurs/recruter/recruter-international/Embauche-ressortissant-pays-tiers.html",
    },
    notConfirmed: ["How long the visa D decision takes for salaried workers.", "The visa D fee at your embassy: New Delhi charges €50, and other posts appear to differ.", "Whether a new single-permit law is already in force: the English and French versions of the official page differ."],
    sources: [
      { label: "Guichet.lu – Salaried worker from a third country", url: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/salarie/salarie-pays-tiers.html" },
      { label: "ADEM – Hiring a third-country national", url: "https://adem.public.lu/en/employeurs/recruter/recruter-international/Embauche-ressortissant-pays-tiers.html" },
      { label: "ADEM – Shortage occupations 2026 (PDF)", url: "https://adem.public.lu/dam-assets/fr/publications/adem/metiers-penurie-en.pdf" },
      { label: "Guichet.lu – Highly qualified worker (EU Blue Card)", url: "https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/hautement-qualifie/salarie-hautement-qualifie.html" },
      { label: "Guichet.lu – First residence permit", url: "https://guichet.public.lu/en/citoyens/immigration/vivre/luxembourg/premier-titre-sejour.html" },
    ],
  },
];
