// Work-visa guides for people looking for a job abroad.
//
// Every statement here was taken from the official pages listed under `sources`
// on the CHECKED_ON date. Where an official page could not be read, the gap is
// listed under `notConfirmed` instead of being filled from memory. Immigration
// rules and fees change often: re-check the sources and update CHECKED_ON.

export const WORK_VISAS_CHECKED_ON = "2026-12-13";

export interface WorkRoute {
  name: string;
  jobOffer: "required" | "not-required" | "depends";
  whoFor: string;
  points: string[];
  cost?: string;
  processing?: string;
  sourceUrl: string;
}

export interface WorkVisaGuide {
  id: string;
  country: string;
  authority: string;
  /** Straight answer to "can I get a visa to go and look for a job?" */
  jobSeekerAnswer: string;
  routes: WorkRoute[];
  steps: string[];
  warnings: string[];
  notConfirmed: string[];
  sources: { label: string; url: string }[];
}

export const workVisaGuides: WorkVisaGuide[] = [
  {
    id: "canada",
    country: "Canada",
    authority: "Immigration, Refugees and Citizenship Canada (IRCC)",
    jobSeekerAnswer:
      "IRCC's work pages do not list a dedicated job-seeker visa. The main routes are a work permit tied to a job offer, permanent residence through Express Entry, or a youth work-and-travel permit if your country takes part.",
    routes: [
      {
        name: "Employer-specific work permit",
        jobOffer: "required",
        whoFor: "People who already have a job offer from a Canadian employer.",
        points: [
          "IRCC marks this permit as “Job offer required”.",
          "The permit ties you to the employer named on it.",
        ],
        cost: "Work permit CAD 155 per person; biometrics CAD 85 per person (required for citizens of certain countries)",
        sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html",
      },
      {
        name: "Open work permit",
        jobOffer: "not-required",
        whoFor: "People in specific situations that IRCC lists; it is not open to everyone.",
        points: [
          "IRCC marks this permit as “Job offer not required”.",
          "Check the eligibility list on the IRCC site before assuming you qualify.",
        ],
        cost: "Open work permit holder fee CAD 100, on top of the CAD 155 work permit fee",
        sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html",
      },
      {
        name: "Express Entry (permanent residence)",
        jobOffer: "depends",
        whoFor: "Skilled workers applying to settle permanently.",
        points: [
          "Covers three programs: Canadian Experience Class, Federal Skilled Worker Program and Federal Skilled Trades Program.",
          "Candidates are ranked on points and the highest-ranked are invited to apply.",
          "Settlement funds you must show: CAD 15,263 for one person, CAD 19,001 for two (table updated 7 July 2025).",
          "You do not need to show funds if you are authorised to work in Canada and have a valid job offer.",
        ],
        cost: "CAD 1,590 per adult including the CAD 600 right of permanent residence fee (CAD 990 without it); CAD 270 per dependent child",
        processing: "Varies by program — see IRCC's processing times tool",
        sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html",
      },
      {
        name: "International Experience Canada (IEC)",
        jobOffer: "depends",
        whoFor: "Young people from countries that have a youth mobility arrangement with Canada.",
        points: [
          "Age 18 to 35 (18 to 30 for some countries).",
          "Eligibility depends on your country of citizenship — check IRCC's country list.",
          "The 2026 season is closed; pools reopen for the 2027 season.",
        ],
        cost: "CAD 187.75 (rate from 1 December 2026); additional fees may apply",
        sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html",
      },
    ],
    steps: [
      "Express Entry: create a profile and enter the pool.",
      "IRCC invites the candidates with the most points in rounds.",
      "If you are invited, fill out the full application and pay the fees.",
      "IRCC reviews the application and makes a decision.",
    ],
    warnings: [
      "Apply only through the official canada.ca site. Nobody can guarantee you a job or a visa.",
      "Before accepting an offer, look the employer up on IRCC's list of non-compliant employers.",
    ],
    notConfirmed: [
      "The detailed eligibility rules for work permits, and what the employer must supply (for example a labour market impact assessment), could not be read from the official page.",
      "The Express Entry page does not say whether a job offer is required; it mentions a 2026 change to points for job offers without describing it.",
      "Whether your occupation or points score is competitive in current invitation rounds.",
    ],
    sources: [
      { label: "IRCC – Work permits", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html" },
      { label: "IRCC – Express Entry", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html" },
      { label: "IRCC – Express Entry proof of funds", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html" },
      { label: "IRCC – International Experience Canada", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html" },
      { label: "IRCC – Fee list", url: "https://ircc.canada.ca/english/information/fees/fees.asp" },
    ],
  },
  {
    id: "new-zealand",
    country: "New Zealand",
    authority: "Immigration New Zealand",
    jobSeekerAnswer:
      "The Immigration New Zealand pages for its main work and skilled-residence visas all require a job or job offer from an accredited employer first. None of them describes a visa for arriving to look for work.",
    routes: [
      {
        name: "Accredited Employer Work Visa (AEWV)",
        jobOffer: "required",
        whoFor: "People with a full-time job offer from an employer accredited by Immigration New Zealand.",
        points: [
          "The job must be at least 30 hours a week and pay at least the required rate.",
          "You need 2 or more years of relevant experience, or a qualification at level 4 or higher.",
          "English is required for jobs at skill levels 3 to 5.",
          "Stay of up to 5 years for most jobs, or 3 years for skill level 4 or 5 jobs.",
          "The employer emails you the link to apply online. Partners and children cannot be included in this application.",
          "This visa can lead to residence.",
        ],
        cost: "From NZD 1,540",
        processing: "80% of applications within 5.5 weeks",
        sourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa",
      },
      {
        name: "Straight to Residence Visa (Green List Tier 1)",
        jobOffer: "required",
        whoFor: "People with a job or job offer from an accredited employer in a Green List Tier 1 occupation.",
        points: [
          "Aged 55 or younger.",
          "The job must be permanent or fixed-term for at least 12 months.",
          "Pay must meet the Tier 1 rate, or NZD 35.00 an hour where no rate is specified.",
          "English, good health and good character are required.",
          "Lets you live in New Zealand indefinitely. Search your occupation on the Green List first.",
        ],
        cost: "From NZD 6,450",
        processing: "80% of applications within 4 months",
        sourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/straight-to-residence-visa",
      },
      {
        name: "Skilled Migrant Category Resident Visa",
        jobOffer: "required",
        whoFor: "Skilled workers with a job or job offer from an accredited employer who meet the points or experience rules.",
        points: [
          "Aged 55 or younger when you apply.",
          "Skilled job of at least 30 hours a week, permanent or fixed-term for 12 months or more.",
          "6 points are needed on the points-based pathway; there are also skilled work experience and trades and technician pathways.",
          "English is required.",
          "You submit an expression of interest first and apply if invited.",
        ],
        cost: "From NZD 6,450",
        sourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/skilled-migrant-category-resident-visa",
      },
    ],
    steps: [
      "Check whether your occupation is on the Green List and what qualifications or registration it needs.",
      "Find a job with an accredited employer — the offer comes before the visa.",
      "For the AEWV, wait for the employer's emailed link and apply online.",
      "Provide police certificates and health and character evidence as requested.",
      "Residence routes: apply directly (Straight to Residence) or submit an expression of interest and wait for an invitation (Skilled Migrant).",
    ],
    warnings: [
      "Immigration New Zealand warns that job offer scams are common in India and South Asia. Make sure the offer is genuine.",
      "Employers and agents cannot charge you a fee for a job or make you pay their recruitment costs.",
      "An AEWV application is declined if you or your agent offered or promised money in exchange for the job offer.",
    ],
    notConfirmed: [
      "Working holiday visas (age limits, eligible countries, cost): the official page could not be found.",
      "The processing time for the Skilled Migrant Category Resident Visa was not shown on the page.",
      "The current list of Green List occupations — it is a search tool, so look up your own role.",
    ],
    sources: [
      { label: "Immigration NZ – Accredited Employer Work Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/accredited-employer-work-visa" },
      { label: "Immigration NZ – Straight to Residence Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/straight-to-residence-visa" },
      { label: "Immigration NZ – Skilled Migrant Category Resident Visa", url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/skilled-migrant-category-resident-visa" },
      { label: "Immigration NZ – Green List occupations", url: "https://www.immigration.govt.nz/new-zealand-visas/preparing-a-visa-application/working-in-nz/qualifications-for-work/green-list-occupations" },
      { label: "Immigration NZ – Protecting yourself from immigration scams", url: "https://www.immigration.govt.nz/work/protecting-yourself-from-immigration-scams/" },
    ],
  },
  {
    id: "finland",
    country: "Finland",
    authority: "Finnish Immigration Service (Migri)",
    jobSeekerAnswer:
      "If you are not an EU citizen you must find a job in Finland before you can apply for a residence permit based on work. A job-search permit exists only for people who completed a degree or research in Finland. EU citizens can come to look for work without a permit.",
    routes: [
      {
        name: "Residence permit for an employed person",
        jobOffer: "required",
        whoFor: "Non-EU citizens who have found a job in Finland.",
        points: [
          "Apply online in the Enter Finland service.",
          "Visit the nearest Finnish diplomatic mission within three months to prove your identity and show the original documents; the application is not processed until you do.",
          "Your employer adds the terms of employment through the employer's Enter Finland service. Processing starts only once they are attached.",
          "The employer cannot apply on your behalf, and a labour market test may apply.",
          "You usually cannot work while your first permit is being processed.",
          "The Finnish Immigration Service makes the decision.",
        ],
        cost: "A processing fee is paid when you submit; the amount was not confirmed — check Migri's fee page",
        sourceUrl: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland",
      },
      {
        name: "Specialist permit (fast track)",
        jobOffer: "required",
        whoFor: "IT specialists and higher-education graduates coming for a job that needs special professional skills.",
        points: [
          "Fast-track processing takes at most two weeks.",
          "You must apply and pay online in Enter Finland, then visit a diplomatic mission within five working days.",
          "You can apply for a D visa at the same time; it is valid for 100 days and has its own fee.",
        ],
        processing: "At most two weeks on the fast track",
        sourceUrl: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland",
      },
      {
        name: "Residence permit for job search",
        jobOffer: "not-required",
        whoFor: "Only people who completed a degree or research in Finland.",
        points: [
          "Granted for a maximum of two years.",
          "Must be applied for no later than five years after your student or researcher permit expired.",
          "You can apply even if you left Finland after graduating.",
        ],
        sourceUrl: "https://www.workinfinland.com/en/get-started/moving-to-finland/work-based-residence-permits/",
      },
      {
        name: "EU and EEA citizens",
        jobOffer: "not-required",
        whoFor: "Citizens of EU countries.",
        points: [
          "No residence permit or work permit is needed.",
          "You can come to Finland to look for work for a reasonable time.",
          "If you live in Finland for more than three months you must register your right of residence, and job searching alone is not a basis for registration.",
        ],
        sourceUrl: "https://www.infofinland.fi/en/moving-to-finland/eu-citizens",
      },
    ],
    steps: [
      "Find a job in Finland and get the employment terms agreed.",
      "Submit the residence permit application online in Enter Finland and pay the fee.",
      "Ask your employer to add the terms of employment in their Enter Finland account.",
      "Visit a Finnish diplomatic mission to prove your identity and show your original documents.",
      "Wait for the Finnish Immigration Service's decision before starting work.",
    ],
    warnings: [
      "A residence permit application can only be made by you, never by an employer or agent on your behalf.",
      "If you are asked to pay for a job or are pressured over your working conditions, read InfoFinland's page on human trafficking and forced labour.",
    ],
    notConfirmed: [
      "Fees, minimum salary and income requirements, and expected processing times: Migri's own pages could not be read, so no figures are given here.",
      "The EU Blue Card route was not described on the pages that could be read.",
      "Whether your occupation is subject to a labour market test.",
    ],
    sources: [
      { label: "InfoFinland – Work in Finland (non-EU citizens)", url: "https://www.infofinland.fi/en/moving-to-finland/non-eu-citizens/work-in-finland" },
      { label: "InfoFinland – EU citizens", url: "https://www.infofinland.fi/en/moving-to-finland/eu-citizens" },
      { label: "Work in Finland – Work-based residence permits", url: "https://www.workinfinland.com/en/get-started/moving-to-finland/work-based-residence-permits/" },
      { label: "Finnish Immigration Service (Migri) – confirm fees and salary limits here", url: "https://migri.fi/en/working-in-finland" },
    ],
  },
];
