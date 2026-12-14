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
  {
    id: "poland",
    country: "Poland",
    authority: "the Office for Foreigners (UdSC) and the Polish consulate for your country",
    jobSeekerAnswer:
      "No official page read lists a job-seeker visa for people outside Poland. For non-EU citizens the employer normally gets a work permit first and you then apply for a national visa. The only job-search permit found is for graduates of Polish universities. The Poland. Business Harbour programme for IT specialists is suspended.",
    routes: [
      {
        name: "Work permit, then national (type D) visa",
        jobOffer: "required",
        whoFor: "Non-EU citizens outside Poland who have a Polish employer.",
        points: [
          "The employer applies for the work permit, not you, electronically through praca.gov.pl; the voivode decides.",
          "The rules are set by the Act of 20 March 2025, in force since 1 June 2025.",
          "A permit is valid for up to 3 years, or 1 year in some cases.",
          "With the permit you register in e-Konsulat and apply at the Polish consulate for a national visa, which covers stays of more than 90 days, up to 1 year.",
          "Visa documents include your passport, application, photo, medical insurance of at least EUR 30,000 and papers confirming the purpose of your stay. Requirements vary by consulate.",
        ],
        cost: "Work permit PLN 400, paid by the employer (PLN 200 for work of up to 3 months); national visa EUR 135 (fee announced 1 June 2024)",
        sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/",
      },
      {
        name: "Temporary residence and work permit (single permit)",
        jobOffer: "required",
        whoFor: "Non-EU citizens already in Poland legally who have a job.",
        points: [
          "You apply yourself, to the voivode for the place where you live; your employer completes an annex.",
          "Since 27 April 2026 applications are made online only, through the MOS portal; you then attend in person for fingerprints and a signature.",
          "Valid for more than 3 months and up to 3 years.",
        ],
        cost: "PLN 440 stamp duty plus PLN 100 for the residence card",
        processing: "60 days from a complete application, as stated on the official portal",
        sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/",
      },
      {
        name: "EU Blue Card",
        jobOffer: "required",
        whoFor: "Highly qualified workers, including IT professionals, with a well-paid contract.",
        points: [
          "Higher education of at least 3 years, or 5 years of professional experience (3 years for listed professions).",
          "An employment contract of at least 6 months.",
          "Salary of at least PLN 160,264.08 gross a year (PLN 13,355.34 a month) for applications made in 2026.",
          "Valid for up to 3 years.",
        ],
        cost: "PLN 440 plus PLN 100 for the card",
        processing: "60 days, as stated on the official portal",
        sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/blue-card/",
      },
      {
        name: "Declaration on entrusting work to a foreigner",
        jobOffer: "required",
        whoFor: "Citizens of Armenia, Belarus, Moldova and Ukraine only.",
        points: [
          "A faster alternative to a work permit, allowing work for up to 24 months.",
          "The employer submits it through praca.gov.pl to the local labour office.",
          "Verification typically takes up to 7 business days.",
        ],
        cost: "PLN 400, paid by the employer",
        sourceUrl: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/statement-on-entrusting-work-to-a-foreigner/",
      },
      {
        name: "Job-search permit for graduates of Polish universities",
        jobOffer: "not-required",
        whoFor: "Only people who have graduated from a university in Poland.",
        points: ["A temporary residence permit granted once, for 9 months, to look for work.", "It is applied for in Poland."],
        sourceUrl: "https://www.gov.pl/web/udsc-en/permit-for-temporary-residence--graduate",
      },
      {
        name: "EU, EEA and Swiss citizens",
        jobOffer: "not-required",
        whoFor: "Citizens of EU and EEA countries and Switzerland, and family members accompanying them.",
        points: ["No work permit is needed."],
        sourceUrl: "https://migrant.info.pl/en/Contracts_used_as_basis_for_performing_work",
      },
    ],
    steps: [
      "Find a job with a Polish employer and agree the terms.",
      "The employer applies for your work permit online through praca.gov.pl and pays the fee.",
      "When the permit is issued, register a visa application in e-Konsulat for the consulate that covers where you live.",
      "Attend the consulate with the original work permit, passport, insurance and the other documents it lists, and pay the visa fee.",
      "After arriving, if you plan to stay longer, apply online through the MOS portal for a temporary residence and work permit before your visa runs out.",
    ],
    warnings: [
      "Poland has no e-visa. Registering in e-Konsulat is free, and the visa fee is paid only to the consulate.",
      "Polish embassies have warned of fraudsters posing as embassy staff and of agents claiming embassy connections. The foreign ministry does not issue work permits.",
      "The MOS portal is free to use and needs no paid intermediary. Never share your login.gov.pl details.",
      "Poland. Business Harbour is suspended: no new visas or recommendations are being issued under it, so treat any offer based on it as a warning sign.",
    ],
    notConfirmed: [
      "How long a work permit takes to process: the official portal gives no figure.",
      "Whether the national visa fee is still EUR 135 in 2026, and the exact documents your consulate asks for with a work visa.",
      "An official statement on whether a job-seeker visa exists; the visa pages simply list none.",
      "The EU's own immigration portal shows older Blue Card figures for Poland that differ from the Polish portal used here.",
    ],
    sources: [
      { label: "MOS portal – Work permit", url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/" },
      { label: "MOS portal – Temporary residence and work permit", url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/single-permit/" },
      { label: "MOS portal – EU Blue Card", url: "https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/work/blue-card/" },
      { label: "Office for Foreigners – About the MOS online system", url: "https://www.gov.pl/web/udsc-en/basic-information-about-the-mos-system" },
      { label: "Ministry of Foreign Affairs – Visas", url: "https://www.gov.pl/web/diplomacy/visas" },
      { label: "Ministry of Foreign Affairs – National visa fees", url: "https://www.gov.pl/web/diplomacy/increase-in-national-visa-fees" },
      { label: "Ministry of Foreign Affairs – Poland. Business Harbour suspended", url: "https://www.gov.pl/web/diplomacy/statement-on-suspending-mfa-participation-in-poland-business-harbour-programme" },
      { label: "European Commission – Changes to procedures for migrants in Poland", url: "https://home-affairs.ec.europa.eu/news/changes-procedures-migrants-poland-2026-01-22_en" },
    ],
  },
  {
    id: "germany",
    country: "Germany",
    authority: "the German embassy or consulate for your country and the Federal Employment Agency",
    jobSeekerAnswer:
      "Yes. The Opportunity Card lets non-EU citizens enter Germany to look for work without a job offer, for up to one year, if they meet its qualification, language and funds rules. The other routes need a concrete job offer first.",
    routes: [
      {
        name: "Opportunity Card (Chancenkarte)",
        jobOffer: "not-required",
        whoFor: "Non-EU citizens who want to look for a job in Germany.",
        points: [
          "Issued for up to one year to seek employment.",
          "You must show funds of €1,091 a month (2026), for example in a blocked account or through a declaration of commitment.",
          "Recognised skilled workers need no points. Others need a qualification of at least two years' training or a degree recognised in the country that awarded it, German at A1 or English at B2, and at least six points.",
          "A side job of up to 20 hours a week and trial work of up to two weeks at a time are allowed.",
          "Can be extended by up to two years once you find qualified employment.",
        ],
        sourceUrl: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-02-2026/opportunity-card",
      },
      {
        name: "EU Blue Card",
        jobOffer: "required",
        whoFor: "People with a university degree or comparable qualification and a well-paid job offer.",
        points: [
          "A concrete job offer of at least six months that matches your qualification.",
          "Minimum gross salary of €50,700 a year in 2026.",
          "A lower minimum of €45,934.20 applies to shortage occupations and to people who graduated in the last three years; the Federal Employment Agency must approve these.",
          "Issued for the length of the contract plus three months, up to four years.",
        ],
        cost: "Visa fee €75, paid in local currency",
        processing: "Varies widely between embassies; no figure is published",
        sourceUrl: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-03-2026/blue-card",
      },
      {
        name: "IT specialists without a degree",
        jobOffer: "required",
        whoFor: "Experienced IT workers who have no university degree.",
        points: [
          "Blue Card: at least 3 years of IT experience at academic level in the past 7 years and a salary of at least €45,934.20 (2026).",
          "Separate IT specialist permit: at least 2 years of IT experience in the past 5 and a salary of at least €45,630 (2026); the salary minimum does not apply if the employer is bound by a collective agreement.",
          "Both need a job offer and the Federal Employment Agency's approval.",
        ],
        sourceUrl: "https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Visaoptionen_IT_aus_Drittstaaten_EN.pdf",
      },
      {
        name: "Residence permit for skilled workers",
        jobOffer: "required",
        whoFor: "People with recognised vocational training or a degree and a qualified job.",
        points: [
          "Vocational training of at least two years recognised as equivalent, or a degree comparable to a German one.",
          "A concrete job offer or employment contract for a qualified job.",
          "If you are over 45: a gross salary of at least €55,770 a year (2026), or proof of adequate provision for retirement.",
        ],
        cost: "Visa fee €75; residence permit fees of up to €100",
        sourceUrl: "https://www.make-it-in-germany.com/pdf-visa-skilled-workers",
      },
      {
        name: "EU citizens",
        jobOffer: "not-required",
        whoFor: "Citizens of EU countries.",
        points: ["No visa is required; a valid identity card or passport is enough for stays of up to three months."],
        sourceUrl: "https://www.bamf.de/EN/Themen/MigrationAufenthalt/ZuwandererEuropa/zuwanderereuropa-node.html",
      },
    ],
    steps: [
      "Check the requirements: whether your qualification is recognised as equivalent, and that you have a concrete job offer or contract.",
      "Apply for the visa online through the Consular Services Portal; if it is not offered in your country, contact the German mission.",
      "Attend the embassy appointment with your original documents and pay the €75 visa fee. The Federal Employment Agency's approval is normally obtained during the visa procedure.",
      "Enter Germany with proof of health insurance.",
      "Register your address and apply at the local foreigners authority for your residence permit before the visa expires.",
    ],
    warnings: [
      "The Federal Employment Agency's services for workers from abroad are free of charge.",
      "Under its Fair Migration standard you do not pay job placement fees; the future employer bears them. The agency notes the standard is voluntary, so check any agency's terms before signing.",
      "Use the agency's own advice service to protect yourself from dubious providers and offers.",
    ],
    notConfirmed: [
      "Embassy warnings about agents selling visas or appointments: the embassy pages could not be read directly. Search excerpts of them say appointments are free and no agent can influence them.",
      "Whether German language skills are required for the IT specialist routes; the official overview lists none.",
      "Which visa types the Consular Services Portal accepts online in your country.",
      "Whether EU, EEA and Swiss citizens need any work permit: the page read confirms only that no visa is needed.",
    ],
    sources: [
      { label: "Make it in Germany – Visa for skilled workers at a glance (PDF)", url: "https://www.make-it-in-germany.com/pdf-visa-skilled-workers" },
      { label: "Federal Employment Agency – EU Blue Card", url: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-03-2026/blue-card" },
      { label: "Federal Employment Agency – Opportunity Card", url: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-02-2026/opportunity-card" },
      { label: "Federal Employment Agency – Skilled workers", url: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/iss-en/issue-05-2026/alm-specialists" },
      { label: "Make it in Germany – Visa options for IT specialists (PDF)", url: "https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_EN/Visaoptionen_IT_aus_Drittstaaten_EN.pdf" },
      { label: "Federal Employment Agency – Advice and support", url: "https://www.arbeitsagentur.de/int/en/advice-and-support" },
      { label: "Consular Services Portal", url: "https://digital.diplo.de/" },
    ],
  },
  {
    id: "australia",
    country: "Australia",
    authority: "the Department of Home Affairs",
    jobSeekerAnswer:
      "None of the Home Affairs pages read describes a visa for arriving to look for work. The employer-sponsored visa needs an approved sponsor first. The points-tested Skilled Independent visa needs no employer, but you can apply only after being invited.",
    routes: [
      {
        name: "Skills in Demand visa (subclass 482)",
        jobOffer: "required",
        whoFor: "Skilled workers sponsored by an approved Australian employer.",
        points: [
          "You must have an approved sponsor and be nominated; the employer lodges the nomination first.",
          "At least one year of relevant work experience.",
          "Specialist Skills stream: any occupation except trades, machinery operators, drivers and labourers, with a salary of at least AUD 146,576.",
          "Core Skills stream: an occupation on the Core Skills Occupation List, paid the market rate and at least AUD 79,423.",
          "The salary figures apply to nominations lodged from 1 July 2026 to 30 June 2027.",
          "Stay of up to 4 years.",
        ],
        cost: "From AUD 4,015 for the main applicant and each dependant aged 18 or over; AUD 1,005 for each child",
        processing: "Specialist Skills: half within 59 days, 90% within 3 months. Core Skills: half within 3 months, 90% within 9 months",
        sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482",
      },
      {
        name: "Skilled Independent visa (subclass 189), points-tested",
        jobOffer: "not-required",
        whoFor: "Skilled workers who want permanent residence without an employer.",
        points: [
          "Submit an expression of interest through SkillSelect; you can apply only if invited.",
          "You must be under 45 when invited and have at least 65 points.",
          "Your occupation must be on the relevant skilled list and you need a suitable skills assessment.",
          "This is a permanent visa.",
        ],
        cost: "AUD 6,135 for the main applicant; AUD 3,070 for each additional adult; AUD 1,540 for each child",
        processing: "Half within 3 months, 90% within 10 months",
        sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested",
      },
      {
        name: "National Innovation visa (subclass 858)",
        jobOffer: "not-required",
        whoFor: "People with an internationally recognised record of exceptional achievement.",
        points: [
          "By invitation only, after an expression of interest; you then have 60 days to apply.",
          "You need a nominator with a national reputation in your field.",
          "This is a permanent visa.",
        ],
        cost: "AUD 6,235 for the main applicant",
        sourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/national-innovation-visa-858",
      },
    ],
    steps: [
      "Check whether your occupation and salary fit the Specialist Skills or Core Skills stream, or the skilled list for the points-tested visa.",
      "Employer-sponsored: find an employer who is an approved sponsor; the employer lodges the nomination first.",
      "Points-tested: get a skills assessment, then submit an expression of interest in SkillSelect and wait for an invitation.",
      "Apply for the visa online in ImmiAccount and pay the charge.",
      "Wait for the Department's decision before making travel plans that cannot be changed.",
    ],
    warnings: [
      "Paying for visa sponsorship is against the law: there are criminal and civil penalties for asking for, receiving, offering or giving a benefit in return for sponsoring a visa.",
      "Only a registered migration agent or an Australian legal practitioner may charge for immigration help. Check the agent's registration number on the register kept by the Office of the Migration Agents Registration Authority.",
      "The Fair Work Ombudsman says an employer cannot cancel your visa; only Home Affairs can grant, refuse or cancel visas. Visa holders have the same workplace rights as other employees.",
    ],
    notConfirmed: [
      "The scam and workplace warnings above were seen only in search excerpts of the official pages, which refuse automated reading. Read the pages themselves.",
      "Whether particular IT occupations are on the Core Skills Occupation List.",
      "An official statement on whether a job-seeker visa exists; none of the pages read mentions one.",
      "The Skilled Nominated visa (subclass 190), which adds state or territory nomination to the points test: its page could not be read.",
    ],
    sources: [
      { label: "Home Affairs – Skills in Demand visa (subclass 482)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-visa-subclass-482" },
      { label: "Home Affairs – Salary requirements for nominations", url: "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/sponsoring-workers/nominating-a-position/salary-requirements" },
      { label: "Home Affairs – Skilled Independent visa (subclass 189)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested" },
      { label: "Home Affairs – National Innovation visa (subclass 858)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/national-innovation-visa-858" },
      { label: "Home Affairs – Visa processing times", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times" },
      { label: "Home Affairs – Visa scams: what you need to know", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" },
      { label: "Fair Work Ombudsman – Visa holders and migrants", url: "https://www.fairwork.gov.au/find-help-for/visa-holders-migrants" },
    ],
  },
  {
    id: "uae",
    country: "UAE (Dubai and Abu Dhabi)",
    authority: "MOHRE and, for the visa itself, GDRFA Dubai (Dubai) or ICP (Abu Dhabi and the other emirates)",
    jobSeekerAnswer:
      "Yes. The UAE has a jobseeker visit visa for 60, 90 or 120 days with no host or sponsor, for people who meet its skill or university rules. You may look for work on it, but you cannot start working until you hold a work permit. The same federal rules apply in Dubai and Abu Dhabi; what differs is the office you deal with.",
    routes: [
      {
        name: "Jobseeker visit visa",
        jobOffer: "not-required",
        whoFor: "Skilled people who want to visit the UAE to look for a job.",
        points: [
          "No host or sponsor is needed. Choose 60, 90 or 120 days.",
          "You must be at MOHRE skill level 1, 2 or 3, or have graduated from a top-500 university in the last two years.",
          "A bachelor's degree is the minimum, and you must provide a financial guarantee.",
          "You cannot work on a visit visa; employer and employee both face penalties.",
        ],
        cost: "In Dubai: AED 200, 300 or 400 plus 5% VAT by length, and a security deposit of AED 1,000",
        processing: "48 hours, as stated by GDRFA Dubai",
        sourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/Visit-visa/jobseeker-visit-visa",
      },
      {
        name: "Work permit and employer-sponsored residence visa",
        jobOffer: "required",
        whoFor: "Anyone hired by a UAE employer. This is the standard route.",
        points: [
          "The employer applies to MOHRE for the work permit, valid for two years.",
          "You need a signed MOHRE job offer, and a bachelor's degree for skill levels 1 and 2.",
          "You enter on a work entry permit valid for two months, then do the medical fitness test and Emirates ID application before the residence visa is issued.",
          "The residence visa is valid for two years; your passport must be valid for six months.",
          "In a free zone, the free zone authority sponsors you.",
        ],
        cost: "Paid by the employer, who is responsible for recruitment expenses: AED 50 application plus AED 250, 1,200 or 3,450 by company category",
        processing: "Work permit: 2 working days, as stated by MOHRE",
        sourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-in-the-uae",
      },
      {
        name: "Green visa for skilled employees",
        jobOffer: "required",
        whoFor: "Skilled employees who want five-year residence that is not tied to a sponsor.",
        points: [
          "Five years, renewable, with no sponsor.",
          "Needs a valid employment contract, MOHRE skill level 1 to 3, a bachelor's degree and a salary of at least AED 15,000 a month.",
          "Dubai: applied for through GDRFA Dubai, with a stated time of 48 hours.",
          "Abu Dhabi: the Residents Office says its nomination for this visa is currently unavailable.",
        ],
        cost: "In Dubai: AED 200 plus smaller service fees",
        sourceUrl: "https://icp.gov.ae/en/services/uae-green-residency/",
      },
      {
        name: "Golden visa for skilled professionals",
        jobOffer: "required",
        whoFor: "Higher-paid professionals, including in information technology.",
        points: [
          "Ten years.",
          "Needs MOHRE skill level 1 or 2, a valid work permit and contract, a bachelor's degree, a salary of at least AED 30,000 a month and health insurance.",
          "Abu Dhabi: the Residents Office lists information technology among the fields and asks for six months of bank statements.",
          "Dubai: GDRFA Dubai states 48 hours, and the visa is cancelled if your salary falls below AED 30,000.",
        ],
        cost: "In Dubai: AED 1,100 plus extras",
        sourceUrl: "https://icp.gov.ae/en/services/uae-golden-residency/",
      },
      {
        name: "Golden visa for digital technology talents",
        jobOffer: "depends",
        whoFor: "Specialists in digital technology recommended by the UAE's council for the field.",
        points: [
          "Ten years.",
          "Needs a recommendation from the UAE Council for Artificial Intelligence and Digital Transactions.",
          "ICP also lists holders of doctorates, engineers in computer engineering and programming, and degree holders in artificial intelligence and big data among eligible talents.",
        ],
        cost: "AED 300 in total",
        processing: "2 days, as stated by ICP",
        sourceUrl: "https://icp.gov.ae/en/services-details/?serviceid=68e34f2a5ae59b00117383dc",
      },
      {
        name: "Virtual work residence",
        jobOffer: "not-required",
        whoFor: "People employed by a company outside the UAE who want to live there.",
        points: [
          "One year, self-sponsored.",
          "Needs proof that you work for an employer outside the UAE, a salary of at least USD 3,500 a month, health insurance and a medical test.",
          "It does not let you take a job with a UAE employer.",
        ],
        sourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/Residence-visa/residence-visa-for-working-outside-the-uae",
      },
    ],
    steps: [
      "Decide where you will work: Dubai visas are handled by GDRFA Dubai, and those for Abu Dhabi and the other emirates by ICP.",
      "Get a job offer on the official MOHRE offer letter and verify it at inquiry.mohre.gov.ae before you accept.",
      "The employer applies to MOHRE for your work permit and work entry permit.",
      "Enter the UAE on the entry permit; a residence visa cannot be processed from outside the country.",
      "Within the entry permit's two months, complete the medical fitness test and the Emirates ID application, including fingerprints if asked.",
      "Receive the residence visa before you start work.",
    ],
    warnings: [
      "A company or agency that asks you for money for a visa or medical test is not a genuine company. Job seekers do not pay recruitment agencies; the employer is responsible for recruitment expenses.",
      "A real job offer is an offer letter issued through MOHRE. Verify it at inquiry.mohre.gov.ae and check the company in the National Economic Register at ner.economy.ae.",
      "You cannot work while on a visit or tourist visa, whatever an agent tells you.",
      "Check that the sender's email address matches the organisation's own website, and that any recruitment agency is licensed by MOHRE.",
    ],
    notConfirmed: [
      "Fees for the jobseeker, Green and Golden visas through ICP, which serves Abu Dhabi; the fees shown are GDRFA Dubai's.",
      "Whether the jobseeker visa allows one entry or several: the federal and Dubai pages differ.",
      "Abu Dhabi's TAMM service and the free zones (Dubai Internet City, DIFC, ADGM, Hub71): not described on the pages read.",
      "Fees for the virtual work residence.",
    ],
    sources: [
      { label: "UAE Government – Residence visa for working in the UAE", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/residence-visa-for-working-in-the-uae" },
      { label: "UAE Government – Jobseeker visit visa", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/Visit-visa/jobseeker-visit-visa" },
      { label: "UAE Government – Tips to avoid labour and visa fraud", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Visa-information/tips-to-avoid-labour-and-visa-fraud" },
      { label: "UAE Government – Where to apply for entry permits and visas", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Apply-and-track-visa/where-to-apply-for-entry-permits-or-visas" },
      { label: "MOHRE – Work permit for a worker from overseas", url: "https://www.mohre.gov.ae/en/services/recruiting-a-worker-from-overseas-2022" },
      { label: "ICP – Green residency", url: "https://icp.gov.ae/en/services/uae-green-residency/" },
      { label: "ICP – Golden residency", url: "https://icp.gov.ae/en/services/uae-golden-residency/" },
      { label: "GDRFA Dubai", url: "https://gdrfad.gov.ae/en" },
      { label: "Abu Dhabi Residents Office – Golden visa for specialists", url: "https://www.adro.gov.ae/Visas/Types-of-Visas/Abu-Dhabi-Golden-Visa/Specialists" },
    ],
  },
  {
    id: "singapore",
    country: "Singapore",
    authority: "the Ministry of Manpower (MOM)",
    jobSeekerAnswer:
      "The Ministry of Manpower lists no pass for coming to look for a job: every foreigner who intends to work must hold a valid pass, and the main passes need a job offer. Visitors on a short-term visit pass may not do any work. A few passes for very high earners are not tied to an employer.",
    routes: [
      {
        name: "Employment Pass",
        jobOffer: "required",
        whoFor: "Foreign professionals, managers, executives and technicians with a job offer in Singapore.",
        points: [
          "The employer or an appointed employment agent applies; you cannot apply yourself.",
          "Minimum monthly salary of SGD 5,600, rising with age to SGD 10,700 at 45 and over. Financial services: SGD 6,200, rising to SGD 11,800.",
          "From 1 January 2027 new applications need SGD 6,000 (up to SGD 11,500), or SGD 6,600 (up to SGD 12,700) in financial services.",
          "You must also score 40 points under the COMPASS framework. Jobs on the Shortage Occupation List earn up to 20 bonus points; the list has 11 infocomm roles, including software developer, AI engineer, data scientist, cloud specialist and cybersecurity architect.",
          "No levy or quota. The first pass lasts up to 2 years and renewals up to 3 years.",
        ],
        cost: "SGD 105 to apply and SGD 225 when the pass is issued",
        processing: "Online applications are processed or given an update within 10 business days",
        sourceUrl: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility",
      },
      {
        name: "S Pass",
        jobOffer: "required",
        whoFor: "Skilled workers such as associate professionals and technicians.",
        points: [
          "The employer or an agent applies.",
          "Minimum monthly salary of SGD 3,300, rising with age to SGD 4,800; SGD 3,600 for new applications from 1 January 2027.",
          "The employer is limited by a quota (10% of its workforce in services, 15% in other sectors) and pays a levy of SGD 650 a month.",
          "Valid for up to 2 years.",
        ],
        cost: "SGD 105 to apply and SGD 100 when the pass is issued",
        processing: "Within 10 business days",
        sourceUrl: "https://www.mom.gov.sg/passes-and-permits/s-pass/key-facts",
      },
      {
        name: "Overseas Networks & Expertise (ONE) Pass",
        jobOffer: "depends",
        whoFor: "Top earners and people with outstanding achievements.",
        points: [
          "A fixed monthly salary of at least SGD 30,000 over the last 12 months, or an offer of that amount from an established Singapore company. There is also a route for outstanding achievements with no salary test.",
          "Valid for up to 5 years and not tied to an employer; you may work for several companies.",
          "You, your employer or an agent can apply.",
          "A new AI and Tech track opens on 28 January 2027.",
        ],
        cost: "SGD 105 to apply and SGD 225 on issue",
        processing: "Within 4 weeks",
        sourceUrl: "https://www.mom.gov.sg/passes-and-permits/overseas-networks-expertise-pass/eligibility",
      },
      {
        name: "Personalised Employment Pass",
        jobOffer: "not-required",
        whoFor: "High earners who want a pass that is not tied to one employer.",
        points: [
          "A fixed monthly salary of at least SGD 22,500; for applicants overseas, drawn within the past 6 months.",
          "You apply yourself.",
          "Valid for up to 3 years and issued only once.",
          "You must earn SGD 270,000 in each calendar year and give up the pass if unemployed for more than 6 months.",
        ],
        cost: "SGD 105 to apply and SGD 225 on issue",
        processing: "Within 6 weeks",
        sourceUrl: "https://www.mom.gov.sg/passes-and-permits/personalised-employment-pass/eligibility",
      },
      {
        name: "Tech.Pass",
        jobOffer: "depends",
        whoFor: "Established global technology leaders.",
        points: [
          "A last-drawn salary of at least SGD 22,500 and at least 5 years in a leading role at a qualifying tech company or tech venture capital firm.",
          "Valid for 2 years, renewable for 2 more.",
          "It closes to new and renewal applications from 28 January 2027, when the ONE Pass AI and Tech track replaces it.",
        ],
        sourceUrl: "https://www.edb.gov.sg/en/how-we-help/incentives-and-schemes/tech-pass.html",
      },
    ],
    steps: [
      "Get a job offer from an employer in Singapore.",
      "The employer or its agent applies online through the Employment Pass service on the myMOM Portal.",
      "If approved, you receive an in-principle approval letter, which also serves as a single-entry visa valid for 6 months.",
      "Travel to Singapore; the employer then asks for the pass to be issued.",
      "Register your fingerprints and photo within 2 weeks if asked; the pass card is delivered within 5 working days.",
    ],
    warnings: [
      "Official addresses always contain .mom.gov.sg. A fake copy of the ministry's site has been reported before.",
      "Ministry officers never ask you to transfer money, share banking logins or install apps.",
      "Asking a worker for a kickback as a condition of employment is an offence.",
      "Signs of a job scam: paying upfront, using your own money or bank account for the job, or being asked for your Singpass details. A valid agency licence number alone does not prove a recruiter is genuine.",
      "Check a pass or application on the ministry's status tool, and look up any agency in its employment agency directory.",
    ],
    notConfirmed: [
      "Whether you may attend job interviews while on a visit pass.",
      "Any faster or priority processing: none was found.",
      "Whether Tech.Pass needs a job offer, and its fees and processing time.",
      "The conditions for a 5-year Employment Pass for experienced tech professionals.",
    ],
    sources: [
      { label: "MOM – Work passes", url: "https://www.mom.gov.sg/passes-and-permits" },
      { label: "MOM – Employment Pass eligibility", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility" },
      { label: "MOM – Apply for an Employment Pass", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/apply-for-a-pass" },
      { label: "MOM – Shortage Occupation List", url: "https://www.mom.gov.sg/passes-and-permits/employment-pass/eligibility/compass-c5-skills-bonus-shortage-occupation-list-sol" },
      { label: "MOM – S Pass", url: "https://www.mom.gov.sg/passes-and-permits/s-pass/key-facts" },
      { label: "MOM – ONE Pass", url: "https://www.mom.gov.sg/passes-and-permits/overseas-networks-expertise-pass/key-facts" },
      { label: "MOM – Personalised Employment Pass", url: "https://www.mom.gov.sg/passes-and-permits/personalised-employment-pass/key-facts" },
      { label: "MOM – Check a work pass or application status", url: "https://www.mom.gov.sg/eservices/services/check-work-pass-and-application-status" },
      { label: "MOM – Transact safely and securely", url: "https://www.mom.gov.sg/transact-safely-and-securely" },
    ],
  },
  {
    id: "ireland",
    country: "Ireland",
    authority: "the Department of Enterprise, Trade and Employment and Immigration Service Delivery",
    jobSeekerAnswer:
      "No official page read describes a visa for coming to Ireland to look for work. People from outside the EEA need an employment permit, and an application needs a contract signed by you and the employer. Graduates of Irish colleges can stay on to work and look for a job under the Third Level Graduate Programme.",
    routes: [
      {
        name: "Critical Skills Employment Permit",
        jobOffer: "required",
        whoFor: "Highly skilled workers in shortage occupations; ICT professionals are among those named.",
        points: [
          "You must have secured a 2-year job offer.",
          "Minimum pay of €40,904 a year for an occupation on the Critical Skills list with a relevant degree; €36,848 if the qualification was gained in the last 12 months; €68,911 for other eligible occupations.",
          "Either you or the employer can apply.",
          "No Labour Market Needs Test is required.",
          "The employer may not deduct the application fee from your pay or recover it from you.",
        ],
        cost: "€1,000; 90% is refunded if the application is refused",
        sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/",
      },
      {
        name: "General Employment Permit",
        jobOffer: "required",
        whoFor: "Workers in any occupation that is not on the ineligible list.",
        points: [
          "Minimum pay is generally €36,605 a year; €34,009 for recent graduates of Irish colleges.",
          "A Labour Market Needs Test is required in most cases: the job is advertised for 28 days first. It is waived for Critical Skills occupations and for offers of €68,911 or more.",
          "At least half of the employer's staff must be EEA nationals.",
          "The first permit lasts up to 2 years and can be renewed for up to 3 more.",
        ],
        cost: "€500 for 6 months or less; €1,000 for up to 24 months",
        sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/general-employment-permit/",
      },
      {
        name: "Intra-Company Transfer Employment Permit",
        jobOffer: "required",
        whoFor: "Senior managers, key personnel and trainees moving to the Irish branch of a multinational.",
        points: [
          "At least 6 months with the company first (1 month for trainees).",
          "Granted for up to 24 months, to a maximum of 5 years.",
        ],
        sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/intra-company-transfer-employment-permit/",
      },
      {
        name: "EEA and Swiss citizens",
        jobOffer: "not-required",
        whoFor: "Citizens of the EU, Iceland, Norway, Liechtenstein and Switzerland.",
        points: ["No employment permit is needed."],
        sourceUrl: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/employment-permit-eligibility/who-needs-an-employment-permit-/",
      },
    ],
    steps: [
      "Get a job offer and a contract signed by you and the employer.",
      "You or the employer apply on the Employment Permits Online portal and pay the fee.",
      "Wait for the permit; the Department publishes the date of the applications it is currently processing.",
      "If your nationality needs a visa, apply to the Irish embassy or consulate for an entry visa once you have the permit.",
      "After arriving, register with immigration; all permit holders must.",
    ],
    warnings: [
      "The Department says it will never ask you to disclose personal data by email or text message. Be alert to unexpected emails, texts or calls about permits or payments.",
      "Its permits portal was taken offline in late 2026 after unauthorised activity, so treat messages about your application with extra care.",
      "By law the employer may not deduct the permit application fee from your pay or recover it from you.",
      "A permit lets you work only for the employer and in the occupation named on it.",
    ],
    notConfirmed: [
      "How many weeks an application takes: the Department publishes processing dates, not a time in weeks.",
      "The pay needed for an Intra-Company Transfer permit: the official page shows two different sets of figures.",
      "Immigration details seen only in search excerpts, because the immigration service's pages could not be read: a visa fee of €60 for one entry, a €300 registration fee, registering within 90 days, and applying for longer-term permission (Stamp 4) after 21 months on a Critical Skills permit.",
      "Whether particular software job titles are on the Critical Skills list; the page read names ICT professionals in general.",
      "That British citizens need no permit, and an official statement on whether a job-seeker visa exists.",
    ],
    sources: [
      { label: "Department of Enterprise – Employment permits", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/" },
      { label: "Department of Enterprise – Critical Skills Employment Permit", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/critical-skills-employment-permit/" },
      { label: "Department of Enterprise – General Employment Permit", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/permit-types/general-employment-permit/" },
      { label: "Department of Enterprise – Fees", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/fees/" },
      { label: "Department of Enterprise – Current processing dates", url: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/current-application-processing-dates/" },
      { label: "Employment Permits Online portal", url: "https://employmentpermits.enterprise.gov.ie/home" },
      { label: "Immigration Service Delivery – Coming to work in Ireland", url: "https://www.irishimmigration.ie/coming-to-work-in-ireland/" },
    ],
  },
];
