import type { CountryVisas } from "@/lib/pricing";

/**
 * Default per-country visas and fees, converted to USD from the official local-currency fees.
 * The rates below are approximate and only used to seed the defaults: the admin can change
 * every name and price in Admin → Forms → Pricing, and what is saved there takes over.
 */
const rate = { GBP: 1.3, EUR: 1.15, PLN: 0.27, RSD: 0.0098, TRY: 0.024, NZD: 0.58, AUD: 0.65, CAD: 0.72, USD: 1 } as const;
const usd = (amount: number, cur: keyof typeof rate) => Math.round(amount * rate[cur] * 100) / 100;

const skilled = "Skilled Worker Visa";
const nonSkilled = "Non-skilled Worker Visa";
const tourist = "Tourist Visa";
const visit = "Visit Visa";

/** A European country: the same work-permit cost for skilled and non-skilled work plus tourist and visit visas. */
const eu = (country: string, workEur: number, note: string, touristEur = 90, workExtra = 0): CountryVisas => {
  const fee = Math.round((workEur * rate.EUR + workExtra) * 100) / 100;
  return {
    country,
    visas: [
      { name: `${skilled} (${note})`, fee },
      { name: `${nonSkilled} (${note})`, fee },
      { name: tourist, fee: usd(touristEur, "EUR") },
      { name: visit, fee: usd(touristEur, "EUR") },
    ],
  };
};

/** Gulf states: the employer pays the government fees by law, so the worker pays nothing. */
const gulf = (country: string, note: string, nonSkilledNote = note): CountryVisas => ({
  country,
  visas: [
    { name: `${skilled} (employer pays by law: ${note})`, fee: 0 },
    { name: `${nonSkilled} (employer pays by law: ${nonSkilledNote})`, fee: 0 },
  ],
});

export const defaultCountryVisas: CountryVisas[] = [
  {
    country: "United Kingdom",
    visas: [
      { name: "Skilled Worker Visa (up to 3 years)", fee: usd(819, "GBP") },
      { name: "Skilled Worker Visa (over 3 years)", fee: usd(1618, "GBP") },
      { name: "Non-skilled Worker Visa (seasonal)", fee: usd(340, "GBP") },
      { name: tourist, fee: usd(135, "GBP") },
      { name: visit, fee: usd(135, "GBP") },
    ],
  },
  eu("Luxembourg", 130, "visa EUR 50 + permit EUR 80"),
  eu("France", 449, "visa EUR 99 + permit EUR 350"),
  eu("Netherlands", 423, "Highly Skilled / Single Permit"),
  eu("Germany", 175, "visa EUR 75 + permit EUR 100"),
  eu("Belgium", 152, "single permit"),
  eu("Malta", 600, "work permit"),
  eu("Poland", 200, "D visa EUR 200 + PLN 400 permit", 90, usd(400, "PLN")),
  eu("Portugal", 110, "D3 highly qualified / D1 subordinate work"),
  eu("Serbia", 50, "visa D EUR 50 + RSD 23,200 permit", 90, usd(23200, "RSD")),
  eu("Spain", 90, "visa EUR 90 + EUR 10.94", 90, usd(10.94, "EUR")),
  {
    country: "Ireland",
    visas: [
      { name: "Critical Skills Employment Permit (up to 24 months)", fee: usd(1000, "EUR") },
      { name: "General Employment Permit (up to 24 months)", fee: usd(1000, "EUR") },
      { name: "General Employment Permit (up to 6 months)", fee: usd(500, "EUR") },
      { name: "Tourist Visa (single entry)", fee: usd(60, "EUR") },
      { name: "Visit Visa (multiple entry)", fee: usd(100, "EUR") },
    ],
  },
  {
    country: "Turkey",
    visas: [
      { name: `${skilled} (1 year, TRY 13,538.90)`, fee: usd(13538.9, "TRY") },
      { name: `${nonSkilled} (1 year, TRY 13,538.90)`, fee: usd(13538.9, "TRY") },
      { name: "Tourist Visa (e-Visa)", fee: 51 },
      { name: "Visit Visa (e-Visa)", fee: 51 },
    ],
  },
  {
    country: "New Zealand",
    visas: [
      { name: `${skilled} (AEWV, NZD 1,540)`, fee: usd(1540, "NZD") },
      { name: `${nonSkilled} (AEWV, NZD 1,540)`, fee: usd(1540, "NZD") },
      { name: "Skilled Migrant Residence (NZD 6,450)", fee: usd(6450, "NZD") },
      { name: "Working Holiday Visa (NZD 770)", fee: usd(770, "NZD") },
      { name: "Student Visa (NZD 850 incl. levy)", fee: usd(850, "NZD") },
      { name: "Pathway Student Visa (NZD 750)", fee: usd(750, "NZD") },
      { name: "Tourist Visa (visitor visa, NZD 441)", fee: usd(441, "NZD") },
      { name: "Visit Visa (NZeTA, NZD 117)", fee: usd(117, "NZD") },
    ],
  },
  {
    country: "Australia",
    visas: [
      { name: "Skilled Worker Visa (subclass 189, AUD 6,135)", fee: usd(6135, "AUD") },
      { name: "Skilled Worker Visa (subclass 190/491/186, AUD 6,140)", fee: usd(6140, "AUD") },
      { name: "Skilled Worker Visa (subclass 482, AUD 4,015)", fee: usd(4015, "AUD") },
      { name: "Non-skilled: Working Holiday Visa (417/462, AUD 840)", fee: usd(840, "AUD") },
      { name: "Non-skilled: Temporary Activity Visa (408, AUD 535)", fee: usd(535, "AUD") },
      { name: "Student Visa (subclass 500, AUD 2,500)", fee: usd(2500, "AUD") },
      { name: "Student Visa (ELICOS, AUD 2,050)", fee: usd(2050, "AUD") },
    ],
  },
  {
    country: "United States",
    visas: [
      { name: "Skilled Worker Visa (H-1B, employer pays petition fees)", fee: 205 },
      { name: "Non-skilled Worker Visa (H-2B, employer pays petition fees)", fee: 205 },
      { name: "Agricultural Worker Visa (H-2A, employer pays petition fees)", fee: 205 },
      { name: "Student Visa (F-1/M-1: USD 185 + SEVIS USD 350)", fee: 535 },
    ],
  },
  {
    country: "Canada",
    visas: [
      { name: "Express Entry PR (CAD 1,590 + biometrics CAD 85)", fee: usd(1675, "CAD") },
      { name: "Skilled Worker Permit (CAD 155 + biometrics CAD 85)", fee: usd(240, "CAD") },
      { name: "Non-skilled Worker Permit (TFWP, CAD 155 + 85; employer pays LMIA)", fee: usd(240, "CAD") },
      { name: "Study Permit (CAD 150 + biometrics CAD 85)", fee: usd(235, "CAD") },
    ],
  },
  gulf("Saudi Arabia", "SAR 300-500 MOFA + SAR 650 Iqama + SAR 100 work permit"),
  gulf("United Arab Emirates", "AED 1,200 work permit + AED 210 entry permit"),
  gulf("Qatar", "QAR 300 + QAR 100 + QAR 1,000/yr residence"),
  gulf("Kuwait", "KWD 3 + KWD 325 PAM + KWD 10 + KWD 20/yr"),
  gulf("Bahrain", "BHD 195 for 1 year"),
  gulf("Oman", "OMR 20 + OMR 301, Class 1", "OMR 20 + OMR 201, Class 3"),
];
